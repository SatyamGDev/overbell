'use client'

import { useMemo, useRef, useState } from 'react'
import { ErrorBoundary } from '../../shared/ErrorBoundary'
import { BranchOverview } from './components/BranchOverview'
import { CallDetail } from './components/CallDetail'
import { CallList, CallListSkeleton, rowId } from './components/CallList'
import { Icon } from './components/Icon'
import { isWide } from './components/isWide'
import { Message } from './components/Message'
import { ShortcutsDialog } from './components/ShortcutsDialog'
import { SimulatePanel } from './components/SimulatePanel'
import { SummaryBar } from './components/SummaryBar'
import { ToastArea } from './components/ToastArea'
import { Toolbar } from './components/Toolbar'
import { ViewNav } from './components/ViewNav'
import { useCalls } from './hooks/useCalls'
import { useConsoleLocation } from './hooks/useConsoleLocation'
import { useShortcuts } from './hooks/useShortcuts'
import { useToast } from './hooks/useToast'
import { applyChange, invertChange } from './model/changes'
import { DEMO_NOW, ME, TEAM } from './model/directory'
import { filterCalls, summarize, VIEWS } from './model/filters'
import { parseLocation } from './model/location'
import type { Call, CallChange, FollowUp } from './model/types'
import { createMockCallsService, type Network } from './services/mockCallsService'
import { visibleCalls } from './state/callsReducer'

const NO_FILTERS = { branch: null, desk: null, query: '' }

function describeChange(change: CallChange): string {
  switch (change.kind) {
    case 'assign': return change.to ? `Assigned to ${change.to === ME ? 'you' : TEAM[change.to]}` : 'Unassigned'
    case 'set-follow-up': return change.to === 'done' ? 'Marked as done' : change.to === 'open' ? 'Follow-up opened' : 'Follow-up removed'
    case 'add-note': return 'Note saved'
  }
}

type Props = {
  initialCalls: Call[]
  /** The query string the server rendered with. */
  initialSearch: string
}

export function ConsoleApp({ initialCalls, initialSearch }: Props) {
  const [service] = useState(() => createMockCallsService({ calls: initialCalls }))
  const [network, setNetwork] = useState<Network>('normal')
  const [shortcutsOn, setShortcutsOn] = useState(true)
  const [location, navigate] = useConsoleLocation(initialSearch)
  const { state, load, change, showArrivals } = useCalls(service, initialCalls)
  const { toast, show, dismiss } = useToast()
  const search = useRef<HTMLInputElement>(null)
  const shortcutsDialog = useRef<HTMLDialogElement>(null)
  const noteCount = useRef(0)

  const calls = useMemo(() => (state.status === 'ready' ? visibleCalls(state.confirmed, state.pending) : null), [state])
  const listed = useMemo(() => (calls ? filterCalls(calls, location) : []), [calls, location])
  const selected = calls?.find((c) => c.id === location.callId) ?? null
  const arrivedCount = state.status === 'ready' ? state.arrived.length : 0
  const isFiltered = location.branch !== null || location.desk !== null || location.query.trim() !== ''

  /** Shows the change at once, then offers undo, or a retry if the server refused it. */
  const update = async (call: Call, callChange: CallChange): Promise<boolean> => {
    const undo = invertChange(call, callChange)
    const changed = applyChange(call, callChange)
    show({
      kind: 'done',
      text: describeChange(callChange),
      ...(undo && { action: { label: 'Undo', run: () => void change(call.id, undo).then((ok) => ok || showProblem(changed, undo)) } }),
    })
    const accepted = await change(call.id, callChange)
    if (!accepted) showProblem(call, callChange)
    return accepted
  }
  const showProblem = (call: Call, callChange: CallChange) => {
    // A failed note goes back into its text box while that call is open, so a retry here would save it twice.
    const noteIsBackInForm = callChange.kind === 'add-note' && parseLocation(window.location.search).callId === call.id
    show({
      kind: 'problem',
      text: `Couldn’t save the change to ${call.callerName ?? call.phone}`,
      ...(!noteIsBackInForm && { action: { label: 'Try again', run: () => void update(call, callChange) } }),
    })
  }

  const reload = () => {
    dismiss()
    void load()
  }
  const focusRow = (callId: string) => requestAnimationFrame(() => {
    const row = document.getElementById(rowId(callId))
    row?.focus()
    row?.scrollIntoView({ block: 'nearest' })
  })
  const close = () => {
    if (!location.callId) return
    navigate({ callId: null })
    focusRow(location.callId)
  }
  const step = (by: 1 | -1) => {
    const index = listed.findIndex((c) => c.id === location.callId)
    const next = index === -1 ? listed[0] : listed[index + by]
    if (!next) return
    navigate({ callId: next.id }, { replace: location.callId !== null })
    focusRow(next.id)
  }
  const assign = (to: Call['assignee']) => {
    if (selected && selected.assignee !== to) void update(selected, { kind: 'assign', to })
  }
  const toggleDone = () => {
    if (!selected) return
    const to: FollowUp = selected.followUp === 'open' ? 'done' : 'open'
    void update(selected, { kind: 'set-follow-up', to })

    // If the call is about to leave this view, move on to its neighbour, so a queue can be cleared with one key.
    if (VIEWS[location.view].includes({ ...selected, followUp: to })) return
    const index = listed.findIndex((c) => c.id === selected.id)
    const next = index === -1 ? undefined : (listed[index + 1] ?? listed[index - 1])
    navigate({ callId: isWide() ? (next?.id ?? null) : null }, { replace: true })
    if (next) focusRow(next.id)
  }
  const addNote = async (text: string) =>
    selected
      ? update(selected, { kind: 'add-note', note: { id: `n-new-${++noteCount.current}`, author: ME, at: DEMO_NOW, text } })
      : false

  useShortcuts({
    j: () => step(1),
    k: () => step(-1),
    e: toggleDone,
    a: () => assign(ME),
    '/': () => search.current?.focus(),
    '?': () => shortcutsDialog.current?.showModal(),
    Escape: close,
  }, shortcutsOn)

  const list = () => {
    switch (state.status) {
      case 'loading': return <CallListSkeleton />
      case 'failed': return <Message urgent title="Calls didn’t load" text="Check your connection and try again. If you’re simulating a failure, set the network back to Normal first." action={{ label: 'Try again', run: reload }} />
      case 'ready':
        if (listed.length > 0) return <CallList calls={listed} location={location} onOpen={(callId) => navigate({ callId })} />
        if (isFiltered) return <Message title="No calls match" text="Try fewer words, or look in all branches and desks." action={{ label: 'Clear filters', run: () => navigate(NO_FILTERS) }} />
        return location.view === 'done'
          ? <Message title="Nothing done yet" text="Calls you mark as done are listed here." />
          : <Message title="All caught up" text="Nobody is waiting to hear back. New calls will show up here." />
    }
  }

  const detail = () => {
    if (!calls) return null
    if (selected) return <CallDetail key={selected.id} call={selected} onAssign={assign} onToggleDone={toggleDone} onAddNote={addNote} />
    if (location.callId) return <Message title="That call isn’t here" text="The link may be old, or the call may have been removed." action={{ label: 'Back to the list', run: close }} />
    return <BranchOverview calls={calls} onPick={(branch) => navigate({ branch, view: 'open' })} />
  }

  // On small screens an open call takes the whole page.
  const hiddenBehindCall = location.callId ? 'max-lg:hidden' : ''

  return (
    <div className="flex min-h-dvh flex-col lg:grid lg:h-dvh lg:grid-cols-[13.5rem_minmax(0,1fr)_minmax(20rem,25rem)]">
      <div className={`contents lg:flex lg:flex-col lg:justify-between lg:overflow-y-auto lg:border-r lg:border-line lg:bg-side lg:p-4 ${hiddenBehindCall}`}>
        <header className={`grid gap-3 px-4 pt-4 lg:gap-6 lg:p-0 ${hiddenBehindCall}`}>
          <p className="flex items-center gap-2 lg:px-1">
            <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true"><circle cx="16" cy="16" r="16" className="fill-brand" /><path d="M8 21a8 8 0 0 1 16 0z" className="fill-on-brand" /></svg>
            <span className="font-semibold">Lakeshore Auto</span>
          </p>
          <ViewNav location={location} calls={calls} onPick={(view) => navigate({ view, callId: null })} />
        </header>
        <footer className={`order-last border-t border-line p-4 lg:mt-8 lg:border-0 lg:p-1 ${hiddenBehindCall}`}>
          <SimulatePanel
            network={network} onReload={reload} onShowShortcuts={() => shortcutsDialog.current?.showModal()}
            onChange={(next) => { setNetwork(next); service.setNetwork(next) }}
          />
        </footer>
      </div>

      <main className={`@container flex min-w-0 flex-1 flex-col lg:min-h-0 ${hiddenBehindCall}`}>
        <header className="grid gap-4 border-b border-line px-4 pt-3 pb-4 lg:px-6 lg:pt-5">
          <div className="flex min-h-9 flex-wrap items-center justify-between gap-x-4">
            <h1 className="text-xl">{VIEWS[location.view].label}</h1>
            <div role="status">
              {arrivedCount > 0
                ? <button type="button" onClick={showArrivals} className="toast min-h-9 rounded-full bg-brand px-3.5 text-[0.8125rem] font-semibold text-on-brand">Show {arrivedCount} new {arrivedCount === 1 ? 'call' : 'calls'}</button>
                : <span className="text-[0.8125rem] text-muted">Monday, 11:42 am</span>}
            </div>
          </div>
          <SummaryBar summary={calls && summarize(calls)} loading={state.status === 'loading'} />
          <Toolbar filters={location} searchRef={search} onChange={(filters) => navigate(filters, { replace: true })} />
        </header>
        <div className="flex-1 lg:overflow-y-auto">
          <ErrorBoundary fallback={(retry) => <Message urgent title="The list stopped working" text="Nothing you saved is lost." action={{ label: 'Try again', run: retry }} />}>
            {list()}
          </ErrorBoundary>
        </div>
      </main>

      <aside aria-label="Call details" className={`min-w-0 lg:overflow-y-auto lg:border-l lg:border-line ${location.callId ? '' : 'max-lg:hidden'}`}>
        <button type="button" className="flex min-h-11 items-center gap-1.5 px-4 pt-2 font-medium lg:hidden" onClick={close}><Icon name="back" /> Back to the list</button>
        <ErrorBoundary key={location.callId} fallback={(retry) => <Message urgent title="This call couldn’t be shown" text="The rest of the list still works." action={{ label: 'Try again', run: retry }} />}>
          {detail()}
        </ErrorBoundary>
      </aside>

      <ToastArea toast={toast} onDismiss={dismiss} />
      <ShortcutsDialog ref={shortcutsDialog} enabled={shortcutsOn} onEnabledChange={setShortcutsOn} />
    </div>
  )
}

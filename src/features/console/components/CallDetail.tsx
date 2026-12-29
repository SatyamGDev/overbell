import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { BRANCHES, DEMO_NOW, DESKS, entriesOf, ME, TEAM } from '../model/directory'
import { clockTime, duration } from '../model/format'
import type { Call } from '../model/types'
import { Avatar } from './Avatar'
import { Icon } from './Icon'
import { isWide } from './isWide'
import { describeOutcome, OutcomeLabel } from './OutcomeLabel'

type Props = {
  call: Call
  onAssign: (to: Call['assignee']) => void
  onToggleDone: () => void
  /** Resolves to whether the note was saved. */
  onAddNote: (text: string) => Promise<boolean>
}

/** Render with a key of call.id, so a half-written note never follows you to another call. */
export function CallDetail({ call, onAssign, onToggleDone, onAddNote }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  const assignId = useId()

  // On small screens this replaces the list, so focus has to come along.
  useEffect(() => {
    if (!isWide()) heading.current?.focus()
  }, [])

  return (
    <article className="grid gap-6 p-4 pb-10 lg:p-6">
      <header>
        <h2 ref={heading} tabIndex={-1} className="text-xl outline-none">{call.callerName ?? 'Unknown caller'}</h2>
        <p className="text-muted tabular-nums">{call.phone}</p>
      </header>

      <blockquote className="text-lg leading-snug text-pretty">“{call.said}”</blockquote>

      <div className="grid gap-3">
        <div className="grid gap-1.5">
          <label htmlFor={assignId} className="text-[0.8125rem] text-muted">Assigned to</label>
          <div className="flex gap-2">
            <select
              id={assignId} className="field min-w-0 flex-1" value={call.assignee ?? ''}
              onChange={(e) => onAssign(entriesOf(TEAM).find(([id]) => id === e.target.value)?.[0] ?? null)}
            >
              <option value="">Nobody yet</option>
              {entriesOf(TEAM).map(([id, name]) => <option key={id} value={id}>{name}{id === ME ? ' (you)' : ''}</option>)}
            </select>
            {call.assignee !== ME && <button type="button" className="btn" onClick={() => onAssign(ME)}>Take it</button>}
          </div>
        </div>
        <DoneButton followUp={call.followUp} onClick={onToggleDone} />
      </div>

      <section>
        <h3>What happened</h3>
        <ol className="mt-3 grid gap-4">
          <li className="grid gap-0.5">
            <span className="flex flex-wrap items-center justify-between gap-x-3">
              <span className="font-medium"><OutcomeLabel outcome={call.outcome} /></span>
              <span className="text-[0.8125rem] text-muted tabular-nums">{clockTime(call.at)}, {call.at >= DEMO_NOW ? 'just now' : `${duration(DEMO_NOW - call.at)} ago`}</span>
            </span>
            <span className="text-muted">Called {DESKS[call.desk].toLowerCase()} at {BRANCHES[call.branch]}. {describeOutcome(call.outcome)}</span>
          </li>
          {call.notes.map((note) => (
            <li key={note.id} className="grid grid-cols-[1.5rem_1fr] gap-x-2.5">
              <Avatar who={note.author} />
              <div className="min-w-0">
                <p className="flex flex-wrap justify-between gap-x-3">
                  <span className="font-medium">{TEAM[note.author]}</span>
                  <span className="text-[0.8125rem] text-muted tabular-nums">{clockTime(note.at)}</span>
                </p>
                <p className="wrap-anywhere whitespace-pre-line">{note.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <NoteForm onAdd={onAddNote} />
    </article>
  )
}

function DoneButton({ followUp, onClick }: { followUp: Call['followUp']; onClick: () => void }) {
  if (followUp === 'open') {
    return <button type="button" className="btn btn-primary" onClick={onClick}><Icon name="check" /> Mark as done</button>
  }
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-muted">{followUp === 'done' ? 'Follow-up done.' : 'No follow-up needed.'}</p>
      <button type="button" className="btn" onClick={onClick}>{followUp === 'done' ? 'Reopen' : 'Add a follow-up'}</button>
    </div>
  )
}

function NoteForm({ onAdd }: { onAdd: (text: string) => Promise<boolean> }) {
  const [text, setText] = useState('')
  const id = useId()

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const note = text.trim()
    if (!note) return
    setText('')
    // Give the words back if saving failed, unless a new note has been started.
    if (!(await onAdd(note))) setText((current) => current || note)
  }

  return (
    <form onSubmit={submit} className="grid gap-1.5">
      <label htmlFor={id} className="text-[0.8125rem] text-muted">Add a note</label>
      <textarea
        id={id} rows={3} maxLength={500} className="field resize-y py-2" value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) e.currentTarget.form?.requestSubmit()
        }}
      />
      <button className="btn justify-self-start" disabled={!text.trim()}>Save note</button>
    </form>
  )
}

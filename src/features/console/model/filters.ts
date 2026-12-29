import { BRANCHES, DESKS, ME, TEAM } from './directory'
import type { BranchId, Call, DeskId } from './types'

export type View = 'open' | 'mine' | 'done' | 'all'
export type Filters = { view: View; branch: BranchId | null; desk: DeskId | null; query: string }

export const VIEWS: Record<View, { label: string; includes: (call: Call) => boolean }> = {
  open: { label: 'Needs follow-up', includes: (c) => c.followUp === 'open' },
  mine: { label: 'Assigned to me', includes: (c) => c.followUp === 'open' && c.assignee === ME },
  done: { label: 'Done', includes: (c) => c.followUp === 'done' },
  all: { label: 'All calls', includes: () => true },
}

const digits = (s: string) => s.replace(/\D/g, '')

function matchesQuery(call: Call, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  const haystack = [call.callerName, call.said, BRANCHES[call.branch], DESKS[call.desk], call.assignee && TEAM[call.assignee]]
  if (haystack.some((text) => text?.toLowerCase().includes(q))) return true
  // "555 0142" should find "(312) 555-0142".
  return /^[\d\s()+.-]+$/.test(q) && digits(q) !== '' && digits(call.phone).includes(digits(q))
}

/** Newest first. */
export function filterCalls(calls: Call[], { view, branch, desk, query }: Filters): Call[] {
  return calls
    .filter((c) => VIEWS[view].includes(c) && (!branch || c.branch === branch) && (!desk || c.desk === desk) && matchesQuery(c, query))
    .sort((a, b) => b.at - a.at)
}

export type Summary = { open: number; unassigned: number; oldestOpenAt: number | null; reachedPercent: number | null }

export function summarize(calls: Call[]): Summary {
  const open = calls.filter((c) => c.followUp === 'open')
  const reached = calls.filter((c) => c.outcome.kind === 'answered' || c.outcome.kind === 'backup')
  return {
    open: open.length,
    unassigned: open.filter((c) => c.assignee === null).length,
    oldestOpenAt: open.length > 0 ? Math.min(...open.map((c) => c.at)) : null,
    reachedPercent: calls.length > 0 ? Math.round((reached.length / calls.length) * 100) : null,
  }
}

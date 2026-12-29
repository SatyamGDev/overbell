import { applyChange } from '../model/changes'
import type { Call, CallChange } from '../model/types'

export type PendingChange = { id: string; callId: string; change: CallChange }

export type CallsState =
  | { status: 'loading' }
  | { status: 'failed' }
  | {
      status: 'ready'
      /** What the server last confirmed. Never edited optimistically. */
      confirmed: Call[]
      /** Changes on their way to the server, oldest first. */
      pending: PendingChange[]
      /** Calls that came in since loading, held back so the list doesn't move under the reader. */
      arrived: Call[]
    }

export type CallsAction =
  | { type: 'load-started' }
  | { type: 'load-failed' }
  | { type: 'loaded'; calls: Call[] }
  | { type: 'call-arrived'; call: Call }
  | { type: 'arrivals-shown' }
  | { type: 'change-sent'; pending: PendingChange }
  | { type: 'change-confirmed'; id: string }
  | { type: 'change-rejected'; id: string }

export function callsReducer(state: CallsState, action: CallsAction): CallsState {
  switch (action.type) {
    case 'load-started':
      return { status: 'loading' }
    case 'load-failed':
      return { status: 'failed' }
    case 'loaded':
      return { status: 'ready', confirmed: action.calls, pending: [], arrived: [] }
  }
  // Late replies can land while a reload is running. There is nothing to apply them to.
  if (state.status !== 'ready') return state

  switch (action.type) {
    case 'call-arrived': {
      const known = [...state.confirmed, ...state.arrived].some((c) => c.id === action.call.id)
      return known ? state : { ...state, arrived: [...state.arrived, action.call] }
    }
    case 'arrivals-shown':
      return { ...state, confirmed: [...state.confirmed, ...state.arrived], arrived: [] }
    case 'change-sent':
      return { ...state, pending: [...state.pending, action.pending] }
    case 'change-confirmed': {
      const done = state.pending.find((p) => p.id === action.id)
      if (!done) return state
      return {
        ...state,
        confirmed: state.confirmed.map((c) => (c.id === done.callId ? applyChange(c, done.change) : c)),
        pending: state.pending.filter((p) => p !== done),
      }
    }
    case 'change-rejected':
      return { ...state, pending: state.pending.filter((p) => p.id !== action.id) }
  }
}

/** What people see: confirmed calls with pending changes on top. Dropping a pending change is the rollback. */
export function visibleCalls(confirmed: Call[], pending: PendingChange[]): Call[] {
  if (pending.length === 0) return confirmed
  return confirmed.map((call) => pending.filter((p) => p.callId === call.id).reduce((c, p) => applyChange(c, p.change), call))
}

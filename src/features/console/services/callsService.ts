import type { Call, CallChange } from '../model/types'

/** The only way the console reaches the outside world. Swap the mock for a real API here. */
export type CallsService = {
  list: () => Promise<Call[]>
  update: (callId: string, change: CallChange) => Promise<void>
  /** Reports new calls as they come in. Returns a function that stops listening. */
  subscribe: (onCall: (call: Call) => void) => () => void
}

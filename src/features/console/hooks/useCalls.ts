import { useCallback, useEffect, useReducer, useRef } from 'react'
import type { Call, CallChange } from '../model/types'
import type { CallsService } from '../services/callsService'
import { callsReducer } from '../state/callsReducer'

/** Starts with the calls the server rendered, listens for new ones, and sends changes. Changes show at once and drop out if the server says no. */
export function useCalls(service: CallsService, initialCalls: Call[]) {
  const [state, dispatch] = useReducer(callsReducer, { status: 'ready', confirmed: initialCalls, pending: [], arrived: [] })
  const latestLoad = useRef(0)
  const nextChange = useRef(0)
  // One line per call, so two quick edits to the same call can't reach the server out of order.
  const lines = useRef(new Map<string, Promise<unknown>>())

  const load = useCallback(async () => {
    const thisLoad = ++latestLoad.current
    dispatch({ type: 'load-started' })
    try {
      // Let edits on their way finish first, or the new list could miss them.
      await Promise.all(lines.current.values())
      const calls = await service.list()
      if (thisLoad === latestLoad.current) dispatch({ type: 'loaded', calls })
    } catch {
      if (thisLoad === latestLoad.current) dispatch({ type: 'load-failed' })
    }
  }, [service])

  useEffect(() => service.subscribe((call) => dispatch({ type: 'call-arrived', call })), [service])

  /** Resolves to whether the server accepted the change. */
  const change = useCallback(async (callId: string, callChange: CallChange): Promise<boolean> => {
    const id = `change-${++nextChange.current}`
    dispatch({ type: 'change-sent', pending: { id, callId, change: callChange } })

    const request = (lines.current.get(callId) ?? Promise.resolve()).then(() => service.update(callId, callChange))
    const settled = request.then(() => true, () => false)
    lines.current.set(callId, settled)

    const accepted = await settled
    if (lines.current.get(callId) === settled) lines.current.delete(callId)
    dispatch({ type: accepted ? 'change-confirmed' : 'change-rejected', id })
    return accepted
  }, [service])

  const showArrivals = useCallback(() => dispatch({ type: 'arrivals-shown' }), [])

  return { state, load, change, showArrivals }
}

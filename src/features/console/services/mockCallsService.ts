import { applyChange } from '../model/changes'
import type { Call } from '../model/types'
import type { CallsService } from './callsService'
import { INCOMING_CALLS, SEED_CALLS } from './seed'

export type Network = 'normal' | 'slow' | 'failing'

const LATENCY: Record<Network, number> = { normal: 350, slow: 2500, failing: 700 }

type Arrival = { afterMs: number; call: Call }
type Options = { calls?: Call[]; incoming?: Arrival[]; wait?: (ms: number) => Promise<void> }

export type MockCallsService = CallsService & { setNetwork: (network: Network) => void }

/** Keeps changes in memory until the page is closed. The network can be made slow or broken on purpose. */
export function createMockCallsService({
  calls = SEED_CALLS,
  incoming = INCOMING_CALLS,
  wait = (ms) => new Promise((done) => setTimeout(done, ms)),
}: Options = {}): MockCallsService {
  let network: Network = 'normal'
  let stored = calls
  let queue = incoming

  const request = async () => {
    // Read once, so switching mid-request doesn't change a request already on its way.
    const current = network
    await wait(LATENCY[current])
    if (current === 'failing') throw new Error('Simulated network failure')
  }

  return {
    setNetwork: (next) => { network = next },
    async list() {
      await request()
      return stored
    },
    async update(callId, change) {
      await request()
      if (!stored.some((c) => c.id === callId)) throw new Error(`No call with id ${callId}`)
      stored = stored.map((c) => (c.id === callId ? applyChange(c, change) : c))
    },
    subscribe(onCall) {
      const timers = queue.map(({ afterMs, call }) =>
        setTimeout(() => {
          queue = queue.filter((a) => a.call !== call)
          stored = [...stored, call]
          onCall(call)
        }, afterMs),
      )
      return () => timers.forEach(clearTimeout)
    },
  }
}

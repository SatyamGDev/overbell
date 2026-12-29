/** Times are in minutes after 7:00 pm. */
export type RushCall = { at: number; talk: number; order: string }
export type RushMode = 'plain' | 'overbell'
export type RushOutcome = 'answered' | 'held' | 'texted' | 'missed'
export type RushResult = RushCall & { outcome: RushOutcome; waited: number }

type Options = { staff: number; mode: RushMode; maxHold: number }

/**
 * Plays a list of calls against a number of people answering phones.
 * Plain line: if everyone is busy, the caller hears a busy tone and is lost.
 * Overbell: a short wait is held, a long wait becomes a text with the order link.
 */
export function simulateRush(calls: RushCall[], { staff, mode, maxHold }: Options): RushResult[] {
  const freeAt = Array.from({ length: staff }, () => 0)

  return [...calls]
    .sort((a, b) => a.at - b.at)
    .map((call) => {
      const nextFree = Math.min(...freeAt)
      const waited = Math.max(0, nextFree - call.at)
      const canHold = mode === 'overbell' && waited <= maxHold

      if (waited > 0 && !canHold) {
        return { ...call, outcome: mode === 'plain' ? 'missed' : 'texted', waited: 0 }
      }
      freeAt[freeAt.indexOf(nextFree)] = call.at + waited + call.talk
      return { ...call, outcome: waited > 0 ? 'held' : 'answered', waited }
    })
}

export function countOutcomes(results: RushResult[]): Record<RushOutcome, number> {
  const counts = { answered: 0, held: 0, texted: 0, missed: 0 }
  for (const r of results) counts[r.outcome] += 1
  return counts
}

export function clock(minutesAfterSeven: number): string {
  const total = 7 * 60 + Math.floor(minutesAfterSeven)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

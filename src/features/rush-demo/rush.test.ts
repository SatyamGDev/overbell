import { describe, expect, it } from 'vitest'
import { site as pizzeria } from '../../../sites/pizzeria/site'
import { clock, countOutcomes, simulateRush } from './rush'

describe('simulateRush', () => {
  const calls = [
    { at: 0, talk: 3, order: 'a' },
    { at: 1, talk: 3, order: 'b' },
    { at: 2.5, talk: 3, order: 'c' },
  ]
  it('loses every caller who finds a plain line busy', () => {
    const r = simulateRush(calls, { staff: 1, mode: 'plain', maxHold: 1 })
    expect(r.map((c) => c.outcome)).toEqual(['answered', 'missed', 'missed'])
  })
  it('holds short waits and texts long ones', () => {
    const r = simulateRush(calls, { staff: 1, mode: 'overbell', maxHold: 1 })
    expect(r.map((c) => c.outcome)).toEqual(['answered', 'texted', 'held'])
    expect(r[2]?.waited).toBe(0.5)
  })
  it('accounts for every call and never misses one with Overbell, at any staffing', () => {
    if (pizzeria.demo.kind !== 'rush') throw new Error('expected rush demo')
    for (const staff of [1, 2, 3]) {
      const counts = countOutcomes(simulateRush(pizzeria.demo.calls, { staff, mode: 'overbell', maxHold: pizzeria.demo.maxHold }))
      expect(counts.missed).toBe(0)
      expect(counts.answered + counts.held + counts.texted).toBe(pizzeria.demo.calls.length)
    }
  })
  it('formats the clock', () => expect(clock(9.7)).toBe('7:09'))
})

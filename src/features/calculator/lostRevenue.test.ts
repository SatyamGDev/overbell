import { describe, expect, it } from 'vitest'
import { lostRevenue } from './lostRevenue'

describe('lostRevenue', () => {
  it('multiplies missed calls, buy rate, value and locations over a year', () => {
    const r = lostRevenue({ missedPerWeek: 10, averageValue: 30, buyRate: 50, locations: 2 })
    expect(r).toEqual({ salesPerYear: 520, perYear: 15600, perMonth: 1300 })
  })
  it('is zero when no calls are missed', () => {
    expect(lostRevenue({ missedPerWeek: 0, averageValue: 30, buyRate: 50, locations: 2 }).perYear).toBe(0)
  })
})

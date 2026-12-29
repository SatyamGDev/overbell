import { describe, expect, it } from 'vitest'
import { SEED_CALLS } from '../services/seed'
import { filterCalls, summarize, type Filters } from './filters'
import { clockTime, duration } from './format'
import { formatLocation, parseLocation, type ConsoleLocation } from './location'

const all: Filters = { view: 'all', branch: null, desk: null, query: '' }

describe('filterCalls', () => {
  it('lists newest first', () => {
    const times = filterCalls(SEED_CALLS, all).map((c) => c.at)
    expect(times).toEqual([...times].sort((a, b) => b - a))
  })
  it('combines view, branch and desk', () => {
    const found = filterCalls(SEED_CALLS, { ...all, view: 'open', branch: 'airport-road', desk: 'service' })
    expect(found.length).toBeGreaterThan(0)
    expect(found.every((c) => c.followUp === 'open' && c.branch === 'airport-road' && c.desk === 'service')).toBe(true)
  })
  it.each([['RENEE', 'c-1041'], ['555 0142', 'c-1041'], ['tonneau', 'c-1028']])('finds "%s"', (query, id) => {
    expect(filterCalls(SEED_CALLS, { ...all, query }).map((c) => c.id)).toEqual([id])
  })
  it('does not treat words with digits as phone numbers', () => {
    expect(filterCalls(SEED_CALLS, { ...all, query: 'zz 1' })).toEqual([])
  })
})

describe('summarize', () => {
  it('has no oldest call or percentage when there are no calls', () => {
    expect(summarize([])).toEqual({ open: 0, unassigned: 0, oldestOpenAt: null, reachedPercent: null })
  })
})

describe('location', () => {
  it('survives a round trip', () => {
    const location: ConsoleLocation = { view: 'mine', branch: 'west-park', desk: 'parts', query: 'key & fob', callId: 'c-1023' }
    expect(parseLocation(formatLocation(location))).toEqual(location)
  })
  it('falls back to defaults for values it does not know', () => {
    expect(parseLocation('?view=toString&branch=mars')).toEqual({ view: 'open', branch: null, desk: null, query: '', callId: null })
  })
})

describe('format', () => {
  it.each([[0, '12:00 am'], [702, '11:42 am'], [785, '1:05 pm']])('writes %i as %s', (m, text) => expect(clockTime(m)).toBe(text))
  it.each([[4, '4 min'], [60, '1 h'], [135, '2 h 15 min']])('writes %i minutes as %s', (m, text) => expect(duration(m)).toBe(text))
})

describe('seed data', () => {
  it('uses unique ids and only fictional phone numbers', () => {
    expect(new Set(SEED_CALLS.map((c) => c.id)).size).toBe(SEED_CALLS.length)
    expect(SEED_CALLS.every((c) => /555-01\d\d$/.test(c.phone))).toBe(true)
  })
})

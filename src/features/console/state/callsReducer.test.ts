import { describe, expect, it } from 'vitest'
import { invertChange } from '../model/changes'
import type { CallChange } from '../model/types'
import { INCOMING_CALLS, SEED_CALLS } from '../services/seed'
import { callsReducer, visibleCalls, type CallsAction, type CallsState } from './callsReducer'

const call = SEED_CALLS[0]!
const arrival = INCOMING_CALLS[0]!.call
const ready: CallsState = { status: 'ready', confirmed: [call], pending: [], arrived: [] }

const run = (...actions: CallsAction[]) => {
  const state = actions.reduce(callsReducer, ready)
  if (state.status !== 'ready') throw new Error('expected calls to be ready')
  return state
}
const send = (id: string, change: CallChange): CallsAction => ({ type: 'change-sent', pending: { id, callId: call.id, change } })
const seen = (state: ReturnType<typeof run>) => visibleCalls(state.confirmed, state.pending)[0]!

const assign: CallChange = { kind: 'assign', to: 'dana' }
const finish: CallChange = { kind: 'set-follow-up', to: 'done' }

describe('optimistic changes', () => {
  it('shows a change before the server confirms it', () => {
    const state = run(send('1', assign))
    expect(seen(state).assignee).toBe('dana')
    expect(state.confirmed[0]?.assignee).toBeNull()
  })
  it('keeps the change once confirmed', () => {
    const state = run(send('1', assign), { type: 'change-confirmed', id: '1' })
    expect(state.pending).toEqual([])
    expect(state.confirmed[0]?.assignee).toBe('dana')
  })
  it('rolls back only the rejected change when two overlap', () => {
    const state = run(send('1', assign), send('2', finish), { type: 'change-rejected', id: '1' })
    expect(seen(state)).toMatchObject({ assignee: null, followUp: 'done' })
  })
  it('restores the original call when undone', () => {
    const undo = invertChange(call, finish)
    if (!undo) throw new Error('expected an undo')
    expect(seen(run(send('1', finish), send('2', undo)))).toEqual(call)
  })
  it('ignores replies that land during a reload', () => {
    const loading: CallsState = { status: 'loading' }
    expect(callsReducer(loading, { type: 'change-confirmed', id: '1' })).toBe(loading)
  })
})

describe('incoming calls', () => {
  it('holds new calls back until asked for', () => {
    const waiting = run({ type: 'call-arrived', call: arrival })
    expect(waiting.confirmed).toHaveLength(1)
    const shown = callsReducer(waiting, { type: 'arrivals-shown' })
    expect(shown).toMatchObject({ confirmed: [call, arrival], arrived: [] })
  })
  it('does not list the same call twice', () => {
    expect(run({ type: 'call-arrived', call }).arrived).toEqual([])
  })
})

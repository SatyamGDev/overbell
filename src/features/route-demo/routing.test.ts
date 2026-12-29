import { describe, expect, it } from 'vitest'
import { site as dealership } from '../../../sites/dealership/site'
import { routeCall, type DeskInfo } from './routing'

describe('routeCall', () => {
  if (dealership.demo.kind !== 'route') throw new Error('expected route demo')
  const { callers, desks } = dealership.demo
  it.each(callers)('sends "$says" to $needs', (caller) => {
    expect(routeCall(caller, desks, { firstBusy: false, closed: false }).desk.id).toBe(caller.needs)
  })
  it('rings the backup when the first person is busy', () => {
    const r = routeCall(callers[0]!, desks, { firstBusy: true, closed: false })
    expect(r.ending).toBe('answered')
    expect(r.steps.at(-1)?.text).toContain(r.desk.backup)
  })
  it('texts back when closed, even if the desk was busy too', () => {
    expect(routeCall(callers[0]!, desks, { firstBusy: true, closed: true }).ending).toBe('texted')
  })
  it('fails loudly when a desk is missing from the config', () => {
    expect(() => routeCall({ says: '', needs: 'parts' }, [] as DeskInfo[], { firstBusy: false, closed: false })).toThrow()
  })
})

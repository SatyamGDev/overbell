import { describe, expect, it } from 'vitest'
import { validateBooking } from './validateBooking'

const good = { name: ' Ana ', business: 'Mill Street Pizza', phone: '(555) 010-0142' }

describe('validateBooking', () => {
  it('returns trimmed values when everything is filled in', () => {
    expect(validateBooking(good)).toEqual({ ok: true, request: { ...good, name: 'Ana' } })
  })
  it('reports every problem at once', () => {
    const r = validateBooking({ name: ' ', business: '', phone: '' })
    expect(r.ok ? [] : Object.keys(r.errors)).toEqual(['name', 'business', 'phone'])
  })
  it.each(['12345', 'call me', '1234567890123456'])('rejects "%s" as a phone number', (phone) => {
    expect(validateBooking({ ...good, phone }).ok).toBe(false)
  })
})

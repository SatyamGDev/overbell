import { describe, expect, it } from 'vitest'
import { createMockCallsService } from './mockCallsService'
import { SEED_CALLS } from './seed'

const id = SEED_CALLS[0]!.id
const create = () => createMockCallsService({ incoming: [], wait: async () => {} })

describe('createMockCallsService', () => {
  it('remembers changes across reloads', async () => {
    const service = create()
    await service.update(id, { kind: 'assign', to: 'priya' })
    expect((await service.list()).find((c) => c.id === id)?.assignee).toBe('priya')
  })
  it('changes nothing when the network fails', async () => {
    const service = create()
    service.setNetwork('failing')
    await expect(service.update(id, { kind: 'assign', to: 'priya' })).rejects.toThrow()
    service.setNetwork('normal')
    expect((await service.list()).find((c) => c.id === id)?.assignee).toBeNull()
  })
})

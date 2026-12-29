import { describe, expect, it } from 'vitest'
import { arc, FLOATS_PER_VERTEX, lathe } from './geometry'
import { lookAt, multiply, place } from './matrix'
import { press, RING_SECONDS, wave, wobble } from './motion'

describe('lathe', () => {
  it('points the normals of a cylinder straight out', () => {
    const { vertices } = lathe([[1, 0], [1, 1]], 4)
    for (let i = 0; i < vertices.length; i += FLOATS_PER_VERTEX) {
      expect(vertices[i + 3]).toBeCloseTo(vertices[i] ?? NaN)
      expect(vertices[i + 4]).toBeCloseTo(0)
      expect(vertices[i + 5]).toBeCloseTo(vertices[i + 2] ?? NaN)
    }
  })
  it('only refers to vertices that exist', () => {
    const { vertices, indices } = lathe(arc(1, 1, 0, Math.PI / 2))
    expect(Math.max(...indices)).toBe(vertices.length / FLOATS_PER_VERTEX - 1)
  })
})

describe('matrix', () => {
  it('moves the eye to the origin', () => {
    const moved = multiply(lookAt([0, 2, 5], [0, 0, 0]), place([0, 2, 5]))
    expect(Math.hypot(...moved.slice(12, 15))).toBeCloseTo(0)
  })
})

describe('motion', () => {
  it('is at rest before and after a ring', () => {
    for (const t of [-1, RING_SECONDS, 60]) expect([wobble(t), press(t), wave(t, 0)]).toEqual([0, 0, null])
  })
})

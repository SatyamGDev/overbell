/** A point on an outline: distance from the axis, then height. */
export type ProfilePoint = readonly [radius: number, height: number]

export type Mesh = { vertices: Float32Array<ArrayBuffer>; indices: Uint16Array<ArrayBuffer> }

/** Position and normal, three numbers each. */
export const FLOATS_PER_VERTEX = 6

/**
 * Spins an outline around the vertical axis, like clay on a wheel.
 * Outlines run from bottom to top, so normals point outwards.
 */
export function lathe(profile: readonly ProfilePoint[], segments = 96): Mesh {
  const rows = profile.length
  const vertices = new Float32Array(rows * (segments + 1) * FLOATS_PER_VERTEX)
  const indices = new Uint16Array((rows - 1) * segments * 6)

  let v = 0
  profile.forEach(([radius, height], row) => {
    // The slope between both neighbours gives a smooth normal.
    const [r0, h0] = profile[Math.max(0, row - 1)] ?? [radius, height]
    const [r1, h1] = profile[Math.min(rows - 1, row + 1)] ?? [radius, height]
    const length = Math.hypot(r1 - r0, h1 - h0) || 1
    const outwards = (h1 - h0) / length
    const upwards = (r0 - r1) / length

    for (let s = 0; s <= segments; s++) {
      const angle = (s / segments) * Math.PI * 2
      const x = Math.cos(angle)
      const z = Math.sin(angle)
      vertices.set([radius * x, height, radius * z, outwards * x, upwards, outwards * z], v)
      v += FLOATS_PER_VERTEX
    }
  })

  let i = 0
  for (let row = 0; row < rows - 1; row++) {
    for (let s = 0; s < segments; s++) {
      const a = row * (segments + 1) + s
      const b = a + segments + 1
      indices.set([a, b, a + 1, a + 1, b, b + 1], i)
      i += 6
    }
  }
  return { vertices, indices }
}

/** Part of an ellipse as an outline, from one angle to another. */
export function arc(radius: number, height: number, from: number, to: number, base = 0, steps = 28): ProfilePoint[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = from + ((to - from) * i) / steps
    return [Math.max(0, radius * Math.cos(angle)), base + height * Math.sin(angle)] as const
  })
}

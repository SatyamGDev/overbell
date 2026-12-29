/** 4×4 matrices in the column order WebGL expects. Only what the bell needs. */
export type Matrix = readonly number[]
export type Vector = readonly [number, number, number]

export function multiply(a: Matrix, b: Matrix): Matrix {
  return Array.from({ length: 16 }, (_, i) => {
    const row = i % 4
    const column = i - row
    let sum = 0
    for (let k = 0; k < 4; k++) sum += (a[row + k * 4] ?? 0) * (b[column + k] ?? 0)
    return sum
  })
}

/** Scale, then turn around the x and z axes, then move. */
export function place([x, y, z]: Vector, scale = 1, turnX = 0, turnZ = 0): Matrix {
  const [cx, sx, cz, sz] = [Math.cos(turnX), Math.sin(turnX), Math.cos(turnZ), Math.sin(turnZ)]
  return [
    cz * scale, sz * cx * scale, sz * sx * scale, 0,
    -sz * scale, cz * cx * scale, cz * sx * scale, 0,
    0, -sx * scale, cx * scale, 0,
    x, y, z, 1,
  ]
}

export function perspective(fieldOfView: number, aspect: number, near: number, far: number): Matrix {
  const f = 1 / Math.tan(fieldOfView / 2)
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]
}

const subtract = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const cross = (a: Vector, b: Vector): Vector => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const normalize = (a: Vector): Vector => {
  const length = Math.hypot(...a) || 1
  return [a[0] / length, a[1] / length, a[2] / length]
}

export function lookAt(eye: Vector, target: Vector): Matrix {
  const back = normalize(subtract(eye, target))
  const right = normalize(cross([0, 1, 0], back))
  const up = cross(back, right)
  return [
    right[0], up[0], back[0], 0,
    right[1], up[1], back[1], 0,
    right[2], up[2], back[2], 0,
    -dot(right, eye), -dot(up, eye), -dot(back, eye), 1,
  ]
}

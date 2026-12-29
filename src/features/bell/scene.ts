import { arc, FLOATS_PER_VERTEX, lathe, type ProfilePoint } from './geometry'
import { lookAt, multiply, perspective, place, type Matrix, type Vector } from './matrix'
import { press, RING_SECONDS, wave, wobble } from './motion'

export type BellScene = {
  ring: () => void
  /** Pointer position over the scene, from -1 to 1 on each axis. */
  point: (x: number, y: number) => void
  destroy: () => void
}

const VERTEX = `
attribute vec3 position, normal;
uniform mat4 camera, model;
varying vec3 vWorld, vNormal;
varying float vRadius;
void main() {
  vec4 world = model * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(model) * normal;
  vRadius = length(position.xz);
  gl_Position = camera * world;
}`

// There are no image files. The metal reflects a studio made of a few soft lights.
const FRAGMENT = `
precision highp float;
uniform vec3 eye, color;
uniform float alpha, metal;
uniform int kind;
varying vec3 vWorld, vNormal;
varying float vRadius;

float light(vec3 r, vec3 from, float inner, float outer) {
  return smoothstep(outer, inner, dot(r, normalize(from)));
}
void main() {
  if (kind == 1) { // Shadow on the table
    float fade = 1.0 - smoothstep(0.55, 1.0, vRadius);
    gl_FragColor = vec4(color, 1.0) * fade * alpha;
    return;
  }
  if (kind == 2) { // Sound wave
    gl_FragColor = vec4(color, 1.0) * alpha;
    return;
  }
  vec3 n = normalize(vNormal);
  vec3 v = normalize(eye - vWorld);
  vec3 r = reflect(-v, n);
  float rim = pow(1.0 - max(dot(n, v), 0.0), 4.0);

  float sky = smoothstep(-0.25, 0.9, r.y);
  float window = light(r, vec3(-0.7, 0.75, 0.55), 0.95, 0.88);
  float strip = light(r, vec3(0.95, 0.35, 0.4), 0.985, 0.955);
  vec3 shade = color * color * vec3(0.55, 0.42, 0.35);
  vec3 polished = mix(mix(shade, color * 1.12, sky), vec3(1.0, 0.97, 0.88), window * 0.85 + strip * 0.6);

  float sun = max(dot(n, normalize(vec3(-0.6, 1.0, 0.7))) * 0.5 + 0.5, 0.0);
  vec3 painted = color * (0.45 + 0.7 * sun) + vec3(window * 0.35);

  vec3 result = mix(painted, polished, metal) + rim * 0.18;
  gl_FragColor = vec4(result, 1.0);
}`

const KIND = { solid: 0, shadow: 1, wave: 2 } as const

const BRASS: Vector = [1, 0.74, 0.1]
const IRON: Vector = [0.13, 0.15, 0.18]
/** One call for each part of the project: pizzeria, dealership, console. */
const CALLS: Vector[] = [[0.81, 0.12, 0.09], [0.07, 0.31, 0.66], [0.13, 0.15, 0.18]]

const DOME: ProfilePoint[] = [[0.98, 0], [1.05, 0.01], [1.07, 0.04], [1.05, 0.075], [1, 0.09], ...arc(0.99, 0.7, 0.03, 1.48, 0.09, 40)]
const BASE: ProfilePoint[] = [[1.14, -0.3], [1.19, -0.27], [1.2, -0.23], [1.18, -0.18], [1.12, -0.16], [0.4, -0.14], [0.3, -0.1], [0.28, 0.1]]
const BUTTON: ProfilePoint[] = [[0.055, 0], [0.055, 0.17], [0.12, 0.17], [0.155, 0.19], [0.165, 0.22], [0.15, 0.26], [0.1, 0.285], [0, 0.295]]

const DRIFT_SECONDS = 4.5

/** Compiles the program, or returns null when this browser can't run it. */
function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const program = gl.createProgram()
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)
    if (!shader) return null
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

/** Draws the bell. Frames are only drawn while something moves, so a resting bell costs nothing. */
export function createBellScene(canvas: HTMLCanvasElement): BellScene | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true })
  const program = gl && createProgram(gl)
  if (!gl || !program) return null

  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const at = (name: string) => gl.getUniformLocation(program, name)
  const uniforms = { camera: at('camera'), model: at('model'), eye: at('eye'), color: at('color'), alpha: at('alpha'), metal: at('metal'), kind: at('kind') }
  const position = gl.getAttribLocation(program, 'position')
  const normal = gl.getAttribLocation(program, 'normal')
  gl.enableVertexAttribArray(position)
  gl.enableVertexAttribArray(normal)

  const upload = (profile: readonly ProfilePoint[], segments?: number) => {
    const mesh = lathe(profile, segments)
    const vertices = gl.createBuffer()
    const indices = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW)
    return { vertices, indices, count: mesh.indices.length }
  }
  const meshes = {
    dome: upload(DOME),
    base: upload(BASE),
    button: upload(BUTTON, 48),
    call: upload(arc(1, 1, -Math.PI / 2, Math.PI / 2, 0, 20), 32),
    shadow: upload([[1, 0], [0, 0]]),
    wave: upload([[1, 0], [0.985, 0]]),
  }

  type Look = { color: Vector; alpha?: number; metal?: number; kind?: keyof typeof KIND }
  const draw = (mesh: (typeof meshes)[keyof typeof meshes], model: Matrix, { color, alpha = 1, metal = 0, kind = 'solid' }: Look) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.vertices)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, mesh.indices)
    const stride = FLOATS_PER_VERTEX * 4
    gl.vertexAttribPointer(position, 3, gl.FLOAT, false, stride, 0)
    gl.vertexAttribPointer(normal, 3, gl.FLOAT, false, stride, 12)
    gl.uniformMatrix4fv(uniforms.model, false, model)
    gl.uniform3fv(uniforms.color, color)
    gl.uniform1f(uniforms.alpha, alpha)
    gl.uniform1f(uniforms.metal, metal)
    gl.uniform1i(uniforms.kind, KIND[kind])
    // Flat, see-through shapes mustn't hide what's behind them.
    gl.depthMask(kind === 'solid')
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0)
  }

  let frame = 0
  let last = 0
  let rungAt = -Infinity
  let driftUntil = performance.now() / 1000 + DRIFT_SECONDS
  let speed = 0
  // public/bell.webp shows the first frame. If the first frame changes, save a new picture.
  let orbit = 0.5
  const look = { x: 0, y: 0, toX: 0, toY: 0 }

  const render = (now: number) => {
    const sinceRing = now - rungAt
    const eye: Vector = [Math.sin(look.x * 0.45) * 5.6, 2.35 - look.y * 0.8, Math.cos(look.x * 0.45) * 5.6]
    const camera = multiply(perspective(0.6, canvas.width / canvas.height, 0.1, 30), lookAt(eye, [0, 0.22, 0]))

    gl.viewport(0, 0, canvas.width, canvas.height)
    // The depth buffer only clears while it can be written to.
    gl.depthMask(true)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    gl.uniformMatrix4fv(uniforms.camera, false, camera)
    gl.uniform3fv(uniforms.eye, eye)

    draw(meshes.shadow, place([0.08, -0.31, 0.06], 1.75), { color: [0.09, 0.14, 0.17], alpha: 0.28, kind: 'shadow' })
    draw(meshes.base, place([0, 0, 0]), { color: IRON })

    // The dome rocks around its stem, and the button rides on top of it.
    const tilt = wobble(sinceRing)
    const top = 0.77 - press(sinceRing) * 0.1
    draw(meshes.dome, place([0, 0, 0], 1, tilt * 0.5, tilt), { color: BRASS, metal: 1 })
    draw(meshes.button, place([-Math.sin(tilt) * top, Math.cos(tilt) * top, Math.sin(tilt * 0.5) * top], 1, tilt * 0.5, tilt), { color: BRASS, metal: 1 })

    CALLS.forEach((color, i) => {
      const angle = orbit + (i / CALLS.length) * Math.PI * 2
      const spot: Vector = [Math.cos(angle) * 1.72, 0.3 + Math.sin(angle * 2) * 0.16, Math.sin(angle) * 1.72]
      draw(meshes.shadow, place([spot[0], -0.3, spot[2]], 0.24), { color: [0.09, 0.14, 0.17], alpha: 0.2, kind: 'shadow' })
      draw(meshes.call, place(spot, 0.13), { color })
    })

    for (const delay of [0, 0.18, 0.36]) {
      const w = wave(sinceRing, delay)
      if (w) draw(meshes.wave, place([0, 0.12, 0], w.scale), { color: [0.85, 0.58, 0], alpha: w.alpha, kind: 'wave' })
    }
  }

  const tick = (ms: number) => {
    const now = ms / 1000
    const elapsed = Math.min(0.05, now - last)
    last = now

    const ease = 1 - Math.exp(-7 * elapsed)
    look.x += (look.toX - look.x) * ease
    look.y += (look.toY - look.y) * ease
    speed += ((now < driftUntil ? 0.75 : 0) - speed) * (1 - Math.exp(-1.8 * elapsed))
    orbit += speed * elapsed
    render(now)

    const moving = speed > 0.004 || now - rungAt < RING_SECONDS || Math.abs(look.toX - look.x) + Math.abs(look.toY - look.y) > 0.002
    frame = moving ? requestAnimationFrame(tick) : 0
  }
  const wake = () => {
    if (frame) return
    last = performance.now() / 1000
    frame = requestAnimationFrame(tick)
  }

  const resize = () => {
    const scale = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale))
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale))
    // Changing the size clears the canvas, so draw again straight away.
    render(performance.now() / 1000)
  }
  const resizing = new ResizeObserver(resize)
  resizing.observe(canvas)
  resize()
  wake()

  return {
    ring() {
      rungAt = performance.now() / 1000
      driftUntil = rungAt + RING_SECONDS
      speed = 2.4
      wake()
    },
    point(x, y) {
      look.toX = x
      look.toY = y
      wake()
    },
    destroy() {
      cancelAnimationFrame(frame)
      resizing.disconnect()
      for (const { vertices, indices } of Object.values(meshes)) {
        gl.deleteBuffer(vertices)
        gl.deleteBuffer(indices)
      }
      gl.deleteProgram(program)
    },
  }
}

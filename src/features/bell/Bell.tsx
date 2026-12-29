import { useEffect, useRef, useState, type PointerEvent } from 'react'
import type { BellScene } from './scene'

/** Each ring is a call, and every call ends one of these ways. */
const ENDINGS = [
  'Picked up at Mill Street in four seconds.',
  'Service was busy, so a second person picked up.',
  'Both phones were busy. The caller got a link to order.',
]

/**
 * A reception bell you can ring. It starts as a picture of the scene's first frame, so the switch to live 3D is invisible.
 * The picture is all that people see with reduced motion or without WebGL.
 */
export function Bell({ className = '' }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scene = useRef<BellScene | null>(null)
  const rungEarly = useRef(false)
  const [isLive, setIsLive] = useState(false)
  const [rings, setRings] = useState(0)

  useEffect(() => {
    const element = canvas.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stop = new AbortController()
    const { signal } = stop
    const showPicture = () => setIsLive(false)
    element.addEventListener('webglcontextlost', showPicture, { signal })

    let started = false
    const start = async () => {
      if (started) return
      started = true
      try {
        const { createBellScene } = await import('./scene')
        if (signal.aborted) return
        scene.current = createBellScene(element)
        setIsLive(scene.current !== null)
        if (rungEarly.current) scene.current?.ring()
      } catch {
        showPicture()
      }
    }
    // Starting WebGL can block a slow phone for half a second, so touch screens wait for the first touch or scroll.
    if (window.matchMedia('(pointer: coarse)').matches) {
      for (const event of ['pointerdown', 'scroll']) window.addEventListener(event, start, { signal, once: true, passive: true })
    } else {
      void start()
    }

    return () => {
      stop.abort()
      scene.current?.destroy()
      scene.current = null
    }
  }, [])

  const ring = () => {
    if (scene.current) scene.current.ring()
    else rungEarly.current = true
    setRings((n) => n + 1)
  }
  const follow = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    scene.current?.point(((e.clientX - box.left) / box.width) * 2 - 1, ((e.clientY - box.top) / box.height) * 2 - 1)
  }

  return (
    <div className={`text-center ${className}`}>
      <button
        type="button" aria-label="Ring the bell" onClick={ring} onPointerMove={follow} onPointerLeave={() => scene.current?.point(0, 0)}
        className="relative block aspect-[4/3] w-full touch-manipulation rounded-3xl"
      >
        {/* Lives in /public, because prerendered HTML can't know a hashed file name. */}
        <img src="./bell.webp" alt="" width={1152} height={864} className={`absolute inset-0 size-full ${isLive ? 'invisible' : ''}`} />
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 size-full ${isLive ? '' : 'invisible'}`} />
      </button>
      <p role="status" className="mx-auto min-h-[3.2em] max-w-xs text-balance sm:min-h-[1.6em] sm:max-w-none">
        {rings === 0 ? 'Ring it. Every ring is a call.' : ENDINGS[(rings - 1) % ENDINGS.length]}
      </p>
    </div>
  )
}

/** How long a ring is visible, in seconds. After this, the bell is at rest. */
export const RING_SECONDS = 2.2

/** Tilt of the dome in radians: a quick wobble that dies away. */
export function wobble(seconds: number): number {
  if (seconds < 0 || seconds >= RING_SECONDS) return 0
  const fadeOut = 1 - seconds / RING_SECONDS
  return Math.sin(seconds * 26) * Math.exp(-2.6 * seconds) * fadeOut * 0.13
}

/** How far the button on top is pressed, from 0 to 1. */
export function press(seconds: number): number {
  if (seconds < 0 || seconds >= 0.28) return 0
  return Math.sin((seconds / 0.28) * Math.PI)
}

/** One sound wave: how wide it is and how visible. Null before it starts and after it ends. */
export function wave(seconds: number, delay: number): { scale: number; alpha: number } | null {
  const progress = (seconds - delay) / 1.3
  if (progress <= 0 || progress >= 1) return null
  const eased = 1 - (1 - progress) ** 3
  return { scale: 1.15 + eased * 1.15, alpha: (1 - progress) ** 1.5 }
}

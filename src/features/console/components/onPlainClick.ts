import type { MouseEvent } from 'react'

/** Handles a normal click in the page, and leaves "open in a new tab" clicks to the browser. */
export const onPlainClick = (run: () => void) => (e: MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
  e.preventDefault()
  run()
}

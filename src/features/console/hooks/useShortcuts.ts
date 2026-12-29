import { useEffect, useEffectEvent } from 'react'

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable]') !== null

/** Single-key shortcuts for the whole page. They stay out of the way of typing, dialogs and browser shortcuts. */
export function useShortcuts(shortcuts: Record<string, () => void>, enabled: boolean) {
  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target) || document.querySelector('dialog[open]')) return
    const run = Object.hasOwn(shortcuts, e.key) ? shortcuts[e.key] : undefined
    if (!run) return
    e.preventDefault()
    run()
  })

  useEffect(() => {
    if (!enabled) return
    const listener = (e: KeyboardEvent) => onKeyDown(e)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [enabled])
}

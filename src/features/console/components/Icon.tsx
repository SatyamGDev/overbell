const PATHS = {
  phone: 'M4.5 2.5h2l1 3-1.5 1a7 7 0 0 0 3.5 3.5l1-1.5 3 1v2a1.5 1.5 0 0 1-1.6 1.5A10.5 10.5 0 0 1 3 4.1a1.5 1.5 0 0 1 1.5-1.6Z',
  person: 'M8 8a2.75 2.75 0 1 0 0-5.5A2.75 2.75 0 0 0 8 8Zm-5 5.5a5 5 0 0 1 10 0',
  text: 'M2.5 3.5h11v7h-6l-3 2.5v-2.5h-2Z',
  hangup: 'M4 4l8 8M12 4l-8 8',
  check: 'M3 8.5l3.5 3.5L13 4.5',
  back: 'M10 3L5 8l5 5',
} as const

export type IconName = keyof typeof PATHS

/** Always sits beside a text label, so it's hidden from screen readers. */
export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-4 shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  )
}

import type { Ref } from 'react'

const SHORTCUTS = [
  { keys: ['J', 'K'], does: 'Next or previous call' },
  { keys: ['E'], does: 'Mark as done, or reopen' },
  { keys: ['A'], does: 'Assign to me' },
  { keys: ['/'], does: 'Search' },
  { keys: ['Esc'], does: 'Close the call' },
  { keys: ['?'], does: 'Show this list' },
]

type Props = { ref: Ref<HTMLDialogElement>; enabled: boolean; onEnabledChange: (enabled: boolean) => void }

export function ShortcutsDialog({ ref, enabled, onEnabledChange }: Props) {
  return (
    <dialog
      ref={ref} aria-labelledby="shortcuts-title" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="w-[min(100%-2rem,24rem)] rounded-xl border border-line bg-surface text-ink shadow-xl"
    >
      <form method="dialog" className="p-6">
        <h2 id="shortcuts-title" className="text-lg">Keyboard shortcuts</h2>
        <dl className="mt-3 divide-y divide-line">
          {SHORTCUTS.map(({ keys, does }) => (
            <div key={does} className="flex flex-row-reverse items-center justify-between py-2">
              <dt className="flex gap-1">{keys.map((k) => <kbd key={k} className="key">{k}</kbd>)}</dt>
              <dd>{does}</dd>
            </div>
          ))}
        </dl>
        {/* Single-key shortcuts misfire with speech input, so they need an off switch (WCAG 2.1.4). */}
        <label className="mt-3 flex min-h-11 items-center gap-2.5">
          <input type="checkbox" className="size-4 accent-ink" checked={enabled} onChange={(e) => onEnabledChange(e.target.checked)} />
          Use keyboard shortcuts
        </label>
        <button className="btn mt-3 w-full">Close</button>
      </form>
    </dialog>
  )
}

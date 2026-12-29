import type { SiteConfig } from '../types'

export function Questions({ heading, items }: SiteConfig['questions']) {
  return (
    <section id="questions" className="tone-questions py-16 sm:py-24">
      <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-4xl sm:text-5xl">{heading}</h2>
        <div className="border-t-2 border-current/25">
          {items.map(({ q, a }) => (
            <details key={q} className="border-b-2 border-current/25">
              <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-xl leading-snug font-bold">
                {q}
                <svg viewBox="0 0 20 20" className="size-5 shrink-0" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                  <path d="M0 10h20" /><path d="M10 0v20" className="plus-v" />
                </svg>
              </summary>
              <p className="max-w-xl pb-6 text-lg">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

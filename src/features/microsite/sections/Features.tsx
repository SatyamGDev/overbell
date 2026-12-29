import type { SiteConfig } from '../types'

export function Features({ heading, layout, items }: SiteConfig['features']) {
  return (
    <section id="features" className="tone-features py-16 sm:py-24">
      <div className="wrap">
        <h2 className="max-w-3xl text-4xl sm:text-5xl">{heading}</h2>
        {layout === 'menu' ? (
          <dl className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {items.map((f) => (
              <div key={f.name}>
                <dt className="display text-3xl text-[var(--hero-bg)] sm:text-4xl">{f.name}</dt>
                <dd className="mt-2 max-w-md text-lg">{f.text}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <dl className="mt-12 border-t-2 border-current/25">
            {items.map((f) => (
              <div key={f.name} className="grid gap-x-12 gap-y-1 border-b-2 border-current/25 py-6 md:grid-cols-[2fr_3fr]">
                <dt className="text-2xl font-bold leading-tight">{f.name}</dt>
                <dd className="max-w-xl text-lg">{f.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  )
}

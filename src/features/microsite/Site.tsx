import { ConceptNote } from '../../app/ConceptNote'
import { ErrorBoundary } from '../../app/ErrorBoundary'
import { BookDemoButton, BookDemoProvider } from '../booking/BookDemo'
import { Calculator } from '../calculator/Calculator'
import { RouteDemo } from '../route-demo/RouteDemo'
import { RushDemo } from '../rush-demo/RushDemo'
import { Features } from './sections/Features'
import { Locations } from './sections/Locations'
import { Questions } from './sections/Questions'
import type { DemoConfig, SiteConfig } from './types'

export function Site({ site }: { site: SiteConfig }) {
  return (
    <BookDemoProvider cta={site.cta} businessLabel={site.form.businessLabel}>
      <div className="tone-hero">
        <header className="wrap flex items-center justify-between gap-6 py-5">
          <a href="#top" className="display text-2xl">Overbell</a>
          <nav aria-label="Page" className="ml-auto hidden gap-7 font-semibold md:flex">
            <a href="#cost" className="hover:underline underline-offset-8">What it costs you</a>
            <a href="#features" className="hover:underline underline-offset-8">Features</a>
            <a href="#questions" className="hover:underline underline-offset-8">Questions</a>
          </nav>
        </header>
        <main id="top">
          <div className="wrap grid items-end gap-x-14 gap-y-7 pt-8 pb-14 sm:pt-14 sm:pb-20 lg:grid-cols-[1.75fr_1fr]">
            <h1 className="text-[clamp(2.4rem,0.9rem+7.8vw,6.75rem)]">{site.hero.headline}</h1>
            <div className="lg:pb-3">
              <p className="max-w-md text-lg sm:text-xl">{site.hero.intro}</p>
              <div className="mt-6"><BookDemoButton>{site.cta}</BookDemoButton></div>
            </div>
          </div>
          <ErrorBoundary fallback={(retry) => <DemoError onRetry={retry} />}>
            <Demo demo={site.demo} />
          </ErrorBoundary>
          <Calculator {...site.calculator} />
          <Features {...site.features} />
          <Locations {...site.locations} />
          <Questions {...site.questions} />
          <section className="tone-closing py-20 sm:py-28">
            <div className="wrap">
              <h2 className="text-[clamp(2.75rem,7vw,5.5rem)]">{site.closing.heading}</h2>
              <p className="mt-4 mb-8 max-w-lg text-xl">{site.closing.text}</p>
              <BookDemoButton>{site.cta}</BookDemoButton>
            </div>
          </section>
        </main>
        <footer className="tone-closing">
          <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-2 border-t-2 border-current/30 py-8">
            <ConceptNote />
            <nav aria-label="Project" className="flex flex-wrap gap-x-8 gap-y-2">
              <a href="../console/index.html" className="font-semibold underline underline-offset-4">Open the product console</a>
              <a href="../index.html" className="font-semibold underline underline-offset-4">See the whole project</a>
            </nav>
          </div>
        </footer>
      </div>
    </BookDemoProvider>
  )
}

function Demo({ demo }: { demo: DemoConfig }) {
  switch (demo.kind) {
    case 'rush': return <RushDemo {...demo} />
    case 'route': return <RouteDemo {...demo} />
  }
}

/** The rest of the page still sells without the demo, so only the demo is replaced. */
function DemoError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="wrap pb-16 sm:pb-24">
      <p className="text-lg">The interactive demo stopped working.</p>
      <button type="button" className="button button-small mt-4" onClick={onRetry}>Try the demo again</button>
    </div>
  )
}

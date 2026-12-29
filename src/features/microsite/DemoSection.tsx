'use client'

import { ErrorBoundary } from '../../shared/ErrorBoundary'
import { RouteDemo } from '../route-demo/RouteDemo'
import { RushDemo } from '../rush-demo/RushDemo'
import type { DemoConfig } from './types'

/** The rest of the page still sells without the demo, so an error only replaces the demo. */
export function DemoSection({ demo }: { demo: DemoConfig }) {
  return (
    <ErrorBoundary fallback={(retry) => <DemoError onRetry={retry} />}>
      <Demo demo={demo} />
    </ErrorBoundary>
  )
}

function Demo({ demo }: { demo: DemoConfig }) {
  switch (demo.kind) {
    case 'rush': return <RushDemo {...demo} />
    case 'route': return <RouteDemo {...demo} />
  }
}

function DemoError({ onRetry }: { onRetry: () => void }) {
  return (
    <div role="alert" className="wrap pb-16 sm:pb-24">
      <p className="text-lg">The interactive demo stopped working.</p>
      <button type="button" className="button button-small mt-4" onClick={onRetry}>Try the demo again</button>
    </div>
  )
}

import { StrictMode, type ReactNode } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

/** Wraps every page, in the browser and at build time, so both produce the same tree. */
export function AppRoot({ children }: { children: ReactNode }) {
  return (
    <StrictMode>
      <ErrorBoundary fallback={() => <PageError />}>{children}</ErrorBoundary>
    </StrictMode>
  )
}

function PageError() {
  return (
    <main style={{ maxWidth: '32rem', margin: '20vh auto', padding: '0 1.25rem' }}>
      <h1 style={{ fontSize: '1.75rem' }}>This page stopped working</h1>
      <p style={{ margin: '0.75rem 0 1.25rem' }}>Reloading usually fixes it.</p>
      <button type="button" style={{ textDecoration: 'underline', minHeight: 44 }} onClick={() => location.reload()}>Reload the page</button>
    </main>
  )
}

'use client'

/** The last resort, when a whole page fails. Styled inline, because the page's own styles may be what failed. */
export default function GlobalError({ retry }: { retry: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif' }}>
        <title>This page stopped working</title>
        <main style={{ maxWidth: '32rem', margin: '20vh auto', padding: '0 1.25rem' }}>
          <h1 style={{ fontSize: '1.75rem' }}>This page stopped working</h1>
          <p style={{ margin: '0.75rem 0 1.25rem' }}>Trying again usually fixes it.</p>
          <button type="button" style={{ font: 'inherit', minHeight: 44, padding: '0 1rem' }} onClick={retry}>Try again</button>
        </main>
      </body>
    </html>
  )
}

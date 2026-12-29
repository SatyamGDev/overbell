import '../features/microsite/styles.css'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Page not found | Overbell' }

/** Uses system fonts, because Next would preload a font from this file on every page of the site. */
export default function NotFound() {
  return (
    <html lang="en">
      <head><style>{':root{--font-body:system-ui,sans-serif;--font-display:system-ui,sans-serif;--display-weight:800;--display-tracking:-0.025em;--display-leading:1.05;--closing-bg:#fff}'}</style></head>
      <body>
        <main className="wrap grid min-h-dvh content-center gap-4 text-[#17232B]">
          <h1 className="text-[clamp(2.25rem,5vw,4rem)]">Nobody picks up at this address</h1>
          <p className="text-lg">The page may have moved, or the link may be mistyped.</p>
          <p><a href="/" className="font-semibold underline underline-offset-4">Go to the home page</a></p>
        </main>
      </body>
    </html>
  )
}

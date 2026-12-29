import '../../features/console/console.css'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { instrumentSans } from '../../shared/fonts/instrumentSans'

const title = 'Overbell console: call follow-ups'

export const metadata: Metadata = {
  title,
  description: 'A concept product console. Triage calls that need a follow-up, assign them and close them out, with the mouse or the keyboard.',
  openGraph: { title, description: 'A concept product console for triaging calls across four car dealership branches.' },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#141516' },
  ],
}

export default function ConsoleLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body>{children}</body>
    </html>
  )
}

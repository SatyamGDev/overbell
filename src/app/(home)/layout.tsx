import '../../features/microsite/styles.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { overviewCss } from '../../features/overview/theme'
import { overpass } from '../../shared/fonts/overpass'
import { shrikhand } from '../../shared/fonts/shrikhand'

const title = 'Overbell: two microsites and the product they sell'
const description = 'A concept project: two industry microsites and a product console, built from one Next.js codebase.'

export const metadata: Metadata = { title, description, openGraph: { title, description } }

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${overpass.variable} ${shrikhand.variable}`}>
      <head><style dangerouslySetInnerHTML={{ __html: overviewCss }} /></head>
      <body>{children}</body>
    </html>
  )
}

import './styles.css'
import type { ReactNode } from 'react'
import { themeCss } from './theme'
import type { SiteConfig } from './types'

type Props = { site: SiteConfig; fonts: { variable: string }[]; children: ReactNode }

/** The root layout every microsite shares. Each one passes its own fonts, so it never loads another site's. */
export function MicrositeLayout({ site, fonts, children }: Props) {
  return (
    <html lang="en" className={fonts.map((font) => font.variable).join(' ')}>
      {/* Set as raw HTML because React would escape the quotes. The theme is our own code, never user input. */}
      <head><style dangerouslySetInnerHTML={{ __html: themeCss(site.theme) }} /></head>
      <body>{children}</body>
    </html>
  )
}

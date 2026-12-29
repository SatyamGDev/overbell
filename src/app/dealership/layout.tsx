import type { ReactNode } from 'react'
import { siteMetadata, siteViewport } from '../../features/microsite/metadata'
import { MicrositeLayout } from '../../features/microsite/MicrositeLayout'
import { overpass } from '../../shared/fonts/overpass'
import { site } from './site'

export const metadata = siteMetadata(site)
export const viewport = siteViewport(site)

export default function Layout({ children }: { children: ReactNode }) {
  return <MicrositeLayout site={site} fonts={[overpass]}>{children}</MicrositeLayout>
}

import type { Metadata, Viewport } from 'next'
import type { SiteConfig } from './types'

export const siteMetadata = ({ meta: { title, description } }: SiteConfig): Metadata => ({ title, description, openGraph: { title, description } })

export const siteViewport = ({ theme }: SiteConfig): Viewport => ({ themeColor: theme.tones.hero.bg })

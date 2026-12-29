import type { ReactNode } from 'react'
import { renderToString } from 'react-dom/server'
import { ConsoleApp } from '../features/console/ConsoleApp'
import { Site } from '../features/microsite/Site'
import type { SiteConfig } from '../features/microsite/types'
import { Overview } from '../features/overview/Overview'
import { AppRoot } from './AppRoot'

const render = (node: ReactNode) => renderToString(<AppRoot>{node}</AppRoot>)

export const renderSite = (site: SiteConfig) => render(<Site site={site} />)
export const renderOverview = () => render(<Overview />)
/** The console prerenders its loading state, so the frame is there before the data. */
export const renderConsole = () => render(<ConsoleApp />)

import '../features/microsite/styles.css'
import { Site } from '../features/microsite/Site'
import type { SiteConfig } from '../features/microsite/types'
import { mount } from './mount'

export const mountSite = (site: SiteConfig) => mount(<Site site={site} />)

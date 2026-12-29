import type { RushCall } from '../rush-demo/rush'
import type { Caller, DeskInfo } from '../route-demo/routing'

export type Tone = { bg: string; fg: string }
export type ToneName = 'hero' | 'calculator' | 'features' | 'locations' | 'questions' | 'closing'

export type Theme = {
  fonts: { display: string; body: string }
  /** Display type settings, because every typeface needs its own. */
  display: { weight: number; tracking: string; leading: number }
  action: Tone
  focus: string
  buttonRadius: string
  tones: Record<ToneName, Tone>
}

export type DemoConfig =
  | { kind: 'rush'; calls: RushCall[]; maxHold: number }
  | { kind: 'route'; callers: Caller[]; desks: DeskInfo[] }

export type RangeField = { label: string; min: number; max: number; step: number; value: number }

export type SiteConfig = {
  slug: string
  audience: string
  meta: { title: string; description: string }
  theme: Theme
  cta: string
  hero: { headline: string; intro: string }
  demo: DemoConfig
  calculator: {
    heading: string
    intro: string
    fields: { missedPerWeek: RangeField; averageValue: RangeField; buyRate: RangeField; locations: RangeField }
    /** Plural noun for what was lost, e.g. "orders". */
    unit: string
  }
  features: { heading: string; layout: 'menu' | 'rows'; items: { name: string; text: string }[] }
  locations: {
    heading: string
    intro: string
    layout: 'boxes' | 'table'
    rows: { name: string; answered: number; texted: number; waiting: number; note: string }[]
  }
  questions: { heading: string; items: { q: string; a: string }[] }
  closing: { heading: string; text: string }
  form: { businessLabel: string }
}

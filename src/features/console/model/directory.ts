import type { BranchId, DeskId, TeammateId } from './types'

export const BRANCHES: Record<BranchId, string> = {
  riverside: 'Riverside',
  'airport-road': 'Airport Road',
  'west-park': 'West Park',
  'truck-center': 'Truck Center',
}

export const DESKS: Record<DeskId, string> = { sales: 'Sales', service: 'Service', parts: 'Parts' }

export const TEAM: Record<TeammateId, string> = {
  dana: 'Dana Whitlock',
  marcus: 'Marcus Oyelaran',
  priya: 'Priya Raman',
  tom: 'Tom Kessler',
  elena: 'Elena Duarte',
  jo: 'Jo Lindqvist',
}

/** The person using the demo. */
export const ME: TeammateId = 'dana'

/** The demo is always the same Monday, 11:42 am, so its data stays consistent whenever it's opened. */
export const DEMO_NOW = 11 * 60 + 42

/** Object.entries, keeping the key type. Safe here because the records above are closed. */
export const entriesOf = <K extends string, V>(record: Record<K, V>) => Object.entries(record) as [K, V][]

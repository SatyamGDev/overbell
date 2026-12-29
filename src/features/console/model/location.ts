import { BRANCHES, DESKS } from './directory'
import { VIEWS, type Filters } from './filters'

/** Everything the URL remembers: what's listed, and which call is open. */
export type ConsoleLocation = Filters & { callId: string | null }

/** Narrows untrusted text from the URL to a known key. */
function oneOf<K extends string>(record: Record<K, unknown>, value: string | null): K | null {
  return value !== null && Object.hasOwn(record, value) ? (value as K) : null
}

export function parseLocation(search: string): ConsoleLocation {
  const params = new URLSearchParams(search)
  return {
    view: oneOf(VIEWS, params.get('view')) ?? 'open',
    branch: oneOf(BRANCHES, params.get('branch')),
    desk: oneOf(DESKS, params.get('desk')),
    query: params.get('q') ?? '',
    callId: params.get('call'),
  }
}

/** Leaves defaults out, so shared links stay short. */
export function formatLocation({ view, branch, desk, query, callId }: ConsoleLocation): string {
  const params = new URLSearchParams()
  if (view !== 'open') params.set('view', view)
  if (branch) params.set('branch', branch)
  if (desk) params.set('desk', desk)
  if (query) params.set('q', query)
  if (callId) params.set('call', callId)
  return `?${params}`
}

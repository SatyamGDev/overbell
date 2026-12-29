import { useCallback, useMemo, useSyncExternalStore } from 'react'
import { formatLocation, parseLocation, type ConsoleLocation } from '../model/location'

const listeners = new Set<() => void>()

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  window.addEventListener('popstate', onChange)
  return () => {
    listeners.delete(onChange)
    window.removeEventListener('popstate', onChange)
  }
}

export type Navigate = (to: Partial<ConsoleLocation>, options?: { replace?: boolean }) => void

/**
 * Keeps filters and the open call in the URL, so links can be shared and Back works.
 * Reads the URL directly, because Next updates useSearchParams a moment later, which would drop letters typed in the search box.
 */
export function useConsoleLocation(initialSearch: string): [ConsoleLocation, Navigate] {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => initialSearch)
  const location = useMemo(() => parseLocation(search), [search])

  const navigate = useCallback<Navigate>((to, { replace = false } = {}) => {
    const url = formatLocation({ ...parseLocation(window.location.search), ...to })
    if (replace) history.replaceState(null, '', url)
    else history.pushState(null, '', url)
    listeners.forEach((notify) => notify())
  }, [])

  return [location, navigate]
}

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

/** Keeps filters and the open call in the URL, so links can be shared and Back works. */
export function useConsoleLocation(): [ConsoleLocation, Navigate] {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => '')
  const location = useMemo(() => parseLocation(search), [search])

  const navigate = useCallback<Navigate>((to, { replace = false } = {}) => {
    const url = formatLocation({ ...parseLocation(window.location.search), ...to })
    if (replace) history.replaceState(null, '', url)
    else history.pushState(null, '', url)
    listeners.forEach((notify) => notify())
  }, [])

  return [location, navigate]
}

import { useCallback, useEffect, useState } from 'react'

export type Toast = { kind: 'done' | 'problem'; text: string; action?: { label: string; run: () => void } }

const VISIBLE_MS = 6000

/** One message at a time. Problems stay until dismissed, because they need a decision. */
export function useToast() {
  const [toast, setToast] = useState<Toast | null>(null)
  const dismiss = useCallback(() => setToast(null), [])

  useEffect(() => {
    if (toast?.kind !== 'done') return
    const timer = setTimeout(dismiss, VISIBLE_MS)
    return () => clearTimeout(timer)
  }, [toast, dismiss])

  return { toast, show: setToast, dismiss }
}

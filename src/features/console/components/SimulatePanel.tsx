import { useId } from 'react'
import type { Network } from '../services/mockCallsService'

const OPTIONS: Record<Network, string> = { normal: 'Normal', slow: 'Slow', failing: 'Failing' }

type Props = { network: Network; onChange: (network: Network) => void; onReload: () => void; onShowShortcuts: () => void }

/** Lets a visitor see the loading, error and rollback behaviour without breaking anything. */
export function SimulatePanel({ network, onChange, onReload, onShowShortcuts }: Props) {
  const id = useId()
  return (
    <div className="grid gap-3 text-[0.8125rem]">
      <div className="grid gap-1.5">
        <label htmlFor={id} className="font-semibold">Simulate network</label>
        <div className="flex gap-2">
          <select id={id} className="field min-w-0 flex-1" value={network} onChange={(e) => onChange(e.target.value as Network)}>
            {Object.entries(OPTIONS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
          <button type="button" className="btn" onClick={onReload}>Reload</button>
        </div>
        <p className="text-muted">Pick “Failing”, then assign a call to see the change roll back.</p>
      </div>
      <button type="button" className="hidden items-center gap-2 justify-self-start text-muted hover:text-ink lg:flex" onClick={onShowShortcuts}>
        <kbd className="key">?</kbd> Keyboard shortcuts
      </button>
      <p className="text-muted">
        Concept project with made-up data. <a href="../index.html" className="underline underline-offset-2 hover:text-ink">See the whole project</a>
      </p>
    </div>
  )
}

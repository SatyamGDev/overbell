import { BRANCHES, entriesOf } from '../model/directory'
import { VIEWS } from '../model/filters'
import type { BranchId, Call } from '../model/types'

/** Fills the side panel when no call is open: which branch needs help first. */
export function BranchOverview({ calls, onPick }: { calls: Call[]; onPick: (branch: BranchId) => void }) {
  const open = calls.filter(VIEWS.open.includes)
  const branches = entriesOf(BRANCHES)
    .map(([id, name]) => ({ id, name, count: open.filter((c) => c.branch === id).length }))
    .sort((a, b) => b.count - a.count)
  const most = Math.max(1, ...branches.map((b) => b.count))

  return (
    <div className="p-6">
      <h2 className="text-lg">Open follow-ups by branch</h2>
      <ul className="mt-3 -mx-2">
        {branches.map(({ id, name, count }) => (
          <li key={id}>
            <button type="button" onClick={() => onPick(id)} className="grid w-full gap-1.5 rounded-md px-2 py-2 text-left hover:bg-hover">
              <span className="flex justify-between"><span>{name}</span><span className="font-semibold tabular-nums">{count}</span></span>
              <span className="block h-2" aria-hidden="true"><span className="block h-full rounded-r-[4px] bg-ink" style={{ width: `${(count / most) * 100}%` }} /></span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-muted">Open a call to see what the caller said. Press <kbd className="key">J</kbd> to start at the top of the list.</p>
    </div>
  )
}

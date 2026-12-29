import { DEMO_NOW } from '../model/directory'
import type { Summary } from '../model/filters'
import { duration } from '../model/format'

/** Has no summary while loading, or if loading failed. The row keeps its height either way, so nothing moves. */
export function SummaryBar({ summary, loading }: { summary: Summary | null; loading: boolean }) {
  const items = [
    { label: 'Open', value: summary && String(summary.open) },
    { label: 'Unassigned', value: summary && String(summary.unassigned) },
    { label: 'Oldest open', value: summary && (summary.oldestOpenAt === null ? 'None' : duration(DEMO_NOW - summary.oldestOpenAt)) },
    { label: 'Reached a person', value: summary && (summary.reachedPercent === null ? 'None yet' : `${summary.reachedPercent}%`) },
  ]
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 @xl:grid-cols-4">
      {items.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-[0.8125rem] text-muted">{label}</dt>
          <dd className="flex h-7 items-center text-lg font-semibold">{value ?? (loading ? <span className="bone h-4 w-12" /> : <span className="font-normal text-muted">Unknown</span>)}</dd>
        </div>
      ))}
    </dl>
  )
}

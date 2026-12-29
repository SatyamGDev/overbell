import type { Ref } from 'react'
import { BRANCHES, DESKS, entriesOf } from '../model/directory'
import type { Filters } from '../model/filters'

type Props = { filters: Filters; searchRef: Ref<HTMLInputElement>; onChange: (change: Partial<Filters>) => void }

export function Toolbar({ filters, searchRef, onChange }: Props) {
  return (
    <div role="search" className="grid grid-cols-2 gap-2 @xl:grid-cols-[1fr_auto_auto]">
      <input
        ref={searchRef} type="search" className="field col-span-2 min-w-0 placeholder:text-muted @xl:col-span-1" aria-label="Search calls"
        placeholder="Search name, number or words" value={filters.query}
        onChange={(e) => onChange({ query: e.target.value })}
        onKeyDown={(e) => e.key === 'Escape' && e.currentTarget.blur()}
      />
      <FilterSelect label="Branch" all="All branches" options={BRANCHES} value={filters.branch} onChange={(branch) => onChange({ branch })} />
      <FilterSelect label="Desk" all="All desks" options={DESKS} value={filters.desk} onChange={(desk) => onChange({ desk })} />
    </div>
  )
}

type FilterSelectProps<K extends string> = { label: string; all: string; options: Record<K, string>; value: K | null; onChange: (value: K | null) => void }

function FilterSelect<K extends string>({ label, all, options, value, onChange }: FilterSelectProps<K>) {
  const entries = entriesOf(options)
  return (
    <select
      className="field min-w-0" aria-label={label} value={value ?? ''}
      onChange={(e) => onChange(entries.find(([key]) => key === e.target.value)?.[0] ?? null)}
    >
      <option value="">{all}</option>
      {entries.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
    </select>
  )
}

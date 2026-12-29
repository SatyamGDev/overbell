import { TEAM } from '../model/directory'
import { initials } from '../model/format'
import type { TeammateId } from '../model/types'

export function Avatar({ who }: { who: TeammateId | null }) {
  if (!who) {
    return (
      <span className="block size-6 rounded-full border border-dashed border-field">
        <span className="sr-only">Unassigned</span>
      </span>
    )
  }
  return (
    <span className="grid size-6 place-items-center rounded-full bg-avatar text-[0.6875rem] font-semibold" title={TEAM[who]}>
      <span aria-hidden="true">{initials(TEAM[who])}</span>
      <span className="sr-only">Assigned to {TEAM[who]}</span>
    </span>
  )
}

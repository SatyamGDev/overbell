import { BRANCHES, DESKS } from '../model/directory'
import { clockTime } from '../model/format'
import { formatLocation, type ConsoleLocation } from '../model/location'
import type { Call } from '../model/types'
import { Avatar } from './Avatar'
import { onPlainClick } from './onPlainClick'
import { OutcomeLabel } from './OutcomeLabel'

export const rowId = (callId: string) => `row-${callId}`

const ROW = 'grid grid-cols-[1fr_auto] gap-x-4 gap-y-0.5 px-4 py-3 @xl:grid-cols-[1fr_9.5rem_1.5rem_4.25rem] @xl:items-center lg:px-6'

type Props = { calls: Call[]; location: ConsoleLocation; onOpen: (callId: string) => void }

export function CallList({ calls, location, onOpen }: Props) {
  return (
    <ul className="divide-y divide-line border-b border-line">
      {calls.map((call) => (
        <li key={call.id}>
          <a
            id={rowId(call.id)}
            href={formatLocation({ ...location, callId: call.id })}
            aria-current={call.id === location.callId ? 'true' : undefined}
            onClick={onPlainClick(() => onOpen(call.id))}
            className={`${ROW} hover:bg-hover focus-visible:-outline-offset-2 aria-[current]:bg-selected`}
          >
            <span className="min-w-0">
              <span className="block truncate font-semibold">{call.callerName ?? call.phone}</span>
              <span className="block truncate text-muted">{call.said}</span>
              <span className="block truncate text-[0.8125rem] text-muted">{BRANCHES[call.branch]}, {DESKS[call.desk].toLowerCase()}</span>
            </span>
            <span className="col-start-1 row-start-2 text-[0.8125rem] @xl:col-start-auto @xl:row-start-auto"><OutcomeLabel outcome={call.outcome} /></span>
            <span className="col-start-2 row-start-2 justify-self-end @xl:col-start-auto @xl:row-start-auto"><Avatar who={call.assignee} /></span>
            <span className="col-start-2 row-start-1 text-right text-[0.8125rem] whitespace-nowrap text-muted tabular-nums @xl:col-start-auto @xl:row-start-auto">{clockTime(call.at)}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

export function CallListSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading calls</span>
      <ul aria-hidden="true" className="divide-y divide-line border-b border-line">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className={ROW}>
            <span className="grid h-[4.25rem] content-center gap-2.5">
              <span className="bone h-3.5 w-32" />
              <span className="bone h-3 w-4/5" />
              <span className="bone h-3 w-24" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

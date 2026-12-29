import { entriesOf } from '../model/directory'
import { VIEWS, type View } from '../model/filters'
import { formatLocation, type ConsoleLocation } from '../model/location'
import type { Call } from '../model/types'
import { onPlainClick } from './onPlainClick'

type Props = { location: ConsoleLocation; calls: Call[] | null; onPick: (view: View) => void }

export function ViewNav({ location, calls, onPick }: Props) {
  return (
    <nav aria-label="Views" className="-mx-1 overflow-x-auto p-1">
      <ul className="flex gap-1 lg:flex-col">
        {entriesOf(VIEWS).map(([view, { label, includes }]) => (
          <li key={view} className="shrink-0">
            <a
              href={formatLocation({ ...location, view, callId: null })}
              aria-current={location.view === view ? 'page' : undefined}
              onClick={onPlainClick(() => onPick(view))}
              className="flex min-h-11 items-center justify-between gap-2 rounded-md px-2.5 text-muted hover:bg-hover aria-[current]:bg-selected aria-[current]:font-semibold aria-[current]:text-ink lg:min-h-8"
            >
              {label}
              <span className="min-w-[2ch] text-right text-[0.8125rem] tabular-nums">{calls?.filter(includes).length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

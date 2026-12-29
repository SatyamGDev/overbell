import { useState } from 'react'
import { routeCall, type DeskId } from './routing'
import type { DemoConfig } from '../microsite/types'

/** The same three exits drawn twice: sideways for wide screens, downwards for phones. */
export const WIDE: Record<DeskId, string> = {
  sales: 'M0 180H150C290 180 270 60 410 60H640',
  service: 'M0 180H640',
  parts: 'M0 180H150C290 180 270 300 410 300H640',
}
const TALL: Record<DeskId, string> = {
  sales: 'M180 0V40C180 120 60 90 60 170V200',
  service: 'M180 0V200',
  parts: 'M180 0V40C180 120 300 90 300 170V200',
}
const ARROWS: Record<DeskId, string> = { sales: 'rotate(-45deg)', service: 'none', parts: 'rotate(45deg)' }

export function RouteDemo({ callers, desks }: Extract<DemoConfig, { kind: 'route' }>) {
  const [callerIndex, setCallerIndex] = useState(0)
  const [firstBusy, setFirstBusy] = useState(false)
  const [closed, setClosed] = useState(false)

  const caller = callers[callerIndex] ?? callers[0]!
  const route = routeCall(caller, desks, { firstBusy, closed })
  const runKey = `${callerIndex}-${firstBusy}-${closed}`

  return (
    <section aria-labelledby="route-title" className="pb-16 sm:pb-24">
      <div className="wrap">
        <h2 id="route-title" className="text-2xl sm:text-3xl">Pick a caller and watch where they go</h2>
        <fieldset className="mt-5">
          <legend className="sr-only">What the caller says</legend>
          <div className="flex flex-col items-start gap-2 lg:flex-row lg:flex-wrap">
            {callers.map((c, i) => (
              <label key={c.says} className="choice">
                <input type="radio" name="caller" checked={i === callerIndex} onChange={() => setCallerIndex(i)} />
                <span>“{c.says}”</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-8 grid md:grid-cols-[1fr_minmax(13rem,24vw)] md:pr-[max(1.25rem,calc((100vw-76rem)/2))]">
        <Road paths={WIDE} live={route.desk.id} runKey={runKey} viewBox="0 0 640 360" width={52} className="hidden md:block" />
        <Road paths={TALL} live={route.desk.id} runKey={runKey} viewBox="0 0 360 200" width={44} className="mx-5 md:hidden" />
        <ul className="mx-5 grid grid-cols-3 gap-2 md:mx-0 md:grid-cols-1 md:grid-rows-3 md:gap-0">
          {desks.map((d) => (
            <li key={d.id} className="md:py-[8%]">
              <div className="sign h-20 md:h-full" data-live={d.id === route.desk.id}>
                <svg viewBox="0 0 24 24" className="hidden size-8 md:block" style={{ transform: ARROWS[d.id] }} aria-hidden="true">
                  <path d="M3 12h15M12 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="4" />
                </svg>
                <span className="display text-xl sm:text-3xl">{d.name}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="wrap mt-8 grid gap-x-12 gap-y-7 md:grid-cols-[auto_1fr]">
        <fieldset className="grid content-start gap-1">
          <legend className="mb-1 font-bold">Make it harder</legend>
          <Toggle label="The first person is busy" checked={firstBusy} onChange={setFirstBusy} />
          <Toggle label="It’s after closing time" checked={closed} onChange={setClosed} />
        </fieldset>
        <ol className="grid content-start gap-2 text-lg md:min-h-[8.5rem]" aria-live="polite" aria-label="What happens to the call">
          {route.steps.map((s) => (
            <li key={s.time} className="grid grid-cols-[3.5rem_1fr]">
              <span className="tabular-nums text-action">{s.time}</span>
              <span>{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

type RoadProps = { paths: Record<DeskId, string>; live: DeskId; runKey: string; viewBox: string; width: number; className: string }

export function Road({ paths, live, runKey, viewBox, width, className }: RoadProps) {
  const all = Object.values(paths)
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true">
      {all.map((d) => <path key={d} d={d} className="lane" strokeWidth={width} />)}
      {all.map((d) => <path key={d} d={d} className="lane-dash" strokeWidth={2.5} />)}
      <path key={runKey} d={paths[live]} pathLength={1} className="lane-live" strokeWidth={9} />
    </svg>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex min-h-11 items-center gap-3">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="size-6 accent-[var(--action-bg)]" />
      {label}
    </label>
  )
}

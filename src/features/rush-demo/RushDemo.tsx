'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { clock, countOutcomes, simulateRush, type RushMode, type RushOutcome } from './rush'
import type { DemoConfig } from '../microsite/types'

const RUSH_MINUTES = 10
const PLAY_SECONDS = 8

const LABELS: Record<RushOutcome, string> = {
  answered: 'Answered',
  held: 'Held, then answered',
  texted: 'Texted a link',
  missed: 'Busy tone',
}

export function RushDemo({ calls, maxHold }: Extract<DemoConfig, { kind: 'rush' }>) {
  const [mode, setMode] = useState<RushMode>('overbell')
  const [staff, setStaff] = useState(2)
  // The finished rush is shown first, so the page makes sense before anyone presses play.
  const [now, setNow] = useState(RUSH_MINUTES)
  const frame = useRef(0)

  const results = useMemo(() => simulateRush(calls, { staff, mode, maxHold }), [calls, staff, mode, maxHold])
  const counts = countOutcomes(results)
  const playing = now < RUSH_MINUTES

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const stop = () => {
    cancelAnimationFrame(frame.current)
    setNow(RUSH_MINUTES)
  }
  const play = () => {
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const tick = (t: number) => {
      const next = Math.min(RUSH_MINUTES, Math.max(0, ((t - start) / 1000 / PLAY_SECONDS) * RUSH_MINUTES))
      setNow(next)
      if (next < RUSH_MINUTES) frame.current = requestAnimationFrame(tick)
    }
    setNow(0)
    frame.current = requestAnimationFrame(tick)
  }

  return (
    <section aria-labelledby="rush-title" className="pb-16 sm:pb-24">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-5 pb-7">
        <div className="max-w-md">
          <h2 id="rush-title" className="text-3xl sm:text-4xl">Friday, 7:00 to 7:10</h2>
          <p className="mt-2">Twelve people call in ten minutes. Change the setup and see who gets through.</p>
        </div>
        <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
          <fieldset>
            <legend className="mb-1.5 font-semibold">Phone system</legend>
            <div className="flex gap-2">
              {(['plain', 'overbell'] as const).map((m) => (
                <label key={m} className="choice">
                  <input type="radio" name="mode" checked={mode === m} onChange={() => { stop(); setMode(m) }} />
                  <span>{m === 'plain' ? 'Plain line' : 'Overbell'}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-1.5 font-semibold">People on phones</legend>
            <div className="flex gap-2">
              {[1, 2, 3].map((n) => (
                <label key={n} className="choice">
                  <input type="radio" name="staff" checked={staff === n} onChange={() => { stop(); setStaff(n) }} />
                  <span>{n}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button type="button" className="button button-small" onClick={playing ? stop : play}>
            {playing ? 'Skip to the end' : 'Play the rush'}
          </button>
        </div>
      </div>

      <div className="rail" aria-hidden="true" />
      <ol className="wrap grid grid-cols-3 gap-x-2 gap-y-4 sm:grid-cols-4 sm:gap-x-3 lg:grid-cols-6" aria-label="Calls during the rush">
        {results.map((call) => {
          const arrived = call.at <= now
          return (
            <li key={call.at} className={`ticket ${arrived && playing ? 'ticket-drop' : ''}`} data-outcome={arrived ? call.outcome : 'waiting'}>
              {arrived && (
                <>
                  <span className="tabular-nums">{clock(call.at)}</span>
                  <span className="mt-0.5 font-semibold">{call.outcome === 'missed' ? 'Order unknown' : call.order}</span>
                  <span className="mt-auto pt-2 text-[0.85rem]">{LABELS[call.outcome]}</span>
                </>
              )}
            </li>
          )
        })}
      </ol>

      <p className="wrap display mt-9 min-h-[2.2em] text-2xl sm:text-4xl" aria-live="polite">
        {playing ? `It’s ${clock(now)}…` : summary(counts, calls.length)}
      </p>
    </section>
  )
}

function summary(c: Record<RushOutcome, number>, total: number): string {
  if (c.missed > 0) return `${c.missed} of ${total} callers heard a busy tone and tried somewhere else.`
  const spoke = c.answered + c.held
  if (c.texted === 0) return `All ${total} callers got through.`
  return `${spoke} callers got through and ${c.texted} got a link to order. Nobody heard a busy tone.`
}

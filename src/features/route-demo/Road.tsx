import type { DeskId } from './routing'

/** A road with three exits, drawn sideways. */
export const WIDE: Record<DeskId, string> = {
  sales: 'M0 180H150C290 180 270 60 410 60H640',
  service: 'M0 180H640',
  parts: 'M0 180H150C290 180 270 300 410 300H640',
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

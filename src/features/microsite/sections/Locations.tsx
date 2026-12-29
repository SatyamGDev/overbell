import type { SiteConfig } from '../types'

type Props = SiteConfig['locations']

export function Locations({ heading, intro, layout, rows }: Props) {
  return (
    <section id="locations" className="tone-locations py-16 sm:py-24">
      <div className="wrap">
        <h2 className="max-w-3xl text-4xl sm:text-5xl">{heading}</h2>
        <p className="mt-4 max-w-xl">{intro}</p>
        {layout === 'boxes' ? <Boxes rows={rows} /> : <Table rows={rows} />}
      </div>
    </section>
  )
}

/** Answered and texted calls as one bar, so the busy shop stands out at a glance. */
function Boxes({ rows }: { rows: Props['rows'] }) {
  const max = Math.max(...rows.map((r) => r.answered + r.texted))
  return (
    <ul className="mt-12 grid gap-9">
      {rows.map((r) => (
        <li key={r.name} className="grid items-center gap-x-8 gap-y-3 md:grid-cols-[14rem_1fr]">
          <div>
            <h3 className="display text-3xl">{r.name}</h3>
            <p className={r.waiting > 0 ? 'font-bold text-action' : ''}>{r.note}</p>
          </div>
          <div className="flex h-16 text-[#33100B]" style={{ width: `${((r.answered + r.texted) / max) * 100}%` }}>
            <span className="flex items-center bg-white px-3 font-semibold whitespace-nowrap" style={{ flexGrow: r.answered }}>{r.answered} answered</span>
            <span className="flex items-center bg-action px-3 font-semibold whitespace-nowrap" style={{ flexGrow: r.texted }}>
              {r.texted}<span className="hidden sm:inline">&nbsp;texted</span><span className="sr-only sm:hidden"> texted</span>
            </span>
          </div>
        </li>
      ))}
    </ul>
  )
}

function Table({ rows }: { rows: Props['rows'] }) {
  return (
    <table className="mt-10 w-full border-collapse text-left text-lg tabular-nums">
      <thead>
        <tr className="border-b-4 border-current">
          <th scope="col" className="py-3 pr-3">Branch</th>
          <th scope="col" className="py-3 pr-3 text-right">Answered</th>
          <th scope="col" className="hidden py-3 pr-3 text-right sm:table-cell">Texted</th>
          <th scope="col" className="py-3 text-right sm:pr-10">Waiting</th>
          <th scope="col" className="hidden py-3 md:table-cell">Right now</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.name} className="border-b border-current/30">
            <th scope="row" className="py-4 pr-3 text-xl leading-tight font-bold">
              {r.name}
              <span className="block pt-1 text-base font-normal md:hidden">{r.note}</span>
            </th>
            <td className="py-4 pr-3 text-right">{r.answered}</td>
            <td className="hidden py-4 pr-3 text-right sm:table-cell">{r.texted}</td>
            <td className="py-4 text-right sm:pr-10">
              <span className={r.waiting > 0 ? 'inline-block min-w-9 rounded-md bg-action px-2 text-center font-bold text-on-action' : 'inline-block min-w-9 text-center'}>{r.waiting}</span>
            </td>
            <td className="hidden py-4 md:table-cell">{r.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

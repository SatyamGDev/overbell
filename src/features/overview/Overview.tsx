import { ConceptNote } from '../../app/ConceptNote'
import { Bell } from '../bell/Bell'
import { Road, WIDE } from '../route-demo/RouteDemo'

const PANELS = [
  { slug: 'pizzeria', title: 'Pizzerias', text: 'Replay a Friday rush and see who gets through.', bg: '#CE1F17', font: "'Shrikhand', serif", weight: 400 },
  { slug: 'dealership', title: 'Dealerships', text: 'Send a caller down the road to the right desk.', bg: '#1E2C35', font: "'Overpass Variable', sans-serif", weight: 800 },
] as const

export function Overview() {
  return (
    <main className="flex min-h-dvh flex-col bg-white text-[#17232B]">
      <div className="wrap grid items-center gap-x-12 gap-y-6 py-10 sm:py-12 lg:grid-cols-2">
        <div>
          <h1 className="text-[clamp(2.25rem,5vw,4rem)]">Two microsites and the product they sell</h1>
          <p className="mt-4 max-w-2xl text-lg">
            Overbell is a made-up phone system. Each microsite sells it to one industry from a single settings file. The console is where a team follows up on the calls.
          </p>
        </div>
        <Bell className="mx-auto w-full max-w-xl" />
      </div>
      <div className="grid flex-1 md:grid-cols-2">
        {PANELS.map((p) => (
          <a key={p.slug} href={`./${p.slug}/index.html`} className="flex min-h-96 flex-col justify-between gap-10 overflow-hidden text-white focus-visible:-outline-offset-8" style={{ background: p.bg }}>
            {p.slug === 'pizzeria' ? <Tickets /> : <Road paths={WIDE} live="service" runKey="static" viewBox="0 0 640 360" width={52} className="max-h-72 w-full" />}
            <span className="block px-8 pb-10 sm:px-12">
              <span className="block text-[clamp(2.75rem,6vw,5rem)] leading-none" style={{ fontFamily: p.font, fontWeight: p.weight }}>{p.title}</span>
              <span className="mt-3 inline-block text-lg underline underline-offset-4">{p.text}</span>
            </span>
          </a>
        ))}
      </div>
      <a href="./console/index.html" className="block bg-[#F1F1F3] focus-visible:-outline-offset-8">
        <span className="wrap grid items-center gap-x-16 gap-y-10 py-14 md:grid-cols-2 md:py-20">
          <span className="block">
            <span className="display block text-[clamp(2.75rem,6vw,5rem)]">Console</span>
            <span className="mt-3 inline-block text-lg underline underline-offset-4">Clear a morning of follow-ups, then break the network.</span>
          </span>
          <InboxPreview />
        </span>
      </a>
      <footer className="wrap py-8"><ConceptNote /></footer>
    </main>
  )
}

const TICKETS = [
  { order: 'Large pepperoni', outcome: 'answered', label: 'Answered' },
  { order: 'Garlic knots, 12', outcome: 'texted', label: 'Texted a link' },
  { order: 'Four slices, Coke', outcome: 'held', label: 'Held, then answered' },
]

function Tickets() {
  return (
    <span className="block pt-14" aria-hidden="true">
      <span className="rail block" />
      <span className="grid grid-cols-3 gap-3 px-8 sm:px-12">
        {TICKETS.map((t) => (
          <span key={t.order} className="ticket" data-outcome={t.outcome}>
            <span className="font-semibold">{t.order}</span>
            <span className="mt-auto pt-2 text-[0.85rem]">{t.label}</span>
          </span>
        ))}
      </span>
    </span>
  )
}

const INBOX = [
  { name: 'Renee Castillo', said: 'My check-engine light came on this morning', time: '11:38 am' },
  { name: 'Walt Brannigan', said: 'I need a water pump for a 2017 diesel', time: '11:26 am' },
  { name: 'Gus Pappas', said: 'I got a recall letter about the airbags', time: '11:12 am' },
]

function InboxPreview() {
  return (
    <span className="block divide-y divide-[#E5E5E9] rounded-xl border border-[#D9D9DE] bg-white" aria-hidden="true">
      {INBOX.map((c) => (
        <span key={c.name} className="grid grid-cols-[1fr_auto] gap-x-4 px-5 py-3.5">
          <span className="font-semibold">{c.name}</span>
          <span className="text-[0.9rem] text-[#5E6167] tabular-nums">{c.time}</span>
          <span className="col-span-2 truncate text-[#5E6167]">{c.said}</span>
        </span>
      ))}
    </span>
  )
}

import type { SiteConfig } from '../../features/microsite/types'

export const site: SiteConfig = {
  slug: 'pizzeria',
  audience: 'Pizzerias',
  meta: {
    title: 'Overbell for pizzerias: never miss a Friday-night order',
    description: 'A phone system for busy pizza shops. Callers are answered, held briefly, or texted a link to order.',
  },
  theme: {
    fonts: { display: "var(--font-shrikhand), 'Cooper Black', serif", body: "var(--font-instrument-sans), system-ui, sans-serif" },
    display: { weight: 400, tracking: '-0.01em', leading: 1.02 },
    action: { bg: '#FFC629', fg: '#33100B' },
    focus: '#33100B',
    buttonRadius: '999px',
    tones: {
      hero: { bg: '#CE1F17', fg: '#FFFFFF' },
      calculator: { bg: '#FFC629', fg: '#33100B' },
      features: { bg: '#FFFFFF', fg: '#33100B' },
      locations: { bg: '#0B5A3B', fg: '#FFFFFF' },
      questions: { bg: '#FFFFFF', fg: '#33100B' },
      closing: { bg: '#CE1F17', fg: '#FFFFFF' },
    },
  },
  cta: 'Book a 15-minute demo',
  hero: {
    // \u2060 keeps "Friday-night" on one line.
    headline: 'Never miss a Friday\u2060-\u2060night order',
    intro: 'When both phones are ringing and the oven is full, Overbell holds the next caller or texts them a link to order.',
  },
  demo: {
    kind: 'rush',
    maxHold: 1,
    calls: [
      { at: 0.2, talk: 2.6, order: 'Large pepperoni' },
      { at: 0.9, talk: 2.2, order: 'Two margheritas' },
      { at: 1.6, talk: 2.4, order: 'Garlic knots, 12' },
      { at: 2.4, talk: 2.8, order: 'Half veg, half ham' },
      { at: 3.0, talk: 2.1, order: 'Four slices, Coke' },
      { at: 3.7, talk: 2.5, order: 'Party order for 20' },
      { at: 4.3, talk: 2.3, order: 'Large mushroom' },
      { at: 5.1, talk: 2.7, order: 'Calzone, extra dip' },
      { at: 5.8, talk: 2.2, order: 'Two white pies' },
      { at: 6.6, talk: 2.4, order: 'Gluten-free small' },
      { at: 7.5, talk: 2.0, order: 'Wings and a large' },
      { at: 8.6, talk: 2.5, order: 'Large, well done' },
    ],
  },
  calculator: {
    heading: 'What does a busy tone cost you?',
    intro: 'The starting numbers are examples. Slide them to match your shop.',
    unit: 'orders',
    fields: {
      missedPerWeek: { label: 'Missed calls a week, per shop', min: 0, max: 60, step: 1, value: 15 },
      averageValue: { label: 'Average order', min: 10, max: 80, step: 1, value: 28 },
      buyRate: { label: 'Callers who would have ordered', min: 0, max: 100, step: 5, value: 60 },
      locations: { label: 'Shops', min: 1, max: 20, step: 1, value: 3 },
    },
  },
  features: {
    heading: 'What’s on the menu',
    layout: 'menu',
    items: [
      { name: 'Short holds', text: 'Callers hear how long the wait is. If it’s over a minute, they get a text instead of hold music.' },
      { name: 'Order by text', text: 'The text links to your own menu, so the order comes to you and not to a delivery app.' },
      { name: 'Neighbor shops', text: 'If one shop is slammed, the next closest can pick up and send the ticket across.' },
      { name: 'Closing time', text: 'After last orders, callers hear tomorrow’s hours. No one leaves the oven to say “we’re closed.”' },
    ],
  },
  locations: {
    heading: 'Every shop, one screen',
    intro: 'See which counter is drowning before the reviews tell you. Example data from a made-up Friday.',
    layout: 'boxes',
    rows: [
      { name: 'Mill Street', answered: 64, texted: 11, waiting: 0, note: 'Keeping up' },
      { name: 'Harbor Road', answered: 58, texted: 23, waiting: 2, note: 'Two callers on hold' },
      { name: 'North End', answered: 41, texted: 4, waiting: 0, note: 'Taking calls for Harbor Road' },
    ],
  },
  questions: {
    heading: 'Before you ask',
    items: [
      { q: 'Do we keep our number?', a: 'Yes. Your number moves over, so the one on your boxes and menus still works.' },
      { q: 'Do we need new phones?', a: 'Not always. Overbell can ring desk phones, cordless handsets and mobiles. We check what you have on the demo call.' },
      { q: 'What if the internet goes down?', a: 'Calls ring the mobile numbers you choose until the connection is back.' },
      { q: 'Can a new hire use it on day one?', a: 'They pick up a phone that rings. Everything else happens before the call reaches them.' },
    ],
  },
  closing: { heading: 'See it before Friday', text: 'Fifteen minutes on a video call, using your own menu and hours.' },
  form: { businessLabel: 'Shop name' },
}

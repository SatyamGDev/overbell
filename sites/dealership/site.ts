import type { SiteConfig } from '../../src/features/microsite/types'

export const site: SiteConfig = {
  slug: 'dealership',
  audience: 'Car dealerships',
  meta: {
    title: 'Overbell for dealerships: every service call reaches the right desk',
    description: 'A phone system for car dealerships. Callers say what they need and reach sales, service or parts first time.',
  },
  theme: {
    fonts: { display: "'Overpass Variable', 'Highway Gothic', sans-serif", body: "'Overpass Variable', system-ui, sans-serif" },
    display: { weight: 800, tracking: '-0.025em', leading: 1.02 },
    action: { bg: '#FFB81C', fg: '#17232B' },
    focus: '#FFB81C',
    buttonRadius: '10px',
    tones: {
      hero: { bg: '#1E2C35', fg: '#F6F9FA' },
      calculator: { bg: '#1250A8', fg: '#FFFFFF' },
      features: { bg: '#1E2C35', fg: '#F6F9FA' },
      locations: { bg: '#DFE6EA', fg: '#17232B' },
      questions: { bg: '#FFFFFF', fg: '#17232B' },
      closing: { bg: '#1E2C35', fg: '#F6F9FA' },
    },
  },
  cta: 'Book a 15-minute demo',
  hero: {
    headline: 'Every service call reaches the right desk',
    intro: 'Callers say what they need. Overbell sends them to sales, service or parts, and has a second person ready if the first is busy.',
  },
  demo: {
    kind: 'route',
    callers: [
      { says: 'My check-engine light came on.', needs: 'service' },
      { says: 'Is the blue hatchback still there?', needs: 'sales' },
      { says: 'Do you have brake pads for a 2019 pickup?', needs: 'parts' },
    ],
    desks: [
      { id: 'sales', name: 'Sales', first: 'The salesperson on duty', backup: 'The sales manager', textBack: 'The caller gets a text with the listing and a link to book a test drive.' },
      { id: 'service', name: 'Service', first: 'The service advisor', backup: 'The second advisor', textBack: 'The caller gets a text with a link to book a service slot.' },
      { id: 'parts', name: 'Parts', first: 'The parts counter', backup: 'The parts manager', textBack: 'The caller gets a text asking for the part and the car. Parts replies in the morning.' },
    ],
  },
  calculator: {
    heading: 'What does a dropped service call cost?',
    intro: 'The starting numbers are examples. Slide them to match your dealership.',
    unit: 'repair visits',
    fields: {
      missedPerWeek: { label: 'Missed calls a week, per branch', min: 0, max: 100, step: 1, value: 12 },
      averageValue: { label: 'Average repair bill', min: 50, max: 1500, step: 10, value: 420 },
      buyRate: { label: 'Callers who would have booked', min: 0, max: 100, step: 5, value: 30 },
      locations: { label: 'Branches', min: 1, max: 20, step: 1, value: 2 },
    },
  },
  features: {
    heading: 'Built for three departments that share one number',
    layout: 'rows',
    items: [
      { name: 'No “press 1 for sales”', text: 'Callers say what they need in their own words. The menu is gone.' },
      { name: 'A second person, always', text: 'Set who rings next for each desk. The caller never lands back at reception.' },
      { name: 'The reason, before hello', text: 'The advisor’s screen shows what the caller said, so nobody has to repeat it.' },
      { name: 'After six, a text', text: 'Night callers get a link to book. Your team starts the day with a list, not a voicemail box.' },
    ],
  },
  locations: {
    heading: 'All your branches on one board',
    intro: 'Spot the branch with callers waiting and move a person, not a spreadsheet. Example data from a made-up Monday.',
    layout: 'table',
    rows: [
      { name: 'Riverside', answered: 143, texted: 12, waiting: 0, note: 'Clear' },
      { name: 'Airport Road', answered: 188, texted: 31, waiting: 3, note: 'Service is backed up' },
      { name: 'West Park', answered: 97, texted: 6, waiting: 0, note: 'Clear' },
      { name: 'Truck Center', answered: 72, texted: 9, waiting: 1, note: 'Parts on another call' },
    ],
  },
  questions: {
    heading: 'Questions dealers ask first',
    items: [
      { q: 'Do we keep our numbers?', a: 'Yes. Your main line and each department’s direct lines move over unchanged.' },
      { q: 'What if a caller mumbles or changes their mind?', a: 'Overbell asks once more. If it still isn’t sure, a person at reception takes the call.' },
      { q: 'Can salespeople use their own mobiles?', a: 'Yes. Calls ring their mobile, and customers see the dealership’s number.' },
      { q: 'How long does a branch take to switch?', a: 'It depends on your current contract and phones. We map both on the demo call and give you a date.' },
    ],
  },
  closing: { heading: 'Bring your trickiest call', text: 'In fifteen minutes, we’ll set up your desks and route it live.' },
  form: { businessLabel: 'Dealership name' },
}

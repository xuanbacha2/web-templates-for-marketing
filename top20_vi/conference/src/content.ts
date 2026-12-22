// Every string, figure and record on the site. Edit here first.
import type { TierId } from './shared/tickets'

export { TIERS, PROMOS } from './shared/tickets'

/**
 * Every photograph goes through this one map. The defaults are generated,
 * fictional placeholders in public/images/. Swap `src` for real photography
 * (a file in public/images/ or any URL) and update `alt`.
 */
export const PHOTOS = {
  summit: { src: '/images/summit.webp', alt: 'A packed hall facing a stage washed in aqua light, hands raised in the crowd' },
  past1: { src: '/images/past-1.webp', alt: 'A glass-roofed harbour hall glowing at blue hour, reflected in still water' },
  past2: { src: '/images/past-2.webp', alt: 'A full auditorium watching a keynote under warm amber and pink light' },
  past3: { src: '/images/past-3.webp', alt: 'A speaker alone in a spotlight on a dark blue stage, the audience in silhouette' },
  venue: { src: '/images/venue.webp', alt: 'A converted brick warehouse with glowing steel windows beside the river at dusk' },
  workshop: { src: '/images/workshop.webp', alt: 'People around long tables with laptops and paper prototypes in a bright workshop' },
  networking: { src: '/images/networking.webp', alt: 'Attendees talking in small groups in a sunny atrium during a coffee break' },
  quote: { src: '/images/quote.webp', alt: 'Portrait of Grant Holloway on a crimson backdrop' },
} as const

export const SITE = {
  name: 'Assembly',
  edition: 'Assembly 27',
  tagline: 'The two-day conference for people who build products.',
  dates: '17–18 June 2027',
  dayShort: '17–18',
  monthYear: 'June 2027',
  startsAt: '2027-06-17T09:00:00-04:00',
  city: 'New York',
  venue: 'The Ironworks',
  venueArea: 'Brooklyn, NY',
  address: '210 Kent Avenue, Brooklyn, NY 11249',
  email: 'hello@assembly.example',
  sponsorsEmail: 'partners@assembly.example',
  timezone: 'ET',
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'X (Twitter)', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'YouTube', href: 'https://youtube.com' },
  ],
}

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/agenda', label: 'Agenda' },
  { to: '/speakers', label: 'Speakers' },
  { to: '/recordings', label: 'Recordings' },
  { to: '/tickets', label: 'Tickets' },
]

export const HOME = {
  heroLine: ['Where builders', 'come together'],
  summitTitle: 'Assembly 2027 Global Summit, New York',
  summitIntro:
    'Two days, four stages and 60+ talks from the designers, engineers and product leads behind the tools you use every day. No sales pitches, no panels of five, just people showing how the work really gets done.',
  stats: [
    { value: '2,400', label: 'builders in the room' },
    { value: '64', label: 'talks & workshops' },
    { value: '4', label: 'stages' },
    { value: '31', label: 'countries' },
  ],
  marquee: ['Design systems', 'AI in production', 'Shipping weekly', 'Craft', 'Platform teams', 'Research ops', 'Type & motion', 'Indie software'],
  speakersTitle: 'Meet the minds',
  speakersIntro: 'Forty-two speakers who ship for a living. Here are a few.',
  agendaTitle: 'Two days, four stages',
  testimonials: [
    {
      quote: 'We saw a 3x jump in qualified leads after sponsoring. Easily one of the best brand decisions we made all year.',
      name: 'Grant Holloway',
      role: 'Head of Marketing, Fernway',
      photo: 'quote' as const,
    },
    {
      quote: 'I came for the design-systems track and left with three hires and a roadmap. The hallway track alone is worth the ticket.',
      name: 'Nadia Okafor',
      role: 'Design Director, Fieldnote',
      speaker: 'nadia-okafor',
    },
    {
      quote: 'The only conference where the engineers stay for the design talks and the designers stay for the infra ones.',
      name: 'Lucía Ferrer',
      role: 'VP Engineering, Kiln',
      speaker: 'lucia-ferrer',
    },
  ],
  previousTitle: 'Previously on Assembly',
  earlyBird: { title: ['Early-bird registration', 'ending soon'], cta: 'Confirm your seat', deadline: '2027-01-31T23:59:00-05:00' },
}

export const PAST_EDITIONS = [
  { year: '2024', city: 'Lisbon', photo: 'past3' as const, note: '1,600 attendees · 48 talks' },
  { year: '2025', city: 'Sydney', photo: 'past1' as const, note: '1,900 attendees · 55 talks' },
  { year: '2026', city: 'Chicago', photo: 'past2' as const, note: '2,200 attendees · 60 talks' },
]

export type TrackId = 'design' | 'engineering' | 'product' | 'ai' | 'leadership'

export const TRACKS: Record<TrackId, { label: string; tone: 'pink' | 'cobalt' | 'tangerine' | 'lime' | 'forest' }> = {
  design: { label: 'Design', tone: 'pink' },
  engineering: { label: 'Engineering', tone: 'cobalt' },
  product: { label: 'Product', tone: 'tangerine' },
  ai: { label: 'AI', tone: 'lime' },
  leadership: { label: 'Leadership', tone: 'forest' },
}

export type Speaker = {
  slug: string
  name: string
  role: string
  company: string
  photo: string
  track: TrackId
  pronouns?: string
  bio: string
  links: { label: string; href: string }[]
  featured?: boolean
}

const p = (n: string) => `/images/sp-${n}.webp`

export const SPEAKERS: Speaker[] = [
  {
    slug: 'nadia-okafor',
    name: 'Nadia Okafor',
    role: 'Design Director',
    company: 'Fieldnote',
    photo: p('01'),
    track: 'design',
    featured: true,
    bio: 'Nadia leads a 40-person design org that ships a note-taking app to nine million people. She rebuilt its design system twice and has opinions about both.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'tomas-lindqvist',
    name: 'Tomas Lindqvist',
    role: 'Principal Engineer',
    company: 'Halcyon Systems',
    photo: p('02'),
    track: 'engineering',
    featured: true,
    bio: 'Tomas has spent fifteen years making slow things fast, most recently a sync engine that serves 2 billion requests a day from a team of six.',
    links: [{ label: 'Blog', href: 'https://example.com' }],
  },
  {
    slug: 'mei-tanaka-ross',
    name: 'Mei Tanaka-Ross',
    role: 'Founder',
    company: 'Paperplane',
    photo: p('03'),
    track: 'product',
    featured: true,
    bio: 'Mei started Paperplane in a spare room and grew it to a 30-person company without a single sales call. She writes the product newsletter half the speakers read.',
    links: [{ label: 'Newsletter', href: 'https://example.com' }],
  },
  {
    slug: 'arjun-mehra',
    name: 'Arjun Mehra',
    role: 'Head of AI',
    company: 'Lumen Health',
    photo: p('04'),
    track: 'ai',
    featured: true,
    bio: 'Arjun puts language models in front of clinicians, which means he spends most of his time on evals, guardrails and saying no.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'helena-vasquez-hart',
    name: 'Helena Vasquez-Hart',
    role: 'Chief Product Officer',
    company: 'Tallow',
    photo: p('05'),
    track: 'leadership',
    featured: true,
    bio: 'Helena has run product at three companies through hypergrowth and one through a very public turnaround. She will talk about the turnaround.',
    links: [{ label: 'LinkedIn', href: 'https://linkedin.com' }],
  },
  {
    slug: 'marcus-bello',
    name: 'Marcus Bello',
    role: 'Staff Product Designer',
    company: 'Openroad',
    photo: p('06'),
    track: 'design',
    featured: true,
    bio: 'Marcus designs the trip planner inside a mapping app used in 140 countries, and prototypes everything in code before it reaches a review.',
    links: [{ label: 'Portfolio', href: 'https://example.com' }],
  },
  {
    slug: 'lucia-ferrer',
    name: 'Lucía Ferrer',
    role: 'VP Engineering',
    company: 'Kiln',
    photo: p('07'),
    track: 'leadership',
    featured: true,
    bio: 'Lucía grew Kiln’s engineering team from 12 to 140 while keeping deploys daily and on-call quiet. She is a reluctant but excellent manager of managers.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'callum-reid',
    name: 'Callum Reid',
    role: 'Indie Developer',
    company: 'Tinyhouse Apps',
    photo: p('08'),
    track: 'engineering',
    featured: true,
    bio: 'Callum makes small, profitable apps on his own. Seven of them, at last count, paying for a house in the hills and a very good espresso machine.',
    links: [{ label: 'Apps', href: 'https://example.com' }],
  },
  {
    slug: 'samira-haddad',
    name: 'Samira Haddad',
    role: 'Research Lead',
    company: 'Commonplace',
    photo: p('09'),
    track: 'product',
    bio: 'Samira built a research practice from scratch at a civic-tech company and runs 300 interviews a year without burning out her team.',
    links: [{ label: 'Website', href: 'https://example.com' }],
  },
  {
    slug: 'walter-brandt',
    name: 'Walter Brandt',
    role: 'Typographer & Author',
    company: 'Independent',
    photo: p('10'),
    track: 'design',
    bio: 'Walter has drawn typefaces for forty years and written two books about them. He thinks variable fonts are the best thing to happen to the web.',
    links: [{ label: 'Foundry', href: 'https://example.com' }],
  },
  {
    slug: 'robin-achterberg',
    name: 'Robin Achterberg',
    role: 'Creative Technologist',
    company: 'Studio Ohm',
    photo: p('11'),
    track: 'ai',
    pronouns: 'they/them',
    bio: 'Robin builds interactive installations and the tools behind them, lately with generative models that run on a laptop and a lot of duct tape.',
    links: [{ label: 'Studio', href: 'https://example.com' }],
  },
  {
    slug: 'daniel-santos',
    name: 'Daniel Santos',
    role: 'CTO',
    company: 'Harborline',
    photo: p('12'),
    track: 'engineering',
    bio: 'Daniel moved a twenty-year-old logistics platform to the cloud without a single day of downtime and lived to tell the story.',
    links: [{ label: 'Blog', href: 'https://example.com' }],
  },
]

export type Room = 'Main Stage' | 'Foundry Room' | 'The Loft' | 'Workshop Hall'
export const ROOMS: Room[] = ['Main Stage', 'Foundry Room', 'The Loft', 'Workshop Hall']

export type Session = {
  id: string
  day: 1 | 2
  start: string
  end: string
  title: string
  kind: 'keynote' | 'talk' | 'workshop' | 'break' | 'social'
  track?: TrackId
  room: Room
  speakers: string[]
  abstract?: string
  level?: 'All levels' | 'Intermediate' | 'Advanced'
}

export const DAYS = [
  { day: 1 as const, label: 'Day 1', date: 'Thu 17 June', iso: '2027-06-17' },
  { day: 2 as const, label: 'Day 2', date: 'Fri 18 June', iso: '2027-06-18' },
]

export const SESSIONS: Session[] = [
  { id: 'd1-doors', day: 1, start: '08:00', end: '09:00', title: 'Doors, badges and coffee', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd1-open',
    day: 1,
    start: '09:00',
    end: '09:45',
    title: 'Opening keynote: Build the thing you wish existed',
    kind: 'keynote',
    track: 'leadership',
    room: 'Main Stage',
    speakers: ['helena-vasquez-hart'],
    level: 'All levels',
    abstract:
      'Helena opens Assembly with the story of a product that nearly died, the three decisions that saved it, and why most roadmaps are a list of other people’s ideas.',
  },
  {
    id: 'd1-ds',
    day: 1,
    start: '10:00',
    end: '10:40',
    title: 'Your design system is a product. Staff it like one.',
    kind: 'talk',
    track: 'design',
    room: 'Main Stage',
    speakers: ['nadia-okafor'],
    level: 'Intermediate',
    abstract:
      'Two rebuilds, one migration and the org chart that finally made it stick. Nadia shares the adoption numbers, the governance model, and the components they deleted.',
  },
  {
    id: 'd1-sync',
    day: 1,
    start: '10:00',
    end: '10:40',
    title: 'Local-first sync at 2 billion requests a day',
    kind: 'talk',
    track: 'engineering',
    room: 'Foundry Room',
    speakers: ['tomas-lindqvist'],
    level: 'Advanced',
    abstract: 'CRDTs, conflict budgets and the one Postgres table everything depends on. A tour of the architecture behind a sync engine run by six people.',
  },
  {
    id: 'd1-research',
    day: 1,
    start: '10:00',
    end: '10:40',
    title: '300 interviews a year without burning out',
    kind: 'talk',
    track: 'product',
    room: 'The Loft',
    speakers: ['samira-haddad'],
    level: 'All levels',
    abstract: 'Recruiting pipelines, a shared insight repository and the rule that every engineer joins two calls a quarter.',
  },
  {
    id: 'd1-ws-proto',
    day: 1,
    start: '10:00',
    end: '12:00',
    title: 'Workshop: Prototyping in code for designers',
    kind: 'workshop',
    track: 'design',
    room: 'Workshop Hall',
    speakers: ['marcus-bello'],
    level: 'Intermediate',
    abstract: 'Bring a laptop. Marcus walks you from a static mock to a working prototype with real data, transitions and states in two hours.',
  },
  { id: 'd1-break1', day: 1, start: '10:40', end: '11:10', title: 'Coffee and hallway track', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd1-evals',
    day: 1,
    start: '11:10',
    end: '11:50',
    title: 'Evals before vibes: shipping AI to clinicians',
    kind: 'talk',
    track: 'ai',
    room: 'Main Stage',
    speakers: ['arjun-mehra'],
    level: 'Intermediate',
    abstract: 'How Lumen Health tests every model change against 4,000 graded cases before a doctor ever sees it, and the failures that taught them to.',
  },
  {
    id: 'd1-indie',
    day: 1,
    start: '11:10',
    end: '11:50',
    title: 'Seven small apps and a house in the hills',
    kind: 'talk',
    track: 'engineering',
    room: 'Foundry Room',
    speakers: ['callum-reid'],
    level: 'All levels',
    abstract: 'Pricing, support, the boring stack, and why the eighth app will probably be a spreadsheet.',
  },
  {
    id: 'd1-type',
    day: 1,
    start: '11:10',
    end: '11:50',
    title: 'Variable fonts are the best thing to happen to the web',
    kind: 'talk',
    track: 'design',
    room: 'The Loft',
    speakers: ['walter-brandt'],
    level: 'All levels',
    abstract: 'Forty years of drawing letters and one axis that changed everything. Live demos, strong opinions.',
  },
  { id: 'd1-lunch', day: 1, start: '12:00', end: '13:15', title: 'Lunch on the river terrace', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd1-growth',
    day: 1,
    start: '13:15',
    end: '13:55',
    title: 'Zero sales calls: product-led growth for real',
    kind: 'talk',
    track: 'product',
    room: 'Main Stage',
    speakers: ['mei-tanaka-ross'],
    level: 'All levels',
    abstract: 'The onboarding experiments, the pricing page rewrites and the dashboard Mei checks every morning.',
  },
  {
    id: 'd1-scale',
    day: 1,
    start: '13:15',
    end: '13:55',
    title: 'From 12 to 140 engineers, deploys still daily',
    kind: 'talk',
    track: 'leadership',
    room: 'Foundry Room',
    speakers: ['lucia-ferrer'],
    level: 'Intermediate',
    abstract: 'Team topology, on-call that people volunteer for, and the meeting Lucía cancelled that saved eight hours a week per engineer.',
  },
  {
    id: 'd1-ws-ai',
    day: 1,
    start: '13:15',
    end: '15:15',
    title: 'Workshop: Generative tools on a laptop',
    kind: 'workshop',
    track: 'ai',
    room: 'Workshop Hall',
    speakers: ['robin-achterberg'],
    level: 'Intermediate',
    abstract: 'Build a small interactive piece with an open model running locally. No cloud keys, no GPU needed.',
  },
  {
    id: 'd1-migrate',
    day: 1,
    start: '14:05',
    end: '14:45',
    title: 'Twenty years of logistics, zero days of downtime',
    kind: 'talk',
    track: 'engineering',
    room: 'Main Stage',
    speakers: ['daniel-santos'],
    level: 'Advanced',
    abstract: 'Strangler figs, dual writes and the shadow traffic that caught the bug everyone missed.',
  },
  {
    id: 'd1-maps',
    day: 1,
    start: '14:05',
    end: '14:45',
    title: 'Designing for 140 countries at once',
    kind: 'talk',
    track: 'design',
    room: 'The Loft',
    speakers: ['marcus-bello'],
    level: 'Intermediate',
    abstract: 'Right-to-left layouts, address formats and the local research trips that changed the trip planner.',
  },
  {
    id: 'd1-close',
    day: 1,
    start: '16:30',
    end: '17:15',
    title: 'Day 1 closing keynote: Craft is a team sport',
    kind: 'keynote',
    track: 'design',
    room: 'Main Stage',
    speakers: ['nadia-okafor', 'walter-brandt'],
    level: 'All levels',
    abstract: 'A conversation between a design director and a typographer about taste, teaching it and protecting it as a team grows.',
  },
  {
    id: 'd1-party',
    day: 1,
    start: '19:00',
    end: '23:00',
    title: 'Opening-night party at the Ironworks yard',
    kind: 'social',
    room: 'Main Stage',
    speakers: [],
    abstract: 'DJs, tacos and the best people-watching in Brooklyn. Full Pass and Team tickets.',
  },
  { id: 'd2-doors', day: 2, start: '08:30', end: '09:15', title: 'Breakfast and badges', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd2-open',
    day: 2,
    start: '09:15',
    end: '10:00',
    title: 'Keynote: The model is not the product',
    kind: 'keynote',
    track: 'ai',
    room: 'Main Stage',
    speakers: ['arjun-mehra'],
    level: 'All levels',
    abstract: 'What actually differentiates AI products once everyone can call the same models: data, workflow and trust.',
  },
  {
    id: 'd2-turn',
    day: 2,
    start: '10:15',
    end: '10:55',
    title: 'Leading a public turnaround',
    kind: 'talk',
    track: 'leadership',
    room: 'Main Stage',
    speakers: ['helena-vasquez-hart'],
    level: 'Intermediate',
    abstract: 'Layoffs, a relaunch and a press cycle. What Helena would do the same, and the one thing she would never do again.',
  },
  {
    id: 'd2-perf',
    day: 2,
    start: '10:15',
    end: '10:55',
    title: 'The fastest code is the code you delete',
    kind: 'talk',
    track: 'engineering',
    room: 'Foundry Room',
    speakers: ['tomas-lindqvist', 'callum-reid'],
    level: 'Intermediate',
    abstract: 'A principal engineer and an indie developer compare notes on cutting scope, dependencies and features.',
  },
  {
    id: 'd2-ws-research',
    day: 2,
    start: '10:15',
    end: '12:15',
    title: 'Workshop: Run a usability test in an hour',
    kind: 'workshop',
    track: 'product',
    room: 'Workshop Hall',
    speakers: ['samira-haddad'],
    level: 'All levels',
    abstract: 'Write the script, recruit from the room, run three sessions and synthesise before lunch.',
  },
  {
    id: 'd2-motion',
    day: 2,
    start: '10:15',
    end: '10:55',
    title: 'Interfaces that feel alive',
    kind: 'talk',
    track: 'design',
    room: 'The Loft',
    speakers: ['robin-achterberg'],
    level: 'All levels',
    abstract: 'Motion, sound and haptics borrowed from installation art and brought back to everyday software.',
  },
  { id: 'd2-break', day: 2, start: '10:55', end: '11:25', title: 'Coffee and sponsor hall', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd2-pricing',
    day: 2,
    start: '11:25',
    end: '12:05',
    title: 'Pricing is a product decision',
    kind: 'talk',
    track: 'product',
    room: 'Main Stage',
    speakers: ['mei-tanaka-ross'],
    level: 'Intermediate',
    abstract: 'Five pricing pages, three models and the experiment that doubled revenue per account.',
  },
  {
    id: 'd2-platform',
    day: 2,
    start: '11:25',
    end: '12:05',
    title: 'Platform teams that people actually like',
    kind: 'talk',
    track: 'engineering',
    room: 'Foundry Room',
    speakers: ['daniel-santos', 'lucia-ferrer'],
    level: 'Advanced',
    abstract: 'Paved roads, golden paths and the internal NPS survey that keeps a platform team honest.',
  },
  { id: 'd2-lunch', day: 2, start: '12:15', end: '13:30', title: 'Lunch and lightning talks', kind: 'break', room: 'Main Stage', speakers: [] },
  {
    id: 'd2-close',
    day: 2,
    start: '15:30',
    end: '16:30',
    title: 'Closing keynote: What we build next',
    kind: 'keynote',
    track: 'leadership',
    room: 'Main Stage',
    speakers: ['lucia-ferrer', 'mei-tanaka-ross', 'arjun-mehra'],
    level: 'All levels',
    abstract: 'Three speakers, one stage and the questions the audience voted for across both days.',
  },
]

export type Recording = {
  id: string
  title: string
  speaker: string
  year: '2026' | '2025' | '2024'
  track: TrackId
  duration: string
  poster: string
  views: string
}

export const RECORDINGS: Recording[] = [
  {
    id: 'r1',
    title: 'Ship the smallest thing that teaches you something',
    speaker: 'mei-tanaka-ross',
    year: '2026',
    track: 'product',
    duration: '32:14',
    poster: '/images/past-2.webp',
    views: '48k',
  },
  {
    id: 'r2',
    title: 'Tokens, themes and the death of the redline',
    speaker: 'nadia-okafor',
    year: '2026',
    track: 'design',
    duration: '28:40',
    poster: '/images/sp-01.webp',
    views: '61k',
  },
  {
    id: 'r3',
    title: 'Postgres is enough (until it isn’t)',
    speaker: 'tomas-lindqvist',
    year: '2026',
    track: 'engineering',
    duration: '41:02',
    poster: '/images/past-3.webp',
    views: '92k',
  },
  {
    id: 'r4',
    title: 'Guardrails are a UX problem',
    speaker: 'arjun-mehra',
    year: '2026',
    track: 'ai',
    duration: '26:55',
    poster: '/images/sp-04.webp',
    views: '37k',
  },
  {
    id: 'r5',
    title: 'Managers of managers, explained by one',
    speaker: 'lucia-ferrer',
    year: '2025',
    track: 'leadership',
    duration: '35:18',
    poster: '/images/sp-07.webp',
    views: '29k',
  },
  {
    id: 'r6',
    title: 'Prototype like you mean it',
    speaker: 'marcus-bello',
    year: '2025',
    track: 'design',
    duration: '30:09',
    poster: '/images/workshop.webp',
    views: '44k',
  },
  {
    id: 'r7',
    title: 'The one-person software company',
    speaker: 'callum-reid',
    year: '2025',
    track: 'engineering',
    duration: '24:31',
    poster: '/images/sp-08.webp',
    views: '110k',
  },
  {
    id: 'r8',
    title: 'Research that changes roadmaps',
    speaker: 'samira-haddad',
    year: '2025',
    track: 'product',
    duration: '33:47',
    poster: '/images/networking.webp',
    views: '21k',
  },
  {
    id: 'r9',
    title: 'A short history of the letter A',
    speaker: 'walter-brandt',
    year: '2024',
    track: 'design',
    duration: '38:12',
    poster: '/images/sp-10.webp',
    views: '57k',
  },
  { id: 'r10', title: 'Art machines', speaker: 'robin-achterberg', year: '2024', track: 'ai', duration: '22:05', poster: '/images/summit.webp', views: '33k' },
  {
    id: 'r11',
    title: 'Migrations without fear',
    speaker: 'daniel-santos',
    year: '2024',
    track: 'engineering',
    duration: '39:50',
    poster: '/images/sp-12.webp',
    views: '26k',
  },
  {
    id: 'r12',
    title: 'When the roadmap is on fire',
    speaker: 'helena-vasquez-hart',
    year: '2024',
    track: 'leadership',
    duration: '29:33',
    poster: '/images/sp-05.webp',
    views: '40k',
  },
]

export const TICKETS = {
  title: 'Get your ticket',
  intro: 'Early-bird prices until 31 January. Every in-person ticket includes lunch both days and a year of recordings.',
  compare: [
    { label: 'Main-stage talks', tiers: ['online', 'community', 'full', 'team'] as TierId[] },
    { label: 'All four stages', tiers: ['community', 'full', 'team'] as TierId[] },
    { label: 'Lunch and coffee', tiers: ['community', 'full', 'team'] as TierId[] },
    { label: 'Workshop seats', tiers: ['full', 'team'] as TierId[] },
    { label: 'Opening-night party', tiers: ['full', 'team'] as TierId[] },
    { label: 'Reserved keynote seating', tiers: ['full', 'team'] as TierId[] },
    { label: 'Recordings library (12 months)', tiers: ['online', 'community', 'full', 'team'] as TierId[] },
  ],
  guarantee: 'Full refund until 1 May 2027. Name changes free until the day before.',
}

export const CHECKOUT = {
  demoNote: 'Demo checkout: no card is charged and card details never leave your browser. Use 4242 4242 4242 4242, any future date and any CVC.',
  testCard: '4242424242424242',
}

export const VENUE = {
  title: 'The Ironworks, Brooklyn',
  intro:
    'A 19th-century steelworks on the East River, now four stages, a glass atrium and a yard with the best view of the Manhattan skyline. Ten minutes from the Bedford Avenue L stop.',
  facts: [
    { label: 'Address', value: '210 Kent Avenue, Brooklyn, NY 11249' },
    { label: 'Doors', value: '08:00 ET both days' },
    { label: 'Step-free', value: 'Every stage, lift to the Loft' },
    { label: 'Quiet room', value: 'Level 1, open all day' },
  ],
  travel: [
    { mode: 'Subway', detail: 'L train to Bedford Av, then a 10-minute walk west. G to Metropolitan Av, 15 minutes.' },
    { mode: 'Ferry', detail: 'NYC Ferry East River route to North Williamsburg. The pier is two blocks from the door.' },
    { mode: 'Bike', detail: 'Citi Bike docks on Kent Av and N 6th St. Free bike valet in the yard.' },
    { mode: 'Air', detail: 'JFK and LaGuardia are 35–45 minutes by car. Newark is about an hour.' },
  ],
  hotels: [
    { name: 'The Wythe Line', distance: '4 min walk', rate: 'from $289', code: 'ASSEMBLY27' },
    { name: 'Hotel Riverbend', distance: '9 min walk', rate: 'from $239', code: 'ASSEMBLY27' },
    { name: 'Kent House Hostel', distance: '12 min walk', rate: 'from $79', code: 'ASM-HOSTEL' },
  ],
}

export const SPONSORS = {
  title: 'Partner with Assembly',
  intro: 'Put your team in front of 2,400 people who choose the tools their companies buy. We cap sponsors at 24 so every one gets seen.',
  packages: [
    {
      id: 'headline',
      name: 'Headline',
      price: '$60k',
      seats: '2 left',
      perks: ['Keynote stage branding', '10 Full Passes', 'Booth in the atrium', 'Logo on every recording'],
    },
    { id: 'stage', name: 'Stage', price: '$25k', seats: '5 left', perks: ['One named stage for a day', '5 Full Passes', 'Booth in the sponsor hall'] },
    { id: 'community', name: 'Community', price: '$8k', seats: '9 left', perks: ['Diversity ticket fund', '2 Full Passes', 'Logo on site and badges'] },
  ],
  current: ['Fernway', 'Kiln', 'Halcyon', 'Paperplane', 'Openroad', 'Tallow', 'Fieldnote', 'Harborline', 'Commonplace', 'Lumen'],
  packageOptions: [
    { value: 'headline', label: 'Headline' },
    { value: 'stage', label: 'Stage' },
    { value: 'community', label: 'Community' },
    { value: 'unsure', label: 'Not sure yet' },
  ],
}

export const FAQS = [
  {
    q: 'Can I get a refund?',
    a: 'Yes. Full refunds until 1 May 2027, then 50% until 1 June. You can transfer your ticket to someone else for free at any time up to the day before.',
  },
  {
    q: 'Who is Assembly for?',
    a: 'Designers, engineers, product managers, researchers and founders who build software. Talks assume you do the work; nobody explains what a design system is.',
  },
  {
    q: 'Are the talks recorded?',
    a: 'Every main-stage and Foundry Room talk is recorded and posted to the recordings library within two weeks. Workshops are not recorded.',
  },
  {
    q: 'Do workshops cost extra?',
    a: 'No. Full Pass and Team tickets include two workshop seats. Reserve them from the agenda once you have a ticket; seats are capped at 40.',
  },
  {
    q: 'Is there a student or diversity discount?',
    a: 'The Community ticket is for students, founders of companies under ten people and independent makers. Our Community sponsors also fund 150 free tickets; applications open in March.',
  },
  {
    q: 'Is the venue accessible?',
    a: 'Every stage is step-free and the Loft has a lift. There is live captioning on the Main Stage, a quiet room and gender-neutral bathrooms on every floor.',
  },
  { q: 'Can I pay by invoice?', a: 'Yes, for five tickets or more. Choose the Team ticket, or email us and we will send an invoice with 30-day terms.' },
]

export const CONDUCT = [
  'Assembly is for everyone. We do not tolerate harassment of attendees, speakers, volunteers or staff in any form.',
  'Be kind in the room and online. Critique ideas, never people.',
  'Ask before photographing anyone. Lanyards with a yellow cord mean no photos.',
  'If something happens, find any volunteer in a pink shirt or email safety@assembly.example. We respond within 15 minutes during the event.',
]

export const FOOTER = {
  columns: [
    {
      title: 'Main pages',
      links: [
        { to: '/', label: 'Home' },
        { to: '/agenda', label: 'Agenda' },
        { to: '/speakers', label: 'Speakers' },
        { to: '/tickets', label: 'Tickets' },
        { to: '/schedule', label: 'My schedule' },
      ],
    },
    {
      title: 'Other pages',
      links: [
        { to: '/recordings', label: 'Recordings' },
        { to: '/venue', label: 'Venue & travel' },
        { to: '/sponsors', label: 'Sponsors' },
        { to: '/faq', label: 'FAQ' },
        { to: '/faq#conduct', label: 'Code of conduct' },
      ],
    },
    {
      title: 'Utility pages',
      links: [
        { to: '/styleguide', label: 'Style guide' },
        { to: '/orders', label: 'My tickets' },
        { to: '/this-page-does-not-exist', label: '404 page' },
      ],
    },
  ],
  newsletter: { title: 'Get the speaker drops first', placeholder: 'you@company.com', cta: 'Subscribe' },
  bottom: { left: 'Made for builders', mid: `© 2027 Assembly. All rights reserved.`, right: 'Powered by Freebuff Sites' },
}

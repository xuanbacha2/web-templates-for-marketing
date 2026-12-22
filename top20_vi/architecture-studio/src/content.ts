// Every string, figure and piece of seed data on the site lives here.
// Change the studio's name, projects, people and copy in this one file.

export const SITE = {
  name: 'Plinth Studio',
  short: 'Plinth',
  role: 'Architecture and interiors',
  founded: 2012,
  email: 'studio@plinth.example',
  press: 'press@plinth.example',
  careers: 'jobs@plinth.example',
  phone: '+81 3 5555 0142',
  offices: [
    { city: 'Tokyo', lines: ['3-14-2 Kanda Ogawamachi', 'Chiyoda, Tokyo 101-0052'], hours: 'Mon to Fri, 9:30 to 18:30 JST' },
    { city: 'Lisbon', lines: ['Rua das Janelas Verdes 41', '1200-690 Lisboa'], hours: 'Mon to Fri, 9:00 to 18:00 WET' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Are.na', href: 'https://are.na' },
  ],
}

// ---------------------------------------------------------------------------
// Photography. Every image on the site is picked by key from this one map, so
// swapping in real photography means changing `src` (a file in public/images
// or any URL) and `alt` here. The placeholders are drawn SVG scenes plus a few
// stock photos.

export const PHOTOS = {
  monolith: { src: '/images/monolith.webp', alt: 'A board-marked concrete house with a long dark window, standing on a court of grey pebbles' },
  cantilever: { src: '/images/cantilever.webp', alt: 'A cantilevered concrete house at dusk, lit from within, over a dark gravel garden' },
  courtyard: { src: '/images/courtyard.webp', alt: 'A walled concrete courtyard with a single maple and a black reflecting pool' },
  pavilion: { src: '/images/pavilion.webp', alt: 'A long pavilion with a thin roof on slender columns over a tidal marsh' },
  stair: { src: '/images/stair.webp', alt: 'A concrete stair lit by a tall slot of daylight' },
  stack: { src: '/images/stack.webp', alt: 'Stacked, offset concrete volumes of a hillside hotel with planted terraces above the sea' },
  timber: { src: '/images/timber.webp', alt: 'A gabled house clad in charred timber in a snowy meadow, its glass wall glowing' },
  gallery: { src: '/images/gallery.webp', alt: 'An empty white gallery under a long skylight with a single bench' },
  lobby: { src: '/images/lobby.webp', alt: 'A lobby with a curved limewash wall and a long travertine reception desk' },
  studio: { src: '/images/studio.webp', alt: 'The Lisbon studio: a long oak table with drawings and samples under tall windows' },
  workshop: { src: '/images/workshop.webp', alt: 'Card and timber models on a worktable in the studio workshop' },
  personA: { src: '/images/person-a.webp', alt: '' },
  personB: { src: '/images/person-b.webp', alt: '' },
  personC: { src: '/images/person-c.webp', alt: '' },
  personD: { src: '/images/person-d.webp', alt: '' },
  personE: { src: '/images/person-e.webp', alt: '' },
  personF: { src: '/images/person-f.webp', alt: '' },
  clientA: { src: '/images/client-a.webp', alt: '' },
  clientB: { src: '/images/client-b.webp', alt: '' },
  clientC: { src: '/images/client-c.webp', alt: '' },
} as const

export type PhotoKey = keyof typeof PHOTOS

// ---------------------------------------------------------------------------
// Navigation

export const NAV = [
  { to: '/work', label: 'Work' },
  { to: '/studio', label: 'Studio' },
  { to: '/services', label: 'Services' },
  { to: '/journal', label: 'Journal' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
] as const

// ---------------------------------------------------------------------------
// Projects

export const TYPOLOGIES = ['Residential', 'Cultural', 'Hospitality', 'Workplace', 'Interiors'] as const
export type Typology = (typeof TYPOLOGIES)[number]

export type ProjectStatus = 'Completed' | 'On site' | 'In design'

export type Project = {
  slug: string
  index: string
  name: string
  /** Card label, e.g. "House" in "House 01". */
  noun: string
  /** Two words, set on two lines on the home card. */
  kind: string
  city: string
  country: string
  year: number
  typology: Typology
  status: ProjectStatus
  area: number
  tone: 'signal' | 'flare' | 'ash'
  cover: PhotoKey
  gallery: PhotoKey[]
  summary: string
  quote: string
  body: string[]
  metrics: { value: number; unit: string; label: string }[]
  principles: [string, string][]
  client: string
  team: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'casa-noma',
    index: '01',
    name: 'Casa Noma',
    noun: 'House',
    kind: 'Concrete residence',
    city: 'Tokyo',
    country: 'JP',
    year: 2026,
    typology: 'Residential',
    status: 'Completed',
    area: 420,
    tone: 'signal',
    cover: 'monolith',
    gallery: ['monolith', 'cantilever', 'stair', 'courtyard'],
    summary: 'A concrete residence shaped around daylight, privacy and a quiet central courtyard.',
    quote: 'Concrete, light and landscape shaped into one quiet residence.',
    body: [
      'Casa Noma sits on a narrow lot between two busy streets. The brief asked for privacy without losing light, openness, or a connection to the garden the family had tended for thirty years.',
      'We answered with a closed concrete shell and an open heart. Every room faces a central courtyard; deep reveals pull daylight into the plan while keeping the street out of view. The board-marked walls were cast in local cedar, and the timber was reused for the joinery.',
      'The house is heated by the ground and cooled by the courtyard. Ninety-five percent of the floor area is lit by daylight for most of the year.',
    ],
    metrics: [
      { value: 95, unit: '%', label: 'Daylight access' },
      { value: 70, unit: '%', label: 'Local materials' },
      { value: 420, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'Every room borrows daylight from the courtyard.'],
      ['Material', 'Cedar-boarded concrete, reused as joinery.'],
      ['Proportion', 'A 2.7 m grid sets every wall and opening.'],
      ['Program', 'Three generations, one shared ground floor.'],
    ],
    client: 'Private client',
    team: ['Aiko Mori', 'Tomás Reis', 'Hana Ito'],
  },
  {
    slug: 'saltmarsh-pavilion',
    index: '02',
    name: 'Saltmarsh Pavilion',
    noun: 'Pavilion',
    kind: 'Visitor pavilion',
    city: 'Aarhus',
    country: 'DK',
    year: 2025,
    typology: 'Cultural',
    status: 'Completed',
    area: 780,
    tone: 'flare',
    cover: 'pavilion',
    gallery: ['pavilion', 'gallery', 'courtyard'],
    summary: 'A thin roof over a tidal marsh: a visitor centre that floats above the water line.',
    quote: 'A roof, some columns and the horizon. Nothing else was needed.',
    body: [
      'The pavilion welcomes visitors to a protected marsh. It had to stand on soft ground, flood twice a year and disappear against a long, flat horizon.',
      'A single steel-framed roof, 64 metres long, rests on slender columns driven into the marsh. Glazing is set back under the overhang so the building reads as a shadow line, not a wall.',
    ],
    metrics: [
      { value: 88, unit: '%', label: 'Daylight access' },
      { value: 64, unit: 'm', label: 'Roof span' },
      { value: 780, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'A deep overhang tempers low winter sun.'],
      ['Material', 'Galvanised steel and recycled oak decking.'],
      ['Proportion', 'Columns every 7.2 m, matched to the decking.'],
      ['Program', 'Exhibition, café and a classroom for schools.'],
    ],
    client: 'Aarhus Nature Trust',
    team: ['Tomás Reis', 'Lena Varga'],
  },
  {
    slug: 'lumen-stair-house',
    index: '03',
    name: 'Lumen Stair House',
    noun: 'House',
    kind: 'Narrow townhouse',
    city: 'Kyoto',
    country: 'JP',
    year: 2024,
    typology: 'Residential',
    status: 'Completed',
    area: 186,
    tone: 'ash',
    cover: 'stair',
    gallery: ['stair', 'monolith', 'gallery'],
    summary: 'A four-storey townhouse organised around a single stair and one tall slot of light.',
    quote: 'The stair is the house. Everything else hangs off it.',
    body: [
      'On a plot only 4.5 metres wide, the stair takes the full depth of the house. A slot window, 11 metres tall, lights it from top to bottom.',
      'Rooms open off the landings at half levels, so the house feels larger than its footprint and every floor sees the sky.',
    ],
    metrics: [
      { value: 92, unit: '%', label: 'Daylight access' },
      { value: 4.5, unit: 'm', label: 'Plot width' },
      { value: 186, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'One slot window lights four floors.'],
      ['Material', 'In-situ concrete, lime plaster, white oak.'],
      ['Proportion', 'Half levels at 1.35 m keep views connected.'],
      ['Program', 'A family of four and a home studio.'],
    ],
    client: 'Private client',
    team: ['Aiko Mori', 'Kenji Sato'],
  },
  {
    slug: 'terrace-hotel',
    index: '04',
    name: 'Terrace Hotel',
    noun: 'Hotel',
    kind: 'Terraced hotel',
    city: 'Lisbon',
    country: 'PT',
    year: 2027,
    typology: 'Hospitality',
    status: 'On site',
    area: 3400,
    tone: 'signal',
    cover: 'stack',
    gallery: ['stack', 'lobby', 'studio'],
    summary: 'Forty-two rooms in stacked, offset volumes, each with its own planted terrace.',
    quote: 'Every room has a garden, and every garden has a view of the river.',
    body: [
      'The hotel steps down a steep site above the Tagus. Four concrete volumes are offset so the roof of each becomes a garden for the floor above.',
      'Interiors are calm and mineral: travertine, limewash and oak, with the river as the only colour.',
    ],
    metrics: [
      { value: 42, unit: '', label: 'Rooms' },
      { value: 1200, unit: 'm²', label: 'Planted terraces' },
      { value: 3400, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'Deep reveals shade rooms from the west sun.'],
      ['Material', 'Pigmented concrete matched to local stone.'],
      ['Proportion', 'Volumes offset by one room width.'],
      ['Program', 'Rooms, a restaurant and a public roof garden.'],
    ],
    client: 'Casa Tejo Hotels',
    team: ['Tomás Reis', 'Inês Duarte', 'Lena Varga'],
  },
  {
    slug: 'black-barn',
    index: '05',
    name: 'Black Barn',
    noun: 'House',
    kind: 'Country house',
    city: 'Niseko',
    country: 'JP',
    year: 2023,
    typology: 'Residential',
    status: 'Completed',
    area: 240,
    tone: 'flare',
    cover: 'timber',
    gallery: ['timber', 'studio', 'courtyard'],
    summary: 'A charred-larch house with one big room that opens to the fields in summer.',
    quote: 'Built like a barn, lived in like a house.',
    body: [
      'A simple gabled form clad in charred larch, Black Barn is a weekend house for a family who ski in winter and farm in summer.',
      'Its south wall slides open completely, turning the living room into a covered porch.',
    ],
    metrics: [
      { value: 80, unit: '%', label: 'Timber by volume' },
      { value: 9, unit: 'm', label: 'Ridge height' },
      { value: 240, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'A full-width opening faces the low sun.'],
      ['Material', 'Charred larch, cut within 40 km.'],
      ['Proportion', 'A 45° roof sheds two metres of snow.'],
      ['Program', 'One big room, four small bedrooms.'],
    ],
    client: 'Private client',
    team: ['Kenji Sato', 'Hana Ito'],
  },
  {
    slug: 'kanda-courtyard-offices',
    index: '06',
    name: 'Kanda Courtyard',
    noun: 'Office',
    kind: 'Studio offices',
    city: 'Tokyo',
    country: 'JP',
    year: 2026,
    typology: 'Workplace',
    status: 'In design',
    area: 1650,
    tone: 'ash',
    cover: 'courtyard',
    gallery: ['courtyard', 'gallery', 'monolith'],
    summary: 'Offices for creative firms around a walled garden in the centre of the block.',
    quote: 'A garden first, then the desks around it.',
    body: [
      'The courtyard is carved out of a dense city block and planted with a single maple. Five floors of studios look into it.',
      'Floors are left open, with concrete cores and exposed services, so tenants can shape their own space.',
    ],
    metrics: [
      { value: 90, unit: '%', label: 'Desks with daylight' },
      { value: 5, unit: '', label: 'Floors' },
      { value: 1650, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'Every desk is within 7 m of a window.'],
      ['Material', 'Exposed concrete and recycled steel.'],
      ['Proportion', 'A 3.6 m structural grid.'],
      ['Program', 'Studios, a shared kitchen and a gallery.'],
    ],
    client: 'Ogawamachi Estates',
    team: ['Aiko Mori', 'Kenji Sato', 'Lena Varga'],
  },
  {
    slug: 'halcyon-lobby',
    index: '07',
    name: 'Halcyon Lobby',
    noun: 'Lobby',
    kind: 'Lobby interior',
    city: 'Milan',
    country: 'IT',
    year: 2025,
    typology: 'Interiors',
    status: 'Completed',
    area: 310,
    tone: 'signal',
    cover: 'lobby',
    gallery: ['lobby', 'studio', 'gallery'],
    summary: 'A travertine reception and a curved limewash wall for a residential tower lobby.',
    quote: 'Warm stone, soft light and nothing that shouts.',
    body: [
      'The tower lobby was dark and over-designed. We stripped it back to a single curved wall and one long desk in banded travertine.',
      'Light comes from a concealed cove and the tall window to the garden.',
    ],
    metrics: [
      { value: 100, unit: '%', label: 'Reused flooring' },
      { value: 14, unit: 'm', label: 'Travertine desk' },
      { value: 310, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'A concealed cove washes the curved wall.'],
      ['Material', 'Travertine, limewash and bronze.'],
      ['Proportion', 'The desk runs the full length of the wall.'],
      ['Program', 'Reception, waiting and a parcel room.'],
    ],
    client: 'Via Solari Residences',
    team: ['Inês Duarte', 'Hana Ito'],
  },
  {
    slug: 'kunsthal-annex',
    index: '08',
    name: 'Kunsthal Annex',
    noun: 'Gallery',
    kind: 'Gallery extension',
    city: 'Porto',
    country: 'PT',
    year: 2027,
    typology: 'Cultural',
    status: 'In design',
    area: 960,
    tone: 'flare',
    cover: 'gallery',
    gallery: ['gallery', 'pavilion', 'stair'],
    summary: 'Three top-lit rooms for prints and drawings, added to a nineteenth-century warehouse.',
    quote: 'Rooms that let the work, not the building, take the light.',
    body: [
      'The annex adds three gallery rooms to a listed warehouse. Each is lit by a long north skylight, diffused so the works on paper are never in direct sun.',
      'A new stair joins old and new without touching the historic facade.',
    ],
    metrics: [
      { value: 3, unit: '', label: 'Top-lit galleries' },
      { value: 50, unit: 'lux', label: 'Light on paper' },
      { value: 960, unit: 'm²', label: 'Floor area' },
    ],
    principles: [
      ['Light', 'North skylights, diffused twice.'],
      ['Material', 'White concrete and pale oak floors.'],
      ['Proportion', 'Rooms sized as 1 : 1.6 : 1 volumes.'],
      ['Program', 'Galleries, a print room and a library.'],
    ],
    client: 'Porto Print Foundation',
    team: ['Tomás Reis', 'Inês Duarte'],
  },
]

export const FEATURED = ['casa-noma', 'saltmarsh-pavilion', 'terrace-hotel', 'black-barn', 'kunsthal-annex']

// ---------------------------------------------------------------------------
// Home page

export const HOME = {
  title: ['Honest spaces', 'built for living'],
  explore: 'Explore the work',
  view: 'View',
  stats: [
    { value: 95, unit: '%', label: 'Natural light' },
    { value: 70, unit: '%', label: 'Local materials' },
    { value: 38, unit: '', label: 'Buildings completed' },
  ],
  bigWord: ['Plinth', 'studio'],
  approach: {
    label: 'Our approach',
    lead: 'Designed for light, built for living, shaped to sit calmly within its surroundings.',
    rest: 'Architecture should respond to context, material and the way people actually live.',
    tags: [
      { label: 'Light first', tone: 'signal' as const },
      { label: 'Material led', tone: 'outline' as const },
      { label: 'Context driven', tone: 'ink' as const },
    ],
    cards: [
      { value: 95, unit: '%', label: 'Daylight access' },
      { value: 70, unit: '%', label: 'Local materials' },
      { value: 12, unit: '', label: 'Years in practice' },
    ],
    rating: '4.9 rating',
    happy: 'Happy clients',
    bigLabel: 'Local materials',
    bigValue: 70,
  },
  selected: { title: 'Selected work', link: 'All projects' },
  cta: { title: ['Have a site?', 'Let’s talk'], body: 'Tell us about the place, the people and the budget. We reply to every brief within three working days.', button: 'Start a project' },
}

// ---------------------------------------------------------------------------
// Studio page

export const STUDIO = {
  title: ['A small studio', 'for quiet buildings'],
  intro:
    'Plinth is an architecture and interiors studio of 24 people in Tokyo and Lisbon. We design houses, cultural buildings, hotels and workplaces, and we stay with each project from the first site visit to the day the keys are handed over.',
  stats: [
    { value: 24, unit: '', label: 'People' },
    { value: 38, unit: '', label: 'Buildings completed' },
    { value: 2, unit: '', label: 'Studios' },
    { value: 11, unit: '', label: 'Awards' },
  ],
  values: [
    { title: 'Light first', body: 'We start every project by tracking the sun across the site for a full day, in every season we can.' },
    { title: 'Material led', body: 'We build with what is close: stone, timber and concrete sourced within a few hours of site wherever possible.' },
    { title: 'Context driven', body: 'A building is a neighbour before it is an object. We draw the street before we draw the house.' },
  ],
}

export const TEAM = [
  { name: 'Aiko Mori', role: 'Founding partner', city: 'Tokyo', photo: 'personA' as PhotoKey },
  { name: 'Tomás Reis', role: 'Partner', city: 'Lisbon', photo: 'personB' as PhotoKey },
  { name: 'Inês Duarte', role: 'Head of interiors', city: 'Lisbon', photo: 'personE' as PhotoKey },
  { name: 'Kenji Sato', role: 'Associate', city: 'Tokyo', photo: 'personD' as PhotoKey },
  { name: 'Hana Ito', role: 'Architect', city: 'Tokyo', photo: 'personC' as PhotoKey },
  { name: 'Lena Varga', role: 'Sustainability lead', city: 'Lisbon', photo: 'personF' as PhotoKey },
]

export const AWARDS = [
  { year: 2026, name: 'Japan Institute of Architects Prize', project: 'Casa Noma' },
  { year: 2025, name: 'Mies Crown Hall Americas shortlist', project: 'Saltmarsh Pavilion' },
  { year: 2025, name: 'Dezeen Awards, interior of the year', project: 'Halcyon Lobby' },
  { year: 2024, name: 'Good Design Award Gold', project: 'Lumen Stair House' },
  { year: 2023, name: 'Wood Design Award', project: 'Black Barn' },
]

export const REVIEWS = [
  { quote: 'They listened for months before they drew a line. The house feels like it was always there.', name: 'Yui Tanaka', role: 'Client, Casa Noma', photo: 'clientA' as PhotoKey, rating: 5 },
  { quote: 'Calm, exact and honest about cost. Our pavilion came in on budget and on time.', name: 'Mads Holm', role: 'Director, Aarhus Nature Trust', photo: 'clientB' as PhotoKey, rating: 5 },
  { quote: 'The team turned a dark lobby into the best room in the building.', name: 'Giulia Ferri', role: 'Via Solari Residences', photo: 'clientC' as PhotoKey, rating: 4.8 },
]

// ---------------------------------------------------------------------------
// Services page

export const SERVICES = [
  { title: 'Architecture', body: 'New buildings and extensions, from feasibility to completion.', items: ['Site and feasibility studies', 'Concept and planning', 'Technical design', 'Contract administration'] },
  { title: 'Interiors', body: 'Rooms, furniture and lighting designed with the building, not after it.', items: ['Spatial planning', 'Joinery and furniture', 'Lighting design', 'Material and finish schedules'] },
  { title: 'Landscape', body: 'Courtyards, gardens and roofs that make the building part of its place.', items: ['Courtyards and roof gardens', 'Planting plans', 'Water and drainage', 'Hard landscape'] },
  { title: 'Restoration', body: 'Careful repair and reuse of older buildings, listed or not.', items: ['Condition surveys', 'Heritage consents', 'Adaptive reuse', 'Low-carbon retrofit'] },
]

export const PROCESS = [
  { title: 'Brief', weeks: '2 to 4 weeks', body: 'We visit the site, listen, and write down what the building has to do and what it must never do.' },
  { title: 'Feasibility', weeks: '3 to 6 weeks', body: 'Massing, light studies and an honest first cost plan, so you know what is possible before committing.' },
  { title: 'Concept', weeks: '6 to 10 weeks', body: 'Plans, sections, models and a material palette. The design is agreed in principle.' },
  { title: 'Planning', weeks: '8 to 16 weeks', body: 'We prepare and submit the planning or building permit application and handle consultation.' },
  { title: 'Technical', weeks: '10 to 20 weeks', body: 'Detailed drawings and specifications, ready for builders to price and build from.' },
  { title: 'On site', weeks: 'Construction period', body: 'We visit site weekly, check quality, approve payments and hand over the finished building.' },
]

export const FAQS = [
  { q: 'How do you charge for your work?', a: 'Most projects are a fixed fee for each stage, agreed before we start that stage. For very small or uncertain projects we can work to an hourly rate with a cap.' },
  { q: 'What is the smallest project you take on?', a: 'We take on houses and interiors from around 80 m², and smaller pieces of work for existing clients.' },
  { q: 'Do you work outside Japan and Portugal?', a: 'Yes. We have built in Denmark, Italy and Korea, working with a local architect of record where needed.' },
  { q: 'Can you work with a builder we already know?', a: 'Of course. We can run a competitive tender or negotiate with a builder you trust.' },
  { q: 'How long does a typical house take?', a: 'From first meeting to moving in, usually 18 to 30 months, depending on planning and the size of the build.' },
]

// ---------------------------------------------------------------------------
// Journal

export type Post = {
  slug: string
  title: string
  category: 'Essay' | 'News' | 'Process' | 'Award'
  date: string
  minutes: number
  photo: PhotoKey
  excerpt: string
  body: string[]
}

export const POSTS: Post[] = [
  {
    slug: 'board-marked-concrete',
    title: 'Why we still cast concrete in timber',
    category: 'Process',
    date: '2026-10-14',
    minutes: 6,
    photo: 'monolith',
    excerpt: 'Board-marked concrete takes longer and costs more. Here is why we keep choosing it, and how we reuse the timber afterwards.',
    body: [
      'Every board leaves its grain in the wall. That record of how the building was made is the reason we keep casting in timber, even when steel forms would be faster.',
      'On Casa Noma we used local cedar for the formwork, then planed and reused the boards for the kitchen and the stair treads. Nothing was sent to landfill.',
      'The cost difference is real, about four percent of the build, but it buys a wall that needs no finish, no paint and no maintenance for a hundred years.',
    ],
  },
  {
    slug: 'jia-prize-2026',
    title: 'Casa Noma wins the JIA Prize',
    category: 'Award',
    date: '2026-09-02',
    minutes: 2,
    photo: 'cantilever',
    excerpt: 'The Japan Institute of Architects has awarded its 2026 prize to Casa Noma, our courtyard house in Tokyo.',
    body: ['We are proud to share that Casa Noma has received the 2026 JIA Prize. The jury praised its "quiet generosity to the street and to its family".', 'Thank you to our clients, the builders at Kanda Kōmuten and everyone in the studio who worked on it.'],
  },
  {
    slug: 'tracking-the-sun',
    title: 'A day on site, tracking the sun',
    category: 'Essay',
    date: '2026-07-21',
    minutes: 8,
    photo: 'stair',
    excerpt: 'Before we draw anything we spend a full day on site with a notebook, a compass and a folding chair.',
    body: ['We arrive before sunrise and leave after sunset. Every hour we note where the light falls, what it touches and what it misses.', 'These notes become the first drawing of every project: not a plan, but a map of the light.'],
  },
  {
    slug: 'lisbon-studio-opens',
    title: 'Our Lisbon studio has moved',
    category: 'News',
    date: '2026-05-06',
    minutes: 3,
    photo: 'studio',
    excerpt: 'After four years in Alfama we have moved to a larger, brighter studio on Rua das Janelas Verdes.',
    body: ['The new studio has room for twelve people, a model workshop and a long table for clients.', 'Come and visit; the door is open on Fridays.'],
  },
  {
    slug: 'low-carbon-retrofit',
    title: 'The greenest building is the one already standing',
    category: 'Essay',
    date: '2026-03-18',
    minutes: 7,
    photo: 'gallery',
    excerpt: 'Most of a building’s carbon is spent before anyone moves in. Reusing what exists is the most effective thing an architect can do.',
    body: ['On the Kunsthal Annex we kept the warehouse frame, roof trusses and brick walls, saving an estimated 620 tonnes of embodied carbon.', 'Reuse asks more of the design team: more surveys, more care and more patience. It is worth it.'],
  },
]

// ---------------------------------------------------------------------------
// Careers

export type Role = {
  slug: string
  title: string
  city: 'Tokyo' | 'Lisbon'
  type: 'Full time' | 'Part time' | 'Internship'
  team: string
  summary: string
  duties: string[]
  needs: string[]
}

export const ROLES: Role[] = [
  {
    slug: 'project-architect-tokyo',
    title: 'Project architect',
    city: 'Tokyo',
    type: 'Full time',
    team: 'Architecture',
    summary: 'Lead residential and workplace projects from concept to completion, working closely with a partner.',
    duties: ['Run projects day to day', 'Coordinate consultants and builders', 'Prepare planning and technical drawings'],
    needs: ['Registered architect, 5+ years in practice', 'Fluent Japanese, working English', 'Rhino and Archicad'],
  },
  {
    slug: 'interior-designer-lisbon',
    title: 'Interior designer',
    city: 'Lisbon',
    type: 'Full time',
    team: 'Interiors',
    summary: 'Design joinery, furniture and finishes for our hospitality and residential work.',
    duties: ['Develop material palettes and samples', 'Detail joinery and furniture', 'Visit suppliers and workshops'],
    needs: ['3+ years in interior design', 'A strong eye for material and detail', 'Portuguese or English'],
  },
  {
    slug: 'architectural-assistant-lisbon',
    title: 'Architectural assistant',
    city: 'Lisbon',
    type: 'Full time',
    team: 'Architecture',
    summary: 'Support project teams with models, drawings and research.',
    duties: ['Build physical and digital models', 'Produce drawings and visuals', 'Research materials and precedents'],
    needs: ['A degree in architecture', 'Good model-making skills', 'Curiosity and care'],
  },
  {
    slug: 'model-maker-intern-tokyo',
    title: 'Model-making intern',
    city: 'Tokyo',
    type: 'Internship',
    team: 'Workshop',
    summary: 'Six months in our model workshop, building study and presentation models.',
    duties: ['Build models in timber, card and plaster', 'Photograph models for clients', 'Keep the workshop in order'],
    needs: ['Studying architecture or design', 'Steady hands', 'Available for six months'],
  },
]

// ---------------------------------------------------------------------------
// Start a project (the brief form)

export const BRIEF = {
  steps: ['Project', 'Scope', 'You', 'Review'],
  typologies: ['New house', 'Extension or renovation', 'Interior', 'Hospitality', 'Workplace', 'Cultural or public', 'Something else'],
  stages: ['I have a site', 'I am looking for a site', 'I own the building', 'Just exploring'],
  budgets: ['Under ¥50m', '¥50m to ¥150m', '¥150m to ¥500m', 'Over ¥500m', 'Not sure yet'],
  timelines: ['As soon as possible', 'Within a year', 'In one to two years', 'No fixed date'],
  sources: ['A friend or client', 'Press', 'Instagram', 'Search', 'Other'],
}

export const FOOTER = {
  pitch: 'Architecture and interiors from Tokyo and Lisbon.',
  newsletter: { title: 'Studio notes', body: 'Four letters a year: new work, essays and open studio days.', placeholder: 'Email address', button: 'Subscribe', done: 'Thank you. The next letter is on its way.' },
}

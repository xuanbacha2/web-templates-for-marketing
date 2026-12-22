// Every string and all seed data for the site. Edit here; the pages read it.
//
// Photography: every image goes through IMG below. The files in
// public/images were generated for this template; swap in your own shots by
// replacing the files or pointing these paths somewhere else.

const img = (name: string) => `/images/${name}.webp`

export const IMG = {
  hero: img('hero'),
  bedroom: img('bedroom'),
  fireside: img('fireside'),
  mirror: img('mirror'),
  curtain: img('curtain'),
  linen: img('linen'),
  shadow: img('shadow'),
  showroom: img('showroom'),
  dining: img('dining'),
  kitchen: img('kitchen'),
  sofa: img('p-sofa'),
  chair: img('p-chair'),
  table: img('p-table'),
  diningTable: img('p-dining'),
  lamp: img('p-lamp'),
  stool: img('p-stool'),
  bed: img('p-bed'),
  vessels: img('p-vessel'),
} as const

export const SITE = {
  name: 'Halde Haus',
  role: 'Interior design studio and showroom',
  email: 'studio@haldehaus.com',
  phone: '+49 40 3861 2290',
  address: ['Kaistraße 14', '22767 Hamburg', 'Germany'],
  hours: [
    { days: 'Tuesday to Friday', time: '10:00 – 18:00' },
    { days: 'Saturday', time: '10:00 – 16:00' },
    { days: 'Sunday and Monday', time: 'By appointment' },
  ],
  social: [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
  ],
  currency: 'EUR',
}

export const NAV = [
  { to: '/collection', label: 'Collection' },
  { to: '/projects', label: 'Projects' },
  { to: '/studio', label: 'Studio' },
  { to: '/journal', label: 'Journal' },
  { to: '/consultation', label: 'Book a visit' },
] as const

// Display lines use {X} to mark a calligraphic capital.
export const HOME = {
  hero: {
    lines: ['Material.', '{M}eaning.', 'Mood.'],
    body: 'Halde Haus is a boutique interior design studio and showroom making light-filled, quietly tactile rooms with purpose and depth.',
    cta: { label: 'Get in touch', to: '/consultation' },
    scroll: 'Scroll to explore',
  },
  about: {
    eyebrow: 'About us',
    title: ['{D}esign with', 'intention'],
    body: 'At Halde Haus we believe a room is not only how it looks but how it makes you feel. We work in layers of light, form and material until clarity meets a quieter kind of beauty, and every piece earns its place.',
    cta: { label: 'Learn more', to: '/studio' },
    stats: [
      { value: '14', label: 'Years in practice' },
      { value: '160+', label: 'Homes completed' },
      { value: '38', label: 'Makers we work with' },
    ],
  },
  approach: {
    eyebrow: 'Process',
    title: '{O}ur approach',
    sub: 'Design in steps',
  },
  collection: {
    eyebrow: 'The showroom',
    title: ['{P}ieces made', 'to be lived with'],
    body: 'Furniture, lighting and objects from our own workshop and the small makers we have known for years. Every piece is on the floor in Hamburg.',
    cta: { label: 'View the collection', to: '/collection' },
  },
  projects: {
    eyebrow: 'Selected work',
    title: ['Rooms we', 'have {s}haped'],
    cta: { label: 'All projects', to: '/projects' },
  },
  journal: {
    eyebrow: 'Journal',
    title: ['Notes from', 'the {S}tudio'],
    cta: { label: 'Read the journal', to: '/journal' },
  },
  visit: {
    eyebrow: 'Visit the showroom',
    title: ['Come and', '{s}it a while'],
    body: 'Book an hour on the showroom floor with one of our designers, or a full consultation for a room or a whole home. Bring plans, photographs, fabric you love.',
    cta: { label: 'Book a visit', to: '/consultation' },
  },
}

export type Step = { n: number; title: string; body: string; image: string; duration: string; deliverables: string[] }

export const STEPS: Step[] = [
  {
    n: 1,
    title: 'Discovery & visioning',
    body: 'We begin by listening: understanding your lifestyle, needs and hopes, and uncovering the deeper values behind your space.',
    image: IMG.mirror,
    duration: '2–3 weeks',
    deliverables: ['Site visit and measured survey', 'Lifestyle interview', 'Mood and material direction'],
  },
  {
    n: 2,
    title: 'Concept & materials',
    body: 'Plans, sections and a physical board of timber, stone, plaster and cloth, so you can hold the room in your hands before it is built.',
    image: IMG.linen,
    duration: '4–6 weeks',
    deliverables: ['Layout options', 'Material and finish board', 'Lighting concept', 'Indicative budget'],
  },
  {
    n: 3,
    title: 'Detailing & making',
    body: 'We draw every joinery detail and commission pieces from our workshop and partner makers, then manage trades and samples on site.',
    image: IMG.kitchen,
    duration: '8–16 weeks',
    deliverables: ['Joinery and lighting drawings', 'Furniture and fabric schedule', 'Site management'],
  },
  {
    n: 4,
    title: 'Installation & styling',
    body: 'Furniture arrives, art is hung, beds are made. We hand you a finished home and a care book for every material in it.',
    image: IMG.curtain,
    duration: '1–2 weeks',
    deliverables: ['Delivery and installation', 'Styling and art placement', 'Material care book'],
  },
]

export type Finish = { name: string; hex: string }
export type Product = {
  slug: string
  name: string
  category: Category
  material: Material
  price: number
  image: string
  maker: string
  leadTime: string
  dimensions: { w: number; d: number; h: number }
  finishes: Finish[]
  summary: string
  details: string[]
  isNew?: boolean
}

export const CATEGORIES = ['Seating', 'Tables', 'Lighting', 'Bedroom', 'Objects'] as const
export type Category = (typeof CATEGORIES)[number]
export const MATERIALS = ['Boucle', 'Oak', 'Walnut', 'Travertine', 'Linen', 'Paper', 'Stoneware'] as const
export type Material = (typeof MATERIALS)[number]

export const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'name', label: 'Name, A to Z' },
] as const
export type Sort = (typeof SORTS)[number]['value']

const BOUCLE: Finish[] = [
  { name: 'Oat boucle', hex: '#e9e0d2' },
  { name: 'Clay boucle', hex: '#c7a58a' },
  { name: 'Ash boucle', hex: '#a29d95' },
]

export const PRODUCTS: Product[] = [
  {
    slug: 'ora-sofa',
    name: 'Ora Sofa',
    category: 'Seating',
    material: 'Boucle',
    price: 6480,
    image: IMG.sofa,
    maker: 'Halde workshop, Hamburg',
    leadTime: '10–12 weeks',
    dimensions: { w: 284, d: 102, h: 72 },
    finishes: BOUCLE,
    summary: 'A low, curving modular sofa in heavy wool boucle. Three pieces that settle into an arc or a long straight run.',
    details: ['Solid beech frame, webbed seat', 'Feather-wrapped foam cushions', 'Removable, dry-cleanable covers', 'Rearranges into three layouts'],
    isNew: true,
  },
  {
    slug: 'lune-lounge-chair',
    name: 'Lune Lounge Chair',
    category: 'Seating',
    material: 'Boucle',
    price: 2890,
    image: IMG.chair,
    maker: 'Halde workshop, Hamburg',
    leadTime: '8–10 weeks',
    dimensions: { w: 92, d: 86, h: 74 },
    finishes: BOUCLE,
    summary: 'A rounded shell chair on a turned oak plinth. Deep enough to fold your legs into, upright enough to read in.',
    details: ['Turned solid oak base', 'Swivels 360° with a soft return', 'Wool and alpaca boucle', 'Made to order in Hamburg'],
  },
  {
    slug: 'sill-coffee-table',
    name: 'Sill Coffee Table',
    category: 'Tables',
    material: 'Travertine',
    price: 2140,
    image: IMG.table,
    maker: 'Pietra Lenta, Tivoli',
    leadTime: '6–8 weeks',
    dimensions: { w: 110, d: 110, h: 34 },
    finishes: [
      { name: 'Honed travertine', hex: '#d9c6ad' },
      { name: 'Filled travertine', hex: '#cbb497' },
    ],
    summary: 'A single round slab of Roman travertine on a thick drum base. Honed by hand to a soft, chalky finish.',
    details: ['Roman travertine, unfilled or filled', 'Sealed against rings and oils', 'Delivered and placed by two people', 'Each slab is unique'],
  },
  {
    slug: 'tor-dining-table',
    name: 'Tor Dining Table',
    category: 'Tables',
    material: 'Oak',
    price: 4960,
    image: IMG.diningTable,
    maker: 'Halde workshop, Hamburg',
    leadTime: '12–14 weeks',
    dimensions: { w: 200, d: 110, h: 75 },
    finishes: [
      { name: 'Smoked oak', hex: '#6e4b31' },
      { name: 'Natural oak', hex: '#b88a5c' },
      { name: 'Bleached oak', hex: '#d8c3a4' },
    ],
    summary: 'A solid oak top on a fluted column base, sized for eight. The flutes are cut by hand, one at a time.',
    details: ['FSC solid European oak', 'Hard-wax oil finish', 'Seats six to eight', 'Longer sizes to order'],
  },
  {
    slug: 'veil-floor-lamp',
    name: 'Veil Floor Lamp',
    category: 'Lighting',
    material: 'Paper',
    price: 980,
    image: IMG.lamp,
    maker: 'Atelier Shoji, Kyoto',
    leadTime: '4–6 weeks',
    dimensions: { w: 32, d: 32, h: 168 },
    finishes: [
      { name: 'Washi, oak legs', hex: '#efe4cf' },
      { name: 'Washi, walnut legs', hex: '#5c4130' },
    ],
    summary: 'A tall column of handmade washi on a three-legged oak stand. Warm, even light, like a lantern left on.',
    details: ['Hand-laid mulberry paper', 'Dimmable E27 fitting', 'Foot dimmer on a cloth cable', 'Replacement shades available'],
    isNew: true,
  },
  {
    slug: 'burl-stool',
    name: 'Burl Stool',
    category: 'Seating',
    material: 'Walnut',
    price: 720,
    image: IMG.stool,
    maker: 'Halde workshop, Hamburg',
    leadTime: '3–4 weeks',
    dimensions: { w: 38, d: 38, h: 46 },
    finishes: [
      { name: 'Oiled walnut', hex: '#5a3a25' },
      { name: 'Charred oak', hex: '#2f2521' },
    ],
    summary: 'Carved from a single round of walnut, chisel marks left on. A stool, a side table, a place to put a cup.',
    details: ['Solid walnut or charred oak', 'Carved by hand, every one different', 'Natural oil finish', 'Felt pads underneath'],
  },
  {
    slug: 'dune-bed',
    name: 'Dune Bed',
    category: 'Bedroom',
    material: 'Linen',
    price: 5320,
    image: IMG.bed,
    maker: 'Halde workshop, Hamburg',
    leadTime: '10–12 weeks',
    dimensions: { w: 186, d: 218, h: 96 },
    finishes: [
      { name: 'Flax linen', hex: '#d8ccb8' },
      { name: 'Bark linen', hex: '#8b7462' },
    ],
    summary: 'A low oak platform with a rounded, fully upholstered headboard in stonewashed linen. Built for a 180 × 200 mattress.',
    details: ['Solid oak platform and slats', 'Removable linen headboard cover', 'Fits a 180 × 200 cm mattress', 'Assembled in your room'],
  },
  {
    slug: 'kiln-vessels',
    name: 'Kiln Vessels, set of three',
    category: 'Objects',
    material: 'Stoneware',
    price: 340,
    image: IMG.vessels,
    maker: 'Mette Ravn Ceramics, Aarhus',
    leadTime: 'In stock',
    dimensions: { w: 22, d: 22, h: 38 },
    finishes: [
      { name: 'Clay, ash and charcoal', hex: '#8c7867' },
    ],
    summary: 'Three hand-thrown stoneware vessels in a wood-fired glaze. Hold water for branches; also lovely empty.',
    details: ['Wood-fired stoneware', 'Watertight glaze inside', 'Heights 38, 30 and 22 cm', 'Each set is one of a kind'],
  },
]

export type Project = {
  slug: string
  name: string
  location: string
  year: number
  type: string
  area: number
  scope: string[]
  cover: string
  gallery: string[]
  summary: string
  story: string[]
  pieces: string[]
}

export const PROJECTS: Project[] = [
  {
    slug: 'house-in-the-pines',
    name: 'House in the Pines',
    location: 'Lüneburg Heath',
    year: 2026,
    type: 'Country house',
    area: 240,
    scope: ['Full interior', 'Joinery', 'Furniture'],
    cover: IMG.bedroom,
    gallery: [IMG.bedroom, IMG.fireside, IMG.linen],
    summary: 'A weekend house among pines, where carved timber walls frame the forest like a painting.',
    story: [
      'The clients wanted a house that slowed them down. We started with the windows: every room is turned to the trees, and the walls around them are carved oak ribbons that catch the low northern light.',
      'Inside, the palette stays close to the forest floor. Oatmeal linen, walnut, stone underfoot. Nothing shines; everything can be touched.',
    ],
    pieces: ['dune-bed', 'burl-stool', 'veil-floor-lamp'],
  },
  {
    slug: 'atelier-flat',
    name: 'Atelier Flat',
    location: 'Hamburg, Altona',
    year: 2025,
    type: 'Apartment',
    area: 118,
    scope: ['Refurbishment', 'Lighting', 'Styling'],
    cover: IMG.mirror,
    gallery: [IMG.mirror, IMG.shadow, IMG.curtain],
    summary: 'A painter’s flat on the fourth floor, reworked around afternoon sun and one great round mirror.',
    story: [
      'The flat faced west and was dark until three. We moved the kitchen, opened the hall and hung a split oak mirror opposite the windows to throw the afternoon back into the room.',
      'Limewash walls, a travertine table and a single boucle chair keep it spare enough to paint in.',
    ],
    pieces: ['lune-lounge-chair', 'sill-coffee-table'],
  },
  {
    slug: 'linden-townhouse',
    name: 'Linden Townhouse',
    location: 'Berlin, Prenzlauer Berg',
    year: 2025,
    type: 'Townhouse',
    area: 310,
    scope: ['Full interior', 'Kitchen', 'Joinery'],
    cover: IMG.dining,
    gallery: [IMG.dining, IMG.kitchen, IMG.showroom],
    summary: 'Five storeys of a narrow 1890s townhouse, joined by one material story: oak, plaster and stone.',
    story: [
      'A family of five, a narrow plan and a lot of stairs. We gave each floor one job and one material, and let the oak stair tie them together.',
      'The kitchen and dining room share the garden floor: a fluted oak island, a travertine top and a table long enough for homework and supper.',
    ],
    pieces: ['tor-dining-table', 'kiln-vessels', 'veil-floor-lamp'],
  },
  {
    slug: 'harbour-loft',
    name: 'Harbour Loft',
    location: 'Copenhagen, Nordhavn',
    year: 2024,
    type: 'Loft',
    area: 164,
    scope: ['Interior architecture', 'Furniture', 'Art'],
    cover: IMG.hero,
    gallery: [IMG.hero, IMG.fireside, IMG.shadow],
    summary: 'A former grain store, softened with curved plaster, deep sofas and the darkest oak floor we have laid.',
    story: [
      'Concrete, steel and a view of the cranes. We wrapped the living space in a curved plaster wall, laid smoked oak underfoot and kept the light low and warm.',
      'An arched mirror on a reclaimed beam doubles the room at dusk.',
    ],
    pieces: ['ora-sofa', 'burl-stool', 'kiln-vessels'],
  },
]

export type Post = {
  slug: string
  title: string
  category: 'Spaces' | 'Materials' | 'Studio'
  date: string
  minutes: number
  image: string
  excerpt: string
  body: { heading?: string; text: string }[]
}

export const POSTS: Post[] = [
  {
    slug: 'spaces-that-breathe',
    title: 'Spaces that breathe',
    category: 'Spaces',
    date: '2026-10-28',
    minutes: 6,
    image: IMG.curtain,
    excerpt: 'Why the emptiest corner in a room is often the one that matters most, and how to leave it alone.',
    body: [
      { text: 'Every project has a moment where the client asks what goes in the corner. Often our answer is: nothing yet. A room needs a place for the eye to rest, the same way a page needs margins.' },
      { heading: 'Light first', text: 'Before we draw furniture we watch the light for a full day. Where it falls at eight, where it pools at four. The quiet places usually choose themselves.' },
      { heading: 'Fewer, heavier things', text: 'One solid console in oak does more than three light pieces. Weight reads as calm. It also means fewer things to dust.' },
      { text: 'Sheer linen at the windows softens the edge of the day without closing the room. It is the cheapest change we make and the one clients mention most.' },
    ],
  },
  {
    slug: 'on-limewash',
    title: 'On limewash',
    category: 'Materials',
    date: '2026-10-09',
    minutes: 4,
    image: IMG.shadow,
    excerpt: 'Limewash moves with the light in a way flat paint never will. A short guide to living with it.',
    body: [
      { text: 'Limewash is crushed limestone, water and pigment, brushed on in crossing strokes. It cures slowly by drawing carbon from the air, and it never looks the same twice.' },
      { heading: 'What to expect', text: 'Clouding, brush marks, a soft chalky surface. That is the point. It scuffs, and the scuffs blend away with a damp cloth and time.' },
      { heading: 'Where it works', text: 'Living rooms, bedrooms and stairwells, anywhere the light changes through the day. In bathrooms we use a tadelakt plaster instead.' },
    ],
  },
  {
    slug: 'touch-first',
    title: 'Touch first: choosing textiles',
    category: 'Materials',
    date: '2026-09-18',
    minutes: 5,
    image: IMG.linen,
    excerpt: 'We choose cloth with our eyes closed. How we build a textile palette for a whole home.',
    body: [
      { text: 'A room is mostly touched, not looked at. Sofa arms, bed linen, the curtain you pull each morning. So we start every textile palette by hand.' },
      { heading: 'Three weights', text: 'One heavy cloth (boucle, wool), one middle (washed linen) and one fine (cotton voile). Every room gets all three; the proportions change.' },
      { heading: 'Colour last', text: 'Once the hand is right we tune colour to the floor and the light, usually within a narrow band of oat, clay and bark.' },
    ],
  },
  {
    slug: 'a-softer-minimalism',
    title: 'A softer kind of minimalism',
    category: 'Studio',
    date: '2026-08-30',
    minutes: 7,
    image: IMG.fireside,
    excerpt: 'Minimal does not have to mean cold. Notes on warmth, clutter and the things people actually keep.',
    body: [
      { text: 'We are often called minimalist. We would rather say edited. A room can be spare and still hold a stack of books, a throw left on a chair, a fire.' },
      { heading: 'Warm whites', text: 'We never specify a cool white. Our whites carry a little ochre or umber, which keeps them friendly at night under warm bulbs.' },
      { heading: 'Storage you do not see', text: 'The real secret of a calm room is joinery. If everything has a home behind a door, the open shelves can stay generous and loose.' },
    ],
  },
  {
    slug: 'inside-the-showroom',
    title: 'Inside the showroom',
    category: 'Studio',
    date: '2026-08-04',
    minutes: 3,
    image: IMG.showroom,
    excerpt: 'Our new floor in an old Altona warehouse: why we built a showroom you can sit in for an hour.',
    body: [
      { text: 'For years clients met our furniture in a PDF. Now they can sit in it. The showroom is set out as rooms, not rows, so you can feel a sofa against a rug, under a lamp, beside a window.' },
      { heading: 'Come with plans', text: 'Bring drawings, photographs or a swatch of something you love. A designer will spend the hour with you, and the coffee is good.' },
    ],
  },
]

export const STUDIO = {
  eyebrow: 'The studio',
  title: ['A small studio', 'for {q}uiet rooms'],
  intro: 'Halde Haus was founded in Hamburg in 2012 by an architect and a furniture maker who kept ending up on the same projects. Today we are eleven designers, makers and project managers, with a workshop behind the showroom.',
  values: [
    { title: 'Light before objects', body: 'We plan every room around the light it has, then the furniture it needs.' },
    { title: 'Materials that age well', body: 'Solid timber, natural stone, lime plaster, wool and linen. Things that get better with wear.' },
    { title: 'Made close to home', body: 'Most of our furniture is built in our own workshop or by makers within a day’s drive.' },
  ],
  services: [
    { title: 'Full interior design', body: 'From survey to styling, for whole homes and new builds.', from: 'From €18,000' },
    { title: 'Room by room', body: 'A single living room, kitchen or bedroom, designed and furnished.', from: 'From €4,500' },
    { title: 'Showroom consultation', body: 'Ninety minutes with a designer to plan furniture, colour and light.', from: '€180, credited on order' },
  ],
  team: [
    { name: 'Ines Halde', role: 'Founder, interior architect' },
    { name: 'Jonas Brekke', role: 'Founder, head of workshop' },
    { name: 'Lea Moritz', role: 'Senior designer' },
    { name: 'Tomás Riera', role: 'Project manager' },
  ],
}

export const CONSULT = {
  types: [
    { id: 'showroom', title: 'Showroom visit', duration: '60 min', price: 'Free', body: 'Walk the floor with a designer and try the pieces.' },
    { id: 'design', title: 'Design consultation', duration: '90 min', price: '€180', body: 'Bring plans and photos; leave with a layout and palette.' },
    { id: 'virtual', title: 'Video call', duration: '45 min', price: 'Free', body: 'A first conversation about your project, from anywhere.' },
  ],
  rooms: ['Living room', 'Kitchen & dining', 'Bedroom', 'Whole home', 'Workplace', 'Not sure yet'],
  budgets: ['Under €10k', '€10k – €30k', '€30k – €80k', '€80k +', 'Not sure yet'],
  faq: [
    { q: 'Do I need an appointment to visit?', a: 'Walk-ins are welcome Tuesday to Saturday. Booking guarantees a designer for the hour.' },
    { q: 'Is the design consultation credited?', a: 'Yes. The €180 fee comes off your first furniture order or design contract.' },
    { q: 'Do you work outside Germany?', a: 'We work across northern Europe and deliver furniture anywhere in the EU and the UK.' },
    { q: 'Can I reschedule?', a: 'Of course. Reply to your confirmation email up to 24 hours before.' },
  ],
}

export const QUOTE = {
  title: 'Quote list',
  intro: 'Collect pieces as you browse. We reply within two working days with prices, lead times and delivery for your address.',
  empty: { title: 'Your quote list is empty', body: 'Add pieces from the collection and send them to us in one request.' },
  timelines: ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Just browsing'],
}

export const FOOTER = {
  newsletter: { title: 'Letters from the studio', body: 'A short note every month: new pieces, finished rooms, open evenings.' },
}

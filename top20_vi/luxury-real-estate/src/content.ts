// Every string, price and seed record on the site lives here. Edit this file
// first. Images all go through IMAGES so you can swap in real photography.

export const SITE = {
  name: 'Crestmoor Estates',
  short: 'Crestmoor',
  tagline: 'Property across British Columbia',
  phone: '+1 604 555 0148',
  phoneHref: 'tel:+16045550148',
  email: 'hello@crestmoor.example',
  licence: 'Licensed brokerage, BC Financial Services Authority #X-20418 (sample)',
  founded: 2004,
}

/** Every photograph on the site. Replace `src` with your own file in
 *  public/images or any URL, and keep `alt` describing the picture. */
export const IMAGES = {
  heroTowers: { src: '/images/hero-towers.webp', alt: 'Two white residential towers and a low apartment block against a red sky' },
  aboutFacade: { src: '/images/about-facade.webp', alt: 'Looking up at a dark concrete grid facade' },
  home1: { src: '/images/home-1.webp', alt: 'Cedar and glass house among tall firs at dusk' },
  home2: { src: '/images/home-2.webp', alt: 'Penthouse terrace looking over the harbour to the mountains' },
  home3: { src: '/images/home-3.webp', alt: 'Heritage brick townhouses with bay windows on a leafy street' },
  home4: { src: '/images/home-4.webp', alt: 'Waterfront villa with an infinity pool facing the sea' },
  home5: { src: '/images/home-5.webp', alt: 'Loft with tall steel windows and exposed brick' },
  home6: { src: '/images/home-6.webp', alt: 'Row of concrete townhomes with timber screens' },
  home7: { src: '/images/home-7.webp', alt: 'Glass-fronted ground-floor commercial space' },
  home8: { src: '/images/home-8.webp', alt: 'Hillside house with glass walls over the city at twilight' },
  intLiving: { src: '/images/int-living.webp', alt: 'Double-height living room with a stone fireplace' },
  intKitchen: { src: '/images/int-kitchen.webp', alt: 'Kitchen with a marble island and pendant lights' },
  intBedroom: { src: '/images/int-bedroom.webp', alt: 'Bedroom with linen bedding and a city view' },
  intBath: { src: '/images/int-bath.webp', alt: 'Stone bathtub in front of a window onto trees' },
  dev1: { src: '/images/dev-1.webp', alt: 'Render of a slender tower with curved balconies' },
  dev2: { src: '/images/dev-2.webp', alt: 'Render of a terraced building planted with greenery' },
  dev3: { src: '/images/dev-3.webp', alt: 'Render of two waterfront towers over a boardwalk' },
  agent1: { src: '/images/agent-1.webp', alt: 'Portrait of Helena Ward' },
  agent2: { src: '/images/agent-2.webp', alt: 'Portrait of Marco Bellini' },
  agent3: { src: '/images/agent-3.webp', alt: 'Portrait of Yuna Okafor-Lin' },
  agent4: { src: '/images/agent-4.webp', alt: 'Portrait of Graham Ashby' },
  agent5: { src: '/images/agent-5.webp', alt: 'Portrait of Dev Malhotra' },
  agent6: { src: '/images/agent-6.webp', alt: 'Portrait of Amara Nwosu' },
  agent7: { src: '/images/agent-7.webp', alt: 'Portrait of Theo Laurent' },
  agent8: { src: '/images/agent-8.webp', alt: 'Portrait of Ines Castell' },
} as const
export type ImageKey = keyof typeof IMAGES

export const NAV = [
  { to: '/about', label: 'About' },
  { to: '/search', label: 'Listings' },
  { to: '/developments', label: 'New homes' },
  { to: '/agents', label: 'Agents' },
  { to: '/insights', label: 'Insights' },
] as const

export const HERO = {
  headline: 'Crestmoor',
  paragraphs: [
    'We help clients find, sell and invest in property across British Columbia’s most sought-after neighbourhoods.',
    'Our approach pairs local market knowledge with open, unhurried advice and a plan built around you.',
  ],
}

// ---------------------------------------------------------------------------
// Search vocabulary
// ---------------------------------------------------------------------------

export type Mode = 'buy' | 'rent' | 'commercial'
export const MODES: { id: Mode; label: string }[] = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'commercial', label: 'Commercial' },
]

export const LOCATIONS = [
  { id: 'any', label: 'All of BC' },
  { id: 'vancouver', label: 'Vancouver, BC' },
  { id: 'west-vancouver', label: 'West Vancouver, BC' },
  { id: 'north-vancouver', label: 'North Vancouver, BC' },
  { id: 'whistler', label: 'Whistler, BC' },
  { id: 'victoria', label: 'Victoria, BC' },
] as const
export type LocationId = (typeof LOCATIONS)[number]['id']

/** Price bands. Buy and commercial prices are in thousands of CAD; rent is CAD per month. */
export type PriceBand = { id: string; label: string; min: number; max: number }
export const PRICE_BANDS: Record<Mode, PriceBand[]> = {
  buy: [
    { id: 'any', label: 'Any price', min: 0, max: Infinity },
    { id: 'b1', label: '$450K–$1,500K', min: 450_000, max: 1_500_000 },
    { id: 'b2', label: '$450K–$3,500K', min: 450_000, max: 3_500_000 },
    { id: 'b3', label: '$1,500K–$5,000K', min: 1_500_000, max: 5_000_000 },
    { id: 'b4', label: '$5,000K and up', min: 5_000_000, max: Infinity },
  ],
  rent: [
    { id: 'any', label: 'Any rent', min: 0, max: Infinity },
    { id: 'r1', label: 'Up to $4,000/mo', min: 0, max: 4_000 },
    { id: 'r2', label: '$4,000–$8,000/mo', min: 4_000, max: 8_000 },
    { id: 'r3', label: '$8,000/mo and up', min: 8_000, max: Infinity },
  ],
  commercial: [
    { id: 'any', label: 'Any price', min: 0, max: Infinity },
    { id: 'c1', label: 'Up to $3,000K', min: 0, max: 3_000_000 },
    { id: 'c2', label: '$3,000K and up', min: 3_000_000, max: Infinity },
  ],
}

export const PROPERTY_TYPES = [
  { id: 'any', label: 'Any type' },
  { id: 'house', label: 'Houses' },
  { id: 'townhouse', label: 'Townhouses' },
  { id: 'condo', label: 'Condos' },
  { id: 'penthouse', label: 'Penthouses' },
  { id: 'waterfront', label: 'Waterfront' },
  { id: 'office', label: 'Offices' },
  { id: 'retail', label: 'Retail' },
] as const
export type PropertyType = Exclude<(typeof PROPERTY_TYPES)[number]['id'], 'any'>

export const ROOMS = [
  { id: 'any', label: 'Any', min: 0, max: 99 },
  { id: '1-2', label: '1–2', min: 1, max: 2 },
  { id: '3-5', label: '3–5', min: 3, max: 5 },
  { id: '6+', label: '6 and more', min: 6, max: 99 },
] as const

export const SORTS = [
  { id: 'new', label: 'Newest' },
  { id: 'price-asc', label: 'Price, low to high' },
  { id: 'price-desc', label: 'Price, high to low' },
  { id: 'size', label: 'Largest' },
] as const

export const SEARCH_BAR = {
  location: 'Location',
  price: 'Price',
  type: 'Property type',
  rooms: 'Number of rooms',
  submit: 'Search',
}

// ---------------------------------------------------------------------------
// Agents
// ---------------------------------------------------------------------------

export type Office = 'downtown' | 'west-van' | 'whistler' | 'victoria'
export const OFFICES: { id: Office; name: string; address: string; hours: string; phone: string; x: number; y: number }[] = [
  { id: 'downtown', name: 'Vancouver, Downtown', address: '1100 Alberni Street, Floor 4, Vancouver, BC V6E 1A5', hours: 'Mon–Sat 9:00–18:00', phone: '+1 604 555 0148', x: 52, y: 52 },
  { id: 'west-van', name: 'West Vancouver', address: '1450 Marine Drive, West Vancouver, BC V7T 1B7', hours: 'Mon–Fri 9:00–17:30', phone: '+1 604 555 0172', x: 30, y: 30 },
  { id: 'whistler', name: 'Whistler', address: '4320 Sundial Crescent, Whistler, BC V8E 1J2', hours: 'Thu–Mon 10:00–17:00', phone: '+1 604 555 0190', x: 0, y: 0 },
  { id: 'victoria', name: 'Victoria', address: '780 Fort Street, Victoria, BC V8W 1H2', hours: 'Mon–Fri 9:00–17:00', phone: '+1 250 555 0116', x: 0, y: 0 },
]

export type Agent = {
  id: string
  name: string
  role: string
  office: Office
  specialties: string[]
  languages: string[]
  phone: string
  email: string
  image: ImageKey
  years: number
  sold: number
  volume: string
  bio: string
  quote: string
}

export const AGENTS: Agent[] = [
  { id: 'helena-ward', name: 'Helena Ward', role: 'Managing broker', office: 'downtown', specialties: ['Penthouses', 'Waterfront'], languages: ['English', 'French'], phone: '+1 604 555 0101', email: 'helena@crestmoor.example', image: 'agent1', years: 21, sold: 412, volume: '$1.9B', bio: 'Helena founded the downtown office and still runs most of its waterfront and penthouse sales. She is known for quiet, off-market introductions and for telling sellers the real number.', quote: 'Price it honestly and the right buyer finds you in a week.' },
  { id: 'marco-bellini', name: 'Marco Bellini', role: 'Senior agent', office: 'downtown', specialties: ['Condos', 'Investment'], languages: ['English', 'Italian'], phone: '+1 604 555 0102', email: 'marco@crestmoor.example', image: 'agent2', years: 12, sold: 268, volume: '$640M', bio: 'Marco works with first-time buyers and investors across Yaletown, Coal Harbour and Mount Pleasant, and has sold more pre-sale condos than anyone on the team.', quote: 'The best unit in a building is rarely the most expensive one.' },
  { id: 'yuna-okafor-lin', name: 'Yuna Okafor-Lin', role: 'New developments lead', office: 'downtown', specialties: ['Pre-sale', 'Condos'], languages: ['English', 'Mandarin', 'Korean'], phone: '+1 604 555 0103', email: 'yuna@crestmoor.example', image: 'agent3', years: 9, sold: 530, volume: '$880M', bio: 'Yuna leads launches for our developer partners, from first price list to final handover, and sits with buyers through every deposit schedule.', quote: 'Read the disclosure statement twice. I will read it with you.' },
  { id: 'graham-ashby', name: 'Graham Ashby', role: 'Partner', office: 'west-van', specialties: ['Estates', 'Waterfront'], languages: ['English'], phone: '+1 604 555 0104', email: 'graham@crestmoor.example', image: 'agent4', years: 32, sold: 380, volume: '$2.4B', bio: 'Graham has sold estates along Marine Drive and the British Properties for three decades. Many of his clients are on their third home with him.', quote: 'A view is the one thing a renovation cannot add.' },
  { id: 'dev-malhotra', name: 'Dev Malhotra', role: 'Commercial director', office: 'downtown', specialties: ['Offices', 'Retail'], languages: ['English', 'Hindi', 'Punjabi'], phone: '+1 604 555 0105', email: 'dev@crestmoor.example', image: 'agent5', years: 17, sold: 146, volume: '$1.1B', bio: 'Dev runs commercial sales and leasing, from street-front retail in Gastown to whole office floors downtown, and advises owners on repositioning.', quote: 'Every lease is a story about cash flow. Tell it clearly.' },
  { id: 'amara-nwosu', name: 'Amara Nwosu', role: 'Senior agent', office: 'west-van', specialties: ['Houses', 'Family homes'], languages: ['English', 'Igbo'], phone: '+1 604 555 0106', email: 'amara@crestmoor.example', image: 'agent6', years: 11, sold: 204, volume: '$720M', bio: 'Amara helps families move to the North Shore: school catchments, commutes and the first winter on the hill. She stages every home she lists.', quote: 'Buyers decide in the first ninety seconds. Make them count.' },
  { id: 'theo-laurent', name: 'Theo Laurent', role: 'Agent', office: 'whistler', specialties: ['Chalets', 'Rentals'], languages: ['English', 'French'], phone: '+1 604 555 0107', email: 'theo@crestmoor.example', image: 'agent7', years: 5, sold: 88, volume: '$210M', bio: 'Theo covers Whistler and the Sea-to-Sky corridor, including chalets with nightly rental zoning and the rules that come with them.', quote: 'Check the zoning before you fall for the hot tub.' },
  { id: 'ines-castell', name: 'Ines Castell', role: 'Rentals manager', office: 'victoria', specialties: ['Rentals', 'Heritage'], languages: ['English', 'Spanish', 'Catalan'], phone: '+1 250 555 0108', email: 'ines@crestmoor.example', image: 'agent8', years: 14, sold: 156, volume: '$390M', bio: 'Ines runs our Victoria office and the rentals desk, placing executive tenants and managing heritage homes for owners who live abroad.', quote: 'A good tenant is worth a month of vacancy.' },
]

// ---------------------------------------------------------------------------
// Listings
// ---------------------------------------------------------------------------

export type ListingStatus = 'new' | 'reduced' | 'open-house' | 'under-offer' | null

export type Listing = {
  id: string
  title: string
  address: string
  area: string
  location: Exclude<LocationId, 'any'>
  mode: Mode
  type: PropertyType
  price: number
  beds: number
  baths: number
  sqft: number
  lot?: number
  year: number
  image: ImageKey
  gallery: ImageKey[]
  agent: string
  status: ListingStatus
  listed: string
  /** Position on the drawn map, in percent of its width and height. */
  x: number
  y: number
  summary: string
  description: string[]
  features: string[]
  openHouse?: string
}

export const LISTINGS: Listing[] = [
  { id: 'cedar-ridge-house', title: 'Cedar Ridge House', address: '4821 Woodburn Road', area: 'British Properties', location: 'west-vancouver', mode: 'buy', type: 'house', price: 6_850_000, beds: 5, baths: 6, sqft: 6120, lot: 21_400, year: 2019, image: 'home1', gallery: ['home1', 'intLiving', 'intKitchen', 'intBedroom', 'intBath'], agent: 'graham-ashby', status: 'new', listed: '2026-11-04', x: 24, y: 22, summary: 'Cedar and glass on a half-acre of old firs, ten minutes above Park Royal.', description: ['Set back from a quiet crescent behind a screen of mature firs, Cedar Ridge was designed by a local studio around three cantilevered floors of glass and western red cedar.', 'The main floor opens to a stone terrace and a lawn that drops toward the trees. Upstairs, four bedrooms each have their own bath; the primary suite looks south across the water to the city.'], features: ['Half-acre lot', 'Radiant floors', 'Wine room', 'Three-car garage', 'Heat pump and solar', 'Separate guest suite'] },
  { id: 'harbour-penthouse', title: 'Harbour Penthouse', address: '1501 W Cordova Street, PH2', area: 'Coal Harbour', location: 'vancouver', mode: 'buy', type: 'penthouse', price: 9_400_000, beds: 3, baths: 4, sqft: 3480, year: 2016, image: 'home2', gallery: ['home2', 'intBedroom', 'intKitchen', 'intBath'], agent: 'helena-ward', status: 'open-house', listed: '2026-10-21', x: 55, y: 44, summary: 'A full-floor penthouse with a wraparound terrace over the harbour and the North Shore.', description: ['The whole thirty-second floor, with private elevator access and 2,100 square feet of terrace on three sides.', 'Floor-to-ceiling glass frames the harbour, Stanley Park and the mountains. A chef’s kitchen, a library and two guest suites sit off a forty-foot great room.'], features: ['Private elevator', '2,100 sq ft terrace', 'Concierge', 'Four parking stalls', 'Air conditioning', 'Pool and spa'], openHouse: 'Sat 16 Nov, 14:00–16:00' },
  { id: 'laurel-terrace', title: 'Laurel Terrace', address: '1218 Nelson Street', area: 'West End', location: 'vancouver', mode: 'buy', type: 'townhouse', price: 2_480_000, beds: 3, baths: 3, sqft: 2140, year: 1911, image: 'home3', gallery: ['home3', 'intLiving', 'intBedroom'], agent: 'marco-bellini', status: 'reduced', listed: '2026-09-30', x: 49, y: 50, summary: 'A restored Edwardian townhouse on a tree-lined block, steps from English Bay.', description: ['One of a row of five brick townhouses built in 1911 and restored with care: original bay windows, plaster mouldings and fir floors.', 'A new kitchen opens to a south-facing garden. Three bedrooms upstairs; a finished lower level with its own entrance.'], features: ['Heritage-listed', 'South garden', 'Lane parking', 'Restored windows', 'Lower-level suite'] },
  { id: 'tidewater-villa', title: 'Tidewater Villa', address: '3390 Marine Drive', area: 'Dundarave', location: 'west-vancouver', mode: 'buy', type: 'waterfront', price: 14_900_000, beds: 6, baths: 7, sqft: 8200, lot: 18_900, year: 2021, image: 'home4', gallery: ['home4', 'intLiving', 'intKitchen', 'intBath', 'intBedroom'], agent: 'graham-ashby', status: null, listed: '2026-08-12', x: 16, y: 38, summary: 'Low, long and right on the water, with an infinity pool that runs into the bay.', description: ['A single-level main floor in board-formed concrete and glass, built on a low-bank waterfront lot with its own beach access.', 'The pool, the living spaces and the primary suite all face west across the water to the islands.'], features: ['Low-bank waterfront', 'Infinity pool', 'Home theatre', 'Gym and steam room', 'Four-car garage', 'Smart-home system'] },
  { id: 'foundry-loft', title: 'Foundry Loft', address: '55 Alexander Street, 402', area: 'Gastown', location: 'vancouver', mode: 'rent', type: 'condo', price: 6_200, beds: 2, baths: 2, sqft: 1480, year: 1908, image: 'home5', gallery: ['home5', 'intKitchen', 'intBedroom'], agent: 'ines-castell', status: 'new', listed: '2026-11-06', x: 60, y: 47, summary: 'A furnished warehouse loft with fourteen-foot ceilings and steel windows.', description: ['A brick-and-timber warehouse converted into eleven lofts. This corner unit has steel windows on two sides and the original beams.', 'Offered furnished on a twelve-month lease. Utilities and one parking stall included.'], features: ['Furnished', '12-month lease', 'Parking included', 'In-suite laundry', 'Pets considered'] },
  { id: 'alder-row', title: 'Alder Row', address: '2245 Lonsdale Avenue, 6', area: 'Central Lonsdale', location: 'north-vancouver', mode: 'buy', type: 'townhouse', price: 1_690_000, beds: 3, baths: 3, sqft: 1820, year: 2023, image: 'home6', gallery: ['home6', 'intLiving', 'intKitchen'], agent: 'amara-nwosu', status: null, listed: '2026-10-02', x: 58, y: 24, summary: 'An end-unit concrete townhome with a rooftop deck and a private garden.', description: ['One of twelve townhomes in a small concrete-and-timber development a few blocks from Lonsdale Quay.', 'Three bedrooms, a rooftop deck with harbour views and a fenced garden. Two parking stalls with EV charging.'], features: ['Rooftop deck', 'EV charging', 'End unit', 'Two parking stalls', '2-5-10 warranty'] },
  { id: 'granville-frontage', title: 'Granville Frontage', address: '2790 Granville Street', area: 'South Granville', location: 'vancouver', mode: 'commercial', type: 'retail', price: 4_350_000, beds: 0, baths: 2, sqft: 3900, year: 2012, image: 'home7', gallery: ['home7'], agent: 'dev-malhotra', status: 'new', listed: '2026-11-01', x: 46, y: 64, summary: 'Street-front retail with offices above, leased to two long-term tenants.', description: ['A strata retail unit with 42 feet of frontage on the gallery row and a mezzanine office.', 'Sold with tenants in place; leases run to 2031 with annual increases. Cap rate and rent roll on request.'], features: ['42 ft frontage', 'Tenanted to 2031', 'Mezzanine office', 'Lane loading', 'Signage rights'] },
  { id: 'skyline-house', title: 'Skyline House', address: '880 Eyremount Drive', area: 'British Properties', location: 'west-vancouver', mode: 'buy', type: 'house', price: 5_200_000, beds: 4, baths: 5, sqft: 4650, lot: 14_800, year: 2008, image: 'home8', gallery: ['home8', 'intLiving', 'intBedroom', 'intBath'], agent: 'amara-nwosu', status: 'under-offer', listed: '2026-09-18', x: 30, y: 18, summary: 'A flat-roofed modernist house that looks straight across at the downtown skyline.', description: ['Built into the slope so that every main room faces the city lights, with a long terrace and a lap pool on the lower level.', 'Recently updated with a new kitchen, roof and mechanical systems.'], features: ['City and water views', 'Lap pool', 'New roof 2025', 'Elevator', 'Double garage'] },
  { id: 'yaletown-residence', title: 'Yaletown Residence', address: '1199 Marinaside Crescent, 2101', area: 'Yaletown', location: 'vancouver', mode: 'buy', type: 'condo', price: 1_980_000, beds: 2, baths: 2, sqft: 1290, year: 2014, image: 'intLiving', gallery: ['intLiving', 'intKitchen', 'intBedroom', 'intBath'], agent: 'marco-bellini', status: 'open-house', listed: '2026-10-28', x: 57, y: 57, summary: 'A corner two-bedroom on the seawall with False Creek on two sides.', description: ['Twenty-first floor corner home with a wraparound balcony over the marina.', 'Two bedrooms on opposite sides, a den, and one of the larger storage lockers in the building.'], features: ['Seawall location', 'Corner unit', 'Concierge', 'Gym and pool', 'One parking stall'], openHouse: 'Sun 17 Nov, 13:00–15:00' },
  { id: 'kits-point-suite', title: 'Kits Point Suite', address: '1550 Arbutus Street, 3', area: 'Kitsilano', location: 'vancouver', mode: 'rent', type: 'townhouse', price: 8_900, beds: 3, baths: 3, sqft: 1950, year: 2018, image: 'intBedroom', gallery: ['intBedroom', 'intKitchen', 'intBath'], agent: 'ines-castell', status: null, listed: '2026-10-15', x: 40, y: 56, summary: 'A three-level townhome two blocks from Kits Beach, available unfurnished.', description: ['A contemporary townhome on a quiet street near the beach, the pool and Fourth Avenue.', 'Unfurnished, available from 1 December on a one-year lease.'], features: ['Near Kits Beach', 'Garage', 'Private patio', 'Air conditioning'] },
  { id: 'sundial-chalet', title: 'Sundial Chalet', address: '4880 Glacier Lane', area: 'Whistler Village', location: 'whistler', mode: 'buy', type: 'house', price: 3_750_000, beds: 4, baths: 4, sqft: 2900, year: 2005, image: 'intKitchen', gallery: ['intKitchen', 'intLiving', 'intBath'], agent: 'theo-laurent', status: 'reduced', listed: '2026-09-05', x: 70, y: 8, summary: 'A ski-in chalet with nightly rental zoning, five minutes from the gondola.', description: ['Timber and stone with a vaulted great room, boot room and a hot tub on the deck.', 'Zoned for nightly rental; rental history available on request.'], features: ['Ski-in', 'Nightly rental zoning', 'Hot tub', 'Boot room', 'Two-car garage'] },
  { id: 'fort-street-offices', title: 'Fort Street Offices', address: '780 Fort Street, Floor 3', area: 'Downtown Victoria', location: 'victoria', mode: 'commercial', type: 'office', price: 1_850_000, beds: 0, baths: 2, sqft: 5200, year: 1998, image: 'home7', gallery: ['home7', 'intLiving'], agent: 'dev-malhotra', status: null, listed: '2026-08-30', x: 82, y: 80, summary: 'A whole office floor with harbour glimpses, ready for a single tenant.', description: ['A full floor of open-plan office space with two boardrooms, a kitchen and end-of-trip facilities in the building.', 'Vacant and available for owner-occupiers or investors.'], features: ['Full floor', 'Two boardrooms', 'Bike storage', 'Four parking stalls'] },
]

export const LISTING_STATUS_LABEL: Record<Exclude<ListingStatus, null>, string> = {
  new: 'New',
  reduced: 'Reduced',
  'open-house': 'Open house',
  'under-offer': 'Under offer',
}

// ---------------------------------------------------------------------------
// New developments
// ---------------------------------------------------------------------------

export type UnitStatus = 'available' | 'reserved' | 'sold'
export type Development = {
  id: string
  name: string
  area: string
  location: Exclude<LocationId, 'any'>
  developer: string
  architect: string
  completion: string
  stage: 'Pre-sale' | 'Under construction' | 'Move-in ready'
  image: ImageKey
  from: number
  homes: number
  storeys: number
  summary: string
  description: string[]
  amenities: string[]
  deposit: string[]
  units: { id: string; plan: string; beds: number; baths: number; sqft: number; floor: number; price: number; status: UnitStatus }[]
}

export const DEVELOPMENTS: Development[] = [
  {
    id: 'the-arbour',
    name: 'The Arbour',
    area: 'Coal Harbour',
    location: 'vancouver',
    developer: 'Northline Developments (fictional)',
    architect: 'Studio Fenwick (fictional)',
    completion: 'Spring 2028',
    stage: 'Pre-sale',
    image: 'dev1',
    from: 1_290_000,
    homes: 142,
    storeys: 34,
    summary: 'A slender tower of curved balconies beside the harbour green.',
    description: ['Thirty-four storeys of one- to three-bedroom homes and four sub-penthouses, wrapped in continuous curved balconies.', 'Residents share a two-level amenity floor with a pool, a sauna and a library lounge.'],
    amenities: ['25 m pool', 'Sauna and cold plunge', 'Library lounge', 'Concierge', 'Guest suites', 'Bike workshop'],
    deposit: ['5% on signing', '5% in 90 days', '5% in 180 days', '85% on completion'],
    units: [
      { id: 'A-0705', plan: 'A1', beds: 1, baths: 1, sqft: 640, floor: 7, price: 1_290_000, status: 'sold' },
      { id: 'A-1203', plan: 'B2', beds: 2, baths: 2, sqft: 960, floor: 12, price: 1_840_000, status: 'available' },
      { id: 'A-1606', plan: 'B3', beds: 2, baths: 2, sqft: 1010, floor: 16, price: 1_990_000, status: 'reserved' },
      { id: 'A-2101', plan: 'C1', beds: 3, baths: 2, sqft: 1380, floor: 21, price: 2_890_000, status: 'available' },
      { id: 'A-2802', plan: 'C2', beds: 3, baths: 3, sqft: 1520, floor: 28, price: 3_450_000, status: 'available' },
      { id: 'A-3301', plan: 'SPH', beds: 3, baths: 3, sqft: 2240, floor: 33, price: 6_200_000, status: 'available' },
    ],
  },
  {
    id: 'greenline-terraces',
    name: 'Greenline Terraces',
    area: 'Central Lonsdale',
    location: 'north-vancouver',
    developer: 'Fieldhouse Living (fictional)',
    architect: 'Okun Hale Architects (fictional)',
    completion: 'Autumn 2027',
    stage: 'Under construction',
    image: 'dev2',
    from: 895_000,
    homes: 68,
    storeys: 9,
    summary: 'Nine storeys of staggered garden terraces a few blocks from the Quay.',
    description: ['Every home has a planted terrace, irrigated and cared for by the strata, so the building reads as a hillside.', 'Geothermal heating and cooling, with EV charging in every stall.'],
    amenities: ['Rooftop allotments', 'Geothermal heat', 'Co-work room', 'Dog wash', 'EV charging'],
    deposit: ['10% on signing', '5% in 120 days', '85% on completion'],
    units: [
      { id: 'G-201', plan: 'T1', beds: 1, baths: 1, sqft: 610, floor: 2, price: 895_000, status: 'sold' },
      { id: 'G-304', plan: 'T2', beds: 2, baths: 2, sqft: 880, floor: 3, price: 1_240_000, status: 'sold' },
      { id: 'G-506', plan: 'T2', beds: 2, baths: 2, sqft: 905, floor: 5, price: 1_310_000, status: 'available' },
      { id: 'G-702', plan: 'T3', beds: 3, baths: 2, sqft: 1240, floor: 7, price: 1_780_000, status: 'reserved' },
      { id: 'G-901', plan: 'PH', beds: 3, baths: 3, sqft: 1690, floor: 9, price: 2_650_000, status: 'available' },
    ],
  },
  {
    id: 'pier-and-park',
    name: 'Pier & Park',
    area: 'False Creek',
    location: 'vancouver',
    developer: 'Harbourmark Group (fictional)',
    architect: 'Lune Partners (fictional)',
    completion: 'Move in now',
    stage: 'Move-in ready',
    image: 'dev3',
    from: 1_150_000,
    homes: 310,
    storeys: 28,
    summary: 'Two towers on the water with a boardwalk, a market hall and a marina.',
    description: ['Completed this autumn: two towers over a podium of shops, a market hall and a public boardwalk along the creek.', 'A small number of homes remain, ready for immediate occupancy.'],
    amenities: ['Marina slips', 'Market hall', 'Fitness centre', 'Rooftop garden', 'Concierge'],
    deposit: ['10% on contract', '90% on completion (immediate)'],
    units: [
      { id: 'P-0811', plan: 'E1', beds: 1, baths: 1, sqft: 590, floor: 8, price: 1_150_000, status: 'available' },
      { id: 'P-1404', plan: 'E2', beds: 2, baths: 2, sqft: 920, floor: 14, price: 1_720_000, status: 'available' },
      { id: 'P-1909', plan: 'W2', beds: 2, baths: 2, sqft: 980, floor: 19, price: 1_960_000, status: 'sold' },
      { id: 'P-2602', plan: 'W3', beds: 3, baths: 3, sqft: 1610, floor: 26, price: 3_980_000, status: 'available' },
    ],
  },
]

// ---------------------------------------------------------------------------
// Market insights (sample figures for illustration, not market data)
// ---------------------------------------------------------------------------

export const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov']

export type AreaInsight = {
  id: string
  name: string
  location: Exclude<LocationId, 'any'>
  median: number
  change: number
  days: number
  listings: number
  /** Price index, 12 months, 100 = last December. */
  index: number[]
  /** Median price per square foot, CAD. */
  psf: number
}

export const AREA_INSIGHTS: AreaInsight[] = [
  { id: 'west-end', name: 'West End', location: 'vancouver', median: 1_420_000, change: 3.1, days: 24, listings: 186, psf: 1180, index: [100, 100.4, 101.2, 101.0, 101.9, 102.6, 102.2, 102.8, 103.4, 103.1, 103.0, 103.1] },
  { id: 'coal-harbour', name: 'Coal Harbour', location: 'vancouver', median: 2_650_000, change: 4.6, days: 31, listings: 94, psf: 1540, index: [100, 100.8, 101.5, 102.4, 102.1, 103.0, 103.6, 104.1, 104.0, 104.4, 104.8, 104.6] },
  { id: 'kitsilano', name: 'Kitsilano', location: 'vancouver', median: 2_180_000, change: 1.8, days: 19, listings: 142, psf: 1260, index: [100, 99.6, 100.2, 100.8, 101.5, 101.2, 101.9, 102.4, 102.0, 101.8, 101.9, 101.8] },
  { id: 'british-properties', name: 'British Properties', location: 'west-vancouver', median: 5_900_000, change: -2.4, days: 58, listings: 61, psf: 1020, index: [100, 99.4, 99.0, 98.6, 98.9, 98.2, 97.8, 97.5, 97.9, 97.6, 97.4, 97.6] },
  { id: 'lonsdale', name: 'Central Lonsdale', location: 'north-vancouver', median: 1_260_000, change: 2.7, days: 22, listings: 118, psf: 940, index: [100, 100.2, 100.9, 101.4, 101.2, 101.8, 102.3, 102.0, 102.6, 102.9, 102.8, 102.7] },
  { id: 'whistler', name: 'Whistler Village', location: 'whistler', median: 2_340_000, change: -0.9, days: 47, listings: 73, psf: 1110, index: [100, 100.6, 101.4, 100.8, 100.1, 99.6, 99.2, 99.0, 99.4, 99.3, 99.1, 99.1] },
  { id: 'victoria', name: 'Downtown Victoria', location: 'victoria', median: 890_000, change: 1.2, days: 28, listings: 129, psf: 760, index: [100, 100.1, 100.3, 100.9, 100.6, 100.9, 101.1, 101.4, 101.0, 101.3, 101.2, 101.2] },
]

export const REPORTS = [
  { id: 'q3-2026', title: 'Third quarter, 2026', date: 'October 2026', summary: 'Prices held across the city core while the North Shore estate market softened for a third quarter. Days on market rose most above $5M.', points: ['Condo sales up 9% on last quarter', 'Detached estates: longest days on market since 2019', 'Pre-sale absorption steady at 62% within launch month'] },
  { id: 'rentals-2026', title: 'Rental market, autumn 2026', date: 'September 2026', summary: 'Vacancy for furnished executive rentals edged up as new supply in False Creek and Lonsdale completed. Unfurnished family homes remain tight.', points: ['Furnished vacancy 3.8%, up from 2.9%', 'Three-bedroom rents flat year on year', 'Average lease length 14 months'] },
  { id: 'commercial-h1', title: 'Commercial, first half 2026', date: 'July 2026', summary: 'Street-front retail in established high streets leased quickly; suburban office floors were slower, with incentives returning.', points: ['Retail vacancy 4.1% on primary streets', 'Office incentives averaging four months', 'Strata retail investors returned in volume'] },
]

// ---------------------------------------------------------------------------
// Valuation model (shared with the Worker, see src/shared/valuation.ts)
// ---------------------------------------------------------------------------

export const VALUATION = {
  title: 'What is your home worth?',
  intro: 'A quick estimate from recent sales in your area, then a free in-person valuation from the agent who knows your street.',
  conditions: [
    { id: 'needs-work', label: 'Needs work' },
    { id: 'good', label: 'Good' },
    { id: 'renovated', label: 'Recently renovated' },
    { id: 'new', label: 'New build' },
  ],
  extras: [
    { id: 'view', label: 'Water or mountain view' },
    { id: 'parking', label: 'Two or more parking spaces' },
    { id: 'outdoor', label: 'Garden, terrace or roof deck' },
    { id: 'suite', label: 'Rentable suite' },
  ],
  disclaimer: 'An automated estimate for illustration, based on sample figures in this template. It is not an appraisal.',
}

// ---------------------------------------------------------------------------
// Page copy
// ---------------------------------------------------------------------------

export const HOME = {
  aboutWord: 'About',
  aboutLead: 'An independent brokerage of thirty agents across four offices, selling and letting homes from the harbour to the mountains since 2004.',
  aboutBody: 'We are small enough that a partner reads every offer and large enough to market a home to buyers in thirty countries. Most of our business comes from people we have helped before.',
  stats: [
    { value: '$9.8B', label: 'Sold since 2004' },
    { value: '30', label: 'Agents in four offices' },
    { value: '24', label: 'Median days to sell' },
    { value: '98.6%', label: 'Of asking, on average' },
  ],
  featuredWord: 'Listings',
  featuredLead: 'A few homes our agents are showing this week.',
  servicesWord: 'Services',
  services: [
    { title: 'Buying', body: 'Search, shortlist, negotiate and close, with one agent from first viewing to keys.', to: '/search' },
    { title: 'Selling', body: 'Pricing, staging, photography and a launch to our private buyer list before the open market.', to: '/valuation' },
    { title: 'Renting', body: 'Executive and family rentals, tenant placement and full management for owners abroad.', to: '/search?mode=rent' },
    { title: 'Commercial', body: 'Retail, office and mixed-use sales and leasing, with investment analysis.', to: '/search?mode=commercial' },
  ],
  developmentsWord: 'New homes',
  developmentsLead: 'Pre-sales and move-in-ready homes from developers we represent.',
  teamWord: 'Team',
  teamLead: 'Agents who live in the neighbourhoods they sell.',
  insightsWord: 'Market',
  insightsLead: 'Prices, days on market and stock by neighbourhood, updated monthly.',
  valuationTitle: 'Thinking of selling?',
  valuationBody: 'Get an instant estimate in under a minute, then book a free valuation with a local agent.',
}

export const ABOUT = {
  title: 'About',
  lead: 'Crestmoor is an independent brokerage. We sell, let and advise on property across British Columbia, from Coal Harbour penthouses to chalets in Whistler.',
  sections: [
    { title: 'How we work', body: 'One agent leads every client, supported by a partner who reads every offer. We price from evidence, publish our fees, and never list a home we do not believe we can sell.' },
    { title: 'Who we work for', body: 'Families moving up or down, owners abroad who need their home looked after, investors building a portfolio, and developers launching new buildings.' },
    { title: 'Where we are', body: 'Four offices: downtown Vancouver, West Vancouver, Whistler and Victoria. Our agents speak eleven languages between them.' },
  ],
  values: [
    { title: 'Honest numbers', body: 'Every valuation comes with the sales it is based on.' },
    { title: 'Published fees', body: 'Our commission is on our website and in our first meeting.' },
    { title: 'One point of contact', body: 'You will always know who to call, and they will pick up.' },
  ],
  contactTitle: 'Contact us',
  contactLead: 'Tell us what you are looking for and the right agent will reply within one working day.',
}

export const SAVED = {
  title: 'Saved',
  lead: 'Homes and searches you have saved on this device.',
  homesEmpty: 'No saved homes yet. Tap the heart on any listing to keep it here.',
  searchesEmpty: 'No saved searches yet. Run a search and choose “Save search” to be told about new matches.',
  enquiriesTitle: 'Your enquiries',
  enquiriesEmpty: 'Viewing requests and messages you send appear here.',
}

export const FOOTER = {
  blurb: 'Independent property advisers for buyers, sellers, landlords and developers across British Columbia.',
  columns: [
    { title: 'Property', links: [{ to: '/search', label: 'Homes for sale' }, { to: '/search?mode=rent', label: 'Rentals' }, { to: '/search?mode=commercial', label: 'Commercial' }, { to: '/developments', label: 'New homes' }] },
    { title: 'Advice', links: [{ to: '/valuation', label: 'Valuation' }, { to: '/insights', label: 'Market insights' }, { to: '/agents', label: 'Find an agent' }, { to: '/saved', label: 'Saved' }] },
    { title: 'Company', links: [{ to: '/about', label: 'About' }, { to: '/about#contact', label: 'Contact' }, { to: '/styleguide', label: 'Style guide' }] },
  ],
  newsletter: { title: 'Market notes', body: 'One email a month: prices, new listings and launches.', placeholder: 'Email address', button: 'Subscribe', success: 'Thanks. The next issue arrives early next month.' },
  legal: '© 2026 Crestmoor Estates. A fictional brokerage for this template.',
}

// Every string, every price and all seed data for the site lives here.
// Edit this file to make the template yours: brand, locations, menu, events,
// roles and copy. Photos are routed through `PHOTOS` so real photography can
// be swapped in by changing one path each.

export const PHOTOS = {
  hero: '/images/hero.webp',
  wings: '/images/hero.webp',
  skewers: '/images/skewers.webp',
  flatbread: '/images/flatbread.webp',
  cheesecake: '/images/cheesecake.webp',
  leeks: '/images/leeks.webp',
  chef: '/images/chef.webp',
  privateRoom: '/images/private-room.webp',
  eastVillage: '/images/loc-east-village.webp',
  williamsburg: '/images/loc-williamsburg.webp',
  westLoop: '/images/loc-west-loop.webp',
  eastAustin: '/images/loc-east-austin.webp',
  silverLake: '/images/loc-silver-lake.webp',
  capitolHill: '/images/loc-capitol-hill.webp',
} as const

export type PhotoKey = keyof typeof PHOTOS

export const BRAND = {
  name: 'Ember & Salt',
  first: 'Ember &',
  second: 'Salt',
  founded: 2011,
  founder: 'Ines Calder',
  service: 'Wood-fire kitchen',
  email: 'hello@emberandsalt.com',
  phone: '(212) 555-0147',
  tagline: 'Six dining rooms, one fire. Seasonal plates cooked over oak and finished with sea salt.',
}

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/locations', label: 'Locations' },
  { to: '/events', label: 'Events' },
  { to: '/reservations', label: 'Reservations' },
  { to: '/contact', label: 'Contact' },
] as const

export const FOOTER = {
  columns: [
    {
      title: 'Visit',
      links: [
        { to: '/locations', label: 'All locations' },
        { to: '/reservations', label: 'Reserve a table' },
        { to: '/bookings', label: 'Your bookings' },
        { to: '/menu', label: 'Menu' },
      ],
    },
    {
      title: 'Gather',
      links: [
        { to: '/events', label: 'Events' },
        { to: '/events#private-dining', label: 'Private dining' },
        { to: '/gift-cards', label: 'Gift cards' },
      ],
    },
    {
      title: 'House',
      links: [
        { to: '/about', label: 'Our story' },
        { to: '/careers', label: 'Careers' },
        { to: '/contact', label: 'Contact' },
        { to: '/styleguide', label: 'Style guide' },
      ],
    },
  ],
  newsletterTitle: 'Letters from the fire',
  newsletterBody: 'One email a month: new menus, guest chefs and the odd recipe. No noise.',
  legal: `© ${new Date().getFullYear()} Ember & Salt Hospitality. Demo site: bookings and orders are stored in your browser.`,
}

/* ------------------------------------------------------------------ */
/* Locations                                                           */
/* ------------------------------------------------------------------ */

/** Opening hours by weekday (0 = Sunday) as [open, close] in minutes after midnight, or null when closed. */
export type Hours = ([number, number] | null)[]

export type Location = {
  slug: string
  name: string
  city: string
  region: string
  address: string
  postcode: string
  phone: string
  email: string
  opened: number
  chef: string
  seats: number
  lon: number
  lat: number
  photo: PhotoKey
  hours: Hours
  features: string[]
  privateRoom?: { name: string; seated: number; standing: number }
  blurb: string
  transit: string
}

const h = (open: string, close: string): [number, number] => {
  const m = (t: string) => {
    const [hh, mm] = t.split(':').map(Number)
    return hh * 60 + mm
  }
  return [m(open), m(close)]
}

export const LOCATIONS: Location[] = [
  {
    slug: 'east-village',
    name: 'East Village',
    city: 'New York',
    region: 'NY',
    address: '212 East 7th Street',
    postcode: 'New York, NY 10009',
    phone: '(212) 555-0147',
    email: 'eastvillage@emberandsalt.com',
    opened: 2011,
    chef: 'Ines Calder',
    seats: 64,
    lon: -73.98,
    lat: 40.73,
    photo: 'eastVillage',
    hours: [h('11:30', '21:30'), null, h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:30'), h('17:00', '23:30'), h('11:30', '23:30')],
    features: ['Chef’s counter', 'Late bar', 'Weekend brunch', 'Step-free access'],
    privateRoom: { name: 'The Cellar', seated: 18, standing: 30 },
    blurb: 'Where it started: twelve stools around one hearth on East 7th. The counter still seats the first guests of the night.',
    transit: 'Astor Place (6) or 2nd Avenue (F), a seven-minute walk.',
  },
  {
    slug: 'williamsburg',
    name: 'Williamsburg',
    city: 'Brooklyn',
    region: 'NY',
    address: '88 Wythe Avenue',
    postcode: 'Brooklyn, NY 11249',
    phone: '(718) 555-0192',
    email: 'williamsburg@emberandsalt.com',
    opened: 2014,
    chef: 'Theo Marsh',
    seats: 110,
    lon: -73.95,
    lat: 40.72,
    photo: 'williamsburg',
    hours: [h('11:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '23:00'), h('17:00', '23:59'), h('11:00', '23:59')],
    features: ['Garden patio', 'Whole-animal Sundays', 'Dog-friendly patio', 'Step-free access'],
    privateRoom: { name: 'The Smokehouse', seated: 28, standing: 45 },
    blurb: 'A former smokehouse by the water, with a patio that opens the moment it’s warm enough to argue about.',
    transit: 'Bedford Avenue (L), then ten minutes towards the river.',
  },
  {
    slug: 'west-loop',
    name: 'West Loop',
    city: 'Chicago',
    region: 'IL',
    address: '1017 West Randolph Street',
    postcode: 'Chicago, IL 60607',
    phone: '(312) 555-0118',
    email: 'westloop@emberandsalt.com',
    opened: 2016,
    chef: 'Ada Lindqvist',
    seats: 96,
    lon: -87.65,
    lat: 41.88,
    photo: 'westLoop',
    hours: [h('11:00', '21:00'), null, h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '23:00'), h('11:00', '23:00')],
    features: ['Open hearth', 'Wine wall', 'Weekend brunch'],
    privateRoom: { name: 'The Loft', seated: 40, standing: 70 },
    blurb: 'Restaurant Row’s brick warehouse with a twenty-foot hearth and a wine wall that needs a ladder.',
    transit: 'Morgan (Green, Pink), a three-minute walk.',
  },
  {
    slug: 'east-austin',
    name: 'East Austin',
    city: 'Austin',
    region: 'TX',
    address: '1400 East 6th Street',
    postcode: 'Austin, TX 78702',
    phone: '(512) 555-0163',
    email: 'austin@emberandsalt.com',
    opened: 2018,
    chef: 'Rafael Ortega',
    seats: 140,
    lon: -97.73,
    lat: 30.26,
    photo: 'eastAustin',
    hours: [h('10:30', '21:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '23:00'), h('17:00', '23:59'), h('10:30', '23:59')],
    features: ['Courtyard', 'Live music Thursdays', 'Kids’ menu', 'Step-free access'],
    blurb: 'Our biggest fire and our biggest courtyard. Post oak from the Hill Country, brisket on Thursdays only.',
    transit: 'Plaza Saltillo (MetroRail), across the street.',
  },
  {
    slug: 'silver-lake',
    name: 'Silver Lake',
    city: 'Los Angeles',
    region: 'CA',
    address: '3320 Sunset Boulevard',
    postcode: 'Los Angeles, CA 90026',
    phone: '(323) 555-0109',
    email: 'silverlake@emberandsalt.com',
    opened: 2021,
    chef: 'June Park',
    seats: 72,
    lon: -118.27,
    lat: 34.09,
    photo: 'silverLake',
    hours: [h('10:00', '21:00'), null, null, h('17:30', '22:00'), h('17:30', '22:00'), h('17:30', '23:00'), h('10:00', '23:00')],
    features: ['Rooftop terrace', 'Natural wine list', 'Weekend brunch'],
    privateRoom: { name: 'The Terrace', seated: 24, standing: 40 },
    blurb: 'A terrace above Sunset, a menu that leans on the farmers’ market, and the longest natural wine list we run.',
    transit: 'Metro Local 2 or 4 stops at the door. Valet after 6pm.',
  },
  {
    slug: 'capitol-hill',
    name: 'Capitol Hill',
    city: 'Seattle',
    region: 'WA',
    address: '1508 11th Avenue',
    postcode: 'Seattle, WA 98122',
    phone: '(206) 555-0175',
    email: 'seattle@emberandsalt.com',
    opened: 2023,
    chef: 'Noor Haddad',
    seats: 58,
    lon: -122.32,
    lat: 47.61,
    photo: 'capitolHill',
    hours: [h('11:00', '21:00'), null, h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '22:00'), h('17:00', '23:00'), h('11:00', '23:00')],
    features: ['Chef’s counter', 'Shellfish bar', 'Step-free access'],
    blurb: 'Our newest room. Alder smoke, Puget Sound shellfish and a counter that looks straight into the fire.',
    transit: 'Capitol Hill (Link light rail), a five-minute walk.',
  },
]

export const LOCATIONS_COPY = {
  title: 'Locations',
  aside: '(six rooms)',
  intro: 'Each kitchen burns local wood and buys from farms within a day’s drive, so every room cooks a slightly different menu.',
  searchLabel: 'Search by city or neighbourhood',
  openNow: 'Open now',
  allCities: 'All cities',
  empty: { title: 'No room matches that', body: 'Try another city or clear the filters to see all six.' },
  mapLabel: 'Map of Ember & Salt locations across the United States',
}

/* ------------------------------------------------------------------ */
/* Menu                                                                */
/* ------------------------------------------------------------------ */

export type Diet = 'v' | 'vg' | 'gf' | 'spicy'

export const DIETS: Record<Diet, { label: string; short: string }> = {
  v: { label: 'Vegetarian', short: 'V' },
  vg: { label: 'Vegan', short: 'VG' },
  gf: { label: 'Gluten free', short: 'GF' },
  spicy: { label: 'Spicy', short: 'Hot' },
}

export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  diets: Diet[]
  signature?: boolean
  photo?: PhotoKey
  /** Location slugs that do not serve this dish. */
  notAt?: string[]
}

export type MenuSection = { id: string; title: string; note?: string; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: 'snacks',
    title: 'To start',
    note: 'Bread is baked each morning and comes with cultured butter and smoked salt.',
    items: [
      { id: 'bread', name: 'Hearth bread', description: 'Sourdough, cultured butter, smoked salt', price: 7, diets: ['v'] },
      { id: 'oysters', name: 'Fire-kissed oysters', description: 'Six, brown butter, chilli, lemon', price: 21, diets: ['gf'], notAt: ['east-austin'] },
      { id: 'olives', name: 'Warm olives', description: 'Orange peel, fennel seed, rosemary', price: 8, diets: ['vg', 'gf'] },
      { id: 'croquettes', name: 'Smoked ham croquettes', description: 'Aioli, pickled shallot', price: 12, diets: [] },
      { id: 'flatbread', name: 'Blistered flatbread', description: 'Stracciatella, tomato, basil oil', price: 16, diets: ['v'], signature: true, photo: 'flatbread' },
    ],
  },
  {
    id: 'small',
    title: 'Small plates',
    items: [
      { id: 'wings', name: 'Ember-glazed wings', description: 'Black garlic, honey, toasted sesame', price: 15, diets: ['spicy'], signature: true, photo: 'wings' },
      { id: 'leeks', name: 'Charred leeks', description: 'Romesco, hazelnut, sherry vinegar', price: 14, diets: ['vg', 'gf'], signature: true, photo: 'leeks' },
      { id: 'carrots', name: 'Coal-roasted carrots', description: 'Labneh, dukkah, carrot-top salsa', price: 13, diets: ['v', 'gf'] },
      { id: 'tartare', name: 'Beef tartare', description: 'Smoked egg yolk, capers, rye crisps', price: 19, diets: [] },
      { id: 'squid', name: 'Grilled squid', description: 'Nduja, white beans, gremolata', price: 18, diets: ['gf', 'spicy'] },
      { id: 'burrata', name: 'Burrata', description: 'Grilled peach, pistachio, aged balsamic', price: 17, diets: ['v', 'gf'] },
    ],
  },
  {
    id: 'fire',
    title: 'From the fire',
    note: 'Cooked over oak, finished with flaky sea salt. Larger cuts are made for sharing.',
    items: [
      { id: 'skewers', name: 'Chicken thigh skewers', description: 'Tare glaze, charred spring onion', price: 24, diets: ['gf'], signature: true, photo: 'skewers' },
      { id: 'halibut', name: 'Whole grilled fish', description: 'Market catch, salsa verde, burnt lemon', price: 38, diets: ['gf'] },
      { id: 'shortrib', name: 'Short rib', description: 'Twelve-hour smoked, horseradish cream, pickles', price: 42, diets: ['gf'] },
      { id: 'pork', name: 'Pork chop', description: 'Apple mostarda, sage, crackling', price: 34, diets: ['gf'] },
      { id: 'ribeye', name: 'Dry-aged ribeye', description: '32oz, for two, bone marrow butter', price: 118, diets: ['gf'] },
      { id: 'celeriac', name: 'Salt-baked celeriac', description: 'Miso brown butter, walnut, crispy sage', price: 26, diets: ['v', 'gf'] },
      { id: 'brisket', name: 'Post oak brisket', description: 'Thursdays only, pickled onion, white bread', price: 36, diets: [], notAt: ['east-village', 'williamsburg', 'west-loop', 'silver-lake', 'capitol-hill'] },
    ],
  },
  {
    id: 'sides',
    title: 'Sides',
    items: [
      { id: 'potatoes', name: 'Ember potatoes', description: 'Crushed, beef fat, rosemary salt', price: 9, diets: ['gf'] },
      { id: 'greens', name: 'Grilled greens', description: 'Garlic, chilli, lemon', price: 9, diets: ['vg', 'gf', 'spicy'] },
      { id: 'salad', name: 'Little gem salad', description: 'Buttermilk, chives, toasted seeds', price: 10, diets: ['v', 'gf'] },
      { id: 'corn', name: 'Charred corn', description: 'Chipotle butter, cotija, lime', price: 9, diets: ['v', 'gf', 'spicy'] },
    ],
  },
  {
    id: 'sweet',
    title: 'Dessert',
    items: [
      { id: 'cheesecake', name: 'Burnt cheesecake', description: 'Basque style, cherries, sea salt', price: 12, diets: ['v'], signature: true, photo: 'cheesecake' },
      { id: 'sundae', name: 'Smoked honey sundae', description: 'Brown butter crumb, honeycomb', price: 11, diets: ['v'] },
      { id: 'pear', name: 'Fire-roasted pear', description: 'Oat crumble, coconut sorbet', price: 11, diets: ['vg'] },
    ],
  },
  {
    id: 'drinks',
    title: 'To drink',
    note: 'Full wine list at each location. Ask for the cellar list at West Loop.',
    items: [
      { id: 'smoke', name: 'Smoke & mirrors', description: 'Mezcal, Aperol, grapefruit, salt', price: 16, diets: ['vg', 'gf'] },
      { id: 'martini', name: 'Ember martini', description: 'Gin, dry vermouth, smoked olive', price: 17, diets: ['vg', 'gf'] },
      { id: 'spritz', name: 'Garden spritz', description: 'Alcohol free, verjus, tonic, thyme', price: 10, diets: ['vg', 'gf'] },
      { id: 'lager', name: 'House lager', description: 'Brewed for us in each city, 16oz', price: 9, diets: ['vg'] },
    ],
  },
]

export const MENU_COPY = {
  title: 'Menu',
  aside: '(autumn)',
  intro: 'A seasonal menu cooked over oak. Prices in USD; a 20% service charge is added for parties of six or more.',
  location: 'Showing dishes for',
  allLocations: 'All locations',
  search: 'Search the menu',
  filters: 'Dietary',
  notHere: 'Not served at',
  allergens: 'Tell your server about allergies before ordering. Our kitchens handle nuts, gluten, dairy and shellfish, so we can’t promise any dish is free from traces.',
  empty: { title: 'Nothing on the menu matches', body: 'Clear a filter or try another word, like “fire” or “salt”.' },
  signatures: 'Signature',
}

/* ------------------------------------------------------------------ */
/* Home                                                                */
/* ------------------------------------------------------------------ */

export const HOME = {
  meta: {
    service: { label: 'Services', value: 'Wood-fire kitchen' },
    location: { label: 'Location', value: 'East Village', sub: 'NY, 212 East 7th Street', to: '/locations/east-village' },
    founder: { label: 'Founder', value: 'Ines Calder' },
  },
  heroAlt: 'Ember-glazed chicken wings with sesame on parchment, a dish of chilli sauce beside them',
  intro: {
    eyebrow: 'Since 2011',
    text: 'We started with twelve stools around a single hearth. Today there are six dining rooms in six cities, and every one of them still cooks over wood, salts by hand and closes the kitchen when the fire goes down.',
    stats: [
      { value: '6', label: 'Dining rooms' },
      { value: '540', label: 'Seats nightly' },
      { value: '41', label: 'Partner farms' },
      { value: '1', label: 'Fire per room' },
    ],
  },
  signatures: { title: 'From the fire', aside: '(signatures)', cta: 'See the full menu' },
  locations: { title: 'Six rooms', aside: '(one fire)', cta: 'All locations' },
  chef: {
    eyebrow: 'Founder & chef',
    quote: '“Fire is honest. It shows you exactly what you put in front of it, so we only put good things in front of it.”',
    name: 'Ines Calder',
    role: 'Founder, executive chef',
    cta: 'Read our story',
  },
  events: { title: 'At the table', aside: '(events)', cta: 'All events' },
  privateDining: {
    title: 'Private dining',
    body: 'Four of our rooms have a private space for 18 to 70 guests: birthdays, rehearsal dinners, the team dinner you keep postponing.',
    cta: 'Plan an event',
  },
  reserve: {
    title: 'Pull up a chair',
    body: 'Book up to 60 days ahead. A few counter seats are always held back for walk-ins.',
    cta: 'Reserve a table',
  },
}

/* ------------------------------------------------------------------ */
/* Reservations                                                        */
/* ------------------------------------------------------------------ */

export const RESERVATIONS = {
  title: 'Reservations',
  aside: '(up to 60 days ahead)',
  intro: 'Choose a room, a date and a party size, then pick a time. Parties of nine or more, please plan an event with us instead.',
  steps: ['Where & when', 'Time', 'Your details'],
  location: 'Location',
  party: 'Guests',
  date: 'Date',
  findTimes: 'Find a time',
  loadingTimes: 'Checking the book',
  noTimes: { title: 'Fully booked', body: 'Every table is taken that day. Try another date, or join the walk-in list at the door.' },
  closed: { title: 'Closed that day', body: 'This room is closed on that day of the week. Pick another date or another room.' },
  timesTitle: 'Available times',
  seating: 'Seating',
  seatingOptions: [
    { value: 'dining', label: 'Dining room' },
    { value: 'counter', label: 'Chef’s counter' },
    { value: 'patio', label: 'Patio or terrace' },
  ],
  occasion: 'Occasion',
  occasions: ['None', 'Birthday', 'Anniversary', 'Date night', 'Business', 'Celebration'],
  name: 'Full name',
  email: 'Email',
  phone: 'Phone',
  notes: 'Anything we should know?',
  notesHint: 'Allergies, accessibility, high chair. Up to 300 characters.',
  policy: 'I understand the table is held for 15 minutes and that cancellations need 24 hours’ notice.',
  submit: 'Confirm reservation',
  back: 'Back',
  next: 'Continue',
  confirmed: {
    title: 'You’re booked',
    body: 'We’ve saved this reservation in this browser. A real site would email a confirmation now.',
    reference: 'Reference',
    manage: 'View your bookings',
    another: 'Make another booking',
  },
  conflict: 'Someone just took that time. Pick another one.',
  genericError: 'We couldn’t reach the reservations book. Check your connection and try again.',
}

export const BOOKINGS = {
  title: 'Your bookings',
  aside: '(this browser)',
  intro: 'Reservations and event seats you’ve made on this device. Cancel up to 24 hours before.',
  upcoming: 'Upcoming',
  past: 'Past and cancelled',
  empty: { title: 'No bookings yet', body: 'When you reserve a table or event seats, they’ll appear here.', cta: 'Reserve a table' },
  cancel: 'Cancel booking',
  cancelTitle: 'Cancel this booking?',
  cancelBody: 'The table goes back to the book and we can’t promise it’ll be there if you change your mind.',
  keep: 'Keep it',
  confirmCancel: 'Yes, cancel',
  cancelled: 'Cancelled',
  cancelledToast: 'Booking cancelled',
}

/* ------------------------------------------------------------------ */
/* Events and private dining                                           */
/* ------------------------------------------------------------------ */

export type EventItem = {
  id: string
  title: string
  date: string // ISO date
  time: string
  location: string // slug
  price: number
  seats: number
  seatsLeft: number
  kind: 'Supper' | 'Class' | 'Tasting' | 'Music'
  description: string
  photo: PhotoKey
}

export const EVENTS: EventItem[] = [
  { id: 'whole-hog', title: 'Whole hog supper', date: '2026-11-22', time: '19:00', location: 'williamsburg', price: 95, seats: 40, seatsLeft: 12, kind: 'Supper', description: 'One heritage pig, eight courses, nose to tail. Long tables, shared plates, a cider pairing from the Hudson Valley.', photo: 'williamsburg' },
  { id: 'fire-class', title: 'Cooking with fire', date: '2026-11-29', time: '11:00', location: 'west-loop', price: 140, seats: 12, seatsLeft: 4, kind: 'Class', description: 'Three hours at the hearth with chef Ada Lindqvist: building a fire, reading coals and cooking a full lunch you then eat.', photo: 'chef' },
  { id: 'natural-wine', title: 'Natural wine night', date: '2026-12-04', time: '18:30', location: 'silver-lake', price: 65, seats: 30, seatsLeft: 0, kind: 'Tasting', description: 'Six skin-contact and pét-nat bottles with the growers on a video call and snacks from the terrace grill.', photo: 'silverLake' },
  { id: 'courtyard-sessions', title: 'Courtyard sessions', date: '2026-12-10', time: '20:00', location: 'east-austin', price: 0, seats: 120, seatsLeft: 64, kind: 'Music', description: 'Free live music in the courtyard every Thursday. This week: a six-piece cumbia band. Reserve a table to guarantee a seat.', photo: 'eastAustin' },
  { id: 'shellfish', title: 'Shellfish & smoke', date: '2026-12-13', time: '19:00', location: 'east-village', price: 85, seats: 24, seatsLeft: 9, kind: 'Supper', description: 'Geoduck, Dungeness crab and alder-smoked oysters: a five-course counter dinner with chef Noor Haddad, visiting from Capitol Hill.', photo: 'capitolHill' },
  { id: 'new-year', title: 'Last fire of the year', date: '2026-12-31', time: '20:30', location: 'east-village', price: 185, seats: 64, seatsLeft: 22, kind: 'Supper', description: 'Our New Year’s Eve tasting menu at the original counter, with a glass of grower Champagne at midnight.', photo: 'eastVillage' },
]

export const EVENTS_COPY = {
  title: 'Events',
  aside: '(and private dining)',
  intro: 'Suppers, classes and tastings across the six rooms. Seats are limited and go to the first to book.',
  filterAll: 'All rooms',
  book: 'Book seats',
  soldOut: 'Sold out',
  free: 'Free',
  left: (n: number) => (n === 1 ? '1 seat left' : `${n} seats left`),
  perGuest: 'per guest',
  empty: { title: 'Nothing scheduled here yet', body: 'This room has no events on the calendar. Choose another, or sign up for our letter to hear first.' },
  modal: {
    title: 'Book seats',
    seats: 'Seats',
    name: 'Full name',
    email: 'Email',
    total: 'Total',
    note: 'Demo: no payment is taken. A real site would hand off to your payment provider here.',
    submit: 'Reserve seats',
    done: 'Seats reserved',
    doneBody: 'Saved to your bookings in this browser.',
  },
}

export const PRIVATE_DINING = {
  title: 'Private dining',
  intro: 'Tell us roughly what you have in mind and an events lead at that room will reply within one working day with menus and a quote.',
  location: 'Preferred location',
  date: 'Preferred date',
  guests: 'Guests',
  format: 'Format',
  formats: ['Seated dinner', 'Standing reception', 'Lunch', 'Buyout'],
  budget: 'Budget per guest',
  budgets: ['Under $75', '$75–$125', '$125–$200', 'Over $200'],
  name: 'Full name',
  email: 'Email',
  company: 'Company (optional)',
  message: 'Tell us about the event',
  submit: 'Send enquiry',
  done: { title: 'Enquiry sent', body: 'Thank you. We’ll reply within one working day. Your reference is' },
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const ABOUT = {
  title: 'About',
  aside: '(since 2011)',
  meta: [
    { label: 'Founded', value: '2011, New York' },
    { label: 'Rooms', value: 'Six in six cities' },
    { label: 'Team', value: '320 people' },
  ],
  story: [
    'Ines Calder opened the first Ember & Salt with a borrowed hearth, a lease on a former locksmith’s and twelve stools. The menu was whatever she could cook over oak that night, finished with salt she’d brought back from Brittany.',
    'People kept coming back for the wings. Then for the leeks. Then for the feeling of eating somewhere the kitchen was the room. Each new location since has been built the same way: one fire at the centre, local wood, local farms, a head chef who writes their own menu around ours.',
  ],
  timeline: [
    { year: '2011', text: 'East Village opens with twelve stools and one hearth.' },
    { year: '2014', text: 'Williamsburg, in a former smokehouse by the water.' },
    { year: '2016', text: 'West Loop brings the first private dining loft.' },
    { year: '2018', text: 'East Austin: our largest fire, post oak only.' },
    { year: '2021', text: 'Silver Lake opens on a terrace above Sunset.' },
    { year: '2023', text: 'Capitol Hill, and our first shellfish bar.' },
  ],
  values: [
    { title: 'One fire', body: 'Every room cooks over wood. When the fire goes down, the kitchen closes.' },
    { title: 'Near farms', body: 'We buy from 41 farms, each within a day’s drive of the kitchen it feeds.' },
    { title: 'Fair work', body: 'Service is included in wages, everyone has health cover and kitchens close two nights a week.' },
  ],
  chef: {
    title: 'The chef',
    name: 'Ines Calder',
    body: 'Raised between Lisbon and Lowell, Ines cooked in San Sebastián and Copenhagen before coming home to open a restaurant small enough to run alone. She still works the East Village pass on Fridays.',
  },
  press: [
    { quote: 'The most convincing argument for cooking over fire in the city.', source: 'City Table' },
    { quote: 'Order the wings twice. You will anyway.', source: 'The Weekly Eater' },
    { quote: 'A chain in name only: every room feels like the first.', source: 'Dine Quarterly' },
  ],
}

/* ------------------------------------------------------------------ */
/* Gift cards                                                          */
/* ------------------------------------------------------------------ */

export const GIFT_CARDS = {
  title: 'Gift cards',
  aside: '(good at every room)',
  intro: 'Send a gift card by email, today or on a date you choose. It never expires and works at all six locations.',
  amount: 'Amount',
  amounts: [50, 100, 150, 250],
  custom: 'Other amount',
  customHint: 'Between $25 and $1,000',
  design: 'Design',
  designs: [
    { id: 'ember', label: 'Ember', bg: '#b23a1a', fg: '#fff7ef' },
    { id: 'salt', label: 'Salt', bg: '#f2ead9', fg: '#111111' },
    { id: 'char', label: 'Char', bg: '#1b1a18', fg: '#f2ead9' },
  ],
  to: 'Recipient name',
  toEmail: 'Recipient email',
  from: 'Your name',
  fromEmail: 'Your email',
  message: 'Message (optional)',
  sendOn: 'Send on',
  submit: 'Send gift card',
  note: 'Demo: no payment is taken. Connect a payment provider in the Worker before going live.',
  done: { title: 'Gift card on its way', body: 'We’ll email it on the date you chose. The gift code is' },
  previewTo: 'For',
  previewFrom: 'From',
}

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export type Role = { id: string; title: string; team: 'Kitchen' | 'Front of house' | 'Bar' | 'Support'; location: string; type: string; pay: string; summary: string }

export const CAREERS = {
  title: 'Careers',
  aside: '(join the fire)',
  intro: 'We hire people who like feeding people. Service is included in wages, kitchens close two nights a week and everyone has health cover from day one.',
  perks: [
    { title: 'Four-day weeks', body: 'Kitchens close two nights, so most roles work four shifts.' },
    { title: 'Family meal', body: 'A proper sit-down meal before every service.' },
    { title: 'Health from day one', body: 'Medical, dental and vision, no waiting period.' },
    { title: 'Stage anywhere', body: 'A paid week in another of our kitchens every year.' },
  ],
  filterTeam: 'Team',
  filterLocation: 'Location',
  all: 'All',
  apply: 'Apply',
  empty: { title: 'No open roles here right now', body: 'Send us a note anyway. We keep good letters on file.' },
  modal: {
    title: 'Apply',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone (optional)',
    link: 'Link to CV or portfolio (optional)',
    message: 'Why this role?',
    submit: 'Send application',
    done: 'Application sent',
    doneBody: 'Thanks. The head chef or general manager will reply within a week.',
  },
  roles: [
    { id: 'sous-ev', title: 'Sous chef', team: 'Kitchen', location: 'east-village', type: 'Full time', pay: '$68–74k', summary: 'Run the pass three nights a week and own the fire section’s prep and ordering.' },
    { id: 'line-wb', title: 'Line cook, grill', team: 'Kitchen', location: 'williamsburg', type: 'Full time', pay: '$24–27/hr', summary: 'Work the hearth through dinner service. Two years on a busy line, ideally with live fire.' },
    { id: 'server-wl', title: 'Server', team: 'Front of house', location: 'west-loop', type: 'Full or part time', pay: '$26–30/hr incl. service', summary: 'Look after a section of eight tables and the private loft on event nights.' },
    { id: 'bar-ea', title: 'Bartender', team: 'Bar', location: 'east-austin', type: 'Full time', pay: '$25–29/hr incl. service', summary: 'Our busiest bar. Build drinks for 140 covers and the courtyard on Thursdays.' },
    { id: 'host-sl', title: 'Host', team: 'Front of house', location: 'silver-lake', type: 'Part time', pay: '$22/hr incl. service', summary: 'First and last face of the night: the book, the door and the terrace waitlist.' },
    { id: 'pastry-ch', title: 'Pastry cook', team: 'Kitchen', location: 'capitol-hill', type: 'Full time', pay: '$23–26/hr', summary: 'Bread in the morning, desserts by service. Laminated doughs a plus.' },
    { id: 'events-ny', title: 'Events manager', team: 'Support', location: 'east-village', type: 'Full time', pay: '$72–80k', summary: 'Plan and run private dining across both New York rooms, from first enquiry to the last guest out.' },
  ] satisfies Role[],
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const CONTACT = {
  title: 'Contact',
  aside: '(we read everything)',
  intro: 'For a booking question, call the room directly. For everything else, write to us and we’ll reply within two working days.',
  channels: [
    { label: 'General', value: 'hello@emberandsalt.com', href: 'mailto:hello@emberandsalt.com' },
    { label: 'Private dining', value: 'events@emberandsalt.com', href: 'mailto:events@emberandsalt.com' },
    { label: 'Press', value: 'press@emberandsalt.com', href: 'mailto:press@emberandsalt.com' },
  ],
  topic: 'Topic',
  topics: ['General question', 'Feedback on a visit', 'Lost property', 'Press', 'Suppliers'],
  location: 'Location (optional)',
  noLocation: 'Not about one room',
  name: 'Full name',
  email: 'Email',
  message: 'Message',
  submit: 'Send message',
  done: { title: 'Message sent', body: 'Thanks for writing. We’ll reply within two working days.' },
  faqTitle: 'Questions we get a lot',
  faq: [
    { q: 'Do you take walk-ins?', a: 'Yes. Every room holds back counter and bar seats for walk-ins each night. Arrive early on weekends.' },
    { q: 'Can you cater for allergies?', a: 'Tell us when you book and again when you sit down. We can adapt most dishes, but our kitchens handle all major allergens.' },
    { q: 'Is there a dress code?', a: 'None. Come as you are.' },
    { q: 'Do you charge a service fee?', a: 'Service is included in our prices. Parties of six or more have a 20% charge that goes entirely to the team.' },
    { q: 'Can I bring a cake?', a: 'Of course. We’ll plate it and there’s no cakeage for birthdays.' },
  ],
}

/* ------------------------------------------------------------------ */
/* Misc                                                                */
/* ------------------------------------------------------------------ */

export const NOT_FOUND = {
  title: 'Page not found',
  aside: '(404)',
  body: 'The fire’s out on this one. The page may have moved, or the link may be mistyped.',
  home: 'Back to home',
  menu: 'See the menu',
}

export const COMMON = {
  reserve: 'Reserve a Table',
  skip: 'Skip to content',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  newsletterLabel: 'Email address',
  newsletterSubmit: 'Subscribe',
  newsletterDone: 'You’re on the list. See you in your inbox.',
  openNow: 'Open now',
  closedNow: 'Closed now',
  opensAt: (t: string) => `Opens ${t}`,
  closesAt: (t: string) => `Until ${t}`,
  directions: 'Directions',
  call: 'Call',
  reserveHere: 'Reserve here',
  hours: 'Hours',
  details: 'Details',
  features: 'At this room',
  privateRoom: 'Private room',
  gettingHere: 'Getting here',
  upcoming: 'Upcoming here',
  required: 'Required',
}

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

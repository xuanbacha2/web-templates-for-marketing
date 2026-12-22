# Saffron Table: chef-driven restaurant site

A single-venue restaurant site in cream and rust: a full-width wordmark hero
with a hand-drawn line, a menu list whose open row turns into a rust band with
two dish photos, the kitchen and the room, a word from the chef, a photo
carousel and a draggable events rail. Behind it: the à la carte menu with diet
filters, two tasting menus with a pairing calculator, chef's table seat
requests, a filterable wine list with a shortlist, takeaway ordering with a
bag and collection times, table reservations with live time slots, "Your
plans" with cancellation, and an about page with a contact form. Built on Vite
+ React 19 + Tailwind 4 with a Hono Worker for the form routes.

```sh
bun install
bun run dev        # http://localhost:5312
bun run typecheck
bun run build
```

## Where things live

| What | File |
| --- | --- |
| Every string, price, dish, wine, event and opening hour | `src/content.ts` |
| Photography (one path per photo) | `PHOTOS` in `src/content.ts`, files in `public/images/` |
| Colour, type, radius, shadow and motion tokens | `src/styles.css` (`@theme`) |
| Components (buttons, fields, chips, stepper, menu row, carousel, drag rail, modal, drawer, toast…) | `src/components/` |
| Screens | `src/pages/` |
| Validation shared by forms and the Worker | `src/shared/validation.ts` |
| Demo reservation book, chef's table nights, collection times | `src/shared/availability.ts` |
| Browser storage (plans, bag, orders, wine shortlist) | `src/lib/store.tsx` |
| Worker routes | `src/worker/index.ts` |

The live style guide is at **`/styleguide`** (linked from the footer): colour
swatches with hex values, type scale, spacing, radii, shadows, motion with a
replay button, and every component in its states.

## Photos

All photography is generated placeholder imagery routed through `PHOTOS` in
`src/content.ts`. To use your own, drop files into `public/images/` and change
the path for each key; nothing else needs to change.

## Screens

`/` home, `/menu`, `/tasting`, `/chefs-table`, `/wine`, `/takeaway`,
`/reserve` (with `#plans`), `/about` (with `#contact`), `/styleguide`, and a 404.

## Data and the Worker

There is no database. Everything the site remembers is in the browser's
`localStorage` under `saffron-table:*` keys: reservations, chef's table
requests and event seats ("Your plans"), the takeaway bag, recent takeaway
orders, the wine shortlist and the newsletter state. Menu and wine filters live
in the URL. Every form posts JSON to the Worker, which validates it with the
same rules as the browser and recomputes prices from `content.ts`; it answers
`400` with field errors, `409` when a time, night or event is full, or `201`
with a reference.

| Route | Purpose |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `GET /api/availability?date&party[&after]` | Table times for a day (`open`, `closed` or `full`) |
| `POST /api/reservations` | Table booking |
| `POST /api/chefs-table` | Chef's table seat request |
| `POST /api/event-bookings` | Event seats |
| `POST /api/takeaway-orders` | Takeaway order (demo: pay on collection) |
| `POST /api/contact` | Contact form |
| `POST /api/subscribe` | Newsletter |

To go live, replace the functions in `src/shared/availability.ts` with your
booking system, take payment before selling event seats, and send each form to
email or a D1 table in `src/worker/index.ts`.

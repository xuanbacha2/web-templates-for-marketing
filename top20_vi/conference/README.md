# Conference

A site for a two-day tech conference, "Assembly 27". The home page opens on a
pink nav bar over forest graph paper, with the giant ASSEMBLY wordmark, a candy
pink strap and a spinning tangerine date rosette. Below it sit a ticket-stub
summit card on tangerine, a lime ticker, speaker polaroids, a main-stage agenda
preview with day tabs, a sponsor testimonial slider, a fanned "Previously on"
carousel, pass prices, a perforated early-bird stamp with a countdown, and a
midnight footer with the wordmark in pink. Behind it is a complete site:

- **Agenda** (`/agenda`): two days, four stages, grouped by time slot. Filter by
  day, track, search and "saved only"; filters live in the URL. Bookmark any
  session to save it; overlapping saves are flagged as clashes.
- **Session pages** (`/agenda/:id`): abstract, speakers, time and room, save,
  an `.ics` "Add to calendar" download and the sessions running at the same time.
- **Speakers** (`/speakers`, `/speakers/:slug`): search and track filter;
  each speaker has a bio, their Assembly 27 sessions and past recordings.
- **My schedule** (`/schedule`): saved sessions by day, clash warning, export
  everything to one calendar file, clear all (with a confirm dialog).
- **Tickets** (`/tickets`): four tiers with seats left, a comparison table and
  ticket FAQs.
- **Checkout** (`/checkout?tier=…`): a three-step demo checkout (tickets and
  quantity, attendee details, card) with promo codes (`EARLYBIRD`,
  `SPEAKERFRIEND`) checked by the Worker. Card details never leave the browser:
  any Luhn-valid number works (`4242 4242 4242 4242`), and
  `4000 0000 0000 0002` is declined to show the error state.
- **My tickets** (`/orders`, `/orders/:ref`): confirmed bookings with an entry
  code and a calendar download.
- **Recordings** (`/recordings`): past talks by year, track and search, with a
  stand-in player in a dialog (`?play=<id>`).
- **Venue & travel** (`/venue`), **Sponsors** (`/sponsors`, with an enquiry
  form), **FAQ** with the code of conduct (`/faq#conduct`), and a 404.
- A live style guide at [`/styleguide`](http://localhost:5343/styleguide), linked
  from the footer.

## Run it

```sh
bun install
bun run dev        # http://localhost:5343 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/conference/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/content.ts` holds every string, date, speaker, session and recording.**
  Start with `SITE` (name, dates, venue), then `SPEAKERS`, `SESSIONS`, `DAYS`,
  `RECORDINGS`, `VENUE`, `SPONSORS`, `FAQS`, `CONDUCT` and `FOOTER`.
- **Ticket prices, promo codes and order rules live in `src/shared/tickets.ts`**,
  shared by the browser and the Worker so the total shown is the total accepted.
- **Photos go through one constant, `PHOTOS`, in `src/content.ts`** (plus each
  speaker's `photo` and each recording's `poster`). The placeholders are
  generated, fictional people and places in `public/images/` (about 1 MB of
  `.webp`). Replace `src` with real photography and update `alt`.
- Design tokens (colours, fonts, radii, shadows, motion) are in
  `src/styles.css` under `@theme`; components are in `src/components/`, pages in
  `src/pages/`.

## State and the Worker

There is no database. Saved sessions and demo orders are kept in this browser
(`localStorage` keys `assembly.saved.v1`, `assembly.orders.v1`). The Worker
(`src/worker/index.ts`) validates every form and stores nothing:

| Route | Does |
|---|---|
| `GET /api/health` | `{ ok: true }` |
| `POST /api/promo` | `{ code }` → discount, or 400 |
| `POST /api/orders` | `{ tier, qty, name, email, company?, promo? }` → 201 with a booking ref and the server-side total, or 400 with field errors |
| `POST /api/subscribe` | newsletter email → 200 or 400 |
| `POST /api/sponsor-enquiry` | `{ name, email, company, package, message? }` → 201 or 400 |
| any other `/api/*` | JSON 404 |

To go live, connect `/api/orders` to your ticketing provider (and its hosted
card form), `/api/subscribe` to your email tool, and the recordings player to
your video host.

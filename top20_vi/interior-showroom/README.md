# Interior showroom

A site for an interior design studio with its own furniture showroom, "Halde
Haus". The home page opens on a full-bleed dark interior with a staggered
upper-case serif headline ("Material. Meaning. Mood.", with a calligraphic swash
capital), then the studio introduction with an asymmetric photo pair, a dark
"Our approach" section with a four-step card carousel, the collection, selected
projects, journal notes and a showroom visit band. Behind it is a complete site:

- **Collection** (`/collection`): filter by category and material, sort, with
  loading, error and empty states. Filters live in the URL.
- **Product pages** (`/collection/:slug`): finish swatches, dimensions,
  quantity, details accordion and "add to quote list".
- **Quote list** (`/quote`): edit quantities, remove, clear (with a confirm
  dialog) and request a quote. The list stays in the browser (localStorage).
- **Projects** (`/projects`, `/projects/:slug`): story, facts, a gallery with a
  lightbox, and the pieces used.
- **Studio** (`/studio`): values, the approach, services and team.
- **Journal** (`/journal`, `/journal/:slug`) with a topic filter.
- **Book a visit** (`/consultation`): a three-step booking (appointment type,
  day and live time slots, contact details). The confirmed booking is kept in
  the browser across reloads.
- A 404 page and a live style guide at [`/styleguide`](http://localhost:5320/styleguide),
  linked from the footer and the menu.

## Run it

```sh
bun install
bun run dev        # http://localhost:5320 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/interior_showroom/index.js (Worker)
bun run typecheck
```

## Edit it

- **Copy and data**: everything is in `src/content.ts` (site details, home
  copy, process steps, products, projects, journal posts, studio, booking
  options). Display lines use `{X}` to mark a swash capital, e.g. `'{M}eaning.'`.
- **Photography**: every image goes through the `IMG` constant at the top of
  `src/content.ts`. The files in `public/images/` were generated for this
  template; replace them with your own photography (same names, or point `IMG`
  elsewhere).
- **Design tokens**: colours, fonts, radii, shadows and motion are in the
  `@theme` block of `src/styles.css`; `/styleguide` renders them and every
  component state from the same code.
- **Fonts**: Bodoni Moda (display), Pinyon Script (swash capitals) and Figtree
  (text), loaded from Google Fonts in `index.html`.

## The Worker

`src/worker/index.ts` (Hono) serves the built assets and these routes. Input is
validated by the same functions the forms use (`src/shared/validation.ts`).

| Route | What it does |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `GET /api/products` | Pieces on the showroom floor |
| `GET /api/slots?date=YYYY-MM-DD` | Open appointment times for a day (400 on a bad date) |
| `POST /api/consultations` | Validates a booking, returns a reference (201, 422, 400) |
| `POST /api/quotes` | Validates a quote request, returns a reference (201, 422, 400) |
| `POST /api/subscribe` | Newsletter signup (201, 422, 400) |
| any other `/api/*` | JSON 404 |

The form routes do not store anything yet: connect them to email, a CRM or a D1
table to keep the requests. Slot availability is a deterministic stand-in;
replace `slotsFor` with your diary.

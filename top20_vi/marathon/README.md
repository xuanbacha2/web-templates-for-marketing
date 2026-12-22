# Marathon

A city marathon site for the fictional "Harbour City Marathon 2027". The home
page sets white rounded sheets on a periwinkle page: a lavender header bar with
dropdown menus, an iris hero panel with a "Register Here" pill, a track photo
tile, a live countdown to the start gun, an auto-advancing photo carousel with a
pause control, a sponsor strip (fictional wordmarks), a programme photo card
beside three announcement cards, social links, "News & Views" winner cards and
an FAQ accordion. Behind it is a complete race site:

- **Enter** (`/enter`, `?distance=half` highlights one): marathon, half, 10K and
  kids mile with prices, start times, cut-offs, places left and perks, plus
  "Your entries" from this device.
- **Checkout** (`/enter/checkout?distance=…`): three steps (runner details,
  extras and donation, demo card). Age on race day is checked per distance, the
  predicted finish time sets the start wave, the draft survives a reload, and the
  Worker re-validates and prices it. Any Luhn-valid card works
  (`4242 4242 4242 4242`); `4000 0000 0000 0002` is declined.
- **Confirmation** (`/enter/confirmation/:ref`): bib, wave and start time.
- **Course map** (`/course`, `?course=half|10k`, `?km=21`): an interactive SVG
  map of the bay with km markers and aid stations (water, energy, medical,
  cheer zones) as toggleable layers, an elevation profile you drag or click, a
  keyboard slider, a "Fly the course" animation and course highlights.
- **Training** (`/training`): 16-week plans for five goal times with paces,
  weekly sessions and tick-offs saved on the device; a pace calculator (pace
  from time, time from pace, Riegel predictions, even-pace splits, start wave).
- **Results** (`/results`, `/results/:bib`): search 2,266 generated 2026
  finishers by name, bib or club, filter by race, gender and category, sort and
  page; runner pages show splits and segment pace.
- **Track a runner** (`/track`): add bibs or star runners in the results, then
  replay the 2026 race on the course map with a race clock.
- **Spectator guide** (`/spectators`): six cheer zones with a runner-ETA
  planner, road closures, tips and spectator FAQs.
- **Run for charity** (`/charity`): eight partner charities, cause filter and
  search, places left, and an application dialog with a minimum pledge.
- **Volunteer** (`/volunteer`): roles with fill levels, shifts, sign-up form
  and "Your shifts" with cancel.
- **News** (`/news`, `/news/:slug`), **FAQ** (`/faq`, search and topics) and a 404.
- A live style guide at [`/styleguide`](http://localhost:5348/styleguide), linked
  from the footer.

## Run it

```sh
bun install
bun run dev        # http://localhost:5348 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/marathon/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/content.ts` holds every string and piece of seed data**: `SITE`, `NAV`,
  `HERO`, `SPONSORS`, `ANNOUNCEMENTS`, `NEWS`, `FAQS`, the course geometry and
  aid stations (`COURSES`), spectator points, volunteer roles and training goals.
- **Race rules live in `src/shared/`**, shared by the browser and the Worker:
  distances, prices, waves and form validation (`race.ts`), charities
  (`charities.ts`) and the generated results (`results.ts`; swap
  `allResults()` for your timing provider's export).
- **Photos go through one constant, `IMAGES`, in `src/content.ts`.** The
  placeholders are generated, fictional people and places in `public/images/`
  (about 1.3 MB of `.webp`). Replace them with real event photography and update
  the `alt` text. Sponsor logos are typeset placeholders in `SPONSORS`.
- Design tokens (colours, fonts, radii, shadows, motion) are in
  `src/styles.css` under `@theme`; components are in `src/components/`, pages in
  `src/pages/`.

## State and the Worker

Everything a visitor does stays in `localStorage` (`hcm.*` keys): entries,
tracked runners, training plan and ticks, volunteer shifts, charity
applications, the newsletter sign-up and the checkout draft. The Worker
(`src/worker/index.ts`) validates every form and stores nothing:

| Route | Does |
| --- | --- |
| `GET /api/health` | `{ ok: true }` |
| `POST /api/entries` | validates and prices an entry; 201 with ref, bib, wave; 400 bad fields; 402 declined demo card |
| `POST /api/volunteers` | 201 or 400 |
| `POST /api/charity-applications` | checks minimum pledge; 409 when the charity is full |
| `POST /api/subscribe` | 201 or 400 |
| `GET /api/results` | `?distance=&q=&gender=&category=&page=&sort=`; 400 on bad params |
| `GET /api/results/:bib` | one finisher with splits; 400 / 404 |

Unknown `/api/*` routes return a JSON 404. Wire the handlers to your entry
system, email tool or a D1 table when you go live.

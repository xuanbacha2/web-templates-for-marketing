# Ever & Aye: wedding planner

A wedding and event planning studio site: a framed editorial home page with a
tilted hero print, service list with a swapping photo, styles banner and a
scrolling gallery of recent weddings; services and packages with an add-on
fee estimate; real-wedding stories with a lightbox; a venue finder with a
saved shortlist and viewing requests; free planning tools (budget planner,
guest list with RSVP tracking, checklist that counts back from the date); an
about page with testimonials; and a three-step consultation booking.

```sh
bun install
bun run dev        # http://localhost:5347
bun run typecheck && bun run build
```

## Where things live

| What | Where |
| --- | --- |
| Every string, price, venue, story, seed budget, guests and tasks | `src/data.ts` |
| Photography (one map, swap paths for your own pictures) | `src/lib/images.ts`, files in `public/images/` |
| Colours, type, radii, shadows, motion | `src/styles.css` (`@theme`) |
| Components | `src/components/` |
| Home page sections | `src/sections/` |
| Pages | `src/pages/` |
| Validation shared by forms and Worker | `src/shared/validation.ts` |
| Worker routes | `src/worker/index.ts` |

The style guide at [`/styleguide`](http://localhost:5347/styleguide) (linked
in the footer) shows every token and component in every state.

## Data and forms

- Planning tools, the venue shortlist and booked consultations are saved in
  the browser (`localStorage`, keys prefixed `everandaye:`).
- `GET /api/slots?date=` returns consultation times;
  `POST /api/consultations`, `POST /api/viewings` and `POST /api/subscribe`
  validate input (422 with field errors, 400 for bad JSON) and return a
  reference. Connect them to email, a CRM or a D1 table to keep the requests.
- `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON 404.

## Photography

All photographs are generated placeholders of fictional couples, venues and
flowers. Replace each file in `public/images/` (or change its path in
`src/lib/images.ts`) with your own photography. Fonts are Instrument Serif and
Instrument Sans from Google Fonts.

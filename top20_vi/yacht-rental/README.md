# Bluewake Charters: luxury yacht rental marketplace

A charter marketplace for crewed luxury yachts: a framed hero with the search
bar (location, dates, type, price), a filterable collection, yacht pages with
specs, crew and a live availability calendar, a four-step charter booking with
crew, water toys, catering and extras, destinations with sample itineraries,
services with an owner listing form, about and careers, my trips and contact.
Vite + React 19 + Tailwind 4 + `motion`, served by a Hono Worker.

```sh
bun install
bun run dev        # http://localhost:5316
bun run typecheck
bun run build
```

## Where things live

| What | Where |
| --- | --- |
| Every string and all seed data (yachts, destinations, extras, roles, offices) | `src/content.ts` |
| Photography | `public/images/*.webp`, all read through the `images` map in `src/content.ts`. They are generated placeholders: swap in your own photos under the same names, or point the map at new files. |
| Colour, type, radius, shadow and motion tokens | `@theme` in `src/styles.css` |
| Live style guide (tokens and every component state) | `/styleguide`, linked from the footer |
| Components | `src/components/` |
| Pages and routes | `src/pages/`, `src/routes.tsx`, home hero in `src/sections/Hero.tsx` |
| Price calculation, shared by the page and the Worker | `src/shared/pricing.ts` |
| Form and booking rules, shared by the page and the Worker | `src/shared/validation.ts` |
| Worker routes | `src/worker/index.ts` |

## Pages

`/` home, `/collection` (search bar plus guests, length and on-board filters,
sort, grid or list, filters kept in the URL), `/collection/:slug` (gallery,
specs, crew, availability calendar, price card), `/book/:slug` (trip, crew and
extras, details, review; draft saved as you go), `/destinations`,
`/destinations/:slug` (sample itinerary and yachts there), `/services` (FAQ and
"list your yacht" form), `/about` (careers with an application modal),
`/trips` (charter requests with cancel, shortlist, messages sent), `/contact`,
`/styleguide` and a 404.

## Data

There is no database. Forms post JSON to the Worker (`/api/bookings`,
`/api/enquiries`, `/api/listings`, `/api/careers`, `/api/newsletter`), which
validates them with the same rules as the page and returns `201` with a
reference (bookings also return the computed quote), `422` with field errors
or `400` for a body that isn't JSON. Booked nights are seeded per yacht in
`content.ts` as offsets from today, so the calendars always show a realistic
mix. The visitor's shortlist, requests, last search and booking draft are kept
in `localStorage` under `bluewake:v1`. Connect the handlers to email, a CRM or
D1, and the calendar to your booking system, to keep them for real.

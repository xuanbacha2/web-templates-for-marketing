# Luxury real estate

A site for an independent property agency, "Crestmoor Estates", with four
offices and a team of agents. The home page opens on a signal-red field: a
black-and-white cut-out of residential towers that cuts into a giant
"Crestmoor" wordmark, the nav row across the red, two short paragraphs, and the
black search bar (location, price, property type, rooms, Search) with Buy /
Rent / Commercial tabs. Behind it is a complete agency site:

- **Listings** (`/search`): the same black bar, a mode switch, keyword filter,
  sort, and a split view of cards and an illustrated map with price pins
  (hover a card to light its pin, click a pin for a preview; List / Map toggle
  on phones). Filters live in the URL. **Save search** names the search and can
  turn on email alerts (`POST /api/alerts`).
- **Property pages** (`/property/:id`): gallery with a lightbox, key facts,
  features, location map, the listing agent, and a Book a viewing / Ask a
  question form (`POST /api/enquiries`), plus similar homes.
- **New homes** (`/developments`, `/developments/:id`): developments by stage,
  each with a released-homes table (filter by bedrooms, available only),
  per-home enquiries, register interest, amenities and deposit schedule.
- **Agents** (`/agents`, `/agents/:id`): directory filtered by name, office,
  language and specialty, offices list; profiles with stats, bio, current
  listings and a message form.
- **Valuation** (`/valuation`): an instant estimate that updates as you type,
  then a booking for an in-person valuation with the local agent
  (`POST /api/valuations`). The draft is kept on this device.
- **Market insights** (`/insights`): price-index chart by neighbourhood, stats,
  twelve-month change and days-on-market bars, a full table and quarterly
  reports.
- **Saved** (`/saved`): saved homes, saved searches (alerts on/off, run,
  delete) and the enquiries sent from this device. All in `localStorage`.
- **About** (`/about`, `/about#contact`), a 404 page and a live style guide at
  `/styleguide`.

## Run it

```sh
bun install
bun run dev        # http://localhost:5321 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/luxury_real_estate/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/content.ts` holds every string, price and seed record.** Start there.
  - `SITE`: name, phone, email, licence line.
  - `NAV`, `HERO`, `SEARCH_BAR`, `HOME`, `ABOUT`, `SAVED`, `FOOTER`: page copy.
  - `LOCATIONS`, `PRICE_BANDS`, `PROPERTY_TYPES`, `ROOMS`, `SORTS`: search vocabulary.
  - `LISTINGS` (each has `x`/`y` for its map pin), `AGENTS`, `OFFICES`,
    `DEVELOPMENTS` (with released units), `AREA_INSIGHTS`, `REPORTS`, `VALUATION`.
  - Market figures and the valuation model are samples for illustration.
- **Every image goes through one constant, `IMAGES`, in `src/content.ts`.** The
  photographs in `public/images/` are generated placeholders (the agents are
  fictional people). To use real photography, change each entry's `src` (a file
  in `public/images/` or any URL) and its `alt`. Listings, agents and
  developments pick images by key.
- **The map** (`src/components/MapView.tsx`) is a drawn illustration with pins
  placed by percent. Swap in a map library when you have a key.
- **Pages** are in `src/pages/`, routes in `src/App.tsx` (react-router).
- **The design system** is documented live at
  [`/styleguide`](http://localhost:5321/styleguide), drawn with the real
  components (states pinned with `data-force`); it is linked in the footer.
- **`src/worker/index.ts`** is the Cloudflare Worker. Nothing is stored
  server-side: connect the routes to your CRM, email or a D1 table.
  - `POST /api/enquiries` (viewing, question, interest, agent, contact):
    `201` with a reference, `422` with `fieldErrors`, `404` for an unknown
    listing, agent, development or unit, `409` for a sold unit, `400` when the
    body is not a JSON object.
  - `POST /api/valuations`: `201` with a reference and the estimate, or `422`.
  - `POST /api/alerts`, `POST /api/subscribe`: `201` or `422`.
  - `GET /api/health` returns `{ ok: true }`; any other `/api/*` is a JSON 404.

  Validation (`src/shared/validation.ts`) and the valuation model
  (`src/shared/valuation.ts`) are shared by the forms and the Worker.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `paper` (page), `surface`, `stone`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `faint` (placeholders only); `night`, `night-2`, `night-line`, `night-muted` (search bar, footer); `signal` (the red field and fills, carries ink text), `signal-deep` (red text on paper), `signal-soft`, `success`, `danger`, `scrim` |
| Type | Inter Tight; `font-display` (tight tracking); `text-mega`, `text-display`, `text-title`, `text-lead`; utility `label` |
| Radius | `xs` 1px, `sm` 2px, `md` 4px; photos and bars are square, like the reference |
| Shadow | `card`, `float`, `pin` |
| Motion | `--duration-fast/base/slow/hero`, `--ease-out-soft`, `--ease-in-out-soft`; keyframes `rise`, `fade-up`, `slide-in`, `shimmer`, `pulse-pin` |

With `prefers-reduced-motion`, the hero, reveals and transitions stop moving.

### Components (`src/components/`)

| Group | Components |
| --- | --- |
| Primitives | `Button` / `ButtonLink` (solid, signal, outline, ghost, light; sm/md/lg; loading), `IconButton`, `ArrowLink`, `Field` + `Input` / `Select` / `Textarea` / `Checkbox`, `FormMessage`, `Badge`, `Chip`, `Segmented`, `TimeChips` |
| Layout | `Container`, `Section`, `BigWord`, `SectionHeader`, `Stat`, `EmptyState`, `Reveal`, `Photo` |
| Chrome | `Header` + `Logo` / `LogoMark`, `MenuDrawer`, `PageHero`, `Footer` + `NewsletterForm` |
| Search | `SearchBar` + `BarSelect`, `MapView` |
| Cards | `ListingCard` (grid/row, active), `SaveButton`, `Facts`, `AgentCard`, `AgentMini`, `DevelopmentCard` |
| Data | `LineChart`, `BarList`, `Sparkline`, `Accordion` |
| Forms | `EnquiryForm` (viewing, question, interest, agent, contact) |
| Overlays | `Modal` + `useFocusTrap`, `Lightbox`, `Toast` |

## Deploy with Freebuff Sites

`deploy.json` already points at the build output. After `bun run build`, deploy
it with the `sites_deploy` tool (or the Sites API) from this directory.

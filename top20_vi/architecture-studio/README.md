# Architecture studio

A site for an architecture and interiors studio, "Plinth Studio". The home page
opens on a white split hero (an upper-case title, an oversized menu button and a
cycling studio figure), then a full-bleed photograph with stacked project plates
and a glass card, a typology marquee, a dark project showcase with a pager, the
studio's approach and selected work. Behind it is a complete site:

- **Work** (`/work`): filter by typology, sort, switch between a grid and an
  index table, and save projects. Filters live in the URL; saved projects stay
  in the browser (localStorage) across reloads.
- **Project pages** (`/work/:slug`): figures, principles, a gallery with a
  lightbox, and previous/next navigation.
- **Studio**, **Services** (disciplines, a six-stage process, fees FAQ),
  **Journal** with articles, **Careers** (open roles and an application form)
  and **Start a project** (`/contact`), a four-step brief whose draft is kept in
  the browser until it is sent.
- A 404 page and a live style guide at [`/styleguide`](http://localhost:5301/styleguide),
  also linked from the footer and the menu.

## Run it

```sh
bun install
bun run dev        # http://localhost:5301 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/architecture_studio/index.js (Worker)
bun run typecheck
```

## Edit it

- **`src/content.ts` holds every string, figure and project.** Start there.
  - `SITE`: name, email, phone, offices and social links.
  - `PROJECTS`: the work. `FEATURED` picks the projects on the home page plates and showcase.
  - `HOME`, `STUDIO`, `TEAM`, `AWARDS`, `REVIEWS`, `SERVICES`, `PROCESS`, `FAQS`, `POSTS`, `ROLES`, `BRIEF`, `FOOTER`.
- **Photos all sit behind one constant, `PHOTOS`, in `src/content.ts`.** The
  placeholders are generated (fictional) architecture photographs and
  portraits, all `.webp` files in `public/images/`. To use real photography, change
  each entry's `src` (a file in `public/images/` or any URL) and its `alt`
  text. Photos are shown in greyscale (`.photo-grade` in `src/styles.css`);
  drop the `grade` prop on `<Photo>` to show colour.
- **Pages** are in `src/pages/`, routes in `src/App.tsx` (react-router).
  **Components** are in `src/components/`.
- **`src/worker/index.ts`** is the Cloudflare Worker:
  - `POST /api/enquiries` (the brief) and `POST /api/applications` (careers)
    check their input and return `201` with a reference, `422` with
    `fieldErrors` for bad fields and `400` when the body is not JSON.
  - `POST /api/subscribe` takes the footer newsletter email.
  - `GET /api/projects` lists the projects; `GET /api/health` returns `{ ok: true }`;
    any other `/api/*` is a JSON 404.

  The checks live in `src/shared/validation.ts`, shared by the forms and the
  Worker. To keep enquiries, connect these routes to email, a CRM or a D1 table.

### Tokens (`src/styles.css`)

| Group | Tokens |
| --- | --- |
| Colour | `paper`, `mist`, `line`, `line-strong`, `ink`, `ink-2`, `muted`, `ash` (large text only), `night`, `night-2`, `night-line`, `night-muted`, `concrete`, `signal` (yellow), `flare` (orange, fills only), `success`, `danger` |
| Type | `--font-display` Inter Tight (upper-case display, figures), `--font-sans` Inter; utilities `font-display`, `font-figure`, `label-track` |
| Radius | `xs` 8, `sm` 12, `md` 18, `lg` 26, `xl` 34 (squircles; pills use `.round`) |
| Shadow | `card`, `glass`, `float`, `focus` |
| Motion | `--duration-fast/base/slow/count/marquee`, `--ease-out-soft`, `--ease-in-out-soft`; all motion stops under reduced motion |

Utilities: `glass` (frosted card), `text-silver` (gradient type on black),
`container-page`, `link-underline`.

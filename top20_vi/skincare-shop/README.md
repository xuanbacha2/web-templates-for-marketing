# Dewlab skincare shop

A skincare storefront: a framed hero with floating product cards, a catalogue
with concern and skin-type filters, product pages with reviews, a skin quiz
that builds a routine, wishlist, bag drawer, demo checkout and order history.
Cart, wishlist, quiz answers, reviews and orders live in `localStorage`; forms
post to validated Worker routes.

```sh
bun install
bun run dev        # http://localhost:5306
bun run typecheck
bun run build
```

## Where things live

| What | File |
| --- | --- |
| All copy, products, reviews, quiz, FAQ | `src/content.ts` |
| Photography (one constant) | `PHOTOS` in `src/content.ts` |
| Tokens and keyframes | `src/styles.css` (`@theme`), mirrored in `src/lib/tokens.ts` for the style guide |
| Components | `src/components/` (`ui.tsx` primitives, `ProductCard`, `ProductArt`, `Art`, `Drawer`, `Nav`, `Chrome`) |
| Screens | `src/pages/` |
| Cart, wishlist, orders, reviews, toasts | `src/lib/store.tsx` |
| Worker routes | `src/worker/index.ts` |

## Screens

`/` home, `/shop` catalogue, `/product/:slug` product, `/quiz` skin quiz,
`/wishlist`, `/checkout`, `/order/:reference` confirmation, `/orders`,
`/contact`, `/about`, `/styleguide`, and a 404 for anything else.

## Style guide

[`/styleguide`](http://localhost:5306/styleguide) (also linked in the footer)
renders colours, type, spacing, radii, shadows, motion with a replay button
and every component in each state. Hover, focus and pressed are pinned with a
`data-force` attribute on the real component, for example
`<Button force="hover">`.

## Photography

Every image goes through one constant, `PHOTOS` in `src/content.ts`: the hero,
the Our Lab portrait, four review avatars and one transparent packshot per
product, all `.webp` files in `public/images/`. They are AI-generated
stand-ins; replace them with your own photography by dropping files in
`public/images/` and editing the paths. Delete an entry and that spot falls
back to an SVG still life (`src/components/ProductArt.tsx`, `HeroArt` in
`src/components/Art.tsx`), so the store never shows a broken image. Keep the
hero model right of centre: the headline sits on the left.

## Worker routes

| Route | Good | Bad |
| --- | --- | --- |
| `GET /api/health` | 200 `{ ok: true }` | |
| `POST /api/orders` | 201 `{ reference }` | 400 bad JSON, empty bag or bad items; 422 with `fields` |
| `POST /api/newsletter` | 201 | 422 |
| `POST /api/contact` | 201 `{ ticket }` | 400, 422 |
| `POST /api/reviews` | 201 | 400, 422 |
| anything else under `/api/` | | 404 JSON |

Checkout is a demo: no payment is taken. To sell for real, replace the
`/api/orders` body with a Stripe Checkout session (secret in Sites > Secrets)
and store orders in D1.

## Contrast

White copy sits on the `hero-wall` (lit in the middle, dark at the edges) or
the even `wall-calm` used by text-heavy panels. Keep text off the light pool
behind the bottle, or it drops below AA.

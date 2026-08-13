# OREO — Cat food & cat care, Bangladesh

Storefront for OREO. Mobile-first, cash-on-delivery, built to take real
supplier inventory without a rewrite.

**Phases 1–2 are complete:** brand system, design tokens, layout, homepage,
shop, collections, product pages, search, and the cat food finder.

---

## Run it

```bash
npm install
cp .env.example .env.local     # set NEXT_PUBLIC_WHATSAPP_NUMBER when you have one
npm run dev
```

```bash
npm run build       # production build
npm run typecheck   # tsc --noEmit, strict
```

Node 20+. Deploys to Vercel with no extra configuration.

---

## Stack

| Layer     | Choice                                              |
| --------- | --------------------------------------------------- |
| Framework | Next.js 15.5.23 (App Router, React 19)              |
| Language  | TypeScript, `strict: true`                          |
| Styling   | Tailwind v4 — CSS-first `@theme`, no config file    |
| Data      | Typed demo layer, swaps to Supabase/Postgres        |
| Icons     | Hand-built inline SVG (no icon dependency)          |
| Fonts     | Plus Jakarta Sans + Inter via `next/font/google`    |

Runtime dependencies: `next`, `react`, `react-dom`. Nothing else. Every
dependency added later should have to justify its bundle cost.

> `next@15.5.4` — the version `create-next-app` may still install — carries
> CVE-2025-66478. This project is pinned to the patched 15.5.23.

---

## Structure

```
src/
  app/
    layout.tsx          Fonts, metadata, providers, chrome
    page.tsx            Homepage
    shop/               Shop index + /shop/[collection]
    product/[slug]/     Product detail
    search/             Search results
    cat-food-finder/    Wizard + /results
    globals.css         Design tokens + component classes
    error.tsx           Error boundary
    not-found.tsx       404
    robots.ts           Blocks /account, /cart, /checkout, /api
    sitemap.ts          Generated from the catalogue
    icon.svg            Favicon
  components/
    art/                CatPortrait, PackArt, NeedGlyph — original SVG
    brand/              Logo, CatMark
    home/               One file per homepage section
    layout/             Header, Footer, BottomNav, WhatsAppButton
    ui/                 ProductCard, CartProvider, Reveal, SectionHeading, icons
  lib/
    data/catalog.ts     Demo catalogue + loader functions ← the database seam
    data/site.ts        Nav, socials, site config
    shop/collections.ts Every /shop/[slug] shelf, one list
    shop/filter.ts      Pure filter + sort functions
    shop/search.ts      Weighted term search with synonyms
    finder/engine.ts    Rule-based recommendations + URL state
    seo/schema.tsx      Organization / WebSite / Breadcrumb JSON-LD
    utils/              Currency, price-per-kg, availability
  types/catalog.ts      Domain types shared by demo data and future DB
```

---

## The database seam

Everything in `src/lib/data/catalog.ts` is sample content. Four async loaders
sit at the bottom of that file:

```ts
getAllProducts()
getFeaturedProducts(limit)
getProductsByCategory(slug)
getProductBySlug(slug)
getRelatedProducts(product, limit)
getJournalPosts(limit)
```

Replace their bodies with Supabase queries. They are already `async`, already
return the types in `src/types/catalog.ts`, and no component reaches past them.
Nothing upstream changes.

**Decision (Phase 2):** server components call these loaders directly. When the
mobile app in §53 needs the same data, wrap these functions in a route handler
rather than duplicating the queries — the seam is the function, not the transport.

Filtering, sorting and search all run over an already-loaded list, so the shop
stays a server component and the browser fetches nothing. Search moves to
Postgres full-text behind `searchProducts()` when the catalogue passes a few
hundred products.

**Prices are integers in poisha (BDT × 100).** Never store money as a float, and
always recalculate order totals server-side at checkout — the client cart holds
ids and quantities only.

---

## Design system

| Token         | Value     | Use                                      |
| ------------- | --------- | ---------------------------------------- |
| `ink`         | `#171717` | Text, logo, primary UI                   |
| `cream`       | `#F7F3EA` | Page background                          |
| `orange`      | `#F28C28` | Accent and CTA — used sparingly          |
| `beige`       | `#E8DCCB` | Secondary surfaces, product grounds      |
| `care`        | `#718C72` | Care, community, WhatsApp only           |
| `paper`       | `#FFFDF8` | Raised cards                             |

Headings: Plus Jakarta Sans 800, tracking `-0.035em`. Body: Inter. The `.label`
class is the one utility voice — 11px, uppercase, `0.18em` tracking — used for
every eyebrow and meta line.

Sections sit on a **shelf**: full-bleed hairlines (`.shelf`) separate them
instead of alternating background blocks, so the page reads as one continuous
surface rather than stacked marketing slabs.

### Motion

Three things move, and all three respect `prefers-reduced-motion`:

1. Scroll reveal on section entry (`<Reveal>`), once, never repeated.
2. Hover micro-interactions on cards and buttons.
3. The hero cat blinks roughly once every 11 seconds. That is the site's only
   ambient animation.

---

## Brand rules encoded in the code

- **No cookie adjacency.** The mark is a bowl seen from above with two ears.
  Never a stacked two-disc form, never a ridged edge, never blue. There is no
  blue anywhere in the palette.
- **The story appears once on the homepage**, in `StoryStrip`, and links out.
  The storefront is about living cats.
- **No manufactured urgency.** Stock language is factual — "Low stock" renders
  only when inventory reports it.

---

## Honesty constraints

These are load-bearing, not stylistic:

- Demo products carry `isDemo: true` and the shelf shows a visible sample-catalogue
  notice. `ingredients`, `guaranteedAnalysis`, `countryOfOrigin`, `importer` and
  `rating` are empty or `null` by design — they stay that way until a supplier
  provides real values.
- The OREO Box renders as **Not live** and collects nothing. No recurring
  billing exists.
- The WhatsApp button renders only when `NEXT_PUBLIC_WHATSAPP_NUMBER` is set.
  An inert chat button is worse than no button.
- Trust-bar copy avoids unprovable claims. "Products we stock ourselves", not
  "100% authentic".
- A veterinary disclaimer sits in the footer and beside the food finder.

---

## Accessibility

Skip link, semantic landmarks, `aria-current` on active nav, `aria-pressed` on
size and wishlist toggles, visible focus rings via `:focus-visible`, Escape
closes the mobile drawer, `role="status"` announces add-to-cart, decorative SVG
is `aria-hidden` and meaningful SVG is labelled. Touch targets are 44px.

---

## Security

Set in `next.config.ts`: HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`,
`Referrer-Policy`, `Permissions-Policy`. `poweredByHeader` off. No secrets in
client code — anything server-only stays unprefixed in `.env.local`.

---

## The cat food finder

Rule-based and transparent. Life stage is the only hard filter; everything else
adjusts a score, and each recommendation carries the sentences that produced it
so an owner can disagree with the reasoning rather than trust a black box.

**Decision (Phase 2):** the finder is stateless. Answers are validated and
encoded into the URL, so a results page can be bookmarked, shared with a partner
or sent to us over WhatsApp — and no cat data is written anywhere in this phase.
When cat profiles land in Phase 4, `paramsToAnswers()` becomes the adapter
between a saved profile and the same engine.

It deliberately does **not** calculate portions or calories. That needs feeding
data no supplier has given us, and guessing it would be the exact failure mode
the brief rules out. Results and product pages point at the pack's own chart.

---

## Known state

`/cart`, `/account`, `/blog`, `/oreo-story`, `/about`, `/contact`, `/faq`,
`/shipping`, `/returns`, `/privacy` and `/terms` **404 until Phase 3+**. This is
deliberate: stub pages would hide real 404s and add filler with no content
behind them.

Wishlist and "buy now" hold state in the client only — `buy now` adds to the
cart and routes to `/cart`, which arrives in Phase 3.

---

## Next

**Phase 3** — server cart, checkout (cash on delivery), accounts, orders.

Phases 4–7 follow the build plan: cat profiles and reorder, blog and remaining
content, admin, then the hardening pass.

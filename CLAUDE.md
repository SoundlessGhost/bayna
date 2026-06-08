@AGENTS.md

# Bayna — Project Conventions

**Bayna** (domain **bayna.xyz**) is a general **multi-category e-commerce
marketplace** for Bangladesh (BDT, ৳), styled after Temu / Daraz / Amazon. COD
only. White theme + **orange** accent. Initial categories: T-shirt, Book, Wooden
Chosma — more added per client requirement.

> History: originally scaffolded as "Rod Chosma" (wooden eyewear only); pivoted
> to a marketplace on 2026-06-05. Eyewear is now just one category.

## Stack
- Next.js 16 (App Router, Turbopack default) · React 19 · TypeScript (strict) ·
  Tailwind CSS v4 (CSS-based config in `src/app/globals.css` — there is NO
  `tailwind.config`).
- Path alias `@/*` → `src/*`.

## Next.js 16 gotchas (verified vs bundled docs in node_modules/next/dist/docs)
- `params` / `searchParams` are **async** (Promises) — `await` them.
- Turbopack is the default; do NOT add a `webpack` config (build fails).
- Images: use `images.remotePatterns` (not `images.domains`); default
  `qualities` is `[75]`.
- `middleware.ts` is renamed to `proxy.ts` (nodejs runtime only).
- Security headers + CSP live in `next.config.ts` `headers()` (header-based CSP,
  no nonce → stays static/fast).

## Structure
- `src/config/site.ts` — brand name, tagline, contact, currency, delivery
  charges. Edit here.
- `src/types` — shared types · `src/data` — file-based catalog (products,
  categories, countries).
- `src/lib/utils.ts` — `cn`, `formatPrice`, `digitsOnly` · `src/lib/cart` — cart
  context (localStorage) · `src/lib/validation/order.ts` — zod ·
  `src/lib/notifications` — Phase 6 stub (DO NOT wire yet).
- `src/components/{brand,layout,ui,product,cart,checkout,home}`.

## Theme tokens (globals.css)
White `--background`, neutral `--surface/--border`, **orange `--brand #f5640a`**,
`--sale` (discount red), `--rating` (amber). Forced light (no dark variant).
Font: Geist (sans, body + headings via `font-display`).

## Commerce flow
Add to Cart / Buy Now → cart drawer-less (cart icon → `/checkout`) → `/checkout`
(multi-item, COD, delivery 70 inside / 150 outside Dhaka, server-authoritative
price) → `POST /api/order` (zod + rate-limit + honeypot) → confirmation →
notify client (Phase 6). Discounts/ratings/sold-count are optional per product.

## Build status
Phases 0–5 done (setup, layout, catalog, COD order, pages+SEO, perf+security).
**Marketplace rework in progress:** R1 rebrand → R2 generic catalog → R3
marketplace UI (search, category nav, home rails) → R4 re-verify. **Phase 6
(SMS+email notify) is LAST** — needs client creds via env (.env.example).

## Notifications (critical — build LAST)
On COD order → instant SMS + email to client. Creds via env. Keep
`lib/notifications` abstraction ready; only wire in Phase 6.

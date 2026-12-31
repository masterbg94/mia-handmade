---
description: "SEO rules for Mia handmade Next.js App Router pages: metadata, canonical, JSON-LD, sitemap, robots, share images. Apply when creating/editing a route, its content, or the gap-free SEO files."
applyTo: "app/**/*.ts,app/**/*.tsx,lib/site.ts,docs/seo.md"
---

# SEO — Mia handmade

Facts and the policy live in `docs/seo.md`; AEO/GEO rules live in `docs/aeo.md`. The procedures live in the `seo` skill (`.agents/skills/seo/SKILL.md`) and `aeo` skill (`.agents/skills/aeo/SKILL.md`) — invoke them when adding a route, changing page copy, or when an SEO/AEO review is requested.

## Non-negotiables

- **One source for the domain and business facts:** `siteConfig` in `lib/site.ts`. Never hardcode `mia-handmade.rs`, the phone number, the email, or the address in a page.
- **Every indexable page exports `metadata: Metadata`** built with `pageMetadata({ path, title, description })` from `lib/seo.ts`:
  - `title` — unique, Serbian, ≤60 chars as the helper input, **without** the brand suffix; `fullPageTitle` adds ` | Mia handmade` and emits `title.absolute` (the root layout `title.template` does not apply to the root page, and JSON-LD uses the same title constant);
  - `robots` — `index, follow` on every indexable page;
  - `description` — 120–160 chars, Serbian, states the offer and the location/action, no keyword stuffing;
  - `alternates` — canonical equals the route path (`/usluge`, `/galerija`, …), no trailing slash, no domain (resolved against `metadataBase`); `types["text/markdown"]` points at the page's `.md` endpoint;
  - page-specific `openGraph` and `twitter` title/description/url and shared card image from the helper.
- **New route → `app/sitemap.ts` + sitemap table in `docs/seo.md`.** Add the entry with the right `priority`/`changeFrequency`. A page that is not in the sitemap is either intentionally `noindex` (say why in `docs/seo.md`) or a bug. Also add the route's page graph in `lib/schema.ts`, Markdown builder in `lib/markdown.ts`, and `.md` route handler.
- **New route → navigation if it is a main page.** `navLinks` and `siteLinks` in `lib/site.ts` and the footer columns must stay in sync with reality.
- **JSON-LD only describes what is on the page.** `app/layout.tsx` carries `LocalBusiness` + `WebSite`; each page adds its node from `lib/schema.ts` (`WebPage`, `CollectionPage`, `AboutPage`, `ContactPage`, `FAQPage`, plus `Service`/`ImageGallery`/`HowTo` per `docs/aeo.md`). Don't duplicate `LocalBusiness`. Always keep the `<` → `\u003c` escape when serialising via `components/json-ld.tsx`.
- **Share image is the card, not a photo:** `app/opengraph-image.tsx` / `app/twitter-image.tsx` render `OgCard`; `pageMetadata` explicitly points `openGraph.images` and `twitter.images` at those shared endpoints (page-level `openGraph`/`twitter` replace the layout object). Don't add dedicated per-page images unless the page has a genuine dedicated card; don't edit `OgCard` copy without checking `docs/seo.md`.
- **Headings:** exactly one `h1` per page (from `PageHero`, or the hero on home); `h2` for each section, `h3` inside. Never skip a level to get a size — size comes from classes.
- **Images:** factual Serbian `alt` describing the actual photo, never empty on `<img>` even when hidden/decorative; `next/image` with fixed `aspect-*` container + `fill` + `sizes` so the layout does not shift; only the hero may use `preload` + `fetchPriority="high"` (`priority` is deprecated in Next 16). Current photos are placeholders (`docs/content-todo.md`); when replacing them, update paths and `alt`/`title`/`imageAlt` in `lib/site.ts` (`galleryItems`, `services`, `processSteps`) and `app/o-nama/page.tsx`, then run `npm run verify` (it checks local files, alt, and gallery JSON-LD against rendered `<img>`).
- **Links:** internal links via `next/link` with descriptive anchor text — no "klikni ovde", no bare "saznaj više" repeated across the page.
- **Robots:** `app/robots.ts` allows `*` and the documented AI crawlers (list in `docs/aeo.md` §5), and points at the sitemap with `host`. `pageMetadata` sets `robots: index, follow` per page; do **not** set a global `robots` in `app/layout.tsx`, because Next injects `noindex` on 404 and the two meta tags would conflict. Autonomous `noindex` belongs only in `metadata.robots` for routes that must stay out — record each one in `docs/seo.md`.
- **Locale:** content is `sr-Latn-RS`; URLs are ASCII, hyphenated, no diacritics. Don't add hreflang/multi-language alternates unless `docs/seo.md` says so.

## Don't invent facts for SEO

No fake prices, opening hours, reviews, ratings, founder names, service areas, or FAQ entries that the page does not actually answer. `docs/content-todo.md` lists what the owner still has to confirm — treat those as unknown, not as placeholders to fill with plausible text.

## Verify before declaring done

- `npm run verify` passes. It runs build, serves the app, and checks every static route's rendered `<title>`, `description`, `robots`, `canonical`, single `h1`, headings order, image `alt`, `lang`, page-specific OG/Twitter tags + share image fetch, JSON-LD parse + required top-level types/counts + page consistency, markdown alternate, manifest link, plus sitemap↔routes parity/priorities, AI crawler rules, `/llms.txt`, `/llms-full.txt`, `.md` endpoints, `/manifest.webmanifest` fields, share images, and the 404 (`noindex`, no canonical). A failing check names the route and the reason — fix it, don't reword the check.
- For a changed route, also read the rendered head once by hand (see the `seo` skill for the curl commands) — the gate proves presence, not wording quality.

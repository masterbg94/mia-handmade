---
name: seo
description: "SEO for Mia handmade (Next.js App Router): audit or implement metadata, canonical, JSON-LD, Open Graph, sitemap and robots; plan keywords and internal links for a route. Use when adding or renaming a route, changing page copy, or when the user asks for an SEO review, audit, fix, or optimization."
---

# SEO — Mia handmade

Policy and facts are in `docs/seo.md`; the always-on rules for these files are in
`.github/instructions/seo.instructions.md`. AEO/GEO layer (page JSON-LD, `llms.txt`,
Markdown endpoints, AI crawler rules) is in `docs/aeo.md`, the `aeo` skill, and
`.github/instructions/aeo.instructions.md`. Read `docs/seo.md` and `docs/aeo.md`
first — they name every route, its target queries, canonical path, JSON-LD graph,
and machine-readable endpoints.

## When to use

- A new route (`app/<slug>/page.tsx`) is added or a route is renamed.
- Page copy, headings, images, or the FAQ change.
- The user asks for an SEO audit, fix, optimization, or keyword work.
- `sitemap.ts`, `robots.ts`, `layout.tsx` metadata, or the share card change.

## Workflow

1. **Ground yourself.** Read `docs/seo.md` §2 (URL map) and §3 (metadata policy),
   `docs/aeo.md` §2–§4, then `lib/site.ts` (`siteConfig`, `services`, `faqs`).
   Facts never come from the page text if they exist in `siteConfig`.
2. **Inventory the routes.** `find app -name page.tsx` must match the table in
   `docs/seo.md` §2 exactly and `app/sitemap.ts` exactly. Report any mismatch
   before editing.
3. **Per-route audit** (do it for every route in scope):

   | Check | Pass condition |
   | --- | --- |
   | `title` | unique, ≤60 chars as helper input, Serbian, no brand suffix; helper adds ` | Mia handmade` via `fullPageTitle` and absolute title |
   | `description` | 120–160 chars, concrete, mentions the offer |
   | robots | page `robots: index, follow`; no global `robots` in layout (Next 404 adds `noindex`) |
   | canonical | `alternates.canonical` equals the route path; never inherits `/` |
   | OG/Twitter | page-specific `og:title`/`og:description`/`og:url`, `twitter:title`/`twitter:description`, shared `/opengraph-image` + `/twitter-image` card with 1200×630 and alt |
   | one `h1` | from `PageHero` (or the home hero); `h2`/`h3` in order, no skipped level |
   | `alt` | every `next/image` has a factual Serbian `alt`, even if hidden/decorative; decorative SVGs are `aria-hidden`; current photos are placeholders until replaced (`docs/content-todo.md`) |
   | internal links | at least one link toward `/kontakt`; descriptive anchor text; `next/link` |
   | JSON-LD | global `LocalBusiness`/`WebSite` plus the route node from `docs/aeo.md` §2; only data on the page; escaped `<` |
   | markdown | page has a `.md` endpoint and `rel="alternate" type="text/markdown"` |
   | sitemap | route listed with the priority from `docs/seo.md` |
   | robots.txt | `*` and documented AI crawlers allowed per `docs/aeo.md` §5; sitemap and host |

4. **Fix in one pass.** Each page exports
   `metadata = pageMetadata({ path, title, description })` from `lib/seo.ts` and
   renders its graph from `lib/schema.ts`; shared facts live in `lib/site.ts`;
   route list lives in `app/sitemap.ts`; Markdown builders live in
   `lib/markdown.ts`. Don't add a second source of truth, and don't invent prices,
   hours, reviews, or founder facts (`docs/content-todo.md` lists what is still
   unconfirmed).
5. **Verify live** (see below) and re-run the route inventory check.
6. **Update `docs/seo.md`** if a route, target query, canonical path, or JSON-LD
   shape changed.

## Verification commands

Run the gate first — it builds, serves on a free port, and checks every static
route's title/description/robots/canonical/h1/headings/alt/local asset files/lang/
OG/Twitter/share image fetch/JSON-LD/markdown alternate, sitemap parity and
priorities, AI crawler rules, `llms.txt`, Markdown endpoints, manifest fields and
PNG icons, `LocalBusiness` logo/image, share images, and 404 (`noindex`, no
canonical):

```bash
npm run verify
```

Then inspect the rendered head of changed routes by hand (the gate proves
presence, not wording):

```bash
npm run build
PORT=3100 node node_modules/next/dist/bin/next start -p 3100 -H 127.0.0.1 &
```

```bash
curl -s http://localhost:3000/faq \
  | grep -oE '<title>[^<]*|<meta name="description"[^>]*|<link rel="canonical"[^>]*|og:(title|description|image)[^>]*'
```

- Confirm the JSON-LD block in the HTML parses (`grep -o 'application/ld+json' `,
  then feed the JSON to a parser) and contains only page-visible facts.
- `curl -s http://localhost:3000/sitemap.xml` — every route in it, `priority` and
  `changeFrequency` matching `docs/seo.md`.
- `curl -s http://localhost:3000/robots.txt` — `Sitemap:` and `Host:` point at
  `siteConfig.url`.
- The share card URL (`/opengraph-image`) returns `200` and an `image/png`.
- `npx tsc --noEmit` and `npm run lint` pass.

Playwright/browser can be used instead of `curl` when a rendered check is
easier; the contract is the same — read the actual `<head>`, not the source
file.

## Rules of thumb

- Canonical is per-route. Every page, including home, exports its own metadata
  through `pageMetadata`; a missing canonical is a bug.
- `sitemap.ts` order is by priority, not by filesystem; keep the table in
  `docs/seo.md` as the reference.
- Target queries live in `docs/seo.md` §2. Write copy for people facing the
  business (termin, rok, mere, tkanina, cena), not for crawlers; a keyword only
  appears in a heading if it reads like a real sentence.
- Don't add `hreflang`, extra locales, breadcrumb JSON-LD, `SearchAction`, or
  `FAQPage` on pages that don't render the full FAQ.
- Route slugs are ASCII, hyphenated, and diacritic-free; changing a slug is a
  breaking SEO change — flag it and update `sitemap.ts`, internal links, JSON-LD
  `makesOffer` anchors, and `docs/seo.md` together.
- Photos and `alt` are placeholders until the owner replaces them. Replacement
  checklist is in `docs/content-todo.md`: keep paths/formats or update
  `galleryItems`/`services`/`processSteps` in `lib/site.ts`, `founderMedia` in
  `app/o-nama/page.tsx`, and `featuredIds` in `app/page.tsx`; JSON-LD, Markdown
  and `llms.txt` follow automatically. Keep the hero on `preload` +
  `fetchPriority` (Next 16 deprecates `priority`).

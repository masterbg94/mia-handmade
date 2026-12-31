---
name: seo
description: "SEO for Mia handmade (Next.js App Router): audit or implement metadata, canonical, JSON-LD, Open Graph, sitemap and robots; plan keywords and internal links for a route. Use when adding or renaming a route, changing page copy, or when the user asks for an SEO review, audit, fix, or optimization."
---

# SEO — Mia handmade

Policy and facts are in `docs/seo.md`; the always-on rules for these files are in
`.github/instructions/seo.instructions.md`. Read `docs/seo.md` first — it names every
route, its target queries, canonical path, and the JSON-LD graph.

## When to use

- A new route (`app/<slug>/page.tsx`) is added or a route is renamed.
- Page copy, headings, images, or the FAQ change.
- The user asks for an SEO audit, fix, optimization, or keyword work.
- `sitemap.ts`, `robots.ts`, `layout.tsx` metadata, or the share card change.

## Workflow

1. **Ground yourself.** Read `docs/seo.md` §2 (URL map) and §3 (metadata policy),
   then `lib/site.ts` (`siteConfig`, `services`, `faqs`). Facts never come from
   the page text if they exist in `siteConfig`.
2. **Inventory the routes.** `find app -name page.tsx` must match the table in
   `docs/seo.md` §2 exactly and `app/sitemap.ts` exactly. Report any mismatch
   before editing.
3. **Per-route audit** (do it for every route in scope):

   | Check | Pass condition |
   | --- | --- |
   | `title` | unique, ≤60 chars, Serbian, no brand suffix |
   | `description` | 120–160 chars, concrete, mentions the offer |
   | canonical | `alternates.canonical` equals the route path; never inherits `/` |
   | one `h1` | from `PageHero` (or the home hero); `h2`/`h3` in order, no skipped level |
   | `alt` | every `next/image` has a factual Serbian `alt`; decorative SVGs are `aria-hidden` |
   | internal links | at least one link toward `/kontakt`; descriptive anchor text; `next/link` |
   | JSON-LD | only data that is on the page; escaped `<` |
   | sitemap | route listed with the priority from `docs/seo.md` |
   | robots | indexable unless `docs/seo.md` §5 lists it as excluded |

4. **Fix in one pass.** Metadata goes in the page's `metadata` export; shared
   facts in `lib/site.ts`; route list in `app/sitemap.ts`. Don't add a second
   source of truth, and don't invent prices, hours, reviews, or founder facts
   (`docs/content-todo.md` lists what is still unconfirmed).
5. **Verify live** (see below) and re-run the route inventory check.
6. **Update `docs/seo.md`** if a route, target query, canonical path, or JSON-LD
   shape changed.

## Verification commands

Run the gate first — it builds, serves on a free port, and checks every static
route's title/description/canonical/h1/lang/OG/JSON-LD plus sitemap parity,
robots, share images, and 404:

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

- Canonical is per-route and path-relative. A page without `alternates` inherits
  `canonical: "/"` from `layout.tsx` — treat that as a bug.
- The home page intentionally has no `metadata` export: it inherits the layout
  title/description. Give it its own only when its message needs to differ.
- `sitemap.ts` order is by priority, not by filesystem; keep the table in
  `docs/seo.md` as the reference.
- Target queries live in `docs/seo.md` §2. Write copy for people facing the
  business (termin, rok, mere, tkanina, cena), not for crawlers; a keyword only
  appears in a heading if it reads like a real sentence.
- Don't add `hreflang`, extra locales, breadcrumb JSON-LD, or `FAQPage` on pages
  that don't render the FAQ.
- Route slugs are ASCII, hyphenated, and diacritic-free; changing a slug is a
  breaking SEO change — flag it and update `sitemap.ts`, internal links, JSON-LD
  `makesOffer` anchors, and `docs/seo.md` together.

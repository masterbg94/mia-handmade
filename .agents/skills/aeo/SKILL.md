---
name: aeo
description: "AEO and GEO for Mia handmade (Next.js App Router): audit and implement structured data, llms.txt, per-page markdown, AI crawler access, and answer-ready server-rendered content. Use when adding or changing a route, copy, JSON-LD, or when the user asks for AEO/GEO or AI search visibility work."
---

# AEO / GEO — Mia handmade

Policy and facts are in `docs/aeo.md` and `docs/seo.md`; the always-on rules are in
`.github/instructions/aeo.instructions.md`. Read `docs/aeo.md` first, then
`lib/site.ts`. For metadata, canonical, headings, and sitemap mechanics, follow the
`seo` skill (`.agents/skills/seo/SKILL.md`) as well.

## When to use

- A route, service, FAQ, process step, or gallery item is added or changed.
- `app/layout.tsx`, `lib/seo.ts`, `lib/schema.ts`, `lib/markdown.ts`,
  `app/robots.ts`, or `scripts/verify.mjs` changes.
- The user asks for AEO, GEO, AI search visibility, llms.txt, or structured data.
- Page copy changes and the markdown or answer-ready HTML may have drifted.

## Workflow

1. **Ground yourself.** Read `docs/aeo.md`, `docs/seo.md` §2–§5, and the relevant
   data in `lib/site.ts`. Facts come from `siteConfig`, `services`, `processSteps`,
   `processDeliverables`, `aboutPrinciples`, `timeframes`, `faqs`, and
   `galleryItems`; never hardcode or invent them.
2. **Inventory the routes.** `find app -name page.tsx` must match `docs/seo.md` §2
   and `app/sitemap.ts`. Every static route needs metadata, a matching markdown
   endpoint, and a page-level JSON-LD node.
3. **Per-route audit:**

   | Check | Pass condition |
   | --- | --- |
   | metadata | built with `pageMetadata` from `lib/seo.ts`: `robots: index, follow`, canonical, page-specific OG/Twitter title, description, url, shared card image, markdown alternate |
   | JSON-LD | global `#business` + `#website` plus the route's expected page type/count; facts match visible content; no invented fields |
   | markdown | `/llms.txt`, `/llms-full.txt`, and the page's `.md` include the same facts as the page (`aboutPrinciples` for `/o-nama`) |
   | SSR content | primary copy, FAQ answers, services, process steps, and gallery items are in the server HTML, not fetched client-side |
   | headings & alt | one `h1`, ordered `h2`/`h3`, factual Serbian `alt` on every `<img>` and image descriptions |
   | robots | `app/robots.ts` allows `*` and the documented AI crawlers, with sitemap and host; 404 is `noindex` with no canonical |
   | verify gate | `scripts/verify.mjs` checks the route, markdown endpoint, JSON-LD type/count, OG/Twitter page tags and share image, alt text, manifest, and robots rules |

4. **Update the source, not the copies.** Business facts live in `lib/site.ts`.
   Page metadata calls `pageMetadata`. JSON-LD builders live in `lib/schema.ts`.
   Markdown builders live in `lib/markdown.ts`; route handlers only call them.
   `llms.txt` is built from the route list and the same builders.
5. **Verify live.** Run `npm run verify`. It builds, serves on a free port, and
   checks every route's head, robots, canonical, OG/Twitter tags and share image,
   image alt, JSON-LD types/counts and page consistency, markdown alternates,
   `llms.txt`, `llms-full.txt`, `.md` endpoints, manifest fields, robots agents,
   sitemap priorities, and 404 (`noindex`, no canonical).
6. **Read the rendered head once by hand** for changed routes (the gate proves
   presence, not wording):
   ```bash
   npm run verify -- --no-build
   PORT=3100 node node_modules/next/dist/bin/next start -p 3100 -H 127.0.0.1 &
   curl -s http://127.0.0.1:3100/usluge | grep -oE '<title>[^<]*|<meta (name|property)="(description|og:[^"]+|twitter:[^"]+)"[^>]*|<link rel="(canonical|alternate)"[^>]*'
   curl -s http://127.0.0.1:3100/llms.txt
   curl -s http://127.0.0.1:3100/proces.md
   ```
7. **Update docs.** If a route, schema shape, markdown endpoint, or crawler policy
   changes, update `docs/aeo.md` and `docs/seo.md` in the same commit.

## Rules of thumb

- JSON-LD describes only what the page renders. No invented `priceRange`, hours,
  reviews, ratings, founder details, or opening-hours objects (`docs/content-todo.md`).
- One page node per route, referencing `#business` and `#website`; never duplicate
  `LocalBusiness`. Keep the `<` → `\u003c` escape in `components/json-ld.tsx`.
- `FAQPage` lives only on `/faq`, built from the full `faqs` array. The home page
  shows a teaser; do not add a second `FAQPage`.
- No `hreflang` or locale alternates (single language `sr-Latn-RS`), no breadcrumb
  JSON-LD (flat site, no visible breadcrumb), and no `SearchAction` (no site search).
- AI crawlers are allowed explicitly in `app/robots.ts`; the list and rationale are
  in `docs/aeo.md`. Do not add `noindex` to indexable routes.
- Markdown pages mirror facts, not layout; if page copy changes a fact, change
  `lib/site.ts` and the markdown builder follows.
- `LocalBusiness.logo` stays a raster PNG (`/icon-512.png`); manifest carries
  `/icon.svg`, `/icon-192.png`, `/icon-512.png`. Photos are placeholders until
  replaced (`docs/content-todo.md`); swap files or update `lib/site.ts` and
  `founderMedia`, then run `npm run verify` — it checks files exist, alt text,
  and that `ImageGallery` JSON-LD matches rendered `<img>` elements.

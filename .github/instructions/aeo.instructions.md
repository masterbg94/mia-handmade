---
description: "AEO and GEO rules for Mia handmade: structured data, llms.txt, markdown endpoints, AI crawler access, and server-rendered answer content. Apply when editing app, components, lib, verify, or AEO docs."
applyTo: "app/**/*.ts,app/**/*.tsx,components/**/*.tsx,lib/**/*.ts,scripts/verify.mjs,docs/aeo.md"
---

# AEO / GEO — Mia handmade

Policy and facts live in `docs/aeo.md` and `docs/seo.md`. The procedure lives in
the `aeo` skill (`.agents/skills/aeo/SKILL.md`) and the `seo` skill
(`.agents/skills/seo/SKILL.md`).

## Non-negotiables

- **Facts come from `lib/site.ts`.** `siteConfig`, `services`, `processSteps`,
  `processDeliverables`, `aboutPrinciples`, `timeframes`, `faqs`, and
  `galleryItems` are the only sources. Do not invent prices, hours, reviews,
  ratings, founder facts, or extra FAQs.
- **Page metadata uses `pageMetadata`** from `lib/seo.ts`: `robots: index, follow`,
  canonical, page-specific `openGraph`/`twitter` title, description, url, shared
  card images (`/opengraph-image`, `/twitter-image` with 1200×630 and alt),
  and `rel="alternate" type="text/markdown"`. Keep the share card files
  `app/opengraph-image.tsx` / `app/twitter-image.tsx`. Do not set global `robots`
  in `app/layout.tsx` (Next injects 404 `noindex`).
- **JSON-LD is page-visible.** `app/layout.tsx` renders one `@graph` with
  `LocalBusiness` (`#business`) and `WebSite` (`#website`). Each page adds its own
  node from `lib/schema.ts` via `components/json-ld.tsx`: `WebPage`, `CollectionPage`
  + `Service`, `CollectionPage` + `ImageGallery`, `WebPage` + `HowTo`, `AboutPage`,
  `FAQPage`, or `ContactPage`. Never duplicate `LocalBusiness` or the page node.
  `LocalBusiness.logo` is the raster `/icon-512.png`, and `image` uses existing
  `galleryItems` photos (placeholders until replaced per `docs/content-todo.md`).
  Keep the `<` → `\u003c` serialization escape.
- **Markdown endpoints are generated, not handwritten.** `lib/markdown.ts` builds
  `/index.md`, `/usluge.md`, `/galerija.md`, `/proces.md`, `/o-nama.md`, `/faq.md`,
  `/kontakt.md`, `/llms.txt`, and `/llms-full.txt` from `lib/site.ts` and the same
  builders. Route handlers return `text/markdown; charset=utf-8` with
  `X-Robots-Tag: noindex` so Google indexes only the HTML pages.
- **AI crawlers stay allowed.** `app/robots.ts` keeps `*` allowed and lists the
  documented agents from `docs/aeo.md`; keep `Sitemap:` and `Host:`.
- **Answer-ready HTML.** Primary content must be in the server-rendered HTML.
  Client components may enhance it, but must not be the only place answers, service
  details, process steps, or gallery items exist. Never mark primary content
  `aria-hidden`.
- **Headings and images.** One `h1`, ordered `h2`/`h3`, factual Serbian `alt`;
  every page links toward `/kontakt` and `/usluge` with descriptive text.
- **Do not add** `hreflang`, locale alternates, breadcrumb JSON-LD, site-search
  `SearchAction`, or an extra `FAQPage` outside `/faq` without a documented decision
  in `docs/aeo.md`.

## Verify before declaring done

- `npm run verify` passes. The gate checks page-specific OG/Twitter tags and share
  image fetch, `robots` meta, alt text, local image files, canonical, JSON-LD
  required top-level types/counts and page consistency (including rendered
  gallery `<img>` paths/alts), markdown alternate links, `llms.txt`,
  `llms-full.txt`, `.md` endpoints, robots AI rules, sitemap, manifest fields
  and PNG icons, and 404 (`noindex`, no canonical).
- For changed routes, read the rendered `<head>` and one markdown endpoint by hand
  (commands in the `aeo` skill). The gate proves presence, not wording quality.

---
description: "SEO rules for Mia handmade Next.js App Router pages: metadata, canonical, JSON-LD, sitemap, robots, share images. Apply when creating/editing a route, its content, or the gap-free SEO files."
applyTo: "app/**/*.ts,app/**/*.tsx,lib/site.ts,docs/seo.md"
---

# SEO — Mia handmade

Facts and the policy live in `docs/seo.md`. The procedure lives in the `seo` skill (`.agents/skills/seo/SKILL.md`) — invoke it when adding a route, changing page copy, or when an SEO review/optimization is requested.

## Non-negotiables

- **One source for the domain and business facts:** `siteConfig` in `lib/site.ts`. Never hardcode `miahandmade.rs`, the phone number, the email, or the address in a page.
- **Every indexable page exports `metadata: Metadata`** with:
  - `title` — unique, Serbian, ≤60 chars, **without** the brand suffix (`app/layout.tsx` supplies the `%s | Mia handmade` template);
  - `description` — 120–160 chars, Serbian, states the offer and the location/action, no keyword stuffing;
  - `alternates: { canonical: "<path>" }` — path exactly matches the route (`/usluge`, `/galerija`, …), no trailing slash, no domain (resolved against `metadataBase`).
- **New route → `app/sitemap.ts`.** Add the entry with the right `priority`/`changeFrequency`. A page that is not in the sitemap is either intentionally `noindex` (say why in `docs/seo.md`) or a bug.
- **New route → navigation if it is a main page.** `navLinks` and `siteLinks` in `lib/site.ts` and the footer columns must stay in sync with reality.
- **JSON-LD only describes what is on the page.** The graph in `app/layout.tsx` carries `LocalBusiness` + `WebSite`; `/faq` adds `FAQPage` built from the same `faqs` array it renders. Don't duplicate `LocalBusiness` per page. Always keep the `<` → `\u003c` escape when serialising.
- **Share image is the card, not a photo:** `app/opengraph-image.tsx` / `app/twitter-image.tsx` render `OgCard`. Don't add per-page `openGraph.images` unless the page has a genuine dedicated card; don't edit `OgCard` copy without checking `docs/seo.md`.
- **Headings:** exactly one `h1` per page (from `PageHero`, or the hero on home); `h2` for each section, `h3` inside. Never skip a level to get a size — size comes from classes.
- **Images:** factual Serbian `alt` describing the actual photo; `next/image` with explicit sizing so the layout does not shift; the hero image may be `priority`, nothing else.
- **Links:** internal links via `next/link` with descriptive anchor text — no "klikni ovde", no bare "saznaj više" repeated across the page.
- **Robots:** `app/robots.ts` allows all and points at the sitemap. Autonomous `noindex` belongs only in `metadata.robots` for routes that must stay out — record each one in `docs/seo.md`.
- **Locale:** content is `sr-Latn-RS`; URLs are ASCII, hyphenated, no diacritics. Don't add hreflang/multi-language alternates unless `docs/seo.md` says so.

## Don't invent facts for SEO

No fake prices, opening hours, reviews, ratings, founder names, service areas, or FAQ entries that the page does not actually answer. `docs/content-todo.md` lists what the owner still has to confirm — treat those as unknown, not as placeholders to fill with plausible text.

## Verify before declaring done

- `npm run verify` passes. It runs build, serves the app, and checks every static route's rendered `<title>`, `description`, `canonical`, single `h1`, `lang`, OG/Twitter tags, JSON-LD parse + required types, plus sitemap↔routes parity, `/robots.txt`, share images, and the 404. A failing check names the route and the reason — fix it, don't reword the check.
- For a changed route, also read the rendered head once by hand (see the `seo` skill for the curl commands) — the gate proves presence, not wording quality.

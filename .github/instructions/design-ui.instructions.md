---
description: "Design system rules for Mia handmade (Kreda i sukno). Apply before creating or changing any page, component, or global style, and before adding a Tailwind class."
applyTo: "app/**/*.tsx,app/globals.css,components/**/*.tsx,DESIGN.md,app/og-card.tsx"
---

# Design — „Kreda i sukno"

**`DESIGN.md` is the source of truth.** Read its YAML frontmatter (normative tokens) and the relevant section before any visual change. In a conflict, `DESIGN.md` wins; if code and `DESIGN.md` disagree, fix the code or update `DESIGN.md` in the same change — never leave them diverging.

Tokens live in `@theme inline` in `app/globals.css`, so use the generated Tailwind utilities (`bg-chalk`, `text-muted`, `border-line`, `bg-baize`, …) or the `@layer components` classes below. Never re-declare a token value inline.

## Tokens — the only allowed colour vocabulary

| Utility | Token | Use |
| --- | --- | --- |
| `bg-chalk` / `text-chalk` | `#f5f4ef` | Base page background; text on dark |
| `bg-porcelain` | `#fcfbf8` | Form and elevated card surfaces |
| `bg-stone` | `#e7e5dc` | Alternating section, sketch/map backgrounds |
| `bg-graphite` / `text-graphite` | `#181b19` | Primary text; dark process band |
| `text-muted` | `#535852` | Secondary text — use the token, **not** `text-graphite/70` |
| `bg-baize` / `text-baize` | `#1d3b2e` | The one brand accent: primary actions, active tabs/filters, footer band |
| `bg-baize-deep` | `#13291f` | Hover on dark/baize surfaces only |
| `text-brass` | `#c8a469` | Labels and small details on graphite/baize **only** — never text on light surfaces |
| `border-line` | `#d5d2c7` | Decorative 1px dividers and grids |
| `border-line-control` | `#858880` | Borders of inputs, selects, secondary buttons (must stay ≥3:1) |
| `text-error` / `border-error` | `#b42318` | Form validation errors only |

**One-accent rule.** `baize` is the only saturated brand colour. Red exists solely for validation errors — never for CTAs, badges, or large surfaces. No second accent, no gradient on a surface.

## Hard bans (code review will reject)

- Raw colour values in JSX/CSS: `bg-[#…]`, `text-[rgb(…)]`, new hex literals. The only exception is `app/og-card.tsx` (satori renders without CSS variables) — and there the values must byte-match the tokens above.
- Tailwind palette colours (`slate`, `gray`, `zinc`, `red`, `green`, `blue`, `white`, `black`, …). The only names that look default but are ours: `stone`, `line`, `baize`, `chalk`, `graphite`, `muted`, `brass`, `porcelain`, `error`.
- Legacy tokens: `oxblood`, `bone`, `blush`, `thread`, `coal`, `cream`, `linen`, `rosewood`, `parchment`, `paper-dots`, `tape-ticks`. They were removed from the design; do not reintroduce them.
- `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-md`, `rounded-[2.25rem]` or pill buttons. Radius comes from `.btn`, `.input`, `.card-surface` (2px). `rounded-full` is allowed only for circular icon-only controls (WhatsApp float, icon disc) — never on text buttons, cards, or images.
- `shadow-*` on cards or sections. Flat by default: separation comes from the Chalk/Stone/Graphite/Baize bands plus 1px `line`. Shadows are allowed only on layers that float above the page (lightbox, fixed WhatsApp button).
- Gradients, glass, backdrop blur, neon glows, decorative italics, `font-light`/`font-thin` (300 is not loaded — the declaration is dead).
- Text over photographs or gradient scrims on images, except the home hero's full-height photograph with the flat 78% `baize` veil and `chalk` text. Never use a gradient scrim. Decorative `01 / 02 / 03` numbering (numbers are reserved for real timeframes and measurements).
- Inventing prices, reviews, founder details, opening hours, availability, or address details. Facts come from `lib/site.ts` (`siteConfig`).

## Typography

- Headings: Bricolage Grotesque (`font-display`), weights `[font-weight:560]` (H1) / `[font-weight:540]` (H2/H3) / `[font-weight:430]` (large quiet text). Body/UI: Hanken Grotesk (`font-sans`). `font-mono` (Spline Sans Mono) only for real timeframes, measurements, and phone blocks.
- H1: `clamp(2.5rem, 6.2vw, 6.25rem)` hero / `clamp(2.5rem, 5.8vw, 5.5rem)` inner pages, `leading-[0.96]`, `tracking-[-0.035em]`. H2: `clamp(2rem, 3.8vw, 3.75rem)`, `leading-[1]`, `tracking-[-0.025em]`. H3: `1.4–1.85rem`.
- Body: `1rem` mobile / `1.0625rem` ≥1024px, `line-height 1.6`.
- Eyebrow via `<Eyebrow>` (`.eyebrow`): `0.75rem`, uppercase, `tracking: 0.1em`, `baize` on light, `brass` on dark. Labels via `.label` (`0.75rem`, `0.08em`).
- Minimum UI text is `12px` (`text-xs`). Below that is a bug.

## Layout & shape

- Page shell: `.wrap` (max 88rem) or `.wrap-narrow` (max 68rem); sections use `.section` (vertical rhythm `clamp(4.25rem, 8vw, 8rem)`), separated by `border-line` where needed.
- Surface rhythm: home full-height photo hero with `baize` veil → Chalk (services) → Stone (featured work) → Graphite (process) → Chalk (FAQ) → Baize (footer). Inner pages: `PageHero` is always Chalk, then alternate Chalk/Stone, Graphite for the process band, Baize for the footer.
- Images are sharp (`0px` radius), full-bleed inside their column, with the title/category **below** the image. The only exception is the home hero (`.hero-cover`): `min-h-svh` cover photo, flat `.hero-cover-veil` (`baize` 78%, no gradient), and `chalk` text. Use `next/image` with `alt` text describing the actual photo in Serbian.
- First screen is a promise: at 390×844 the home hero shows the full-height cover image with the headline, primary CTA, phone and `Termini po dogovoru` visible without scrolling; `/kontakt` must start the form above `560px` with the name field visible.
- Dark bands: `.dark-section` (graphite) and `.baize-section` (baize) — inside them borders use `border-chalk/15`–`/35`, links switch to `chalk`, eyebrows switch to `brass`.

## Components — reuse, don't reinvent

Use the existing `@layer components` classes and shared components before adding new markup:

- Buttons: `.btn` + `.btn-primary` (baize → graphite hover), `.btn-outline` (transparent, `line-control` border), `.btn-light` (chalk on dark), `.btn-ghost-light`. On dark/baize bands use `.btn-light` or `.btn-ghost-light`. 48px min height, 2px radius, `0.8rem 1.5rem` padding. Never build a bespoke button with utility classes.
- Inputs: `.input`, `.field-label`, error summary with `.error-summary` and `aria-invalid`.
- Surfaces: `.card-surface` (porcelain, 1px `line`, 2px radius, no shadow).
- Links: `.text-link` (animated underline), `<Link>` from `next/link`.
- Headings/heroes: `PageHero`, `Eyebrow`, `CtaBand` from `components/shared.tsx`. Home hero photo, veil and content live in `app/page.tsx` with `.hero-cover`, `.hero-cover-veil` and `.hero-cover .eyebrow` in `app/globals.css`.
- Motifs: chalk line, dashed seam (`stroke-dasharray: 5 4`), the small rotated square notch, and `ServiceSketch` technical flats. They are `aria-hidden` unless they carry meaning (`role="img"` + `aria-label` for sketches).

Adding a new shared class belongs in `app/globals.css` inside `@layer components`, using the CSS variables — not inline in JSX.

## Motion

- Durations and easings are specified per effect in `DESIGN.md` § Motion; reuse them (e.g. chalk draw `1.2s cubic-bezier(0.22, 1, 0.36, 1)`, service wipe `480ms cubic-bezier(0.65, 0, 0.35, 1)`, FAQ `240ms cubic-bezier(0.2, 0, 0, 1)`).
- Every motion must vanish under `prefers-reduced-motion: reduce`. CSS-driven motion is already killed in `globals.css`; JS-driven motion (GSAP ScrollTrigger, `ChalkTrail` canvas, `ViewTransition`) must be skipped under the same media query — match the guard already used in the sibling component.
- Animate only what `DESIGN.md` names. No autoplaying carousels, no scroll-jacking, no bounce/elastic easings.

## Accessibility (WCAG 2.2 AA)

- Contrast pairs are measured in `DESIGN.md` § Colors — keep text/background on listed pairs, and keep `line-control` ≥3:1 (WCAG 1.4.11).
- Visible `:focus-visible` outline (`2px`, `3px` offset) is already global; never remove it, never put `clip-path` on a focusable control.
- One `h1` per page (comes from `PageHero`), semantic `<section>`s, labelled controls, `aria-pressed` on filters and zoom, `aria-expanded` on accordions, focus trim on the mobile menu, `≥44px` touch targets.
- Icons from `lucide-react` are decorative → `aria-hidden="true"` and `strokeWidth={1.6}`; icon-only controls need an `aria-label`.

## Copy

Serbian, Latin script (`sr-Latn-RS`), no diacritics in URLs. Keep copy lean and factual: no marketing superlatives, no invented claims, no English filler. Reuse `lib/site.ts` strings where a fact exists.

## When the change needs a new token

A new colour, radius, spacing step, or type role is a design decision, not a styling detail: update `DESIGN.md` (frontmatter + prose), `app/globals.css` (`@theme inline` **and** `:root`), then use it. If the decision is hard to reverse or changes the brand direction, record it as an ADR under `docs/adr/` (see `docs/agents/domain.md`).

## Self-check before finishing a UI change

1. `grep` the diff for banned tokens/colours/radii/shadows (list above) — zero hits.
2. Every new value traces to a token in `DESIGN.md`, not a literal.
3. Reduced-motion path still renders content (toggle the media query or read the component's guard).
4. Keyboard path works: reachable, focus visible, `Escape` closes overlays, focus returns.
5. Page surface rhythm still alternates as described, and no two adjacent light sections use the same tone without a `border-line` split.
6. `npm run lint` and `npm run build` pass.

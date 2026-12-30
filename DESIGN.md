---
name: "Mia handmade"
description: "Crveni konac — svetao, moderan atelje dizajn sa crvenim koncem kao potpisom"
colors:
  paper: "#f7f2e9"
  surface: "#fffcf6"
  linen: "#efe6d7"
  sand: "#e5d9c6"
  ink: "#191512"
  ink-soft: "#24201c"
  thread: "#bb2e1e"
  thread-deep: "#9c2517"
  thread-bright: "#e2533b"
  gold: "#d9a441"
  muted: "#6c6157"
  line: "#e0d4c1"
  line-strong: "#cbbba4"
typography:
  display:
    fontFamily: "Instrument Serif, Georgia, Times New Roman, serif"
    fontSize: "clamp(3.1rem, 7.2vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Instrument Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.12em"
rounded:
  control: "9999px"
  input: "0.9rem"
  card: "2rem"
  media: "2.25rem"
spacing:
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.thread}"
    textColor: "#fff8ee"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.45rem"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#fff8ee"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.45rem"
  button-light:
    backgroundColor: "#fff8ee"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.45rem"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "#fff8ee"
    rounded: "{rounded.control}"
    padding: "0.8rem 1.45rem"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.input}"
    height: "52px"
    padding: "14px 16px"
---

# Design System: Mia handmade

## Overview

**Creative North Star: "Crveni konac" (The Red Thread)**

The site reads like a modern atelier's lookbook, not a template. A warm paper surface, sharp ink typography and one vivid thread red carry the whole system; the red thread appears as a stitched mark in the logo, dashed rules, the ink ticker and small dots that tie sections together. Large serif headlines (Instrument Serif, with italic used for the emotional phrase) are paired with a calm grotesque (Instrument Sans) for practical content. Rounded photography, pill controls and generous white space keep the tone optimistic and inviting rather than austere.

Decorative elements are drawn from tailoring: stitched lines, measuring-tape ticks, dotted pattern paper and a needle-thread monogram. No gradients, glass, neon or stock SaaS cards.

**Key Characteristics:**
- Paper, Linen and Porcelain surfaces with Ink text and a single Thread Red accent
- Instrument Serif display with italic accents in Thread Red; Instrument Sans for body and controls
- Rounded image frames (up to 2.25rem), pill buttons, soft shadows only on floating elements
- Tailoring motifs: stitched rules, tape ticks, dotted pattern paper, thread curve
- Lean page rhythm: every section earns its place; no placeholder testimonials or decorative indexes

## Colors

The palette is three colours plus warm neutrals: Paper (#f7f2e9) for backgrounds, Porcelain (#fffcf6) for surfaces, Ink (#191512) for text and dark sections, and Thread Red (#bb2e1e) for actions and accents.

### Core
- **Thread Red** (#bb2e1e): primary actions, active states, italic accents. 5.35:1 on Paper, 4.82:1 on Linen; cream text (#fff8ee) on red is 5.65:1.
- **Deep Thread** (#9c2517): hover/pressed red.
- **Thread Bright** (#e2533b): decorative numbers and details on Ink only (4.78:1 on Ink); never small text on light surfaces.
- **Ink** (#191512): body text, dark process section, footer.
- **Paper** (#f7f2e9): page background.
- **Porcelain** (#fffcf6): cards, forms, floating tags.
- **Linen** (#efe6d7): alternating section band.
- **Warm Taupe** (#6c6157): secondary text; 5.4:1 on Paper, 4.87:1 on Linen.
- **Oat Line** (#e0d4c1) and **Strong Oat** (#cbbba4): borders and input outlines.
- **Brass** (#d9a441): small labels on Ink only (8.07:1).

Legacy token names (bone, cream, blush, oxblood, coal, brass) remain as aliases to the new values so older pages stay consistent.

**The One Accent Rule.** Red is the only saturated colour in the interface. Use it for CTAs, active states, italic emphasis and thread motifs — never for large body areas except the closing CTA card.

## Typography

**Display Font:** Instrument Serif (latin + latin-ext), weight 400 with italic. Its high-contrast editorial voice carries headlines and pull quotes.

**Body Font:** Instrument Sans (variable, latin + latin-ext) for body, navigation, inputs and buttons.

### Hierarchy
- **Display:** Instrument Serif 400, clamp(3.1rem, 7.2vw, 7rem), line-height 0.92, tracking -0.02em.
- **Section Headline:** Instrument Serif 400, clamp(2.35rem, 4.8vw, 4.6rem), line-height 0.95.
- **Card Title:** Instrument Serif 400, clamp(1.55rem, 2.2vw, 2.1rem), line-height 1.02.
- **Body:** Instrument Sans 400, 16–17px, line-height 1.65.
- **Label / Pill:** Instrument Sans 600, 11–12px uppercase, tracking 0.12–0.14em.
- **Buttons:** Instrument Sans 600, 14px sentence case, no uppercase.

**The Italic Accent Rule.** Only the display serif uses italic, and usually on one phrase rendered in Thread Red. Buttons stay upright and sentence case.

## Layout

A centered wrapper uses `min(100% - clamp(1.25rem, 5vw, 4.5rem), 88rem)`. Sections scale padding from 3.25rem (mobile) to 8rem and alternate Paper / Linen / Ink bands. Home is lean: hero, tape ticker, services, dark process, gallery preview, craft values, FAQ, red CTA, footer. Contact: hero, booking (form + channels), location/map, FAQ.

Rounded frames (1.5–2.25rem) group photography; the asymmetric gallery grid (5/4/3 on row one, 5/7 on row two) adds editorial rhythm without indexes.

## Shape & Depth

Controls and buttons are pills. Inputs use 0.9rem radius. Cards use 2rem radius with 1px Oat borders; shadows (`shadow-soft`) appear only on raised elements (form card, map, floating tag, hero image). There are no nested cards on cards.

**The Flat by Default Rule.** Separation comes from tonal bands and 1px borders; shadow is reserved for elements that float over the surface.

## Motifs
- **Thread mark:** the logo's stitched M with a red thread trailing out; a dashed red thread curve decorates the home hero.
- **Tape ticks:** `.tape-ticks` strip above the ink ticker and `.ruler-ticks` / `.ruler-ticks-v` ticks beside imagery.
- **Pattern paper:** `.paper-dots` radial dot grid, masked to fade, on hero and page headers.
- **Stitch:** `.stitch-rule` and small red dots used as list markers and separators.

## Components

### Buttons
`.btn` is a 48px pill with 14px sentence-case Instrument Sans 600. Variants: `.btn-primary` (Thread Red, hover Ink), `.btn-dark` (Ink, hover Thread Red), `.btn-outline` (transparent, hover Ink), `.btn-light` (cream on red CTA), `.btn-ghost-light`. Icons are Lucide at 16px with an arrow nudge on hover.

### Header & Footer
Header is fixed, translucent Paper with blur; active nav link is Thread Red with a 2px underline. Desktop omits "Kontakt" from the nav list — the red CTA is the contact action. Mobile opens a full-screen Paper sheet with 2.1rem serif links and a focus trap. Footer is Ink with a thin red top border, logo, CTA pair, gold micro-labels and a four-column sitemap.

### Booking form
Card surface with 2rem radius and soft shadow. Pill eyebrow, serif title, 2-column fields on desktop, rounded inputs with red focus ring. Failed submit shows a focusable error summary above the fields with links to each invalid field and keeps inline errors; values are preserved. Message preview is a linen chat-bubble panel that mirrors the exact WhatsApp text.

### FAQ
Native details rows with 1px borders, serif questions (1.65rem) and a 36px circular plus button that fills red and rotates when open.

### Floating contact
The WhatsApp pill appears only after 480px of scroll on non-contact pages, and is hidden entirely on `/kontakt` to avoid covering the form.

## Motion
GSAP ScrollTrigger reveals (`data-reveal`, `data-reveal-group`) fade and rise 26px with power3.out, once. Buttons lift 1px and arrows nudge on hover (220ms). The ink ticker loops at 38s and pauses on hover. `prefers-reduced-motion` disables ticker animation, reveals and transitions.

## Accessibility
- WCAG 2.2 AA contrast verified for all text/background pairs; Thread Red chosen for 4.82:1 on Linen.
- Visible 2px focus outline in Thread Red (cream on dark and red surfaces).
- Skip link, single h1 per page, semantic section headings, labelled form fields, error summary with focus management, 44px+ touch targets and reduced-motion support.
- Decorative motifs are `aria-hidden`.

## Do's and Don'ts

### Do:
- **Do** use Paper/Porcelain/Linen bands with Ink text and one Thread Red accent.
- **Do** use Instrument Serif for headlines and one italic phrase per headline at most.
- **Do** use rounded media frames and pill buttons; keep shadows only on floating card surfaces.
- **Do** keep copy lean and concrete; preserve real business details from `lib/site.ts`.
- **Do** stop animations for reduced-motion and keep focus visible.

### Don't:
- **Don't** reintroduce burgundy/parchment archive styling, monospace labels or square cards.
- **Don't** use Thread Bright for small text on light surfaces.
- **Don't** use red for large body areas beyond the closing CTA.
- **Don't** invent prices, reviews, availability or address details.
- **Don't** rely on hover alone for actions.

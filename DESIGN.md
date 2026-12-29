---
name: "Mia handmade"
description: "Topao, urednički atelje dizajn za šivenje i krojenje po meri"
colors:
  bone: "#f4ebe1"
  cream: "#fbf5ec"
  blush: "#f1e3d9"
  ink: "#241b18"
  oxblood: "#7a2030"
  oxblood-deep: "#55141f"
  rosewood: "#a85c52"
  brass: "#b58b58"
  sand: "#e4d6c7"
  line: "#e1d2c2"
  coal: "#231917"
  muted: "#74645a"
typography:
  display:
    fontFamily: "Fraunces, Georgia, Times New Roman, serif"
    fontSize: "4.4rem"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  body:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "DM Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  focus: "1px"
  pill: "9999px"
spacing:
  sm: "16px"
  md: "24px"
  lg: "48px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 23px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 23px"
  button-light:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 23px"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.none}"
    padding: "14px 23px"
  input:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    height: "50px"
    padding: "14px 16px"
---

# Design System: Mia handmade

## Overview

**Creative North Star: "The Atelier Archive"**

The interface reads as a warm editorial archive: Fraunces gives each page an authored, tactile voice, while DM Sans keeps services, forms and contact actions direct. Large photography and asymmetric grids provide rhythm, and warm surfaces keep the site closer to a material workshop than a generic fashion template.

The visual character is restrained, tactile and clear. Decorative elements come from sewing marks, fine rules, paper, brass and burgundy rather than effects or badges. Liquid glass, Swiss minimalism, neon accents and a generic SaaS aesthetic are intentionally rejected.

**Key Characteristics:**
- Warm Parchment, Linen, Blush and Cocoa surfaces
- Editorial Fraunces headlines and practical DM Sans text
- Fine warm borders, ruled sections and no display indexes
- Burgundy primary actions and Brass details on dark surfaces
- Real photography, asymmetric editorial layouts and generous negative space

## Colors

The palette moves from pale Parchment and Linen surfaces through warm ink and cocoa to deep burgundy accents.

### Primary
- **Burgundy** (#7a2030): Primary calls to action and active states.
- **Deep Wine** (#55141f): Deep burgundy accent and state contrast.

### Neutral
- **Parchment** (#f4ebe1): Main page background.
- **Linen** (#fbf5ec): Cards and form surfaces.
- **Blush** (#f1e3d9): Alternating warm section band.
- **Espresso** (#241b18): Main text and dark interface labels.
- **Cocoa** (#231917): Dark sections and footer.
- **Warm Taupe** (#74645a): Secondary text.
- **Warm Oat Line** (#e1d2c2): Borders and separators.

### Tertiary
- **Rosewood** (#a85c52): Decorative rules and points, not small body text.
- **Antique Brass** (#b58b58): Highlights and details on dark surfaces.
- **Sand** (#e4d6c7): Supporting warm surface tone.

**The Surface Ladder Rule.** Move between Parchment, Linen and Blush for light rhythm, using Cocoa or Burgundy only for deliberate dark or conversion moments.

**The Contrast Rule.** Burgundy and Espresso are the readable text anchors. Rosewood is decorative because its Parchment contrast is below 4.5:1.

## Typography

**Display Font:** Fraunces (Latin and Latin Extended) with Georgia and Times New Roman fallbacks. Its optical softness and italic editorial accent create an authored craft voice.

**Body Font:** DM Sans (Latin and Latin Extended) with system sans-serif fallbacks. It is used for navigation, body copy, forms and buttons.

**Label Font:** DM Sans at 600 weight, 12px minimum, 0.12em tracking and uppercase treatment. It replaces technical monospace labels.

### Hierarchy
- **Display:** Fraunces 400, responsive 48px to 112px for home heroes, line-height 0.93 to 0.98, tracking -0.035em.
- **Section Headline:** Fraunces 400, responsive 37px to 70px, line-height 0.98, tracking -0.03em.
- **Card Title:** Fraunces 400, responsive 25px to 35px, line-height 1.05.
- **Body:** DM Sans 400, 16px to 17px, line-height 1.65.
- **Label:** DM Sans 600, 12px, line-height 1.45, uppercase, 0.12em tracking.

**The Italic Accent Rule.** Reserve Fraunces italic for editorial emphasis. Buttons and labels stay upright.

## Layout

Use a wide centered wrapper with 32px to 80px fluid outer gutters and an 88rem maximum. Narrow content uses a 66rem maximum.

The mobile layout starts with a stacked 32px gutter and large section spacing. Tablet and desktop layouts use systematic breakpoints at 640px, 768px, 1024px and 1440px, with 12-column grids for major editorial compositions.

Section padding scales from 76px to 144px. Major groups receive generous separation, thin section borders and asymmetric photography.

**The No Index Rule.** Do not add section indexes or decorative card numbers; thin rules and typographic hierarchy carry the sequence.

## Elevation & Depth

The system is flat or tonal rather than lifted. Surfaces are separated with 1px borders and background changes. There is no general card shadow scale.

**Shadow Vocabulary:**
- **Input Focus Ring:** `0 0 0 3px` in burgundy at 14% opacity.
- **Invalid Input Ring:** `0 0 0 3px rgba(163, 41, 41, 0.12)`.
- **Keyboard Focus:** `2px` bone outline plus `4px` burgundy outer box shadow.

**The Flat Surface Rule.** Declare separation once through a border or tonal color change, never through both a border and a broad shadow.

## Shapes

Use sharp, nearly square controls and containers. Buttons, fields and panels have no decorative radius. Small circular elements are reserved for icon controls and FAQ markers.

Fine borders use Warm Oat Line at 1px. Dark areas use low-opacity bone or oxblood lines. Dashed circular geometry appears only as restrained decorative framing in CTA areas.

**The Tailored Edge Rule.** Avoid oversized cards, ornamental blobs and excessive rounding. Geometry should feel cut and fitted, not software-like.

## Components

### Buttons
Buttons are 49px to 50px tall, with 14px vertical and 23px horizontal padding. They use 12px uppercase DM Sans, 0.1em tracking and Lucide arrow icons.

The primary button is Burgundy with Parchment text. It turns Espresso on hover. Light buttons use Parchment with Espresso text; ghost-light buttons use transparent backgrounds with Parchment text and borders.

### Inputs
Fields use Linen or cream-blended backgrounds, Warm Oat-adjacent borders and 50px height. Focus moves to Burgundy and adds a narrow red ring. Inline errors place the message directly below the field and move focus to the first invalid control.

### Navigation
The desktop header is fixed and 84px tall, transparent over the home hero, then Parchment after scroll. Mobile switches to a Parchment solid header, 72px tall, with a full-screen dialog and visible keyboard focus.

Active links receive a thin Burgundy line on light surfaces or Brass line over the hero. The mobile menu is an uncluttered vertical list with the contact call to action at the bottom.

### Cards
Cards rely on open spacing, borders and asymmetry rather than nested panels or shadows. Service and process cards use strong imagery or thin ruled accents, with a Fraunces title and DM Sans description.

### FAQ
FAQ rows use a top and bottom Warm Oat Line. The summary is Fraunces at 20px to 24px. A circular plus marker rotates 45 degrees when open, becoming a cross.

### Signature Component
The marquee is Burgundy or Deep Wine with Parchment text and Brass accent marks. Its track is continuously moving at 32 seconds, pauses on hover and stops for reduced motion.

**The One Action Rule.** Give each screen one primary conversion action. Secondary contact actions remain visually subordinate.

## Do's and Don'ts

### Do:
- **Do** use Parchment, Linen, Blush and Cocoa in the observed surface order.
- **Do** keep labels DM Sans 600 at 12px minimum with uppercase tracking.
- **Do** reserve Fraunces italic for editorial accents.
- **Do** maintain a 44px minimum height for touch targets.
- **Do** preserve visible focus and a skip link.
- **Do** stop marquee and decorative motion for reduced-motion preferences.

### Don't:
- **Don't** add monospace fonts or technical indexes to interface labels.
- **Don't** use Rosewood or Brass for small body text.
- **Don't** introduce blue, neon or glass effects.
- **Don't** use broad card shadows or nested rounded panels.
- **Don't** rely on hover alone for navigation or actions.
- **Don't** invent prices, testimonials, availability or address details.

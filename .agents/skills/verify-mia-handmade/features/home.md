# Home page

The home page presents the atelier's promise, lets a visitor inspect the four services, browse featured work, and read top questions before choosing one of the calls to action.

## Sub-features

- `home-hero-cta` primary `Zakažite termin` leads to the contact page; the phone button dials the atelier.
- `home-services-toggle` the mobile services explorer expands one service at a time and links to its detail section.
- `home-featured` featured work cards open the gallery.
- `home-faq-teaser` the first question is open on arrival; others toggle in place.
- `home-usluge-link` `Sve usluge` and `Sva pitanja` links reach the full pages.

## How to get to it (user POV)

- Open the site root `/` from the header logo or any page's logo.
- Choose `Zakažite termin` in the hero or header.
- Choose a service title in the services section (mobile) or hover/focus it (desktop).
- Choose a featured work card to open `/galerija`.
- Toggle a question in the `Česta pitanja` section.

## Driving it with control-mia

Preconditions:

- `doctor` reports `✓ instance healthy`.
- Desktop viewport (1440×900) unless a step says otherwise.

- **Hero CTA.** Open `/`, then choose the hero's `Zakažite termin`. Run `browser goto --path /` and `browser click --role link --name "Zakažite termin"`. The URL becomes `/kontakt` and the heading reads `Zakažite termin.`.
- **Phone button.** Return to `/` and read the hero phone link. Run `browser goto --path /` and `browser eval --js "document.querySelector('a[href^=\"tel:\"]').getAttribute('href')"`. The value is `tel:+381641220286`.
- **Services (mobile).** Resize to mobile and open the second service. Run `browser resize --width 390 --height 844`, `browser goto --path /`, `browser click --selector 'button[aria-controls="service-panel-prepravke-i-sirenje"]'`. The clicked button reports `aria-expanded="true"`, the first service button reports `false`, and `#service-panel-prepravke-i-sirenje` is not `hidden`.
- **Service detail link.** Choose `Detalji usluge` inside the open panel. Run `browser click --selector '#service-panel-prepravke-i-sirenje a'`. The URL becomes `/usluge#prepravke-i-sirenje`.
- **Featured work.** Return to desktop and open the first featured card. Run `browser resize --width 1440 --height 900`, `browser goto --path /`, `browser click --selector 'a[href="/galerija"][aria-label*="otvorite galeriju"]'`. The URL becomes `/galerija`.
- **FAQ teaser.** Return to `/` and toggle the second question. Run `browser goto --path /`, `browser eval --js "Array.from(document.querySelectorAll('details')).map(d => d.open).join(',')"` → `true,false,false,false`, then `browser click --selector 'details:nth-of-type(2) summary'`. The result is `true,true,false,false`.,
- **Proof.** Capture the home at desktop width. Run `browser goto --path /`, `browser screenshot --path .verify/evidence/home/home.png --full-page`, `browser snapshot --path .verify/evidence/home/home.aria.txt`. Both artifacts show `Mia handmade`, the hero heading `Odeća koja pristaje vama.`, and the services section.

## Gotchas

- The desktop services explorer switches on hover and focus, not on click; the mobile accordion (below the `lg` breakpoint) is the clickable path. Drive the accordion at 390px or click the `Detalji usluge` link.
- The mobile service button's accessible name includes its timeframe (`Prepravke i širenje3–10 dana`), so `--role button --name "Prepravke i širenje"` does not match. Use the `button[aria-controls=...]` selector.
- The footer repeats every service name as a link; `--text "Prepravke i širenje"` on a fresh page hits the footer link, not the mobile toggle.
- The phone link is `tel:` and opens a dialer dialog if clicked; read the `href` instead of clicking.
- The header hides on scroll down and reappears on scroll up; a `click` on a header link after scrolling may target a hidden element.
- Featured work cards all point at `/galerija` (no per-photo anchor); the card is proven by the destination page, not by a specific photo.
- `Sve usluge` and `Sva pitanja` are plain links and add nothing beyond the route check in `npm run verify`.

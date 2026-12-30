# Navigation and routes

Every page shares a fixed header with the four main sections and a primary call to action, a keyboard-operable mobile menu, a skip link, a footer with contact details, and a 404 that returns visitors to the home or contact page.

## Sub-features

- `nav-desktop` desktop header links (`Usluge`, `Radovi`, `Proces`, `O atelju`) and `Zakaži termin` mark the current page.
- `nav-mobile-open` the menu toggle opens a full-screen dialog with five links plus the CTA and contact links, and moves focus into it.
- `nav-mobile-escape` `Escape` closes the menu and returns focus to the toggle.
- `nav-mobile-close-on-route` choosing a link closes the menu and changes the page.
- `nav-skip-link` `Preskoči na sadržaj` jumps to `#main`.
- `nav-footer` footer columns link to every page and expose WhatsApp, phone and email.
- `nav-404` an unknown URL renders the 404 page with links to home and contact.

## How to get to it (user POV)

- The header is on every page; the mobile menu toggle appears below the `lg` breakpoint.
- The footer is every page's bottom band.
- Enter any unknown path in the address bar to reach the 404.
- Press `Tab` from the top of a page to reach `Preskoči na sadržaj`.

## Driving it with control-mia

Preconditions:

- `doctor` reports `✓ instance healthy`.

- **Desktop navigation.** Open `/proces`, then follow `Radovi`. Run `browser resize --width 1440 --height 900`, `browser goto --path /proces`, `browser click --role link --name "Radovi"`. The URL becomes `/galerija` and `nav[aria-label="Glavna navigacija"] a[aria-current="page"]` reads `Radovi`.
- **Primary CTA.** Choose the header's `Zakaži termin`. Run `browser click --role link --name "Zakaži termin"`. The URL becomes `/kontakt`.
- **Mobile menu opens.** Resize, reload, and open the menu. Run `browser resize --width 390 --height 844`, `browser goto --path /`, `browser click --role button --name "Otvori meni"`. The command prints `focus: a "Usluge"` (focus moved into the menu); the toggle's label becomes `Zatvori meni` with `aria-expanded="true"`; `#mobile-navigation` has `aria-hidden="false"` and computed `visibility: visible`.
- **Mobile menu closes on Escape.** While the menu is open, run `browser press --key Escape`. The command prints `focus: button "Otvori meni"` (focus returned to the toggle); `#mobile-navigation` is `aria-hidden="true"` and `aria-expanded="false"`.
- **Mobile menu navigates.** Reopen the menu and choose the FAQ link. Run `browser click --role button --name "Otvori meni"`, `browser click --role link --name "FAQ"`. The URL becomes `/faq` and `#mobile-navigation` is `aria-hidden="true"` again.
- **Skip link.** Follow the skip link. Run `browser resize --width 1440 --height 900`, `browser goto --path /faq`, `browser click --selector 'a[href="#main"]'`, `browser eval --js "location.hash"`. The hash is `#main` (focus lands on the document, not on `#main`).
- **Footer.** Read the footer's external links. Run `browser eval --js "Array.from(document.querySelectorAll('footer a')).map(a => a.getAttribute('href')).filter(h => h && (h.startsWith('tel:') || h.startsWith('mailto:') || h.startsWith('https://wa.me'))).join(' | ')"`. The result includes `tel:+381641220286`, `mailto:dmilinkovic9@gmail.com` and a `wa.me` link.
- **404.** Visit an unknown path. Run `browser goto --path /nema-ovde`, then `browser eval --js "document.querySelector('h1').textContent.trim()"`. The heading is `Ovaj komad nije na našem kroju.` and `Na početnu` leads to `/`.
- **Proof.** Capture the open mobile menu. Run `browser resize --width 390 --height 844`, `browser goto --path /`, `browser click --role button --name "Otvori meni"`, `browser screenshot --path .verify/evidence/navigation/menu.png`. The screenshot shows the full-screen menu with `Usluge`, `Radovi`, `Proces`, `O atelju` and `FAQ`.

## Gotchas

- The desktop nav is hidden below `lg`; at 390px only the toggle exists. Size the viewport before expecting a header link to be clickable.
- The mobile nav is always in the DOM (`invisible opacity-0`); assert `aria-hidden` or computed `visibility`, not mere presence.
- The menu toggle's label flips with state: `Otvori meni` when closed, `Zatvori meni` when open. A failed step can leave the menu open; reload before retrying.
- The mobile menu link for the FAQ page is labelled `FAQ` (not `Česta pitanja`).
- After a command disconnects, the emulated viewport resets to the desktop width, which hides the toggle and drops its focus. Assert focus from the `focus:` line printed by `click`/`press`, not from a later `eval`.
- `browser click --role link --name "Radovi"` matches the first visible link with that name; the header comes before the footer in DOM order at desktop width.
- The header hides after scrolling down past 120px and returns on scroll up; reload before a header click if a previous step scrolled.
- The 404 route returns HTTP 404 but renders the full layout, including the WhatsApp float and footer.

# Gallery

The gallery lets a visitor filter work by category, open any photo in a full-screen lightbox, zoom it, step between photos, and leave with Escape or the close button.

## Sub-features

- `gallery-filter` category buttons filter the grid and expose the active one via `aria-pressed`.
- `gallery-open` choosing a work opens a modal dialog named after that work.
- `gallery-zoom` `Detalj 2×` toggles zoom and its label flips to `Prikaži celu sliku`.
- `gallery-step` `Prethodna` and `Sledeća` move between photos within the active filter.
- `gallery-escape` `Escape` closes the zoom first, then the dialog.
- `gallery-focus-return` closing returns focus to the photo that opened the dialog.
- `gallery-arrows` `ArrowLeft`/`ArrowRight` step while not zoomed.

## How to get to it (user POV)

- Open `/galerija` from the header `Radovi` link, the home featured works, or the footer.
- Choose a category tab above the grid.
- Choose a photo to open it.
- Inside the lightbox use `Prethodna`, `Detalj 2×`, `Sledeća`, the close `×`, or the keyboard.

## Driving it with control-mia

Preconditions:

- `doctor` reports `✓ instance healthy`.
- Desktop viewport (1440×900).

- **Filter.** Open the gallery and choose `Muška odeća`. Run `browser goto --path /galerija`, `browser click --role button --name "Muška odeća"`. The button has `aria-pressed="true"`, `Sve` has `false` (check inside `[role=group][aria-label="Filtriraj radove po kategoriji"]`), and the number of `figure` elements shrinks (4 at seed data).
- **Open photo.** Choose the first photo. Run `browser click --selector 'button[aria-label^="Otvori uvećanu fotografiju"]'` then `browser wait-for --selector '[role=dialog]'`. The dialog's `aria-label` equals the clicked photo's title, and `document.body.style.overflow` is `hidden`.
- **Zoom.** Toggle zoom. Run `browser click --role button --name "Detalj 2×"`. The button's text becomes `Prikaži celu sliku` and `aria-pressed` is `true`; `browser click --role button --name "Prikaži celu sliku"` restores it.
- **Step.** Choose `Sledeća` and read the dialog label. Run `browser eval --js "document.querySelector('[role=dialog]').getAttribute('aria-label')"` before and after `browser click --role button --name "Sledeća"`; the label changes to the next photo and zoom is reset.
- **Escape closes zoom first.** Zoom, then press Escape once and twice. Run `browser click --role button --name "Detalj 2×"`, `browser press --key Escape` — dialog remains, button label is `Detalj 2×`; `browser press --key Escape` again — `document.querySelector('[role=dialog]')` is null.
- **Focus returns.** After closing, read the focused element. Run `browser eval --js "document.activeElement?.getAttribute('aria-label')"`. It starts with `Otvori uvećanu fotografiju:`. Focus is restored after the view transition settles, so read it a moment after Escape (the `press` command's own `focus:` line may still show `body`).
- **Arrows.** Open a photo, press `ArrowRight`. Run `browser press --key ArrowRight`; the dialog label changes to the next photo (while not zoomed).
- **Proof.** Capture the open lightbox with its label. Run `browser goto --path /galerija`, `browser click --selector 'button[aria-label^="Otvori uvećanu fotografiju"]'`, `browser screenshot --path .verify/evidence/gallery/lightbox.png`, `browser snapshot --path .verify/evidence/gallery/lightbox.aria.txt`. Both show a dialog named after the photo with `Prethodna`, `Detalj 2×`, `Sledeća`.

## Gotchas

- Only categories with at least three works appear as filters: at seed data that is `Sve`, `Venčanice i svečano`, and `Muška odeća`. Check `filterCategories` in `components/gallery-grid.tsx` before assuming a label exists.
- Focus returns to the opener asynchronously (after the view transition). Give the close a moment, or assert with `wait-for` on the dialog disappearing before reading `document.activeElement`.
- The lightbox renders in place of the grid, not in a portal, so `[role=dialog]` is unique; invalidate it after route changes.
- Zoom uses native scrolling inside the dialog; `ArrowLeft`/`ArrowRight` are ignored while zoomed — only Escape exits zoom.
- Photo titles come from `galleryItems` in `lib/site.ts`; assert the clicked button's `aria-label` suffix equals the dialog label rather than hardcoding titles.

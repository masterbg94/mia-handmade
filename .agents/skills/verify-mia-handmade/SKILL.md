---
name: verify-mia-handmade
description: "Drive the Mia handmade Next.js site the way a visitor does: launch a production build, open it in headless Chrome, exercise pages, forms, search, lightbox and menus, and capture evidence under .verify/evidence. Use when proving a UI change, reproducing a report, or checking a user path end to end."
---

# Verify Mia handmade

The app is a statically prerendered Next.js 16 site (7 routes, Serbian, no backend). Every user-facing behaviour is client-side: navigation, mobile menu, services explorer, FAQ search/accordion, gallery filter + lightbox, booking form with WhatsApp handoff, WhatsApp float.

The feature map is the maintained source: read `features/README.md` first, then the feature file for the path you are proving.

## Launch

Run from the repo root. The helper builds, starts `next start` on a free port, waits until the site answers, and writes its pid/port to `.verify/run/state.json`.

```bash
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs launch
```

- `launch` → `next build`, then `next start -p <free port> -H 127.0.0.1`. Ready means `GET /robots.txt` returns `200`, not just "process started". Build takes ~4s, start ~1s.
- `launch --no-build` reuses `.next` (fast path after a green build; never use it if sources changed — `doctor` catches staleness).
- `launch --port 4200` pins a port when something is already on 3000.
- App log: `.verify/run/app.log`.
- Teardown is `stop` (below). Do not start a second `npm run dev` / `npm run start` next to a launched instance: both use `.next`, and `dev` on port 3000 collides with anything else on 3000.

This app has no database, no seed data, no auth, and no env file — a fresh checkout is always in the baseline state. Each launch starts clean. If data ever becomes stateful, add a disposable data dir here before driving.

## Doctor

Read-only check to run first, and again after anything surprising (a failed drive, a stale window, a port conflict):

```bash
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs doctor
```

It reports the base URL, the served build id, and browser state. It fails (`exit 1`) when: the app pid is gone or is not a `next` process, `GET /` or `GET /robots.txt` is not 200, `.next/BUILD_ID` differs from the served build, or any source file under `app/`, `components/`, `lib/` or the config is newer than the build. On failure: `stop`, then `launch`. Never drive an instance `doctor` just rejected.

## Drive

Browser control is headless Chrome over CDP through the same helper (no Playwright/Cypress in the repo). Every `browser` command reconnects to the same tab, so page state persists between commands. Two things do not survive a disconnect: the emulated viewport is re-applied from `.verify/run/state.json` on every command (so `resize` sticks), but focus is only guaranteed inside the command that moved it — after the command disconnects, elements hidden at desktop width (like the mobile menu toggle) lose focus. That is why `click` and `press` print the resulting `focus:`.

```bash
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser open --path /
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser goto --path /faq
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser resize --width 390 --height 844
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser click --role button --name "Otvori meni"
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser click --text "Zakaži termin"
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser click --selector 'a[href="/kontakt"]'
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser fill --selector '#faq-search' --value 'tkanin'
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser press --key Escape
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser wait-for --selector '[role=dialog]'
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser eval --js "document.title"
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs browser close
```

- `--role` accepts `button`, `link`, `tab`, `dialog`; `--name` matches the accessible name (aria-label or text) exactly. Prefer it over `--text`, which matches any clickable whose text contains the string.
- `--selector` is the escape hatch for ids and aria-label prefixes (`#booking-name`, `[aria-label^="Otvori uvećanu fotografiju"]`).
- `fill` works on `<input>`, `<textarea>` and `<select>` (matches option value or label) and dispatches real `input`/`change` events, so React state updates.
- `press` supports `Escape`, `Enter`, `Tab`, `ArrowLeft/Right/Up/Down` as real key events (used for Escape-closes-overlay paths).
- `eval` returns the JS value as JSON; use it to assert rendered state, not to mutate the page.
- `wait-for --timeout N` polls for a selector (max 5000ms default) instead of sleeping.
- `click` and `press` print `— focus: <tag> "<name>"` for the element focused after the action. Use that line to prove focus return (menu Escape, dialog close); a later `eval` may read `body` because the viewport reset hides the element.
- Clicks only hit elements visible at the current viewport; if a selector matches but the element is hidden, the command fails with `matched N element(s) but none are visible`. Fix the viewport or the selector instead of forcing it.
- **Wait for state, not time.** After a click that opens a dialog, accordion or filter, follow with `wait-for` or an `eval` of the resulting state.

## Evidence

Write proofs under `.verify/evidence/<feature-id>/` — this directory survives `stop` and is the thing a reviewer reads.

- Screenshot: `browser screenshot --path .verify/evidence/faq/search.png [--full-page]`
- Accessibility tree: `browser snapshot --path .verify/evidence/faq/aria.txt`
- State assertion: pipe `browser eval` into your notes/PR body (query count, `aria-expanded`, dialog label, preview text).

Proof standards for this app:

- Exercise the visitor path (click / type / press), not `eval` that sets state or calls internals.
- Capture the action's **resulting state**, not the starting screen: open FAQ result with answers visible, lightbox open with its dialog label, error summary after a failed submit.
- Prove the side effect you can observe: filled fields reflected in `Pregled WhatsApp poruke`, `aria-expanded` flipping, `aria-pressed` on active filter, focus returning to the opener.
- A static page that merely renders is not proof of an interaction. `npm run verify` already covers head/SEO/render of every route — do not repeat that here; prove behaviour.
- WhatsApp handoff ends at the browser boundary. Headless Chrome blocks the popup, so the form shows the `Otvori WhatsApp poruku` fallback link — assert that link and the composed `wa.me` `text=` parameter; do not assert that WhatsApp opened.
- Record the feature id from `features/` and the entry point used with every artifact.

## Cleanup

```bash
node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs stop
```

`stop` kills only the pids it recorded in `.verify/run/state.json` (and verifies the app pid is a `next` process before signalling). It never kills by name, never touches ports it did not open, and never deletes `.verify/evidence/`. Run it after every failed drive attempt too, so a half-dead instance does not leak into the next run. `browser close` stops just Chrome; the app stays up for the next drive.

After `stop`, re-open one of the captured artifacts (e.g. `ls .verify/evidence/<feature-id>/`) to confirm the proof outlived the teardown.

## Helpers

`.agents/skills/verify-mia-handmade/scripts/control-mia.mjs` — executable, dependency-free (Node 22+ for global `fetch`/`WebSocket`, plus a local Chrome/Chromium; override with `CHROME_PATH`). Node 26 and `/usr/bin/google-chrome` are what this repo is verified on.

- `launch [--port N] [--no-build]`
- `doctor`
- `stop`
- `browser open [--path /] [--width 1440] [--height 900]`
- `browser goto --path /route`
- `browser resize --width 390 --height 844`
- `browser click (--selector S | --text T | --role R --name N)`
- `browser fill --selector S --value V`
- `browser press --key Escape`
- `browser wait-for --selector S [--timeout MS]`
- `browser eval --js EXPR`
- `browser snapshot --path FILE`
- `browser screenshot --path FILE [--full-page]`
- `browser close`

Runtime state lives in `.verify/run/` (gitignored), evidence in `.verify/evidence/`.

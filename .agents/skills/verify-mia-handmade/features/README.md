# Mia handmade verification map

This directory is the maintained source for verifying the user-facing behavior of the Mia handmade site. Read this index before driving the app, then use the matching feature file as the recipe.

All feature files use the same helper: `node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs` (referred to below as `control-mia`). Its subcommands are documented in `../SKILL.md`.

## Baseline preconditions

- Launch from the repo root with `node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs launch`. It builds and serves on a free port; the base URL is in `.verify/run/state.json`.
- Run `node .agents/skills/verify-mia-handmade/scripts/control-mia.mjs doctor` before the first drive and after any failed drive; it must report `✓ instance healthy`.
- The app is statically prerendered with no database, seed data, auth, or env file. Every launch starts in the baseline state; reloading a route resets client state.
- Never drive an instance that `doctor` rejected, and never start `npm run dev` or `npm run start` on port 3000 while this instance runs — both share `.next`.
- `npm run verify` covers build, rendered metadata, sitemap and 404; it does not exercise interactions. Use this map for behaviour.

## Driving conventions

- Start every recipe at the path named in the feature file (use `browser goto --path ...`), fresh from a reload.
- Prefer `--role`/`--name` over `--text` over `--selector`, and prefer ids/labels over DOM position.
- Treat every command in a recipe as literal; copy flags and quoted names unchanged.
- Wait for observable state (`wait-for` or `eval` of the resulting state) after any click that opens or filters something — never rely on a fixed sleep.
- Desktop viewport is the default (1440×900). Recipes that need mobile call `browser resize --width 390 --height 844` first; reset with `browser resize --width 1440 --height 900` afterwards.
- `eval` is for reading state and asserting. Do not use it to set state a visitor cannot set.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- UI proof includes a screenshot and/or aria snapshot (`browser snapshot --path ...`) saved under `.verify/evidence/<feature-id>/` with the app identity visible.
- Interaction proof names the state that changed (`aria-expanded`, `aria-pressed`, `<details open>`, dialog `aria-label`, preview text).
- Record the feature id and entry point used with every artifact.
- Report an unreachable path with the attempted command and the unmet precondition. Never report a skipped entry point as verified through a different path.
- WhatsApp is a browser boundary: the handoff ends at the generated `wa.me` link, not at WhatsApp itself.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with control-mia` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map. Name only user paths, stable handles, required state, commands, and observable proof.

## Features

- [Home page](./home.md) covers hero calls to action, the services explorer, featured works, and the FAQ teaser.
- [Navigation and routes](./navigation.md) covers header links, the mobile menu, skip link, footer, and the 404 page.
- [FAQ search](./faq.md) covers filtering by question and answer, diacritic-insensitive matching, opening all matches, the empty state, and accordion toggling.
- [Gallery](./gallery.md) covers category filters, the photo lightbox, zoom, prev/next, Escape, and focus return.
- [Booking form](./booking.md) covers required-field validation, the WhatsApp message preview, copy, and the WhatsApp handoff.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Agent skills

### Issue tracker

Issues live in GitHub Issues for `masterbg94/mia-handmade`. See `docs/agents/issue-tracker.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/`. See `docs/agents/domain.md`.

## Project rules

Always-on rules for this repo, applied automatically to matching files by `.github/instructions/*.instructions.md`. Read the corresponding file before changing that area — and read the source document it points at.

### Design — „Kreda i sukno"

- `DESIGN.md` is the source of truth (YAML frontmatter tokens are normative). Read it before any UI change.
- `.github/instructions/design-ui.instructions.md` — token vocabulary, banned patterns (raw hex, Tailwind palette colours, rounded-lg/pill, shadows, gradients, font-light), typography, layout rhythm, components, motion, accessibility, copy.
- Tools: `impeccable` skill for design work/audit (`document` when `DESIGN.md` drifts); `ui-ux-pro-max` for palette/type/pattern research.

### TypeScript & React

- `.github/instructions/typescript.instructions.md` — no `any`, `as` only at platform boundaries, derived types, unions over optional bags, Next 16 docs check (`node_modules/next/dist/docs/`), framing for `"use client"`, and the review checklist for changed code.
- Skills: `typescript-best-practices`, `principle-type-system-discipline`.
- Verify with `npm run verify` — the one command that chains `tsc --noEmit` → `eslint` → `next build` → serve on a free port → route/SEO checks, and cleans up the server. `npm run verify -- --no-build` reuses the existing build. Never `npm run start` on a stale `.next` or while `dev` holds port 3000.
- For interactive behaviour, use the `verify-mia-handmade` skill (`.agents/skills/verify-mia-handmade/SKILL.md`): it drives the built site in headless Chrome via `scripts/control-mia.mjs` and writes proof to `.verify/evidence/<feature-id>/`. Feature recipes live in its `features/` map.

### SEO

- `docs/seo.md` — facts, URL map, per-route metadata policy, JSON-LD graph, sitemap/robots, open tasks.
- `.github/instructions/seo.instructions.md` — rules auto-applied to `app/**` files.
- Skill `.agents/skills/seo/SKILL.md` — use it when adding/renaming a route, changing copy, or when an SEO audit/fix/optimization is asked for.

### AEO / GEO

- `docs/aeo.md` — per-route JSON-LD graph, `llms.txt` / Markdown endpoints, AI crawler policy, answer-ready content rules.
- `.github/instructions/aeo.instructions.md` — rules auto-applied to `app/**`, `components/**`, `lib/**`, `scripts/verify.mjs`, and `docs/aeo.md`.
- Skill `.agents/skills/aeo/SKILL.md` — use it when adding/changing a route, copy, JSON-LD, or when an AEO/GEO or AI-search visibility audit is asked for.

### Other docs

- `PRODUCT.md` — product context and users; `docs/content-todo.md` — facts still awaiting owner confirmation (never fill them with invented text); `docs/design-plan.md` — design change history.
- `docs/build-verify.md` — how `sitemap.xml` is generated, what the build contains, what `npm run verify` checks, and the domain rule (`https://mia-handmade.rs`). Read it before changing routes, sitemap, robots, or verify.

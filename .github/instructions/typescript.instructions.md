---
description: "TypeScript and React rules for Mia handmade. Apply when creating, editing, or reviewing any .ts/.tsx file; includes the review checklist for changed code."
applyTo: "**/*.ts,**/*.tsx"
---

# TypeScript & React — Mia handmade

Base rules: `.agents/skills/typescript-best-practices/SKILL.md` and the `principle-type-system-discipline` skill. This file binds them to this repo and to the review pass.

## Type rules

- **No `any`.** External or untyped data is `unknown`, narrowed by a guard or a parser before use.
- **No `as` on domain data.** `as const` is fine. Casts on DOM/platform objects are tolerated only at the boundary, as the repo already does (`gallery-grid.tsx` declares a minimal `ViewTransitionDocument` interface instead of casting `any`). If you need a cast, declare the narrow interface or write an `isX` guard that actually verifies.
- **Derive before declare:** `Pick`/`Omit`/`Parameters`/`ReturnType`/`Awaited`/`typeof`/`keyof` before a fresh interface. Types that describe content live next to the data in `lib/site.ts`; page/component props are inferred from them.
- **Model variants as unions, not optional bags.** Follow `ServiceSlug` / `ServiceSketch` in `lib/site.ts`: `as const` arrays, literal unions, `satisfies` for validating literal records. No `enum`.
- **Exhaustiveness:** when switching on a union, close with `const _exhaustive: never = value` in a default branch (or a `never`-returning helper) so a new variant fails the build.
- **Unknown data is parsed at the boundary.** Anything crossing in (form payloads, search params, `JSON.parse`, `localStorage`, `fetch`) gets parsed into a typed value once; inside the app the types are trusted. Don't scatter `Number(...) || 0` coercions — parse once. (Existing `Number(dataset.step)` is the pattern to avoid repeating.)
- **`!` is an invariant, not a shortcut.** `getService` uses `!` because callers only pass known slugs; if you add a caller that accepts arbitrary input, widen the return to `Service | undefined` and handle it.
- **Imports:** `import type { … }` for type-only imports; `@/` alias for app code; no default imports from internal modules that use named exports.
- **No `console.log`** in shipped code. No commented-out code left behind.

## React & Next.js

- Server Components are the default. `"use client"` only when the file genuinely needs state, effects, or event handlers — and push it down to the smallest component (as `FaqSearch`, `BookingForm`, `GalleryGrid` do), not up to the page.
- **Next 16 APIs differ from training data.** Before touching routing, metadata, caching, `generateMetadata`, `PageProps`/`LayoutProps`, or route handlers, read the bundled docs under `node_modules/next/dist/docs/`. Use the generated `PageProps<"/route">` / `LayoutProps<"/route">` types instead of hand-written `{ params: { … } }` shapes.
- Static content comes from `lib/site.ts` and statically generated routes; don't fetch it at runtime.
- `dangerouslySetInnerHTML` is only for JSON-LD, and must keep the `<` → `\u003c` escape (see `app/layout.tsx`). Never inject user-facing text through it.
- Effects: clean up listeners, timers, observers, GSAP instances, and `requestAnimationFrame` loops in the returned cleanup. No `window`/`document` access during render. Every animated client component must bail out under `prefers-reduced-motion: reduce`.
- Lists need stable `key` (use the domain id, not the index). Controlled inputs need `name`, `id`, and a label.
- Don't mark an image `loading="eager"`/`priority` unless it is the first-screen hero.

## Review checklist — run over the changed diff

1. **Types:** new `any`/`as`/`!`/`@ts-ignore`/`eslint-disable`? Each needs a justification or a guard instead.
2. **Bounds:** array/`find` results that can be `undefined` — is the empty case handled, or is the invariant actually proven?
3. **Async & effects:** missing cleanup, stale closure, missing dependency, state set after unmount, unhandled promise rejection.
4. **Client boundary:** is `"use client"` minimal? Did a server-only import (fs, secrets, server action) leak into a client file?
5. **Next 16 correctness:** metadata shape, route types, cache/`revalidate` semantics checked against `node_modules/next/dist/docs/`.
6. **Accessibility of state:** `aria-*` on interactive state, keyboard handler on custom controls, labelled inputs.
7. **Dead code:** unused imports/props/branches left by the edit; leftover `console.*`; commented-out blocks.
8. **Consistency:** does a sibling file already solve this? Reuse it instead of a parallel helper.
9. **Commands:** run `npm run verify` before declaring done. It chains `tsc --noEmit` → `eslint` → `next build` → serve on a free port → route/SEO checks, and exits non-zero on the first failure. `npm run verify -- --no-build` reuses the existing `.next` for a fast re-check. Never run `npm run start` against a stale `.next`, and never while `npm run dev` holds port 3000 — `next start` does not rebuild and both share `.next`. Report failures — don't declare done on a red check.

## Existing suppressions

Do not grow the set. If you remove one, verify the reason is gone first; if you add one, the PR body says why (and it should come with a comment on the line unless it is self-evident from the rule name).

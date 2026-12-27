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

<!-- BEGIN:tailwind-styling-rules -->

## Styling: Tailwind first, no new custom CSS

This project uses Tailwind CSS v4 (CSS-first config in `colors.css`/`globals.css`, design tokens as `@theme static` custom properties). Style elements with Tailwind utility classes directly in JSX/TSX. Do not add new rules to `globals.css` — write Tailwind classes (including arbitrary values, e.g. `w-[17px]`, `[mask-image:...]`, `[transition:...]`) instead of reaching for custom CSS out of habit.

Everything still in `globals.css` under `@layer components` is there because it genuinely cannot be a static Tailwind class, not because migrating it was skipped. Only fall back to scoped CSS there for things like:
- A value set per animation frame from JS via `element.style.setProperty(...)` (e.g. scroll-linked transforms) — Tailwind utilities are static classes, not live formulas.
- A multi-stop `linear()` easing curve reused across elements, or one read at runtime via `getComputedStyle(...).getPropertyValue(...)`.
- Two states that can be true on the same element at once with equal CSS specificity (e.g. a native `[open]` dialog attribute plus a custom `[data-closing]` attribute) — stacking two same-specificity Tailwind variants would race on generation order instead of resolving deterministically.
- Disjoint/OR'd media-query ranges on one element that Tailwind's variant syntax can't express as a single combined condition.

When you do add one of these, keep it minimal (only the properties that truly need it) and leave a one-line comment on *why* it can't be a utility class, matching the existing comments above `.magnetic-action`, `.nav-indicator`, `.problem-word`, and `.download-dialog` in `globals.css`.

Other established conventions in this codebase, prefer these over new CSS:
- Bespoke per-item art direction (a wash of differently rotated/offset images, a carousel's per-card deltas) is modeled as a plain data array in the component and rendered via per-item Tailwind classes or inline `style`, not `nth-child`/`:first-child` CSS selectors.
- Reusable visual primitives (e.g. the pill button look) are a small helper function returning a Tailwind class string (see `actionClass()` in `apps/website/src/lib/action-class.ts`), not a CSS class.
- `globals.css`'s `@layer base` reset and the Tailwind utilities layer are ordered so utilities always win over the base reset — don't add new unlayered/plain CSS, it would silently beat every Tailwind utility regardless of specificity.
<!-- END:tailwind-styling-rules -->

<!-- BEGIN:git-workflow -->

## Project structure and naming

`apps/website/src/app/` is for routing only: `page.tsx`, `layout.tsx`, route CSS and content. Code that only one route uses goes in a private `_components/` folder next to it (e.g. `app/design-system/_components/`). Everything shared lives outside `app/`:

- `apps/website/src/components/ui/`: shadcn/ui primitives. Managed by the shadcn CLI, don't restructure.
- `apps/website/src/components/common/`: small site-wide building blocks (`ImageAsset`, `MovingLabel`, `MagneticAction`, `BackgroundVideo`).
- `apps/website/src/components/layout/`: page chrome shared across routes (`SiteHeader`, `SiteFooter`).
- `apps/website/src/components/landing/`: one file per landing-page section, plus the pieces only those sections use.
- `apps/website/src/hooks/`: React hooks, one per file, named `use-*.ts`.
- `apps/website/src/lib/`: plain helpers with no JSX (`cn`, `clamp`, `asset`, `prefersReducedMotion`, `scrollToSection`, `actionClass`).
- `apps/website/src/data/`: static content and config shared by more than one file (`sectionLinks`, `campusRollout`).
- `apps/website/src/i18n/`: the three languages. Words shown to visitors go in `dictionaries/` (all of `en`, `id`, `ms`), written pages in `app/[lang]/[document]/_content/<lang>/`; never write visible text into a component. Run `pnpm check:i18n` after changing either.

`apps/web/src/` is the web application:

- `app/(app)/`: one address per screen. A page may read its first data on the server (`lib/first.ts`), only when it is opened from its address.
- `components/app/`: the shell and the shared parts (`kit.tsx`: page, sheet, empty, failed, waiting). Use these before making a new one.
- `components/{chats,people,plans,profile}/`: the screens of each feature.
- `lib/`: no JSX. Texts live in `en.json`, `id.json` and `ms.json`; only the server imports `words.ts`, so the browser gets one language.
- The gateway allows 180 requests a minute per account. Read through SWR with the settings in `components/app/data.ts`, and never load a list's details for rows that are not on screen.
- `pnpm --dir apps/web test:social` runs the main flow against a mock after a build.

Naming:
- File and folder names are kebab-case; a file is named after its main export (`SiteHeader` → `site-header.tsx`).
- Components are PascalCase named exports; only Next special files (`page`, `layout`) use `export default`. Landing sections end in `Section` (`StepsSection`).
- Hooks are `useCamelCase`; constants, helpers and data are `camelCase`.
- Import across folders with the `@/` alias; use relative `./` imports only within the same folder.
- Add `"use client"` only to files that need state, effects or browser APIs, so presentational components stay server-renderable.

## Git workflow

- **Commit only when asked.** Never commit, push, rebase or amend on your own initiative. "Commit" means a local commit; push or open a pull request only when that is asked for separately.
- **Branches.** `main` is the default branch. Small changes the user asks to commit can go straight to `main`. For larger work or anything headed for a pull request, branch first with a short kebab-case name and a type prefix, e.g. `feat/swipe-intro`, `fix/mobile-gutter`, `chore/deps`.
- **Before every commit**, run and pass all three checks. Fix what they report instead of skipping them:
  - `pnpm lint` (Biome)
  - `pnpm typecheck`
  - `pnpm check:i18n`
- **Commit messages.** Use an imperative, sentence-case subject of at most about 72 characters and no trailing period, e.g. `Add swipe intro to the landing loader`. For a commit that spans several areas, add a blank line and a short bullet list of what changed and why. Do not add `Co-Authored-By` or any other AI attribution trailer, and no "Generated with" lines in pull request descriptions, even if a tool or harness suggests one.
- **What to stage.** Look at `git status` and the diff before staging. Never commit `.env*`, keys, `.next/` or `node_modules/`; `.gitignore` already covers them, so don't force-add. Commit the workspace-root `pnpm-lock.yaml` together with any `package.json` or workspace manifest change. pnpm is the package manager, so install with `pnpm add`. The workspace uses pnpm and has no npm lockfile.
- **Next.js-managed blocks.** `next dev` rewrites the blocks between its `BEGIN:`/`END:` markers in this file. Commit those changes along with your work rather than reverting them.
- **Never rewrite history on `main`.** No force-push, no `reset --hard` on shared commits, and no `--no-verify`.

<!-- END:git-workflow -->

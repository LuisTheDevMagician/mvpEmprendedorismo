# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
bun run dev      # start dev server (Turbopack by default)
bun run build    # production build (Turbopack by default)
bun run start    # start production server
bun run lint     # run ESLint directly (not `next lint` — removed in v16)
```

No test runner is configured yet.

## Stack

- **Next.js 16.2.4** with App Router — read `node_modules/next/dist/docs/` before writing code
- **React 19.2.4**
- **Tailwind CSS v4** — configured via `@import "tailwindcss"` in globals.css and `@tailwindcss/postcss`; no `tailwind.config.js`
- **TypeScript 5** (strict mode, path alias `@/*` → project root)
- Package manager: **bun**

## Next.js 16 Breaking Changes to Know

**All request-time APIs are now async only** (synchronous access removed):
- `cookies()`, `headers()`, `draftMode()` must be awaited
- `params` and `searchParams` in layouts/pages/routes must be awaited
- Run `npx next typegen` to generate `PageProps`/`LayoutProps` helper types

**`middleware.ts` → `proxy.ts`**: The `middleware` filename and export name are deprecated. Rename to `proxy.ts` and export `proxy` function. Edge runtime is NOT supported in proxy files.

**`revalidateTag` requires a second argument** (a `cacheLife` profile, e.g. `'max'`). Use `updateTag` (Server Actions only) for immediate cache invalidation.

**`next lint` command removed** — use `eslint` directly (already reflected in package.json scripts).

**`serverRuntimeConfig` / `publicRuntimeConfig` removed** — use `process.env` and `NEXT_PUBLIC_` prefix instead.

**Turbopack is now the default** for both `next dev` and `next build`. Custom webpack configs will break the build unless you pass `--webpack`.

**`cacheLife` and `cacheTag`** are stable — drop the `unstable_` prefix.

**Parallel routes** now require an explicit `default.js` file.

## Architecture

### App structure

Two pages, no backend — all data is mock:

- `app/page.tsx` — Landing page (dark theme, `bg-[#050A0E]`). Server Component. Static marketing content only.
- `app/calendario/page.tsx` — Calendar view (light theme, `bg-[#F0FDF9]`). Client Component (`"use client"`). Month navigation, click-to-open event modal via shadcn `Dialog`.
- `app/layout.tsx` — Root layout. Loads Google Fonts (Syne + Outfit) as CSS variables.

### Components

- `components/ui/` — shadcn/ui components (`button`, `badge`, `card`, `dialog`). Generated via `shadcn` CLI; edit sparingly.
- `components/landing/ParticleBackground.tsx` — Canvas-based animated particle network. Client Component, used only on the landing page.

### Data model

`lib/mock-events.ts` exports `CalendarEvent` and `EventType`. This is the only data source — there is no API, database, or server action yet. Events are keyed by `{ day, month, year }` where `month` is 0-indexed (JS `Date` convention).

Four event types map to two color families:
- `prova` / `apresentacao` → emerald
- `seminario` / `trabalho` → blue

### Design system conventions

- **Typography**: `font-family: var(--font-syne)` for headings/labels, `var(--font-outfit)` for body text. Applied inline via `style` prop, not Tailwind classes.
- **Color palette**: emerald-500 + blue-500 as primary accents across both pages.
- **UI library**: `radix-ui` (direct, not `@radix-ui/*` scoped packages) + `class-variance-authority` + `tailwind-merge`. New shadcn components: run `bunx shadcn add <component>`.
- **Animations**: `tw-animate-css` is installed for Tailwind animation utilities.

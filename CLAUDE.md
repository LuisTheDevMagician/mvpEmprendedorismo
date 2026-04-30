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

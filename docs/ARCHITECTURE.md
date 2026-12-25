# Architecture

<!-- How the code is organized and why. Claude updates it in the same PR as the code. Describe the present, replace what is no longer true. -->

## Overview

Next.js 16 (App Router, TypeScript) app deployed on Vercel: `main` is production, `debug` and pull requests get preview deployments.

There is one route, `/`, prerendered as static HTML. It stacks the six blocks of `docs/DESIGN.md`. Block 3, the Windows 11 stage, is still an empty section that reserves the size of the desktop frame. The ≤ 760 px layout is not built yet.

## Folders

- `app/`: the App Router. `layout.tsx` holds the `<html>` shell, the fonts and the page metadata, `page.tsx` is the `/` route and only lists the blocks in order. `globals.css` holds the design tokens, the element defaults and `.wrap`, the page container.
- `components/`: one file per block (`nav`, `hero`, `stage`, `states`, `trust`, then `closing` and `footer` for block 6), each with its own CSS Module. `actions` and `status-icons` are shared.
- `lib/links.ts`: every external URL of the site.
- Tests sit next to the file they cover, as `*.test.ts(x)`. Next.js does not turn them into routes.
- Config at the root: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`.

## Data & external services

None. No API routes, no database, no third-party scripts and no environment variables, which is why there is no `.env.example`.

## Technical decisions & why

- **Node 22** is set twice: `.nvmrc` for local work and CI, `engines.node` in `package.json` for Vercel. Change both together.
- **Vitest + Testing Library + jsdom** for tests, the setup the Next.js docs recommend. `npm test` is `vitest run`, so it exits. `@vitejs/plugin-react` is left out: Vitest compiles the JSX without it.
- **`@/` points to the repo root.** It is declared once, in `tsconfig.json`; Vitest reads it from there (`resolve.tsconfigPaths`).
- **CSS Modules and CSS variables**, no styling library. A color used in several places is a variable in `globals.css`; a value used once stays in its module.
- **Fonts come from `next/font/google`**, which downloads them at build time and serves them from our own domain. `adjustFontFallback` is off so the font stacks are exactly those of `docs/DESIGN.md`.
- **Tests repeat the copy and URLs** instead of importing them, so an accidental change to either one fails.
- **No `typecheck` script**: `npm run build` already type-checks the project, tests included.
- **No `AGENTS.md`**: `next dev` writes one by default, but agent instructions belong in `CLAUDE.md`. `agentRules` and `experimental.agentUpgrade` are off in `next.config.ts`. This also turns off the Next.js CLI's security upgrade reminders.

## Pitfalls

- The Next.js docs for the installed version are in `node_modules/next/dist/docs/`. Use them rather than memory.
- `npm install` prints `ERESOLVE overriding peer dependency` warnings: three plugins inside `eslint-config-next` do not list ESLint 10 yet. ESLint 10 is what the official Next.js template uses, and the rules run. Do not add `--force` or `--legacy-peer-deps`.
- Keep TypeScript below 6.1: `eslint-config-next` 16.5 does not support newer versions.
- jsdom 31 needs Node 22.22.2 or later within Node 22.
- `npm run build` needs network access to Google Fonts.
- `next/font/google` only works inside the Next.js compiler. A test that imports `app/layout.tsx` must mock it, as `app/layout.test.tsx` does.
- At 1440×900 the stage frame ends 2 px above the fold. Any extra height in the nav or hero pushes it below, which `docs/DESIGN.md` forbids.
- Vitest cannot render `async` Server Components. Keep components synchronous if they need a unit test.

# Architecture

<!-- How the code is organized and why. Claude updates it in the same PR as the code. Describe the present, replace what is no longer true. -->

## Overview

Next.js 16 (App Router, TypeScript) app deployed on Vercel: `main` is production, `debug` and pull requests get preview deployments.

There is one route, `/`, prerendered as static HTML. It stacks the six blocks of `docs/DESIGN.md`. Block 3, the Windows 11 stage, is the only interactive part and the only Client Component; its content is a fixed mock, not live data. The ≤ 760 px layout is not built yet: below that width the stage is the whole desktop, scaled down.

## Folders

- `app/`: the App Router. `layout.tsx` holds the `<html>` shell, the fonts and the page metadata, `page.tsx` is the `/` route and only lists the blocks in order. `globals.css` holds the design tokens, the element defaults and `.wrap`, the page container.
- `components/`: one file per block (`nav`, `hero`, `stage`, `states`, `trust`, then `closing` and `footer` for block 6), each with its own CSS Module. `actions` and `status-icons` are shared.
  - `stage` holds the state, the hover timers, the frame and the control strip. It renders `taskbar`, `pill` and `panel`, which only draw what they are given. `scene-counts` is what the pill and the panel header both show for a scene.
- `lib/links.ts`: every external URL of the site.
- `lib/stage-state.ts`: the scenes, the state of the stage, and how `?view=` and `?scene=` map to it.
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
- **The stage reads the query string in the browser**, with `useSyncExternalStore`, so `/` stays static. The HTML always holds the default state (panel open, Needs you), which can show for a moment before `?view=` or `?scene=` applies on a slow connection. Avoiding that needs an inline script that repeats the parsing and the scenes, which is not worth it for a preview link.
- **`data-open` and `data-scene` on the dock drive the look** of the pill and the panel. Their CSS Modules select on these attributes instead of receiving more props.
- **The pill and the panel are both always in the DOM**, so they can fade. The hidden one is `inert`, which keeps it out of the Tab order. Clicking the pill or Unpin makes that button inert, so the code moves focus to the other one.
- **A click anywhere in an unpinned panel pins it.** After 60 ms of hovering the panel covers the pill, so most mouse clicks meant for the pill land on the panel.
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
- The desktop is authored at 1040×598 px and scaled to the frame, so a size in `taskbar`, `pill` or `panel` is about 17% smaller on screen at full width.
- The stage scale is declared twice in `stage.module.css`. The first line is the fallback for browsers that cannot divide two CSS lengths; without it they would cut the pill and the panel off.
- The frame is positioned and has a large shadow, so it paints over any unpositioned text that follows it. That is why the control strip is `position: relative`.
- Vitest cannot render `async` Server Components. Keep components synchronous if they need a unit test.

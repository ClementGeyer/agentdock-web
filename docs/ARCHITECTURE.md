# Architecture

<!-- How the code is organized and why. Update affected sections when technical decisions change. Describe the present, replace what is no longer true. -->

## Overview

Next.js 16 (App Router, TypeScript) app deployed on Vercel: `main` is production, `debug` and pull requests get preview deployments.

There is one route, `/`, prerendered as static HTML. It stacks the six blocks of `docs/DESIGN.md`, plus the Support / Tip section between the closing CTA and the footer. Block 3, the Windows 11 stage, is the only interactive part; its content is a fixed mock, not live data. The only other Client Component is `actions`, which picks the primary download from the visitor's OS. There is one breakpoint, 760 px; at that width and below there is no desktop, and the stage only holds the pill or the panel.

## Folders

- `app/`: the App Router. `layout.tsx` holds the `<html>` shell, the fonts, the page metadata, the Revlog script and the two Vercel components, `page.tsx` is the `/` route and only lists the blocks in order. `globals.css` holds the design tokens, the element defaults and `.wrap`, the container of every block. `icon.svg` (favicon), `favicon.ico` (the same logo, for clients that only request `/favicon.ico`), `apple-icon.png` and `opengraph-image.png` with its `.alt.txt` are Next.js file conventions: Next.js writes their tags in the `<head>`, so `metadata` does not list them.
- `components/`: one file per block (`nav`, `hero`, `stage`, `states`, `trust`, then `closing` and `footer` for block 6, with `support`, the Support / Tip section, between those two), each with its own CSS Module. `actions` and `status-icons` are shared.
  - `actions` is the Mac and Windows download buttons and the source link, used by `hero` and `closing`. The same file has `MacNote`, the "Open Anyway" note that both show under the buttons. The `Sponsor` link of the hero is in `hero`, not in `actions`, because the closing CTA must not have it.
  - `stage` holds the state, the preview toolbar and the frame. It renders `taskbar`, `pill` and `panel`, which only draw what they are given. `scene-counts` is what the pill and the panel header both show for a scene; the rows of the two repos are in `panel`.
- `assets/brand/`: the master files of the logo, Option A (Docking Aperture, Amber). Do not edit them, and do not link to them: they are not served. See "Brand assets".
- `public/`: files served as they are. Only `agentdock-mark.svg`, the logo of the nav.
- `lib/links.ts`: every external URL of the site, and the `mailto:` of the Feedback links.
- `lib/stage-state.ts`: the scenes, the state of the stage, and how `?view=` and `?scene=` map to it.
- Tests sit next to the file they cover, as `*.test.ts(x)`. Next.js does not turn them into routes.
- Config at the root: `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `vitest.config.mts`.

## Brand assets

Every logo on the site comes from `assets/brand/`. When a master changes, remake its copies:

| File | Made from | How |
| --- | --- | --- |
| `app/icon.svg`, `public/agentdock-mark.svg` | `agentdock-favicon.svg` | exact copies; `app/brand.test.ts` fails if they differ |
| `app/favicon.ico` | `agentdock-favicon.svg` | the SVG drawn at 16, 32 and 48 px (with `sharp`, which Next.js installs), each saved as a transparent PNG inside one `.ico` |
| `app/apple-icon.png` | `agentdock-icon-1024.png` | resized to 180×180 and flattened on `#050507`, because iOS does not support transparency there. The logo touches the edges: iOS rounds the corners itself |
| `app/opengraph-image.png` | `agentdock-icon-1024.png` | 1200×630 screenshot of a small HTML page: the page background, the logo at 200 px, then `agentdock` and the headline in Inter. Its words are those of the page title, so remake it and its `.alt.txt` if the title changes |

## Data & external services

No API routes, no database, and no environment variables, so there is no `.env.example`. The first variable to be added must bring it back.

There are two external services, both loaded by `app/layout.tsx`: Revlog and Vercel.

Revlog counts the visits. The layout loads its standard snippet, `https://revlog-rho.vercel.app/t.js`, with the public product id in `data-product`. Revlog owns that script and can change it without a deployment here. As of 28 December 2026 it does this:

- On page load, it posts a `visit` to `https://revlog-rho.vercel.app/api/track`, with the page URL without its query string, the referrer and the UTM tags.
- It keeps a random visitor id in `localStorage`, under `revlog-visitor`. It sets no cookies and collects no personal data.
- It can also count clicks, but only on elements with a `data-revlog-event` attribute. No element has one: `BRIEF.md` drops click tracking.

Vercel gets the page views from `<Analytics />` (Web Analytics) and the Web Vitals from `<SpeedInsights />` (Speed Insights). The site sends no custom event.

- Each component adds its script in the browser, after hydration. On Vercel the scripts and the data go through our own domain, under `/_vercel/insights/` and `/_vercel/speed-insights/` or under a path Vercel generates at build time.
- Both products must be enabled in the Vercel dashboard, and the site deployed again after that. Until then the scripts are not found: the console says so and the page is not affected.
- The `NEXT_PUBLIC_VERCEL_OBSERVABILITY_*` variables the packages read are set by Vercel itself. There is nothing to configure.
- Vercel says that Web Analytics uses no third-party cookies and identifies a visitor by a hash of the request, dropped after 24 hours, and that Speed Insights is not tied to a visitor's identity or IP address.

## Technical decisions & why

- **Node 22** is set twice: `.nvmrc` for local work and CI, `engines.node` in `package.json` for Vercel. Change both together.
- **Vitest + Testing Library + jsdom** for tests, the setup the Next.js docs recommend. `npm test` is `vitest run`, so it exits. `@vitejs/plugin-react` is left out: Vitest compiles the JSX without it.
- **`@/` points to the repo root.** It is declared once, in `tsconfig.json`; Vitest reads it from there (`resolve.tsconfigPaths`).
- **CSS Modules and CSS variables**, no styling library. A color used in several places is a variable in `globals.css`; a value used once stays in its module.
- **The mobile layout is CSS only.** A module that needs mobile rules ends with one `@media (max-width: 760px)` block, and `globals.css` has the one for `.wrap`. The width is repeated because a media query cannot read a CSS variable. The markup is the same at every width: what only exists on one side, such as the taskbar or the marks and dots of the scene buttons, is hidden with `display: none` on the other.
- **Fonts come from `next/font/google`**, which downloads them at build time and serves them from our own domain. `adjustFontFallback` is off so the font stacks are exactly those of `docs/DESIGN.md`. JetBrains Mono, which `docs/DESIGN.md` reserves for inline code, is not loaded and `code` has no style, because no visible copy uses it.
- **The stage reads the query string in the browser**, with `useSyncExternalStore`, so `/` stays static. The HTML always holds the default state (panel open, Needs you), which can show for a moment before `?view=` or `?scene=` applies on a slow connection. Avoiding that needs an inline script that repeats the parsing and the scenes, which is not worth it for a preview link.
- **The visitor's OS is read in the browser**, with `useSyncExternalStore` too, so the HTML is the same for everyone. It has Windows as the primary download, which is also the choice for any OS that is not macOS. On a Mac, `data-primary` moves to the other button when React hydrates. The CSS under `data-primary` only changes colors, so nothing moves.
- **Both downloads link to `/releases/latest`**, not to a file: the asset names contain the version, so a direct link would break at the next release.
- **The macOS note is shown on every OS**, because everyone sees the Mac download. It also keeps the layout the same for all.
- **`data-open` and `data-scene` on the dock hold its state**, as `docs/DESIGN.md` asks. The CSS Modules of the pill and the panel select on `data-open` to fade; `data-scene` has no style of its own.
- **The pill and the panel are both always in the DOM**, so they can fade. The hidden one is `inert`, which keeps it out of the Tab order. A click on either one makes it inert, so the code moves focus to the other: to Unpin in the panel, or to the pill.
- **The dock only reacts to clicks, not to hovering.** The open panel covers the pill, so if hovering opened it, the click meant for the pill would land on the panel and close it.
- **The whole panel is clickable and closes on click.** Unpin has no handler of its own: its click bubbles to the panel, which gives the keyboard a way to close it. Settings is decorative and stops its click.
- **The demo says what the V1 app shows, even where `docs/DESIGN.md` differs**: `into main`, no effort for Codex, and the time since the last work on the band of each repo. In the app that time counts from the start of a run under way, so each one is the time of the row below it, in whole minutes.
- **The asleep scene is not in the stage.** Nothing can select it, so its pill and panel were removed; `AsleepIcon` is only used by the states row.
- **`Show pill` / `Show panel` is a button of its own**, next to `Expanded` and `Pill`, and CSS shows either the pair or the single one. `docs/DESIGN.md` describes the prototype's way: relabel the pair with `::after` and hide the one that matches the view. That would hide the button just pressed, which loses the keyboard focus, and `::after` would add to its accessible name.
- **The scene buttons have an `aria-label`**, so the third one is named "In review" at every width although it reads `Review` on mobile.
- **The marks of the preview toolbar are the status icons, cropped** (`cropped` in `status-icons`), so the drawings exist once.
- **The nav logo is a plain `<img>`**, not `next/image`, which serves an SVG as it is and would only add about 5 kB of JavaScript.
- **X has no image of its own.** Without a `twitter-image`, Next.js reuses the Open Graph image and sets the `summary_large_image` card.
- **`metadataBase` is `https://getagentdock.app`**, the production domain, and the canonical address is `/`. A preview has the same canonical, but Next.js still builds the address of its social image from the preview URL.
- **`openGraph` only has the type and the URL.** Next.js copies the title and the description into it, and adds `app/opengraph-image.png`.
- **Tests repeat the copy and URLs** instead of importing them, so an accidental change to either one fails.
- **The security headers are set in `next.config.ts`**, on every path, and `X-Powered-By` is off. `X-Frame-Options: DENY` means no site can show this one in an iframe, ours included. There is no Content Security Policy.
- **The Revlog script is the snippet every Revlog user installs**, written directly in the layout with no helper and no variables, because this site is also a test of that installation. `afterInteractive` runs it after hydration, so it does not delay the page.
- **The Vercel components come from the `/next` entry points** of their packages, which read the route from the App Router. They wrap themselves in `Suspense`, so `/` stays static.
- **`npm run typecheck` runs `next typegen` first**, so it works on a fresh checkout, where `next-env.d.ts` and the route types do not exist yet. CI runs it before the build, which checks the types again.
- **Agent instructions**: we maintain [AGENTS.md](../AGENTS.md) by hand. Claude imports it through `CLAUDE.md`. `agentRules` and `experimental.agentUpgrade` are off in `next.config.ts`. This also turns off the Next.js CLI's security upgrade reminders.

## Pitfalls

- The Next.js docs for the installed version are in `node_modules/next/dist/docs/`. Use them rather than memory.
- `npm install` prints `ERESOLVE overriding peer dependency` warnings: three plugins inside `eslint-config-next` do not list ESLint 10 yet. ESLint 10 is what the official Next.js template uses, and the rules run. Do not add `--force` or `--legacy-peer-deps`.
- Keep TypeScript below 6.1: `eslint-config-next` 16.5 does not support newer versions.
- jsdom 31 needs Node 22.22.2 or later within Node 22.
- `npm run build` needs network access to Google Fonts.
- `next/font/google` only works inside the Next.js compiler. A test that imports `app/layout.tsx` must mock it, as `app/layout.test.tsx` does.
- At 1440×900 the open panel ends 5 px above the fold. More extra height than that in the nav, the hero or the toolbar pushes it below, which `docs/DESIGN.md` forbids. The macOS note sits inside the 40 px that `docs/DESIGN.md` sets between the `Free & open source` line and the toolbar, so it only fits there on one line. It wraps to two just above the breakpoint (at 761 px, for example), where the panel is well above the fold.
- The toolbar just fits on one line at 761 px, with 6 px to spare. A longer label or a wider gap overflows there first.
- The desktop is authored at 1040×598 px and scaled to the frame, so a size in `taskbar`, `pill` or `panel` is about 12% larger on screen at full width, and 33% smaller at 761 px. At ≤ 760 px nothing is scaled.
- The frame shows the bottom 394 px of the desktop, and the dock starts 58 px from the bottom. A panel taller than about 336 px is cut off at the top; the tallest scene, Coding, is about 305 px.
- `overflow-x: hidden` on `body` hides an overflow without fixing it. Turn it off when checking the mobile layout.
- The desktop stage scale is declared twice in `stage.module.css`. The first line is the fallback for browsers that cannot divide two CSS lengths; without it they would cut the pill and the panel off.
- Every load of the page in a browser counts as a visit, on previews and with `npm run dev` too. Block `revlog-rho.vercel.app` when you check the page in a browser. `npm test` sends nothing: jsdom does not download scripts.
- With `npm start`, the console reports that the two Vercel scripts failed to load. This is normal: only Vercel serves them.
- `<SpeedInsights />` does nothing without a Next.js route, so it adds no script in Vitest. `app/layout.test.tsx` replaces both Vercel components with stand-ins; check the real ones in a browser.
- If a Content Security Policy is added, it must allow `https://revlog-rho.vercel.app` and `'self'` in `script-src` and `connect-src`, and `https://va.vercel-scripts.com` in `script-src` for `npm run dev`.
- `next/script` adds a script once per URL, even across tests, so only one test per file can check it.
- Vitest cannot render `async` Server Components. Keep components synchronous if they need a unit test.

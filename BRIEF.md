# Brief

<!-- One page max. Filled by Grok Bot, validated by Clément. Replace what is no longer true, do not append history. -->

## Project goal & audience

agentdock-web is the promotional website for **agentdock**, a free MIT Mac and Windows desktop pill that follows GitHub issues from queued to merged. Audience: developers who run Claude (or similar coding agents) on GitHub issues and want to see which agent needs them without opening GitHub. The site is one static English route. It shows the real V1 product on a Windows 11 desktop and sends visitors to the Mac and Windows downloads and the source repo.

## Stack

Next.js (App Router) with TypeScript, deployed on Vercel. Node 22 (`.nvmrc`). `lint`, `test` and `build` scripts in `package.json`, committed lockfile, and at least one real single-run test. No database, CMS, auth or API routes. The standard Revlog `<Script>` snippet (`src="https://revlog-rho.vercel.app/t.js"`, `data-product="agentdock-f22d0d3e"`, `strategy="afterInteractive"`) is loaded directly in `app/layout.tsx` with no environment variables. **Zero environment variables** are required: the build and the Vercel preview must pass with none set.

## Current priorities, in order

1. Apply the approved v4 desktop and v5 mobile rework in `docs/DESIGN.md`: the widened 1160 px grid and generous vertical spacing, the under-CTA line `Free & open source` only, the `Interactive preview` toolbar above the desktop stage with the four states (`Needs you`, `Coding`, `In review`, `Merged`) and the `Expanded` | `Pill` toggle, and the ground-up mobile layout. Keep direct click-to-toggle on the dock itself.
2. Rewrite the "Local by design / Open source" trust block with the approved plain-English overview of what agentdock does (see Decisions), remove the MIT license paragraph and the unsigned-installer line, and remove the `MIT License` footer link. Keep the heading, layout and the footer `Sponsor` link.

## Decisions made & why

- `docs/DESIGN.md` (Max, from the approved `index.html` prototype) is the visual source of truth. The approved blocks stay in order, plus the Support / Tip section Clément approved on 27 Dec 2026, placed after the closing CTA and before the footer.
- Download links go to `https://github.com/ClementGeyer/agentdock/releases/latest`. Source links go to `https://github.com/ClementGeyer/agentdock`. Footer credit `Built by Clément Geyer (@clem_cc0)` links to `https://x.com/clem_cc0`. The footer has no personal-website link (removed at Clément's request, 27 Dec 2026). The footer has no `MIT License` link.
- Approved trust copy (plain, everyday English, three paragraphs in `components/trust.tsx`, exact text in `docs/DESIGN.md`): 1) agentdock watches your GitHub repos for AI coding agents (Claude, Codex, Copilot, Cursor, Devin, Jules, Grok) so you can see what is working, in review, or queued at a glance. 2) It sits quietly as a small pill in the corner of your screen, expands when you want details, and only notifies you when something merges, fails, or needs you. 3) Runs locally. Read-only GitHub access. No account, no cloud. Never write "read-only token".
- The app is free, for Mac and Windows. Visible landing-page copy never mentions MIT or any license, and never mentions an unsigned installer, Windows SmartScreen or a security prompt. One exception, exact: "macOS: the app isn't notarized yet. On first launch, allow it once in System Settings → Privacy & Security → Open Anyway." Do not claim auto-updates, star counts, or an OS version beyond "Mac" and "Windows".
- Fonts: Inter for the page. Visible copy no longer shows `gh`, so JetBrains Mono is not needed on the page. Product UI inside the stage uses Geist / Geist Mono, as specified in `docs/DESIGN.md`.
- One breakpoint, `max-width: 760px`. On mobile the stage is a mobile-native, unclipped panel (no desktop crop), with the `● Interactive preview` + `Show pill` / `Show panel` header line and one 4-segment bar (`Needs you` · `Coding` · `Review` · `Merged`).
- Approved v2 hero, exact: headline `Track your coding agent fleet from your desktop.` Subhead `A small Mac and Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.` The hero is agent-agnostic and does not mention `gh`. Under-CTA metadata, exact (approved v4): `Free & open source`. Drop `Connects in seconds`, `Windows`, `MIT` and `Requires gh` from that line.
- Approved v4 preview controls: an `Interactive preview` toolbar above the desktop stage, replacing the floating capsule under the stage. Left: the label and four state pills, `Needs you` (red), `Coding` (amber), `In review` (blue dashed ring and track), `Merged` (green). Right: the `Expanded` | `Pill` toggle. Each scene shows the `agentdock` and `revlog` repo rows. No `All asleep` control. Direct click on the dock still toggles the pill and the panel. Specs are in `docs/DESIGN.md`.
- The "Local by design / Open source" trust block keeps its heading, two-column layout, typography and spacing, but its three paragraphs use the approved plain-English overview above. Visible copy has no Rust, `gh` CLI, Tauri, WebView, cloud-relay or read-queries jargon.
- Approved footer addition: a subtle `Sponsor` link after `GitHub`, to `https://github.com/sponsors/ClementGeyer`, with `target="_blank"` and `rel="noopener noreferrer"`. Same size and color as the other footer links.
- Approved by Clément (27 Dec 2026): the hero gets a subtle quick link to `https://github.com/sponsors/ClementGeyer` (`target="_blank"`, `rel="noopener noreferrer"`) beside the secondary `View on GitHub →` link. It lives in `components/hero.tsx` only, not in the shared `components/actions.tsx`, so the closing CTA does not get the Sponsor link, and the primary download CTA (Mac or Windows, depending on the visitor's OS) stays visually dominant. A warm Support / Tip section sits after the closing CTA and before the footer: AgentDock is free, open source and built solo, and anyone who finds it useful is invited to leave a one-time tip through a clear CTA button to the same Sponsors URL (new tab, `noopener noreferrer`). Tone: warm, honest, plain English, no fake perks, no pushiness, no MIT, license, Rust or Tauri wording. The footer `Sponsor` link stays.
- Approved by Clément (28 Dec 2026, replacing the 26–27 Dec env-gated `lib/revlog.ts` helper): use the standard Revlog `/t.js` `<Script>` snippet (`src="https://revlog-rho.vercel.app/t.js"`, `data-product="agentdock-f22d0d3e"`, `strategy="afterInteractive"`) directly in `app/layout.tsx` with zero environment variables so `agentdock-web` dogfoods the normal Revlog user installation. `/t.js` sets no cookies, collects no personal data, and changes no visible design; counting preview visits is acceptable and custom click tracking via `lib/revlog.ts` is intentionally removed.

## What I do not want

- Extra pages, a blog, docs site, pricing, accounts, or a contact form.
- Generic SaaS feature-card grids, eyebrow badges, fake metrics, testimonials, logo walls, emoji, or a fake editor/terminal/browser window or desktop icons inside the stage.
- Environment variables, a backend, or third-party scripts required to build or view the page (the standard Revlog `/t.js` `<Script>` in `app/layout.tsx` is explicitly allowed with zero environment variables).
- Claims that are not in `docs/DESIGN.md`, including auto-updates and "read-only token".

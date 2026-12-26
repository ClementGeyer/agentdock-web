# Brief

<!-- One page max. Filled by Grok Bot, validated by Clément. Replace what is no longer true, do not append history. -->

## Project goal & audience

agentdock-web is the promotional website for **agentdock**, a free MIT Windows desktop pill that follows GitHub issues from queued to merged. Audience: developers who run Claude (or similar coding agents) on GitHub issues and want to see which agent needs them without opening GitHub. The site is one static English route. It shows the real V1 product on a Windows 11 desktop and sends visitors to the Windows download and the source repo.

## Stack

Next.js (App Router) with TypeScript, deployed on Vercel. Node 22 (`.nvmrc`). `lint`, `test` and `build` scripts in `package.json`, committed lockfile, and at least one real single-run test. No database, CMS, auth, analytics or API routes. **Zero environment variables**: the build and the Vercel preview must pass with none set.

## Current priorities, in order

1. Apply the approved v4 desktop and v5 mobile rework in `docs/DESIGN.md`: the widened 1160 px grid and generous vertical spacing, the under-CTA line `Free & open source` only, the `Interactive preview` toolbar above the desktop stage with the four states (`Needs you`, `Coding`, `In review`, `Merged`) and the `Expanded` | `Pill` toggle, and the ground-up mobile layout. Keep direct click-to-toggle on the dock itself.
2. Leave the "Local by design / Open source" trust block untouched.

## Decisions made & why

- `docs/DESIGN.md` (Max, from the approved `index.html` prototype) is the visual source of truth. Exactly six blocks, in order, and nothing else.
- Download links go to `https://github.com/ClementGeyer/agentdock/releases/latest`. Source links go to `https://github.com/ClementGeyer/agentdock`. Footer credit links to `https://x.com/cge_dev` and `https://clementgeyer.com`. MIT License links to `https://github.com/ClementGeyer/agentdock/blob/main/LICENSE`.
- Approved trust sentence, verbatim: "agentdock only sends read queries, and the token stays in the Rust process." Never write "read-only token".
- V1 is a free MIT Windows app. The installer is unsigned, so SmartScreen may ask once. Do not claim auto-updates, star counts, or a Windows version beyond "Windows".
- Fonts: Inter for the page, JetBrains Mono only for `gh`. Product UI inside the stage uses Geist / Geist Mono, as specified in `docs/DESIGN.md`.
- One breakpoint, `max-width: 760px`. On mobile the stage is a mobile-native, unclipped panel (no desktop crop), with the `● Interactive preview` + `Show pill` / `Show panel` header line and one 4-segment bar (`Needs you` · `Coding` · `Review` · `Merged`).
- Approved v2 hero, exact: headline `Track your coding agent fleet from your desktop.` Subhead `A small Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.` The hero is agent-agnostic and does not mention `gh`. Under-CTA metadata, exact (approved v4): `Free & open source`. Drop `Connects in seconds`, `Windows`, `MIT` and `Requires gh` from that line.
- Approved v4 preview controls: an `Interactive preview` toolbar above the desktop stage, replacing the floating capsule under the stage. Left: the label and four state pills, `Needs you` (red), `Coding` (amber), `In review` (blue dashed ring and track), `Merged` (green). Right: the `Expanded` | `Pill` toggle. Each scene shows the `agentdock` and `revlog` repo rows. No `All asleep` control. Direct click on the dock still toggles the pill and the panel. Specs are in `docs/DESIGN.md`.
- The "Local by design / Open source" trust block stays as it is, including the approved token sentence and the unsigned-installer line.
- Approved footer addition: a subtle `Sponsor` link after `MIT License`, to `https://github.com/sponsors/ClementGeyer`, with `target="_blank"` and `rel="noopener noreferrer"`. Same size and color as the other footer links.

## What I do not want

- Extra pages, a blog, docs site, pricing, accounts, or a contact form.
- Generic SaaS feature-card grids, eyebrow badges, fake metrics, testimonials, logo walls, emoji, or a fake editor/terminal/browser window or desktop icons inside the stage.
- Environment variables, a backend, or third-party scripts required to build or view the page.
- Claims that are not in `docs/DESIGN.md`, including auto-updates and "read-only token".

# Brief

<!-- One page max. Filled by Grok Bot, validated by Clément. Replace what is no longer true, do not append history. -->

## Project goal & audience

agentdock-web is the promotional website for **agentdock**, a free MIT Windows desktop pill that follows GitHub issues from queued to merged. Audience: developers who run Claude (or similar coding agents) on GitHub issues and want to see which agent needs them without opening GitHub. The site is one static English route. It shows the real V1 product on a Windows 11 desktop and sends visitors to the Windows download and the source repo.

## Stack

Next.js (App Router) with TypeScript, deployed on Vercel. Node 22 (`.nvmrc`). `lint`, `test` and `build` scripts in `package.json`, committed lockfile, and at least one real single-run test. No database, CMS, auth, analytics or API routes. **Zero environment variables**: the build and the Vercel preview must pass with none set.

## Current priorities, in order

1. Scaffold the Next.js app (App Router, TypeScript, Node 22, `lint` / `test` / `build`, one real test, lockfile).
2. Build the six editorial blocks from `docs/DESIGN.md`: nav, hero, stage placeholder slot, four states, trust, closing CTA and footer, with exact copy and links.
3. Build the interactive Windows 11 stage: desktop frame, taskbar, real V1 pill and panel, control strip, and the three scenes (Needs you, Coding, All asleep), including hover, pin, and `?view=` / `?scene=`.
4. Match the mobile layout at ≤ 760 px (verified at 390 px) and pass the acceptance checklist in `docs/DESIGN.md`.

## Decisions made & why

- `docs/DESIGN.md` (Max, from the approved `index.html` prototype) is the visual source of truth. Exactly six blocks, in order, and nothing else.
- Download links go to `https://github.com/ClementGeyer/agentdock/releases/latest`. Source links go to `https://github.com/ClementGeyer/agentdock`. Footer credit links to `https://x.com/cge_dev` and `https://clementgeyer.com`. MIT License links to `https://github.com/ClementGeyer/agentdock/blob/main/LICENSE`.
- Approved trust sentence, verbatim: "agentdock only sends read queries, and the token stays in the Rust process." Never write "read-only token".
- V1 is a free MIT Windows app. The installer is unsigned, so SmartScreen may ask once. Do not claim auto-updates, star counts, or a Windows version beyond "Windows".
- Fonts: Inter for the page, JetBrains Mono only for `gh`. Product UI inside the stage uses Geist / Geist Mono, as specified in `docs/DESIGN.md`.
- One breakpoint, `max-width: 760px`. On mobile the stage is a bottom-right close-up so the panel stays legible.

## What I do not want

- Extra pages, a blog, docs site, pricing, accounts, or a contact form.
- Generic SaaS feature-card grids, eyebrow badges, fake metrics, testimonials, logo walls, emoji, or a fake editor/terminal/browser window or desktop icons inside the stage.
- Environment variables, a backend, or third-party scripts required to build or view the page.
- Claims that are not in `docs/DESIGN.md`, including auto-updates and "read-only token".

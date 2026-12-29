# agentdock-web — Design

Source of truth: the approved prototype \`index.html\` (AgentDock V1 landing page). Implement the site from this document alone. Where this document and a habit disagree, this document wins.

The page is a static, single-route promotional site for **agentdock**, a free MIT Mac and Windows desktop pill that follows GitHub issues from queued to merged. It has the **six blocks** below, in this order, plus one Support / Tip section approved by Clément on 27 Dec 2026, placed after the closing CTA and before the footer:

1. Minimal top nav
2. Editorial hero
3. Interactive preview toolbar + Windows 11 desktop stage with the real V1 AgentDock
4. Four states in one row
5. Local-first / Open source trust block
6. Closing download CTA + footer
7. Support / Tip section (approved 27 Dec 2026), between the closing CTA and the footer

---

## 1. Visual direction and restraint

High-craft dark-minimal, at the level of Alcove, Linear and Ghostty. Typography, spacing, one quiet light from above, and the real product on a Windows desktop carry the page. Decoration does not.

### Hard bans

- No generic SaaS feature-card grids. No cards of icon + heading + text as page structure.
- No heavy bordered boxes around copy. The only bordered surfaces are the desktop frame, the AgentDock pill and panel (product chrome), the small nav \`Download\` outline, and the hairline demo controls (desktop state pills and view toggle; on mobile the single 4-segment bar).
- No eyebrow or kicker pill badges above any heading. No section numbers.
- **No fake background editor, terminal or browser window inside the desktop stage.** The desktop is wallpaper, taskbar and AgentDock only. No desktop icons.
- No fake metrics, star counts, testimonials, customer logos or logo walls.
- No emoji. No gradient text. No neon glows or colored glow blobs.
- Never write "read-only token". The trust block uses the approved plain-English copy in Block 5. Visible copy never mentions Rust, the \`gh\` CLI, Tauri, WebView, a cloud relay or read queries.
- No auto-update claims. No Windows 10/11 version claims beyond "Windows".
- No scroll-triggered entrance animations on sections.

### Browser surfaces

- \`color-scheme: dark\`.
- Text selection: background \`rgba(208,215,227,0.22)\`, text \`#fff\`.
- Keyboard focus: \`:focus-visible { outline: 2px solid #D0D7E3; outline-offset: 3px; border-radius: 6px; }\`
- Links inherit color and have no underline.
- Page metadata: \`<title>agentdock — Track your coding agent fleet from your desktop.</title>\`, description \`A small desktop pill for Mac and Windows that follows every issue from queued to merged.\`, \`lang="en"\`.

---

## 2. Color tokens and contrast

Contrast is measured against the page ground \`#050507\` unless noted. Ratios are WCAG 2.x.

### Page

| Token | Value | Use | Contrast |
|---|---|---|---|
| Ground | \`#050507\` | Page background, pill and panel fill, primary button ink | — |
| Inner panel surface | \`#0B0B0F\` | Repo block inside the AgentDock panel | — |
| Hover surface | \`#141419\` | Header icon buttons in the panel on hover | decorative |
| Primary ink | \`#F5F7FA\` | Headings, wordmark, active controls, primary button fill | 18.97:1 |
| Secondary ink | \`#A1A7B3\` | Subhead, body prose, nav links, state descriptions | 8.43:1 |
| Faint metadata | \`#8A909C\` | Meta line, demo toolbar label and inactive controls, footer, model line | 6.35:1 |
| Inline code | \`#D0D7E3\` | Inline code in running text (none in the current copy) | 14.07:1 |
| Hairline | \`rgba(255,255,255,0.08)\` | Section rules, footer rule, taskbar top edge | decorative |
| Frame rim | \`rgba(255,255,255,0.10)\` | 1 px ring around the desktop frame | decorative |
| Nav Download outline | \`rgba(255,255,255,0.12)\`, hover \`rgba(255,255,255,0.22)\` | Inset 1 px ring | decorative |
| Control hairline | \`rgba(255,255,255,0.08)\` | Inset 1 px ring of demo state pills, view toggle and mobile segment bar | decorative |
| In review | \`#60A5FA\` | Blue check ring, "In review" label and blue progress track | — |
| Top light | \`radial-gradient(ellipse 70% 60% at 50% -10%, rgba(150,162,186,0.13), rgba(90,100,125,0.05) 45%, transparent 72%)\` | One atmospheric wash, 820 px tall, behind the top of the page | — |
| Focus ring | \`#D0D7E3\` | Keyboard focus | 14.07:1 |

### AgentDock product chrome (inside the stage)

| Token | Value | Use | Contrast |
|---|---|---|---|
| Rim | \`#6E7785\` | 1 px outline of the active pill and the open panel | 4.50:1 |
| Rim hover | \`#848D9C\` | Closed pill under the pointer | 6.08:1 |
| Rim asleep | \`#4C5361\` | Outline of the asleep pill | 2.63:1 (quiet by design; the label carries the meaning) |
| Pill divider | \`#6E7785\` at opacity \`0.7\` | 1×14 px dividers between pill segments | ≈2.70:1, decorative |
| Panel header rule | \`#26282E\` | Bottom border of the panel header | decorative |
| Repo block border | \`#2c3140\` | Repo block outline | decorative |
| Repo band | \`#1a1d28\` bg, \`#c9d0e2\` text | Repo name band | text 12.73:1 on band |
| Asleep repo | border \`#23262e\`, band \`#121318\`, text \`#8A909C\`, weight 500 | Asleep scene repo blocks | 6.13:1 |
| Row separator | \`rgba(255,255,255,0.04)\` | Between task rows, above the queue hint | decorative |
| Track base | \`#3a3f4a\` | Unfilled progress segments | decorative |
| Needs input icon | \`#F87171\` | S3 diamond in pill, panel header, states row | 7.36:1 |
| Attention / failed | \`#FF7A70\` | Failed row mark, "Checks failed", failed track fill | 7.74:1 |
| Working bars | \`#D0D7E3\` + \`#FBBF24\` | \`///\` icon | 14.07:1 / 12.20:1 |
| Coding accent | \`#F2B457\` | Coding dot, "Coding" label, coding track fill, pinned Pin icon | 10.70:1 |
| Done | \`#9BE8BC\` | Haloed done dot | 14.22:1 |
| Asleep moon | \`#D0D7E3\` | Plump crescent | 14.07:1 |
| Panel icon buttons | \`#8A909C\`, hover \`#F5F7FA\` on \`#141419\` | Pin, Settings | 6.35:1 |

All text colors meet WCAG AA (≥ 4.5:1). The asleep rim and dividers are decorative outlines and intentionally quiet.

### Windows 11 stage

| Element | Value |
|---|---|
| Frame fallback background | \`#07080c\` |
| Wallpaper base | \`linear-gradient(160deg, #0b0d14 0%, #090a10 45%, #06070b 100%)\` |
| Taskbar | \`rgba(16, 18, 24, 0.86)\`, \`backdrop-filter: blur(20px)\`, top \`1px solid rgba(255,255,255,0.08)\` |
| Taskbar glyph ink | \`#c9d2e0\` (search), \`#d6dae2\` (tray) |
| Start gradient | \`#7cc4f5\` → \`#2f7fe0\`, diagonal |
| Explorer folder | \`#e8b84a\` back, \`#f6cf6a\` front |
| Terminal | fill \`#1b2230\`, stroke \`#6f7c92\`, glyphs \`#d7deea\` |
| Running indicator | \`#7aa7e8\`, 16×3 px, radius 2 px |
| Clock | \`#e3e6ec\` |

---

## 3. Typography

### Families

- Sans: \`"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif\`. Weights 400, 500, 600.
- Mono: \`"JetBrains Mono", ui-monospace, "Cascadia Mono", Consolas, monospace\`. Weights 400, 500. Reserved for inline code; the current visible copy has none.
- Product UI inside the stage: \`"Geist", "Segoe UI", <sans>\`; product numerals and refs: \`"Geist Mono", ui-monospace, monospace\`.
- Taskbar: \`"Segoe UI", <sans>\`.
- Body base: \`400 16px/1.6\` sans, \`#F5F7FA\`. Antialiased, \`text-rendering: optimizeLegibility\`.
- Inline \`code\`: mono, \`0.88em\`, weight 500, \`#D0D7E3\`. In the meta line, \`code\` is 12 px and \`#8A909C\`.

### Scale (desktop)

| Element | Size | Weight | Line-height | Tracking | Color |
|---|---|---|---|---|---|
| Nav wordmark | 16 px | 500 | inherited | \`-0.015em\` | \`#F5F7FA\` |
| Nav links | 14 px | 500 | inherited | — | \`#A1A7B3\`, \`Download\` \`#F5F7FA\` |
| H1 | \`clamp(42px, 4.2vw, 60px)\` | 600 | 1.06 | \`-0.035em\` | \`#F5F7FA\`, \`text-wrap: balance\` |
| Hero sub | 18 px | 400 | 1.55 | — | \`#A1A7B3\`, \`text-wrap: pretty\` |
| Primary button | 15 px | 500 | — | \`-0.005em\` | \`#050507\` on \`#F5F7FA\` |
| Secondary link | 15 px | 500 | — | — | \`#A1A7B3\` |
| Meta line | 13 px | 400 | — | \`0.005em\` | \`#8A909C\` |
| Demo toolbar | 13 px | 500 | 1 | \`-0.005em\` | \`#8A909C\`, pressed \`#F5F7FA\` |
| State title | 16 px | 500 | — | \`-0.01em\` | \`#F5F7FA\` |
| State sentence | 14.5 px | 400 | 1.6 | — | \`#A1A7B3\` |
| Trust heading | 34 px | 600 | 1.12 | \`-0.03em\` | \`#F5F7FA\` |
| Trust prose | 17 px | 400 | 1.6 | — | \`#A1A7B3\`; emphasized phrase \`#F5F7FA\`, weight 500 |
| Closing heading | 44 px | 600 | 1.12 | \`-0.035em\` | \`#F5F7FA\` |
| Footer | 13 px | 400 | — | — | \`#8A909C\` |

### Product type inside the stage (authored at 1×, then scaled with the desktop)

| Element | Spec |
|---|---|
| Dock base | 13 px / 1.4 |
| Pill | 12.5 px, weight 600, line-height 1, tabular numerals |
| Asleep pill | 12 px, weight 500, \`#A1A7B3\` |
| Panel header counts | 12.5 px, weight 600, line-height 1, tabular numerals; asleep header 14 px moon, \`#A1A7B3\`, weight 500 |
| Repo band | weight 600 |
| Task title | weight 500, single line, ellipsis |
| Status line | 12 px, \`#A1A7B3\`; leading state word weight 500 in its tone |
| Time, refs, steps | mono 11.5 px / 1.6, tabular numerals, \`#8A909C\`; steps \`#A1A7B3\` |
| Model line | 11 px / 14 px, \`#8A909C\` |
| Queue hint | 12 px, \`#8A909C\` |

---

## 4. Layout, rhythm and the blocks

### Containers

- \`.wrap\`: \`width: min(1160px, 100% - 64px)\`, centered. Used by nav, hero, states, trust, close, footer.
- Stage block: \`width: min(1160px, 100% - 64px)\`, centered, same wide editorial grid as \`.wrap\`.
- Hero H1 measure: max 900 px. Hero sub measure: max 720 px. Trust prose: max 600 px.

### Vertical rhythm (desktop)

| Boundary | Spacing |
|---|---|
| Nav height | 64 px |
| Hero padding | 52 px top, 40 px bottom |
| H1 → sub | 18 px |
| Sub → actions | 28 px |
| Actions → meta | 14 px |
| Meta → demo toolbar | 40 px (hero bottom padding) |
| Demo toolbar → frame | 14 px |
| Stage → states | 116 px top padding on states |
| States → trust | 116 px top padding on trust |
| Trust → close | 128 px top padding on close |
| Close bottom | 120 px |

### Block 1 — Minimal top nav

- Flex row, space-between, vertically centered, 64 px tall. No border, no background.
- Left: \`agentdock\`, lowercase wordmark, links to \`#\`.
- Right: \`GitHub\` → \`https://github.com/ClementGeyer/agentdock\`, then \`Download\` → \`https://github.com/ClementGeyer/agentdock/releases/latest\`. Gap 26 px.
- \`Download\` is understated: padding 7 px 14 px, radius 8 px, inset ring \`rgba(255,255,255,0.12)\`. Hover: background \`rgba(255,255,255,0.04)\`, ring \`rgba(255,255,255,0.22)\`. \`GitHub\` hover: \`#F5F7FA\`. Transitions 160 ms.
- \`<nav aria-label="Primary">\`.

### Block 2 — Editorial hero

Centered.

- H1, exact: \`Track your coding agent fleet from your desktop.\`
  Desktop line break after "fleet": \`Track your coding agent fleet\` / \`from your desktop.\` (a \`<br class="hb">\` hidden at ≤ 760 px).
- Sub, exact: \`A small Mac and Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.\`
  Model-agnostic ("your agents", never a single vendor). Two balanced lines on desktop, max-width 720 px.
- Actions, centered, gap 26 px:
  - Downloads (Mac + Windows, approved 29 Dec 2026): two buttons, \`Download for Mac\` (universal: Apple Silicon and Intel) and \`Download for Windows\`, both → \`https://github.com/ClementGeyer/agentdock/releases/latest\`. The visitor's OS chooses which one is primary: macOS makes \`Download for Mac\` primary; Windows and anything else make \`Download for Windows\` primary. Both buttons keep fixed positions and only their style swaps after mount, so there is no hydration mismatch and no layout shift. The primary button uses the existing primary style that follows; the other download button is visually secondary. \`Download for Windows\` keeps the 16 px Windows logo glyph. Height 46 px, padding 0 20 px, radius 10 px, fill \`#F5F7FA\`, ink \`#050507\`, shadow \`0 1px 0 rgba(255,255,255,0.6) inset, 0 10px 30px -12px rgba(245,247,250,0.28)\`. Hover: \`#fff\`, \`translateY(-1px)\`. Transition 160 ms, easing \`cubic-bezier(0.22, 1, 0.36, 1)\`.
  - Windows glyph path (viewBox \`0 0 16 16\`, \`fill="currentColor"\`): \`M1.2 2.9 6.9 2.1v5.5H1.2V2.9Zm6.5-.9 7.1-1v6.6H7.7V2Zm0 6.4h7.1V15l-7.1-1V8.4Zm-6.5 0h5.7v5.5l-5.7-.8V8.4Z\`
  - Secondary: \`View on GitHub →\` → \`https://github.com/ClementGeyer/agentdock\`. The arrow moves \`translateX(3px)\` on hover (200 ms).
- Meta line, exact: \`Free & open source\`. Nothing else (no "Connects in seconds", no \`gh\` requirement).
- Approved 27 Dec 2026: a subtle quick link \`Sponsor\` (or \`Leave a tip\`) to \`https://github.com/sponsors/ClementGeyer\`, with \`target="_blank"\` and \`rel="noopener noreferrer"\`, placed in the hero beside the secondary \`View on GitHub →\` link. Quieter than the secondary link (faint metadata \`#8A909C\`, hover \`#F5F7FA\`), so the primary download CTA (Mac or Windows, depending on the visitor's OS) stays dominant. Hero only: the closing CTA does not get the Sponsor link; it keeps the same actions row as the hero (the Mac and Windows download buttons and \`View on GitHub →\`).

### Block 3 — Windows 11 desktop stage

\`<section aria-label="AgentDock on a Windows 11 desktop">\`.

#### Frame

- \`aspect-ratio: 1160 / 440\` (**1160 × 440 px** at full width), radius 18 px, \`overflow: hidden\`, \`container-type: inline-size\`.
- Shadow: \`0 0 0 1px rgba(255,255,255,0.10), 0 1px 0 rgba(255,255,255,0.06) inset, 0 40px 90px -30px rgba(0,0,0,0.85), 0 18px 40px -24px rgba(0,0,0,0.7)\`.

#### Desktop canvas

- Authored at **1040×598 px** and scaled to the frame: \`transform: scale(calc(100cqw / 1040px))\`. Anchored to the bottom (\`bottom: 0\`, \`transform-origin: 0 100%\`): the wide frame is shorter than the canvas ratio, so the taskbar and dock keep their place and only empty wallpaper is cropped above. All product and taskbar dimensions below are authored pixels.
- Wallpaper, layered, calm dark bloom, no clutter:
  \`\`\`css
  background:
    radial-gradient(ellipse 55% 70% at 78% 18%, rgba(118,128,168,0.20), transparent 62%),
    radial-gradient(ellipse 60% 55% at 18% 88%, rgba(70,78,110,0.22), transparent 65%),
    radial-gradient(ellipse 40% 50% at 52% 46%, rgba(176,170,160,0.055), transparent 70%),
    linear-gradient(160deg, #0b0d14 0%, #090a10 45%, #06070b 100%);
  \`\`\`
- Folded light ribbons, two pseudo-elements, both \`inset: -10%\`, \`transform: rotate(-24deg)\`:
  - \`::before\`: \`radial-gradient(ellipse 70% 22% at 62% 38%, rgba(190,196,214,0.10), transparent 70%), radial-gradient(ellipse 48% 16% at 40% 62%, rgba(120,132,176,0.12), transparent 72%)\`, \`filter: blur(6px)\`.
  - \`::after\`: \`radial-gradient(ellipse 60% 9% at 58% 30%, rgba(214,214,222,0.07), transparent 70%), radial-gradient(ellipse 36% 7% at 30% 70%, rgba(150,160,200,0.09), transparent 70%)\`, \`filter: blur(2px)\`.

#### Taskbar (\`aria-hidden="true"\`)

- Absolute bottom, full width, **44 px** tall, z-index 5. Acrylic: \`rgba(16, 18, 24, 0.86)\`, \`backdrop-filter: blur(20px)\`, top \`1px solid rgba(255,255,255,0.08)\`.
- Centered cluster (\`left: 50%\`, \`translateX(-50%)\`), gap 4 px. Each app slot 40×36 px, radius 5 px, glyph 22×22 px, viewBox \`0 0 24 24\`. In order:
  1. **Start**: four rounded squares \`x/y 2\` and \`12.8\`, size \`9.2\`, \`rx 1\`, diagonal gradient \`#7cc4f5\` → \`#2f7fe0\`.
  2. **Search**: circle \`cx 10.5 cy 10.5 r 6.6\`, stroke \`#c9d2e0\` width 2; handle \`M15.4 15.4 20.5 20.5\`, stroke width 2.2, round cap.
  3. **File Explorer** (running): folder, back \`M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8A1.5 1.5 0 0 1 19.5 19h-15A1.5 1.5 0 0 1 3 17.5v-10Z\` fill \`#e8b84a\`; front \`M3 10h18v7.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V10Z\` fill \`#f6cf6a\`. Running underline 16×3 px \`#7aa7e8\`, 1 px from the bottom, centered.
  4. **Terminal**: \`rect x 2.5 y 4 19×16 rx 2.5\`, fill \`#1b2230\`, stroke \`#6f7c92\` 1.2; prompt \`m6.5 9 3 3-3 3M11.5 15h5.5\`, stroke \`#d7deea\` 1.6, round caps and joins.
- Right tray, vertically centered, color \`#d6dae2\`:
  - Icon group, gap 11 px, height 36 px, padding \`0 8px 0 10px\`: chevron up (12×12, viewBox \`0 0 12 12\`, \`m2.5 7.5 3.5-3.5 3.5 3.5\`, stroke 1.3), Wi-Fi (15×15, three arcs + dot), speaker (15×15, cone + two waves).
  - Clock, right-aligned, 12 px / 15 px, tabular numerals, padding \`0 12px 0 8px\`: \`22:30\` over \`25/12/2026\`.
  - Show-desktop strip: 6 px wide, full height, left \`1px solid rgba(255,255,255,0.08)\`.

#### AgentDock anchor

- \`.dock\`: absolute, **\`right: 14px\`, \`bottom: 58px\`** (14 px above the 44 px taskbar), z-index 6.
- Pill and panel are both anchored to the dock's bottom-right corner.

#### Interactive preview toolbar (above the stage)

A sleek horizontal bar spanning the full stage width, **above** the Windows desktop frame, 14 px above it. \`role="group" aria-label="Interactive preview controls"\`. Flex row, space-between, min-height 40 px, no background, no outer box.

- **Left**, gap 14 px:
  - Quiet label: 6 px dot \`#9BE8BC\` with a \`0 0 0 3px rgba(155,232,188,0.12)\` halo, then \`Interactive preview\`, 13 px, weight 500, \`#8A909C\`.
  - Four pill buttons, gap 6 px: height 32 px, padding 0 12 px, radius 999 px, 13 px weight 500, \`#8A909C\`, inset 1 px ring \`rgba(255,255,255,0.08)\`. Hover text \`#F5F7FA\`. Pressed: background \`#181A20\`, text \`#F5F7FA\`, ring \`rgba(255,255,255,0.14)\`. Each has a 12–13 px status mark (opacity 0.7, 1 when pressed):
    1. \`Needs you\` — coral diamond \`#F87171\`
    2. \`Coding\` — amber \`///\` \`#FBBF24\`
    3. \`In review\` — blue check ring \`#60A5FA\`
    4. \`Merged\` — emerald haloed dot \`#9BE8BC\`
- **Right**: 2-option segmented toggle \`Expanded\` | \`Pill\`. Padding 3 px, radius 999 px, background \`rgba(11,11,15,0.6)\`, inset ring \`rgba(255,255,255,0.08)\`. Buttons height 28 px, padding 0 13 px. Pressed: background \`#181A20\`, text \`#F5F7FA\`, inset ring \`rgba(255,255,255,0.06)\`.
- Clicking the dock inside the stage also toggles Expanded ↔ Pill (pill click opens, panel click closes).
- Above the fold: at 1920×1080 the toolbar, the full stage and the taskbar all fit above the fold; at 1440×900 the toolbar and the whole open AgentDock panel are above the fold.

### Block 4 — Four states in one row

- Top padding 116 px. Row: \`grid-template-columns: repeat(4, 1fr)\`, gap 40 px, \`border-top: 1px solid rgba(255,255,255,0.08)\`, padding-top 40 px. **No boxes, no backgrounds.**
- Each column: 16×16 px status icon (margin-bottom 18 px), title, one sentence.
- \`<section aria-label="The four states">\`.

| Icon | Title | Sentence |
|---|---|---|
| S3 diamond | Needs you | Checks failed, or Claude is waiting on your answer. |
| \`///\` | Working | Claude is coding. Open the panel to see the current step. |
| Haloed dot | Done | The pull request merged and the issue is closed. |
| Plump moon | Asleep | Nothing is queued or running, so the pill shrinks to a moon. |

### Block 5 — Local-first and open source trust

- Top padding 116 px. Two columns \`1fr 1.35fr\`, gap 64 px, \`border-top: 1px solid rgba(255,255,255,0.08)\`, padding-top 48 px. No cards.
- Left: heading \`Local by design.\` / \`Open source.\` (line break between).
- Right, three paragraphs, 18 px apart:
  1. \`agentdock watches your GitHub repos for AI coding agents (Claude, Codex, Copilot, Cursor, Devin, Jules, Grok) so you can see what is working, in review, or queued at a glance.\`
  2. \`It sits quietly as a small pill in the corner of your screen, expands when you want details, and only notifies you when something merges, fails, or needs you.\`
  3. `Runs locally. Read-only GitHub access. No account, no cloud.`

  Approved plain-English copy, exact. Keep the heading, the two-column layout, the typography and the spacing. The MIT license paragraph and the unsigned-installer / SmartScreen line are removed: visible copy never mentions MIT or any license, an unsigned installer, SmartScreen or a security prompt. One exception, exact: "macOS: the app isn't notarized yet. On first launch, allow it once in System Settings → Privacy & Security → Open Anyway."

### Block 6 — Closing CTA and footer

- Close: padding 128 px top, 120 px bottom, centered. Heading \`Keep your agents in sight.\` Then the same actions row as the hero: the \`Download for Mac\` and \`Download for Windows\` buttons, both → \`https://github.com/ClementGeyer/agentdock/releases/latest\`, with the primary one chosen by the visitor's OS, and \`View on GitHub →\` → \`https://github.com/ClementGeyer/agentdock\`.
- Footer: \`border-top: 1px solid rgba(255,255,255,0.08)\`. Inner row space-between, padding 26 px top, 30 px bottom, 13 px, \`#8A909C\`. Hover links \`#F5F7FA\`.
  - Left: \`Built by Clément Geyer (@clem_cc0)\`, linked to \`https://x.com/clem_cc0\`.
  - Right, gap 22 px: \`GitHub\` → \`https://github.com/ClementGeyer/agentdock\`; subtle \`Sponsor\` → \`https://github.com/sponsors/ClementGeyer\`, with \`target="_blank"\` and \`rel="noopener noreferrer"\`. Same size and color as the other footer links.

### Support / Tip section (approved by Clément, 27 Dec 2026)

Placed after the closing CTA and directly above the footer. Same graphite page tokens; amber \`#FBBF24\` only as a small restrained accent, if any. No card, no heavy bordered box, no eyebrow badge, no emoji, no metrics.

- Content: AgentDock is free, open source, and built solo. Anyone who finds it useful is invited to leave a one-time tip.
- One clear CTA button to \`https://github.com/sponsors/ClementGeyer\`, with \`target="_blank"\` and \`rel="noopener noreferrer"\`. It must stay visually quieter than the \`Download for Windows\` buttons.
- Tone: warm, honest, plain English. No fake perks or rewards, no pushiness, no guilt. No MIT, license, Rust or Tauri wording.
- The footer \`Sponsor\` link stays as specified in Block 6.

---

## 5. V1 AgentDock pill, panel and icons

### Status icons (exact SVG)

All 16×16 icons use \`viewBox="0 0 16 16"\`.

**Needs input — S3 compact diamond** (\`#F87171\`):
\`\`\`html
<path d="M8 3.4 12.6 8 8 12.6 3.4 8Z" fill="#F87171" fill-opacity="0.12" stroke="#F87171" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M8 5.75v2.15" stroke="#F87171" stroke-width="1.25" stroke-linecap="round"/>
<circle cx="8" cy="9.75" r="0.7" fill="#F87171"/>
\`\`\`
Never a concentric bullseye or record dot.

**Failed task row mark — S3 diamond, 14×14**, \`viewBox="0 0 14 14"\`, \`currentColor\` (\`#FF7A70\`):
\`\`\`html
<path d="M7 2.4 11.6 7 7 11.6 2.4 7Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M7 4.75v2.15" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="7" cy="8.75" r="0.7" fill="currentColor"/>
\`\`\`

**Working — \`///\`**, full opacity:
\`\`\`html
<path d="M2.5 11.5 5 4.5h2.2L4.7 11.5Z" fill="#D0D7E3"/>
<path d="M6.9 11.5 9.4 4.5h2.2l-2.5 7Z" fill="#FBBF24"/>
<path d="M11.3 11.5 13.8 4.5H16l-2.5 7Z" fill="#FBBF24" transform="translate(-1.2 0)"/>
\`\`\`
The approved prototype draws these static at full opacity. If the product breathe is carried over, it is \`animation: breathe 800ms ease-in-out infinite alternate\` with \`@keyframes breathe { to { opacity: 0.8; } }\`, never below 0.8, and it stops under reduced motion.

**Done — haloed dot**:
\`\`\`html
<circle cx="8" cy="8" r="5.5" fill="#9BE8BC" fill-opacity="0.14"/>
<circle cx="8" cy="8" r="2.75" fill="#9BE8BC"/>
\`\`\`

**Asleep — plump E crescent**, no halo:
\`\`\`html
<path d="M7.65 2.80A5.70 5.70 0 1 0 13.19 8.84A4.20 4.20 0 0 1 7.65 2.80Z" fill="#D0D7E3"/>
\`\`\`
Rendered at 14×14 in the asleep pill and asleep panel header, 16×16 in the states row.

**In review — blue check ring**, `#60A5FA`: circle `cx 8 cy 8 r 5.6`, fill `#60A5FA` at 0.12, stroke `#60A5FA` 1.4, plus check `M5.6 8.2 7.3 9.9 10.5 6.3`, stroke 1.4, round caps and joins. Panel rows use the 14×14 `currentColor` version.

**Coding row mark**, 14×14: \`<circle cx="7" cy="7" r="3" fill="currentColor"/>\`, \`#F2B457\`.

### Collapsed pill

- \`<button aria-label="Open AgentDock">\`. Absolute bottom-right of the dock.
- Height 30 px, padding 0 12 px, radius 999 px, fill \`#050507\`, border \`1px solid #6E7785\`, shadow \`0 10px 26px -10px rgba(0,0,0,0.8)\`.
- Hover border \`#848D9C\`.
- Segment: icon + count, gap 6 px. Divider between segments: 1×14 px, margin 0 10 px, \`#6E7785\` at 0.7.
- When the panel is open the pill fades out: opacity 0, \`scale(0.96)\`, no pointer events. Transition \`opacity 120ms linear, border-color 120ms linear, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)\`, origin bottom-right.

| Scene | Pill content |
|---|---|
| Needs you | \`[diamond] 1 │ [///] 1 │ [done] 1\` |
| Coding | \`[///] 2 │ [done] 1\` |
| In review | \`[blue check ring] 2 │ [done] 1\` |
| Merged | \`[done] 3\` |

### Expanded panel

- Width **380 px**, fill \`#050507\`, border \`1px solid #6E7785\`, radius **14 px**, \`overflow: hidden\`.
- Shadow \`0 30px 60px -18px rgba(0,0,0,0.85), 0 8px 20px -10px rgba(0,0,0,0.6)\`.
- Closed: opacity 0, \`translateY(6px) scale(0.97)\`, no pointer events. Open: opacity 1, no transform. Transition \`opacity 160ms linear, transform 320ms cubic-bezier(0.3, 0.15, 0, 1)\`, origin bottom-right.
- \`role="dialog" aria-label="AgentDock panel"\`.

**Header — icon-only.** Min height 50 px, padding \`8px 8px 8px 16px\`, bottom border \`1px solid #26282E\`.
- Left: state counts, gap 9 px; each segment icon + count, gap 5 px.
  - Needs you: \`[diamond] 1   [///] 1   [done] 1\`
  - Coding: \`[///] 2   [done] 1\`
  - In review: \`[blue check ring] 2   [done] 1\`
  - Merged: \`[done] 3\`
- Right: **Pin** and **Settings** only. **No Lock. No summary headline such as "1 task being coded".**
- Icon buttons: 32×32 px, radius 8 px, \`#8A909C\`; hover \`#141419\` background, \`#F5F7FA\`. Pinned Pin is \`#F2B457\`.
- Pin icon, viewBox 16, stroke \`currentColor\` 1.4, round caps/joins: \`M6 2.5h4l-.6 4 2.1 2.3H4.5l2.1-2.3L6 2.5ZM8 8.8v4.7\`. \`aria-pressed="true"\`, \`aria-label="Unpin"\`.
- Settings icon, same stroke: \`M2.5 5h5M11.5 5h2M2.5 11h2M8.5 11h5\`, circles \`cx 9.5 cy 5 r 1.8\`, \`cx 6.5 cy 11 r 1.8\`. \`aria-label="Settings"\`. Decorative in the mockup.

**Body.** Padding 8 px 0.
- Repo block: margin 0 8 px, radius 10 px, fill \`#0B0B0F\`, border \`1px solid #2c3140\`.
- Repo band: padding 6 px 12 px, weight 600, background \`#1a1d28\`, text \`#c9d0e2\`. One repo block per repository. The demo uses two repos, \`agentdock\` and \`revlog\`, stacked with a small gap (\`.repo + .repo\`).

**Task row.** Grid \`14px minmax(0, 1fr)\`, column gap 9 px, padding \`7px 12px 10px\`. Mark in column 1, \`margin-top: 2px\`. Rows after the first: top \`1px solid rgba(255,255,255,0.04)\`.

*Failed row (Needs you scene, \`agentdock\`):*
- Mark: 14×14 S3 diamond, \`#FF7A70\`.
- Line 1: \`Fix OAuth callback redirect\` … \`12m\`
- Line 2: \`Checks failed\` (\`#FF7A70\`) … \`#48\`
- Track at the bottom edge: segments 1–3 filled \`#FF7A70\`, segment 4 empty. Fill opacity 0.6.

*Coding row:*
- Padding-bottom 12 px.
- Mark: amber dot.
- Line 1: title … elapsed time.
- Line 2: \`Coding · <current step>\` across the **full width**, nothing on its right. \`Coding\` in \`#F2B457\`.
- Track **in normal flow** under the status line, margin-top 7 px (not overlaid on the text).
- Under the track, 5 px below: a flex row, space-between. Left: model and effort, 11 px \`#8A909C\`. Right: steps (\`#A1A7B3\`) and issue ref, mono 11 px.

*In review row:*
- Padding-bottom 12 px. Mark: 14×14 blue check ring \`#60A5FA\` (circle + check).
- Line 2: \`In review · <detail>\`, \`In review\` in \`#60A5FA\`.
- Track in normal flow, margin 7 px 0 0, fill \`#60A5FA\`.
- Under the track: left side empty; right: steps and \`PR #<n>\`, mono 11 px.

*Merged row:*
- Padding-bottom 9 px. Mark: 14×14 green checkmark \`#9BE8BC\` (\`M2.8 7.4 5.6 10.2 11.2 4\`, stroke 1.6).
- Line 1: title … elapsed time.
- Line 2: \`PR #<n> Merged\` (\`#9BE8BC\`, weight 500) \` into debug\`. No track.

**Demo scenes — four multi-repo states** (each shows \`agentdock\` then \`revlog\`):

| Scene | Header chips | \`agentdock\` row | \`revlog\` row |
|---|---|---|---|
| Needs you (default) | diamond 1, \`///\` 1, done 1 | \`Fix OAuth callback redirect\` / \`Checks failed\` / \`#48\` / \`12m\` | \`Streamline 2-screen Overview\` / \`Coding · Wire channel table\` / \`Claude Opus 5.6 · xhigh\` / \`3/5\` \`#19\` / \`6m 12s\` |
| Coding | \`///\` 2, done 1 | \`Redesign V1 Settings panel\` / \`Coding · Build 4-corner position widget\` / \`Claude Opus 5.6 · xhigh\` / \`3/5\` \`#57\` / \`4m 23s\` | \`Add 30-day revenue sparkline\` / \`Coding · Reconcile daily totals\` / \`Codex · high\` / \`2/4\` \`#22\` / \`2m 41s\` |
| In review | blue check ring 2, done 1 | \`Add GitHub Releases auto-updater\` / \`In review · CI checks running\` / blue track / \`4/5\` \`PR #56\` / \`3m\` | \`Ship 1-click action logger\` / \`In review · Awaiting review\` / blue track / \`4/5\` \`PR #21\` / \`9m\` |
| Merged | done 3 | \`Soften collapsed pill outline\` / \`PR #52 Merged into debug\` / \`12m\` | \`Deep-black silver theme tokens\` / \`PR #18 Merged into debug\` / \`28m\` |

**Progress track.** Four segments, columns \`1fr 4fr 3fr 1fr\` (queued, coding, review, merged), gap 3 px. Each segment 2 px tall, radius 1 px, base \`#3a3f4a\`, \`overflow: hidden\`. Fill \`<i>\` from the left via \`scaleX\`, opacity 0.6. On the failed row the track is absolute: \`left: 0; right: 12px; bottom: 3px\`.

The demo has no asleep scene. The asleep moon icon remains only in the states row (block 4).

---

## 6. Interaction and accessibility

State lives on the dock element: \`data-open\` (present = panel open) and \`data-scene\` (\`needs\` | \`coding\` | \`review\` | \`merged\`).

| Trigger | Result |
|---|---|
| Page load, no query | Panel open, scene \`needs\` |
| \`?view=pill\` | Panel closed, collapsed pill visible |
| \`?scene=coding\` / \`?scene=review\` / \`?scene=merged\` / \`?scene=needs\` | Selects that scene (unknown values ignored) |
| Click collapsed pill | Opens the panel |
| Click open panel | Closes to the pill |
| \`Expanded\` control | Opens the panel |
| \`Pill\` control | Closes to the pill |
| Scene controls | Switch scene; open/closed state unchanged |
| Mobile \`Show pill\` / \`Show panel\` | Same as \`Pill\` / \`Expanded\` |

- Controls reflect state with \`aria-pressed\`: the view button matching the current open/closed state, and the active scene button.
- Scene visibility: only the active scene's content renders, in both pill and panel.
- Keyboard: pill, Pin, Settings and demo buttons are real \`<button>\`s and reachable by Tab, with the shared focus ring. Enter/Space activate them.
- Accessible names: \`Open AgentDock\` (pill), \`Unpin\` (Pin), \`Settings\`, \`Primary\` (nav), \`Interactive preview controls\`, \`Dock state\`, \`Dock view\`, \`AgentDock on a Windows 11 desktop\`, \`The four states\`. Decorative SVGs and the taskbar are \`aria-hidden="true"\`.
- \`prefers-reduced-motion: reduce\`: all transitions off (\`* { transition: none !important; }\`).

---

## 7. Responsive and mobile (v5)

One breakpoint: **\`max-width: 760px\`**. Verified at 390×844. No horizontal overflow at 390 px (\`scrollWidth === 390\`; \`body { overflow-x: hidden }\` is a guard, not a fix). Desktop styles above 760 px are the approved v4 and are unchanged.

The mobile hero is deliberately calm and uncramped: the controls and the top of the unclipped AgentDock panel sit in the lower part of the 844 px screen, and the rest of the panel continues on scroll.

| Area | ≤ 760 px |
|---|---|
| Containers | \`.wrap\` and stage: \`calc(100% - 32px)\` (16 px side gutters) |
| Nav | Height 56 px |
| Hero | Padding 52 px top, 48 px bottom. H1 **34 px**, line-height 1.08, tracking \`-0.03em\`, wraps into 3 balanced lines (desktop break hidden). Sub **15.5 px**, line-height 1.55, margin-top 18 px, max-width 340 px |
| Actions | Stacked column, gap 14 px, margin-top 30 px. Button height 44 px, padding 0 18 px, 15 px. \`View on GitHub →\` 14.5 px. Meta \`Free & open source\` margin-top 14 px, 12 px |
| Gap to preview | 48 px (hero bottom padding) before the mobile controls |
| Mobile controls | Two light lines only, never a stacked 2×2 + toggle block. \`.demo-bar\` becomes a grid \`1fr auto\`, gap 10 px 12 px, margin-bottom 12 px; \`.demo-left\` is \`display: contents\` |
| Header line | Left: \`● Interactive preview\`, 12 px, \`#8A909C\`, 5 px dot. Right: one quiet text toggle, 12 px weight 500, \`#A1A7B3\`, no border or fill: \`Show pill\` while the panel is open, \`Show panel\` while collapsed. Implemented by relabelling the existing view buttons with \`::after\` and hiding the one that matches the current view via \`:has(#dock[data-open])\` |
| 4-segment bar | Directly beneath, 10 px gap. One row: \`width: 100%\`, height 36 px, padding 3 px, gap 2 px, radius 10 px, track \`#0B0B0F\`, inset 1 px ring \`rgba(255,255,255,0.08)\`, \`grid-template-columns: repeat(4, minmax(0, 1fr))\`. Segments 28 px tall, radius 7 px, 12 px weight 500, each with a 5 px dot: \`Needs you\` coral \`#F87171\`, \`Coding\` amber \`#FBBF24\`, \`Review\` blue \`#60A5FA\`, \`Merged\` green \`#9BE8BC\`. The third segment reads \`Review\` on mobile (desktop keeps \`In review\`). Active segment: fill \`#181A20\`, text \`#F5F7FA\`, inset ring \`rgba(255,255,255,0.06)\`. No wrap, no clipping |
| Mobile-native stage | 12 px below the bar. The Windows wallpaper, ribbons and taskbar are hidden. \`.frame\` becomes a self-contained dark stage: \`width: 100%\`, height auto, padding 14 px, radius 16 px, background \`radial-gradient(ellipse 70% 60% at 80% 0%, rgba(118,128,168,0.16), transparent 65%), radial-gradient(ellipse 60% 50% at 10% 100%, rgba(70,78,110,0.16), transparent 65%), #08090e\`, shadow \`inset 0 0 0 1px rgba(255,255,255,0.08), 0 24px 50px -30px rgba(0,0,0,0.8)\` |
| Panel on mobile | \`.desktop\`, \`.dock\` and \`.panel\` are \`position: relative\`, unscaled, \`width: 100%\`. The full multi-repo panel is shown unclipped, no right-edge crop |
| Pill on mobile | When collapsed, the panel is hidden and the collapsed pill is centered in the stage (\`margin: 18px auto\`, dock min-height 120 px) |
| States | Top padding 72 px. Grid 2×2, gap 32 px 24 px, padding-top 28 px |
| Trust | Top padding 72 px. One column, gap 22 px, padding-top 32 px. Heading 28 px, prose 16 px |
| Close | Padding 80 px top, 72 px bottom. Heading 32 px |
| Footer | Column, left-aligned, gap 10 px |

---

## 8. Acceptance checklist

- [ ] The six original blocks, in order, plus the Support / Tip section after the closing CTA and above the footer. No cards, badges, metrics, testimonials, logo walls or emoji.
- [ ] Desktop stage has no editor or terminal window and no desktop icons.
- [ ] The interactive preview toolbar sits above the stage and is fully visible above the fold at both 1440×900 and 1920×1080.
- [ ] At 1920×1080 the toolbar, the full 1160 × 440 px stage and the taskbar fit above the fold; at 1440×900 the toolbar and the whole open AgentDock panel are above the fold. \`?view=pill\` shows the collapsed pill above the taskbar.
- [ ] All four scenes (\`Needs you\`, \`Coding\`, \`In review\`, \`Merged\`) show both \`agentdock\` and \`revlog\`, and \`Expanded\` / \`Pill\` plus clicking the dock toggle the view.
- [ ] H1, sub and the \`Free & open source\` meta line match the copy exactly; "Connects in seconds" appears nowhere.
- [ ] Panel header is icon-only: counts left, Pin + Settings right, no Lock, no summary sentence.
- [ ] Coding status line is never truncated; model and effort sit under the track with steps and ref on the right.
- [ ] Needs input icon is the S3 diamond everywhere, never a bullseye.
- [ ] Trust block contains the three approved plain-English paragraphs of Block 5, exact. "read-only token" appears nowhere. No auto-update claim. No visible copy mentions MIT or a license, an unsigned installer, SmartScreen, a security prompt (single exception, exact: "macOS: the app isn't notarized yet. On first launch, allow it once in System Settings → Privacy & Security → Open Anyway."), Rust, the \`gh\` CLI, Tauri, WebView, a cloud relay or read queries. The footer has no \`MIT License\` link and keeps the \`Sponsor\` link.
- [ ] Links point to the targets listed above.
- [ ] Click, query params and scene switching behave as in section 6; focus rings visible; reduced motion disables transitions.
- [ ] At 390 px: calm hero (nav 56 px, 52 px top padding, 34 px H1 on 3 lines), stacked CTA, one quiet header line (\`Interactive preview\` + \`Show pill\` / \`Show panel\`) over one 4-segment bar, unclipped mobile-native AgentDock stage with no desktop crop, 2×2 states, stacked trust, \`scrollWidth === 390\`.
- [ ] Footer includes the subtle \`Sponsor\` link to \`https://github.com/sponsors/ClementGeyer\` with \`target="_blank"\` and \`rel="noopener noreferrer"\`.

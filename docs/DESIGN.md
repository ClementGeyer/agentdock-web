# agentdock-web — Design

Source of truth: the approved prototype \`index.html\` (AgentDock V1 landing page). Implement the site from this document alone. Where this document and a habit disagree, this document wins.

The page is a static, single-route promotional site for **agentdock**, a free MIT Windows desktop pill that follows GitHub issues from queued to merged. It has exactly **six blocks**, in this order, and nothing else:

1. Minimal top nav
2. Editorial hero
3. Windows 11 desktop stage with the real V1 AgentDock
4. Four states in one row
5. Local-first / MIT trust block
6. Closing download CTA + footer

---

## 1. Visual direction and restraint

High-craft dark-minimal, at the level of Alcove, Linear and Ghostty. Typography, spacing, one quiet light from above, and the real product on a Windows desktop carry the page. Decoration does not.

### Hard bans

- No generic SaaS feature-card grids. No cards of icon + heading + text as page structure.
- No heavy bordered boxes around copy. The only bordered surfaces are the desktop frame, the AgentDock pill and panel (product chrome), and the small nav \`Download\` outline.
- No eyebrow or kicker pill badges above any heading. No section numbers.
- **No fake background editor, terminal or browser window inside the desktop stage.** The desktop is wallpaper, taskbar and AgentDock only. No desktop icons.
- No fake metrics, star counts, testimonials, customer logos or logo walls.
- No emoji. No gradient text. No neon glows or colored glow blobs.
- Never write "read-only token". The only approved phrasing is: *agentdock only sends read queries, and the token stays in the Rust process.*
- No auto-update claims. No Windows 10/11 version claims beyond "Windows".
- No scroll-triggered entrance animations on sections.

### Browser surfaces

- \`color-scheme: dark\`.
- Text selection: background \`rgba(208,215,227,0.22)\`, text \`#fff\`.
- Keyboard focus: \`:focus-visible { outline: 2px solid #D0D7E3; outline-offset: 3px; border-radius: 6px; }\`
- Links inherit color and have no underline.
- Page metadata: \`<title>agentdock — Track your coding agent fleet from your desktop.</title>\`, description \`A small Windows pill that follows every issue from queued to merged.\`, \`lang="en"\`.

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
| Faint metadata | \`#8A909C\` | Meta line, preview capsule, footer, queue hint, model line | 6.35:1 |
| Inline code | \`#D0D7E3\` | \`gh\` in running text | 14.07:1 |
| Hairline | \`rgba(255,255,255,0.08)\` | Section rules, footer rule, taskbar top edge | decorative |
| Frame rim | \`rgba(255,255,255,0.10)\` | 1 px ring around the desktop frame | decorative |
| Nav Download outline | \`rgba(255,255,255,0.12)\`, hover \`rgba(255,255,255,0.22)\` | Inset 1 px ring | decorative |
| Control separator | \`rgba(255,255,255,0.12)\` | Vertical rule in the preview capsule | decorative |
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
- Mono: \`"JetBrains Mono", ui-monospace, "Cascadia Mono", Consolas, monospace\`. Weights 400, 500. Used only for \`gh\`.
- Product UI inside the stage: \`"Geist", "Segoe UI", <sans>\`; product numerals and refs: \`"Geist Mono", ui-monospace, monospace\`.
- Taskbar: \`"Segoe UI", <sans>\`.
- Body base: \`400 16px/1.6\` sans, \`#F5F7FA\`. Antialiased, \`text-rendering: optimizeLegibility\`.
- Inline \`code\`: mono, \`0.88em\`, weight 500, \`#D0D7E3\`. In the meta line, \`code\` is 12 px and \`#8A909C\`.

### Scale (desktop)

| Element | Size | Weight | Line-height | Tracking | Color |
|---|---|---|---|---|---|
| Nav wordmark | 16 px | 500 | inherited | \`-0.015em\` | \`#F5F7FA\` |
| Nav links | 14 px | 500 | inherited | — | \`#A1A7B3\`, \`Download\` \`#F5F7FA\` |
| H1 | \`clamp(38px, 4.4vw, 60px)\` | 600 | 1.04 | \`-0.035em\` | \`#F5F7FA\`, \`text-wrap: balance\` |
| Hero sub | 17 px | 400 | 1.6 | — | \`#A1A7B3\`, \`text-wrap: pretty\` |
| Primary button | 15 px | 500 | — | \`-0.005em\` | \`#050507\` on \`#F5F7FA\` |
| Secondary link | 15 px | 500 | — | — | \`#A1A7B3\` |
| Meta line | 13 px | 400 | — | \`0.005em\` | \`#8A909C\` |
| Preview capsule | 13 px | 500 | 1 | — | \`#8A909C\`, pressed \`#F5F7FA\` |
| State title | 16 px | 500 | — | \`-0.01em\` | \`#F5F7FA\` |
| State sentence | 14.5 px | 400 | 1.6 | — | \`#A1A7B3\` |
| Trust heading | 34 px | 600 | 1.12 | \`-0.03em\` | \`#F5F7FA\` |
| Trust prose | 17 px | 400 | 1.6 | — | \`#A1A7B3\`; required sentence \`#F5F7FA\`, weight 500 |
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

## 4. Layout, rhythm and the six blocks

### Containers

- \`.wrap\`: \`width: min(1080px, 100% - 64px)\`, centered. Used by nav, hero, states, trust, close, footer.
- Stage block: \`width: min(860px, 100% - 64px)\`, centered. **860 px is deliberate**: at 1440×900 the whole desktop frame, the open panel and the taskbar fit above the fold under the hero.
- Hero H1 measure: max 900 px. Hero sub measure: max 700 px. Trust prose: max 600 px.

### Vertical rhythm (desktop)

| Boundary | Spacing |
|---|---|
| Nav height | 60 px |
| Hero padding | 8 px top, 18 px bottom |
| H1 → sub | 16 px |
| Sub → actions | 20 px |
| Actions → meta | 14 px |
| Frame → preview capsule | 16 px (8 px at desktop widths ≥ 761 px, so the stage and capsule sit above the 900 px fold) |
| Stage → states | 120 px top padding on states |
| States → trust | 120 px top padding on trust |
| Trust → close | 128 px top padding on close |
| Close bottom | 120 px |

### Block 1 — Minimal top nav

- Flex row, space-between, vertically centered, 60 px tall. No border, no background.
- Left: \`agentdock\`, lowercase wordmark, links to \`#\`.
- Right: \`GitHub\` → \`https://github.com/ClementGeyer/agentdock\`, then \`Download\` → \`https://github.com/ClementGeyer/agentdock/releases/latest\`. Gap 26 px.
- \`Download\` is understated: padding 7 px 14 px, radius 8 px, inset ring \`rgba(255,255,255,0.12)\`. Hover: background \`rgba(255,255,255,0.04)\`, ring \`rgba(255,255,255,0.22)\`. \`GitHub\` hover: \`#F5F7FA\`. Transitions 160 ms.
- \`<nav aria-label="Primary">\`.

### Block 2 — Editorial hero

Centered.

- H1, exact: \`Track your coding agent fleet from your desktop.\`
  Desktop line break after "fleet": \`Track your coding agent fleet\` / \`from your desktop.\` (a \`<br>\` hidden at ≤ 760 px).
- Sub, exact: \`A small Windows pill that tracks every issue from queued to merged — what your agents are coding, which checks failed, and what is waiting on you.\`
  Agent-agnostic. No \`gh\` in the hero. Desktop line break after the em dash; that break is hidden at ≤ 760 px.
- Actions, centered, gap 26 px:
  - Primary: \`Download for Windows\` with a 16 px Windows logo glyph → \`https://github.com/ClementGeyer/agentdock/releases/latest\`. Height 46 px, padding 0 20 px, radius 10 px, fill \`#F5F7FA\`, ink \`#050507\`, shadow \`0 1px 0 rgba(255,255,255,0.6) inset, 0 10px 30px -12px rgba(245,247,250,0.28)\`. Hover: \`#fff\`, \`translateY(-1px)\`. Transition 160 ms, easing \`cubic-bezier(0.22, 1, 0.36, 1)\`.
  - Windows glyph path (viewBox \`0 0 16 16\`, \`fill="currentColor"\`): \`M1.2 2.9 6.9 2.1v5.5H1.2V2.9Zm6.5-.9 7.1-1v6.6H7.7V2Zm0 6.4h7.1V15l-7.1-1V8.4Zm-6.5 0h5.7v5.5l-5.7-.8V8.4Z\`
  - Secondary: \`View on GitHub →\` → \`https://github.com/ClementGeyer/agentdock\`. The arrow moves \`translateX(3px)\` on hover (200 ms).
- Meta line under the actions, exact: \`Free & open source · Connects in seconds\`. Do not include \`Windows\`, \`MIT\`, or \`Requires gh\`.

### Block 3 — Windows 11 desktop stage

\`<section aria-label="AgentDock on a Windows 11 desktop">\`.

#### Frame

- \`aspect-ratio: 16 / 9.2\`, radius 18 px, \`overflow: hidden\`, \`container-type: inline-size\`.
- Shadow: \`0 0 0 1px rgba(255,255,255,0.10), 0 1px 0 rgba(255,255,255,0.06) inset, 0 40px 90px -30px rgba(0,0,0,0.85), 0 18px 40px -24px rgba(0,0,0,0.7)\`.

#### Desktop canvas

- Authored at **1040×598 px** and scaled to the frame: \`transform: scale(calc(100cqw / 1040px))\`, \`transform-origin: 0 0\`. All product and taskbar dimensions below are authored pixels.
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

#### Preview capsule

A compact floating hairline capsule, centered under the frame. It replaces the old control strip (\`Expanded panel\` · \`Collapsed pill\` | \`Needs you\` · \`Coding\` · \`All asleep\`). There is no \`All asleep\` control.

\`Needs you\` | \`Coding\` | \`Show pill\` / \`Show panel\`

- Wrapper: \`role="group" aria-label="Preview controls"\`. \`display: flex\`, centered, \`width: max-content\`, \`margin: 16px auto 0\`, \`padding: 3px\`, \`border-radius: 999px\`, background \`rgba(11, 11, 15, 0.72)\`, hairline \`box-shadow: inset 0 0 0 1px rgba(255,255,255,0.08)\`.
- Scene group: \`role="group" aria-label="Dock state"\`, inline-flex, gap 2 px.
  - \`Needs you\`: 12×12 diamond mark, then the label. The mark is the S3 diamond, stroke \`#F87171\`.
  - \`Coding\`: 13×11 three-slash mark, then the label.
  - Marks are \`opacity: 0.55\`; the pressed scene mark is \`opacity: 1\`.
- Buttons: inline-flex, gap 7 px, height 30 px, padding 0 12 px, no border, radius 999 px, transparent background, \`#8A909C\`, \`500 13px/1\` Inter, letter-spacing -0.005em. Hover: \`#A1A7B3\`. Transition color and background 150 ms.
- Pressed scene button (\`aria-pressed="true"\`): background \`#181A20\`, color \`#F5F7FA\`, \`box-shadow: inset 0 0 0 1px rgba(255,255,255,0.06)\`.
- Separator between the scene group and the view toggle: 1×14 px, margin \`0 4px 0 6px\`, \`rgba(255,255,255,0.10)\`.
- View toggle: one button. Label is \`Show pill\` while the panel is open, and \`Show panel\` while the pill is shown. Padding \`0 12px 0 10px\`, color \`#A1A7B3\`; hover \`#F5F7FA\`.
- Direct click on the dock itself still toggles: clicking the collapsed pill opens the panel; clicking the open panel closes it back to the pill.

### Block 4 — Four states in one row

- Top padding 120 px. Row: \`grid-template-columns: repeat(4, 1fr)\`, gap 40 px, \`border-top: 1px solid rgba(255,255,255,0.08)\`, padding-top 40 px. **No boxes, no backgrounds.**
- Each column: 16×16 px status icon (margin-bottom 18 px), title, one sentence.
- \`<section aria-label="The four states">\`.

| Icon | Title | Sentence |
|---|---|---|
| S3 diamond | Needs you | Checks failed, or Claude is waiting on your answer. |
| \`///\` | Working | Claude is coding. Open the panel to see the current step. |
| Haloed dot | Done | The pull request merged and the issue is closed. |
| Plump moon | Asleep | Nothing is queued or running, so the pill shrinks to a moon. |

### Block 5 — Local-first and MIT trust

- Top padding 120 px. Two columns \`1fr 1.35fr\`, gap 64 px, \`border-top: 1px solid rgba(255,255,255,0.08)\`, padding-top 48 px. No cards.
- Left: heading \`Local by design.\` / \`Open source.\` (line break between).
- Right, three paragraphs, 18 px apart:
  1. \`agentdock reads GitHub through the gh login already on your machine. There is no GitHub App, no cloud relay, and no account of its own. \`**\`agentdock only sends read queries, and the token stays in the Rust process.\`**\`gh\` in mono. The bold sentence is required verbatim.
  2. \`It is free and MIT licensed, so you can read the source or build it yourself.\`
  3. \`The V1 Windows installer is unsigned, so Windows SmartScreen may ask once on first run.\`

### Block 6 — Closing CTA and footer

- Close: padding 128 px top, 120 px bottom, centered. Heading \`Keep your agents in sight.\` Then the same actions row as the hero: \`Download for Windows\` → \`https://github.com/ClementGeyer/agentdock/releases/latest\`, \`View on GitHub →\` → \`https://github.com/ClementGeyer/agentdock\`.
- Footer: \`border-top: 1px solid rgba(255,255,255,0.08)\`. Inner row space-between, padding 26 px top, 30 px bottom, 13 px, \`#8A909C\`. Hover links \`#F5F7FA\`.
  - Left: \`Built by Clément Geyer (@cge_dev)\`, linked to \`https://x.com/cge_dev\`.
  - Right, gap 22 px: \`clementgeyer.com\` → \`https://clementgeyer.com\`; \`GitHub\` → \`https://github.com/ClementGeyer/agentdock\`; \`MIT License\` → \`https://github.com/ClementGeyer/agentdock/blob/main/LICENSE\`; subtle \`Sponsor\` → \`https://github.com/sponsors/ClementGeyer\`, with \`target="_blank"\` and \`rel="noopener noreferrer"\`. Same size and color as the other footer links.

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

**Coding row mark**, 14×14: \`<circle cx="7" cy="7" r="3" fill="currentColor"/>\`, \`#F2B457\`.

### Collapsed pill

- \`<button aria-label="Open AgentDock">\`. Absolute bottom-right of the dock.
- Height 30 px, padding 0 12 px, radius 999 px, fill \`#050507\`, border \`1px solid #6E7785\`, shadow \`0 10px 26px -10px rgba(0,0,0,0.8)\`.
- Hover border \`#848D9C\`.
- Segment: icon + count, gap 6 px. Divider between segments: 1×14 px, margin 0 10 px, \`#6E7785\` at 0.7.
- Asleep variant: height 24 px, gap 6 px, border \`#4C5361\`, content \`[moon 14] 3 asleep\`.
- When the panel is open the pill fades out: opacity 0, \`scale(0.96)\`, no pointer events. Transition \`opacity 120ms linear, border-color 120ms linear, transform 260ms cubic-bezier(0.22, 1, 0.36, 1)\`, origin bottom-right.

| Scene | Pill content |
|---|---|
| Needs you | \`[diamond] 1 │ [///] 1 │ [done] 1\` |
| Coding | \`[///] 2 │ [done] 1\` |
| All asleep | \`[moon] 3 asleep\` |

### Expanded panel

- Width **380 px**, fill \`#050507\`, border \`1px solid #6E7785\`, radius **14 px**, \`overflow: hidden\`.
- Shadow \`0 30px 60px -18px rgba(0,0,0,0.85), 0 8px 20px -10px rgba(0,0,0,0.6)\`.
- Closed: opacity 0, \`translateY(6px) scale(0.97)\`, no pointer events. Open: opacity 1, no transform. Transition \`opacity 160ms linear, transform 320ms cubic-bezier(0.3, 0.15, 0, 1)\`, origin bottom-right.
- \`role="dialog" aria-label="AgentDock panel"\`.

**Header — icon-only.** Min height 50 px, padding \`8px 8px 8px 16px\`, bottom border \`1px solid #26282E\`.
- Left: state counts, gap 9 px; each segment icon + count, gap 5 px.
  - Needs you: \`[diamond] 1   [///] 1   [done] 1\`
  - Coding: \`[///] 2   [done] 1\`
  - All asleep: \`[moon 14] 3 asleep\`
- Right: **Pin** and **Settings** only. **No Lock. No summary headline such as "1 task being coded".**
- Icon buttons: 32×32 px, radius 8 px, \`#8A909C\`; hover \`#141419\` background, \`#F5F7FA\`. Pinned Pin is \`#F2B457\`.
- Pin icon, viewBox 16, stroke \`currentColor\` 1.4, round caps/joins: \`M6 2.5h4l-.6 4 2.1 2.3H4.5l2.1-2.3L6 2.5ZM8 8.8v4.7\`. \`aria-pressed="true"\`, \`aria-label="Unpin"\`.
- Settings icon, same stroke: \`M2.5 5h5M11.5 5h2M2.5 11h2M8.5 11h5\`, circles \`cx 9.5 cy 5 r 1.8\`, \`cx 6.5 cy 11 r 1.8\`. \`aria-label="Settings"\`. Decorative in the mockup.

**Body.** Padding 8 px 0.
- Repo block: margin 0 8 px, radius 10 px, fill \`#0B0B0F\`, border \`1px solid #2c3140\`.
- Repo band: padding 6 px 12 px, weight 600, background \`#1a1d28\`, text \`#c9d0e2\`. Label \`agentdock\`.

**Task row.** Grid \`14px minmax(0, 1fr)\`, column gap 9 px, padding \`7px 12px 10px\`. Mark in column 1, \`margin-top: 2px\`. Rows after the first: top \`1px solid rgba(255,255,255,0.04)\`.

*Failed row (Needs you scene):*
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
- Needs you scene and Coding scene, row 1: \`Move model and effort under track\` … \`4m 23s\` / \`Coding · Read the docs and update status icons\` / track (segment 1 full, segment 2 \`scaleX(0.43)\`) / \`Claude Opus 5.6 · xhigh\` … \`3/7  #45\`.
- Coding scene, row 2: \`Soften the collapsed pill outline\` … \`1m 08s\` / \`Coding · Update rim tokens in styles.css\` / track (segment 2 \`scaleX(0.25)\`) / \`Claude Sonnet 5.6 · high\` … \`1/4  #46\`.

**Progress track.** Four segments, columns \`1fr 4fr 3fr 1fr\` (queued, coding, review, merged), gap 3 px. Each segment 2 px tall, radius 1 px, base \`#3a3f4a\`, \`overflow: hidden\`. Fill \`<i>\` from the left via \`scaleX\`, opacity 0.6. On the failed row the track is absolute: \`left: 0; right: 12px; bottom: 3px\`.

**Queue hint.** \`1 more task in queue\`, padding \`5px 12px 6px 35px\`, top \`1px solid rgba(255,255,255,0.04)\`. Shown in Needs you and Coding scenes.

**All asleep scene.** Three asleep repo blocks stacked with 8 px gaps: \`agentdock\`, \`portfolio_2026\`, \`freelance-hub\`. Asleep styling: border \`#23262e\`, band \`#121318\`, text \`#8A909C\`, weight 500.

---

## 6. Interaction and accessibility

State lives on the dock element: \`data-open\` (present = panel open) and \`data-scene\` (\`needs\` | \`coding\`). The asleep artwork may stay in the markup, but nothing in the capsule or the query string selects it.

| Trigger | Result |
|---|---|
| Page load, no query | Panel open, scene \`needs\` |
| \`?view=pill\` | Panel closed, pill visible |
| \`?scene=coding\` / \`?scene=needs\` | Selects that scene |
| \`?scene=asleep\` or any other unknown scene | Ignored; scene stays \`needs\` |
| Click pill | Opens the panel |
| Click the open panel | Closes it back to the pill |
| Capsule view toggle | Toggles open and closed. Label \`Show pill\` when open, \`Show panel\` when closed |
| Capsule \`Needs you\` / \`Coding\` | Switch scene; open/closed state unchanged |

- Scene buttons reflect the active scene with \`aria-pressed\`. The view toggle label follows the open/closed state.
- Pin and Settings stay in the panel header. They are not preview controls.
- Scene visibility: only the active scene's content renders, in both pill and panel.
- Keyboard: pill, Pin, Settings and control buttons are real \`<button>\`s and reachable by Tab, with the shared focus ring. Enter/Space activate them.
- Accessible names: \`Open AgentDock\` (pill), \`Unpin\` (Pin), \`Settings\`, \`Primary\` (nav), \`Preview controls\`, \`AgentDock on a Windows 11 desktop\`, \`The four states\`. Decorative SVGs and the taskbar are \`aria-hidden="true"\`.
- \`prefers-reduced-motion: reduce\`: all transitions off (\`* { transition: none !important; }\`). Hover delays may stay; nothing moves.

---

## 7. Responsive and mobile

One breakpoint: **\`max-width: 760px\`**. Verified at 390×844. No horizontal overflow at 390 px (\`body { overflow-x: hidden }\` is a guard, not a fix).

| Area | ≤ 760 px |
|---|---|
| Containers | \`.wrap\` and stage: \`calc(100% - 40px)\` (20 px side gutters) |
| Nav | Height 64 px |
| Hero | Padding 28 px top, 32 px bottom. H1 40 px, line-height 1.06, natural wrap (desktop break hidden). Sub 16.5 px, margin-top 20 px, natural wrap |
| Actions | Stacked column, gap 16 px, margin-top 26 px. Button height 44 px, padding 0 16 px, 14.5 px |
| Desktop frame | Radius 14 px, **\`aspect-ratio: 350 / 384\`** |
| Desktop canvas | Close-up of the bottom-right corner: \`transform: scale(0.64)\`, \`transform-origin: 100% 100%\`, \`left: auto; right: 0; top: auto; bottom: 0\`. The panel stays legible |
| Taskbar on mobile | Centered Start/app cluster hidden (\`display: none\`) so no glyph is sliced at the left edge. Tray and clock remain |
| Preview capsule | Stays one row. Margin-top 14 px. Buttons height 28 px, padding 0 10 px, 12.5 px |
| States | Top padding 88 px. Grid 2×2, gap 36 px 28 px, padding-top 32 px |
| Trust | Top padding 88 px. One column, gap 22 px, padding-top 36 px. Heading 28 px, prose 16 px |
| Close | Padding 96 px top, 88 px bottom. Heading 34 px |
| Footer | Column, left-aligned, gap 10 px |

The product UI inside the stage keeps its authored proportions; only the canvas scale changes.

At desktop widths (≥ 761 px), tighten the hero just enough that the stage and the capsule sit above the 900 px fold: nav height 56 px, hero padding 2 px top and 6 px bottom, sub margin-top 12 px, actions margin-top 14 px, meta margin-top 10 px, capsule margin-top 8 px.

---

## 8. Acceptance checklist

- [ ] Exactly six blocks, in order. No cards, badges, metrics, testimonials, logo walls or emoji.
- [ ] Desktop stage has no editor or terminal window and no desktop icons.
- [ ] At 1440×900 the full desktop frame, open panel and taskbar are visible above the fold; \`?view=pill\` shows the collapsed pill above the taskbar.
- [ ] H1 and sub match the v2 copy exactly. The hero does not mention \`gh\`. The under-CTA line is exactly \`Free & open source · Connects in seconds\`.
- [ ] Panel header is icon-only: counts left, Pin + Settings right, no Lock, no summary sentence.
- [ ] Coding status line is never truncated; model and effort sit under the track with steps and ref on the right.
- [ ] Needs input icon is the S3 diamond everywhere, never a bullseye.
- [ ] Trust block contains the exact sentence "agentdock only sends read queries, and the token stays in the Rust process." and the unsigned installer line. "read-only token" appears nowhere. No auto-update claim.
- [ ] Links point to the targets listed above. The footer \`Sponsor\` link goes to \`https://github.com/sponsors/ClementGeyer\` with \`target="_blank"\` and \`rel="noopener noreferrer"\`.
- [ ] The capsule is \`Needs you\` | \`Coding\` | \`Show pill\` / \`Show panel\`, with no \`All asleep\`. Click, query params and scene switching behave as in section 6; clicking the dock toggles pill and panel; focus rings visible; reduced motion disables transitions.
- [ ] At 390 px: stacked hero actions, legible bottom-right stage crop, one-row preview capsule, 2×2 states, stacked trust, no horizontal overflow.

---

## 9. Components to reuse

| Component | File | Use |
|---|---|---|
| `Actions` | `components/actions.tsx` | `Download for Windows` button and `View on GitHub →` link (hero, closing CTA) |
| `NeedsInputIcon`, `WorkingIcon`, `DoneIcon`, `AsleepIcon` | `components/status-icons.tsx` | The four 16×16 status icons of section 5 |

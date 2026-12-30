---
name: gov-web-skill
description: Redesign Bangladesh gov portals in light লাল-সবুজ glass UI.
version: 1.0.0
author: redoy49
license: MIT
platforms: [linux, macos, windows]
metadata:
  tags: [bangladesh, gov-web, ui-system, hybrid-glass, accessibility, bdris, a2i]
---

# gov-web-skill — Bangladesh Government Portal Redesign System

Reusable design system, layout blueprint, icon spec, accessibility rules, and copy-paste Master Prompt derived from the `bdris.gov.bd` redesign (`redoy49/birth-death-gov`). Use it whenever redesigning or polishing any Bangladesh government website for civic clarity, mobile usability, WCAG 2.1 AA+, or the a2i UI Design Challenge.

---

## 1. Core Principles

- **Light Mode Only (Zero Dark/Black Chrome):** Never put `#0f172a` or dark slabs on the top utility bar, navbar, cards, or footer. Use a soft neutral mint-to-rose canvas with translucent white glass surfaces. For low-vision / high-legibility accessibility, provide a **Solid Mode** toggle (`body.reduced-transparency`) instead of a dark theme.
- **'71 লাল-সবুজ Civic Identity:** Pair Tailwind `emerald` (`#059669` / `#047857` / `#065f46`) with restrained `red`/`rose` (`#dc2626` / `#e11d48` / `#fff1f2`). Keep gradients subtle so the page feels dignified and official, never neon or candy-bright.
- **Hybrid Solid-Liquid Glass:** Main panels/headers use higher opacity (`80%–86%`) with soft blur for crisp text; inner cards/inputs use subtle alternating gradients with delicate `1.5px` gradient borders.
- **Pill-First Interactive Geometry:** Buttons, inputs, search bars, chips, tags, tabs, navbars, and icon cells all use `border-radius: 9999px` (`rounded-full`). Outer cards/banners use `24px` (`rounded-3xl`); inner tiles/radio-cards use `16px` (`rounded-2xl`).
- **Task-First, Zero Fluff:** Follow `/humanizer` copywriting — short natural Bangla sentences, zero em-dashes (`—`), zero duplicate CTAs, and real verified fees/laws/helplines (never fake social media links).

---

## 2. Exact CSS Design Tokens (`:root`)

```css
:root {
  /* ---- '71 লাল-সবুজ Civic Palette (Tailwind Emerald + Red/Rose) ---- */
  --gov-green: #059669;        /* emerald-600 */
  --gov-green-dark: #047857;   /* emerald-700 */
  --gov-green-deep: #065f46;   /* emerald-800 */
  --gov-green-light: #ecfdf5;  /* emerald-50 */
  --gov-green-border: #a7f3d0; /* emerald-200 */
  --gov-red: #dc2626;          /* red-600 */
  --gov-rose: #e11d48;         /* rose-600 */
  --gov-red-light: #fff1f2;    /* rose-50 */
  --gov-red-border: #fecdd3;   /* rose-200 */
  --gov-amber: #b45309;
  --gov-amber-light: #fffbeb;

  /* ---- Light Mode Only Canvas ---- */
  --bg-canvas: #ecfdf5;
  --bg-page-gradient: linear-gradient(135deg, #ecfdf5 0%, #fff1f2 48%, #f8fafc 100%);
  --bg-surface: #ffffff;
  --bg-subtle: #f1f5f9;
  --text-primary: #0f172a;
  --text-secondary: #334155;
  --text-muted: #475569;
  --border-subtle: rgba(203, 213, 225, 0.72);
  --border-strong: #cbd5e1;
  --ring-offset: #ecfdf5;

  /* ---- Hybrid Solid-Liquid Glass ---- */
  --glass-panel-bg: rgba(255, 255, 255, 0.80);
  --glass-panel-border: rgba(255, 255, 255, 0.78);
  --glass-panel-shadow: 0 14px 32px -10px rgba(5, 150, 105, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.92);
  --glass-card-bg: rgba(255, 255, 255, 0.56);
  --glass-card-border: rgba(167, 243, 208, 0.60);
  --glass-nav-bg: rgba(255, 255, 255, 0.86);
  --glass-nav-stroke: rgba(167, 243, 208, 0.72);

  /* ---- Balanced Alternating '71 Card Gradients & Borders ---- */
  --grad-bg-gr: linear-gradient(135deg, rgba(236, 253, 245, 0.56) 0%, rgba(255, 255, 255, 0.88) 54%, rgba(255, 241, 242, 0.42) 100%);
  --grad-bg-rg: linear-gradient(135deg, rgba(255, 241, 242, 0.46) 0%, rgba(255, 255, 255, 0.88) 54%, rgba(236, 253, 245, 0.54) 100%);
  --grad-border-gr: linear-gradient(135deg, rgba(16, 185, 129, 0.36) 0%, rgba(225, 29, 72, 0.24) 100%);
  --grad-border-rg: linear-gradient(135deg, rgba(225, 29, 72, 0.24) 0%, rgba(16, 185, 129, 0.36) 100%);

  /* ---- Strict Radius Hierarchy ---- */
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 24px;
  --radius-xl: 24px;

  /* ---- Typography ---- */
  --font-bangla: 'Tiro Bangla', 'Noto Sans Bengali', serif;
  --font-ui: 'Inter', 'Tiro Bangla', system-ui, -apple-system, sans-serif;
  --container-max: 1200px;
}
```

### Gradient Card + Gradient Border Pattern (Zero Pseudo-Elements)
```css
.card-gr {
  border: 1.5px solid transparent;
  background: var(--grad-bg-gr) padding-box, var(--grad-border-gr) border-box;
  border-radius: var(--radius-md);
}
.card-rg {
  border: 1.5px solid transparent;
  background: var(--grad-bg-rg) padding-box, var(--grad-border-rg) border-box;
  border-radius: var(--radius-md);
}
```
Alternate `.card-gr` and `.card-rg` across adjacent service tiles, step cards, info cards, and form cards. Keep step number badges consistent across all steps (`linear-gradient(135deg, #059669 0%, #047857 100%)` — do not paint one step red unless conveying an error/alert).

### Seamless Ambient Orbs (Never `position: fixed`)
Use `position: absolute` inside `body { position: relative; overflow-x: clip; }` with soft `#a7f3d0` & `#fecdd3` orbs (`opacity: 0.22; filter: blur(130px);`). Never use `position: fixed` or `background-attachment: fixed`, because full-page screenshots and PDF captures clip fixed layers at `100vh` (leaving a harsh horizontal seam).

---

## 3. Typography & Icons

### Font Pairing
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Tiro+Bangla:ital@0;1&display=swap" rel="stylesheet" />
```
- **Bangla prose & headings:** `'Tiro Bangla', 'Noto Sans Bengali', serif`
- **Latin labels, numerals, badges, UI pills:** `'Inter', 'Tiro Bangla', system-ui, sans-serif`
- **Base body size:** `16px` (`line-height: 1.6`), scaled by `data-font-scale="sm|lg"` (`14px` / `18px`).
- **Editorial highlight:** Wrap a key phrase in `<em>` inside `.inner-hero__title` styled in emerald `#047857` italic.

### Lucide Icon System (No Emojis, No Raw Text Arrows)
Load Lucide via CDN (`<script src="https://unpkg.com/lucide@latest"></script>` + `lucide.createIcons();`) and inline the core UI paths for zero-flicker crispness:

- **`arrow-right`:** `<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>`
- **`arrow-left`:** `<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>`
- **`circle-check` (Emerald `#059669` checklists):** `<circle cx="12" cy="12" r="10"/><path d="m16 9-5.5 5.5L8 12"/>`
- **`triangle-alert` (Amber `#b45309` warnings):** `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`
- **Custom `<select>` chevron (inset `16px` from right):**
  ```css
  select.input-field {
    appearance: none;
    -webkit-appearance: none;
    padding-right: 44px;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23047857' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 16px center;
    background-size: 18px 18px;
  }
  ```

Action button icon pairings:
- New Application: `file-plus-2`
- Office Login: `log-in`
- Search: `search` (icon + label on Desktop, circular `44×44px` icon-only on Mobile)
- Verify / Track: `shield-check`
- Print / Download: `printer`
- Laws / Rules / Guide / FAQ rows (left icon): `scale`, `book-open`, `file-text`, `message-circle-question`
- Helpline `tel:` pills: `phone`, `headphones`

---

## 4. Layout Blueprints (Desktop `1440px` & Mobile `390px`)

### Top Accessibility Bar (`.a11y-bar`)
- Light mint glass strip (`rgba(236, 253, 245, 0.88)` + `border-bottom: 1px solid rgba(167, 243, 208, 0.72)`).
- Desktop: Gov identity with red dot left; nested round-full `A- | A | A+` pill group (`padding: 3px; gap: 2px;`, zero square fills), `সলিড মোড`, `রিডিং গাইড`, and `বাংলা | EN` with a thin `1px` vertical divider (`.lang-divider`) right.
- Mobile (`<= 768px`): Hide `.a11y-bar__gov` line; center `.a11y-controls` on **1 compact single row** (`min-height: 30px; padding: 3px 9px; font-size: 0.7rem;`). Keep visible at top (never hide inside the menu) so static PDF judges immediately see accessibility controls.

### Floating `rounded-full` Navbar (`.site-header`)
- **Desktop:** Centered floating glass capsule (`max-width: 1240px; width: calc(100% - 32px); margin: 12px auto 0; border-radius: 9999px; min-height: 64px;`). Official circular seal + title left, `rounded-full` nav links center, icon+text CTAs right.
- **Mobile (`<= 768px`):** Compact floating capsule (`min-height: 48px; border-radius: 9999px;`), circular `32px` logo + short acronym (e.g., `BDRIS`) left, circular `36×36px` icon-only hamburger button right. When drawer opens, switch capsule radius to `24px`.

### Homepage Hero (`index.html`)
- Desktop grid: `grid-template-columns: 0.95fr 1.05fr; gap: 36px;` (generous illustration weight on right).
- No duplicate CTA buttons if the same actions already live in the navbar and the Quick Verify card directly below.
- Compact pill search bar (`max-width: 460px; border-radius: 9999px;`).
- Popular service chips wrap visibly on Mobile (never clip off-screen with hidden horizontal scroll for PDF captures).
- Key 2–3 word positive phrase wrapped on Desktop line 2 in emerald (`--gov-green-dark`).

### Quick Verify Card & Service Tiles
- Desktop `#verify-id` input `min-width: 340px;` alongside date picker and emerald `যাচাই করুন` button.
- Tabbed service tiles (`3-col` Desktop, `2-col` Tablet, `1-col` Mobile). Circular `44×44px` `.tile__icon` alternating emerald/rose, `rounded-full` `.tile__tag` (use soft rose tint for `"জনপ্রিয়"`), hover slide on `arrow-right`.
- Hide verbose currency qualifiers on narrow Mobile fee pills (e.g., `১ মার্কিন ডলার` → `১ ডলার`) with `white-space: nowrap;`.
- Law/FAQ rows: slim single-line `rounded-full` pills (`white-space: nowrap; text-overflow: ellipsis;` on Mobile).

### Inner Page Soft Grid Banner (`application.html`)
- Replace heavy photos on form/guide pages with a soft `rounded-3xl` grid-lined pastel banner:
  ```css
  background:
    linear-gradient(to right, rgba(5, 150, 105, 0.05) 1px, transparent 1px) padding-box,
    linear-gradient(to bottom, rgba(5, 150, 105, 0.05) 1px, transparent 1px) padding-box,
    linear-gradient(125deg, rgba(236, 253, 245, 0.92) 0%, rgba(255, 255, 255, 0.92) 55%, rgba(255, 241, 242, 0.62) 100%) padding-box,
    var(--grad-border-gr) border-box;
  background-size: 32px 32px, 32px 32px, 100% 100%, 100% 100%;
  ```
- On Mobile (`<= 768px`), lock to `aspect-ratio: 16 / 9;` (Tailwind `aspect-video`), keep the 2 status pills on 1 single line, trim heading to `1.32rem`, and shorten subtitle to 1–2 concise lines so the stepper and prep card show above the fold.
- Age-tier / category tabs use a 3-column inline grid (`grid-template-columns: repeat(3, 1fr); border-radius: 9999px;`) on Mobile so wrapped tabs never distort into a giant oval.
- Form footer buttons stay side-by-side (`left: back`, `right: next`) on both Desktop and Mobile.

### 5-Item Mobile Bottom Navbar (Icon-Only + Center Emerald FAB)
- Shown only on `<= 768px` (`position: fixed; bottom: max(12px, env(safe-area-inset-bottom, 0px)); max-width: 340px; height: 54px; border-radius: 9999px;`).
- 5 most-used actions with `aria-label` & `title`, exact `42×42px` circular emerald active pill, elevated `44×44px` center FAB (`margin-top: -18px; border: 2.5px solid #ffffff;`).
- For full-page screenshots / PDF exports, switch `.mobile-bottom-nav` to `position: static; margin: 16px auto;` so it sits cleanly below the footer without overlapping mid-page.

### Footer
- Light hybrid glass (never dark/black).
- Desktop: 3-column grid (ministry info + clickable `tel:` helpline pills, citizen services, policies).
- Mobile (`<= 768px`): Brand spans full width (`grid-column: 1 / -1;`), followed by a balanced **2-column link grid** (`grid-template-columns: 1fr 1fr;`). Include social links only if verified on the real official portal.

---

## 5. Accessibility & Gotchas Checklist

- [ ] `<html lang="bn">`, `<main id="main-content">`, `.skip-link`, logical `<h1>` → `<h2>` → `<h3>`.
- [ ] `input[type="radio"], input[type="checkbox"] { accent-color: #059669; }` (never browser-default blue).
- [ ] `overflow-x: clip;` on `html, body` (never `overflow-x: hidden`, which breaks `position: sticky`).
- [ ] `[hidden] { display: none !important; }` (so `.tile-grid { display: grid }` cannot override hidden tab panels).
- [ ] `.hero__grid > * { min-width: 0; }` (prevents grid children with `nowrap` from causing mobile horizontal overflow).
- [ ] Reduced transparency (`@media (prefers-reduced-transparency: reduce)` + `body.reduced-transparency`), `:focus-visible` emerald outline, `forced-colors` support, mobile blur reduction (`blur(12px)`).
- [ ] Zero horizontal overflow verified programmatically (`scrollWidth <= innerWidth`) at `1440×900` and `390×844`.
- [ ] Final PDF matches exact competition rules: 4 pages (Homepage Desktop, Homepage Mobile, Inner Page Desktop, Inner Page Mobile), crisp & legible.

---

## 6. Master Prompt (Copy-Paste for Any Bangladesh Gov Website)

```text
Redesign [TARGET_GOV_URL] using the `gov-web-skill` design system (`skills/gov-web-skill/SKILL.md`).

Requirements:
1. Build pure zero-build HTML, CSS, and Vanilla JS with exactly 2 pages across 2 viewports:
   - `index.html` (Homepage — Desktop 1440px & Mobile 390px)
   - `inner.html` (Most important citizen service / application / guide page — Desktop 1440px & Mobile 390px)
   Keep all copy authentic, concise, natural Bangla (zero em-dashes, zero placeholder text, zero fake links). Audit the real site first and surface real fees, steps, laws, and helplines.

2. Visual System (Light Mode Only — NO dark/black bars anywhere):
   - '71 লাল-সবুজ civic palette: Tailwind emerald (#059669, #047857, #065f46, #ecfdf5, #a7f3d0) + restrained red/rose (#dc2626, #e11d48, #fff1f2, #fecdd3).
   - Soft canvas gradient: linear-gradient(135deg, #ecfdf5 0%, #fff1f2 48%, #f8fafc 100%) with soft `position: absolute` blurred orbs (never `position: fixed`).
   - Hybrid Solid-Liquid Glass cards with subtle alternating Green→Red and Red→Green gradients (`0.56 → white 0.88 → 0.42`) and delicate `1.5px` gradient borders. Consistent emerald step badges.
   - Strict pill geometry: `rounded-full` buttons, search bar, inputs, chips, tags, tabs, navbars, and law pills; `24px` outer panels, `16px` inner cards.
   - Typography: `Tiro Bangla` (Bangla) + `Inter` (Latin/numerals).
   - Icons: Lucide CDN + inline SVGs for `arrow-right`, `arrow-left`, `circle-check` (emerald checklists), `triangle-alert` (amber warnings), and custom emerald `chevron-down` on `<select>` (inset 16px). Zero emojis or browser-default blue controls (`accent-color: #059669`).

3. Navigation & Key Patterns:
   - Light mint top accessibility bar (`A- | A | A+` nested round-full pill, Solid Mode toggle, Reading Guide, `বাংলা | EN` with `1px` thin divider). On mobile, hide the gov subtitle line and center all 4 pills on 1 compact row.
   - Desktop: centered floating `rounded-full` capsule navbar (`max-width: 1240px`). Mobile: compact `48px` floating `rounded-full` navbar (`32px` logo + short acronym left, `36px` circular icon-only menu right).
   - Homepage hero: `0.95fr 1.05fr` desktop grid with custom text-free illustration, compact `460px` pill search bar, no duplicate CTA buttons, visible wrapped popular chips, inline `#verify-id` (`340px` desktop) quick check card, tabbed service tiles, 3-step guide, fee table, and single-line Law/FAQ pills.
   - Inner page: soft `rounded-3xl` grid-lined pastel banner (`aspect-ratio: 16/9` on mobile, 2 pills inline, concise mobile subtitle, italic emerald accent word), 4-step stepper, 3-col inline age/category tabs, accessible form, side-by-side back/next buttons, and sticky summary.
   - Mobile bottom navbar: 5-item icon-only floating pill (`max-width: 340px`, `54px` height, `42px` circular emerald active pill, elevated `44px` center FAB, `aria-label` & `title` on every item).
   - Light glass footer: 3-column desktop with clickable `tel:` helpline pills; balanced 2-column link grid on mobile.

4. Mandatory Verification before finishing:
   - Run Playwright on `1440×900` and `390×844` (`2x`) for both pages.
   - Assert `scrollWidth <= innerWidth` on all 4 views.
   - Confirm zero clipped text, zero wrapped nav/law pills, zero overlap from the mobile bottom nav (set `position: static` only for full-page PDF captures), and visually inspect every captured PNG.
```

# BDRIS Redesign — জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা

A light-mode, accessible, mobile-first redesign of Bangladesh's **Birth & Death Registration Information System** (`https://bdris.gov.bd`), built for the **a2i UI Design Challenge** (`challenge.gov.bd/bn/challenges/uichallenge`).

Built with pure **HTML**, **CSS**, and **Vanilla JavaScript** — zero build step, opens directly in any browser, and imports cleanly into Figma for editable frames and 4-page PDF submission.

- **Live Demo (Homepage):** https://bdris-gov.pages.dev
- **Live Demo (Inner Page):** https://bdris-gov.pages.dev/application

---

## Live Screens

| Homepage — Desktop (`1440px`) | Inner Page — Desktop (`1440px`) |
| :---: | :---: |
| ![Homepage Desktop](assets/previews/home-desktop.png) | ![Inner Page Desktop](assets/previews/inner-desktop.png) |

| Homepage — Mobile (`390px`) | Inner Page — Mobile (`390px`) |
| :---: | :---: |
| ![Homepage Mobile](assets/previews/home-mobile.png) | ![Inner Page Mobile](assets/previews/inner-mobile.png) |

---

## What Changed vs. Legacy `bdris.gov.bd`

The original portal (`bdris.gov.bd`) left ~80% of the homepage blank, buried all 14 services inside hover-only mega-menus, had two unlabeled competing mobile hamburgers, lacked accessible landmarks, and overflowed horizontally on both desktop and mobile (see full notes in [bdris-audit-report.md](bdris-audit-report.md)).

This redesign delivers:

- **2 Pages × 2 Viewports (Zero Horizontal Overflow):**
  - `index.html` — Task-first Homepage with search, instant certificate/status verification, tabbed Birth/Death service tiles, 3-step visual guide, upfront official fee table, and single-line legal/FAQ pills.
  - `application.html` — Inner Page (*নতুন জন্ম নিবন্ধন আবেদন ও প্রস্তুতি গাইড*) with a soft grid-lined hero banner (`16:9` `aspect-video` on mobile), 4-step progress stepper, interactive age-tier fee & document checklist (`০–৪৫ দিন`, `৪৫ দিন–৫ বছর`, `৫+ বছর`), accessible form with custom emerald `<select>` chevrons, and a sticky summary card.
- **Light Mode Only — '71 লাল-সবুজ Civic Palette:**
  - Soft emerald-to-rose canvas (`#ecfdf5 → #fff1f2 → #f8fafc`) with zero black/dark bars.
  - Subtle alternating Green → Red and Red → Green hybrid-glass card gradients paired with delicate `1.5px` gradient borders.
  - Consistent emerald (`#059669`) radios, checkboxes (`accent-color`), active pills, and step badges.
- **Hybrid Solid-Liquid Glass & Pill Hierarchy:**
  - Floating `rounded-full` capsule navbar on **Desktop** (`max-width: 1240px`) and compact `48px` `rounded-full` capsule navbar on **Mobile** (`BDRIS` wordmark + circular menu icon).
  - 5-item icon-only floating bottom navbar with a center elevated emerald FAB on Mobile (`হোম`, `যাচাই`, `আবেদন`, `সংশোধন`, `সহায়তা`).
  - `rounded-full` buttons, inputs, tabs, chips, and icon badges; `24px` outer panels and `16px` inner cards.
- **Universal Accessibility (WCAG 2.1 AA+):**
  - Persistent top accessibility bar: nested pill font scaling (`A- / A / A+`), **সলিড মোড** (`prefers-reduced-transparency` / `body.reduced-transparency`), **রিডিং গাইড**, and `বাংলা | EN` with a thin `1px` divider.
  - Skip-to-main-content link, `:focus-visible` emerald rings, `forced-colors` support, semantic ARIA attributes, and `accent-color: #059669`.
  - Bangla typography in **`Tiro Bangla`** paired with **`Inter`** for Latin/numerals.
  - Crisp **Lucide Icons** (CDN + exact inline SVGs for arrows, `circle-check`, `triangle-alert`, and `<select>` chevrons).

---

## Project Structure

```text
birth-death-gov/
├── index.html                  # Redesigned Homepage (Desktop & Mobile)
├── application.html            # Inner Page: New Birth Registration & Guide
├── styles.css                  # Design tokens, Hybrid Glass, responsive & a11y rules
├── app.js                      # Font scale, Solid Mode, Reading Guide, tabs, fee calc
├── assets/
│   ├── bdris-logo.png          # Official circular Registrar General seal
│   ├── hero-illustration.jpg   # Custom text-free civic hero illustration
│   └── previews/               # README preview PNGs (Desktop & Mobile)
├── skills/
│   └── gov-web-skill/
│       └── SKILL.md            # Reusable Bangladesh gov redesign skill + Master Prompt
├── bdris-audit-report.md       # Full live audit of legacy bdris.gov.bd
└── gov-websites-directory.md   # Directory of 180+ official Bangladesh gov websites
```

---

## Run Locally

No dependencies or build step required. Start any static server from the repo root:

```bash
python -m http.server 8765
```

Then open:
- Homepage: `http://localhost:8765/index.html`
- Inner Page: `http://localhost:8765/application.html`

Test Mobile (`390×844`) with browser DevTools (`F12` → `Ctrl + Shift + M`).

---

## Reusable Design System Skill

Want to redesign another Bangladesh government portal with the exact same visual system, accessibility controls, icons, and layout polish?

Read [skills/gov-web-skill/SKILL.md](skills/gov-web-skill/SKILL.md) — it documents every color token, CSS pattern, icon path, mobile rule, QA check, and includes a **ready-to-paste Master Prompt**.

---

## References

- Target portal: `https://bdris.gov.bd`
- Registrar General portal: `https://orgbdr.gov.bd`
- Competition brief: `https://challenge.gov.bd/bn/challenges/uichallenge`
- Hybrid Glass inspiration: `https://github.com/redoy49/modern-glass`

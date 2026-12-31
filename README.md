# BDRIS Redesign (জন্ম ও মৃত্যু নিবন্ধন তথ্য ব্যবস্থা)

A light-mode redesign of Bangladesh's Birth & Death Registration Information System (`https://bdris.gov.bd`), made for the 2026 a2i UI Design Challenge (`challenge.gov.bd/bn/challenges/uichallenge`).

It uses plain HTML, CSS, and vanilla JavaScript with no build step or framework. Open the files in a browser, host them anywhere static, or inspect the editable Figma file and 4-page PDF directly.

- Live Homepage: https://bdris-gov.pages.dev
- Live Inner Page: https://bdris-gov.pages.dev/application
- Editable Figma File: https://www.figma.com/design/awErpyhjZuJGdsqoHY5TF5
- 4-Page Submission PDF: [submission/BDRIS_UI_Challenge_4Pages.pdf](submission/BDRIS_UI_Challenge_4Pages.pdf)

---

## Previews

| Homepage, Desktop (1440px) | Inner Page, Desktop (1440px) |
| :---: | :---: |
| ![Homepage Desktop](assets/previews/home-desktop.png) | ![Inner Page Desktop](assets/previews/inner-desktop.png) |

| Homepage, Mobile (390px) | Inner Page, Mobile (390px) |
| :---: | :---: |
| ![Homepage Mobile](assets/previews/home-mobile.png) | ![Inner Page Mobile](assets/previews/inner-mobile.png) |

---

## Why I redesigned it

When I audited the live `bdris.gov.bd` site, most of the homepage was empty while 14 core services sat buried inside hover menus. Mobile had two unlabeled hamburger icons fighting each other, no accessible landmarks, and horizontal overflow on both desktop and mobile. Full audit notes are in [bdris-audit-report.md](bdris-audit-report.md).

## What changed

Two pages across two viewports (`1440px` desktop, `390px` mobile), with zero horizontal overflow:

- `index.html` puts search, certificate/status verification, tabbed Birth (6) and Death (4) service tiles, a 3-step application summary, the official fee chart, and law/FAQ links right on the homepage.
- `application.html` (*নতুন জন্ম নিবন্ধন আবেদন ও প্রস্তুতি গাইড*) includes a grid-lined pastel banner (`16:9` aspect ratio on mobile), a 4-step progress stepper, an age-tier fee and document checklist (`০-৪৫ দিন`, `৪৫ দিন-৫ বছর`, `৫+ বছর`), an accessible form with emerald `<select>` chevrons, and a sticky summary card on desktop.

Visual system and layout choices:

- Light mode only, using Bangladesh's emerald and red/rose tones (`#059669`, `#047857`, `#065f46`, `#dc2626`, `#e11d48`) over a soft `#ecfdf5` to `#fff1f2` background with no dark bars.
- Desktop uses a `1340px` content container (`1368px` top utility bar and capsule navbar) so `1440px` screens feel balanced without wide empty sides.
- Mobile has a compact `48px` pill navbar (`BDRIS` wordmark plus menu button) and a 5-item floating bottom navbar with short `10px` Bangla labels (`হোম`, `যাচাই`, `আবেদন`, `সংশোধন`, `সহায়তা`).
- Alternating soft green-to-red and red-to-green glass cards with `1.5px` gradient borders, `24px` outer panels, `16px` inner cards, and `rounded-full` buttons, inputs, chips, and badges.
- Typography pairs `Tiro Bangla` for Bengali text with `Inter` for Latin text and numerals. Icons come from Lucide.

Accessibility features (WCAG 2.1 AA):

- Top utility bar with `A- / A / A+` font scaling, Solid Mode (`body.reduced-transparency` and `prefers-reduced-transparency` to remove blur for low-vision users), Reading Guide, and a `বাংলা | EN` toggle.
- Skip-to-main-content link, `:focus-visible` emerald focus rings, `forced-colors` rules, `44px+` mobile tap targets, semantic ARIA labels, and `accent-color: #059669` on radios and checkboxes.

---

## Project structure

```text
birth-death-gov/
├── index.html                           # Homepage (Desktop & Mobile)
├── application.html                     # Inner page: new birth registration & guide
├── styles.css                           # Design tokens, glass layers, responsive & a11y styles
├── app.js                               # Font scaling, Solid Mode, Reading Guide, tabs, fee calc
├── assets/
│   ├── bdris-logo.png                   # Official circular Registrar General seal
│   ├── hero-illustration.jpg            # Hero illustration
│   └── previews/                        # README preview images
├── submission/
│   ├── 01_Homepage_Desktop.png          # 1440x2653
│   ├── 02_Homepage_Mobile.png           # 780x10610 (2x)
│   ├── 03_InnerPage_Desktop.png         # 1440x2233
│   ├── 04_InnerPage_Mobile.png          # 780x7446 (2x)
│   ├── BDRIS_Before_After_Figma_Reference.png
│   └── BDRIS_UI_Challenge_4Pages.pdf    # 4 labeled pages with PDF bookmarks (2.57 MB)
├── skills/
│   └── gov-web-skill/SKILL.md           # Reusable redesign rules & prompt
├── bdris-audit-report.md                # Audit of legacy bdris.gov.bd
└── gov-websites-directory.md            # List of 180+ official Bangladesh gov websites
```

---

## Run locally

No packages or build tools needed:

```bash
python -m http.server 8765
```

Open `http://localhost:8765/index.html` or `http://localhost:8765/application.html`, and use DevTools (`F12` then `Ctrl + Shift + M`) to check `390x844` mobile layout.

---

## Reusable skill

If you want to apply the same color tokens, glass card rules, Lucide icons, accessibility bar, and mobile layout to another Bangladesh government site, check [skills/gov-web-skill/SKILL.md](skills/gov-web-skill/SKILL.md). It includes the full spec and a copy-paste prompt.

## Links

- Original site: https://bdris.gov.bd
- Registrar General portal: https://orgbdr.gov.bd
- Competition page: https://challenge.gov.bd/bn/challenges/uichallenge
- Glass component reference: https://github.com/redoy49/modern-glass

---
name: gov-website-design-rules
description: >-
  Complete rules, deliverables, accessibility standards, and winning strategy for the
  Bangladesh Government a2i "UI Design Challenge" (challenge.gov.bd/bn/challenges/uichallenge).
  Use whenever selecting a target government website, planning UX/UI architecture,
  designing the 4 required screens (Homepage & Inner Page in Desktop & Mobile),
  auditing accessibility, or preparing the 4-page PDF and Figma submission.
---

# Bangladesh Government UI Design Challenge — Rules & Winning Playbook

> **Portal:** `https://challenge.gov.bd/bn/challenges/uichallenge`
> **Submit URL:** `https://challenge.gov.bd/bn/challenges/uichallenge/submit`
> **Organizer:** Aspire to Innovate (a2i), ICT Division, Government of Bangladesh
> **Deadline:** **December 31, 2026** (Started December 7, 2026) | **Fee:** Free
> **Prize:** National recognition + 1 high-performance GPU each for the **Top 3** winners (solo or team).

---

## 0. Strict Submission Focus (Official Verbatim Criteria)

> **Focus Rule:** Do ONLY what is required below to pass judging and submit cleanly. Skip extra pages, features, or unrequested polish.

### Key Considerations (Verbatim)
- Design the desktop and mobile versions of the homepage and one inner page.
- Follow modern, card-based and tile-based design concepts.
- Present service-related information in a simple, clear, and user-friendly manner.
- Ensure accessibility and usability for all citizens, with particular consideration for persons with disabilities.

### Design Submission Guidelines (Verbatim)
Visit the `challenge.gov.bd` portal and submit your designs in accordance with the following guidelines:
- Homepage: 2 versions (Desktop and Mobile).
- Inner Page: 2 versions (Desktop and Mobile).
- Total: 4 designs (editable Figma files).
- PDF Submission: All designs must be compiled into a single PDF file containing a total of 4 pages.
- Visibility: All text, images, and other design elements must be clearly visible and legible.

---

## 1. Eligibility & Team Rules

- **Who can join:** Students of approved public/private universities in Bangladesh (including affiliated institutes—select the parent university in the form) OR registered freelancers on `www.freelancers.gov.bd`.
- **Solo or Team:** Individual OR team of up to **3 members** (1 Team Leader). Students and registered freelancers can form mixed teams.
- **Submission Responsibility:** The Team Leader registers, submits the design, and enters all team members' details in the submission form.

---

## 2. Hard Deliverables (Zero-Error Submission Rules)

Missing any of these rules risks automatic disqualification:

1. **Target Website:** Any **existing Bangladesh Government department website** (no specific site is mandated; participants choose).
2. **Exactly 4 Screens (2 Pages × 2 Viewports):**
   - **Screen 1:** Homepage — **Desktop**
   - **Screen 2:** Homepage — **Mobile**
   - **Screen 3:** One Inner Page — **Desktop**
   - **Screen 4:** Same Inner Page — **Mobile**
3. **Mandatory Software:** All 4 designs must be created in **Figma** (editable Figma file).
4. **Figma Share Link:** Must be provided in the submission form with permission set to **"Anyone with the link – Can view"** so judges can inspect without requesting access.
5. **Single 4-Page PDF:**
   - Export all 4 designs into **one single PDF file of exactly 4 pages** (1 page per screen).
   - Every text label, icon, image, and UI component must be sharp, crisp, and clearly legible.

---

## 3. Official Design & UX Mandates

Every design decision must directly satisfy the official brief:

### A. Modern Card-Based & Tile-Based Architecture
- Replace legacy gov-portal clutter (dense bullet lists, blinking marquees, nested tables, tiny text links) with **clean, modular Cards and Tiles**.
- Group citizen services by **intent / life-event / user type** so citizens immediately see what they can do.
- Maintain clear visual hierarchy: Primary Action → Key Services → Notices/Updates → Quick Links/Footer.

### B. Citizen-Centric Service Clarity
- **Task-first & Search-first:** Prominent search bar with popular/suggested queries; clear service cards showing *what the service is*, *who it's for*, and a direct CTA (e.g., "আবেদন করুন", "বিস্তারিত দেখুন").
- **Scannable Information:** Use concise Bangla (or consistent bilingual) copy, clear icons, status badges, and logical grouping.
- **Fast Mobile Experience ("Mobile Fast" সংস্করণ):**
  - Single-column, thumb-friendly layout with zero horizontal overflow.
  - Progressive disclosure (accordions, horizontal scrollable category chips, collapsible sections) to keep mobile pages fast to scan and light.

### C. Universal Accessibility (সকল নাগরিক ও প্রতিবন্ধী ব্যক্তিদের জন্য ব্যবহারযোগ্যতা)
This is explicitly highlighted in the brief and press releases—treat it as a **key differentiator**:
- **Color Contrast:** Minimum **WCAG 2.1 AA** (`4.5:1` for body text, `3:1` for large headings/UI controls). Avoid light gray text on white or green text on red.
- **Accessibility Utility Bar (Top Bar):** Include a dedicated, clean accessibility strip/widget featuring:
  - Font size controls (`A-` / `A` / `A+`)
  - High-Contrast / Dark-Mode toggle
  - Screen-reader / Audio support indicator ("স্ক্রিন রিডার")
  - Language switcher (`বাংলা` | `EN`)
- **Typography:** Legible Bangla + Latin pairing (e.g., **Hind Siliguri** or **Noto Sans Bengali** + **Inter** / **Plus Jakarta Sans**), minimum `16px` base body size on desktop and mobile, generous line-height (`1.5–1.65`).
- **Touch & Target Sizing:** Minimum `44×44px` tap targets on mobile; clear button states and visible focus rings for keyboard navigation.
- **Inclusive Visuals:** Never rely on color alone to convey meaning—pair status colors with icons and text labels.

---

## 4. Winning Strategy (How to Stand Out for Top 3)

### 1. Pick the Right Government Website
Choose a widely used, recognizable Bangladesh government website that currently suffers from high visual clutter, poor mobile usability, and buried services—so the redesign impact is immediately obvious to judges. Good candidates:
- **National/Service Portals:** `bangladesh.gov.bd`, `services.portal.gov.bd`, `mygov.bd`
- **High-Traffic Citizen Services:** BRTA (`brta.gov.bd`), Passport (`dip.gov.bd`), Land (`land.gov.bd`), NID/Election Commission (`ecs.gov.bd`), Ministry of Education / Primary & Mass Education, or Directorate General of Health Services (`dghs.gov.bd`).

### 2. Pick a High-Value Inner Page
Avoid generic "About Us" or plain text pages. Pick an inner page that proves real UX problem-solving, such as:
- **Citizen Service / Online Application Detail Page** (with eligibility, required documents checklist, fees, processing time, step-by-step tracker, and direct "Apply Now" CTA), OR
- **Service Directory / Search & Filter Page** (with category tiles, filter chips, and clear service cards), OR
- **Official Notices, Circulars & Forms Page** (with search, date/department filter, and clean downloadable PDF cards).

### 3. Design System & Visual Craft
- **Grid & Spacing:**
  - Desktop frame: `1440px` wide (12-column grid, `1200px` max content container, `24px` gutter).
  - Mobile frame: `390px` wide (4-column grid, `16px`–`20px` side padding, `16px` gutter).
  - Strict `8pt` spacing scale (`8, 16, 24, 32, 48, 64`).
- **Color Palette (Dignified National Identity):**
  - Primary Brand: Deep Bangladesh Gov Green (e.g., `#006A4E` or `#065F46`)
  - Secondary/Accent: Restrained Crimson/Red (`#D92B3A` / `#DC2626`) strictly for critical alerts, live badges, or primary highlights—never overpowering.
  - Surfaces: Clean off-white canvas (`#F8FAFC`), pure white cards (`#FFFFFF`) with subtle `1px` borders (`#E2E8F0`) and soft elevation.
  - Text: Deep slate (`#0F172A`) for headings/body, muted slate (`#475569`) for secondary metadata (always checking contrast).
- **Figma Hygiene:**
  - Use **Auto Layout**, **Color/Text Styles (Variables)**, and **Reusable Components** (judges will open the editable Figma link!).
  - Name layers and frames clearly (`01_Homepage_Desktop`, `02_Homepage_Mobile`, `03_InnerPage_Desktop`, `04_InnerPage_Mobile`).

### 4. High-ROI Winning Differentiators (What 95% of Entries Miss)
- **Authentic Bangla UX & Microcopy (Zero Lorem Ipsum):** Write realistic, citizen-friendly Bangla copy (using **Hind Siliguri** or **Noto Sans Bengali**) with real service names, fees, processing times, and notices—no broken machine-translated Bangla or Latin placeholder text.
- **Task-First / Intent-Based Navigation:** Citizens know their *need*, not the ministry hierarchy. Organize entry tiles by citizen intent (e.g., "ভাতা আবেদন", "স্ট্যাটাস যাচাই", "প্রয়োজনীয় কাগজপত্র", "অভিযোগ জানান") with popular search chips.
- **Low-Competition Sweet-Spot Targeting:** Avoid overly crowded portals (`bangladesh.gov.bd`, `epassport.gov.bd`, `brta.gov.bd`, `mygov.bd`) unless there is a strong angle. Prefer high-impact, outdated portals with lower competition (e.g., `dss.gov.bd` for disability/elderly allowances, `grs.gov.bd`, `pcc.police.gov.bd`, `dncc.gov.bd`, `probashi.gov.bd`).
- **Strict 4-Page PDF Discipline:** Do NOT add extra cover slides or case-study pages that push the PDF past 4 pages. Keep the PDF **exactly 4 pages** (1 crisp, full-resolution screen per page).
- **National Trust Tone (Not Dribbble Flash):** Avoid dark-mode-only aesthetics or low-contrast neon. Prioritize civic trust, clarity, and production-readiness.

### 5. Project-Specific Design System (User Mandate — BDRIS Redesign)
- **Light Mode Only (No Dark Mode):** Always render in crisp Light Mode (`#ecfdf5 → #fff1f2 → #f8fafc`). Provide an accessibility **"সলিড মোড" (Reduced Transparency)** toggle (`body.reduced-transparency` + `@media (prefers-reduced-transparency: reduce)`) instead of dark mode.
- **Hybrid Solid-Liquid Glass (`redoy49/modern-glass` v4.0):**
  - Solid Glass (`.glass-panel`, `rgba(255,255,255,0.80)`, `blur(18px) saturate(160%)`, `rounded-3xl` / `24px`) for main containers, hero, forms, sticky summary.
  - Liquid Glass (`.glass-card`, `rgba(255,255,255,0.56)`, `blur(12px)`, `rounded-2xl` / `16px`) for service tiles, inner cards, inputs, headers.
  - Pills (`rounded-full`) strictly for buttons, badges, inputs, chips, and the floating Mobile Bottom Navbar (`max-w-[368px]`, `54px` height, `18px–20px` icons, `12px` labels).
- **'71 লাল-সবুজ Palette (Tailwind Emerald + Red/Rose):**
  - Green/Emerald: `#059669` (`emerald-600`), `#047857` (`emerald-700`), `#065f46` (`emerald-800`), `#ecfdf5` (`emerald-50`), `#a7f3d0` (`emerald-200`).
  - Red/Rose: `#dc2626` (`red-600`), `#e11d48` (`rose-600`), `#fff1f2` (`rose-50`), `#fecdd3` (`rose-200`).
- **Bangla Typography:** `Tiro Bangla` paired with `Inter` for Latin/numerals.
- **Official Logo:** `assets/bdris-logo.png` (circular Registrar General seal).

---

## 5. Pre-Submission QA Checklist

Before uploading to `challenge.gov.bd/bn/challenges/uichallenge/submit`:
- [ ] Target website is a real, existing Bangladesh government department website.
- [ ] All 4 screens are complete: Homepage (Desktop + Mobile) and 1 Inner Page (Desktop + Mobile).
- [ ] Card-based & tile-based modern layout is clearly visible across both pages.
- [ ] Service information is clear, scannable, and citizen-friendly.
- [ ] Accessibility features (contrast, font sizing, accessibility bar, `44px+` touch targets) are visibly designed in.
- [ ] Consistency check: Header, footer, colors, fonts, icons, and copy match across Desktop & Mobile.
- [ ] Figma file is clean, organized, and set to **"Anyone with the link – Can view"** (test in an incognito browser).
- [ ] Single PDF is **exactly 4 pages**, crisp, high-resolution, and every text/element is clearly readable.
- [ ] Team/eligibility details match university student or `freelancers.gov.bd` registration requirements.
- [ ] Submitted well before **December 31, 2026**.

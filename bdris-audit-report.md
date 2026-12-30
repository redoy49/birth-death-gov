# Full UX, UI, Mobile & Accessibility Audit: `https://bdris.gov.bd`

**Audit Target:** Office of the Registrar General, Birth & Death Registration — BDRIS (`https://bdris.gov.bd`)
**Audit Date:** December 10, 2026
**Methods:** Live Browser Inspection (Desktop `1440×900` & Mobile `390×844`) + Official BDRIS Rules/Workflow Verification

---

## Executive Summary

`bdris.gov.bd` is one of Bangladesh's highest-traffic citizen service portals, yet its current interface (built on legacy Bootstrap 3.3.4) leaves ~80% of the homepage blank, hides all 14 core citizen actions inside hover-only dropdown menus, breaks on mobile viewports, contains broken/misrouted links, and fails fundamental WCAG 2.1 accessibility criteria.

> **Why this is a Top-3 Winning Target:** Every judge and citizen immediately recognizes BDRIS pain points. Transforming this blank, link-heavy, broken-mobile legacy UI into a clean, card/tile-based, WCAG-compliant citizen service platform produces an unmistakable Before → After impact.

---

## 1. Desktop Homepage Audit (`1440×900`)

1. **80% Empty Viewport / Zero Task Guidance:**
   - Almost the entire main content area is empty whitespace with only a tiny gray-bordered `<h4>হোমপেজ</h4>` box.
   - Zero service cards or tiles, zero search bar, zero quick-verify/status-check entry point, and zero step-by-step guidance.
2. **Core Citizen Services Buried in Hover Mega-Menus:**
   - All 7 Birth Registration actions and 7 Death Registration actions are hidden inside hover-triggered 4-column dropdowns.
   - Uneven line wrapping (`19px` vs `39px`) and right-edge text crowding inside the mega-menu.
3. **Visual Clipping & Layout Overflow:**
   - Top left-sidebar card (`জন্ম ও মৃত্যু নিবন্ধন আইন, ২০০৪`, `y: 138.39px`) clips into the header bottom divider (`y: 134.39px`).
   - Top-right `"লগইন"` link has negative top margin (`y: -3px`), clipping against the top viewport edge.
   - Horizontal scrollbar appears even at `1440px` desktop width because `<footer>` measures `1470px` wide at `x: -15px` (Bootstrap `.row` negative-margin overflow).
4. **Broken & Misrouted Links / Dead Controls:**
   - `"English"` toggle (`<a onclick="languageChange('en')" class="btn">`) does not switch the page to English.
   - `"সার্টিফিকেট বাতিলের আবেদন"` in both Birth and Death dropdowns has `href=""` (dead link).
   - Under `"মৃত্যু নিবন্ধন"`, `"মৃত্যু নিবন্ধন আবেদনের বর্তমান অবস্থা"` wrongly points to `/br/application/status` (Birth status route).
   - Wrong `<link rel="canonical">` pointing to `/br/application` on the homepage.

---

## 2. Mobile Responsiveness Audit (`390×844`)

1. **Two Competing, Unlabeled Hamburger Buttons (`≡`):**
   - Stacked close together: Bootstrap `.navbar-toggle` (`34×40px`) and `.openNav` (`49.4×46px`), both lacking text or `aria-label`. Citizens cannot tell which opens citizen services vs. laws/FAQ.
2. **Submenus Completely Unreachable on Mobile:**
   - Expanding the top nav only reveals `"হোম"`, `"জন্ম নিবন্ধন"` (`/br/application`), `"মৃত্যু নিবন্ধন"` (`/dr/application`), and `"ব্যবহারকারী সংযোজন (ওটিপি প্রাপ্তির পর)"` (wrapping to 3 lines).
   - No expandable submenu accordions exist—meaning **status check, correction, reprint, application print, and info search are unreachable from the mobile menu**.
3. **Overlapping Dropdowns & Horizontal Scroll:**
   - Expanded top nav (`165px` wide) overlaps directly over the `.openNav` bar below it, and opening `.openNav` clips the first sidebar link (`জন্ম ও মৃত্যু নিবন্ধন আইন, ২০০৪`).
   - `<footer>` spans `420px` at `x: -15px`, causing persistent horizontal scrolling on mobile.
4. **Undersized Touch Targets (<44×44px):**
   - Top nav hamburger: `34×40px`
   - `"English"` toggle: `72.95×32.56px`
   - Logo link `<a>`: `80×16px`
   - Mobile nav items: `165×40px`

---

## 3. Accessibility (WCAG 2.1) & Semantic DOM Defects

- **WCAG 3.1.1 (Language of Page):** `<html lang="en">` is hardcoded even though the site displays Bengali (`হোমপেজ`).
- **WCAG 1.1.1 & 4.1.2 (Alt Text & Accessible Names):** Logo `<img>` lacks `alt` (`null`); parent `<a href="#">` has no accessible text; both mobile hamburger buttons lack `aria-label`.
- **WCAG 1.3.1 & 2.4.1 (Landmarks, Skip Link & Heading Hierarchy):**
  - `0` `<main>` landmarks, `0` skip-to-main-content links.
  - Skips `<h1>`, `<h2>`, `<h3>` entirely—the sole heading on the homepage is `<h4>হোমপেজ</h4>`.
  - Duplicate `<head>` elements detected in the DOM.
- **WCAG 2.1.1 (Keyboard Operability):** `"English"` uses `<a onclick="...">` without `href` or `role="button"`; desktop mega-menus depend on hover instead of accessible disclosure buttons (`aria-expanded`).
- **Missing Citizen Accessibility Utilities:** Unlike `orgbdr.gov.bd`, `bdris.gov.bd` provides zero accessibility toolbar (no font sizing `A-/A/A+`, no high contrast mode, no screen-reader guidance).

---

## 4. Inner Page Findings & Workflow Pain Points

> **Note on Live Inner Navigation:** Navigating directly to `/br/application` in the live browser triggered an automated bot-verification gate (`BOT_CHECK_DETECTED`), which was respected without bypassing. Official BDRIS documentation and workflow guides establish the exact citizen journey and pain points:

1. **Multi-Screen Application Flow (`/br/application`) Pain Points:**
   - Citizens are asked to pick Birthplace vs. Permanent Address *before* understanding which registrar office receives the paperwork.
   - Required documents popup ("Attachment Availability Check") only appears *after* filling out DOB, forcing unprepared citizens to restart.
   - Bilingual entry (both Bangla and English names + post offices) lacks inline guidance/warnings (e.g., no dots/hyphens allowed, English spelling feeds Passport/NID).
   - Parents' BRN/NID requirement depends on child's age/birth year, creating confusion without an upfront eligibility/document checklist.
   - Official Fees (`০ টাকা` ≤45 days, `৳২৫` 45 days–5 years, `৳৫০` >5 years, `$1` at embassies) are buried in a separate menu page instead of beside the application.
2. **Status Check Wall (`/br/application/status`):**
   - Currently routes to a login screen, blocking ordinary applicants who just want to track their application ID.

---

## 5. Redesign Action Plan (4 Required Screens)

| Screen | Core Redesign Solutions |
| :--- | :--- |
| **1. Homepage — Desktop (`1440px`)** | Top WCAG Accessibility Bar (`A-/A/A+`, High Contrast, Screen Reader, `বাংলা/EN`), Clean Header, Task-First Hero + Search + Quick Status/Verify Widget, Modular Card/Tile Grids for Birth & Death Services, 3-Step Visual Guide, Upfront Fee & Law Cards, Responsive Zero-Overflow Footer. |
| **2. Homepage — Mobile (`390px`)** | Single clear Menu drawer (with expandable Birth/Death accordions), `44px+` touch targets, stacked Quick Actions + Quick Verify Card, swipeable/2-col service tiles, collapsible FAQ/Fee cards, zero horizontal scroll. |
| **3. Inner Page — Desktop (`1440px`)** | **"নতুন জন্ম নিবন্ধন আবেদন ও গাইড"** — Breadcrumb, Upfront Preparation & Document Checklist Card (by age: ≤45d, 45d–5y, >5y), Clear 4-Step Progress Bar, Clean Accessible Card-Based Form (Address Choice + Person Info + Parents Info), Sticky Right-Side Fee & Help Summary Card. |
| **4. Inner Page — Mobile (`390px`)** | Compact Step Progress Header (`ধাপ ১/৪`), Collapsible "প্রস্তুতি ও ফি" Banner, Single-column `48px`-tall accessible inputs with clear inline helper hints, full-width primary CTA + sticky bottom/inline summary. |

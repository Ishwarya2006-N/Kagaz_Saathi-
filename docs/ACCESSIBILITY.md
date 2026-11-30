# SwarSathi Accessibility Standards & Audit

## 1. Visual & Typographic Design

- **Color Palette (High Contrast Digital India Theme)**:
  - Midnight Indigo (`#172B4D`), Peacock Teal (`#087E8B`), Saffron (`#E9A23B`), Pearl White (`#F8FAFC`), Leaf Green (`#43866D`), Charcoal (`#303846`).
- **Multilingual Typography**:
  - Uses `Noto Sans`, `Noto Sans Tamil`, `Noto Sans Kannada`, and `Noto Sans Devanagari`.
  - Primary citizen-facing copy uses `18px` (`text-[18px]`) or larger; headings scale clearly (`24px`–`42px`).

## 2. Interactive Controls & Keyboard Navigation

- **Minimum Interactive Target Size**: All primary navigation links, buttons, radio options, quick-select pills, checkboxes, and external reference links use `min-h-[48px]` (48px minimum vertical tap target), with primary voice actions `64px–76px`.
- **Keyboard Focus & Screen Readers**:
  - Visible high-contrast `focus-visible:outline-2` indicators across interactive elements.
  - Proper semantic regions (`header`, `nav`, `main`, `section`), `aria-labelledby`, `role="radiogroup"`, `role="radio"`, `aria-checked`, `role="progressbar"`, `role="alert"`, and `role="status"` announcements.
  - Full keyboard/typed fallback for every voice question and adaptive eligibility step.
  - Clear **Back**, **Replay Question**, **Stop Speaking**, and **Cancel & Clear** controls on every step.

## 3. Responsive Multi-Viewport Audit

Verified in headless Chromium across six standard viewports with **zero horizontal overflow (`scrollWidth <= innerWidth`)**:
- `360 × 800` (small mobile)
- `390 × 844` (standard mobile)
- `768 × 1024` (tablet portrait)
- `1024 × 768` (tablet landscape / compact laptop)
- `1440 × 900` (desktop)
- `1920 × 1080` (full HD desktop)

## 4. Known Accessibility Limitations

- Embedded `jsPDF` output renders Unicode codepoints sequentially (`NotoSansTamil`, `NotoSansKannada`, `NotoSansDevanagari`), which does not perform complex OpenType GSUB conjunct substitution cleanly; **Print PDF (`window.print()`)** provides full browser-native HarfBuzz shaping for visually accurate Indian scripts.
- Live speech synthesis/recognition requires installed device voices and browser speech engine support; fallback alerts clearly notify users to use large on-screen text and typed entry when unavailable.

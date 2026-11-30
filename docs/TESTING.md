# SwarSathi Testing & Audit Guide

## 1. Automated Verification Commands

From the repository root (`swarsathi/`):

```powershell
# 1. Type-check & production Vite bundle
npm.cmd --prefix frontend run build

# 2. Frontend test suite (Vitest + React Testing Library)
npm.cmd --prefix frontend test

# 3. Backend test suite (Pytest + FastAPI TestClient)
backend\.venv\Scripts\python.exe -m pytest tests -v
```

---

## 2. Frontend Test Suites (`frontend/src/`)

| Test File | Scope Covered |
| --- | --- |
| `App.test.tsx` | Core branding, health indicator, language switching, review editing, completion |
| `AppErrorBoundary.test.tsx` | Safe crash recovery UI without exposing stack traces or losing privacy guarantees |
| `voiceEngine.test.tsx` | Web Speech recognition/synthesis lifecycle, speech interruption, fallback notices |
| `conversationEngine.test.tsx` | State machine transitions, voice commands (`Repeat`, `Go back`, `Change my name`), storage hygiene |
| `aiExtraction.test.tsx` | Natural-language API extraction retries, offline typed fallback, zero PII transmission |
| `validation.test.tsx` | Field rules (60+ age check, strict calendar dates, Aadhaar/mobile/bank formatting), masking & session clear |
| `pdfDocument.test.tsx` | A4 jsPDF generation in Tamil/Kannada/Hindi/English, embedded fonts, masking opt-in, print safety |
| `e2eJourney.test.tsx` | Full 14-step citizen voice/fallback/masking/PDF/reset journey & voice permission error handling |
| `platformNavigation.test.tsx` | Phase 9 Digital India UI, landing discovery cards, browser back navigation, focus rings & mobile menu |
| `schemeExplorer.test.tsx` | Phase 10 search, category/state/district/beneficiary/jurisdiction filters, source provenance, expired guard |
| `eligibilityAssistant.test.tsx` | Phase 11 deterministic rule matcher, age/BPL/gender rules, non-decision disclaimers, localization |
| `multiServiceForms.test.tsx` | Phase 12 JSON schema integrity (`pension`, `widow-pension`, `disability-pension`, `scholarship`), optional blank fields, PDF generation |
| `helperMode.test.tsx` | Phase 13 Citizen vs Helper Mode, attribution badges, mode switching, citizen correction, helper approval lock, read-aloud |

---

## 3. Backend Test Suites (`tests/`)

| Test File | Scope Covered |
| --- | --- |
| `test_health.py` | `/api/health` readiness and `/api/forms/{name}` validation across all 4 templates & 404s |
| `test_extract.py` | Multilingual extraction, confidence rejection, malformed upstream JSON guard, retry/timeout 504, sensitive-field 400 |
| `test_security.py` | CORS allow/block enforcement, `extra="forbid"` rejection, safe 503 missing-key handling, path traversal 404, `Cache-Control: no-store` & security headers, zero key leakage |

---

## 4. Headless Browser & PDF Audit Scope

Verified end-to-end against `vite preview` in headless Chromium using synthetic citizen fixtures only:
- 6 viewports (`360×800`, `390×844`, `768×1024`, `1024×768`, `1440×900`, `1920×1080`) × 6 routes (`/`, `/schemes`, `/eligibility`, `/apply`, `/apply/pension`, `/help`).
- Full UI completion and Chrome PDFium rendering of downloadable A4 drafts for **Old Age Pension** (`en-IN`), **Widow Pension** (`ta-IN`), **Disability Pension** (`kn-IN`), and **Student Scholarship** (`hi-IN`).

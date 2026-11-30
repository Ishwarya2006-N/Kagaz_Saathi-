# SwarSathi 2.0

**Your Voice. Your Rights. Your Services.**

SwarSathi is an independent, voice-first, multilingual citizen-assistance and application-draft preparation platform for elderly citizens, first-generation learners, and citizens navigating welfare documentation in India.

> **Important Notice**: SwarSathi is **not** an official government portal. It never submits applications directly to government departments and never guarantees eligibility or government approval. Every generated PDF is an applicant preparation draft that must be verified and submitted through authorized government channels or local facilitation centres (e.g., CSC / e-Sevai).

---

## Main Features

1. **Multilingual Voice-First Experience**: Full interface, spoken prompts, and draft outputs in Tamil (`ta-IN`), Kannada (`kn-IN`), Hindi (`hi-IN`), and English (`en-IN`).
2. **Government Scheme Explorer** (`/schemes`, `/schemes/:slug`): Search and filter 17 Central and Tamil Nadu scheme records (16 active + 1 clearly labeled expired guard record) with verified department provenance, official source links, required document checklists, and unverified-benefit notices where applicable.
3. **Smart Eligibility Assistant** (`/eligibility`): Deterministic, transparent rule matching over published scheme rules supporting adaptive questions, unknown/`prefer_not_to_answer` options, local verification reminders, and zero PII/database retention.
4. **Multi-Service Application Preparation Engine** (`/apply`, `/apply/:slug`):
   - **Old Age Pension Application** ([forms/pension.json](forms/pension.json))
   - **Widow Pension Application Preparation** ([forms/widow_pension.json](forms/widow_pension.json))
   - **Disability Pension Application Preparation** ([forms/disability_pension.json](forms/disability_pension.json))
   - **Student Scholarship Application Preparation** ([forms/scholarship.json](forms/scholarship.json))
   - **Coming Soon Services**: Maternity Benefit (PICME/MRMBS), Healthcare Assistance, Rural Housing, and Employment & Job Card remain non-active until official portal fields are completely verified.
5. **Family & Helper Mode**: Supports independent **Citizen Mode** and assisted **Family & Helper Mode** without accounts or logins, tagging each answer in temporary memory (`Entered by Citizen` vs `Entered by Helper`), offering plain-language field explanations (**Explain Simply**), masked read-aloud review, citizen edits, and mandatory citizen handoff + final confirmation before generating any draft PDF.
6. **Printable A4 Draft PDFs**: Client-side browser PDF download (`jsPDF` + embedded `NotoSans` Unicode fonts) and browser A4 print (`window.print()`).

---

## Architecture & Technology Stack

- **Frontend**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Zod, Lucide Icons, `jsPDF` (dynamically imported on PDF export), Web Speech API (`SpeechRecognition` & `SpeechSynthesis`), tested with Vitest + React Testing Library + JSDOM.
- **Backend**: Python, FastAPI, Pydantic v2, `httpx`, `python-dotenv`, Uvicorn, tested with Pytest + FastAPI `TestClient`.
- **Stateless Design**: Zero backend database, zero user login, zero cookies, and zero `localStorage`/`sessionStorage` usage for citizen records.

---

## Repository Structure

```text
swarsathi/
├── backend/
│   ├── app/
│   │   ├── config.py              # Environment settings (CORS, LLM config, FORMS_DIR)
│   │   ├── main.py                # FastAPI app, CORS, security headers middleware
│   │   ├── routes/                # /api/health, /api/forms/{name}, /api/extract
│   │   ├── schemas/               # Pydantic ExtractRequest/Response & FormTemplate models
│   │   └── services/              # Safe form loader & non-PII LLM extraction client
│   └── requirements.txt
├── docs/
│   ├── SECURITY.md                # Threat boundaries, sensitive-field isolation & backend hardening
│   ├── PRIVACY.md                 # Data minimization, zero-storage & Family Mode safeguards
│   ├── ACCESSIBILITY.md           # Viewport audits, >=48px targets, ARIA & multilingual readability
│   ├── DEPLOYMENT.md              # Private staging blueprint (Vercel + Render + access control)
│   └── TESTING.md                 # End-to-end test coverage, commands & audit reports
├── forms/
│   ├── pension.json               # Old Age Pension template
│   ├── widow_pension.json         # Widow Pension template
│   ├── disability_pension.json    # Disability Pension template
│   └── scholarship.json           # Student Scholarship template
├── frontend/
│   ├── src/
│   │   ├── components/            # PlatformShell, AppErrorBoundary, Voice & Review UI
│   │   ├── context/               # LanguageContext, ConversationContext
│   │   ├── data/                  # formsRegistry, schemesCentral/TamilNadu, geographyRegistry
│   │   ├── engine/                # Form schemas, state machine, validation, eligibility matcher
│   │   ├── hooks/                 # Router, health check, Web Speech API hooks
│   │   ├── locales/               # 4-language translations across all modules
│   │   ├── pages/                 # Landing, Schemes, Eligibility, Applications Centre, Help
│   │   └── services/              # Local-first AI extraction & jsPDF generator
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                # SPA routing fallback & browser security headers
│   └── vite.config.ts
├── tests/                         # Backend pytest test suite (health, extraction, security)
├── .env.example                   # Clean configuration template (no secrets)
├── .gitignore
├── render.yaml                    # Render private-staging backend service blueprint
└── README.md
```

---

## Supported Languages

- Tamil (`ta-IN`)
- Kannada (`kn-IN`)
- Hindi (`hi-IN`)
- English (`en-IN`)

---

## Installation & Local Setup

### Prerequisites
- Node.js 20+ and npm
- Python 3.11+ (tested with Python 3.14)

### 1. Environment Configuration

Copy `.env.example` to `.env` (never commit `.env` or real keys):

```bash
cp .env.example .env
```

Environment variables:
- `APP_NAME`, `APP_VERSION`, `APP_ENV` (`development` | `staging` | `production`)
- `CORS_ORIGINS`: Comma-separated allowed frontend HTTPS origins in staging/production (defaults to Vite local origins in dev)
- `LLM_PROVIDER`: `openai`, `openai_compatible`, or `gemini` (backend only)
- `LLM_API_KEY`: Upstream LLM credential (**backend only; never put in `VITE_*` variables**)
- `LLM_MODEL`, `LLM_BASE_URL`, `LLM_TIMEOUT_SECONDS`, `LLM_CONFIDENCE_THRESHOLD`, `LLM_MAX_RETRIES`
- `VITE_API_BASE_URL`: Leave blank locally (`vite.config.ts` proxies `/api/*` to `http://127.0.0.1:8000`); set to your HTTPS backend origin when hosting frontend/backend separately.

### 2. Backend Setup (FastAPI)

```powershell
python -m venv backend\.venv
backend\.venv\Scripts\pip install -r backend\requirements.txt
backend\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --reload --port 8000
```

Health probe: `http://127.0.0.1:8000/api/health`

### 3. Frontend Setup (React + Vite)

```powershell
npm.cmd --prefix frontend install
npm.cmd --prefix frontend run dev
```

Local frontend URL: `http://localhost:5173`

---

## Running Tests & Production Build

- **Frontend Production Build**: `npm.cmd --prefix frontend run build`
- **Frontend Tests (Vitest)**: `npm.cmd --prefix frontend test`
- **Backend Tests (Pytest)**: `backend\.venv\Scripts\python.exe -m pytest tests -v`

See [docs/TESTING.md](docs/TESTING.md) for detailed coverage across Phases 1–14.

---

## Privacy, Security & Platform Limitations

- **Strict Sensitive-Field Boundary**: Aadhaar numbers (`aadhaar_number`), mobile numbers (`mobile_number`), bank account numbers (`bank_account_number`), and form-specific non-whitelisted fields are extracted/validated exclusively in the browser and blocked by both [aiService.ts](frontend/src/services/aiService.ts) and HTTP `400`/`422` guards in [backend/app/routes/extract.py](backend/app/routes/extract.py).
- **No Persistent Profiles or Analytics**: Zero database writes, zero `localStorage`/`sessionStorage` persistence, and automatic memory clear on cancellation or starting another form.
- **Voice Service Limitation**: Web Speech API (`SpeechRecognition` / `SpeechSynthesis`) relies on browser/OS speech services (best supported in Chromium browsers on HTTPS) and external browser-vendor speech processing when voice recognition is used. Manual typing and clickable quick-select buttons are always available offline.
- **PDF Typography Limitation**: **Print PDF (`window.print()`)** leverages the browser's HarfBuzz / OpenType engine for full Tamil, Kannada, and Devanagari conjunct shaping; **Download PDF (`jsPDF`)** embeds `NotoSans` TrueType fonts cleanly for standalone offline A4 downloads without full OpenType GSUB conjunct reordering.
- **Bundle Size**: `pdfDocument` (`~3.02 MB` uncompressed / `~1.27 MB` gzip) contains 8 embedded `NotoSans` font files and is dynamically imported on demand so initial page loads stay fast (`~942 kB` JS / `~222 kB` gzip).

---

## Deployment Architecture (Private Staging Strategy)

SwarSathi follows a **Private Staging First** deployment strategy combining:
- **Frontend**: Static Vite SPA on Vercel (`frontend/` root directory, [frontend/vercel.json](frontend/vercel.json)) protected by **Vercel Deployment Protection / Vercel Authentication** so staging is never publicly exposed without authorization.
- **Backend**: FastAPI service on Render ([render.yaml](render.yaml)) locked to exact `CORS_ORIGINS` with `APP_ENV=staging` (API docs/OpenAPI disabled in staging/production).

Full step-by-step staging checklists and blockers are documented in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

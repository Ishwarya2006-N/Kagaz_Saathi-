# Kagaz Saathi

**Your Voice. Your Rights. Your Services.**

[![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-087E8B?style=flat-square)](frontend/package.json)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Pydantic-172B4D?style=flat-square)](backend/requirements.txt)
[![Languages](https://img.shields.io/badge/Languages-Tamil%20%7C%20Kannada%20%7C%20Hindi%20%7C%20English-E9A23B?style=flat-square)](#key-features)
[![Privacy](https://img.shields.io/badge/Storage-Zero%20DB%20%2F%20In--Memory%20Only-43866D?style=flat-square)](docs/PRIVACY.md)

**Kagaz Saathi** is an independent, voice-first, multilingual citizen-assistance platform that helps senior citizens, widows, persons with disabilities, and students discover eligible Indian welfare schemes and prepare verified, printable A4 application drafts—without storing personal records or exposing sensitive numbers to external AI models.

> **Civic Notice**: Kagaz Saathi is **not** an official government portal. It never submits applications directly to government departments and never guarantees eligibility or approval. Generated PDFs are applicant preparation drafts meant to be reviewed and submitted through official portals or authorized facilitation centres (such as CSC or e-Sevai centres).

---

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Key Features](#key-features)
- [How the Application Works](#how-the-application-works)
- [AI Implementation & Privacy-Preserving Architecture](#ai-implementation--privacy-preserving-architecture)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Installation and Setup](#installation-and-setup)
- [Environment Configuration](#environment-configuration)
- [Project Structure](#project-structure)
- [Real-World Impact & Hackathon Innovation](#real-world-impact--hackathon-innovation)
- [Privacy, Security & Ethical Considerations](#privacy-security--ethical-considerations)
- [Future Enhancements](#future-enhancements)

---

## Project Overview

Navigating government welfare benefits in India often requires deciphering English-heavy portals, cross-checking fragmented Central and State rules, and trusting unfamiliar forms with Aadhaar and bank details. **Kagaz Saathi** turns that experience into a guided, accessible conversation across **Tamil (`ta-IN`)**, **Kannada (`kn-IN`)**, **Hindi (`hi-IN`)**, and **English (`en-IN`)**.

Users can explore curated welfare schemes, run transparent rule-based eligibility checks, prepare application drafts by voice or touch (alone or alongside a family helper), review masked summaries read aloud in their language, and export a clean A4 PDF—all inside a stateless session with **no logins, no cookies, no browser storage, and no database**.

---

## Problem Statement

Eligible citizens frequently struggle to prepare welfare applications independently due to four practical barriers:

1. **Language and Digital Literacy Gaps**: Official scheme guidelines and forms rely heavily on English or complex administrative terminology, excluding elders and first-generation learners.
2. **Fragmented Scheme Rules**: Citizens rarely know which Central or State schemes apply to their age, district, income level, or household status—or whether a scheme is still active.
3. **Fear of Sensitive Data Exposure**: Entering Aadhaar numbers, mobile numbers, and bank account details into third-party tools raises valid privacy concerns.
4. **Unaccountable Assisted Filing**: Family members or volunteers often fill out forms on behalf of elders, yet standard web forms provide no tracking of who entered what or any safeguard ensuring the citizen reviews and approves the final draft.

---

## Our Solution

Kagaz Saathi combines accessible design with strict architectural boundaries:

- **Voice-First + Universal Fallback**: Spoken prompts, voice navigation commands, and speech input work alongside large (`48px+`) touch buttons and typed inputs at every step.
- **Verified Discovery & Deterministic Eligibility**: Scheme rules and provenance links are structured and checked deterministically—never guessed by a generative model.
- **Privacy-Preserving Hybrid Extraction**: Only 6 non-sensitive conversational fields can be normalized by a configurable backend LLM, while Aadhaar, mobile, and bank account numbers are processed strictly inside the browser.
- **Accountable Family & Helper Mode**: Helpers can assist with entry and plain-language explanations, while a built-in handoff lock blocks PDF export until control returns to Citizen Mode and the applicant explicitly confirms.

---

## Key Features

- **Multilingual Voice-First Interface**: Full UI, spoken read-aloud, voice commands (*Yes, No, Repeat, Go back, Change my name*), and PDF output in **Tamil**, **Kannada**, **Hindi**, and **English**.
- **Government Scheme Explorer (`/schemes`)**: Searchable catalog of **17 Central and Tamil Nadu records** (`16` active schemes plus `1` expired guard record ensuring closed schemes are filtered out), with jurisdiction, state, district, category, and beneficiary filters, verified department sources, and document checklists.
- **Smart Eligibility Assistant (`/eligibility`)**: Adaptive, rule-based questionnaire supporting *"I don't know"* / *"Prefer not to answer"* choices, grouping results into matched, unverified-info, and not-matched outcomes with local verification reminders.
- **Multi-Service Application Draft Engine (`/apply`)**: Guided workflows backed by versioned JSON templates for four active services:
  - **Old Age Pension** (`/apply/pension`)
  - **Widow Pension** (`/apply/widow-pension`)
  - **Disability Pension** (`/apply/disability-pension`)
  - **Student Scholarship** (`/apply/scholarship`)
  - Four additional services (*Maternity Benefit*, *Healthcare Assistance*, *Rural Housing*, and *Employment & Job Card*) are intentionally held in **Coming Soon** status until official portal fields are completely verified.
- **Family & Helper Mode**: Zero-login collaborative mode that tags each entry in temporary RAM (`Entered by Citizen` vs. `Entered by Helper`), provides **Explain Simply** guidance, reads back masked summaries, and enforces citizen handoff + final declaration before export.
- **Printable A4 Draft PDFs & Default Masking**: Client-side A4 PDF downloads (with embedded `NotoSans` Unicode fonts) and browser print support (`window.print()`), masking Aadhaar, mobile, and bank numbers by default unless the citizen explicitly opts in.
- **Document Guide & Voice Preview (`/documents`, `/assistant`, `/help`)**: Explains why each document is needed and lets users test spoken prompts before starting an application.

---

## How the Application Works

1. **Select Language & Explore**: Choose Tamil, Kannada, Hindi, or English, then browse active welfare schemes or answer the adaptive eligibility check.
2. **Choose a Service & Mode**: Launch one of the 4 active draft builders in **Citizen Mode** or **Family & Helper Mode**.
3. **Speak, Type, or Tap**: Respond to step-by-step prompts using voice dictation, keyboard entry, or quick-select buttons.
4. **Privacy-Safe Extraction & Validation**: Non-sensitive conversational answers can be normalized through the backend extraction API; sensitive numeric fields and form-specific selections are validated locally in the browser.
5. **Review, Handoff & Confirm**: Listen to or inspect the masked summary, edit any answer, hand control back to **Citizen Mode** (if a helper assisted), and check the applicant confirmation box.
6. **Download / Print & Clear**: Export the A4 preparation draft and click **Cancel & Clear** or **Start Another Application** to wipe all session state from browser memory.

---

## AI Implementation & Privacy-Preserving Architecture

Kagaz Saathi intentionally limits AI usage to natural-language normalization where it improves accessibility, while keeping sensitive identity data and eligibility logic deterministic.

### Data Permitted to Reach the LLM (`POST /api/extract`)
Only **6 non-sensitive fields** are allowlisted for backend LLM extraction:
- `full_name`
- `father_or_husband_name`
- `date_of_birth`
- `gender`
- `village`
- `district`

The FastAPI backend supports **OpenAI**, **OpenAI-compatible**, and **Google Gemini** providers via `httpx`, enforcing `temperature: 0.0`, strict JSON output (`{"value", "confidence"}`), confidence thresholding (default `0.60`), timeouts, automatic retry, and zero-PII operational logging.

### Data Processed Strictly Locally
- **Sensitive Identifiers**: `aadhaar_number`, `mobile_number`, and `bank_account_number` (plus all numeric and service-specific fields outside the 6-field allowlist) **never leave the browser**. Both the frontend client and backend API enforce this boundary (the backend rejects sensitive IDs with HTTP `400` and unsupported field IDs with HTTP `422`).
- **Local Numeric & Digit-Word Parser**: Handles Devanagari, Tamil, and Kannada Unicode numerals as well as spoken English and Hindi digit words entirely client-side.
- **Deterministic Eligibility Matching**: Scheme eligibility is evaluated purely by transparent rule logic over verified metadata—never by LLM inference.

### Limitations & Fallback Behavior
- **Automatic Offline / Error Fallback**: If no LLM API key is configured, or if `/api/extract` times out or fails, the app seamlessly falls back to local deterministic parsing and manual typed/quick-select input without blocking form completion.
- **Browser Speech Dependency**: Live voice input/output relies on the browser's Web Speech API (best supported in Chromium browsers over HTTPS or `localhost`); typed and button controls remain available everywhere.

---

## Technology Stack

| Category | Technologies |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 6, Tailwind CSS v4, Zod, Lucide Icons |
| **Voice & PDF** | Browser Web Speech API (`SpeechRecognition`, `SpeechSynthesis`), `jsPDF` (dynamically imported), embedded `NotoSans` TTF fonts, `window.print()` |
| **Backend** | Python 3.11+, FastAPI, Uvicorn, Pydantic v2, `httpx`, `python-dotenv` |
| **AI Providers** | Configurable backend support for OpenAI, OpenAI-compatible APIs, and Google Gemini |
| **Storage Model** | Stateless / Ephemeral in-memory React state + static JSON form templates (`forms/*.json`) |
| **Testing** | Vitest, React Testing Library, JSDOM, Pytest, FastAPI `TestClient` |
| **Deployment Config** | Vercel (`frontend/vercel.json`) and Render (`render.yaml`) |

---

## System Architecture

```mermaid
flowchart LR
    User["Citizen or Helper"] --> SPA["React + TypeScript SPA\n(4 Languages, Citizen & Helper Mode)"]

    subgraph Browser["Browser Runtime (Ephemeral Memory Only)"]
        SPA --> Voice["Web Speech API\n(Voice Input & Read-Aloud)"]
        SPA --> Rules["Deterministic Eligibility Engine\n(Central & Tamil Nadu Rules)"]
        SPA --> Local["Local Processor\n(Aadhaar, Mobile, Bank & Offline Fallback)"]
        SPA --> PDF["Dynamic jsPDF + NotoSans Fonts\n& Browser A4 Print"]
        SPA --> ExtractClient["Extraction Client\n(6 Non-Sensitive Fields Only)"]
    end

    subgraph API["Stateless FastAPI Backend"]
        ExtractClient -->|"POST /api/extract\n(6 Allowlisted Fields)"| ExtractEP["/api/extract\n(400/422 Guard, no-store)"]
        SPA -->|"GET /api/health"| HealthEP["/api/health"]
        SPA -->|"GET /api/forms/{name}"| FormsEP["/api/forms/{name}"]
        FormsEP --> Templates["forms/*.json"]
        ExtractEP --> LLM["LLM Client (httpx)\nStrict JSON & Confidence Threshold"]
    end

    LLM -->|"HTTPS (Server-Only API Key)"| Provider["OpenAI / OpenAI-Compatible / Gemini"]
```

---

## Installation and Setup

### Prerequisites
- **Node.js 20+** and **npm**
- **Python 3.11+**

### 1. Clone the Repository

```bash
git clone https://github.com/Ishwarya2006-N/Kagaz_Saathi-.git
cd Kagaz_Saathi-
```

### 2. Configure Environment (Optional for Local Deterministic Mode)

Copy `.env.example` to `.env` in the repository root if you want to enable live LLM extraction on `/api/extract`:

```bash
# macOS / Linux
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

### 3. Start the Backend (FastAPI)

**Windows PowerShell:**
```powershell
python -m venv backend\.venv
backend\.venv\Scripts\pip install -r backend\requirements.txt
backend\.venv\Scripts\python.exe -m uvicorn app.main:app --app-dir backend --reload --port 8000
```

**macOS / Linux:**
```bash
python3 -m venv backend/.venv
backend/.venv/bin/pip install -r backend/requirements.txt
backend/.venv/bin/python -m uvicorn app.main:app --app-dir backend --reload --port 8000
```

Health check endpoint: `http://127.0.0.1:8000/api/health`

### 4. Start the Frontend (React + Vite)

In a separate terminal from the repository root:

```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

*(On Windows PowerShell, use `npm.cmd` if script execution policy restricts `npm`.)*

Open `http://localhost:5173`. Vite proxies `/api/*` requests to `http://127.0.0.1:8000`.

### 5. Run Tests & Production Build

```bash
# Frontend TypeScript check + production build
npm --prefix frontend run build

# Frontend unit & workflow tests (Vitest)
npm --prefix frontend test
```

```powershell
# Backend API & security tests (Pytest)
backend\.venv\Scripts\python.exe -m pytest tests -v
```
*(macOS/Linux: `backend/.venv/bin/python -m pytest tests -v`)*

---

## Environment Configuration

All settings are documented in [.env.example](.env.example). Keep real credentials strictly on the backend and never place keys in `VITE_*` variables.

| Variable | Side | Default / Purpose |
| --- | --- | --- |
| `APP_NAME`, `APP_VERSION`, `APP_ENV` | Backend | Service metadata and environment mode (`development`, `staging`, `production`) |
| `CORS_ORIGINS` | Backend | Comma-separated allowed frontend origins (defaults to local Vite origins) |
| `FORMS_DIR` | Backend | Optional override directory for JSON form templates (defaults to `forms/`) |
| `LLM_PROVIDER` | Backend | `openai`, `openai_compatible`, or `gemini` |
| `LLM_API_KEY` | Backend | Provider API key (never committed; required only for `/api/extract`) |
| `LLM_MODEL`, `LLM_BASE_URL` | Backend | Model identifier and optional custom provider endpoint |
| `LLM_TIMEOUT_SECONDS`, `LLM_CONFIDENCE_THRESHOLD`, `LLM_MAX_RETRIES` | Backend | Upstream timeout (`8.0`), confidence cutoff (`0.60`), and retry limit (`1`) |
| `VITE_API_BASE_URL` | Frontend | Leave blank locally to use the Vite `/api` proxy; set to HTTPS backend origin when deployed separately |

Safe `.env.example` template:

```env
APP_NAME=SwarSathi Backend
APP_VERSION=2.0.0
APP_ENV=development
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

LLM_PROVIDER=openai
LLM_API_KEY=
LLM_MODEL=gpt-4o-mini
LLM_BASE_URL=
LLM_TIMEOUT_SECONDS=8.0
LLM_CONFIDENCE_THRESHOLD=0.60
LLM_MAX_RETRIES=1

VITE_API_BASE_URL=
```

---

## Project Structure

```text
.
├── backend/
│   ├── app/
│   │   ├── routes/         # /api/health, /api/forms/{name}, /api/extract
│   │   ├── schemas/        # Pydantic validation & sensitive/non-sensitive field sets
│   │   ├── services/       # Path-safe form loader & LLM extraction client
│   │   ├── config.py       # Environment configuration
│   │   └── main.py         # FastAPI app, CORS & security headers middleware
│   └── requirements.txt
├── docs/                   # Security, Privacy, Accessibility, Deployment & Testing docs
├── forms/                  # Versioned JSON templates (pension, widow, disability, scholarship)
├── frontend/
│   ├── src/
│   │   ├── assets/         # Embedded NotoSans Unicode fonts & imagery
│   │   ├── components/     # Shell, error boundary, voice & review screens
│   │   ├── context/        # In-memory language & conversation state
│   │   ├── data/           # Active service registry, Central & TN scheme catalogs
│   │   ├── engine/         # State machine, voice commands, validation & eligibility rules
│   │   ├── hooks/          # Routing, health check & Web Speech API hooks
│   │   ├── locales/        # Tamil, Kannada, Hindi & English translations
│   │   ├── pages/          # Landing, Schemes, Eligibility, Apply, Documents, Assistant, Help
│   │   └── services/       # Hybrid AI client, voice config & dynamic jsPDF generator
│   ├── package.json
│   ├── vercel.json
│   └── vite.config.ts
├── tests/                  # Pytest suites for health, extraction & security controls
├── .env.example
└── render.yaml
```

---

## Real-World Impact & Hackathon Innovation

- **Built for Shared Devices & Rural Constraints**: Zero-login, zero-storage design lets citizens safely prepare forms on a family member's phone or a community kiosk without leaving personal data behind.
- **Privacy by Architecture**: Sensitive fields are enforced out of AI pipelines on both client and server rather than relying solely on prompt instructions.
- **Trustworthy Assisted Filing**: **Family & Helper Mode** reflects how families actually help elders in India while preserving transparency (`Entered by Citizen` vs. `Entered by Helper`) and requiring final citizen handoff before export.
- **Accessible by Default**: High-contrast typography (`18px+` body text), `48px+` interactive targets (`64px–76px` primary voice controls), semantic ARIA roles, and responsive layout across mobile and desktop viewports (documented in [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)).
- **No Hallucinated Welfare Portals**: Unverified services remain marked **Coming Soon**, unverified benefit amounts are flagged, and expired schemes are excluded from recommendations.

---

## Privacy, Security & Ethical Considerations

- **Zero Persistent Storage**: No backend database, analytics tracking, cookies, `localStorage`, or `sessionStorage` is used for citizen entries; clearing or starting a new form resets in-memory state immediately.
- **Default Sensitive-Field Masking**: Aadhaar, mobile, and bank account numbers stay masked across review screens, spoken summaries, and PDF drafts unless explicitly revealed by the user.
- **No OTPs or Portal Credentials**: The platform never asks for OTPs, PINs, or government/banking passwords.
- **API & Header Hardening**: Interactive OpenAPI docs are disabled in `staging`/`production`, `/api/extract` returns `Cache-Control: no-store`, form loading guards against path traversal, and both Vercel and FastAPI attach `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy: no-referrer` (see [docs/SECURITY.md](docs/SECURITY.md)).
- **Browser Speech Disclosure**: When microphone dictation is enabled, audio is processed by the user's browser speech service; users preferring zero external audio processing can complete every step via text and touch controls (see [docs/PRIVACY.md](docs/PRIVACY.md)).
- **Downloadable vs. Printed PDF Script Shaping**: Direct `jsPDF` downloads embed `NotoSans` fonts for portable offline A4 files without full OpenType GSUB conjunct reordering; browser print (`window.print()`) uses native HarfBuzz shaping for complex Tamil, Kannada, and Devanagari conjuncts.

---

## Future Enhancements

- **Verify and Activate Queued Services**: Complete official field verification for the 4 `Coming Soon` workflows (*Maternity Benefit / PICME*, *Healthcare / AB-PMJAY*, *Rural Housing / PMAY-G*, and *Employment / MGNREGA*).
- **Expand State Catalogs & Languages**: Add verified welfare datasets and regional language support beyond Central and Tamil Nadu schemes.
- **Full Indic Conjunct Shaping in Downloaded PDFs**: Upgrade direct downloadable PDF generation with HarfBuzz-backed shaping so downloaded files match browser-print typography.
- **Offline / On-Device Speech Recognition**: Support local ASR models for low-connectivity environments without relying on browser-vendor cloud speech services.
- **Facilitation-Centre Handoff Summary**: Add structured summary formatting alongside A4 drafts for verified entry at CSC and e-Sevai centres.

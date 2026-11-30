# Kagaz Saathi

**Your Voice. Your Rights. Your Services.**

[![Frontend](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-087E8B?style=flat-square)](frontend/package.json)
[![Backend](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Pydantic%20v2-172B4D?style=flat-square)](backend/requirements.txt)
[![Languages](https://img.shields.io/badge/Languages-Tamil%20%7C%20Kannada%20%7C%20Hindi%20%7C%20English-E9A23B?style=flat-square)](#1-multilingual-voice-first-experience)
[![Architecture](https://img.shields.io/badge/Storage-Zero%20DB%20%2F%20In--Memory%20Only-43866D?style=flat-square)](docs/PRIVACY.md)

**Kagaz Saathi** *(codebase/service identifier: `SwarSathi`)* is an independent, voice-first, multilingual citizen-assistance and welfare application-draft preparation platform designed for senior citizens, first-generation learners, persons with disabilities, widows, and families navigating government welfare documentation in India.

> **Important Civic Disclaimer**: Kagaz Saathi is **not** an official government portal. It never submits applications directly to government departments and never guarantees eligibility or government approval. Every generated PDF is an applicant preparation draft that must be verified and submitted through authorized government channels or local facilitation centres (such as CSC or e-Sevai centres).

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement](#problem-statement)
3. [Our Solution](#our-solution)
4. [Key Features](#key-features)
5. [How It Works](#how-it-works)
6. [AI Capabilities](#ai-capabilities)
7. [Technology Stack](#technology-stack)
8. [System Architecture](#system-architecture)
9. [Installation and Setup](#installation-and-setup)
10. [Environment Variables](#environment-variables)
11. [Project Structure](#project-structure)
12. [Usage Guide](#usage-guide)
13. [Screenshots / Demo](#screenshots--demo)
14. [Hackathon Innovation and Impact](#hackathon-innovation-and-impact)
15. [Challenges and Solutions](#challenges-and-solutions)
16. [Future Enhancements](#future-enhancements)
17. [Team / Contributors](#team--contributors)
18. [License](#license)

---

## Project Overview

Accessing welfare benefits in India often requires navigating fragmented Central and State portals, interpreting dense eligibility rules in unfamiliar languages, and filling out repetitive forms with sensitive personal details. **Kagaz Saathi** bridges this gap by combining:

- **Multilingual voice-first guidance** in Tamil, Kannada, Hindi, and English
- **Verified scheme discovery** across Central and Tamil Nadu welfare programs
- **Deterministic, explainable eligibility checks** without black-box decisions
- **Privacy-first application draft preparation** with strict sensitive-field isolation and zero persistent storage
- **Printable A4 draft PDFs** ready for review and submission at CSC / e-Sevai centres or official portals

The platform runs with **zero user logins, zero cookies, zero `localStorage`/`sessionStorage` citizen records, and zero backend database persistence**.

---

## Problem Statement

Millions of eligible citizens—especially senior citizens, rural households, widows, persons with disabilities, and first-generation students—miss out on welfare benefits or rely on informal intermediaries due to:

- **Language & Literacy Barriers**: Most government portals and guidelines are English-heavy or use bureaucratic terminology that is difficult to understand on a mobile screen.
- **Scheme Discovery Fragmentation**: Citizens struggle to know which Central or State schemes apply to their age, district, income band, or household status—or whether a scheme is still active.
- **Form Anxiety & Sensitive Data Risk**: Entering Aadhaar numbers, mobile numbers, and bank account details into unfamiliar websites raises genuine privacy fears, while minor formatting errors cause delays.
- **Unstructured Assisted Filing**: Family members, neighbours, or local volunteers often help elders fill out forms, yet existing tools offer no clear attribution, plain-language explanations, or mandatory citizen review before finalizing a document.

---

## Our Solution

Kagaz Saathi reimagines welfare form preparation around **voice accessibility, radical transparency, and privacy by architecture**:

1. **Speak or Type in Your Language**: Every screen, spoken prompt, voice command, validation message, and PDF draft works in **Tamil (`ta-IN`)**, **Kannada (`kn-IN`)**, **Hindi (`hi-IN`)**, and **English (`en-IN`)**.
2. **Verify Before You Apply**: Citizens can search verified Central and Tamil Nadu schemes with official source URLs, required document checklists, and clear lifecycle checks (filtering out expired programs).
3. **Transparent Rule Matching**: A deterministic eligibility assistant evaluates published scheme criteria and clearly explains *what matched*, *what did not match*, and *what must be verified locally* (such as BPL/Ration or Awaas+ records).
4. **Hybrid Privacy-Preserving Extraction**: Conversational answers for 6 non-sensitive fields can use an optional backend LLM (`OpenAI`, `OpenAI-compatible`, or `Gemini`), while sensitive identifiers (`aadhaar_number`, `mobile_number`, `bank_account_number`) never leave the user's browser.
5. **Assisted Family & Helper Mode with Citizen Lock**: Family members can help enter data with live `Entered by Citizen` / `Entered by Helper` tags, **Explain Simply** helpers, and masked read-aloud review—but helpers are blocked from generating a PDF until control is handed back to **Citizen Mode** and confirmed by the applicant.

---

## Key Features

### 1. Multilingual Voice-First Experience
- Full UI localization, spoken Web Speech synthesis (`SpeechSynthesis`), and speech recognition (`SpeechRecognition`) across **4 Indian languages**:

| Language | Locale Code | UI & PDF Fonts | Voice Commands & Read-Aloud |
| --- | --- | --- | --- |
| Tamil | `ta-IN` | `Noto Sans Tamil` | Supported |
| Kannada | `kn-IN` | `Noto Sans Kannada` | Supported |
| Hindi | `hi-IN` | `Noto Sans Devanagari` | Supported |
| English | `en-IN` | `Noto Sans` | Supported |

- Always includes full typed input fields and large clickable quick-select buttons (`min-h-[48px]` touch targets) so citizens never depend solely on a microphone.

### 2. Government Scheme Explorer (`/schemes`, `/schemes/:slug`)
- Curated catalog of **17 scheme records** (16 active Central and Tamil Nadu schemes + 1 expired scheme guard record `central-pmgky-2016` used to enforce active-only filtering).
- Multi-dimensional filtering by **search keywords**, **jurisdiction** (Central / State), **state**, **district** (including rural-only vs. metropolitan district rules), **category**, and **beneficiary group**.
- Every scheme detail page shows department provenance, official source & portal URLs, last-verified dates, required documents, step-by-step application guidance, and unverified-benefit notices where applicable.

### 3. Smart Eligibility Assistant (`/eligibility`)
- **100% deterministic rule evaluation** (`eligibilityMatcher.ts`) over structured scheme metadata—never an LLM guess.
- Adaptive multi-step questionnaire supporting `"I don't know"` / `"Prefer not to answer"` choices without blocking progress.
- Categorizes outcomes transparently into **Matched**, **Needs Verification / Unverified Info**, and **Criteria Not Matched**, paired with local verification reminders and non-decision disclaimers.

### 4. Multi-Service Application Preparation Engine (`/apply`, `/apply/:slug`)
Four active JSON-driven application draft workflows validated with Zod on the frontend and Pydantic on the backend:

| Service | Route Slug | Template File | Linked Schemes |
| --- | --- | --- | --- |
| **Old Age Pension Application** | `/apply/pension` | [forms/pension.json](forms/pension.json) | `central-ignoaps`, `tn-ignoaps` |
| **Widow Pension Application Preparation** | `/apply/widow-pension` | [forms/widow_pension.json](forms/widow_pension.json) | `central-ignwps`, `tn-dwps` |
| **Disability Pension Application Preparation** | `/apply/disability-pension` | [forms/disability_pension.json](forms/disability_pension.json) | `tn-daps`, `central-igndps` |
| **Student Scholarship Application Preparation** | `/apply/scholarship` | [forms/scholarship.json](forms/scholarship.json) | `central-pms-sc`, `tn-pudhumai-penn` |

Four additional service categories (**Maternity Benefit**, **Healthcare Card & Hospitalization**, **Rural Housing Assistance**, and **Employment & Job Card**) are intentionally marked **Coming Soon** until official portal fields (such as PICME RCH-ID or SECC/Awaas+ survey verification) are completely verified.

### 5. Family & Helper Mode
- Switch seamlessly between **Citizen Mode** and **Family & Helper Mode** with zero accounts or logins.
- Tags every field answer in temporary reducer memory as **Entered by Citizen** or **Entered by Helper**.
- Includes **Explain Simply** plain-language guidance for complex questions, masked spoken read-aloud review, inline citizen edits, and a **state-machine approval lock** requiring handoff back to Citizen Mode + explicit citizen confirmation before exporting a draft.

### 6. Printable A4 Draft PDFs & Default Masking
- Client-side A4 PDF generation using dynamically imported `jsPDF` with 8 embedded `NotoSans` TrueType font files (`Regular` and `Bold` for Latin, Devanagari, Tamil, and Kannada).
- Native browser A4 print support (`window.print()`).
- Sensitive fields (`aadhaar_number`, `mobile_number`, `bank_account_number`) are **masked by default** (`XXXX XXXX 0123`, `XXXXXX3210`, `XXXXXXXX9012`) across review screens, spoken summaries, and PDFs unless the citizen explicitly opts in after a privacy warning.

### 7. Document Guide (`/documents`), Voice Preview (`/assistant`), & Help (`/help`)
- Dedicated **Document Checklist & Purpose Guide** explaining why each document is needed and how privacy is protected.
- Interactive **Voice Assistant Preview** allowing users to test multilingual speech synthesis and inspect supported voice commands before starting a form.

---

## How It Works

1. **Choose Language & Explore**: Open the platform, choose Tamil, Kannada, Hindi, or English, and either explore active welfare schemes (`/schemes`) or run the Smart Eligibility Assistant (`/eligibility`).
2. **Select an Application Draft**: Open the Applications Centre (`/apply`) or jump directly from a matched scheme into one of the 4 active workflows (`/apply/pension`, `/apply/widow-pension`, `/apply/disability-pension`, or `/apply/scholarship`).
3. **Select Mode (Citizen or Helper)**: Choose whether the applicant is answering independently or being assisted in **Family & Helper Mode**.
4. **Speak, Type, or Tap**: Answer each prompt using the microphone, typed input, or large quick-select pills. Voice commands (`Yes`, `No`, `Repeat`, `Go back`, `Change my name` in all 4 languages) are recognized before extraction.
5. **Hybrid Validation & Extraction**:
   - Non-sensitive conversational answers (`full_name`, `father_or_husband_name`, `date_of_birth`, `gender`, `village`, `district`) are normalized via `/api/extract` (when configured) or local deterministic fallback.
   - Sensitive numbers and form-specific fields are validated exclusively inside the browser.
6. **Review, Handoff & Export**: Inspect the masked summary, play an audio read-aloud of entered answers, edit any field, hand back to **Citizen Mode** (if a helper assisted), confirm the declaration, and download or print the A4 preparation draft.
7. **Automatic Session Clear**: Clicking **Cancel & Clear** or **Start Another Application** wipes all reducer state from browser RAM immediately.

---

## AI Capabilities

Kagaz Saathi uses a **strictly bounded, privacy-preserving hybrid AI architecture** rather than passing entire forms or personal identities to an LLM.

### What AI Actually Does
- **Backend Extraction Endpoint (`POST /api/extract`)**: Implemented in [backend/app/routes/extract.py](backend/app/routes/extract.py) and [backend/app/services/llm_service.py](backend/app/services/llm_service.py), it extracts clean structured values from conversational/mixed-language utterances (including Hinglish and regional phrasing) into strict JSON (`{"value": string, "confidence": float}`).
- **Supported LLM Providers**: Configurable on the backend for **OpenAI**, **OpenAI-compatible endpoints**, or **Google Gemini** (`temperature: 0.0`, JSON response format enforced).
- **Guardrails & Reliability**:
  - Confidence threshold check (`LLM_CONFIDENCE_THRESHOLD`, default `0.60`) rejects ambiguous extractions (`reason: "low_confidence"`).
  - Automatic retry (`LLM_MAX_RETRIES`, default `1`) and timeout protection (`LLM_TIMEOUT_SECONDS`, default `8.0s`).
  - Strict Pydantic validation (`ExtractRequest` with `extra="forbid"`, `LLMExtractionPayload`) plus frontend Zod validation (`ExtractResponseSchema`).
  - Zero-PII logging: backend logger records only field ID, language, attempt count, and HTTP status—never user utterances or extracted values.

### What AI Never Touches
- **Hard Sensitive-Field Boundary**: `aadhaar_number`, `mobile_number`, and `bank_account_number`—along with all numeric and form-specific fields not in the 6-field allowlist—are **never transmitted** to `/api/extract` or any LLM.
  - Frontend enforcement: `isSensitiveOrNumericField` and `API_EXTRACTION_SUPPORTED_FIELDS` in [frontend/src/services/aiService.ts](frontend/src/services/aiService.ts).
  - Backend enforcement: `SENSITIVE_FIELD_IDS` returns **HTTP `400`**, and any non-allowlisted `field_id` returns **HTTP `422`**.
- **Local Deterministic Processing (`DeterministicLocalAnswerProcessor`)**: Handles sensitive digits locally in [frontend/src/engine/conversationEngine.ts](frontend/src/engine/conversationEngine.ts), including Unicode numeral conversion (Devanagari, Tamil, Kannada digits to ASCII) and spoken English/Hindi number-word mapping, plus full offline fallback when the backend is unavailable.
- **Eligibility Engine Is Rule-Based, Not LLM-Driven**: Scheme matching in [frontend/src/engine/eligibilityMatcher.ts](frontend/src/engine/eligibilityMatcher.ts) uses deterministic rules over verified metadata so eligibility explanations remain consistent and auditable.

---

## Technology Stack

| Layer | Technologies Used |
| --- | --- |
| **Frontend** | React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4, Zod, Lucide React |
| **Voice & Speech** | Browser Web Speech API (`SpeechRecognition` & `SpeechSynthesis`) with typed/button fallback |
| **PDF & Typography** | `jsPDF` (dynamically imported), 8 embedded `NotoSans` TTF fonts (`Regular`/`Bold` for Latin, Devanagari, Tamil, Kannada), `window.print()` |
| **Backend API** | Python 3.11+, FastAPI, Uvicorn, Pydantic v2, `httpx`, `python-dotenv` |
| **AI / LLM Integration** | Configurable backend client supporting OpenAI, OpenAI-compatible APIs, and Google Gemini |
| **Data & Storage** | Stateless / Ephemeral in-memory React reducer state + versioned JSON form templates (`forms/*.json`); **no database, cookies, or web storage** |
| **Testing** | Vitest, React Testing Library, JSDOM, Pytest, FastAPI `TestClient` |
| **Deployment Blueprint** | Vercel (`frontend/vercel.json`) + Render (`render.yaml`) |

---

## System Architecture

```mermaid
flowchart LR
    Citizen["Citizen / Helper Browser"] --> UI["React 19 + TypeScript SPA\n(4 Languages, Citizen & Helper Mode)"]

    subgraph Browser["Client-Side Browser Runtime (Zero Storage / RAM Only)"]
        UI --> Speech["Web Speech API\n(SpeechRecognition & SpeechSynthesis)"]
        UI --> Elig["Deterministic Eligibility Engine\n(17 Central & TN Scheme Rules)"]
        UI --> LocalProc["DeterministicLocalAnswerProcessor\n(Aadhaar, Mobile, Bank, Numeric & Offline Fallback)"]
        UI --> PdfGen["Dynamic jsPDF + NotoSans Fonts\n& Browser Print A4 Draft"]
        UI --> ApiClient["ApiAnswerProcessor\n(6 Non-Sensitive Fields Only)"]
    end

    subgraph Backend["FastAPI Backend (Stateless, No DB)"]
        ApiClient -->|"POST /api/extract\n(6 Allowlisted Fields Only)"| ExtractRoute["/api/extract\n(HTTP 400/422 PII Guard & Cache-Control: no-store)"]
        UI -->|"GET /api/health"| HealthRoute["/api/health"]
        UI -->|"GET /api/forms/{name}"| FormsRoute["/api/forms/{name}"]
        FormsRoute --> FormFiles["forms/*.json"]
        ExtractRoute --> LLMClient["LLMService (httpx)\nStrict JSON & Confidence Check"]
    end

    LLMClient -->|"HTTPS (API Key on Server Only)"| Provider["Configured LLM Provider\n(OpenAI / OpenAI-Compatible / Gemini)"]
```

### Architectural Highlights
- **Single-Responsibility Privacy Boundary**: Even if a client attempted to send a sensitive field to `/api/extract`, the backend explicitly rejects it before any LLM call is constructed.
- **On-Demand Bundle Splitting**: The `jsPDF` document generator and 8 embedded `NotoSans` font binaries are loaded dynamically only when the user exports a PDF, keeping initial page load fast.
- **Security Hardening**: FastAPI disables `/docs`, `/redoc`, and `/openapi.json` when `APP_ENV` is `staging` or `production`, restricts CORS to configured origins and `GET`/`POST` methods, and enforces `nosniff`, `DENY`, `no-referrer`, and `Cache-Control: no-store` headers.

---

## Installation and Setup

### Prerequisites
- **Node.js 20+** and **npm**
- **Python 3.11+** (tested with Python 3.14)

### 1. Clone the Repository

```bash
git clone https://github.com/Ishwarya2006-N/Kagaz_Saathi-.git
cd Kagaz_Saathi-
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` in the repository root (optional if running purely offline/local deterministic mode; required only for live LLM extraction on `/api/extract`):

**macOS / Linux:**
```bash
cp .env.example .env
```

**Windows PowerShell:**
```powershell
Copy-Item .env.example .env
```

### 3. Backend Setup (FastAPI)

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

Verify the backend health endpoint at `http://127.0.0.1:8000/api/health`.

### 4. Frontend Setup (React + Vite)

In a second terminal from the repository root:

```bash
npm --prefix frontend install
npm --prefix frontend run dev
```

*(On Windows PowerShell, use `npm.cmd` if ExecutionPolicy restricts `npm.ps1`.)*

Open the application at `http://localhost:5173`. Vite automatically proxies `/api/*` requests to `http://127.0.0.1:8000`.

### 5. Running Tests & Production Build

**Frontend type-check and production build:**
```bash
npm --prefix frontend run build
```

**Frontend test suite (Vitest + React Testing Library):**
```bash
npm --prefix frontend test
```

**Backend test suite (Pytest + FastAPI `TestClient`):**
```powershell
backend\.venv\Scripts\python.exe -m pytest tests -v
```
*(macOS/Linux: `backend/.venv/bin/python -m pytest tests -v`)*

See [docs/TESTING.md](docs/TESTING.md) for the full breakdown of all 13 frontend test files and 3 backend test modules.

---

## Environment Variables

All configuration options are defined in [.env.example](.env.example) and read by [backend/app/config.py](backend/app/config.py) and [frontend/src/services/aiService.ts](frontend/src/services/aiService.ts). **Never commit `.env` files or place API keys in `VITE_*` variables.**

| Variable | Scope | Default / Example | Description |
| --- | --- | --- | --- |
| `APP_NAME` | Backend | `SwarSathi Backend` | FastAPI application title |
| `APP_VERSION` | Backend | `2.0.0` | Reported by `/api/health` |
| `APP_ENV` | Backend | `development` | `development`, `staging`, or `production` (disables Swagger/OpenAPI in staging/prod) |
| `CORS_ORIGINS` | Backend | `http://localhost:5173,http://127.0.0.1:5173` | Comma-separated allowed frontend origins |
| `FORMS_DIR` | Backend | `forms/` (auto-resolved) | Optional override path for JSON form templates |
| `LLM_PROVIDER` | Backend | `openai` | `openai`, `openai_compatible`, or `gemini` |
| `LLM_API_KEY` | Backend | *(empty)* | Secret provider key (backend-only; also accepts `AI_API_KEY` fallback) |
| `LLM_MODEL` | Backend | `gpt-4o-mini` | Model ID (`gemini-2.5-flash` fallback when `LLM_PROVIDER=gemini`) |
| `LLM_BASE_URL` | Backend | *(empty)* | Optional custom base URL for OpenAI-compatible or Gemini gateways |
| `LLM_TIMEOUT_SECONDS` | Backend | `8.0` | Upstream LLM request timeout (minimum `1.0`s) |
| `LLM_CONFIDENCE_THRESHOLD` | Backend | `0.60` | Minimum confidence (`0.0`–`1.0`) required to accept an extracted value |
| `LLM_MAX_RETRIES` | Backend | `1` | Retry count (`0`–`2`) on transient timeout/network/5xx errors |
| `VITE_API_BASE_URL` | Frontend | *(empty)* | Leave blank locally to use Vite's `/api` proxy; set to HTTPS backend origin when deployed separately |

### Safe `.env.example` Template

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
│   │   ├── routes/
│   │   │   ├── extract.py         # POST /api/extract with 400/422 sensitive-field guards
│   │   │   ├── forms.py           # GET /api/forms/{name} validated template metadata
│   │   │   └── health.py          # GET /api/health readiness probe
│   │   ├── schemas/
│   │   │   ├── answer.py          # Strict ExtractRequest/Response & field allowlists
│   │   │   ├── form.py            # FormTemplate Pydantic schema
│   │   │   └── health.py          # HealthResponse schema
│   │   ├── services/
│   │   │   ├── form_loader.py     # Path-traversal-safe JSON template loader
│   │   │   └── llm_service.py     # OpenAI / OpenAI-compatible / Gemini httpx client
│   │   ├── config.py              # Environment settings loader
│   │   └── main.py                # FastAPI app, CORS, security headers middleware
│   └── requirements.txt
├── docs/
│   ├── ACCESSIBILITY.md           # Viewport audits, >=48px targets & ARIA standards
│   ├── DEPLOYMENT.md              # Private staging blueprint (Vercel + Render)
│   ├── PRIVACY.md                 # Zero-storage & Family Mode privacy guarantees
│   ├── SECURITY.md                # Threat boundaries & sensitive-field isolation
│   └── TESTING.md                 # Automated test suites & Chromium audit scope
├── forms/
│   ├── disability_pension.json    # Disability Pension form template
│   ├── pension.json               # Old Age Pension form template
│   ├── scholarship.json           # Student Scholarship form template
│   └── widow_pension.json         # Widow Pension form template
├── frontend/
│   ├── src/
│   │   ├── assets/                # 8 NotoSans TTF fonts & citizen hero image
│   │   ├── components/            # PlatformShell, ErrorBoundary, Voice & Review screens
│   │   ├── context/               # LanguageContext, ConversationContext
│   │   ├── data/                  # formsRegistry, geographyRegistry, Central & TN schemes
│   │   ├── engine/                # State machine, commandHandler, validation, eligibilityMatcher
│   │   ├── hooks/                 # Custom router, backend health, Web Speech API hooks
│   │   ├── locales/               # Full 4-language translation dictionaries
│   │   ├── pages/                 # Landing, Schemes, Eligibility, Apply, Documents, Assistant, Help
│   │   ├── services/              # Hybrid aiService, voiceService, jsPDF generator
│   │   ├── theme/                 # High-contrast Digital India design tokens
│   │   ├── types/                 # Shared TypeScript interfaces
│   │   └── *.test.tsx             # 13 Vitest + React Testing Library test suites
│   ├── index.html
│   ├── package.json
│   ├── vercel.json                # SPA fallback & browser security headers
│   └── vite.config.ts
├── tests/
│   ├── test_extract.py            # Backend extraction, retry, timeout & PII block tests
│   ├── test_health.py             # Health & form template endpoint tests
│   └── test_security.py           # CORS, path traversal, header & key-leakage tests
├── .env.example
├── .gitignore
├── render.yaml                    # Render staging service configuration
└── README.md
```

---

## Usage Guide

### Navigating the Application
- **Home (`/`)**: Select a language, launch the Old Age Pension voice workflow, or jump into Scheme Discovery.
- **Scheme Explorer (`/schemes` & `/schemes/:slug`)**: Search and filter active Central and Tamil Nadu schemes, inspect required documents, and view verified official portal links.
- **Eligibility Assistant (`/eligibility`)**: Answer adaptive questions (age band, state/area, annual income/BPL status, life situation) to see which schemes match and what local documents must be verified.
- **Applications Centre (`/apply` & `/apply/:slug`)**: Choose **Citizen Mode** or **Family & Helper Mode** and launch any of the 4 active draft builders.
- **Documents (`/documents`)**, **Voice Preview (`/assistant`)**, and **Help (`/help`)**: Understand document privacy, test audio prompts, and review step-by-step instructions.

### Supported Voice Commands
During voice-guided form entry, the command parser (`commandHandler.ts`) recognizes phrases across all four languages before running answer extraction:

| Action | English Examples | Hindi Examples | Tamil Examples | Kannada Examples |
| --- | --- | --- | --- | --- |
| **Confirm** | `yes`, `correct`, `confirm` | `हाँ`, `जी हाँ`, `सही` | `ஆம்`, `ஆமாம்`, `சரி` | `ಹೌದು`, `ಸರಿ` |
| **Reject** | `no`, `wrong`, `incorrect` | `नहीं`, `गलत` | `இல்லை`, `தவறு` | `ಇಲ್ಲ`, `ತಪ್ಪು` |
| **Repeat** | `repeat`, `say again` | `दोबारा बोलिए`, `फिर से बोलिए` | `மீண்டும் சொல்லுங்கள்` | `ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ` |
| **Go Back** | `go back`, `previous` | `पीछे जाइए`, `वापस जाइए` | `பின்னால் செல்லுங்கள்` | `ಹಿಂದಕ್ಕೆ ಹೋಗಿ` |
| **Edit Name** | `change my name` | `नाम बदलें` | `பெயரை மாற்றுங்கள்` | `ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ` |

---

## Screenshots / Demo

> **Placeholder Section**: Replace the placeholders below with actual screenshots, screen-recording GIFs, or a hosted demo video URL before final hackathon submission.

| Screen / Flow | Asset Placeholder |
| --- | --- |
| **Multilingual Landing & Language Switcher** | `![Landing Screen Placeholder](docs/assets/landing-preview.png)` *(add image)* |
| **Scheme Explorer & Filters (`/schemes`)** | `![Scheme Explorer Placeholder](docs/assets/schemes-preview.png)` *(add image)* |
| **Smart Eligibility Assistant (`/eligibility`)** | `![Eligibility Assistant Placeholder](docs/assets/eligibility-preview.png)` *(add image)* |
| **Voice Entry & Family/Helper Mode (`/apply/pension`)** | `![Voice & Helper Mode Placeholder](docs/assets/voice-helper-preview.png)` *(add image)* |
| **Masked Review & A4 PDF Draft Output** | `![PDF Draft Output Placeholder](docs/assets/pdf-draft-preview.png)` *(add image)* |
| **Demo Video / Walkthrough Link** | `[Add Demo Video URL Here]` |

---

## Hackathon Innovation and Impact

- **Privacy-by-Architecture, Not Policy**: Sensitive identifiers (`aadhaar_number`, `mobile_number`, `bank_account_number`) are structurally blocked from leaving the browser for AI extraction—verified by automated frontend and backend tests.
- **Zero-Persistence Citizen Safety**: Built specifically for shared family phones and public/CSC devices—no accounts, no stored history, and one-click **Cancel & Clear** RAM reset.
- **Accountable Assisted Filing**: **Family & Helper Mode** mirrors real-world Indian household usage (children or volunteers assisting elders) while enforcing answer attribution and a mandatory citizen handoff lock before PDF generation.
- **Honest Welfare Guardrails**: Rather than inventing unverified government portal fields or recommending closed schemes, Kagaz Saathi flags unverified benefits, filters out expired schemes, and keeps unverified workflows in **Coming Soon** status.
- **Inclusive Accessibility**: High-contrast Digital India palette, `18px+` readable body copy, `48px+` touch targets (`64px–76px` primary voice actions), ARIA landmarks, and verified zero horizontal overflow across viewports from `360×800` to `1920×1080` (see [docs/ACCESSIBILITY.md](docs/ACCESSIBILITY.md)).

---

## Challenges and Solutions

| Challenge | Engineering Solution Implemented |
| --- | --- |
| **Using LLM extraction without exposing Aadhaar, mobile, or bank details** | Enforced dual-layer field allowlisting (`API_EXTRACTION_SUPPORTED_FIELDS` in `aiService.ts` and `NON_SENSITIVE_FIELD_IDS` / `SENSITIVE_FIELD_IDS` in `extract.py`) plus local browser-only Unicode & number-word digit parsing. |
| **Rendering Tamil, Kannada, and Devanagari in downloadable A4 PDFs without bloating initial load** | Embedded 8 `NotoSans` TTF font files inside the `jsPDF` module and loaded it via dynamic `import()` only when exporting a PDF, while pairing it with `window.print()` for full browser HarfBuzz OpenType conjunct shaping. |
| **Handling inconsistent browser speech recognition or offline/unconfigured backends** | Wrapped `ApiAnswerProcessor` with automatic retry, Zod schema checks, and seamless fallback to `DeterministicLocalAnswerProcessor`, typed fields, and clickable quick-select buttons on every step. |
| **Preventing helpers from finalizing forms without the citizen's consent** | Tracked field provenance in ephemeral reducer memory (`Entered by Citizen` vs. `Entered by Helper`) and blocked completion in `stateMachine.ts` and `ReviewScreen` until switched back to Citizen Mode with explicit confirmation. |

---

## Future Enhancements

The following capabilities are **not yet implemented** and represent realistic next steps beyond the current hackathon build:

- **Complete Verification of `Coming Soon` Workflows**: Finalize and activate the 4 queued services (`Maternity Benefit / PICME`, `Healthcare / AB-PMJAY`, `Rural Housing / PMAY-G`, and `Employment / MGNREGA`) once all official portal fields are verified.
- **Expanded State & Language Coverage**: Add verified state welfare catalogs and regional UI/font/voice packs beyond Central + Tamil Nadu (`ta-IN`, `kn-IN`, `hi-IN`, `en-IN`).
- **Full Indic Conjunct Shaping in Downloaded PDFs**: Replace sequential TTF glyph rendering in client-side `jsPDF` downloads with a HarfBuzz-backed WASM or server-assisted stateless PDF renderer so downloaded PDFs match browser-print typography.
- **On-Device / Offline Speech Recognition**: Integrate lightweight local ASR (such as Whisper-based edge models) for low-connectivity rural environments without relying on browser-vendor cloud speech engines.
- **CSC / e-Sevai Operator Handoff Packet**: Export an optional QR-encoded or structured summary sheet alongside the A4 draft to speed up verified operator entry at authorized facilitation centres.

---

## Team / Contributors

> Update the table below with your hackathon team members, roles, and GitHub handles before submission.

| Name | Role | GitHub / Contact |
| --- | --- | --- |
| *Team Member 1* | *e.g., Full-Stack & Architecture* | *[@username](https://github.com/)* |
| *Team Member 2* | *e.g., Frontend & Multilingual UX* | *[@username](https://github.com/)* |
| *Team Member 3* | *e.g., Backend, AI Extraction & Security* | *[@username](https://github.com/)* |

---

## License

No `LICENSE` file is currently present in this repository (and `frontend/package.json` is marked `"private": true`).

If you plan to open-source **Kagaz Saathi** for hackathon judging or community contributions, add a standard `LICENSE` file (such as the MIT or Apache-2.0 License) at the repository root.

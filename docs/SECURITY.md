# SwarSathi Security Architecture & Audit

## 1. Sensitive Information Controls

- **Client-Only Processing of Sensitive Identifiers**:
  - `aadhaar_number`, `mobile_number`, and `bank_account_number` are never transmitted to `/api/extract` or any LLM provider.
  - Enforced on the frontend in `frontend/src/services/aiService.ts` (`isSensitiveOrNumericField` + `API_EXTRACTION_SUPPORTED_FIELDS`) and on the backend in `backend/app/routes/extract.py` (`SENSITIVE_FIELD_IDS` rejects with HTTP `400`; unexpected `field_id`s reject with HTTP `422`).
- **No OTPs or Passwords Collected**: SwarSathi never requests OTPs, PINs, internet-banking passwords, or citizen portal login credentials anywhere in Scheme Explorer, Eligibility Assistant, Applications Centre, or Family & Helper Mode.
- **Default UI & PDF Masking**:
  - Sensitive identifiers default to masked strings (`XXXX XXXX 0123`, `XXXXXX3210`, `XXXXXXXX9012`) across `ReviewScreen`, `CompletionScreen`, spoken summary read-aloud, and downloaded PDFs.
  - Explicit user opt-in with a clear privacy warning is required to reveal or include unmasked numbers.
- **Strict In-Memory Ephemeral State**:
  - Zero `localStorage`, `sessionStorage`, IndexedDB, or cookie storage is used for citizen answers or helper attribution.
  - Clicking **Cancel & Clear** or **Start Another Application** resets reducer state immediately.

## 2. Backend & API Security

- **Request Validation**: `ExtractRequest` uses `ConfigDict(extra="forbid")` so undocumented keys are rejected cleanly with HTTP `422`.
- **LLM Output Validation**: `parse_llm_json` strips markdown fences and validates strict schema types (`value` string, finite `confidence` float in `[0.0, 1.0]`). Upstream errors, missing credentials (`503`), timeouts (`504`), or malformed outputs (`502`) never leak API keys, stack traces, or user utterances in HTTP responses or server logs.
- **Form Loader Hardening**: `backend/app/services/form_loader.py` validates template names strictly against `^[a-z0-9_-]+$` and verifies resolved paths stay inside `FORMS_DIR` before reading JSON files.
- **Security Headers & Cache Control**:
  - `backend/app/main.py` disables `debug` mode, disables interactive `/docs` / `/redoc` / `/openapi.json` when `APP_ENV` is `staging` or `production`, restricts CORS methods to `GET` and `POST`, sets `allow_credentials=False`, attaches `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, and `Referrer-Policy: no-referrer`, and sets `Cache-Control: no-store, max-age=0` on `/api/extract`.
  - `frontend/vercel.json` enforces matching browser security headers plus `Permissions-Policy: microphone=(self), camera=(), geolocation=()`.
- **Credential Isolation**: All LLM API credentials stay strictly on the backend environment (`LLM_API_KEY`); no `VITE_*` variable holds secrets.

## 3. Browser Security Notes

- **HTTPS Requirement**: Web Speech `SpeechRecognition` and secure header policies require HTTPS origins in staging and production (`localhost` only for local dev).
- **External Links**: Official portal and source reference links open in new contexts with `rel="noopener noreferrer"` so external sites cannot access `window.opener`.
- **Browser Speech Disclosure**: Live microphone dictation uses the browser vendor's speech recognition service; disclosures are displayed clearly on voice screens and in `docs/PRIVACY.md`.

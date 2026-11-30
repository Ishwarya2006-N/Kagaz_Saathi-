# SwarSathi Private Staging Deployment Guide

> **Deployment Policy**: **PRIVATE STAGING FIRST**. Do not deploy or expose SwarSathi publicly without completing all safety checks and receiving explicit user approval.

---

## 1. Hosting Architecture Overview

| Layer | Proposed Host | Root / Artifact | Protection Mechanism |
| --- | --- | --- | --- |
| Frontend SPA | **Vercel** | `frontend/` (`dist/` build output) | **Vercel Deployment Protection (Vercel Authentication)** — prevents unauthenticated public access |
| Backend API | **Render** (Python Web Service) | Repository root using `render.yaml` (`--app-dir backend`) | Strict HTTPS, `APP_ENV=staging`, locked `CORS_ORIGINS` to exact Vercel staging origin, no interactive Swagger UI |

---

## 2. Frontend Staging Configuration (Vercel)

Configured in [frontend/vercel.json](../frontend/vercel.json):
- **Root Directory**: `frontend`
- **Build Command**: `npm run build` (`tsc -b && vite build`)
- **Output Directory**: `dist`
- **SPA Routing Fallback**: Rewrites non-asset paths (`/^\/((?!assets\/).*)$/ -> /index.html`) so direct navigation to `/schemes`, `/eligibility`, `/apply`, `/apply/widow-pension`, etc. loads cleanly.
- **Security Headers**: Enforces `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, and `Permissions-Policy: microphone=(self), camera=(), geolocation=()`.
- **Environment Variables**:
  - `VITE_API_BASE_URL`: Set strictly to the Render staging HTTPS backend URL (e.g., `https://swarsathi-backend-staging.onrender.com`). **Never store API keys in `VITE_*` variables.**

---

## 3. Backend Staging Configuration (Render)

Configured in [render.yaml](../render.yaml):
- **Runtime**: Python
- **Build Command**: `pip install -r backend/requirements.txt`
- **Start Command**: `uvicorn app.main:app --app-dir backend --host 0.0.0.0 --port $PORT --proxy-headers --no-access-log`
- **Health Check Path**: `/api/health`
- **Required Staging Environment Variables** (entered securely in Render dashboard):
  - `APP_ENV=staging` (automatically disables `/docs`, `/redoc`, `/openapi.json`)
  - `CORS_ORIGINS`: Exact comma-separated Vercel staging HTTPS origin(s), never `*`
  - `LLM_PROVIDER`: `openai`, `openai_compatible`, or `gemini`
  - `LLM_API_KEY`: Secret provider key (never committed to source control)
  - `LLM_MODEL`: e.g. `gpt-4o-mini`

---

## 4. Private Staging Access Control (Mandatory Before Publishing)

Do **not** rely on security-by-obscurity (an unlinked or hard-to-guess URL is still public).
1. **Vercel**: Enable **Vercel Deployment Protection** (Vercel Authentication / Password Protection) on the staging project in Vercel Project Settings before assigning a staging URL.
2. **Backend (Render)**: Restrict `CORS_ORIGINS` strictly to the protected Vercel staging domain, set `APP_ENV=staging`, disable Uvicorn access logs (`--no-access-log`), and optionally enable Render service IP allowlisting or edge mutual auth if required for internal QA.
3. **Citizen App Zero-Login Rule**: Keep authentication at the **hosting platform layer**; never add mandatory user accounts or profiles inside SwarSathi's citizen flows.

---

## 5. Pre-Deployment Checklist & Common Blockers

- [ ] `npm.cmd --prefix frontend run build` exits cleanly with `0` errors
- [ ] `npm.cmd --prefix frontend test` passes all test files and specs
- [ ] `backend\.venv\Scripts\python.exe -m pytest tests -v` passes all backend tests
- [ ] Zero `.env` files, real API keys, or PII logs exist in the repository
- [ ] Exact Vercel staging origin is ready to set `CORS_ORIGINS` on Render
- [ ] **Estimated Blockers for Automated Agent Publishing**:
  - Repository is not yet connected to a Git remote or authenticated Vercel/Render CLI session; creating remote deployments requires user-owned Vercel/Render accounts, real `LLM_API_KEY` secret provisioning, and explicit approval.

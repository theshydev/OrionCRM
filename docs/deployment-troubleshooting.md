# Deployment Troubleshooting

This document tracks production build and deploy issues that were fixed, so similar incidents can be resolved quickly.

## 2026-04-15 - Vercel build failed for /leads

### Symptom

Vercel build failed during static generation with messages similar to:

- Export encountered errors on following paths
- /leads/page: /leads
- Error occurred prerendering page "/leads"
- useSearchParams() should be wrapped in a suspense boundary at page "/leads"

### Root Cause

The Leads page used useSearchParams from next/navigation directly in the page component without a Suspense boundary.

In Next.js App Router static prerender/export flow, this causes a build-time prerender error.

### Fix Applied

File changed:

- apps/web/src/app/leads/page.tsx

Implementation:

1. Moved the original page logic into LeadsPageContent.
2. Wrapped LeadsPageContent with Suspense in the exported LeadsPage component.
3. Added a small loading fallback for the Suspense boundary.

### Verification

Run:

- pnpm --filter @orion-crm/web build

Expected:

- Static pages generate successfully.
- /leads is included in generated routes.
- No export error for /leads/page.

### Git Reference

- Commit: e10fecc
- Message: fix(web): wrap leads search params usage in Suspense for static build

---

## 2026-04-15 - "Failed to fetch" across pages after Vercel deploy

### Symptom

Pages that load live CRM data (Leads, Opportunities, Pipeline, Analytics) showed:

- Failed to fetch

### Root Cause

The frontend API client defaulted to a browser-side base URL of `http://localhost:3001` when `NEXT_PUBLIC_API_URL` was not configured.

In production, browser requests to localhost are unreachable from user devices, causing network fetch failures.

### Fix Applied

Files changed:

- apps/web/src/lib/api.ts
- apps/web/src/app/api/[...path]/route.ts
- apps/web/.env.example

Implementation:

1. Frontend client now defaults to same-origin requests when `NEXT_PUBLIC_API_URL` is not set.
2. Added Next.js catch-all API proxy route to forward `/api/*` calls to backend URL from `API_URL` (or fallback).
3. Added clearer error handling when upstream API is unreachable.
4. Updated environment template to use `API_URL` for production-safe routing.

### Verification

Run:

- pnpm --filter @orion-crm/web build

Expected:

- Build succeeds.
- Requests no longer fail due to browser localhost targeting in production.
- In production, set `API_URL` to deployed backend base URL.

### Deployment Note

For Vercel (web project):

- Set `API_URL` in Project Settings -> Environment Variables.
- Use backend origin only, for example: `https://api.your-domain.com`
- Do not include trailing `/api` in `API_URL`.

---

## Template For Future Incidents

Copy this structure for each new issue:

- Date
- Symptom
- Root Cause
- Fix Applied
- Verification
- Git Reference

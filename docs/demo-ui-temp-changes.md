# Demo UI Temporary Changes (Easy Notes)

## Why we did this
We made the frontend feel fully clickable for your demo.
Backend, API, and auth are not ready yet, so we added "demo behavior" to simulate actions.

Think of it like a toy steering wheel in a parked car:
- It moves and looks real
- But it does not drive the real engine yet

## What we changed

### 1) Better navigation flow
- Sidebar no longer uses "Overview"
- Sidebar now has:
  - Dashboard
  - Contacts
  - Opportunities
  - Pipeline
  - Analytics
- Clicking Orion logo in sidebar goes to Landing page

### 2) Added real demo pages
- Created Dashboard page
- Created Analytics page

### 3) Landing page CTA update
- Main CTA text changed to "Dashboard"
- CTA now opens Dashboard page
- Fixed hero video layer so button clicks are not blocked
- Fixed CTA spacing so text is not overlapped

### 4) Favicon update
- App now uses `public/favicon.png` for browser tab icon

### 5) Made buttons feel functional (demo mode)
- Added temporary demo event helper
- Added toast popup messages (bottom-right)
- Many buttons now show a short feedback message like:
  - "Lead creation form opened (demo mode)."
  - "Notifications opened (demo mode)."
- Some old header buttons were changed to real links

### 6) Settings toggles now move
- Toggle buttons now switch ON/OFF on click
- They show demo feedback text

## Files touched
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/app/leads/page.tsx`
- `apps/web/src/app/opportunities/page.tsx`
- `apps/web/src/app/pipeline/page.tsx`
- `apps/web/src/app/settings/page.tsx`
- `apps/web/src/components/Sidebar.tsx`
- `apps/web/src/app/dashboard/page.tsx` (new)
- `apps/web/src/app/analytics/page.tsx` (new)
- `apps/web/src/components/DemoToast.tsx` (new)
- `apps/web/src/lib/demo-actions.ts` (new)
- `apps/web/public/favicon.png` (new asset used)

## Important: these are temporary demo helpers
The following are temporary and should be removed when real backend/auth is connected:
- `apps/web/src/lib/demo-actions.ts`
- `apps/web/src/components/DemoToast.tsx`
- Any `emitDemoAction(...)` calls in pages/components

## Rollback plan (when API/auth is ready)

### Option A (best): if this work is in its own commit
Use git revert on that commit.

Steps:
1. Find commit hash for demo UI commit
2. Run: `git revert <commit-hash>`
3. Resolve conflicts if any
4. Run typecheck and test

### Option B: partial rollback (keep new pages, remove fake behavior)
Use this when you want to keep Dashboard/Analytics pages but remove demo toasts and fake click handlers.

Do this:
1. Delete files:
   - `apps/web/src/lib/demo-actions.ts`
   - `apps/web/src/components/DemoToast.tsx`
2. In `apps/web/src/app/layout.tsx`:
   - Remove `DemoToast` import
   - Remove `<DemoToast />`
3. Remove all `emitDemoAction(...)` handlers from pages/components
4. Replace demo-only buttons with:
   - real API calls, or
   - real auth actions, or
   - proper disabled/loading states

### Option C: full reset to pre-demo UI (manual)
Restore these files from previous git version:
- `apps/web/src/app/layout.tsx`
- `apps/web/src/app/page.tsx`
- `apps/web/src/app/leads/page.tsx`
- `apps/web/src/app/opportunities/page.tsx`
- `apps/web/src/app/pipeline/page.tsx`
- `apps/web/src/app/settings/page.tsx`
- `apps/web/src/components/Sidebar.tsx`

Then delete demo-added files if not needed:
- `apps/web/src/app/dashboard/page.tsx`
- `apps/web/src/app/analytics/page.tsx`
- `apps/web/src/components/DemoToast.tsx`
- `apps/web/src/lib/demo-actions.ts`

## After rollback, what to build next
When backend/auth starts, replace demo behavior with:
1. Auth-protected routes
2. Real API mutations/queries for buttons
3. Loading + error states
4. Server-side logging and telemetry

---
This file is a reminder: demo UX first, real logic later.

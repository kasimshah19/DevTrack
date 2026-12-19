# DevTrack Testing Documentation

## Test Strategy

- **Backend Integration & API Tests**: Run with **Vitest**, **Supertest**, and **mongodb-memory-server** (`8.2.6`) so tests execute against an isolated in-memory MongoDB instance without affecting Atlas or local data.
- **Static Analysis**: Run **ESLint** across both `server/` and `client/` to catch syntax issues, unused variables, and React hook violations.
- **Build Verification**: Run `vite build` on `client/` to confirm React and Tailwind CSS bundle cleanly.
- **Manual End-to-End Verification**: Verify UI flows in the browser against the running Express API and MongoDB Atlas.

## Test Cases

| ID | Category | Test Case | Expected Result | Status |
| --- | --- | --- | --- | --- |
| TC-01 | Health | `GET /api/health` returns API status & connected DB | `200 OK` with `data.status: "ok"` | Passed |
| TC-02 | Routing | Unknown route returns standard 404 JSON | `404 Not Found` with `success: false` | Passed |
| TC-03 | Security | CORS header allows `CLIENT_URL` origin | `Access-Control-Allow-Origin` matches | Passed |
| TC-04 | Security | Helmet security headers present | `x-content-type-options: nosniff` | Passed |
| TC-05 | Errors | Malformed JSON body returns 400 | `400 Bad Request` (`Invalid JSON payload`) | Passed |
| TC-06 | Errors | Oversized body (>10 KB) returns 413 | `413 Payload Too Large` | Passed |
| TC-07 | Errors | Zod, AppError, CastError, duplicate key (409), 500 | Normalized `{ success: false, message, errors? }` | Passed |
| TC-08 | Auth | Register new user (`POST /api/auth/register`) | `201 Created`, JWT returned, password omitted | Passed |
| TC-09 | Auth | Password stored as bcrypt hash in DB | Stored hash != plaintext (`$2...`) | Passed |
| TC-10 | Auth | Register with duplicate email | `409 Conflict` | Passed |
| TC-11 | Auth | Register with invalid email, short password, missing name | `400 Bad Request` with field `errors` | Passed |
| TC-12 | Auth | Login with valid credentials | `200 OK` with JWT & user | Passed |
| TC-13 | Auth | Login with wrong password | `401 Unauthorized` | Passed |
| TC-14 | Auth | Login with unknown email matches wrong-password message | `401 Unauthorized` (`Invalid email or password`) | Passed |
| TC-15 | Auth | Case-insensitive email login | `200 OK` | Passed |
| TC-16 | Auth | `GET /api/auth/me` with valid token | `200 OK` with current user | Passed |
| TC-17 | Auth | `GET /api/auth/me` without token | `401 Unauthorized` | Passed |
| TC-18 | Auth | `GET /api/auth/me` with invalid/tampered token | `401 Unauthorized` (`Invalid token`) | Passed |
| TC-19 | Auth | `GET /api/auth/me` with expired token | `401 Unauthorized` (`Session expired, please log in again`) | Passed |
| TC-20 | Issues | Create issue (`POST /api/issues`) defaults & auth guard | `201 Created`, defaults applied, `401` without token | Passed |
| TC-21 | Issues | Create issue validation & strict unknown-field rejection | `400 Bad Request` on missing/forbidden fields | Passed |
| TC-22 | Issues | List issues with pagination, case-insensitive & regex-safe search | `200 OK` with pagination metadata | Passed |
| TC-23 | Issues | Filters (`status`, `priority`, `type`, `mine=true`) & `sort=priority` | `200 OK`, `critical` ordered first | Passed |
| TC-24 | Issues | Get by ID (`200`), invalid ObjectId (`400`), unknown ID (`404`) | Correct status codes | Passed |
| TC-25 | Issues | Owner edit (`200`), non-owner (`403`), closed edit (`409`) | Ownership & closed lock enforced | Passed |
| TC-26 | Issues | Owner delete (`200` + removed from DB), non-owner (`403`) | Ownership enforced | Passed |
| TC-27 | Issues | Status workflow transitions (`open->in_progress`, `409` invalid, `resolved` note & `resolvedAt`, reopen clears, non-owner `403`) | All transition rules enforced | Passed |
| TC-28 | Dashboard | `GET /api/dashboard/stats` auth guard (`401`) & invalid scope (`400`) | Guarded & validated | Passed |
| TC-29 | Dashboard | Empty DB returns all zeros (`resolutionRate: 0`, no `NaN`) | All zeros returned | Passed |
| TC-30 | Dashboard | `byStatus`, `byPriority`, `byType` zero-filled & match `totals` | Exact counts | Passed |
| TC-31 | Dashboard | `scope=mine` vs `scope=all` filtering | Scoped counts accurate | Passed |
| TC-32 | Dashboard | `recentIssues` max 5, newest first, only `id` & `name` on `createdBy` | No email/password leaked | Passed |
| TC-33 | Dashboard | `resolvedThisWeek` 7-day window & `resolutionRate` percentage | `50%` for 2/4 resolved+closed | Passed |

## Manual Test Checklist

- [x] Backend starts and connects to MongoDB Atlas without errors
- [x] Frontend loads at `http://localhost:5173` without console errors
- [x] User can register, auto-login, see dashboard greeting, and persist session across refresh
- [x] User can log out, get redirected to `/login` when visiting `/`, and log back in
- [x] User can create, search, filter, transition status, resolve with note, edit, and delete issues from the UI
- [x] Non-owner user sees Edit/Delete hidden and read-only notice on another user's issue
- [x] Dashboard displays live stat cards, SVG DonutChart, Priority/Type BarList, ProgressRing, RecentIssues, ScopeToggle, and collapsible System Status

## Manual Testing (Audit Checklist)

| Check | Scenario | Result |
| --- | --- | --- |
| MT-01 | `npm run dev` starts both server (`5000`) and client (`5173`) | PASS |
| MT-02 | Expired or tampered `token` in `localStorage` clears token & redirects to `/login` | PASS |
| MT-03 | Removing `token` in another tab syncs via `storage` event without crashing | PASS |
| MT-04 | Double-click on Login/Register/Issue submit prevented (`submitting` guard) | PASS |
| MT-05 | Refreshing on `/issues/:id` and `/issues/:id/edit` preserves session | PASS |
| MT-06 | Hard refresh in dark mode shows zero flash of light theme | PASS |
| MT-07 | 404 page renders on unknown route with "Back to Dashboard" | PASS |
| MT-08 | Mobile responsive check at `360px`, `390px`, `768px` (no horizontal overflow, drawer works) | PASS |
| MT-09 | Keyboard accessibility (`Skip to content`, `Escape` + `Tab` focus trap in modals) | PASS |

## Phase 6 Manual Acceptance Results

| Test # | Area | Description | Result | Notes |
| --- | --- | --- | --- | --- |
| 1–5 | Dashboard | Stat cards match DB (`25` total, `9` open, `5` in progress, `6` resolved, `5` closed), card links filter `/issues`, `All`/`My` scope toggle, dark/light charts, live refresh | PASS | Verified via `curl` & Chrome against 25 seeded issues |
| 6–9 | Issues List | Debounced case-insensitive & regex-safe search (`(paren)`, `.*`), combined filters, priority sort (`critical` first), 3-page pagination, URL persistence, empty states | PASS | Refresh on Page 2 & browser Back preserved view |
| 10–14 | Create / Edit Form | Create redirects to detail page, inline validation blocks invalid submits (0 requests), edit prefills, non-owner & closed issues show `"You cannot edit this issue"`, double-click guard | PASS | Verified with `demo1`, `demo2`, and closed issue |
| 15–20 | Detail Page | Stepper & allowed buttons, `open -> in_progress -> resolved (note) -> closed`, reopen clears `resolvedAt`, owner-only Edit/Delete (`403` via API), delete modal + `/issues/abc` 400/404 handling | PASS | Non-owner sees read-only note; deleted URL shows `"Issue not found"` |
| 21–26 | Cross-cutting & E2E | Loading/empty/error states, stale-request guard, `360px`/`390px`/`768px` mobile pass, keyboard `Escape` modal close, full new-user E2E run | PASS | Cleanly restored DB after deleting E2E test issues |

## Known Limitations

- Single-role workspace: all authenticated users can view all issues, while only the creator can edit, delete, or change status.
- Batching multiple `<select>` changes in a single synchronous script tick can read stale `searchParams` (normal sequential user interaction works cleanly).
- `ErrorBoundary` fallback, `429` rate-limit UI toast, and mid-action backend-stopped status-change toast were not manually triggered in this browser pass (error normalization is verified in `api.js` and Vitest).

## Results

- **Backend Vitest Suite (`npm test --prefix server`):** `5` test files (`health.test.js`, `errorHandler.test.js`, `auth.test.js`, `issues.test.js`, `dashboard.test.js`), **`63 passed` (0 skipped)**.
- **ESLint (`npm run lint`):** `0` errors on both `server/` and `client/`.
- **Frontend Build (`npm run build --prefix client`):** `vite build` succeeded cleanly.

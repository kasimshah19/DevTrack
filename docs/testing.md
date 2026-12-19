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

| Check | Scenario | Result | Notes |
| --- | --- | --- | --- |
| MT-01 | `npm run dev` starts both server (`5000`) and client (`5173`) | PASS | Verified with MongoDB Atlas connection |
| MT-02 | Expired or tampered `token` in `localStorage` clears token & redirects to `/login` | PASS | No blank screen or infinite spinner |
| MT-03 | Removing `token` in another tab syncs via `storage` event without crashing | PASS | Verified via `storage` listener |
| MT-04 | Double-click on Login/Register/Issue submit prevented (`submitting` guard) | PASS | Single request dispatched |
| MT-05 | Refreshing on `/issues/:id` and `/issues/:id/edit` preserves session | PASS | Auth restored via `/api/auth/me` |
| MT-06 | Hard refresh in dark mode shows zero flash of light theme | PASS | Theme applied before hydration |
| MT-07 | 404 page renders on unknown route with "Back to Dashboard" | PASS | Verified on unknown client route |
| MT-08 | Mobile & tablet responsive check (`360px`, `390px`, `768px`) | PASS | No horizontal overflow; drawer works |
| MT-09 | Keyboard accessibility (`Skip to content`, `Escape` + `Tab` focus trap in modals) | PASS | Verified in delete & resolve modals |
| MT-10 | Invalid form input inline validation on Login, Register, and Issue forms | PASS | Blocks invalid submits; maps backend field errors |
| MT-11 | Slow network (DevTools network throttling) | NOT TESTED | Loading skeletons & 10s Axios timeout implemented, not manually throttled |
| MT-12 | Backend stopped mid-action during status change | NOT TESTED | Axios network error normalization verified in `api.js` |

## Requirement Mapping (Assessment Coverage)

| Assessment Category | Target | Covered Count | Real Test Names (`server/tests/`) |
| --- | --- | --- | --- |
| Registration & login | >= 4 | 11 | `tests/auth.test.js`: `registers a new user, returns 201, token present, and omits password`; `stores password hashed in the database (not plain text)`; `rejects duplicate email with 409`; `handles concurrent duplicate email registrations cleanly with 409`; `logs in with correct credentials and returns a token`; `rejects wrong password with 401`; `rejects unknown email with 401 and the same message as wrong password`; `supports case-insensitive email login`; `tests/security-and-contract.test.js`: `returns 429 on the 21st login attempt when rate limiting is active` |
| Authentication & authorization | >= 3 | 11 | `tests/auth.test.js`: `returns current user with a valid token`; `returns 401 without a token`; `returns 401 with an invalid/tampered token`; `returns 401 with an expired token`; `returns 401 for malformed Authorization headers`; `returns 401 when the token belongs to a deleted user`; `tests/issues.test.js`: `4. requires authentication (401 without token)`; `13. another user gets 403 on update`; `16. another user gets 403 on delete`; `23. another user cannot change status (403)`; `tests/security-and-contract.test.js`: `rejects tokens signed with wrong secret, alg:none, deleted user, and missing Bearer prefix with 401` |
| Issue CRUD | >= 4 | 13 | `tests/issues.test.js`: `1. creates an issue (201) with defaults type=bug, priority=medium, status=open, createdBy=user`; `5. lists issues with pagination metadata`; `6. search by title is case-insensitive`; `7. search with regex special characters like "(" or ".*" does not crash and matches literally`; `8. filters by status, priority, and type (and combined filters)`; `9. mine=true returns only the current user issues`; `10. sort by priority orders critical first`; `11. get by id returns issue; invalid ObjectId returns 400; unknown id returns 404`; `12. owner can update title, description, and priority`; `14. closed issue cannot be edited (409)`; `15. owner can delete and issue is removed from the database`; `tests/security-and-contract.test.js`: `handles pagination beyond last page and rejects limit=0 and limit=1000 with 400`; `deleting one user issue does not affect other users issues and rejects whitespace-only title` |
| Input validation | >= 2 | 12 | `tests/auth.test.js`: `rejects invalid email, short password, and missing name with 400 and field errors`; `rejects boundary-exceeding name (51 chars) and password (73 chars) with 400`; `rejects empty password or non-string login payload with 400`; `tests/issues.test.js`: `2. rejects missing title/description with 400 and field errors`; `3. rejects attempts to set status or createdBy on create`; `11b. handles empty search as no filter and rejects invalid query params (400)`; `14b. rejects status mutation on PATCH /api/issues/:id with 400`; `tests/security-and-contract.test.js`: `rejects NoSQL operator objects in login email and password with 400`; `rejects NoSQL operator objects in list query params (e.g. status[$ne]=open) with 400`; `rejects mass-assignment fields (role, isAdmin, _id, createdBy, resolvedAt) on create and update` |
| Status transition rules | >= 2 | 8 | `tests/issues.test.js`: `17. open -> in_progress succeeds`; `18. open -> closed is rejected (409) with a helpful message`; `19. resolving without resolutionNote returns 400 on field resolutionNote`; `20. resolving with a note sets status resolved, stores note, and sets resolvedAt`; `21. resolved -> closed works; closed -> anything is rejected`; `22. resolved -> in_progress (reopen) clears resolvedAt and resolutionNote`; `24. rejects same-status transition (400) and whitespace-only resolutionNote (400)`; `tests/security-and-contract.test.js`: `simultaneous status updates do not leave an invalid workflow state` |

- **Total Backend Tests:** `76` across `6` test files (also covering health, global error handler, and dashboard aggregations).

## Test Suite Health & Coverage

- **3x Consecutive Run Stability (`npm test --prefix server`):**
  - Run 1: `6` files, `76 passed` (`10.74s`)
  - Run 2: `6` files, `76 passed` (`11.49s`)
  - Run 3: `6` files, `76 passed` (`10.41s`)
- **Isolation:** Uses `mongodb-memory-server` (`tests/setup.js`), clears all collections after each test, and uses test-only secrets without touching MongoDB Atlas or `server/.env`.
- **Coverage (`npm run test:coverage --prefix server` via `@vitest/coverage-v8`):**

| Layer | % Stmts | % Branch | % Funcs | % Lines |
| --- | --- | --- | --- | --- |
| **All files** | **96.05** | **86.95** | **96.77** | **96.05** |
| `src/constants` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/controllers` | 100.00 | 89.47 | 100.00 | 100.00 |
| `src/models` | 100.00 | 71.42 | 100.00 | 100.00 |
| `src/routes` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/utils` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/validators` | 100.00 | 100.00 | 100.00 | 100.00 |
| `src/services` | 96.65 | 87.30 | 100.00 | 96.65 |
| `src/middleware` | 93.44 | 90.74 | 100.00 | 93.44 |
| `src/app.js` | 89.47 | 0.00 | 100.00 | 89.47 |
| `src/config` | 64.58 | 40.00 | 50.00 | 64.58 |

## Mutation Sanity Check

Each business rule was temporarily broken, verified to fail at least one test, and cleanly restored via `git checkout --`:

| # | Business Rule | Mutation Applied | Test(s) That Caught It | Restored |
| --- | --- | --- | --- | --- |
| 1 | Ownership check on issue update | Removed `assertOwner` in `updateIssue` | `tests/issues.test.js > 13. another user gets 403 on update` | Yes |
| 2 | Ownership check on issue delete | Removed `assertOwner` in `deleteIssue` | `tests/issues.test.js > 16. another user gets 403 on delete` | Yes |
| 3 | Ownership check on status change | Removed `assertOwner` in `changeIssueStatus` | `tests/issues.test.js > 23. another user cannot change status (403)` | Yes |
| 4 | Disallow `open -> closed` transition | Added `'closed'` to `ALLOWED_TRANSITIONS.open` | `tests/issues.test.js > 18. open -> closed is rejected (409) with a helpful message` | Yes |
| 5 | Require `resolutionNote` when resolving | Removed `resolutionNote` check in `changeIssueStatus` | `tests/issues.test.js > 19. resolving without resolutionNote returns 400 on field resolutionNote` | Yes |
| 6 | Set `resolvedAt` when resolving | Set `resolvedAt = null` on `resolved` | `tests/issues.test.js > 20. resolving with a note sets status resolved, stores note, and sets resolvedAt` | Yes |
| 7 | Clear `resolvedAt` and note on reopen | Removed `resolvedAt = null` on reopen | `tests/issues.test.js > 22. resolved -> in_progress (reopen) clears resolvedAt and resolutionNote` | Yes |
| 8 | Hash password on user save | Skipped `bcrypt.hash` in `User.js` | `tests/auth.test.js > stores password hashed in the database (not plain text)` | Yes |
| 9 | Generic login error (no enumeration) | Returned distinct message for unknown email | `tests/auth.test.js > rejects unknown email with 401 and the same message as wrong password` | Yes |
| 10 | Regex-safe title search | Returned raw input in `escapeRegex.js` | `tests/issues.test.js > 7. search with regex special characters like "(" or ".*" does not crash and matches literally` | Yes |
| 11 | Zero-fill missing dashboard buckets | Replaced zero-filled object with `{}` in `zeroFillCounts` | `tests/dashboard.test.js > 2. empty database returns all zeros...` | Yes |
| 12 | Hide creator `email` in recent issues | Added `email: '$creator.email'` in `dashboard.service.js` | `tests/dashboard.test.js > 9. recentIssues returns max 5, newest first, with createdBy containing only id and name` | Yes |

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
- No refresh tokens, email verification, or password-reset flow (JWT expires after `JWT_EXPIRES_IN`).
- Dashboard `recentIssues` is capped at the 5 newest issues without pagination.
- Automated tests cover the backend API (`76` Vitest + Supertest tests); frontend components/pages do not have automated unit tests and rely on ESLint, `vite build`, and manual browser verification.
- Concurrent identical status updates by the same owner use last-write-wins semantics when both requests read the same initial state before saving.
- `ErrorBoundary` fallback, `429` rate-limit UI toast, slow-network DevTools throttling, and mid-action backend-stopped toast were not manually triggered in the browser pass.

## Results

- **Backend Vitest Suite (`npm test --prefix server`):** `6` test files (`health.test.js`, `errorHandler.test.js`, `auth.test.js`, `issues.test.js`, `dashboard.test.js`, `security-and-contract.test.js`), **`76 passed` (0 skipped)**.
- **Backend Coverage (`npm run test:coverage --prefix server`):** `96.05%` lines / `86.95%` branches across `src/`.
- **ESLint (`npm run lint`):** `0` errors on both `server/` and `client/`.
- **Frontend Build (`npm run build --prefix client`):** `vite build` transformed `2,372` modules cleanly.

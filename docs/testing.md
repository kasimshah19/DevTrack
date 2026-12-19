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
| TC-20 | Issues | Issue CRUD & Dashboard stats | Implemented in Phases 3–4 | TODO |

## Manual Test Checklist

- [x] Backend starts and connects to MongoDB Atlas without errors
- [x] Frontend loads at `http://localhost:5173` without console errors
- [x] User can register, auto-login, see dashboard greeting, and persist session across refresh
- [x] User can log out, get redirected to `/login` when visiting `/`, and log back in
- [ ] TODO (Phase 3): User can create, filter, update, and delete issues from the UI
- [ ] TODO (Phase 4): Dashboard reflects live issue counts

## Results

- **Backend Vitest Suite (`npm test --prefix server`):** `3` test files (`health.test.js`, `errorHandler.test.js`, `auth.test.js`), **`20 passed` (0 skipped)**.
- **ESLint (`npm run lint`):** `0` errors on both `server/` and `client/`.
- **Frontend Build (`npm run build --prefix client`):** `vite build` succeeded cleanly.

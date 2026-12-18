# DevTrack Testing Documentation

## Test Strategy

- **Backend Integration & API Tests**: Run with **Vitest**, **Supertest**, and **mongodb-memory-server** so tests execute against an isolated in-memory MongoDB instance without affecting local or production data.
- **Static Analysis**: Run **ESLint** across both `server/` and `client/` to catch syntax issues, unused variables, and React hook violations.
- **Build Verification**: Run `vite build` on `client/` to confirm React and Tailwind CSS bundle cleanly.
- **Manual End-to-End Verification**: Verify UI flows in the browser against a running API and MongoDB instance.

## Test Cases (Target: 15+)

| ID | Category | Test Case | Expected Result | Status |
| --- | --- | --- | --- | --- |
| TC-01 | Health | `GET /api/health` returns API status | `200 OK` with `success: true` | Implemented |
| TC-02 | Routing | Unknown route returns standard 404 JSON | `404 Not Found` with `success: false` | Implemented |
| TC-03 | Auth | Register with valid payload | `201 Created` with user & token | TODO |
| TC-04 | Auth | Register with duplicate email | `409 Conflict` | TODO |
| TC-05 | Auth | Register with invalid email/short password | `400 Bad Request` with field errors | TODO |
| TC-06 | Auth | Login with valid credentials | `200 OK` with JWT | TODO |
| TC-07 | Auth | Login with wrong password | `401 Unauthorized` | TODO |
| TC-08 | Auth | `GET /api/auth/me` without token | `401 Unauthorized` | TODO |
| TC-09 | Auth | `GET /api/auth/me` with valid token | `200 OK` with user profile | TODO |
| TC-10 | Issues | Create issue when authenticated | `201 Created` with issue data | TODO |
| TC-11 | Issues | Create issue without required fields | `400 Bad Request` with field errors | TODO |
| TC-12 | Issues | List issues with status/priority filters | `200 OK` with matching issues | TODO |
| TC-13 | Issues | Get issue by invalid ObjectId | `400 Bad Request` (`CastError`) | TODO |
| TC-14 | Issues | Update issue details | `200 OK` with updated issue | TODO |
| TC-15 | Issues | Update issue status (`PATCH /api/issues/:id/status`) | `200 OK` with new status | TODO |
| TC-16 | Issues | Delete issue | `200 OK` / `204` and removed from DB | TODO |
| TC-17 | Dashboard | `GET /api/dashboard/stats` returns aggregated counts | `200 OK` with status/priority counts | TODO |

## Manual Test Checklist

- [ ] Backend starts and connects to MongoDB without errors
- [ ] Frontend loads at `http://localhost:5173` without console errors
- [ ] TODO: User can register, log in, and persist session across refresh
- [ ] TODO: User can create, filter, update, and delete issues from the UI
- [ ] TODO: Dashboard reflects live issue counts

## Results

*TODO: Record final test run outputs and coverage summary after feature implementation.*

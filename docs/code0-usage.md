# Code0 AI Development Usage Log

This log contains only real Code0 usage. Prompts, outputs and screenshots are added by the author.

---

## 1. Architecture Review

### Objective
Verify whether the MERN architecture (`client/` and `server/`) cleanly separates routes, controllers, services, and models without circular dependencies or business-logic leaks.

### Files involved
`server/src/routes/*.routes.js`, `server/src/controllers/*.controller.js`, `server/src/services/*.service.js`, `server/src/models/*.js`, `server/src/constants/issue.constants.js`

### Prompt given to Code0
> Review the overall architecture of this MERN project (client/ and server/). Is the separation between routes, controllers, services and models clean? Point out any place where business logic leaks into controllers or routes, circular dependencies, or files that have too many responsibilities. Suggest concrete improvements.

### Code0 suggestion (summary)
- Confirmed the overall flow (`route -> controller -> service -> model`) is clean with no circular dependencies or controller/route leaks.
- Suggested extracting `assertOwner` into `src/utils/ownerCheck.js`, splitting `changeIssueStatus` into an `IssueStatusService`, splitting `dashboard.service.js` aggregation into separate functions, adding a repository layer and use-case façade, and claimed there were duplicate copies of `auth.service.js` / `dashboard.service.js` / `issue.service.js`.

### Screenshot
![Activity 1](screenshots/code0/activity-1.png)

### Independent verification
- Checked `server/src/services/` directly: only one copy each of `auth.service.js`, `dashboard.service.js`, and `issue.service.js` exists (Code0's duplicate-file claim was false).
- Checked controllers and routes: Zod validation runs as route middleware (`validate(...)`), not inside controllers.
- Checked `issue.service.js` (`assertOwner`) and `dashboard.service.js` (`$facet`): `assertOwner` is only used inside `issue.service.js`, and `dashboard.service.js` intentionally uses a single `$facet` aggregation for one database round trip.

### Accepted / Modified / Rejected
- **Accepted:** Confirmed clean unidirectional layering (`routes -> controllers -> services -> models`) and zero circular dependencies.
- **Rejected:** Adding a repository layer, use-case façade, `IssueStatusService`, splitting `$facet` into multiple queries, and "removing duplicate service files" (false positive; extra layers would over-engineer a small codebase).

### Final outcome
Documented the verified architecture boundaries and kept the codebase simple without unnecessary abstractions.

---

## 2. API Development

### Objective
Verify that `issue.controller.js` and `issue.service.js` cleanly separate HTTP handling from business rules and identify any missing edge-case error responses.

### Files involved
`server/src/controllers/issue.controller.js`, `server/src/services/issue.service.js`, `server/src/validators/issue.validator.js`, `server/src/middleware/errorHandler.js`

### Prompt given to Code0
> Review server/src/controllers/issue.controller.js and server/src/services/issue.service.js. Are HTTP concerns and business rules properly separated? List missing edge cases or error responses (for example invalid ids, ownership checks, status transition rules, pagination limits).

### Code0 suggestion (summary)
- Confirmed the controller is a thin HTTP layer while `issue.service.js` holds all domain rules (`assertOwner`, `ALLOWED_TRANSITIONS`, pagination).
- Noted optional improvements: adding an `if (!req.user)` guard or audit log inside the controller, extracting `IssueStatusService`, capping default pagination in the controller, and improving MongoDB `11000` duplicate-key error messages (`errorHandler.js`).

### Screenshot
![Activity 2](screenshots/code0/activity-2.png)

### Independent verification
- Verified in `server/tests/issues.test.js` (`26` passing tests) and live API tests:
  - Invalid ObjectId returns `400`, non-existent ID returns `404`, non-owner edit/delete/status returns `403`, invalid `open -> closed` returns `409`, missing `resolutionNote` returns `400`, and same-status transition returns `400`.
  - Checked `server/src/middleware/errorHandler.js`: `11000` duplicate-key errors already extract the field name (`Duplicate value for ${field}`), and `protect` middleware already guarantees `req.user` before any issue controller runs.
  - Checked `server/src/validators/issue.validator.js`: `listIssuesQuerySchema` already enforces `page >= 1` and `limit` `1–50` (default `10`).

### Accepted / Modified / Rejected
- **Accepted:** Confirmed clean HTTP vs business-rule separation and verified all listed edge cases against `issues.test.js`.
- **Rejected:** Duplicating `req.user` / pagination / ownership checks inside `issue.controller.js` (already enforced by `protect`, `validate`, and `issue.service.js`) and extracting `IssueStatusService` (unnecessary over-engineering).

### Final outcome
Confirmed all edge cases (400, 401, 403, 404, 409, 429) are properly handled in middleware/services and covered by the Vitest suite.

---

## 3. Database Integration

### Objective
Review `Issue.js` and `User.js` schema validations and Mongoose indexes against the actual queries in `issue.service.js` and `dashboard.service.js`.

### Files involved
`server/src/models/Issue.js`, `server/src/models/User.js`, `server/src/services/issue.service.js`, `server/src/services/dashboard.service.js`

### Prompt given to Code0
> Review server/src/models/Issue.js and server/src/models/User.js. Are the schema validations and indexes appropriate for the queries used in issue.service.js and dashboard.service.js? Suggest missing or unnecessary indexes and explain the reasoning.

### Code0 suggestion (summary)
- Confirmed schema validations are solid on both models.
- Claimed `createdBy` standalone index and `User.email` unique index were missing, suggested adding `title` and `description` B-tree indexes for `$regex` search, `name: 1` on `User`, `resolvedAt: 1` on `Issue`, and claimed `$lookup` from `'users'` in `dashboard.service.js` was wrong.

### Screenshot
![Activity 3](screenshots/code0/activity-3.png)

### Independent verification
- Inspected `server/src/models/Issue.js` and `server/src/models/User.js`:
  - `User.js` already has `unique: true` on `email` (which creates a unique MongoDB index), and `auth.service.js` never queries by `name`.
  - `Issue.js` already has `index: true` on `createdBy` in addition to the compound `{ createdBy: 1, status: 1 }` index.
  - Case-insensitive substring `$regex` queries on `title` do not benefit from a standard B-tree index, and `description` is not searched in `issue.service.js`.
  - Verified via `dashboard.test.js` (`11` passing tests) and live MongoDB Atlas that `$lookup: { from: 'users' }` works because Mongoose maps `User` to the `users` collection.

### Accepted / Modified / Rejected
- **Accepted:** Kept existing schema validations and `status`, `priority`, `type`, `createdBy`, `{ priorityRank: -1, createdAt: -1 }`, and `{ createdBy: 1, status: 1 }` indexes.
- **Rejected:** Adding `title: 1`, `description: 1`, `User.name: 1`, duplicate `createdBy: 1` / `email: 1` indexes, and changing `$lookup: { from: 'users' }` (all based on inaccurate model assumptions).

### Final outcome
Confirmed both Mongoose schemas and indexes are properly aligned with the production query patterns without redundant index overhead.

---

## 4. Debugging

### Objective
Review `dashboard.service.js`, specifically the MongoDB `$facet` aggregation pipeline, for correctness bugs (`ObjectId` casting, `scope=mine`, `resolvedThisWeek`, zero-fill, `resolutionRate`) and performance issues.

### Files involved
`server/src/services/dashboard.service.js`, `server/tests/dashboard.test.js`

### Prompt given to Code0
> Review server/src/services/dashboard.service.js, especially the $facet aggregation pipeline. Look for correctness bugs (wrong counts, ObjectId casting, zero-fill, resolutionRate division by zero) and performance problems.

### Code0 suggestion (summary)
- Claimed `resolvedThisWeek` (`$gte: sevenDaysAgo`) counts issues older than 7 days, claimed `total` is mis-scoped when `scope='mine'`, suggested removing `$lookup` and projecting `createdBy.name` directly from `Issue`, and suggested guarding `ObjectId(userId)`.

### Screenshot
![Activity 4](screenshots/code0/activity-4.png)

### Independent verification
- Verified against `server/src/services/dashboard.service.js` and `server/tests/dashboard.test.js` (`11` passing tests):
  - `{ $match: matchStage }` already runs *before* `$facet`, so `total` and all `$facet` branches are correctly scoped for `scope='mine'`.
  - `$gte: sevenDaysAgo` matches timestamps from 7 days ago up to now (correct 7-day window, verified by `dashboard.test.js` test 10).
  - `Issue.createdBy` stores only an `ObjectId` ref (not `name`), so `$lookup` is required; `$sort` + `$limit: 5` runs before `$lookup` so only 5 documents are joined.
  - `userId` comes from `protect` middleware after `User.findById`, so it is always a valid ObjectId.

### Accepted / Modified / Rejected
- **Accepted:** Confirmed `resolutionRate` division-by-zero guard (`total > 0 ? ... : 0`) and zero-fill helper are sound.
- **Rejected:** Rewriting `$match` inside `$facet`, removing `$lookup` (would return `undefined` for `createdBy.name`), and changing `$gte: sevenDaysAgo` (Code0 misread date comparison direction).

### Final outcome
No real bug was found in `dashboard.service.js`; all 11 dashboard aggregation tests pass and match live MongoDB Atlas counts.

---

## 5. Testing

### Objective
Audit `server/tests/` (`auth.test.js`, `issues.test.js`, `dashboard.test.js`, `security-and-contract.test.js`) for missing security, validation, and status-transition test scenarios.

### Files involved
`server/tests/auth.test.js`, `server/tests/issues.test.js`, `server/tests/dashboard.test.js`, `server/tests/security-and-contract.test.js`

### Prompt given to Code0
> Review the tests in server/tests (auth, issues, dashboard). Which important scenarios are missing? Consider security (invalid tokens, ownership), validation edge cases and status transition rules. Suggest 3 specific tests I should add.

### Code0 suggestion (summary)
- Suggested adding 3 tests: (1) missing/malformed/expired JWT returning `401`, (2) non-owner `PATCH /api/issues/:id/status` returning `403`, and (3) out-of-range pagination `limit` (`> 50`, `0`) returning `400`.

### Screenshot
![Activity 5](screenshots/code0/activity-5.png)

### Independent verification
- Checked `server/tests/` and ran `npm test --prefix server` (`6` files, `76 passed`):
  - `tests/auth.test.js` and `tests/security-and-contract.test.js` already test missing, malformed, expired, wrong-secret, `alg: none`, and deleted-user JWTs (`401`).
  - `tests/issues.test.js` (`23. another user cannot change status (403)`) already tests non-owner status transitions (`403`).
  - `tests/issues.test.js` (`11b.`) and `tests/security-and-contract.test.js` already test `limit=0`, `limit > 50`, and `limit=1000` (`400`).
  - Verified with mutation checks in `docs/testing.md` that breaking `assertOwner` on status change causes test `23` to fail immediately.

### Accepted / Modified / Rejected
- **Accepted:** Confirmed these 3 categories are critical for API security and robustness.
- **Rejected:** Re-adding duplicate tests, because all 3 suggested scenarios were already implemented and passing in `server/tests/`.

### Final outcome
Verified all 76 backend tests pass and confirmed every Code0-highlighted scenario is actively enforced and mutation-tested.

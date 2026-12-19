# Code0 AI Development Usage Log

This document records real usage of Code0 during the development of DevTrack, including independent verification and final decisions.

---

## 1. Architecture Review

### Objective
Review the Phase 1 foundation in `DevTrack` (`server/src/middleware/errorHandler.js` and the `client/` + `server/` folder structure) for edge cases, potential leaks, and maintainability before moving to Phase 2 (Authentication).

### Code0 Usage (prompt + suggestion)
- **Prompt:**
  > Review our Phase 1 foundation in DevTrack:
  > 1. Check server/src/middleware/errorHandler.js — are there any edge-case errors not handled or potential leaks?
  > 2. Check the folder structure and frontend/backend separation (client/ and server/) — is it maintainable for Phases 2-4, and what improvements would you suggest?
- **CodeZero Suggestion:**
  - Graded `errorHandler.js` **B+**, folder structure maintainability **A-**, and client/backend separation **A**.
  - Suggested extracting `src/middleware/rateLimiter.js` from `app.js`, adding a `MongooseError` catch-all returning `400`, defaulting errors without `statusCode` to `400`, always exposing `stack` in `development`, and adding `.env.example`, `utils/logger.js`, `pagination.js`, `debounce.js`, `formatDate.js`, React Query, and `CONTRIBUTING.md`.

### Independent Verification
- Verified against the actual codebase that several CodeZero claims were already implemented or inaccurate:
  - `server/.env.example`, `client/.env.example`, and root `npm run dev` (`concurrently`) already exist.
  - `errorHandler.js` already includes `stack` for all errors when `env.NODE_ENV === 'development'`.
  - Defaulting unknown errors without `statusCode` to `400` or mapping all `Mongoose*` errors (such as connection/server selection errors) to `400` is incorrect—unexpected server errors must remain `500`.
  - Confirmed extracting `rateLimiter.js` keeps `app.js` cleaner, and logging unexpected `500` errors server-side (outside `test`) prevents silent failures.

### Changes Implemented (accepted/modified/rejected)
- **Accepted:** Extracted `authLimiter` into `server/src/middleware/rateLimiter.js` and added server-side `console.error` logging for unexpected `500` errors in `errorHandler.js` (skipped in `test` env).
- **Rejected:** Mapping unknown errors or all `Mongoose*` errors to `400`, adding React Query (unnecessary dependency), and creating premature utilities (`logger.js`, `pagination.js`, `debounce.js`, `formatDate.js`) before Phases 3–4.

### Final Outcome
Verified the Phase 1 architecture and error-handling contract, kept `app.js` modular by extracting `rateLimiter.js`, improved unexpected `500` error observability, and confirmed all 8 backend tests and ESLint checks pass.

---

## 2. API Development

### Objective
Review `server/src/controllers/issue.controller.js`, `server/src/services/issue.service.js`, and `server/tests/auth.test.js` for separation of concerns, security, and edge-case coverage.

### Code0 Usage (prompt + suggestion)
- **Prompt (Auth):**
  > Review our Phase 2 authentication implementation in DevTrack:
  > 1. Review server/src/services/auth.service.js and server/src/middleware/auth.js for security issues or edge-case bugs.
  > 2. Which auth edge cases are not covered yet by tests in server/tests/auth.test.js?
- **Prompt (Issues API):**
  > Review server/src/controllers/issue.controller.js and server/src/services/issue.service.js in DevTrack. Are business rules and HTTP concerns properly separated? Are there any missing edge cases or error-handling gaps?
- **CodeZero Suggestion:**
  - Confirmed controllers are thin and delegate business rules cleanly to services, and identified 5 useful auth edge-case tests (boundary lengths, concurrent duplicate registration, empty/non-string login payloads, malformed `Authorization` headers, deleted-user JWT).
  - For Issues API, claimed the controller/routes lacked Zod validation, `updateIssue` allowed arbitrary `status` mutation via `Object.assign`, `page`/`limit` were unvalidated, empty `search` was unguarded, and `createIssue` lacked `PRIORITY_RANK` fallback safety.

### Independent Verification
- Verified against `server/src/routes/issue.routes.js` and `server/src/validators/issue.validator.js` that CodeZero missed route-level Zod validation: `validate(...)` already validates `req.body`, `req.query` (`page >= 1`, `limit 1–50`), and `req.params`, and `updateIssueSchema` uses `.strict()` to reject `status` on `PATCH /api/issues/:id` (`400`).
- Verified `listIssues` already guards empty `search` with `if (search)`.
- Confirmed two legitimate defense-in-depth improvements in `issue.service.js`: using `?? PRIORITY_RANK.medium` in `createIssue` and explicitly picking editable fields in `updateIssue` so direct service calls cannot mutate `status` or `createdBy`.

### Changes Implemented (accepted/modified/rejected)
- **Accepted:** Added 5 auth edge-case tests to `server/tests/auth.test.js`, added defense-in-depth field picking in `updateIssue` and `?? PRIORITY_RANK.medium` in `createIssue`, and added a test confirming `status` is rejected on `PATCH /api/issues/:id`.
- **Rejected:** Adding duplicate route validation inside controllers, adding soft-delete or optimistic concurrency locking, and restricting `GET /api/issues/:id` to owners only (all authenticated developers should be able to view tracked issues).

### Final Outcome
Verified clean controller/service separation, caught inaccurate AI claims via direct code inspection, strengthened defense-in-depth in `issue.service.js`, and expanded backend tests.

---

## 3. Database Integration

### Objective
Review `server/src/models/Issue.js` against the queries in `server/src/services/issue.service.js` to verify Mongoose indexes, schema validations, and `priorityRank` sorting design.

### Code0 Usage (prompt + suggestion)
- **Prompt:**
  > Review server/src/models/Issue.js against the queries in server/src/services/issue.service.js. Are the Mongoose indexes, schema validations, and priorityRank sorting design appropriate, or are there any gaps?
- **CodeZero Suggestion:**
  - Confirmed enums, field lengths, `timestamps`, `createdBy` ref, and `priorityRank` pre-save sync are well-structured.
  - Claimed `populate('createdBy', CREATOR_FIELDS)` would crash `listIssues`/`createIssue`/`getIssueById`, and suggested adding standalone `priorityRank: 1`, `createdBy: 1`, `title: 1 (unique)`, and `resolutionNote: 1` indexes.

### Independent Verification
- Verified via Vitest (`49 passed`) and live MongoDB Atlas queries that `issue.populate('createdBy', 'name email')` is valid Mongoose syntax and executes without error.
- Verified in `Issue.js` that `createdBy` already has `index: true` plus `{ createdBy: 1, status: 1 }`, and `{ priorityRank: -1, createdAt: -1 }` already covers `SORT_MAP.priority` (making a standalone `priorityRank: 1` index redundant).
- Rejected `title: unique` because multiple issues in a bug tracker can legitimately share similar or identical titles.

### Changes Implemented (accepted/modified/rejected)
- **Accepted:** Kept the existing single-field (`status`, `priority`, `type`, `createdBy`) and compound (`{ priorityRank: -1, createdAt: -1 }`, `{ createdBy: 1, status: 1 }`) indexes as verified.
- **Rejected:** Removing `CREATOR_FIELDS` from `populate`, adding redundant `priorityRank: 1` / `resolutionNote: 1` indexes, and adding a `unique` constraint on `title`.

### Final Outcome
Confirmed the `Issue` schema validations, `priorityRank` sort strategy, and MongoDB indexes match the query patterns in `issue.service.js` without redundant index overhead.

---

## 4. Debugging

### Objective
Review the MongoDB aggregation pipeline in `server/src/services/dashboard.service.js` for correctness, edge cases, and performance issues.

### Code0 Usage (prompt + suggestion)
- **Prompt:**
  > Review the aggregation pipeline in server/src/services/dashboard.service.js. Are there any correctness, edge-case, or performance issues with the $facet stages, $lookup, resolvedThisWeek, or resolutionRate?
- **CodeZero Suggestion:**
  - Claimed `$facet` was misused (claiming `$facet` takes an array of stages and that `facetResult.total` would be `undefined`).
  - Claimed `$sort` + `$limit: 5` before `$lookup` in `recent` was a bug and should be moved after `$lookup`.
  - Claimed `{ $match }, { $count }` in `resolvedThisWeek` was fragile and suggested combining them into invalid JS syntax, claimed `users` collection might not exist, and claimed `sevenDaysAgo` was static across restarts.

### Independent Verification
- Verified against MongoDB documentation, Vitest (`11` passing tests in `server/tests/dashboard.test.js`), and live MongoDB Atlas execution:
  - `$facet` in MongoDB accepts an object of named sub-pipelines (`{ total: [...], byStatus: [...] }`), and `Issue.aggregate` returns `[{ total, byStatus, ... }]`. CodeZero's suggested nested-array `$facet` syntax is invalid MongoDB syntax.
  - Running `$sort` + `$limit: 5` *before* `$lookup` is the correct optimization: MongoDB only joins the top 5 documents instead of the entire collection.
  - Mongoose maps the `User` model to the `users` collection, `$lookup` is already a left outer join, `$unwind` uses `preserveNullAndEmptyArrays: true`, and `sevenDaysAgo` is computed per request inside `getDashboardStats()`.
  - Confirmed one minor edge case: if a creator user is missing (`$creator._id` is null), projecting `createdBy` conditionally via `$cond` avoids `{ id: null }`.

### Changes Implemented (accepted/modified/rejected)
- **Accepted (minor null guard):** Added a `$cond` check on `createdBy` in `dashboard.service.js` so a missing creator projects `null`.
- **Rejected:** Rewriting `$facet` into invalid nested arrays, moving `$limit: 5` after `$lookup` (would hurt performance), and adding `how: 'left'` (invalid `$lookup` option).

### Final Outcome
Caught multiple inaccurate AI claims through direct testing and MongoDB verification, kept the fast single-round-trip `$facet` pipeline intact, added a small null-safety guard for `createdBy`, and confirmed all 60 backend tests pass.

---

## 5. Testing

### Objective
Review `server/tests/` (`health.test.js`, `errorHandler.test.js`, `auth.test.js`, `issues.test.js`, `dashboard.test.js`) to identify missing negative scenarios and edge-case test coverage.

### Code0 Usage (prompt + suggestion)
- **Prompt:**
  > Review our backend test suite in server/tests/ (health.test.js, errorHandler.test.js, auth.test.js, issues.test.js, dashboard.test.js). Are there any important edge cases or negative scenarios still missing?
- **CodeZero Suggestion:**
  - Suggested adding tests for: `JsonWebTokenError` / `TokenExpiredError` in `errorHandler.test.js`, `err.stack` suppression outside development, invalid `limit` (>50) and `priority` query params on `GET /api/issues`, empty `search` string behavior, same-status transition rejection (`400`), and whitespace-only `resolutionNote` (`400`).
  - Also listed items already covered (invalid/expired JWT in `auth.test.js`, invalid `scope` in `dashboard.test.js`), and hit a token repetition loop at the end of its summary table.

### Independent Verification
- Cross-checked every suggestion against the existing 60 tests:
  - Confirmed `auth.test.js` already covers invalid/expired JWTs and `dashboard.test.js` already covers invalid `scope`.
  - Confirmed `errorHandler.test.js` lacked explicit unit tests for `JsonWebTokenError` and `TokenExpiredError`, and `issues.test.js` lacked explicit tests for empty `search`, `limit > 50`, invalid `priority` query, same-status transition (`400`), and whitespace-only `resolutionNote`.

### Changes Implemented (accepted/modified/rejected)
- **Accepted:** Added 3 new test blocks covering JWT error formatting + stack suppression in `errorHandler.test.js`, empty `search` + invalid `limit`/`priority` query params in `issues.test.js`, and same-status transition + whitespace-only `resolutionNote` in `issues.test.js`.
- **Rejected:** Duplicating auth/scope tests that already exist in `auth.test.js` and `dashboard.test.js`.

### Final Outcome
Expanded the backend Vitest suite from 60 to 63 passing tests with zero skipped cases and 0 ESLint errors.

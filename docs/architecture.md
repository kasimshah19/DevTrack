# DevTrack Architecture

## Overview

DevTrack is structured as a decoupled MERN application with separate `client/` (React + Vite) and `server/` (Express + Mongoose) directories.

## Backend Layered Architecture

The backend follows a four-layer separation of concerns:

1. **Routes (`src/routes/`)**: Define HTTP endpoints, apply route-level middleware (authentication, rate limiting, Zod validation), and delegate to controllers.
2. **Controllers (`src/controllers/`)**: Parse HTTP inputs (`req.body`, `req.params`, `req.query`), invoke services, and format HTTP responses. Controllers contain no business logic or database queries.
3. **Services (`src/services/`)**: Encapsulate business rules, authorization checks, and orchestration across models.
4. **Models (`src/models/`)**: Define Mongoose schemas, indexes, and database persistence.

```mermaid
flowchart LR
  Client[React Client] -->|HTTP + JSON| Middleware[Security & Validation Middleware]
  Middleware --> Routes[Routes]
  Routes --> Controllers[Controllers]
  Controllers --> Services[Services]
  Services --> Models[Mongoose Models]
  Models --> DB[(MongoDB)]
  Controllers -->|next err| ErrorHandler[Central Error Handler]
```

```mermaid
sequenceDiagram
  autonumber
  participant Browser as Browser (DashboardPage)
  participant Hook as useHealthCheck Hook
  participant Axios as Axios (services/api.js)
  participant MW as Express Middleware (helmet, cors, json)
  participant Ctrl as health.controller.js
  participant DB as config/db.js (getDbStatus)

  Browser->>Hook: Mount / Click Refresh
  Hook->>Axios: fetchHealth() -> GET /api/health
  Axios->>MW: HTTP GET /api/health
  MW->>Ctrl: Route to getHealth
  Ctrl->>DB: Read mongoose.connection.readyState
  DB-->>Ctrl: "connected" (or "disconnected")
  Ctrl-->>MW: sendSuccess(200 or 503, data)
  MW-->>Axios: JSON { success, message, data }
  Axios-->>Hook: Normalized response / error
  Hook-->>Browser: Update System Status card
```

## Request Flow

1. Incoming requests pass through `helmet`, `cors`, `express.json` (with body size limit), and `morgan` (outside `test` mode).
2. `/api/auth` routes are protected by `express-rate-limit`.
3. Route handlers optionally run `validate(schema)` to sanitize and validate `req.body`, `req.query`, or `req.params` using Zod.
4. Async controller functions are wrapped with `asyncHandler` so any thrown error or rejected promise is forwarded to `next(err)`.
5. Unmatched routes hit `notFound`, which forwards a `404` `AppError` to the central error handler.

## Authentication Flow (Phase 2)

### Login Flow (`POST /api/auth/login`)

```mermaid
sequenceDiagram
  autonumber
  participant Client as React Client (LoginPage)
  participant AuthCtx as AuthContext + Axios
  participant Limiter as authLimiter + validate(loginSchema)
  participant Ctrl as auth.controller.js
  participant Svc as auth.service.js
  participant DB as User Model (MongoDB)

  Client->>AuthCtx: login({ email, password })
  AuthCtx->>Limiter: POST /api/auth/login
  Limiter->>Ctrl: Validated body
  Ctrl->>Svc: loginUser(req.body)
  Svc->>DB: User.findOne({ email }).select("+password")
  DB-->>Svc: User doc (or null)
  Svc->>Svc: comparePassword() & generateToken({ sub })
  Svc-->>Ctrl: { user, token } (or AppError 401)
  Ctrl-->>AuthCtx: 200 { success: true, data: { user, token } }
  AuthCtx->>AuthCtx: Save token to localStorage & set user state
```

### Authenticated Request (`GET /api/auth/me`)

```mermaid
sequenceDiagram
  autonumber
  participant Client as React Client
  participant Axios as Axios Request Interceptor
  participant Protect as protect Middleware (auth.js)
  participant Ctrl as auth.controller.js (me)
  participant DB as User Model (MongoDB)

  Client->>Axios: getCurrentUser()
  Axios->>Protect: GET /api/auth/me (Authorization: Bearer <token>)
  Protect->>Protect: jwt.verify(token, JWT_SECRET)
  Protect->>DB: User.findById(decoded.sub)
  DB-->>Protect: User doc (or null -> 401)
  Protect->>Ctrl: Attach req.user
  Ctrl-->>Client: 200 { success: true, data: { user } }
```

## Issue Status Workflow (Phase 3)

### State Machine

```mermaid
stateDiagram-v2
  [*] --> open
  open --> in_progress
  in_progress --> resolved: resolutionNote required
  resolved --> closed
  resolved --> in_progress: clears resolvedAt & note
  closed --> [*]
```

### Change Status to Resolved (`PATCH /api/issues/:id/status`)

```mermaid
sequenceDiagram
  autonumber
  participant Client as React Client (ResolveModal)
  participant MW as protect + validate(updateStatusSchema)
  participant Ctrl as issue.controller.js
  participant Svc as issue.service.js
  participant DB as Issue Model (MongoDB)

  Client->>MW: PATCH /api/issues/:id/status { status: "resolved", resolutionNote }
  MW->>Ctrl: Validated params & body + req.user
  Ctrl->>Svc: changeIssueStatus(id, req.user.id, body)
  Svc->>DB: Issue.findById(id)
  DB-->>Svc: Issue doc (or 404)
  Svc->>Svc: assertOwner() & check ALLOWED_TRANSITIONS
  Svc->>DB: Save status="resolved", resolutionNote, resolvedAt=now
  DB-->>Svc: Populated issue
  Svc-->>Ctrl: Issue JSON
  Ctrl-->>Client: 200 { success: true, message: "Issue status updated", data: { issue } }
```

## Dashboard Statistics Flow (Phase 4)

The dashboard endpoint (`GET /api/dashboard/stats?scope=all|mine`) runs a single MongoDB `$facet` aggregation pipeline so all status, priority, type, 7-day resolution, and recent-issue branches execute in one database round trip. Missing enum groups are zero-filled in `dashboard.service.js` from `issue.constants.js`, and `resolutionRate` is safely computed with a zero-division guard.

```mermaid
sequenceDiagram
  autonumber
  participant Client as React Client (DashboardPage)
  participant Hook as useDashboardStats Hook
  participant MW as protect + validate(dashboardQuerySchema)
  participant Ctrl as dashboard.controller.js
  participant Svc as dashboard.service.js
  participant DB as Issue.aggregate ($facet)

  Client->>Hook: Mount / ScopeToggle / 60s visible poll
  Hook->>MW: GET /api/dashboard/stats?scope=all|mine
  MW->>Ctrl: Validated query + req.user
  Ctrl->>Svc: getDashboardStats(req.user.id, req.query)
  Svc->>DB: $match (optional createdBy) -> $facet (6 branches)
  DB-->>Svc: Aggregated counts + top 5 recentIssues
  Svc->>Svc: Zero-fill enums & compute resolutionRate
  Svc-->>Ctrl: Stats payload
  Ctrl-->>Client: 200 { success: true, message: "Dashboard statistics loaded", data }
```

## Error Handling Approach

All errors flow to `src/middleware/errorHandler.js`, which normalizes:

- `AppError` (operational errors with explicit HTTP status codes)
- `ZodError` (`400` with per-field `{ field, message }` details)
- Mongoose `ValidationError` (`400` with field details)
- Mongoose `CastError` (`400` for invalid ObjectIds)
- MongoDB duplicate key errors (`409 Conflict`)
- JWT errors (`401 Unauthorized`)

Every error response follows a single JSON contract:

```json
{
  "success": false,
  "message": "Human-readable error summary",
  "errors": [{ "field": "email", "message": "Invalid email address" }]
}
```

Stack traces are omitted in `production` to prevent leaking internal details.

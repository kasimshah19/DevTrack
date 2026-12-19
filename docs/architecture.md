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

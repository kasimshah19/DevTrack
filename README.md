# DevTrack — Developer Issue & Bug Tracking System

DevTrack is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) application for tracking software issues, bugs, and development tasks with clean layered architecture and automated testing.

> **Status:** Initial project scaffold complete. Feature modules (authentication, issue CRUD, dashboard analytics) are scheduled for upcoming phases.

## Development Progress

- [x] **Phase 0:** Project Scaffold (Monorepo layout, Vite + React + Tailwind, Express + Mongoose, Vitest + Supertest, ESLint + Prettier)
- [x] **Phase 1:** Backend & Frontend Foundation (Express API, MongoDB health check, global error handler, reusable UI components, dark/light theme)
- [x] **Phase 2:** Authentication (JWT register/login/me, bcrypt hashing, rate-limited auth endpoints, protected routes, split-screen auth UI)
- [x] **Phase 3:** Issue Management (Issue CRUD, regex-safe search, multi-filter & priority sort, pagination, ownership checks, status workflow)
- [x] **Phase 4:** Dashboard Statistics (MongoDB `$facet` aggregation, SVG charts, scope toggle, auto-refresh, backend complete)
- [x] **Phase 5 & 6:** Frontend Audit, Accessibility & Polish (lazy-loaded routes, focus-trapped modals, cross-tab token sync, responsive & theme polish)

## Features

- **Implemented (Phase 1)**
  - Layered Express API (`routes -> controllers -> services -> models`) with `sendSuccess` response helper and centralized error handling
  - MongoDB connection management with live status reporting (`GET /api/health` returning `200` when connected or `503` degraded)
  - Environment variable validation at startup using Zod
  - Security middleware (`helmet`, `cors`, `express-rate-limit` on `/api/auth`, 10 KB JSON body limit)
  - React + Vite + Tailwind CSS v4 frontend with dark/light mode toggle, reusable UI components, error boundary, and live System Status dashboard
  - Automated backend test suite using Vitest, Supertest, and `mongodb-memory-server`
- **Planned (Phases 2–4)**
  - [ ] JWT authentication (register, login, protected routes)
  - [ ] Issue creation, filtering, search, status transitions, and deletion
  - [ ] Dashboard statistics and status breakdown

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite, React Router, Axios, Tailwind CSS (`@tailwindcss/vite`), React Hot Toast |
| Backend | Node.js, Express 5, Mongoose, Zod, JWT (`jsonwebtoken`), `bcryptjs` |
| Security & Logging | `helmet`, `cors`, `express-rate-limit`, `morgan` |
| Testing & Tooling | Vitest, Supertest, `mongodb-memory-server`, ESLint, Prettier, Concurrently |
| Database | MongoDB |

## Application Architecture

DevTrack separates the frontend (`client/`) and backend (`server/`) into independent packages. The backend follows a layered architecture (`routes -> controllers -> services -> models`) so HTTP handling, business logic, and database access remain decoupled.

See [docs/architecture.md](docs/architecture.md) for the full request flow, error-handling model, and architecture diagram.

## Folder Structure

```text
DevTrack/
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # React context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── layouts/        # Page layout wrappers
│   │   ├── pages/          # Route-level page components
│   │   ├── services/       # Axios API client and endpoint helpers
│   │   ├── utils/          # Frontend utility functions
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/                 # Express + Mongoose backend
│   ├── src/
│   │   ├── config/         # Environment validation & MongoDB connection
│   │   ├── controllers/    # HTTP request/response handlers
│   │   ├── middleware/     # Error handler, 404, Zod validator, auth guard
│   │   ├── models/         # Mongoose schemas
│   │   ├── routes/         # Express route definitions
│   │   ├── services/       # Business logic layer
│   │   ├── utils/          # AppError & asyncHandler
│   │   ├── validators/     # Zod request schemas
│   │   ├── app.js          # Express app setup (exported for tests)
│   │   └── server.js       # DB connection & HTTP server entrypoint
│   ├── tests/              # Vitest + Supertest integration tests
│   ├── .env.example
│   └── package.json
├── docs/                   # Architecture, Code0 usage log, testing docs, screenshots
├── .editorconfig
├── .gitignore
├── .prettierrc
└── package.json            # Root convenience scripts
```

## Prerequisites

- Node.js (v20+ recommended)
- npm (v10+ recommended)
- MongoDB (local instance or MongoDB Atlas connection string)

## Setup and Installation

1. Clone the repository and install all dependencies:

   ```bash
   npm run install:all
   ```

2. Configure environment variables:
   - Copy `server/.env.example` to `server/.env` and update values as needed.
   - Copy `client/.env.example` to `client/.env` and update values as needed.

## Environment Variables

### Server (`server/.env`)

| Variable | Description | Default / Example |
| --- | --- | --- |
| `PORT` | Port the Express API listens on | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/devtrack` |
| `JWT_SECRET` | Secret key for signing JWTs (min 16 chars) | `change-this-to-a-long-random-secret` |
| `JWT_EXPIRES_IN` | JWT expiration duration | `7d` |
| `CLIENT_URL` | Allowed CORS origin for the frontend | `http://localhost:5173` |
| `NODE_ENV` | Runtime environment (`development`, `production`, `test`) | `development` |

### Client (`client/.env`)

| Variable | Description | Default / Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL for backend API requests | `http://localhost:5000/api` |

## How to Run

- **Run both server and client in development mode:**
  ```bash
  npm run dev
  ```
- **Run backend tests:**
  ```bash
  npm test
  ```
- **Run ESLint on both server and client:**
  ```bash
  npm run lint
  ```
- **Build client for production:**
  ```bash
  npm run build --prefix client
  ```
- **Seed demo data (development/QA only, refuses to run in `production`):**
  ```bash
  npm run seed --prefix server
  ```
  Creates two demo accounts (`demo1@devtrack.com` and `demo2@devtrack.com`, password `Demo1234`) and 25 sample issues across all types, priorities, and workflow statuses. Running it twice is safe (idempotent for the demo users' issues).

## API Endpoints

| Method | Endpoint | Description | Status |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Health check endpoint | Implemented |
| `POST` | `/api/auth/register` | Register a new user | Implemented |
| `POST` | `/api/auth/login` | Authenticate user and return JWT | Implemented |
| `GET` | `/api/auth/me` | Get current authenticated user | Implemented |
| `GET` | `/api/issues` | List issues with filtering/pagination | Implemented |
| `POST` | `/api/issues` | Create a new issue | Implemented |
| `GET` | `/api/issues/:id` | Get a single issue by ID | Implemented |
| `PATCH` | `/api/issues/:id` | Update issue details | Implemented |
| `DELETE` | `/api/issues/:id` | Delete an issue | Implemented |
| `PATCH` | `/api/issues/:id/status` | Update issue workflow status | Implemented |
| `GET` | `/api/dashboard/stats` | Get aggregated issue metrics | Implemented |

### Authentication Flow

1. **Register (`POST /api/auth/register`):** Validates `name`, `email`, and `password` with Zod, hashes the password via `bcryptjs` (cost factor 10) in `User` pre-save hook, stores the user, and returns `{ user, token }` (`201 Created`).
2. **Login (`POST /api/auth/login`):** Validates credentials, verifies the bcrypt hash, signs a JWT (`{ sub: userId }`) with `JWT_SECRET` and `JWT_EXPIRES_IN`, and returns `{ user, token }` (`200 OK`) or a generic `401 Invalid email or password`.
3. **Protected Requests (`GET /api/auth/me`):** Client attaches `Authorization: Bearer <token>` via Axios interceptor; `protect` middleware verifies the JWT, loads the user, and attaches `req.user`.

Example `POST /api/auth/login` request & response:

```json
// Request
{ "email": "kasim@example.com", "password": "Password1" }

// Response (200 OK)
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": { "id": "...", "name": "Kasim Shah", "email": "kasim@example.com" },
    "token": "<jwt>"
  }
}
```

### Issue Business Rules & Status Transitions

- **Ownership:** Only the issue creator (`createdBy`) can edit, delete, or transition the status of an issue (`403 Forbidden` otherwise).
- **Closed Lock:** Issues in `closed` status cannot be edited (`409 Conflict`).
- **Resolution Requirement:** Moving an issue to `resolved` requires a non-empty `resolutionNote` and automatically records `resolvedAt`.
- **Reopen Behavior:** Moving `resolved -> in_progress` clears `resolvedAt` and `resolutionNote`.

| From Status | Allowed Next Statuses | Notes |
| --- | --- | --- |
| `open` | `in_progress` | Start work |
| `in_progress` | `resolved` | Requires `resolutionNote` |
| `resolved` | `closed`, `in_progress` | Close or reopen |
| `closed` | *(none)* | Terminal state |

Example `POST /api/issues` request & response:

```json
// Request
{
  "title": "Fix login redirect loop",
  "description": "Users get redirected twice when visiting /issues without a valid token.",
  "type": "bug",
  "priority": "high"
}

// Response (201 Created)
{
  "success": true,
  "message": "Issue created successfully",
  "data": {
    "issue": {
      "id": "...",
      "title": "Fix login redirect loop",
      "type": "bug",
      "priority": "high",
      "status": "open",
      "createdBy": { "id": "...", "name": "Kasim Shah", "email": "kasim@example.com" }
    }
  }
}
```

### Dashboard Aggregation (`GET /api/dashboard/stats`)

`dashboard.service.js` executes a single MongoDB `$facet` aggregation pipeline (with an optional `$match` on `createdBy` when `scope=mine`) to compute total counts, `byStatus`, `byPriority`, `byType`, `resolvedThisWeek` (`resolvedAt >= 7 days ago`), and `recentIssues` (top 5 newest issues with `$lookup` projecting only `{ id, name }`) in one round trip. Missing enum keys are zero-filled in JavaScript from `issue.constants.js`.

Example `GET /api/dashboard/stats?scope=all` response (`200 OK`):

```json
{
  "success": true,
  "message": "Dashboard statistics loaded",
  "data": {
    "scope": "all",
    "totals": {
      "total": 4,
      "open": 1,
      "inProgress": 1,
      "resolved": 1,
      "closed": 1,
      "resolvedThisWeek": 1,
      "resolutionRate": 50
    },
    "byStatus": { "open": 1, "in_progress": 1, "resolved": 1, "closed": 1 },
    "byPriority": { "low": 1, "medium": 1, "high": 1, "critical": 1 },
    "byType": { "bug": 3, "task": 1 },
    "recentIssues": [],
    "generatedAt": "2026-12-19T06:00:00.000Z"
  }
}
```

## Screenshots

<!-- TODO: Add application screenshots in docs/screenshots/ and link them here -->
*TO BE ADDED once UI features are implemented.*

## Testing and Results

See [docs/testing.md](docs/testing.md) for the test strategy, planned test cases, and verification results.

## AI Development Experience with Code0

See [docs/code0-usage.md](docs/code0-usage.md) for structured logs of AI-assisted development activities, verification steps, and outcomes.

## Known Limitations

- Single-role developer workspace (all authenticated users can view issues, while only creators can edit/delete/transition their own).
- No refresh tokens, email verification, or password-reset flow (JWT expires after `JWT_EXPIRES_IN`).
- Dashboard `recentIssues` is capped at the 5 newest issues without pagination.
- Automated tests cover the backend API (`76` Vitest + Supertest tests); frontend UI is verified via ESLint, `vite build`, and manual browser testing.
- Concurrent identical status updates by the same owner use last-write-wins semantics when both requests read the same initial state.

## Future Improvements

<!-- TODO: Document future enhancements after MVP completion -->
- Role-based access control, issue comments, activity audit trail, and email notifications.

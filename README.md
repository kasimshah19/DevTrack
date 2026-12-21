<div align="center">

# DevTrack

A full-stack MERN developer issue and bug tracking system built with clean layered architecture, strict workflow rules, and live dashboard analytics.

![Stack](https://img.shields.io/badge/Stack-MERN-4F46E5)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20.0.0-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-19.0.0-61DAFB?logo=react&logoColor=black)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208.13-47A248?logo=mongodb&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-76%20passing-16A34A)
![License](https://img.shields.io/badge/License-MIT-blue)

</div>

## Live Demo

- **Frontend (Vercel):** https://devtrack-six-beige.vercel.app ([Login](https://devtrack-six-beige.vercel.app/login))
- **Backend (Render):** https://devtrack-fryx.onrender.com (API: https://devtrack-fryx.onrender.com/api | [Health Check](https://devtrack-fryx.onrender.com/api/health))
- **Demo Account:** `demo1@devtrack.com` / `Demo1234` *(or register a new account)*

> [!NOTE]
> The backend runs on Render's free tier and may take 30–60 seconds to wake up on the first request after inactivity.

## Table of Contents

- [Live Demo](#live-demo)
- [Project Description](#project-description)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Application Architecture](#application-architecture)
- [Folder Structure](#folder-structure)
- [Business Rules](#business-rules)
- [Status Workflow](#status-workflow)
- [Prerequisites](#prerequisites)
- [Setup and Installation](#setup-and-installation)
- [Running the App](#running-the-app)
- [Running Tests](#running-tests)
- [Deployment](#deployment)
- [API Reference](#api-reference)
- [Screenshots](#screenshots)
- [AI Development Experience with Code0](#ai-development-experience-with-code0)
- [Other Tools Used](#other-tools-used)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Author](#author)
- [License](#license)

## Project Description

- **Problem:** Engineering teams and solo developers frequently lose track of bugs, tasks, priority levels, and resolution context when issues live across scattered notes or chat threads.
- **Solution:** DevTrack provides a centralized issue tracker with JWT authentication, structured Zod input validation, enforced status transitions, creator-only edit/delete guards, and a single-query MongoDB aggregation dashboard.
- **Audience:** Built for developers and small engineering teams who need a fast, predictable workflow for triaging, resolving, and auditing bugs and tasks.

## Features

- **Authentication:** User registration, login, `GET /api/auth/me` session hydration, bcrypt password hashing, JWT bearer tokens, rate-limited auth routes, protected/public-only client routes, and cross-tab logout sync.
- **Issue Management:** Create, list, view, edit, and delete bugs or tasks with `type` (`bug`, `task`), `priority` (`low`, `medium`, `high`, `critical`), and `status` (`open`, `in_progress`, `resolved`, `closed`).
- **Workflow and Business Rules:** Enforced state transitions (`open -> in_progress -> resolved -> closed` and `resolved -> in_progress`), mandatory `resolutionNote` when resolving, automatic `resolvedAt` timestamping/clearing, closed-issue edit lock, and creator-only ownership checks.
- **Search and Filters:** Debounced regex-safe title search, filtering by `status`, `priority`, `type`, and `mine=true`, priority/date sorting, and URL-persisted pagination.
- **Dashboard (`/dashboard`):** `All` vs `My` scope toggle, 4 clickable KPI stat cards, SVG `DonutChart`, priority/type `BarList`, `ProgressRing` resolution rate, 5 newest recent issues, and collapsible API/DB health status.
- **UI/UX & Public Landing (`/`):** Public landing page at `/` with product preview, workflow stepper, and silent API warm-up; light and dark mode with no-flash initialization, responsive mobile drawer (`360px`–`1440px+`), keyboard-accessible modals (`Escape` + focus trap), loading skeletons, and toast notifications.

## Tech Stack

| Layer | Technology | Why Chosen |
| --- | --- | --- |
| Frontend UI | `react` (`^19.0.0`), `react-dom` (`^19.0.0`) | Component-based UI with hooks and context for clean state separation |
| Build Tool | `vite` (`^6.2.5`), `@vitejs/plugin-react` (`^4.3.4`) | Fast local HMR and optimized production bundling |
| Styling | `tailwindcss` (`^4.1.3`), `@tailwindcss/vite` (`^4.1.3`) | Utility-first styling with CSS variables for light/dark themes |
| Routing & HTTP | `react-router-dom` (`^7.4.1`), `axios` (`^1.8.4`) | Declarative client routing and centralized request/error interceptors |
| Icons & Alerts | `lucide-react` (`^1.94.0`), `react-hot-toast` (`^2.5.2`) | Lightweight SVG icons and accessible toast feedback |
| Backend Runtime | `express` (`^5.1.0`), `Node.js` (`>=20.0.0`) | Minimal, predictable HTTP routing and middleware pipeline |
| Database & ODM | `mongoose` (`^8.13.2`) + MongoDB | Schema validation, indexing, `populate`, and `$facet` aggregations |
| Validation | `zod` (`^3.24.2`) | Strict request body/query/params validation with field-level errors |
| Auth & Security | `jsonwebtoken` (`^9.0.2`), `bcryptjs` (`^3.0.2`), `helmet` (`^8.1.0`), `cors` (`^2.8.5`), `express-rate-limit` (`^7.5.0`) | Stateless JWT auth, salted password hashing, security headers, and brute-force protection |
| Testing | `vitest` (`^3.1.1`), `supertest` (`^7.1.0`), `mongodb-memory-server` (`^10.1.4`), `@vitest/coverage-v8` (`^3.2.7`) | Fast isolated API integration tests and V8 coverage without touching Atlas |

## Application Architecture

```mermaid
flowchart LR
  Client[React Client] -->|Axios + Bearer JWT| MW[Express Security & Rate Limit]
  MW --> Validate[Zod validate Middleware]
  Validate --> Routes[src/routes/]
  Routes --> Controllers[src/controllers/]
  Controllers --> Services[src/services/]
  Services --> Models[src/models/]
  Models --> DB[(MongoDB)]
  Controllers -->|asyncHandler -> next| Err[Central errorHandler]
```

**Key Design Decisions:**
- **Service layer owns business rules:** Controllers parse HTTP params/body and send standardized responses via `sendSuccess`, while services enforce ownership, state transitions, and aggregation logic.
- **Central error handler:** `server/src/middleware/errorHandler.js` normalizes `AppError`, `ZodError`, Mongoose `ValidationError`/`CastError`, duplicate keys (`409`), malformed JSON (`400`), oversized payloads (`413`), and JWT errors (`401`) into `{ success: false, message, errors? }`.
- **Strict Zod validation:** Every body, query, and param schema uses `.strict()` where appropriate to reject mass assignment and unexpected query operators (e.g., `status[$ne]=open`).
- **Stateless JWT auth:** `protect` verifies `Authorization: Bearer <token>`, loads the active user from MongoDB, and attaches `req.user`.

See [docs/architecture.md](docs/architecture.md) for sequence diagrams and full flow details.

## Folder Structure

```text
DevTrack/
├── client/
│   └── src/
│       ├── components/   # Reusable UI primitives, dashboard charts, and issue widgets
│       ├── context/      # AuthContext and ThemeContext providers
│       ├── hooks/        # Custom hooks for dashboard stats, issues, and health checks
│       ├── layouts/      # MainLayout shell with responsive sidebar and header
│       ├── pages/        # Route-level pages (Dashboard, Issues, Detail, Form, Auth, 404)
│       ├── services/     # Axios instance and API modules (auth, issues, dashboard, health)
│       └── utils/        # Pure formatters, constants, and client validation helpers
├── server/
│   ├── scripts/          # Idempotent demo database seed script (seed.js)
│   ├── src/
│   │   ├── config/       # Zod-validated env loader (env.js) and Mongoose setup (db.js)
│   │   ├── constants/    # Shared issue enums and ALLOWED_TRANSITIONS map
│   │   ├── controllers/  # Thin HTTP handlers delegating to services
│   │   ├── middleware/   # protect, validate, rateLimiter, notFound, errorHandler
│   │   ├── models/       # User and Issue Mongoose schemas, indexes, and hooks
│   │   ├── routes/       # Express route definitions mounted under /api
│   │   ├── services/     # Business rules, MongoDB queries, and $facet aggregation
│   │   ├── utils/        # AppError, asyncHandler, apiResponse, escapeRegex
│   │   └── validators/   # Zod schemas for auth, issues, and dashboard queries
│   └── tests/            # Vitest + Supertest integration test suites
└── docs/                 # Architecture, testing, Postman collection, screenshots, Code0 log
```

## Business Rules

| Rule | Enforced In | Test That Proves It (`server/tests/`) |
| --- | --- | --- |
| Passwords are salted & hashed with bcrypt before save | `server/src/models/User.js` | `tests/auth.test.js`: `stores password hashed in the database (not plain text)` |
| Unknown email and wrong password return identical `401` message | `server/src/services/auth.service.js` | `tests/auth.test.js`: `rejects unknown email with 401 and the same message as wrong password` |
| Auth endpoints rate-limited (20 req / 15 min) | `server/src/middleware/rateLimiter.js` | `tests/security-and-contract.test.js`: `returns 429 on the 21st login attempt when rate limiting is active` |
| Only the issue creator can edit, delete, or change status | `server/src/services/issue.service.js` (`assertOwner`) | `tests/issues.test.js`: `13. another user gets 403 on update`, `16. another user gets 403 on delete`, `23. another user cannot change status (403)` |
| Closed issues cannot be edited (`409`) | `server/src/services/issue.service.js` (`updateIssue`) | `tests/issues.test.js`: `14. closed issue cannot be edited (409)` |
| Status changes must follow `ALLOWED_TRANSITIONS` (`open -> closed` blocked) | `server/src/constants/issue.constants.js`, `issue.service.js` | `tests/issues.test.js`: `18. open -> closed is rejected (409) with a helpful message`, `21. resolved -> closed works; closed -> anything is rejected` |
| Resolving requires a non-empty `resolutionNote` and sets `resolvedAt` | `server/src/validators/issue.validator.js`, `issue.service.js` | `tests/issues.test.js`: `19. resolving without resolutionNote returns 400 on field resolutionNote`, `20. resolving with a note sets status resolved, stores note, and sets resolvedAt` |
| Reopening (`resolved -> in_progress`) clears `resolvedAt` and `resolutionNote` | `server/src/services/issue.service.js` | `tests/issues.test.js`: `22. resolved -> in_progress (reopen) clears resolvedAt and resolutionNote` |
| Search escapes regex special characters (`(`, `.*`) | `server/src/utils/escapeRegex.js` | `tests/issues.test.js`: `7. search with regex special characters like "(" or ".*" does not crash and matches literally` |
| Dashboard stats zero-fill missing enum counts and hide creator email | `server/src/services/dashboard.service.js` | `tests/dashboard.test.js`: `2. empty database returns all zeros...`, `9. recentIssues returns max 5, newest first, with createdBy containing only id and name` |

## Status Workflow

```mermaid
stateDiagram-v2
  [*] --> open
  open --> in_progress
  in_progress --> resolved: resolutionNote required
  resolved --> closed
  resolved --> in_progress: clears resolvedAt & note
  closed --> [*]
```

## Prerequisites

- **Node.js:** `>= 20.0.0` (verified on `v24.19.0`)
- **npm:** `>= 10.0.0` (verified on `11.17.0`)
- **MongoDB:** MongoDB Atlas cluster or local MongoDB instance (`mongodb://127.0.0.1:27017/devtrack`)

## Setup and Installation

1. **Clone the repository and install all dependencies:**

   ```bash
   git clone https://github.com/kasimshah19/DevTrack.git
   cd DevTrack
   npm run install:all
   ```

2. **Configure environment variables:**

   Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`:

   ```bash
   # Windows PowerShell
   Copy-Item server/.env.example server/.env
   Copy-Item client/.env.example client/.env
   ```

   **`server/.env` variables:**

   | Variable | Example / Default | Purpose |
   | --- | --- | --- |
   | `PORT` | `5000` | Express server port |
   | `MONGODB_URI` | `mongodb://127.0.0.1:27017/devtrack` | MongoDB local or Atlas connection string |
   | `JWT_SECRET` | `change-this-to-a-long-random-secret` | Secret key (minimum 16 chars) used to sign/verify JWTs |
   | `JWT_EXPIRES_IN` | `7d` | JWT expiration duration |
   | `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin for the React frontend |
   | `NODE_ENV` | `development` | Runtime mode (`development`, `test`, `production`) |

   **`client/.env` variables:**

   | Variable | Example / Default | Purpose |
   | --- | --- | --- |
   | `VITE_API_URL` | `http://localhost:5000/api` | Base URL for Axios requests to the Express API |

## Running the App

- **Start both server and client in development mode:**

  ```bash
  npm run dev
  ```

  - Frontend: `http://localhost:5173`
  - Backend API: `http://localhost:5000/api`
  - Health check: `http://localhost:5000/api/health`

- **Seed demo data (optional, demo data only):**

  ```bash
  npm run seed --prefix server
  ```

  Creates 2 demo users and 25 sample issues (refuses to run when `NODE_ENV=production`):
  - `demo1@devtrack.com` / `Demo1234`
  - `demo2@devtrack.com` / `Demo1234`

- **Production build (client):**

  ```bash
  npm run build --prefix client
  ```

## Running Tests

- **Run backend integration tests (Vitest + Supertest + `mongodb-memory-server`):**

  ```bash
  npm test
  ```

  Latest verified run: **6 test files, 76 passed (0 failed, 0 skipped)** in `10.41s`–`11.49s` across 3 consecutive runs.

- **Run tests with V8 coverage:**

  ```bash
  npm run test:coverage --prefix server
  ```

  Latest verified coverage: **96.05% statements / 86.95% branches / 96.77% functions / 96.05% lines** across `server/src/`.

- **Run ESLint across server and client:**

  ```bash
  npm run lint
  ```

  Latest verified run: **0 errors, 0 warnings**.

See [docs/testing.md](docs/testing.md) for the full requirement mapping, mutation sanity checks, and manual checklist.

## Deployment

| Component | Platform | Root Directory | Build Command | Start / Output | Required Env Var Names |
| --- | --- | --- | --- | --- | --- |
| Frontend | Vercel | `client` | `npm run build` | `dist` (`client/vercel.json` SPA rewrite `/(.*) -> /index.html`) | `VITE_API_URL` |
| Backend API | Render | `server` | `npm install` | `npm start` | `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL` |
| Database | MongoDB Atlas | — | — | Managed cluster (`0.0.0.0/0` network access for Render) | — |

## API Reference

All endpoints are mounted under `/api`. See [docs/postman/DevTrack.postman_collection.json](docs/postman/DevTrack.postman_collection.json) and [docs/postman/README.md](docs/postman/README.md) to import and test all 11 endpoints in Postman.

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | No | API and MongoDB connection health check (`200` or `503`) |
| `POST` | `/api/auth/register` | No | Register a new user and return JWT |
| `POST` | `/api/auth/login` | No | Authenticate user and return JWT |
| `GET` | `/api/auth/me` | Yes | Return the currently authenticated user |
| `GET` | `/api/issues` | Yes | List issues with search, filters, sorting, and pagination |
| `POST` | `/api/issues` | Yes | Create a new issue (`status` defaults to `open`) |
| `GET` | `/api/issues/:id` | Yes | Fetch a single issue by ID |
| `PATCH` | `/api/issues/:id` | Yes | Update title, description, type, or priority (owner only, not closed) |
| `DELETE` | `/api/issues/:id` | Yes | Delete an issue (owner only) |
| `PATCH` | `/api/issues/:id/status` | Yes | Transition issue status according to `ALLOWED_TRANSITIONS` |
| `GET` | `/api/dashboard/stats` | Yes | Return aggregated KPIs, breakdowns, and 5 recent issues (`scope=all\|mine`) |

**Example: Register (`POST /api/auth/register`)**

```json
// Request
{
  "name": "Kasim Shah",
  "email": "kasim@example.com",
  "password": "Password1"
}

// Response (201 Created)
{
  "success": true,
  "message": "Account created successfully",
  "data": {
    "user": { "id": "676...", "name": "Kasim Shah", "email": "kasim@example.com" },
    "token": "<jwt-token>"
  }
}
```

**Example: Login (`POST /api/auth/login`)**

```json
// Request
{
  "email": "kasim@example.com",
  "password": "Password1"
}

// Response (200 OK)
{
  "success": true,
  "message": "Logged in successfully",
  "data": {
    "user": { "id": "676...", "name": "Kasim Shah", "email": "kasim@example.com" },
    "token": "<jwt-token>"
  }
}
```

**Example: Create Issue (`POST /api/issues`)**

```json
// Request (Authorization: Bearer <token>)
{
  "title": "Fix login timeout on slow connections",
  "description": "Requests fail before retry banner renders when latency exceeds 5s.",
  "type": "bug",
  "priority": "high"
}

// Response (201 Created)
{
  "success": true,
  "message": "Issue created successfully",
  "data": {
    "issue": {
      "id": "676...",
      "title": "Fix login timeout on slow connections",
      "type": "bug",
      "priority": "high",
      "status": "open"
    }
  }
}
```

**Example: Change Status (`PATCH /api/issues/:id/status`) & Error Response**

```json
// Request
{
  "status": "resolved",
  "resolutionNote": "Increased Axios timeout to 10s and added retry banner."
}

// Error Response (409 Conflict — e.g. invalid transition open -> closed)
{
  "success": false,
  "message": "Cannot transition issue from \"open\" to \"closed\""
}
```

## Screenshots

### 1. Login Page
![Login Page](docs/screenshots/01-login.png)

### 2. Register Page
![Register Page](docs/screenshots/02-register.png)

### 3. Dashboard Light Mode
![Dashboard Light Mode](docs/screenshots/03-dashboard-light.png)

### 4. Dashboard Dark Mode
![Dashboard Dark Mode](docs/screenshots/04-dashboard-dark.png)

### 5. Issues List
![Issues List](docs/screenshots/05-issues-list.png)

### 6. Issue Detail
![Issue Detail](docs/screenshots/06-issue-detail.png)

### 7. Create Issue Form
![Create Issue Form](docs/screenshots/07-create-issue.png)

### 8. Mobile Responsive View
![Mobile Responsive View](docs/screenshots/08-mobile.png)

### 9. Tests Passing
![Tests Passing](docs/screenshots/09-tests-passing.png)

### 10. Landing Page Light Mode
![Landing Page Light Mode](docs/screenshots/10-landing-light.png)

### 11. Landing Page Dark Mode
![Landing Page Dark Mode](docs/screenshots/11-landing-dark.png)

See [docs/screenshots/README.md](docs/screenshots/README.md) for capture guidelines.

## AI Development Experience with Code0

Code0 was used across five structured review activities in VS Code covering architecture, API edge cases, Mongoose schemas/indexes, dashboard aggregation debugging, and backend test coverage. Every Code0 suggestion was independently verified against the source files, `npm test`, and MongoDB queries—accepting valid confirmations while rejecting inaccurate claims (such as false duplicate-file reports, redundant B-tree regex indexes, and misread `$facet` / `$lookup` behavior).

Full activity log: [docs/code0-usage.md](docs/code0-usage.md)

| # | Activity | Code0 helped with | What I verified independently | Outcome |
| --- | --- | --- | --- | --- |
| 1 | Architecture Review | Checking layer boundaries (`routes -> controllers -> services -> models`) and circular imports | Inspected `server/src/services/` and routes; caught false duplicate-file claim | Confirmed clean layering; rejected over-engineered extra layers |
| 2 | API Development | Auditing `issue.controller.js` and `issue.service.js` for HTTP vs domain separation | Verified `400/401/403/404/409/429` handling in `issues.test.js` and `errorHandler.js` | Confirmed separation; rejected duplicate controller guards |
| 3 | Database Integration | Reviewing `Issue.js` and `User.js` validations and index coverage | Inspected schema indexes (`unique: true` on `email`, `createdBy` index) and `$lookup` | Kept aligned indexes; rejected redundant regex/name indexes |
| 4 | Debugging | Auditing `$facet` aggregation pipeline in `dashboard.service.js` | Ran `dashboard.test.js` (`11/11` pass) and checked `$match`/`$lookup` order | Confirmed no bug exists; rejected incorrect `$facet` & date claims |
| 5 | Testing | Identifying critical security, ownership, and pagination test scenarios | Verified all 3 suggested scenarios are already covered in `76/76` passing tests | Confirmed coverage & mutation checks; avoided duplicate tests |

## Other Tools Used

Antigravity (AI coding assistant) was also used for project scaffolding and implementation; the author reviewed all generated code, verified behavior with automated and manual checks, and can explain every file.

## Known Limitations

- Single-role developer workspace: all authenticated users can view all issues, while only the creator can edit, delete, or transition their own issues.
- No refresh tokens, email verification, or password-reset flow (`JWT` expires after `JWT_EXPIRES_IN`).
- Dashboard `recentIssues` is capped at the 5 newest issues without pagination.
- Automated tests cover the backend API (`76` Vitest + Supertest tests); frontend UI has no automated unit tests and relies on ESLint, `vite build`, and manual browser testing.
- Concurrent identical status updates by the same owner use last-write-wins semantics when both requests read the same initial state before saving.
- `ErrorBoundary` fallback, `429` rate-limit UI toast, slow-network DevTools throttling, and mid-action backend-stopped toast were not manually triggered in the browser pass.
- MongoDB Atlas Network Access allows `0.0.0.0/0` so Render's dynamic outbound IPs can connect (acceptable for this demo; restrict to static egress IPs in production).

## Future Improvements

- Multi-project workspaces and team-level role-based access control
- Issue assignees, comments, and activity audit history
- Refresh token rotation, email verification, and password reset
- Automated frontend component tests (React Testing Library / Playwright)
- GitHub Actions CI pipeline for lint, tests, and production builds

## Author

- **Name:** FAKIR MOHAMMAD KASIM SALIM SHAH
- **Portfolio:** https://kasim-portfolio-umber.vercel.app
- **Live App:** https://devtrack-six-beige.vercel.app
- **GitHub:** https://github.com/kasimshah19
- **LinkedIn:** https://www.linkedin.com/in/kasim-shah-176175340/
- **Email:** kasimshah998@gmail.com
- **Phone:** +91 9359794521

**Suggested GitHub Repo "About" Description & Topics:**
- *Description:* `Full-stack MERN Developer Issue & Bug Tracking System with JWT auth, enforced status workflows, and live MongoDB aggregation analytics.`
- *Website:* `https://devtrack-six-beige.vercel.app`
- *Topics:* `mern`, `react`, `express`, `mongodb`, `vite`, `tailwindcss`, `issue-tracker`

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.

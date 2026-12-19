# DevTrack Screenshots Guide

Save all 9 application screenshots in `docs/screenshots/` using the exact filenames below so they render automatically in `README.md`.

## Required Screenshots

| Filename | Viewport | What to Capture |
| --- | --- | --- |
| `01-login.png` | Desktop (`1440px`) | `/login` page with clean form, password toggle, and branding |
| `02-register.png` | Desktop (`1440px`) | `/register` page showing password strength indicator |
| `03-dashboard-light.png` | Desktop (`1440px`) | `/dashboard` in Light Mode with 4 KPI cards, SVG charts, and recent issues |
| `04-dashboard-dark.png` | Desktop (`1440px`) | `/dashboard` in Dark Mode (`All` / `My` scope toggle visible) |
| `05-issues-list.png` | Desktop (`1440px`) | `/issues` list with active search/filters and pagination controls |
| `06-issue-detail.png` | Desktop (`1440px`) | `/issues/:id` detail view with status stepper, transition buttons, and resolution note |
| `07-create-issue.png` | Desktop (`1440px`) | `/issues/new` form with type and priority selectors |
| `08-mobile.png` | Mobile (`390px`) | Mobile layout (`390px` width) showing responsive cards or navigation drawer |
| `09-tests-passing.png` | Terminal / IDE | Terminal output of `npm test` showing all 76 backend tests passing |
| `10-landing-light.png` | Desktop (`1440px`) | `/` public landing page in Light Mode (hero + product preview) |
| `11-landing-dark.png` | Desktop (`1440px`) | `/` public landing page in Dark Mode |

## Capture Tips

- Use the demo seed data (`npm run seed --prefix server`) with `demo1@devtrack.com` / `Demo1234` so no personal email or sensitive data appears.
- Use `1440px` width for desktop captures and `390px` width (Chrome DevTools device toolbar) for `08-mobile.png`.
- Save Code0 VS Code screenshots separately under `docs/screenshots/code0/` (e.g., `activity-1.png` through `activity-5.png`).

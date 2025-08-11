### Changelog

### [0.7.0] — Makefile background dev, ports unified, docs
- Added
  - Root Makefile targets for local background dev without Docker: `dev-local`, `dev-local-stop`, `dev-local-logs` (writes PIDs to `.pids/` and logs to `logs/`).
  - `make dev` now runs Docker Compose in detached mode (`up -d`).
  - Swagger documentation instructions added to `server/README.md` and root `README.md`.
- Changed
  - Standardized on port 3005 everywhere (local and Docker). Removed 4000 examples from docs.
- Fixed
  - Makefile indentation error (tabs vs spaces) causing “missing separator”.

### [0.6.1] — Random joke flow + ratings integration
- Added (server)
  - `GET /jokes/random` endpoint; integrated with unified state and rating.
- Added (client)
  - `RandomJokeModal` with rating controls and “another” action.
  - Query invalidation to refresh listing when rating from random modal.
- Fixed
  - Ensured rating endpoints reflect current state in random response.

### [0.6.0] — Server refactor to Express + TypeScript, unified persistence, Swagger
- Added
  - New `server/` service with Express + TypeScript.
  - Project structure: `src/app.ts`, `src/server.ts`, `src/routes/*`, `src/controllers/*`, `src/services/*`, `src/types/*`, `src/openapi.ts`.
  - Unified file-based persistence at `server/data/state.json` with migration/normalization from legacy `jokes/index.json` (rating default 0, `deleted_at` null).
  - REST endpoints: `GET /jokes`, `GET /jokes/:id`, `POST /jokes`, `PATCH /jokes/:id`, `DELETE /jokes/:id` (soft delete), `POST /jokes/:id/restore`, `GET /jokes/deleted`.
  - Ratings endpoints: `GET /jokes/:id/rating`, `POST /jokes/:id/rating`.
  - Swagger UI mounted at `/docs` and schema at `/openapi.json`.
  - API tests with Vitest + Supertest (`src/app.test.ts`).
- Changed
  - Server request limiting applied (`limiting-middleware`).
  - CORS headers standardized; removed legacy/unused endpoints from vanilla implementation.
- Dependencies (added)
  - Runtime: `express`, `swagger-ui-express`, `limiting-middleware`.
  - Dev: `typescript`, `ts-node`, `tsconfig-paths`, `vitest`, `supertest`, `@types/*` packages.
- Removed
  - Legacy `official_joke_api` JS entrypoints (`index.js`, `handler.js`, etc.) in favor of the new `server/` TypeScript service.

### [0.5.0] — Dockerization and orchestration
- Added
  - `server/Dockerfile` (multi-stage; distroless runtime to reduce vulnerabilities).
  - `client/Dockerfile` (multi-stage; static assets served via `nginx:alpine`).
  - `docker-compose.yml` orchestrating client and server, with volume for `server/data` and proper `VITE_API_BASE_URL`.
  - Root `Makefile` for common tasks (`install`, `build`, `clean`, `dev`, `test*`, `compose-*`).
- Changed
  - Hardened images; resolved high vulnerability in server image by switching to distroless runtime.

### [0.4.0] — Testing setup and quality gates
- Added (client)
  - Vitest configuration with `.vue` support and alias `@`.
  - Unit tests for API client (`src/tests/unit/api.test.ts`), utilities (`listing.test.ts`), and components (new tests added; some skipped initially due to env crypto issue).
  - Test env setup script to workaround `crypto.hash is not a function` by removing `globalThis.crypto` where needed.
- Added (server)
  - Vitest + Supertest suite for core endpoints (`/ping`, `/jokes`, `/jokes/random`, rating roundtrip).
- Changed
  - ESLint moved to flat config (v9) with parser adjustments for `.vue`.
- Removed
  - Playwright E2E and MSW after refactors (kept unit-centric approach).
  - Husky/lint-staged (pre-commit kept optional via native Git hooks if desired).

### [0.3.0] — UI/UX overhaul, feature-complete client
- Added
  - Components: `FiltersBar`, `JokesTable`, `Pagination`, `Modal`, `CreateJokeForm`, `DeletedModal`, `RandomJokeModal`.
  - Features: search, filter by type, sort (including by id), page size, pagination, skeleton loading.
  - Dark mode toggle (persisted), responsive layout, consistent button alignment, debounced URL sync.
  - Ratings UI with stars (1–5) persisted server-side.
  - Deleted history modal with restore/restore-all.
  - Pinia stores: `ui` (with persistence), `ratings` (where applicable before server-side move).
  - API client with `ky` and Zod validation; TanStack Query for fetching/mutations/invalidation.
  - HTTP helper (`lib/http.ts`) with retry/timeout, `withAuth`, and `getJson`.
- Changed
  - Arrow functions across the client codebase; removed unused variables and dead code in `HomeView.vue`.
  - Types tightened in `types/joke.ts` (added `deleted_at`, non-optional `rating`).
  - `filters` layout consolidated with CSS Grid; mobile stack for action buttons.
- Fixed
  - Dark mode initialization FOUC and toggle reliability (`lib/theme.ts` and early `initTheme()`).
  - Create joke form enabling state and pending state resets; input trims.

### [0.2.0] — Client setup with Vue 3 + Vite + TS + Tailwind
- Added
  - Vue 3 + Vite + TypeScript baseline, Vue Router, Pinia.
  - Styling with Tailwind (`darkMode: 'class'`), PostCSS config.
  - Data fetching with `ky` and TanStack Query, Zod for runtime validation.
  - Linting/formatting: ESLint (flat config) + Prettier.
- Fixed
  - Tailwind/PostCSS manual init when CLI was unavailable.
  - Vite checker ESLint options incompatibility (limited to TS type checks).

### [0.1.0] — Initial baseline
- Added
  - Initial understanding and wiring to the joke API dataset; groundwork for listing, sorting, and pagination.
  - Root documentation scaffold and environment conventions (`VITE_API_BASE_URL`).
- Notes
  - This version predated the full server refactor; data was sourced from the original dataset and later unified.

---

Tooling summary
- Client: Vue 3, Vite, TypeScript, Tailwind, Vue Router, Pinia, TanStack Query, ky, Zod, ESLint (flat), Prettier, Vitest, @vue/test-utils.
- Server: Express, TypeScript, ts-node, tsconfig-paths, Vitest, Supertest, Swagger UI, limiting-middleware.
- DX: Docker, Docker Compose, Makefile.


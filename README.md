### Qubeyond Challenge: Client + Server

This repository contains two projects:
- `server`: Joke API (Express + TypeScript + Vitest)
- `client`: Frontend (Vue 3 + Vite + Vitest)

They are orchestrated with a root `Makefile` and `docker-compose.yml`.

### How client and server connect
- The `client` consumes the `server` API using the `VITE_API_BASE_URL` environment variable.
- Local development points to `http://localhost:3005`.
- In Docker Compose, `VITE_API_BASE_URL=http://server:3005` and containers communicate via service names.

Main `server` endpoints:
- `GET /ping` → "pong"
- `GET /jokes` → list jokes
- `GET /jokes/random` → random joke
- `GET /jokes/:id/rating` → get rating
- `POST /jokes/:id/rating` { rating } → set rating

Default ports:
- Server: `3005`
- Client (Vite dev): `5173`

### Prerequisites
- Node.js and npm (for local execution)
- Docker and Docker Compose (for containerized execution)

### Project structure
- `client/` → frontend code
- `server/` → backend code
- `Makefile` → unified commands
- `docker-compose.yml` → client/server orchestration
- `scripts/test-all.sh` → run tests for both projects

### Local development (without Docker)
1) Install dependencies for both projects
- `make install`

2) Start the server (terminal 1)
- `make dev-server`  (listens on `http://localhost:3005`)

3) Point the client to the local server (one-time)
Create `client/.env.local` with:
```ini
VITE_API_BASE_URL=http://localhost:3005
```

4) Start the client (terminal 2)
- `make dev-client`  (available at `http://localhost:5173`)

5) Run both locally in background (no Docker)
- `make dev-local` → starts server and client detached; logs in `logs/*.dev.log`
- `make dev-local-logs` → tail background logs
- `make dev-local-stop` → stop both

### Swagger docs
- Local: `make dev-server` and open `http://localhost:3005/docs` (schema at `/openapi.json`)
- Docker Compose: open `http://localhost:3005/docs`

### Running with Docker Compose
1) Build images (optional)
- `make compose-build`

2) Start services in background
- `make dev` (alias for `docker compose up -d`)

3) Access
- Client: `http://localhost:5173`
- Server: `http://localhost:3005`

4) Logs and shutdown
- `make compose-logs`
- `make compose-down`

Note: Docker Compose already sets `VITE_API_BASE_URL=http://server:3005` for the client.

### Tests
- All tests (client + server): `make test`
- Client only: `make test-client`
- Server only: `make test-server`
- Alternative: run `scripts/test-all.sh`

### Cleanup
- `make clean`  (removes `node_modules` and build artifacts in both projects)

### Available commands (Makefile)
- `make install` — install dependencies in `client` and `server`
- `make build` — build both projects
- `make clean` — remove dependencies and dist
- `make dev-client` — run Vite dev server
- `make dev-server` — run backend via ts-node
- `make dev-local` — run server and client locally in background
- `make dev-local-stop` — stop background local processes
- `make dev-local-logs` — tail background logs
- `make test` — run client + server tests
- `make test-client` — run client tests
- `make test-server` — run server tests
- `make dev` — `docker compose up -d`
- `make compose-up` — `docker compose up`
- `make compose-down` — `docker compose down`
- `make compose-build` — `docker compose build`
- `make compose-logs` — `docker compose logs -f`
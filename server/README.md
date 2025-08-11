# Official Joke API (TypeScript + Express)

A small REST API that serves jokes with CRUD, rating (0–5), and soft delete, plus classic compatibility endpoints. Built with Node.js, Express, and TypeScript. Persistence is file-based using a single unified state at `data/state.json`.

## Project structure

```
server/
  data/                 # Runtime state (created/updated/deleted jokes, ratings)
    state.json          # single source of truth (auto-created on first run)
  src/
    app.ts              # Express app (CORS, routes mounting, legacy endpoints)
    server.ts           # Server bootstrap (PORT)
    routes/
      jokes.routes.ts   # REST routes
    controllers/
      jokes.controller.ts
    services/
      jokes.service.ts  # Persistence + domain logic (unified state)
    types/
      joke.ts
      shims.d.ts        # Decl for libraries without types
  package.json          # scripts: build/start/dev
  tsconfig.json
```

## Data model

- Joke
  - id: number
  - type: "general" | "knock-knock" | "programming" | "dad"
  - setup: string
  - punchline: string
  - deleted_at: string | null (soft delete)
  - rating: number (0–5, default 0)

All data lives in a single unified state file at `data/state.json`.

## Endpoints

- RESTful:
  - GET `/jokes?includeDeleted=true|false`
  - GET `/jokes/:id`
  - POST `/jokes` (body: { type, setup, punchline }) — type must be one of: general, knock-knock, programming, dad
  - PATCH `/jokes/:id` (partial: { type?, setup?, punchline? })
  - DELETE `/jokes/:id` (soft delete → sets deleted_at)
  - POST `/jokes/:id/restore`
  - GET `/jokes/:id/rating` → { id, rating }
  - POST `/jokes/:id/rating` (body: { rating: 0..5 })

- Additional:
  - GET `/jokes/random`
  - GET `/jokes/deleted`
  - GET `/types`

## Run locally

- Requirements: Node 18+
- Install dependencies:

```
npm i
```

- Development (ts-node):

```
npm run dev
# listening on 3005
```

- Health check:

```
curl http://localhost:3005/types
curl http://localhost:3005/jokes
```

## Swagger (API docs)

- Local development (default port 3005):

```
npm run dev
# open http://localhost:3005/docs
# schema: http://localhost:3005/openapi.json
```

## Notes
- The API writes/updates `data/state.json`. Ensure the process has write permissions.
- Ratings default to 0. Creating a joke sets `rating: 0`.
- Soft-deleted jokes: list via `GET /jokes/deleted` and restore with `/jokes/:id/restore`. 
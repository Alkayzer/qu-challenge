# Jokes App (Client)

A small SPA to browse jokes with search, filtering, sorting, pagination, ratings, and dark mode.

## What it is
- Frontend: Vue 3 + TypeScript + Vite + Tailwind
- Data: Official Joke API (local server in this repo)
- Extras: TanStack Query (fetch/cache), Pinia (UI state), ky (HTTP), Zod (response validation)

## Structure
```
client/
  src/
    api/          # ky + zod helpers
    components/   # FiltersBar, JokesTable, Pagination, RatingStars
    lib/          # http client, theme utilities
    stores/       # Pinia stores (ui, ratings)
    types/        # TS types
    utils/        # filter/sort/paginate (pure)
    views/        # HomeView
    main.ts       # boot (router, pinia, vue-query, theme)
    router.ts     # route + query param sync
    App.vue       # shell + theme toggle
  vite.config.ts      # Vite + dev proxy (/api -> backend)
  tailwind.config.js  # Tailwind (darkMode: 'class')
  vitest.config.ts    # Unit tests (jsdom)
```

## Run locally
Prereqs:
- Node 18+
- Backend running at `http://localhost:3005`

Steps:
1) Start backend (from repo root):
   ```bash
   cd official_joke_api
   npm i
   npm start
   ```
2) Start client:
   ```bash
   cd client
   npm i
   npm run dev
   ```
3) Open `http://localhost:5173`

Dev proxy:
- In dev, client calls `/api/*` which Vite proxies to `http://localhost:3005` (prefix `/api` is stripped).

## Tests
- Unit tests (Vitest + jsdom):
  ```bash
  npm run test
  ```
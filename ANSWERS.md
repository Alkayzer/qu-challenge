# Answers

## 1) What is a closure? Where in the code is there a closure?
A closure is a function that captures ("closes over") variables from its lexical scope, retaining access to them even when executed later.

Examples in this codebase:
- Frontend (Vue Composition API)
  - `client/src/views/HomeView.vue`: `setRandomRating` closes over `randomJoke` and `mSetRating`; `loadRandom` closes over `loadingRandom`, `randomJoke`, and `fetchRandomJoke`.
  - `client/src/components/JokesTable.vue`: `toggleSort` closes over the Pinia store instance `ui`.
  - `client/src/router.ts`: `scheduleSync` closes over `syncTimer` and `router`.
  - `client/src/lib/http.ts`: `withAuth` returns a function-like API client instance that closes over `token` via `api.extend`.
- Backend (Node/Express)
  - `server/src/services/jokes.service.ts`: functions like `randomSelect` close over helpers such as `ensureState` and the computed `pool` array.

## 2) Potential side-effects in functions. Cases in the code. Expected? Avoidable?
Side-effects are any observable interactions with the outside world or state changes beyond a function's return value.

Common side-effects and where they occur:
- IO / Network
  - Frontend: `client/src/api/jokes.ts` (`fetchAllJokes`, `setRating`, etc.) perform HTTP requests. Expected; mocked in tests.
- File system writes
  - Backend: `server/src/services/jokes.service.ts` (`writeState`, `save`, `createJoke`, `rateJoke`, etc.) write to `data/state.json`. Expected for persistence.
- Global/UI state mutation
  - Frontend: Pinia store updates in `client/src/stores/ui.ts` and functions like `toggleSort` in `JokesTable.vue` mutate store state. Expected for UX.
- DOM manipulation
  - Frontend: `client/src/lib/theme.ts` (`setTheme`, `toggleTheme`) toggles classes on `document.documentElement` and `document.body`. Expected for theming.
- Time/Timers
  - Frontend: `client/src/router.ts` uses `setTimeout` (debounce) in `scheduleSync`. Expected to limit URL churn.
- Randomness
  - Backend: `randomSelect` / `randomJoke` in `jokes.service.ts` use `Math.random()`. Expected to serve random jokes.
- Date/Clock
  - Backend: `softDeleteJoke` uses `new Date().toISOString()` for `deleted_at`. Expected to record events.
- In-place data mutation
  - Backend: `updateJoke`, `softDeleteJoke`, `restoreJoke`, `rateJoke` mutate objects in the in-memory state before persisting. Expected within the file-backed store.
  - Frontend: `setRandomRating` optimistically updates `randomJoke` before server confirmation.

Are these expected? Yes—these are integral to an interactive app (UI updates, persistence, networking).

Can they be avoided or reduced?
- Isolate side-effects at the edges (API/services). Keep core logic pure.
  - Example: `client/src/utils/listing.ts` (`filterJokes`, `sortJokes`, `paginate`) are pure and testable.
- Prefer immutable updates where feasible to reduce accidental mutation.
- Use dependency injection or adapters for IO so tests can mock easily (as done in `api.test.ts`).
- Debounce/throttle timers and centralize them to minimize unexpected behavior.
- For randomness/time, inject seeds or clocks in tests to make behavior deterministic. 
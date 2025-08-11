import fs from 'fs';
import path from 'path';

type Joke = { id: number; type: string; setup: string; punchline: string; deleted_at: string | null; rating: number };

type State = { jokes: Joke[]; nextId: number };

type BaseJoke = { type: string; setup: string; punchline: string; rating?: number; deleted_at?: string | null };

const statePath = path.join(process.cwd(), 'data', 'state.json');
const basePath = path.join(process.cwd(), 'jokes', 'index.json');

function ensureParentDirExists(filePath: string) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function readBaseJokes(): BaseJoke[] {
  try {
    const raw = fs.readFileSync(basePath, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data as BaseJoke[] : [];
  } catch {
    return [];
  }
}

function readRawState(): Partial<State> {
  try { return JSON.parse(fs.readFileSync(statePath, 'utf8')); } catch { return {}; }
}

function writeState(next: State) {
  ensureParentDirExists(statePath);
  fs.writeFileSync(statePath, JSON.stringify(next, null, 2));
}

function migrateToUnified(raw: any): State {
  if (Array.isArray(raw?.jokes)) return normalizeState(raw as State);
  let idCounter = 0;
  const baseWithIds: Joke[] = readBaseJokes().map(j => ({
    id: ++idCounter,
    type: j.type,
    setup: j.setup,
    punchline: j.punchline,
    deleted_at: typeof j.deleted_at !== 'undefined' ? j.deleted_at : null,
    rating: typeof j.rating === 'number' ? j.rating : 0,
  }));
  const deletedAt = raw?.deletedAt || {};
  const overlays = raw?.overlays || {};
  const ratings = raw?.ratings || {};
  const extras = Array.isArray(raw?.extras) ? raw.extras : [];

  const unifiedBase = baseWithIds.map(j => ({
    ...j,
    ...(overlays[j.id] || {}),
    deleted_at: (overlays[j.id]?.deleted_at ?? deletedAt[j.id]) ?? j.deleted_at,
    rating: typeof ratings[j.id] === 'number' ? ratings[j.id] : j.rating,
  }));

  let maxId = unifiedBase.reduce((m, j) => Math.max(m, j.id), 0);
  const unifiedExtras: Joke[] = extras.map((e: any) => ({ id: ++maxId, type: e.type, setup: e.setup, punchline: e.punchline, deleted_at: e.deleted_at ?? null, rating: typeof e.rating === 'number' ? e.rating : 0 }));

  const unified: State = { jokes: [...unifiedBase, ...unifiedExtras], nextId: maxId + 1 };
  writeState(unified);
  return unified;
}

function normalizeState(state: State): State {
  let changed = false;
  for (const j of state.jokes as any[]) {
    if (typeof (j as any).deleted_at === 'undefined') { (j as any).deleted_at = null; changed = true; }
    if (typeof (j as any).rating !== 'number') { (j as any).rating = 0; changed = true; }
  }
  if (typeof state.nextId !== 'number') {
    const maxId = state.jokes.reduce((m, j) => Math.max(m, j.id || 0), 0);
    state.nextId = maxId + 1; changed = true;
  }
  if (changed) writeState(state);
  return state;
}

function ensureState(): State {
  const raw = readRawState();
  if (!Array.isArray((raw as any).jokes)) return migrateToUnified(raw);
  return normalizeState(raw as State);
}

function save(state: State) { writeState(state); }

export function getAllJokes(includeDeleted = false): Joke[] {
  const state = ensureState();
  return state.jokes.filter(j => includeDeleted || !j.deleted_at);
}

export function getJokeById(id: number): Joke | undefined {
  const state = ensureState();
  return state.jokes.find(j => j.id === id);
}

export function softDeleteJoke(id: number): string | null {
  const state = ensureState();
  const found = state.jokes.find(j => j.id === id);
  if (!found) return null;
  const ts = new Date().toISOString();
  found.deleted_at = ts;
  save(state);
  return ts;
}

export function restoreJoke(id: number): boolean {
  const state = ensureState();
  const found = state.jokes.find(j => j.id === id);
  if (!found) return false;
  found.deleted_at = null;
  save(state);
  return true;
}

export function updateJoke(id: number, patch: Partial<Pick<Joke, 'type' | 'setup' | 'punchline'>>): Joke | null {
  const state = ensureState();
  const found = state.jokes.find(j => j.id === id);
  if (!found) return null;
  const allowed: any = {};
  if (typeof patch.type === 'string') allowed.type = patch.type;
  if (typeof patch.setup === 'string') allowed.setup = patch.setup;
  if (typeof patch.punchline === 'string') allowed.punchline = patch.punchline;
  Object.assign(found, allowed);
  save(state);
  return found;
}

export function createJoke(payload: Pick<Joke, 'type' | 'setup' | 'punchline'>): Joke {
  const state = ensureState();
  const id = state.nextId || (state.jokes.reduce((m, j) => Math.max(m, j.id), 0) + 1);
  const joke: Joke = { id, type: payload.type, setup: payload.setup, punchline: payload.punchline, deleted_at: null, rating: 0 };
  state.jokes.push(joke);
  state.nextId = id + 1;
  save(state);
  return joke;
}

export function rateJoke(id: number, rating: number): { id: number; rating: number } | null {
  const state = ensureState();
  const found = state.jokes.find(j => j.id === id);
  if (!found) return null;
  found.rating = rating;
  save(state);
  return { id, rating };
}

export function getRating(id: number): number {
  const state = ensureState();
  const found = state.jokes.find(j => j.id === id);
  return found && typeof found.rating === 'number' ? found.rating : 0;
}

export function randomSelect(num: number): Joke[] {
  const state = ensureState();
  const pool = state.jokes.filter(j => !j.deleted_at);
  const copy = [...pool];
  const out: Joke[] = [];
  for (let i = 0; i < num && copy.length; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

export function randomJoke(): Joke {
  return randomSelect(1)[0];
}

export function randomTen(): Joke[] {
  return randomSelect(10);
}

export function jokeByType(type: string, num: number): Joke[] {
  const state = ensureState();
  const filtered = state.jokes.filter(j => j.type === type && !j.deleted_at);
  const out: Joke[] = [];
  const copy = [...filtered];
  for (let i = 0; i < num && copy.length; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
} 
import { defineStore } from 'pinia';

interface RatingsState { ratings: Record<number, number>; }
const STORAGE_KEY = 'joke-ratings-v1';

export const useRatingsStore = defineStore('ratings', {
  state: (): RatingsState => ({ ratings: {} }),
  getters: {
    getRating: (s) => (id: number) => s.ratings[id] ?? 0,
  },
  actions: {
    load() {
      try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) this.ratings = JSON.parse(raw); } catch {}
    },
    persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.ratings)); },
    rate(id: number, value: number) { this.ratings[id] = value; this.persist(); },
    clear(id: number) { delete this.ratings[id]; this.persist(); },
  },
}); 
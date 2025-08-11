import { defineStore } from 'pinia';

export type SortKey = 'id' | 'type' | 'setup' | 'punchline';
export type SortDir = 'asc' | 'desc';

interface UiState {
  search: string;
  selectedType: string;
  sortKey: SortKey;
  sortDir: SortDir;
  pageSize: number;
  currentPage: number;
}

const STORAGE_KEY = 'ui-preferences-v1';

export const useUiStore = defineStore('ui', {
  state: (): UiState => ({
    search: '',
    selectedType: '',
    sortKey: 'id',
    sortDir: 'asc',
    pageSize: 10,
    currentPage: 1,
  }),
  actions: {
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const data = JSON.parse(raw) as Partial<UiState>;
        Object.assign(this, data);
      } catch {}
    },
    persist() {
      const data: UiState = {
        search: this.search,
        selectedType: this.selectedType,
        sortKey: this.sortKey,
        sortDir: this.sortDir,
        pageSize: this.pageSize,
        currentPage: this.currentPage,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    },
    setPage(page: number) { this.currentPage = page; },
    resetPage() { this.currentPage = 1; },
  },
}); 
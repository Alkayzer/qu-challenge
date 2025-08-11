import { ref } from 'vue';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'pref-theme';

export const isDark = ref(false);

export const setTheme = (next: Theme) => {
  document.documentElement.classList.toggle('dark', next === 'dark');
  document.body.classList.toggle('dark', next === 'dark');
  localStorage.setItem(STORAGE_KEY, next);
};

export const getInitial = (): Theme => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const initTheme = () => {
  const initial = getInitial();
  setTheme(initial);
};

export const toggleTheme = () => {
  const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  setTheme(current === 'dark' ? 'light' : 'dark');
};
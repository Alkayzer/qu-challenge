import type { Joke } from '@/types/joke';
import type { SortDir, SortKey } from '@/stores/ui';

export const filterJokes = (list: Joke[], q: string, type: string): Joke[] => {
  const ql = q.trim().toLowerCase();
  return list.filter(j => {
    if (type && j.type !== type) return false;
    if (!ql) return true;
    return `${j.setup} ${j.punchline}`.toLowerCase().includes(ql);
  });
};

export const sortJokes = (list: Joke[], key: SortKey, dir: SortDir): Joke[] => {
  const copy = [...list];
  const sign = dir === 'asc' ? 1 : -1;
  copy.sort((a: any, b: any) => {
    const va = a[key];
    const vb = b[key];
    if (typeof va === 'number' && typeof vb === 'number') return (va - vb) * sign;
    return String(va).localeCompare(String(vb)) * sign;
  });
  return copy;
};

export const paginate = <T>(list: T[], page: number, pageSize: number): T[] => {
  const start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize);
}; 
import { describe, it, expect, vi } from 'vitest';

vi.mock('@/lib/http', () => ({
  api: {
    get: vi.fn((path: string) => ({
      json: async () => {
        if (path.includes('jokes/deleted')) return [{ id: 9, type: 'general', setup: 'X', punchline: 'Y' }];
        if (path.includes('jokes/random')) return { id: 7, type: 'general', setup: 'R', punchline: 'P' };
        return [{ id: 1, type: 'general', setup: 'A', punchline: 'B' }];
      },
    })),
    post: vi.fn(() => ({ json: async () => ({ id: 1, rating: 3 }) })),
    patch: vi.fn(() => ({ json: async () => ({ id: 1, type: 'general', setup: 'A', punchline: 'B' }) })),
    delete: vi.fn(() => ({ json: async () => ({ id: 1, deleted_at: new Date().toISOString() }) })),
  },
}));

import { fetchAllJokes, fetchDeletedJokes, fetchRandomJoke } from '@/api/jokes';

describe('api/jokes', () => {
  it('fetches jokes', async () => {
    const jokes = await fetchAllJokes();
    expect(jokes.length).toBeGreaterThan(0);
  });
  it('fetches deleted jokes', async () => {
    const jokes = await fetchDeletedJokes();
    expect(jokes[0].id).toBe(9);
  });
  it('fetches a random joke', async () => {
    const j = await fetchRandomJoke();
    expect(j.id).toBe(7);
  });
}); 
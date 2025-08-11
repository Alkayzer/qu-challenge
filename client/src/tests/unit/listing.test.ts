import { describe, it, expect } from 'vitest';
import { filterJokes, sortJokes, paginate } from '@/utils/listing';
import type { Joke } from '@/types/joke';

const data: Joke[] = [
  { id: 2, type: 'general', setup: 'bbb', punchline: 'two' },
  { id: 1, type: 'programming', setup: 'aaa', punchline: 'one' },
  { id: 3, type: 'general', setup: 'ccc', punchline: 'three' },
];

describe('listing utils', () => {
  it('filters by text and type', () => {
    expect(filterJokes(data, 'aa', '')).toHaveLength(1);
    expect(filterJokes(data, '', 'general')).toHaveLength(2);
    expect(filterJokes(data, 'three', 'general')).toHaveLength(1);
  });

  it('sorts by key/direction', () => {
    expect(sortJokes(data, 'id', 'asc').map(j => j.id)).toEqual([1,2,3]);
    expect(sortJokes(data, 'setup', 'desc').map(j => j.setup)).toEqual(['ccc','bbb','aaa']);
  });

  it('paginates correctly', () => {
    const page = paginate(data, 2, 2);
    expect(page).toHaveLength(1);
    expect(page[0].id).toBe(3);
  });
}); 
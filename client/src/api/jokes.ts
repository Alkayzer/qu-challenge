import { api } from '@/lib/http';
import type { Joke } from '@/types/joke';
import { z } from 'zod';

const JokeSchema = z.object({ id: z.number(), type: z.string(), setup: z.string(), punchline: z.string(), deleted_at: z.string().nullable().optional(), rating: z.number().optional() });
const JokesSchema = z.array(JokeSchema);

export const fetchAllJokes = async (includeDeleted = false): Promise<Joke[]> => {
  const url = includeDeleted ? 'jokes?includeDeleted=true' : 'jokes';
  const data = await api.get(url).json<unknown>();
  return JokesSchema.parse(data) as Joke[];
};

export const fetchDeletedJokes = async (): Promise<Joke[]> => {
  const data = await api.get('jokes/deleted').json<unknown>();
  return JokesSchema.parse(data) as Joke[];
};

export const fetchRandomJoke = async (): Promise<Joke> => {
  const data = await api.get('jokes/random').json<unknown>();
  return JokeSchema.parse(data) as Joke;
};

export const fetchRating = async (id: number): Promise<number> => {
  const data = await api.get(`jokes/${id}/rating`).json<{ id: number; rating: number }>();
  return data.rating ?? 0;
};

export const setRating = async (id: number, rating: number): Promise<number> => {
  const data = await api.post(`jokes/${id}/rating`, { json: { rating } }).json<{ id: number; rating: number }>();
  return data.rating ?? 0;
};

export const createJoke = async (payload: Pick<Joke, 'type' | 'setup' | 'punchline'>): Promise<Joke> => {
  const data = await api.post('jokes', { json: payload }).json<unknown>();
  return JokeSchema.parse(data) as Joke;
};

export const updateJoke = async (id: number, patch: Partial<Pick<Joke, 'type' | 'setup' | 'punchline'>>): Promise<Joke> => {
  const data = await api.patch(`jokes/${id}`, { json: patch }).json<unknown>();
  return JokeSchema.parse(data) as Joke;
};

export const deleteJoke = async (id: number): Promise<{ id: number; deleted_at: string }> => {
  return api.delete(`jokes/${id}`).json<{ id: number; deleted_at: string }>();
};

export const restoreJoke = async (id: number): Promise<{ id: number; restored: boolean }> => {
  return api.post(`jokes/${id}/restore`).json<{ id: number; restored: boolean }>();
}; 
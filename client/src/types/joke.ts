export type JokeType = 'general' | 'programming' | 'knock-knock' | (string & {});

export interface Joke {
  id: number;
  type: JokeType;
  setup: string;
  punchline: string;
  deleted_at?: string | null;
  rating?: number;
} 
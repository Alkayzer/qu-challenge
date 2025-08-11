export interface Joke {
  id: number;
  type: 'general' | 'knock-knock' | 'programming' | 'dad';
  setup: string;
  punchline: string;
  deleted_at: string | null;
  rating: number;
} 
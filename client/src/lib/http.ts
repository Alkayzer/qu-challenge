import ky, { type Options } from 'ky';

const BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3005';

export const api = ky.create({
  prefixUrl: BASE,
  timeout: 10_000,
  retry: {
    limit: 2,
    methods: ['get'],
    statusCodes: [408, 413, 429, 500, 502, 503, 504],
    backoffLimit: 2_000,
  },
  headers: { Accept: 'application/json' },
});

export const withAuth = (token?: string) =>
  api.extend({ headers: token ? { Authorization: `Bearer ${token}` } : {} });

export const getJson = async <T>(url: string, options?: Options & { signal?: AbortSignal }): Promise<T> => {
  const controller = !options?.signal ? new AbortController() : undefined;
  const opt = controller ? { ...options, signal: controller.signal } : options;
  return api.get(url, opt).json<T>();
};
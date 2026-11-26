export const API: string = import.meta.env.VITE_API_URL || 'https://netverge.wheedletechnologies.ai/api';
export const ORIGIN = API.replace(/\/api\/?$/, '');

/** Uploaded files are stored as /uploads/xxx — resolve them against the API server. */
export const img = (src?: string, fallback = '') => {
  if (!src) return fallback;
  return src.startsWith('/uploads') ? ORIGIN + src : src;
};

const cache = new Map<string, any>();

/** Last successful response for a path (used to open pages instantly on revisit). */
export const peek = (path: string) => cache.get(path);

/** GET with a safe fallback (site still renders if API is down). Successful responses are cached. */
export async function get<T = any>(path: string, fallback: T): Promise<T> {
  try {
    const r = await fetch(API + path, { cache: 'no-store' });
    if (!r.ok) throw new Error(String(r.status));
    const json = (await r.json()) as T;
    cache.set(path, json);
    return json;
  } catch {
    return fallback;
  }
}

/** Warm the cache in the background so the first page open is also fast. */
export function prefetch(paths: string[]) {
  paths.forEach((p) => { if (!cache.has(p)) get(p, null).catch(() => {}); });
}

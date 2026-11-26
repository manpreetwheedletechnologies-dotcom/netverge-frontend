import { useEffect, useState } from 'react';
import { get, peek } from './api';

/**
 * Client-side replacement for the Next.js server-side `await Promise.all([get(...)])`.
 * Pass [path, fallback] pairs; returns the results array (same order) or null while loading.
 * Re-fetches when any path changes.
 */
export function useGets<T extends any[] = any[]>(reqs: [string, any][]): T | null {
  const key = reqs.map((r) => r[0]).join('|');
  // If every request was already fetched before, render instantly from cache, then refresh quietly.
  const fromCache = () => (reqs.every(([p]) => peek(p) !== undefined) ? (reqs.map(([p]) => peek(p)) as T) : null);
  const [data, setData] = useState<T | null>(fromCache);
  useEffect(() => {
    let alive = true;
    setData(fromCache());
    Promise.all(reqs.map(([p, f]) => get(p, f))).then((r) => alive && setData(r as T));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return data;
}

/** Replaces Next.js `metadata.title`. */
export function usePageTitle(title?: string) {
  useEffect(() => { if (title) document.title = title; }, [title]);
}

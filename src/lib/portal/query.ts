"use client";

import { useCallback, useEffect, useReducer } from "react";

/**
 * Kleiner Daten-Cache (stale-while-revalidate): Seitenwechsel im Portal sind sofort da,
 * im Hintergrund wird frisch geladen. Schlüssel enthalten den Modus (live/demo).
 */
type Entry = { data?: unknown; error?: unknown; promise?: Promise<void>; at: number };

const cache = new Map<string, Entry>();
const listeners = new Map<string, Set<() => void>>();
const fetchers = new Map<string, () => Promise<unknown>>();
const STALE_MS = 15_000;

function emit(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

function load(key: string, force = false) {
  const fetcher = fetchers.get(key);
  if (!fetcher) return;
  const entry = cache.get(key) ?? { at: 0 };
  if (entry.promise) return;
  if (!force && entry.data !== undefined && Date.now() - entry.at < STALE_MS) return;
  entry.promise = fetcher()
    .then((data) => {
      cache.set(key, { data, at: Date.now() });
    })
    .catch((error: unknown) => {
      const prev = cache.get(key);
      cache.set(key, { data: prev?.data, error, at: prev?.at ?? 0 });
    })
    .finally(() => {
      const e = cache.get(key);
      if (e) delete e.promise;
      emit(key);
    });
  cache.set(key, entry);
  emit(key);
}

export function useQuery<T>(key: string | null, fetcher: () => Promise<T>) {
  const [, rerender] = useReducer((x: number) => x + 1, 0);

  if (key) fetchers.set(key, fetcher as () => Promise<unknown>);

  useEffect(() => {
    if (!key) return;
    let set = listeners.get(key);
    if (!set) listeners.set(key, (set = new Set()));
    set.add(rerender);
    load(key);
    return () => {
      set?.delete(rerender);
    };
  }, [key]);

  const entry = key ? cache.get(key) : undefined;
  const reload = useCallback(() => {
    if (key) load(key, true);
  }, [key]);

  return {
    data: entry?.data as T | undefined,
    error: entry?.error,
    loading: entry?.data === undefined && !entry?.error,
    refreshing: Boolean(entry?.promise),
    reload,
  };
}

/** Markiert Einträge als veraltet und lädt sie neu (z. B. nach einer Aktion). */
export function invalidate(...keys: string[]) {
  for (const k of keys) {
    for (const key of cache.keys()) {
      if (key === k || key.endsWith(`:${k}`) || key.includes(`:${k}:`)) {
        const e = cache.get(key);
        if (e) e.at = 0;
        if (listeners.get(key)?.size) load(key, true);
      }
    }
  }
}

export function clearQueryCache() {
  cache.clear();
}

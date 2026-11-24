"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: string[] }>();
const EMPTY: string[] = [];

function read(key: string): string[] {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return EMPTY;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value;
  let value: string[] = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    value = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : EMPTY;
  } catch {
    value = EMPTY;
  }
  cache.set(key, { raw, value });
  return value;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** A string list persisted in localStorage and shared across components. */
export function useSavedList(key: string) {
  const items = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => EMPTY,
  );

  const write = useCallback(
    (next: string[]) => {
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private mode or quota); keep the UI usable.
      }
      listeners.forEach((l) => l());
    },
    [key],
  );

  const toggle = useCallback(
    (id: string) => {
      const current = read(key);
      write(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
    },
    [key, write],
  );

  return { items, toggle, set: write };
}

export const SAVED_EXAMS_KEY = "coachai:entrance:saved-exams";
export const SAVED_COLLEGES_KEY = "coachai:entrance:saved-colleges";

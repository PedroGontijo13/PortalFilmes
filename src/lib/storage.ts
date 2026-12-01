"use client";

import { useMemo, useSyncExternalStore } from "react";

export type SavedMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  year: string;
};

export type Review = { stars: number; text: string; at: number };

export const WATCHLIST_KEY = "hyfilms:lista";
export const REVIEWS_KEY = "hyfilms:avaliacoes";

// Used when the browser blocks localStorage, so the page still works for the visit.
const memory = new Map<string, string>();
const listeners = new Set<() => void>();

function read(key: string): string | null {
  // Once a write had to fall back to memory, memory holds the latest value.
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Returns false when the value could only be kept in memory for this visit. */
function write(key: string, value: unknown) {
  const raw = JSON.stringify(value);
  let persisted = true;
  try {
    window.localStorage.setItem(key, raw);
    memory.delete(key);
  } catch {
    memory.set(key, raw);
    persisted = false;
  }
  listeners.forEach((listener) => listener());
  return persisted;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Keeps two open tabs in agreement.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function parse<T>(raw: string | null, fallback: T, isValid: (value: unknown) => boolean): T {
  if (!raw) return fallback;
  try {
    const value = JSON.parse(raw);
    return isValid(value) ? (value as T) : fallback;
  } catch {
    return fallback;
  }
}

const isSavedMovie = (value: unknown): value is SavedMovie => {
  if (typeof value !== "object" || value === null) return false;
  const movie = value as SavedMovie;
  return (
    Number.isInteger(movie.id) &&
    typeof movie.title === "string" &&
    (movie.poster_path === null || typeof movie.poster_path === "string") &&
    typeof movie.year === "string"
  );
};

const isReview = (value: unknown): value is Review => {
  if (typeof value !== "object" || value === null) return false;
  const review = value as Review;
  return Number.isInteger(review.stars) && review.stars >= 1 && review.stars <= 5 && typeof review.text === "string";
};

const isWatchlist = (value: unknown) => Array.isArray(value) && value.every(isSavedMovie);
const isReviews = (value: unknown) => typeof value === "object" && value !== null && !Array.isArray(value);

const EMPTY_LIST: SavedMovie[] = [];
const EMPTY_REVIEWS: Record<string, Review> = {};

/** `ready` is false during server render and hydration, when storage is unknown. */
function useRaw(key: string) {
  const raw = useSyncExternalStore(subscribe, () => read(key), () => null);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  return { raw, ready };
}

export function useWatchlist() {
  const { raw, ready } = useRaw(WATCHLIST_KEY);
  const list = useMemo(() => parse<SavedMovie[]>(raw, EMPTY_LIST, isWatchlist), [raw]);

  const current = () => parse<SavedMovie[]>(read(WATCHLIST_KEY), EMPTY_LIST, isWatchlist);
  return {
    list,
    ready,
    has: (id: number) => list.some((movie) => movie.id === id),
    add: (movie: SavedMovie) => {
      const latest = current();
      if (latest.some((item) => item.id === movie.id)) return true;
      return write(WATCHLIST_KEY, [movie, ...latest]);
    },
    remove: (id: number) => write(WATCHLIST_KEY, current().filter((movie) => movie.id !== id)),
  };
}

export function useReview(movieId: number) {
  const { raw, ready } = useRaw(REVIEWS_KEY);
  const reviews = useMemo(() => parse<Record<string, Review>>(raw, EMPTY_REVIEWS, isReviews), [raw]);
  const saved = reviews[String(movieId)];
  const review = isReview(saved) ? saved : null;

  const current = () => parse<Record<string, Review>>(read(REVIEWS_KEY), EMPTY_REVIEWS, isReviews);
  return {
    review,
    ready,
    save: (stars: number, text: string) =>
      write(REVIEWS_KEY, { ...current(), [movieId]: { stars, text: text.trim(), at: Date.now() } }),
    remove: () => {
      const next = { ...current() };
      delete next[String(movieId)];
      return write(REVIEWS_KEY, next);
    },
  };
}

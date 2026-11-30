"use client";

import { useSyncExternalStore } from "react";

export interface StoredBookItem {
  slug: string;
  urlSlug: string;
  title: string;
  subjectName: string;
  subjectSlug: string;
  subjectColor: string;
  gradeNumber: number;
  authorNames: string[];
  year: number;
  type: "TEXTBOOK" | "WORKBOOK";
  coverUrl: string | null;
  gdzCount: number;
  savedAt: number;
}

export interface StoredTaskItem {
  bookSlug: string;
  bookUrlSlug: string;
  bookTitle: string;
  gradeNumber: number;
  subjectSlug: string;
  taskNumber: string;
  taskSlug: string;
  savedAt: number;
}

const FAV_BOOKS_KEY = "rmha_fav_books_v1";
const FAV_TASKS_KEY = "rmha_fav_tasks_v1";
const RECENT_BOOKS_KEY = "rmha_recent_books_v1";
const STORAGE_EVENT = "rmha-storage-update";
const MAX_RECENT = 12;

const EMPTY_BOOKS: StoredBookItem[] = [];
const EMPTY_TASKS: StoredTaskItem[] = [];

const snapshotCache = new Map<string, { raw: string | null; parsed: unknown }>();

function readCachedArray<T>(key: string, fallback: T[]): T[] {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    const cached = snapshotCache.get(key);
    if (cached && cached.raw === raw) {
      return cached.parsed as T[];
    }
    const parsed = raw ? (JSON.parse(raw) as T[]) : fallback;
    const safeArray = Array.isArray(parsed) ? parsed : fallback;
    snapshotCache.set(key, { raw, parsed: safeArray });
    return safeArray;
  } catch {
    return fallback;
  }
}

function writeArray<T>(key: string, items: T[]): void {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    localStorage.setItem(key, raw);
    snapshotCache.set(key, { raw, parsed: items });
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // ignore quota errors
  }
}

function subscribeStorage(callback: () => void): () => void {
  window.addEventListener(STORAGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(STORAGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function useFavoriteBooks(): StoredBookItem[] {
  return useSyncExternalStore(
    subscribeStorage,
    () => readCachedArray<StoredBookItem>(FAV_BOOKS_KEY, EMPTY_BOOKS),
    () => EMPTY_BOOKS
  );
}

export function useFavoriteTasks(): StoredTaskItem[] {
  return useSyncExternalStore(
    subscribeStorage,
    () => readCachedArray<StoredTaskItem>(FAV_TASKS_KEY, EMPTY_TASKS),
    () => EMPTY_TASKS
  );
}

export function useRecentBooks(): StoredBookItem[] {
  return useSyncExternalStore(
    subscribeStorage,
    () => readCachedArray<StoredBookItem>(RECENT_BOOKS_KEY, EMPTY_BOOKS),
    () => EMPTY_BOOKS
  );
}

export function toggleFavoriteBook(item: Omit<StoredBookItem, "savedAt">): boolean {
  const current = readCachedArray<StoredBookItem>(FAV_BOOKS_KEY, EMPTY_BOOKS);
  const exists = current.some((b) => b.slug === item.slug);
  if (exists) {
    writeArray(
      FAV_BOOKS_KEY,
      current.filter((b) => b.slug !== item.slug)
    );
    return false;
  }
  const next: StoredBookItem[] = [{ ...item, savedAt: Date.now() }, ...current];
  writeArray(FAV_BOOKS_KEY, next);
  return true;
}

export function toggleFavoriteTask(item: Omit<StoredTaskItem, "savedAt">): boolean {
  const current = readCachedArray<StoredTaskItem>(FAV_TASKS_KEY, EMPTY_TASKS);
  const exists = current.some(
    (t) => t.bookSlug === item.bookSlug && t.taskSlug === item.taskSlug
  );
  if (exists) {
    writeArray(
      FAV_TASKS_KEY,
      current.filter((t) => !(t.bookSlug === item.bookSlug && t.taskSlug === item.taskSlug))
    );
    return false;
  }
  const next: StoredTaskItem[] = [{ ...item, savedAt: Date.now() }, ...current];
  writeArray(FAV_TASKS_KEY, next);
  return true;
}

export function recordRecentBook(item: Omit<StoredBookItem, "savedAt">): void {
  const current = readCachedArray<StoredBookItem>(RECENT_BOOKS_KEY, EMPTY_BOOKS);
  const filtered = current.filter((b) => b.slug !== item.slug);
  const next: StoredBookItem[] = [{ ...item, savedAt: Date.now() }, ...filtered].slice(
    0,
    MAX_RECENT
  );
  writeArray(RECENT_BOOKS_KEY, next);
}

export function clearAllFavorites(): void {
  writeArray(FAV_BOOKS_KEY, EMPTY_BOOKS);
  writeArray(FAV_TASKS_KEY, EMPTY_TASKS);
}

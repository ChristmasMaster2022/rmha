import { slugifyTaskNumber } from "./translit";

export interface GdzTaskRef {
  id: string;
  number: string;
  slug: string;
  bookPage: number | null;
  sectionTitle: string | null;
}

export function normalizeTaskQuery(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/^№\s*/, "")
    .replace(/\s+/g, "");
}

export function findMatchingTask<T extends GdzTaskRef>(tasks: T[], query: string): T | null {
  const norm = normalizeTaskQuery(query);
  if (!norm) return null;

  const querySlug = slugifyTaskNumber(norm);

  // 1. Точний збіг номера або slug
  const exact = tasks.find(
    (t) => normalizeTaskQuery(t.number) === norm || t.slug === querySlug
  );
  if (exact) return exact;

  // 2. Початок номера (напр., ввели "12" — знаходить "12(а)")
  const prefix = tasks.find(
    (t) => normalizeTaskQuery(t.number).startsWith(norm) || t.slug.startsWith(querySlug)
  );
  if (prefix) return prefix;

  // 3. Входження підрядка
  return (
    tasks.find(
      (t) => normalizeTaskQuery(t.number).includes(norm) || t.slug.includes(querySlug)
    ) ?? null
  );
}

export function filterTasksByQuery<T extends GdzTaskRef>(tasks: T[], query: string): T[] {
  const norm = normalizeTaskQuery(query);
  if (!norm) return tasks;
  const querySlug = slugifyTaskNumber(norm);

  return tasks.filter(
    (t) =>
      normalizeTaskQuery(t.number).includes(norm) ||
      t.slug.includes(querySlug) ||
      (t.bookPage !== null && String(t.bookPage) === norm)
  );
}

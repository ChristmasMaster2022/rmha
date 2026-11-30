import { ALHEBRA_ISTER_2025_GDZ } from "./alhebra-8-klas-ister-2025";
import { FIZYKA_BARIAKHTAR_2025_GDZ } from "./fizyka-8-klas-bariakhtar-2025";
import { HEOMETRIIA_ISTER_2025_GDZ } from "./heometriia-8-klas-ister-2025-z-vsho";
import type { RealGdzBookData } from "./types";

export const REAL_GDZ_BOOKS: RealGdzBookData[] = [
  ALHEBRA_ISTER_2025_GDZ,
  HEOMETRIIA_ISTER_2025_GDZ,
  FIZYKA_BARIAKHTAR_2025_GDZ,
];

export const REAL_GDZ_BY_BOOK_SLUG = new Map<string, RealGdzBookData>(
  REAL_GDZ_BOOKS.map((entry) => [entry.bookSlug, entry])
);

export function getStaticGdzForBook(bookSlug: string): RealGdzBookData | null {
  return REAL_GDZ_BY_BOOK_SLUG.get(bookSlug) ?? null;
}

export function getStaticGdzCount(bookSlug: string): number {
  const found = REAL_GDZ_BY_BOOK_SLUG.get(bookSlug);
  if (!found) return 0;
  return found.sections.reduce((acc, s) => acc + s.tasks.length, 0);
}

export type { RealGdzBookData, RealGdzSectionEntry, RealGdzTaskEntry } from "./types";

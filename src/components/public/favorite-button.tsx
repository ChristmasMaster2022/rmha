"use client";

import { Bookmark } from "lucide-react";
import { toggleFavoriteBook, useFavoriteBooks } from "@/lib/client-storage";

interface FavoriteButtonProps {
  book: {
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
  };
  withLabel?: boolean;
}

export function FavoriteButton({ book, withLabel = false }: FavoriteButtonProps) {
  const favorites = useFavoriteBooks();
  const isSaved = favorites.some((b) => b.slug === book.slug);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavoriteBook(book);
      }}
      aria-pressed={isSaved}
      aria-label={isSaved ? "Прибрати з обраного" : "Додати в обране"}
      className={`tap-target inline-flex items-center justify-center gap-2 rounded-xl border px-3 text-sm font-medium transition-colors ${
        isSaved
          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
          : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
      }`}
    >
      <Bookmark
        className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
        aria-hidden="true"
      />
      {withLabel && <span>{isSaved ? "В обраному" : "В обране"}</span>}
    </button>
  );
}

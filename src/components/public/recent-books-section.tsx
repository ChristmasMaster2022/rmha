"use client";

import { Clock } from "lucide-react";
import Link from "next/link";
import { useRecentBooks } from "@/lib/client-storage";
import { BookCover } from "./book-cover";

export function RecentBooksSection() {
  const recent = useRecentBooks();
  if (recent.length === 0) return null;

  return (
    <section>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <Clock className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          Нещодавно переглянуті
        </h2>
        <span className="rounded-full bg-[var(--m3-surface-container)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--text-muted)]">
          {recent.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {recent.slice(0, 4).map((book) => (
          <Link
            key={book.slug}
            href={`/${book.gradeNumber}-klas/${book.subjectSlug}/${book.urlSlug}`}
            className="m3-card flex items-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3 hover:border-[var(--accent)]"
          >
            <BookCover
              title={book.title}
              subjectName={book.subjectName}
              subjectSlug={book.subjectSlug}
              subjectColor={book.subjectColor}
              authorNames={book.authorNames}
              gradeNumber={book.gradeNumber}
              year={book.year}
              type={book.type}
              coverUrl={book.coverUrl}
              size="sm"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[var(--text)]">
                {book.title}
              </p>
              <p className="truncate text-xs text-[var(--text-muted)]">
                {book.subjectName} · {book.gradeNumber} клас
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

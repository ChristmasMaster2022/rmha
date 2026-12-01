"use client";

import { Bookmark, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  clearAllFavorites,
  toggleFavoriteBook,
  toggleFavoriteTask,
  useFavoriteBooks,
  useFavoriteTasks,
} from "@/lib/client-storage";
import { BookCover } from "./book-cover";
import { ConfirmDialog } from "./confirm-dialog";

export function FavoritesView() {
  const favBooks = useFavoriteBooks();
  const favTasks = useFavoriteTasks();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const isEmpty = favBooks.length === 0 && favTasks.length === 0;

  if (isEmpty) {
    return (
      <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
        <Bookmark className="mx-auto h-10 w-10 text-[var(--text-muted)]" aria-hidden="true" />
        <h2 className="mt-3 text-lg font-extrabold text-[var(--text)]">Список обраного порожній</h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Натисніть іконку закладки на будь-якому підручнику чи ГДЗ-завданні, щоб швидко повертатися до нього.
        </p>
        <Link
          href="/poshuk"
          className="tap-target m3-pill-btn mt-5 inline-flex items-center justify-center bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
        >
          Знайти підручник
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <ConfirmDialog
        open={confirmOpen}
        title="Очистити все обране?"
        description="Усі збережені підручники та завдання ГДЗ будуть видалені з цього пристрою."
        confirmLabel="Очистити"
        danger
        onConfirm={() => {
          clearAllFavorites();
          setConfirmOpen(false);
        }}
        onCancel={() => setConfirmOpen(false)}
      />
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="tap-target m3-pill-btn inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--text-muted)] hover:border-red-400 hover:text-red-600"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Очистити все</span>
        </button>
      </div>

      {favBooks.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold">Збережені книги ({favBooks.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {favBooks.map((book) => (
              <div
                key={book.slug}
                className="flex items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
              >
                <Link
                  href={`/${book.gradeNumber}-klas/${book.subjectSlug}/${book.urlSlug}`}
                  className="shrink-0"
                >
                  <BookCover
                    title={book.title}
                    subjectName={book.subjectName}
                    subjectColor={book.subjectColor}
                    authorNames={book.authorNames}
                    gradeNumber={book.gradeNumber}
                    year={book.year}
                    type={book.type}
                    coverUrl={book.coverUrl}
                    size="sm"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/${book.gradeNumber}-klas/${book.subjectSlug}/${book.urlSlug}`}
                    className="block truncate text-sm font-bold text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {book.title}
                  </Link>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {book.subjectName} · {book.gradeNumber} клас
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFavoriteBook(book)}
                  aria-label={`Прибрати ${book.title} з обраного`}
                  className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-2.5 text-xs text-[var(--text-muted)] hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {favTasks.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold">Збережені ГДЗ-завдання ({favTasks.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {favTasks.map((task) => (
              <div
                key={`${task.bookSlug}:${task.taskSlug}`}
                className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
              >
                <Link
                  href={`/${task.gradeNumber}-klas/${task.subjectSlug}/${task.bookUrlSlug}/gdz/${task.taskSlug}`}
                  className="min-w-0 flex-1"
                >
                  <p className="font-mono text-sm font-bold text-[var(--accent)]">
                    Завдання №{task.taskNumber}
                  </p>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {task.bookTitle}
                  </p>
                </Link>
                <button
                  type="button"
                  onClick={() => toggleFavoriteTask(task)}
                  aria-label={`Видалити завдання ${task.taskNumber} з обраного`}
                  className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] px-2.5 text-[var(--text-muted)] hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

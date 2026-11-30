"use client";

import { Eye, EyeOff, Plus, Search } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

interface BookRow {
  id: string;
  title: string;
  slug: string;
  type: "TEXTBOOK" | "WORKBOOK";
  year: number;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  pdfStatus: string;
  pdfPagesCount: number;
  subject: { id: string; name: string; slug: string };
  grades: { grade: { id: string; number: number; slug: string; name: string } }[];
  authors: { author: { id: string; name: string } }[];
  _count: { tasks: number; pages: number };
}

interface DictOption {
  id: string;
  name: string;
}

export function BooksTable({
  grades,
  subjects,
}: {
  grades: { id: string; number: number; name: string }[];
  subjects: DictOption[];
}) {
  const [items, setItems] = useState<BookRow[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [gradeId, setGradeId] = useState("");

  const fetchBooks = useCallback(async () => {
    setLoading(true);
    try {
      const sp = new URLSearchParams();
      if (q.trim()) sp.set("q", q.trim());
      if (status) sp.set("status", status);
      if (type) sp.set("type", type);
      if (subjectId) sp.set("subjectId", subjectId);
      if (gradeId) sp.set("gradeId", gradeId);
      sp.set("page", String(page));

      const res = await fetch(`/api/admin/books?${sp.toString()}`);
      if (res.ok) {
        const data = (await res.json()) as {
          items: BookRow[];
          total: number;
          totalPages: number;
        };
        setItems(data.items);
        setTotal(data.total);
        setTotalPages(data.totalPages);
      }
    } finally {
      setLoading(false);
    }
  }, [gradeId, page, q, status, subjectId, type]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBooks();
    }, 150);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  async function toggleBookStatus(book: BookRow) {
    const nextStatus = book.status === "PUBLISHED" ? "HIDDEN" : "PUBLISHED";
    setItems((prev) =>
      prev.map((item) => (item.id === book.id ? { ...item, status: nextStatus } : item))
    );
    await fetch(`/api/admin/books/${book.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Книги ({total})</h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Керуйте підручниками, робочими зошитами та миттєво приховуйте матеріали при потребі
          </p>
        </div>
        <Link
          href="/admin/books/new"
          className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Додати книгу</span>
        </Link>
      </div>

      {/* Фільтри */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
            }}
            placeholder="Пошук за назвою або автором..."
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-9 pr-3 text-sm focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <select
          aria-label="Клас"
          value={gradeId}
          onChange={(e) => {
            setPage(1);
            setGradeId(e.target.value);
          }}
          className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
        >
          <option value="">Усі класи</option>
          {grades.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Предмет"
          value={subjectId}
          onChange={(e) => {
            setPage(1);
            setSubjectId(e.target.value);
          }}
          className="h-11 max-w-[180px] rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
        >
          <option value="">Усі предмети</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Тип"
          value={type}
          onChange={(e) => {
            setPage(1);
            setType(e.target.value);
          }}
          className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
        >
          <option value="">Усі типи</option>
          <option value="TEXTBOOK">Підручник</option>
          <option value="WORKBOOK">Зошит</option>
        </select>

        <select
          aria-label="Статус"
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
        >
          <option value="">Усі статуси</option>
          <option value="PUBLISHED">Опубліковано</option>
          <option value="DRAFT">Чернетка</option>
          <option value="HIDDEN">Приховано</option>
        </select>
      </div>

      {/* Список / Таблиця */}
      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="h-16 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]"
            />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          Книг не знайдено.
        </div>
      ) : (
        <div className="space-y-2.5">
          {items.map((book) => {
            const isPublished = book.status === "PUBLISHED";
            return (
              <div
                key={book.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 sm:p-4"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <span className="rounded-md bg-[var(--surface-muted)] px-2 py-0.5 text-[11px] font-semibold">
                      {book.type === "TEXTBOOK" ? "Підручник" : "Зошит"}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {book.grades.map((g) => `${g.grade.number} кл.`).join(", ")} ·{" "}
                      {book.subject.name}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      ГДЗ: {book._count.tasks} · Стор.: {book._count.pages}
                    </span>
                  </div>

                  <Link
                    href={`/admin/books/${book.id}`}
                    className="block truncate text-sm sm:text-base font-bold text-[var(--text)] hover:text-[var(--accent)]"
                  >
                    {book.title}
                  </Link>
                  <p className="truncate text-xs text-[var(--text-muted)]">
                    {book.authors.map((a) => a.author.name).join(", ") || "Без автора"} ·{" "}
                    {book.year}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleBookStatus(book)}
                    title={isPublished ? "Приховати одним кліком" : "Опублікувати"}
                    className={`tap-target inline-flex items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      isPublished
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {isPublished ? (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Опубліковано</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{book.status === "HIDDEN" ? "Приховано" : "Чернетка"}</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/admin/books/${book.id}/gdz`}
                    className="tap-target inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs font-semibold hover:border-[var(--accent)]"
                  >
                    ГДЗ ({book._count.tasks})
                  </Link>

                  <Link
                    href={`/admin/books/${book.id}`}
                    className="tap-target inline-flex items-center rounded-xl bg-[var(--surface-muted)] px-3.5 text-xs font-semibold hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                  >
                    Редагувати
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="tap-target rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold disabled:opacity-40"
          >
            Назад
          </button>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="tap-target rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold disabled:opacity-40"
          >
            Далі
          </button>
        </div>
      )}
    </div>
  );
}

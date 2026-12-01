"use client";

import { ChevronDown, Clock } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { CatalogBook } from "@/lib/catalog";
import { BookCard } from "./book-card";

interface FilterOption {
  value: string;
  label: string;
}

function PillSelect({
  ariaLabel,
  value,
  options,
  onChange,
  className = "",
}: {
  ariaLabel: string;
  value: string;
  options: FilterOption[];
  onChange: (value: string) => void;
  className?: string;
}) {
  const selectedLabel =
    options.find((o) => o.value === value)?.label ?? options[0]?.label ?? "";

  return (
    <div className={`relative inline-flex ${className}`}>
      <div className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] pl-4 pr-3 text-xs sm:text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]">
        <span className="whitespace-nowrap">{selectedLabel}</span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
          aria-hidden="true"
        />
      </div>
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function SubjectBooksExplorer({
  books,
  availableYears,
  availableAuthors,
  gradeSlug,
  gradeNumber,
  subjectName,
}: {
  books: CatalogBook[];
  availableYears: number[];
  availableAuthors: string[];
  gradeSlug: string;
  gradeNumber: number;
  subjectName: string;
}) {
  const [typeFilter, setTypeFilter] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [authorFilter, setAuthorFilter] = useState("");
  const [hasGdzOnly, setHasGdzOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "title" | "popular">("newest");

  const hasAnyFilter = Boolean(typeFilter || yearFilter || authorFilter || hasGdzOnly);

  const filteredBooks = useMemo(() => {
    let list = books;
    if (typeFilter) {
      list = list.filter((b) => b.type === typeFilter);
    }
    if (yearFilter) {
      const y = Number.parseInt(yearFilter, 10);
      list = list.filter((b) => b.year === y);
    }
    if (authorFilter) {
      const norm = authorFilter.toLowerCase();
      list = list.filter((b) => b.authorNames.some((a) => a.toLowerCase().includes(norm)));
    }
    if (hasGdzOnly) {
      list = list.filter((b) => b.gdzCount > 0);
    }

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title, "uk");
      if (sortBy === "popular") return b.viewsCount - a.viewsCount || a.title.localeCompare(b.title, "uk");
      return b.year - a.year || b.gdzCount - a.gdzCount || a.title.localeCompare(b.title, "uk");
    });
  }, [authorFilter, books, hasGdzOnly, sortBy, typeFilter, yearFilter]);

  function resetAll() {
    setTypeFilter("");
    setYearFilter("");
    setAuthorFilter("");
    setHasGdzOnly(false);
  }

  if (books.length === 0) {
    return (
      <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]">
          <Clock className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-3 text-xl font-extrabold">Скоро буде!</h2>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Підручники з предмету «{subjectName}» для {gradeNumber} класу скоро з&apos;являться у каталозі.
        </p>
        <Link
          href={`/${gradeSlug}`}
          className="tap-target m3-pill-btn mt-5 inline-flex items-center bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
        >
          Інші предмети {gradeNumber} класу
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container-low)]/95 p-3.5 sm:p-4 backdrop-blur-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <PillSelect
            ariaLabel="Тип книги"
            value={typeFilter}
            options={[
              { value: "", label: "Усі типи" },
              { value: "TEXTBOOK", label: "Підручники" },
              { value: "WORKBOOK", label: "Робочі зошити" },
            ]}
            onChange={setTypeFilter}
          />

          {availableYears.length > 0 && (
            <PillSelect
              ariaLabel="Рік видання"
              value={yearFilter}
              options={[
                { value: "", label: "Усі роки" },
                ...availableYears.map((y) => ({ value: String(y), label: `${y} рік` })),
              ]}
              onChange={setYearFilter}
            />
          )}

          {availableAuthors.length > 1 && (
            <PillSelect
              ariaLabel="Автор"
              value={authorFilter}
              options={[
                { value: "", label: "Усі автори" },
                ...availableAuthors.map((author) => ({ value: author, label: author })),
              ]}
              onChange={setAuthorFilter}
            />
          )}

          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]">
            <input
              type="checkbox"
              checked={hasGdzOnly}
              onChange={(e) => setHasGdzOnly(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <span>Тільки з ГДЗ</span>
          </label>

          <PillSelect
            ariaLabel="Сортування"
            value={sortBy}
            options={[
              { value: "newest", label: "Спочатку новіші" },
              { value: "title", label: "За назвою" },
              { value: "popular", label: "За переглядами" },
            ]}
            onChange={(v) => setSortBy(v as "newest" | "title" | "popular")}
            className="sm:ml-auto"
          />

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAll}
              className="m3-pill-btn inline-flex h-10 items-center bg-[var(--m3-primary-container)] px-4 text-xs font-bold text-[var(--m3-on-primary-container)] hover:bg-[var(--accent)] hover:text-white"
            >
              Скинути
            </button>
          )}
        </div>
      </div>

      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredBooks.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 text-center">
          <h2 className="text-base font-bold">Книг за вибраними фільтрами не знайдено</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Спробуйте скинути фільтри, щоб побачити всі книги з предмету.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="tap-target m3-pill-btn mt-4 inline-flex items-center bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            Скинути фільтри
          </button>
        </div>
      )}
    </div>
  );
}

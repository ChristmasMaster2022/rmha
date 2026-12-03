"use client";

import { ArrowRight, BookOpen, Loader2, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CatalogBook, CatalogSubject } from "@/lib/catalog";

interface SearchBarProps {
  initialQuery?: string;
  compact?: boolean;
  placeholder?: string;
}

export function SearchBar({
  initialQuery = "",
  compact = false,
  placeholder = "Пошук: алгебра 8 істер, фізика бар'яхтар...",
}: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [books, setBooks] = useState<CatalogBook[]>([]);
  const [subjects, setSubjects] = useState<CatalogSubject[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/search?q=${encodeURIComponent(trimmed)}&limit=6`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = (await res.json()) as {
            books: CatalogBook[];
            subjects: CatalogSubject[];
          };
          setBooks(data.books);
          setSubjects(data.subjects);
          setOpen(true);
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setBooks([]);
          setSubjects([]);
        }
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function handleChange(next: string) {
    setQuery(next);
    setActiveIndex(-1);
    if (next.trim().length < 2) {
      setBooks([]);
      setSubjects([]);
      setOpen(false);
    }
  }

  const navItems: { href: string }[] = [
    ...subjects.map((s) => ({ href: `/8-klas/${s.slug}` })),
    ...books.map((b) => ({ href: `/${b.gradeNumbers[0] ?? 8}-klas/${b.subjectSlug}/${b.urlSlug}` })),
  ];

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!showDropdown || navItems.length === 0) {
      if (e.key === "Escape") setOpen(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % navItems.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? navItems.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
    } else if (e.key === "Enter" && activeIndex >= 0 && navItems[activeIndex]) {
      e.preventDefault();
      setOpen(false);
      router.push(navItems[activeIndex].href);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    if (trimmed) {
      router.push(`/poshuk?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/poshuk");
    }
  }

  const showDropdown = open && query.trim().length >= 2;

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" className="relative flex items-center">
        <Search
          className={`pointer-events-none absolute left-3.5 text-[var(--text-muted)] ${
            compact ? "h-4 w-4" : "h-5 w-5"
          }`}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (query.trim().length >= 2 && (books.length > 0 || subjects.length > 0)) {
              setOpen(true);
            }
          }}
          placeholder={placeholder}
          aria-label="Пошук підручників і ГДЗ"
          className={`w-full rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none ${
            compact
              ? "h-11 pl-10 pr-24 text-sm"
              : "h-12 sm:h-13 pl-11 pr-28 text-sm sm:text-base shadow-xs"
          }`}
        />

        <div className="absolute right-1.5 flex items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={() => handleChange("")}
              aria-label="Очистити пошук"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            className="m3-pill-btn inline-flex h-9 items-center justify-center bg-[var(--accent)] px-4 text-xs font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Знайти"}
          </button>
        </div>
      </form>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] shadow-xl">
          {subjects.length > 0 && (
            <div className="border-b border-[var(--border)] px-3 py-2">
              <p className="px-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Предмети (8 клас)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {subjects.map((subject, idx) => (
                  <Link
                    key={subject.slug}
                    href={`/8-klas/${subject.slug}`}
                    onClick={() => setOpen(false)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium text-[var(--text)] ${
                      activeIndex === idx
                        ? "border-[var(--accent)] bg-[var(--m3-primary-container)]"
                        : "border-[var(--border)] bg-[var(--surface-muted)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: subject.color }}
                    />
                    {subject.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {books.length > 0 ? (
            <ul className="divide-y divide-[var(--border)]">
              {books.map((book, idx) => {
                const grade = book.gradeNumbers[0] ?? 8;
                const isHighlighted = subjects.length + idx === activeIndex;
                return (
                  <li key={book.slug}>
                    <Link
                      href={`/${grade}-klas/${book.subjectSlug}/${book.urlSlug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 text-sm transition-colors ${
                        isHighlighted
                          ? "bg-[var(--m3-primary-container)]"
                          : "hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <BookOpen
                          className="h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[var(--text)]">
                            {book.title}
                          </p>
                          <p className="truncate text-xs text-[var(--text-muted)]">
                            {book.subjectName} · {grade} клас · {book.authorNames.join(", ")}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            !loading && (
              <div className="px-4 py-4 text-sm text-[var(--text-muted)]">
                Нічого не знайдено за запитом «{query}». Спробуйте інше слово або номер класу.
              </div>
            )
          )}

          <Link
            href={`/poshuk?q=${encodeURIComponent(query.trim())}`}
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-1.5 border-t border-[var(--border)] bg-[var(--surface-muted)]/60 px-4 py-2.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
          >
            Усі результати пошуку
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}

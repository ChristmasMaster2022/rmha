import { ArrowRight, Flame, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { BookCard } from "@/components/public/book-card";
import { MyBooksSection } from "@/components/public/my-books-section";
import { RecentBooksSection } from "@/components/public/recent-books-section";
import { SearchBar } from "@/components/public/search-bar";
import { SubjectIcon } from "@/components/public/subject-icon";
import { getHomeCatalogData } from "@/lib/catalog";

export const revalidate = 300;

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const { subjects8, popularBooks, newestBooks, totalBooks, totalSubjects } =
    await getHomeCatalogData();

  return (
    <div className="space-y-8 sm:space-y-10 animate-m3-up">
      <section
        className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9 shadow-sm"
        style={{
          backgroundImage:
            "radial-gradient(circle at 92% 14%, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 55%), radial-gradient(circle at 12% 88%, color-mix(in srgb, var(--m3-tertiary) 12%, transparent) 0%, transparent 50%)",
        }}
      >
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-bold text-[var(--accent)]">
            Шкільна бібліотека 1–11 класів
          </span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text)]">
            Підручники, зошити й ГДЗ за пару тапів
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--text-muted)]">
            Чистий каталог без спливаючої реклами. Зараз відкрито {totalBooks} підручників із
            швидким PDF-переглядом по {totalSubjects} предметах.
          </p>
        </div>

        <div className="mt-6">
          <SearchBar />
        </div>
      </section>

      <MyBooksSection />

      <RecentBooksSection />

      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight">Популярні предмети</h2>
          <Link
            href="/poshuk"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Усі предмети
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
          {subjects8.slice(0, 12).map((subject) => (
            <Link
              key={subject.slug}
              href={`/8-klas/${subject.slug}`}
              className="tap-target flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 transition-colors hover:border-[var(--accent)]"
            >
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: subject.color }}
              >
                <SubjectIcon name={subject.icon} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--text)]">
                  {subject.name}
                </p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {subject.booksCount}{" "}
                  {subject.booksCount === 1 ? "книга" : subject.booksCount < 5 ? "книги" : "книг"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
            <Flame className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Популярне
          </h2>
          <Link
            href="/poshuk"
            className="text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Дивитись усе
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {popularBooks.slice(0, 6).map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
            <Sparkles className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Нове в каталозі (2025)
          </h2>
          <Link
            href="/poshuk"
            className="text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Повний пошук
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {newestBooks.slice(0, 6).map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

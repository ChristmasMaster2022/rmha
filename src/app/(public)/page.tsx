import { ArrowRight, Sparkles } from "lucide-react";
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
  const { subjects8, newestBooks, totalBooks, totalSubjects } =
    await getHomeCatalogData();

  return (
    <div className="space-y-8 sm:space-y-10 animate-m3-up">
      <section className="relative overflow-hidden rounded-[32px] border border-[var(--border)] bg-[var(--m3-surface-container)] p-6 sm:p-10 shadow-xs">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[var(--m3-primary-container)] px-4 py-1.5 text-xs font-bold text-[var(--m3-on-primary-container)]">
            Шкільна бібліотека 1–11 класів
          </span>
          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-[var(--text)]">
            Підручники, зошити й ГДЗ за пару тапів
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
            Чистий каталог без спливаючої реклами. Відкрито {totalBooks} найновіших підручників зі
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
          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">Шкільні предмети</h2>
          <Link
            href="/poshuk"
            className="m3-pill-btn inline-flex items-center gap-1.5 bg-[var(--m3-surface-container)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
          >
            Усі предмети
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {subjects8.slice(0, 12).map((subject) => (
            <Link
              key={subject.slug}
              href={`/8-klas/${subject.slug}`}
              className="tap-target m3-card flex items-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent)]"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                style={{ backgroundColor: subject.color }}
              >
                <SubjectIcon name={subject.icon} className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[var(--text)]">
                  {subject.name}
                </p>
                <p className="text-[11px] font-medium text-[var(--text-muted)]">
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
          <h2 className="inline-flex items-center gap-2 text-lg sm:text-xl font-extrabold tracking-tight">
            <Sparkles className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            Нове в каталозі (2025)
          </h2>
          <Link
            href="/poshuk"
            className="m3-pill-btn inline-flex items-center gap-1.5 bg-[var(--m3-surface-container)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
          >
            Повний пошук
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {newestBooks.slice(0, 6).map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

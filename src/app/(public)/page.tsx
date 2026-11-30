import { ArrowRight, BookCheck, Flame, Sparkles } from "lucide-react";
import Link from "next/link";
import { BookCard } from "@/components/public/book-card";
import { RecentBooksSection } from "@/components/public/recent-books-section";
import { SearchBar } from "@/components/public/search-bar";
import { SubjectIcon } from "@/components/public/subject-icon";
import { getUserSession } from "@/lib/auth/user-session";
import { type CatalogBook, getBooksBySlugs, getHomeCatalogData } from "@/lib/catalog";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ grades, subjects8, popularBooks, newestBooks, totalBooks, totalSubjects }, userSession] =
    await Promise.all([getHomeCatalogData(), getUserSession()]);

  let myBooks: CatalogBook[] = [];
  if (userSession && isDatabaseConfigured()) {
    try {
      const rows = await withDbTimeout(
        prisma.userBook.findMany({
          where: { userId: userSession.sub },
          orderBy: { createdAt: "desc" },
          select: { bookSlug: true },
        }),
        600
      );
      myBooks = await getBooksBySlugs(rows.map((r) => r.bookSlug));
    } catch {
      // ignore if DB unreachable
    }
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 shadow-xs">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Шкільна бібліотека 1–11 класів
          </p>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
            Підручники, зошити й ГДЗ за пару тапів
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)]">
            Чистий каталог без спливаючої реклами. Зараз у базі {totalBooks} підручників 8 класу по{" "}
            {totalSubjects} предметах.
          </p>
        </div>

        <div className="mt-5">
          <SearchBar />
        </div>

        <div className="mt-6">
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Оберіть клас
          </p>
          <div className="flex flex-wrap gap-2">
            {grades.map((grade) => {
              const hasBooks = grade.booksCount > 0;
              return (
                <Link
                  key={grade.slug}
                  href={`/${grade.slug}`}
                  className={`tap-target inline-flex items-center gap-1.5 rounded-xl border px-3.5 text-sm font-semibold transition-colors ${
                    hasBooks
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                  }`}
                >
                  <span>{grade.number} клас</span>
                  {hasBooks && (
                    <span className="rounded-md bg-white/80 px-1.5 py-0.5 font-mono text-[11px] text-[var(--accent)] dark:bg-black/30">
                      {grade.booksCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {userSession && (
        <section>
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 text-lg font-bold tracking-tight">
              <BookCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Мої підручники ({userSession.name})
            </h2>
            <Link
              href="/account"
              className="text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Налаштувати
            </Link>
          </div>
          {myBooks.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {myBooks.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--text-muted)]">
              Ти ще не вибрав свої підручники.{" "}
              <Link href="/account" className="font-semibold text-[var(--accent)] hover:underline">
                Обрати книжки в акаунті →
              </Link>
            </div>
          )}
        </section>
      )}

      <RecentBooksSection />

      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold tracking-tight">Предмети 8 класу</h2>
          <Link
            href="/8-klas"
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
            href="/8-klas"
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

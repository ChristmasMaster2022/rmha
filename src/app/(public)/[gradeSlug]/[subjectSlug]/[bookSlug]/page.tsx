import { BookOpen, CheckSquare, Download } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCover } from "@/components/public/book-cover";
import { BookVisitTracker } from "@/components/public/book-visit-tracker";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { FavoriteButton } from "@/components/public/favorite-button";
import { JsonLd } from "@/components/public/json-ld";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import { formatFileSize, getBookDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) return { title: "Книгу не знайдено" };

  return {
    title: `${book.title} — читати онлайн, завантажити PDF, ГДЗ`,
    description:
      book.description ||
      `${book.title}: читати підручник онлайн, скачати PDF або переглянути готові домашні завдання.`,
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}) {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) {
    notFound();
  }

  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const basePath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const sizeLabel = formatFileSize(book.fileSizeBytes);
  const totalTasks =
    book.sections.reduce((acc, sec) => acc + sec.tasks.length, 0) +
    book.unsectionedTasks.length;

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rmha.ua").replace(/\/+$/, "");

  return (
    <div className="space-y-8">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Book",
              name: book.title,
              author: book.authorNames.map((name) => ({ "@type": "Person", name })),
              datePublished: String(book.year),
              inLanguage: "uk",
              url: `${siteUrl}${basePath}`,
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Головна", item: `${siteUrl}/` },
                { "@type": "ListItem", position: 2, name: `${primaryGrade} клас`, item: `${siteUrl}/${primaryGrade}-klas` },
                { "@type": "ListItem", position: 3, name: book.subjectName, item: `${siteUrl}/${primaryGrade}-klas/${book.subjectSlug}` },
                { "@type": "ListItem", position: 4, name: book.title, item: `${siteUrl}${basePath}` },
              ],
            },
          ],
        }}
      />
      <BookVisitTracker
        book={{
          slug: book.slug,
          urlSlug: book.urlSlug,
          title: book.title,
          subjectName: book.subjectName,
          subjectSlug: book.subjectSlug,
          subjectColor: book.subjectColor,
          gradeNumber: primaryGrade,
          authorNames: book.authorNames,
          year: book.year,
          type: book.type,
          coverUrl: book.coverUrl,
          gdzCount: book.gdzCount,
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ? `${book.authorNames[0]} ${book.year}` : book.title },
        ]}
      />

      <section className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 shadow-xs">
        <SubjectPatternBackground subjectSlug={book.subjectSlug} color={book.subjectColor} subtle />
        <div className="relative z-10 flex flex-col sm:flex-row gap-6">
          <div className="mx-auto sm:mx-0">
            <BookCover
              title={book.title}
              subjectName={book.subjectName}
              subjectSlug={book.subjectSlug}
              subjectColor={book.subjectColor}
              authorNames={book.authorNames}
              gradeNumber={primaryGrade}
              year={book.year}
              type={book.type}
              coverUrl={book.coverUrl}
              size="lg"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold"
                style={{
                  backgroundColor:
                    book.type === "TEXTBOOK"
                      ? "var(--badge-textbook-bg)"
                      : "var(--badge-workbook-bg)",
                  color:
                    book.type === "TEXTBOOK"
                      ? "var(--badge-textbook-fg)"
                      : "var(--badge-workbook-fg)",
                }}
              >
                {book.type === "TEXTBOOK" ? "Підручник" : "Робочий зошит"}
              </span>
              <span className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                {primaryGrade} клас · {book.year} рік
              </span>
              {book.part && (
                <span className="rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
                  {book.part}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text)]">
              {book.title}
            </h1>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <div className="flex gap-2">
                <dt className="text-[var(--text-muted)]">Предмет:</dt>
                <dd className="font-semibold text-[var(--text)]">{book.subjectName}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-[var(--text-muted)]">Автори:</dt>
                <dd className="font-semibold text-[var(--text)]">
                  {book.authorNames.join(", ")}
                </dd>
              </div>
              {book.publisherName && (
                <div className="flex gap-2">
                  <dt className="text-[var(--text-muted)]">Видавництво:</dt>
                  <dd className="font-semibold text-[var(--text)]">{book.publisherName}</dd>
                </div>
              )}
              {sizeLabel && (
                <div className="flex gap-2">
                  <dt className="text-[var(--text-muted)]">Розмір PDF:</dt>
                  <dd className="font-mono font-semibold text-[var(--text)]">{sizeLabel}</dd>
                </div>
              )}
            </dl>

            {book.description && (
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {book.description}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href={`${basePath}/chytaty`}
                className="tap-target inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Читати онлайн</span>
              </Link>

              <Link
                href={`${basePath}/gdz`}
                className="tap-target inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
              >
                <CheckSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>ГДЗ {totalTasks > 0 ? `(${totalTasks})` : ""}</span>
              </Link>

              {book.hasPdf && (
                <a
                  href={`/api/books/${encodeURIComponent(book.slug)}/pdf?download=1`}
                  className="tap-target inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Завантажити PDF</span>
                </a>
              )}

              <FavoriteButton
                withLabel
                book={{
                  slug: book.slug,
                  urlSlug: book.urlSlug,
                  title: book.title,
                  subjectName: book.subjectName,
                  subjectSlug: book.subjectSlug,
                  subjectColor: book.subjectColor,
                  gradeNumber: primaryGrade,
                  authorNames: book.authorNames,
                  year: book.year,
                  type: book.type,
                  coverUrl: book.coverUrl,
                  gdzCount: book.gdzCount,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {totalTasks > 0 ? (
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-lg font-bold tracking-tight mb-4">Розділи ГДЗ</h2>
          <div className="space-y-4">
            {book.sections.map((section) => (
              <div key={section.id}>
                <h3 className="text-sm font-semibold text-[var(--text)] mb-2">
                  {section.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {section.tasks.map((task) => (
                    <Link
                      key={task.id}
                      href={`${basePath}/gdz/${task.slug}`}
                      className="tap-target inline-flex min-w-[52px] items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-sm font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {task.number}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="text-base font-bold">Розв&apos;язки (ГДЗ) до цього підручника</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Готові домашні завдання до цієї книги ще не додано — їх можна масово завантажити через
            адмін-панель, перетягнувши зображення завдань. Поки що доступний сам підручник у PDF.
          </p>
        </section>
      )}
    </div>
  );
}

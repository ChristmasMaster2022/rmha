import { BookOpen, CheckSquare } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { BookCover } from "@/components/public/book-cover";
import { BookVisitTracker } from "@/components/public/book-visit-tracker";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { DownloadPdfButton } from "@/components/public/download-pdf-button";
import { FavoriteButton } from "@/components/public/favorite-button";
import { JsonLd } from "@/components/public/json-ld";
import { ShareButton } from "@/components/public/share-button";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import { formatFileSize, getBookDetail } from "@/lib/catalog";
import { REAL_BOOKS_8 } from "@/lib/catalog-8-klas";

export const revalidate = 300;

export function generateStaticParams() {
  const params: { gradeSlug: string; subjectSlug: string; bookSlug: string }[] = [];
  for (const b of REAL_BOOKS_8) {
    for (const g of b.gradeNumbers) {
      params.push({
        gradeSlug: `${g}-klas`,
        subjectSlug: b.subjectSlug,
        bookSlug: b.urlSlug,
      });
    }
  }
  return params;
}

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
    alternates: { canonical: `/${gradeSlug}/${subjectSlug}/${book.urlSlug}` },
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
  if (bookSlug !== book.urlSlug) {
    permanentRedirect(`/${gradeSlug}/${subjectSlug}/${book.urlSlug}`);
  }

  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const basePath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const sizeLabel = formatFileSize(book.fileSizeBytes);
  const totalTasks =
    book.sections.reduce((acc, sec) => acc + sec.tasks.length, 0) +
    book.unsectionedTasks.length;

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://parahraf.vercel.app").replace(/\/+$/, "");

  return (
    <>
      <SubjectPageBackdrop subjectSlug={book.subjectSlug} color={book.subjectColor} />
      <div
        className="space-y-8 animate-m3-up"
        style={{ "--accent": book.subjectColor } as React.CSSProperties}
      >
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

      <section className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 sm:p-8 shadow-xs backdrop-blur-xs">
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
                className="tap-target m3-pill-btn inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-6 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Читати онлайн</span>
              </Link>

              <Link
                href={`${basePath}/gdz`}
                className="tap-target m3-pill-btn inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--m3-surface-container)] px-5 text-sm font-bold text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
              >
                <CheckSquare className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>{totalTasks > 0 ? `ГДЗ + підказки (${totalTasks})` : "ГДЗ"}</span>
              </Link>

              {book.hasPdf && book.pdfUrl && (
                <DownloadPdfButton
                  url={book.pdfUrl}
                  fileName={`${book.slug}.pdf`}
                  label="Завантажити PDF"
                />
              )}

              <ShareButton title={book.title} />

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
        <section className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 sm:p-6 backdrop-blur-xs">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold tracking-tight">Розділи ГДЗ ({totalTasks})</h2>
            <Link
              href={`${basePath}/gdz`}
              className="m3-pill-btn bg-[var(--m3-surface-container)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
            >
              Відкрити пошук по номерах →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {book.sections.slice(0, 8).map((section) => {
              const firstTask = section.tasks[0];
              return (
                <Link
                  key={section.id}
                  href={firstTask ? `${basePath}/gdz/${firstTask.slug}` : `${basePath}/gdz`}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm transition-colors hover:border-[var(--accent)] hover:bg-[var(--m3-surface-container)]"
                >
                  <span className="truncate font-semibold text-[var(--text)]">{section.title}</span>
                  <span className="shrink-0 rounded-full bg-[var(--m3-surface-container)] px-2.5 py-0.5 font-mono text-xs font-bold text-[var(--text-muted)]">
                    {section.tasks.length} завд.
                  </span>
                </Link>
              );
            })}
          </div>
          {book.sections.length > 8 && (
            <div className="mt-4 flex justify-center">
              <Link
                href={`${basePath}/gdz`}
                className="tap-target m3-pill-btn inline-flex items-center justify-center bg-[var(--m3-primary-container)] px-6 text-xs font-bold text-[var(--m3-on-primary-container)] hover:opacity-90"
              >
                Усі {book.sections.length} розділів ({totalTasks} завдань) →
              </Link>
            </div>
          )}
        </section>
      ) : (
        <section className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 sm:p-6 backdrop-blur-xs">
          <h2 className="text-base font-extrabold">Розв&apos;язки (ГДЗ) до цього підручника</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Скоро буде! Готові домашні завдання до цієї книги вже готуються, а сам підручник уже можна читати онлайн.
          </p>
        </section>
      )}
      </div>
    </>
  );
}

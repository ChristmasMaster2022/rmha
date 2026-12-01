import { Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { BookCard } from "@/components/public/book-card";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { CatalogFilters } from "@/components/public/catalog-filters";
import { JsonLd } from "@/components/public/json-ld";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import {
  getBooksByGradeAndSubject,
  getGradeBySlug,
  getSubjectBySlug,
} from "@/lib/catalog";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug } = await params;
  const [grade, subject] = await Promise.all([
    getGradeBySlug(gradeSlug),
    getSubjectBySlug(subjectSlug),
  ]);
  if (!grade || !subject) return { title: "Предмет не знайдено" };

  return {
    title: `${subject.name} ${grade.name} — підручники та ГДЗ`,
    description: `Список підручників, зошитів і розв'язків ГДЗ: ${subject.name} для ${grade.number} класу.`,
    alternates: { canonical: `/${grade.slug}/${subject.slug}` },
  };
}

export default async function SubjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string }>;
  searchParams: Promise<{
    type?: string;
    year?: string;
    author?: string;
    hasGdz?: string;
    sort?: string;
  }>;
}) {
  const { gradeSlug, subjectSlug } = await params;
  if (!/^\d{1,2}-klas$/.test(gradeSlug)) {
    notFound();
  }

  const [grade, subject, sp] = await Promise.all([
    getGradeBySlug(gradeSlug),
    getSubjectBySlug(subjectSlug),
    searchParams,
  ]);

  if (!grade || !subject) {
    notFound();
  }

  const parsedYear = sp.year ? Number.parseInt(sp.year, 10) : undefined;
  const typeFilter =
    sp.type === "TEXTBOOK" || sp.type === "WORKBOOK" ? sp.type : undefined;
  const sortFilter =
    sp.sort === "newest" || sp.sort === "title" || sp.sort === "popular"
      ? sp.sort
      : "newest";

  const hasFilters = Boolean(typeFilter || parsedYear || sp.author || sp.hasGdz === "1");

  const { books, availableYears, availableAuthors } =
    await getBooksByGradeAndSubject(grade.number, subject.slug, {
      type: typeFilter,
      year: Number.isFinite(parsedYear) ? parsedYear : undefined,
      author: sp.author || undefined,
      hasGdz: sp.hasGdz === "1",
      sort: sortFilter,
    });

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rmha-one.vercel.app").replace(/\/+$/, "");

  return (
    <>
      <SubjectPageBackdrop subjectSlug={subject.slug} color={subject.color} />
      <div className="space-y-6 animate-m3-up">
        <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Головна", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: grade.name, item: `${siteUrl}/${grade.slug}` },
            {
              "@type": "ListItem",
              position: 3,
              name: subject.name,
              item: `${siteUrl}/${grade.slug}/${subject.slug}`,
            },
          ],
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: grade.name, href: `/${grade.slug}` },
          { label: subject.name },
        ]}
      />

      <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/92 p-5 sm:p-7 shadow-xs backdrop-blur-xs">
        <SubjectPatternBackground subjectSlug={subject.slug} color={subject.color} />
        <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {subject.name} · {grade.name}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Доступно видань: {books.length}
            </p>
          </div>
          <Link
            href={`/${grade.slug}`}
            className="m3-pill-btn bg-[var(--m3-surface-container)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
          >
            ← Інші предмети {grade.number} класу
          </Link>
        </div>
      </div>

      {availableYears.length > 0 && (
        <Suspense fallback={null}>
          <CatalogFilters
            availableYears={availableYears}
            availableAuthors={availableAuthors}
            currentType={sp.type ?? ""}
            currentYear={sp.year ?? ""}
            currentAuthor={sp.author ?? ""}
            currentHasGdz={sp.hasGdz === "1"}
            currentSort={sortFilter}
          />
        </Suspense>
      )}

      {books.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {books.map((book) => (
            <BookCard key={book.slug} book={book} />
          ))}
        </div>
      ) : hasFilters ? (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 text-center">
          <h2 className="text-base font-bold">Книг за вибраними фільтрами не знайдено</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Спробуйте скинути фільтри, щоб побачити всі книги з предмету.
          </p>
          <Link
            href={`/${grade.slug}/${subject.slug}`}
            className="tap-target m3-pill-btn mt-4 inline-flex items-center bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            Скинути фільтри
          </Link>
        </div>
      ) : (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-8 sm:p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-xl font-extrabold">Скоро буде!</h2>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Підручники з предмету «{subject.name}» для {grade.number} класу скоро з&apos;являться у каталозі.
          </p>
          <Link
            href={`/${grade.slug}`}
            className="tap-target m3-pill-btn mt-5 inline-flex items-center bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            Інші предмети {grade.number} класу
          </Link>
        </div>
      )}
      </div>
    </>
  );
}

import { Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookCard } from "@/components/public/book-card";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { JsonLd } from "@/components/public/json-ld";
import { SubjectIcon } from "@/components/public/subject-icon";
import {
  getGradeBySlug,
  getSubjectsByGrade,
  searchCatalog,
} from "@/lib/catalog";

import { REAL_GRADES } from "@/lib/catalog-8-klas";

export const revalidate = 300;

export function generateStaticParams() {
  return REAL_GRADES.map((g) => ({ gradeSlug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug } = await params;
  const grade = await getGradeBySlug(gradeSlug);
  if (!grade) return { title: "Клас не знайдено" };

  return {
    title: `${grade.name} — підручники, робочі зошити та ГДЗ`,
    description: `Усі предмети та шкільні підручники для ${grade.number} класу на сайті Параграф.`,
    alternates: { canonical: `/${grade.slug}` },
  };
}

const AVAILABLE_GRADES = [5, 6, 7, 8, 9];

export default async function GradePage({
  params,
}: {
  params: Promise<{ gradeSlug: string }>;
}) {
  const { gradeSlug } = await params;
  if (!/^\d{1,2}-klas$/.test(gradeSlug)) {
    notFound();
  }

  const grade = await getGradeBySlug(gradeSlug);
  if (!grade) {
    notFound();
  }

  const [subjects, topBooks] = await Promise.all([
    getSubjectsByGrade(grade.number),
    searchCatalog({ grade: grade.number, limit: 12 }),
  ]);

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://parahraf.vercel.app").replace(/\/+$/, "");

  return (
    <div className="space-y-8 animate-m3-up">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Головна", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: grade.name, item: `${siteUrl}/${grade.slug}` },
          ],
        }}
      />
      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: grade.name },
        ]}
      />

      <div className="rounded-[28px] border border-[var(--border)] bg-[var(--m3-surface-container)] p-6">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {grade.name} — підручники та ГДЗ
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          {subjects.length > 0
            ? `Оберіть предмет (${subjects.length}) або відкрийте потрібну книгу нижче.`
            : "Скоро буде! Ми вже готуємо найновіші видання для цього класу."}
        </p>
      </div>

      {subjects.length > 0 ? (
        <>
          <section>
            <h2 className="mb-3 text-lg font-extrabold tracking-tight">Предмети</h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {subjects.map((subject) => (
                <Link
                  key={subject.slug}
                  href={`/${grade.slug}/${subject.slug}`}
                  className="tap-target m3-card flex items-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-3.5 hover:border-[var(--accent)]"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: subject.color }}
                  >
                    <SubjectIcon name={subject.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[var(--text)]">
                      {subject.name}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">
                      {subject.booksCount}{" "}
                      {subject.booksCount === 1
                        ? "книга"
                        : subject.booksCount < 5
                          ? "книги"
                          : "книг"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-3 text-lg font-extrabold tracking-tight">
              Книги {grade.number} класу ({topBooks.total})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {topBooks.books.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="rounded-[32px] border border-[var(--border)] bg-[var(--m3-surface-container-low)] p-8 sm:p-12 text-center shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]">
            <Clock className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight">Скоро буде!</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
            Підручники, робочі зошити та ГДЗ для {grade.number} класу вже проходять оптимізацію та скоро
            з&apos;являться в каталозі.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {AVAILABLE_GRADES.map((g) => (
              <Link
                key={g}
                href={`/${g}-klas`}
                className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)] hover:bg-[var(--m3-primary-container)] hover:text-[var(--m3-on-primary-container)]"
              >
                {g} клас
              </Link>
            ))}
            <Link
              href="/poshuk"
              className="tap-target m3-pill-btn inline-flex items-center bg-[var(--accent)] px-5 text-xs font-bold text-white hover:bg-[var(--accent-hover)]"
            >
              Перейти до пошуку
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

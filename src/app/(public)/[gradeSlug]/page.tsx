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

export const revalidate = 300;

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
    description: `Усі предмети та шкільні підручники для ${grade.number} класу на сайті RMHA.`,
    alternates: { canonical: `/${grade.slug}` },
  };
}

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

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rmha-one.vercel.app").replace(/\/+$/, "");

  return (
    <div className="space-y-8">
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

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {grade.name} — підручники та ГДЗ
        </h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          {subjects.length > 0
            ? `Оберіть предмет (${subjects.length}) або відкрийте потрібну книгу нижче.`
            : "Матеріали для цього класу ще готуються до публікації."}
        </p>
      </div>

      {subjects.length > 0 ? (
        <>
          <section>
            <h2 className="mb-3 text-lg font-bold tracking-tight">Предмети</h2>
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {subjects.map((subject) => (
                <Link
                  key={subject.slug}
                  href={`/${grade.slug}/${subject.slug}`}
                  className="tap-target flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 transition-colors hover:border-[var(--accent)]"
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: subject.color }}
                  >
                    <SubjectIcon name={subject.icon} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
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
            <h2 className="mb-3 text-lg font-bold tracking-tight">
              Книги {grade.number} класу ({topBooks.total})
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {topBooks.books.map((book) => (
                <BookCard key={book.slug} book={book} />
              ))}
            </div>
          </section>
        </>
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="text-lg font-bold">Книги для {grade.name} ще не додані</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Матеріали для цього класу ще готуються до публікації.
          </p>
          <Link
            href="/poshuk"
            className="tap-target mt-5 inline-flex items-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Перейти до пошуку
          </Link>
        </div>
      )}
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { JsonLd } from "@/components/public/json-ld";
import { SubjectBooksExplorer } from "@/components/public/subject-books-explorer";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import {
  getBooksByGradeAndSubject,
  getGradeBySlug,
  getSubjectBySlug,
} from "@/lib/catalog";
import { REAL_BOOKS_8 } from "@/lib/catalog-8-klas";

export const revalidate = 300;

export function generateStaticParams() {
  const seen = new Set<string>();
  const params: { gradeSlug: string; subjectSlug: string }[] = [];
  for (const b of REAL_BOOKS_8) {
    for (const g of b.gradeNumbers) {
      const key = `${g}:${b.subjectSlug}`;
      if (!seen.has(key)) {
        seen.add(key);
        params.push({ gradeSlug: `${g}-klas`, subjectSlug: b.subjectSlug });
      }
    }
  }
  return params;
}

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
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string }>;
}) {
  const { gradeSlug, subjectSlug } = await params;
  if (!/^\d{1,2}-klas$/.test(gradeSlug)) {
    notFound();
  }

  const [grade, subject] = await Promise.all([
    getGradeBySlug(gradeSlug),
    getSubjectBySlug(subjectSlug),
  ]);

  if (!grade || !subject) {
    notFound();
  }

  const { books, availableYears, availableAuthors } =
    await getBooksByGradeAndSubject(grade.number, subject.slug, { sort: "newest" });

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://parahraf.vercel.app").replace(/\/+$/, "");

  return (
    <>
      <SubjectPageBackdrop subjectSlug={subject.slug} color={subject.color} />
      <div
        className="space-y-6 animate-m3-up"
        style={{ "--accent": subject.color } as React.CSSProperties}
      >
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

        <SubjectBooksExplorer
          books={books}
          availableYears={availableYears}
          availableAuthors={availableAuthors}
          gradeSlug={grade.slug}
          gradeNumber={grade.number}
          subjectName={subject.name}
        />
      </div>
    </>
  );
}

import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { GdzGrid } from "@/components/public/gdz-grid";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import { getBookDetail } from "@/lib/catalog";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) return { title: "ГДЗ" };
  return {
    title: `ГДЗ ${book.title}`,
    description: `Готові домашні завдання до підручника ${book.title}: швидкий перехід до потрібної вправи.`,
    alternates: { canonical: `/${gradeSlug}/${subjectSlug}/${book.urlSlug}/gdz` },
  };
}

export default async function BookGdzIndexPage({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}) {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) notFound();
  if (bookSlug !== book.urlSlug) {
    permanentRedirect(`/${gradeSlug}/${subjectSlug}/${book.urlSlug}/gdz`);
  }

  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const bookPath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const totalTasks =
    book.sections.reduce((acc, s) => acc + s.tasks.length, 0) +
    book.unsectionedTasks.length;

  return (
    <>
      <SubjectPageBackdrop subjectSlug={book.subjectSlug} color={book.subjectColor} />
      <div
        className="space-y-6 animate-m3-up"
        style={{ "--accent": book.subjectColor } as React.CSSProperties}
      >
        <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ?? book.title, href: bookPath },
          { label: "ГДЗ" },
        ]}
      />

      <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 sm:p-6 shadow-xs backdrop-blur-xs">
        <SubjectPatternBackground subjectSlug={book.subjectSlug} color={book.subjectColor} subtle />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">ГДЗ · {book.title}</h1>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              {totalTasks > 0
                ? `Доступно розв'язків: ${totalTasks}`
                : "Скоро буде! Розв'язки до цієї книги ще готуються"}
            </p>
          </div>
          <Link
            href={bookPath}
            className="tap-target m3-pill-btn inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-bold hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            На сторінку книги
          </Link>
        </div>
      </div>

      {totalTasks > 0 ? (
        <GdzGrid
          basePath={bookPath}
          sections={book.sections}
          unsectionedTasks={book.unsectionedTasks}
        />
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="text-base font-bold">Для цієї книги ще немає завантажених ГДЗ</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Розв&apos;язки для цієї книги з&apos;являться найближчим часом.
            Поки що ти можеш читати сам підручник онлайн.
          </p>
          <Link
            href={`${bookPath}/chytaty`}
            className="tap-target mt-4 inline-flex items-center rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            Читати підручник онлайн
          </Link>
        </div>
      )}
      </div>
    </>
  );
}

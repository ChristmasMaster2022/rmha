import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { getBookDetail } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) return { title: "ГДЗ" };
  return { title: `ГДЗ ${book.title}` };
}

export default async function BookGdzIndexPage({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}) {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) notFound();

  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const bookPath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const totalTasks =
    book.sections.reduce((acc, s) => acc + s.tasks.length, 0) +
    book.unsectionedTasks.length;

  return (
    <div className="space-y-6">
      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ?? book.title, href: bookPath },
          { label: "ГДЗ" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">ГДЗ · {book.title}</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {totalTasks > 0
              ? `Доступно завдань: ${totalTasks}`
              : "Розв'язки до цього підручника ще наповнюються"}
          </p>
        </div>
        <Link
          href={bookPath}
          className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          На сторінку книги
        </Link>
      </div>

      {totalTasks === 0 && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="text-base font-bold">Для цієї книги ще немає ГДЗ</h2>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Повноцінна сітка вправ, швидкий перехід до номера, pinch-zoom та завантаження розв&apos;язків
            через адмінку будуть додані на наступному етапі.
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
  );
}

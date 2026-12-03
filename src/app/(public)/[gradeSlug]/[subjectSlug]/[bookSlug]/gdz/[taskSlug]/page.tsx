import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { GdzTaskViewer } from "@/components/public/gdz-task-viewer";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { SubjectPatternBackground } from "@/components/public/subject-pattern-bg";
import { getBookGdzTask } from "@/lib/catalog";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    gradeSlug: string;
    subjectSlug: string;
    bookSlug: string;
    taskSlug: string;
  }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug, bookSlug, taskSlug } = await params;
  const data = await getBookGdzTask(gradeSlug, subjectSlug, bookSlug, taskSlug);
  if (!data) return { title: "Завдання не знайдено" };

  const primaryGrade = data.book.gradeNumbers[0] ?? 8;
  const author = data.book.authorNames[0] ?? "";
  return {
    title: `ГДЗ ${data.book.subjectName} ${primaryGrade} клас ${author} ${data.book.year} — завдання ${data.task.number}`,
    description: `Готове домашнє завдання №${data.task.number} до підручника ${data.book.title}.`,
    alternates: {
      canonical: `/${gradeSlug}/${subjectSlug}/${data.book.urlSlug}/gdz/${data.task.slug}`,
    },
  };
}

export default async function BookGdzTaskPage({
  params,
}: {
  params: Promise<{
    gradeSlug: string;
    subjectSlug: string;
    bookSlug: string;
    taskSlug: string;
  }>;
}) {
  const { gradeSlug, subjectSlug, bookSlug, taskSlug } = await params;
  const data = await getBookGdzTask(gradeSlug, subjectSlug, bookSlug, taskSlug);
  if (!data) notFound();
  if (bookSlug !== data.book.urlSlug) {
    permanentRedirect(`/${gradeSlug}/${subjectSlug}/${data.book.urlSlug}/gdz/${data.task.slug}`);
  }

  const { book, task, prevTask, nextTask } = data;
  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const bookPath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;

  return (
    <>
      <SubjectPageBackdrop subjectSlug={book.subjectSlug} color={book.subjectColor} />
      <div
        className="space-y-5 animate-m3-up"
        style={{ "--accent": book.subjectColor } as React.CSSProperties}
      >
        <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ?? book.title, href: bookPath },
          { label: "ГДЗ", href: `${bookPath}/gdz` },
          { label: `№${task.number}` },
        ]}
      />

      <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 shadow-xs backdrop-blur-xs">
        <SubjectPatternBackground subjectSlug={book.subjectSlug} color={book.subjectColor} subtle />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {book.subjectName} · {primaryGrade} клас
          </p>
          <h1 className="mt-1 text-xl sm:text-2xl font-bold tracking-tight">
            Завдання <span className="font-mono text-[var(--accent)]">№{task.number}</span>
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)]">
            {book.title}
            {task.sectionTitle ? ` · ${task.sectionTitle}` : ""}
          </p>
        </div>
      </div>

      <GdzTaskViewer
        book={{
          slug: book.slug,
          urlSlug: book.urlSlug,
          title: book.title,
          gradeNumber: primaryGrade,
          subjectSlug: book.subjectSlug,
        }}
        basePath={bookPath}
        task={task}
        prevTask={prevTask}
        nextTask={nextTask}
      />
      </div>
    </>
  );
}

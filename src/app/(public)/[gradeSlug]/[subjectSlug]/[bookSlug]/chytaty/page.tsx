import { ArrowLeft, Download } from "lucide-react";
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
  if (!book) return { title: "Читалка" };
  return { title: `Читати ${book.title}` };
}

export default async function ReadBookPlaceholderPage({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}) {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) notFound();

  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const bookPath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const pdfSrc = `/api/books/${encodeURIComponent(book.slug)}/pdf`;

  return (
    <div className="space-y-4">
      <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ?? book.title, href: bookPath },
          { label: "Читати" },
        ]}
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold">{book.title}</h1>
          <p className="text-xs text-[var(--text-muted)]">
            Режим швидкого перегляду PDF (посторінкова мобільна читалка з зумом буде підключена на Етапі 3).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href={bookPath}
            className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] px-3.5 text-xs font-semibold hover:border-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            До книги
          </Link>
          <a
            href={`${pdfSrc}?download=1`}
            className="tap-target inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Скачати PDF
          </a>
        </div>
      </div>

      {book.hasLocalPdf || (book.pdfUrl && /^https?:\/\//i.test(book.pdfUrl)) ? (
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <iframe
            src={pdfSrc}
            title={book.title}
            className="h-[75vh] w-full"
          />
        </div>
      ) : (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm text-[var(--text-muted)]">
            PDF-файл цієї книги ще не завантажено у хмарне сховище.
          </p>
        </div>
      )}
    </div>
  );
}

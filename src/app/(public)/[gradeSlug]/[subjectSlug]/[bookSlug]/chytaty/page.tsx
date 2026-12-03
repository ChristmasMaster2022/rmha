import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BookReader } from "@/components/public/book-reader";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { SubjectPageBackdrop } from "@/components/public/subject-page-backdrop";
import { getBookReaderData } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
}): Promise<Metadata> {
  const { gradeSlug, subjectSlug, bookSlug } = await params;
  const data = await getBookReaderData(gradeSlug, subjectSlug, bookSlug);
  if (!data) return { title: "Читалка" };
  return {
    title: `Читати ${data.book.title}`,
    description: `Онлайн-читалка підручника ${data.book.title}: посторінковий перегляд, зум та збереження позиції.`,
    alternates: { canonical: `/${gradeSlug}/${subjectSlug}/${data.book.urlSlug}/chytaty` },
  };
}

export default async function ReadBookPage({
  params,
  searchParams,
}: {
  params: Promise<{ gradeSlug: string; subjectSlug: string; bookSlug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const [{ gradeSlug, subjectSlug, bookSlug }, sp] = await Promise.all([
    params,
    searchParams,
  ]);

  const data = await getBookReaderData(gradeSlug, subjectSlug, bookSlug);
  if (!data) notFound();
  if (bookSlug !== data.book.urlSlug) {
    permanentRedirect(`/${gradeSlug}/${subjectSlug}/${data.book.urlSlug}/chytaty`);
  }

  const { book, pages, pdfApiUrl, hasLocalPdf } = data;
  const primaryGrade = book.gradeNumbers[0] ?? 8;
  const bookPath = `/${gradeSlug}/${subjectSlug}/${book.urlSlug}`;
  const parsedPage = sp.page ? Number.parseInt(sp.page, 10) : undefined;
  const hasExternalPdf = Boolean(book.pdfUrl && /^https?:\/\//i.test(book.pdfUrl));

  return (
    <>
      <SubjectPageBackdrop subjectSlug={book.subjectSlug} color={book.subjectColor} />
      <div
        className="space-y-4 animate-m3-up"
        style={{ "--accent": book.subjectColor } as React.CSSProperties}
      >
        <Breadcrumbs
        items={[
          { label: "Головна", href: "/" },
          { label: `${primaryGrade} клас`, href: `/${primaryGrade}-klas` },
          { label: book.subjectName, href: `/${primaryGrade}-klas/${book.subjectSlug}` },
          { label: book.authorNames[0] ?? book.title, href: bookPath },
          { label: "Читати" },
        ]}
      />

      <BookReader
        bookSlug={book.slug}
        bookTitle={book.title}
        bookPath={bookPath}
        gdzPath={`${bookPath}/gdz`}
        gdzCount={book.gdzCount}
        pdfApiUrl={hasExternalPdf && book.pdfUrl ? book.pdfUrl : pdfApiUrl}
        hasPdfSource={hasLocalPdf || hasExternalPdf}
        pages={pages}
        initialPageParam={Number.isFinite(parsedPage) ? parsedPage : undefined}
      />
      </div>
    </>
  );
}

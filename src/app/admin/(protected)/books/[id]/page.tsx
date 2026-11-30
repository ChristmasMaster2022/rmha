import { notFound } from "next/navigation";
import { BookForm } from "@/components/admin/book-form";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [book, grades, subjects, authors, publishers] = await Promise.all([
    prisma.book.findUnique({
      where: { id },
      include: {
        subject: { select: { slug: true } },
        grades: { include: { grade: { select: { number: true } } } },
        authors: { select: { authorId: true } },
      },
    }),
    prisma.grade.findMany({ orderBy: { number: "asc" }, select: { id: true, name: true, number: true } }),
    prisma.subject.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
    prisma.author.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.publisher.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  if (!book) notFound();

  return (
    <BookForm
      initial={{
        id: book.id,
        title: book.title,
        slug: book.slug,
        type: book.type,
        year: book.year,
        part: book.part ?? "",
        description: book.description ?? "",
        status: book.status,
        subjectId: book.subjectId,
        publisherId: book.publisherId ?? "",
        gradeIds: book.grades.map((g) => g.gradeId),
        authorIds: book.authors.map((a) => a.authorId),
        coverUrl: book.coverUrl ?? "",
        coverThumbUrl: book.coverThumbUrl ?? "",
        pdfUrl: book.pdfUrl ?? "",
        pdfPagesCount: book.pdfPagesCount,
        pdfStatus: book.pdfStatus,
        subjectSlug: book.subject.slug,
        primaryGradeNumber: book.grades[0]?.grade.number,
      }}
      grades={grades}
      subjects={subjects}
      authors={authors}
      publishers={publishers}
    />
  );
}

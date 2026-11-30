import { BookForm } from "@/components/admin/book-form";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewBookPage() {
  const [grades, subjects, authors, publishers] = await Promise.all([
    prisma.grade.findMany({ orderBy: { number: "asc" }, select: { id: true, name: true, number: true } }),
    prisma.subject.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
    prisma.author.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.publisher.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);

  return (
    <BookForm
      grades={grades}
      subjects={subjects}
      authors={authors}
      publishers={publishers}
    />
  );
}

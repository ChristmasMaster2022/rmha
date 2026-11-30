import { BooksTable } from "@/components/admin/books-table";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminBooksPage() {
  const [grades, subjects] = await Promise.all([
    prisma.grade.findMany({ orderBy: { number: "asc" }, select: { id: true, number: true, name: true } }),
    prisma.subject.findMany({ orderBy: { sortOrder: "asc" }, select: { id: true, name: true } }),
  ]);

  return <BooksTable grades={grades} subjects={subjects} />;
}

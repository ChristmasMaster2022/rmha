import { notFound } from "next/navigation";
import { GdzManager } from "@/components/admin/gdz-manager";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminBookGdzPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await prisma.book.findUnique({
    where: { id },
    select: { id: true, title: true },
  });
  if (!book) notFound();

  return <GdzManager bookId={book.id} bookTitle={book.title} />;
}

import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { invalidateCatalogCache } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { slugifyUk } from "@/lib/translit";

const updateBookSchema = z.object({
  title: z.string().trim().min(2).max(250).optional(),
  slug: z.string().trim().min(1).max(250).optional(),
  type: z.enum(["TEXTBOOK", "WORKBOOK"]).optional(),
  year: z.coerce.number().int().min(1990).max(2100).optional(),
  part: z.string().trim().max(100).optional().nullable(),
  description: z.string().trim().max(4000).optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN"]).optional(),
  subjectId: z.string().min(1).optional(),
  publisherId: z.string().optional().nullable(),
  gradeIds: z.array(z.string()).min(1).optional(),
  authorIds: z.array(z.string()).optional(),
  coverUrl: z.string().optional().nullable(),
  coverThumbUrl: z.string().optional().nullable(),
  pdfUrl: z.string().optional().nullable(),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id } = await context.params;
  const item = await prisma.book.findUnique({
    where: { id },
    include: {
      subject: true,
      publisher: true,
      grades: { include: { grade: true } },
      authors: { include: { author: true }, orderBy: { sortOrder: "asc" } },
      _count: { select: { pages: true, tasks: true, sections: true } },
    },
  });

  if (!item) {
    return NextResponse.json({ error: "Книгу не знайдено" }, { status: 404 });
  }

  return NextResponse.json({ item });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id } = await context.params;
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректний JSON" }, { status: 400 });
  }

  const parsed = updateBookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Помилка валідації" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const nextSlug = data.slug ? slugifyUk(data.slug) : undefined;
  if (nextSlug) {
    const conflict = await prisma.book.findFirst({
      where: { slug: nextSlug, id: { not: id } },
      select: { id: true },
    });
    if (conflict) {
      return NextResponse.json({ error: "Такий slug уже використовується" }, { status: 409 });
    }
  }

  const updated = await prisma.$transaction(async (tx) => {
    if (data.gradeIds) {
      await tx.bookGrade.deleteMany({ where: { bookId: id } });
      await tx.bookGrade.createMany({
        data: data.gradeIds.map((gradeId) => ({ bookId: id, gradeId })),
      });
    }
    if (data.authorIds) {
      await tx.bookAuthor.deleteMany({ where: { bookId: id } });
      await tx.bookAuthor.createMany({
        data: data.authorIds.map((authorId, idx) => ({ bookId: id, authorId, sortOrder: idx })),
      });
    }

    return tx.book.update({
      where: { id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(nextSlug !== undefined ? { slug: nextSlug } : {}),
        ...(data.type !== undefined ? { type: data.type } : {}),
        ...(data.year !== undefined ? { year: data.year } : {}),
        ...(data.part !== undefined ? { part: data.part || null } : {}),
        ...(data.description !== undefined ? { description: data.description || null } : {}),
        ...(data.status !== undefined ? { status: data.status } : {}),
        ...(data.subjectId !== undefined ? { subjectId: data.subjectId } : {}),
        ...(data.publisherId !== undefined ? { publisherId: data.publisherId || null } : {}),
        ...(data.coverUrl !== undefined ? { coverUrl: data.coverUrl || null } : {}),
        ...(data.coverThumbUrl !== undefined
          ? { coverThumbUrl: data.coverThumbUrl || null }
          : {}),
        ...(data.pdfUrl !== undefined ? { pdfUrl: data.pdfUrl || null } : {}),
      },
    });
  });

  invalidateCatalogCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ item: updated });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id } = await context.params;
  await prisma.book.delete({ where: { id } });
  invalidateCatalogCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

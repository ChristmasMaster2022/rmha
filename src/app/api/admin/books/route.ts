import { BookStatus, BookType, Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { invalidateCatalogCache } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { slugifyUk } from "@/lib/translit";

const createBookSchema = z.object({
  title: z.string().trim().min(2, "Вкажіть назву книги").max(250),
  slug: z.string().trim().max(250).optional(),
  type: z.enum(["TEXTBOOK", "WORKBOOK"]).default("TEXTBOOK"),
  year: z.coerce.number().int().min(1990).max(2100),
  part: z.string().trim().max(100).optional().nullable(),
  description: z.string().trim().max(4000).optional().nullable(),
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN"]).default("DRAFT"),
  subjectId: z.string().min(1, "Оберіть предмет"),
  publisherId: z.string().optional().nullable(),
  gradeIds: z.array(z.string()).min(1, "Оберіть хоча б один клас"),
  authorIds: z.array(z.string()).default([]),
  coverUrl: z.string().optional().nullable(),
  coverThumbUrl: z.string().optional().nullable(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();
  const status = searchParams.get("status") as BookStatus | null;
  const type = searchParams.get("type") as BookType | null;
  const subjectId = searchParams.get("subjectId") ?? "";
  const gradeId = searchParams.get("gradeId") ?? "";
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const pageSize = Math.min(50, Math.max(10, Number.parseInt(searchParams.get("pageSize") ?? "20", 10) || 20));

  const where: Prisma.BookWhereInput = {};
  if (q) {
    where.OR = [
      { title: { contains: q, mode: "insensitive" } },
      { slug: { contains: q, mode: "insensitive" } },
      { authors: { some: { author: { name: { contains: q, mode: "insensitive" } } } } },
    ];
  }
  if (status && ["DRAFT", "PUBLISHED", "HIDDEN"].includes(status)) {
    where.status = status;
  }
  if (type && ["TEXTBOOK", "WORKBOOK"].includes(type)) {
    where.type = type;
  }
  if (subjectId) {
    where.subjectId = subjectId;
  }
  if (gradeId) {
    where.grades = { some: { gradeId } };
  }

  const [total, items] = await Promise.all([
    prisma.book.count({ where }),
    prisma.book.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: [{ updatedAt: "desc" }],
      include: {
        subject: { select: { id: true, name: true, slug: true, color: true } },
        publisher: { select: { id: true, name: true } },
        grades: { include: { grade: { select: { id: true, number: true, slug: true, name: true } } } },
        authors: {
          include: { author: { select: { id: true, name: true } } },
          orderBy: { sortOrder: "asc" },
        },
        _count: { select: { tasks: true, pages: true } },
      },
    }),
  ]);

  return NextResponse.json({
    items,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  });
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректний JSON" }, { status: 400 });
  }

  const parsed = createBookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Помилка валідації" },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const baseSlug = slugifyUk(data.slug || `${data.title}-${data.year}`) || `book-${Date.now()}`;
  let uniqueSlug = baseSlug;
  let counter = 2;
  while (await prisma.book.findUnique({ where: { slug: uniqueSlug }, select: { id: true } })) {
    uniqueSlug = `${baseSlug}-${counter}`;
    counter += 1;
  }

  const created = await prisma.book.create({
    data: {
      title: data.title,
      slug: uniqueSlug,
      type: data.type,
      year: data.year,
      part: data.part || null,
      description: data.description || null,
      status: data.status,
      subjectId: data.subjectId,
      publisherId: data.publisherId || null,
      coverUrl: data.coverUrl || null,
      coverThumbUrl: data.coverThumbUrl || null,
      grades: {
        create: data.gradeIds.map((gradeId) => ({ gradeId })),
      },
      authors: {
        create: data.authorIds.map((authorId, idx) => ({ authorId, sortOrder: idx })),
      },
    },
  });

  invalidateCatalogCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ item: created }, { status: 201 });
}

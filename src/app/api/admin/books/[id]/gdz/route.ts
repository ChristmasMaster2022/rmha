import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { invalidateCatalogCache } from "@/lib/catalog";
import { prisma } from "@/lib/db";
import { slugifyTaskNumber } from "@/lib/translit";

const createTasksSchema = z.object({
  sectionTitle: z.string().trim().max(200).optional().nullable(),
  tasks: z
    .array(
      z.object({
        number: z.string().trim().min(1).max(60),
        sectionId: z.string().optional().nullable(),
        bookPage: z.coerce.number().int().positive().optional().nullable(),
        textMarkdown: z.string().max(15000).optional().nullable(),
        hintMarkdown: z.string().max(5000).optional().nullable(),
        videoUrl: z.string().url().max(500).optional().nullable().or(z.literal("")),
        images: z
          .array(
            z.object({
              imageUrl: z.string().min(1),
              thumbUrl: z.string().optional().nullable(),
              width: z.number().int().optional().nullable(),
              height: z.number().int().optional().nullable(),
            })
          )
          .default([]),
      })
    )
    .min(1),
});

const patchTaskSchema = z.object({
  action: z.enum(["update", "reorder", "create_section", "delete_section"]).default("update"),
  taskId: z.string().optional(),
  number: z.string().trim().min(1).max(60).optional(),
  sectionId: z.string().optional().nullable(),
  bookPage: z.coerce.number().int().positive().optional().nullable(),
  textMarkdown: z.string().max(15000).optional().nullable(),
  hintMarkdown: z.string().max(5000).optional().nullable(),
  videoUrl: z.string().url().max(500).optional().nullable().or(z.literal("")),
  orderedTaskIds: z.array(z.string()).optional(),
  sectionTitle: z.string().trim().min(1).max(200).optional(),
});

const deleteTasksSchema = z.object({
  taskIds: z.array(z.string().min(1)).min(1),
});

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id: bookId } = await context.params;
  const [book, sections, tasks] = await Promise.all([
    prisma.book.findUnique({
      where: { id: bookId },
      select: { id: true, title: true, slug: true },
    }),
    prisma.gdzSection.findMany({
      where: { bookId },
      orderBy: { sortOrder: "asc" },
    }),
    prisma.gdzTask.findMany({
      where: { bookId },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: {
        section: { select: { id: true, title: true } },
        images: { orderBy: { sortOrder: "asc" } },
      },
    }),
  ]);

  if (!book) {
    return NextResponse.json({ error: "Книгу не знайдено" }, { status: 404 });
  }

  return NextResponse.json({ book, sections, tasks });
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id: bookId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = createTasksSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Некоректні дані завдань" },
      { status: 400 }
    );
  }

  const { sectionTitle, tasks } = parsed.data;
  let defaultSectionId: string | null = null;
  if (sectionTitle && sectionTitle.trim().length > 0) {
    const existingSection = await prisma.gdzSection.findFirst({
      where: { bookId, title: sectionTitle.trim() },
    });
    if (existingSection) {
      defaultSectionId = existingSection.id;
    } else {
      const secCount = await prisma.gdzSection.count({ where: { bookId } });
      const createdSec = await prisma.gdzSection.create({
        data: { bookId, title: sectionTitle.trim(), sortOrder: secCount },
      });
      defaultSectionId = createdSec.id;
    }
  }

  const existingCount = await prisma.gdzTask.count({ where: { bookId } });
  const createdItems = [];

  for (let i = 0; i < tasks.length; i += 1) {
    const t = tasks[i];
    const baseSlug = slugifyTaskNumber(t.number);
    let uniqueSlug = baseSlug;
    let suffix = 2;
    while (
      await prisma.gdzTask.findUnique({
        where: { bookId_slug: { bookId, slug: uniqueSlug } },
        select: { id: true },
      })
    ) {
      uniqueSlug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }

    const created = await prisma.gdzTask.create({
      data: {
        bookId,
        sectionId: t.sectionId !== undefined ? t.sectionId : defaultSectionId,
        number: t.number,
        slug: uniqueSlug,
        bookPage: t.bookPage ?? null,
        textMarkdown: t.textMarkdown ?? null,
        hintMarkdown: t.hintMarkdown ?? null,
        videoUrl: t.videoUrl || null,
        sortOrder: existingCount + i,
        images: {
          create: t.images.map((img, idx) => ({
            imageUrl: img.imageUrl,
            thumbUrl: img.thumbUrl ?? null,
            width: img.width ?? null,
            height: img.height ?? null,
            sortOrder: idx,
          })),
        },
      },
      include: { images: true, section: true },
    });
    createdItems.push(created);
  }

  invalidateCatalogCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ items: createdItems }, { status: 201 });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id: bookId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = patchTaskSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректні дані" }, { status: 400 });
  }

  const data = parsed.data;

  if (data.action === "create_section" && data.sectionTitle) {
    const count = await prisma.gdzSection.count({ where: { bookId } });
    const section = await prisma.gdzSection.create({
      data: { bookId, title: data.sectionTitle, sortOrder: count },
    });
    return NextResponse.json({ section }, { status: 201 });
  }

  if (data.action === "delete_section" && data.sectionId) {
    await prisma.gdzSection.delete({ where: { id: data.sectionId } });
    return NextResponse.json({ ok: true });
  }

  if (data.action === "reorder" && data.orderedTaskIds) {
    await prisma.$transaction(
      data.orderedTaskIds.map((id, idx) =>
        prisma.gdzTask.update({
          where: { id },
          data: { sortOrder: idx },
        })
      )
    );
    return NextResponse.json({ ok: true });
  }

  if (!data.taskId) {
    return NextResponse.json({ error: "taskId обов'язковий" }, { status: 400 });
  }

  let nextSlug: string | undefined;
  if (data.number) {
    const baseSlug = slugifyTaskNumber(data.number);
    nextSlug = baseSlug;
    let suffix = 2;
    while (
      await prisma.gdzTask.findFirst({
        where: { bookId, slug: nextSlug, id: { not: data.taskId } },
        select: { id: true },
      })
    ) {
      nextSlug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }
  }

  const updated = await prisma.gdzTask.update({
    where: { id: data.taskId },
    data: {
      ...(data.number !== undefined ? { number: data.number } : {}),
      ...(nextSlug !== undefined ? { slug: nextSlug } : {}),
      ...(data.sectionId !== undefined ? { sectionId: data.sectionId || null } : {}),
      ...(data.bookPage !== undefined ? { bookPage: data.bookPage } : {}),
      ...(data.textMarkdown !== undefined ? { textMarkdown: data.textMarkdown } : {}),
      ...(data.hintMarkdown !== undefined ? { hintMarkdown: data.hintMarkdown } : {}),
      ...(data.videoUrl !== undefined ? { videoUrl: data.videoUrl || null } : {}),
    },
    include: { images: true, section: true },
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
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id: bookId } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = deleteTasksSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Вкажіть taskIds" }, { status: 400 });
  }

  await prisma.gdzTask.deleteMany({
    where: {
      bookId,
      id: { in: parsed.data.taskIds },
    },
  });

  invalidateCatalogCache();
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

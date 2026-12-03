import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";
import { slugifyUk } from "@/lib/translit";

const createSchema = z.object({
  kind: z.enum(["subject", "author", "publisher"]),
  name: z.string().trim().min(2, "Вкажіть назву").max(160),
  color: z.string().trim().max(20).optional(),
  icon: z.string().trim().max(40).optional(),
});

const deleteSchema = z.object({
  kind: z.enum(["subject", "author", "publisher"]),
  id: z.string().min(1),
});

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const [grades, subjects, authors, publishers] = await Promise.all([
    prisma.grade.findMany({ orderBy: { number: "asc" } }),
    prisma.subject.findMany({
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      include: { _count: { select: { books: true } } },
    }),
    prisma.author.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { books: true } } },
    }),
    prisma.publisher.findMany({
      orderBy: { name: "asc" },
      include: { _count: { select: { books: true } } },
    }),
  ]);

  return NextResponse.json({ grades, subjects, authors, publishers });
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Некоректні дані" },
      { status: 400 }
    );
  }

  const { kind, name, color, icon } = parsed.data;
  const slug = slugifyUk(name) || `item-${Date.now()}`;

  if (kind === "subject") {
    const created = await prisma.subject.create({
      data: {
        name,
        slug,
        color: color || "#1E40AF",
        icon: icon || "BookOpen",
      },
    });
    return NextResponse.json({ item: created }, { status: 201 });
  }

  if (kind === "author") {
    const created = await prisma.author.create({
      data: { name, slug },
    });
    return NextResponse.json({ item: created }, { status: 201 });
  }

  const created = await prisma.publisher.create({
    data: { name, slug },
  });
  return NextResponse.json({ item: created }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректні дані" }, { status: 400 });
  }

  try {
    if (parsed.data.kind === "subject") {
      await prisma.subject.delete({ where: { id: parsed.data.id } });
    } else if (parsed.data.kind === "author") {
      await prisma.author.delete({ where: { id: parsed.data.id } });
    } else {
      await prisma.publisher.delete({ where: { id: parsed.data.id } });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Неможливо видалити запис, бо він прив'язаний до існуючих книг" },
      { status: 409 }
    );
  }
}

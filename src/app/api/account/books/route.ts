import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { getUserSession } from "@/lib/auth/user-session";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const bookSchema = z.object({
  bookSlug: z.string().trim().min(1).max(250),
});

const syncSchema = z.object({
  bookSlugs: z.array(z.string().trim().min(1).max(250)).max(100),
});

export async function PUT(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const session = await getUserSession();
  if (!session) {
    return NextResponse.json({ error: "Потрібно увійти в акаунт" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "База даних не підключена" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = syncSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректний список книг" }, { status: 400 });
  }

  if (parsed.data.bookSlugs.length > 0) {
    await withDbTimeout(
      prisma.userBook.createMany({
        data: parsed.data.bookSlugs.map((bookSlug) => ({ userId: session.sub, bookSlug })),
        skipDuplicates: true,
      }),
      2000
    );
  }

  const rows = await withDbTimeout(
    prisma.userBook.findMany({
      where: { userId: session.sub },
      select: { bookSlug: true },
    }),
    1500
  );
  return NextResponse.json({ ok: true, bookSlugs: rows.map((r) => r.bookSlug) });
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const session = await getUserSession();
  if (!session) {
    return NextResponse.json({ error: "Потрібно увійти в акаунт" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "База даних не підключена" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректний bookSlug" }, { status: 400 });
  }

  await withDbTimeout(
    prisma.userBook.upsert({
      where: { userId_bookSlug: { userId: session.sub, bookSlug: parsed.data.bookSlug } },
      update: {},
      create: { userId: session.sub, bookSlug: parsed.data.bookSlug },
    }),
    1500
  );

  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const session = await getUserSession();
  if (!session) {
    return NextResponse.json({ error: "Потрібно увійти в акаунт" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "База даних не підключена" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = bookSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректний bookSlug" }, { status: 400 });
  }

  await withDbTimeout(
    prisma.userBook.deleteMany({
      where: { userId: session.sub, bookSlug: parsed.data.bookSlug },
    }),
    1500
  );

  return NextResponse.json({ ok: true });
}

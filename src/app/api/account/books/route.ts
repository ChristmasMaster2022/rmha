import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getUserSession } from "@/lib/auth/user-session";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const bookSchema = z.object({
  bookSlug: z.string().trim().min(1).max(250),
});

export async function POST(request: NextRequest) {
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

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import {
  createUserSessionToken,
  getUserSession,
  USER_SESSION_COOKIE_NAME,
  USER_SESSION_TTL_SECONDS,
} from "@/lib/auth/user-session";
import { getBooksBySlugs } from "@/lib/catalog";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const updateProfileSchema = z.object({
  name: z.string().trim().min(2, "Ім'я має містити мін. 2 символи").max(80).optional(),
  gradeNumber: z.coerce.number().int().min(1).max(11).optional(),
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8, "Новий пароль має містити мін. 8 символів").max(100).optional(),
});

export async function GET(request: NextRequest) {
  const dbConfigured = isDatabaseConfigured();
  const session = await getUserSession();

  if (!session) {
    return NextResponse.json({
      user: null,
      bookSlugs: [],
      books: [],
      ...(process.env.NODE_ENV !== "production" ? { dbConfigured } : {}),
    });
  }

  let bookSlugs: string[] = [];
  if (dbConfigured) {
    try {
      const rows = await withDbTimeout(
        prisma.userBook.findMany({
          where: { userId: session.sub },
          orderBy: { createdAt: "desc" },
          select: { bookSlug: true },
        }),
        1000
      );
      bookSlugs = rows.map((r) => r.bookSlug);
    } catch {
      // ignore if DB unreachable
    }
  }

  const withBooks = request.nextUrl.searchParams.get("withBooks") === "1";
  const books = withBooks && bookSlugs.length > 0 ? await getBooksBySlugs(bookSlugs) : [];

  return NextResponse.json({
    user: {
      id: session.sub,
      email: session.email,
      name: session.name,
      gradeNumber: session.gradeNumber,
    },
    bookSlugs,
    books,
    dbConfigured,
  });
}

export async function PATCH(request: NextRequest) {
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
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Некоректні дані" },
      { status: 400 }
    );
  }

  const user = await prisma.user.findUnique({ where: { id: session.sub } });
  if (!user) {
    return NextResponse.json({ error: "Користувача не знайдено" }, { status: 404 });
  }

  let nextPasswordHash: string | undefined;
  if (parsed.data.newPassword) {
    if (!parsed.data.currentPassword || !(await verifyPassword(parsed.data.currentPassword, user.passwordHash))) {
      return NextResponse.json({ error: "Поточний пароль невірний" }, { status: 400 });
    }
    nextPasswordHash = await hashPassword(parsed.data.newPassword);
  }

  const updated = await prisma.user.update({
    where: { id: session.sub },
    data: {
      ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
      ...(parsed.data.gradeNumber !== undefined ? { gradeNumber: parsed.data.gradeNumber } : {}),
      ...(nextPasswordHash ? { passwordHash: nextPasswordHash } : {}),
    },
    select: { id: true, email: true, name: true, gradeNumber: true },
  });

  const token = createUserSessionToken({
    sub: updated.id,
    email: updated.email,
    name: updated.name,
    gradeNumber: updated.gradeNumber,
  });

  const res = NextResponse.json({ ok: true, user: updated });
  res.cookies.set(USER_SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: USER_SESSION_TTL_SECONDS,
  });
  return res;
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

  const body = (await request.json().catch(() => null)) as { password?: unknown } | null;
  const password = typeof body?.password === "string" ? body.password : "";
  if (!password) {
    return NextResponse.json(
      { error: "Введіть поточний пароль для підтвердження видалення" },
      { status: 400 }
    );
  }

  const existing = await prisma.user.findUnique({
    where: { id: session.sub },
    select: { passwordHash: true },
  });
  if (!existing || !(await verifyPassword(password, existing.passwordHash))) {
    return NextResponse.json({ error: "Невірний пароль" }, { status: 403 });
  }

  await prisma.user.delete({ where: { id: session.sub } });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(USER_SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return res;
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword } from "@/lib/auth/password";
import { checkDistributedRateLimit, getClientIp, verifySameOrigin } from "@/lib/auth/rate-limit";
import {
  createUserSessionToken,
  USER_SESSION_COOKIE_NAME,
  USER_SESSION_TTL_SECONDS,
} from "@/lib/auth/user-session";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Вкажіть ім'я (мінімум 2 символи)").max(80),
  email: z.string().trim().email("Вкажіть коректний email").max(160),
  password: z.string().min(8, "Пароль має містити щонайменше 8 символів").max(100),
  gradeNumber: z.coerce.number().int().min(1).max(11).default(8),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rate = await checkDistributedRateLimit(`register:${getClientIp(request)}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Забагато спроб реєстрації. Спробуйте пізніше." },
      { status: 429 }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "База даних ще не підключена. Додайте DATABASE_URL, щоб створювати акаунти." },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Перевірте заповнення полів" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();

  try {
    const existing = await withDbTimeout(
      prisma.user.findUnique({ where: { email }, select: { id: true } }),
      1500
    );
    if (existing) {
      return NextResponse.json(
        { error: "Користувач із таким email вже зареєстрований" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await withDbTimeout(
      prisma.user.create({
        data: {
          name: parsed.data.name,
          email,
          passwordHash,
          gradeNumber: parsed.data.gradeNumber,
        },
        select: { id: true, email: true, name: true, gradeNumber: true },
      }),
      1500
    );

    const token = createUserSessionToken({
      sub: created.id,
      email: created.email,
      name: created.name,
      gradeNumber: created.gradeNumber,
    });

    const response = NextResponse.json({ ok: true, user: created }, { status: 201 });
    response.cookies.set(USER_SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: USER_SESSION_TTL_SECONDS,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "База даних зараз недоступна. Перевірте DATABASE_URL." },
      { status: 503 }
    );
  }
}

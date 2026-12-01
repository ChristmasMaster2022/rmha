import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyPassword } from "@/lib/auth/password";
import {
  checkLoginRateLimit,
  clearLoginAttempts,
  getClientIp,
  recordFailedLogin,
  verifySameOrigin,
} from "@/lib/auth/rate-limit";
import {
  createUserSessionToken,
  USER_SESSION_COOKIE_NAME,
  USER_SESSION_TTL_SECONDS,
} from "@/lib/auth/user-session";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const loginSchema = z.object({
  email: z.string().trim().email("Вкажіть коректний email"),
  password: z.string().min(1, "Введіть пароль"),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "База даних ще не підключена. Додайте DATABASE_URL." },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Перевірте email і пароль" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const rateKey = `user-login:${getClientIp(request)}:${email}`;
  const rate = await checkLoginRateLimit(rateKey);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Забагато невдалих спроб. Повторіть через ${Math.ceil(rate.retryAfterSeconds / 60)} хв.`,
      },
      { status: 429 }
    );
  }

  try {
    const user = await withDbTimeout(
      prisma.user.findUnique({ where: { email } }),
      1500
    );
    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      const nextRate = await recordFailedLogin(rateKey);
      return NextResponse.json(
        {
          error: nextRate.allowed
            ? "Невірний email або пароль"
            : "Акаунт тимчасово заблоковано на 15 хвилин через перевищення спроб входу",
        },
        { status: nextRate.allowed ? 401 : 429 }
      );
    }

    await clearLoginAttempts(rateKey);

    const token = createUserSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      gradeNumber: user.gradeNumber,
    });

    const response = NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        gradeNumber: user.gradeNumber,
      },
    });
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

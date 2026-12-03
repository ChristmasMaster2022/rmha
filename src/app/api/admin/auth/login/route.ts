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
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
} from "@/lib/auth/session";
import { isDatabaseConfigured, prisma } from "@/lib/db";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Вкажіть логін або email"),
  password: z.string().min(1, "Введіть пароль"),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "База даних (DATABASE_URL) не налаштована. Підключіть PostgreSQL для входу в адмінку." },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректний формат запиту" }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Перевірте email та пароль" },
      { status: 400 }
    );
  }

  const rawLogin = parsed.data.email.toLowerCase();
  const email = rawLogin.includes("@") ? rawLogin : `${rawLogin}@rmha.local`;
  const ip = getClientIp(request);
  const rateKey = `${ip}:${email}`;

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
    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      const nextRate = await recordFailedLogin(rateKey);
      return NextResponse.json(
        {
          error: nextRate.allowed
            ? `Невірний email або пароль (залишилось спроб: ${nextRate.remainingAttempts})`
            : "Акаунт тимчасово заблоковано на 15 хвилин через перевищення спроб входу",
        },
        { status: nextRate.allowed ? 401 : 429 }
      );
    }

    await clearLoginAttempts(rateKey);
    const token = createSessionToken({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    const response = NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });
    response.cookies.set("rmha_admin_hint", "1", {
      httpOnly: false,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    });

    return response;
  } catch (err) {
    console.error("[admin/login] DB error:", err);
    return NextResponse.json(
      { error: "Не вдалося підключитися до PostgreSQL. Перевірте DATABASE_URL." },
      { status: 503 }
    );
  }
}

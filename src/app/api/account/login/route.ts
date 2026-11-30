import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyPassword } from "@/lib/auth/password";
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

  try {
    const user = await withDbTimeout(
      prisma.user.findUnique({ where: { email } }),
      1500
    );
    if (!user || !(await verifyPassword(parsed.data.password, user.passwordHash))) {
      return NextResponse.json(
        { error: "Невірний email або пароль" },
        { status: 401 }
      );
    }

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

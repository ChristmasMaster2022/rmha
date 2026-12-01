import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { hashPassword } from "@/lib/auth/password";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";

const createAdminSchema = z.object({
  email: z.string().trim().email("Некоректний email"),
  name: z.string().trim().min(2, "Вкажіть ім'я").max(100),
  password: z.string().min(8, "Пароль має містити щонайменше 8 символів"),
  role: z.enum(["SUPER_ADMIN", "EDITOR"]).default("EDITOR"),
});

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: "Доступ заборонено" }, { status: auth.status });
  }

  const users = await prisma.adminUser.findMany({
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ items: users });
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: "Доступ заборонено" }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = createAdminSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Некоректні дані" },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const exists = await prisma.adminUser.findUnique({ where: { email }, select: { id: true } });
  if (exists) {
    return NextResponse.json({ error: "Адмін з таким email вже існує" }, { status: 409 });
  }

  const passwordHash = await hashPassword(parsed.data.password);
  const created = await prisma.adminUser.create({
    data: {
      email,
      name: parsed.data.name,
      passwordHash,
      role: parsed.data.role,
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  });

  return NextResponse.json({ item: created }, { status: 201 });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: "Доступ заборонено" }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const id = typeof body?.id === "string" ? body.id : "";
  if (!id) {
    return NextResponse.json({ error: "id обов'язковий" }, { status: 400 });
  }

  if (id === auth.session.sub) {
    return NextResponse.json({ error: "Не можна видалити власний акаунт" }, { status: 400 });
  }

  await prisma.adminUser.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}

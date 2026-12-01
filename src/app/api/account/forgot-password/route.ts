import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkDistributedRateLimit, getClientIp, verifySameOrigin } from "@/lib/auth/rate-limit";
import { isDatabaseConfigured, prisma } from "@/lib/db";

const forgotSchema = z.object({
  email: z.string().trim().email("Вкажіть коректний email"),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const rate = await checkDistributedRateLimit(`forgot:${getClientIp(request)}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Забагато запитів. Спробуйте пізніше." }, { status: 429 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "База даних не підключена" }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = forgotSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Вкажіть коректний email" }, { status: 400 });
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email }, select: { id: true, name: true } });

  if (user) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
    await prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      },
    });

    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://parahraf.vercel.app").replace(/\/+$/, "");
    const resetUrl = `${siteUrl}/account/reset-password?token=${rawToken}`;

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.REPORT_FROM_EMAIL || "Параграф <onboarding@resend.dev>";
    if (apiKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [email],
          subject: "Відновлення пароля на Параграф (Paragraf)",
          text: `Привіт, ${user.name}!\n\nДля встановлення нового пароля перейдіть за посиланням (діє 1 годину):\n${resetUrl}\n\nЯкщо це були не ви, просто ігноруйте цей лист.`,
        }),
      }).catch(() => undefined);
    }
  }

  return NextResponse.json({
    ok: true,
    message: "Якщо акаунт із таким email існує, ми надіслали інструкцію для відновлення пароля.",
  });
}

import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkDistributedRateLimit, getClientIp, verifySameOrigin } from "@/lib/auth/rate-limit";
import { isDatabaseConfigured, prisma } from "@/lib/db";
import { sendDmcaEmail } from "@/lib/mail";

const reportSchema = z.object({
  name: z.string().trim().min(2, "Вкажіть ім'я або назву видавництва").max(120),
  email: z.string().trim().email("Вкажіть коректний email").max(160),
  bookUrl: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(15, "Опишіть звернення детальніше (мінімум 15 символів)")
    .max(4000),
  website: z.string().optional(), // honeypot
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const rate = await checkDistributedRateLimit(`dmca:${getClientIp(request)}`, 5, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Забагато звернень. Спробуйте пізніше." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректний JSON у запиті" }, { status: 400 });
  }

  const parsed = reportSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || "Перевірте заповнення форми" },
      { status: 400 }
    );
  }

  const { name, email, bookUrl, message, website } = parsed.data;

  // Honeypot check: silently accept spam bots without saving
  if (website && website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: "ignored", emailSent: false });
  }

  let reportId: string = crypto.randomUUID();
  if (isDatabaseConfigured()) {
    try {
      const saved = await prisma.dmcaReport.create({
        data: {
          name,
          email,
          bookUrl: bookUrl || null,
          message,
        },
      });
      reportId = saved.id;
    } catch {
      // Fall back to email notification if DB is unreachable
    }
  }

  const mailResult = await sendDmcaEmail({
    id: reportId,
    name,
    email,
    bookUrl: bookUrl || null,
    message,
  });

  return NextResponse.json(
    { ok: true, id: reportId, emailSent: mailResult.sent },
    { status: 201 }
  );
}

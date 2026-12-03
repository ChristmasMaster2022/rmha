import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";
import { getStorage } from "@/lib/storage";

const initSchema = z.object({
  bookId: z.string().min(1),
  fileName: z.string().min(1).max(255),
  mimeType: z.string().default("application/pdf"),
  totalSize: z.number().int().positive().max(500 * 1024 * 1024),
  totalChunks: z.number().int().positive().max(500),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некоректний JSON" }, { status: 400 });
  }

  const parsed = initSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректні параметри завантаження" }, { status: 400 });
  }

  const { bookId, fileName, mimeType, totalSize, totalChunks } = parsed.data;
  const safeName = fileName.replace(/[^a-z0-9._-]/gi, "_");
  const storageKey = `pdfs/${bookId}/${crypto.randomUUID()}-${safeName}`;
  const storage = getStorage();

  if (storage.driver === "s3" && storage.createPresignedPutUrl) {
    const uploadUrl = await storage.createPresignedPutUrl(storageKey, mimeType, 1800);
    return NextResponse.json({
      mode: "presigned",
      uploadUrl,
      publicUrl: storage.getPublicUrl(storageKey),
      storageKey,
    });
  }

  const session = await prisma.uploadSession.create({
    data: {
      bookId,
      fileName: safeName,
      mimeType,
      totalSize,
      totalChunks,
      storageKey,
      status: "PENDING",
      expiresAt: new Date(Date.now() + 1000 * 60 * 60),
    },
  });

  return NextResponse.json({
    mode: "chunked",
    sessionId: session.id,
    storageKey,
  });
}

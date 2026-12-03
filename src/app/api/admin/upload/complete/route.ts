import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";
import { getStorage } from "@/lib/storage";

export const runtime = "nodejs";

const completeSchema = z.object({
  sessionId: z.string().optional(),
  bookId: z.string().min(1),
  publicUrl: z.string().optional(),
});

function getChunkDir(sessionId: string): string {
  const base = path.resolve(process.env.STORAGE_LOCAL_DIR || "./storage", ".tmp-chunks");
  const safeId = sessionId.replace(/[^a-z0-9_-]/gi, "");
  return path.join(base, safeId);
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = completeSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Некоректні дані завершення" }, { status: 400 });
  }

  const { sessionId, bookId, publicUrl } = parsed.data;

  // Presigned S3 режим
  if (publicUrl && !sessionId) {
    if (!/^(\/api\/storage\/|https:\/\/)/i.test(publicUrl)) {
      return NextResponse.json({ error: "Некоректний URL файлу" }, { status: 400 });
    }
    await prisma.book.update({
      where: { id: bookId },
      data: { pdfUrl: publicUrl },
    });
    return NextResponse.json({ ok: true, pdfUrl: publicUrl });
  }

  if (!sessionId) {
    return NextResponse.json({ error: "sessionId обов'язковий" }, { status: 400 });
  }

  const session = await prisma.uploadSession.findUnique({ where: { id: sessionId } });
  if (!session) {
    return NextResponse.json({ error: "Сесію не знайдено" }, { status: 404 });
  }

  const dir = getChunkDir(sessionId);
  const chunkFiles = (await fs.readdir(dir)).sort();
  if (chunkFiles.length < session.totalChunks) {
    return NextResponse.json(
      { error: `Отримано ${chunkFiles.length} із ${session.totalChunks} частин` },
      { status: 400 }
    );
  }

  const buffers: Buffer[] = [];
  for (const name of chunkFiles) {
    buffers.push(await fs.readFile(path.join(dir, name)));
  }
  const fullBuffer = Buffer.concat(buffers);

  const storage = getStorage();
  const putResult = await storage.putObject({
    key: session.storageKey,
    body: fullBuffer,
    contentType: session.mimeType,
  });

  await prisma.$transaction([
    prisma.uploadSession.update({
      where: { id: sessionId },
      data: { status: "COMPLETED" },
    }),
    prisma.book.update({
      where: { id: bookId },
      data: { pdfUrl: putResult.url },
    }),
  ]);

  await fs.rm(dir, { recursive: true, force: true }).catch(() => undefined);

  return NextResponse.json({ ok: true, pdfUrl: putResult.url });
}

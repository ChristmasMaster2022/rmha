import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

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

  const formData = await request.formData();
  const sessionId = String(formData.get("sessionId") || "");
  const chunkIndexRaw = Number.parseInt(String(formData.get("chunkIndex") || "-1"), 10);
  const chunkFile = formData.get("chunk");

  if (!sessionId || !Number.isFinite(chunkIndexRaw) || chunkIndexRaw < 0 || !(chunkFile instanceof File)) {
    return NextResponse.json({ error: "Некоректний чанк" }, { status: 400 });
  }
  if (chunkFile.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "Розмір чанка перевищує 10 МБ" }, { status: 413 });
  }

  const session = await prisma.uploadSession.findUnique({ where: { id: sessionId } });
  if (!session || session.status !== "PENDING") {
    return NextResponse.json({ error: "Сесію завантаження не знайдено" }, { status: 404 });
  }
  if (chunkIndexRaw >= session.totalChunks) {
    return NextResponse.json({ error: "Індекс чанка перевищує totalChunks" }, { status: 400 });
  }

  const dir = getChunkDir(sessionId);
  await fs.mkdir(dir, { recursive: true });
  const buffer = Buffer.from(await chunkFile.arrayBuffer());
  await fs.writeFile(path.join(dir, String(chunkIndexRaw).padStart(6, "0")), buffer);

  await prisma.uploadSession.update({
    where: { id: sessionId },
    data: { uploadedChunks: { increment: 1 } },
  });

  return NextResponse.json({ ok: true, chunkIndex: chunkIndexRaw });
}

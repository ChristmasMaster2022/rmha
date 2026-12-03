import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { getStorage } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "Очікується multipart/form-data" }, { status: 400 });
  }

  const file = formData.get("file");
  const folderRaw = String(formData.get("folder") || "misc").replace(/[^a-z0-9/_-]/gi, "");
  const folder = folderRaw || "misc";

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Файл не передано" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Дозволені лише зображення" }, { status: 400 });
  }
  if (file.size > 15 * 1024 * 1024) {
    return NextResponse.json({ error: "Зображення перевищує ліміт 15 МБ" }, { status: 413 });
  }

  const inputBuffer = Buffer.from(await file.arrayBuffer());
  if (inputBuffer.length === 0) {
    return NextResponse.json({ error: "Порожній файл" }, { status: 400 });
  }

  try {
    const id = crypto.randomUUID();
    const storage = getStorage();

    const mainImage = await sharp(inputBuffer)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toBuffer({ resolveWithObject: true });

    const thumbBuffer = await sharp(inputBuffer)
      .rotate()
      .resize({ width: 360, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toBuffer();

    const mainPut = await storage.putObject({
      key: `${folder}/${id}.webp`,
      body: mainImage.data,
      contentType: "image/webp",
    });

    const thumbPut = await storage.putObject({
      key: `${folder}/${id}-thumb.webp`,
      body: thumbBuffer,
      contentType: "image/webp",
    });

    return NextResponse.json({
      url: mainPut.url,
      thumbUrl: thumbPut.url,
      width: mainImage.info.width,
      height: mainImage.info.height,
    });
  } catch (err) {
    console.error("[admin/upload/image] Error:", err);
    return NextResponse.json({ error: "Не вдалося обробити зображення" }, { status: 500 });
  }
}

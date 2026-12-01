import { NextRequest, NextResponse } from "next/server";
import { DeleteObjectsCommand, ListObjectsV2Command, S3Client } from "@aws-sdk/client-s3";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

function createS3Client(): { client: S3Client; bucket: string; publicBase: string } | null {
  const bucket = process.env.S3_BUCKET;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;
  if (!bucket || !accessKeyId || !secretAccessKey) return null;
  return {
    client: new S3Client({
      region: process.env.S3_REGION || "auto",
      endpoint: process.env.S3_ENDPOINT || undefined,
      credentials: { accessKeyId, secretAccessKey },
    }),
    bucket,
    publicBase: (process.env.S3_PUBLIC_URL ?? "").replace(/\/+$/, ""),
  };
}

function extractKeyFromUrl(url: string | null | undefined, publicBase: string): string | null {
  if (!url) return null;
  if (publicBase && url.startsWith(publicBase)) {
    return url.slice(publicBase.length).replace(/^\/+/, "");
  }
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/^\/+/, "");
  } catch {
    return url.replace(/^\/+/, "");
  }
}

export async function GET() {
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: "Доступ заборонено" }, { status: auth.status });
  }

  const s3 = createS3Client();
  if (!s3) {
    return NextResponse.json({ configured: false, objects: 0, totalBytes: 0, orphans: [] });
  }

  const objects: Array<{ key: string; size: number; lastModified: string | null }> = [];
  let continuationToken: string | undefined;
  let pages = 0;

  do {
    const res = await s3.client.send(
      new ListObjectsV2Command({
        Bucket: s3.bucket,
        ContinuationToken: continuationToken,
        MaxKeys: 1000,
      })
    );
    for (const item of res.Contents ?? []) {
      if (item.Key) {
        objects.push({
          key: item.Key,
          size: item.Size ?? 0,
          lastModified: item.LastModified ? item.LastModified.toISOString() : null,
        });
      }
    }
    continuationToken = res.IsTruncated ? res.NextContinuationToken : undefined;
    pages += 1;
  } while (continuationToken && pages < 20);

  const [books, bookPages, gdzImages] = await Promise.all([
    prisma.book.findMany({ select: { pdfUrl: true, coverUrl: true } }),
    prisma.bookPage.findMany({ select: { imageUrl: true } }),
    prisma.gdzTaskImage.findMany({ select: { imageUrl: true, thumbUrl: true } }),
  ]);

  const usedKeys = new Set<string>();
  for (const b of books) {
    const k1 = extractKeyFromUrl(b.pdfUrl, s3.publicBase);
    const k2 = extractKeyFromUrl(b.coverUrl, s3.publicBase);
    if (k1) usedKeys.add(k1);
    if (k2) usedKeys.add(k2);
  }
  for (const p of bookPages) {
    const k = extractKeyFromUrl(p.imageUrl, s3.publicBase);
    if (k) usedKeys.add(k);
  }
  for (const g of gdzImages) {
    const k1 = extractKeyFromUrl(g.imageUrl, s3.publicBase);
    const k2 = extractKeyFromUrl(g.thumbUrl, s3.publicBase);
    if (k1) usedKeys.add(k1);
    if (k2) usedKeys.add(k2);
  }

  const totalBytes = objects.reduce((sum, o) => sum + o.size, 0);
  const orphans = objects.filter((o) => !usedKeys.has(o.key));

  return NextResponse.json({
    configured: true,
    objects: objects.length,
    totalBytes,
    orphanCount: orphans.length,
    orphanBytes: orphans.reduce((sum, o) => sum + o.size, 0),
    orphans: orphans.slice(0, 100),
  });
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin(["SUPER_ADMIN"]);
  if (!auth.ok) {
    return NextResponse.json({ error: "Доступ заборонено" }, { status: auth.status });
  }

  const s3 = createS3Client();
  if (!s3) {
    return NextResponse.json({ error: "S3/R2 не налаштовано" }, { status: 400 });
  }

  const body = (await request.json().catch(() => null)) as { keys?: unknown } | null;
  const keys = Array.isArray(body?.keys)
    ? body.keys.filter((k): k is string => typeof k === "string" && k.length > 0).slice(0, 500)
    : [];

  if (keys.length === 0) {
    return NextResponse.json({ error: "Не передано ключі для видалення" }, { status: 400 });
  }

  await s3.client.send(
    new DeleteObjectsCommand({
      Bucket: s3.bucket,
      Delete: { Objects: keys.map((Key) => ({ Key })) },
    })
  );

  return NextResponse.json({ deleted: keys.length });
}

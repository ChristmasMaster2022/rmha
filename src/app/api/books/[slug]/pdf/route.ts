import fs from "node:fs";
import { Readable } from "node:stream";
import { NextRequest, NextResponse } from "next/server";
import { findPdfFileByBookSlug } from "@/lib/catalog";

export const runtime = "nodejs";

function isAllowedPdfHost(urlString: string): boolean {
  try {
    const u = new URL(urlString);
    if (u.protocol !== "https:") return false;
    const allowed = new Set<string>(["pub-19c818fb7b514e2d8a3293912ad5e0da.r2.dev"]);
    const envPublic = process.env.S3_PUBLIC_URL?.trim();
    if (envPublic) {
      try {
        allowed.add(new URL(envPublic).hostname);
      } catch {
        // ignore invalid env URL
      }
    }
    return allowed.has(u.hostname);
  } catch {
    return false;
  }
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const result = await findPdfFileByBookSlug(slug);

  if (!result) {
    return NextResponse.json({ error: "Книгу не знайдено" }, { status: 404 });
  }

  const { book, localPath } = result;

  // Якщо PDF розміщений на дозволеному CDN / S3 / R2
  if (!localPath && book.pdfUrl && isAllowedPdfHost(book.pdfUrl)) {
    return NextResponse.redirect(book.pdfUrl, 302);
  }

  if (!localPath) {
    return NextResponse.json(
      { error: "PDF-файл для цієї книги ще не підключений до сховища" },
      { status: 404 }
    );
  }

  const stat = fs.statSync(localPath);
  const fileSize = stat.size;
  const download = request.nextUrl.searchParams.get("download") === "1";
  const fileName = book.fileName || `${book.slug}.pdf`;
  const encodedName = encodeURIComponent(fileName);
  const dispositionType = download ? "attachment" : "inline";

  const baseHeaders = new Headers({
    "Content-Type": "application/pdf",
    "Accept-Ranges": "bytes",
    "Content-Disposition": `${dispositionType}; filename="${book.slug}.pdf"; filename*=UTF-8''${encodedName}`,
    "Cache-Control": "public, max-age=3600",
  });

  const rangeHeader = request.headers.get("range");
  if (rangeHeader) {
    const match = rangeHeader.match(/bytes=(\d+)-(\d*)/);
    if (!match) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const start = Number.parseInt(match[1], 10);
    const end = match[2] ? Math.min(Number.parseInt(match[2], 10), fileSize - 1) : fileSize - 1;

    if (start >= fileSize || start > end) {
      return new NextResponse(null, {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const chunkSize = end - start + 1;
    baseHeaders.set("Content-Range", `bytes ${start}-${end}/${fileSize}`);
    baseHeaders.set("Content-Length", String(chunkSize));

    const nodeStream = fs.createReadStream(localPath, { start, end });
    const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

    return new NextResponse(webStream, {
      status: 206,
      headers: baseHeaders,
    });
  }

  baseHeaders.set("Content-Length", String(fileSize));
  const nodeStream = fs.createReadStream(localPath);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream<Uint8Array>;

  return new NextResponse(webStream, {
    status: 200,
    headers: baseHeaders,
  });
}

import { PdfStatus } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/guard";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prisma } from "@/lib/db";
import { getStorage } from "@/lib/storage";

export const runtime = "nodejs";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Некоректне джерело запиту" }, { status: 403 });
  }
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }

  const { id: bookId } = await context.params;
  const formData = await request.formData();
  const totalPagesRaw = Number.parseInt(String(formData.get("totalPages") || "0"), 10);
  const isFinal = formData.get("final") === "1";
  const reset = formData.get("reset") === "1";

  if (reset) {
    await prisma.$transaction([
      prisma.bookPage.deleteMany({ where: { bookId } }),
      prisma.book.update({
        where: { id: bookId },
        data: { pdfStatus: PdfStatus.PROCESSING, pdfPagesCount: totalPagesRaw || 0 },
      }),
    ]);
    return NextResponse.json({ ok: true });
  }

  const storage = getStorage();
  const files = formData.getAll("pages");
  const numbers = formData.getAll("pageNumbers");

  let savedCount = 0;
  for (let i = 0; i < files.length; i += 1) {
    const file = files[i];
    const pageNumber = Number.parseInt(String(numbers[i] || "0"), 10);
    if (!(file instanceof File) || !Number.isFinite(pageNumber) || pageNumber < 1) continue;

    const buffer = Buffer.from(await file.arrayBuffer());
    const key = `pages/${bookId}/p-${String(pageNumber).padStart(4, "0")}.webp`;
    const putRes = await storage.putObject({
      key,
      body: buffer,
      contentType: "image/webp",
    });

    await prisma.bookPage.upsert({
      where: { bookId_pageNumber: { bookId, pageNumber } },
      update: { imageUrl: putRes.url },
      create: {
        bookId,
        pageNumber,
        imageUrl: putRes.url,
      },
    });
    savedCount += 1;
  }

  if (isFinal) {
    const count = await prisma.bookPage.count({ where: { bookId } });
    await prisma.book.update({
      where: { id: bookId },
      data: {
        pdfPagesCount: count,
        pdfStatus: count > 0 ? PdfStatus.READY : PdfStatus.ERROR,
      },
    });
  }

  return NextResponse.json({ ok: true, savedCount });
}

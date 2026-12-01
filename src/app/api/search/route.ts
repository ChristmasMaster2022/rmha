import { NextRequest, NextResponse } from "next/server";
import { searchCatalog } from "@/lib/catalog";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const gradeParam = searchParams.get("grade");
  const subject = searchParams.get("subject") ?? undefined;
  const typeParam = searchParams.get("type");
  const hasGdz = searchParams.get("hasGdz") === "1" || searchParams.get("hasGdz") === "true";
  const limitParam = searchParams.get("limit");

  const grade = gradeParam ? Number.parseInt(gradeParam, 10) : undefined;
  const limit = limitParam ? Number.parseInt(limitParam, 10) : 12;
  const type =
    typeParam === "TEXTBOOK" || typeParam === "WORKBOOK" ? typeParam : undefined;

  const results = await searchCatalog({
    q,
    grade: Number.isFinite(grade) ? grade : undefined,
    subject,
    type,
    hasGdz,
    limit: Number.isFinite(limit) ? limit : 12,
  });

  if (q.trim().length >= 2 && results.total === 0) {
    prisma.telemetryEvent
      .create({
        data: {
          event: "zero_search",
          path: `/poshuk?q=${encodeURIComponent(q.trim().slice(0, 120))}`,
        },
      })
      .catch(() => {});
  }

  return NextResponse.json(results, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}

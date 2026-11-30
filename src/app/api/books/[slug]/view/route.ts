import { NextRequest, NextResponse } from "next/server";
import { incrementBookView } from "@/lib/catalog";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (slug) {
    await incrementBookView(slug);
  }
  return NextResponse.json({ ok: true });
}

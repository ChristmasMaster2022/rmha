import { NextRequest, NextResponse } from "next/server";
import { incrementGdzTaskView } from "@/lib/catalog";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (id) {
    await incrementGdzTaskView(id);
  }
  return NextResponse.json({ ok: true });
}

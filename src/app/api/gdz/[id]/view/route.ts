import { NextRequest, NextResponse } from "next/server";
import { checkDistributedRateLimit, getClientIp } from "@/lib/auth/rate-limit";
import { incrementGdzTaskView } from "@/lib/catalog";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || id.startsWith("static-task-")) {
    return NextResponse.json({ ok: true });
  }

  const rate = await checkDistributedRateLimit(`view-gdz:${getClientIp(request)}`, 60, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  await incrementGdzTaskView(id);
  return NextResponse.json({ ok: true });
}

import { NextRequest, NextResponse } from "next/server";
import { checkDistributedRateLimit, getClientIp, verifySameOrigin } from "@/lib/auth/rate-limit";
import { incrementBookView } from "@/lib/catalog";

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const rate = await checkDistributedRateLimit(`view-book:${getClientIp(request)}`, 30, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  const { slug } = await context.params;
  if (slug) {
    await incrementBookView(slug);
  }
  return NextResponse.json({ ok: true });
}

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/guard";
import { checkDistributedRateLimit, getClientIp, verifySameOrigin } from "@/lib/auth/rate-limit";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

const eventSchema = z.object({
  event: z.string().trim().min(1).max(40),
  path: z.string().trim().min(1).max(300).regex(/^\//, "Path must start with /"),
});

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const rate = await checkDistributedRateLimit(`telemetry:${getClientIp(request)}`, 60, 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: false }, { status: 429 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ ok: true });
  }
  const body = await request.json().catch(() => null);
  const parsed = eventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  try {
    await withDbTimeout(
      prisma.telemetryEvent.create({
        data: { event: parsed.data.event, path: parsed.data.path },
      }),
      1500
    );
    // 30-day retention cleanup (sampled 1 in 20 writes to keep overhead near zero)
    if (Math.random() < 0.05) {
      const cutoff = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      prisma.telemetryEvent.deleteMany({ where: { createdAt: { lt: cutoff } } }).catch(() => undefined);
    }
  } catch {
    // ignore telemetry errors
  }

  return NextResponse.json({ ok: true });
}

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ total24h: 0, total7d: 0, topPaths: [], zeroSearches: [] });
  }

  try {
    const [counts] = await withDbTimeout(
      prisma.$queryRaw<{ total24h: bigint; total7d: bigint }[]>`
        SELECT
          COUNT(*) FILTER (WHERE "event" = 'page_view' AND "createdAt" >= NOW() - INTERVAL '24 hours') AS "total24h",
          COUNT(*) FILTER (WHERE "event" = 'page_view' AND "createdAt" >= NOW() - INTERVAL '7 days') AS "total7d"
        FROM "TelemetryEvent"
      `,
      3000
    );

    const [topPaths, zeroSearches] = await Promise.all([
      withDbTimeout(
        prisma.$queryRaw<{ path: string; views: bigint }[]>`
          SELECT "path", COUNT(*) AS "views"
          FROM "TelemetryEvent"
          WHERE "event" = 'page_view' AND "createdAt" >= NOW() - INTERVAL '7 days'
          GROUP BY "path"
          ORDER BY "views" DESC
          LIMIT 10
        `,
        3000
      ),
      withDbTimeout(
        prisma.$queryRaw<{ path: string; views: bigint }[]>`
          SELECT "path", COUNT(*) AS "views"
          FROM "TelemetryEvent"
          WHERE "event" = 'zero_search' AND "createdAt" >= NOW() - INTERVAL '7 days'
          GROUP BY "path"
          ORDER BY "views" DESC
          LIMIT 10
        `,
        3000
      ),
    ]);

    return NextResponse.json({
      total24h: Number(counts?.total24h ?? 0),
      total7d: Number(counts?.total7d ?? 0),
      topPaths: topPaths.map((p) => ({ path: p.path, views: Number(p.views) })),
      zeroSearches: zeroSearches.map((z) => ({
        query: z.path.replace(/^\/poshuk\?q=/, ""),
        count: Number(z.views),
      })),
    });
  } catch {
    return NextResponse.json({ total24h: 0, total7d: 0, topPaths: [], zeroSearches: [] });
  }
}

import { Activity, SearchX } from "lucide-react";
import { prisma } from "@/lib/db";

function getSinceDates() {
  const now = Date.now();
  return {
    since24h: new Date(now - 24 * 60 * 60 * 1000),
    since7d: new Date(now - 7 * 24 * 60 * 60 * 1000),
  };
}

export async function TelemetrySummaryCard() {
  const { since24h, since7d } = getSinceDates();

  const [views24h, views7d, topPages, zeroSearches] = await Promise.all([
    prisma.telemetryEvent.count({ where: { event: "pageview", createdAt: { gte: since24h } } }),
    prisma.telemetryEvent.count({ where: { event: "pageview", createdAt: { gte: since7d } } }),
    prisma.telemetryEvent.groupBy({
      by: ["path"],
      where: { event: "pageview", createdAt: { gte: since7d } },
      _count: { path: true },
      orderBy: { _count: { path: "desc" } },
      take: 5,
    }),
    prisma.telemetryEvent.groupBy({
      by: ["path"],
      where: { event: "zero_search", createdAt: { gte: since7d } },
      _count: { path: true },
      orderBy: { _count: { path: "desc" } },
      take: 5,
    }),
  ]);

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <h2 className="text-base font-bold">Телеметрія відвідувань</h2>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span>
            24 год: <strong className="font-mono">{views24h}</strong>
          </span>
          <span>
            7 днів: <strong className="font-mono">{views7d}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 space-y-2">
          <p className="font-semibold text-[var(--text-muted)]">Топ сторінок (7 днів)</p>
          {topPages.length === 0 ? (
            <p className="text-[var(--text-muted)]">Поки немає подій.</p>
          ) : (
            <ul className="space-y-1">
              {topPages.map((p) => (
                <li key={p.path} className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono">{p.path}</span>
                  <span className="shrink-0 font-mono font-semibold">{p._count.path}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 space-y-2">
          <p className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-muted)]">
            <SearchX className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Пошукові запити без результатів</span>
          </p>
          {zeroSearches.length === 0 ? (
            <p className="text-[var(--text-muted)]">Порожніх пошуків не зафіксовано.</p>
          ) : (
            <ul className="space-y-1">
              {zeroSearches.map((z) => {
                const rawQ = z.path.replace(/^\/poshuk\?q=/, "");
                let label = rawQ;
                try {
                  label = decodeURIComponent(rawQ);
                } catch {
                  // ignore
                }
                return (
                  <li key={z.path} className="flex items-center justify-between gap-2">
                    <span className="truncate">{label}</span>
                    <span className="shrink-0 font-mono font-semibold">{z._count.path}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

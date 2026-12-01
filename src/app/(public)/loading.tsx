export default function PublicLoading() {
  return (
    <div className="space-y-8 animate-pulse" aria-busy="true" aria-label="Завантаження...">
      <div className="h-56 rounded-[32px] border border-[var(--border)] bg-[var(--m3-surface-container)]" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-18 rounded-[24px] border border-[var(--border)] bg-[var(--surface)]"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-44 rounded-[28px] border border-[var(--border)] bg-[var(--surface)]"
          />
        ))}
      </div>
    </div>
  );
}

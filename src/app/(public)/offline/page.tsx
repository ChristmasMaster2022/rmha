import { WifiOff } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Немає з'єднання (Офлайн)",
};

export default function OfflinePage() {
  return (
    <div className="mx-auto max-w-lg py-10 animate-m3-up">
      <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-xs">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]">
          <WifiOff className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-extrabold tracking-tight">Ви зараз офлайн</h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Схоже, інтернет тимчасово зник. Ви все ще можете відкривати збережені в кеш підручники та
          переглядати «Обране».
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <Link
            href="/obrane"
            className="tap-target m3-pill-btn inline-flex items-center bg-[var(--accent)] px-5 text-sm font-bold text-white"
          >
            Відкрити Обране
          </Link>
          <Link
            href="/"
            className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--m3-surface-container)] px-5 text-sm font-bold text-[var(--text)]"
          >
            Спробувати на головну
          </Link>
        </div>
      </div>
    </div>
  );
}

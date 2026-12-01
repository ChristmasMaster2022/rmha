"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";
import Link from "next/link";

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-[32px] border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 text-center shadow-xs">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
        <AlertTriangle className="h-7 w-7" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-xl font-extrabold">Щось пішло не так</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">
        Сторінка тимчасово не відповідає. Спробуйте оновити її або поверніться на головну.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="tap-target m3-pill-btn inline-flex items-center gap-2 bg-[var(--accent)] px-5 text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Спробувати ще раз
        </button>
        <Link
          href="/"
          className="tap-target m3-pill-btn inline-flex items-center border border-[var(--border)] bg-[var(--m3-surface-container)] px-5 text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
        >
          На головну
        </Link>
      </div>
    </div>
  );
}

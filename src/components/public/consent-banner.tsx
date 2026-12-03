"use client";

import { Cookie, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const CONSENT_KEY = "rmha-consent-v1";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (!localStorage.getItem(CONSENT_KEY)) {
          setVisible(true);
        }
      } catch {
        // ignore storage errors
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  function accept() {
    try {
      localStorage.setItem(CONSENT_KEY, "accepted");
      window.dispatchEvent(new Event("rmha-consent-accepted"));
    } catch {
      // ignore
    }
    setVisible(false);
  }

  function reject() {
    try {
      localStorage.setItem(CONSENT_KEY, "rejected");
    } catch {
      // ignore
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Умови використання та файли cookie"
      className="animate-m3-up fixed inset-x-3 bottom-20 md:bottom-4 md:left-auto md:right-4 md:max-w-md z-50 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Cookie className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-xs leading-relaxed text-[var(--text-muted)]">
          <p className="font-bold text-[var(--text)]">Умови використання (ToS) та Cookie</p>
          <p className="mt-1">
            Ми використовуємо технічні cookie та локальне сховище для обраних книжок, входу та
            анонімної статистики відвідувань. Детальніше —{" "}
            <Link href="/terms" className="font-semibold text-[var(--accent)] hover:underline">
              Умови
            </Link>{" "}
            та{" "}
            <Link href="/privacy" className="font-semibold text-[var(--accent)] hover:underline">
              Приватність
            </Link>
            .
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={accept}
              className="tap-target inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Прийняти
            </button>
            <button
              type="button"
              onClick={reject}
              className="tap-target inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--m3-surface-container)] px-4 py-2 text-xs font-bold text-[var(--text)] transition-colors hover:border-[var(--accent)]"
            >
              Тільки необхідні
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

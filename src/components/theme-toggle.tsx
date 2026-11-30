"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  window.addEventListener("rmha-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("rmha-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot(): boolean {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean | null {
  return null;
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const nextDark = !getSnapshot();
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("rmha-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event("rmha-theme-change"));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
      className="tap-target inline-flex items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-[var(--text-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
    >
      {isDark === null ? (
        <span className="h-4 w-4" aria-hidden="true" />
      ) : isDark ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}

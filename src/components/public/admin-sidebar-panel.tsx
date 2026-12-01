"use client";

import {
  AlertTriangle,
  BookOpen,
  ChevronRight,
  FolderKanban,
  LayoutDashboard,
  Shield,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

interface AdminMe {
  user?: {
    name: string;
    email: string;
    role: "SUPER_ADMIN" | "EDITOR";
  };
}

export function AdminSidebarPanel() {
  const [admin, setAdmin] = useState<AdminMe["user"] | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined" || !document.cookie.includes("rmha_admin_hint=1")) {
      return;
    }
    let active = true;
    fetch("/api/admin/auth/me")
      .then((res) => (res.ok ? (res.json() as Promise<AdminMe>) : null))
      .then((json) => {
        if (active && json?.user) setAdmin(json.user);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!admin) return null;

  const links = [
    { href: "/admin", label: "Дашборд", icon: LayoutDashboard },
    { href: "/admin/books", label: "Книги", icon: BookOpen },
    { href: "/admin/dictionaries", label: "Довідники", icon: FolderKanban },
    { href: "/admin/reports", label: "Скарги", icon: AlertTriangle },
    ...(admin.role === "SUPER_ADMIN"
      ? [{ href: "/admin/users", label: "Адміни", icon: Users }]
      : []),
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Відкрити панель адміна"
        className="fixed left-3 bottom-20 md:bottom-5 z-50 inline-flex items-center gap-2 rounded-xl border border-[var(--accent)] bg-[var(--surface)] px-3 py-2 text-xs font-bold text-[var(--accent)] shadow-lg transition-transform hover:scale-[1.02]"
      >
        <Shield className="h-4 w-4" aria-hidden="true" />
        <span>Адмін ({admin.name})</span>
        <ChevronRight className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <aside
          aria-label="Бічна панель адміна"
          className="fixed left-3 bottom-32 md:bottom-16 z-50 w-60 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-xl"
        >
          <div className="mb-2 flex items-center justify-between border-b border-[var(--border)] pb-2">
            <div>
              <p className="text-xs font-bold text-[var(--text)]">{admin.name}</p>
              <p className="text-[10px] text-[var(--text-muted)]">{admin.email}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрити"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--surface-muted)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <nav className="space-y-1">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                >
                  <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>
      )}
    </>
  );
}

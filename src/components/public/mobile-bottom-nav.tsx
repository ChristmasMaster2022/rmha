"use client";

import { Bookmark, Home, Search, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Головна", icon: Home },
  { href: "/poshuk", label: "Пошук", icon: Search },
  { href: "/obrane", label: "Обране", icon: Bookmark },
  { href: "/account", label: "Акаунт", icon: User },
];

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Мобільна навігація"
      className="fixed inset-x-3 bottom-3 z-40 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 px-2 py-1 shadow-xl backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`tap-target m3-pill-btn flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-bold ${
                isActive
                  ? "bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]"
                  : "text-[var(--text-muted)] hover:bg-[var(--m3-surface-container)] hover:text-[var(--text)]"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { FavoritesView } from "@/components/public/favorites-view";

export const metadata: Metadata = {
  title: "Обране",
  description: "Збережені підручники та розв'язки ГДЗ у вашому браузері.",
};

export default function FavoritesPage() {
  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Обране" }]} />

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Обране</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Зберігається локально на цьому пристрої без реєстрації.
        </p>
      </div>

      <FavoritesView />
    </div>
  );
}

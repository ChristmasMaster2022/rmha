import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { DmcaForm } from "@/components/public/dmca-form";

export const metadata: Metadata = {
  title: "Правовласникам",
  description: "Форма звернення для авторів і видавництв щодо матеріалів на сайті Параграф (Paragraf).",
  alternates: { canonical: "/pravovlasnykam" },
};

export default function RightsHoldersPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Правовласникам" }]} />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">Правовласникам</h1>
        <p className="text-sm sm:text-base text-[var(--text-muted)]">
          Усі навчальні матеріали на сайті зібрані в освітніх цілях. Якщо ви є правовласником і
          бажаєте обмежити доступ до конкретного видання, заповніть форму нижче — ми розглядаємо
          звернення протягом 48 годин та оперативно приховуємо матеріал після перевірки.
        </p>
        <p className="text-xs sm:text-sm text-[var(--text-muted)]">
          Резервний контакт для офіційних звернень:{" "}
          <a href="mailto:privacy@parahraf.ua" className="font-semibold text-[var(--accent)] hover:underline">
            privacy@parahraf.ua
          </a>
        </p>
      </div>

      <DmcaForm />
    </div>
  );
}

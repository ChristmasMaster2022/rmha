import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/breadcrumbs";

export const metadata: Metadata = {
  title: "Умови використання (ToS)",
  description: "Правила користування освітньою платформою Параграф (Paragraf).",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-m3-up">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Умови використання" }]} />

      <article className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Умови використання (ToS)</h1>
        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
          Платформа <strong className="text-[var(--text)]">Параграф (Paragraf)</strong>{" "}
          створена виключно з навчальною та ознайомчою метою для українських школярів 1–11 класів.
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-muted)]">
          <li>Підручники та розв&apos;язання призначені для самоперевірки та підготовки до занять.</li>
          <li>Заборонено автоматизований скрейпінг або перевантаження серверів.</li>
          <li>
            Правовласники можуть звернутися щодо видалення матеріалів через сторінку{" "}
            <Link href="/pravovlasnykam" className="text-[var(--accent)] hover:underline">
              Правовласникам
            </Link>
            .
          </li>
          <li>
            Зв&apos;язок із адміністрацією та запити щодо персональних даних:{" "}
            <a href="mailto:privacy@parahraf.ua" className="font-semibold text-[var(--accent)] hover:underline">
              privacy@parahraf.ua
            </a>
            .
          </li>
        </ul>
      </article>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/public/breadcrumbs";

export const metadata: Metadata = {
  title: "Політика конфіденційності",
  description: "Як Параграф (Paragraf) обробляє cookie, локальне сховище та анонімну телеметрію.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 animate-m3-up">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Політика конфіденційності" }]} />

      <article className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Політика конфіденційності</h1>
        <p className="text-sm leading-relaxed text-[var(--text-muted)]">
          Параграф (Paragraf) збирає лише мінімально необхідні дані для роботи бібліотеки:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-muted)]">
          <li>
            <strong className="text-[var(--text)]">Технічні cookie:</strong> використовуються для
            збереження сесії акаунту та безпеки.
          </li>
          <li>
            <strong className="text-[var(--text)]">Локальне сховище (localStorage):</strong> зберігає
            тему оформлення, «Обране», прогрес читання PDF та згоду з правилами.
          </li>
          <li>
            <strong className="text-[var(--text)]">Анонімна телеметрія:</strong> фіксує лише
            відвідані шляхи сторінок і пошукові запити без результатів, щоб покращувати каталог.
            Події автоматично видаляються через 30 днів.
          </li>
          <li>
            <strong className="text-[var(--text)]">Акаунт учня:</strong> ім&apos;я, email, клас та
            обрані книжки. Ви можете змінити дані або повністю видалити акаунт у будь-який момент на
            сторінці <Link href="/account" className="text-[var(--accent)] hover:underline">Акаунт</Link>.
          </li>
          <li>
            <strong className="text-[var(--text)]">Контакт для запитів щодо даних:</strong>{" "}
            <a href="mailto:privacy@parahraf.ua" className="font-semibold text-[var(--accent)] hover:underline">
              privacy@parahraf.ua
            </a>
          </li>
        </ul>
      </article>
    </div>
  );
}

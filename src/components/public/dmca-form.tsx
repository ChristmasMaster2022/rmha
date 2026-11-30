"use client";

import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";

export function DmcaForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [bookUrl, setBookUrl] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, bookUrl, message, website }),
      });

      const data = (await res.json()) as { ok?: boolean; id?: string; error?: string };
      if (!res.ok) {
        setError(data.error || "Не вдалося надіслати звернення. Перевірте поля.");
        return;
      }

      setSubmittedId(data.id ?? "ok");
      setName("");
      setEmail("");
      setBookUrl("");
      setMessage("");
    } catch {
      setError("Помилка з'єднання з сервером. Спробуйте ще раз.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedId) {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <h2 className="text-lg font-bold text-[var(--text)]">Звернення отримано</h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Ми зафіксували ваше повідомлення (реєстраційний номер{" "}
              <span className="font-mono text-[var(--text)]">{submittedId.slice(0, 8)}</span>).
              Адміністратор розгляне його та приховає матеріал за підтвердженою вимогою.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedId(null)}
              className="tap-target mt-4 inline-flex items-center rounded-xl border border-[var(--border)] px-4 text-sm font-semibold text-[var(--text)] hover:border-[var(--accent)]"
            >
              Надіслати ще одне звернення
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="dmca-name" className="block text-sm font-semibold text-[var(--text)]">
            Ім&apos;я або видавництво
          </label>
          <input
            id="dmca-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Наприклад: Видавництво «Генеза»"
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="dmca-email" className="block text-sm font-semibold text-[var(--text)]">
            Контактний email
          </label>
          <input
            id="dmca-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="legal@publisher.ua"
            className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="dmca-url" className="block text-sm font-semibold text-[var(--text)]">
          Посилання на матеріал (необов&apos;язково)
        </label>
        <input
          id="dmca-url"
          type="text"
          value={bookUrl}
          onChange={(e) => setBookUrl(e.target.value)}
          placeholder="https://.../8-klas/algebra/..."
          className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="dmca-message" className="block text-sm font-semibold text-[var(--text)]">
          Суть звернення та підтвердження прав
        </label>
        <textarea
          id="dmca-message"
          required
          minLength={15}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Вкажіть назву видання, автора та вимогу щодо обмеження доступу..."
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="tap-target inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        <span>Надіслати звернення</span>
      </button>
    </form>
  );
}

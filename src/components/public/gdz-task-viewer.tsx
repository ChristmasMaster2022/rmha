"use client";

import {
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flag,
  LayoutGrid,
  Lightbulb,
  PlayCircle,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { CatalogGdzTaskDetail, CatalogGdzTaskSummary } from "@/lib/catalog";
import { toggleFavoriteTask, useFavoriteTasks } from "@/lib/client-storage";
import { GdzDiagram } from "./gdz-diagram";
import { GdzMarkdown } from "./gdz-markdown";
import { ShareButton } from "./share-button";
import { ZoomableImage } from "./zoomable-image";

interface GdzTaskViewerProps {
  book: {
    slug: string;
    urlSlug: string;
    title: string;
    gradeNumber: number;
    subjectSlug: string;
  };
  basePath: string;
  task: CatalogGdzTaskDetail;
  prevTask: CatalogGdzTaskSummary | null;
  nextTask: CatalogGdzTaskSummary | null;
}

export function GdzTaskViewer({
  book,
  basePath,
  task,
  prevTask,
  nextTask,
}: GdzTaskViewerProps) {
  const router = useRouter();
  const favTasks = useFavoriteTasks();
  const isSaved = favTasks.some(
    (t) => t.bookSlug === book.slug && t.taskSlug === task.slug
  );
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const [hintOpen, setHintOpen] = useState(false);
  const [solutionHidden, setSolutionHidden] = useState(false);

  // Репорт про помилку в ГДЗ (#5)
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState("");
  const [reportEmail, setReportEmail] = useState("");
  const [reportStatus, setReportStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    if (task.id.startsWith("static-task-")) return;
    try {
      const consent = localStorage.getItem("rmha-consent-v1");
      if (!consent || consent === "rejected") return;
    } catch {
      return;
    }
    fetch(`/api/gdz/${encodeURIComponent(task.id)}/view`, {
      method: "POST",
    }).catch(() => undefined);
  }, [task.id]);

  function handleTouchStart(e: React.TouchEvent) {
    if (e.touches.length !== 1) return;
    swipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!swipeStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - swipeStartRef.current.x;
    const dy = e.changedTouches[0].clientY - swipeStartRef.current.y;
    swipeStartRef.current = null;

    if (Math.abs(dx) > 75 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && nextTask) {
        router.push(`${basePath}/gdz/${nextTask.slug}`);
      } else if (dx > 0 && prevTask) {
        router.push(`${basePath}/gdz/${prevTask.slug}`);
      }
    }
  }

  async function submitErrorReport(e: React.FormEvent) {
    e.preventDefault();
    if (reportText.trim().length < 15) return;
    setReportStatus("sending");
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Помилка в ГДЗ",
          email: reportEmail.trim() || "student@parahraf.local",
          bookUrl: `${window.location.origin}${basePath}/gdz/${task.slug}`,
          message: `Завдання №${task.number} (${book.title}): ${reportText.trim()}`,
        }),
      });
      if (res.ok) {
        setReportStatus("sent");
        setReportText("");
      } else {
        setReportStatus("error");
      }
    } catch {
      setReportStatus("error");
    }
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="space-y-5"
    >
      {/* Верхні дії */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {task.bookPage != null && task.bookPage > 0 && (
            <Link
              href={`${basePath}/chytaty?page=${task.bookPage}`}
              className="tap-target m3-pill-btn inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Відкрити стор. {task.bookPage} у підручнику</span>
            </Link>
          )}
          <ShareButton title={`ГДЗ №${task.number} — ${book.title}`} compact />
          <button
            type="button"
            onClick={() => {
              setReportOpen(true);
              setReportStatus("idle");
            }}
            aria-label="Повідомити про помилку"
            className="tap-target m3-pill-btn inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--text-muted)] hover:border-amber-500 hover:text-amber-700"
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Помилка?</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            toggleFavoriteTask({
              bookSlug: book.slug,
              bookUrlSlug: book.urlSlug,
              bookTitle: book.title,
              gradeNumber: book.gradeNumber,
              subjectSlug: book.subjectSlug,
              taskNumber: task.number,
              taskSlug: task.slug,
            })
          }
          aria-pressed={isSaved}
          className={`tap-target m3-pill-btn inline-flex items-center gap-2 border px-4 text-xs sm:text-sm font-bold transition-colors ${
            isSaved
              ? "border-[var(--accent)] bg-[var(--m3-primary-container)] text-[var(--m3-on-primary-container)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]"
          }`}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
          <span>{isSaved ? "В обраному" : "Зберегти завдання"}</span>
        </button>
      </div>

      {/* Модалка помилки в ГДЗ (#5) */}
      {reportOpen && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setReportOpen(false)} />
          <div className="animate-m3-scale relative z-10 w-full max-w-md rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold">Повідомити про помилку в №{task.number}</h2>
              <button
                type="button"
                onClick={() => setReportOpen(false)}
                aria-label="Закрити"
                className="rounded-full p-1 text-[var(--text-muted)] hover:bg-[var(--m3-surface-container)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {reportStatus === "sent" ? (
              <p className="mt-4 rounded-2xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300">
                Дякуємо! Повідомлення передано адміністратору.
              </p>
            ) : (
              <form onSubmit={submitErrorReport} className="mt-4 space-y-3">
                <input
                  type="email"
                  value={reportEmail}
                  onChange={(e) => setReportEmail(e.target.value)}
                  placeholder="Ваш email (необов'язково)"
                  className="h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm"
                />
                <textarea
                  required
                  minLength={15}
                  rows={3}
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="Опишіть помилку (мін. 15 символів): напр. у пункті 2 відповідь має бути 12..."
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3.5 text-sm"
                />
                {reportStatus === "error" && (
                  <p className="text-xs text-red-600">Не вдалося надіслати. Перевірте текст (мін. 15 символів).</p>
                )}
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setReportOpen(false)}
                    className="m3-pill-btn border border-[var(--border)] px-4 py-2 text-xs font-bold"
                  >
                    Скасувати
                  </button>
                  <button
                    type="submit"
                    disabled={reportStatus === "sending"}
                    className="m3-pill-btn bg-[var(--accent)] px-5 py-2 text-xs font-bold text-white"
                  >
                    {reportStatus === "sending" ? "Надсилання..." : "Надіслати"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Схема/діаграма (#2) */}
      <GdzDiagram
        subjectSlug={book.subjectSlug}
        textMarkdown={task.textMarkdown}
        sectionTitle={task.sectionTitle}
      />

      {/* Підказка перед відповіддю (#3) */}
      {task.hintMarkdown && (
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--m3-primary-container)]/45 p-4">
          <button
            type="button"
            onClick={() => setHintOpen((v) => !v)}
            aria-expanded={hintOpen}
            className="flex w-full items-center justify-between gap-2 text-left"
          >
            <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[var(--m3-on-primary-container)]">
              <Lightbulb className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Підказка (крок 1)
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[var(--m3-on-primary-container)] transition-transform ${
                hintOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>
          {hintOpen && (
            <div className="mt-3 border-t border-[var(--border)] pt-3">
              <GdzMarkdown content={task.hintMarkdown} />
            </div>
          )}
        </div>
      )}

      {/* Відео-пояснення (#10) */}
      {task.videoUrl && /^https:\/\//i.test(task.videoUrl) && (
        <div className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)]/95 p-4">
          <a
            href={task.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)] hover:underline"
          >
            <PlayCircle className="h-5 w-5" aria-hidden="true" />
            <span>Дивитись відео-розбір завдання →</span>
          </a>
        </div>
      )}

      {/* Зображення розв'язку */}
      {task.images.length > 0 && !solutionHidden && (
        <div className="space-y-4">
          {task.images.map((img, index) => (
            <ZoomableImage
              key={img.id}
              src={img.imageUrl}
              alt={`${book.title} — завдання №${task.number}${task.images.length > 1 ? ` (фото ${index + 1})` : ""}`}
            />
          ))}
        </div>
      )}

      {/* Текстовий розв'язок з формулами KaTeX */}
      {task.textMarkdown && (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)]/95 p-5 sm:p-6 backdrop-blur-xs">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
              Розв&apos;язання
            </h2>
            <button
              type="button"
              onClick={() => setSolutionHidden((v) => !v)}
              className="m3-pill-btn inline-flex items-center gap-1.5 bg-[var(--m3-surface-container)] px-3 py-1 text-xs font-bold text-[var(--text-muted)] hover:text-[var(--text)]"
            >
              {solutionHidden ? (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Показати</span>
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Приховати</span>
                </>
              )}
            </button>
          </div>
          {solutionHidden ? (
            <p className="text-sm text-[var(--text-muted)]">
              Розв&apos;язання приховано для самоперевірки. Спробуй спершу скористатися підказкою вище.
            </p>
          ) : (
            <GdzMarkdown content={task.textMarkdown} />
          )}
        </div>
      )}

      {task.images.length === 0 && !task.textMarkdown && (
        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          Для цього завдання ще не завантажено зображення або текст розв&apos;язку.
        </div>
      )}

      {/* Нижня навігація однією рукою */}
      <div className="sticky bottom-16 md:bottom-3 z-30 flex items-center justify-between gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/95 p-2 shadow-md backdrop-blur-md">
        {prevTask ? (
          <Link
            href={`${basePath}/gdz/${prevTask.slug}`}
            className="tap-target m3-pill-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] px-4 text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--accent)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>№{prevTask.number}</span>
          </Link>
        ) : (
          <span className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 text-xs text-[var(--text-muted)] opacity-40">
            Початок
          </span>
        )}

        <Link
          href={`${basePath}/gdz`}
          className="tap-target m3-pill-btn inline-flex items-center justify-center gap-1.5 border border-[var(--border)] bg-[var(--m3-surface-container)] px-4 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)]"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span>Усі №</span>
        </Link>

        {nextTask ? (
          <Link
            href={`${basePath}/gdz/${nextTask.slug}`}
            className="tap-target m3-pill-btn flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 bg-[var(--accent)] px-4 text-xs sm:text-sm font-bold text-white hover:bg-[var(--accent-hover)]"
          >
            <span>№{nextTask.number}</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span className="tap-target flex-1 sm:flex-initial inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 text-xs text-[var(--text-muted)] opacity-40">
            Кінець
          </span>
        )}
      </div>
    </div>
  );
}

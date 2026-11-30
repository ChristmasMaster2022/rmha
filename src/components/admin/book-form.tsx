"use client";

import {
  CheckCircle2,
  ExternalLink,
  FileUp,
  ImagePlus,
  Layers,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { slugifyUk } from "@/lib/translit";

interface OptionItem {
  id: string;
  name: string;
  slug?: string;
  number?: number;
}

export interface BookFormInitialData {
  id?: string;
  title: string;
  slug: string;
  type: "TEXTBOOK" | "WORKBOOK";
  year: number;
  part: string;
  description: string;
  status: "DRAFT" | "PUBLISHED" | "HIDDEN";
  subjectId: string;
  publisherId: string;
  gradeIds: string[];
  authorIds: string[];
  coverUrl: string;
  coverThumbUrl: string;
  pdfUrl: string;
  pdfPagesCount: number;
  pdfStatus: string;
  subjectSlug?: string;
  primaryGradeNumber?: number;
}

interface BookFormProps {
  initial?: BookFormInitialData;
  grades: OptionItem[];
  subjects: OptionItem[];
  authors: OptionItem[];
  publishers: OptionItem[];
}

const CHUNK_SIZE = 2 * 1024 * 1024; // 2 МБ (безпечно для ліміту Vercel 4.5 МБ)

export function BookForm({
  initial,
  grades,
  subjects,
  authors,
  publishers,
}: BookFormProps) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(initial?.slug));
  const [type, setType] = useState<"TEXTBOOK" | "WORKBOOK">(initial?.type ?? "TEXTBOOK");
  const [year, setYear] = useState<number>(initial?.year ?? 2025);
  const [part, setPart] = useState(initial?.part ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED" | "HIDDEN">(
    initial?.status ?? "PUBLISHED"
  );
  const [subjectId, setSubjectId] = useState(initial?.subjectId ?? (subjects[0]?.id ?? ""));
  const [publisherId, setPublisherId] = useState(initial?.publisherId ?? "");
  const [gradeIds, setGradeIds] = useState<string[]>(initial?.gradeIds ?? []);
  const [authorIds, setAuthorIds] = useState<string[]>(initial?.authorIds ?? []);
  const [coverUrl, setCoverUrl] = useState(initial?.coverUrl ?? "");
  const [coverThumbUrl, setCoverThumbUrl] = useState(initial?.coverThumbUrl ?? "");
  const [pdfUrl, setPdfUrl] = useState(initial?.pdfUrl ?? "");
  const [pdfPagesCount, setPdfPagesCount] = useState(initial?.pdfPagesCount ?? 0);

  const [saving, setSaving] = useState(false);
  const [coverUploading, setCoverUploading] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<string | null>(null);
  const [pdfPercent, setPdfPercent] = useState<number>(0);
  const [sliceProgress, setSliceProgress] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  function handleTitleChange(val: string) {
    setTitle(val);
    if (!slugTouched) {
      setSlug(slugifyUk(`${val} ${year}`));
    }
  }

  function toggleId(list: string[], id: string): string[] {
    return list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "covers");
      const res = await fetch("/api/admin/upload/image", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; thumbUrl?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || "Помилка завантаження обкладинки");
        return;
      }
      setCoverUrl(data.url);
      setCoverThumbUrl(data.thumbUrl || data.url);
    } finally {
      setCoverUploading(false);
    }
  }

  async function handlePdfUploadAndOptionalSlice(
    file: File,
    alsoSlicePages: boolean
  ) {
    if (!initial?.id) {
      setError("Спочатку збережіть книгу, а потім завантажуйте PDF");
      return;
    }

    setError(null);
    setPdfPercent(0);
    setPdfProgress("Ініціалізація завантаження PDF...");

    try {
      const totalChunks = Math.max(1, Math.ceil(file.size / CHUNK_SIZE));
      const initRes = await fetch("/api/admin/upload/init", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookId: initial.id,
          fileName: file.name,
          mimeType: file.type || "application/pdf",
          totalSize: file.size,
          totalChunks,
        }),
      });
      const initData = (await initRes.json()) as {
        mode: "presigned" | "chunked";
        uploadUrl?: string;
        publicUrl?: string;
        sessionId?: string;
        error?: string;
      };
      if (!initRes.ok) {
        throw new Error(initData.error || "Помилка ініціалізації upload");
      }

      if (initData.mode === "presigned" && initData.uploadUrl && initData.publicUrl) {
        setPdfProgress("Завантаження PDF у хмарне сховище...");
        const putRes = await fetch(initData.uploadUrl, {
          method: "PUT",
          headers: { "Content-Type": file.type || "application/pdf" },
          body: file,
        });
        if (!putRes.ok) throw new Error("Не вдалося завантажити PDF у S3/R2");

        await fetch("/api/admin/upload/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId: initial.id, publicUrl: initData.publicUrl }),
        });
        setPdfUrl(initData.publicUrl);
        setPdfPercent(100);
      } else if (initData.sessionId) {
        for (let i = 0; i < totalChunks; i += 1) {
          const start = i * CHUNK_SIZE;
          const end = Math.min(file.size, start + CHUNK_SIZE);
          const chunk = file.slice(start, end);

          const fd = new FormData();
          fd.append("sessionId", initData.sessionId);
          fd.append("chunkIndex", String(i));
          fd.append("chunk", chunk, `${file.name}.part${i}`);

          const chunkRes = await fetch("/api/admin/upload/chunk", {
            method: "POST",
            body: fd,
          });
          if (!chunkRes.ok) {
            throw new Error(`Помилка завантаження частини ${i + 1}/${totalChunks}`);
          }
          const pct = Math.round(((i + 1) / totalChunks) * 100);
          setPdfPercent(pct);
          setPdfProgress(`Завантаження PDF: ${pct}% (${i + 1}/${totalChunks})`);
        }

        const completeRes = await fetch("/api/admin/upload/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: initData.sessionId, bookId: initial.id }),
        });
        const completeData = (await completeRes.json()) as { pdfUrl?: string; error?: string };
        if (!completeRes.ok || !completeData.pdfUrl) {
          throw new Error(completeData.error || "Помилка збірки PDF");
        }
        setPdfUrl(completeData.pdfUrl);
      }

      setPdfProgress("PDF успішно завантажено!");

      if (alsoSlicePages) {
        await slicePdfInBrowser(initial.id, file);
      }
    } catch (err) {
      setError((err as Error).message || "Помилка завантаження PDF");
      setPdfProgress(null);
    }
  }

  async function slicePdfInBrowser(bookId: string, file: File) {
    setSliceProgress("Підготовка нарізки сторінок у WebP...");
    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const buffer = await file.arrayBuffer();
      const doc = await pdfjs.getDocument({ data: buffer }).promise;
      const total = doc.numPages;

      // Скидаємо попередні сторінки
      const resetFd = new FormData();
      resetFd.append("reset", "1");
      resetFd.append("totalPages", String(total));
      await fetch(`/api/admin/books/${bookId}/pages`, { method: "POST", body: resetFd });

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas 2D недоступний");

      const BATCH_SIZE = 5;
      let batchFd = new FormData();
      let batchCount = 0;

      for (let pageNum = 1; pageNum <= total; pageNum += 1) {
        const page = await doc.getPage(pageNum);
        const vp = page.getViewport({ scale: 1 });
        const targetWidth = Math.min(1280, Math.max(960, vp.width));
        const scale = targetWidth / vp.width;
        const scaledVp = page.getViewport({ scale });

        canvas.width = Math.floor(scaledVp.width);
        canvas.height = Math.floor(scaledVp.height);

        await page.render({ canvasContext: ctx, canvas, viewport: scaledVp }).promise;

        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob((b) => resolve(b), "image/webp", 0.82)
        );
        if (blob) {
          batchFd.append("pages", blob, `p-${pageNum}.webp`);
          batchFd.append("pageNumbers", String(pageNum));
          batchCount += 1;
        }

        setSliceProgress(`Нарізка сторінок: ${pageNum} / ${total}`);

        if (batchCount >= BATCH_SIZE || pageNum === total) {
          if (pageNum === total) batchFd.append("final", "1");
          await fetch(`/api/admin/books/${bookId}/pages`, {
            method: "POST",
            body: batchFd,
          });
          batchFd = new FormData();
          batchCount = 0;
        }
      }

      doc.cleanup();
      setPdfPagesCount(total);
      setSliceProgress(`Готово: нарізано ${total} сторінок у WebP`);
    } catch (err) {
      setError((err as Error).message || "Помилка нарізки PDF");
      setSliceProgress(null);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSavedNotice(null);
    setSaving(true);

    try {
      const payload = {
        title,
        slug,
        type,
        year,
        part: part || null,
        description: description || null,
        status,
        subjectId,
        publisherId: publisherId || null,
        gradeIds,
        authorIds,
        coverUrl: coverUrl || null,
        coverThumbUrl: coverThumbUrl || null,
      };

      const res = await fetch(
        isEdit ? `/api/admin/books/${initial!.id}` : "/api/admin/books",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = (await res.json()) as { item?: { id: string }; error?: string };
      if (!res.ok) {
        setError(data.error || "Не вдалося зберегти книгу");
        return;
      }

      if (!isEdit && data.item?.id) {
        router.push(`/admin/books/${data.item.id}`);
        router.refresh();
      } else {
        setSavedNotice("Зміни збережено");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial?.id) return;
    if (!window.confirm(`Видалити книгу «${title}» та всі її ГДЗ?`)) return;
    await fetch(`/api/admin/books/${initial.id}`, { method: "DELETE" });
    router.push("/admin/books");
    router.refresh();
  }

  const publicHref =
    initial?.subjectSlug && initial?.primaryGradeNumber
      ? `/${initial.primaryGradeNumber}-klas/${initial.subjectSlug}/${slug}`
      : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {isEdit ? "Редагування книги" : "Нова книга"}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">
            Заповніть метадані, завантажте обкладинку або PDF
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {publicHref && (
            <Link
              href={publicHref}
              target="_blank"
              className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 text-xs font-semibold hover:border-[var(--accent)]"
            >
              <span>Переглянути на сайті</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
          {isEdit && (
            <Link
              href={`/admin/books/${initial!.id}/gdz`}
              className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
            >
              <Layers className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>Менеджер ГДЗ</span>
            </Link>
          )}
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {savedNotice && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Основні поля */}
        <div className="lg:col-span-2 space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold">Тип видання</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as "TEXTBOOK" | "WORKBOOK")}
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              >
                <option value="TEXTBOOK">Підручник</option>
                <option value="WORKBOOK">Робочий зошит</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold">Статус</label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "DRAFT" | "PUBLISHED" | "HIDDEN")
                }
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              >
                <option value="PUBLISHED">Опубліковано</option>
                <option value="DRAFT">Чернетка</option>
                <option value="HIDDEN">Приховано</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold">Назва книги</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Наприклад: Алгебра 8 клас (Істер, 2025)"
              className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold">URL slug (латиниця)</label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 font-mono text-xs focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold">Рік</label>
                <input
                  type="number"
                  required
                  value={year}
                  onChange={(e) => setYear(Number.parseInt(e.target.value, 10) || 2025)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold">Частина</label>
                <input
                  type="text"
                  value={part}
                  onChange={(e) => setPart(e.target.value)}
                  placeholder="Частина 1"
                  className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold">Предмет</label>
              <select
                required
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold">Видавництво</label>
              <select
                value={publisherId}
                onChange={(e) => setPublisherId(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
              >
                <option value="">Не вказано</option>
                {publishers.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold mb-1.5">Класи</span>
            <div className="flex flex-wrap gap-1.5">
              {grades.map((g) => {
                const selected = gradeIds.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGradeIds((prev) => toggleId(prev, g.id))}
                    className={`tap-target rounded-xl border px-3 text-xs font-semibold transition-colors ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
                    }`}
                  >
                    {g.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold mb-1.5">Автори</span>
            <div className="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2.5">
              {authors.map((a) => {
                const selected = authorIds.includes(a.id);
                return (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAuthorIds((prev) => toggleId(prev, a.id))}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                      selected
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)]"
                    }`}
                  >
                    {a.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold">Опис</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 text-sm"
            />
          </div>
        </div>

        {/* Обкладинка + PDF */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
            <h2 className="text-sm font-bold">Обкладинка</h2>
            {coverUrl ? (
              <div className="relative aspect-[3/4] w-36 overflow-hidden rounded-xl border border-[var(--border)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={coverUrl} alt="Обкладинка" className="h-full w-full object-cover" />
              </div>
            ) : (
              <div className="flex h-36 items-center justify-center rounded-xl border border-dashed border-[var(--border)] text-xs text-[var(--text-muted)]">
                Не завантажено
              </div>
            )}

            <label className="tap-target flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold hover:border-[var(--accent)]">
              {coverUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ImagePlus className="h-4 w-4" />
              )}
              <span>Завантажити обкладинку</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleCoverUpload}
                className="hidden"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
            <h2 className="text-sm font-bold">PDF-файл книги</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Чанкове завантаження (по 2 МБ) + опційна нарізка сторінок у WebP для швидкої читалки.
            </p>
            {pdfUrl && (
              <p className="truncate font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
                PDF підключено ({pdfPagesCount > 0 ? `${pdfPagesCount} стор. WebP` : "оригінал"})
              </p>
            )}

            {isEdit ? (
              <div className="space-y-2">
                <label className="tap-target flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--surface-muted)] px-4 text-xs font-semibold hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]">
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  <span>Завантажити PDF + нарізати WebP</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handlePdfUploadAndOptionalSlice(f, true);
                    }}
                    className="hidden"
                  />
                </label>

                <label className="tap-target flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold hover:border-[var(--accent)]">
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  <span>Тільки завантажити PDF</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handlePdfUploadAndOptionalSlice(f, false);
                    }}
                    className="hidden"
                  />
                </label>

                {pdfProgress && (
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[var(--accent)]">{pdfProgress}</p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--surface-muted)]">
                      <div
                        className="h-full bg-[var(--accent)] transition-all"
                        style={{ width: `${pdfPercent}%` }}
                      />
                    </div>
                  </div>
                )}

                {sliceProgress && (
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    {sliceProgress}
                  </p>
                )}
              </div>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                Збережіть книгу, щоб відкрити завантаження PDF.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="submit"
          disabled={saving}
          className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          <span>{isEdit ? "Зберегти зміни" : "Створити книгу"}</span>
        </button>

        {isEdit && (
          <button
            type="button"
            onClick={handleDelete}
            className="tap-target inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-400"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Видалити книгу</span>
          </button>
        )}
      </div>
    </form>
  );
}

"use client";

import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  FolderPlus,
  GripVertical,
  Loader2,
  Plus,
  Save,
  Trash2,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { groupGdzFiles } from "@/lib/gdz-parser";
import { slugifyTaskNumber } from "@/lib/translit";

interface SectionItem {
  id: string;
  title: string;
  sortOrder: number;
}

interface TaskImageItem {
  id: string;
  imageUrl: string;
  thumbUrl: string | null;
}

interface ExistingTask {
  id: string;
  number: string;
  slug: string;
  sectionId: string | null;
  bookPage: number | null;
  textMarkdown: string | null;
  hintMarkdown?: string | null;
  videoUrl?: string | null;
  sortOrder: number;
  images: TaskImageItem[];
}

interface StagedTask {
  tempId: string;
  number: string;
  sectionId: string;
  bookPage: string;
  files: File[];
}

export function GdzManager({
  bookId,
  bookTitle,
}: {
  bookId: string;
  bookTitle: string;
}) {
  const [sections, setSections] = useState<SectionItem[]>([]);
  const [tasks, setTasks] = useState<ExistingTask[]>([]);
  const [loading, setLoading] = useState(true);

  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [stagedTasks, setStagedTasks] = useState<StagedTask[]>([]);
  const [ignoredFiles, setIgnoredFiles] = useState<string[]>([]);
  const [defaultSectionId, setDefaultSectionId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);

  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  // Ручне додавання текстового завдання (Markdown + KaTeX)
  const [manualNumber, setManualNumber] = useState("");
  const [manualPage, setManualPage] = useState("");
  const [manualSectionId, setManualSectionId] = useState("");
  const [manualText, setManualText] = useState("");
  const [manualHint, setManualHint] = useState("");
  const [manualVideoUrl, setManualVideoUrl] = useState("");
  const [bulkJsonText, setBulkJsonText] = useState("");
  const [bulkStatus, setBulkStatus] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/books/${bookId}/gdz`);
      if (res.ok) {
        const data = (await res.json()) as {
          sections: SectionItem[];
          tasks: ExistingTask[];
        };
        setSections(data.sections);
        setTasks(data.tasks);
      }
    } finally {
      setLoading(false);
    }
  }, [bookId]);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/books/${bookId}/gdz`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setSections(data.sections);
        setTasks(data.tasks);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [bookId]);

  function handleFilesSelected(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    const byName = new Map<string, File>();
    for (const f of files) {
      byName.set(f.name, f);
    }

    const grouped = groupGdzFiles(files.map((f) => f.name));
    setIgnoredFiles(grouped.ignored);

    const staged: StagedTask[] = grouped.tasks.map((g, idx) => ({
      tempId: `${g.slug}-${idx}-${Date.now()}`,
      number: g.number,
      sectionId: defaultSectionId,
      bookPage: "",
      files: g.files
        .map((meta) => byName.get(meta.filename))
        .filter((f): f is File => Boolean(f)),
    }));

    setStagedTasks(staged);
  }

  async function handleAddSection(e: React.FormEvent) {
    e.preventDefault();
    if (!newSectionTitle.trim()) return;
    const res = await fetch(`/api/admin/books/${bookId}/gdz`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_section",
        sectionTitle: newSectionTitle.trim(),
      }),
    });
    if (res.ok) {
      setNewSectionTitle("");
      await loadData();
    }
  }

  async function handleCommitStaged() {
    if (stagedTasks.length === 0) return;
    setUploading(true);
    setUploadProgress("Підготовка до завантаження зображень...");

    try {
      const totalFiles = stagedTasks.reduce((sum, t) => sum + t.files.length, 0);
      let uploadedFiles = 0;

      const payloadTasks = [];

      for (const task of stagedTasks) {
        const uploadedImages = [];
        for (const file of task.files) {
          const fd = new FormData();
          fd.append("file", file);
          fd.append("folder", `gdz/${bookId}`);
          const res = await fetch("/api/admin/upload/image", { method: "POST", body: fd });
          if (res.ok) {
            const imgData = (await res.json()) as {
              url: string;
              thumbUrl: string;
              width: number;
              height: number;
            };
            uploadedImages.push({
              imageUrl: imgData.url,
              thumbUrl: imgData.thumbUrl,
              width: imgData.width,
              height: imgData.height,
            });
          }
          uploadedFiles += 1;
          setUploadProgress(`Завантажено фото: ${uploadedFiles} / ${totalFiles}`);
        }

        payloadTasks.push({
          number: task.number.trim(),
          sectionId: task.sectionId || null,
          bookPage: task.bookPage ? Number.parseInt(task.bookPage, 10) : null,
          images: uploadedImages,
        });
      }

      setUploadProgress("Збереження завдань у базу...");
      const saveRes = await fetch(`/api/admin/books/${bookId}/gdz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks: payloadTasks }),
      });

      if (saveRes.ok) {
        setStagedTasks([]);
        setIgnoredFiles([]);
        setUploadProgress(null);
        await loadData();
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleCreateManualTask(e: React.FormEvent) {
    e.preventDefault();
    if (!manualNumber.trim()) return;
    const res = await fetch(`/api/admin/books/${bookId}/gdz`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tasks: [
          {
            number: manualNumber.trim(),
            sectionId: manualSectionId || null,
            bookPage: manualPage ? Number.parseInt(manualPage, 10) : null,
            textMarkdown: manualText || null,
            hintMarkdown: manualHint || null,
            videoUrl: manualVideoUrl.trim() || null,
            images: [],
          },
        ],
      }),
    });
    if (res.ok) {
      setManualNumber("");
      setManualPage("");
      setManualText("");
      setManualHint("");
      setManualVideoUrl("");
      await loadData();
    }
  }

  async function handleBulkImport(e: React.FormEvent) {
    e.preventDefault();
    setBulkStatus(null);
    const raw = bulkJsonText.trim();
    if (!raw) return;
    try {
      let parsedTasks: Array<{
        number: string;
        bookPage?: number | null;
        textMarkdown?: string | null;
        hintMarkdown?: string | null;
        videoUrl?: string | null;
      }> = [];
      if (raw.startsWith("[") || raw.startsWith("{")) {
        const json = JSON.parse(raw) as unknown;
        const arr = Array.isArray(json)
          ? json
          : Array.isArray((json as { tasks?: unknown[] }).tasks)
            ? (json as { tasks: unknown[] }).tasks
            : [];
        parsedTasks = arr
          .map((item) => {
            const o = item as Record<string, unknown>;
            return {
              number: String(o.number ?? "").trim(),
              bookPage: o.bookPage ? Number(o.bookPage) : null,
              textMarkdown: typeof o.textMarkdown === "string" ? o.textMarkdown : null,
              hintMarkdown: typeof o.hintMarkdown === "string" ? o.hintMarkdown : null,
              videoUrl: typeof o.videoUrl === "string" ? o.videoUrl : null,
            };
          })
          .filter((t) => t.number.length > 0);
      } else {
        // Markdown blocks separated by "## Задача <N>" or "## <N>"
        const chunks = raw.split(/\n(?=##\s+)/g);
        for (const chunk of chunks) {
          const lines = chunk.trim().split("\n");
          const heading = lines[0]?.replace(/^##\s*(Задача|№)?\s*/i, "").trim();
          if (!heading) continue;
          const body = lines.slice(1).join("\n").trim();
          parsedTasks.push({ number: heading, textMarkdown: body || null });
        }
      }
      if (parsedTasks.length === 0) {
        setBulkStatus("Не знайдено завдань у введеному тексті.");
        return;
      }
      const res = await fetch(`/api/admin/books/${bookId}/gdz`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasks: parsedTasks.map((t) => ({
            number: t.number,
            sectionId: manualSectionId || null,
            bookPage: t.bookPage ?? null,
            textMarkdown: t.textMarkdown ?? null,
            hintMarkdown: t.hintMarkdown ?? null,
            videoUrl: t.videoUrl ?? null,
            images: [],
          })),
        }),
      });
      if (res.ok) {
        setBulkStatus(`Імпортовано завдань: ${parsedTasks.length}`);
        setBulkJsonText("");
        await loadData();
      } else {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setBulkStatus(err.error ?? "Помилка імпорту");
      }
    } catch {
      setBulkStatus("Некоректний JSON або Markdown");
    }
  }

  async function handleUpdateTask(task: ExistingTask) {
    await fetch(`/api/admin/books/${bookId}/gdz`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update",
        taskId: task.id,
        number: task.number,
        sectionId: task.sectionId,
        bookPage: task.bookPage,
        textMarkdown: task.textMarkdown,
        hintMarkdown: task.hintMarkdown ?? null,
        videoUrl: task.videoUrl ?? null,
      }),
    });
    setEditingTaskId(null);
    await loadData();
  }

  async function handleBulkDelete() {
    if (selectedIds.size === 0) return;
    if (!window.confirm(`Видалити вибрані завдання (${selectedIds.size})?`)) return;
    await fetch(`/api/admin/books/${bookId}/gdz`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taskIds: Array.from(selectedIds) }),
    });
    setSelectedIds(new Set());
    await loadData();
  }

  async function reorderList(nextTasks: ExistingTask[]) {
    setTasks(nextTasks);
    await fetch(`/api/admin/books/${bookId}/gdz`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "reorder",
        orderedTaskIds: nextTasks.map((t) => t.id),
      }),
    });
  }

  function moveTask(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= tasks.length) return;
    const copy = [...tasks];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    reorderList(copy);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Менеджер ГДЗ</h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)]">{bookTitle}</p>
        </div>
        <Link
          href={`/admin/books/${bookId}`}
          className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Назад до книги</span>
        </Link>
      </div>

      {/* Розділи */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <h2 className="text-sm font-bold">Розділи / параграфи ({sections.length})</h2>
        <form onSubmit={handleAddSection} className="flex flex-wrap gap-2">
          <input
            type="text"
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            placeholder="Напр.: Розділ 1. Раціональні вирази"
            className="h-11 flex-1 min-w-[220px] rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm"
          />
          <button
            type="submit"
            className="tap-target inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface-muted)] px-4 text-xs font-semibold hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
          >
            <FolderPlus className="h-4 w-4" aria-hidden="true" />
            <span>Додати розділ</span>
          </button>
        </form>
        {sections.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <span
                key={s.id}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium"
              >
                {s.title}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Масовий Drag & Drop */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold">Масове завантаження зображень ГДЗ</h2>
            <p className="text-xs text-[var(--text-muted)]">
              Назви файлів розпізнаються автоматично: <code>345.jpg</code>, <code>3.15.png</code>,{" "}
              <code>345-1.jpg + 345-2.jpg</code>, <code>12(а).webp</code>.
            </p>
          </div>
          {sections.length > 0 && (
            <select
              aria-label="Розділ за замовчуванням"
              value={defaultSectionId}
              onChange={(e) => setDefaultSectionId(e.target.value)}
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs"
            >
              <option value="">Без розділу</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          )}
        </div>

        <label
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            if (e.dataTransfer.files.length > 0) {
              handleFilesSelected(e.dataTransfer.files);
            }
          }}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[var(--border)] bg-[var(--bg)] p-6 text-center transition-colors hover:border-[var(--accent)]"
        >
          <UploadCloud className="h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
          <span className="text-sm font-semibold">
            Перетягніть сотні фото сюди або натисніть для вибору
          </span>
          <span className="text-xs text-[var(--text-muted)]">JPG, PNG, WebP</span>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                handleFilesSelected(e.target.files);
              }
            }}
            className="hidden"
          />
        </label>

        {ignoredFiles.length > 0 && (
          <p className="text-xs text-amber-700 dark:text-amber-400">
            Пропущено (не вдалося визначити номер): {ignoredFiles.join(", ")}
          </p>
        )}

        {stagedTasks.length > 0 && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold">
                Розпізнано завдань: {stagedTasks.length}. Перевірте номери перед завантаженням:
              </p>
              <button
                type="button"
                disabled={uploading}
                onClick={handleCommitStaged}
                className="tap-target inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-xs font-semibold text-white hover:bg-[var(--accent-hover)] disabled:opacity-60"
              >
                {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Завантажити та зберегти ({stagedTasks.length})</span>
              </button>
            </div>

            {uploadProgress && (
              <p className="text-xs font-medium text-[var(--accent)]">{uploadProgress}</p>
            )}

            <div className="max-h-80 space-y-2 overflow-y-auto pr-1">
              {stagedTasks.map((st, idx) => (
                <div
                  key={st.tempId}
                  className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2.5 text-xs"
                >
                  <input
                    type="text"
                    value={st.number}
                    onChange={(e) =>
                      setStagedTasks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, number: e.target.value } : item
                        )
                      )
                    }
                    aria-label="Номер завдання"
                    className="h-9 w-24 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 font-mono font-semibold"
                  />
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    /{slugifyTaskNumber(st.number)}
                  </span>
                  <select
                    value={st.sectionId}
                    onChange={(e) =>
                      setStagedTasks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, sectionId: e.target.value } : item
                        )
                      )
                    }
                    className="h-9 flex-1 min-w-[140px] rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2"
                  >
                    <option value="">Без розділу</option>
                    {sections.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    placeholder="Стор."
                    value={st.bookPage}
                    onChange={(e) =>
                      setStagedTasks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, bookPage: e.target.value } : item
                        )
                      )
                    }
                    className="h-9 w-16 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2 font-mono"
                  />
                  <span className="text-[11px] text-[var(--text-muted)]">
                    Фото: {st.files.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setStagedTasks((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Прибрати зі списку"
                    className="rounded-lg p-1.5 text-[var(--text-muted)] hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Ручне додавання текстового розв'язку (KaTeX) */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <h2 className="text-sm font-bold">Додати текстовий розв&apos;язок (Markdown + KaTeX)</h2>
        <form onSubmit={handleCreateManualTask} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              required
              value={manualNumber}
              onChange={(e) => setManualNumber(e.target.value)}
              placeholder="Номер (напр. 345)"
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-sm"
            />
            <select
              value={manualSectionId}
              onChange={(e) => setManualSectionId(e.target.value)}
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-sm"
            >
              <option value="">Без розділу</option>
              {sections.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
            <input
              type="number"
              value={manualPage}
              onChange={(e) => setManualPage(e.target.value)}
              placeholder="Сторінка в підручнику"
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 font-mono text-sm"
            />
          </div>
          <textarea
            rows={3}
            value={manualText}
            onChange={(e) => setManualText(e.target.value)}
            placeholder="Текст розв'язку з формулами KaTeX, напр. $$x^2 - 5x + 6 = 0$$"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs sm:text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={manualHint}
              onChange={(e) => setManualHint(e.target.value)}
              placeholder="Підказка (крок 1, необов'язково)"
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
            />
            <input
              type="url"
              value={manualVideoUrl}
              onChange={(e) => setManualVideoUrl(e.target.value)}
              placeholder="Посилання на відеорозбір (YouTube, необов'язково)"
              className="h-11 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-xs sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className="tap-target inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-hover)]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Додати завдання</span>
          </button>
        </form>
      </section>

      {/* Масовий імпорт ГДЗ з JSON або Markdown (#49) */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <h2 className="text-sm font-bold">Швидкий імпорт ГДЗ (JSON або Markdown)</h2>
        <p className="text-xs text-[var(--text-muted)]">
          Вставте JSON-масив <code>{`[{"number":"12","bookPage":15,"textMarkdown":"...","hintMarkdown":"..."}]`}</code> або Markdown з заголовками <code>## 12</code>.
        </p>
        <form onSubmit={handleBulkImport} className="space-y-2.5">
          <textarea
            rows={4}
            value={bulkJsonText}
            onChange={(e) => setBulkJsonText(e.target.value)}
            placeholder='[{"number":"1","bookPage":5,"textMarkdown":"Відповідь: 42"}]'
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 font-mono text-xs"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 text-xs font-semibold hover:border-[var(--accent)]"
            >
              <UploadCloud className="h-4 w-4" aria-hidden="true" />
              <span>Імпортувати</span>
            </button>
            {bulkStatus && <span className="text-xs font-semibold text-[var(--accent)]">{bulkStatus}</span>}
          </div>
        </form>
      </section>

      {/* Таблиця існуючих завдань */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold">Усі завдання ({tasks.length})</h2>
          {selectedIds.size > 0 && (
            <button
              type="button"
              onClick={handleBulkDelete}
              className="tap-target inline-flex items-center gap-1.5 rounded-xl border border-red-300 bg-red-50 px-3.5 text-xs font-semibold text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Видалити вибрані ({selectedIds.size})</span>
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-sm text-[var(--text-muted)]">Завантаження...</p>
        ) : tasks.length === 0 ? (
          <p className="text-sm text-[var(--text-muted)]">Поки немає жодного ГДЗ-завдання.</p>
        ) : (
          <div className="space-y-2">
            {tasks.map((task, idx) => {
              const isEditing = editingTaskId === task.id;
              const isChecked = selectedIds.has(task.id);
              return (
                <div
                  key={task.id}
                  draggable
                  onDragStart={() => setDraggedId(task.id)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (!draggedId || draggedId === task.id) return;
                    const fromIdx = tasks.findIndex((t) => t.id === draggedId);
                    if (fromIdx === -1) return;
                    const copy = [...tasks];
                    const [moved] = copy.splice(fromIdx, 1);
                    copy.splice(idx, 0, moved);
                    setDraggedId(null);
                    reorderList(copy);
                  }}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() =>
                          setSelectedIds((prev) => {
                            const next = new Set(prev);
                            if (next.has(task.id)) next.delete(task.id);
                            else next.add(task.id);
                            return next;
                          })
                        }
                        aria-label={`Вибрати завдання ${task.number}`}
                        className="h-4 w-4 accent-[var(--accent)]"
                      />
                      <GripVertical
                        className="hidden sm:block h-4 w-4 cursor-grab text-[var(--text-muted)]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-sm font-bold text-[var(--accent)]">
                        №{task.number}
                      </span>
                      <span className="text-xs text-[var(--text-muted)]">
                        {sections.find((s) => s.id === task.sectionId)?.title || "Без розділу"}
                      </span>
                      {task.bookPage && (
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          · стор. {task.bookPage}
                        </span>
                      )}
                      {task.images.length > 0 && (
                        <span className="text-[11px] text-[var(--text-muted)]">
                          · {task.images.length} фото
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveTask(idx, -1)}
                        aria-label="Перемістити вгору"
                        className="tap-target inline-flex items-center justify-center rounded-lg border border-[var(--border)] px-2 disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === tasks.length - 1}
                        onClick={() => moveTask(idx, 1)}
                        aria-label="Перемістити вниз"
                        className="tap-target inline-flex items-center justify-center rounded-lg border border-[var(--border)] px-2 disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingTaskId(isEditing ? null : task.id)}
                        className="tap-target rounded-lg border border-[var(--border)] px-3 text-xs font-semibold hover:border-[var(--accent)]"
                      >
                        {isEditing ? "Згорнути" : "Редагувати"}
                      </button>
                    </div>
                  </div>

                  {isEditing && (
                    <div className="space-y-2 border-t border-[var(--border)] pt-2">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={task.number}
                          onChange={(e) =>
                            setTasks((prev) =>
                              prev.map((t) =>
                                t.id === task.id ? { ...t, number: e.target.value } : t
                              )
                            )
                          }
                          className="h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-sm"
                        />
                        <select
                          value={task.sectionId ?? ""}
                          onChange={(e) =>
                            setTasks((prev) =>
                              prev.map((t) =>
                                t.id === task.id
                                  ? { ...t, sectionId: e.target.value || null }
                                  : t
                              )
                            )
                          }
                          className="h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs"
                        >
                          <option value="">Без розділу</option>
                          {sections.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                        <input
                          type="number"
                          placeholder="Сторінка"
                          value={task.bookPage ?? ""}
                          onChange={(e) =>
                            setTasks((prev) =>
                              prev.map((t) =>
                                t.id === task.id
                                  ? {
                                      ...t,
                                      bookPage: e.target.value
                                        ? Number.parseInt(e.target.value, 10)
                                        : null,
                                    }
                                  : t
                              )
                            )
                          }
                          className="h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 font-mono text-sm"
                        />
                      </div>
                      <textarea
                        rows={4}
                        value={task.textMarkdown ?? ""}
                        onChange={(e) =>
                          setTasks((prev) =>
                            prev.map((t) =>
                              t.id === task.id ? { ...t, textMarkdown: e.target.value } : t
                            )
                          )
                        }
                        placeholder="Текстовий розв'зок (Markdown + KaTeX)"
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 font-mono text-xs"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={task.hintMarkdown ?? ""}
                          onChange={(e) =>
                            setTasks((prev) =>
                              prev.map((t) =>
                                t.id === task.id ? { ...t, hintMarkdown: e.target.value } : t
                              )
                            )
                          }
                          placeholder="Підказка (крок 1)"
                          className="h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs"
                        />
                        <input
                          type="url"
                          value={task.videoUrl ?? ""}
                          onChange={(e) =>
                            setTasks((prev) =>
                              prev.map((t) =>
                                t.id === task.id ? { ...t, videoUrl: e.target.value } : t
                              )
                            )
                          }
                          placeholder="URL відеорозбору"
                          className="h-10 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-xs"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handleUpdateTask(task)}
                        className="tap-target inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 text-xs font-semibold text-white"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>Зберегти завдання</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

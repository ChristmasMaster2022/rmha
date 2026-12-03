import fs from "node:fs";
import path from "node:path";
import { REAL_BOOKS_8, REAL_GRADES, REAL_SUBJECTS } from "./catalog-8-klas";
import { getStaticGdzCount, getStaticGdzForBook } from "./gdz-data";
import {
  isDatabaseConfigured,
  isDbTemporarilyUnavailable,
  markDbUnavailable,
  prisma,
  withDbTimeout,
} from "./db";
import {
  prepareSearchFields,
  type PreparedSearchFields,
  scoreBookQuery,
  scorePreparedQuery,
} from "./fuzzy-search";

export interface CatalogGrade {
  number: number;
  slug: string;
  name: string;
  booksCount: number;
}

export interface CatalogSubject {
  name: string;
  slug: string;
  color: string;
  icon: string;
  sortOrder: number;
  booksCount: number;
}

export interface CatalogBook {
  id: string;
  slug: string;
  urlSlug: string;
  title: string;
  type: "TEXTBOOK" | "WORKBOOK";
  year: number;
  part: string | null;
  description: string | null;
  coverUrl: string | null;
  coverThumbUrl: string | null;
  pdfUrl: string | null;
  pdfPagesCount: number;
  pdfStatus: "NONE" | "PROCESSING" | "READY" | "ERROR";
  viewsCount: number;
  gdzCount: number;
  subjectName: string;
  subjectSlug: string;
  subjectColor: string;
  gradeNumbers: number[];
  authorNames: string[];
  publisherName: string | null;
  fileName: string | null;
  fileSizeBytes: number | null;
  hasPdf: boolean;
}

export interface CatalogGdzTaskSummary {
  id: string;
  number: string;
  slug: string;
  bookPage: number | null;
  sectionTitle: string | null;
}

export interface CatalogBookDetail extends CatalogBook {
  sections: {
    id: string;
    title: string;
    tasks: CatalogGdzTaskSummary[];
  }[];
  unsectionedTasks: CatalogGdzTaskSummary[];
  hasLocalPdf: boolean;
}

export interface CatalogBookPageItem {
  pageNumber: number;
  imageUrl: string;
  thumbUrl: string | null;
  width: number | null;
  height: number | null;
}

export interface CatalogReaderData {
  book: CatalogBook;
  pages: CatalogBookPageItem[];
  pdfApiUrl: string;
  hasLocalPdf: boolean;
}

export interface CatalogGdzTaskDetail {
  id: string;
  number: string;
  slug: string;
  bookPage: number | null;
  hintMarkdown: string | null;
  textMarkdown: string | null;
  videoUrl: string | null;
  sectionTitle: string | null;
  images: {
    id: string;
    imageUrl: string;
    thumbUrl: string | null;
    width: number | null;
    height: number | null;
  }[];
}

export interface BookListFilters {
  type?: "TEXTBOOK" | "WORKBOOK";
  year?: number;
  author?: string;
  hasGdz?: boolean;
  sort?: "popular" | "newest" | "title";
}

export interface SearchParamsInput {
  q?: string;
  grade?: number;
  subject?: string;
  type?: "TEXTBOOK" | "WORKBOOK";
  hasGdz?: boolean;
  limit?: number;
}

export interface SearchResults {
  books: CatalogBook[];
  subjects: CatalogSubject[];
  total: number;
}

let cachedLocalPdfMap: Map<string, string> | null = null;
let localPdfMapDir: string | undefined;
let localPdfMapExpiresAt = 0;

function getLocalPdfMap(): Map<string, string> | null {
  const dir = process.env.LOCAL_PDF_DIR;
  if (!dir || !fs.existsSync(dir)) return null;
  const now = Date.now();
  if (cachedLocalPdfMap && localPdfMapDir === dir && now < localPdfMapExpiresAt) {
    return cachedLocalPdfMap;
  }

  const baseDir = path.resolve(dir);
  const map = new Map<string, string>();
  try {
    for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) {
        map.set(entry.name, path.join(baseDir, entry.name));
      } else if (entry.isDirectory()) {
        const subDir = path.join(baseDir, entry.name);
        for (const sub of fs.readdirSync(subDir, { withFileTypes: true })) {
          if (sub.isFile() && sub.name.toLowerCase().endsWith(".pdf")) {
            if (!map.has(sub.name)) {
              map.set(sub.name, path.join(subDir, sub.name));
            }
          }
        }
      }
    }
    cachedLocalPdfMap = map;
    localPdfMapDir = dir;
    localPdfMapExpiresAt = now + FALLBACK_CACHE_TTL_MS;
    return map;
  } catch {
    return null;
  }
}

function resolveLocalPdfPath(fileName: string | null): string | null {
  if (!fileName) return null;
  const map = getLocalPdfMap();
  if (!map) return null;
  return map.get(path.basename(fileName)) ?? null;
}

const subjectBySlug = new Map(REAL_SUBJECTS.map((s) => [s.slug, s]));
const fallbackBookBySlug = new Map(REAL_BOOKS_8.map((b) => [b.slug, b]));

const FALLBACK_CACHE_TTL_MS = 60_000;
let cachedFallbackBooks: CatalogBook[] | null = null;
let fallbackCacheExpiresAt = 0;

const R2_PUBLIC_URL =
  process.env.S3_PUBLIC_URL || "https://pub-19c818fb7b514e2d8a3293912ad5e0da.r2.dev";

function mapFallbackBook(
  b: (typeof REAL_BOOKS_8)[number],
  localFilesSet: Set<string> | null
): CatalogBook {
  const subject = subjectBySlug.get(b.subjectSlug);
  const hasLocal = localFilesSet
    ? localFilesSet.has(path.basename(b.fileName))
    : Boolean(resolveLocalPdfPath(b.fileName));
  const hasR2 = b.gradeNumbers.some((g) => g >= 5 && g <= 9);

  return {
    id: b.id,
    slug: b.slug,
    urlSlug: b.urlSlug,
    title: b.title,
    type: b.type,
    year: b.year,
    part: b.part,
    description: b.description,
    coverUrl: hasR2 ? `${R2_PUBLIC_URL}/covers/${b.slug}.jpg` : null,
    coverThumbUrl: hasR2 ? `${R2_PUBLIC_URL}/covers/${b.slug}.thumb.jpg` : null,
    pdfUrl: hasR2 ? `${R2_PUBLIC_URL}/books/${b.slug}.pdf` : `/api/books/${b.slug}/pdf`,
    pdfPagesCount: 0,
    pdfStatus: "NONE",
    viewsCount: b.viewsCount,
    gdzCount: getStaticGdzCount(b.slug) || b.gdzCount,
    subjectName: b.subjectName,
    subjectSlug: b.subjectSlug,
    subjectColor: subject?.color ?? "#1E40AF",
    gradeNumbers: b.gradeNumbers,
    authorNames: b.authorNames,
    publisherName: null,
    fileName: b.fileName,
    fileSizeBytes: b.fileSizeBytes,
    hasPdf: hasLocal || hasR2,
  };
}

function getFallbackBooks(): CatalogBook[] {
  const now = Date.now();
  if (cachedFallbackBooks && now < fallbackCacheExpiresAt) {
    return cachedFallbackBooks;
  }

  const localMap = getLocalPdfMap();
  const localFilesSet = localMap ? new Set(localMap.keys()) : null;

  cachedFallbackBooks = REAL_BOOKS_8.map((b) => mapFallbackBook(b, localFilesSet));
  fallbackCacheExpiresAt = now + FALLBACK_CACHE_TTL_MS;
  return cachedFallbackBooks;
}

const DB_BOOKS_CACHE_TTL_MS = 60_000;
let cachedDbBooks: CatalogBook[] | null = null;
let dbBooksCacheExpiresAt = 0;
let cachedSearchPrep: WeakMap<CatalogBook, PreparedSearchFields> = new WeakMap();

export function invalidateCatalogCache(): void {
  cachedDbBooks = null;
  dbBooksCacheExpiresAt = 0;
  cachedFallbackBooks = null;
  fallbackCacheExpiresAt = 0;
  cachedSearchPrep = new WeakMap();
}

async function tryGetDbBooks(whereExtra?: Record<string, unknown>): Promise<CatalogBook[] | null> {
  if (!isDatabaseConfigured() || isDbTemporarilyUnavailable()) return null;
  const now = Date.now();
  if (!whereExtra && cachedDbBooks && now < dbBooksCacheExpiresAt) {
    return cachedDbBooks;
  }

  try {
    const rows = await withDbTimeout(
      prisma.book.findMany({
        where: { status: "PUBLISHED", ...whereExtra },
        include: {
          subject: true,
          publisher: true,
          grades: { include: { grade: true } },
          authors: { include: { author: true }, orderBy: { sortOrder: "asc" } },
          _count: { select: { tasks: true } },
        },
        orderBy: [{ viewsCount: "desc" }, { createdAt: "desc" }],
      }),
      4000
    );

    if (rows.length === 0 && !whereExtra) return null;

    const mapped = rows.map((row) => {
      const fb = fallbackBookBySlug.get(row.slug);
      return {
        id: row.id,
        slug: row.slug,
        urlSlug: fb?.urlSlug ?? row.slug,
        title: row.title,
        type: row.type,
        year: row.year,
        part: row.part,
        description: row.description,
        coverUrl: row.coverUrl,
        coverThumbUrl: row.coverThumbUrl,
        pdfUrl: row.pdfUrl ?? `/api/books/${row.slug}/pdf`,
        pdfPagesCount: row.pdfPagesCount,
        pdfStatus: row.pdfStatus,
        viewsCount: row.viewsCount,
        gdzCount: Math.max(row._count.tasks, getStaticGdzCount(row.slug)),
        subjectName: row.subject.name,
        subjectSlug: row.subject.slug,
        subjectColor: row.subject.color,
        gradeNumbers: row.grades.map((g) => g.grade.number).sort((a, b) => a - b),
        authorNames: row.authors.map((a) => a.author.name),
        publisherName: row.publisher?.name ?? null,
        fileName: fb?.fileName ?? null,
        fileSizeBytes: fb?.fileSizeBytes ?? null,
        hasPdf: Boolean(
          (row.pdfUrl && /^https?:\/\//i.test(row.pdfUrl)) ||
            resolveLocalPdfPath(fb?.fileName ?? null)
        ),
      };
    });

    if (!whereExtra) {
      cachedDbBooks = mapped;
      dbBooksCacheExpiresAt = now + DB_BOOKS_CACHE_TTL_MS;
    }

    return mapped;
  } catch {
    markDbUnavailable();
    return null;
  }
}

export async function getAllPublishedBooks(): Promise<CatalogBook[]> {
  const dbBooks = await tryGetDbBooks();
  const list = dbBooks ?? getFallbackBooks();
  return list.filter((b) => b.hasPdf);
}

function computeGradesFromBooks(books: CatalogBook[]): CatalogGrade[] {
  const counts = new Map<number, number>();
  for (const book of books) {
    for (const g of book.gradeNumbers) {
      counts.set(g, (counts.get(g) ?? 0) + 1);
    }
  }
  return REAL_GRADES.map((g) => ({
    ...g,
    booksCount: counts.get(g.number) ?? 0,
  }));
}

function computeSubjectsFromBooks(books: CatalogBook[], gradeNumber: number): CatalogSubject[] {
  const counts = new Map<string, number>();
  for (const book of books) {
    if (!book.gradeNumbers.includes(gradeNumber)) continue;
    counts.set(book.subjectSlug, (counts.get(book.subjectSlug) ?? 0) + 1);
  }
  return REAL_SUBJECTS.filter((s) => (counts.get(s.slug) ?? 0) > 0).map((s) => ({
    ...s,
    booksCount: counts.get(s.slug) ?? 0,
  }));
}

export async function getGradesWithCounts(): Promise<CatalogGrade[]> {
  const books = await getAllPublishedBooks();
  return computeGradesFromBooks(books);
}

export async function getGradeBySlug(gradeSlug: string): Promise<CatalogGrade | null> {
  const grades = await getGradesWithCounts();
  return grades.find((g) => g.slug === gradeSlug) ?? null;
}

export async function getSubjectsByGrade(gradeNumber: number): Promise<CatalogSubject[]> {
  const books = await getAllPublishedBooks();
  return computeSubjectsFromBooks(books, gradeNumber);
}

export async function getSubjectBySlug(subjectSlug: string): Promise<CatalogSubject | null> {
  const subj = subjectBySlug.get(subjectSlug);
  if (!subj) {
    if (isDatabaseConfigured() && !isDbTemporarilyUnavailable()) {
      try {
        const dbSubj = await withDbTimeout(
          prisma.subject.findUnique({ where: { slug: subjectSlug } }),
          4000
        );
        if (dbSubj) {
          return {
            name: dbSubj.name,
            slug: dbSubj.slug,
            color: dbSubj.color,
            icon: dbSubj.icon,
            sortOrder: dbSubj.sortOrder,
            booksCount: 0,
          };
        }
      } catch {
        markDbUnavailable();
        return null;
      }
    }
    return null;
  }
  return { ...subj, booksCount: 0 };
}

export async function getBooksByGradeAndSubject(
  gradeNumber: number,
  subjectSlug: string,
  filters: BookListFilters = {}
): Promise<{
  books: CatalogBook[];
  availableYears: number[];
  availableAuthors: string[];
}> {
  const allSubjectBooks = (await getAllPublishedBooks()).filter(
    (b) => b.gradeNumbers.includes(gradeNumber) && b.subjectSlug === subjectSlug
  );

  const availableYears = Array.from(new Set(allSubjectBooks.map((b) => b.year))).sort(
    (a, b) => b - a
  );
  const availableAuthors = Array.from(
    new Set(allSubjectBooks.flatMap((b) => b.authorNames))
  ).sort((a, b) => a.localeCompare(b, "uk"));

  let filtered = allSubjectBooks;
  if (filters.type) {
    filtered = filtered.filter((b) => b.type === filters.type);
  }
  if (filters.year) {
    filtered = filtered.filter((b) => b.year === filters.year);
  }
  if (filters.author) {
    const authorNorm = filters.author.toLowerCase();
    filtered = filtered.filter((b) =>
      b.authorNames.some((a) => a.toLowerCase().includes(authorNorm))
    );
  }
  if (filters.hasGdz) {
    filtered = filtered.filter((b) => b.gdzCount > 0);
  }

  const sort = filters.sort ?? "popular";
  filtered = [...filtered].sort((a, b) => {
    if (sort === "newest") return b.year - a.year || a.title.localeCompare(b.title, "uk");
    if (sort === "title") return a.title.localeCompare(b.title, "uk");
    return b.viewsCount - a.viewsCount || a.title.localeCompare(b.title, "uk");
  });

  return {
    books: filtered,
    availableYears,
    availableAuthors,
  };
}

export async function getBookDetail(
  gradeSlug: string,
  subjectSlug: string,
  bookSlug: string
): Promise<CatalogBookDetail | null> {
  const match = /^(\d{1,2})-klas$/.exec(gradeSlug);
  if (!match) return null;
  const gradeNumber = Number.parseInt(match[1], 10);
  if (gradeNumber < 1 || gradeNumber > 11) return null;

  const books = await getAllPublishedBooks();
  const matched = books.find(
    (b) =>
      b.gradeNumbers.includes(gradeNumber) &&
      b.subjectSlug === subjectSlug &&
      (b.urlSlug === bookSlug || b.slug === bookSlug)
  );
  if (!matched) return null;

  let sections: CatalogBookDetail["sections"] = [];
  let unsectionedTasks: CatalogGdzTaskSummary[] = [];

  const staticGdzPreload = getStaticGdzForBook(matched.slug);
  const staticCountPreload = staticGdzPreload
    ? staticGdzPreload.sections.reduce((acc, s) => acc + s.tasks.length, 0)
    : 0;

  if (staticGdzPreload && staticCountPreload >= 100) {
    sections = staticGdzPreload.sections.map((s, sIdx) => ({
      id: `static-sec-${matched.slug}-${sIdx}`,
      title: s.title,
      tasks: s.tasks.map((t) => ({
        id: `static-task-${matched.slug}-${t.slug}`,
        number: t.number,
        slug: t.slug,
        bookPage: t.bookPage,
        sectionTitle: s.title,
      })),
    }));
  } else if (isDatabaseConfigured() && !isDbTemporarilyUnavailable()) {
    try {
      const dbBook = await withDbTimeout(
        prisma.book.findUnique({
          where: { slug: matched.slug },
          include: {
            sections: {
              orderBy: { sortOrder: "asc" },
              include: {
                tasks: {
                  orderBy: { sortOrder: "asc" },
                  select: { id: true, number: true, slug: true, bookPage: true },
                },
              },
            },
            tasks: {
              where: { sectionId: null },
              orderBy: { sortOrder: "asc" },
              select: { id: true, number: true, slug: true, bookPage: true },
            },
          },
        }),
        4000
      );
      if (dbBook) {
        sections = dbBook.sections.map((s) => ({
          id: s.id,
          title: s.title,
          tasks: s.tasks.map((t) => ({
            id: t.id,
            number: t.number,
            slug: t.slug,
            bookPage: t.bookPage,
            sectionTitle: s.title,
          })),
        }));
        unsectionedTasks = dbBook.tasks.map((t) => ({
          id: t.id,
          number: t.number,
          slug: t.slug,
          bookPage: t.bookPage,
          sectionTitle: null,
        }));
      }
    } catch {
      markDbUnavailable();
    }
  }

  if (sections.length === 0 && unsectionedTasks.length === 0) {
    const staticGdz = getStaticGdzForBook(matched.slug);
    if (staticGdz) {
      sections = staticGdz.sections.map((s, sIdx) => ({
        id: `static-sec-${matched.slug}-${sIdx}`,
        title: s.title,
        tasks: s.tasks.map((t) => ({
          id: `static-task-${matched.slug}-${t.slug}`,
          number: t.number,
          slug: t.slug,
          bookPage: t.bookPage,
          sectionTitle: s.title,
        })),
      }));
    }
  } else {
    const staticGdz = getStaticGdzForBook(matched.slug);
    const dbTotal =
      sections.reduce((acc, s) => acc + s.tasks.length, 0) + unsectionedTasks.length;
    const staticTotal = staticGdz
      ? staticGdz.sections.reduce((acc, s) => acc + s.tasks.length, 0)
      : 0;
    if (staticGdz && staticTotal > dbTotal) {
      sections = staticGdz.sections.map((s, sIdx) => ({
        id: `static-sec-${matched.slug}-${sIdx}`,
        title: s.title,
        tasks: s.tasks.map((t) => ({
          id: `static-task-${matched.slug}-${t.slug}`,
          number: t.number,
          slug: t.slug,
          bookPage: t.bookPage,
          sectionTitle: s.title,
        })),
      }));
      unsectionedTasks = [];
    }
  }

  const totalGdz =
    sections.reduce((acc, s) => acc + s.tasks.length, 0) + unsectionedTasks.length;

  return {
    ...matched,
    gdzCount: totalGdz || matched.gdzCount,
    sections,
    unsectionedTasks,
    hasLocalPdf: Boolean(resolveLocalPdfPath(matched.fileName)),
  };
}

export async function getBookReaderData(
  gradeSlug: string,
  subjectSlug: string,
  bookSlug: string
): Promise<CatalogReaderData | null> {
  const detail = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!detail) return null;

  let pages: CatalogBookPageItem[] = [];
  if (detail.pdfPagesCount > 0 && isDatabaseConfigured() && !isDbTemporarilyUnavailable()) {
    try {
      const dbPages = await withDbTimeout(
        prisma.bookPage.findMany({
          where: { book: { slug: detail.slug } },
          orderBy: { pageNumber: "asc" },
          select: {
            pageNumber: true,
            imageUrl: true,
            thumbUrl: true,
            width: true,
            height: true,
          },
        }),
        4000
      );
      pages = dbPages;
    } catch {
      markDbUnavailable();
    }
  }

  return {
    book: detail,
    pages,
    pdfApiUrl:
      detail.pdfUrl && /^https?:\/\//i.test(detail.pdfUrl)
        ? detail.pdfUrl
        : `/api/books/${encodeURIComponent(detail.slug)}/pdf`,
    hasLocalPdf: detail.hasLocalPdf,
  };
}

export function deriveHintFromMarkdown(md: string | null): string | null {
  if (!md) return null;
  const fullTrimmed = md.trim();
  if (!fullTrimmed) return null;

  const cleaned = fullTrimmed
    .split(/\n+/)
    .map((l) =>
      l
        .replace(/\*\*Відповідь\s*:[\s\S]*$/i, "")
        .replace(/(?:^|\s)Відповідь\s*:[\s\S]*$/i, "")
        .trim()
    )
    .filter((l) => l.length > 0 && !/^\*\*Відповідь\b/i.test(l));

  if (cleaned.length === 0) return null;

  const first = cleaned[0];
  let candidate = first;

  if (cleaned.length === 1) {
    const tokens =
      first.match(
        /\$\$[\s\S]+?\$\$|\$[^$\n]+\$|\*\*[^*\n]+\*\*|\*[^*\n]+\*|\s+|[^\s$*]+|[$*]/g
      ) ?? [first];
    if (first.length > 100) {
      let acc = "";
      for (const tok of tokens) {
        if (acc.length + tok.length > 100 && acc.trim().length > 0) {
          break;
        }
        acc += tok;
      }
      candidate = acc.trim();
      if (candidate.length > 0 && candidate.length < first.length) {
        candidate = `${candidate}…`;
      }
    }
  }

  const singleDollars = (candidate.replace(/\$\$/g, "").match(/\$/g) ?? []).length;
  const boldMarkers = (candidate.match(/\*\*/g) ?? []).length;
  if (singleDollars % 2 !== 0 || boldMarkers % 2 !== 0) {
    return null;
  }

  if (candidate.replace(/…$/, "").trim() === fullTrimmed) {
    return null;
  }

  return candidate || null;
}

export async function getBookGdzTask(
  gradeSlug: string,
  subjectSlug: string,
  bookSlug: string,
  taskSlug: string
): Promise<{
  book: CatalogBookDetail;
  task: CatalogGdzTaskDetail;
  prevTask: CatalogGdzTaskSummary | null;
  nextTask: CatalogGdzTaskSummary | null;
} | null> {
  const book = await getBookDetail(gradeSlug, subjectSlug, bookSlug);
  if (!book) return null;

  const flatTasks: CatalogGdzTaskSummary[] = [
    ...book.sections.flatMap((s) => s.tasks),
    ...book.unsectionedTasks,
  ];
  const currentIdx = flatTasks.findIndex((t) => t.slug === taskSlug);
  if (currentIdx === -1) return null;

  const currentSummary = flatTasks[currentIdx];
  const prevTask = currentIdx > 0 ? flatTasks[currentIdx - 1] : null;
  const nextTask = currentIdx < flatTasks.length - 1 ? flatTasks[currentIdx + 1] : null;

  const staticGdz = getStaticGdzForBook(book.slug);
  const staticMatch = staticGdz?.sections
    .flatMap((s) => s.tasks.map((t) => ({ ...t, sectionTitle: s.title })))
    .find((t) => t.slug === currentSummary.slug);

  let detailTask: CatalogGdzTaskDetail = {
    id: currentSummary.id,
    number: currentSummary.number,
    slug: currentSummary.slug,
    bookPage: staticMatch?.bookPage ?? currentSummary.bookPage,
    hintMarkdown: deriveHintFromMarkdown(staticMatch?.textMarkdown ?? null),
    textMarkdown: staticMatch?.textMarkdown ?? null,
    videoUrl: null,
    sectionTitle: staticMatch?.sectionTitle ?? currentSummary.sectionTitle,
    images: [],
  };

  if (
    !currentSummary.id.startsWith("static-task-") &&
    isDatabaseConfigured() &&
    !isDbTemporarilyUnavailable()
  ) {
    try {
      const dbTask = await withDbTimeout(
        prisma.gdzTask.findUnique({
          where: { id: currentSummary.id },
          include: {
            section: { select: { title: true } },
            images: { orderBy: { sortOrder: "asc" } },
          },
        }),
        4000
      );
      if (dbTask) {
        detailTask = {
          id: dbTask.id,
          number: dbTask.number,
          slug: dbTask.slug,
          bookPage: dbTask.bookPage,
          hintMarkdown: dbTask.hintMarkdown ?? deriveHintFromMarkdown(dbTask.textMarkdown),
          textMarkdown: dbTask.textMarkdown,
          videoUrl: dbTask.videoUrl ?? null,
          sectionTitle: dbTask.section?.title ?? null,
          images: dbTask.images.map((img) => ({
            id: img.id,
            imageUrl: img.imageUrl,
            thumbUrl: img.thumbUrl,
            width: img.width,
            height: img.height,
          })),
        };
      }
    } catch {
      markDbUnavailable();
    }
  }

  return {
    book,
    task: detailTask,
    prevTask,
    nextTask,
  };
}

export async function findPdfFileByBookSlug(slug: string): Promise<{
  book: CatalogBook;
  localPath: string | null;
} | null> {
  const books = await getAllPublishedBooks();
  const book = books.find((b) => b.slug === slug || b.urlSlug === slug);
  if (!book) return null;
  return {
    book,
    localPath: resolveLocalPdfPath(book.fileName),
  };
}

export async function getHomeCatalogData(): Promise<{
  grades: CatalogGrade[];
  subjects8: CatalogSubject[];
  subjectsByGrade: Record<number, CatalogSubject[]>;
  availableGrades: number[];
  validSlugs: string[];
  popularBooks: CatalogBook[];
  newestBooks: CatalogBook[];
  totalBooks: number;
  totalSubjects: number;
}> {
  const books = await getAllPublishedBooks();
  const grades = computeGradesFromBooks(books);
  const subjects8 = computeSubjectsFromBooks(books, 8);
  const availableGrades = grades.filter((g) => g.booksCount > 0).map((g) => g.number);
  const subjectsByGrade: Record<number, CatalogSubject[]> = {};
  for (const g of availableGrades) {
    subjectsByGrade[g] = computeSubjectsFromBooks(books, g);
  }
  const availableBooks = books.filter((b) => b.hasPdf);

  const popularBooks = [...availableBooks]
    .sort((a, b) => b.viewsCount - a.viewsCount || a.title.localeCompare(b.title, "uk"))
    .slice(0, 8);

  const newestBooks = [...availableBooks]
    .sort((a, b) => b.year - a.year || b.id.localeCompare(a.id))
    .slice(0, 8);

  return {
    grades,
    subjects8,
    subjectsByGrade,
    availableGrades,
    validSlugs: availableBooks.map((b) => b.slug),
    popularBooks,
    newestBooks,
    totalBooks: availableBooks.length,
    totalSubjects: REAL_SUBJECTS.length,
  };
}

export async function searchCatalog(params: SearchParamsInput): Promise<SearchResults> {
  const limit = Math.min(Math.max(params.limit ?? 24, 1), 100);
  const allBooks = await getAllPublishedBooks();
  let books = allBooks;

  if (params.grade) {
    books = books.filter((b) => b.gradeNumbers.includes(params.grade!));
  }
  if (params.subject) {
    books = books.filter((b) => b.subjectSlug === params.subject);
  }
  if (params.type) {
    books = books.filter((b) => b.type === params.type);
  }
  if (params.hasGdz) {
    books = books.filter((b) => b.gdzCount > 0);
  }

  const q = (params.q ?? "").trim();
  let matchedSubjects: CatalogSubject[] = [];

  if (q) {
    const scoredBooks = books
      .map((book) => {
        let prepared = cachedSearchPrep.get(book);
        if (!prepared) {
          prepared = prepareSearchFields({
            title: book.title,
            subjectName: book.subjectName,
            authors: book.authorNames,
            grades: book.gradeNumbers,
            year: book.year,
          });
          cachedSearchPrep.set(book, prepared);
        }
        return {
          book,
          score: scorePreparedQuery(q, prepared),
        };
      })
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || b.book.viewsCount - a.book.viewsCount);

    books = scoredBooks.map((item) => item.book);

    const allSubjects = computeSubjectsFromBooks(allBooks, params.grade ?? 8);
    matchedSubjects = allSubjects
      .map((subject) => ({
        subject,
        score: scoreBookQuery(q, {
          title: subject.name,
          subjectName: subject.name,
          authors: [],
          grades: [8],
          year: 2025,
        }),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5)
      .map((item) => item.subject);
  }

  return {
    books: books.slice(0, limit),
    subjects: matchedSubjects,
    total: books.length,
  };
}

export async function incrementBookView(bookSlug: string): Promise<void> {
  if (!isDatabaseConfigured() || isDbTemporarilyUnavailable()) return;
  try {
    await withDbTimeout(
      prisma.book.updateMany({
        where: { slug: bookSlug },
        data: { viewsCount: { increment: 1 } },
      }),
      4000
    );
  } catch {
    markDbUnavailable();
  }
}

export async function incrementGdzTaskView(taskId: string): Promise<void> {
  if (!isDatabaseConfigured() || isDbTemporarilyUnavailable()) return;
  try {
    await withDbTimeout(
      prisma.gdzTask.updateMany({
        where: { id: taskId },
        data: { viewsCount: { increment: 1 } },
      }),
      4000
    );
  } catch {
    markDbUnavailable();
  }
}

export async function getBooksBySlugs(slugs: string[]): Promise<CatalogBook[]> {
  if (slugs.length === 0) return [];
  const allBooks = await getAllPublishedBooks();
  const bySlug = new Map(allBooks.map((b) => [b.slug, b]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((b): b is CatalogBook => Boolean(b));
}

export { formatFileSize } from "./format";

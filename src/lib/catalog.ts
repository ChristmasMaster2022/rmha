import fs from "node:fs";
import path from "node:path";
import { REAL_BOOKS_8, REAL_GRADES, REAL_SUBJECTS } from "./catalog-8-klas";
import { isDatabaseConfigured, prisma } from "./db";
import { scoreBookQuery } from "./fuzzy-search";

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

function resolveLocalPdfPath(fileName: string | null): string | null {
  if (!fileName) return null;
  const dir = process.env.LOCAL_PDF_DIR;
  if (!dir) return null;
  const baseDir = path.resolve(dir);
  const fullPath = path.resolve(baseDir, path.basename(fileName));
  if (!fullPath.startsWith(baseDir + path.sep) && fullPath !== baseDir) {
    return null;
  }
  return fs.existsSync(fullPath) ? fullPath : null;
}

const subjectBySlug = new Map(REAL_SUBJECTS.map((s) => [s.slug, s]));
const fallbackBookBySlug = new Map(REAL_BOOKS_8.map((b) => [b.slug, b]));

function mapFallbackBook(b: (typeof REAL_BOOKS_8)[number]): CatalogBook {
  const subject = subjectBySlug.get(b.subjectSlug);
  const hasLocal = Boolean(resolveLocalPdfPath(b.fileName));
  return {
    id: b.id,
    slug: b.slug,
    urlSlug: b.urlSlug,
    title: b.title,
    type: b.type,
    year: b.year,
    part: b.part,
    description: b.description,
    coverUrl: null,
    coverThumbUrl: null,
    pdfUrl: `/api/books/${b.slug}/pdf`,
    pdfPagesCount: 0,
    pdfStatus: "NONE",
    viewsCount: b.viewsCount,
    gdzCount: b.gdzCount,
    subjectName: b.subjectName,
    subjectSlug: b.subjectSlug,
    subjectColor: subject?.color ?? "#1E40AF",
    gradeNumbers: b.gradeNumbers,
    authorNames: b.authorNames,
    publisherName: null,
    fileName: b.fileName,
    fileSizeBytes: b.fileSizeBytes,
    hasPdf: hasLocal || true,
  };
}

function getFallbackBooks(): CatalogBook[] {
  return REAL_BOOKS_8.map(mapFallbackBook);
}

let dbUnavailableUntil = 0;
const DB_RETRY_COOLDOWN_MS = 30_000;

function withTimeout<T>(promise: Promise<T>, ms = 1200): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("DB_TIMEOUT")), ms)
    ),
  ]);
}

async function tryGetDbBooks(whereExtra?: Record<string, unknown>): Promise<CatalogBook[] | null> {
  if (!isDatabaseConfigured()) return null;
  if (Date.now() < dbUnavailableUntil) return null;
  try {
    const count = await withTimeout(prisma.book.count({ where: { status: "PUBLISHED" } }));
    if (count === 0) return null;

    const rows = await withTimeout(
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
      })
    );

    return rows.map((row) => {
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
        gdzCount: row._count.tasks,
        subjectName: row.subject.name,
        subjectSlug: row.subject.slug,
        subjectColor: row.subject.color,
        gradeNumbers: row.grades.map((g) => g.grade.number).sort((a, b) => a - b),
        authorNames: row.authors.map((a) => a.author.name),
        publisherName: row.publisher?.name ?? null,
        fileName: fb?.fileName ?? null,
        fileSizeBytes: fb?.fileSizeBytes ?? null,
        hasPdf: Boolean(row.pdfUrl || fb?.fileName),
      };
    });
  } catch {
    dbUnavailableUntil = Date.now() + DB_RETRY_COOLDOWN_MS;
    return null;
  }
}

async function getAllPublishedBooks(): Promise<CatalogBook[]> {
  const dbBooks = await tryGetDbBooks();
  if (dbBooks) return dbBooks;
  return getFallbackBooks();
}

export async function getGradesWithCounts(): Promise<CatalogGrade[]> {
  const books = await getAllPublishedBooks();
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

export async function getGradeBySlug(gradeSlug: string): Promise<CatalogGrade | null> {
  const grades = await getGradesWithCounts();
  return grades.find((g) => g.slug === gradeSlug) ?? null;
}

export async function getSubjectsByGrade(gradeNumber: number): Promise<CatalogSubject[]> {
  const books = (await getAllPublishedBooks()).filter((b) =>
    b.gradeNumbers.includes(gradeNumber)
  );
  const counts = new Map<string, number>();
  for (const book of books) {
    counts.set(book.subjectSlug, (counts.get(book.subjectSlug) ?? 0) + 1);
  }

  return REAL_SUBJECTS.filter((s) => (counts.get(s.slug) ?? 0) > 0).map((s) => ({
    ...s,
    booksCount: counts.get(s.slug) ?? 0,
  }));
}

export async function getSubjectBySlug(subjectSlug: string): Promise<CatalogSubject | null> {
  const subj = subjectBySlug.get(subjectSlug);
  if (!subj) {
    if (isDatabaseConfigured()) {
      try {
        const dbSubj = await prisma.subject.findUnique({ where: { slug: subjectSlug } });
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
  const grade = await getGradeBySlug(gradeSlug);
  if (!grade) return null;

  const books = await getAllPublishedBooks();
  const matched = books.find(
    (b) =>
      b.gradeNumbers.includes(grade.number) &&
      b.subjectSlug === subjectSlug &&
      (b.urlSlug === bookSlug || b.slug === bookSlug)
  );
  if (!matched) return null;

  let sections: CatalogBookDetail["sections"] = [];
  let unsectionedTasks: CatalogGdzTaskSummary[] = [];

  if (isDatabaseConfigured()) {
    try {
      const dbBook = await prisma.book.findUnique({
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
      });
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
      // ignore if DB not reachable
    }
  }

  return {
    ...matched,
    sections,
    unsectionedTasks,
    hasLocalPdf: Boolean(resolveLocalPdfPath(matched.fileName)),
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
  popularBooks: CatalogBook[];
  newestBooks: CatalogBook[];
  totalBooks: number;
  totalSubjects: number;
}> {
  const [grades, subjects8, books] = await Promise.all([
    getGradesWithCounts(),
    getSubjectsByGrade(8),
    getAllPublishedBooks(),
  ]);

  const popularBooks = [...books]
    .sort((a, b) => b.viewsCount - a.viewsCount || a.title.localeCompare(b.title, "uk"))
    .slice(0, 8);

  const newestBooks = [...books]
    .sort((a, b) => b.year - a.year || b.id.localeCompare(a.id))
    .slice(0, 8);

  return {
    grades,
    subjects8,
    popularBooks,
    newestBooks,
    totalBooks: books.length,
    totalSubjects: subjects8.length,
  };
}

export async function searchCatalog(params: SearchParamsInput): Promise<SearchResults> {
  const limit = Math.min(Math.max(params.limit ?? 24, 1), 100);
  let books = await getAllPublishedBooks();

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
      .map((book) => ({
        book,
        score: scoreBookQuery(q, {
          title: book.title,
          subjectName: book.subjectName,
          authors: book.authorNames,
          grades: book.gradeNumbers,
          year: book.year,
        }),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score || b.book.viewsCount - a.book.viewsCount);

    books = scoredBooks.map((item) => item.book);

    const allSubjects = await getSubjectsByGrade(params.grade ?? 8);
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
  if (!isDatabaseConfigured()) return;
  try {
    await prisma.book.updateMany({
      where: { slug: bookSlug },
      data: { viewsCount: { increment: 1 } },
    });
  } catch {
    // non-fatal
  }
}

export function formatFileSize(bytes: number | null): string {
  if (!bytes || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} МБ`;
}

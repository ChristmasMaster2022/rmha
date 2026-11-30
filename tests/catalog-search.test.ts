import { describe, expect, it } from "vitest";
import { searchCatalog } from "@/lib/catalog";
import { REAL_BOOKS_8, REAL_SUBJECTS } from "@/lib/catalog-8-klas";
import { parsePdfBookFilename } from "@/lib/pdf-filename-parser";

describe("Real 8th grade PDF filename parser and catalog", () => {
  it("parses standard and special PDF filenames cleanly", () => {
    const standard = parsePdfBookFilename("Завантажити підручник Алгебра 8 клас Бевз 2025.pdf");
    expect(standard).toMatchObject({
      subjectName: "Алгебра",
      subjectSlug: "alhebra",
      gradeNumber: 8,
      authorSurname: "Бевз",
      year: 2025,
      part: null,
      urlSlug: "bevz-2025",
    });

    const previewPrefix = parsePdfBookFilename(
      "Переглянути підручник Алгебра 8 клас Істер 2025.pdf"
    );
    expect(previewPrefix).toMatchObject({
      subjectName: "Алгебра",
      authorSurname: "Істер",
      year: 2025,
      urlSlug: "ister-2025",
    });

    const partBook = parsePdfBookFilename(
      "Завантажити підручник Література (українська та зарубіжна) 8 клас Яценко 2025 ч.1.pdf"
    );
    expect(partBook?.part).toBe("Частина 1");

    const yearStudyBook = parsePdfBookFilename(
      "Завантажити підручник Німецька мова 8 клас Сотникова 2025 4-й рік.pdf"
    );
    expect(yearStudyBook?.part).toBe("4-й рік навчання");

    const vshoBook = parsePdfBookFilename(
      "Завантажити підручник Геометрія 8 клас Істер 2025 з ВШО.pdf"
    );
    expect(vshoBook?.part).toBe("з ВШО");
  });

  it("normalizes known filename typos in subjects", () => {
    const geo = parsePdfBookFilename("Завантажити підручник Геогафія 8 клас Гільберг 2025.pdf");
    expect(geo?.subjectName).toBe("Географія");
    expect(geo?.subjectSlug).toBe("heohrafiia");

    const history = parsePdfBookFilename(
      "Завантажити підручник Всесвітня історія мова 8 клас Гісем 2025.pdf"
    );
    expect(history?.subjectName).toBe("Всесвітня історія");
  });

  it("contains all real books with unique global slugs and unique per-subject URL slugs", () => {
    expect(REAL_BOOKS_8.length).toBeGreaterThanOrEqual(831);
    expect(REAL_SUBJECTS.length).toBeGreaterThanOrEqual(20);

    const globalSlugs = new Set(REAL_BOOKS_8.map((b) => b.slug));
    expect(globalSlugs.size).toBe(REAL_BOOKS_8.length);

    const perSubjectSlugs = new Set(
      REAL_BOOKS_8.map((b) => `${b.subjectSlug}:${b.urlSlug}`)
    );
    expect(perSubjectSlugs.size).toBe(REAL_BOOKS_8.length);
  });

  it("finds books with typos via fuzzy search", async () => {
    const algebraRes = await searchCatalog({ q: "алгбера 8 істер" });
    expect(algebraRes.books.length).toBeGreaterThan(0);
    expect(algebraRes.books[0].title).toContain("Алгебра");
    expect(algebraRes.books[0].authorNames).toContain("Істер");

    const physicsRes = await searchCatalog({ q: "фізка баряхтар" });
    expect(physicsRes.books.length).toBeGreaterThan(0);
    expect(physicsRes.books[0].title).toContain("Фізика");

    const geoRes = await searchCatalog({ q: "географія гільберг" });
    expect(geoRes.books.length).toBeGreaterThan(0);
    expect(geoRes.books[0].title).toContain("Географія");
    expect(geoRes.books[0].authorNames).toContain("Гільберг");
  });
});

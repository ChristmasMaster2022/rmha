import { describe, expect, it } from "vitest";
import { getBookDetail, getBookGdzTask, searchCatalog } from "@/lib/catalog";
import { REAL_BOOKS_8 } from "@/lib/catalog-8-klas";
import { REAL_GDZ_BOOKS } from "@/lib/gdz-data";

describe("Real GDZ data integration (8th grade 2025)", () => {
  it("links every GDZ module to an existing book slug in REAL_BOOKS_8", () => {
    const validSlugs = new Set(REAL_BOOKS_8.map((b) => b.slug));
    expect(REAL_GDZ_BOOKS.length).toBe(6);

    for (const entry of REAL_GDZ_BOOKS) {
      expect(validSlugs.has(entry.bookSlug)).toBe(true);
      expect(entry.sections.length).toBeGreaterThan(0);
    }
  });

  it("loads sections, KaTeX solutions, bookPage, and prev/next navigation via getBookGdzTask", async () => {
    const algebraDetail = await getBookDetail("8-klas", "alhebra", "ister-2025");
    expect(algebraDetail).not.toBeNull();
    expect(algebraDetail!.gdzCount).toBe(1387);
    expect(algebraDetail!.sections).toHaveLength(49);
    expect(algebraDetail!.sections.some((s) => s.title.includes("Розділ 2"))).toBe(true);

    const task7 = await getBookGdzTask("8-klas", "alhebra", "ister-2025", "7");
    expect(task7).not.toBeNull();
    expect(task7!.task.number).toBe("7");
    expect(task7!.task.bookPage).toBe(5);
    expect(task7!.task.textMarkdown).toContain("18");
    expect(task7!.prevTask?.number).toBe("6");
    expect(task7!.nextTask?.number).toBe("8");

    const task13_1 = await getBookGdzTask("8-klas", "alhebra", "ister-2025", "13.1");
    expect(task13_1).not.toBeNull();
    expect(task13_1!.task.sectionTitle).toContain("Розділ 2");
    expect(task13_1!.task.textMarkdown).toContain("гіпербола");

    const geoDetail = await getBookDetail("8-klas", "heometriia", "ister-2025-z-vsho");
    expect(geoDetail).not.toBeNull();
    expect(geoDetail!.gdzCount).toBe(1263);
    expect(geoDetail!.sections).toHaveLength(45);

    const geoTask = await getBookGdzTask(
      "8-klas",
      "heometriia",
      "ister-2025-z-vsho",
      "13"
    );
    expect(geoTask).not.toBeNull();
    expect(geoTask!.task.textMarkdown).toContain("50^\\circ");

    const physTask = await getBookGdzTask(
      "8-klas",
      "fizyka",
      "bariakhtar-2025",
      "1-5"
    );
    expect(physTask).not.toBeNull();
    expect(physTask!.task.bookPage).toBe(13);
    expect(physTask!.task.textMarkdown).toContain("800");
  });

  it("filters books with real GDZ via searchCatalog({ hasGdz: true })", async () => {
    const res = await searchCatalog({ hasGdz: true });
    expect(res.total).toBe(6);
    expect(res.books.map((b) => b.slug).sort()).toEqual([
      "alhebra-8-klas-ister-2025",
      "alhebra-8-klas-merzliak-2025",
      "fizyka-8-klas-bariakhtar-2025",
      "heometriia-8-klas-ister-2025-z-vsho",
      "khimiia-8-klas-popel-2025",
      "ukrainska-mova-8-klas-avramenko-2025",
    ]);
  });
});

import { describe, expect, it } from "vitest";
import { getHomeCatalogData, searchCatalog } from "@/lib/catalog";
import { REAL_BOOKS_8, REAL_SUBJECTS } from "@/lib/catalog-8-klas";
import { filterTasksByQuery, findMatchingTask, type GdzTaskRef } from "@/lib/gdz-lookup";
import { getSubjectPatternVariant } from "@/lib/subject-patterns";

describe("Stage 3: subject patterns, fast catalog cache & GDZ lookup", () => {
  it("assigns a meaningful pattern variant to every subject in the catalog", () => {
    const validVariants = new Set([
      "math",
      "lines",
      "physics",
      "chemistry",
      "biology",
      "geography",
      "history",
      "tech",
      "art",
      "finance",
    ]);

    for (const subj of REAL_SUBJECTS) {
      const variant = getSubjectPatternVariant(subj.slug);
      expect(validVariants.has(variant)).toBe(true);
    }

    expect(getSubjectPatternVariant("alhebra")).toBe("math");
    expect(getSubjectPatternVariant("fizyka")).toBe("physics");
    expect(getSubjectPatternVariant("khimiia")).toBe("chemistry");
    expect(getSubjectPatternVariant("informatyka")).toBe("tech");
  });

  it("loads home catalog and runs search quickly from cached fallback", async () => {
    const t0 = performance.now();
    const home = await getHomeCatalogData();
    const res = await searchCatalog({ q: "алгебра істер" });
    const elapsedMs = performance.now() - t0;

    expect(home.totalBooks).toBeGreaterThanOrEqual(300);
    expect(home.totalSubjects).toBeGreaterThan(0);
    expect(res.books.length).toBeGreaterThan(0);
    expect(elapsedMs).toBeLessThan(350);
  });

  it("finds and filters GDZ tasks by number query", () => {
    const tasks: GdzTaskRef[] = [
      { id: "1", number: "1", slug: "1", bookPage: 8, sectionTitle: "Розділ 1" },
      { id: "2", number: "12(а)", slug: "12-a", bookPage: 14, sectionTitle: "Розділ 1" },
      { id: "3", number: "3.15", slug: "3-15", bookPage: 94, sectionTitle: "Розділ 2" },
      { id: "4", number: "345", slug: "345", bookPage: 162, sectionTitle: "Розділ 3" },
    ];

    expect(findMatchingTask(tasks, "№345")?.id).toBe("4");
    expect(findMatchingTask(tasks, "3.15")?.id).toBe("3");
    expect(findMatchingTask(tasks, "12")?.id).toBe("2");
    expect(findMatchingTask(tasks, "999")).toBeNull();

    expect(filterTasksByQuery(tasks, "3").map((t) => t.number)).toEqual(["3.15", "345"]);
    expect(filterTasksByQuery(tasks, "94").map((t) => t.number)).toEqual(["3.15"]);
  });
});

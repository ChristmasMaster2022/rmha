import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prepareSearchFields, scorePreparedQuery } from "@/lib/fuzzy-search";
import { deriveHintFromMarkdown, getBookGdzTask } from "@/lib/catalog";
import { detectDiagramKind } from "@/components/public/gdz-diagram";
import { normalizeGdzMarkdown } from "@/components/public/gdz-markdown";
import { REAL_GDZ_BOOKS } from "@/lib/gdz-data";
import algebraGdz from "@/lib/gdz-data/alhebra-8-klas-ister-2025.json";
import geometryGdz from "@/lib/gdz-data/heometriia-8-klas-ister-2025-z-vsho.json";

describe("Security, GDZ quality & performance improvements", () => {
  it("verifySameOrigin allows matching origin, rejects cross-origin and missing Origin on POST", () => {
    const sameReq = new NextRequest("https://parahraf.vercel.app/api/reports", {
      method: "POST",
      headers: {
        host: "parahraf.vercel.app",
        origin: "https://parahraf.vercel.app",
      },
    });
    expect(verifySameOrigin(sameReq)).toBe(true);

    const crossReq = new NextRequest("https://parahraf.vercel.app/api/reports", {
      method: "POST",
      headers: {
        host: "parahraf.vercel.app",
        origin: "https://evil.example.com",
      },
    });
    expect(verifySameOrigin(crossReq)).toBe(false);

    const noOriginPost = new NextRequest("https://parahraf.vercel.app/api/reports", {
      method: "POST",
      headers: {
        host: "parahraf.vercel.app",
      },
    });
    expect(verifySameOrigin(noOriginPost)).toBe(false);
  });

  it("prepareSearchFields + scorePreparedQuery matches normalized Ukrainian queries", () => {
    const prepared = prepareSearchFields({
      title: "Алгебра 8 клас",
      subjectName: "Алгебра",
      authors: ["Істер О. С."],
      grades: [8],
      year: 2025,
    });
    expect(scorePreparedQuery("істер алгебра", prepared)).toBeGreaterThan(0);
    expect(scorePreparedQuery("неіснуючий запит xyz", prepared)).toBe(0);
  });

  it("deriveHintFromMarkdown produces balanced LaTeX/bold and never leaks Відповідь across ALL 70 GDZ books", () => {
    for (const book of REAL_GDZ_BOOKS) {
      for (const sec of book.sections) {
        for (const task of sec.tasks) {
          const hint = deriveHintFromMarkdown(task.textMarkdown);
          if (!hint) continue;
          const singleDollars = (hint.replace(/\$\$/g, "").match(/\$/g) ?? []).length;
          const boldMarkers = (hint.match(/\*\*/g) ?? []).length;
          expect(singleDollars % 2).toBe(0);
          expect(boldMarkers % 2).toBe(0);
          expect(hint).not.toMatch(/відповідь\s*:/i);
          expect(hint.replace(/…$/, "").trim()).not.toBe(task.textMarkdown.trim());
        }
      }
    }
  });

  it("detectDiagramKind avoids false positives on rectangles and electric current", () => {
    expect(
      detectDiagramKind("heometriia", "Знайдіть сторони прямокутника за периметром.", "§ 3. Прямокутник")
    ).toBeNull();
    expect(
      detectDiagramKind("heometriia", "У прямокутному трикутнику гіпотенуза дорівнює 10 см.")
    ).toBe("right-triangle");
    expect(
      detectDiagramKind("fizyka", "Обчисліть силу струму в провіднику при напрузі 12 В і опорі 6 Ом.")
    ).toBeNull();
    expect(
      detectDiagramKind("fizyka", "Тіло рухається під дією сили тяжіння 20 Н зі швидкістю 5 м/с.")
    ).toBe("physics-force");
  });

  it("getBookGdzTask includes auto-derived hintMarkdown for tasks", async () => {
    const detail = await getBookGdzTask("8-klas", "alhebra", "ister-2025", "7");
    expect(detail?.task.hintMarkdown).toBeTruthy();
  });

  it("GDZ datasets have all positive bookPage numbers from PDF anchors and clean Geometry section names", () => {
    const algTasks = algebraGdz.sections.flatMap((s) => s.tasks);
    const geomTasks = geometryGdz.sections.flatMap((s) => s.tasks);
    const algBad = algTasks.filter((t) => typeof t.bookPage !== "number" || t.bookPage <= 0);
    const geomBad = geomTasks.filter((t) => typeof t.bookPage !== "number" || t.bookPage <= 0);
    expect(algBad).toHaveLength(0);
    expect(geomBad).toHaveLength(0);
    expect(
      geometryGdz.sections.some((s) => s.title.includes("до §§ 1") && s.title.includes("§ 6"))
    ).toBe(false);
  });

  it("normalizeGdzMarkdown splits inline 1) ...; 2) ... lists while preserving math blocks", () => {
    const res = normalizeGdzMarkdown("1) $a = 2$; 2) $b = 3$; 3) $c = 4$.");
    expect(res).toBe("1. $a = 2$\n2. $b = 3$\n3. $c = 4$.");
  });
});

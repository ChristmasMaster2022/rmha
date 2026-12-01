import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { prepareSearchFields, scorePreparedQuery } from "@/lib/fuzzy-search";
import { getBookGdzTask } from "@/lib/catalog";
import algebraGdz from "@/lib/gdz-data/alhebra-8-klas-ister-2025.json";
import geometryGdz from "@/lib/gdz-data/heometriia-8-klas-ister-2025-z-vsho.json";

describe("Security & performance improvements", () => {
  it("verifySameOrigin allows matching origin/referer and rejects cross-origin", () => {
    const sameReq = new NextRequest("https://rmha-one.vercel.app/api/reports", {
      method: "POST",
      headers: {
        host: "rmha-one.vercel.app",
        origin: "https://rmha-one.vercel.app",
      },
    });
    expect(verifySameOrigin(sameReq)).toBe(true);

    const crossReq = new NextRequest("https://rmha-one.vercel.app/api/reports", {
      method: "POST",
      headers: {
        host: "rmha-one.vercel.app",
        origin: "https://evil.example.com",
      },
    });
    expect(verifySameOrigin(crossReq)).toBe(false);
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

  it("getBookGdzTask includes auto-derived hintMarkdown for tasks", async () => {
    const detail = await getBookGdzTask("8-klas", "alhebra", "ister-2025", "7");
    expect(detail?.task.hintMarkdown).toBeTruthy();
  });

  it("GDZ datasets have mapped bookPage numbers from PDF anchors", () => {
    const algTasks = algebraGdz.sections.flatMap((s) => s.tasks);
    const geomTasks = geometryGdz.sections.flatMap((s) => s.tasks);
    const algWithPages = algTasks.filter((t) => typeof t.bookPage === "number" && t.bookPage > 0);
    const geomWithPages = geomTasks.filter((t) => typeof t.bookPage === "number" && t.bookPage > 0);
    expect(algWithPages.length).toBeGreaterThan(200);
    expect(geomWithPages.length).toBeGreaterThan(800);
  });
});

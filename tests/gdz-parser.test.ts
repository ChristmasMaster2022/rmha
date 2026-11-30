import { describe, expect, it } from "vitest";
import { compareTaskNumbers, groupGdzFiles, parseGdzFilename } from "@/lib/gdz-parser";

describe("GDZ filename parser and grouping", () => {
  it("parses simple numeric filenames", () => {
    expect(parseGdzFilename("345.jpg")).toEqual({
      taskNumber: "345",
      partIndex: 0,
      slug: "345",
      originalName: "345.jpg",
    });
  });

  it("parses decimal and letter-suffix task numbers", () => {
    expect(parseGdzFilename("3.15.png")).toEqual({
      taskNumber: "3.15",
      partIndex: 0,
      slug: "3-15",
      originalName: "3.15.png",
    });

    expect(parseGdzFilename("12(а).webp")).toEqual({
      taskNumber: "12(а)",
      partIndex: 0,
      slug: "12-a",
      originalName: "12(а).webp",
    });
  });

  it("parses multi-image task parts and prefixes", () => {
    expect(parseGdzFilename("345-1.jpg")).toEqual({
      taskNumber: "345",
      partIndex: 1,
      slug: "345",
      originalName: "345-1.jpg",
    });

    expect(parseGdzFilename("345-2.jpg")).toEqual({
      taskNumber: "345",
      partIndex: 2,
      slug: "345",
      originalName: "345-2.jpg",
    });

    expect(parseGdzFilename("Вправа 42_1.png")).toEqual({
      taskNumber: "42",
      partIndex: 1,
      slug: "42",
      originalName: "Вправа 42_1.png",
    });
  });

  it("rejects non-task filenames", () => {
    expect(parseGdzFilename("cover.jpg")).toBeNull();
    expect(parseGdzFilename("readme.txt")).toBeNull();
    expect(parseGdzFilename("photo_final.png")).toBeNull();
  });

  it("groups multi-part images and sorts tasks naturally", () => {
    const result = groupGdzFiles([
      "345-2.jpg",
      "10.png",
      "2.jpg",
      "345-1.jpg",
      "3.15.png",
      "3.2.png",
      "12(б).jpg",
      "12(а).jpg",
      "cover.webp",
    ]);

    expect(result.ignored).toEqual(["cover.webp"]);
    expect(result.tasks.map((t) => t.number)).toEqual([
      "2",
      "3.2",
      "3.15",
      "10",
      "12(а)",
      "12(б)",
      "345",
    ]);

    const task345 = result.tasks.find((t) => t.number === "345");
    expect(task345?.files).toEqual([
      { filename: "345-1.jpg", partIndex: 1 },
      { filename: "345-2.jpg", partIndex: 2 },
    ]);
  });

  it("compares task numbers naturally", () => {
    expect(compareTaskNumbers("2", "10")).toBeLessThan(0);
    expect(compareTaskNumbers("3.2", "3.15")).toBeLessThan(0);
    expect(compareTaskNumbers("12(а)", "12(б)")).toBeLessThan(0);
  });
});

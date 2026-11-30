import { describe, expect, it } from "vitest";
import { slugifyTaskNumber, slugifyUk, transliterateUk } from "@/lib/translit";

describe("transliterateUk & slugifyUk (KMU #55)", () => {
  it("transliterates standard Ukrainian words correctly", () => {
    expect(slugifyUk("Математика")).toBe("matematyka");
    expect(slugifyUk("Істер 2022")).toBe("ister-2022");
    expect(slugifyUk("Українська мова")).toBe("ukrainska-mova");
    expect(slugifyUk("Алгебра 8 клас")).toBe("alhebra-8-klas");
  });

  it("handles word-initial ye/yi/y/yu/ya vs mid-word ie/i/i/iu/ia", () => {
    expect(transliterateUk("Євген")).toBe("yevhen");
    expect(transliterateUk("Їжак")).toBe("yizhak");
    expect(transliterateUk("Йосип")).toBe("yosyp");
    expect(transliterateUk("Юрій")).toBe("yurii");
    expect(transliterateUk("Яна")).toBe("yana");
    expect(transliterateUk("Київ")).toBe("kyiv");
    expect(transliterateUk("Синя")).toBe("synia");
  });

  it("applies the special zgh rule for зг", () => {
    expect(transliterateUk("Згорання")).toBe("zghorannia");
    expect(transliterateUk("Розгін")).toBe("rozghin");
  });

  it("removes soft signs and apostrophes", () => {
    expect(slugifyUk("Бар'яхтар")).toBe("bariakhtar");
    expect(slugifyUk("Львів")).toBe("lviv");
  });

  it("slugifies GDZ task numbers cleanly", () => {
    expect(slugifyTaskNumber("345")).toBe("345");
    expect(slugifyTaskNumber("3.15")).toBe("3-15");
    expect(slugifyTaskNumber("12(а)")).toBe("12-a");
    expect(slugifyTaskNumber("102(б)")).toBe("102-b");
  });
});

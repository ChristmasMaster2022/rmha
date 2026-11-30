/**
 * Офіційна українська транслітерація за постановою КМУ №55 від 27.01.2010.
 */

const WORD_START_MAP: Record<string, string> = {
  є: "ye",
  ї: "yi",
  й: "y",
  ю: "yu",
  я: "ya",
};

const BASE_MAP: Record<string, string> = {
  а: "a",
  б: "b",
  в: "v",
  г: "h",
  ґ: "g",
  д: "d",
  е: "e",
  є: "ie",
  ж: "zh",
  з: "z",
  и: "y",
  і: "i",
  ї: "i",
  й: "i",
  к: "k",
  л: "l",
  м: "m",
  н: "n",
  о: "o",
  п: "p",
  р: "r",
  с: "s",
  т: "t",
  у: "u",
  ф: "f",
  х: "kh",
  ц: "ts",
  ч: "ch",
  ш: "sh",
  щ: "shch",
  ь: "",
  ю: "iu",
  я: "ia",
};

const CYRILLIC_WORD_CHAR = /[а-яіїєґa-z0-9]/i;

export function transliterateUk(input: string): string {
  const normalized = input
    .toLowerCase()
    .replace(/['’ʼ`"]/g, "")
    // Спеціальне правило КМУ №55: буквосполучення "зг" -> "zgh"
    .replace(/зг/g, "zgh");

  let result = "";
  for (let i = 0; i < normalized.length; i += 1) {
    const ch = normalized[i];
    const prev = i > 0 ? normalized[i - 1] : "";
    const isWordStart = i === 0 || !CYRILLIC_WORD_CHAR.test(prev);

    if (isWordStart && WORD_START_MAP[ch] !== undefined) {
      result += WORD_START_MAP[ch];
      continue;
    }

    if (BASE_MAP[ch] !== undefined) {
      result += BASE_MAP[ch];
      continue;
    }

    result += ch;
  }

  return result;
}

export function slugifyUk(input: string): string {
  return transliterateUk(input)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function slugifyTaskNumber(taskNumber: string): string {
  const slug = slugifyUk(taskNumber);
  return slug || "task";
}

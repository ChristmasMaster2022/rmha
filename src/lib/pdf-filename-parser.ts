import { slugifyUk } from "./translit";

export interface ParsedPdfBookFilename {
  fileName: string;
  title: string;
  subjectName: string;
  subjectSlug: string;
  gradeNumber: number;
  authorSurname: string;
  year: number;
  part: string | null;
  urlSlug: string;
  globalSlug: string;
}

const SUBJECT_TYPO_MAP: Record<string, string> = {
  "Геогафія": "Географія",
  "Всесвітня історія мова": "Всесвітня історія",
  "Історія Україна і світ": "Історія: Україна і світ",
  "Українська мова, українська та зарубіжна література": "Українська мова та літератури",
  "Українська мова, укр. та зар. літ.": "Українська мова та літератури",
  "Історії України": "Історія України",
  "Основи правознавства": "Правознавство",
};

function normalizeSubject(raw: string): string {
  const cleaned = raw.replace(/[’ʼ`]/g, "'").replace(/\s+/g, " ").trim();
  return SUBJECT_TYPO_MAP[cleaned] ?? cleaned;
}

function normalizePart(rawPart: string | undefined): string | null {
  if (!rawPart) return null;
  const trimmed = rawPart.trim();
  if (!trimmed) return null;

  const partMatch = trimmed.match(/^(?:ч\.?|частина)\s*(\d+)$/i);
  if (partMatch) {
    return `Частина ${partMatch[1]}`;
  }

  const yearStudyMatch = trimmed.match(/^(\d+)-й\s*рік$/i);
  if (yearStudyMatch) {
    return `${yearStudyMatch[1]}-й рік навчання`;
  }

  if (/^з\s+ВШО$/i.test(trimmed)) {
    return "з ВШО";
  }

  if (/^проф$/i.test(trimmed)) {
    return "Профільний рівень";
  }

  if (/^станд$/i.test(trimmed)) {
    return "Рівень стандарту";
  }

  return trimmed;
}

export function parsePdfBookFilename(fileName: string): ParsedPdfBookFilename | null {
  const baseName = fileName.split(/[/\\]/).pop()?.trim() ?? "";
  if (!baseName.toLowerCase().endsWith(".pdf")) return null;
  if (/^завантажити\.pdf$/i.test(baseName)) return null;
  const matchName = baseName.replace(/\s+в\s+pdf\s+форматі(?=\s|\.pdf$)/gi, "");

  // 1. Оригінальний суворий формат (зберігає 100% сумісність slug для вже існуючих книг)
  const strictMatch = matchName.match(
    /^(?:Завантажити|Переглянути)\s+підручник\s+(.+?)\s+(\d{1,2})\s+клас\s+([^\d]+?)\s+(\d{4})(?:\s+(.+))?\.pdf$/i
  );

  if (strictMatch) {
    const subjectName = normalizeSubject(strictMatch[1]);
    const gradeNumber = Number.parseInt(strictMatch[2], 10);
    const authorSurname = strictMatch[3].trim().replace(/\s+/g, " ");
    const year = Number.parseInt(strictMatch[4], 10);
    const rawSuffix = strictMatch[5]?.trim();
    const part = normalizePart(rawSuffix);

    const subjectSlug = slugifyUk(subjectName);
    const urlSlugParts = [authorSurname, String(year), rawSuffix ?? ""].filter(Boolean);
    const urlSlug = slugifyUk(urlSlugParts.join(" "));
    const globalSlug = slugifyUk(
      [subjectName, `${gradeNumber}-klas`, authorSurname, String(year), rawSuffix ?? ""].join(" ")
    );

    const titleSuffix = part ? `${authorSurname}, ${year}, ${part}` : `${authorSurname}, ${year}`;
    const title = `${subjectName} ${gradeNumber} клас (${titleSuffix})`;

    return {
      fileName: baseName,
      title,
      subjectName,
      subjectSlug,
      gradeNumber,
      authorSurname,
      year,
      part,
      urlSlug,
      globalSlug,
    };
  }

  // 2. Розширений формат для всієї колекції 1–11 класів
  let clean = matchName.slice(0, -4).trim();
  clean = clean.replace(/^(?:Завантажити|Переглянути|Скачати)\s+підручник\s+/i, "");
  clean = clean.replace(/^Підручник\s+/i, "");
  clean = clean.replace(/\s+в\s+pdf\s+форматі$/i, "").trim();

  let partTag: string | undefined;
  const partSuffixMatch = clean.match(/_part(\d+)$/i);
  if (partSuffixMatch) {
    partTag = `ч.${partSuffixMatch[1]}`;
    clean = clean.slice(0, -partSuffixMatch[0].length).trim();
  }

  const gradeMatch = clean.match(/^(.+?)\s+(\d{1,2})\s+клас(?:\s+(.*))?$/i);
  if (!gradeMatch) return null;

  const beforeGrade = gradeMatch[1].trim().replace(/\s+/g, " ");
  const gradeNumber = Number.parseInt(gradeMatch[2], 10);
  if (gradeNumber < 1 || gradeNumber > 11) return null;
  const afterGrade = (gradeMatch[3] ?? "").trim().replace(/\s+/g, " ");

  let rawSubject = beforeGrade;
  let authorSurname = "";
  let year = 2023;
  let rawSuffix = "";

  // Варіант Б: "Англійська мова Губарєва 1 клас 2024 ..." (автор перед класом, після класу — рік)
  if (/^\d{4}(?:\s|$)/.test(afterGrade)) {
    const words = beforeGrade.split(" ");
    if (words.length >= 2) {
      authorSurname = words.pop()!;
      rawSubject = words.join(" ");
    } else {
      authorSurname = "Колектив авторів";
    }
    const yrMatch = afterGrade.match(/^(\d{4})(?:\s+(.*))?$/);
    if (yrMatch) {
      year = Number.parseInt(yrMatch[1], 10);
      rawSuffix = (yrMatch[2] ?? "").trim();
    }
  } else {
    // Варіант А: "<Предмет> <N> клас <Автор> [рік] [суфікс]"
    const yrIdxMatch = afterGrade.match(/^([^\d]+?)\s+(\d{4})(?:\s+(.*))?$/);
    if (yrIdxMatch) {
      authorSurname = yrIdxMatch[1].trim();
      year = Number.parseInt(yrIdxMatch[2], 10);
      rawSuffix = (yrIdxMatch[3] ?? "").trim();
    } else {
      // Без року, напр. "Редько" або "Задорожний проф" або "Іщенко ч.1"
      const tokens = afterGrade.split(" ").filter(Boolean);
      authorSurname = tokens.shift() ?? "Колектив авторів";
      rawSuffix = tokens.join(" ");
    }
  }

  if (partTag) {
    rawSuffix = rawSuffix ? `${rawSuffix} ${partTag}` : partTag;
  }

  const subjectName = normalizeSubject(rawSubject);
  const part = normalizePart(rawSuffix || undefined);

  const subjectSlug = slugifyUk(subjectName);
  const urlSlugParts = [authorSurname, String(year), rawSuffix].filter(Boolean);
  const urlSlug = slugifyUk(urlSlugParts.join(" "));
  const globalSlug = slugifyUk(
    [subjectName, `${gradeNumber}-klas`, authorSurname, String(year), rawSuffix].filter(Boolean).join(" ")
  );

  const titleSuffix = part ? `${authorSurname}, ${year}, ${part}` : `${authorSurname}, ${year}`;
  const title = `${subjectName} ${gradeNumber} клас (${titleSuffix})`;

  return {
    fileName: baseName,
    title,
    subjectName,
    subjectSlug,
    gradeNumber,
    authorSurname,
    year,
    part,
    urlSlug,
    globalSlug,
  };
}

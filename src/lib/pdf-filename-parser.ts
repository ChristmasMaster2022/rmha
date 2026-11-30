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
};

function normalizePart(rawPart: string | undefined): string | null {
  if (!rawPart) return null;
  const trimmed = rawPart.trim();
  if (!trimmed) return null;

  const partMatch = trimmed.match(/^ч\.?\s*(\d+)$/i);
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

  return trimmed;
}

export function parsePdfBookFilename(fileName: string): ParsedPdfBookFilename | null {
  const baseName = fileName.split(/[/\\]/).pop()?.trim() ?? "";
  if (!baseName.toLowerCase().endsWith(".pdf")) return null;

  const match = baseName.match(
    /^(?:Завантажити|Переглянути)\s+підручник\s+(.+?)\s+(\d{1,2})\s+клас\s+([^\d]+?)\s+(\d{4})(?:\s+(.+))?\.pdf$/i
  );

  if (!match) return null;

  const rawSubject = match[1].trim().replace(/\s+/g, " ");
  const subjectName = SUBJECT_TYPO_MAP[rawSubject] ?? rawSubject;
  const gradeNumber = Number.parseInt(match[2], 10);
  const authorSurname = match[3].trim().replace(/\s+/g, " ");
  const year = Number.parseInt(match[4], 10);
  const rawSuffix = match[5]?.trim();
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

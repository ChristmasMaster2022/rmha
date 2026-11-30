import fs from "node:fs";
import path from "node:path";
import { parsePdfBookFilename } from "../src/lib/pdf-filename-parser";
import { slugifyUk } from "../src/lib/translit";

const PDF_DIR = process.env.LOCAL_PDF_DIR || "C:\\Users\\locawi\\shkola_8_klas_pdfs";
const OUT_FILE = path.resolve(process.cwd(), "src/lib/catalog-8-klas.ts");

const SUBJECT_VISUALS: Record<string, { color: string; icon: string; sortOrder: number }> = {
  "Алгебра": { color: "#1E40AF", icon: "Calculator", sortOrder: 1 },
  "Геометрія": { color: "#1D4ED8", icon: "Compass", sortOrder: 2 },
  "Математика": { color: "#2563EB", icon: "Calculator", sortOrder: 3 },
  "Українська мова": { color: "#0F766E", icon: "BookOpen", sortOrder: 4 },
  "Українська література": { color: "#9A3412", icon: "Feather", sortOrder: 5 },
  "Українська мова та літератури": { color: "#0D9488", icon: "BookOpen", sortOrder: 6 },
  "Література (українська та зарубіжна)": { color: "#7C2D12", icon: "Feather", sortOrder: 7 },
  "Зарубіжна література": { color: "#92400E", icon: "BookMarked", sortOrder: 8 },
  "Англійська мова": { color: "#3730A3", icon: "Languages", sortOrder: 9 },
  "Німецька мова": { color: "#4338CA", icon: "Languages", sortOrder: 10 },
  "Французька мова": { color: "#4F46E5", icon: "Languages", sortOrder: 11 },
  "Фізика": { color: "#0369A1", icon: "Atom", sortOrder: 12 },
  "Хімія": { color: "#15803D", icon: "FlaskConical", sortOrder: 13 },
  "Біологія": { color: "#166534", icon: "Leaf", sortOrder: 14 },
  "Природничі науки": { color: "#15803D", icon: "Sprout", sortOrder: 15 },
  "Географія": { color: "#047857", icon: "Globe", sortOrder: 16 },
  "Історія України": { color: "#B45309", icon: "Landmark", sortOrder: 17 },
  "Всесвітня історія": { color: "#7C2D12", icon: "ScrollText", sortOrder: 18 },
  "Історія: Україна і світ": { color: "#A16207", icon: "Landmark", sortOrder: 19 },
  "Громадянська освіта": { color: "#475569", icon: "Scale", sortOrder: 20 },
  "Інформатика": { color: "#334155", icon: "Laptop", sortOrder: 21 },
  "Технології": { color: "#57534E", icon: "Wrench", sortOrder: 22 },
  "Підприємництво і фінансова грамотність": { color: "#3F6212", icon: "Coins", sortOrder: 23 },
  "Здоров'я, безпека та добробут": { color: "#0F766E", icon: "HeartPulse", sortOrder: 24 },
  "Мистецтво": { color: "#6D28D9", icon: "Palette", sortOrder: 25 },
};

function main() {
  if (!fs.existsSync(PDF_DIR)) {
    throw new Error(`Directory not found: ${PDF_DIR}`);
  }

  const entries = fs
    .readdirSync(PDF_DIR, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => a.name.localeCompare(b.name, "uk"));

  const books = [];
  const subjectsMap = new Map<
    string,
    { name: string; slug: string; color: string; icon: string; sortOrder: number }
  >();
  const usedGlobalSlugs = new Set<string>();
  const usedPerSubjectUrlSlugs = new Set<string>();

  for (let i = 0; i < entries.length; i += 1) {
    const file = entries[i];
    const parsed = parsePdfBookFilename(file.name);
    if (!parsed) {
      throw new Error(`Cannot parse PDF filename: ${file.name}`);
    }

    const stats = fs.statSync(path.join(PDF_DIR, file.name));

    let urlSlug = parsed.urlSlug;
    let suffixNum = 2;
    while (usedPerSubjectUrlSlugs.has(`${parsed.subjectSlug}:${urlSlug}`)) {
      urlSlug = `${parsed.urlSlug}-${suffixNum}`;
      suffixNum += 1;
    }
    usedPerSubjectUrlSlugs.add(`${parsed.subjectSlug}:${urlSlug}`);

    let globalSlug = parsed.globalSlug;
    suffixNum = 2;
    while (usedGlobalSlugs.has(globalSlug)) {
      globalSlug = `${parsed.globalSlug}-${suffixNum}`;
      suffixNum += 1;
    }
    usedGlobalSlugs.add(globalSlug);

    if (!subjectsMap.has(parsed.subjectSlug)) {
      const visual = SUBJECT_VISUALS[parsed.subjectName] ?? {
        color: "#1E40AF",
        icon: "BookOpen",
        sortOrder: 99,
      };
      subjectsMap.set(parsed.subjectSlug, {
        name: parsed.subjectName,
        slug: parsed.subjectSlug,
        color: visual.color,
        icon: visual.icon,
        sortOrder: visual.sortOrder,
      });
    }

    books.push({
      id: `book-8-${String(i + 1).padStart(3, "0")}`,
      slug: globalSlug,
      urlSlug,
      title: parsed.title,
      type: "TEXTBOOK" as const,
      subjectName: parsed.subjectName,
      subjectSlug: parsed.subjectSlug,
      gradeNumbers: [parsed.gradeNumber],
      authorNames: [parsed.authorSurname],
      year: parsed.year,
      part: parsed.part,
      description: `Офіційний шкільний підручник «${parsed.subjectName}» для ${parsed.gradeNumber} класу (${parsed.authorSurname}, ${parsed.year}${parsed.part ? `, ${parsed.part}` : ""}). Доступний для читання онлайн та завантаження у PDF.`,
      fileName: parsed.fileName,
      fileSizeBytes: stats.size,
      gdzCount: 0,
      viewsCount: 0,
    });
  }

  const subjects = Array.from(subjectsMap.values()).sort(
    (a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "uk")
  );

  const grades = Array.from({ length: 11 }, (_, idx) => {
    const n = idx + 1;
    return {
      number: n,
      slug: `${n}-klas`,
      name: `${n} клас`,
    };
  });

  const authors = Array.from(new Set(books.map((b) => b.authorNames[0])))
    .sort((a, b) => a.localeCompare(b, "uk"))
    .map((name) => ({ name, slug: slugifyUk(name) }));

  const output = `// AUTO-GENERATED from ${entries.length} PDFs in shkola_8_klas_pdfs via scripts/generate-catalog-8.ts
// Do not edit manually.

export interface RealGrade {
  number: number;
  slug: string;
  name: string;
}

export interface RealSubject {
  name: string;
  slug: string;
  color: string;
  icon: string;
  sortOrder: number;
}

export interface RealAuthor {
  name: string;
  slug: string;
}

export interface RealBookItem {
  id: string;
  slug: string;
  urlSlug: string;
  title: string;
  type: "TEXTBOOK" | "WORKBOOK";
  subjectName: string;
  subjectSlug: string;
  gradeNumbers: number[];
  authorNames: string[];
  year: number;
  part: string | null;
  description: string;
  fileName: string;
  fileSizeBytes: number;
  gdzCount: number;
  viewsCount: number;
}

export const REAL_GRADES: RealGrade[] = ${JSON.stringify(grades, null, 2)};

export const REAL_SUBJECTS: RealSubject[] = ${JSON.stringify(subjects, null, 2)};

export const REAL_AUTHORS: RealAuthor[] = ${JSON.stringify(authors, null, 2)};

export const REAL_BOOKS_8: RealBookItem[] = ${JSON.stringify(books, null, 2)};
`;

  fs.writeFileSync(OUT_FILE, output, "utf8");
  console.log(`Generated ${OUT_FILE}: ${subjects.length} subjects, ${books.length} books.`);
}

main();

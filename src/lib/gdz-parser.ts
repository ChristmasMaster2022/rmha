import { slugifyTaskNumber } from "./translit";

export interface ParsedGdzFile {
  taskNumber: string;
  partIndex: number;
  slug: string;
  originalName: string;
}

export interface GroupedGdzTask {
  number: string;
  slug: string;
  files: {
    filename: string;
    partIndex: number;
  }[];
}

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|avif|gif)$/i;
const PREFIX_REGEX = /^(?:вправа|завдання|номер|task|ex|no|№)\s*/i;
const PART_SUFFIX_REGEX = /^(.+?)[-_](\d{1,2})$/;
const VALID_TASK_NUMBER_REGEX =
  /^\d+(?:\.\d+)*(?:\([а-яіїєґa-z0-9]+\)|[а-яіїєґa-z])?$/i;

export function parseGdzFilename(filename: string): ParsedGdzFile | null {
  const baseNameWithExt = filename.split(/[/\\]/).pop()?.trim() ?? "";
  if (!baseNameWithExt) return null;

  const withoutExt = baseNameWithExt.replace(IMAGE_EXT_REGEX, "").trim();
  if (!withoutExt) return null;

  const cleaned = withoutExt.replace(PREFIX_REGEX, "").trim();
  if (!cleaned) return null;

  let taskNumber = cleaned;
  let partIndex = 0;

  const partMatch = cleaned.match(PART_SUFFIX_REGEX);
  if (partMatch && VALID_TASK_NUMBER_REGEX.test(partMatch[1].trim())) {
    taskNumber = partMatch[1].trim();
    partIndex = Number.parseInt(partMatch[2], 10);
  }

  if (!VALID_TASK_NUMBER_REGEX.test(taskNumber)) {
    return null;
  }

  return {
    taskNumber,
    partIndex,
    slug: slugifyTaskNumber(taskNumber),
    originalName: baseNameWithExt,
  };
}

function tokenizeTaskNumber(num: string): Array<number | string> {
  const parts = num.match(/\d+|[а-яіїєґa-z]+/gi) ?? [num];
  return parts.map((part) => (/^\d+$/.test(part) ? Number.parseInt(part, 10) : part.toLowerCase()));
}

export function compareTaskNumbers(a: string, b: string): number {
  const tokensA = tokenizeTaskNumber(a);
  const tokensB = tokenizeTaskNumber(b);
  const len = Math.max(tokensA.length, tokensB.length);

  for (let i = 0; i < len; i += 1) {
    const ta = tokensA[i];
    const tb = tokensB[i];
    if (ta === undefined) return -1;
    if (tb === undefined) return 1;

    if (typeof ta === "number" && typeof tb === "number") {
      if (ta !== tb) return ta - tb;
    } else if (typeof ta === "number") {
      return -1;
    } else if (typeof tb === "number") {
      return 1;
    } else {
      const cmp = ta.localeCompare(tb, "uk");
      if (cmp !== 0) return cmp;
    }
  }

  return 0;
}

export function groupGdzFiles(filenames: string[]): {
  tasks: GroupedGdzTask[];
  ignored: string[];
} {
  const map = new Map<string, GroupedGdzTask>();
  const ignored: string[] = [];

  for (const filename of filenames) {
    const parsed = parseGdzFilename(filename);
    if (!parsed) {
      ignored.push(filename);
      continue;
    }

    const existing = map.get(parsed.slug);
    if (existing) {
      existing.files.push({
        filename: parsed.originalName,
        partIndex: parsed.partIndex,
      });
    } else {
      map.set(parsed.slug, {
        number: parsed.taskNumber,
        slug: parsed.slug,
        files: [
          {
            filename: parsed.originalName,
            partIndex: parsed.partIndex,
          },
        ],
      });
    }
  }

  const tasks = Array.from(map.values())
    .sort((a, b) => compareTaskNumbers(a.number, b.number))
    .map((task) => ({
      ...task,
      files: [...task.files].sort(
        (a, b) => a.partIndex - b.partIndex || a.filename.localeCompare(b.filename, "uk")
      ),
    }));

  return { tasks, ignored };
}

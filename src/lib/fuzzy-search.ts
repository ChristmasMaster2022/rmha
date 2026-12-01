/**
 * Нечіткий пошук (триграмна схожість + токенний скоринг) для українських підручників та ГДЗ.
 * Дозволяє знаходити книги при одруківках (напр. "алгбера 8 істер", "фізка баряхтар").
 */

export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/['’ʼ`"]/g, "")
    .replace(/[.,:;!?()[\]{}«»—–-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildTrigrams(text: string): Set<string> {
  const padded = `  ${text} `;
  const set = new Set<string>();
  for (let i = 0; i <= padded.length - 3; i += 1) {
    set.add(padded.slice(i, i + 3));
  }
  return set;
}

export function trigramSimilarity(a: string, b: string): number {
  const normA = normalizeSearchText(a);
  const normB = normalizeSearchText(b);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;

  const setA = buildTrigrams(normA);
  const setB = buildTrigrams(normB);
  let intersection = 0;
  for (const gram of setA) {
    if (setB.has(gram)) intersection += 1;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export interface PreparedSearchFields {
  combinedText: string;
  combinedWords: string[];
  grades: number[];
  year: number;
}

export function prepareSearchFields(fields: {
  title: string;
  subjectName: string;
  authors: string[];
  grades: number[];
  year: number;
}): PreparedSearchFields {
  const combinedText = normalizeSearchText(
    [
      fields.title,
      fields.subjectName,
      ...fields.authors,
      ...fields.grades.map((g) => `${g} клас`),
      String(fields.year),
    ].join(" ")
  );
  return {
    combinedText,
    combinedWords: combinedText.split(" ").filter(Boolean),
    grades: fields.grades,
    year: fields.year,
  };
}

export function scorePreparedQuery(query: string, prepared: PreparedSearchFields): number {
  const normQuery = normalizeSearchText(query);
  if (!normQuery) return 0;

  const tokens = normQuery.split(" ").filter(Boolean);
  const { combinedText, combinedWords, grades, year } = prepared;

  if (combinedText.includes(normQuery)) {
    return 100 + trigramSimilarity(normQuery, combinedText) * 20;
  }

  let matchedTokens = 0;
  let totalTokenScore = 0;

  for (const token of tokens) {
    if (/^\d{1,4}$/.test(token)) {
      const num = Number.parseInt(token, 10);
      if (grades.includes(num) || year === num) {
        matchedTokens += 1;
        totalTokenScore += 1.0;
        continue;
      }
      if (combinedText.includes(token)) {
        matchedTokens += 1;
        totalTokenScore += 0.9;
        continue;
      }
      continue;
    }

    if (token === "клас" || token === "гдз" || token === "підручник") {
      if (combinedText.includes(token)) {
        totalTokenScore += 0.3;
      }
      matchedTokens += 0.5;
      continue;
    }

    let bestWordScore = 0;
    for (const word of combinedWords) {
      if (word === token) {
        bestWordScore = 1.0;
        break;
      }
      if (word.startsWith(token) && token.length >= 2) {
        bestWordScore = Math.max(bestWordScore, 0.92);
        continue;
      }
      if (word.includes(token) && token.length >= 3) {
        bestWordScore = Math.max(bestWordScore, 0.85);
        continue;
      }
      const sim = trigramSimilarity(token, word);
      if (sim >= 0.28) {
        bestWordScore = Math.max(bestWordScore, sim);
      }
    }

    if (bestWordScore >= 0.28) {
      matchedTokens += 1;
      totalTokenScore += bestWordScore;
    }
  }

  const substantiveTokens = tokens.filter(
    (t) => t !== "клас" && t !== "гдз" && t !== "підручник"
  );
  const requiredCount = substantiveTokens.length || tokens.length;
  if (matchedTokens < Math.max(1, requiredCount * 0.6)) {
    return 0;
  }

  return Math.round((totalTokenScore / Math.max(1, tokens.length)) * 85 * 100) / 100;
}

export function scoreBookQuery(
  query: string,
  fields: {
    title: string;
    subjectName: string;
    authors: string[];
    grades: number[];
    year: number;
  }
): number {
  return scorePreparedQuery(query, prepareSearchFields(fields));
}

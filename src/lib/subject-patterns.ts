export type SubjectPatternVariant =
  | "math"
  | "lines"
  | "physics"
  | "chemistry"
  | "biology"
  | "geography"
  | "history"
  | "tech"
  | "art"
  | "finance";

const SLUG_TO_VARIANT: Record<string, SubjectPatternVariant> = {
  // Математика: клітинка зошита + легкі рівняння
  alhebra: "math",
  heometriia: "math",
  matematyka: "math",

  // Мови та літератури: тонкі лінійки + типові символи
  "ukrainska-mova": "lines",
  "ukrainska-literatura": "lines",
  "ukrainska-mova-ta-literatury": "lines",
  "literatura-ukrainska-ta-zarubizhna": "lines",
  "zarubizhna-literatura": "lines",
  "anhliiska-mova": "lines",
  "nimetska-mova": "lines",
  "frantsuzka-mova": "lines",

  // Фізика
  fizyka: "physics",

  // Хімія
  khimiia: "chemistry",

  // Біологія та природознавство
  biolohiia: "biology",
  "pryrodnychi-nauky": "biology",

  // Географія
  heohrafiia: "geography",

  // Історія та громадянська освіта
  "istoriia-ukrainy": "history",
  "vsesvitnia-istoriia": "history",
  "istoriia-ukraina-i-svit": "history",
  "hromadianska-osvita": "history",

  // Інформатика та технології
  informatyka: "tech",
  tekhnolohii: "tech",

  // Мистецтво
  mystetstvo: "art",

  // Фінанси та здоров'я
  "pidpryiemnytstvo-i-finansova-hramotnist": "finance",
  "zdorovia-bezpeka-ta-dobrobut": "finance",
};

export function getSubjectPatternVariant(subjectSlug: string): SubjectPatternVariant {
  return SLUG_TO_VARIANT[subjectSlug] ?? "lines";
}

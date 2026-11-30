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
  "ukrainska-mova-ta-chytannia": "lines",
  "ukrainska-literatura": "lines",
  "ukrainska-mova-ta-literatury": "lines",
  "literatura-ukrainska-ta-zarubizhna": "lines",
  "zarubizhna-literatura": "lines",
  "anhliiska-mova": "lines",
  "nimetska-mova": "lines",
  "frantsuzka-mova": "lines",
  "ispanska-mova": "lines",
  "polska-mova": "lines",
  bukvar: "lines",

  // Фізика та астрономія
  fizyka: "physics",
  astronomiia: "physics",

  // Хімія
  khimiia: "chemistry",

  // Біологія та природознавство
  biolohiia: "biology",
  "biolohiia-i-ekolohiia": "biology",
  "pryrodnychi-nauky": "biology",
  "piznaiemo-pryrodu": "biology",
  dovkillia: "biology",
  pryrodoznavstvo: "biology",
  "osnovy-zdorovia": "finance",
  "doslidzhuiemo-istoriiu-i-suspilstvo": "history",
  "istoriia-ukrainy-vsesvitnia-istoriia": "history",

  // Географія та ЯДС
  heohrafiia: "geography",
  "ya-doslidzhuiu-svit": "geography",

  // Історія, етика, право та громадянська освіта
  "istoriia-ukrainy": "history",
  "vstup-do-istorii-ukrainy": "history",
  "vsesvitnia-istoriia": "history",
  "istoriia-ukraina-i-svit": "history",
  "hromadianska-osvita": "history",
  etyka: "history",
  pravoznavstvo: "history",
  "zakhyst-vitchyzny": "history",
  "zakhyst-ukrainy": "history",

  // Інформатика та технології
  informatyka: "tech",
  tekhnolohii: "tech",
  "dyzain-i-tekhnolohii": "tech",

  // Мистецтво
  mystetstvo: "art",

  // Фінанси, економіка та здоров'я
  "pidpryiemnytstvo-i-finansova-hramotnist": "finance",
  ekonomika: "finance",
  "zdorovia-bezpeka-ta-dobrobut": "finance",
};

export function getSubjectPatternVariant(subjectSlug: string): SubjectPatternVariant {
  return SLUG_TO_VARIANT[subjectSlug] ?? "lines";
}

// AUTO-GENERATED from 86 PDFs in shkola_8_klas_pdfs via scripts/generate-catalog-8.ts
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

export const REAL_GRADES: RealGrade[] = [
  {
    "number": 1,
    "slug": "1-klas",
    "name": "1 клас"
  },
  {
    "number": 2,
    "slug": "2-klas",
    "name": "2 клас"
  },
  {
    "number": 3,
    "slug": "3-klas",
    "name": "3 клас"
  },
  {
    "number": 4,
    "slug": "4-klas",
    "name": "4 клас"
  },
  {
    "number": 5,
    "slug": "5-klas",
    "name": "5 клас"
  },
  {
    "number": 6,
    "slug": "6-klas",
    "name": "6 клас"
  },
  {
    "number": 7,
    "slug": "7-klas",
    "name": "7 клас"
  },
  {
    "number": 8,
    "slug": "8-klas",
    "name": "8 клас"
  },
  {
    "number": 9,
    "slug": "9-klas",
    "name": "9 клас"
  },
  {
    "number": 10,
    "slug": "10-klas",
    "name": "10 клас"
  },
  {
    "number": 11,
    "slug": "11-klas",
    "name": "11 клас"
  }
];

export const REAL_SUBJECTS: RealSubject[] = [
  {
    "name": "Алгебра",
    "slug": "alhebra",
    "color": "#1E40AF",
    "icon": "Calculator",
    "sortOrder": 1
  },
  {
    "name": "Геометрія",
    "slug": "heometriia",
    "color": "#1D4ED8",
    "icon": "Compass",
    "sortOrder": 2
  },
  {
    "name": "Математика",
    "slug": "matematyka",
    "color": "#2563EB",
    "icon": "Calculator",
    "sortOrder": 3
  },
  {
    "name": "Українська мова",
    "slug": "ukrainska-mova",
    "color": "#0F766E",
    "icon": "BookOpen",
    "sortOrder": 4
  },
  {
    "name": "Українська література",
    "slug": "ukrainska-literatura",
    "color": "#9A3412",
    "icon": "Feather",
    "sortOrder": 5
  },
  {
    "name": "Українська мова та літератури",
    "slug": "ukrainska-mova-ta-literatury",
    "color": "#0D9488",
    "icon": "BookOpen",
    "sortOrder": 6
  },
  {
    "name": "Література (українська та зарубіжна)",
    "slug": "literatura-ukrainska-ta-zarubizhna",
    "color": "#7C2D12",
    "icon": "Feather",
    "sortOrder": 7
  },
  {
    "name": "Зарубіжна література",
    "slug": "zarubizhna-literatura",
    "color": "#92400E",
    "icon": "BookMarked",
    "sortOrder": 8
  },
  {
    "name": "Англійська мова",
    "slug": "anhliiska-mova",
    "color": "#3730A3",
    "icon": "Languages",
    "sortOrder": 9
  },
  {
    "name": "Німецька мова",
    "slug": "nimetska-mova",
    "color": "#4338CA",
    "icon": "Languages",
    "sortOrder": 10
  },
  {
    "name": "Французька мова",
    "slug": "frantsuzka-mova",
    "color": "#4F46E5",
    "icon": "Languages",
    "sortOrder": 11
  },
  {
    "name": "Фізика",
    "slug": "fizyka",
    "color": "#0369A1",
    "icon": "Atom",
    "sortOrder": 12
  },
  {
    "name": "Хімія",
    "slug": "khimiia",
    "color": "#15803D",
    "icon": "FlaskConical",
    "sortOrder": 13
  },
  {
    "name": "Біологія",
    "slug": "biolohiia",
    "color": "#166534",
    "icon": "Leaf",
    "sortOrder": 14
  },
  {
    "name": "Природничі науки",
    "slug": "pryrodnychi-nauky",
    "color": "#15803D",
    "icon": "Sprout",
    "sortOrder": 15
  },
  {
    "name": "Географія",
    "slug": "heohrafiia",
    "color": "#047857",
    "icon": "Globe",
    "sortOrder": 16
  },
  {
    "name": "Історія України",
    "slug": "istoriia-ukrainy",
    "color": "#B45309",
    "icon": "Landmark",
    "sortOrder": 17
  },
  {
    "name": "Всесвітня історія",
    "slug": "vsesvitnia-istoriia",
    "color": "#7C2D12",
    "icon": "ScrollText",
    "sortOrder": 18
  },
  {
    "name": "Історія: Україна і світ",
    "slug": "istoriia-ukraina-i-svit",
    "color": "#A16207",
    "icon": "Landmark",
    "sortOrder": 19
  },
  {
    "name": "Громадянська освіта",
    "slug": "hromadianska-osvita",
    "color": "#475569",
    "icon": "Scale",
    "sortOrder": 20
  },
  {
    "name": "Інформатика",
    "slug": "informatyka",
    "color": "#334155",
    "icon": "Laptop",
    "sortOrder": 21
  },
  {
    "name": "Технології",
    "slug": "tekhnolohii",
    "color": "#57534E",
    "icon": "Wrench",
    "sortOrder": 22
  },
  {
    "name": "Підприємництво і фінансова грамотність",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "color": "#3F6212",
    "icon": "Coins",
    "sortOrder": 23
  },
  {
    "name": "Здоров'я, безпека та добробут",
    "slug": "zdorovia-bezpeka-ta-dobrobut",
    "color": "#0F766E",
    "icon": "HeartPulse",
    "sortOrder": 24
  },
  {
    "name": "Мистецтво",
    "slug": "mystetstvo",
    "color": "#6D28D9",
    "icon": "Palette",
    "sortOrder": 25
  }
];

export const REAL_AUTHORS: RealAuthor[] = [
  {
    "name": "Авраменко",
    "slug": "avramenko"
  },
  {
    "name": "Архипова",
    "slug": "arkhypova"
  },
  {
    "name": "Балан",
    "slug": "balan"
  },
  {
    "name": "Бар'яхтар",
    "slug": "bariakhtar"
  },
  {
    "name": "Басай",
    "slug": "basai"
  },
  {
    "name": "Бевз",
    "slug": "bevz"
  },
  {
    "name": "Безуглий",
    "slug": "bezuhlyi"
  },
  {
    "name": "Біленко",
    "slug": "bilenko"
  },
  {
    "name": "Біос",
    "slug": "bios"
  },
  {
    "name": "Бойко",
    "slug": "boiko"
  },
  {
    "name": "Бондаренко",
    "slug": "bondarenko"
  },
  {
    "name": "Бурда",
    "slug": "burda"
  },
  {
    "name": "Василенко",
    "slug": "vasylenko"
  },
  {
    "name": "Васильків",
    "slug": "vasylkiv"
  },
  {
    "name": "Власов",
    "slug": "vlasov"
  },
  {
    "name": "Волощук",
    "slug": "voloshchuk"
  },
  {
    "name": "Воронцова",
    "slug": "vorontsova"
  },
  {
    "name": "Галімов",
    "slug": "halimov"
  },
  {
    "name": "Гільберг",
    "slug": "hilberh"
  },
  {
    "name": "Гісем",
    "slug": "hisem"
  },
  {
    "name": "Голуб",
    "slug": "holub"
  },
  {
    "name": "Горобець",
    "slug": "horobets"
  },
  {
    "name": "Григорович",
    "slug": "hryhorovych"
  },
  {
    "name": "Гущина",
    "slug": "hushchyna"
  },
  {
    "name": "Довгань",
    "slug": "dovhan"
  },
  {
    "name": "Заболотний",
    "slug": "zabolotnyi"
  },
  {
    "name": "Задорожна",
    "slug": "zadorozhna"
  },
  {
    "name": "Задорожний",
    "slug": "zadorozhnyi"
  },
  {
    "name": "Запотоцький",
    "slug": "zapototskyi"
  },
  {
    "name": "Засєкіна",
    "slug": "zasiekina"
  },
  {
    "name": "Істер",
    "slug": "ister"
  },
  {
    "name": "Калинич",
    "slug": "kalynych"
  },
  {
    "name": "Карпюк",
    "slug": "karpiuk"
  },
  {
    "name": "Кізілова",
    "slug": "kizilova"
  },
  {
    "name": "Кобернік",
    "slug": "kobernik"
  },
  {
    "name": "Ковбасенко",
    "slug": "kovbasenko"
  },
  {
    "name": "Комаровська",
    "slug": "komarovska"
  },
  {
    "name": "Коршунова",
    "slug": "korshunova"
  },
  {
    "name": "Ладиченко",
    "slug": "ladychenko"
  },
  {
    "name": "Лашевська",
    "slug": "lashevska"
  },
  {
    "name": "Літвінова",
    "slug": "litvinova"
  },
  {
    "name": "Максимович",
    "slug": "maksymovych"
  },
  {
    "name": "Мандренко",
    "slug": "mandrenko"
  },
  {
    "name": "Масол",
    "slug": "masol"
  },
  {
    "name": "Мерзляк",
    "slug": "merzliak"
  },
  {
    "name": "Міляновська",
    "slug": "milianovska"
  },
  {
    "name": "Мітчелл",
    "slug": "mitchell"
  },
  {
    "name": "Морзе",
    "slug": "morze"
  },
  {
    "name": "Ніколенко",
    "slug": "nikolenko"
  },
  {
    "name": "Онатій",
    "slug": "onatii"
  },
  {
    "name": "Панарін",
    "slug": "panarin"
  },
  {
    "name": "Пластун",
    "slug": "plastun"
  },
  {
    "name": "Поліщук",
    "slug": "polishchuk"
  },
  {
    "name": "Пометун",
    "slug": "pometun"
  },
  {
    "name": "Попель",
    "slug": "popel"
  },
  {
    "name": "Ривкінд",
    "slug": "ryvkind"
  },
  {
    "name": "Ролік",
    "slug": "rolik"
  },
  {
    "name": "Соболь",
    "slug": "sobol"
  },
  {
    "name": "Сотникова",
    "slug": "sotnykova"
  },
  {
    "name": "Стайрінг",
    "slug": "stairinh"
  },
  {
    "name": "Старагіна",
    "slug": "starahina"
  },
  {
    "name": "Тагліна",
    "slug": "tahlina"
  },
  {
    "name": "Тарасенкова",
    "slug": "tarasenkova"
  },
  {
    "name": "Терещук",
    "slug": "tereshchuk"
  },
  {
    "name": "Ураєва",
    "slug": "uraieva"
  },
  {
    "name": "Хлібовська",
    "slug": "khlibovska"
  },
  {
    "name": "Ходзицька",
    "slug": "khodzytska"
  },
  {
    "name": "Чумак",
    "slug": "chumak"
  },
  {
    "name": "Шиян",
    "slug": "shyian"
  },
  {
    "name": "Щупак",
    "slug": "shchupak"
  },
  {
    "name": "Ярошенко",
    "slug": "yaroshenko"
  },
  {
    "name": "Яценко",
    "slug": "yatsenko"
  }
];

export const REAL_BOOKS_8: RealBookItem[] = [
  {
    "id": "book-8-001",
    "slug": "alhebra-8-klas-bevz-2025",
    "urlSlug": "bevz-2025",
    "title": "Алгебра 8 клас (Бевз, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бевз"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Бевз, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Бевз 2025.pdf",
    "fileSizeBytes": 5317910,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-002",
    "slug": "alhebra-8-klas-merzliak-2025",
    "urlSlug": "merzliak-2025",
    "title": "Алгебра 8 клас (Мерзляк, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Мерзляк, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Мерзляк 2025.pdf",
    "fileSizeBytes": 7354213,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-003",
    "slug": "alhebra-8-klas-tarasenkova-2025",
    "urlSlug": "tarasenkova-2025",
    "title": "Алгебра 8 клас (Тарасенкова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Тарасенкова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Тарасенкова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Тарасенкова 2025.pdf",
    "fileSizeBytes": 31515984,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-004",
    "slug": "anhliiska-mova-8-klas-karpiuk-2025",
    "urlSlug": "karpiuk-2025",
    "title": "Англійська мова 8 клас (Карпюк, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 8 класу (Карпюк, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 8 клас Карпюк 2025.pdf",
    "fileSizeBytes": 35391519,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-005",
    "slug": "anhliiska-mova-8-klas-mitchell-2025",
    "urlSlug": "mitchell-2025",
    "title": "Англійська мова 8 клас (Мітчелл, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 8 класу (Мітчелл, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 8 клас Мітчелл 2025.pdf",
    "fileSizeBytes": 24336122,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-006",
    "slug": "anhliiska-mova-8-klas-stairinh-2025",
    "urlSlug": "stairinh-2025",
    "title": "Англійська мова 8 клас (Стайрінг, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Стайрінг"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 8 класу (Стайрінг, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 8 клас Стайрінг 2025.pdf",
    "fileSizeBytes": 23776960,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-007",
    "slug": "biolohiia-8-klas-balan-2025",
    "urlSlug": "balan-2025",
    "title": "Біологія 8 клас (Балан, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Балан"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Балан, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Балан 2025.pdf",
    "fileSizeBytes": 21123241,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-008",
    "slug": "biolohiia-8-klas-horobets-2025",
    "urlSlug": "horobets-2025",
    "title": "Біологія 8 клас (Горобець, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Горобець"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Горобець, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Горобець 2025.pdf",
    "fileSizeBytes": 28542930,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-009",
    "slug": "biolohiia-8-klas-zadorozhnyi-2025",
    "urlSlug": "zadorozhnyi-2025",
    "title": "Біологія 8 клас (Задорожний, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Задорожний, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Задорожний 2025.pdf",
    "fileSizeBytes": 59711888,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-010",
    "slug": "biolohiia-8-klas-sobol-2025",
    "urlSlug": "sobol-2025",
    "title": "Біологія 8 клас (Соболь, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Соболь, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Соболь 2025.pdf",
    "fileSizeBytes": 58544532,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-011",
    "slug": "biolohiia-8-klas-tahlina-2025",
    "urlSlug": "tahlina-2025",
    "title": "Біологія 8 клас (Тагліна, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Тагліна"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Тагліна, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Тагліна 2025.pdf",
    "fileSizeBytes": 62478920,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-012",
    "slug": "vsesvitnia-istoriia-8-klas-vasylkiv-2025",
    "urlSlug": "vasylkiv-2025",
    "title": "Всесвітня історія 8 клас (Васильків, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Васильків, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 8 клас Васильків 2025.pdf",
    "fileSizeBytes": 25671559,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-013",
    "slug": "vsesvitnia-istoriia-8-klas-ladychenko-2025",
    "urlSlug": "ladychenko-2025",
    "title": "Всесвітня історія 8 клас (Ладиченко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ладиченко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Ладиченко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 8 клас Ладиченко 2025.pdf",
    "fileSizeBytes": 14405398,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-014",
    "slug": "vsesvitnia-istoriia-8-klas-pometun-2025",
    "urlSlug": "pometun-2025",
    "title": "Всесвітня історія 8 клас (Пометун, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Пометун, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 8 клас Пометун 2025.pdf",
    "fileSizeBytes": 50426347,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-015",
    "slug": "vsesvitnia-istoriia-8-klas-shchupak-2025",
    "urlSlug": "shchupak-2025",
    "title": "Всесвітня історія 8 клас (Щупак, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Щупак, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 8 клас Щупак 2025.pdf",
    "fileSizeBytes": 71866116,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-016",
    "slug": "vsesvitnia-istoriia-8-klas-hisem-2025",
    "urlSlug": "hisem-2025",
    "title": "Всесвітня історія 8 клас (Гісем, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Гісем, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія мова 8 клас Гісем 2025.pdf",
    "fileSizeBytes": 77344414,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-017",
    "slug": "heohrafiia-8-klas-hilberh-2025",
    "urlSlug": "hilberh-2025",
    "title": "Географія 8 клас (Гільберг, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Гільберг, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геогафія 8 клас Гільберг 2025.pdf",
    "fileSizeBytes": 31003508,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-018",
    "slug": "heohrafiia-8-klas-bezuhlyi-2025",
    "urlSlug": "bezuhlyi-2025",
    "title": "Географія 8 клас (Безуглий, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Безуглий"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Безуглий, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Безуглий 2025.pdf",
    "fileSizeBytes": 22548001,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-019",
    "slug": "heohrafiia-8-klas-boiko-2025",
    "urlSlug": "boiko-2025",
    "title": "Географія 8 клас (Бойко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бойко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Бойко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Бойко 2025.pdf",
    "fileSizeBytes": 68670906,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-020",
    "slug": "heohrafiia-8-klas-dovhan-2025",
    "urlSlug": "dovhan-2025",
    "title": "Географія 8 клас (Довгань, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Довгань"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Довгань, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Довгань 2025.pdf",
    "fileSizeBytes": 93340310,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-021",
    "slug": "heohrafiia-8-klas-zapototskyi-2025",
    "urlSlug": "zapototskyi-2025",
    "title": "Географія 8 клас (Запотоцький, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Запотоцький"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Запотоцький, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Запотоцький 2025.pdf",
    "fileSizeBytes": 29608742,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-022",
    "slug": "heohrafiia-8-klas-kobernik-2025",
    "urlSlug": "kobernik-2025",
    "title": "Географія 8 клас (Кобернік, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Кобернік, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Кобернік 2025.pdf",
    "fileSizeBytes": 92733798,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-023",
    "slug": "heometriia-8-klas-bevz-2025",
    "urlSlug": "bevz-2025",
    "title": "Геометрія 8 клас (Бевз, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бевз"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Бевз, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Бевз 2025.pdf",
    "fileSizeBytes": 13048318,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-024",
    "slug": "heometriia-8-klas-burda-2025",
    "urlSlug": "burda-2025",
    "title": "Геометрія 8 клас (Бурда, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бурда"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Бурда, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Бурда 2025.pdf",
    "fileSizeBytes": 62750930,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-025",
    "slug": "heometriia-8-klas-ister-2025-z-vsho",
    "urlSlug": "ister-2025-z-vsho",
    "title": "Геометрія 8 клас (Істер, 2025, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Істер, 2025, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Істер 2025 з ВШО.pdf",
    "fileSizeBytes": 31712240,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-026",
    "slug": "heometriia-8-klas-merzliak-2025",
    "urlSlug": "merzliak-2025",
    "title": "Геометрія 8 клас (Мерзляк, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Мерзляк, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Мерзляк 2025.pdf",
    "fileSizeBytes": 7034291,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-027",
    "slug": "hromadianska-osvita-8-klas-vasylkiv-2025",
    "urlSlug": "vasylkiv-2025",
    "title": "Громадянська освіта 8 клас (Васильків, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 8 класу (Васильків, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 8 клас Васильків 2025.pdf",
    "fileSizeBytes": 17253152,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-028",
    "slug": "hromadianska-osvita-8-klas-pometun-2025",
    "urlSlug": "pometun-2025",
    "title": "Громадянська освіта 8 клас (Пометун, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 8 класу (Пометун, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 8 клас Пометун 2025.pdf",
    "fileSizeBytes": 14425813,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-029",
    "slug": "zarubizhna-literatura-8-klas-voloshchuk-2025",
    "urlSlug": "voloshchuk-2025",
    "title": "Зарубіжна література 8 клас (Волощук, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Волощук"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Волощук, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Волощук 2025.pdf",
    "fileSizeBytes": 11245560,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-030",
    "slug": "zarubizhna-literatura-8-klas-kovbasenko-2025",
    "urlSlug": "kovbasenko-2025",
    "title": "Зарубіжна література 8 клас (Ковбасенко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ковбасенко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Ковбасенко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Ковбасенко 2025.pdf",
    "fileSizeBytes": 25141432,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-031",
    "slug": "zarubizhna-literatura-8-klas-milianovska-2025",
    "urlSlug": "milianovska-2025",
    "title": "Зарубіжна література 8 клас (Міляновська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Міляновська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Міляновська 2025.pdf",
    "fileSizeBytes": 21691223,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-032",
    "slug": "zarubizhna-literatura-8-klas-nikolenko-2025",
    "urlSlug": "nikolenko-2025",
    "title": "Зарубіжна література 8 клас (Ніколенко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Ніколенко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Ніколенко 2025.pdf",
    "fileSizeBytes": 16606067,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-033",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-vasylenko-2025",
    "urlSlug": "vasylenko-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Василенко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Василенко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Василенко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Василенко 2025.pdf",
    "fileSizeBytes": 38406378,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-034",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-vorontsova-2025",
    "urlSlug": "vorontsova-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Воронцова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Воронцова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Воронцова 2025.pdf",
    "fileSizeBytes": 51733683,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-035",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-hushchyna-2025",
    "urlSlug": "hushchyna-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Гущина, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гущина"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Гущина, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Гущина 2025.pdf",
    "fileSizeBytes": 18916772,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-036",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-zadorozhna-2025",
    "urlSlug": "zadorozhna-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Задорожна, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Задорожна"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Задорожна, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Задорожна 2025.pdf",
    "fileSizeBytes": 10209515,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-037",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-polishchuk-2025",
    "urlSlug": "polishchuk-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Поліщук, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Поліщук"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Поліщук, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Поліщук 2025.pdf",
    "fileSizeBytes": 42134531,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-038",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-shyian-2025",
    "urlSlug": "shyian-2025",
    "title": "Здоров'я, безпека та добробут 8 клас (Шиян, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Шиян"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Шиян, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 8 клас Шиян 2025.pdf",
    "fileSizeBytes": 56108120,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-039",
    "slug": "informatyka-8-klas-bios-2025",
    "urlSlug": "bios-2025",
    "title": "Інформатика 8 клас (Біос, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Біос"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Біос, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Біос 2025.pdf",
    "fileSizeBytes": 26201123,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-040",
    "slug": "informatyka-8-klas-bondarenko-2025",
    "urlSlug": "bondarenko-2025",
    "title": "Інформатика 8 клас (Бондаренко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бондаренко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Бондаренко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Бондаренко 2025.pdf",
    "fileSizeBytes": 14889315,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-041",
    "slug": "informatyka-8-klas-korshunova-2025",
    "urlSlug": "korshunova-2025",
    "title": "Інформатика 8 клас (Коршунова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Коршунова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Коршунова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Коршунова 2025.pdf",
    "fileSizeBytes": 42634346,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-042",
    "slug": "informatyka-8-klas-morze-2025",
    "urlSlug": "morze-2025",
    "title": "Інформатика 8 клас (Морзе, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Морзе, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Морзе 2025.pdf",
    "fileSizeBytes": 23103725,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-043",
    "slug": "informatyka-8-klas-ryvkind-2025",
    "urlSlug": "ryvkind-2025",
    "title": "Інформатика 8 клас (Ривкінд, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Ривкінд, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Ривкінд 2025.pdf",
    "fileSizeBytes": 10839027,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-044",
    "slug": "istoriia-ukraina-i-svit-8-klas-vasylkiv-2025",
    "urlSlug": "vasylkiv-2025",
    "title": "Історія: Україна і світ 8 клас (Васильків, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія: Україна і світ",
    "subjectSlug": "istoriia-ukraina-i-svit",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія: Україна і світ» для 8 класу (Васильків, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія Україна і світ 8 клас Васильків 2025.pdf",
    "fileSizeBytes": 39391581,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-045",
    "slug": "istoriia-ukraina-i-svit-8-klas-shchupak-2025",
    "urlSlug": "shchupak-2025",
    "title": "Історія: Україна і світ 8 клас (Щупак, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія: Україна і світ",
    "subjectSlug": "istoriia-ukraina-i-svit",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія: Україна і світ» для 8 класу (Щупак, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія Україна і світ 8 клас Щупак 2025.pdf",
    "fileSizeBytes": 43474552,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-046",
    "slug": "istoriia-ukrainy-8-klas-vlasov-2025",
    "urlSlug": "vlasov-2025",
    "title": "Історія України 8 клас (Власов, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Власов, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Власов 2025.pdf",
    "fileSizeBytes": 15575823,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-047",
    "slug": "istoriia-ukrainy-8-klas-halimov-2025",
    "urlSlug": "halimov-2025",
    "title": "Історія України 8 клас (Галімов, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Галімов"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Галімов, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Галімов 2025.pdf",
    "fileSizeBytes": 61974785,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-048",
    "slug": "istoriia-ukrainy-8-klas-panarin-2025",
    "urlSlug": "panarin-2025",
    "title": "Історія України 8 клас (Панарін, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Панарін"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Панарін, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Панарін 2025.pdf",
    "fileSizeBytes": 47975152,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-049",
    "slug": "istoriia-ukrainy-8-klas-pometun-2025",
    "urlSlug": "pometun-2025",
    "title": "Історія України 8 клас (Пометун, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Пометун, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Пометун 2025.pdf",
    "fileSizeBytes": 70599194,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-050",
    "slug": "istoriia-ukrainy-8-klas-khlibovska-2025",
    "urlSlug": "khlibovska-2025",
    "title": "Історія України 8 клас (Хлібовська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Хлібовська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Хлібовська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Хлібовська 2025.pdf",
    "fileSizeBytes": 34094230,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-051",
    "slug": "istoriia-ukrainy-8-klas-shchupak-2025",
    "urlSlug": "shchupak-2025",
    "title": "Історія України 8 клас (Щупак, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Щупак, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Щупак 2025.pdf",
    "fileSizeBytes": 73119857,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-052",
    "slug": "literatura-ukrainska-ta-zarubizhna-8-klas-yatsenko-2025-ch-1",
    "urlSlug": "yatsenko-2025-ch-1",
    "title": "Література (українська та зарубіжна) 8 клас (Яценко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Література (українська та зарубіжна)",
    "subjectSlug": "literatura-ukrainska-ta-zarubizhna",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Яценко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Література (українська та зарубіжна)» для 8 класу (Яценко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Література (українська та зарубіжна) 8 клас Яценко 2025 ч.1.pdf",
    "fileSizeBytes": 97665748,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-053",
    "slug": "matematyka-8-klas-ister-2025-ch-1",
    "urlSlug": "ister-2025-ch-1",
    "title": "Математика 8 клас (Істер, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 8 класу (Істер, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 8 клас Істер 2025 ч.1.pdf",
    "fileSizeBytes": 29881514,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-054",
    "slug": "mystetstvo-8-klas-kizilova-2025",
    "urlSlug": "kizilova-2025",
    "title": "Мистецтво 8 клас (Кізілова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Кізілова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Кізілова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 8 клас Кізілова 2025.pdf",
    "fileSizeBytes": 34053002,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-055",
    "slug": "mystetstvo-8-klas-komarovska-2025",
    "urlSlug": "komarovska-2025",
    "title": "Мистецтво 8 клас (Комаровська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Комаровська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Комаровська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 8 клас Комаровська 2025.pdf",
    "fileSizeBytes": 50872199,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-056",
    "slug": "mystetstvo-8-klas-masol-2025",
    "urlSlug": "masol-2025",
    "title": "Мистецтво 8 клас (Масол, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Масол, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 8 клас Масол 2025.pdf",
    "fileSizeBytes": 38041908,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-057",
    "slug": "nimetska-mova-8-klas-basai-2025",
    "urlSlug": "basai-2025",
    "title": "Німецька мова 8 клас (Басай, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Басай"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Басай, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 8 клас Басай 2025.pdf",
    "fileSizeBytes": 31820861,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-058",
    "slug": "nimetska-mova-8-klas-sotnykova-2025-4-y-rik",
    "urlSlug": "sotnykova-2025-4-y-rik",
    "title": "Німецька мова 8 клас (Сотникова, 2025, 4-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2025,
    "part": "4-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2025, 4-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 8 клас Сотникова 2025 4-й рік.pdf",
    "fileSizeBytes": 15815779,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-059",
    "slug": "nimetska-mova-8-klas-sotnykova-2025-8-y-rik",
    "urlSlug": "sotnykova-2025-8-y-rik",
    "title": "Німецька мова 8 клас (Сотникова, 2025, 8-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2025,
    "part": "8-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2025, 8-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 8 клас Сотникова 2025 8-й рік.pdf",
    "fileSizeBytes": 46322184,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-060",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-8-klas-plastun-2025",
    "urlSlug": "plastun-2025",
    "title": "Підприємництво і фінансова грамотність 8 клас (Пластун, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пластун"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 8 класу (Пластун, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Підприємництво і фінансова грамотність 8 клас Пластун 2025.pdf",
    "fileSizeBytes": 15508441,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-061",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-8-klas-rolik-2025",
    "urlSlug": "rolik-2025",
    "title": "Підприємництво і фінансова грамотність 8 клас (Ролік, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ролік"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 8 класу (Ролік, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Підприємництво і фінансова грамотність 8 клас Ролік 2025.pdf",
    "fileSizeBytes": 7795001,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-062",
    "slug": "pryrodnychi-nauky-8-klas-mandrenko-2025",
    "urlSlug": "mandrenko-2025",
    "title": "Природничі науки 8 клас (Мандренко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Природничі науки",
    "subjectSlug": "pryrodnychi-nauky",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мандренко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Природничі науки» для 8 класу (Мандренко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Природничі науки 8 клас Мандренко 2025.pdf",
    "fileSizeBytes": 45746914,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-063",
    "slug": "tekhnolohii-8-klas-bilenko-2025",
    "urlSlug": "bilenko-2025",
    "title": "Технології 8 клас (Біленко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Біленко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 8 класу (Біленко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 8 клас Біленко 2025.pdf",
    "fileSizeBytes": 22861744,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-064",
    "slug": "tekhnolohii-8-klas-tereshchuk-2025",
    "urlSlug": "tereshchuk-2025",
    "title": "Технології 8 клас (Терещук, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Терещук"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 8 класу (Терещук, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 8 клас Терещук 2025.pdf",
    "fileSizeBytes": 32553096,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-065",
    "slug": "tekhnolohii-8-klas-khodzytska-2025",
    "urlSlug": "khodzytska-2025",
    "title": "Технології 8 клас (Ходзицька, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 8 класу (Ходзицька, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 8 клас Ходзицька 2025.pdf",
    "fileSizeBytes": 33901990,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-066",
    "slug": "ukrainska-literatura-8-klas-avramenko-2025",
    "urlSlug": "avramenko-2025",
    "title": "Українська література 8 клас (Авраменко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Авраменко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Авраменко 2025.pdf",
    "fileSizeBytes": 77787190,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-067",
    "slug": "ukrainska-literatura-8-klas-arkhypova-2025",
    "urlSlug": "arkhypova-2025",
    "title": "Українська література 8 клас (Архипова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Архипова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Архипова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Архипова 2025.pdf",
    "fileSizeBytes": 6599065,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-068",
    "slug": "ukrainska-literatura-8-klas-zabolotnyi-2025",
    "urlSlug": "zabolotnyi-2025",
    "title": "Українська література 8 клас (Заболотний, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Заболотний, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Заболотний 2025.pdf",
    "fileSizeBytes": 22671638,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-069",
    "slug": "ukrainska-literatura-8-klas-kalynych-2025",
    "urlSlug": "kalynych-2025",
    "title": "Українська література 8 клас (Калинич, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Калинич"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Калинич, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Калинич 2025.pdf",
    "fileSizeBytes": 20647765,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-070",
    "slug": "ukrainska-literatura-8-klas-yatsenko-2025",
    "urlSlug": "yatsenko-2025",
    "title": "Українська література 8 клас (Яценко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Яценко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Яценко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Яценко 2025.pdf",
    "fileSizeBytes": 85550298,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-071",
    "slug": "ukrainska-mova-8-klas-avramenko-2025",
    "urlSlug": "avramenko-2025",
    "title": "Українська мова 8 клас (Авраменко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Авраменко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Авраменко 2025.pdf",
    "fileSizeBytes": 95268332,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-072",
    "slug": "ukrainska-mova-8-klas-holub-2025",
    "urlSlug": "holub-2025",
    "title": "Українська мова 8 клас (Голуб, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Голуб"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Голуб, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Голуб 2025.pdf",
    "fileSizeBytes": 74192320,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-073",
    "slug": "ukrainska-mova-8-klas-zabolotnyi-2025",
    "urlSlug": "zabolotnyi-2025",
    "title": "Українська мова 8 клас (Заболотний, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Заболотний, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Заболотний 2025.pdf",
    "fileSizeBytes": 9723365,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-074",
    "slug": "ukrainska-mova-8-klas-litvinova-2025",
    "urlSlug": "litvinova-2025",
    "title": "Українська мова 8 клас (Літвінова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Літвінова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Літвінова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Літвінова 2025.pdf",
    "fileSizeBytes": 119854836,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-075",
    "slug": "ukrainska-mova-8-klas-onatii-2025",
    "urlSlug": "onatii-2025",
    "title": "Українська мова 8 клас (Онатій, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Онатій"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Онатій, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Онатій 2025.pdf",
    "fileSizeBytes": 13929801,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-076",
    "slug": "ukrainska-mova-ta-literatury-8-klas-starahina-2025-ch-1",
    "urlSlug": "starahina-2025-ch-1",
    "title": "Українська мова та літератури 8 клас (Старагіна, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та літератури",
    "subjectSlug": "ukrainska-mova-ta-literatury",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Старагіна"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та літератури» для 8 класу (Старагіна, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова, українська та зарубіжна література 8 клас Старагіна 2025 ч.1.pdf",
    "fileSizeBytes": 25649566,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-077",
    "slug": "fizyka-8-klas-bariakhtar-2025",
    "urlSlug": "bariakhtar-2025",
    "title": "Фізика 8 клас (Бар'яхтар, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бар'яхтар"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Бар'яхтар, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 8 клас Бар'яхтар 2025.pdf",
    "fileSizeBytes": 38426693,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-078",
    "slug": "fizyka-8-klas-zasiekina-2025",
    "urlSlug": "zasiekina-2025",
    "title": "Фізика 8 клас (Засєкіна, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Засєкіна"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Засєкіна, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 8 клас Засєкіна 2025.pdf",
    "fileSizeBytes": 58007979,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-079",
    "slug": "fizyka-8-klas-maksymovych-2025",
    "urlSlug": "maksymovych-2025",
    "title": "Фізика 8 клас (Максимович, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Максимович"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Максимович, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 8 клас Максимович 2025.pdf",
    "fileSizeBytes": 16391615,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-080",
    "slug": "frantsuzka-mova-8-klas-uraieva-2025",
    "urlSlug": "uraieva-2025",
    "title": "Французька мова 8 клас (Ураєва, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 8 класу (Ураєва, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 8 клас Ураєва 2025.pdf",
    "fileSizeBytes": 12969540,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-081",
    "slug": "frantsuzka-mova-8-klas-chumak-2025",
    "urlSlug": "chumak-2025",
    "title": "Французька мова 8 клас (Чумак, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 8 класу (Чумак, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 8 клас Чумак 2025.pdf",
    "fileSizeBytes": 30298830,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-082",
    "slug": "khimiia-8-klas-hryhorovych-2025",
    "urlSlug": "hryhorovych-2025",
    "title": "Хімія 8 клас (Григорович, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Григорович, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Григорович 2025.pdf",
    "fileSizeBytes": 36617130,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-083",
    "slug": "khimiia-8-klas-lashevska-2025",
    "urlSlug": "lashevska-2025",
    "title": "Хімія 8 клас (Лашевська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Лашевська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Лашевська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Лашевська 2025.pdf",
    "fileSizeBytes": 76490625,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-084",
    "slug": "khimiia-8-klas-popel-2025",
    "urlSlug": "popel-2025",
    "title": "Хімія 8 клас (Попель, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Попель"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Попель, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Попель 2025.pdf",
    "fileSizeBytes": 8025659,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-085",
    "slug": "khimiia-8-klas-yaroshenko-2025",
    "urlSlug": "yaroshenko-2025",
    "title": "Хімія 8 клас (Ярошенко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ярошенко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Ярошенко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Ярошенко 2025.pdf",
    "fileSizeBytes": 54922039,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-086",
    "slug": "alhebra-8-klas-ister-2025",
    "urlSlug": "ister-2025",
    "title": "Алгебра 8 клас (Істер, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Істер, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Переглянути підручник Алгебра 8 клас Істер 2025.pdf",
    "fileSizeBytes": 26341343,
    "gdzCount": 0,
    "viewsCount": 0
  }
];

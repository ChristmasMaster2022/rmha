// AUTO-GENERATED: 198 newest verified books with R2 PDFs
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
  },
  {
    "name": "Буквар",
    "slug": "bukvar",
    "color": "#0F766E",
    "icon": "BookOpen",
    "sortOrder": 26
  },
  {
    "name": "Я досліджую світ",
    "slug": "ya-doslidzhuiu-svit",
    "color": "#059669",
    "icon": "Globe",
    "sortOrder": 27
  },
  {
    "name": "Українська мова та читання",
    "slug": "ukrainska-mova-ta-chytannia",
    "color": "#0F766E",
    "icon": "BookOpen",
    "sortOrder": 28
  },
  {
    "name": "Дизайн і технології",
    "slug": "dyzain-i-tekhnolohii",
    "color": "#57534E",
    "icon": "Wrench",
    "sortOrder": 29
  },
  {
    "name": "Пізнаємо природу",
    "slug": "piznaiemo-pryrodu",
    "color": "#15803D",
    "icon": "Sprout",
    "sortOrder": 30
  },
  {
    "name": "Етика",
    "slug": "etyka",
    "color": "#6D28D9",
    "icon": "Scale",
    "sortOrder": 31
  },
  {
    "name": "Вступ до історії України",
    "slug": "vstup-do-istorii-ukrainy",
    "color": "#B45309",
    "icon": "Landmark",
    "sortOrder": 32
  },
  {
    "name": "Іспанська мова",
    "slug": "ispanska-mova",
    "color": "#4F46E5",
    "icon": "Languages",
    "sortOrder": 33
  },
  {
    "name": "Біологія і екологія",
    "slug": "biolohiia-i-ekolohiia",
    "color": "#166534",
    "icon": "Leaf",
    "sortOrder": 35
  },
  {
    "name": "Захист Вітчизни",
    "slug": "zakhyst-vitchyzny",
    "color": "#475569",
    "icon": "Scale",
    "sortOrder": 36
  },
  {
    "name": "Правознавство",
    "slug": "pravoznavstvo",
    "color": "#475569",
    "icon": "Scale",
    "sortOrder": 38
  },
  {
    "name": "Астрономія",
    "slug": "astronomiia",
    "color": "#0369A1",
    "icon": "Atom",
    "sortOrder": 39
  },
  {
    "name": "Економіка",
    "slug": "ekonomika",
    "color": "#3F6212",
    "icon": "Coins",
    "sortOrder": 40
  },
  {
    "name": "Довкілля",
    "slug": "dovkillia",
    "color": "#15803D",
    "icon": "Sprout",
    "sortOrder": 41
  },
  {
    "name": "Природознавство",
    "slug": "pryrodoznavstvo",
    "color": "#15803D",
    "icon": "Sprout",
    "sortOrder": 42
  },
  {
    "name": "Основи здоров'я",
    "slug": "osnovy-zdorovia",
    "color": "#0F766E",
    "icon": "HeartPulse",
    "sortOrder": 43
  },
  {
    "name": "Досліджуємо історію і суспільство",
    "slug": "doslidzhuiemo-istoriiu-i-suspilstvo",
    "color": "#A16207",
    "icon": "Landmark",
    "sortOrder": 44
  },
  {
    "name": "Історія України. Всесвітня історія",
    "slug": "istoriia-ukrainy-vsesvitnia-istoriia",
    "color": "#A16207",
    "icon": "ScrollText",
    "sortOrder": 45
  },
  {
    "name": "Завантажити Я досліджую світ",
    "slug": "zavantazhyty-ya-doslidzhuiu-svit",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Літературне читання",
    "slug": "literaturne-chytannia",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Українська мова Буквар",
    "slug": "ukrainska-mova-bukvar",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  }
];

export const REAL_AUTHORS: RealAuthor[] = [
  {
    "name": "Авраменко",
    "slug": "avramenko"
  },
  {
    "name": "Агєєва",
    "slug": "ahieieva"
  },
  {
    "name": "Аристова",
    "slug": "arystova"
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
    "name": "Бар’яхтар",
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
    "name": "Бібік",
    "slug": "bibik"
  },
  {
    "name": "Біда",
    "slug": "bida"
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
    "name": "Богданець-Білоскаленко",
    "slug": "bohdanets-biloskalenko"
  },
  {
    "name": "Богданович",
    "slug": "bohdanovych"
  },
  {
    "name": "Бойко",
    "slug": "boiko"
  },
  {
    "name": "Большакова",
    "slug": "bolshakova"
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
    "name": "Буренко",
    "slug": "burenko"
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
    "name": "Вашуленко",
    "slug": "vashulenko"
  },
  {
    "name": "Вілсон",
    "slug": "vilson"
  },
  {
    "name": "Власов",
    "slug": "vlasov"
  },
  {
    "name": "Волощенко",
    "slug": "voloshchenko"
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
    "name": "Воскресенська",
    "slug": "voskresenska"
  },
  {
    "name": "Гайдамака",
    "slug": "haidamaka"
  },
  {
    "name": "Галімов",
    "slug": "halimov"
  },
  {
    "name": "Герасимів",
    "slug": "herasymiv"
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
    "name": "Гісь",
    "slug": "his"
  },
  {
    "name": "Глазова",
    "slug": "hlazova"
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
    "name": "Грущинська",
    "slug": "hrushchynska"
  },
  {
    "name": "Губарєва",
    "slug": "hubarieva"
  },
  {
    "name": "Гудима",
    "slug": "hudyma"
  },
  {
    "name": "Гупан",
    "slug": "hupan"
  },
  {
    "name": "Гурська",
    "slug": "hurska"
  },
  {
    "name": "Гущина",
    "slug": "hushchyna"
  },
  {
    "name": "Давидюк",
    "slug": "davydiuk"
  },
  {
    "name": "Джозеф",
    "slug": "dzhozef"
  },
  {
    "name": "Довгань",
    "slug": "dovhan"
  },
  {
    "name": "Доценко",
    "slug": "dotsenko"
  },
  {
    "name": "Дрібниця",
    "slug": "dribnytsia"
  },
  {
    "name": "Жаркова",
    "slug": "zharkova"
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
    "name": "Заїка",
    "slug": "zaika"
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
    "name": "Захарійчук",
    "slug": "zakhariichuk"
  },
  {
    "name": "Ісаєва",
    "slug": "isaieva"
  },
  {
    "name": "Істер",
    "slug": "ister"
  },
  {
    "name": "Іщенко",
    "slug": "ishchenko"
  },
  {
    "name": "Калинич",
    "slug": "kalynych"
  },
  {
    "name": "Калініченко",
    "slug": "kalinichenko"
  },
  {
    "name": "Карпюк",
    "slug": "karpiuk"
  },
  {
    "name": "Кварцова",
    "slug": "kvartsova"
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
    "name": "Козак",
    "slug": "kozak"
  },
  {
    "name": "Комаровська",
    "slug": "komarovska"
  },
  {
    "name": "Кондратова",
    "slug": "kondratova"
  },
  {
    "name": "Корнієнко",
    "slug": "korniienko"
  },
  {
    "name": "Корчевська",
    "slug": "korchevska"
  },
  {
    "name": "Коршунова",
    "slug": "korshunova"
  },
  {
    "name": "Коста",
    "slug": "kosta"
  },
  {
    "name": "Кравцова",
    "slug": "kravtsova"
  },
  {
    "name": "Крупська",
    "slug": "krupska"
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
    "name": "Лємешева",
    "slug": "liemesheva"
  },
  {
    "name": "Листопад",
    "slug": "lystopad"
  },
  {
    "name": "Літвінова",
    "slug": "litvinova"
  },
  {
    "name": "Логачевська",
    "slug": "lohachevska"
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
    "name": "Мідак",
    "slug": "midak"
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
    "name": "Наровлянський",
    "slug": "narovlianskyi"
  },
  {
    "name": "Наумчук",
    "slug": "naumchuk"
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
    "name": "Остапенко",
    "slug": "ostapenko"
  },
  {
    "name": "Панарін",
    "slug": "panarin"
  },
  {
    "name": "Пахаренко",
    "slug": "pakharenko"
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
    "name": "Пономарьова",
    "slug": "ponomarova"
  },
  {
    "name": "Попель",
    "slug": "popel"
  },
  {
    "name": "Пришляк",
    "slug": "pryshliak"
  },
  {
    "name": "Пухта",
    "slug": "pukhta"
  },
  {
    "name": "Редько",
    "slug": "redko"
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
    "name": "Рубля",
    "slug": "rublia"
  },
  {
    "name": "Руденко",
    "slug": "rudenko"
  },
  {
    "name": "Савченко",
    "slug": "savchenko"
  },
  {
    "name": "Савчин",
    "slug": "savchyn"
  },
  {
    "name": "Савчук",
    "slug": "savchuk"
  },
  {
    "name": "Скворцова",
    "slug": "skvortsova"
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
    "name": "Стеценко",
    "slug": "stetsenko"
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
    "name": "Шаламов",
    "slug": "shalamov"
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
    "id": "book-5-320",
    "slug": "anhliiska-mova-5-klas-kosta-2022",
    "urlSlug": "kosta-2022",
    "title": "Англійська мова 5 клас (Коста, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Коста"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 5 класу (Коста, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Коста 5 клас 2022 в pdf форматі.pdf",
    "fileSizeBytes": 45493248,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-323",
    "slug": "doslidzhuiemo-istoriiu-i-suspilstvo-5-klas-pometun-2022",
    "urlSlug": "pometun-2022",
    "title": "Досліджуємо історію і суспільство 5 клас (Пометун, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Досліджуємо історію і суспільство",
    "subjectSlug": "doslidzhuiemo-istoriiu-i-suspilstvo",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Досліджуємо історію і суспільство» для 5 класу (Пометун, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Досліджуємо історію і суспільство 5 клас Пометун 2022 в pdf форматі.pdf",
    "fileSizeBytes": 16517860,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-322",
    "slug": "dovkillia-5-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2",
    "title": "Довкілля 5 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Довкілля",
    "subjectSlug": "dovkillia",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Довкілля» для 5 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Довкілля 5 клас Григорович_part2.pdf",
    "fileSizeBytes": 27373158,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-324",
    "slug": "etyka-5-klas-davydiuk-2022",
    "urlSlug": "davydiuk-2022",
    "title": "Етика 5 клас (Давидюк, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Етика",
    "subjectSlug": "etyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Давидюк"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Етика» для 5 класу (Давидюк, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Етика 5 клас Давидюк 2022 в pdf форматі.pdf",
    "fileSizeBytes": 117819066,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-344",
    "slug": "frantsuzka-mova-5-klas-chumak-2022",
    "urlSlug": "chumak-2022",
    "title": "Французька мова 5 клас (Чумак, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 5 класу (Чумак, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 5 клас Чумак 2022 в pdf форматі.pdf",
    "fileSizeBytes": 32279067,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-329",
    "slug": "informatyka-5-klas-ryvkind-2022",
    "urlSlug": "ryvkind-2022",
    "title": "Інформатика 5 клас (Ривкінд, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 5 класу (Ривкінд, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 5 клас Ривкінд 2022 в pdf форматі.pdf",
    "fileSizeBytes": 20209979,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-331",
    "slug": "matematyka-5-klas-ister-2022",
    "urlSlug": "ister-2022",
    "title": "Математика 5 клас (Істер, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 5 класу (Істер, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 5 клас Істер 2022.pdf",
    "fileSizeBytes": 44934773,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-332",
    "slug": "mystetstvo-5-klas-masol-2022",
    "urlSlug": "masol-2022",
    "title": "Мистецтво 5 клас (Масол, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 5 класу (Масол, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 5 клас Масол 2022 в pdf форматі.pdf",
    "fileSizeBytes": 18096659,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-334",
    "slug": "nimetska-mova-5-klas-sotnykova-2022",
    "urlSlug": "sotnykova-2022",
    "title": "Німецька мова 5 клас (Сотникова, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 5 класу (Сотникова, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 5 клас Сотникова 2022 в pdf форматі.pdf",
    "fileSizeBytes": 12459656,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-335",
    "slug": "piznaiemo-pryrodu-5-klas-bida-2022",
    "urlSlug": "bida-2022",
    "title": "Пізнаємо природу 5 клас (Біда, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Пізнаємо природу",
    "subjectSlug": "piznaiemo-pryrodu",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Біда"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Пізнаємо природу» для 5 класу (Біда, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Пізнаємо природу 5 клас Біда 2022 в pdf форматі.pdf",
    "fileSizeBytes": 92213085,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-336",
    "slug": "piznaiemo-pryrodu-5-klas-zasiekina-2022",
    "urlSlug": "zasiekina-2022",
    "title": "Пізнаємо природу 5 клас (Засєкіна, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Пізнаємо природу",
    "subjectSlug": "piznaiemo-pryrodu",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Засєкіна"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Пізнаємо природу» для 5 класу (Засєкіна, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Пізнаємо природу 5 клас Засєкіна 2022 в pdf форматі.pdf",
    "fileSizeBytes": 79332003,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-337",
    "slug": "pryrodoznavstvo-5-klas-hryhorovych-2022",
    "urlSlug": "hryhorovych-2022",
    "title": "Природознавство 5 клас (Григорович, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Природознавство",
    "subjectSlug": "pryrodoznavstvo",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Природознавство» для 5 класу (Григорович, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Природознавство 5 клас Григорович 2022 в pdf форматі.pdf",
    "fileSizeBytes": 25627966,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-338",
    "slug": "tekhnolohii-5-klas-khodzytska-2022",
    "urlSlug": "khodzytska-2022",
    "title": "Технології 5 клас (Ходзицька, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 5 класу (Ходзицька, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Технології 5 клас Ходзицька 2022 в pdf форматі.pdf",
    "fileSizeBytes": 41611627,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-340",
    "slug": "ukrainska-literatura-5-klas-avramenko-2022",
    "urlSlug": "avramenko-2022",
    "title": "Українська література 5 клас (Авраменко, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 5 класу (Авраменко, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська література 5 клас Авраменко 2022 в pdf форматі.pdf",
    "fileSizeBytes": 50986332,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-342",
    "slug": "ukrainska-mova-5-klas-zabolotnyi-2022",
    "urlSlug": "zabolotnyi-2022",
    "title": "Українська мова 5 клас (Заболотний, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 5 класу (Заболотний, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 5 клас Заболотний 2022 в pdf форматі.pdf",
    "fileSizeBytes": 64490939,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-321",
    "slug": "vstup-do-istorii-ukrainy-5-klas-shchupak-2022",
    "urlSlug": "shchupak-2022",
    "title": "Вступ до історії України 5 клас (Щупак, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Вступ до історії України",
    "subjectSlug": "vstup-do-istorii-ukrainy",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Вступ до історії України» для 5 класу (Щупак, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Вступ до історії України 5 клас Щупак 2022 в pdf форматі.pdf",
    "fileSizeBytes": 73417951,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-326",
    "slug": "zarubizhna-literatura-5-klas-nikolenko-2022",
    "urlSlug": "nikolenko-2022",
    "title": "Зарубіжна література 5 клас (Ніколенко, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 5 класу (Ніколенко, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 5 клас Ніколенко 2022 в pdf форматі.pdf",
    "fileSizeBytes": 6949196,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-327",
    "slug": "zdorovia-bezpeka-ta-dobrobut-5-klas-vorontsova-2022",
    "urlSlug": "vorontsova-2022",
    "title": "Здоров'я, безпека та добробут 5 клас (Воронцова, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 5 класу (Воронцова, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Здоров'я, безпека та добробут 5 клас Воронцова 2022 в pdf форматі.pdf",
    "fileSizeBytes": 89201625,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-345",
    "slug": "anhliiska-mova-6-klas-kosta-2023",
    "urlSlug": "kosta-2023",
    "title": "Англійська мова 6 клас (Коста, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Коста"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 6 класу (Коста, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 6 клас Коста 2023 в pdf форматі.pdf",
    "fileSizeBytes": 49376239,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-346",
    "slug": "heohrafiia-6-klas-hilberh-2023",
    "urlSlug": "hilberh-2023",
    "title": "Географія 6 клас (Гільберг, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 6 класу (Гільберг, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 6 клас Гільберг 2023 в pdf форматі.pdf",
    "fileSizeBytes": 33144707,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-347",
    "slug": "hromadianska-osvita-6-klas-pometun-2026",
    "urlSlug": "pometun-2026",
    "title": "Громадянська освіта 6 клас (Пометун, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 6 класу (Пометун, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 6 клас Пометун 2026 в pdf форматі.pdf",
    "fileSizeBytes": 49172809,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-352",
    "slug": "informatyka-6-klas-ryvkind-2023",
    "urlSlug": "ryvkind-2023",
    "title": "Інформатика 6 клас (Ривкінд, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 6 класу (Ривкінд, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 6 клас Ривкінд 2023 в pdf форматі.pdf",
    "fileSizeBytes": 107152439,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-353",
    "slug": "istoriia-ukrainy-vsesvitnia-istoriia-6-klas-shchupak-2023",
    "urlSlug": "shchupak-2023",
    "title": "Історія України. Всесвітня історія 6 клас (Щупак, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України. Всесвітня історія",
    "subjectSlug": "istoriia-ukrainy-vsesvitnia-istoriia",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України. Всесвітня історія» для 6 класу (Щупак, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України. Всесвітня історія 6 клас Щупак 2023 в pdf форматі.pdf",
    "fileSizeBytes": 100034851,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-356",
    "slug": "mystetstvo-6-klas-masol-2023",
    "urlSlug": "masol-2023",
    "title": "Мистецтво 6 клас (Масол, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 6 класу (Масол, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 6 клас Масол 2023 в pdf форматі.pdf",
    "fileSizeBytes": 15542046,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-357",
    "slug": "nimetska-mova-6-klas-sotnykova-2023-2-y-rik-navchannia",
    "urlSlug": "sotnykova-2023-2-y-rik-navchannia",
    "title": "Німецька мова 6 клас (Сотникова, 2023, 2-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "2-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 6 класу (Сотникова, 2023, 2-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 6 клас Сотникова 2023 2-й рік навчання в pdf форматі.pdf",
    "fileSizeBytes": 12343474,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-358",
    "slug": "piznaiemo-pryrodu-6-klas-bida-2023",
    "urlSlug": "bida-2023",
    "title": "Пізнаємо природу 6 клас (Біда, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Пізнаємо природу",
    "subjectSlug": "piznaiemo-pryrodu",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Біда"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Пізнаємо природу» для 6 класу (Біда, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Пізнаємо природу 6 клас Біда 2023 в pdf форматі.pdf",
    "fileSizeBytes": 75540685,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-359",
    "slug": "tekhnolohii-6-klas-khodzytska-2023",
    "urlSlug": "khodzytska-2023",
    "title": "Технології 6 клас (Ходзицька, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 6 класу (Ходзицька, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 6 клас Ходзицька 2023 в pdf форматі.pdf",
    "fileSizeBytes": 16602062,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-360",
    "slug": "ukrainska-literatura-6-klas-avramenko-2023",
    "urlSlug": "avramenko-2023",
    "title": "Українська література 6 клас (Авраменко, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 6 класу (Авраменко, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 6 клас Авраменко 2023 в pdf форматі.pdf",
    "fileSizeBytes": 15680212,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-362",
    "slug": "ukrainska-mova-6-klas-zabolotnyi-2023",
    "urlSlug": "zabolotnyi-2023",
    "title": "Українська мова 6 клас (Заболотний, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 6 класу (Заболотний, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 6 клас Заболотний 2023 в pdf форматі.pdf",
    "fileSizeBytes": 140101968,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-349",
    "slug": "zarubizhna-literatura-6-klas-nikolenko-2023",
    "urlSlug": "nikolenko-2023",
    "title": "Зарубіжна література 6 клас (Ніколенко, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 6 класу (Ніколенко, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 6 клас Ніколенко 2023 в pdf форматі.pdf",
    "fileSizeBytes": 9012560,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-350",
    "slug": "zdorovia-bezpeka-ta-dobrobut-6-klas-vorontsova-2023",
    "urlSlug": "vorontsova-2023",
    "title": "Здоров'я, безпека та добробут 6 клас (Воронцова, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 6 класу (Воронцова, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 6 клас Воронцова 2023 в pdf форматі.pdf",
    "fileSizeBytes": 66359905,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-364",
    "slug": "alhebra-7-klas-ister-2024",
    "urlSlug": "ister-2024",
    "title": "Алгебра 7 клас (Істер, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 7 класу (Істер, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Переглянути підручник Алгебра 7 клас Істер 2024.pdf",
    "fileSizeBytes": 17897112,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-365",
    "slug": "anhliiska-mova-7-klas-kosta-2024",
    "urlSlug": "kosta-2024",
    "title": "Англійська мова 7 клас (Коста, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Коста"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 7 класу (Коста, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова Коста 7 клас 2024.pdf",
    "fileSizeBytes": 35270002,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-366",
    "slug": "anhliiska-mova-7-klas-mitchell-2024",
    "urlSlug": "mitchell-2024",
    "title": "Англійська мова 7 клас (Мітчелл, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 7 класу (Мітчелл, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова Мітчелл 7 клас 2024.pdf",
    "fileSizeBytes": 55755295,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-367",
    "slug": "biolohiia-7-klas-balan-2024",
    "urlSlug": "balan-2024",
    "title": "Біологія 7 клас (Балан, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Балан"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 7 класу (Балан, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія Балан 7 клас 2024.pdf",
    "fileSizeBytes": 18201637,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-390",
    "slug": "fizyka-7-klas-bariakhtar-2024",
    "urlSlug": "bariakhtar-2024",
    "title": "Фізика 7 клас (Бар’яхтар, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 7 класу (Бар’яхтар, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 7 клас Бар’яхтар 2024.pdf",
    "fileSizeBytes": 38290113,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-372",
    "slug": "heohrafiia-7-klas-hilberh-2024",
    "urlSlug": "hilberh-2024",
    "title": "Географія 7 клас (Гільберг, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 7 класу (Гільберг, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 7 клас Гільберг 2024.pdf",
    "fileSizeBytes": 59534187,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-373",
    "slug": "heometriia-7-klas-ister-2024",
    "urlSlug": "ister-2024",
    "title": "Геометрія 7 клас (Істер, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 7 класу (Істер, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 7 клас Істер 2024.pdf",
    "fileSizeBytes": 17573068,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-374",
    "slug": "hromadianska-osvita-7-klas-pometun-2026",
    "urlSlug": "pometun-2026-2",
    "title": "Громадянська освіта 7 клас (Пометун, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 7 класу (Пометун, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 7 клас Пометун 2026 в pdf форматі.pdf",
    "fileSizeBytes": 67323750,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-379",
    "slug": "informatyka-7-klas-ryvkind-2024",
    "urlSlug": "ryvkind-2024",
    "title": "Інформатика 7 клас (Ривкінд, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 7 класу (Ривкінд, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 7 клас Ривкінд 2024 в pdf форматі.pdf",
    "fileSizeBytes": 15980057,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-381",
    "slug": "istoriia-ukrainy-7-klas-shchupak-2024",
    "urlSlug": "shchupak-2024",
    "title": "Історія України 7 клас (Щупак, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 7 класу (Щупак, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України Щупак 7 клас 2024.pdf",
    "fileSizeBytes": 55863123,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-380",
    "slug": "istoriia-ukrainy-7-klas-dribnytsia-2020",
    "urlSlug": "dribnytsia-2020",
    "title": "Історія України 7 клас (Дрібниця, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Дрібниця"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 7 класу (Дрібниця, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія України Дрібниця 7 клас 2020 в pdf форматі.pdf",
    "fileSizeBytes": 32698002,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-392",
    "slug": "khimiia-7-klas-hryhorovych-2024",
    "urlSlug": "hryhorovych-2024",
    "title": "Хімія 7 клас (Григорович, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 7 класу (Григорович, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 7 клас Григорович 2024.pdf",
    "fileSizeBytes": 41347827,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-382",
    "slug": "pryrodnychi-nauky-7-klas-mandrenko-2026",
    "urlSlug": "mandrenko-2026",
    "title": "Природничі науки 7 клас (Мандренко, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Природничі науки",
    "subjectSlug": "pryrodnychi-nauky",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Мандренко"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Природничі науки» для 7 класу (Мандренко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Природничі науки 7 клас Мандренко 2026.pdf",
    "fileSizeBytes": 20208909,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-383",
    "slug": "tekhnolohii-7-klas-khodzytska-2024",
    "urlSlug": "khodzytska-2024",
    "title": "Технології 7 клас (Ходзицька, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 7 класу (Ходзицька, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 7 клас Ходзицька 2024.pdf",
    "fileSizeBytes": 26651863,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-385",
    "slug": "ukrainska-literatura-7-klas-avramenko-2024",
    "urlSlug": "avramenko-2024",
    "title": "Українська література 7 клас (Авраменко, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 7 класу (Авраменко, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 7 клас Авраменко 2024.pdf",
    "fileSizeBytes": 11363485,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-387",
    "slug": "ukrainska-mova-7-klas-zabolotnyi-2024",
    "urlSlug": "zabolotnyi-2024",
    "title": "Українська мова 7 клас (Заболотний, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 7 класу (Заболотний, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 7 клас Заболотний 2024 в pdf форматі.pdf",
    "fileSizeBytes": 10788148,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-370",
    "slug": "vsesvitnia-istoriia-7-klas-shchupak-2024",
    "urlSlug": "shchupak-2024",
    "title": "Всесвітня історія 7 клас (Щупак, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 7 класу (Щупак, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 7 клас Щупак 2024.pdf",
    "fileSizeBytes": 87878658,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-376",
    "slug": "zarubizhna-literatura-7-klas-nikolenko-2024",
    "urlSlug": "nikolenko-2024",
    "title": "Зарубіжна література 7 клас (Ніколенко, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 7 класу (Ніколенко, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 7 клас Ніколенко 2024.pdf",
    "fileSizeBytes": 14366780,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-377",
    "slug": "zdorovia-bezpeka-ta-dobrobut-7-klas-vorontsova-2024",
    "urlSlug": "vorontsova-2024",
    "title": "Здоров'я, безпека та добробут 7 клас (Воронцова, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 7 класу (Воронцова, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 7 клас Воронцова 2024.pdf",
    "fileSizeBytes": 59691470,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-394",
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
    "id": "book-8-396",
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
  },
  {
    "id": "book-8-398",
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
    "id": "book-8-401",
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
    "id": "book-8-404",
    "slug": "anhliiska-mova-8-klas-karpiuk-2025",
    "urlSlug": "karpiuk-2025-2",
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
    "id": "book-8-405",
    "slug": "anhliiska-mova-8-klas-mitchell-2025",
    "urlSlug": "mitchell-2025-2",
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
    "id": "book-8-406",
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
    "id": "book-8-407",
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
    "id": "book-8-408",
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
    "id": "book-8-411",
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
    "id": "book-8-414",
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
    "id": "book-8-415",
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
    "id": "book-8-530",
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
    "id": "book-8-533",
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
    "id": "book-8-534",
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
    "id": "book-8-535",
    "slug": "frantsuzka-mova-8-klas-uraieva-2025",
    "urlSlug": "uraieva-2025-2",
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
    "id": "book-8-537",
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
    "id": "book-8-425",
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
    "id": "book-8-428",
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
    "id": "book-8-431",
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
    "id": "book-8-434",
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
    "id": "book-8-435",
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
    "id": "book-8-438",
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
    "id": "book-8-440",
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
    "id": "book-8-442",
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
    "id": "book-8-445",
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
    "id": "book-8-447",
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
    "id": "book-8-444",
    "slug": "heometriia-8-klas-ister-2021",
    "urlSlug": "ister-2021",
    "title": "Геометрія 8 клас (Істер, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Істер, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Істер 2021 в pdf форматі.pdf",
    "fileSizeBytes": 25217603,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-448",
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
    "id": "book-8-449",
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
    "id": "book-8-465",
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
    "id": "book-8-468",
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
    "id": "book-8-470",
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
    "id": "book-8-473",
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
    "id": "book-8-476",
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
    "id": "book-8-487",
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
    "id": "book-8-488",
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
    "id": "book-8-478",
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
    "id": "book-8-479",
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
    "id": "book-8-481",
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
    "id": "book-8-482",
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
    "id": "book-8-484",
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
    "id": "book-8-486",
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
    "id": "book-8-540",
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
    "id": "book-8-542",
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
    "id": "book-8-544",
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
    "id": "book-8-546",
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
    "id": "book-8-489",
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
    "id": "book-8-490",
    "slug": "literatura-ukrainska-ta-zarubizhna-8-klas-yatsenko-2025-ch-2",
    "urlSlug": "yatsenko-2025-ch-2",
    "title": "Література (українська та зарубіжна) 8 клас (Яценко, 2025, Частина 2)",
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
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Література (українська та зарубіжна)» для 8 класу (Яценко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Література (українська та зарубіжна) 8 клас Яценко 2025 ч.2.pdf",
    "fileSizeBytes": 72391094,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-491",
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
    "id": "book-8-492",
    "slug": "matematyka-8-klas-ister-2025-ch-2",
    "urlSlug": "ister-2025-ch-2",
    "title": "Математика 8 клас (Істер, 2025, Частина 2)",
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
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 8 класу (Істер, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 8 клас Істер 2025 ч.2.pdf",
    "fileSizeBytes": 21056637,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-494",
    "slug": "mystetstvo-8-klas-haidamaka-2025",
    "urlSlug": "haidamaka-2025",
    "title": "Мистецтво 8 клас (Гайдамака, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гайдамака"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Гайдамака, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 8 клас Гайдамака 2025.pdf",
    "fileSizeBytes": 13903634,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-495",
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
    "id": "book-8-496",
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
    "id": "book-8-498",
    "slug": "mystetstvo-8-klas-masol-2025",
    "urlSlug": "masol-2025-2",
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
    "id": "book-8-500",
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
    "id": "book-8-503",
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
    "id": "book-8-504",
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
    "id": "book-8-505",
    "slug": "osnovy-zdorovia-8-klas-polishchuk-2016",
    "urlSlug": "polishchuk-2016",
    "title": "Основи здоров'я 8 клас (Поліщук, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Основи здоров'я",
    "subjectSlug": "osnovy-zdorovia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Поліщук"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Основи здоров'я» для 8 класу (Поліщук, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Основи здоров’я 8 клас Поліщук 2016 в pdf форматі.pdf",
    "fileSizeBytes": 15449848,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-506",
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
    "id": "book-8-507",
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
    "id": "book-8-508",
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
    "id": "book-8-509",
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
    "id": "book-8-510",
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
    "id": "book-8-511",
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
    "id": "book-8-513",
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
    "id": "book-8-514",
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
    "id": "book-8-515",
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
    "id": "book-8-516",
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
    "id": "book-8-518",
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
    "id": "book-8-520",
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
    "id": "book-8-521",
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
    "id": "book-8-523",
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
    "id": "book-8-524",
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
    "id": "book-8-525",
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
    "id": "book-8-526",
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
    "id": "book-8-527",
    "slug": "ukrainska-mova-ta-literatury-8-klas-starahina-2025-ch-2",
    "urlSlug": "starahina-2025-ch-2",
    "title": "Українська мова та літератури 8 клас (Старагіна, 2025, Частина 2)",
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
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та літератури» для 8 класу (Старагіна, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова, українська та зарубіжна література 8 клас Старагіна 2025 ч.2.pdf",
    "fileSizeBytes": 21583155,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-417",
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
    "id": "book-8-419",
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
    "id": "book-8-421",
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
    "id": "book-8-422",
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
    "id": "book-8-424",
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
    "id": "book-8-452",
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
    "id": "book-8-454",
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
    "id": "book-8-457",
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
    "id": "book-8-458",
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
    "id": "book-8-459",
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
    "id": "book-8-460",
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
    "id": "book-8-461",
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
    "id": "book-8-462",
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
    "id": "book-8-463",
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
    "id": "book-8-464",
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
    "id": "book-9-549",
    "slug": "alhebra-9-klas-ister-2026-z-vsho",
    "urlSlug": "ister-2026-z-vsho",
    "title": "Алгебра 9 клас (Істер, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Істер, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Істер 2026 з ВШО.pdf",
    "fileSizeBytes": 53071423,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-552",
    "slug": "alhebra-9-klas-merzliak-2026-z-vsho",
    "urlSlug": "merzliak-2026-z-vsho",
    "title": "Алгебра 9 клас (Мерзляк, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Мерзляк, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Мерзляк 2026 з ВШО.pdf",
    "fileSizeBytes": 12193200,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-548",
    "slug": "alhebra-9-klas-ister-2022",
    "urlSlug": "ister-2022",
    "title": "Алгебра 9 клас (Істер, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Істер, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Істер 2022 в pdf форматі.pdf",
    "fileSizeBytes": 21485265,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-551",
    "slug": "alhebra-9-klas-merzliak-2021",
    "urlSlug": "merzliak-2021-2",
    "title": "Алгебра 9 клас (Мерзляк, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Мерзляк, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 23427684,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-553",
    "slug": "anhliiska-mova-9-klas-dzhozef-2026",
    "urlSlug": "dzhozef-2026",
    "title": "Англійська мова 9 клас (Джозеф, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Джозеф"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 9 класу (Джозеф, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 9 клас Джозеф 2026.pdf",
    "fileSizeBytes": 41633417,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-554",
    "slug": "anhliiska-mova-9-klas-mitchell-2026",
    "urlSlug": "mitchell-2026-2",
    "title": "Англійська мова 9 клас (Мітчелл, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 9 класу (Мітчелл, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 9 клас Мітчелл 2026.pdf",
    "fileSizeBytes": 34058137,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-555",
    "slug": "biolohiia-9-klas-balan-2026-z-vsho",
    "urlSlug": "balan-2026-z-vsho",
    "title": "Біологія 9 клас (Балан, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Балан"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Біологія» для 9 класу (Балан, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 9 клас Балан 2026 з ВШО.pdf",
    "fileSizeBytes": 15238065,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-556",
    "slug": "biolohiia-9-klas-tahlina-2026",
    "urlSlug": "tahlina-2026",
    "title": "Біологія 9 клас (Тагліна, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Тагліна"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 9 класу (Тагліна, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 9 клас Тагліна 2026.pdf",
    "fileSizeBytes": 95916387,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-622",
    "slug": "fizyka-9-klas-bariakhtar-2026",
    "urlSlug": "bariakhtar-2026",
    "title": "Фізика 9 клас (Бар’яхтар, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 9 класу (Бар’яхтар, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 9 клас Бар’яхтар 2026.pdf",
    "fileSizeBytes": 34495353,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-621",
    "slug": "fizyka-9-klas-bariakhtar-2023-ch-2",
    "urlSlug": "bariakhtar-2023-ch-2-3",
    "title": "Фізика 9 клас (Бар'яхтар, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Бар'яхтар"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Фізика» для 9 класу (Бар'яхтар, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Фізика 9 клас Бар'яхтар_part2.pdf",
    "fileSizeBytes": 34495353,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-624",
    "slug": "frantsuzka-mova-9-klas-chumak-2026-z-vsho",
    "urlSlug": "chumak-2026-z-vsho",
    "title": "Французька мова 9 клас (Чумак, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Французька мова» для 9 класу (Чумак, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 9 клас Чумак 2026 з ВШО.pdf",
    "fileSizeBytes": 21849403,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-566",
    "slug": "heohrafiia-9-klas-hilberh-2026-z-vsho",
    "urlSlug": "hilberh-2026-z-vsho",
    "title": "Географія 9 клас (Гільберг, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Гільберг, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Гільберг 2026 з ВШО.pdf",
    "fileSizeBytes": 35966736,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-567",
    "slug": "heohrafiia-9-klas-zapototskyi-2026-z-vsho",
    "urlSlug": "zapototskyi-2026-z-vsho",
    "title": "Географія 9 клас (Запотоцький, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Запотоцький"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Запотоцький, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Запотоцький 2026 з ВШО.pdf",
    "fileSizeBytes": 21121247,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-565",
    "slug": "heohrafiia-9-klas-hilberh-2022",
    "urlSlug": "hilberh-2022",
    "title": "Географія 9 клас (Гільберг, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Гільберг, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Гільберг 2022 в pdf форматі.pdf",
    "fileSizeBytes": 46902156,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-570",
    "slug": "heometriia-9-klas-ister-2026-z-vsho",
    "urlSlug": "ister-2026-z-vsho",
    "title": "Геометрія 9 клас (Істер, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Істер, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Істер 2026 з ВШО.pdf",
    "fileSizeBytes": 62930861,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-573",
    "slug": "heometriia-9-klas-merzliak-2026-z-vsho",
    "urlSlug": "merzliak-2026-z-vsho",
    "title": "Геометрія 9 клас (Мерзляк, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Мерзляк, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Мерзляк 2026 з ВШО.pdf",
    "fileSizeBytes": 8028929,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-569",
    "slug": "heometriia-9-klas-ister-2022",
    "urlSlug": "ister-2022",
    "title": "Геометрія 9 клас (Істер, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Істер, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Істер 2022 в pdf форматі.pdf",
    "fileSizeBytes": 21871750,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-572",
    "slug": "heometriia-9-klas-merzliak-2021",
    "urlSlug": "merzliak-2021-2",
    "title": "Геометрія 9 клас (Мерзляк, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Мерзляк, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 24999953,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-574",
    "slug": "hromadianska-osvita-9-klas-vasylkiv-2026-z-vsho",
    "urlSlug": "vasylkiv-2026-z-vsho",
    "title": "Громадянська освіта 9 клас (Васильків, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 9 класу (Васильків, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 9 клас Васильків 2026 з ВШО.pdf",
    "fileSizeBytes": 8462233,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-575",
    "slug": "hromadianska-osvita-9-klas-pometun-2026-z-vsho",
    "urlSlug": "pometun-2026-z-vsho",
    "title": "Громадянська освіта 9 клас (Пометун, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Пометун"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 9 класу (Пометун, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 9 клас Пометун 2026 з ВШО.pdf",
    "fileSizeBytes": 56833655,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-587",
    "slug": "informatyka-9-klas-morze-2026-z-vsho",
    "urlSlug": "morze-2026-z-vsho-2",
    "title": "Інформатика 9 клас (Морзе, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Морзе, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Морзе 2026 з ВШО.pdf",
    "fileSizeBytes": 41133617,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-588",
    "slug": "informatyka-9-klas-morze-2026",
    "urlSlug": "morze-2026-2",
    "title": "Інформатика 9 клас (Морзе, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Морзе, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Морзе 2026.pdf",
    "fileSizeBytes": 41823229,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-591",
    "slug": "informatyka-9-klas-ryvkind-2026-z-vsho",
    "urlSlug": "ryvkind-2026-z-vsho",
    "title": "Інформатика 9 клас (Ривкінд, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Ривкінд, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Ривкінд 2026 з ВШО.pdf",
    "fileSizeBytes": 15116857,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-590",
    "slug": "informatyka-9-klas-ryvkind-2022",
    "urlSlug": "ryvkind-2022-2",
    "title": "Інформатика 9 клас (Ривкінд, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Ривкінд, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Ривкінд 2022 в pdf форматі.pdf",
    "fileSizeBytes": 33021949,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-592",
    "slug": "istoriia-ukrainy-9-klas-halimov-2026",
    "urlSlug": "halimov-2026",
    "title": "Історія України 9 клас (Галімов, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Галімов"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 9 класу (Галімов, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 9 клас Галімов 2026.pdf",
    "fileSizeBytes": 64394352,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-594",
    "slug": "istoriia-ukrainy-9-klas-shchupak-2026-z-vsho",
    "urlSlug": "shchupak-2026-z-vsho",
    "title": "Історія України 9 клас (Щупак, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Історія України» для 9 класу (Щупак, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 9 клас Щупак 2026 з ВШО.pdf",
    "fileSizeBytes": 91164928,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-595",
    "slug": "istoriia-ukrainy-9-klas-shchupak-2026",
    "urlSlug": "shchupak-2026",
    "title": "Історія України 9 клас (Щупак, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 9 класу (Щупак, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 9 клас Щупак 2026.pdf",
    "fileSizeBytes": 96361959,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-626",
    "slug": "khimiia-9-klas-hryhorovych-2026-z-vsho",
    "urlSlug": "hryhorovych-2026-z-vsho",
    "title": "Хімія 9 клас (Григорович, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Григорович, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 9 клас Григорович 2026 з ВШО.pdf",
    "fileSizeBytes": 43593147,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-627",
    "slug": "khimiia-9-klas-midak-2026-z-vsho",
    "urlSlug": "midak-2026-z-vsho",
    "title": "Хімія 9 клас (Мідак, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мідак"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Мідак, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 9 клас Мідак 2026 з ВШО.pdf",
    "fileSizeBytes": 9776051,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-628",
    "slug": "khimiia-9-klas-midak-2026",
    "urlSlug": "midak-2026",
    "title": "Хімія 9 клас (Мідак, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мідак"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Мідак, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 9 клас Мідак 2026.pdf",
    "fileSizeBytes": 9865059,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-625",
    "slug": "khimiia-9-klas-hryhorovych-2022",
    "urlSlug": "hryhorovych-2022",
    "title": "Хімія 9 клас (Григорович, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Григорович, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 9 клас Григорович 2022 в pdf форматі.pdf",
    "fileSizeBytes": 17531476,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-596",
    "slug": "mystetstvo-9-klas-kondratova-2026-z-vsho",
    "urlSlug": "kondratova-2026-z-vsho",
    "title": "Мистецтво 9 клас (Кондратова, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Кондратова"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Кондратова, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Кондратова 2026 з ВШО.pdf",
    "fileSizeBytes": 40082541,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-599",
    "slug": "mystetstvo-9-klas-masol-2026-z-vsho",
    "urlSlug": "masol-2026-z-vsho-2",
    "title": "Мистецтво 9 клас (Масол, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Масол, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Масол 2026 з ВШО.pdf",
    "fileSizeBytes": 18471622,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-598",
    "slug": "mystetstvo-9-klas-masol-2022",
    "urlSlug": "masol-2022-2",
    "title": "Мистецтво 9 клас (Масол, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Масол, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Масол 2022 в pdf форматі.pdf",
    "fileSizeBytes": 27432860,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-600",
    "slug": "nimetska-mova-9-klas-sotnykova-2023-5-rik-navchannia-2026",
    "urlSlug": "sotnykova-2023-5-rik-navchannia-2026",
    "title": "Німецька мова 9 клас (Сотникова, 2023, 5 рік навчання 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "5 рік навчання 2026",
    "description": "Офіційний шкільний підручник «Німецька мова» для 9 класу (Сотникова, 2023, 5 рік навчання 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 9 клас Сотникова 5 рік навчання 2026.pdf",
    "fileSizeBytes": 11702352,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-601",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-9-klas-plastun-2026",
    "urlSlug": "plastun-2026",
    "title": "Підприємництво і фінансова грамотність 9 клас (Пластун, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Пластун"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 9 класу (Пластун, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Підприємництво і фінансова грамотність 9 клас Пластун 2026.pdf",
    "fileSizeBytes": 29341029,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-602",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-9-klas-rolik-2026-z-vsho",
    "urlSlug": "rolik-2026-z-vsho",
    "title": "Підприємництво і фінансова грамотність 9 клас (Ролік, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ролік"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 9 класу (Ролік, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Підприємництво і фінансова грамотність 9 клас Ролік 2026 з ВШО.pdf",
    "fileSizeBytes": 31791136,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-605",
    "slug": "pravoznavstvo-9-klas-vasylkiv-2026-z-vsho",
    "urlSlug": "vasylkiv-2026-z-vsho",
    "title": "Правознавство 9 клас (Васильків, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Правознавство",
    "subjectSlug": "pravoznavstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Правознавство» для 9 класу (Васильків, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Правознавство 9 клас Васильків 2026 з ВШО.pdf",
    "fileSizeBytes": 4935949,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-608",
    "slug": "pravoznavstvo-9-klas-narovlianskyi-2026-z-vsho",
    "urlSlug": "narovlianskyi-2026-z-vsho",
    "title": "Правознавство 9 клас (Наровлянський, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Правознавство",
    "subjectSlug": "pravoznavstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Наровлянський"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Правознавство» для 9 класу (Наровлянський, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Правознавство 9 клас Наровлянський 2026 з ВШО.pdf",
    "fileSizeBytes": 26541424,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-609",
    "slug": "pryrodnychi-nauky-9-klas-mandrenko-2026",
    "urlSlug": "mandrenko-2026-2",
    "title": "Природничі науки 9 клас (Мандренко, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Природничі науки",
    "subjectSlug": "pryrodnychi-nauky",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мандренко"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Природничі науки» для 9 класу (Мандренко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Природничі науки 9 клас Мандренко 2026.pdf",
    "fileSizeBytes": 54649761,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-610",
    "slug": "tekhnolohii-9-klas-tereshchuk-2026-z-vsho",
    "urlSlug": "tereshchuk-2026-z-vsho",
    "title": "Технології 9 клас (Терещук, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Терещук"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Технології» для 9 класу (Терещук, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 9 клас Терещук 2026 з ВШО.pdf",
    "fileSizeBytes": 32493309,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-613",
    "slug": "ukrainska-literatura-9-klas-avramenko-2026-z-vsho",
    "urlSlug": "avramenko-2026-z-vsho",
    "title": "Українська література 9 клас (Авраменко, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Авраменко, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Авраменко 2026 з ВШО.pdf",
    "fileSizeBytes": 35344606,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-614",
    "slug": "ukrainska-literatura-9-klas-zabolotnyi-2026-z-vsho",
    "urlSlug": "zabolotnyi-2026-z-vsho",
    "title": "Українська література 9 клас (Заболотний, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Заболотний, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Заболотний 2026 з ВШО.pdf",
    "fileSizeBytes": 10139434,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-612",
    "slug": "ukrainska-literatura-9-klas-avramenko-2022",
    "urlSlug": "avramenko-2022-2",
    "title": "Українська література 9 клас (Авраменко, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Авраменко, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Авраменко 2022 в pdf форматі.pdf",
    "fileSizeBytes": 11155611,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-616",
    "slug": "ukrainska-mova-9-klas-avramenko-2026-z-vsho",
    "urlSlug": "avramenko-2026-z-vsho",
    "title": "Українська мова 9 клас (Авраменко, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Авраменко, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Авраменко 2026 з ВШО.pdf",
    "fileSizeBytes": 97978113,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-619",
    "slug": "ukrainska-mova-9-klas-zabolotnyi-2026-z-vsho",
    "urlSlug": "zabolotnyi-2026-z-vsho",
    "title": "Українська мова 9 клас (Заболотний, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Заболотний, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Заболотний 2026 з ВШО.pdf",
    "fileSizeBytes": 22899188,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-618",
    "slug": "ukrainska-mova-9-klas-zabolotnyi-2022",
    "urlSlug": "zabolotnyi-2022-2",
    "title": "Українська мова 9 клас (Заболотний, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Заболотний, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Заболотний 2022 в pdf форматі.pdf",
    "fileSizeBytes": 37329528,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-559",
    "slug": "vsesvitnia-istoriia-9-klas-hisem-2026",
    "urlSlug": "hisem-2026",
    "title": "Всесвітня історія 9 клас (Гісем, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Гісем, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Гісем 2026.pdf",
    "fileSizeBytes": 88449547,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-562",
    "slug": "vsesvitnia-istoriia-9-klas-shchupak-2026-z-vsho",
    "urlSlug": "shchupak-2026-z-vsho",
    "title": "Всесвітня історія 9 клас (Щупак, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Щупак, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Щупак 2026 з ВШО.pdf",
    "fileSizeBytes": 76476948,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-563",
    "slug": "vsesvitnia-istoriia-9-klas-shchupak-2026",
    "urlSlug": "shchupak-2026",
    "title": "Всесвітня історія 9 клас (Щупак, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Щупак, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Щупак 2026.pdf",
    "fileSizeBytes": 79725309,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-578",
    "slug": "zarubizhna-literatura-9-klas-milianovska-2026-z-vsho",
    "urlSlug": "milianovska-2026-z-vsho",
    "title": "Зарубіжна література 9 клас (Міляновська, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Міляновська, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Міляновська 2026 з ВШО.pdf",
    "fileSizeBytes": 18719696,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-581",
    "slug": "zarubizhna-literatura-9-klas-nikolenko-2026-z-vsho",
    "urlSlug": "nikolenko-2026-z-vsho",
    "title": "Зарубіжна література 9 клас (Ніколенко, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Ніколенко, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Ніколенко 2026 з ВШО.pdf",
    "fileSizeBytes": 13339721,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-582",
    "slug": "zarubizhna-literatura-9-klas-nikolenko-2026",
    "urlSlug": "nikolenko-2026",
    "title": "Зарубіжна література 9 клас (Ніколенко, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Ніколенко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Ніколенко 2026.pdf",
    "fileSizeBytes": 13407572,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-577",
    "slug": "zarubizhna-literatura-9-klas-milianovska-2022",
    "urlSlug": "milianovska-2022",
    "title": "Зарубіжна література 9 клас (Міляновська, 2022)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2022,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Міляновська, 2022). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Міляновська 2022 в pdf форматі.pdf",
    "fileSizeBytes": 8552830,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-583",
    "slug": "zdorovia-bezpeka-ta-dobrobut-9-klas-vorontsova-2026-z-vsho",
    "urlSlug": "vorontsova-2026-z-vsho",
    "title": "Здоров'я, безпека та добробут 9 клас (Воронцова, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 9 класу (Воронцова, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров’я, безпека та добробут 9 клас Воронцова 2026 з ВШО.pdf",
    "fileSizeBytes": 38669071,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-584",
    "slug": "zdorovia-bezpeka-ta-dobrobut-9-klas-shyian-2026",
    "urlSlug": "shyian-2026",
    "title": "Здоров'я, безпека та добробут 9 клас (Шиян, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Шиян"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 9 класу (Шиян, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров’я, безпека та добробут 9 клас Шиян 2026.pdf",
    "fileSizeBytes": 20040438,
    "gdzCount": 0,
    "viewsCount": 0
  }
];

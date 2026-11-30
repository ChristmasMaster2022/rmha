// AUTO-GENERATED from 834 PDFs in shkola_8_klas_pdfs via scripts/generate-catalog-8.ts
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
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Досліджуємо історію і суспільство",
    "slug": "doslidzhuiemo-istoriiu-i-suspilstvo",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Завантажити Я досліджую світ",
    "slug": "zavantazhyty-ya-doslidzhuiu-svit",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Історії України",
    "slug": "istorii-ukrainy",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Історія України. Всесвітня історія",
    "slug": "istoriia-ukrainy-vsesvitnia-istoriia",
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
    "name": "Основи здоров’я",
    "slug": "osnovy-zdorovia",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Основи правознавства",
    "slug": "osnovy-pravoznavstva",
    "color": "#1E40AF",
    "icon": "BookOpen",
    "sortOrder": 99
  },
  {
    "name": "Природознавство",
    "slug": "pryrodoznavstvo",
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
  },
  {
    "name": "Українська мова, укр. та зар. літ.",
    "slug": "ukrainska-mova-ukr-ta-zar-lit",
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
    "id": "book-1-001",
    "slug": "anhliiska-mova-1-klas-hubarieva-2024",
    "urlSlug": "hubarieva-2024",
    "title": "Англійська мова 1 клас (Губарєва, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Губарєва, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова Губарєва 1 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 34619021,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-002",
    "slug": "anhliiska-mova-1-klas-mitchell-2018",
    "urlSlug": "mitchell-2018",
    "title": "Англійська мова 1 клас (Мітчелл, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Мітчелл, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова Мітчелл 1 клас 2018 в pdf форматі.pdf",
    "fileSizeBytes": 34237284,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-003",
    "slug": "bukvar-1-klas-kvartsova-2018-chastyna-1",
    "urlSlug": "kvartsova-2018-chastyna-1",
    "title": "Буквар 1 клас (Кварцова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Кварцова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Кварцова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Буквар 1 клас Кварцова 2018 частина 1.pdf",
    "fileSizeBytes": 16616561,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-004",
    "slug": "matematyka-1-klas-zaika-2018",
    "urlSlug": "zaika-2018",
    "title": "Математика 1 клас (Заїка, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Заїка, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 1 клас Заїка 2018.pdf",
    "fileSizeBytes": 8738404,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-005",
    "slug": "matematyka-1-klas-zaika-2025",
    "urlSlug": "zaika-2025",
    "title": "Математика 1 клас (Заїка, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Заїка, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 1 клас Заїка 2025.pdf",
    "fileSizeBytes": 82092270,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-006",
    "slug": "matematyka-1-klas-korchevska-2025",
    "urlSlug": "korchevska-2025",
    "title": "Математика 1 клас (Корчевська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Корчевська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Корчевська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 1 клас Корчевська 2025.pdf",
    "fileSizeBytes": 132027100,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-007",
    "slug": "mystetstvo-1-klas-arystova-2024-v-pdf-formati",
    "urlSlug": "arystova-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Аристова, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Аристова"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Аристова, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Аристова 2024 в pdf форматі.pdf",
    "fileSizeBytes": 104742009,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-008",
    "slug": "mystetstvo-1-klas-kizilova-2024-v-pdf-formati",
    "urlSlug": "kizilova-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Кізілова, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Кізілова"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Кізілова, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Кізілова 2024 в pdf форматі.pdf",
    "fileSizeBytes": 32499686,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-009",
    "slug": "mystetstvo-1-klas-liemesheva-2024-v-pdf-formati",
    "urlSlug": "liemesheva-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Лємешева, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Лємешева, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Лємешева 2024 в pdf форматі.pdf",
    "fileSizeBytes": 23851505,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-010",
    "slug": "mystetstvo-1-klas-masol-2024-v-pdf-formati",
    "urlSlug": "masol-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Масол, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Масол, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Масол 2024 в pdf форматі.pdf",
    "fileSizeBytes": 38441114,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-011",
    "slug": "mystetstvo-1-klas-rublia-2024-v-pdf-formati",
    "urlSlug": "rublia-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Рубля, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Рубля, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Рубля 2024 в pdf форматі.pdf",
    "fileSizeBytes": 56966662,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-012",
    "slug": "mystetstvo-1-klas-stetsenko-2024-v-pdf-formati",
    "urlSlug": "stetsenko-2024-v-pdf-formati",
    "title": "Мистецтво 1 клас (Стеценко, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Стеценко"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Стеценко, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 1 клас Стеценко 2024 в pdf форматі.pdf",
    "fileSizeBytes": 22900203,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-013",
    "slug": "nimetska-mova-1-klas-sotnykova-2024-v-pdf-formati",
    "urlSlug": "sotnykova-2024-v-pdf-formati",
    "title": "Німецька мова 1 клас (Сотникова, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Німецька мова» для 1 класу (Сотникова, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 1 клас Сотникова 2024 в pdf форматі.pdf",
    "fileSizeBytes": 16493387,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-014",
    "slug": "ukrainska-mova-bukvar-1-klas-kvartsova-2025-chastyna-1",
    "urlSlug": "kvartsova-2025-chastyna-1",
    "title": "Українська мова Буквар 1 клас (Кварцова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова Буквар",
    "subjectSlug": "ukrainska-mova-bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Кварцова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова Буквар» для 1 класу (Кварцова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова Буквар 1 клас Кварцова 2025 частина 1.pdf",
    "fileSizeBytes": 38511803,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-015",
    "slug": "frantsuzka-mova-1-klas-uraieva-2024-v-pdf-formati",
    "urlSlug": "uraieva-2024-v-pdf-formati",
    "title": "Французька мова 1 клас (Ураєва, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Французька мова» для 1 класу (Ураєва, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 1 клас Ураєва 2024 в pdf форматі.pdf",
    "fileSizeBytes": 18299132,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-016",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2024-chastyna-1",
    "urlSlug": "bibik-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Бібік, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Бібік 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 88611116,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-017",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2024-chastyna-2",
    "urlSlug": "bibik-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Бібік, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Бібік 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 50556896,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-018",
    "slug": "ya-doslidzhuiu-svit-1-klas-vorontsova-2024-chastyna-1",
    "urlSlug": "vorontsova-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Воронцова, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Воронцова, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Воронцова 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 33027478,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-019",
    "slug": "ya-doslidzhuiu-svit-1-klas-vorontsova-2024-chastyna-2",
    "urlSlug": "vorontsova-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Воронцова, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Воронцова, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Воронцова 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 15186449,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-020",
    "slug": "ya-doslidzhuiu-svit-1-klas-hilberh-2024-chastyna-1",
    "urlSlug": "hilberh-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Гільберг, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Гільберг, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Гільберг 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 23864620,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-021",
    "slug": "ya-doslidzhuiu-svit-1-klas-hrushchynska-2024-chastyna-1",
    "urlSlug": "hrushchynska-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Грущинська, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Грущинська, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Грущинська 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 34513913,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-022",
    "slug": "ya-doslidzhuiu-svit-1-klas-hrushchynska-2024-chastyna-2",
    "urlSlug": "hrushchynska-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Грущинська, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Грущинська, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Грущинська 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 22733804,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-023",
    "slug": "ya-doslidzhuiu-svit-1-klas-zharkova-2024-chastyna-1",
    "urlSlug": "zharkova-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Жаркова, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Жаркова, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Жаркова 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 20315977,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-024",
    "slug": "ya-doslidzhuiu-svit-1-klas-zharkova-2024-chastyna-2",
    "urlSlug": "zharkova-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Жаркова, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Жаркова, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Жаркова 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 31363950,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-025",
    "slug": "ya-doslidzhuiu-svit-1-klas-ishchenko-2024-chastyna-1",
    "urlSlug": "ishchenko-2024-chastyna-1",
    "title": "Я досліджую світ 1 клас (Іщенко, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Іщенко, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Іщенко 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 27792028,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-026",
    "slug": "ya-doslidzhuiu-svit-1-klas-ishchenko-2024-chastyna-2",
    "urlSlug": "ishchenko-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Іщенко, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Іщенко, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 1 клас Іщенко 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 29305417,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-027",
    "slug": "ispanska-mova-1-klas-redko-2023-ch-2",
    "urlSlug": "redko-2023-ch-2",
    "title": "Іспанська мова 1 клас (Редько, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Іспанська мова",
    "subjectSlug": "ispanska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Редько"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Іспанська мова» для 1 класу (Редько, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Іспанська мова 1 клас Редько_part2.pdf",
    "fileSizeBytes": 4528468,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-028",
    "slug": "mystetstvo-1-klas-rublia-2023-ch-2",
    "urlSlug": "rublia-2023-ch-2",
    "title": "Мистецтво 1 клас (Рубля, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Рубля, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 1 клас Рубля_part2.pdf",
    "fileSizeBytes": 19266173,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-029",
    "slug": "nimetska-mova-1-klas-sotnykova-2023-ch-2",
    "urlSlug": "sotnykova-2023-ch-2",
    "title": "Німецька мова 1 клас (Сотникова, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 1 класу (Сотникова, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 1 клас Сотникова_part2.pdf",
    "fileSizeBytes": 329878,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-030",
    "slug": "anhliiska-mova-1-klas-dotsenko-2018",
    "urlSlug": "dotsenko-2018",
    "title": "Англійська мова 1 клас (Доценко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Доценко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Доценко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Доценко 1 клас 2018 в pdf форматі.pdf",
    "fileSizeBytes": 17417489,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-031",
    "slug": "anhliiska-mova-1-klas-karpiuk-2018",
    "urlSlug": "karpiuk-2018",
    "title": "Англійська мова 1 клас (Карпюк, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Карпюк, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 1 клас 2018 в pdf форматі.pdf",
    "fileSizeBytes": 15413774,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-032",
    "slug": "anhliiska-mova-1-klas-karpiuk-2024",
    "urlSlug": "karpiuk-2024",
    "title": "Англійська мова 1 клас (Карпюк, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Карпюк, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 1 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 71494443,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-033",
    "slug": "anhliiska-mova-1-klas-mitchell-2023",
    "urlSlug": "mitchell-2023",
    "title": "Англійська мова 1 клас (Мітчелл, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Мітчелл, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Мітчелл 1 клас 2023 в pdf форматі.pdf",
    "fileSizeBytes": 16408757,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-034",
    "slug": "anhliiska-mova-1-klas-pukhta-2018",
    "urlSlug": "pukhta-2018",
    "title": "Англійська мова 1 клас (Пухта, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пухта"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Пухта, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Пухта 1 клас 2018 в pdf форматі.pdf",
    "fileSizeBytes": 85814537,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-035",
    "slug": "anhliiska-mova-1-klas-pukhta-2024",
    "urlSlug": "pukhta-2024",
    "title": "Англійська мова 1 клас (Пухта, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пухта"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 1 класу (Пухта, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Пухта 1 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 96764457,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-036",
    "slug": "bukvar-1-klas-bolshakova-2018-chastyna-1",
    "urlSlug": "bolshakova-2018-chastyna-1",
    "title": "Буквар 1 клас (Большакова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Большакова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Большакова 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 8289317,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-037",
    "slug": "bukvar-1-klas-bolshakova-2018-chastyna-2",
    "urlSlug": "bolshakova-2018-chastyna-2",
    "title": "Буквар 1 клас (Большакова, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Большакова, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Большакова 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 9820499,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-038",
    "slug": "bukvar-1-klas-bolshakova-2025-chastyna-1",
    "urlSlug": "bolshakova-2025-chastyna-1",
    "title": "Буквар 1 клас (Большакова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Большакова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Большакова 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 30934652,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-039",
    "slug": "bukvar-1-klas-bolshakova-2025-chastyna-2",
    "urlSlug": "bolshakova-2025-chastyna-2",
    "title": "Буквар 1 клас (Большакова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Большакова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Большакова 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 59902962,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-040",
    "slug": "bukvar-1-klas-vashulenko-2018-chastyna-1",
    "urlSlug": "vashulenko-2018-chastyna-1",
    "title": "Буквар 1 клас (Вашуленко, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Вашуленко, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Вашуленко 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 25286859,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-041",
    "slug": "bukvar-1-klas-vashulenko-2018-chastyna-2",
    "urlSlug": "vashulenko-2018-chastyna-2",
    "title": "Буквар 1 клас (Вашуленко, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Вашуленко, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Вашуленко 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 12598389,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-042",
    "slug": "bukvar-1-klas-vashulenko-2025-chastyna-1",
    "urlSlug": "vashulenko-2025-chastyna-1",
    "title": "Буквар 1 клас (Вашуленко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Вашуленко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Вашуленко 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 39439816,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-043",
    "slug": "bukvar-1-klas-vashulenko-2025-chastyna-2",
    "urlSlug": "vashulenko-2025-chastyna-2",
    "title": "Буквар 1 клас (Вашуленко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Вашуленко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Вашуленко 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 22446753,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-044",
    "slug": "bukvar-1-klas-voskresenska-2018-chastyna-1",
    "urlSlug": "voskresenska-2018-chastyna-1",
    "title": "Буквар 1 клас (Воскресенська, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воскресенська"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Воскресенська, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Воскресенська 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 11677558,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-045",
    "slug": "bukvar-1-klas-voskresenska-2018-chastyna-2",
    "urlSlug": "voskresenska-2018-chastyna-2",
    "title": "Буквар 1 клас (Воскресенська, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воскресенська"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Воскресенська, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Воскресенська 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 11000106,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-046",
    "slug": "bukvar-1-klas-zakhariichuk-2018-chastyna-1",
    "urlSlug": "zakhariichuk-2018-chastyna-1",
    "title": "Буквар 1 клас (Захарійчук, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Захарійчук, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Захарійчук 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 20371785,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-047",
    "slug": "bukvar-1-klas-zakhariichuk-2018-chastyna-2",
    "urlSlug": "zakhariichuk-2018-chastyna-2",
    "title": "Буквар 1 клас (Захарійчук, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Захарійчук, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Захарійчук 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 14413778,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-048",
    "slug": "bukvar-1-klas-zakhariichuk-2025-chastyna-1",
    "urlSlug": "zakhariichuk-2025-chastyna-1",
    "title": "Буквар 1 клас (Захарійчук, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Захарійчук, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Захарійчук 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 127834499,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-049",
    "slug": "bukvar-1-klas-zakhariichuk-2025-chastyna-2",
    "urlSlug": "zakhariichuk-2025-chastyna-2",
    "title": "Буквар 1 клас (Захарійчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Захарійчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Захарійчук 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 111575987,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-050",
    "slug": "bukvar-1-klas-ishchenko-2018-chastyna-1",
    "urlSlug": "ishchenko-2018-chastyna-1",
    "title": "Буквар 1 клас (Іщенко, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Іщенко, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Іщенко 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 16905896,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-051",
    "slug": "bukvar-1-klas-ishchenko-2018-chastyna-2",
    "urlSlug": "ishchenko-2018-chastyna-2",
    "title": "Буквар 1 клас (Іщенко, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Іщенко, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Іщенко 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 12882609,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-052",
    "slug": "bukvar-1-klas-ishchenko-2025-chastyna-1",
    "urlSlug": "ishchenko-2025-chastyna-1",
    "title": "Буквар 1 клас (Іщенко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Іщенко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Іщенко 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 52780863,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-053",
    "slug": "bukvar-1-klas-ishchenko-2025-chastyna-2",
    "urlSlug": "ishchenko-2025-chastyna-2",
    "title": "Буквар 1 клас (Іщенко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Іщенко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Іщенко 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 43383970,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-054",
    "slug": "bukvar-1-klas-naumchuk-2018-chastyna-1",
    "urlSlug": "naumchuk-2018-chastyna-1",
    "title": "Буквар 1 клас (Наумчук, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Наумчук, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Наумчук 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 7983041,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-055",
    "slug": "bukvar-1-klas-naumchuk-2018-chastyna-2",
    "urlSlug": "naumchuk-2018-chastyna-2",
    "title": "Буквар 1 клас (Наумчук, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Наумчук, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Наумчук 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 13360296,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-056",
    "slug": "bukvar-1-klas-naumchuk-2025-chastyna-1",
    "urlSlug": "naumchuk-2025-chastyna-1",
    "title": "Буквар 1 клас (Наумчук, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Наумчук, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Наумчук 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 34570916,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-057",
    "slug": "bukvar-1-klas-naumchuk-2025-chastyna-2",
    "urlSlug": "naumchuk-2025-chastyna-2",
    "title": "Буквар 1 клас (Наумчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Наумчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Наумчук 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 39673530,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-058",
    "slug": "bukvar-1-klas-ponomarova-2018-chastyna-1",
    "urlSlug": "ponomarova-2018-chastyna-1",
    "title": "Буквар 1 клас (Пономарьова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Пономарьова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Пономарьова 1 клас 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 7572397,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-059",
    "slug": "bukvar-1-klas-ponomarova-2018-chastyna-2",
    "urlSlug": "ponomarova-2018-chastyna-2",
    "title": "Буквар 1 клас (Пономарьова, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Пономарьова, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Пономарьова 1 клас 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 4856625,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-060",
    "slug": "bukvar-1-klas-ponomarova-2025-chastyna-1",
    "urlSlug": "ponomarova-2025-chastyna-1",
    "title": "Буквар 1 клас (Пономарьова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Пономарьова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Пономарьова 1 клас 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 15896170,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-061",
    "slug": "bukvar-1-klas-ponomarova-2025-chastyna-2",
    "urlSlug": "ponomarova-2025-chastyna-2",
    "title": "Буквар 1 клас (Пономарьова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Буквар",
    "subjectSlug": "bukvar",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Буквар» для 1 класу (Пономарьова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Буквар Пономарьова 1 клас 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 9977600,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-062",
    "slug": "ispanska-mova-1-klas-redko-2018",
    "urlSlug": "redko-2018",
    "title": "Іспанська мова 1 клас (Редько, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Іспанська мова",
    "subjectSlug": "ispanska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Редько"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Іспанська мова» для 1 класу (Редько, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Іспанська мова 1 клас Редько 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4142524,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-063",
    "slug": "matematyka-1-klas-bohdanovych-2025",
    "urlSlug": "bohdanovych-2025",
    "title": "Математика 1 клас (Богданович, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Богданович"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Богданович, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Богданович 2025 в pdf форматі.pdf",
    "fileSizeBytes": 16168723,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-064",
    "slug": "matematyka-1-klas-his-2018",
    "urlSlug": "his-2018",
    "title": "Математика 1 клас (Гісь, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Гісь, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Гісь 2018 в pdf форматі.pdf",
    "fileSizeBytes": 13718270,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-065",
    "slug": "matematyka-1-klas-his-2025",
    "urlSlug": "his-2025",
    "title": "Математика 1 клас (Гісь, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Гісь, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Гісь 2025 в pdf форматі.pdf",
    "fileSizeBytes": 15672679,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-066",
    "slug": "matematyka-1-klas-ister-2025",
    "urlSlug": "ister-2025",
    "title": "Математика 1 клас (Істер, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Істер, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Істер 2025 в pdf форматі.pdf",
    "fileSizeBytes": 105858220,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-067",
    "slug": "matematyka-1-klas-lystopad-2018",
    "urlSlug": "lystopad-2018",
    "title": "Математика 1 клас (Листопад, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Листопад, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Листопад 2018 в pdf форматі.pdf",
    "fileSizeBytes": 29224560,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-068",
    "slug": "matematyka-1-klas-lystopad-2025",
    "urlSlug": "lystopad-2025",
    "title": "Математика 1 клас (Листопад, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Листопад, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Листопад 2025 в pdf форматі.pdf",
    "fileSizeBytes": 106854841,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-069",
    "slug": "matematyka-1-klas-lohachevska-2018",
    "urlSlug": "lohachevska-2018",
    "title": "Математика 1 клас (Логачевська, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Логачевська, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Логачевська 2018 в pdf форматі.pdf",
    "fileSizeBytes": 18473658,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-070",
    "slug": "matematyka-1-klas-lohachevska-2025",
    "urlSlug": "lohachevska-2025",
    "title": "Математика 1 клас (Логачевська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Логачевська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Логачевська 2025 в pdf форматі.pdf",
    "fileSizeBytes": 64648345,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-071",
    "slug": "matematyka-1-klas-skvortsova-2018",
    "urlSlug": "skvortsova-2018",
    "title": "Математика 1 клас (Скворцова, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Скворцова, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Скворцова 2018 в pdf форматі.pdf",
    "fileSizeBytes": 10391710,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-072",
    "slug": "matematyka-1-klas-skvortsova-2025",
    "urlSlug": "skvortsova-2025",
    "title": "Математика 1 клас (Скворцова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 1 класу (Скворцова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 1 клас Скворцова 2025 в pdf форматі.pdf",
    "fileSizeBytes": 14556849,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-073",
    "slug": "mystetstvo-1-klas-kalinichenko-2018",
    "urlSlug": "kalinichenko-2018",
    "title": "Мистецтво 1 клас (Калініченко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Калініченко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Калініченко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 9919460,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-074",
    "slug": "mystetstvo-1-klas-kalinichenko-2024",
    "urlSlug": "kalinichenko-2024",
    "title": "Мистецтво 1 клас (Калініченко, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Калініченко, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Калініченко 2024 в pdf форматі.pdf",
    "fileSizeBytes": 21066249,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-075",
    "slug": "mystetstvo-1-klas-kizilova-2018",
    "urlSlug": "kizilova-2018",
    "title": "Мистецтво 1 клас (Кізілова, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Кізілова"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Кізілова, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Кізілова 2018 в pdf форматі.pdf",
    "fileSizeBytes": 9734703,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-076",
    "slug": "mystetstvo-1-klas-liemesheva-2018",
    "urlSlug": "liemesheva-2018",
    "title": "Мистецтво 1 клас (Лємешева, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Лємешева, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Лємешева 2018 в pdf форматі.pdf",
    "fileSizeBytes": 19830488,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-077",
    "slug": "mystetstvo-1-klas-masol-2018",
    "urlSlug": "masol-2018",
    "title": "Мистецтво 1 клас (Масол, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Масол, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Масол 2018 в pdf форматі.pdf",
    "fileSizeBytes": 9596517,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-078",
    "slug": "mystetstvo-1-klas-rublia-2018",
    "urlSlug": "rublia-2018",
    "title": "Мистецтво 1 клас (Рубля, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 1 класу (Рубля, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 1 клас Рубля 2018 в pdf форматі.pdf",
    "fileSizeBytes": 14892160,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-079",
    "slug": "nimetska-mova-1-klas-sotnykova-2018",
    "urlSlug": "sotnykova-2018",
    "title": "Німецька мова 1 клас (Сотникова, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 1 класу (Сотникова, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 1 клас Сотникова 2018 в pdf форматі.pdf",
    "fileSizeBytes": 13995017,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-080",
    "slug": "frantsuzka-mova-1-klas-uraieva-2018",
    "urlSlug": "uraieva-2018",
    "title": "Французька мова 1 клас (Ураєва, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 1 класу (Ураєва, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 1 клас Ураєва 2018 в pdf форматі.pdf",
    "fileSizeBytes": 18155495,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-081",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2018-chastyna-1",
    "urlSlug": "bibik-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Бібік, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Бібік 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 13846354,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-082",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2018-chastyna-2",
    "urlSlug": "bibik-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Бібік, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Бібік 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 7235110,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-083",
    "slug": "ya-doslidzhuiu-svit-1-klas-bolshakova-2018-chastyna-1",
    "urlSlug": "bolshakova-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Большакова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Большакова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Большакова 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 8245415,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-084",
    "slug": "ya-doslidzhuiu-svit-1-klas-bolshakova-2018-chastyna-2",
    "urlSlug": "bolshakova-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Большакова, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Большакова, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Большакова 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 13638474,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-085",
    "slug": "ya-doslidzhuiu-svit-1-klas-vorontsova-2018-chastyna-1",
    "urlSlug": "vorontsova-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Воронцова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Воронцова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Воронцова 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 31658779,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-086",
    "slug": "ya-doslidzhuiu-svit-1-klas-vorontsova-2018-chastyna-2",
    "urlSlug": "vorontsova-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Воронцова, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Воронцова, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Воронцова 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 15501971,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-087",
    "slug": "ya-doslidzhuiu-svit-1-klas-hilberh-2018-chastyna-1",
    "urlSlug": "hilberh-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Гільберг, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Гільберг, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Гільберг 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 4720167,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-088",
    "slug": "ya-doslidzhuiu-svit-1-klas-hilberh-2018-chastyna-2",
    "urlSlug": "hilberh-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Гільберг, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Гільберг, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Гільберг 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 10831666,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-089",
    "slug": "ya-doslidzhuiu-svit-1-klas-hilberh-2024-chastyna-2",
    "urlSlug": "hilberh-2024-chastyna-2",
    "title": "Я досліджую світ 1 клас (Гільберг, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Гільберг, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Гільберг 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 20484259,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-090",
    "slug": "ya-doslidzhuiu-svit-1-klas-hrushchynska-2018-chastyna-1",
    "urlSlug": "hrushchynska-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Грущинська, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Грущинська, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Грущинська 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 8183555,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-091",
    "slug": "ya-doslidzhuiu-svit-1-klas-hrushchynska-2018-chastyna-2",
    "urlSlug": "hrushchynska-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Грущинська, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Грущинська, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Грущинська 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 8851668,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-092",
    "slug": "ya-doslidzhuiu-svit-1-klas-zharkova-2018-chastyna-1",
    "urlSlug": "zharkova-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Жаркова, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Жаркова, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Жаркова 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 23875609,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-093",
    "slug": "ya-doslidzhuiu-svit-1-klas-zharkova-2018-chastyna-2",
    "urlSlug": "zharkova-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Жаркова, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Жаркова, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Жаркова 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 25224588,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-094",
    "slug": "ya-doslidzhuiu-svit-1-klas-ishchenko-2018-chastyna-1",
    "urlSlug": "ishchenko-2018-chastyna-1",
    "title": "Я досліджую світ 1 клас (Іщенко, 2018, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2018,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Іщенко, 2018, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Іщенко 2018 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 20206257,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-095",
    "slug": "ya-doslidzhuiu-svit-1-klas-ishchenko-2018-chastyna-2",
    "urlSlug": "ishchenko-2018-chastyna-2",
    "title": "Я досліджую світ 1 клас (Іщенко, 2018, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2018,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Іщенко, 2018, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 1 клас Іщенко 2018 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 27120430,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-096",
    "slug": "frantsuzka-mova-1-klas-uraieva-2023-ch-2",
    "urlSlug": "uraieva-2023-ch-2",
    "title": "Французька мова 1 клас (Ураєва, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Французька мова» для 1 класу (Ураєва, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Французька мова 1 клас Ураєва_part2.pdf",
    "fileSizeBytes": 314478,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-097",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2023-chastyna-1-ch-2",
    "urlSlug": "bibik-2023-chastyna-1-ch-2",
    "title": "Я досліджую світ 1 клас (Бібік, 2023, частина 1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "частина 1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2023, частина 1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 1 клас Бібік частина 1_part2.pdf",
    "fileSizeBytes": 314847,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-1-098",
    "slug": "ya-doslidzhuiu-svit-1-klas-bibik-2023-chastyna-2-ch-2",
    "urlSlug": "bibik-2023-chastyna-2-ch-2",
    "title": "Я досліджую світ 1 клас (Бібік, 2023, частина 2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      1
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "частина 2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 1 класу (Бібік, 2023, частина 2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 1 клас Бібік частина 2_part2.pdf",
    "fileSizeBytes": 319811,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-099",
    "slug": "anhliiska-mova-10-klas-burenko-2023-ch-2",
    "urlSlug": "burenko-2023-ch-2",
    "title": "Англійська мова 10 клас (Буренко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Буренко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Англійська мова» для 10 класу (Буренко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Англійська мова 10 клас Буренко_part2.pdf",
    "fileSizeBytes": 312452,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-100",
    "slug": "anhliiska-mova-10-klas-karpiuk-2023-ch-2",
    "urlSlug": "karpiuk-2023-ch-2",
    "title": "Англійська мова 10 клас (Карпюк, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Англійська мова» для 10 класу (Карпюк, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Англійська мова 10 клас Карпюк_part2.pdf",
    "fileSizeBytes": 19967736,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-101",
    "slug": "biolohiia-i-ekolohiia-10-klas-zadorozhnyi-2023-prof-ch-2",
    "urlSlug": "zadorozhnyi-2023-prof-ch-2",
    "title": "Біологія і екологія 10 клас (Задорожний, 2023, проф ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія і екологія",
    "subjectSlug": "biolohiia-i-ekolohiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2023,
    "part": "проф ч.2",
    "description": "Офіційний шкільний підручник «Біологія і екологія» для 10 класу (Задорожний, 2023, проф ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія і екологія 10 клас Задорожний проф_part2.pdf",
    "fileSizeBytes": 330630,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-102",
    "slug": "biolohiia-i-ekolohiia-10-klas-zadorozhnyi-2023-stand-ch-2",
    "urlSlug": "zadorozhnyi-2023-stand-ch-2",
    "title": "Біологія і екологія 10 клас (Задорожний, 2023, станд ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія і екологія",
    "subjectSlug": "biolohiia-i-ekolohiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2023,
    "part": "станд ч.2",
    "description": "Офіційний шкільний підручник «Біологія і екологія» для 10 класу (Задорожний, 2023, станд ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія і екологія 10 клас Задорожний станд_part2.pdf",
    "fileSizeBytes": 322087,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-103",
    "slug": "vsesvitnia-istoriia-10-klas-shchupak-2018-v-pdf-formati",
    "urlSlug": "shchupak-2018-v-pdf-formati",
    "title": "Всесвітня історія 10 клас (Щупак, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 10 класу (Щупак, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 10 клас Щупак 2018 в pdf форматі.pdf",
    "fileSizeBytes": 49294423,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-104",
    "slug": "vsesvitnia-istoriia-10-klas-shchupak-2023",
    "urlSlug": "shchupak-2023",
    "title": "Всесвітня історія 10 клас (Щупак, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 10 класу (Щупак, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 10 клас Щупак 2023.pdf",
    "fileSizeBytes": 20000862,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-105",
    "slug": "heohrafiia-10-klas-boiko-2018-v-pdf-formati",
    "urlSlug": "boiko-2018-v-pdf-formati",
    "title": "Географія 10 клас (Бойко, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Бойко"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 10 класу (Бойко, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 10 клас Бойко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4945154,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-106",
    "slug": "heohrafiia-10-klas-boiko-2024",
    "urlSlug": "boiko-2024",
    "title": "Географія 10 клас (Бойко, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Бойко"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 10 класу (Бойко, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 10 клас Бойко 2024.pdf",
    "fileSizeBytes": 49542292,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-107",
    "slug": "heohrafiia-10-klas-kobernik-2018-v-pdf-formati",
    "urlSlug": "kobernik-2018-v-pdf-formati",
    "title": "Географія 10 клас (Кобернік, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 10 класу (Кобернік, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 10 клас Кобернік 2018 в pdf форматі.pdf",
    "fileSizeBytes": 16395564,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-108",
    "slug": "heohrafiia-10-klas-kobernik-2024",
    "urlSlug": "kobernik-2024",
    "title": "Географія 10 клас (Кобернік, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 10 класу (Кобернік, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 10 клас Кобернік 2024.pdf",
    "fileSizeBytes": 67051783,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-109",
    "slug": "matematyka-10-klas-merzliak-2018-v-pdf-formati",
    "urlSlug": "merzliak-2018-v-pdf-formati",
    "title": "Математика 10 клас (Мерзляк, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Математика» для 10 класу (Мерзляк, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 10 клас Мерзляк 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4142356,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-110",
    "slug": "zakhyst-vitchyzny-10-klas-herasymiv-2023-ch-2",
    "urlSlug": "herasymiv-2023-ch-2",
    "title": "Захист Вітчизни 10 клас (Герасимів, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Захист Вітчизни",
    "subjectSlug": "zakhyst-vitchyzny",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Герасимів"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Захист Вітчизни» для 10 класу (Герасимів, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Захист Вітчизни 10 клас Герасимів_part2.pdf",
    "fileSizeBytes": 16595262,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-111",
    "slug": "nimetska-mova-10-klas-sotnykova-2023-6-y-rik-ch-2",
    "urlSlug": "sotnykova-2023-6-y-rik-ch-2",
    "title": "Німецька мова 10 клас (Сотникова, 2023, 6-й рік ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "6-й рік ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 10 класу (Сотникова, 2023, 6-й рік ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 10 клас Сотникова 6-й рік_part2.pdf",
    "fileSizeBytes": 310360,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-112",
    "slug": "alhebra-10-klas-ister-2018",
    "urlSlug": "ister-2018",
    "title": "Алгебра 10 клас (Істер, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 10 класу (Істер, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 10 клас Істер 2018 в pdf форматі.pdf",
    "fileSizeBytes": 16780454,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-113",
    "slug": "alhebra-10-klas-merzliak-2018",
    "urlSlug": "merzliak-2018",
    "title": "Алгебра 10 клас (Мерзляк, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 10 класу (Мерзляк, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 10 клас Мерзляк 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6632801,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-114",
    "slug": "anhliiska-mova-10-klas-burenko-2018",
    "urlSlug": "burenko-2018",
    "title": "Англійська мова 10 клас (Буренко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Буренко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 10 класу (Буренко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 10 клас Буренко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6700553,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-115",
    "slug": "anhliiska-mova-10-klas-karpiuk-2018",
    "urlSlug": "karpiuk-2018-2",
    "title": "Англійська мова 10 клас (Карпюк, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 10 класу (Карпюк, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 10 клас Карпюк 2018 в pdf форматі.pdf",
    "fileSizeBytes": 14556270,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-116",
    "slug": "biolohiia-i-ekolohiia-10-klas-zadorozhnyi-2018-profilnyi-riven",
    "urlSlug": "zadorozhnyi-2018-profilnyi-riven",
    "title": "Біологія і екологія 10 клас (Задорожний, 2018, профільний рівень)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія і екологія",
    "subjectSlug": "biolohiia-i-ekolohiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2018,
    "part": "профільний рівень",
    "description": "Офіційний шкільний підручник «Біологія і екологія» для 10 класу (Задорожний, 2018, профільний рівень). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія і екологія 10 клас Задорожний 2018 профільний рівень в pdf форматі.pdf",
    "fileSizeBytes": 26332104,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-117",
    "slug": "biolohiia-i-ekolohiia-10-klas-zadorozhnyi-2018-riven-standartu",
    "urlSlug": "zadorozhnyi-2018-riven-standartu",
    "title": "Біологія і екологія 10 клас (Задорожний, 2018, рівень стандарту)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія і екологія",
    "subjectSlug": "biolohiia-i-ekolohiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2018,
    "part": "рівень стандарту",
    "description": "Офіційний шкільний підручник «Біологія і екологія» для 10 класу (Задорожний, 2018, рівень стандарту). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія і екологія 10 клас Задорожний 2018 рівень стандарту в pdf форматі.pdf",
    "fileSizeBytes": 16280916,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-118",
    "slug": "biolohiia-i-ekolohiia-10-klas-sobol-2018",
    "urlSlug": "sobol-2018",
    "title": "Біологія і екологія 10 клас (Соболь, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія і екологія",
    "subjectSlug": "biolohiia-i-ekolohiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія і екологія» для 10 класу (Соболь, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія і екологія 10 клас Соболь 2018 в pdf форматі.pdf",
    "fileSizeBytes": 19597419,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-119",
    "slug": "vsesvitnia-istoriia-10-klas-hisem-2018-prof",
    "urlSlug": "hisem-2018-prof",
    "title": "Всесвітня історія 10 клас (Гісем, 2018, Профільний рівень)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2018,
    "part": "Профільний рівень",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 10 класу (Гісем, 2018, Профільний рівень). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 10 клас Гісем 2018 проф в pdf форматі.pdf",
    "fileSizeBytes": 10901024,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-120",
    "slug": "vsesvitnia-istoriia-10-klas-hisem-2018-stand",
    "urlSlug": "hisem-2018-stand",
    "title": "Всесвітня історія 10 клас (Гісем, 2018, Рівень стандарту)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2018,
    "part": "Рівень стандарту",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 10 класу (Гісем, 2018, Рівень стандарту). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 10 клас Гісем 2018 станд в pdf форматі.pdf",
    "fileSizeBytes": 3303193,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-121",
    "slug": "heometriia-10-klas-ister-2018",
    "urlSlug": "ister-2018",
    "title": "Геометрія 10 клас (Істер, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 10 класу (Істер, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 10 клас Істер 2018 в pdf форматі.pdf",
    "fileSizeBytes": 12631024,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-122",
    "slug": "heometriia-10-klas-merzliak-2018",
    "urlSlug": "merzliak-2018",
    "title": "Геометрія 10 клас (Мерзляк, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 10 класу (Мерзляк, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 10 клас Мерзляк 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4012704,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-123",
    "slug": "hromadianska-osvita-10-klas-hisem-2018",
    "urlSlug": "hisem-2018",
    "title": "Громадянська освіта 10 клас (Гісем, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Громадянська освіта",
    "subjectSlug": "hromadianska-osvita",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 10 класу (Гісем, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Громадянська освіта 10 клас Гісем 2018 в pdf форматі.pdf",
    "fileSizeBytes": 8415149,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-124",
    "slug": "ekonomika-10-klas-krupska-2018",
    "urlSlug": "krupska-2018",
    "title": "Економіка 10 клас (Крупська, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Економіка",
    "subjectSlug": "ekonomika",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Крупська"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Економіка» для 10 класу (Крупська, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Економіка 10 клас Крупська 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6468344,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-125",
    "slug": "zarubizhna-literatura-10-klas-kovbasenko-2018",
    "urlSlug": "kovbasenko-2018",
    "title": "Зарубіжна література 10 клас (Ковбасенко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Ковбасенко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 10 класу (Ковбасенко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 10 клас Ковбасенко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6777715,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-126",
    "slug": "zakhyst-vitchyzny-10-klas-herasymiv-2018",
    "urlSlug": "herasymiv-2018",
    "title": "Захист Вітчизни 10 клас (Герасимів, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Захист Вітчизни",
    "subjectSlug": "zakhyst-vitchyzny",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Герасимів"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Захист Вітчизни» для 10 класу (Герасимів, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Захист Вітчизни 10 клас Герасимів 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4333130,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-127",
    "slug": "zakhyst-vitchyzny-10-klas-hudyma-2018",
    "urlSlug": "hudyma-2018",
    "title": "Захист Вітчизни 10 клас (Гудима, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Захист Вітчизни",
    "subjectSlug": "zakhyst-vitchyzny",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гудима"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Захист Вітчизни» для 10 класу (Гудима, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Захист Вітчизни 10 клас Гудима 2018 в pdf форматі.pdf",
    "fileSizeBytes": 3284125,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-128",
    "slug": "istoriia-ukraina-i-svit-10-klas-hisem-2018",
    "urlSlug": "hisem-2018",
    "title": "Історія: Україна і світ 10 клас (Гісем, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Історія: Україна і світ",
    "subjectSlug": "istoriia-ukraina-i-svit",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія: Україна і світ» для 10 класу (Гісем, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія Україна і світ 10 клас Гісем 2018 в pdf форматі.pdf",
    "fileSizeBytes": 9499670,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-129",
    "slug": "istoriia-ukrainy-10-klas-hisem-2018",
    "urlSlug": "hisem-2018",
    "title": "Історія України 10 клас (Гісем, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 10 класу (Гісем, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія України 10 клас Гісем 2018 в pdf форматі.pdf",
    "fileSizeBytes": 3780734,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-130",
    "slug": "matematyka-10-klas-ister-2018",
    "urlSlug": "ister-2018",
    "title": "Математика 10 клас (Істер, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 10 класу (Істер, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 10 клас Істер 2018 в pdf форматі.pdf",
    "fileSizeBytes": 40979146,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-131",
    "slug": "nimetska-mova-10-klas-sotnykova-2018-6-rik",
    "urlSlug": "sotnykova-2018-6-rik",
    "title": "Німецька мова 10 клас (Сотникова, 2018, 6 рік)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2018,
    "part": "6 рік",
    "description": "Офіційний шкільний підручник «Німецька мова» для 10 класу (Сотникова, 2018, 6 рік). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 10 клас Сотникова 2018 6 рік в pdf форматі.pdf",
    "fileSizeBytes": 6458559,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-132",
    "slug": "pravoznavstvo-10-klas-narovlianskyi-2018",
    "urlSlug": "narovlianskyi-2018",
    "title": "Правознавство 10 клас (Наровлянський, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Правознавство",
    "subjectSlug": "pravoznavstvo",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Наровлянський"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Правознавство» для 10 класу (Наровлянський, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Правознавство 10 клас Наровлянський 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4033710,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-133",
    "slug": "ukrainska-literatura-10-klas-avramenko-2018",
    "urlSlug": "avramenko-2018",
    "title": "Українська література 10 клас (Авраменко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 10 класу (Авраменко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська література 10 клас Авраменко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 18907866,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-134",
    "slug": "ukrainska-mova-10-klas-avramenko-2018",
    "urlSlug": "avramenko-2018",
    "title": "Українська мова 10 клас (Авраменко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 10 класу (Авраменко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 10 клас Авраменко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 11506603,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-135",
    "slug": "ukrainska-mova-10-klas-hlazova-2018",
    "urlSlug": "hlazova-2018",
    "title": "Українська мова 10 клас (Глазова, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Глазова"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 10 класу (Глазова, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 10 клас Глазова 2018 в pdf форматі.pdf",
    "fileSizeBytes": 3602239,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-136",
    "slug": "ukrainska-mova-10-klas-zabolotnyi-2018",
    "urlSlug": "zabolotnyi-2018",
    "title": "Українська мова 10 клас (Заболотний, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 10 класу (Заболотний, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 10 клас Заболотний 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4404468,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-137",
    "slug": "fizyka-10-klas-bariakhtar-2018",
    "urlSlug": "bariakhtar-2018",
    "title": "Фізика 10 клас (Бар’яхтар, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 10 класу (Бар’яхтар, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Фізика 10 клас Бар’яхтар 2018 в pdf форматі.pdf",
    "fileSizeBytes": 11445152,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-138",
    "slug": "khimiia-10-klas-hryhorovych-2018",
    "urlSlug": "hryhorovych-2018",
    "title": "Хімія 10 клас (Григорович, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 10 класу (Григорович, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 10 клас Григорович 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6013403,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-139",
    "slug": "khimiia-10-klas-popel-2018",
    "urlSlug": "popel-2018",
    "title": "Хімія 10 клас (Попель, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Попель"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 10 класу (Попель, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 10 клас Попель 2018 в pdf форматі.pdf",
    "fileSizeBytes": 4216993,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-140",
    "slug": "khimiia-10-klas-savchyn-2018",
    "urlSlug": "savchyn-2018",
    "title": "Хімія 10 клас (Савчин, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Савчин"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 10 класу (Савчин, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 10 клас Савчин 2018 в pdf форматі.pdf",
    "fileSizeBytes": 9365037,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-141",
    "slug": "khimiia-10-klas-yaroshenko-2018",
    "urlSlug": "yaroshenko-2018",
    "title": "Хімія 10 клас (Ярошенко, 2018)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Ярошенко"
    ],
    "year": 2018,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 10 класу (Ярошенко, 2018). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 10 клас Ярошенко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6654234,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-142",
    "slug": "ukrainska-mova-10-klas-hlazova-2023-ch-2",
    "urlSlug": "hlazova-2023-ch-2",
    "title": "Українська мова 10 клас (Глазова, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Глазова"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 10 класу (Глазова, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Українська мова 10 клас Глазова_part2.pdf",
    "fileSizeBytes": 308962,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-10-143",
    "slug": "khimiia-10-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2",
    "title": "Хімія 10 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      10
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 10 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 10 клас Григорович_part2.pdf",
    "fileSizeBytes": 309075,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-144",
    "slug": "anhliiska-mova-11-klas-burenko-2023-ch-2",
    "urlSlug": "burenko-2023-ch-2-2",
    "title": "Англійська мова 11 клас (Буренко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Буренко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Англійська мова» для 11 класу (Буренко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Англійська мова 11 клас Буренко_part2.pdf",
    "fileSizeBytes": 321254,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-145",
    "slug": "anhliiska-mova-11-klas-karpiuk-2023-ch-2",
    "urlSlug": "karpiuk-2023-ch-2-2",
    "title": "Англійська мова 11 клас (Карпюк, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Англійська мова» для 11 класу (Карпюк, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Англійська мова 11 клас Карпюк_part2.pdf",
    "fileSizeBytes": 12359911,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-146",
    "slug": "biolohiia-11-klas-zadorozhnyi-2023-prof-ch-2",
    "urlSlug": "zadorozhnyi-2023-prof-ch-2",
    "title": "Біологія 11 клас (Задорожний, 2023, проф ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2023,
    "part": "проф ч.2",
    "description": "Офіційний шкільний підручник «Біологія» для 11 класу (Задорожний, 2023, проф ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 11 клас Задорожний проф_part2.pdf",
    "fileSizeBytes": 339444,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-147",
    "slug": "biolohiia-11-klas-sobol-2023-ch-2",
    "urlSlug": "sobol-2023-ch-2",
    "title": "Біологія 11 клас (Соболь, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Біологія» для 11 класу (Соболь, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 11 клас Соболь_part2.pdf",
    "fileSizeBytes": 17500620,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-148",
    "slug": "heohrafiia-11-klas-kobernik-2023-ch-2",
    "urlSlug": "kobernik-2023-ch-2",
    "title": "Географія 11 клас (Кобернік, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Географія» для 11 класу (Кобернік, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Географія 11 клас Кобернік_part2.pdf",
    "fileSizeBytes": 19219573,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-149",
    "slug": "vsesvitnia-istoriia-11-klas-shchupak-2019-riven-standartu",
    "urlSlug": "shchupak-2019-riven-standartu",
    "title": "Всесвітня історія 11 клас (Щупак, 2019, (рівень стандарту))",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2019,
    "part": "(рівень стандарту)",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 11 класу (Щупак, 2019, (рівень стандарту)). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 11 клас Щупак 2019 (рівень стандарту) в pdf форматі.pdf",
    "fileSizeBytes": 5035022,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-150",
    "slug": "vsesvitnia-istoriia-11-klas-shchupak-2024-riven-standartu",
    "urlSlug": "shchupak-2024-riven-standartu",
    "title": "Всесвітня історія 11 клас (Щупак, 2024, (рівень стандарту))",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2024,
    "part": "(рівень стандарту)",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 11 класу (Щупак, 2024, (рівень стандарту)). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 11 клас Щупак 2024 (рівень стандарту).pdf",
    "fileSizeBytes": 15536441,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-151",
    "slug": "istoriia-ukrainy-11-klas-vlasov-2019-profilnyi-riven",
    "urlSlug": "vlasov-2019-profilnyi-riven",
    "title": "Історія України 11 клас (Власов, 2019, (профільний рівень))",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2019,
    "part": "(профільний рівень)",
    "description": "Офіційний шкільний підручник «Історія України» для 11 класу (Власов, 2019, (профільний рівень)). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 11 клас Власов 2019 (профільний рівень) в pdf форматі.pdf",
    "fileSizeBytes": 31520071,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-152",
    "slug": "istoriia-ukrainy-11-klas-vlasov-2024-profilnyi-riven",
    "urlSlug": "vlasov-2024-profilnyi-riven",
    "title": "Історія України 11 клас (Власов, 2024, (профільний рівень))",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2024,
    "part": "(профільний рівень)",
    "description": "Офіційний шкільний підручник «Історія України» для 11 класу (Власов, 2024, (профільний рівень)). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 11 клас Власов 2024 (профільний рівень).pdf",
    "fileSizeBytes": 16579492,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-153",
    "slug": "istoriia-ukrainy-11-klas-vlasov-2023-prof-ch-2",
    "urlSlug": "vlasov-2023-prof-ch-2",
    "title": "Історія України 11 клас (Власов, 2023, проф ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2023,
    "part": "проф ч.2",
    "description": "Офіційний шкільний підручник «Історія України» для 11 класу (Власов, 2023, проф ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Історія України 11 клас Власов проф_part2.pdf",
    "fileSizeBytes": 16579492,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-154",
    "slug": "nimetska-mova-11-klas-sotnykova-2023-11-y-rik-ch-2",
    "urlSlug": "sotnykova-2023-11-y-rik-ch-2",
    "title": "Німецька мова 11 клас (Сотникова, 2023, 11-й рік ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "11-й рік ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 11 класу (Сотникова, 2023, 11-й рік ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 11 клас Сотникова 11-й рік_part2.pdf",
    "fileSizeBytes": 319047,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-155",
    "slug": "alhebra-11-klas-ister-2019",
    "urlSlug": "ister-2019",
    "title": "Алгебра 11 клас (Істер, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 11 класу (Істер, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 11 клас Істер 2019 в pdf форматі.pdf",
    "fileSizeBytes": 12510128,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-156",
    "slug": "alhebra-11-klas-merzliak-2019",
    "urlSlug": "merzliak-2019",
    "title": "Алгебра 11 клас (Мерзляк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 11 класу (Мерзляк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 11 клас Мерзляк 2019 в pdf форматі.pdf",
    "fileSizeBytes": 7417819,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-157",
    "slug": "alhebra-11-klas-merzliak-2019-pohlyblene",
    "urlSlug": "merzliak-2019-pohlyblene",
    "title": "Алгебра 11 клас (Мерзляк, 2019, поглиблене)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2019,
    "part": "поглиблене",
    "description": "Офіційний шкільний підручник «Алгебра» для 11 класу (Мерзляк, 2019, поглиблене). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 11 клас Мерзляк 2019 поглиблене в pdf форматі.pdf",
    "fileSizeBytes": 6809833,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-158",
    "slug": "anhliiska-mova-11-klas-burenko-2019",
    "urlSlug": "burenko-2019",
    "title": "Англійська мова 11 клас (Буренко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Буренко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 11 класу (Буренко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 11 клас Буренко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 15064847,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-159",
    "slug": "anhliiska-mova-11-klas-karpiuk-2019",
    "urlSlug": "karpiuk-2019",
    "title": "Англійська мова 11 клас (Карпюк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 11 класу (Карпюк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 11 клас Карпюк 2019 в pdf форматі.pdf",
    "fileSizeBytes": 20172005,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-160",
    "slug": "astronomiia-11-klas-pryshliak-2019",
    "urlSlug": "pryshliak-2019",
    "title": "Астрономія 11 клас (Пришляк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Астрономія",
    "subjectSlug": "astronomiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Пришляк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Астрономія» для 11 класу (Пришляк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Астрономія 11 клас Пришляк 2019 в pdf форматі.pdf",
    "fileSizeBytes": 10804062,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-161",
    "slug": "astronomiia-11-klas-pryshliak-2019-prof",
    "urlSlug": "pryshliak-2019-prof",
    "title": "Астрономія 11 клас (Пришляк, 2019, Профільний рівень)",
    "type": "TEXTBOOK",
    "subjectName": "Астрономія",
    "subjectSlug": "astronomiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Пришляк"
    ],
    "year": 2019,
    "part": "Профільний рівень",
    "description": "Офіційний шкільний підручник «Астрономія» для 11 класу (Пришляк, 2019, Профільний рівень). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Астрономія 11 клас Пришляк 2019 проф в pdf форматі.pdf",
    "fileSizeBytes": 8041335,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-162",
    "slug": "biolohiia-11-klas-zadorozhnyi-2019-prof",
    "urlSlug": "zadorozhnyi-2019-prof",
    "title": "Біологія 11 клас (Задорожний, 2019, Профільний рівень)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2019,
    "part": "Профільний рівень",
    "description": "Офіційний шкільний підручник «Біологія» для 11 класу (Задорожний, 2019, Профільний рівень). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія 11 клас Задорожний 2019 проф в pdf форматі.pdf",
    "fileSizeBytes": 17220666,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-163",
    "slug": "biolohiia-11-klas-sobol-2019",
    "urlSlug": "sobol-2019",
    "title": "Біологія 11 клас (Соболь, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 11 класу (Соболь, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія 11 клас Соболь 2019 в pdf форматі.pdf",
    "fileSizeBytes": 17930619,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-164",
    "slug": "biolohiia-11-klas-shalamov-2019",
    "urlSlug": "shalamov-2019",
    "title": "Біологія 11 клас (Шаламов, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Шаламов"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 11 класу (Шаламов, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія 11 клас Шаламов 2019 в pdf форматі.pdf",
    "fileSizeBytes": 32622755,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-165",
    "slug": "vsesvitnia-istoriia-11-klas-hisem-2019-prof",
    "urlSlug": "hisem-2019-prof",
    "title": "Всесвітня історія 11 клас (Гісем, 2019, Профільний рівень)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2019,
    "part": "Профільний рівень",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 11 класу (Гісем, 2019, Профільний рівень). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 11 клас Гісем 2019 проф в pdf форматі.pdf",
    "fileSizeBytes": 18998252,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-166",
    "slug": "vsesvitnia-istoriia-11-klas-hisem-2019-stand",
    "urlSlug": "hisem-2019-stand",
    "title": "Всесвітня історія 11 клас (Гісем, 2019, Рівень стандарту)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2019,
    "part": "Рівень стандарту",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 11 класу (Гісем, 2019, Рівень стандарту). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 11 клас Гісем 2019 станд в pdf форматі.pdf",
    "fileSizeBytes": 7796265,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-167",
    "slug": "heohrafiia-11-klas-kobernik-2019",
    "urlSlug": "kobernik-2019",
    "title": "Географія 11 клас (Кобернік, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 11 класу (Кобернік, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 11 клас Кобернік 2019 в pdf форматі.pdf",
    "fileSizeBytes": 19477959,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-168",
    "slug": "heometriia-11-klas-ister-2019",
    "urlSlug": "ister-2019",
    "title": "Геометрія 11 клас (Істер, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 11 класу (Істер, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 11 клас Істер 2019 в pdf форматі.pdf",
    "fileSizeBytes": 20226712,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-169",
    "slug": "heometriia-11-klas-merzliak-2019",
    "urlSlug": "merzliak-2019",
    "title": "Геометрія 11 клас (Мерзляк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 11 класу (Мерзляк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 11 клас Мерзляк 2019 в pdf форматі.pdf",
    "fileSizeBytes": 4320289,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-170",
    "slug": "heometriia-11-klas-merzliak-2019-pohlyblene",
    "urlSlug": "merzliak-2019-pohlyblene",
    "title": "Геометрія 11 клас (Мерзляк, 2019, поглиблене)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2019,
    "part": "поглиблене",
    "description": "Офіційний шкільний підручник «Геометрія» для 11 класу (Мерзляк, 2019, поглиблене). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 11 клас Мерзляк 2019 поглиблене в pdf форматі.pdf",
    "fileSizeBytes": 5195856,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-171",
    "slug": "ekonomika-11-klas-krupska-2019",
    "urlSlug": "krupska-2019",
    "title": "Економіка 11 клас (Крупська, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Економіка",
    "subjectSlug": "ekonomika",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Крупська"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Економіка» для 11 класу (Крупська, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Економіка 11 клас Крупська 2019 в pdf форматі.pdf",
    "fileSizeBytes": 8750838,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-172",
    "slug": "zarubizhna-literatura-11-klas-isaieva-2019",
    "urlSlug": "isaieva-2019",
    "title": "Зарубіжна література 11 клас (Ісаєва, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Ісаєва"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 11 класу (Ісаєва, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 11 клас Ісаєва 2019 в pdf форматі.pdf",
    "fileSizeBytes": 9478676,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-173",
    "slug": "zarubizhna-literatura-11-klas-kovbasenko-2019",
    "urlSlug": "kovbasenko-2019",
    "title": "Зарубіжна література 11 клас (Ковбасенко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Ковбасенко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 11 класу (Ковбасенко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 11 клас Ковбасенко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 12152470,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-174",
    "slug": "zakhyst-vitchyzny-11-klas-hudyma-2019",
    "urlSlug": "hudyma-2019",
    "title": "Захист Вітчизни 11 клас (Гудима, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Захист Вітчизни",
    "subjectSlug": "zakhyst-vitchyzny",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Гудима"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Захист Вітчизни» для 11 класу (Гудима, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Захист Вітчизни 11 клас Гудима 2019 в pdf форматі.pdf",
    "fileSizeBytes": 13946666,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-175",
    "slug": "informatyka-11-klas-rudenko-2019",
    "urlSlug": "rudenko-2019",
    "title": "Інформатика 11 клас (Руденко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Руденко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 11 класу (Руденко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 11 клас Руденко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 19929757,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-176",
    "slug": "istorii-ukrainy-11-klas-hisem-2019-stand",
    "urlSlug": "hisem-2019-stand",
    "title": "Історії України 11 клас (Гісем, 2019, Рівень стандарту)",
    "type": "TEXTBOOK",
    "subjectName": "Історії України",
    "subjectSlug": "istorii-ukrainy",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2019,
    "part": "Рівень стандарту",
    "description": "Офіційний шкільний підручник «Історії України» для 11 класу (Гісем, 2019, Рівень стандарту). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історії України 11 клас Гісем 2019 станд в pdf форматі.pdf",
    "fileSizeBytes": 4638434,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-177",
    "slug": "matematyka-11-klas-bevz-2019",
    "urlSlug": "bevz-2019",
    "title": "Математика 11 клас (Бевз, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Бевз"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 11 класу (Бевз, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 11 клас Бевз 2019 в pdf форматі.pdf",
    "fileSizeBytes": 5498345,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-178",
    "slug": "matematyka-11-klas-ister-2019",
    "urlSlug": "ister-2019",
    "title": "Математика 11 клас (Істер, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 11 класу (Істер, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 11 клас Істер 2019 в pdf форматі.pdf",
    "fileSizeBytes": 8910763,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-179",
    "slug": "matematyka-11-klas-merzliak-2019",
    "urlSlug": "merzliak-2019",
    "title": "Математика 11 клас (Мерзляк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 11 класу (Мерзляк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 11 клас Мерзляк 2019 в pdf форматі.pdf",
    "fileSizeBytes": 4472668,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-180",
    "slug": "nimetska-mova-11-klas-sotnykova-2019-11-y-rik",
    "urlSlug": "sotnykova-2019-11-y-rik",
    "title": "Німецька мова 11 клас (Сотникова, 2019, 11-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2019,
    "part": "11-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 11 класу (Сотникова, 2019, 11-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 11 клас Сотникова 2019 11-й рік в pdf форматі.pdf",
    "fileSizeBytes": 8524712,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-181",
    "slug": "pravoznavstvo-11-klas-narovlianskyi-2019",
    "urlSlug": "narovlianskyi-2019",
    "title": "Правознавство 11 клас (Наровлянський, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Правознавство",
    "subjectSlug": "pravoznavstvo",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Наровлянський"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Правознавство» для 11 класу (Наровлянський, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Правознавство 11 клас Наровлянський 2019 в pdf форматі.pdf",
    "fileSizeBytes": 5532776,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-182",
    "slug": "ukrainska-literatura-11-klas-avramenko-2019",
    "urlSlug": "avramenko-2019",
    "title": "Українська література 11 клас (Авраменко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 11 класу (Авраменко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська література 11 клас Авраменко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 9890112,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-183",
    "slug": "ukrainska-mova-11-klas-avramenko-2019",
    "urlSlug": "avramenko-2019",
    "title": "Українська мова 11 клас (Авраменко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 11 класу (Авраменко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 11 клас Авраменко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 3676043,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-184",
    "slug": "ukrainska-mova-11-klas-zabolotnyi-2019",
    "urlSlug": "zabolotnyi-2019",
    "title": "Українська мова 11 клас (Заболотний, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 11 класу (Заболотний, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 11 клас Заболотний 2019 в pdf форматі.pdf",
    "fileSizeBytes": 4891833,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-185",
    "slug": "fizyka-11-klas-bariakhtar-2019",
    "urlSlug": "bariakhtar-2019",
    "title": "Фізика 11 клас (Бар'яхтар, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Бар'яхтар"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 11 класу (Бар'яхтар, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Фізика 11 клас Бар'яхтар 2019 в pdf форматі.pdf",
    "fileSizeBytes": 11817271,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-186",
    "slug": "khimiia-11-klas-hryhorovych-2019",
    "urlSlug": "hryhorovych-2019",
    "title": "Хімія 11 клас (Григорович, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 11 класу (Григорович, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 11 клас Григорович 2019 в pdf форматі.pdf",
    "fileSizeBytes": 13085746,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-187",
    "slug": "khimiia-11-klas-popel-2019",
    "urlSlug": "popel-2019",
    "title": "Хімія 11 клас (Попель, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Попель"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 11 класу (Попель, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 11 клас Попель 2019 в pdf форматі.pdf",
    "fileSizeBytes": 9994283,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-188",
    "slug": "khimiia-11-klas-yaroshenko-2019",
    "urlSlug": "yaroshenko-2019",
    "title": "Хімія 11 клас (Ярошенко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Ярошенко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 11 класу (Ярошенко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 11 клас Ярошенко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 14324363,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-11-189",
    "slug": "khimiia-11-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2-2",
    "title": "Хімія 11 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      11
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 11 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 11 клас Григорович_part2.pdf",
    "fileSizeBytes": 318872,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-190",
    "slug": "anhliiska-mova-2-klas-hubarieva-2023-ch-2",
    "urlSlug": "hubarieva-2023-ch-2",
    "title": "Англійська мова 2 клас (Губарєва, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Губарєва, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Англійська мова 2 клас Губарєва_part2.pdf",
    "fileSizeBytes": 292144,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-191",
    "slug": "matematyka-2-klas-zaika-2019",
    "urlSlug": "zaika-2019",
    "title": "Математика 2 клас (Заїка, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Заїка, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 2 клас Заїка 2019.pdf",
    "fileSizeBytes": 9871382,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-192",
    "slug": "matematyka-2-klas-zaika-2025",
    "urlSlug": "zaika-2025-2",
    "title": "Математика 2 клас (Заїка, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Заїка, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 2 клас Заїка 2025.pdf",
    "fileSizeBytes": 15503855,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-193",
    "slug": "matematyka-2-klas-kozak-2019",
    "urlSlug": "kozak-2019",
    "title": "Математика 2 клас (Козак, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Козак"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Козак, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 2 клас Козак 2019.pdf",
    "fileSizeBytes": 10073736,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-194",
    "slug": "matematyka-2-klas-kozak-2025",
    "urlSlug": "kozak-2025",
    "title": "Математика 2 клас (Козак, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Козак"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Козак, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 2 клас Козак 2025.pdf",
    "fileSizeBytes": 21769429,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-195",
    "slug": "mystetstvo-2-klas-arystova-2024-v-pdf-formati",
    "urlSlug": "arystova-2024-v-pdf-formati-2",
    "title": "Мистецтво 2 клас (Аристова, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Аристова"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Аристова, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 2 клас Аристова 2024 в pdf форматі.pdf",
    "fileSizeBytes": 98696195,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-196",
    "slug": "mystetstvo-2-klas-stetsenko-2024-v-pdf-formati",
    "urlSlug": "stetsenko-2024-v-pdf-formati-2",
    "title": "Мистецтво 2 клас (Стеценко, 2024, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Стеценко"
    ],
    "year": 2024,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Стеценко, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 2 клас Стеценко 2024 в pdf форматі.pdf",
    "fileSizeBytes": 21853358,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-197",
    "slug": "ukrainska-mova-ta-chytannia-2-klas-kravtsova-2025-ch-1",
    "urlSlug": "kravtsova-2025-ch-1",
    "title": "Українська мова та читання 2 клас (Кравцова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Кравцова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 2 класу (Кравцова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 2 клас Кравцова 2025 ч.1.pdf",
    "fileSizeBytes": 35444143,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-198",
    "slug": "ukrainska-mova-ta-chytannia-2-klas-savchuk-2025-ch-2",
    "urlSlug": "savchuk-2025-ch-2",
    "title": "Українська мова та читання 2 клас (Савчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Савчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 2 класу (Савчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 2 клас Савчук 2025 ч.2.pdf",
    "fileSizeBytes": 22581033,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-199",
    "slug": "matematyka-2-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2",
    "title": "Математика 2 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Математика 2 клас Істер_part2.pdf",
    "fileSizeBytes": 90135812,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-200",
    "slug": "mystetstvo-2-klas-masol-2023-ch-1",
    "urlSlug": "masol-2023-ch-1",
    "title": "Мистецтво 2 клас (Масол, 2023, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2023,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Масол, 2023, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 2 клас Масол_part1.pdf",
    "fileSizeBytes": 40631135,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-201",
    "slug": "mystetstvo-2-klas-rublia-2023-ch-2",
    "urlSlug": "rublia-2023-ch-2-2",
    "title": "Мистецтво 2 клас (Рубля, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Рубля, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 2 клас Рубля_part2.pdf",
    "fileSizeBytes": 291909,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-202",
    "slug": "nimetska-mova-2-klas-sotnykova-2023-ch-2",
    "urlSlug": "sotnykova-2023-ch-2-2",
    "title": "Німецька мова 2 клас (Сотникова, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 2 класу (Сотникова, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 2 клас Сотникова_part2.pdf",
    "fileSizeBytes": 329053,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-203",
    "slug": "anhliiska-mova-2-klas-mitchell-2019",
    "urlSlug": "mitchell-2019",
    "title": "Англійська мова 2 клас (Мітчелл, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Мітчелл, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 2 клас Мітчелл 2019 в pdf форматі.pdf",
    "fileSizeBytes": 26784841,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-204",
    "slug": "anhliiska-mova-2-klas-pukhta-2019",
    "urlSlug": "pukhta-2019",
    "title": "Англійська мова 2 клас (Пухта, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Пухта"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Пухта, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 2 клас Пухта 2019 в pdf форматі.pdf",
    "fileSizeBytes": 26772621,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-205",
    "slug": "anhliiska-mova-2-klas-hubarieva-2019",
    "urlSlug": "hubarieva-2019",
    "title": "Англійська мова 2 клас (Губарєва, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Губарєва, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Губарєва 2 клас 2019 в pdf форматі.pdf",
    "fileSizeBytes": 17323386,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-206",
    "slug": "anhliiska-mova-2-klas-hubarieva-2024",
    "urlSlug": "hubarieva-2024-2",
    "title": "Англійська мова 2 клас (Губарєва, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Губарєва, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Губарєва 2 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 35049399,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-207",
    "slug": "anhliiska-mova-2-klas-hurska-2024",
    "urlSlug": "hurska-2024",
    "title": "Англійська мова 2 клас (Гурська, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гурська"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Гурська, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Гурська 2 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 46437745,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-208",
    "slug": "anhliiska-mova-2-klas-karpiuk-2019",
    "urlSlug": "karpiuk-2019-2",
    "title": "Англійська мова 2 клас (Карпюк, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Карпюк, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 2 клас 2019 в pdf форматі.pdf",
    "fileSizeBytes": 18277450,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-209",
    "slug": "anhliiska-mova-2-klas-karpiuk-2024",
    "urlSlug": "karpiuk-2024-2",
    "title": "Англійська мова 2 клас (Карпюк, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 2 класу (Карпюк, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 2 клас 2024 в pdf форматі.pdf",
    "fileSizeBytes": 70901915,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-210",
    "slug": "ispanska-mova-2-klas-redko-2019",
    "urlSlug": "redko-2019",
    "title": "Іспанська мова 2 клас (Редько, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Іспанська мова",
    "subjectSlug": "ispanska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Редько"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Іспанська мова» для 2 класу (Редько, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Іспанська мова 2 клас Редько 2019 в pdf форматі.pdf",
    "fileSizeBytes": 5792158,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-211",
    "slug": "matematyka-2-klas-bohdanovych-2025",
    "urlSlug": "bohdanovych-2025-2",
    "title": "Математика 2 клас (Богданович, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Богданович"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Богданович, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Богданович 2025 в pdf форматі.pdf",
    "fileSizeBytes": 13517074,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-212",
    "slug": "matematyka-2-klas-his-2019",
    "urlSlug": "his-2019",
    "title": "Математика 2 клас (Гісь, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Гісь, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Гісь 2019 в pdf форматі.pdf",
    "fileSizeBytes": 8977834,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-213",
    "slug": "matematyka-2-klas-his-2025",
    "urlSlug": "his-2025-2",
    "title": "Математика 2 клас (Гісь, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Гісь, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Гісь 2025 в pdf форматі.pdf",
    "fileSizeBytes": 16346134,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-214",
    "slug": "matematyka-2-klas-ister-2025",
    "urlSlug": "ister-2025-2",
    "title": "Математика 2 клас (Істер, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Істер, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Істер 2025 в pdf форматі.pdf",
    "fileSizeBytes": 90135812,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-215",
    "slug": "matematyka-2-klas-lystopad-2019",
    "urlSlug": "lystopad-2019",
    "title": "Математика 2 клас (Листопад, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Листопад, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Листопад 2019 в pdf форматі.pdf",
    "fileSizeBytes": 8263549,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-216",
    "slug": "matematyka-2-klas-lystopad-2025",
    "urlSlug": "lystopad-2025-2",
    "title": "Математика 2 клас (Листопад, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Листопад, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Листопад 2025 в pdf форматі.pdf",
    "fileSizeBytes": 25901001,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-217",
    "slug": "matematyka-2-klas-lohachevska-2019",
    "urlSlug": "lohachevska-2019",
    "title": "Математика 2 клас (Логачевська, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Логачевська, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Логачевська 2019 в pdf форматі.pdf",
    "fileSizeBytes": 6754384,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-218",
    "slug": "matematyka-2-klas-lohachevska-2025",
    "urlSlug": "lohachevska-2025-2",
    "title": "Математика 2 клас (Логачевська, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Логачевська, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Логачевська 2025 в pdf форматі.pdf",
    "fileSizeBytes": 19940417,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-219",
    "slug": "matematyka-2-klas-skvortsova-2019",
    "urlSlug": "skvortsova-2019",
    "title": "Математика 2 клас (Скворцова, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Скворцова, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Скворцова 2019 в pdf форматі.pdf",
    "fileSizeBytes": 8861831,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-220",
    "slug": "matematyka-2-klas-skvortsova-2025",
    "urlSlug": "skvortsova-2025-2",
    "title": "Математика 2 клас (Скворцова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 2 класу (Скворцова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 2 клас Скворцова 2025 в pdf форматі.pdf",
    "fileSizeBytes": 17196940,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-221",
    "slug": "mystetstvo-2-klas-kalinichenko-2019",
    "urlSlug": "kalinichenko-2019",
    "title": "Мистецтво 2 клас (Калініченко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Калініченко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Калініченко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 12209519,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-222",
    "slug": "mystetstvo-2-klas-kalinichenko-2025",
    "urlSlug": "kalinichenko-2025",
    "title": "Мистецтво 2 клас (Калініченко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Калініченко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Калініченко 2025 в pdf форматі.pdf",
    "fileSizeBytes": 8133346,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-223",
    "slug": "mystetstvo-2-klas-liemesheva-2019",
    "urlSlug": "liemesheva-2019",
    "title": "Мистецтво 2 клас (Лємешева, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Лємешева, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Лємешева 2019 в pdf форматі.pdf",
    "fileSizeBytes": 6798282,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-224",
    "slug": "mystetstvo-2-klas-liemesheva-2024",
    "urlSlug": "liemesheva-2024",
    "title": "Мистецтво 2 клас (Лємешева, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Лємешева, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Лємешева 2024 в pdf форматі.pdf",
    "fileSizeBytes": 21778027,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-225",
    "slug": "mystetstvo-2-klas-masol-2019",
    "urlSlug": "masol-2019",
    "title": "Мистецтво 2 клас (Масол, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Масол, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Масол 2019 в pdf форматі.pdf",
    "fileSizeBytes": 13251802,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-226",
    "slug": "mystetstvo-2-klas-rublia-2019",
    "urlSlug": "rublia-2019",
    "title": "Мистецтво 2 клас (Рубля, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Рубля, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Рубля 2019 в pdf форматі.pdf",
    "fileSizeBytes": 14440529,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-227",
    "slug": "mystetstvo-2-klas-rublia-2024",
    "urlSlug": "rublia-2024",
    "title": "Мистецтво 2 клас (Рубля, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 2 класу (Рубля, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 2 клас Рубля 2024 в pdf форматі.pdf",
    "fileSizeBytes": 26688401,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-228",
    "slug": "nimetska-mova-2-klas-sotnykova-2019",
    "urlSlug": "sotnykova-2019",
    "title": "Німецька мова 2 клас (Сотникова, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 2 класу (Сотникова, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 2 клас Сотникова 2019 в pdf форматі.pdf",
    "fileSizeBytes": 14900551,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-229",
    "slug": "nimetska-mova-2-klas-sotnykova-2024",
    "urlSlug": "sotnykova-2024",
    "title": "Німецька мова 2 клас (Сотникова, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 2 класу (Сотникова, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 2 клас Сотникова 2024 в pdf форматі.pdf",
    "fileSizeBytes": 19091111,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-230",
    "slug": "ukrainska-mova-2-klas-bolshakova-2019",
    "urlSlug": "bolshakova-2019",
    "title": "Українська мова 2 клас (Большакова, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Большакова, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Большакова 2019 в pdf форматі.pdf",
    "fileSizeBytes": 6411961,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-231",
    "slug": "ukrainska-mova-2-klas-bolshakova-2019-ch-2",
    "urlSlug": "bolshakova-2019-ch-2",
    "title": "Українська мова 2 клас (Большакова, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Большакова, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Большакова 2019 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 5697354,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-232",
    "slug": "ukrainska-mova-2-klas-bolshakova-2025",
    "urlSlug": "bolshakova-2025",
    "title": "Українська мова 2 клас (Большакова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Большакова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Большакова 2025 в pdf форматі.pdf",
    "fileSizeBytes": 20706277,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-233",
    "slug": "ukrainska-mova-2-klas-bolshakova-2025-ch-2",
    "urlSlug": "bolshakova-2025-ch-2",
    "title": "Українська мова 2 клас (Большакова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Большакова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Большакова 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 44257501,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-234",
    "slug": "ukrainska-mova-2-klas-vashulenko-2019-ch-1",
    "urlSlug": "vashulenko-2019-ch-1",
    "title": "Українська мова 2 клас (Вашуленко, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Вашуленко, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Вашуленко 2019 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 5676464,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-235",
    "slug": "ukrainska-mova-2-klas-vashulenko-2019-ch-2",
    "urlSlug": "vashulenko-2019-ch-2",
    "title": "Українська мова 2 клас (Вашуленко, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Вашуленко, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Вашуленко 2019 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 6635934,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-236",
    "slug": "ukrainska-mova-2-klas-vashulenko-2025-ch-1",
    "urlSlug": "vashulenko-2025-ch-1",
    "title": "Українська мова 2 клас (Вашуленко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Вашуленко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Вашуленко 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 23843084,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-237",
    "slug": "ukrainska-mova-2-klas-vashulenko-2025-ch-2",
    "urlSlug": "vashulenko-2025-ch-2",
    "title": "Українська мова 2 клас (Вашуленко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Вашуленко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Вашуленко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 46496765,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-238",
    "slug": "ukrainska-mova-2-klas-zakhariichuk-2019-ch-1",
    "urlSlug": "zakhariichuk-2019-ch-1",
    "title": "Українська мова 2 клас (Захарійчук, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Захарійчук, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Захарійчук 2019 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 12066052,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-239",
    "slug": "ukrainska-mova-2-klas-zakhariichuk-2025-ch-1",
    "urlSlug": "zakhariichuk-2025-ch-1",
    "title": "Українська мова 2 клас (Захарійчук, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Захарійчук, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Захарійчук 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 88658748,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-240",
    "slug": "ukrainska-mova-2-klas-zakhariichuk-2025-ch-2",
    "urlSlug": "zakhariichuk-2025-ch-2",
    "title": "Українська мова 2 клас (Захарійчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Захарійчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Захарійчук 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 346386713,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-241",
    "slug": "ukrainska-mova-2-klas-ishchenko-2019",
    "urlSlug": "ishchenko-2019",
    "title": "Українська мова 2 клас (Іщенко, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Іщенко, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Іщенко 2019 в pdf форматі.pdf",
    "fileSizeBytes": 6267770,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-242",
    "slug": "ukrainska-mova-2-klas-ishchenko-2019-ch-2",
    "urlSlug": "ishchenko-2019-ch-2",
    "title": "Українська мова 2 клас (Іщенко, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Іщенко, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Іщенко 2019 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 17781568,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-243",
    "slug": "ukrainska-mova-2-klas-ishchenko-2025",
    "urlSlug": "ishchenko-2025",
    "title": "Українська мова 2 клас (Іщенко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Іщенко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Іщенко 2025 в pdf форматі.pdf",
    "fileSizeBytes": 71211287,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-244",
    "slug": "ukrainska-mova-2-klas-ishchenko-2025-ch-2",
    "urlSlug": "ishchenko-2025-ch-2",
    "title": "Українська мова 2 клас (Іщенко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Іщенко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Іщенко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 57130019,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-245",
    "slug": "ukrainska-mova-2-klas-naumchuk-2019-ch-1",
    "urlSlug": "naumchuk-2019-ch-1",
    "title": "Українська мова 2 клас (Наумчук, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Наумчук, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Наумчук 2019 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 2856280,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-246",
    "slug": "ukrainska-mova-2-klas-naumchuk-2019-ch-2",
    "urlSlug": "naumchuk-2019-ch-2",
    "title": "Українська мова 2 клас (Наумчук, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Наумчук, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Наумчук 2019 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 2714582,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-247",
    "slug": "ukrainska-mova-2-klas-naumchuk-2025-ch-1",
    "urlSlug": "naumchuk-2025-ch-1",
    "title": "Українська мова 2 клас (Наумчук, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Наумчук, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Наумчук 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 22510647,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-248",
    "slug": "ukrainska-mova-2-klas-naumchuk-2025-ch-2",
    "urlSlug": "naumchuk-2025-ch-2",
    "title": "Українська мова 2 клас (Наумчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Наумчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Наумчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Наумчук 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 20381502,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-249",
    "slug": "ukrainska-mova-2-klas-ponomarova-2019-ch-1",
    "urlSlug": "ponomarova-2019-ch-1",
    "title": "Українська мова 2 клас (Пономарьова, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Пономарьова, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Пономарьова 2019 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 10325162,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-250",
    "slug": "ukrainska-mova-2-klas-ponomarova-2025-ch-1",
    "urlSlug": "ponomarova-2025-ch-1",
    "title": "Українська мова 2 клас (Пономарьова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Пономарьова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Пономарьова 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 31798724,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-251",
    "slug": "ukrainska-mova-2-klas-savchenko-2019-ch-2",
    "urlSlug": "savchenko-2019-ch-2",
    "title": "Українська мова 2 клас (Савченко, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Савченко, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Савченко 2019 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 6435886,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-252",
    "slug": "ukrainska-mova-2-klas-savchenko-2025-ch-2",
    "urlSlug": "savchenko-2025-ch-2",
    "title": "Українська мова 2 клас (Савченко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 2 класу (Савченко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 2 клас Савченко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 37533044,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-253",
    "slug": "frantsuzka-mova-2-klas-uraieva-2019",
    "urlSlug": "uraieva-2019",
    "title": "Французька мова 2 клас (Ураєва, 2019)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2019,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 2 класу (Ураєва, 2019). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 2 клас Ураєва 2019 в pdf форматі.pdf",
    "fileSizeBytes": 12681210,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-254",
    "slug": "frantsuzka-mova-2-klas-uraieva-2024",
    "urlSlug": "uraieva-2024",
    "title": "Французька мова 2 клас (Ураєва, 2024)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2024,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 2 класу (Ураєва, 2024). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 2 клас Ураєва 2024 в pdf форматі.pdf",
    "fileSizeBytes": 15723164,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-255",
    "slug": "ya-doslidzhuiu-svit-2-klas-bibik-2019-chastyna-1",
    "urlSlug": "bibik-2019-chastyna-1",
    "title": "Я досліджую світ 2 клас (Бібік, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Бібік, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Бібік 2019 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 33745502,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-256",
    "slug": "ya-doslidzhuiu-svit-2-klas-bibik-2024-chastyna-1",
    "urlSlug": "bibik-2024-chastyna-1-2",
    "title": "Я досліджую світ 2 клас (Бібік, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Бібік, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Бібік 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 57249676,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-257",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2019-chastyna-1",
    "urlSlug": "bolshakova-2019-chastyna-1",
    "title": "Я досліджую світ 2 клас (Большакова, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Большакова 2019 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 5602574,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-258",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2019-chastyna-2",
    "urlSlug": "bolshakova-2019-chastyna-2",
    "title": "Я досліджую світ 2 клас (Большакова, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Большакова 2019 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 5418162,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-259",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2024-chastyna-1",
    "urlSlug": "bolshakova-2024-chastyna-1",
    "title": "Я досліджую світ 2 клас (Большакова, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Большакова 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 62127413,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-260",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2024-chastyna-2",
    "urlSlug": "bolshakova-2024-chastyna-2",
    "title": "Я досліджую світ 2 клас (Большакова, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Большакова 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 32132184,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-261",
    "slug": "ya-doslidzhuiu-svit-2-klas-hilberh-2019-chastyna-1",
    "urlSlug": "hilberh-2019-chastyna-1",
    "title": "Я досліджую світ 2 клас (Гільберг, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Гільберг, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Гільберг 2019 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 14978451,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-262",
    "slug": "ya-doslidzhuiu-svit-2-klas-hilberh-2019-chastyna-2",
    "urlSlug": "hilberh-2019-chastyna-2",
    "title": "Я досліджую світ 2 клас (Гільберг, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Гільберг, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Гільберг 2019 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 14434862,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-263",
    "slug": "ya-doslidzhuiu-svit-2-klas-hilberh-2024-chastyna-1",
    "urlSlug": "hilberh-2024-chastyna-1-2",
    "title": "Я досліджую світ 2 клас (Гільберг, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Гільберг, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Гільберг 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 18790579,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-264",
    "slug": "ya-doslidzhuiu-svit-2-klas-hilberh-2024-chastyna-2",
    "urlSlug": "hilberh-2024-chastyna-2-2",
    "title": "Я досліджую світ 2 клас (Гільберг, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Гільберг, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Гільберг 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 14392195,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-265",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2019-chastyna-1",
    "urlSlug": "ishchenko-2019-chastyna-1",
    "title": "Я досліджую світ 2 клас (Іщенко, 2019, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2019,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2019, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Іщенко 2019 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 7184376,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-266",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2019-chastyna-2",
    "urlSlug": "ishchenko-2019-chastyna-2",
    "title": "Я досліджую світ 2 клас (Іщенко, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Іщенко 2019 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 6943736,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-267",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2024-chastyna-1",
    "urlSlug": "ishchenko-2024-chastyna-1-2",
    "title": "Я досліджую світ 2 клас (Іщенко, 2024, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2024,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2024, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Іщенко 2024 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 33954455,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-268",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2024-chastyna-2",
    "urlSlug": "ishchenko-2024-chastyna-2-2",
    "title": "Я досліджую світ 2 клас (Іщенко, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Іщенко 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 15760066,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-269",
    "slug": "ya-doslidzhuiu-svit-2-klas-korniienko-2019-chastyna-2",
    "urlSlug": "korniienko-2019-chastyna-2",
    "title": "Я досліджую світ 2 клас (Корнієнко, 2019, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2019,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Корнієнко, 2019, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Корнієнко 2019 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 13292320,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-270",
    "slug": "ya-doslidzhuiu-svit-2-klas-korniienko-2024-chastyna-2",
    "urlSlug": "korniienko-2024-chastyna-2",
    "title": "Я досліджую світ 2 клас (Корнієнко, 2024, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2024,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Корнієнко, 2024, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 2 клас Корнієнко 2024 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 25785053,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-271",
    "slug": "frantsuzka-mova-2-klas-uraieva-2023-ch-2",
    "urlSlug": "uraieva-2023-ch-2-2",
    "title": "Французька мова 2 клас (Ураєва, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Французька мова» для 2 класу (Ураєва, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Французька мова 2 клас Ураєва_part2.pdf",
    "fileSizeBytes": 313613,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-272",
    "slug": "ya-doslidzhuiu-svit-2-klas-bibik-2023-ch-1-ch-2",
    "urlSlug": "bibik-2023-ch-1-ch-2",
    "title": "Я досліджую світ 2 клас (Бібік, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Бібік, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Бібік ч.1_part2.pdf",
    "fileSizeBytes": 316619,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-273",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2023-ch-1-ch-2",
    "urlSlug": "bolshakova-2023-ch-1-ch-2",
    "title": "Я досліджую світ 2 клас (Большакова, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Большакова ч.1_part2.pdf",
    "fileSizeBytes": 326659,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-274",
    "slug": "ya-doslidzhuiu-svit-2-klas-bolshakova-2023-ch-2-ch-2",
    "urlSlug": "bolshakova-2023-ch-2-ch-2",
    "title": "Я досліджую світ 2 клас (Большакова, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Большакова, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Большакова ч.2_part2.pdf",
    "fileSizeBytes": 326657,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-275",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2023-ch-1-ch-2",
    "urlSlug": "ishchenko-2023-ch-1-ch-2",
    "title": "Я досліджую світ 2 клас (Іщенко, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Іщенко ч.1_part2.pdf",
    "fileSizeBytes": 35027346,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-276",
    "slug": "ya-doslidzhuiu-svit-2-klas-ishchenko-2023-ch-2-ch-2",
    "urlSlug": "ishchenko-2023-ch-2-ch-2",
    "title": "Я досліджую світ 2 клас (Іщенко, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Іщенко, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Іщенко ч.2_part2.pdf",
    "fileSizeBytes": 15629681,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-2-277",
    "slug": "ya-doslidzhuiu-svit-2-klas-korniienko-2023-ch-2-ch-2",
    "urlSlug": "korniienko-2023-ch-2-ch-2",
    "title": "Я досліджую світ 2 клас (Корнієнко, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      2
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 2 класу (Корнієнко, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 2 клас Корнієнко ч.2_part2.pdf",
    "fileSizeBytes": 292512,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-278",
    "slug": "matematyka-3-klas-zaika-2025-ch-1",
    "urlSlug": "zaika-2025-ch-1",
    "title": "Математика 3 клас (Заїка, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Заїка, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Заїка 2025 ч.1.pdf",
    "fileSizeBytes": 22590193,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-279",
    "slug": "matematyka-3-klas-zaika-2025-ch-2",
    "urlSlug": "zaika-2025-ch-2",
    "title": "Математика 3 клас (Заїка, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Заїка"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Заїка, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Заїка 2025 ч.2.pdf",
    "fileSizeBytes": 21014375,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-280",
    "slug": "matematyka-3-klas-ister-2025-chastyna-1",
    "urlSlug": "ister-2025-chastyna-1",
    "title": "Математика 3 клас (Істер, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Істер, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Істер 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 94243494,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-281",
    "slug": "matematyka-3-klas-ister-2025-chastyna-2",
    "urlSlug": "ister-2025-chastyna-2",
    "title": "Математика 3 клас (Істер, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Істер, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Істер 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 66299121,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-282",
    "slug": "matematyka-3-klas-kozak-2025-ch-1",
    "urlSlug": "kozak-2025-ch-1",
    "title": "Математика 3 клас (Козак, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Козак"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Козак, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Козак 2025 ч.1.pdf",
    "fileSizeBytes": 15338546,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-283",
    "slug": "matematyka-3-klas-kozak-2025-ch-2",
    "urlSlug": "kozak-2025-ch-2",
    "title": "Математика 3 клас (Козак, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Козак"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Козак, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Козак 2025 ч.2.pdf",
    "fileSizeBytes": 15629733,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-284",
    "slug": "matematyka-3-klas-lohachevska-2025-chastyna-1",
    "urlSlug": "lohachevska-2025-chastyna-1",
    "title": "Математика 3 клас (Логачевська, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Логачевська, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 3 клас Логачевська 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 43873932,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-285",
    "slug": "mystetstvo-3-klas-arystova-2025-v-pdf-formati",
    "urlSlug": "arystova-2025-v-pdf-formati",
    "title": "Мистецтво 3 клас (Аристова, 2025, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Аристова"
    ],
    "year": 2025,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Аристова, 2025, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 3 клас Аристова 2025 в pdf форматі.pdf",
    "fileSizeBytes": 24209028,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-286",
    "slug": "mystetstvo-3-klas-stetsenko-2020-v-pdf-formati",
    "urlSlug": "stetsenko-2020-v-pdf-formati",
    "title": "Мистецтво 3 клас (Стеценко, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Стеценко"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Стеценко, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 3 клас Стеценко 2020 в pdf форматі.pdf",
    "fileSizeBytes": 14473891,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-287",
    "slug": "mystetstvo-3-klas-stetsenko-2025",
    "urlSlug": "stetsenko-2025",
    "title": "Мистецтво 3 клас (Стеценко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Стеценко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Стеценко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 3 клас Стеценко 2025.pdf",
    "fileSizeBytes": 20213041,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-288",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ostapenko-2023-ch-1-2025",
    "urlSlug": "ostapenko-2023-ch-1-2025",
    "title": "Українська мова та читання 3 клас (Остапенко, 2023, ч.1 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Остапенко"
    ],
    "year": 2023,
    "part": "ч.1 2025",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Остапенко, 2023, ч.1 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 3 клас Остапенко ч.1 2025.pdf",
    "fileSizeBytes": 19997051,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-289",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ostapenko-2023-ch-2-2025",
    "urlSlug": "ostapenko-2023-ch-2-2025",
    "title": "Українська мова та читання 3 клас (Остапенко, 2023, ч.2 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Остапенко"
    ],
    "year": 2023,
    "part": "ч.2 2025",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Остапенко, 2023, ч.2 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 3 клас Остапенко ч.2 2025.pdf",
    "fileSizeBytes": 12551217,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-290",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-savchuk-2023-ch-2-2025",
    "urlSlug": "savchuk-2023-ch-2-2025",
    "title": "Українська мова та читання 3 клас (Савчук, 2023, ч.2 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Савчук"
    ],
    "year": 2023,
    "part": "ч.2 2025",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Савчук, 2023, ч.2 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 3 клас Савчук ч.2 2025.pdf",
    "fileSizeBytes": 20215722,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-291",
    "slug": "ya-doslidzhuiu-svit-3-klas-voloshchenko-2020-chastyna-1",
    "urlSlug": "voloshchenko-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Волощенко, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Волощенко, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 3 клас Волощенко 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 15907530,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-292",
    "slug": "ya-doslidzhuiu-svit-3-klas-voloshchenko-2020-chastyna-2",
    "urlSlug": "voloshchenko-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Волощенко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Волощенко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 3 клас Волощенко 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 16497610,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-293",
    "slug": "ya-doslidzhuiu-svit-3-klas-voloshchenko-2023-ch-1-2025",
    "urlSlug": "voloshchenko-2023-ch-1-2025",
    "title": "Я досліджую світ 3 клас (Волощенко, 2023, ч.1 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2023,
    "part": "ч.1 2025",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Волощенко, 2023, ч.1 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 3 клас Волощенко ч.1 2025.pdf",
    "fileSizeBytes": 23910359,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-294",
    "slug": "ya-doslidzhuiu-svit-3-klas-voloshchenko-2023-ch-2-2025",
    "urlSlug": "voloshchenko-2023-ch-2-2025",
    "title": "Я досліджую світ 3 клас (Волощенко, 2023, ч.2 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2023,
    "part": "ч.2 2025",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Волощенко, 2023, ч.2 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 3 клас Волощенко ч.2 2025.pdf",
    "fileSizeBytes": 23423010,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-295",
    "slug": "ya-doslidzhuiu-svit-3-klas-zharkova-2025-ch-2",
    "urlSlug": "zharkova-2025-ch-2",
    "title": "Я досліджую світ 3 клас (Жаркова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Жаркова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити Підручник Я досліджую світ 3 клас Жаркова 2025 ч.2.pdf",
    "fileSizeBytes": 18639390,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-296",
    "slug": "zavantazhyty-ya-doslidzhuiu-svit-3-klas-zharkova-2025-ch-1",
    "urlSlug": "zharkova-2025-ch-1",
    "title": "Завантажити Я досліджую світ 3 клас (Жаркова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Завантажити Я досліджую світ",
    "subjectSlug": "zavantazhyty-ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Жаркова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Завантажити Я досліджую світ» для 3 класу (Жаркова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити Я досліджую світ 3 клас Жаркова 2025 ч.1.pdf",
    "fileSizeBytes": 18313114,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-297",
    "slug": "mystetstvo-3-klas-masol-2023-ch-2",
    "urlSlug": "masol-2023-ch-2",
    "title": "Мистецтво 3 клас (Масол, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Масол, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 3 клас Масол_part2.pdf",
    "fileSizeBytes": 51855979,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-298",
    "slug": "anhliiska-mova-3-klas-vilson-2025",
    "urlSlug": "vilson-2025",
    "title": "Англійська мова 3 клас (Вілсон, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Вілсон"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Вілсон, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 3 клас Вілсон 2025 в pdf форматі.pdf",
    "fileSizeBytes": 64180680,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-299",
    "slug": "anhliiska-mova-3-klas-mitchell-2020",
    "urlSlug": "mitchell-2020",
    "title": "Англійська мова 3 клас (Мітчелл, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Мітчелл, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 3 клас Мітчелл 2020 в pdf форматі.pdf",
    "fileSizeBytes": 30988293,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-300",
    "slug": "anhliiska-mova-3-klas-mitchell-2025",
    "urlSlug": "mitchell-2025",
    "title": "Англійська мова 3 клас (Мітчелл, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Мітчелл, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 3 клас Мітчелл 2025 в pdf форматі.pdf",
    "fileSizeBytes": 28970106,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-301",
    "slug": "anhliiska-mova-3-klas-pukhta-2020",
    "urlSlug": "pukhta-2020",
    "title": "Англійська мова 3 клас (Пухта, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Пухта"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Пухта, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 3 клас Пухта 2020 в pdf форматі.pdf",
    "fileSizeBytes": 33802448,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-302",
    "slug": "anhliiska-mova-3-klas-pukhta-2025",
    "urlSlug": "pukhta-2025",
    "title": "Англійська мова 3 клас (Пухта, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Пухта"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Пухта, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова 3 клас Пухта 2025 в pdf форматі.pdf",
    "fileSizeBytes": 45542101,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-303",
    "slug": "anhliiska-mova-3-klas-hubarieva-2020",
    "urlSlug": "hubarieva-2020",
    "title": "Англійська мова 3 клас (Губарєва, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Губарєва, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Губарєва 3 клас 2020 в pdf форматі.pdf",
    "fileSizeBytes": 14895124,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-304",
    "slug": "anhliiska-mova-3-klas-hubarieva-2025",
    "urlSlug": "hubarieva-2025",
    "title": "Англійська мова 3 клас (Губарєва, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Губарєва"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Губарєва, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Губарєва 3 клас 2025 в pdf форматі.pdf",
    "fileSizeBytes": 15191812,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-305",
    "slug": "anhliiska-mova-3-klas-karpiuk-2020",
    "urlSlug": "karpiuk-2020",
    "title": "Англійська мова 3 клас (Карпюк, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Карпюк, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 3 клас 2020 в pdf форматі.pdf",
    "fileSizeBytes": 14396799,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-306",
    "slug": "anhliiska-mova-3-klas-karpiuk-2025",
    "urlSlug": "karpiuk-2025",
    "title": "Англійська мова 3 клас (Карпюк, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 3 класу (Карпюк, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 3 клас 2025 в pdf форматі.pdf",
    "fileSizeBytes": 33275019,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-307",
    "slug": "ispanska-mova-3-klas-redko-2020",
    "urlSlug": "redko-2020",
    "title": "Іспанська мова 3 клас (Редько, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Іспанська мова",
    "subjectSlug": "ispanska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Редько"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Іспанська мова» для 3 класу (Редько, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Іспанська мова 3 клас Редько 2020 в pdf форматі.pdf",
    "fileSizeBytes": 7163398,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-308",
    "slug": "matematyka-3-klas-bohdanovych-2025-chastyna-1",
    "urlSlug": "bohdanovych-2025-chastyna-1",
    "title": "Математика 3 клас (Богданович, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Богданович"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Богданович, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Богданович 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 46717502,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-309",
    "slug": "matematyka-3-klas-bohdanovych-2025-chastyna-2",
    "urlSlug": "bohdanovych-2025-chastyna-2",
    "title": "Математика 3 клас (Богданович, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Богданович"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Богданович, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Богданович 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 24172135,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-310",
    "slug": "matematyka-3-klas-his-2020-chastyna-1",
    "urlSlug": "his-2020-chastyna-1",
    "title": "Математика 3 клас (Гісь, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Гісь, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Гісь 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 6781921,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-311",
    "slug": "matematyka-3-klas-his-2020-chastyna-2",
    "urlSlug": "his-2020-chastyna-2",
    "title": "Математика 3 клас (Гісь, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Гісь, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Гісь 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 6874594,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-312",
    "slug": "matematyka-3-klas-his-2025-chastyna-1",
    "urlSlug": "his-2025-chastyna-1",
    "title": "Математика 3 клас (Гісь, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Гісь, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Гісь 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 14711668,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-313",
    "slug": "matematyka-3-klas-his-2025-chastyna-2",
    "urlSlug": "his-2025-chastyna-2",
    "title": "Математика 3 клас (Гісь, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гісь"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Гісь, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Гісь 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 15782973,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-314",
    "slug": "matematyka-3-klas-lystopad-2020-chastyna-1",
    "urlSlug": "lystopad-2020-chastyna-1",
    "title": "Математика 3 клас (Листопад, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Листопад, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Листопад 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 3541909,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-315",
    "slug": "matematyka-3-klas-lystopad-2020-chastyna-2",
    "urlSlug": "lystopad-2020-chastyna-2",
    "title": "Математика 3 клас (Листопад, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Листопад, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Листопад 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 3790553,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-316",
    "slug": "matematyka-3-klas-lystopad-2025-chastyna-1",
    "urlSlug": "lystopad-2025-chastyna-1",
    "title": "Математика 3 клас (Листопад, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Листопад, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Листопад 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 4005182,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-317",
    "slug": "matematyka-3-klas-lystopad-2025-chastyna-2",
    "urlSlug": "lystopad-2025-chastyna-2",
    "title": "Математика 3 клас (Листопад, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Листопад, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Листопад 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 4247038,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-318",
    "slug": "matematyka-3-klas-lohachevska-2020-chastyna-1",
    "urlSlug": "lohachevska-2020-chastyna-1",
    "title": "Математика 3 клас (Логачевська, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Логачевська, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Логачевська 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 20125707,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-319",
    "slug": "matematyka-3-klas-lohachevska-2020-chastyna-2",
    "urlSlug": "lohachevska-2020-chastyna-2",
    "title": "Математика 3 клас (Логачевська, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Логачевська, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Логачевська 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 19417483,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-320",
    "slug": "matematyka-3-klas-lohachevska-2025-chastyna-2",
    "urlSlug": "lohachevska-2025-chastyna-2",
    "title": "Математика 3 клас (Логачевська, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Логачевська"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Логачевська, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Логачевська 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 38962833,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-321",
    "slug": "matematyka-3-klas-skvortsova-2020-chastyna-1",
    "urlSlug": "skvortsova-2020-chastyna-1",
    "title": "Математика 3 клас (Скворцова, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Скворцова, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Скворцова 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 8657621,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-322",
    "slug": "matematyka-3-klas-skvortsova-2020-chastyna-2",
    "urlSlug": "skvortsova-2020-chastyna-2",
    "title": "Математика 3 клас (Скворцова, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Скворцова, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Скворцова 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 6348035,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-323",
    "slug": "matematyka-3-klas-skvortsova-2025-chastyna-1",
    "urlSlug": "skvortsova-2025-chastyna-1",
    "title": "Математика 3 клас (Скворцова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Скворцова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Скворцова 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 11460098,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-324",
    "slug": "matematyka-3-klas-skvortsova-2025-chastyna-2",
    "urlSlug": "skvortsova-2025-chastyna-2",
    "title": "Математика 3 клас (Скворцова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 3 класу (Скворцова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Математика 3 клас Скворцова 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 8616083,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-325",
    "slug": "mystetstvo-3-klas-kalinichenko-2020",
    "urlSlug": "kalinichenko-2020",
    "title": "Мистецтво 3 клас (Калініченко, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Калініченко, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Калініченко 2020 в pdf форматі.pdf",
    "fileSizeBytes": 6238519,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-326",
    "slug": "mystetstvo-3-klas-kalinichenko-2025",
    "urlSlug": "kalinichenko-2025-2",
    "title": "Мистецтво 3 клас (Калініченко, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Калініченко, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Калініченко 2025 в pdf форматі.pdf",
    "fileSizeBytes": 21528714,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-327",
    "slug": "mystetstvo-3-klas-liemesheva-2020",
    "urlSlug": "liemesheva-2020",
    "title": "Мистецтво 3 клас (Лємешева, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Лємешева, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Лємешева 2020 в pdf форматі.pdf",
    "fileSizeBytes": 24100651,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-328",
    "slug": "mystetstvo-3-klas-liemesheva-2025",
    "urlSlug": "liemesheva-2025",
    "title": "Мистецтво 3 клас (Лємешева, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Лємешева"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Лємешева, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Лємешева 2025 в pdf форматі.pdf",
    "fileSizeBytes": 100916375,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-329",
    "slug": "mystetstvo-3-klas-masol-2020",
    "urlSlug": "masol-2020",
    "title": "Мистецтво 3 клас (Масол, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Масол, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Масол 2020 в pdf форматі.pdf",
    "fileSizeBytes": 15353552,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-330",
    "slug": "mystetstvo-3-klas-masol-2025",
    "urlSlug": "masol-2025",
    "title": "Мистецтво 3 клас (Масол, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Масол, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Масол 2025 в pdf форматі.pdf",
    "fileSizeBytes": 51855979,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-331",
    "slug": "mystetstvo-3-klas-rublia-2020",
    "urlSlug": "rublia-2020",
    "title": "Мистецтво 3 клас (Рубля, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Рубля, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Рубля 2020 в pdf форматі.pdf",
    "fileSizeBytes": 8895247,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-332",
    "slug": "mystetstvo-3-klas-rublia-2025",
    "urlSlug": "rublia-2025",
    "title": "Мистецтво 3 клас (Рубля, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Рубля"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 3 класу (Рубля, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 3 клас Рубля 2025 в pdf форматі.pdf",
    "fileSizeBytes": 34707143,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-333",
    "slug": "nimetska-mova-3-klas-sotnykova-2020",
    "urlSlug": "sotnykova-2020",
    "title": "Німецька мова 3 клас (Сотникова, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 3 класу (Сотникова, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 3 клас Сотникова 2020 в pdf форматі.pdf",
    "fileSizeBytes": 12122394,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-334",
    "slug": "nimetska-mova-3-klas-sotnykova-2025",
    "urlSlug": "sotnykova-2025",
    "title": "Німецька мова 3 клас (Сотникова, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 3 класу (Сотникова, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 3 клас Сотникова 2025 в pdf форматі.pdf",
    "fileSizeBytes": 34978998,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-335",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-bohdanets-biloskalenko-2020-ch-2",
    "urlSlug": "bohdanets-biloskalenko-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Богданець-Білоскаленко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Богданець-Білоскаленко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Богданець-Білоскаленко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Богданець-Білоскаленко 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 8554706,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-336",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-bolshakova-2020-ch-1",
    "urlSlug": "bolshakova-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Большакова, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Большакова, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Большакова 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 6755915,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-337",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-bolshakova-2020-ch-2",
    "urlSlug": "bolshakova-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Большакова, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Большакова, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Большакова 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 5065152,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-338",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-bolshakova-2025-ch-1",
    "urlSlug": "bolshakova-2025-ch-1",
    "title": "Українська мова та читання 3 клас (Большакова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Большакова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Большакова 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 63491990,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-339",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-bolshakova-2025-ch-2",
    "urlSlug": "bolshakova-2025-ch-2",
    "title": "Українська мова та читання 3 клас (Большакова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Большакова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Большакова 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 45247390,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-340",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-vashulenko-2020-ch-1",
    "urlSlug": "vashulenko-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Вашуленко, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Вашуленко, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Вашуленко 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 7658815,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-341",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-vashulenko-2020-ch-2",
    "urlSlug": "vashulenko-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Вашуленко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Вашуленко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Вашуленко 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 5278932,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-342",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-vashulenko-2025-ch-1",
    "urlSlug": "vashulenko-2025-ch-1",
    "title": "Українська мова та читання 3 клас (Вашуленко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Вашуленко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Вашуленко 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 18208792,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-343",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-vashulenko-2025-ch-2",
    "urlSlug": "vashulenko-2025-ch-2",
    "title": "Українська мова та читання 3 клас (Вашуленко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Вашуленко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Вашуленко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 10518012,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-344",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-zakhariichuk-2020-ch-1",
    "urlSlug": "zakhariichuk-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Захарійчук, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Захарійчук, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Захарійчук 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 10218446,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-345",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-zakhariichuk-2025-ch-1",
    "urlSlug": "zakhariichuk-2025-ch-1",
    "title": "Українська мова та читання 3 клас (Захарійчук, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Захарійчук, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Захарійчук 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 90554241,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-346",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-zakhariichuk-2025-ch-2",
    "urlSlug": "zakhariichuk-2025-ch-2",
    "title": "Українська мова та читання 3 клас (Захарійчук, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Захарійчук"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Захарійчук, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Захарійчук 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 86073786,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-347",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ishchenko-2020-ch-1",
    "urlSlug": "ishchenko-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Іщенко, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Іщенко, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Іщенко 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 6532965,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-348",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ishchenko-2020-ch-2",
    "urlSlug": "ishchenko-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Іщенко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Іщенко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Іщенко 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 6233961,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-349",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ishchenko-2025-ch-1",
    "urlSlug": "ishchenko-2025-ch-1",
    "title": "Українська мова та читання 3 клас (Іщенко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Іщенко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Іщенко 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 30298636,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-350",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ishchenko-2025-ch-2",
    "urlSlug": "ishchenko-2025-ch-2",
    "title": "Українська мова та читання 3 клас (Іщенко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Іщенко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Іщенко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 22997106,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-351",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ostapenko-2020-ch-1",
    "urlSlug": "ostapenko-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Остапенко, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Остапенко"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Остапенко, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Остапенко 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 6254085,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-352",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ostapenko-2020-ch-2",
    "urlSlug": "ostapenko-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Остапенко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Остапенко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Остапенко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Остапенко 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 6392864,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-353",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ponomarova-2020-ch-1",
    "urlSlug": "ponomarova-2020-ch-1",
    "title": "Українська мова та читання 3 клас (Пономарьова, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Пономарьова, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Пономарьова 2020 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 9807090,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-354",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ponomarova-2025-ch-1",
    "urlSlug": "ponomarova-2025-ch-1",
    "title": "Українська мова та читання 3 клас (Пономарьова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Пономарьова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Пономарьова 2025 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 27055116,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-355",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-savchenko-2020-ch-2",
    "urlSlug": "savchenko-2020-ch-2",
    "title": "Українська мова та читання 3 клас (Савченко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Савченко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Савченко 2020 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 5584486,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-356",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-savchenko-2025-ch-2",
    "urlSlug": "savchenko-2025-ch-2",
    "title": "Українська мова та читання 3 клас (Савченко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Савченко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова та читання 3 клас Савченко 2025 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 27105695,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-357",
    "slug": "frantsuzka-mova-3-klas-uraieva-2020",
    "urlSlug": "uraieva-2020",
    "title": "Французька мова 3 клас (Ураєва, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 3 класу (Ураєва, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 3 клас Ураєва 2020 в pdf форматі.pdf",
    "fileSizeBytes": 9429767,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-358",
    "slug": "frantsuzka-mova-3-klas-uraieva-2025",
    "urlSlug": "uraieva-2025",
    "title": "Французька мова 3 клас (Ураєва, 2025)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2025,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 3 класу (Ураєва, 2025). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 3 клас Ураєва 2025 в pdf форматі.pdf",
    "fileSizeBytes": 22465833,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-359",
    "slug": "ya-doslidzhuiu-svit-3-klas-bibik-2020-chastyna-1",
    "urlSlug": "bibik-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Бібік, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Бібік, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Бібік 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 12738082,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-360",
    "slug": "ya-doslidzhuiu-svit-3-klas-bibik-2025-chastyna-1",
    "urlSlug": "bibik-2025-chastyna-1",
    "title": "Я досліджую світ 3 клас (Бібік, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Бібік, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Бібік 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 28725742,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-361",
    "slug": "ya-doslidzhuiu-svit-3-klas-vorontsova-2020-chastyna-1",
    "urlSlug": "vorontsova-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Воронцова, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Воронцова, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Воронцова 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 6718285,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-362",
    "slug": "ya-doslidzhuiu-svit-3-klas-vorontsova-2020-chastyna-2",
    "urlSlug": "vorontsova-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Воронцова, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Воронцова, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Воронцова 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 7214165,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-363",
    "slug": "ya-doslidzhuiu-svit-3-klas-vorontsova-2025-chastyna-1",
    "urlSlug": "vorontsova-2025-chastyna-1",
    "title": "Я досліджую світ 3 клас (Воронцова, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Воронцова, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Воронцова 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 55185505,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-364",
    "slug": "ya-doslidzhuiu-svit-3-klas-vorontsova-2025-chastyna-2",
    "urlSlug": "vorontsova-2025-chastyna-2",
    "title": "Я досліджую світ 3 клас (Воронцова, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Воронцова, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Воронцова 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 95524354,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-365",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2020-chastyna-1",
    "urlSlug": "hilberh-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Гільберг, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Гільберг 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 27736563,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-366",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2020-chastyna-2",
    "urlSlug": "hilberh-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Гільберг, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Гільберг 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 23512185,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-367",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2025-chastyna-1",
    "urlSlug": "hilberh-2025-chastyna-1",
    "title": "Я досліджую світ 3 клас (Гільберг, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Гільберг 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 68213859,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-368",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2025-chastyna-2",
    "urlSlug": "hilberh-2025-chastyna-2",
    "title": "Я досліджую світ 3 клас (Гільберг, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Гільберг 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 49090093,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-369",
    "slug": "ya-doslidzhuiu-svit-3-klas-hrushchynska-2020-chastyna-1",
    "urlSlug": "hrushchynska-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Грущинська, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Грущинська, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Грущинська 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 11788981,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-370",
    "slug": "ya-doslidzhuiu-svit-3-klas-hrushchynska-2025-chastyna-1",
    "urlSlug": "hrushchynska-2025-chastyna-1",
    "title": "Я досліджую світ 3 клас (Грущинська, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Грущинська"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Грущинська, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Грущинська 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 38059531,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-371",
    "slug": "ya-doslidzhuiu-svit-3-klas-ishchenko-2020-chastyna-1",
    "urlSlug": "ishchenko-2020-chastyna-1",
    "title": "Я досліджую світ 3 клас (Іщенко, 2020, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2020,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Іщенко, 2020, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Іщенко 2020 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 7257366,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-372",
    "slug": "ya-doslidzhuiu-svit-3-klas-ishchenko-2020-chastyna-2",
    "urlSlug": "ishchenko-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Іщенко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Іщенко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Іщенко 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 7872891,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-373",
    "slug": "ya-doslidzhuiu-svit-3-klas-ishchenko-2025-chastyna-1",
    "urlSlug": "ishchenko-2025-chastyna-1",
    "title": "Я досліджую світ 3 клас (Іщенко, 2025, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Іщенко, 2025, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Іщенко 2025 частина 1 в pdf форматі.pdf",
    "fileSizeBytes": 38754764,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-374",
    "slug": "ya-doslidzhuiu-svit-3-klas-ishchenko-2025-chastyna-2",
    "urlSlug": "ishchenko-2025-chastyna-2",
    "title": "Я досліджую світ 3 клас (Іщенко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Іщенко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Іщенко 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 19053663,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-375",
    "slug": "ya-doslidzhuiu-svit-3-klas-korniienko-2020-chastyna-2",
    "urlSlug": "korniienko-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Корнієнко, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Корнієнко, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Корнієнко 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 12263000,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-376",
    "slug": "ya-doslidzhuiu-svit-3-klas-korniienko-2025-chastyna-2",
    "urlSlug": "korniienko-2025-chastyna-2",
    "title": "Я досліджую світ 3 клас (Корнієнко, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Корнієнко, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Корнієнко 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 24091912,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-377",
    "slug": "ya-doslidzhuiu-svit-3-klas-morze-2020-chastyna-2",
    "urlSlug": "morze-2020-chastyna-2",
    "title": "Я досліджую світ 3 клас (Морзе, 2020, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2020,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Морзе, 2020, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Морзе 2020 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 9901510,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-378",
    "slug": "ya-doslidzhuiu-svit-3-klas-morze-2025-chastyna-2",
    "urlSlug": "morze-2025-chastyna-2",
    "title": "Я досліджую світ 3 клас (Морзе, 2025, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2025,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Морзе, 2025, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Я досліджую світ 3 клас Морзе 2025 частина 2 в pdf форматі.pdf",
    "fileSizeBytes": 34989151,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-379",
    "slug": "ukrainska-mova-ta-chytannia-3-klas-ishchenko-2023-ch-1-ch-2",
    "urlSlug": "ishchenko-2023-ch-1-ch-2",
    "title": "Українська мова та читання 3 клас (Іщенко, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Іщенко"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 3 класу (Іщенко, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Українська мова та читання 3 клас Іщенко ч.1_part2.pdf",
    "fileSizeBytes": 59926396,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-380",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2023-ch-1-ch-2",
    "urlSlug": "hilberh-2023-ch-1-ch-2",
    "title": "Я досліджую світ 3 клас (Гільберг, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 3 клас Гільберг ч.1_part2.pdf",
    "fileSizeBytes": 68502999,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-3-381",
    "slug": "ya-doslidzhuiu-svit-3-klas-hilberh-2023-ch-2-ch-2",
    "urlSlug": "hilberh-2023-ch-2-ch-2",
    "title": "Я досліджую світ 3 клас (Гільберг, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      3
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 3 класу (Гільберг, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 3 клас Гільберг ч.2_part2.pdf",
    "fileSizeBytes": 75437041,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-382",
    "slug": "dyzain-i-tekhnolohii-4-klas-ahieieva-2023-ch-2",
    "urlSlug": "ahieieva-2023-ch-2",
    "title": "Дизайн і технології 4 клас (Агєєва, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Дизайн і технології",
    "subjectSlug": "dyzain-i-tekhnolohii",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Агєєва"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Дизайн і технології» для 4 класу (Агєєва, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Дизайн і технології 4 клас Агєєва_part2.pdf",
    "fileSizeBytes": 27132956,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-383",
    "slug": "anhliiska-mova-4-klas-karpiuk-2026-z-vsho",
    "urlSlug": "karpiuk-2026-z-vsho",
    "title": "Англійська мова 4 клас (Карпюк, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Англійська мова» для 4 класу (Карпюк, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 4 клас Карпюк 2026 з ВШО.pdf",
    "fileSizeBytes": 55757936,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-384",
    "slug": "anhliiska-mova-4-klas-karpiuk-2026",
    "urlSlug": "karpiuk-2026",
    "title": "Англійська мова 4 клас (Карпюк, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 4 класу (Карпюк, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 4 клас Карпюк 2026.pdf",
    "fileSizeBytes": 55757936,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-385",
    "slug": "anhliiska-mova-4-klas-mitchell-2026",
    "urlSlug": "mitchell-2026",
    "title": "Англійська мова 4 клас (Мітчелл, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Мітчелл"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 4 класу (Мітчелл, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 4 клас Мітчелл 2026.pdf",
    "fileSizeBytes": 31849455,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-386",
    "slug": "dyzain-i-tekhnolohii-4-klas-ahieieva-2026",
    "urlSlug": "ahieieva-2026",
    "title": "Дизайн і технології 4 клас (Агєєва, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Дизайн і технології",
    "subjectSlug": "dyzain-i-tekhnolohii",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Агєєва"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Дизайн і технології» для 4 класу (Агєєва, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Дизайн і технології 4 клас Агєєва 2026.pdf",
    "fileSizeBytes": 27132956,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-387",
    "slug": "dyzain-i-tekhnolohii-4-klas-vorontsova-2026-z-vsho",
    "urlSlug": "vorontsova-2026-z-vsho",
    "title": "Дизайн і технології 4 клас (Воронцова, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Дизайн і технології",
    "subjectSlug": "dyzain-i-tekhnolohii",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Дизайн і технології» для 4 класу (Воронцова, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Дизайн і технології 4 клас Воронцова 2026 з ВШО.pdf",
    "fileSizeBytes": 72700287,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-388",
    "slug": "informatyka-4-klas-korniienko-2021-v-pdf-formati",
    "urlSlug": "korniienko-2021-v-pdf-formati",
    "title": "Інформатика 4 клас (Корнієнко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 4 класу (Корнієнко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 4 клас Корнієнко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 32100244,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-389",
    "slug": "informatyka-4-klas-korniienko-2026",
    "urlSlug": "korniienko-2026",
    "title": "Інформатика 4 клас (Корнієнко, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 4 класу (Корнієнко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 4 клас Корнієнко 2026.pdf",
    "fileSizeBytes": 26150304,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-390",
    "slug": "informatyka-4-klas-morze-2026-z-vsho",
    "urlSlug": "morze-2026-z-vsho",
    "title": "Інформатика 4 клас (Морзе, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Інформатика» для 4 класу (Морзе, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 4 клас Морзе 2026 з ВШО.pdf",
    "fileSizeBytes": 23894668,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-391",
    "slug": "informatyka-4-klas-morze-2026",
    "urlSlug": "morze-2026",
    "title": "Інформатика 4 клас (Морзе, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 4 класу (Морзе, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 4 клас Морзе 2026.pdf",
    "fileSizeBytes": 23894668,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-392",
    "slug": "literaturne-chytannia-4-klas-savchenko-2026-ch-1-z-vsho",
    "urlSlug": "savchenko-2026-ch-1-z-vsho",
    "title": "Літературне читання 4 клас (Савченко, 2026, ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Літературне читання",
    "subjectSlug": "literaturne-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2026,
    "part": "ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Літературне читання» для 4 класу (Савченко, 2026, ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Літературне читання 4 клас Савченко 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 15921332,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-393",
    "slug": "literaturne-chytannia-4-klas-savchenko-2026-ch-1",
    "urlSlug": "savchenko-2026-ch-1",
    "title": "Літературне читання 4 клас (Савченко, 2026, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Літературне читання",
    "subjectSlug": "literaturne-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2026,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Літературне читання» для 4 класу (Савченко, 2026, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Літературне читання 4 клас Савченко 2026 ч.1.pdf",
    "fileSizeBytes": 14690529,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-394",
    "slug": "literaturne-chytannia-4-klas-savchenko-2026-ch-2-z-vsho",
    "urlSlug": "savchenko-2026-ch-2-z-vsho",
    "title": "Літературне читання 4 клас (Савченко, 2026, ч.2 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Літературне читання",
    "subjectSlug": "literaturne-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2026,
    "part": "ч.2 з ВШО",
    "description": "Офіційний шкільний підручник «Літературне читання» для 4 класу (Савченко, 2026, ч.2 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Літературне читання 4 клас Савченко 2026 ч.2 з ВШО.pdf",
    "fileSizeBytes": 15819733,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-395",
    "slug": "literaturne-chytannia-4-klas-savchenko-2026-ch-2",
    "urlSlug": "savchenko-2026-ch-2",
    "title": "Літературне читання 4 клас (Савченко, 2026, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Літературне читання",
    "subjectSlug": "literaturne-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Савченко"
    ],
    "year": 2026,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Літературне читання» для 4 класу (Савченко, 2026, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Літературне читання 4 клас Савченко 2026 ч.2.pdf",
    "fileSizeBytes": 14621228,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-396",
    "slug": "matematyka-4-klas-lystopad-2021-ch-1",
    "urlSlug": "lystopad-2021-ch-1",
    "title": "Математика 4 клас (Листопад, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 4656702,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-397",
    "slug": "matematyka-4-klas-lystopad-2021-ch-2",
    "urlSlug": "lystopad-2021-ch-2",
    "title": "Математика 4 клас (Листопад, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 3577394,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-398",
    "slug": "matematyka-4-klas-lystopad-2023-ch-1-2026-ch-1-z-vsho",
    "urlSlug": "lystopad-2023-ch-1-2026-ch-1-z-vsho",
    "title": "Математика 4 клас (Листопад, 2023, ч.1 2026 ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2023, ч.1 2026 ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад ч.1 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 14031905,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-399",
    "slug": "matematyka-4-klas-lystopad-2023-ch-1-2026-ch-1",
    "urlSlug": "lystopad-2023-ch-1-2026-ch-1",
    "title": "Математика 4 клас (Листопад, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 31418536,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-400",
    "slug": "matematyka-4-klas-lystopad-2023-ch-2-2026-ch-2-z-vsho",
    "urlSlug": "lystopad-2023-ch-2-2026-ch-2-z-vsho",
    "title": "Математика 4 клас (Листопад, 2023, ч.2 2026 ч.2 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2 з ВШО",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2023, ч.2 2026 ч.2 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад ч.2 2026 ч.2 з ВШО.pdf",
    "fileSizeBytes": 12610097,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-401",
    "slug": "matematyka-4-klas-lystopad-2023-ch-2-2026-ch-2",
    "urlSlug": "lystopad-2023-ch-2-2026-ch-2",
    "title": "Математика 4 клас (Листопад, 2023, ч.2 2026 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Листопад"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Листопад, 2023, ч.2 2026 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Листопад ч.2 2026 ч.2.pdf",
    "fileSizeBytes": 41427882,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-402",
    "slug": "matematyka-4-klas-skvortsova-2021-ch-1",
    "urlSlug": "skvortsova-2021-ch-1",
    "title": "Математика 4 клас (Скворцова, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Скворцова 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 8429942,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-403",
    "slug": "matematyka-4-klas-skvortsova-2021-ch-2",
    "urlSlug": "skvortsova-2021-ch-2",
    "title": "Математика 4 клас (Скворцова, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Скворцова 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 8739218,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-404",
    "slug": "matematyka-4-klas-skvortsova-2023-ch-1-2026-ch-1",
    "urlSlug": "skvortsova-2023-ch-1-2026-ch-1",
    "title": "Математика 4 клас (Скворцова, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Скворцова ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 24746324,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-405",
    "slug": "matematyka-4-klas-skvortsova-2023-ch-2-2026-ch-2",
    "urlSlug": "skvortsova-2023-ch-2-2026-ch-2",
    "title": "Математика 4 клас (Скворцова, 2023, ч.2 2026 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2023, ч.2 2026 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 4 клас Скворцова ч.2 2026 ч.2.pdf",
    "fileSizeBytes": 25782570,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-406",
    "slug": "mystetstvo-4-klas-kalinichenko-2021-v-pdf-formati",
    "urlSlug": "kalinichenko-2021-v-pdf-formati",
    "title": "Мистецтво 4 клас (Калініченко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Калініченко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Калініченко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7371676,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-407",
    "slug": "mystetstvo-4-klas-kalinichenko-2026-z-vsho",
    "urlSlug": "kalinichenko-2026-z-vsho",
    "title": "Мистецтво 4 клас (Калініченко, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Калініченко, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Калініченко 2026 з ВШО.pdf",
    "fileSizeBytes": 15963642,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-408",
    "slug": "mystetstvo-4-klas-kalinichenko-2026",
    "urlSlug": "kalinichenko-2026",
    "title": "Мистецтво 4 клас (Калініченко, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Калініченко"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Калініченко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Калініченко 2026.pdf",
    "fileSizeBytes": 15963642,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-409",
    "slug": "mystetstvo-4-klas-masol-2021-v-pdf-formati",
    "urlSlug": "masol-2021-v-pdf-formati",
    "title": "Мистецтво 4 клас (Масол, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Масол, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Масол 2021 в pdf форматі.pdf",
    "fileSizeBytes": 68498492,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-410",
    "slug": "mystetstvo-4-klas-masol-2026-z-vsho",
    "urlSlug": "masol-2026-z-vsho",
    "title": "Мистецтво 4 клас (Масол, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Масол, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Масол 2026 з ВШО.pdf",
    "fileSizeBytes": 19012906,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-411",
    "slug": "mystetstvo-4-klas-masol-2026",
    "urlSlug": "masol-2026",
    "title": "Мистецтво 4 клас (Масол, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 4 класу (Масол, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 4 клас Масол 2026.pdf",
    "fileSizeBytes": 19012906,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-412",
    "slug": "nimetska-mova-4-klas-sotnykova-2021-v-pdf-formati",
    "urlSlug": "sotnykova-2021-v-pdf-formati",
    "title": "Німецька мова 4 клас (Сотникова, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Німецька мова» для 4 класу (Сотникова, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 4 клас Сотникова 2021 в pdf форматі.pdf",
    "fileSizeBytes": 13176992,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-413",
    "slug": "nimetska-mova-4-klas-sotnykova-2026",
    "urlSlug": "sotnykova-2026",
    "title": "Німецька мова 4 клас (Сотникова, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Німецька мова» для 4 класу (Сотникова, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 4 клас Сотникова 2026.pdf",
    "fileSizeBytes": 20920802,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-414",
    "slug": "ukrainska-mova-4-klas-ponomarova-2026-ch-1-z-vsho",
    "urlSlug": "ponomarova-2026-ch-1-z-vsho",
    "title": "Українська мова 4 клас (Пономарьова, 2026, ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2026,
    "part": "ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Українська мова» для 4 класу (Пономарьова, 2026, ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 4 клас Пономарьова 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 19702087,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-415",
    "slug": "ukrainska-mova-4-klas-ponomarova-2026-ch-1",
    "urlSlug": "ponomarova-2026-ch-1",
    "title": "Українська мова 4 клас (Пономарьова, 2026, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2026,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова» для 4 класу (Пономарьова, 2026, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 4 клас Пономарьова 2026 ч.1.pdf",
    "fileSizeBytes": 19702087,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-416",
    "slug": "ukrainska-mova-4-klas-ponomarova-2026-ch-2-z-vsho",
    "urlSlug": "ponomarova-2026-ch-2-z-vsho",
    "title": "Українська мова 4 клас (Пономарьова, 2026, ч.2 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2026,
    "part": "ч.2 з ВШО",
    "description": "Офіційний шкільний підручник «Українська мова» для 4 класу (Пономарьова, 2026, ч.2 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 4 клас Пономарьова 2026 ч.2 з ВШО.pdf",
    "fileSizeBytes": 20810630,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-417",
    "slug": "ukrainska-mova-4-klas-ponomarova-2026-ch-2",
    "urlSlug": "ponomarova-2026-ch-2",
    "title": "Українська мова 4 клас (Пономарьова, 2026, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2026,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 4 класу (Пономарьова, 2026, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 4 клас Пономарьова 2026 ч.2.pdf",
    "fileSizeBytes": 20810630,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-418",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-bolshakova-2021-ch-1",
    "urlSlug": "bolshakova-2021-ch-1",
    "title": "Українська мова та читання 4 клас (Большакова, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Большакова, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Большакова 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 6659581,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-419",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-bolshakova-2021-ch-2",
    "urlSlug": "bolshakova-2021-ch-2",
    "title": "Українська мова та читання 4 клас (Большакова, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Большакова, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Большакова 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 4873252,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-420",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-bolshakova-2023-ch-1-2026-ch-1",
    "urlSlug": "bolshakova-2023-ch-1-2026-ch-1",
    "title": "Українська мова та читання 4 клас (Большакова, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Большакова, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Большакова ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 18775754,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-421",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-bolshakova-2023-ch-2-2026-ch-2",
    "urlSlug": "bolshakova-2023-ch-2-2026-ch-2",
    "title": "Українська мова та читання 4 клас (Большакова, 2023, ч.2 2026 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Большакова"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Большакова, 2023, ч.2 2026 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Большакова ч.2 2026 ч.2.pdf",
    "fileSizeBytes": 15992580,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-422",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-vashulenko-2021-ch-1",
    "urlSlug": "vashulenko-2021-ch-1",
    "title": "Українська мова та читання 4 клас (Вашуленко, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Вашуленко, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Вашуленко 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 18013846,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-423",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-vashulenko-2021-ch-2",
    "urlSlug": "vashulenko-2021-ch-2",
    "title": "Українська мова та читання 4 клас (Вашуленко, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Вашуленко, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Вашуленко 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 9634728,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-424",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-vashulenko-2023-ch-1-2026-ch-1-z-vsho",
    "urlSlug": "vashulenko-2023-ch-1-2026-ch-1-z-vsho",
    "title": "Українська мова та читання 4 клас (Вашуленко, 2023, ч.1 2026 ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Вашуленко, 2023, ч.1 2026 ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Вашуленко ч.1 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 6477953,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-425",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-vashulenko-2023-ch-1-2026-ch-1",
    "urlSlug": "vashulenko-2023-ch-1-2026-ch-1",
    "title": "Українська мова та читання 4 клас (Вашуленко, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Вашуленко, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Вашуленко ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 6477953,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-426",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-vashulenko-2023-ch-2-2026-ch-2",
    "urlSlug": "vashulenko-2023-ch-2-2026-ch-2",
    "title": "Українська мова та читання 4 клас (Вашуленко, 2023, ч.2 2026 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Вашуленко"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Вашуленко, 2023, ч.2 2026 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Вашуленко ч.2 2026 ч.2.pdf",
    "fileSizeBytes": 13891204,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-427",
    "slug": "ukrainska-mova-ta-chytannia-4-klas-ponomarova-2021-ch-1",
    "urlSlug": "ponomarova-2021-ch-1",
    "title": "Українська мова та читання 4 клас (Пономарьова, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова та читання",
    "subjectSlug": "ukrainska-mova-ta-chytannia",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Пономарьова"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Українська мова та читання» для 4 класу (Пономарьова, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова та читання 4 клас Пономарьова 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 6564487,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-428",
    "slug": "frantsuzka-mova-4-klas-uraieva-2021-v-pdf-formati",
    "urlSlug": "uraieva-2021-v-pdf-formati",
    "title": "Французька мова 4 клас (Ураєва, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Французька мова» для 4 класу (Ураєва, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 4 клас Ураєва 2021 в pdf форматі.pdf",
    "fileSizeBytes": 6860208,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-429",
    "slug": "frantsuzka-mova-4-klas-uraieva-2026",
    "urlSlug": "uraieva-2026",
    "title": "Французька мова 4 клас (Ураєва, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 4 класу (Ураєва, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 4 клас Ураєва 2026.pdf",
    "fileSizeBytes": 10169151,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-430",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2021-ch-1",
    "urlSlug": "bibik-2021-ch-1",
    "title": "Я досліджую світ 4 клас (Бібік, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Бібік 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 10552420,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-431",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2021-ch-2",
    "urlSlug": "bibik-2021-ch-2",
    "title": "Я досліджую світ 4 клас (Бібік, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Бібік 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 19341274,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-432",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2023-ch-1-2026-ch-1",
    "urlSlug": "bibik-2023-ch-1-2026-ch-1",
    "title": "Я досліджую світ 4 клас (Бібік, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Бібік ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 78726189,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-433",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2023-ch-2-2026-ch-2",
    "urlSlug": "bibik-2023-ch-2-2026-ch-2",
    "title": "Я досліджую світ 4 клас (Бібік, 2023, ч.2 2026 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "ч.2 2026 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2023, ч.2 2026 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Бібік ч.2 2026 ч.2.pdf",
    "fileSizeBytes": 28471798,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-434",
    "slug": "ya-doslidzhuiu-svit-4-klas-voloshchenko-2021-ch-1",
    "urlSlug": "voloshchenko-2021-ch-1",
    "title": "Я досліджую світ 4 клас (Волощенко, 2021, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2021,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Волощенко, 2021, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Волощенко 2021 ч.1 в pdf форматі.pdf",
    "fileSizeBytes": 13783813,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-435",
    "slug": "ya-doslidzhuiu-svit-4-klas-voloshchenko-2021-ch-2",
    "urlSlug": "voloshchenko-2021-ch-2",
    "title": "Я досліджую світ 4 клас (Волощенко, 2021, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2021,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Волощенко, 2021, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Волощенко 2021 ч.2 в pdf форматі.pdf",
    "fileSizeBytes": 18237547,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-436",
    "slug": "ya-doslidzhuiu-svit-4-klas-voloshchenko-2023-ch-1-2026-ch-1-z-vsho",
    "urlSlug": "voloshchenko-2023-ch-1-2026-ch-1-z-vsho",
    "title": "Я досліджую світ 4 клас (Волощенко, 2023, ч.1 2026 ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Волощенко, 2023, ч.1 2026 ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Волощенко ч.1 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 14464347,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-437",
    "slug": "ya-doslidzhuiu-svit-4-klas-voloshchenko-2023-ch-1-2026-ch-1",
    "urlSlug": "voloshchenko-2023-ch-1-2026-ch-1",
    "title": "Я досліджую світ 4 клас (Волощенко, 2023, ч.1 2026 ч.1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Волощенко"
    ],
    "year": 2023,
    "part": "ч.1 2026 ч.1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Волощенко, 2023, ч.1 2026 ч.1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Волощенко ч.1 2026 ч.1.pdf",
    "fileSizeBytes": 35455878,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-438",
    "slug": "ya-doslidzhuiu-svit-4-klas-hilberh-2021-v-pdf-formati",
    "urlSlug": "hilberh-2021-v-pdf-formati",
    "title": "Я досліджую світ 4 клас (Гільберг, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Гільберг, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Гільберг 2021 в pdf форматі.pdf",
    "fileSizeBytes": 17862447,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-439",
    "slug": "ya-doslidzhuiu-svit-4-klas-hilberh-2026-ch-1-z-vsho",
    "urlSlug": "hilberh-2026-ch-1-z-vsho",
    "title": "Я досліджую світ 4 клас (Гільберг, 2026, ч.1 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2026,
    "part": "ч.1 з ВШО",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Гільберг, 2026, ч.1 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Гільберг 2026 ч.1 з ВШО.pdf",
    "fileSizeBytes": 18176348,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-440",
    "slug": "ya-doslidzhuiu-svit-4-klas-hilberh-2026-ch-1",
    "urlSlug": "hilberh-2026-ch-1",
    "title": "Я досліджую світ 4 клас (Гільберг, 2026, Частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2026,
    "part": "Частина 1",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Гільберг, 2026, Частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Гільберг 2026 ч.1.pdf",
    "fileSizeBytes": 18176348,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-441",
    "slug": "ya-doslidzhuiu-svit-4-klas-hilberh-2026-ch-2-z-vsho",
    "urlSlug": "hilberh-2026-ch-2-z-vsho",
    "title": "Я досліджую світ 4 клас (Гільберг, 2026, ч.2 з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2026,
    "part": "ч.2 з ВШО",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Гільберг, 2026, ч.2 з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Гільберг 2026 ч.2 з ВШО.pdf",
    "fileSizeBytes": 13311503,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-442",
    "slug": "ya-doslidzhuiu-svit-4-klas-hilberh-2026-ch-2",
    "urlSlug": "hilberh-2026-ch-2",
    "title": "Я досліджую світ 4 клас (Гільберг, 2026, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2026,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Гільберг, 2026, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Я досліджую світ 4 клас Гільберг 2026 ч.2.pdf",
    "fileSizeBytes": 13311503,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-443",
    "slug": "informatyka-4-klas-korniienko-2023-ch-2",
    "urlSlug": "korniienko-2023-ch-2",
    "title": "Інформатика 4 клас (Корнієнко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Корнієнко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Інформатика» для 4 класу (Корнієнко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Інформатика 4 клас Корнієнко_part2.pdf",
    "fileSizeBytes": 21915623,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-444",
    "slug": "matematyka-4-klas-skvortsova-2023-ch-1-ch-2",
    "urlSlug": "skvortsova-2023-ch-1-ch-2",
    "title": "Математика 4 клас (Скворцова, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Математика 4 клас Скворцова ч.1_part2.pdf",
    "fileSizeBytes": 24746324,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-445",
    "slug": "matematyka-4-klas-skvortsova-2023-ch-2-ch-2",
    "urlSlug": "skvortsova-2023-ch-2-ch-2",
    "title": "Математика 4 клас (Скворцова, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Скворцова"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Математика» для 4 класу (Скворцова, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Математика 4 клас Скворцова ч.2_part2.pdf",
    "fileSizeBytes": 25782570,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-446",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2023-ch-1-ch-2",
    "urlSlug": "bibik-2023-ch-1-ch-2-2",
    "title": "Я досліджую світ 4 клас (Бібік, 2023, ч.1 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "ч.1 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2023, ч.1 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 4 клас Бібік ч.1_part2.pdf",
    "fileSizeBytes": 78726189,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-4-447",
    "slug": "ya-doslidzhuiu-svit-4-klas-bibik-2023-ch-2-ch-2",
    "urlSlug": "bibik-2023-ch-2-ch-2",
    "title": "Я досліджую світ 4 клас (Бібік, 2023, ч.2 ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Я досліджую світ",
    "subjectSlug": "ya-doslidzhuiu-svit",
    "gradeNumbers": [
      4
    ],
    "authorNames": [
      "Бібік"
    ],
    "year": 2023,
    "part": "ч.2 ч.2",
    "description": "Офіційний шкільний підручник «Я досліджую світ» для 4 класу (Бібік, 2023, ч.2 ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Я досліджую світ 4 клас Бібік ч.2_part2.pdf",
    "fileSizeBytes": 28471798,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-448",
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
    "id": "book-5-449",
    "slug": "zarubizhna-literatura-5-klas-nikolenko-2018-v-pdf-formati",
    "urlSlug": "nikolenko-2018-v-pdf-formati",
    "title": "Зарубіжна література 5 клас (Ніколенко, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 5 класу (Ніколенко, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 5 клас Ніколенко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 12577831,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-450",
    "slug": "informatyka-5-klas-ryvkind-2018-v-pdf-formati",
    "urlSlug": "ryvkind-2018-v-pdf-formati",
    "title": "Інформатика 5 клас (Ривкінд, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 5 класу (Ривкінд, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 5 клас Ривкінд 2018 в pdf форматі.pdf",
    "fileSizeBytes": 31790742,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-451",
    "slug": "matematyka-5-klas-ister-2018-v-pdf-formati",
    "urlSlug": "ister-2018-v-pdf-formati",
    "title": "Математика 5 клас (Істер, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Математика» для 5 класу (Істер, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 5 клас Істер 2018 в pdf форматі.pdf",
    "fileSizeBytes": 8166549,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-452",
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
    "id": "book-5-453",
    "slug": "nimetska-mova-5-klas-sotnykova-2018-1-y-rik",
    "urlSlug": "sotnykova-2018-1-y-rik",
    "title": "Німецька мова 5 клас (Сотникова, 2018, 1-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2018,
    "part": "1-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 5 класу (Сотникова, 2018, 1-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 5 клас Сотникова 2018 1-й рік в pdf форматі.pdf",
    "fileSizeBytes": 6234468,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-454",
    "slug": "ukrainska-literatura-5-klas-avramenko-2018-v-pdf-formati",
    "urlSlug": "avramenko-2018-v-pdf-formati",
    "title": "Українська література 5 клас (Авраменко, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 5 класу (Авраменко, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 5 клас Авраменко 2018 в pdf форматі.pdf",
    "fileSizeBytes": 8137355,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-455",
    "slug": "ukrainska-mova-5-klas-zabolotnyi-2018-v-pdf-formati",
    "urlSlug": "zabolotnyi-2018-v-pdf-formati",
    "title": "Українська мова 5 клас (Заболотний, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 5 класу (Заболотний, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 5 клас Заболотний 2018 в pdf форматі.pdf",
    "fileSizeBytes": 6795017,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-456",
    "slug": "frantsuzka-mova-5-klas-chumak-2018-v-pdf-formati",
    "urlSlug": "chumak-2018-v-pdf-formati",
    "title": "Французька мова 5 клас (Чумак, 2018, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2018,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Французька мова» для 5 класу (Чумак, 2018, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 5 клас Чумак 2018 в pdf форматі.pdf",
    "fileSizeBytes": 5926410,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-457",
    "slug": "zarubizhna-literatura-5-klas-nikolenko-2023-ch-2",
    "urlSlug": "nikolenko-2023-ch-2",
    "title": "Зарубіжна література 5 клас (Ніколенко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 5 класу (Ніколенко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Зарубіжна література 5 клас Ніколенко_part2.pdf",
    "fileSizeBytes": 7048385,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-458",
    "slug": "matematyka-5-klas-ister-2023",
    "urlSlug": "ister-2023",
    "title": "Математика 5 клас (Істер, 2023)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": null,
    "description": "Офіційний шкільний підручник «Математика» для 5 класу (Істер, 2023). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Підручник Математика 5 клас Істер.pdf",
    "fileSizeBytes": 44934773,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-459",
    "slug": "piznaiemo-pryrodu-5-klas-bida-2023-ch-2",
    "urlSlug": "bida-2023-ch-2",
    "title": "Пізнаємо природу 5 клас (Біда, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Пізнаємо природу",
    "subjectSlug": "piznaiemo-pryrodu",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Біда"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Пізнаємо природу» для 5 класу (Біда, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Пізнаємо природу 5 клас Біда_part2.pdf",
    "fileSizeBytes": 107258083,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-5-460",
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
    "id": "book-5-461",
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
    "id": "book-5-462",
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
    "id": "book-5-463",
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
    "id": "book-5-464",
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
    "id": "book-5-465",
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
    "id": "book-5-466",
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
    "id": "book-5-467",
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
    "id": "book-5-468",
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
    "id": "book-5-469",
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
    "id": "book-5-470",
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
    "id": "book-5-471",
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
    "id": "book-5-472",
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
    "id": "book-5-473",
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
    "id": "book-5-474",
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
    "id": "book-5-475",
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
    "id": "book-5-476",
    "slug": "tekhnolohii-5-klas-khodzytska-2023-ch-2",
    "urlSlug": "khodzytska-2023-ch-2",
    "title": "Технології 5 клас (Ходзицька, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      5
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Технології» для 5 класу (Ходзицька, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Технології 5 клас Ходзицька_part2.pdf",
    "fileSizeBytes": 41611627,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-477",
    "slug": "anhliiska-mova-6-klas-kosta-2023-v-pdf-formati",
    "urlSlug": "kosta-2023-v-pdf-formati",
    "title": "Англійська мова 6 клас (Коста, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Англійська мова» для 6 класу (Коста, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 6 клас Коста 2023 в pdf форматі.pdf",
    "fileSizeBytes": 49376239,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-478",
    "slug": "heohrafiia-6-klas-hilberh-2023-v-pdf-formati",
    "urlSlug": "hilberh-2023-v-pdf-formati",
    "title": "Географія 6 клас (Гільберг, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 6 класу (Гільберг, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 6 клас Гільберг 2023 в pdf форматі.pdf",
    "fileSizeBytes": 33144707,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-479",
    "slug": "hromadianska-osvita-6-klas-pometun-2026-v-pdf-formati",
    "urlSlug": "pometun-2026-v-pdf-formati",
    "title": "Громадянська освіта 6 клас (Пометун, 2026, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 6 класу (Пометун, 2026, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 6 клас Пометун 2026 в pdf форматі.pdf",
    "fileSizeBytes": 49172809,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-480",
    "slug": "zarubizhna-literatura-6-klas-nikolenko-2020-v-pdf-formati",
    "urlSlug": "nikolenko-2020-v-pdf-formati",
    "title": "Зарубіжна література 6 клас (Ніколенко, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 6 класу (Ніколенко, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 6 клас Ніколенко 2020 в pdf форматі.pdf",
    "fileSizeBytes": 17062738,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-481",
    "slug": "zarubizhna-literatura-6-klas-nikolenko-2023-v-pdf-formati",
    "urlSlug": "nikolenko-2023-v-pdf-formati",
    "title": "Зарубіжна література 6 клас (Ніколенко, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 6 класу (Ніколенко, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 6 клас Ніколенко 2023 в pdf форматі.pdf",
    "fileSizeBytes": 9012560,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-482",
    "slug": "zdorovia-bezpeka-ta-dobrobut-6-klas-vorontsova-2023-v-pdf-formati",
    "urlSlug": "vorontsova-2023-v-pdf-formati",
    "title": "Здоров'я, безпека та добробут 6 клас (Воронцова, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 6 класу (Воронцова, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров'я, безпека та добробут 6 клас Воронцова 2023 в pdf форматі.pdf",
    "fileSizeBytes": 66359905,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-483",
    "slug": "informatyka-6-klas-ryvkind-2019-v-pdf-formati",
    "urlSlug": "ryvkind-2019-v-pdf-formati",
    "title": "Інформатика 6 клас (Ривкінд, 2019, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2019,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 6 класу (Ривкінд, 2019, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 6 клас Ривкінд 2019 в pdf форматі.pdf",
    "fileSizeBytes": 19111251,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-484",
    "slug": "informatyka-6-klas-ryvkind-2023-v-pdf-formati",
    "urlSlug": "ryvkind-2023-v-pdf-formati",
    "title": "Інформатика 6 клас (Ривкінд, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 6 класу (Ривкінд, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 6 клас Ривкінд 2023 в pdf форматі.pdf",
    "fileSizeBytes": 107152439,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-485",
    "slug": "istoriia-ukrainy-vsesvitnia-istoriia-6-klas-shchupak-2023-v-pdf-formati",
    "urlSlug": "shchupak-2023-v-pdf-formati",
    "title": "Історія України. Всесвітня історія 6 клас (Щупак, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Історія України. Всесвітня історія» для 6 класу (Щупак, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України. Всесвітня історія 6 клас Щупак 2023 в pdf форматі.pdf",
    "fileSizeBytes": 100034851,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-486",
    "slug": "matematyka-6-klas-ister-2023-v-pdf-formati-chastyna-1",
    "urlSlug": "ister-2023-v-pdf-formati-chastyna-1",
    "title": "Математика 6 клас (Істер, 2023, в pdf форматі частина 1)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "в pdf форматі частина 1",
    "description": "Офіційний шкільний підручник «Математика» для 6 класу (Істер, 2023, в pdf форматі частина 1). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 6 клас Істер 2023 в pdf форматі частина 1.pdf",
    "fileSizeBytes": 93806765,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-487",
    "slug": "matematyka-6-klas-ister-2023-v-pdf-formati-chastyna-2",
    "urlSlug": "ister-2023-v-pdf-formati-chastyna-2",
    "title": "Математика 6 клас (Істер, 2023, в pdf форматі частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "в pdf форматі частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 6 класу (Істер, 2023, в pdf форматі частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Математика 6 клас Істер 2023 в pdf форматі частина 2.pdf",
    "fileSizeBytes": 86934293,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-488",
    "slug": "mystetstvo-6-klas-masol-2023-v-pdf-formati",
    "urlSlug": "masol-2023-v-pdf-formati",
    "title": "Мистецтво 6 клас (Масол, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 6 класу (Масол, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 6 клас Масол 2023 в pdf форматі.pdf",
    "fileSizeBytes": 15542046,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-489",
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
    "id": "book-6-490",
    "slug": "piznaiemo-pryrodu-6-klas-bida-2023-v-pdf-formati",
    "urlSlug": "bida-2023-v-pdf-formati",
    "title": "Пізнаємо природу 6 клас (Біда, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Пізнаємо природу» для 6 класу (Біда, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Пізнаємо природу 6 клас Біда 2023 в pdf форматі.pdf",
    "fileSizeBytes": 75540685,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-491",
    "slug": "tekhnolohii-6-klas-khodzytska-2023-v-pdf-formati",
    "urlSlug": "khodzytska-2023-v-pdf-formati",
    "title": "Технології 6 клас (Ходзицька, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Технології» для 6 класу (Ходзицька, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 6 клас Ходзицька 2023 в pdf форматі.pdf",
    "fileSizeBytes": 16602062,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-492",
    "slug": "ukrainska-literatura-6-klas-avramenko-2023-v-pdf-formati",
    "urlSlug": "avramenko-2023-v-pdf-formati",
    "title": "Українська література 6 клас (Авраменко, 2023, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 6 класу (Авраменко, 2023, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 6 клас Авраменко 2023 в pdf форматі.pdf",
    "fileSizeBytes": 15680212,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-493",
    "slug": "ukrainska-mova-6-klas-zabolotnyi-2020-v-pdf-formati",
    "urlSlug": "zabolotnyi-2020-v-pdf-formati",
    "title": "Українська мова 6 клас (Заболотний, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      6
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 6 класу (Заболотний, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 6 клас Заболотний 2020 в pdf форматі.pdf",
    "fileSizeBytes": 7568396,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-494",
    "slug": "nimetska-mova-6-klas-sotnykova-2023-2-y-rik-ch-2",
    "urlSlug": "sotnykova-2023-2-y-rik-ch-2",
    "title": "Німецька мова 6 клас (Сотникова, 2023, 2-й рік ч.2)",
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
    "part": "2-й рік ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 6 класу (Сотникова, 2023, 2-й рік ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 6 клас Сотникова 2-й рік_part2.pdf",
    "fileSizeBytes": 334357,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-6-495",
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
    "id": "book-6-496",
    "slug": "tekhnolohii-6-klas-khodzytska-2023-ch-2",
    "urlSlug": "khodzytska-2023-ch-2-2",
    "title": "Технології 6 клас (Ходзицька, 2023, Частина 2)",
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
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Технології» для 6 класу (Ходзицька, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Технології 6 клас Ходзицька_part2.pdf",
    "fileSizeBytes": 16314124,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-497",
    "slug": "alhebra-7-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2",
    "title": "Алгебра 7 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Алгебра» для 7 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Алгебра 7 клас Істер_part2.pdf",
    "fileSizeBytes": 17897112,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-498",
    "slug": "biolohiia-7-klas-balan-2023-ch-2",
    "urlSlug": "balan-2023-ch-2",
    "title": "Біологія 7 клас (Балан, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Балан"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Біологія» для 7 класу (Балан, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 7 клас Балан_part2.pdf",
    "fileSizeBytes": 18201637,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-499",
    "slug": "heohrafiia-7-klas-hilberh-2023-ch-2",
    "urlSlug": "hilberh-2023-ch-2",
    "title": "Географія 7 клас (Гільберг, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Географія» для 7 класу (Гільберг, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Географія 7 клас Гільберг_part2.pdf",
    "fileSizeBytes": 59534187,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-500",
    "slug": "heometriia-7-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2",
    "title": "Геометрія 7 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Геометрія» для 7 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Геометрія 7 клас Істер_part2.pdf",
    "fileSizeBytes": 17573068,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-501",
    "slug": "alhebra-7-klas-ister-2015-v-pdf-formati",
    "urlSlug": "ister-2015-v-pdf-formati",
    "title": "Алгебра 7 клас (Істер, 2015, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2015,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 7 класу (Істер, 2015, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 7 клас Істер 2015 в pdf форматі.pdf",
    "fileSizeBytes": 10393611,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-502",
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
    "id": "book-7-503",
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
    "id": "book-7-504",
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
    "id": "book-7-505",
    "slug": "vsesvitnia-istoriia-7-klas-shchupak-2020-v-pdf-formati",
    "urlSlug": "shchupak-2020-v-pdf-formati",
    "title": "Всесвітня історія 7 клас (Щупак, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 7 класу (Щупак, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 7 клас Щупак 2020 в pdf форматі.pdf",
    "fileSizeBytes": 30263200,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-506",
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
    "id": "book-7-507",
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
    "id": "book-7-508",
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
    "id": "book-7-509",
    "slug": "hromadianska-osvita-7-klas-pometun-2026-v-pdf-formati",
    "urlSlug": "pometun-2026-v-pdf-formati-2",
    "title": "Громадянська освіта 7 клас (Пометун, 2026, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 7 класу (Пометун, 2026, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 7 клас Пометун 2026 в pdf форматі.pdf",
    "fileSizeBytes": 67323750,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-510",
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
    "id": "book-7-511",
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
    "id": "book-7-512",
    "slug": "informatyka-7-klas-ryvkind-2024-v-pdf-formati",
    "urlSlug": "ryvkind-2024-v-pdf-formati",
    "title": "Інформатика 7 клас (Ривкінд, 2024, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 7 класу (Ривкінд, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 7 клас Ривкінд 2024 в pdf форматі.pdf",
    "fileSizeBytes": 15980057,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-513",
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
    "id": "book-7-514",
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
    "id": "book-7-515",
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
    "id": "book-7-516",
    "slug": "ukrainska-literatura-7-klas-avramenko-2020-v-pdf-formati",
    "urlSlug": "avramenko-2020-v-pdf-formati",
    "title": "Українська література 7 клас (Авраменко, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 7 класу (Авраменко, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 7 клас Авраменко 2020 в pdf форматі.pdf",
    "fileSizeBytes": 6385929,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-517",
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
    "id": "book-7-518",
    "slug": "ukrainska-mova-7-klas-zabolotnyi-2024-v-pdf-formati",
    "urlSlug": "zabolotnyi-2024-v-pdf-formati",
    "title": "Українська мова 7 клас (Заболотний, 2024, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 7 класу (Заболотний, 2024, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 7 клас Заболотний 2024 в pdf форматі.pdf",
    "fileSizeBytes": 10788148,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-519",
    "slug": "fizyka-7-klas-bariakhtar-2020-v-pdf-formati",
    "urlSlug": "bariakhtar-2020-v-pdf-formati",
    "title": "Фізика 7 клас (Бар’яхтар, 2020, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2020,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Фізика» для 7 класу (Бар’яхтар, 2020, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 7 клас Бар’яхтар 2020 в pdf форматі.pdf",
    "fileSizeBytes": 14901969,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-520",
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
    "id": "book-7-521",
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
    "id": "book-7-522",
    "slug": "zarubizhna-literatura-7-klas-nikolenko-2023-ch-2",
    "urlSlug": "nikolenko-2023-ch-2-2",
    "title": "Зарубіжна література 7 клас (Ніколенко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 7 класу (Ніколенко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Зарубіжна література 7 клас Ніколенко_part2.pdf",
    "fileSizeBytes": 8197031,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-523",
    "slug": "informatyka-7-klas-ryvkind-2023-ch-2",
    "urlSlug": "ryvkind-2023-ch-2",
    "title": "Інформатика 7 клас (Ривкінд, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Інформатика» для 7 класу (Ривкінд, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Інформатика 7 клас Ривкінд_part2.pdf",
    "fileSizeBytes": 15980057,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-524",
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
    "id": "book-7-525",
    "slug": "vsesvitnia-istoriia-7-klas-shchupak-2015",
    "urlSlug": "shchupak-2015",
    "title": "Всесвітня історія 7 клас (Щупак, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 7 класу (Щупак, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 7 клас Щупак 2015 в pdf форматі.pdf",
    "fileSizeBytes": 29136390,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-526",
    "slug": "heohrafiia-7-klas-hilberh-2015",
    "urlSlug": "hilberh-2015",
    "title": "Географія 7 клас (Гільберг, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 7 класу (Гільберг, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 7 клас Гільберг 2015 в pdf форматі.pdf",
    "fileSizeBytes": 19337462,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-527",
    "slug": "zarubizhna-literatura-7-klas-nikolenko-2015",
    "urlSlug": "nikolenko-2015",
    "title": "Зарубіжна література 7 клас (Ніколенко, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 7 класу (Ніколенко, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 7 клас Ніколенко 2015 в pdf форматі.pdf",
    "fileSizeBytes": 17682026,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-528",
    "slug": "informatyka-7-klas-ryvkind-2020",
    "urlSlug": "ryvkind-2020",
    "title": "Інформатика 7 клас (Ривкінд, 2020)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2020,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 7 класу (Ривкінд, 2020). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 7 клас Ривкінд 2020 в pdf форматі.pdf",
    "fileSizeBytes": 23664449,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-529",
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
    "id": "book-7-530",
    "slug": "ukrainska-mova-7-klas-zabolotnyi-2015",
    "urlSlug": "zabolotnyi-2015",
    "title": "Українська мова 7 клас (Заболотний, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 7 класу (Заболотний, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська мова 7 клас Заболотний 2015 в pdf форматі.pdf",
    "fileSizeBytes": 15332985,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-531",
    "slug": "fizyka-7-klas-bariakhtar-2015",
    "urlSlug": "bariakhtar-2015",
    "title": "Фізика 7 клас (Бар’яхтар, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 7 класу (Бар’яхтар, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Фізика 7 клас Бар’яхтар 2015 в pdf форматі.pdf",
    "fileSizeBytes": 22579139,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-532",
    "slug": "khimiia-7-klas-hryhorovych-2015",
    "urlSlug": "hryhorovych-2015",
    "title": "Хімія 7 клас (Григорович, 2015)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2015,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 7 класу (Григорович, 2015). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 7 клас Григорович 2015 в pdf форматі.pdf",
    "fileSizeBytes": 13129426,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-533",
    "slug": "tekhnolohii-7-klas-khodzytska-2023-ch-2",
    "urlSlug": "khodzytska-2023-ch-2-3",
    "title": "Технології 7 клас (Ходзицька, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Технології» для 7 класу (Ходзицька, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Технології 7 клас Ходзицька_part2.pdf",
    "fileSizeBytes": 35153626,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-534",
    "slug": "ukrainska-mova-7-klas-zabolotnyi-2023-ch-2",
    "urlSlug": "zabolotnyi-2023-ch-2",
    "title": "Українська мова 7 клас (Заболотний, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 7 класу (Заболотний, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Українська мова 7 клас Заболотний_part2.pdf",
    "fileSizeBytes": 10788148,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-535",
    "slug": "fizyka-7-klas-bariakhtar-2023-ch-2",
    "urlSlug": "bariakhtar-2023-ch-2",
    "title": "Фізика 7 клас (Бар’яхтар, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Фізика» для 7 класу (Бар’яхтар, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Фізика 7 клас Бар’яхтар_part2.pdf",
    "fileSizeBytes": 290083,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-7-536",
    "slug": "khimiia-7-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2-3",
    "title": "Хімія 7 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      7
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 7 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 7 клас Григорович_part2.pdf",
    "fileSizeBytes": 22090022,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-537",
    "slug": "alhebra-8-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2-2",
    "title": "Алгебра 8 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Алгебра 8 клас Істер_part2.pdf",
    "fileSizeBytes": 26341343,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-538",
    "slug": "biolohiia-8-klas-balan-2023-ch-2",
    "urlSlug": "balan-2023-ch-2-2",
    "title": "Біологія 8 клас (Балан, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Балан"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Балан, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 8 клас Балан_part2.pdf",
    "fileSizeBytes": 11360645,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-539",
    "slug": "biolohiia-8-klas-tahlina-2023-ch-2",
    "urlSlug": "tahlina-2023-ch-2",
    "title": "Біологія 8 клас (Тагліна, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Тагліна"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Тагліна, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 8 клас Тагліна_part2.pdf",
    "fileSizeBytes": 12050207,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-540",
    "slug": "vsesvitnia-istoriia-8-klas-hisem-2023-ch-2",
    "urlSlug": "hisem-2023-ch-2",
    "title": "Всесвітня історія 8 клас (Гісем, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Гісем, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Всесвітня історія 8 клас Гісем_part2.pdf",
    "fileSizeBytes": 106777709,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-541",
    "slug": "vsesvitnia-istoriia-8-klas-ladychenko-2023-ch-2",
    "urlSlug": "ladychenko-2023-ch-2",
    "title": "Всесвітня історія 8 клас (Ладиченко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ладиченко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Ладиченко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Всесвітня історія 8 клас Ладиченко_part2.pdf",
    "fileSizeBytes": 14405398,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-542",
    "slug": "heohrafiia-8-klas-bezuhlyi-2023-ch-2",
    "urlSlug": "bezuhlyi-2023-ch-2",
    "title": "Географія 8 клас (Безуглий, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Безуглий"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Безуглий, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Географія 8 клас Безуглий_part2.pdf",
    "fileSizeBytes": 22548001,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-543",
    "slug": "heohrafiia-8-klas-hilberh-2023-ch-2",
    "urlSlug": "hilberh-2023-ch-2-2",
    "title": "Географія 8 клас (Гільберг, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Гільберг, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Географія 8 клас Гільберг_part2.pdf",
    "fileSizeBytes": 31003508,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-544",
    "slug": "heohrafiia-8-klas-dovhan-2023-ch-2",
    "urlSlug": "dovhan-2023-ch-2",
    "title": "Географія 8 клас (Довгань, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Довгань"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Довгань, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Географія 8 клас Довгань_part2.pdf",
    "fileSizeBytes": 289537,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-545",
    "slug": "heometriia-8-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2-2",
    "title": "Геометрія 8 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Геометрія 8 клас Істер_part2.pdf",
    "fileSizeBytes": 31688515,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-546",
    "slug": "alhebra-8-klas-bevz-2021-v-pdf-formati",
    "urlSlug": "bevz-2021-v-pdf-formati",
    "title": "Алгебра 8 клас (Бевз, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бевз"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Бевз, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Бевз 2021 в pdf форматі.pdf",
    "fileSizeBytes": 15337122,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-547",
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
    "id": "book-8-548",
    "slug": "alhebra-8-klas-ister-2021-v-pdf-formati",
    "urlSlug": "ister-2021-v-pdf-formati",
    "title": "Алгебра 8 клас (Істер, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Істер, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Істер 2021 в pdf форматі.pdf",
    "fileSizeBytes": 27853896,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-549",
    "slug": "alhebra-8-klas-merzliak-2021-v-pdf-formati",
    "urlSlug": "merzliak-2021-v-pdf-formati",
    "title": "Алгебра 8 клас (Мерзляк, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Мерзляк, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 6713881,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-550",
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
    "id": "book-8-551",
    "slug": "alhebra-8-klas-tarasenkova-2021-v-pdf-formati",
    "urlSlug": "tarasenkova-2021-v-pdf-formati",
    "title": "Алгебра 8 клас (Тарасенкова, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Тарасенкова"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Тарасенкова, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 8 клас Тарасенкова 2021 в pdf форматі.pdf",
    "fileSizeBytes": 10918462,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-552",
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
    "id": "book-8-553",
    "slug": "anhliiska-mova-8-klas-karpiuk-2021-v-pdf-formati",
    "urlSlug": "karpiuk-2021-v-pdf-formati",
    "title": "Англійська мова 8 клас (Карпюк, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Англійська мова» для 8 класу (Карпюк, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Англійська мова 8 клас Карпюк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 13128293,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-554",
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
    "id": "book-8-555",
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
    "id": "book-8-556",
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
    "id": "book-8-557",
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
    "id": "book-8-558",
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
    "id": "book-8-559",
    "slug": "biolohiia-8-klas-zadorozhnyi-2021-v-pdf-formati",
    "urlSlug": "zadorozhnyi-2021-v-pdf-formati",
    "title": "Біологія 8 клас (Задорожний, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Задорожний, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Задорожний 2021 в pdf форматі.pdf",
    "fileSizeBytes": 17705718,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-560",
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
    "id": "book-8-561",
    "slug": "biolohiia-8-klas-sobol-2021-v-pdf-formati",
    "urlSlug": "sobol-2021-v-pdf-formati",
    "title": "Біологія 8 клас (Соболь, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Соболь, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 8 клас Соболь 2021 в pdf форматі.pdf",
    "fileSizeBytes": 32902402,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-562",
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
    "id": "book-8-563",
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
    "id": "book-8-564",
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
    "id": "book-8-565",
    "slug": "vsesvitnia-istoriia-8-klas-hisem-2021-v-pdf-formati",
    "urlSlug": "hisem-2021-v-pdf-formati",
    "title": "Всесвітня історія 8 клас (Гісем, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Гісем, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 8 клас Гісем 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7022349,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-566",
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
    "id": "book-8-567",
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
    "id": "book-8-568",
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
    "id": "book-8-569",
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
    "id": "book-8-570",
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
    "id": "book-8-571",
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
    "id": "book-8-572",
    "slug": "heohrafiia-8-klas-boiko-2021-v-pdf-formati",
    "urlSlug": "boiko-2021-v-pdf-formati",
    "title": "Географія 8 клас (Бойко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бойко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Бойко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Бойко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 15960296,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-573",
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
    "id": "book-8-574",
    "slug": "heohrafiia-8-klas-hilberh-2021-v-pdf-formati",
    "urlSlug": "hilberh-2021-v-pdf-formati",
    "title": "Географія 8 клас (Гільберг, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Гільберг, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Гільберг 2021 в pdf форматі.pdf",
    "fileSizeBytes": 13651245,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-575",
    "slug": "heohrafiia-8-klas-dovhan-2021-v-pdf-formati",
    "urlSlug": "dovhan-2021-v-pdf-formati",
    "title": "Географія 8 клас (Довгань, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Довгань"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Довгань, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Довгань 2021 в pdf форматі.pdf",
    "fileSizeBytes": 47973608,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-576",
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
    "id": "book-8-577",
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
    "id": "book-8-578",
    "slug": "heohrafiia-8-klas-kobernik-2021-v-pdf-formati",
    "urlSlug": "kobernik-2021-v-pdf-formati",
    "title": "Географія 8 клас (Кобернік, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Кобернік, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 8 клас Кобернік 2021 в pdf форматі.pdf",
    "fileSizeBytes": 11416476,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-579",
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
    "id": "book-8-580",
    "slug": "heometriia-8-klas-bevz-2021-v-pdf-formati",
    "urlSlug": "bevz-2021-v-pdf-formati",
    "title": "Геометрія 8 клас (Бевз, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бевз"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Бевз, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Бевз 2021 в pdf форматі.pdf",
    "fileSizeBytes": 12562788,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-581",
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
    "id": "book-8-582",
    "slug": "heometriia-8-klas-burda-2021-v-pdf-formati",
    "urlSlug": "burda-2021-v-pdf-formati",
    "title": "Геометрія 8 клас (Бурда, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бурда"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Бурда, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Бурда 2021 в pdf форматі.pdf",
    "fileSizeBytes": 24255217,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-583",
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
    "id": "book-8-584",
    "slug": "heometriia-8-klas-ister-2021-v-pdf-formati",
    "urlSlug": "ister-2021-v-pdf-formati",
    "title": "Геометрія 8 клас (Істер, 2021, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Істер, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Істер 2021 в pdf форматі.pdf",
    "fileSizeBytes": 25217603,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-585",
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
    "id": "book-8-586",
    "slug": "heometriia-8-klas-merzliak-2021-v-pdf-formati",
    "urlSlug": "merzliak-2021-v-pdf-formati",
    "title": "Геометрія 8 клас (Мерзляк, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Мерзляк, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 8 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 6539007,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-587",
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
    "id": "book-8-588",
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
    "id": "book-8-589",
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
    "id": "book-8-590",
    "slug": "zarubizhna-literatura-8-klas-voloshchuk-2021-v-pdf-formati",
    "urlSlug": "voloshchuk-2021-v-pdf-formati",
    "title": "Зарубіжна література 8 клас (Волощук, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Волощук"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Волощук, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Волощук 2021 в pdf форматі.pdf",
    "fileSizeBytes": 37274700,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-591",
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
    "id": "book-8-592",
    "slug": "zarubizhna-literatura-8-klas-kovbasenko-2021-v-pdf-formati",
    "urlSlug": "kovbasenko-2021-v-pdf-formati",
    "title": "Зарубіжна література 8 клас (Ковбасенко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ковбасенко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Ковбасенко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Ковбасенко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 4268876,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-593",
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
    "id": "book-8-594",
    "slug": "zarubizhna-literatura-8-klas-milianovska-2021-v-pdf-formati",
    "urlSlug": "milianovska-2021-v-pdf-formati",
    "title": "Зарубіжна література 8 клас (Міляновська, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Міляновська, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 8 клас Міляновська 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7720072,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-595",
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
    "id": "book-8-596",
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
    "id": "book-8-597",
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
    "id": "book-8-598",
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
    "id": "book-8-599",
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
    "id": "book-8-600",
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
    "id": "book-8-601",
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
    "id": "book-8-602",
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
    "id": "book-8-603",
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
    "id": "book-8-604",
    "slug": "informatyka-8-klas-bondarenko-2021-v-pdf-formati",
    "urlSlug": "bondarenko-2021-v-pdf-formati",
    "title": "Інформатика 8 клас (Бондаренко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бондаренко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Бондаренко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Бондаренко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 6190400,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-605",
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
    "id": "book-8-606",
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
    "id": "book-8-607",
    "slug": "informatyka-8-klas-morze-2021-v-pdf-formati",
    "urlSlug": "morze-2021-v-pdf-formati",
    "title": "Інформатика 8 клас (Морзе, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Морзе, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Морзе 2021 в pdf форматі.pdf",
    "fileSizeBytes": 6248608,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-608",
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
    "id": "book-8-609",
    "slug": "informatyka-8-klas-ryvkind-2021-v-pdf-formati",
    "urlSlug": "ryvkind-2021-v-pdf-formati",
    "title": "Інформатика 8 клас (Ривкінд, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Ривкінд, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 8 клас Ривкінд 2021 в pdf форматі.pdf",
    "fileSizeBytes": 28426723,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-610",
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
    "id": "book-8-611",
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
    "id": "book-8-612",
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
    "id": "book-8-613",
    "slug": "istoriia-ukrainy-8-klas-vlasov-2021-v-pdf-formati",
    "urlSlug": "vlasov-2021-v-pdf-formati",
    "title": "Історія України 8 клас (Власов, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Власов, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історія України 8 клас Власов 2021 в pdf форматі.pdf",
    "fileSizeBytes": 12286632,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-614",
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
    "id": "book-8-615",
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
    "id": "book-8-616",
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
    "id": "book-8-617",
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
    "id": "book-8-618",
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
    "id": "book-8-619",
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
    "id": "book-8-620",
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
    "id": "book-8-621",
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
    "id": "book-8-622",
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
    "id": "book-8-623",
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
    "id": "book-8-624",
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
    "id": "book-8-625",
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
    "id": "book-8-626",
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
    "id": "book-8-627",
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
    "id": "book-8-628",
    "slug": "nimetska-mova-8-klas-basai-2021-v-pdf-formati",
    "urlSlug": "basai-2021-v-pdf-formati",
    "title": "Німецька мова 8 клас (Басай, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Басай"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Басай, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 8 клас Басай 2021 в pdf форматі.pdf",
    "fileSizeBytes": 13058499,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-629",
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
    "id": "book-8-630",
    "slug": "nimetska-mova-8-klas-sotnykova-2021-4-y-rik-navchannia",
    "urlSlug": "sotnykova-2021-4-y-rik-navchannia",
    "title": "Німецька мова 8 клас (Сотникова, 2021, 4-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2021,
    "part": "4-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2021, 4-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Німецька мова 8 клас Сотникова 2021 4-й рік навчання в pdf форматі.pdf",
    "fileSizeBytes": 5418384,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-631",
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
    "id": "book-8-632",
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
    "id": "book-8-633",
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
    "id": "book-8-634",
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
    "id": "book-8-635",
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
    "id": "book-8-636",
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
    "id": "book-8-637",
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
    "id": "book-8-638",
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
    "id": "book-8-639",
    "slug": "ukrainska-literatura-8-klas-avramenko-2021-v-pdf-formati",
    "urlSlug": "avramenko-2021-v-pdf-formati",
    "title": "Українська література 8 клас (Авраменко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Авраменко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 8 клас Авраменко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7045034,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-640",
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
    "id": "book-8-641",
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
    "id": "book-8-642",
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
    "id": "book-8-643",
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
    "id": "book-8-644",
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
    "id": "book-8-645",
    "slug": "ukrainska-mova-8-klas-avramenko-2021-v-pdf-formati",
    "urlSlug": "avramenko-2021-v-pdf-formati",
    "title": "Українська мова 8 клас (Авраменко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Авраменко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Авраменко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 14600828,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-646",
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
    "id": "book-8-647",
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
    "id": "book-8-648",
    "slug": "ukrainska-mova-8-klas-zabolotnyi-2021-v-pdf-formati",
    "urlSlug": "zabolotnyi-2021-v-pdf-formati",
    "title": "Українська мова 8 клас (Заболотний, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Заболотний, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 8 клас Заболотний 2021 в pdf форматі.pdf",
    "fileSizeBytes": 31409920,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-649",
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
    "id": "book-8-650",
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
    "id": "book-8-651",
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
    "id": "book-8-652",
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
    "id": "book-8-653",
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
    "id": "book-8-654",
    "slug": "fizyka-8-klas-bariakhtar-2021-v-pdf-formati",
    "urlSlug": "bariakhtar-2021-v-pdf-formati",
    "title": "Фізика 8 клас (Бар'яхтар, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бар'яхтар"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Бар'яхтар, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 8 клас Бар'яхтар 2021 в pdf форматі.pdf",
    "fileSizeBytes": 13969103,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-655",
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
    "id": "book-8-656",
    "slug": "fizyka-8-klas-zasiekina-2021-v-pdf-formati",
    "urlSlug": "zasiekina-2021-v-pdf-formati",
    "title": "Фізика 8 клас (Засєкіна, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Засєкіна"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Засєкіна, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 8 клас Засєкіна 2021 в pdf форматі.pdf",
    "fileSizeBytes": 21971280,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-657",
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
    "id": "book-8-658",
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
    "id": "book-8-659",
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
    "id": "book-8-660",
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
    "id": "book-8-661",
    "slug": "khimiia-8-klas-hryhorovych-2021-v-pdf-formati",
    "urlSlug": "hryhorovych-2021-v-pdf-formati",
    "title": "Хімія 8 клас (Григорович, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Григорович, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Григорович 2021 в pdf форматі.pdf",
    "fileSizeBytes": 14717306,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-662",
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
    "id": "book-8-663",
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
    "id": "book-8-664",
    "slug": "khimiia-8-klas-popel-2021-v-pdf-formati",
    "urlSlug": "popel-2021-v-pdf-formati",
    "title": "Хімія 8 клас (Попель, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Попель"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Попель, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Попель 2021 в pdf форматі.pdf",
    "fileSizeBytes": 15777526,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-665",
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
    "id": "book-8-666",
    "slug": "khimiia-8-klas-yaroshenko-2021-v-pdf-formati",
    "urlSlug": "yaroshenko-2021-v-pdf-formati",
    "title": "Хімія 8 клас (Ярошенко, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ярошенко"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Ярошенко, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 8 клас Ярошенко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 18357858,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-667",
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
    "id": "book-8-668",
    "slug": "zarubizhna-literatura-8-klas-voloshchuk-2023-ch-2",
    "urlSlug": "voloshchuk-2023-ch-2",
    "title": "Зарубіжна література 8 клас (Волощук, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Волощук"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Волощук, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Зарубіжна література 8 клас Волощук_part2.pdf",
    "fileSizeBytes": 8457466,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-669",
    "slug": "zdorovia-bezpeka-ta-dobrobut-8-klas-shyian-2023-ch-2",
    "urlSlug": "shyian-2023-ch-2",
    "title": "Здоров'я, безпека та добробут 8 клас (Шиян, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров'я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Шиян"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Здоров'я, безпека та добробут» для 8 класу (Шиян, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Здоров'я, безпека та добробут 8 клас Шиян_part2.pdf",
    "fileSizeBytes": 33451037,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-670",
    "slug": "informatyka-8-klas-bondarenko-2023-ch-2",
    "urlSlug": "bondarenko-2023-ch-2",
    "title": "Інформатика 8 клас (Бондаренко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бондаренко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Бондаренко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Інформатика 8 клас Бондаренко_part2.pdf",
    "fileSizeBytes": 290683,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-671",
    "slug": "informatyka-8-klas-ryvkind-2023-ch-2",
    "urlSlug": "ryvkind-2023-ch-2-2",
    "title": "Інформатика 8 клас (Ривкінд, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Ривкінд, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Інформатика 8 клас Ривкінд_part2.pdf",
    "fileSizeBytes": 10839027,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-672",
    "slug": "istoriia-ukrainy-8-klas-vlasov-2023-ch-2",
    "urlSlug": "vlasov-2023-ch-2",
    "title": "Історія України 8 клас (Власов, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Власов"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Власов, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Історія України 8 клас Власов_part2.pdf",
    "fileSizeBytes": 15551068,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-673",
    "slug": "istoriia-ukrainy-8-klas-halimov-2023-ch-2",
    "urlSlug": "halimov-2023-ch-2",
    "title": "Історія України 8 клас (Галімов, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Галімов"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Галімов, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Історія України 8 клас Галімов_part2.pdf",
    "fileSizeBytes": 290714,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-674",
    "slug": "matematyka-8-klas-ister-2023-ch-2",
    "urlSlug": "ister-2023-ch-2-2",
    "title": "Математика 8 клас (Істер, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Математика",
    "subjectSlug": "matematyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Математика» для 8 класу (Істер, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Математика 8 клас Істер_part2.pdf",
    "fileSizeBytes": 29881514,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-675",
    "slug": "mystetstvo-8-klas-haidamaka-2023-ch-2",
    "urlSlug": "haidamaka-2023-ch-2",
    "title": "Мистецтво 8 клас (Гайдамака, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гайдамака"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Гайдамака, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 8 клас Гайдамака_part2.pdf",
    "fileSizeBytes": 13877009,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-676",
    "slug": "mystetstvo-8-klas-komarovska-2023-ch-2",
    "urlSlug": "komarovska-2023-ch-2",
    "title": "Мистецтво 8 клас (Комаровська, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Комаровська"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Комаровська, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Мистецтво 8 клас Комаровська_part2.pdf",
    "fileSizeBytes": 55006432,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-677",
    "slug": "nimetska-mova-8-klas-sotnykova-2023-4-y-rik-ch-2",
    "urlSlug": "sotnykova-2023-4-y-rik-ch-2",
    "title": "Німецька мова 8 клас (Сотникова, 2023, 4-й рік ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "4-й рік ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2023, 4-й рік ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 8 клас Сотникова 4-й рік_part2.pdf",
    "fileSizeBytes": 7553491,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-678",
    "slug": "nimetska-mova-8-klas-sotnykova-2023-8-y-rik-ch-2",
    "urlSlug": "sotnykova-2023-8-y-rik-ch-2",
    "title": "Німецька мова 8 клас (Сотникова, 2023, 8-й рік ч.2)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2023,
    "part": "8-й рік ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2023, 8-й рік ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 8 клас Сотникова 8-й рік_part2.pdf",
    "fileSizeBytes": 18561520,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-679",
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
    "id": "book-8-680",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-8-klas-plastun-2023-ch-2",
    "urlSlug": "plastun-2023-ch-2",
    "title": "Підприємництво і фінансова грамотність 8 клас (Пластун, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пластун"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 8 класу (Пластун, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Підприємництво і фінансова грамотність 8 клас Пластун_part2.pdf",
    "fileSizeBytes": 291252,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-681",
    "slug": "pryrodnychi-nauky-8-klas-mandrenko-2023-ch-2",
    "urlSlug": "mandrenko-2023-ch-2",
    "title": "Природничі науки 8 клас (Мандренко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Природничі науки",
    "subjectSlug": "pryrodnychi-nauky",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Мандренко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Природничі науки» для 8 класу (Мандренко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Природничі науки 8 клас Мандренко_part2.pdf",
    "fileSizeBytes": 331461,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-682",
    "slug": "alhebra-8-klas-tarasenkova-2016",
    "urlSlug": "tarasenkova-2016",
    "title": "Алгебра 8 клас (Тарасенкова, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Тарасенкова"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 8 класу (Тарасенкова, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Алгебра 8 клас Тарасенкова 2016 в pdf форматі.pdf",
    "fileSizeBytes": 10039338,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-683",
    "slug": "anhliiska-mova-8-klas-karpiuk-2016",
    "urlSlug": "karpiuk-2016",
    "title": "Англійська мова 8 клас (Карпюк, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Англійська мова",
    "subjectSlug": "anhliiska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Карпюк"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Англійська мова» для 8 класу (Карпюк, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Англійська мова Карпюк 8 клас 2016 в pdf форматі.pdf",
    "fileSizeBytes": 17477047,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-684",
    "slug": "biolohiia-8-klas-zadorozhnyi-2016",
    "urlSlug": "zadorozhnyi-2016",
    "title": "Біологія 8 клас (Задорожний, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Задорожний"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Задорожний, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія 8 клас Задорожний 2016 в pdf форматі.pdf",
    "fileSizeBytes": 14775177,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-685",
    "slug": "biolohiia-8-klas-sobol-2016",
    "urlSlug": "sobol-2016",
    "title": "Біологія 8 клас (Соболь, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Соболь"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 8 класу (Соболь, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Біологія 8 клас Соболь 2016 в pdf форматі.pdf",
    "fileSizeBytes": 10878541,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-686",
    "slug": "vsesvitnia-istoriia-8-klas-vasylkiv-2021",
    "urlSlug": "vasylkiv-2021",
    "title": "Всесвітня історія 8 клас (Васильків, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Васильків, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 8 клас Васильків 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7917252,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-687",
    "slug": "vsesvitnia-istoriia-8-klas-ladychenko-2021",
    "urlSlug": "ladychenko-2021",
    "title": "Всесвітня історія 8 клас (Ладиченко, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ладиченко"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Ладиченко, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 8 клас Ладиченко 2021 в pdf форматі.pdf",
    "fileSizeBytes": 11575892,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-688",
    "slug": "vsesvitnia-istoriia-8-klas-shchupak-2021",
    "urlSlug": "shchupak-2021",
    "title": "Всесвітня історія 8 клас (Щупак, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 8 класу (Щупак, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Всесвітня історія 8 клас Щупак 2021 в pdf форматі.pdf",
    "fileSizeBytes": 12947369,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-689",
    "slug": "heohrafiia-8-klas-boiko-2016",
    "urlSlug": "boiko-2016",
    "title": "Географія 8 клас (Бойко, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бойко"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Бойко, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 8 клас Бойко 2016 в pdf форматі.pdf",
    "fileSizeBytes": 26973773,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-690",
    "slug": "heohrafiia-8-klas-hilberh-2016",
    "urlSlug": "hilberh-2016",
    "title": "Географія 8 клас (Гільберг, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Гільберг, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 8 клас Гільберг 2016 в pdf форматі.pdf",
    "fileSizeBytes": 12436759,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-691",
    "slug": "heohrafiia-8-klas-dovhan-2016",
    "urlSlug": "dovhan-2016",
    "title": "Географія 8 клас (Довгань, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Довгань"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Довгань, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 8 клас Довгань 2016 в pdf форматі.pdf",
    "fileSizeBytes": 32186064,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-692",
    "slug": "heohrafiia-8-klas-kobernik-2016",
    "urlSlug": "kobernik-2016",
    "title": "Географія 8 клас (Кобернік, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Кобернік"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 8 класу (Кобернік, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Географія 8 клас Кобернік 2016 в pdf форматі.pdf",
    "fileSizeBytes": 14214658,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-693",
    "slug": "heometriia-8-klas-ister-2016",
    "urlSlug": "ister-2016",
    "title": "Геометрія 8 клас (Істер, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 8 класу (Істер, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Геометрія 8 клас Істер 2016 в pdf форматі.pdf",
    "fileSizeBytes": 5467018,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-694",
    "slug": "zarubizhna-literatura-8-klas-voloshchuk-2016",
    "urlSlug": "voloshchuk-2016",
    "title": "Зарубіжна література 8 клас (Волощук, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Волощук"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Волощук, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 8 клас Волощук 2016 в pdf форматі.pdf",
    "fileSizeBytes": 11003045,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-695",
    "slug": "zarubizhna-literatura-8-klas-milianovska-2016",
    "urlSlug": "milianovska-2016",
    "title": "Зарубіжна література 8 клас (Міляновська, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 8 класу (Міляновська, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Зарубіжна література 8 клас Міляновська 2016 в pdf форматі.pdf",
    "fileSizeBytes": 18883275,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-696",
    "slug": "informatyka-8-klas-bondarenko-2016",
    "urlSlug": "bondarenko-2016",
    "title": "Інформатика 8 клас (Бондаренко, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бондаренко"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Бондаренко, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 8 клас Бондаренко 2016 в pdf форматі.pdf",
    "fileSizeBytes": 7565135,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-697",
    "slug": "informatyka-8-klas-korshunova-2021",
    "urlSlug": "korshunova-2021",
    "title": "Інформатика 8 клас (Коршунова, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Коршунова"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Коршунова, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 8 клас Коршунова 2021 в pdf форматі.pdf",
    "fileSizeBytes": 8406636,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-698",
    "slug": "informatyka-8-klas-morze-2016",
    "urlSlug": "morze-2016",
    "title": "Інформатика 8 клас (Морзе, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Морзе, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 8 клас Морзе 2016 в pdf форматі.pdf",
    "fileSizeBytes": 13154337,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-699",
    "slug": "informatyka-8-klas-ryvkind-2016",
    "urlSlug": "ryvkind-2016",
    "title": "Інформатика 8 клас (Ривкінд, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 8 класу (Ривкінд, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Інформатика 8 клас Ривкінд 2016 в pdf форматі.pdf",
    "fileSizeBytes": 30762088,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-700",
    "slug": "istoriia-ukrainy-8-klas-hupan-2016",
    "urlSlug": "hupan-2016",
    "title": "Історія України 8 клас (Гупан, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гупан"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Гупан, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія України Гупан 8 клас 2016 в pdf форматі.pdf",
    "fileSizeBytes": 41115332,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-701",
    "slug": "istoriia-ukrainy-8-klas-khlibovska-2021",
    "urlSlug": "khlibovska-2021",
    "title": "Історія України 8 клас (Хлібовська, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Хлібовська"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Хлібовська, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія України Хлібовська 8 клас 2021 в pdf форматі.pdf",
    "fileSizeBytes": 7768136,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-702",
    "slug": "istoriia-ukrainy-8-klas-shchupak-2021",
    "urlSlug": "shchupak-2021",
    "title": "Історія України 8 клас (Щупак, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Історія України» для 8 класу (Щупак, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Історія України Щупак 8 клас 2021 в pdf форматі.pdf",
    "fileSizeBytes": 12870241,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-703",
    "slug": "mystetstvo-8-klas-haidamaka-2021",
    "urlSlug": "haidamaka-2021",
    "title": "Мистецтво 8 клас (Гайдамака, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Гайдамака"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Гайдамака, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 8 клас Гайдамака 2021 в pdf форматі.pdf",
    "fileSizeBytes": 42028186,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-704",
    "slug": "mystetstvo-8-klas-masol-2021",
    "urlSlug": "masol-2021",
    "title": "Мистецтво 8 клас (Масол, 2021)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2021,
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 8 класу (Масол, 2021). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Мистецтво 8 клас Масол 2021 в pdf форматі.pdf",
    "fileSizeBytes": 24907471,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-705",
    "slug": "nimetska-mova-8-klas-sotnykova-2021-8-y-rik",
    "urlSlug": "sotnykova-2021-8-y-rik",
    "title": "Німецька мова 8 клас (Сотникова, 2021, 8-й рік навчання)",
    "type": "TEXTBOOK",
    "subjectName": "Німецька мова",
    "subjectSlug": "nimetska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Сотникова"
    ],
    "year": 2021,
    "part": "8-й рік навчання",
    "description": "Офіційний шкільний підручник «Німецька мова» для 8 класу (Сотникова, 2021, 8-й рік навчання). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Німецька мова 8 клас Сотникова 2021 8-й рік в pdf форматі.pdf",
    "fileSizeBytes": 6549677,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-706",
    "slug": "osnovy-zdorovia-8-klas-polishchuk-2016",
    "urlSlug": "polishchuk-2016",
    "title": "Основи здоров’я 8 клас (Поліщук, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Основи здоров’я",
    "subjectSlug": "osnovy-zdorovia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Поліщук"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Основи здоров’я» для 8 класу (Поліщук, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Основи здоров’я 8 клас Поліщук 2016 в pdf форматі.pdf",
    "fileSizeBytes": 15449848,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-707",
    "slug": "ukrainska-literatura-8-klas-pakharenko-2016",
    "urlSlug": "pakharenko-2016",
    "title": "Українська література 8 клас (Пахаренко, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Пахаренко"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 8 класу (Пахаренко, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Українська література 8 клас Пахаренко 2016 в pdf форматі.pdf",
    "fileSizeBytes": 12349313,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-708",
    "slug": "fizyka-8-klas-bariakhtar-2016",
    "urlSlug": "bariakhtar-2016",
    "title": "Фізика 8 клас (Бар’яхтар, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Бар’яхтар, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Фізика 8 клас Бар’яхтар 2016 в pdf форматі.pdf",
    "fileSizeBytes": 10217296,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-709",
    "slug": "fizyka-8-klas-zasiekina-2016",
    "urlSlug": "zasiekina-2016",
    "title": "Фізика 8 клас (Засєкіна, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Засєкіна"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Засєкіна, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Фізика 8 клас Засєкіна 2016 в pdf форматі.pdf",
    "fileSizeBytes": 18795962,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-710",
    "slug": "frantsuzka-mova-8-klas-chumak-2016",
    "urlSlug": "chumak-2016",
    "title": "Французька мова 8 клас (Чумак, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 8 класу (Чумак, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Французька мова 8 клас Чумак 2016 в pdf форматі.pdf",
    "fileSizeBytes": 22551496,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-711",
    "slug": "khimiia-8-klas-hryhorovych-2016",
    "urlSlug": "hryhorovych-2016",
    "title": "Хімія 8 клас (Григорович, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Григорович, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 8 клас Григорович 2016 в pdf форматі.pdf",
    "fileSizeBytes": 13336471,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-712",
    "slug": "khimiia-8-klas-lashevska-2016",
    "urlSlug": "lashevska-2016",
    "title": "Хімія 8 клас (Лашевська, 2016)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Лашевська"
    ],
    "year": 2016,
    "part": null,
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Лашевська, 2016). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Скачати підручник Хімія 8 клас Лашевська 2016 в pdf форматі.pdf",
    "fileSizeBytes": 8159666,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-713",
    "slug": "tekhnolohii-8-klas-khodzytska-2023-ch-2",
    "urlSlug": "khodzytska-2023-ch-2-4",
    "title": "Технології 8 клас (Ходзицька, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Технології",
    "subjectSlug": "tekhnolohii",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ходзицька"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Технології» для 8 класу (Ходзицька, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Технології 8 клас Ходзицька_part2.pdf",
    "fileSizeBytes": 42260268,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-714",
    "slug": "ukrainska-mova-8-klas-zabolotnyi-2023-ch-2",
    "urlSlug": "zabolotnyi-2023-ch-2-2",
    "title": "Українська мова 8 клас (Заболотний, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Українська мова» для 8 класу (Заболотний, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Українська мова 8 клас Заболотний_part2.pdf",
    "fileSizeBytes": 9723365,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-715",
    "slug": "ukrainska-mova-ukr-ta-zar-lit-8-klas-starahina-2023-ch-3",
    "urlSlug": "starahina-2023-ch-3",
    "title": "Українська мова, укр. та зар. літ. 8 клас (Старагіна, 2023, Частина 3)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова, укр. та зар. літ.",
    "subjectSlug": "ukrainska-mova-ukr-ta-zar-lit",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Старагіна"
    ],
    "year": 2023,
    "part": "Частина 3",
    "description": "Офіційний шкільний підручник «Українська мова, укр. та зар. літ.» для 8 класу (Старагіна, 2023, Частина 3). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Українська мова, укр. та зар. літ. 8 клас Старагіна_part3.pdf",
    "fileSizeBytes": 337708,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-716",
    "slug": "fizyka-8-klas-bariakhtar-2023-ch-2",
    "urlSlug": "bariakhtar-2023-ch-2-2",
    "title": "Фізика 8 клас (Бар’яхтар, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Фізика» для 8 класу (Бар’яхтар, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Фізика 8 клас Бар’яхтар_part2.pdf",
    "fileSizeBytes": 290761,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-717",
    "slug": "frantsuzka-mova-8-klas-uraieva-2023-ch-2",
    "urlSlug": "uraieva-2023-ch-2-3",
    "title": "Французька мова 8 клас (Ураєва, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Ураєва"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Французька мова» для 8 класу (Ураєва, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Французька мова 8 клас Ураєва_part2.pdf",
    "fileSizeBytes": 5674482,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-718",
    "slug": "khimiia-8-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2-4",
    "title": "Хімія 8 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 8 клас Григорович_part2.pdf",
    "fileSizeBytes": 289724,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-8-719",
    "slug": "khimiia-8-klas-lashevska-2023-ch-2",
    "urlSlug": "lashevska-2023-ch-2",
    "title": "Хімія 8 клас (Лашевська, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      8
    ],
    "authorNames": [
      "Лашевська"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 8 класу (Лашевська, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 8 клас Лашевська_part2.pdf",
    "fileSizeBytes": 69382702,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-720",
    "slug": "biolohiia-9-klas-tahlina-2023-ch-2",
    "urlSlug": "tahlina-2023-ch-2-2",
    "title": "Біологія 9 клас (Тагліна, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Біологія",
    "subjectSlug": "biolohiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Тагліна"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Біологія» для 9 класу (Тагліна, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Біологія 9 клас Тагліна_part2.pdf",
    "fileSizeBytes": 95916387,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-721",
    "slug": "vsesvitnia-istoriia-9-klas-hisem-2023-ch-2",
    "urlSlug": "hisem-2023-ch-2-2",
    "title": "Всесвітня історія 9 клас (Гісем, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Гісем, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Всесвітня історія 9 клас Гісем_part2.pdf",
    "fileSizeBytes": 88449547,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-722",
    "slug": "alhebra-9-klas-ister-2017-v-pdf-formati",
    "urlSlug": "ister-2017-v-pdf-formati",
    "title": "Алгебра 9 клас (Істер, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Істер, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Істер 2017 в pdf форматі.pdf",
    "fileSizeBytes": 10574096,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-723",
    "slug": "alhebra-9-klas-ister-2022-v-pdf-formati",
    "urlSlug": "ister-2022-v-pdf-formati",
    "title": "Алгебра 9 клас (Істер, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Істер, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Істер 2022 в pdf форматі.pdf",
    "fileSizeBytes": 21485265,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-724",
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
    "id": "book-9-725",
    "slug": "alhebra-9-klas-ister-2026",
    "urlSlug": "ister-2026",
    "title": "Алгебра 9 клас (Істер, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Істер, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Істер 2026.pdf",
    "fileSizeBytes": 53071423,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-726",
    "slug": "alhebra-9-klas-merzliak-2017-v-pdf-formati",
    "urlSlug": "merzliak-2017-v-pdf-formati",
    "title": "Алгебра 9 клас (Мерзляк, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Алгебра",
    "subjectSlug": "alhebra",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Мерзляк, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Мерзляк 2017 в pdf форматі.pdf",
    "fileSizeBytes": 4945968,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-727",
    "slug": "alhebra-9-klas-merzliak-2021-v-pdf-formati",
    "urlSlug": "merzliak-2021-v-pdf-formati-2",
    "title": "Алгебра 9 клас (Мерзляк, 2021, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Мерзляк, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 23427684,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-728",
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
    "id": "book-9-729",
    "slug": "alhebra-9-klas-merzliak-2026",
    "urlSlug": "merzliak-2026",
    "title": "Алгебра 9 клас (Мерзляк, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Алгебра» для 9 класу (Мерзляк, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Алгебра 9 клас Мерзляк 2026.pdf",
    "fileSizeBytes": 12193200,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-730",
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
    "id": "book-9-731",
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
    "id": "book-9-732",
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
    "id": "book-9-733",
    "slug": "biolohiia-9-klas-balan-2026",
    "urlSlug": "balan-2026",
    "title": "Біологія 9 клас (Балан, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Біологія» для 9 класу (Балан, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Біологія 9 клас Балан 2026.pdf",
    "fileSizeBytes": 15238065,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-734",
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
    "id": "book-9-735",
    "slug": "vsesvitnia-istoriia-9-klas-hisem-2017-v-pdf-formati",
    "urlSlug": "hisem-2017-v-pdf-formati",
    "title": "Всесвітня історія 9 клас (Гісем, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Гісем, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Гісем 2017 в pdf форматі.pdf",
    "fileSizeBytes": 16075473,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-736",
    "slug": "vsesvitnia-istoriia-9-klas-hisem-2022-v-pdf-formati",
    "urlSlug": "hisem-2022-v-pdf-formati",
    "title": "Всесвітня історія 9 клас (Гісем, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гісем"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Гісем, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Гісем 2022 в pdf форматі.pdf",
    "fileSizeBytes": 13308382,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-737",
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
    "id": "book-9-738",
    "slug": "vsesvitnia-istoriia-9-klas-shchupak-2017-v-pdf-formati",
    "urlSlug": "shchupak-2017-v-pdf-formati",
    "title": "Всесвітня історія 9 клас (Щупак, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Щупак, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Щупак 2017 в pdf форматі.pdf",
    "fileSizeBytes": 30762016,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-739",
    "slug": "vsesvitnia-istoriia-9-klas-shchupak-2022-v-pdf-formati",
    "urlSlug": "shchupak-2022-v-pdf-formati",
    "title": "Всесвітня історія 9 клас (Щупак, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Всесвітня історія",
    "subjectSlug": "vsesvitnia-istoriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Всесвітня історія» для 9 класу (Щупак, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Всесвітня історія 9 клас Щупак 2022 в pdf форматі.pdf",
    "fileSizeBytes": 86203452,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-740",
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
    "id": "book-9-741",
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
    "id": "book-9-742",
    "slug": "heohrafiia-9-klas-hilberh-2017-v-pdf-formati",
    "urlSlug": "hilberh-2017-v-pdf-formati",
    "title": "Географія 9 клас (Гільберг, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Географія",
    "subjectSlug": "heohrafiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Гільберг"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Гільберг, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Гільберг 2017 в pdf форматі.pdf",
    "fileSizeBytes": 30962108,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-743",
    "slug": "heohrafiia-9-klas-hilberh-2022-v-pdf-formati",
    "urlSlug": "hilberh-2022-v-pdf-formati",
    "title": "Географія 9 клас (Гільберг, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Гільберг, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Гільберг 2022 в pdf форматі.pdf",
    "fileSizeBytes": 46902156,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-744",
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
    "id": "book-9-745",
    "slug": "heohrafiia-9-klas-hilberh-2026",
    "urlSlug": "hilberh-2026",
    "title": "Географія 9 клас (Гільберг, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Гільберг, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Гільберг 2026.pdf",
    "fileSizeBytes": 35966736,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-746",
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
    "id": "book-9-747",
    "slug": "heohrafiia-9-klas-zapototskyi-2026",
    "urlSlug": "zapototskyi-2026",
    "title": "Географія 9 клас (Запотоцький, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Географія» для 9 класу (Запотоцький, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Географія 9 клас Запотоцький 2026.pdf",
    "fileSizeBytes": 21121247,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-748",
    "slug": "heometriia-9-klas-ister-2017-v-pdf-formati",
    "urlSlug": "ister-2017-v-pdf-formati",
    "title": "Геометрія 9 клас (Істер, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Істер"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Істер, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Істер 2017 в pdf форматі.pdf",
    "fileSizeBytes": 8443009,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-749",
    "slug": "heometriia-9-klas-ister-2022-v-pdf-formati",
    "urlSlug": "ister-2022-v-pdf-formati",
    "title": "Геометрія 9 клас (Істер, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Істер, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Істер 2022 в pdf форматі.pdf",
    "fileSizeBytes": 21871750,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-750",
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
    "id": "book-9-751",
    "slug": "heometriia-9-klas-ister-2026",
    "urlSlug": "ister-2026",
    "title": "Геометрія 9 клас (Істер, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Істер, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Істер 2026.pdf",
    "fileSizeBytes": 62930861,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-752",
    "slug": "heometriia-9-klas-merzliak-2017-v-pdf-formati",
    "urlSlug": "merzliak-2017-v-pdf-formati",
    "title": "Геометрія 9 клас (Мерзляк, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Геометрія",
    "subjectSlug": "heometriia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мерзляк"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Мерзляк, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Мерзляк 2017 в pdf форматі.pdf",
    "fileSizeBytes": 2892375,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-753",
    "slug": "heometriia-9-klas-merzliak-2021-v-pdf-formati",
    "urlSlug": "merzliak-2021-v-pdf-formati-2",
    "title": "Геометрія 9 клас (Мерзляк, 2021, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Мерзляк, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Мерзляк 2021 в pdf форматі.pdf",
    "fileSizeBytes": 24999953,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-754",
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
    "id": "book-9-755",
    "slug": "heometriia-9-klas-merzliak-2026",
    "urlSlug": "merzliak-2026",
    "title": "Геометрія 9 клас (Мерзляк, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Геометрія» для 9 класу (Мерзляк, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Геометрія 9 клас Мерзляк 2026.pdf",
    "fileSizeBytes": 8028929,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-756",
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
    "id": "book-9-757",
    "slug": "hromadianska-osvita-9-klas-vasylkiv-2026",
    "urlSlug": "vasylkiv-2026",
    "title": "Громадянська освіта 9 клас (Васильків, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 9 класу (Васильків, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 9 клас Васильків 2026.pdf",
    "fileSizeBytes": 8462233,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-758",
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
    "id": "book-9-759",
    "slug": "hromadianska-osvita-9-klas-pometun-2026",
    "urlSlug": "pometun-2026",
    "title": "Громадянська освіта 9 клас (Пометун, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Громадянська освіта» для 9 класу (Пометун, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Громадянська освіта 9 клас Пометун 2026.pdf",
    "fileSizeBytes": 56833655,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-760",
    "slug": "zarubizhna-literatura-9-klas-milianovska-2017-v-pdf-formati",
    "urlSlug": "milianovska-2017-v-pdf-formati",
    "title": "Зарубіжна література 9 клас (Міляновська, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Міляновська"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Міляновська, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Міляновська 2017 в pdf форматі.pdf",
    "fileSizeBytes": 8466995,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-761",
    "slug": "zarubizhna-literatura-9-klas-milianovska-2022-v-pdf-formati",
    "urlSlug": "milianovska-2022-v-pdf-formati",
    "title": "Зарубіжна література 9 клас (Міляновська, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Міляновська, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Міляновська 2022 в pdf форматі.pdf",
    "fileSizeBytes": 8552830,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-762",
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
    "id": "book-9-763",
    "slug": "zarubizhna-literatura-9-klas-milianovska-2026",
    "urlSlug": "milianovska-2026",
    "title": "Зарубіжна література 9 клас (Міляновська, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Міляновська, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Міляновська 2026.pdf",
    "fileSizeBytes": 18719696,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-764",
    "slug": "zarubizhna-literatura-9-klas-nikolenko-2017-v-pdf-formati",
    "urlSlug": "nikolenko-2017-v-pdf-formati",
    "title": "Зарубіжна література 9 клас (Ніколенко, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Ніколенко, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Ніколенко 2017 в pdf форматі.pdf",
    "fileSizeBytes": 7000227,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-765",
    "slug": "zarubizhna-literatura-9-klas-nikolenko-2022-v-pdf-formati",
    "urlSlug": "nikolenko-2022-v-pdf-formati",
    "title": "Зарубіжна література 9 клас (Ніколенко, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Зарубіжна література",
    "subjectSlug": "zarubizhna-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ніколенко"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Зарубіжна література» для 9 класу (Ніколенко, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Зарубіжна література 9 клас Ніколенко 2022 в pdf форматі.pdf",
    "fileSizeBytes": 11685872,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-766",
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
    "id": "book-9-767",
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
    "id": "book-9-768",
    "slug": "zdorovia-bezpeka-ta-dobrobut-9-klas-vorontsova-2026-z-vsho",
    "urlSlug": "vorontsova-2026-z-vsho",
    "title": "Здоров’я, безпека та добробут 9 клас (Воронцова, 2026, з ВШО)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров’я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Воронцова"
    ],
    "year": 2026,
    "part": "з ВШО",
    "description": "Офіційний шкільний підручник «Здоров’я, безпека та добробут» для 9 класу (Воронцова, 2026, з ВШО). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров’я, безпека та добробут 9 клас Воронцова 2026 з ВШО.pdf",
    "fileSizeBytes": 38669071,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-769",
    "slug": "zdorovia-bezpeka-ta-dobrobut-9-klas-shyian-2026",
    "urlSlug": "shyian-2026",
    "title": "Здоров’я, безпека та добробут 9 клас (Шиян, 2026)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров’я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Шиян"
    ],
    "year": 2026,
    "part": null,
    "description": "Офіційний шкільний підручник «Здоров’я, безпека та добробут» для 9 класу (Шиян, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Здоров’я, безпека та добробут 9 клас Шиян 2026.pdf",
    "fileSizeBytes": 20040438,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-770",
    "slug": "informatyka-9-klas-morze-2017-v-pdf-formati",
    "urlSlug": "morze-2017-v-pdf-formati",
    "title": "Інформатика 9 клас (Морзе, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Морзе, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Морзе 2017 в pdf форматі.pdf",
    "fileSizeBytes": 10344804,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-771",
    "slug": "informatyka-9-klas-morze-2022-v-pdf-formati",
    "urlSlug": "morze-2022-v-pdf-formati",
    "title": "Інформатика 9 клас (Морзе, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Морзе"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Морзе, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Морзе 2022 в pdf форматі.pdf",
    "fileSizeBytes": 6759949,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-772",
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
    "id": "book-9-773",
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
    "id": "book-9-774",
    "slug": "informatyka-9-klas-ryvkind-2017-v-pdf-formati",
    "urlSlug": "ryvkind-2017-v-pdf-formati",
    "title": "Інформатика 9 клас (Ривкінд, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Інформатика",
    "subjectSlug": "informatyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Ривкінд"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Ривкінд, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Ривкінд 2017 в pdf форматі.pdf",
    "fileSizeBytes": 27731366,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-775",
    "slug": "informatyka-9-klas-ryvkind-2022-v-pdf-formati",
    "urlSlug": "ryvkind-2022-v-pdf-formati",
    "title": "Інформатика 9 клас (Ривкінд, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Ривкінд, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Ривкінд 2022 в pdf форматі.pdf",
    "fileSizeBytes": 33021949,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-776",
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
    "id": "book-9-777",
    "slug": "informatyka-9-klas-ryvkind-2026",
    "urlSlug": "ryvkind-2026",
    "title": "Інформатика 9 клас (Ривкінд, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Інформатика» для 9 класу (Ривкінд, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Інформатика 9 клас Ривкінд 2026.pdf",
    "fileSizeBytes": 15116857,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-778",
    "slug": "istorii-ukrainy-9-klas-shchupak-2021-v-pdf-formati",
    "urlSlug": "shchupak-2021-v-pdf-formati",
    "title": "Історії України 9 клас (Щупак, 2021, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Історії України",
    "subjectSlug": "istorii-ukrainy",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Щупак"
    ],
    "year": 2021,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Історії України» для 9 класу (Щупак, 2021, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Історії України 9 клас Щупак 2021 в pdf форматі.pdf",
    "fileSizeBytes": 93464712,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-779",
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
    "id": "book-9-780",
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
    "id": "book-9-781",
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
    "id": "book-9-782",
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
    "id": "book-9-783",
    "slug": "mystetstvo-9-klas-kondratova-2026",
    "urlSlug": "kondratova-2026",
    "title": "Мистецтво 9 клас (Кондратова, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Кондратова, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Кондратова 2026.pdf",
    "fileSizeBytes": 40082541,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-784",
    "slug": "mystetstvo-9-klas-masol-2017-v-pdf-formati",
    "urlSlug": "masol-2017-v-pdf-formati",
    "title": "Мистецтво 9 клас (Масол, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Мистецтво",
    "subjectSlug": "mystetstvo",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Масол"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Масол, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Масол 2017 в pdf форматі.pdf",
    "fileSizeBytes": 17456054,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-785",
    "slug": "mystetstvo-9-klas-masol-2022-v-pdf-formati",
    "urlSlug": "masol-2022-v-pdf-formati",
    "title": "Мистецтво 9 клас (Масол, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Масол, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Масол 2022 в pdf форматі.pdf",
    "fileSizeBytes": 27432860,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-786",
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
    "id": "book-9-787",
    "slug": "mystetstvo-9-klas-masol-2026",
    "urlSlug": "masol-2026-2",
    "title": "Мистецтво 9 клас (Масол, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Мистецтво» для 9 класу (Масол, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Мистецтво 9 клас Масол 2026.pdf",
    "fileSizeBytes": 18471622,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-788",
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
    "id": "book-9-789",
    "slug": "osnovy-pravoznavstva-9-klas-vasylkiv-2017-v-pdf-formati",
    "urlSlug": "vasylkiv-2017-v-pdf-formati",
    "title": "Основи правознавства 9 клас (Васильків, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Основи правознавства",
    "subjectSlug": "osnovy-pravoznavstva",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Основи правознавства» для 9 класу (Васильків, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Основи правознавства 9 клас Васильків 2017 в pdf форматі.pdf",
    "fileSizeBytes": 13201811,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-790",
    "slug": "osnovy-pravoznavstva-9-klas-vasylkiv-2022-v-pdf-formati",
    "urlSlug": "vasylkiv-2022-v-pdf-formati",
    "title": "Основи правознавства 9 клас (Васильків, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Основи правознавства",
    "subjectSlug": "osnovy-pravoznavstva",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Васильків"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Основи правознавства» для 9 класу (Васильків, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Основи правознавства 9 клас Васильків 2022 в pdf форматі.pdf",
    "fileSizeBytes": 5848615,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-791",
    "slug": "osnovy-pravoznavstva-9-klas-narovlianskyi-2017-v-pdf-formati",
    "urlSlug": "narovlianskyi-2017-v-pdf-formati",
    "title": "Основи правознавства 9 клас (Наровлянський, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Основи правознавства",
    "subjectSlug": "osnovy-pravoznavstva",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Наровлянський"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Основи правознавства» для 9 класу (Наровлянський, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Основи правознавства 9 клас Наровлянський 2017 в pdf форматі.pdf",
    "fileSizeBytes": 6178520,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-792",
    "slug": "osnovy-pravoznavstva-9-klas-narovlianskyi-2022-v-pdf-formati",
    "urlSlug": "narovlianskyi-2022-v-pdf-formati",
    "title": "Основи правознавства 9 клас (Наровлянський, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Основи правознавства",
    "subjectSlug": "osnovy-pravoznavstva",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Наровлянський"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Основи правознавства» для 9 класу (Наровлянський, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Основи правознавства 9 клас Наровлянський 2022 в pdf форматі.pdf",
    "fileSizeBytes": 5056898,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-793",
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
    "id": "book-9-794",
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
    "id": "book-9-795",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-9-klas-rolik-2026",
    "urlSlug": "rolik-2026",
    "title": "Підприємництво і фінансова грамотність 9 клас (Ролік, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 9 класу (Ролік, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Підприємництво і фінансова грамотність 9 клас Ролік 2026.pdf",
    "fileSizeBytes": 31791136,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-796",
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
    "id": "book-9-797",
    "slug": "pravoznavstvo-9-klas-vasylkiv-2026",
    "urlSlug": "vasylkiv-2026",
    "title": "Правознавство 9 клас (Васильків, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Правознавство» для 9 класу (Васильків, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Правознавство 9 клас Васильків 2026.pdf",
    "fileSizeBytes": 4935949,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-798",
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
    "id": "book-9-799",
    "slug": "pravoznavstvo-9-klas-narovlianskyi-2026",
    "urlSlug": "narovlianskyi-2026",
    "title": "Правознавство 9 клас (Наровлянський, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Правознавство» для 9 класу (Наровлянський, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Правознавство 9 клас Наровлянський 2026.pdf",
    "fileSizeBytes": 26541424,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-800",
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
    "id": "book-9-801",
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
    "id": "book-9-802",
    "slug": "tekhnolohii-9-klas-tereshchuk-2026",
    "urlSlug": "tereshchuk-2026",
    "title": "Технології 9 клас (Терещук, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Технології» для 9 класу (Терещук, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Технології 9 клас Терещук 2026.pdf",
    "fileSizeBytes": 32493309,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-803",
    "slug": "ukrainska-literatura-9-klas-avramenko-2017-v-pdf-formati",
    "urlSlug": "avramenko-2017-v-pdf-formati",
    "title": "Українська література 9 клас (Авраменко, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська література",
    "subjectSlug": "ukrainska-literatura",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Авраменко, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Авраменко 2017 в pdf форматі.pdf",
    "fileSizeBytes": 6800496,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-804",
    "slug": "ukrainska-literatura-9-klas-avramenko-2022-v-pdf-formati",
    "urlSlug": "avramenko-2022-v-pdf-formati",
    "title": "Українська література 9 клас (Авраменко, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Авраменко, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Авраменко 2022 в pdf форматі.pdf",
    "fileSizeBytes": 11155611,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-805",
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
    "id": "book-9-806",
    "slug": "ukrainska-literatura-9-klas-avramenko-2026",
    "urlSlug": "avramenko-2026",
    "title": "Українська література 9 клас (Авраменко, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Авраменко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Авраменко 2026.pdf",
    "fileSizeBytes": 35344606,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-807",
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
    "id": "book-9-808",
    "slug": "ukrainska-literatura-9-klas-zabolotnyi-2026",
    "urlSlug": "zabolotnyi-2026",
    "title": "Українська література 9 клас (Заболотний, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Українська література» для 9 класу (Заболотний, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська література 9 клас Заболотний 2026.pdf",
    "fileSizeBytes": 10139434,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-809",
    "slug": "ukrainska-mova-9-klas-avramenko-2017-v-pdf-formati",
    "urlSlug": "avramenko-2017-v-pdf-formati",
    "title": "Українська мова 9 клас (Авраменко, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Авраменко"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Авраменко, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Авраменко 2017 в pdf форматі.pdf",
    "fileSizeBytes": 9451487,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-810",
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
    "id": "book-9-811",
    "slug": "ukrainska-mova-9-klas-avramenko-2026",
    "urlSlug": "avramenko-2026",
    "title": "Українська мова 9 клас (Авраменко, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Авраменко, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Авраменко 2026.pdf",
    "fileSizeBytes": 97978113,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-812",
    "slug": "ukrainska-mova-9-klas-zabolotnyi-2017-v-pdf-formati",
    "urlSlug": "zabolotnyi-2017-v-pdf-formati",
    "title": "Українська мова 9 клас (Заболотний, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Українська мова",
    "subjectSlug": "ukrainska-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Заболотний"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Заболотний, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Заболотний 2017 в pdf форматі.pdf",
    "fileSizeBytes": 7589504,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-813",
    "slug": "ukrainska-mova-9-klas-zabolotnyi-2022-v-pdf-formati",
    "urlSlug": "zabolotnyi-2022-v-pdf-formati",
    "title": "Українська мова 9 клас (Заболотний, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Заболотний, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Заболотний 2022 в pdf форматі.pdf",
    "fileSizeBytes": 37329528,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-814",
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
    "id": "book-9-815",
    "slug": "ukrainska-mova-9-klas-zabolotnyi-2026",
    "urlSlug": "zabolotnyi-2026",
    "title": "Українська мова 9 клас (Заболотний, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Українська мова» для 9 класу (Заболотний, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Українська мова 9 клас Заболотний 2026.pdf",
    "fileSizeBytes": 22899188,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-816",
    "slug": "fizyka-9-klas-bariakhtar-2022-v-pdf-formati",
    "urlSlug": "bariakhtar-2022-v-pdf-formati",
    "title": "Фізика 9 клас (Бар’яхтар, 2022, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Фізика",
    "subjectSlug": "fizyka",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Бар’яхтар"
    ],
    "year": 2022,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Фізика» для 9 класу (Бар’яхтар, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Фізика 9 клас Бар’яхтар 2022 в pdf форматі.pdf",
    "fileSizeBytes": 16137514,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-817",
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
    "id": "book-9-818",
    "slug": "frantsuzka-mova-9-klas-chumak-2017-v-pdf-formati",
    "urlSlug": "chumak-2017-v-pdf-formati",
    "title": "Французька мова 9 клас (Чумак, 2017, в pdf форматі)",
    "type": "TEXTBOOK",
    "subjectName": "Французька мова",
    "subjectSlug": "frantsuzka-mova",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Чумак"
    ],
    "year": 2017,
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Французька мова» для 9 класу (Чумак, 2017, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 9 клас Чумак 2017 в pdf форматі.pdf",
    "fileSizeBytes": 17614279,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-819",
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
    "id": "book-9-820",
    "slug": "frantsuzka-mova-9-klas-chumak-2026",
    "urlSlug": "chumak-2026",
    "title": "Французька мова 9 клас (Чумак, 2026)",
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
    "part": null,
    "description": "Офіційний шкільний підручник «Французька мова» для 9 класу (Чумак, 2026). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Французька мова 9 клас Чумак 2026.pdf",
    "fileSizeBytes": 21849403,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-821",
    "slug": "khimiia-9-klas-hryhorovych-2022-v-pdf-formati",
    "urlSlug": "hryhorovych-2022-v-pdf-formati",
    "title": "Хімія 9 клас (Григорович, 2022, в pdf форматі)",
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
    "part": "в pdf форматі",
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Григорович, 2022, в pdf форматі). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Завантажити підручник Хімія 9 клас Григорович 2022 в pdf форматі.pdf",
    "fileSizeBytes": 17531476,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-822",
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
    "id": "book-9-823",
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
    "id": "book-9-824",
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
    "id": "book-9-825",
    "slug": "zdorovia-bezpeka-ta-dobrobut-9-klas-shyian-2023-ch-2",
    "urlSlug": "shyian-2023-ch-2-2",
    "title": "Здоров’я, безпека та добробут 9 клас (Шиян, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Здоров’я, безпека та добробут",
    "subjectSlug": "zdorovia-bezpeka-ta-dobrobut",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Шиян"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Здоров’я, безпека та добробут» для 9 класу (Шиян, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Здоров’я, безпека та добробут 9 клас Шиян_part2.pdf",
    "fileSizeBytes": 20040438,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-826",
    "slug": "istoriia-ukrainy-9-klas-halimov-2023-ch-2",
    "urlSlug": "halimov-2023-ch-2-2",
    "title": "Історія України 9 клас (Галімов, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Історія України",
    "subjectSlug": "istoriia-ukrainy",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Галімов"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Історія України» для 9 класу (Галімов, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Історія України 9 клас Галімов_part2.pdf",
    "fileSizeBytes": 64394352,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-827",
    "slug": "nimetska-mova-9-klas-sotnykova-2023-5-rik-navchannia-ch-2",
    "urlSlug": "sotnykova-2023-5-rik-navchannia-ch-2",
    "title": "Німецька мова 9 клас (Сотникова, 2023, 5 рік навчання ч.2)",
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
    "part": "5 рік навчання ч.2",
    "description": "Офіційний шкільний підручник «Німецька мова» для 9 класу (Сотникова, 2023, 5 рік навчання ч.2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Німецька мова 9 клас Сотникова 5 рік навчання_part2.pdf",
    "fileSizeBytes": 11702352,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-828",
    "slug": "pidpryiemnytstvo-i-finansova-hramotnist-9-klas-plastun-2023-ch-2",
    "urlSlug": "plastun-2023-ch-2-2",
    "title": "Підприємництво і фінансова грамотність 9 клас (Пластун, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Підприємництво і фінансова грамотність",
    "subjectSlug": "pidpryiemnytstvo-i-finansova-hramotnist",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Пластун"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Підприємництво і фінансова грамотність» для 9 класу (Пластун, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Підприємництво і фінансова грамотність 9 клас Пластун_part2.pdf",
    "fileSizeBytes": 29341029,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-829",
    "slug": "pryrodnychi-nauky-9-klas-mandrenko-2023-ch-2",
    "urlSlug": "mandrenko-2023-ch-2-2",
    "title": "Природничі науки 9 клас (Мандренко, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Природничі науки",
    "subjectSlug": "pryrodnychi-nauky",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Мандренко"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Природничі науки» для 9 класу (Мандренко, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Природничі науки 9 клас Мандренко_part2.pdf",
    "fileSizeBytes": 22796112,
    "gdzCount": 0,
    "viewsCount": 0
  },
  {
    "id": "book-9-830",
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
    "id": "book-9-831",
    "slug": "khimiia-9-klas-hryhorovych-2023-ch-2",
    "urlSlug": "hryhorovych-2023-ch-2-5",
    "title": "Хімія 9 клас (Григорович, 2023, Частина 2)",
    "type": "TEXTBOOK",
    "subjectName": "Хімія",
    "subjectSlug": "khimiia",
    "gradeNumbers": [
      9
    ],
    "authorNames": [
      "Григорович"
    ],
    "year": 2023,
    "part": "Частина 2",
    "description": "Офіційний шкільний підручник «Хімія» для 9 класу (Григорович, 2023, Частина 2). Доступний для читання онлайн та завантаження у PDF.",
    "fileName": "Хімія 9 клас Григорович_part2.pdf",
    "fileSizeBytes": 43593147,
    "gdzCount": 0,
    "viewsCount": 0
  }
];

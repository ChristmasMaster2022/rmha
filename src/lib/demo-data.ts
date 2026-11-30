import { slugifyTaskNumber, slugifyUk } from "./translit";

export interface DemoGrade {
  number: number;
  slug: string;
  name: string;
}

export interface DemoSubject {
  name: string;
  slug: string;
  color: string;
  icon: string;
  sortOrder: number;
}

export interface DemoGdzTask {
  number: string;
  slug: string;
  sectionTitle: string;
  bookPage: number;
  textMarkdown: string;
}

export interface DemoBook {
  title: string;
  slug: string;
  type: "TEXTBOOK" | "WORKBOOK";
  year: number;
  part?: string;
  description: string;
  subjectSlug: string;
  publisherName: string;
  authorNames: string[];
  gradeNumbers: number[];
  viewsCount: number;
  sections: string[];
  tasks: DemoGdzTask[];
}

export const DEMO_GRADES: DemoGrade[] = Array.from({ length: 11 }, (_, idx) => {
  const num = idx + 1;
  return {
    number: num,
    slug: `${num}-klas`,
    name: `${num} клас`,
  };
});

export const DEMO_SUBJECTS: DemoSubject[] = [
  { name: "Алгебра", slug: "algebra", color: "#1E40AF", icon: "Calculator", sortOrder: 1 },
  { name: "Геометрія", slug: "heometriia", color: "#1D4ED8", icon: "Compass", sortOrder: 2 },
  { name: "Українська мова", slug: "ukrainska-mova", color: "#0F766E", icon: "BookOpen", sortOrder: 3 },
  { name: "Українська література", slug: "ukrainska-literatura", color: "#9A3412", icon: "Feather", sortOrder: 4 },
  { name: "Англійська мова", slug: "anhliiska-mova", color: "#3730A3", icon: "Languages", sortOrder: 5 },
  { name: "Фізика", slug: "fizyka", color: "#0369A1", icon: "Atom", sortOrder: 6 },
  { name: "Хімія", slug: "khimiia", color: "#15803D", icon: "FlaskConical", sortOrder: 7 },
  { name: "Біологія", slug: "biolohiia", color: "#166534", icon: "Leaf", sortOrder: 8 },
  { name: "Географія", slug: "heohrafiia", color: "#047857", icon: "Globe", sortOrder: 9 },
  { name: "Історія України", slug: "istoriia-ukrainy", color: "#B45309", icon: "Landmark", sortOrder: 10 },
  { name: "Всесвітня історія", slug: "vsesvitnia-istoriia", color: "#7C2D12", icon: "ScrollText", sortOrder: 11 },
  { name: "Інформатика", slug: "informatyka", color: "#334155", icon: "Laptop", sortOrder: 12 },
];

export const DEMO_PUBLISHERS = [
  "Генеза",
  "Гімназія",
  "Грамота",
  "Ранок",
  "Лібра Терра",
  "Астон",
];

export const DEMO_AUTHORS = [
  "Істер О. С.",
  "Мерзляк А. Г.",
  "Полонський В. Б.",
  "Якір М. С.",
  "Авраменко О. М.",
  "Карпюк О. Д.",
  "Бар'яхтар В. Г.",
  "Довгий С. О.",
  "Попель П. П.",
  "Крикля Л. С.",
  "Ривкінд Й. Я.",
  "Лисенко Т. І.",
];

export const DEMO_BOOKS: DemoBook[] = [
  {
    title: "Алгебра 8 клас",
    slug: "alhebra-8-klas-ister-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "Підручник з алгебри для 8 класу закладів загальної середньої освіти (О. С. Істер). Містить теорію, вправи різних рівнів складності та приклади розв'язань.",
    subjectSlug: "algebra",
    publisherName: "Генеза",
    authorNames: ["Істер О. С."],
    gradeNumbers: [8],
    viewsCount: 1480,
    sections: [
      "Розділ 1. Раціональні вирази",
      "Розділ 2. Квадратні корені. Дійсні числа",
      "Розділ 3. Квадратні рівняння",
    ],
    tasks: [
      {
        number: "1",
        slug: slugifyTaskNumber("1"),
        sectionTitle: "Розділ 1. Раціональні вирази",
        bookPage: 8,
        textMarkdown:
          "Визначте, які з наведених виразів є цілими, а які — дробовими:\n\n1. $3x^2 - 5x + 1$ — **цілий вираз** (немає ділення на змінну).\n2. $\\dfrac{x + 4}{x - 2}$ — **дробовий вираз** (у знаменнику є змінна $x$).",
      },
      {
        number: "12(а)",
        slug: slugifyTaskNumber("12(а)"),
        sectionTitle: "Розділ 1. Раціональні вирази",
        bookPage: 11,
        textMarkdown:
          "Скоротіть раціональний дріб:\n\n$$\\frac{15a^3b^2}{25a^2b^4} = \\frac{3a}{5b^2}$$\n\n**Відповідь:** $\\dfrac{3a}{5b^2}$ (при $a \\neq 0, b \\neq 0$).",
      },
      {
        number: "3.15",
        slug: slugifyTaskNumber("3.15"),
        sectionTitle: "Розділ 2. Квадратні корені. Дійсні числа",
        bookPage: 94,
        textMarkdown:
          "Обчисліть значення виразу:\n\n$$\\sqrt{36 \\cdot 0{,}49} - \\sqrt{169} = 6 \\cdot 0{,}7 - 13 = 4{,}2 - 13 = -8{,}8$$\n\n**Відповідь:** $-8{,}8$.",
      },
      {
        number: "345",
        slug: slugifyTaskNumber("345"),
        sectionTitle: "Розділ 3. Квадратні рівняння",
        bookPage: 162,
        textMarkdown:
          "Розв'яжіть квадратне рівняння $x^2 - 5x + 6 = 0$:\n\n1. Знайдемо дискримінант:\n$$D = b^2 - 4ac = (-5)^2 - 4 \\cdot 1 \\cdot 6 = 25 - 24 = 1 > 0$$\n2. Корені рівняння:\n$$x_1 = \\frac{5 - \\sqrt{1}}{2} = 2, \\quad x_2 = \\frac{5 + \\sqrt{1}}{2} = 3$$\n\n**Відповідь:** $2;\\; 3$.",
      },
      {
        number: "346",
        slug: slugifyTaskNumber("346"),
        sectionTitle: "Розділ 3. Квадратні рівняння",
        bookPage: 162,
        textMarkdown:
          "Розв'яжіть рівняння $2x^2 + 3x - 2 = 0$:\n\n$$D = 3^2 - 4 \\cdot 2 \\cdot (-2) = 9 + 16 = 25$$\n$$x_1 = \\frac{-3 - 5}{4} = -2, \\quad x_2 = \\frac{-3 + 5}{4} = 0{,}5$$\n\n**Відповідь:** $-2;\\; 0{,}5$.",
      },
      {
        number: "347",
        slug: slugifyTaskNumber("347"),
        sectionTitle: "Розділ 3. Квадратні рівняння",
        bookPage: 163,
        textMarkdown:
          "За теоремою Вієта для зведеного рівняння $x^2 + px + q = 0$:\n\nЯкщо $x_1 = -4$ та $x_2 = 7$, то:\n$$p = -(x_1 + x_2) = -(-4 + 7) = -3, \\quad q = x_1 \\cdot x_2 = -28$$\n\n**Відповідь:** $x^2 - 3x - 28 = 0$.",
      },
    ],
  },
  {
    title: "Алгебра 8 клас. Робочий зошит",
    slug: "alhebra-8-klas-robochyi-zoshyt-merzliak-2022",
    type: "WORKBOOK",
    year: 2022,
    part: "Частина 1",
    description:
      "Робочий зошит для самостійної та класної роботи з алгебри у 8 класі (Мерзляк, Полонський, Якір).",
    subjectSlug: "algebra",
    publisherName: "Гімназія",
    authorNames: ["Мерзляк А. Г.", "Полонський В. Б.", "Якір М. С."],
    gradeNumbers: [8],
    viewsCount: 920,
    sections: ["Самостійна робота №1", "Самостійна робота №2"],
    tasks: [
      {
        number: "1",
        slug: slugifyTaskNumber("1"),
        sectionTitle: "Самостійна робота №1",
        bookPage: 4,
        textMarkdown:
          "При яких значеннях змінної має зміст дріб $\\dfrac{x + 1}{x - 7}$?\n\nЗнаменник не може дорівнювати нулю: $x - 7 \\neq 0 \\Rightarrow x \\neq 7$.\n\n**Відповідь:** при всіх $x \\neq 7$.",
      },
      {
        number: "2(а)",
        slug: slugifyTaskNumber("2(а)"),
        sectionTitle: "Самостійна робота №1",
        bookPage: 5,
        textMarkdown:
          "Виконайте додавання дробів:\n\n$$\\frac{2a}{a - 3} + \\frac{-6}{a - 3} = \\frac{2(a - 3)}{a - 3} = 2$$",
      },
      {
        number: "14",
        slug: slugifyTaskNumber("14"),
        sectionTitle: "Самостійна робота №2",
        bookPage: 16,
        textMarkdown:
          "Спростіть вираз: $(\\sqrt{5} - 2)(\\sqrt{5} + 2) = (\\sqrt{5})^2 - 2^2 = 5 - 4 = 1$.",
      },
    ],
  },
  {
    title: "Геометрія 8 клас",
    slug: "heometriia-8-klas-ister-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "Підручник із геометрії для 8 класу (О. С. Істер): чотирикутники, подібність трикутників, розв'язування прямокутних трикутників і площі многокутників.",
    subjectSlug: "heometriia",
    publisherName: "Генеза",
    authorNames: ["Істер О. С."],
    gradeNumbers: [8],
    viewsCount: 1120,
    sections: [
      "Розділ 1. Чотирикутники",
      "Розділ 3. Розв'язування прямокутних трикутників",
      "Розділ 4. Многокутники. Площі многокутників",
    ],
    tasks: [
      {
        number: "15",
        slug: slugifyTaskNumber("15"),
        sectionTitle: "Розділ 1. Чотирикутники",
        bookPage: 14,
        textMarkdown:
          "Сума кутів опуклого чотирикутника дорівнює $360^\\circ$. Якщо три кути дорівнюють $70^\\circ$, $110^\\circ$ і $85^\\circ$, то четвертий кут:\n\n$$\\angle D = 360^\\circ - (70^\\circ + 110^\\circ + 85^\\circ) = 95^\\circ$$",
      },
      {
        number: "420",
        slug: slugifyTaskNumber("420"),
        sectionTitle: "Розділ 3. Розв'язування прямокутних трикутників",
        bookPage: 122,
        textMarkdown:
          "За теоремою Піфагора у прямокутному трикутнику з катетами $a = 6$ см та $b = 8$ см знайдемо гіпотенузу $c$:\n\n$$c = \\sqrt{a^2 + b^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\text{ см}$$\n\n**Відповідь:** $10$ см.",
      },
      {
        number: "512",
        slug: slugifyTaskNumber("512"),
        sectionTitle: "Розділ 4. Многокутники. Площі многокутників",
        bookPage: 158,
        textMarkdown:
          "Площа трапеції з основами $a = 10$ см, $b = 14$ см та висотою $h = 5$ см:\n\n$$S = \\frac{a + b}{2} \\cdot h = \\frac{10 + 14}{2} \\cdot 5 = 12 \\cdot 5 = 60\\text{ см}^2$$",
      },
      {
        number: "513",
        slug: slugifyTaskNumber("513"),
        sectionTitle: "Розділ 4. Многокутники. Площі многокутників",
        bookPage: 158,
        textMarkdown:
          "Площа паралелограма $S = a \\cdot h_a = 12 \\cdot 7 = 84\\text{ см}^2$.",
      },
    ],
  },
  {
    title: "Українська мова 8 клас",
    slug: "ukrainska-mova-8-klas-avramenko-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "Підручник із синтаксису простого речення для 8 класу (О. М. Авраменко) із практичними вправами та мовними розборами.",
    subjectSlug: "ukrainska-mova",
    publisherName: "Грамота",
    authorNames: ["Авраменко О. М."],
    gradeNumbers: [8],
    viewsCount: 1310,
    sections: ["Словосполучення і речення", "Односкладні речення"],
    tasks: [
      {
        number: "24",
        slug: slugifyTaskNumber("24"),
        sectionTitle: "Словосполучення і речення",
        bookPage: 19,
        textMarkdown:
          "Випишіть словосполучення з головним словом іменником:\n\n- *теплий вітер* (вітер — головне слово, іменник)\n- *дорога до школи* (дорога — головне слово, іменник)\n- *ранкова роса* (роса — головне слово, іменник)",
      },
      {
        number: "102(б)",
        slug: slugifyTaskNumber("102(б)"),
        sectionTitle: "Односкладні речення",
        bookPage: 74,
        textMarkdown:
          "Визначте тип односкладного речення: *«Любіть Україну у сні й наяву…»* — **означено-особове речення** (присудок виражений дієсловом у наказовому способі 2-ї особи множини).",
      },
      {
        number: "118",
        slug: slugifyTaskNumber("118"),
        sectionTitle: "Односкладні речення",
        bookPage: 82,
        textMarkdown:
          "Підкресліть граматичну основу у реченні *«Надворі швидко смеркає»*: головний член — **смеркає** (безособове речення).",
      },
    ],
  },
  {
    title: "Англійська мова 8 клас",
    slug: slugifyTaskNumber("Англійська мова 8 клас Карпюк 2021") || "anhliiska-mova-8-klas-karpiuk-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "English 8 (Oksana Karpyuk). Граматичні правила, вправи на лексику, читання й письмове мовлення для 8 класу.",
    subjectSlug: "anhliiska-mova",
    publisherName: "Лібра Терра",
    authorNames: ["Карпюк О. Д."],
    gradeNumbers: [8],
    viewsCount: 840,
    sections: ["Unit 1. It's Your Life", "Unit 2. Your School Time"],
    tasks: [
      {
        number: "1",
        slug: slugifyTaskNumber("1"),
        sectionTitle: "Unit 1. It's Your Life",
        bookPage: 12,
        textMarkdown:
          "Complete the sentences with Present Simple or Present Continuous:\n\n1. She usually **wakes up** at 7 a.m.\n2. Look! They **are playing** basketball in the yard.\n3. My friends **don't like** waking up early on Sundays.",
      },
      {
        number: "4",
        slug: slugifyTaskNumber("4"),
        sectionTitle: "Unit 2. Your School Time",
        bookPage: 34,
        textMarkdown:
          "Match the school subjects with their descriptions:\n\n- **Algebra** — solving equations and working with functions.\n- **Physics** — studying motion, energy, and electricity.\n- **Geography** — learning about continents, climate, and maps.",
      },
      {
        number: "7",
        slug: slugifyTaskNumber("7"),
        sectionTitle: "Unit 2. Your School Time",
        bookPage: 37,
        textMarkdown:
          "Write a short paragraph (5–6 sentences) about your school timetable using *have to* and *should*.",
      },
    ],
  },
  {
    title: "Фізика 8 клас",
    slug: "fizyka-8-klas-bariakhtar-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "Підручник з фізики для 8 класу за редакцією В. Г. Бар'яхтара, С. О. Довгого. Теплові та електричні явища.",
    subjectSlug: "fizyka",
    publisherName: "Ранок",
    authorNames: ["Бар'яхтар В. Г.", "Довгий С. О."],
    gradeNumbers: [8],
    viewsCount: 990,
    sections: ["Розділ 1. Теплові явища", "Розділ 2. Електричні явища"],
    tasks: [
      {
        number: "7.3",
        slug: slugifyTaskNumber("7.3"),
        sectionTitle: "Розділ 1. Теплові явища",
        bookPage: 38,
        textMarkdown:
          "Яка кількість теплоти потрібна для нагрівання $2\\text{ кг}$ води від $20^\\circ\\text{C}$ до $70^\\circ\\text{C}$?\n\n$$Q = c \\cdot m \\cdot \\Delta t = 4200 \\cdot 2 \\cdot (70 - 20) = 420\\,000\\text{ Дж} = 420\\text{ кДж}$$",
      },
      {
        number: "28.1",
        slug: slugifyTaskNumber("28.1"),
        sectionTitle: "Розділ 2. Електричні явища",
        bookPage: 149,
        textMarkdown:
          "За законом Ома для ділянки кола при напрузі $U = 12\\text{ В}$ та опорі $R = 4\\text{ Ом}$:\n\n$$I = \\frac{U}{R} = \\frac{12}{4} = 3\\text{ А}$$",
      },
      {
        number: "28.2",
        slug: slugifyTaskNumber("28.2"),
        sectionTitle: "Розділ 2. Електричні явища",
        bookPage: 149,
        textMarkdown:
          "Загальний опір двох послідовно з'єднаних резисторів $R_1 = 5\\text{ Ом}$ і $R_2 = 7\\text{ Ом}$:\n\n$$R = R_1 + R_2 = 5 + 7 = 12\\text{ Ом}$$",
      },
    ],
  },
  {
    title: "Хімія 8 клас",
    slug: "khimiia-8-klas-popel-2021",
    type: "TEXTBOOK",
    year: 2021,
    description:
      "Підручник із хімії для 8 класу (П. П. Попель, Л. С. Крикля): кількість речовини, хімічний зв'язок та основні класи неорганічних сполук.",
    subjectSlug: "khimiia",
    publisherName: "Ранок",
    authorNames: ["Попель П. П.", "Крикля Л. С."],
    gradeNumbers: [8],
    viewsCount: 680,
    sections: ["Кількість речовини. Розрахунки за формулами", "Основні класи неорганічних сполук"],
    tasks: [
      {
        number: "134",
        slug: slugifyTaskNumber("134"),
        sectionTitle: "Кількість речовини. Розрахунки за формулами",
        bookPage: 102,
        textMarkdown:
          "Обчисліть кількість речовини вуглекислого газу $\\text{CO}_2$ масою $88\\text{ г}$:\n\n$$M(\\text{CO}_2) = 12 + 2 \\cdot 16 = 44\\text{ г/моль}$$\n$$n(\\text{CO}_2) = \\frac{m}{M} = \\frac{88}{44} = 2\\text{ моль}$$",
      },
      {
        number: "205",
        slug: slugifyTaskNumber("205"),
        sectionTitle: "Основні класи неорганічних сполук",
        bookPage: 156,
        textMarkdown:
          "Складіть рівняння реакції нейтралізації між натрій гідроксидом і хлоридною кислотою:\n\n$$\\text{NaOH} + \\text{HCl} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}$$",
      },
    ],
  },
  {
    title: "Інформатика 8 клас. Робочий зошит",
    slug: "informatyka-8-klas-robochyi-zoshyt-ryvkind-2022",
    type: "WORKBOOK",
    year: 2022,
    description:
      "Робочий зошит із завданнями з кодування даних, алгоритмів та програмування мовою Python для 8 класу.",
    subjectSlug: "informatyka",
    publisherName: "Генеза",
    authorNames: ["Ривкінд Й. Я.", "Лисенко Т. І."],
    gradeNumbers: [8],
    viewsCount: 540,
    sections: ["Кодування даних", "Алгоритми та програми"],
    tasks: [
      {
        number: "5",
        slug: slugifyTaskNumber("5"),
        sectionTitle: "Кодування даних",
        bookPage: 9,
        textMarkdown:
          "Переведіть двійкове число $101101_2$ у десяткову систему числення:\n\n$$1\\cdot2^5 + 0\\cdot2^4 + 1\\cdot2^3 + 1\\cdot2^2 + 0\\cdot2^1 + 1\\cdot2^0 = 32 + 8 + 4 + 1 = 45_{10}$$",
      },
      {
        number: "19",
        slug: slugifyTaskNumber("19"),
        sectionTitle: "Алгоритми та програми",
        bookPage: 27,
        textMarkdown:
          "Приклад циклу `for` для обчислення суми чисел від $1$ до $n$ у Python:\n\n```python\nn = int(input())\ns = sum(range(1, n + 1))\nprint(s)\n```",
      },
    ],
  },
];

export function makeBookSlugPreview(title: string, year: number): string {
  return slugifyUk(`${title} ${year}`);
}

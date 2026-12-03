"use client";

type DiagramKind =
  | "supplementary-angles"
  | "parallel-lines"
  | "right-triangle"
  | "parallelogram"
  | "trapezoid"
  | "circle"
  | "parabola"
  | "hyperbola"
  | "physics-force";

export function detectDiagramKind(
  subjectSlug: string,
  text: string,
  sectionTitle?: string | null
): DiagramKind | null {
  const hay = `${sectionTitle ?? ""} ${text}`.toLowerCase();
  if (subjectSlug === "heometriia" || subjectSlug === "matematyka") {
    if (hay.includes("суміжн") || hay.includes("вертикальн")) return "supplementary-angles";
    if (hay.includes("січна") || hay.includes("\\parallel")) return "parallel-lines";
    if (
      hay.includes("піфагор") ||
      hay.includes("гіпотенуз") ||
      /прямокутн(?:ий|ого|ому|им|і|их)\s+трикутн/.test(hay)
    ) {
      return "right-triangle";
    }
    if (hay.includes("паралелограм") || hay.includes("ромб")) return "parallelogram";
    if (hay.includes("трапец")) return "trapezoid";
    if (hay.includes("коло") || hay.includes("вписан") || hay.includes("описан")) return "circle";
  }
  if (subjectSlug === "alhebra") {
    if (hay.includes("парабола") || hay.includes("y = x^2") || hay.includes("y = x²")) return "parabola";
    if (hay.includes("гіпербола") || hay.includes("\\frac{k}{x}") || hay.includes("k/x")) return "hyperbola";
  }
  if (subjectSlug === "fizyka") {
    const isElectricity =
      /сил[аиу]\s+струм|напруг|опір|ампер|вольт|ом\b|електрич|резистор|конденсатор/.test(hay);
    if (
      !isElectricity &&
      (/\bсил[аиу]?\b/.test(hay) || hay.includes("швидкіст") || hay.includes("ньютон") || hay.includes("м/с"))
    ) {
      return "physics-force";
    }
  }
  return null;
}

const LABELS: Record<DiagramKind, string> = {
  "supplementary-angles": "Схема: суміжні кути (α + β = 180°)",
  "parallel-lines": "Схема: паралельні прямі та січна",
  "right-triangle": "Схема: прямокутний трикутник (a² + b² = c²)",
  parallelogram: "Схема: паралелограм ABCD",
  trapezoid: "Схема: трапеція з основами a і b",
  circle: "Схема: вписаний кут і коло",
  parabola: "Графік: парабола y = x²",
  hyperbola: "Графік: гіпербола y = k/x",
  "physics-force": "Схема: напрямок сил та руху",
};

export function GdzDiagram({
  subjectSlug,
  textMarkdown,
  sectionTitle,
}: {
  subjectSlug: string;
  textMarkdown: string | null;
  sectionTitle: string | null;
}) {
  if (!textMarkdown) return null;
  const kind = detectDiagramKind(subjectSlug, textMarkdown, sectionTitle);
  if (!kind) return null;

  return (
    <div className="rounded-[24px] border border-[var(--border)] bg-[var(--m3-surface-container-low)] p-4">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
        {LABELS[kind]}
      </p>
      <svg
        viewBox="0 0 260 120"
        className="h-28 w-full max-w-[260px] text-[var(--text)]"
        role="img"
        aria-label={LABELS[kind]}
      >
        {kind === "supplementary-angles" && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="20" y1="95" x2="240" y2="95" />
            <line x1="125" y1="95" x2="185" y2="25" stroke="var(--accent)" />
            <path d="M98 95 A28 28 0 0 1 144 73" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="80" y="75" fontSize="13" fill="currentColor" stroke="none">α</text>
            <text x="155" y="82" fontSize="13" fill="currentColor" stroke="none">β</text>
          </g>
        )}
        {kind === "parallel-lines" && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="20" y1="35" x2="230" y2="35" />
            <line x1="20" y1="85" x2="230" y2="85" />
            <line x1="80" y1="108" x2="170" y2="12" stroke="var(--accent)" />
            <text x="24" y="28" fontSize="12" fill="currentColor" stroke="none">a</text>
            <text x="24" y="78" fontSize="12" fill="currentColor" stroke="none">b</text>
            <text x="174" y="22" fontSize="12" fill="var(--accent)" stroke="none">c</text>
          </g>
        )}
        {kind === "right-triangle" && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="40,100 40,25 210,100" stroke="var(--accent)" />
            <polyline points="40,86 54,86 54,100" strokeWidth="1.5" />
            <text x="25" y="65" fontSize="12" fill="currentColor" stroke="none">a</text>
            <text x="120" y="114" fontSize="12" fill="currentColor" stroke="none">b</text>
            <text x="132" y="56" fontSize="12" fill="var(--accent)" stroke="none">c</text>
          </g>
        )}
        {kind === "parallelogram" && (
          <g fill="none" stroke="var(--accent)" strokeWidth="2">
            <polygon points="55,28 215,28 185,95 25,95" />
            <text x="44" y="22" fontSize="11" fill="currentColor" stroke="none">B</text>
            <text x="218" y="25" fontSize="11" fill="currentColor" stroke="none">C</text>
            <text x="188" y="108" fontSize="11" fill="currentColor" stroke="none">D</text>
            <text x="14" y="108" fontSize="11" fill="currentColor" stroke="none">A</text>
          </g>
        )}
        {kind === "trapezoid" && (
          <g fill="none" stroke="var(--accent)" strokeWidth="2">
            <polygon points="75,28 175,28 220,95 35,95" />
            <line x1="75" y1="28" x2="75" y2="95" stroke="currentColor" strokeDasharray="4 3" strokeWidth="1.4" />
            <text x="120" y="21" fontSize="11" fill="currentColor" stroke="none">a</text>
            <text x="120" y="110" fontSize="11" fill="currentColor" stroke="none">b</text>
            <text x="80" y="65" fontSize="11" fill="currentColor" stroke="none">h</text>
          </g>
        )}
        {kind === "circle" && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="130" cy="60" r="44" />
            <circle cx="130" cy="60" r="2.5" fill="currentColor" />
            <polyline points="92,82 130,16 168,82" stroke="var(--accent)" />
            <text x="134" y="64" fontSize="11" fill="currentColor" stroke="none">O</text>
          </g>
        )}
        {kind === "parabola" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="20" y1="95" x2="240" y2="95" />
            <line x1="130" y1="10" x2="130" y2="112" />
            <path d="M65 20 Q130 165 195 20" stroke="var(--accent)" strokeWidth="2.2" />
          </g>
        )}
        {kind === "hyperbola" && (
          <g fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="20" y1="60" x2="240" y2="60" />
            <line x1="130" y1="8" x2="130" y2="112" />
            <path d="M138 14 Q146 52 220 55" stroke="var(--accent)" strokeWidth="2.2" />
            <path d="M40 65 Q114 68 122 106" stroke="var(--accent)" strokeWidth="2.2" />
          </g>
        )}
        {kind === "physics-force" && (
          <g fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="95" y="46" width="60" height="36" rx="6" fill="var(--surface)" />
            <line x1="155" y1="64" x2="220" y2="64" stroke="var(--accent)" />
            <polyline points="210,58 220,64 210,70" stroke="var(--accent)" />
            <line x1="125" y1="82" x2="125" y2="110" />
            <polyline points="120,103 125,110 130,103" />
            <text x="180" y="56" fontSize="12" fill="var(--accent)" stroke="none">F</text>
            <text x="132" y="106" fontSize="11" fill="currentColor" stroke="none">mg</text>
          </g>
        )}
      </svg>
    </div>
  );
}

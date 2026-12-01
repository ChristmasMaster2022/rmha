import { useId } from "react";
import {
  getSubjectPatternVariant,
  type SubjectPatternVariant,
} from "@/lib/subject-patterns";

export function renderPatternTiles(variant: SubjectPatternVariant) {
  switch (variant) {
    case "math":
      return (
        <pattern
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          {/* Шкільна клітинка 24x24 */}
          <path
            d="M24 0V96 M48 0V96 M72 0V96 M96 0V96 M0 24H96 M0 48H96 M0 72H96 M0 96H96"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.45"
          />
          <text
            x="8"
            y="18"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.85"
          >
            x²
          </text>
          <text
            x="56"
            y="42"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.75"
          >
            √a
          </text>
          <text
            x="14"
            y="67"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.7"
          >
            π
          </text>
          <polygon
            points="58,86 72,62 84,86"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.75"
          />
        </pattern>
      );

    case "lines":
      return (
        <pattern width="120" height="72" patternUnits="userSpaceOnUse">
          <path
            d="M0 18H120 M0 36H120 M0 54H120 M0 72H120"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.75"
            opacity="0.45"
          />
          <text
            x="14"
            y="31"
            fontSize="12"
            fontStyle="italic"
            fill="currentColor"
            opacity="0.75"
          >
            Аа
          </text>
          <text
            x="76"
            y="66"
            fontSize="13"
            fontFamily="serif"
            fill="currentColor"
            opacity="0.65"
          >
            « »
          </text>
        </pattern>
      );

    case "physics":
      return (
        <pattern width="112" height="112" patternUnits="userSpaceOnUse">
          <path
            d="M28 0V112 M56 0V112 M84 0V112 M0 28H112 M0 56H112 M0 84H112"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.35"
          />
          <ellipse
            cx="36"
            cy="36"
            rx="18"
            ry="7"
            transform="rotate(-25 36 36)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <ellipse
            cx="36"
            cy="36"
            rx="18"
            ry="7"
            transform="rotate(35 36 36)"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <path
            d="M58 84 Q70 68 82 84 T106 84"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            opacity="0.75"
          />
          <text
            x="82"
            y="34"
            fontSize="12"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.75"
          >
            Ω
          </text>
        </pattern>
      );

    case "chemistry":
      return (
        <pattern width="104" height="90" patternUnits="userSpaceOnUse">
          <polygon
            points="30,10 47,20 47,40 30,50 13,40 13,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.75"
          />
          <circle
            cx="30"
            cy="30"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
            opacity="0.55"
          />
          <path
            d="M47 40 L64 50 L64 70 L81 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.65"
          />
          <circle cx="81" cy="80" r="3" fill="currentColor" opacity="0.65" />
          <text
            x="66"
            y="28"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.75"
          >
            H₂O
          </text>
        </pattern>
      );

    case "biology":
      return (
        <pattern width="96" height="96" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="48" cy="16" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="80" cy="16" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="16" cy="48" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="80" cy="48" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="16" cy="80" r="1.2" fill="currentColor" opacity="0.45" />
          <circle cx="48" cy="80" r="1.2" fill="currentColor" opacity="0.45" />
          <path
            d="M36 66 C36 44, 58 32, 68 32 C68 50, 56 66, 36 66 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.7"
          />
          <path
            d="M36 66 L58 42"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.65"
          />
        </pattern>
      );

    case "geography":
      return (
        <pattern width="104" height="104" patternUnits="userSpaceOnUse">
          <circle
            cx="52"
            cy="52"
            r="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.65"
          />
          <ellipse
            cx="52"
            cy="52"
            rx="12"
            ry="26"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />
          <path
            d="M26 52 H78 M31 39 H73 M31 65 H73"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.5"
          />
        </pattern>
      );

    case "history":
      return (
        <pattern width="108" height="96" patternUnits="userSpaceOnUse">
          <path
            d="M0 48 H108 M28 42 V54 M54 42 V54 M80 42 V54"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.85"
            opacity="0.55"
          />
          <path
            d="M18 28 H40 M21 28 V16 M29 28 V16 M37 28 V16 M16 14 L29 8 L42 14 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <circle cx="80" cy="72" r="2.5" fill="currentColor" opacity="0.6" />
        </pattern>
      );

    case "tech":
      return (
        <pattern width="96" height="96" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="1.1" fill="currentColor" opacity="0.45" />
          <circle cx="36" cy="12" r="1.1" fill="currentColor" opacity="0.45" />
          <circle cx="60" cy="12" r="1.1" fill="currentColor" opacity="0.45" />
          <circle cx="84" cy="12" r="1.1" fill="currentColor" opacity="0.45" />
          <circle cx="12" cy="60" r="1.1" fill="currentColor" opacity="0.45" />
          <circle cx="84" cy="60" r="1.1" fill="currentColor" opacity="0.45" />
          <text
            x="20"
            y="42"
            fontSize="11"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.75"
          >
            {"{ }"}
          </text>
          <text
            x="52"
            y="78"
            fontSize="10"
            fontFamily="var(--font-jetbrains-mono), monospace"
            fill="currentColor"
            opacity="0.7"
          >
            01
          </text>
        </pattern>
      );

    case "art":
      return (
        <pattern width="120" height="84" patternUnits="userSpaceOnUse">
          <path
            d="M0 24 H120 M0 32 H120 M0 40 H120 M0 48 H120 M0 56 H120"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            opacity="0.4"
          />
          <circle cx="38" cy="48" r="4" fill="currentColor" opacity="0.65" />
          <path
            d="M42 48 V22 L58 18 V44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.65"
          />
          <circle cx="54" cy="44" r="4" fill="currentColor" opacity="0.65" />
        </pattern>
      );

    case "finance":
      return (
        <pattern width="96" height="96" patternUnits="userSpaceOnUse">
          <path
            d="M24 0V96 M48 0V96 M72 0V96 M0 24H96 M0 48H96 M0 72H96"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.55"
            opacity="0.35"
          />
          <polyline
            points="12,72 34,54 52,60 80,26"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.75"
          />
          <circle cx="80" cy="26" r="2.5" fill="currentColor" opacity="0.75" />
        </pattern>
      );
  }
}

export function SubjectPatternBackground({
  subjectSlug,
  color,
  subtle = false,
}: {
  subjectSlug: string;
  color?: string;
  subtle?: boolean;
}) {
  const reactId = useId();
  const patternId = `subj-pat-${reactId.replace(/:/g, "")}`;
  const variant = getSubjectPatternVariant(subjectSlug);
  const patternNode = renderPatternTiles(variant);

  // Клонуємо pattern з унікальним id
  const width = patternNode.props.width;
  const height = patternNode.props.height;

  const accentColor = color || "var(--accent)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        background: `radial-gradient(circle at 86% 16%, color-mix(in srgb, ${accentColor} 16%, transparent) 0%, transparent 58%), linear-gradient(135deg, color-mix(in srgb, ${accentColor} 6%, transparent) 0%, transparent 65%)`,
      }}
    >
      <div
        className={`h-full w-full ${
          subtle
            ? "opacity-[0.13] dark:opacity-[0.17]"
            : "opacity-[0.16] dark:opacity-[0.21]"
        }`}
        style={{
          color: accentColor,
          maskImage:
            "radial-gradient(ellipse at top right, rgba(0,0,0,0.98) 28%, rgba(0,0,0,0.5) 78%, rgba(0,0,0,0.12) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top right, rgba(0,0,0,0.98) 28%, rgba(0,0,0,0.5) 78%, rgba(0,0,0,0.12) 100%)",
        }}
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id={patternId}
              width={width}
              height={height}
              patternUnits="userSpaceOnUse"
            >
              {patternNode.props.children}
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        </svg>
      </div>
    </div>
  );
}

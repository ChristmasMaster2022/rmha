import { useId } from "react";
import { getSubjectPatternVariant } from "@/lib/subject-patterns";
import { renderPatternTiles } from "./subject-pattern-bg";

export function SubjectPageBackdrop({
  subjectSlug,
  color,
}: {
  subjectSlug: string;
  color?: string;
}) {
  const reactId = useId();
  const patternId = `subj-page-pat-${reactId.replace(/:/g, "")}`;
  const variant = getSubjectPatternVariant(subjectSlug);
  const patternNode = renderPatternTiles(variant);
  const accentColor = color || "var(--accent)";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden select-none"
      style={{
        backgroundColor: `color-mix(in srgb, ${accentColor} 6%, transparent)`,
      }}
    >
      <div className="animate-subject-backdrop h-full w-full">
        <div
          className="animate-pattern-drift -m-6 h-[calc(100%+48px)] w-[calc(100%+48px)] opacity-[0.09] dark:opacity-[0.12]"
          style={{ color: accentColor }}
        >
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id={patternId}
                width={patternNode.props.width}
                height={patternNode.props.height}
                patternUnits="userSpaceOnUse"
              >
                {patternNode.props.children}
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${patternId})`} />
          </svg>
        </div>
      </div>
    </div>
  );
}

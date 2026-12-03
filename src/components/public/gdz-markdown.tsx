"use client";

import "katex/dist/katex.min.css";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";

export function normalizeGdzMarkdown(content: string): string {
  // Split inline sub-items like "1) foo; 2) bar; 3) baz" at line start into proper Markdown list lines
  const lines = content.split("\n");
  let inBlockMath = false;
  const out: string[] = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith("$$")) {
      const count = (trimmed.match(/\$\$/g) ?? []).length;
      if (count % 2 === 1) inBlockMath = !inBlockMath;
      out.push(rawLine);
      continue;
    }
    if (inBlockMath) {
      out.push(rawLine);
      continue;
    }

    // Match lines starting with "1) ..." that contain inline "; 2)" or " 2) "
    if (/^\s*1\)\s+/.test(rawLine) && /[;.]\s+2\)\s+/.test(rawLine)) {
      // Split outside $...$ spans by scanning tokens
      let result = "";
      let inInlineMath = false;
      for (let i = 0; i < rawLine.length; i += 1) {
        const ch = rawLine[i];
        if (ch === "$" && rawLine[i - 1] !== "\\") {
          inInlineMath = !inInlineMath;
          result += ch;
          continue;
        }
        if (!inInlineMath && (ch === ";" || ch === ".")) {
          const rest = rawLine.slice(i + 1);
          const m = /^\s+(\d{1,2})\)\s+/.exec(rest);
          if (m) {
            result += `\n${m[1]}. `;
            i += m[0].length;
            continue;
          }
        }
        result += ch;
      }
      result = result.replace(/^\s*1\)\s+/, "1. ");
      out.push(result);
    } else {
      out.push(rawLine);
    }
  }

  return out.join("\n");
}

export function GdzMarkdown({ content }: { content: string }) {
  const normalized = normalizeGdzMarkdown(content);
  return (
    <div className="gdz-prose space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text)] [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-1.5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-[var(--border)] [&_pre]:bg-[var(--surface-muted)] [&_pre]:p-3 [&_code]:font-mono [&_code]:text-xs sm:[&_code]:text-sm [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_th]:border [&_th]:border-[var(--border)] [&_th]:bg-[var(--surface-muted)] [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_th]:text-xs [&_td]:border [&_td]:border-[var(--border)] [&_td]:px-3 [&_td]:py-1.5 [&_td]:text-xs">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
        {normalized}
      </ReactMarkdown>
    </div>
  );
}

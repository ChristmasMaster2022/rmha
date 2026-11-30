"use client";

import "katex/dist/katex.min.css";
import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";

export function GdzMarkdown({ content }: { content: string }) {
  return (
    <div className="gdz-prose space-y-3 text-sm sm:text-base leading-relaxed text-[var(--text)] [&_.katex-display]:overflow-x-auto [&_.katex-display]:py-1.5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-[var(--border)] [&_pre]:bg-[var(--surface-muted)] [&_pre]:p-3 [&_code]:font-mono [&_code]:text-xs sm:[&_code]:text-sm [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
      <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

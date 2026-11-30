import fs from "node:fs";
import path from "node:path";

function getArg(name: string): string | undefined {
  const prefix = `--${name}=`;
  const found = process.argv.find((a) => a.startsWith(prefix));
  return found ? found.slice(prefix.length) : undefined;
}

function parsePagesArg(raw: string, totalPages: number): number[] {
  const result: number[] = [];
  for (const part of raw.split(",")) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const rangeMatch = trimmed.match(/^(\d+)-(\d+)$/);
    if (rangeMatch) {
      const start = Math.max(1, Number.parseInt(rangeMatch[1], 10));
      const end = Math.min(totalPages, Number.parseInt(rangeMatch[2], 10));
      for (let p = start; p <= end; p += 1) result.push(p);
    } else {
      const p = Number.parseInt(trimmed, 10);
      if (Number.isFinite(p) && p >= 1 && p <= totalPages) result.push(p);
    }
  }
  return Array.from(new Set(result)).sort((a, b) => a - b);
}

async function main() {
  const fileArg = getArg("file");
  const pagesArg = getArg("pages") || "1-5";

  if (!fileArg) {
    console.error('Використання: npx tsx scripts/extract-pdf-pages.ts --file="Назва.pdf" --pages="8-12"');
    process.exit(1);
  }

  const baseDir = process.env.LOCAL_PDF_DIR || "C:\\Users\\locawi\\shkola_8_klas_pdfs";
  const resolved = path.isAbsolute(fileArg) ? fileArg : path.join(baseDir, fileArg);
  if (!fs.existsSync(resolved)) {
    console.error(`Файл не знайдено: ${resolved}`);
    process.exit(1);
  }

  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(fs.readFileSync(resolved));
  const doc = await pdfjs.getDocument({ data, verbosity: 0 }).promise;
  const pages = parsePagesArg(pagesArg, doc.numPages);

  console.log(`PDF: ${path.basename(resolved)} (всього сторінок: ${doc.numPages})`);
  for (const pageNum of pages) {
    const page = await doc.getPage(pageNum);
    const tc = await page.getTextContent();
    const text = tc.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    console.log(`\n=== СТОРІНКА PDF ${pageNum} ===\n${text}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

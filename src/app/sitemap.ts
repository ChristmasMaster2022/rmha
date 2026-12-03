import type { MetadataRoute } from "next";
import { REAL_BOOKS_8, REAL_GRADES } from "@/lib/catalog-8-klas";
import { getStaticGdzForBook } from "@/lib/gdz-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://parahraf.vercel.app").replace(/\/+$/, "");
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/poshuk`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/pro-sait`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/pravovlasnykam`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: "monthly", priority: 0.2 },
    { url: `${siteUrl}/terms`, lastModified: now, changeFrequency: "monthly", priority: 0.2 },
  ];

  for (const grade of REAL_GRADES) {
    entries.push({
      url: `${siteUrl}/${grade.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: grade.number >= 5 && grade.number <= 9 ? 0.9 : 0.6,
    });
  }

  const seenSubjectPairs = new Set<string>();
  for (const book of REAL_BOOKS_8) {
    const grade = book.gradeNumbers[0] ?? 8;
    const subjKey = `${grade}:${book.subjectSlug}`;
    if (!seenSubjectPairs.has(subjKey)) {
      seenSubjectPairs.add(subjKey);
      entries.push({
        url: `${siteUrl}/${grade}-klas/${book.subjectSlug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    const base = `${siteUrl}/${grade}-klas/${book.subjectSlug}/${book.urlSlug}`;
    entries.push({
      url: base,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    });

    const gdz = getStaticGdzForBook(book.slug);
    if (gdz) {
      entries.push({
        url: `${base}/gdz`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
      for (const sec of gdz.sections) {
        for (const task of sec.tasks) {
          entries.push({
            url: `${base}/gdz/${task.slug}`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
          });
        }
      }
    }
  }

  return entries;
}

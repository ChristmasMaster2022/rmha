import type { MetadataRoute } from "next";
import { REAL_BOOKS_8, REAL_GRADES, REAL_SUBJECTS } from "@/lib/catalog-8-klas";
import { getStaticGdzForBook } from "@/lib/gdz-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://rmha.ua").replace(/\/+$/, "");
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/poshuk`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${siteUrl}/pro-sait`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/pravovlasnykam`, lastModified: now, changeFrequency: "monthly", priority: 0.3 },
  ];

  for (const grade of REAL_GRADES) {
    entries.push({
      url: `${siteUrl}/${grade.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: grade.number === 8 ? 0.9 : 0.5,
    });
  }

  for (const subject of REAL_SUBJECTS) {
    entries.push({
      url: `${siteUrl}/8-klas/${subject.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  for (const book of REAL_BOOKS_8) {
    const base = `${siteUrl}/8-klas/${book.subjectSlug}/${book.urlSlug}`;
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

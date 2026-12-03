"use client";

import { useEffect } from "react";
import { recordRecentBook } from "@/lib/client-storage";

interface BookVisitTrackerProps {
  book: {
    slug: string;
    urlSlug: string;
    title: string;
    subjectName: string;
    subjectSlug: string;
    subjectColor: string;
    gradeNumber: number;
    authorNames: string[];
    year: number;
    type: "TEXTBOOK" | "WORKBOOK";
    coverUrl: string | null;
    gdzCount: number;
  };
}

export function BookVisitTracker({ book }: BookVisitTrackerProps) {
  useEffect(() => {
    recordRecentBook(book);
    try {
      const consent = localStorage.getItem("rmha-consent-v1");
      if (!consent || consent === "rejected") return;
    } catch {
      return;
    }
    fetch(`/api/books/${encodeURIComponent(book.slug)}/view`, {
      method: "POST",
    }).catch(() => undefined);
  }, [book]);

  return null;
}

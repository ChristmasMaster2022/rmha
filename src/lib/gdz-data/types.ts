export interface RealGdzTaskEntry {
  number: string;
  slug: string;
  bookPage: number;
  textMarkdown: string;
}

export interface RealGdzSectionEntry {
  title: string;
  tasks: RealGdzTaskEntry[];
}

export interface RealGdzBookData {
  bookSlug: string;
  sections: RealGdzSectionEntry[];
}

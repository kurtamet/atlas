export interface PostText {
  title: string;
  description: string;
  /** search-result title (≤ ~52 chars so the brand suffix fits); falls back to title */
  seoTitle?: string;
  /** meta description (≤ ~155 chars, with a number and a reason to click); falls back to description */
  seoDescription?: string;
  /** mini-markdown, see src/components/blog/Markdown.tsx */
  body: string;
}

export interface Post {
  slug: string;
  /** ISO date of publication */
  date: string;
  updated?: string;
  tags: string[];
  es: PostText;
  en: PostText;
}

export interface RankingText {
  /** page title and h1 */
  title: string;
  /** short label for link lists ("Comunas más seguras") */
  short: string;
  description: string;
  /** mini-markdown with data directives, see src/components/blog/Markdown.tsx */
  body: string;
}

/** evergreen ranking landing page: one question, one data table, answers and links */
export interface Ranking {
  slug: string;
  updated: string;
  es: RankingText;
  en: RankingText;
}

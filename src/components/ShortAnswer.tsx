import type { Locale } from "@/lib/seo/site";

/** the page's question answered in one or two sentences, before the introduction */
export default function ShortAnswer({ text, l }: { text: string | null; l: Locale }) {
  if (!text) return null;
  return (
    <section className="sx-answer" aria-labelledby="sx-answer-h">
      <h2 id="sx-answer-h">{l === "es" ? "Respuesta corta" : "Short answer"}</h2>
      <p>{text}</p>
    </section>
  );
}

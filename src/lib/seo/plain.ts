import type { Dataset } from "./comunas.ts";
import type { Locale } from "./site.ts";
import { dataTable, inlineValue, type Cell } from "./tables.ts";

/** plain text of an article for llms-full.txt (directives resolved, tables as markdown) */
export function plainText(source: string, ds: Dataset, l: Locale): string {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((b) => {
      const table = b.trim().match(/^\{\{table:([\w+-]+)\}\}$/);
      if (table) {
        const t = dataTable(table[1], ds, l);
        if (!t) return "";
        const c = (x: Cell) => (typeof x === "string" ? x : x.text);
        return [`${t.caption}`, "", `| ${t.head.join(" | ")} |`, `|${t.head.map(() => "---").join("|")}|`, ...t.rows.map((r) => `| ${r.map(c).join(" | ")} |`), t.note ? `\n${t.note}` : ""].join("\n");
      }
      if (b.trim() === "{{cta}}") return "";
      return b.replace(/\{\{([^}]+)\}\}/g, (m, tok: string) => inlineValue(tok.trim(), ds, l) ?? m);
    })
    .filter(Boolean)
    .join("\n\n");
}

/**
 * Question/answer pairs of an article's FAQ section ("## Preguntas frecuentes" / "## Frequently asked questions",
 * then "### question" + answer paragraph), as plain text for FAQPage JSON-LD.
 */
export function faqOf(source: string, ds: Dataset, l: Locale): Array<{ q: string; a: string }> {
  const text = (s: string) =>
    s.replace(/\{\{([^}]+)\}\}/g, (m, tok: string) => inlineValue(tok.trim(), ds, l) ?? m).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ").trim();
  const blocks = source.trim().split(/\n\s*\n/).map((b) => b.trim());
  const start = blocks.findIndex((b) => /^## (Preguntas frecuentes|Frequently asked questions)/i.test(b));
  if (start < 0) return [];
  const out: Array<{ q: string; a: string }> = [];
  for (let i = start + 1; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.startsWith("## ")) break;
    if (b.startsWith("### ") && blocks[i + 1] && !blocks[i + 1].startsWith("#")) out.push({ q: text(b.slice(4)), a: text(blocks[i + 1]) });
  }
  return out;
}

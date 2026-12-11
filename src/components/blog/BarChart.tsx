/**
 * Static horizontal bar chart (inline SVG, no client JS) for blog articles; data from src/lib/seo/charts.ts.
 * The SVG carries role="img" + aria-label; the bars repeat the numbers that the tables next to them hold.
 */
import type { BarChartData } from "@/lib/seo/charts";
import type { Locale } from "@/lib/seo/site";
import { fmt } from "@/lib/seo/format";

const W = 720, LABEL = 150, VALUE = 70, ROW = 22, TOP = 8, BOTTOM = 26;

export default function BarChart({ c, l }: { c: BarChartData; l: Locale }) {
  const max = Math.max(...c.bars.map((b) => b.value), c.ref?.value ?? 0) * 1.02;
  const plot = W - LABEL - VALUE;
  const x = (v: number) => LABEL + (plot * v) / max;
  const H = TOP + c.bars.length * ROW + BOTTOM;
  const label = (v: number) => `${fmt(l, v, c.decimals)}${c.unit === "%" || c.unit === "×" ? c.unit : ""}`;
  return (
    <figure className="sx-chart">
      <figcaption className="sx-chart-title">{c.title}{c.unit !== "%" && c.unit !== "×" ? ` · ${c.unit}` : ""}</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={c.alt} preserveAspectRatio="xMinYMin meet">
        {c.bars.map((b, i) => {
          const y = TOP + i * ROW;
          return (
            <g key={b.href + i}>
              <text x={LABEL - 8} y={y + ROW / 2} className="sx-chart-label" textAnchor="end" dominantBaseline="central">{b.label}</text>
              <rect x={LABEL} y={y + 3} width={Math.max(1, x(b.value) - LABEL)} height={ROW - 6} rx={2} className={b.highlight ? "sx-chart-bar sx-chart-hi" : "sx-chart-bar"} />
              <text x={x(b.value) + 6} y={y + ROW / 2} className="sx-chart-value" dominantBaseline="central">{label(b.value)}</text>
            </g>
          );
        })}
        {c.ref && (
          <g>
            <line x1={x(c.ref.value)} x2={x(c.ref.value)} y1={TOP - 2} y2={TOP + c.bars.length * ROW + 4} className="sx-chart-ref" />
            <text x={x(c.ref.value)} y={H - 8} className="sx-chart-reflabel" textAnchor="middle">{`${c.ref.label}: ${label(c.ref.value)}`}</text>
          </g>
        )}
      </svg>
      <figcaption className="sx-muted">{c.note}</figcaption>
    </figure>
  );
}

/**
 * Bar charts for blog articles ({{chart:key}}), computed from the comuna dataset at build time like the
 * tables in tables.ts, so the picture moves with the data. Rendered as inline SVG by components/blog/BarChart.
 */
import type { Dataset, Profile, TypeKey } from "./comunas.ts";
import type { Locale } from "./site.ts";
import { monthYear } from "./format.ts";
import { avaluoRatio } from "./tables.ts";

export interface Bar { label: string; value: number; href: string; highlight?: boolean }
export interface BarChartData {
  title: string;
  /** unit shown after each value */
  unit: string;
  decimals: number;
  bars: Bar[];
  /** reference line, e.g. the regional median */
  ref?: { value: number; label: string };
  note: string;
  /** one-sentence description for screen readers (aria-label / figure alt) */
  alt: string;
}

const bar = (p: Profile, value: number, highlight = false): Bar => ({ label: p.name, value, href: `/comunas/${p.slug}`, highlight });

function typeChart(ds: Dataset, l: Locale, t: TypeKey, minN: number, txt: { es: [string, string, string]; en: [string, string, string] }, decimals = 1): BarChartData | null {
  const es = l === "es";
  const rows = ds.profiles.filter((p) => p.types[t] && p.types[t]!.n >= minN).sort((a, b) => b.types[t]!.med - a.types[t]!.med);
  const rm = ds.rm[t];
  if (!rows.length || !rm) return null;
  const [title, unit, what] = es ? txt.es : txt.en;
  const win = `${monthYear(l, ds.period[0])}–${monthYear(l, ds.period[1])}`;
  return {
    title: `${title} (${win})`,
    unit,
    decimals,
    bars: rows.map((p) => bar(p, p.types[t]!.med)),
    ref: { value: rm.med, label: es ? "Mediana RM" : "RM median" },
    note: es ? `Mediana de compraventas inscritas en el SII (F2890 + Detalle Catastral). Solo comunas con al menos ${minN} ventas.` : `Median of sales recorded by SII (F2890 + Detalle Catastral). Only comunas with at least ${minN} sales.`,
    alt: es
      ? `Gráfico de barras: ${what} por comuna, de ${rows[0].name} (${rows[0].types[t]!.med}) a ${rows.at(-1)!.name} (${rows.at(-1)!.types[t]!.med}); mediana regional ${rm.med}.`
      : `Bar chart: ${what} by comuna, from ${rows[0].name} (${rows[0].types[t]!.med}) to ${rows.at(-1)!.name} (${rows.at(-1)!.types[t]!.med}); regional median ${rm.med}.`,
  };
}

export function chartData(key: string, ds: Dataset, l: Locale): BarChartData | null {
  const es = l === "es";
  const P = ds.profiles;
  switch (key) {
    case "parking":
      return typeChart(ds, l, "Z", 40, { es: ["Precio de un estacionamiento por comuna", "UF", "precio mediano de un estacionamiento en UF"], en: ["Price of a parking space by comuna", "UF", "median price of a parking space in UF"] }, 0);
    case "storage":
      return typeChart(ds, l, "L", 40, { es: ["Precio de una bodega por comuna", "UF", "precio mediano de una bodega en UF"], en: ["Price of a storage unit by comuna", "UF", "median price of a storage unit in UF"] }, 0);
    case "offices":
      return typeChart(ds, l, "O", 20, { es: ["Oficinas: UF por m² construido", "UF/m²", "precio mediano de oficinas en UF por m²"], en: ["Offices: UF per built m²", "UF/m²", "median office price in UF per m²"] });
    case "retail":
      return typeChart(ds, l, "C", 20, { es: ["Locales comerciales: UF por m² construido", "UF/m²", "precio mediano de locales comerciales en UF por m²"], en: ["Retail units: UF per built m²", "UF/m²", "median retail price in UF per m²"] });
    case "apartments":
      return typeChart(ds, l, "Hd", 50, { es: ["Departamentos: UF por m² construido", "UF/m²", "precio mediano de departamentos en UF por m²"], en: ["Apartments: UF per built m²", "UF/m²", "median apartment price in UF per m²"] });
    case "avaluo-ratio": {
      const rows = P.map((p) => ({ p, r: avaluoRatio(p.types.Hd, p.stock.Hd) })).filter((x): x is { p: Profile; r: number } => typeof x.r === "number").sort((a, b) => b.r - a.r);
      const rmr = avaluoRatio(ds.rm.Hd, ds.rmStock.Hd);
      if (!rows.length) return null;
      const r1 = (v: number) => Math.round(v * 10) / 10;
      return {
        title: es ? "Departamentos: precio de compraventa ÷ avalúo fiscal por m²" : "Apartments: sale price ÷ fiscal appraisal per m²",
        unit: "×",
        decimals: 1,
        bars: rows.map(({ p, r }) => bar(p, r1(r))),
        ref: rmr ? { value: r1(rmr), label: es ? "RM" : "RM" } : undefined,
        note: es ? "Mediana de compraventas (SII F2890) dividida por la mediana del avalúo fiscal por m² de todos los departamentos de la comuna (Detalle Catastral 2026-2)." : "Median sale price (SII F2890) divided by the median fiscal appraisal per m² of all apartments in the comuna (Detalle Catastral 2026-2).",
        alt: es ? `Gráfico de barras: cuántas veces el avalúo fiscal se paga por un departamento, de ${rows[0].p.name} (${r1(rows[0].r)}) a ${rows.at(-1)!.p.name} (${r1(rows.at(-1)!.r)}).` : `Bar chart: how many times the fiscal appraisal buyers pay for an apartment, from ${rows[0].p.name} (${r1(rows[0].r)}) to ${rows.at(-1)!.p.name} (${r1(rows.at(-1)!.r)}).`,
      };
    }
    case "stock-new": {
      const rows = P.filter((p) => typeof p.stock.Hd?.new === "number").sort((a, b) => b.stock.Hd!.new! - a.stock.Hd!.new!);
      if (!rows.length) return null;
      return {
        title: es ? "Departamentos construidos desde 2015, % del parque de cada comuna" : "Apartments built in 2015 or later, % of each comuna's stock",
        unit: "%",
        decimals: 0,
        bars: rows.map((p) => bar(p, p.stock.Hd!.new!)),
        ref: ds.rmStock.Hd?.new !== undefined ? { value: ds.rmStock.Hd.new, label: "RM" } : undefined,
        note: es ? "Año de construcción por rol, catastro SII 2026-2. Se cuentan unidades, no edificios." : "Year built per rol, SII catastro 2026-2. Units are counted, not buildings.",
        alt: es ? `Gráfico de barras: porcentaje de departamentos construidos desde 2015, de ${rows[0].name} (${rows[0].stock.Hd!.new}%) a ${rows.at(-1)!.name} (${rows.at(-1)!.stock.Hd!.new}%).` : `Bar chart: share of apartments built since 2015, from ${rows[0].name} (${rows[0].stock.Hd!.new}%) to ${rows.at(-1)!.name} (${rows.at(-1)!.stock.Hd!.new}%).`,
      };
    }
    case "linea7": {
      const slugs = ["renca", "cerro-navia", "quinta-normal", "santiago", "providencia", "las-condes", "vitacura"];
      const rows = slugs.map((s) => P.find((p) => p.slug === s)).filter((p): p is Profile => !!p?.types.Hd);
      if (!rows.length || !ds.rm.Hd) return null;
      return {
        title: es ? "Línea 7, de poniente a oriente: departamentos, UF por m²" : "Line 7, west to east: apartments, UF per m²",
        unit: "UF/m²",
        decimals: 1,
        bars: rows.map((p) => bar(p, p.types.Hd!.med)),
        ref: { value: ds.rm.Hd.med, label: es ? "Mediana RM" : "RM median" },
        note: es ? "Mediana de compraventas SII. El orden sigue el trazado, no el precio." : "SII sales median. Bars follow the route, not the price.",
        alt: es ? `Gráfico de barras: precio por m² de departamentos en las comunas de la Línea 7, de ${rows[0].name} (${rows[0].types.Hd!.med}) a ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.med}).` : `Bar chart: apartment price per m² in the Line 7 comunas, from ${rows[0].name} (${rows[0].types.Hd!.med}) to ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.med}).`,
      };
    }
    default:
      return null;
  }
}

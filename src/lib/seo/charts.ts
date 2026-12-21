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
    case "houses":
      return typeChart(ds, l, "Hc", 300, { es: ["Casas: UF por m² construido", "UF/m²", "precio mediano de casas en UF por m²"], en: ["Houses: UF per built m²", "UF/m²", "median house price in UF per m²"] });
    case "liquidity": {
      const rows = P.filter((p) => p.types.Hd).sort((a, b) => b.types.Hd!.n - a.types.Hd!.n).slice(0, 15);
      if (!rows.length) return null;
      const win = `${monthYear(l, ds.period[0])}–${monthYear(l, ds.period[1])}`;
      return {
        title: es ? `Compraventas de departamentos por comuna, las 15 con más ventas (${win})` : `Apartment sales by comuna, the 15 with the most sales (${win})`,
        unit: es ? "ventas" : "sales",
        decimals: 0,
        bars: rows.map((p) => bar(p, p.types.Hd!.n)),
        note: es ? "Compraventas inscritas de una unidad principal (SII F2890 + Detalle Catastral)." : "Recorded sales of one main unit (SII F2890 + Detalle Catastral).",
        alt: es ? `Gráfico de barras: número de compraventas de departamentos, de ${rows[0].name} (${rows[0].types.Hd!.n}) a ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.n}).` : `Bar chart: number of apartment sales, from ${rows[0].name} (${rows[0].types.Hd!.n}) to ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.n}).`,
      };
    }
    case "value-score": {
      const rows = P.filter((p) => p.types.Hd && p.types.Hd.n >= 50 && p.values.QX00 !== undefined)
        .map((p) => ({ p, r: Math.round((100 * p.values.QX00) / p.types.Hd!.med) / 10 }))
        .sort((a, b) => b.r - a.r)
        .slice(0, 15);
      if (!rows.length) return null;
      return {
        title: es ? "Puntos del índice general por cada 10 UF/m² de departamento (las 15 mejores)" : "Overall score points per 10 UF/m² of apartment (top 15)",
        unit: es ? "puntos" : "points",
        decimals: 1,
        bars: rows.map(({ p, r }) => bar(p, r)),
        note: es ? "Índice general PROMETEO (0–100: entorno, acceso, clima y riesgos) dividido por la mediana de compraventas de departamentos (SII). Solo comunas con al menos 50 ventas." : "PROMETEO overall score (0–100: environment, access, climate, hazards) divided by the apartment sales median (SII). Only comunas with at least 50 sales.",
        alt: es ? `Gráfico de barras: calidad por precio, de ${rows[0].p.name} (${rows[0].r}) a ${rows.at(-1)!.p.name} (${rows.at(-1)!.r}) puntos por cada 10 UF/m².` : `Bar chart: quality per price, from ${rows[0].p.name} (${rows[0].r}) to ${rows.at(-1)!.p.name} (${rows.at(-1)!.r}) points per 10 UF/m².`,
      };
    }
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
    case "hot-days": {
      const rows = P.filter((p) => p.values.CL01 !== undefined).sort((a, b) => b.values.CL01 - a.values.CL01);
      if (!rows.length) return null;
      return {
        title: es ? "Días al año con máxima sobre 30 °C, por comuna (1980–2010)" : "Days a year with a maximum above 30 °C, by comuna (1980–2010)",
        unit: es ? "días" : "days",
        decimals: 0,
        bars: rows.map((p) => bar(p, Math.round(p.values.CL01))),
        note: es ? "ARClim (Ministerio del Medio Ambiente, CR2), promedio histórico 1980–2010." : "ARClim (Ministry of Environment, CR2), 1980–2010 historical average.",
        alt: es ? `Gráfico de barras: días calurosos al año, de ${rows[0].name} (${Math.round(rows[0].values.CL01)}) a ${rows.at(-1)!.name} (${Math.round(rows.at(-1)!.values.CL01)}).` : `Bar chart: hot days a year, from ${rows[0].name} (${Math.round(rows[0].values.CL01)}) to ${rows.at(-1)!.name} (${Math.round(rows.at(-1)!.values.CL01)}).`,
      };
    }
    case "night-noise": {
      const rows = P.filter((p) => typeof p.extras.EN03_night55 === "number").map((p) => ({ p, v: Math.round((p.extras.EN03_night55 as number) * 100) })).sort((a, b) => b.v - a.v);
      if (!rows.length) return null;
      return {
        title: es ? "Población expuesta a más de 55 dB de noche, % por comuna" : "Residents exposed to more than 55 dB at night, % by comuna",
        unit: "%",
        decimals: 0,
        bars: rows.map(({ p, v }) => bar(p, v)),
        note: es ? "Ministerio del Medio Ambiente, Mapa de Ruido del Gran Santiago Urbano 2023." : "Ministry of Environment, Greater Santiago Urban Noise Map 2023.",
        alt: es ? `Gráfico de barras: porcentaje de residentes con ruido nocturno alto, de ${rows[0].p.name} (${rows[0].v}%) a ${rows.at(-1)!.p.name} (${rows.at(-1)!.v}%).` : `Bar chart: share of residents with high night noise, from ${rows[0].p.name} (${rows[0].v}%) to ${rows.at(-1)!.p.name} (${rows.at(-1)!.v}%).`,
      };
    }
    case "walkable": {
      const rows = P.filter((p) => p.values.IN01 !== undefined).sort((a, b) => b.values.IN01 - a.values.IN01).slice(0, 16);
      if (!rows.length) return null;
      return {
        title: es ? "Índice de servicios a pie, las 16 comunas más caminables (0–100)" : "Walkable services index, the 16 most walkable comunas (0–100)",
        unit: "",
        decimals: 0,
        bars: rows.map((p) => bar(p, p.values.IN01)),
        note: es ? "Alimentos, salud, farmacias y paraderos a 5–20 minutos caminando de cada edificio (Overture Maps), promedio por comuna." : "Groceries, health, pharmacies and stops within a 5–20 minute walk of each building (Overture Maps), comuna average.",
        alt: es ? `Gráfico de barras: servicios a pie, de ${rows[0].name} (${rows[0].values.IN01}) a ${rows.at(-1)!.name} (${rows.at(-1)!.values.IN01}).` : `Bar chart: walkable services, from ${rows[0].name} (${rows[0].values.IN01}) to ${rows.at(-1)!.name} (${rows.at(-1)!.values.IN01}).`,
      };
    }
    case "apartments-p75": {
      const rows = P.filter((p) => p.types.Hd && p.types.Hd.n >= 300).sort((a, b) => b.types.Hd!.p75 - a.types.Hd!.p75).slice(0, 12);
      if (!rows.length || !ds.rm.Hd) return null;
      return {
        title: es ? "Departamentos: umbral del 25% más caro (p75)" : "Apartments: top-25% threshold (p75)",
        unit: "UF/m²",
        decimals: 1,
        bars: rows.map((p) => bar(p, p.types.Hd!.p75)),
        ref: { value: ds.rm.Hd.p75, label: es ? "p75 RM" : "RM p75" },
        note: es ? "Compraventas inscritas en el SII (F2890 + Detalle Catastral). Solo comunas con al menos 300 ventas." : "Sales recorded by SII (F2890 + Detalle Catastral). Only comunas with at least 300 sales.",
        alt: es ? `Gráfico de barras: p75 del precio por m² de departamentos, de ${rows[0].name} (${rows[0].types.Hd!.p75}) a ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.p75}).` : `Bar chart: apartment price per m² p75, from ${rows[0].name} (${rows[0].types.Hd!.p75}) to ${rows.at(-1)!.name} (${rows.at(-1)!.types.Hd!.p75}).`,
      };
    }
    default:
      return null;
  }
}

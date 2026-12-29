/**
 * Data tables and inline values for blog articles, computed from the comuna dataset at build time,
 * so an article's numbers move with the data instead of going stale.
 *
 * Inline: {{Hd:nunoa}} type median, {{IN04:santiago}} metric value, {{rank:Hd:nunoa}}, {{n:Hd:nunoa}},
 * {{rm:Hd}} region median, {{rmn:Hd}} region sales, {{from}} / {{to}} price window, {{total}} comunas,
 * {{pct:EN03_night55:nunoa}} a 0–1 extra as %, {{hot2050:nunoa}} hot days 2035–65, {{p75:Hd:nunoa}} / {{p25:Hd:nunoa}} upper / lower quartile,
 * {{x:RS01_chg:nunoa}} a numeric extra (signed), {{share:Hd:santiago}} the comuna's % of regional sales.
 * Housing stock (SII catastro): {{st:av:Hd:nunoa}} avalúo UF/m², {{st:yr:Hd:nunoa}} median year built,
 * {{st:new:Hd:nunoa}} % built 2015+, {{st:old:Hd:nunoa}} % before 1980, {{st:park:Hd:nunoa}} parking rols per
 * 100 apartments (omit the slug for the region),
 * {{top:RS01:low:3}} the comunas with the lowest (or :high:) values, with an optional unit ({{top:RS07:high:3:%}}); keys:
 *   a metric, a type median (Hd), sales count (n.Hd) or "value" (overall score per 10 UF/m² of apartment),
 * {{ratio:Hd:nunoa}} sale median ÷ avalúo median (omit the slug for the region).
 */
import type { Dataset, Profile, StockKey, StockStat, TypeKey, TypeStat } from "./comunas.ts";
import { TYPE_KEYS } from "./comunas.ts";
import { METRICS } from "../layers/registry.ts";
import type { Locale } from "./site.ts";
import { fmt, monthYear } from "./format.ts";

export type Cell = string | { text: string; href: string };
export interface DataTable { caption: string; head: string[]; rows: Cell[][]; note?: string }

const isType = (k: string): k is TypeKey => (TYPE_KEYS as readonly string[]).includes(k);
const decimalsOf = (id: string) => (id === "QX00" ? 0 : METRICS.find((m) => m.id === id)?.decimals ?? 0);
const typeVal = (l: Locale, v: number) => fmt(l, v, v < 100 ? 1 : 0);
const isStock = (k: string): k is StockKey => k === "Hd" || k === "Hc";
const STOCK_FIELDS = ["av", "yr", "new", "old", "n", "units", "park"] as const;
type StockField = (typeof STOCK_FIELDS)[number];
const isStockField = (k: string): k is StockField => (STOCK_FIELDS as readonly string[]).includes(k);
/** sale median ÷ avalúo median per m²: how many times the fiscal value buyers actually pay */
export function avaluoRatio(sale: TypeStat | undefined, st: StockStat | undefined): number | undefined {
  return sale && st?.av ? sale.med / st.av : undefined;
}
function stockVal(l: Locale, f: StockField, v: number | undefined): string | null {
  if (typeof v !== "number") return null;
  if (f === "yr") return String(v);
  return fmt(l, v, f === "av" || f === "new" || f === "old" ? 1 : 0);
}

/** the fewest recorded sales a type median needs before a comuna can be named in a "most expensive / cheapest" list */
const MIN_SALES = 50;

/** "Vitacura (95,3 UF/m²), Lo Barnechea (90,3 UF/m²) y Las Condes (85,9 UF/m²)" */
function topList(key: string, order: string, n: number, unit: string, ds: Dataset, l: Locale): string | null {
  const count = key.startsWith("n.") ? key.slice(2) : null;
  const get = (p: Profile): number | undefined => {
    if (count) return isType(count) ? p.types[count]?.n : undefined;
    if (key === "value") return p.types.Hd && p.values.QX00 !== undefined ? (10 * p.values.QX00) / p.types.Hd.med : undefined;
    if (isType(key)) return (p.types[key]?.n ?? 0) >= MIN_SALES ? p.types[key]!.med : undefined;
    return p.values[key];
  };
  const show = (v: number) => (count ? fmt(l, v) : key === "value" ? fmt(l, v, 1) : isType(key) ? typeVal(l, v) : fmt(l, v, decimalsOf(key)));
  const items = ds.profiles
    .map((p) => ({ name: p.name, v: get(p) }))
    .filter((x): x is { name: string; v: number } => typeof x.v === "number")
    .sort((a, b) => (order === "low" ? a.v - b.v : b.v - a.v))
    .slice(0, n)
    .map((x) => `${x.name} (${show(x.v)}${unit})`);
  return items.length ? new Intl.ListFormat(l === "es" ? "es" : "en", { type: "conjunction" }).format(items) : null;
}

export function inlineValue(token: string, ds: Dataset, l: Locale): string | null {
  const parts = token.split(":");
  const by = (slug: string): Profile | undefined => ds.profiles.find((p) => p.slug === slug);
  if (parts[0] === "from") return monthYear(l, ds.period[0]);
  if (parts[0] === "to") return monthYear(l, ds.period[1]);
  if (parts[0] === "total") return String(ds.total);
  if (parts[0] === "top" && parts.length >= 4) return topList(parts[1], parts[2], Number(parts[3]), parts[4] ?? "", ds, l);
  if (parts[0] === "rm" && isType(parts[1])) return ds.rm[parts[1]] ? typeVal(l, ds.rm[parts[1]]!.med) : null;
  if (parts[0] === "rmn" && isType(parts[1])) return ds.rm[parts[1]] ? fmt(l, ds.rm[parts[1]]!.n) : null;
  if (parts[0] === "st" && isStockField(parts[1]) && isStock(parts[2])) {
    const st = parts[3] ? by(parts[3])?.stock[parts[2]] : ds.rmStock[parts[2]];
    return stockVal(l, parts[1], st?.[parts[1]]);
  }
  if (parts[0] === "ratio" && isStock(parts[1])) {
    const r = parts[2] ? avaluoRatio(by(parts[2])?.types[parts[1]], by(parts[2])?.stock[parts[1]]) : avaluoRatio(ds.rm[parts[1]], ds.rmStock[parts[1]]);
    return typeof r === "number" ? fmt(l, r, 1) : null;
  }
  if (parts[0] === "rank" && parts.length === 3) {
    const r = by(parts[2])?.ranks[parts[1]];
    return r ? String(r) : null;
  }
  if (parts[0] === "x" && parts.length === 3) {
    const v = by(parts[2])?.extras[parts[1]];
    return typeof v === "number" ? `${v > 0 ? "+" : ""}${fmt(l, v)}` : null;
  }
  if (parts[0] === "pct" && parts.length === 3) {
    const v = by(parts[2])?.extras[parts[1]];
    return typeof v === "number" ? fmt(l, v * 100) : null;
  }
  if (parts[0] === "hot2050" && parts.length === 2) {
    const p = by(parts[1]), now = p?.values.CL01, d = p?.extras.CL01_d;
    return typeof now === "number" && typeof d === "number" ? fmt(l, now + d) : null;
  }
  if ((parts[0] === "p75" || parts[0] === "p25") && isType(parts[1]) && parts.length === 3) {
    const s = by(parts[2])?.types[parts[1]];
    return s ? typeVal(l, parts[0] === "p75" ? s.p75 : s.p25) : null;
  }
  if (parts[0] === "share" && isType(parts[1])) {
    const s = by(parts[2])?.types[parts[1]], rm = ds.rm[parts[1]];
    return s && rm ? fmt(l, (100 * s.n) / rm.n, 1) : null;
  }
  if (parts[0] === "n" && isType(parts[1])) {
    const s = by(parts[2])?.types[parts[1]];
    return s ? fmt(l, s.n) : null;
  }
  if (parts.length === 2) {
    const p = by(parts[1]);
    if (!p) return null;
    if (isType(parts[0])) return p.types[parts[0]] ? typeVal(l, p.types[parts[0]]!.med) : null;
    const v = p.values[parts[0]];
    return typeof v === "number" ? fmt(l, v, decimalsOf(parts[0])) : null;
  }
  return null;
}

const link = (p: Profile): Cell => ({ text: p.name, href: `/comunas/${p.slug}` });
const dash = "–";

export function dataTable(key: string, ds: Dataset, l: Locale): DataTable | null {
  const es = l === "es";
  const P = ds.profiles;
  const f = (v: number | undefined, d = 0) => (typeof v === "number" ? fmt(l, v, d) : dash);
  const window = `${monthYear(l, ds.period[0])}–${monthYear(l, ds.period[1])}`;
  switch (key) {
    case "apartments":
    case "houses": {
      const t: TypeKey = key === "apartments" ? "Hd" : "Hc";
      const rows = P.filter((p) => p.types[t]).sort((a, b) => b.types[t]!.med - a.types[t]!.med);
      return {
        caption: es ? `${key === "apartments" ? "Departamentos" : "Casas"}: UF por m² construido, compraventas ${window}` : `${key === "apartments" ? "Apartments" : "Houses"}: UF per built m², sales ${window}`,
        head: ["#", es ? "Comuna" : "Comuna", es ? "Mediana UF/m²" : "Median UF/m²", es ? "Rango típico (p25–p75)" : "Typical range (p25–p75)", es ? "Ventas" : "Sales"],
        rows: rows.map((p, i) => {
          const s = p.types[t]!;
          return [String(i + 1), link(p), f(s.med, 1), `${f(s.p25, 1)}–${f(s.p75, 1)}`, f(s.n)];
        }),
        note: es ? "Fuente: SII (F2890 + Detalle Catastral 2026-2), cálculo PROMETEO. Medianas por comuna, sin datos personales." : "Source: SII (F2890 + Detalle Catastral 2026-2), PROMETEO calculation. Comuna medians, no personal data.",
      };
    }
    case "transit-value": {
      const rows = P.filter((p) => p.types.Hd && p.values.IN04 !== undefined).sort((a, b) => b.values.IN04 - a.values.IN04).slice(0, 15);
      return {
        caption: es ? "Las 15 comunas con más transporte público en hora punta y su precio por m²" : "The 15 comunas with the most peak-hour public transport and their price per m²",
        head: [es ? "Comuna" : "Comuna", es ? "Salidas/h (7–9 h)" : "Departures/h (7–9 am)", es ? "Deptos UF/m²" : "Apts UF/m²", es ? "Índice general" : "Overall score"],
        rows: rows.map((p) => [link(p), f(p.values.IN04), f(p.types.Hd!.med, 1), f(p.values.QX00)]),
        note: es ? "Transporte: DTPM GTFS, salidas de buses y metro a menos de 500 m de cada edificio, promedio ponderado por edificios." : "Transit: DTPM GTFS, bus and metro departures within 500 m of each building, building-weighted mean.",
      };
    }
    case "value-score": {
      const rows = P.filter((p) => p.types.Hd && p.values.QX00 !== undefined)
        .map((p) => ({ p, ratio: p.values.QX00 / p.types.Hd!.med }))
        .sort((a, b) => b.ratio - a.ratio)
        .slice(0, 12);
      return {
        caption: es ? "Más índice general por cada UF/m²: las 12 comunas con mejor relación calidad-precio" : "Most overall score per UF/m²: the 12 comunas with the best value for money",
        head: [es ? "Comuna" : "Comuna", es ? "Índice general" : "Overall score", es ? "Deptos UF/m²" : "Apts UF/m²", es ? "Puntos por cada 10 UF/m²" : "Points per 10 UF/m²"],
        rows: rows.map(({ p, ratio }) => [link(p), f(p.values.QX00), f(p.types.Hd!.med, 1), f(ratio * 10, 1)]),
      };
    }
    case "score": {
      const rows = P.filter((p) => p.values.QX00 !== undefined).sort((a, b) => b.values.QX00 - a.values.QX00);
      return {
        caption: es ? "Índice general PROMETEO por comuna (0–100)" : "PROMETEO overall score by comuna (0–100)",
        head: ["#", "Comuna", es ? "Índice" : "Score", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.values.QX00), f(p.types.Hd?.med, 1)]),
      };
    }
    case "hazards": {
      const rows = P.filter((p) => p.values.RS07 !== undefined).sort((a, b) => b.values.RS07 + b.values.RS09 - (a.values.RS07 + a.values.RS09));
      return {
        caption: es ? "Porcentaje de residentes en zonas de amenaza natural, por comuna" : "Share of residents in natural hazard zones, by comuna",
        head: ["Comuna", es ? "Inundación" : "Flooding", es ? "Remoción en masa" : "Landslides", es ? "Suelo sísmico muy malo" : "Very poor seismic soil"],
        rows: rows.map((p) => [link(p), `${f(p.values.RS07)}%`, `${f(p.values.RS09)}%`, `${f(p.values.RS05)}%`]),
        note: es ? "Fuente: MINVU, capa OTRAS_AMENAZAS_RMS (Plan Regulador Metropolitano y estudios de amenaza), cruzada con población del Censo 2024 por manzana." : "Source: MINVU OTRAS_AMENAZAS_RMS layer (Metropolitan Zoning Plan and hazard studies), crossed with Census 2024 population by block.",
      };
    }
    case "environment": {
      const rows = P.filter((p) => p.values.EN04 !== undefined).sort((a, b) => b.values.EN04 - a.values.EN04);
      return {
        caption: es ? "Vegetación, ruido y aire por comuna (ordenado de más a menos verde)" : "Vegetation, noise and air by comuna (greenest first)",
        head: ["Comuna", "NDVI", es ? "Ruido día (dBA)" : "Day noise (dBA)", "PM2.5 (µg/m³)"],
        rows: rows.map((p) => [link(p), f(p.values.EN04, 2), f(p.values.EN03), f(p.values.EN01, 1)]),
        note: es ? "NDVI: Sentinel-2, enero 2026. Ruido: MMA 2023. PM2.5: SINCA 2023–2025, interpolado entre estaciones." : "NDVI: Sentinel-2, January 2026. Noise: Ministry of Environment 2023. PM2.5: SINCA 2023–2025, interpolated between stations.",
      };
    }
    case "safety": {
      const rows = P.filter((p) => p.values.RS01 !== undefined).sort((a, b) => a.values.RS01 - b.values.RS01);
      const chg = (p: Profile) => (typeof p.extras.RS01_chg === "number" ? `${p.extras.RS01_chg > 0 ? "+" : ""}${p.extras.RS01_chg}%` : dash);
      return {
        caption: es ? "Delitos violentos por comuna: de la tasa más baja a la más alta" : "Violent crime by comuna: from the lowest rate to the highest",
        head: ["#", "Comuna", es ? "Casos por 100 mil hab. (2025)" : "Cases per 100k (2025)", es ? "Cambio vs. 2024" : "Change vs 2024", es ? "Hogares víctimas (ENUSC)" : "Victim households (ENUSC)", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.values.RS01), chg(p), p.values.RS03 !== undefined ? `${f(p.values.RS03, 1)}%` : dash, f(p.types.Hd?.med, 1)]),
        note: es
          ? "Casos policiales por delitos violentos (CEAD, Ministerio de Seguridad Pública, 2025) por cada 100 mil residentes del Censo 2024. Hogares víctimas: ENUSC 2024 (INE). Las comunas con mucha población flotante, como Santiago, tienen tasas por residente más altas."
          : "Police cases of violent crime (CEAD, Ministry of Public Security, 2025) per 100,000 residents of the 2024 Census. Victim households: ENUSC 2024 (INE). Comunas with a large daytime population, like Santiago, show higher rates per resident.",
      };
    }
    case "transit": {
      const rows = P.filter((p) => p.values.IN04 !== undefined).sort((a, b) => b.values.IN04 - a.values.IN04);
      return {
        caption: es ? "Transporte público y servicios a pie por comuna" : "Public transport and walkable services by comuna",
        head: ["#", "Comuna", es ? "Salidas/h (7–9 h)" : "Departures/h (7–9 am)", es ? "Servicios a pie (0–100)" : "Walkable services (0–100)", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.values.IN04), f(p.values.IN01), f(p.types.Hd?.med, 1)]),
        note: es
          ? "Salidas de buses y metro en hora punta a menos de 500 m de cada edificio (DTPM GTFS), promedio por edificio. Servicios a pie: alimentos, salud, farmacias y paraderos a 5–20 minutos caminando (Overture Maps)."
          : "Peak-hour bus and metro departures within 500 m of each building (DTPM GTFS), building average. Walkable services: groceries, health, pharmacies and stops within a 5–20 minute walk (Overture Maps).",
      };
    }
    case "cheapest": {
      const rows = P.filter((p) => p.types.Hd && p.types.Hd.n >= 50).sort((a, b) => a.types.Hd!.med - b.types.Hd!.med);
      return {
        caption: es ? `Departamentos: de la comuna más económica a la más cara (UF/m², ${window})` : `Apartments: from the cheapest comuna to the most expensive (UF/m², ${window})`,
        head: ["#", "Comuna", es ? "Mediana UF/m²" : "Median UF/m²", es ? "Rango típico" : "Typical range", es ? "Ventas" : "Sales", es ? "Índice general" : "Overall score"],
        rows: rows.map((p, i) => {
          const s = p.types.Hd!;
          return [String(i + 1), link(p), f(s.med, 1), `${f(s.p25, 1)}–${f(s.p75, 1)}`, f(s.n), f(p.values.QX00)];
        }),
        note: es ? "Solo comunas con al menos 50 compraventas de departamentos en el período. Fuente: SII, cálculo PROMETEO." : "Only comunas with at least 50 apartment sales in the period. Source: SII, PROMETEO calculation.",
      };
    }
    case "liquidity": {
      const rm = ds.rm.Hd;
      const rows = P.filter((p) => p.types.Hd).sort((a, b) => b.types.Hd!.n - a.types.Hd!.n).slice(0, 15);
      return {
        caption: es ? `Las 15 comunas con más compraventas de departamentos (${window})` : `The 15 comunas with the most apartment sales (${window})`,
        head: ["#", "Comuna", es ? "Ventas" : "Sales", es ? "% de la región" : "% of region", es ? "Mediana UF/m²" : "Median UF/m²", es ? "Rango típico" : "Typical range"],
        rows: rows.map((p, i) => {
          const s = p.types.Hd!;
          return [String(i + 1), link(p), f(s.n), rm ? `${f((100 * s.n) / rm.n, 1)}%` : dash, f(s.med, 1), `${f(s.p25, 1)}–${f(s.p75, 1)}`];
        }),
        note: es ? "Compraventas inscritas de una unidad principal (SII F2890 + Detalle Catastral). El % se calcula sobre todas las ventas de departamentos de la Región Metropolitana." : "Recorded sales of one main unit (SII F2890 + Detalle Catastral). The % is of all apartment sales in the Metropolitan Region.",
      };
    }
    case "house-apartment": {
      const rows = P.filter((p) => p.types.Hd && p.types.Hc && p.types.Hd.n >= 50).sort((a, b) => b.types.Hc!.med / b.types.Hd!.med - a.types.Hc!.med / a.types.Hd!.med);
      return {
        caption: es ? "Casa vs. departamento: UF por m² construido en cada comuna" : "House vs apartment: UF per built m² in each comuna",
        head: ["Comuna", es ? "Deptos UF/m²" : "Apts UF/m²", es ? "Casas UF/m²" : "Houses UF/m²", es ? "Casa vs. depto" : "House vs apt", es ? "Ventas de casas" : "House sales"],
        rows: rows.map((p) => {
          const d = p.types.Hd!.med, c = p.types.Hc!.med;
          const diff = Math.round((100 * (c - d)) / d);
          return [link(p), f(d, 1), f(c, 1), `${diff > 0 ? "+" : ""}${diff}%`, f(p.types.Hc!.n)];
        }),
        note: es ? "Precio por m² construido; en las casas incluye el valor del terreno. Ordenado de la comuna donde la casa sale relativamente más cara a la más barata." : "Price per built m²; for houses it includes the land. Sorted from the comuna where a house is relatively most expensive to the cheapest.",
      };
    }
    case "safe-ground": {
      const risk = (p: Profile) => (p.values.RS07 ?? 0) + (p.values.RS09 ?? 0) + (p.values.RS05 ?? 0);
      const rows = P.filter((p) => p.values.RS07 !== undefined).sort((a, b) => risk(a) - risk(b));
      return {
        caption: es ? "Comunas ordenadas de menor a mayor exposición a amenazas naturales (% de residentes)" : "Comunas from least to most exposed to natural hazards (% of residents)",
        head: ["#", "Comuna", es ? "Inundación" : "Flooding", es ? "Remoción en masa" : "Landslides", es ? "Suelo sísmico muy malo" : "Very poor seismic soil"],
        rows: rows.map((p, i) => [String(i + 1), link(p), `${f(p.values.RS07)}%`, `${f(p.values.RS09)}%`, `${f(p.values.RS05)}%`]),
        note: es ? "Fuente: MINVU, capa OTRAS_AMENAZAS_RMS, cruzada con la población del Censo 2024 por manzana. Orden por la suma de los tres porcentajes." : "Source: MINVU OTRAS_AMENAZAS_RMS layer, crossed with Census 2024 population by block. Sorted by the sum of the three shares.",
      };
    }
    case "avaluo": {
      const rows = P.filter((p) => avaluoRatio(p.types.Hd, p.stock.Hd)).sort((a, b) => avaluoRatio(b.types.Hd, b.stock.Hd)! - avaluoRatio(a.types.Hd, a.stock.Hd)!);
      return {
        caption: es ? `Departamentos: avalúo fiscal vs. precio de compraventa por m² (${window})` : `Apartments: fiscal appraisal vs sale price per m² (${window})`,
        head: ["Comuna", es ? "Avalúo fiscal UF/m²" : "Fiscal appraisal UF/m²", es ? "Compraventas UF/m²" : "Sales UF/m²", es ? "Precio ÷ avalúo" : "Price ÷ appraisal", es ? "Deptos en catastro" : "Apts in catastro"],
        rows: rows.map((p) => [link(p), f(p.stock.Hd!.av, 1), f(p.types.Hd!.med, 1), `${f(avaluoRatio(p.types.Hd, p.stock.Hd), 1)}×`, f(p.stock.Hd!.n)]),
        note: es
          ? "Avalúo: mediana del avalúo fiscal por m² construido de todos los departamentos de la comuna (SII, Detalle Catastral 2026-2). Precio: mediana de las compraventas inscritas (SII F2890). Las ventas se inclinan hacia edificios nuevos, por eso el cociente es una referencia, no un multiplicador exacto para cada unidad."
          : "Appraisal: median fiscal appraisal per built m² of every apartment in the comuna (SII Detalle Catastral 2026-2). Price: median of recorded sales (SII F2890). Sales lean toward new buildings, so the ratio is a reference, not an exact multiplier for each unit.",
      };
    }
    case "stock-age": {
      const rows = P.filter((p) => p.stock.Hd?.yr).sort((a, b) => b.stock.Hd!.new! - a.stock.Hd!.new!);
      const pc = (v: number | undefined) => (typeof v === "number" ? `${f(v, 0)}%` : dash);
      return {
        caption: es ? "Antigüedad de los departamentos por comuna (de más a menos edificios nuevos)" : "Age of apartments by comuna (most new buildings first)",
        head: ["Comuna", es ? "Año mediano" : "Median year", es ? "Construidos desde 2015" : "Built 2015 or later", es ? "Antes de 1980" : "Before 1980", es ? "Casas: año mediano" : "Houses: median year", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p) => [link(p), String(p.stock.Hd!.yr), pc(p.stock.Hd!.new), pc(p.stock.Hd!.old), p.stock.Hc?.yr ? String(p.stock.Hc.yr) : dash, f(p.types.Hd?.med, 1)]),
        note: es
          ? "Año de construcción registrado por el SII para cada rol habitacional (Detalle Catastral 2026-2), contando unidades, no edificios. Precio: mediana de compraventas SII F2890."
          : "Year built as recorded by SII for each residential rol (Detalle Catastral 2026-2), counting units, not buildings. Price: median of SII F2890 sales.",
      };
    }
    case "linea7": {
      const slugs = ["renca", "cerro-navia", "quinta-normal", "santiago", "recoleta", "providencia", "las-condes", "vitacura"];
      const rows = slugs.map((s) => P.find((p) => p.slug === s)).filter((p): p is Profile => !!p);
      return {
        caption: es ? "Comunas de la futura Línea 7: precio, transporte actual y antigüedad" : "Comunas on the future Line 7: price, current transit and age",
        head: ["Comuna", es ? "Deptos UF/m²" : "Apts UF/m²", es ? "Casas UF/m²" : "Houses UF/m²", es ? "Salidas/h hoy (7–9 h)" : "Departures/h today (7–9 am)", es ? "Deptos desde 2015" : "Apts built 2015+", es ? "Índice general" : "Overall score"],
        rows: rows.map((p) => [link(p), f(p.types.Hd?.med, 1), f(p.types.Hc?.med, 1), f(p.values.IN04), typeof p.stock.Hd?.new === "number" ? `${f(p.stock.Hd.new, 0)}%` : dash, f(p.values.QX00)]),
        note: es
          ? "De poniente a oriente. Precios: SII F2890 + Detalle Catastral; transporte: DTPM GTFS (buses y metro existentes a menos de 500 m de cada edificio). Recoleta solo toca la línea en Baquedano."
          : "West to east. Prices: SII F2890 + Detalle Catastral; transit: DTPM GTFS (existing bus and metro within 500 m of each building). Recoleta only touches the line at Baquedano.",
      };
    }
    case "heat": {
      const rows = P.filter((p) => p.values.CL01 !== undefined).sort((a, b) => b.values.CL01 - a.values.CL01);
      const fut = (p: Profile) => (typeof p.extras.CL01_d === "number" ? f(p.values.CL01 + p.extras.CL01_d) : dash);
      return {
        caption: es ? "Días al año sobre 30 °C por comuna: clima histórico y proyección 2035–2065" : "Days a year above 30 °C by comuna: historical climate and 2035–2065 projection",
        head: ["#", "Comuna", es ? "Días >30 °C (1980–2010)" : "Days >30 °C (1980–2010)", es ? "Proyección 2035–2065" : "2035–2065 projection", es ? "Vegetación (NDVI)" : "Vegetation (NDVI)", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.values.CL01), fut(p), f(p.values.EN04, 2), f(p.types.Hd?.med, 1)]),
        note: es
          ? "Clima: ARClim (Ministerio del Medio Ambiente, CR2), días con máxima sobre 30 °C, promedio 1980–2010 y escenario SSP2-4.5 para 2035–2065. Resolución de origen ~5 km. NDVI: Sentinel-2, enero 2026."
          : "Climate: ARClim (Ministry of Environment, CR2), days with a maximum above 30 °C, 1980–2010 average and SSP2-4.5 scenario for 2035–2065. Source resolution ~5 km. NDVI: Sentinel-2, January 2026.",
      };
    }
    case "night-noise": {
      const pc = (v: unknown) => (typeof v === "number" ? `${f(v * 100)}%` : dash);
      const rows = P.filter((p) => typeof p.extras.EN03_night55 === "number").sort((a, b) => (a.extras.EN03_night55 as number) - (b.extras.EN03_night55 as number));
      return {
        caption: es ? "Ruido de noche y de día: % de la población expuesta por comuna (de menos a más ruido nocturno)" : "Night and day noise: % of residents exposed by comuna (least night noise first)",
        head: ["#", "Comuna", es ? "Noche > 55 dB" : "Night > 55 dB", es ? "Día > 65 dB" : "Day > 65 dB", es ? "Ruido diurno medio (dBA)" : "Average day noise (dBA)", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), pc(p.extras.EN03_night55), pc(p.extras.EN03_day65), f(p.values.EN03), f(p.types.Hd?.med, 1)]),
        note: es
          ? "Fuente: Ministerio del Medio Ambiente, Mapa de Ruido del Gran Santiago Urbano 2023 (población expuesta por comuna). 55 dB de noche y 65 dB de día son los umbrales que usa el MMA para exposición alta."
          : "Source: Ministry of Environment, Greater Santiago Urban Noise Map 2023 (population exposed by comuna). 55 dB at night and 65 dB by day are the thresholds the ministry uses for high exposure.",
      };
    }
    case "seniors": {
      const rows = P.filter((p) => p.values.IN01 !== undefined).sort((a, b) => b.values.IN01 - a.values.IN01 || (b.values.IN04 ?? 0) - (a.values.IN04 ?? 0));
      const pc = (v: unknown) => (typeof v === "number" ? `${f(v * 100)}%` : dash);
      return {
        caption: es ? "Lo que pesa al envejecer en un barrio: servicios a pie, transporte, ruido nocturno, calor y seguridad" : "What matters when ageing in place: walkable services, transit, night noise, heat and safety",
        head: ["#", "Comuna", es ? "Servicios a pie (0–100)" : "Walkable services (0–100)", es ? "Salidas/h (7–9 h)" : "Departures/h (7–9 am)", es ? "Noche > 55 dB" : "Night > 55 dB", es ? "Días >30 °C" : "Days >30 °C", es ? "Delitos violentos /100 mil" : "Violent crime /100k", es ? "Deptos UF/m²" : "Apts UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.values.IN01), f(p.values.IN04), pc(p.extras.EN03_night55), f(p.values.CL01), f(p.values.RS01), f(p.types.Hd?.med, 1)]),
        note: es
          ? "Ordenado por servicios a pie (alimentos, salud, farmacias y paraderos a 5–20 minutos caminando, Overture Maps). Transporte: DTPM GTFS. Ruido: MMA 2023. Calor: ARClim 1980–2010. Delitos: CEAD 2025."
          : "Sorted by walkable services (groceries, health, pharmacies and stops within a 5–20 minute walk, Overture Maps). Transit: DTPM GTFS. Noise: Ministry of Environment 2023. Heat: ARClim 1980–2010. Crime: CEAD 2025.",
      };
    }
    case "luxury": {
      const rows = P.filter((p) => p.types.Hd && p.types.Hd.n >= 300).sort((a, b) => b.types.Hd!.p75 - a.types.Hd!.p75).slice(0, 12);
      return {
        caption: es ? `El segmento alto: desde qué precio un departamento está en el 25% más caro de su comuna (${window})` : `The top segment: the price from which an apartment is in its comuna's most expensive 25% (${window})`,
        head: ["#", "Comuna", es ? "Umbral 25% más caro (p75, UF/m²)" : "Top-25% threshold (p75, UF/m²)", es ? "Mediana UF/m²" : "Median UF/m²", es ? "Ventas" : "Sales", es ? "Casas p75 UF/m²" : "Houses p75 UF/m²"],
        rows: rows.map((p, i) => [String(i + 1), link(p), f(p.types.Hd!.p75, 1), f(p.types.Hd!.med, 1), f(p.types.Hd!.n), f(p.types.Hc?.p75, 1)]),
        note: es ? "p75: tres de cada cuatro compraventas de departamentos de la comuna se cerraron bajo este valor por m². Solo comunas con al menos 300 ventas. Fuente: SII, cálculo PROMETEO." : "p75: three in four apartment sales in the comuna closed below this value per m². Only comunas with at least 300 sales. Source: SII, PROMETEO calculation.",
      };
    }
    case "houses-market": {
      const rows = P.filter((p) => p.types.Hc && p.types.Hc.n >= 300).sort((a, b) => b.types.Hc!.n - a.types.Hc!.n);
      return {
        caption: es ? `Casas: dónde se compran más, a qué precio y de qué edad (${window})` : `Houses: where most are bought, at what price and how old (${window})`,
        head: ["#", "Comuna", es ? "Ventas de casas" : "House sales", es ? "Mediana UF/m²" : "Median UF/m²", es ? "Rango típico" : "Typical range", es ? "Año típico de construcción" : "Typical year built", es ? "Índice general" : "Overall score"],
        rows: rows.map((p, i) => {
          const s = p.types.Hc!;
          return [String(i + 1), link(p), f(s.n), f(s.med, 1), `${f(s.p25, 1)}–${f(s.p75, 1)}`, p.stock.Hc?.yr ? String(p.stock.Hc.yr) : dash, f(p.values.QX00)];
        }),
        note: es
          ? "Compraventas inscritas de casas (SII F2890 + Detalle Catastral), UF por m² construido con el terreno incluido en el precio. Año típico: mediana del año de construcción de todas las casas de la comuna (catastro SII 2026-2). Solo comunas con al menos 300 ventas."
          : "Recorded house sales (SII F2890 + Detalle Catastral), UF per built m² with the land included in the price. Typical year: median year built of all houses in the comuna (SII catastro 2026-2). Only comunas with at least 300 sales.",
      };
    }
    case "san-ramon": {
      const slugs = ["lo-barnechea", "vitacura", "las-condes", "la-reina", "penalolen", "la-florida"];
      const rows = slugs.map((x) => P.find((p) => p.slug === x)).filter((p): p is Profile => !!p);
      return {
        caption: es ? "Comunas de la ciudad sobre el piedemonte de la falla San Ramón: población, precio y otras amenazas" : "City comunas on the San Ramón fault foothills: population, price and other hazards",
        head: ["Comuna", es ? "Población (Censo 2024)" : "Population (2024 Census)", es ? "Deptos UF/m²" : "Apts UF/m²", es ? "Casas UF/m²" : "Houses UF/m²", es ? "Residentes en remoción en masa" : "Residents in landslide zones", es ? "Deptos: año típico" : "Apts: typical year"],
        rows: rows.map((p) => [link(p), typeof p.pop === "number" ? f(p.pop) : dash, f(p.types.Hd?.med, 1), f(p.types.Hc?.med, 1), p.values.RS09 !== undefined ? `${f(p.values.RS09)}%` : dash, p.stock.Hd?.yr ? String(p.stock.Hd.yr) : dash]),
        note: es
          ? "Puente Alto y Pirque, también en el área de influencia de la falla, no están entre las 32 comunas que cubre PROMETEO. La falla no está en las capas oficiales del PRMS, por eso no aparece como columna de riesgo. Remoción en masa: MINVU con población del Censo 2024."
          : "Puente Alto and Pirque, also in the fault's area of influence, are not among the 32 comunas PROMETEO covers. The fault is not in the official zoning-plan layers, so it has no hazard column. Landslides: MINVU with 2024 Census population.",
      };
    }
    default:
      if (key.startsWith("profile-")) return profileTable(key.slice(8), ds, l);
      if (key.startsWith("set-")) return setTable(key.slice(4).split("+"), ds, l);
      return null;
  }
}

/** a few comunas side by side, as columns: {{table:set-la-cisterna+cerrillos+estacion-central}} */
function setTable(slugs: string[], ds: Dataset, l: Locale): DataTable | null {
  const es = l === "es";
  const ps = slugs.map((s) => ds.profiles.find((p) => p.slug === s)).filter((p): p is Profile => !!p);
  if (ps.length < 2 || ps.length !== slugs.length) return null;
  const f = (v: number | undefined, d = 0) => (typeof v === "number" ? fmt(l, v, d) : dash);
  const pct = (v: unknown) => (typeof v === "number" ? `${f(v * 100)}%` : dash);
  const rows: Array<[string, (p: Profile) => string]> = [
    [es ? "Departamentos, mediana UF/m²" : "Apartments, median UF/m²", (p) => f(p.types.Hd?.med, 1)],
    [es ? "Rango típico UF/m² (p25–p75)" : "Typical range UF/m² (p25–p75)", (p) => (p.types.Hd ? `${f(p.types.Hd.p25, 1)}–${f(p.types.Hd.p75, 1)}` : dash)],
    [es ? "Compraventas de departamentos" : "Apartment sales", (p) => f(p.types.Hd?.n)],
    [es ? "Departamentos construidos desde 2015" : "Apartments built 2015 or later", (p) => (typeof p.stock.Hd?.new === "number" ? `${f(p.stock.Hd.new)}%` : dash)],
    [es ? "Precio ÷ avalúo fiscal" : "Price ÷ fiscal appraisal", (p) => { const r = avaluoRatio(p.types.Hd, p.stock.Hd); return typeof r === "number" ? `${f(r, 1)}×` : dash; }],
    [es ? "Índice general (0–100)" : "Overall score (0–100)", (p) => f(p.values.QX00)],
    [es ? "Servicios a pie (0–100)" : "Walkable services (0–100)", (p) => f(p.values.IN01)],
    [es ? "Transporte: salidas/h en hora punta" : "Transit: peak departures/h", (p) => f(p.values.IN04)],
    [es ? "Delitos violentos por 100 mil hab." : "Violent crime per 100k", (p) => f(p.values.RS01)],
    [es ? "Hogares víctimas (ENUSC)" : "Victim households (ENUSC)", (p) => (typeof p.values.RS03 === "number" ? `${f(p.values.RS03, 1)}%` : dash)],
    [es ? "Ruido nocturno > 55 dB (residentes)" : "Night noise > 55 dB (residents)", (p) => pct(p.extras.EN03_night55)],
    [es ? "Residentes en zona de inundación" : "Residents in flood zones", (p) => (typeof p.values.RS07 === "number" ? `${f(p.values.RS07)}%` : dash)],
  ];
  return {
    caption: es ? `${ps.map((p) => p.name).join(", ")}: lado a lado` : `${ps.map((p) => p.name).join(", ")}: side by side`,
    head: [es ? "Indicador" : "Indicator", ...ps.map((p) => p.name)],
    rows: [[es ? "Ficha de la comuna" : "Comuna profile", ...ps.map(link)], ...rows.map(([label, get]) => [label, ...ps.map(get)])],
    note: es
      ? `Precios: compraventas SII ${monthYear(l, ds.period[0])}–${monthYear(l, ds.period[1])} (F2890 + Detalle Catastral); antigüedad y avalúo: catastro SII 2026-2. Seguridad: CEAD 2025 y ENUSC 2024. Acceso: DTPM y Overture. Ruido: MMA 2023. Inundación: MINVU con Censo 2024.`
      : `Prices: SII sales ${monthYear(l, ds.period[0])}–${monthYear(l, ds.period[1])} (F2890 + Detalle Catastral); age and appraisal: SII catastro 2026-2. Safety: CEAD 2025 and ENUSC 2024. Access: DTPM and Overture. Noise: Ministry of Environment 2023. Floods: MINVU with 2024 Census.`,
  };
}

/** one comuna against the region: {{table:profile-<slug>}}, for "vivir en <comuna>" articles */
function profileTable(slug: string, ds: Dataset, l: Locale): DataTable | null {
  const es = l === "es";
  const p = ds.profiles.find((x) => x.slug === slug);
  if (!p) return null;
  const N = ds.total;
  const f = (v: number | undefined, d = 0) => (typeof v === "number" ? fmt(l, v, d) : dash);
  const med = (get: (x: Profile) => number | undefined) => {
    const v = ds.profiles.map(get).filter((x): x is number => typeof x === "number").sort((a, b) => a - b);
    return v.length ? (v.length % 2 ? v[(v.length - 1) / 2] : (v[v.length / 2 - 1] + v[v.length / 2]) / 2) : undefined;
  };
  /** rank where 1 = best for the reader: high is better unless lowBetter */
  const rank = (get: (x: Profile) => number | undefined, lowBetter: boolean) => {
    const v = get(p);
    if (typeof v !== "number") return dash;
    const better = ds.profiles.filter((x) => { const o = get(x); return typeof o === "number" && (lowBetter ? o < v : o > v); }).length;
    return `${better + 1}/${N}`;
  };
  const pct = (v: unknown) => (typeof v === "number" ? `${f(v * 100)}%` : dash);
  type Row = [string, (x: Profile) => number | undefined, number, boolean | null, string?];
  const rowsDef: Row[] = [
    [es ? "Departamentos, UF/m²" : "Apartments, UF/m²", (x) => x.types.Hd?.med, 1, null],
    [es ? "Casas, UF/m²" : "Houses, UF/m²", (x) => x.types.Hc?.med, 1, null],
    [es ? "Compraventas de departamentos" : "Apartment sales", (x) => x.types.Hd?.n, 0, null],
    [es ? "Índice general (0–100)" : "Overall score (0–100)", (x) => x.values.QX00, 0, false],
    [es ? "Servicios a pie (0–100)" : "Walkable services (0–100)", (x) => x.values.IN01, 0, false],
    [es ? "Transporte: salidas/h en hora punta" : "Transit: peak departures/h", (x) => x.values.IN04, 0, false],
    [es ? "Delitos violentos por 100 mil hab." : "Violent crime per 100k", (x) => x.values.RS01, 0, true],
    [es ? "Hogares víctimas (ENUSC), %" : "Victim households (ENUSC), %", (x) => x.values.RS03, 1, true],
    [es ? "Vegetación (NDVI)" : "Vegetation (NDVI)", (x) => x.values.EN04, 2, false],
    [es ? "Residentes con ruido nocturno > 55 dB" : "Residents with night noise > 55 dB", (x) => (typeof x.extras.EN03_night55 === "number" ? x.extras.EN03_night55 : undefined), -1, true],
    [es ? "Días al año sobre 30 °C" : "Days a year above 30 °C", (x) => x.values.CL01, 0, true],
    [es ? "Residentes en zona de inundación, %" : "Residents in flood zones, %", (x) => x.values.RS07, 0, true],
    [es ? "Densidad (hab/km²)" : "Density (people/km²)", (x) => x.values.SO01, 0, null],
  ];
  return {
    caption: es ? `${p.name} frente a las demás comunas del Gran Santiago` : `${p.name} against the other Greater Santiago comunas`,
    head: [es ? "Indicador" : "Indicator", p.name, es ? "Mediana de las comunas" : "Median of comunas", es ? "Puesto (1 = mejor)" : "Rank (1 = best)"],
    rows: rowsDef
      .filter(([, get]) => typeof get(p) === "number")
      .map(([label, get, d, lowBetter]) => [label, d < 0 ? pct(get(p)) : f(get(p), d), d < 0 ? pct(med(get)) : f(med(get), d), lowBetter === null ? dash : rank(get, lowBetter)]),
    note: es
      ? "Fuentes: SII (precios), CEAD 2025 y ENUSC 2024 (seguridad), DTPM y Overture (acceso), Sentinel-2, MMA 2023 y ARClim (entorno y clima), MINVU y Censo 2024 (riesgo y densidad). Precio, ventas y densidad no tienen «mejor» y no se ordenan."
      : "Sources: SII (prices), CEAD 2025 and ENUSC 2024 (safety), DTPM and Overture (access), Sentinel-2, Ministry of Environment 2023 and ARClim (environment and climate), MINVU and 2024 Census (hazards and density). Price, sales and density have no 'better' and are not ranked.",
  };
}

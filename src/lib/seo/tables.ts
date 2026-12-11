/**
 * Data tables and inline values for blog articles, computed from the comuna dataset at build time,
 * so an article's numbers move with the data instead of going stale.
 *
 * Inline: {{Hd:nunoa}} type median, {{IN04:santiago}} metric value, {{rank:Hd:nunoa}}, {{n:Hd:nunoa}},
 * {{rm:Hd}} region median, {{rmn:Hd}} region sales, {{from}} / {{to}} price window, {{total}} comunas,
 * {{x:RS01_chg:nunoa}} a numeric extra (signed), {{share:Hd:santiago}} the comuna's % of regional sales.
 * Housing stock (SII catastro): {{st:av:Hd:nunoa}} avalúo UF/m², {{st:yr:Hd:nunoa}} median year built,
 * {{st:new:Hd:nunoa}} % built 2015+, {{st:old:Hd:nunoa}} % before 1980, {{st:park:Hd:nunoa}} parking rols per
 * 100 apartments (omit the slug for the region),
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

export function inlineValue(token: string, ds: Dataset, l: Locale): string | null {
  const parts = token.split(":");
  const by = (slug: string): Profile | undefined => ds.profiles.find((p) => p.slug === slug);
  if (parts[0] === "from") return monthYear(l, ds.period[0]);
  if (parts[0] === "to") return monthYear(l, ds.period[1]);
  if (parts[0] === "total") return String(ds.total);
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
    default:
      return null;
  }
}

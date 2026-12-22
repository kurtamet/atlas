/**
 * Comuna-vs-comuna comparison pages (/comparar/<a>-vs-<b>): the pairs people actually weigh when buying,
 * with copy generated from the same comuna dataset as the profiles, so the verdict follows the data.
 */
import type { Dataset, Profile, TypeKey } from "./comunas.ts";
import type { Locale } from "./site.ts";
import { fmt } from "./format.ts";

/** curated pairs, neighbours or typical alternatives; slugs from slugify(comuna name) */
export const PAIRS: Array<[string, string]> = [
  ["nunoa", "providencia"],
  ["providencia", "las-condes"],
  ["las-condes", "vitacura"],
  ["vitacura", "lo-barnechea"],
  ["nunoa", "las-condes"],
  ["nunoa", "macul"],
  ["nunoa", "la-reina"],
  ["la-reina", "penalolen"],
  ["la-florida", "penalolen"],
  ["la-florida", "macul"],
  ["macul", "san-joaquin"],
  ["santiago", "providencia"],
  ["santiago", "estacion-central"],
  ["santiago", "independencia"],
  ["independencia", "recoleta"],
  ["san-miguel", "la-cisterna"],
  ["maipu", "pudahuel"],
  ["maipu", "cerrillos"],
  ["quilicura", "huechuraba"],
  // from Search Console queries (2026-12)
  ["nunoa", "la-cisterna"],
  ["la-cisterna", "estacion-central"],
  ["nunoa", "estacion-central"],
  // 2026-12-22 export: "comunas emergentes" questions
  ["la-cisterna", "cerrillos"],
  ["independencia", "estacion-central"],
  ["cerrillos", "estacion-central"],
  ["nunoa", "san-miguel"],
];

export const pairSlug = (a: string, b: string) => `${a}-vs-${b}`;

export function pairOf(slug: string, ds: Dataset): [Profile, Profile] | null {
  const pair = PAIRS.find(([a, b]) => pairSlug(a, b) === slug);
  if (!pair) return null;
  const a = ds.profiles.find((p) => p.slug === pair[0]), b = ds.profiles.find((p) => p.slug === pair[1]);
  return a && b ? [a, b] : null;
}

/** comparisons that include a comuna, for links from its profile */
export const pairsWith = (slug: string) => PAIRS.filter(([a, b]) => a === slug || b === slug);

type Better = "high" | "low" | null;
export interface CompareRow { label: string; a: string; b: string; better: "a" | "b" | null; note?: string }
export interface CompareCopy {
  title: string;
  description: string;
  lead: string;
  rows: CompareRow[];
  verdict: string[];
  faq: Array<{ q: string; a: string }>;
}

export function compareCopy(A: Profile, B: Profile, ds: Dataset, l: Locale): CompareCopy {
  const es = l === "es";
  const f = (v: number | undefined, d = 0) => (typeof v === "number" ? fmt(l, v, d) : "–");
  const rows: CompareRow[] = [];
  const add = (label: string, va: number | undefined, vb: number | undefined, d: number, better: Better, unit = "", note?: string) => {
    if (va === undefined && vb === undefined) return;
    let w: CompareRow["better"] = null;
    // mark a winner only where the shown values differ by at least 3 % (64 vs 64 dBA is a tie)
    const ra = va === undefined ? undefined : +va.toFixed(d), rb = vb === undefined ? undefined : +vb.toFixed(d);
    if (better && ra !== undefined && rb !== undefined && Math.abs(ra - rb) / Math.max(Math.abs(ra), Math.abs(rb), 1e-9) >= 0.03) w = (better === "high") === ra > rb ? "a" : "b";
    rows.push({ label, a: va === undefined ? "–" : `${f(va, d)}${unit}`, b: vb === undefined ? "–" : `${f(vb, d)}${unit}`, better: w, note });
  };
  const t = (p: Profile, k: TypeKey) => p.types[k];
  add(es ? "Departamentos, UF/m² (mediana)" : "Apartments, UF/m² (median)", t(A, "Hd")?.med, t(B, "Hd")?.med, 1, null, "", "SII");
  add(es ? "Casas, UF/m² (mediana)" : "Houses, UF/m² (median)", t(A, "Hc")?.med, t(B, "Hc")?.med, 1, null, "", "SII");
  add(es ? "Compraventas de departamentos" : "Apartment sales", t(A, "Hd")?.n, t(B, "Hd")?.n, 0, null, "", es ? "período de precios" : "price window");
  add(es ? "Índice general (0–100)" : "Overall score (0–100)", A.values.QX00, B.values.QX00, 0, "high", "", "PROMETEO");
  add(es ? "Delitos violentos por 100 mil hab." : "Violent crime per 100k", A.values.RS01, B.values.RS01, 0, "low", "", "CEAD 2025");
  add(es ? "Hogares víctimas" : "Victim households", A.values.RS03, B.values.RS03, 1, "low", "%", "ENUSC 2024");
  add(es ? "Transporte: salidas/h en hora punta" : "Transit: peak departures/h", A.values.IN04, B.values.IN04, 0, "high", "", "DTPM");
  add(es ? "Servicios a pie (0–100)" : "Walkable services (0–100)", A.values.IN01, B.values.IN01, 0, "high", "", "Overture");
  add(es ? "Vegetación (NDVI)" : "Vegetation (NDVI)", A.values.EN04, B.values.EN04, 2, "high", "", "Sentinel-2");
  add(es ? "Ruido diurno (dBA)" : "Daytime noise (dBA)", A.values.EN03, B.values.EN03, 0, "low", "", "MMA 2023");
  add("PM2.5 (µg/m³)", A.values.EN01, B.values.EN01, 1, "low", "", "SINCA");
  add(es ? "Residentes en zona de inundación" : "Residents in flood zones", A.values.RS07, B.values.RS07, 0, "low", "%", "MINVU");
  add(es ? "Residentes en zona de remoción en masa" : "Residents in landslide zones", A.values.RS09, B.values.RS09, 0, "low", "%", "MINVU");
  add(es ? "Residentes sobre suelo sísmico muy malo" : "Residents on very poor seismic soil", A.values.RS05, B.values.RS05, 0, "low", "%", "MINVU");
  add(es ? "Densidad (hab/km²)" : "Density (people/km²)", A.values.SO01, B.values.SO01, 0, null, "", "Censo 2024");
  add(es ? "Población" : "Population", A.pop ?? undefined, B.pop ?? undefined, 0, null, "", "Censo 2024");

  // verdict, one sentence per dimension where the data says something
  const v: string[] = [];
  const ha = t(A, "Hd")?.med, hb = t(B, "Hd")?.med;
  let priceLine = "";
  if (ha && hb) {
    const [hi, lo, ph, pl] = ha >= hb ? [A, B, ha, hb] : [B, A, hb, ha];
    const pct = Math.round((100 * (ph - pl)) / pl);
    priceLine = pct < 5
      ? es ? `Por m² de departamento cuestan casi lo mismo: ${f(ha, 1)} UF en ${A.name} y ${f(hb, 1)} UF en ${B.name}.` : `Per apartment m² they cost about the same: ${f(ha, 1)} UF in ${A.name} and ${f(hb, 1)} UF in ${B.name}.`
      : es ? `Un departamento en ${hi.name} cuesta un ${pct}% más por m² que en ${lo.name} (${f(ph, 1)} frente a ${f(pl, 1)} UF/m²).` : `An apartment in ${hi.name} costs ${pct}% more per m² than in ${lo.name} (${f(ph, 1)} vs ${f(pl, 1)} UF/m²).`;
    v.push(priceLine);
  }
  const qa = A.values.QX00, qb = B.values.QX00;
  let scoreLine = "";
  if (qa !== undefined && qb !== undefined) {
    scoreLine = Math.abs(qa - qb) <= 2
      ? es ? `En el índice general están prácticamente empatadas (${qa} y ${qb} de 100).` : `On the overall score they are practically tied (${qa} and ${qb} out of 100).`
      : es ? `${qa > qb ? A.name : B.name} tiene mejor índice general (${Math.max(qa, qb)} frente a ${Math.min(qa, qb)} de 100), que resume entorno, acceso, clima y riesgos.` : `${qa > qb ? A.name : B.name} has the better overall score (${Math.max(qa, qb)} vs ${Math.min(qa, qb)} out of 100), which sums up environment, access, climate and hazards.`;
    v.push(scoreLine);
  }
  const ca = A.values.RS01, cb = B.values.RS01;
  let crimeLine = "";
  if (ca !== undefined && cb !== undefined) {
    const [lo, hi] = ca <= cb ? [A, B] : [B, A];
    const ratio = Math.max(ca, cb) / Math.min(ca, cb);
    crimeLine = ratio < 1.15
      ? es ? `Tienen tasas de delitos violentos similares (${f(ca)} y ${f(cb)} casos por 100 mil hab.).` : `They have similar violent crime rates (${f(ca)} and ${f(cb)} cases per 100k).`
      : es ? `${lo.name} registra menos delitos violentos por habitante: ${f(lo.values.RS01)} frente a ${f(hi.values.RS01)} casos por 100 mil.` : `${lo.name} records less violent crime per resident: ${f(lo.values.RS01)} vs ${f(hi.values.RS01)} cases per 100k.`;
    v.push(crimeLine);
  }
  const ta = A.values.IN04, tb = B.values.IN04, wa = A.values.IN01, wb = B.values.IN01;
  if (ta !== undefined && tb !== undefined && Math.abs(ta - tb) / Math.max(ta, tb) < 0.08) {
    v.push(es ? `En transporte público en hora punta son parecidas (${f(ta)} y ${f(tb)} salidas/h)${wa !== undefined && wb !== undefined && wa !== wb ? `; en servicios a pie gana ${wa > wb ? A.name : B.name} (${Math.max(wa, wb)}/100)` : ""}.` : `They have similar peak-hour public transport (${f(ta)} and ${f(tb)} departures/h)${wa !== undefined && wb !== undefined && wa !== wb ? `; ${wa > wb ? A.name : B.name} wins on walkable services (${Math.max(wa, wb)}/100)` : ""}.`);
  } else if (ta !== undefined && tb !== undefined) {
    const tw = ta >= tb ? A : B;
    v.push(
      es
        ? `${tw.name} tiene más transporte público en hora punta (${f(Math.max(ta, tb))} frente a ${f(Math.min(ta, tb))} salidas/h)${wa !== undefined && wb !== undefined && wa !== wb ? `; en servicios a pie gana ${wa > wb ? A.name : B.name} (${Math.max(wa, wb)}/100)` : ""}.`
        : `${tw.name} has more peak-hour public transport (${f(Math.max(ta, tb))} vs ${f(Math.min(ta, tb))} departures/h)${wa !== undefined && wb !== undefined && wa !== wb ? `; ${wa > wb ? A.name : B.name} wins on walkable services (${Math.max(wa, wb)}/100)` : ""}.`,
    );
  }
  const ga = A.values.EN04, gb = B.values.EN04;
  if (ga !== undefined && gb !== undefined && Math.abs(ga - gb) >= 0.02) {
    const g = ga > gb ? A : B;
    v.push(es ? `${g.name} es más verde (NDVI ${f(Math.max(ga, gb), 2)} frente a ${f(Math.min(ga, gb), 2)}).` : `${g.name} is greener (NDVI ${f(Math.max(ga, gb), 2)} vs ${f(Math.min(ga, gb), 2)}).`);
  }
  const risk = (p: Profile) => (p.values.RS07 ?? 0) + (p.values.RS09 ?? 0) + (p.values.RS05 ?? 0);
  const hz = (p: Profile) => {
    const parts: string[] = [];
    if ((p.values.RS07 ?? 0) >= 10) parts.push(es ? `${f(p.values.RS07)}% de residentes en zona de inundación` : `${f(p.values.RS07)}% of residents in flood zones`);
    if ((p.values.RS09 ?? 0) >= 10) parts.push(es ? `${f(p.values.RS09)}% en remoción en masa` : `${f(p.values.RS09)}% in landslide zones`);
    if ((p.values.RS05 ?? 0) >= 10) parts.push(es ? `${f(p.values.RS05)}% sobre suelo sísmico muy malo` : `${f(p.values.RS05)}% on very poor seismic soil`);
    return parts.join(", ");
  };
  const [safer, riskier] = risk(A) <= risk(B) ? [A, B] : [B, A];
  if (hz(riskier)) v.push(es ? `Riesgos naturales: ${riskier.name} tiene ${hz(riskier)}${hz(safer) ? `; ${safer.name}, ${hz(safer)}` : `, mientras ${safer.name} tiene poca exposición`}. Revisa la dirección exacta en el mapa.` : `Natural hazards: ${riskier.name} has ${hz(riskier)}${hz(safer) ? `; ${safer.name}, ${hz(safer)}` : `, while ${safer.name} has little exposure`}. Check the exact address on the map.`);

  const title = es ? `${A.name} o ${B.name}: ¿dónde conviene comprar?` : `${A.name} or ${B.name}: where to buy in Santiago?`;
  const pa = A.types.Hd?.med, pb = B.types.Hd?.med;
  const prices = pa && pb ? (es ? `Departamentos: ${A.name} ${f(pa, 1)} vs. ${B.name} ${f(pb, 1)} UF/m² (SII). ` : `Apartments: ${A.name} ${f(pa, 1)} vs ${B.name} ${f(pb, 1)} UF/m² (SII). `) : "";
  const description = es
    ? `${prices}Seguridad, transporte, ruido y riesgos lado a lado, con mapa gratis por dirección.`
    : `${prices}Safety, transit, noise and hazards side by side, with a free map by address.`;
  const lead = es
    ? `${A.name} y ${B.name} suelen estar en la misma lista de quien busca vivienda en Santiago. Aquí están lado a lado, con compraventas reales del SII y fuentes públicas de seguridad, transporte, entorno y riesgo. En verde, el mejor valor de cada fila.`
    : `${A.name} and ${B.name} are often on the same shortlist for people looking for a home in Santiago. Here they are side by side, with actual SII sales and public sources on safety, transit, environment and hazards. Green marks the better value in each row.`;
  const faq = [
    {
      q: es ? `¿Qué es mejor para vivir, ${A.name} o ${B.name}?` : `Which is better to live in, ${A.name} or ${B.name}?`,
      a: [scoreLine, crimeLine].filter(Boolean).join(" ") || (es ? "Depende de tus prioridades: revisa la tabla." : "It depends on your priorities: see the table."),
    },
    ...(priceLine ? [{ q: es ? `¿Dónde es más barato comprar departamento, en ${A.name} o en ${B.name}?` : `Where is it cheaper to buy an apartment, ${A.name} or ${B.name}?`, a: priceLine }] : []),
    {
      q: es ? "¿De dónde salen estos datos?" : "Where does this data come from?",
      a: es
        ? "Precios: compraventas inscritas en el SII (F2890 + Detalle Catastral). Seguridad: CEAD 2025 y ENUSC 2024. Transporte: DTPM GTFS. Entorno: Sentinel-2, MMA y SINCA. Riesgos: MINVU con población del Censo 2024. Solo agregados por comuna."
        : "Prices: sales recorded by SII (F2890 + Detalle Catastral). Safety: CEAD 2025 and ENUSC 2024. Transit: DTPM GTFS. Environment: Sentinel-2, Ministry of Environment and SINCA. Hazards: MINVU with 2024 Census population. Comuna aggregates only.",
    },
  ];
  return { title, description, lead, rows, verdict: v, faq };
}

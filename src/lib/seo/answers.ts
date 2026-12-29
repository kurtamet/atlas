/**
 * The short answer shown at the top of an article or ranking, before the introduction: one or two sentences
 * with the figures a reader came for. Numbers and comuna names come from the data ({{top:…}}, {{Hd:slug}}),
 * so an answer can never disagree with the table under it. Pages whose lead already answers the question
 * have no entry here.
 */
import type { Dataset } from "./comunas.ts";
import type { Locale } from "./site.ts";
import { fmt } from "./format.ts";
import { inlineValue } from "./tables.ts";

const ANSWERS: Record<string, Record<Locale, string>> = {
  // rankings
  "mejores-comunas-para-vivir-santiago": {
    es: "Las comunas mejor evaluadas del Gran Santiago son {{top:QX00:high:3:/100}}, según el índice general PROMETEO, que combina entorno, servicios, transporte, clima y riesgos naturales, sin contar el precio.",
    en: "The best-rated comunas in Greater Santiago are {{top:QX00:high:3:/100}}, by the PROMETEO overall score, which combines environment, services, transit, climate and natural hazards and leaves price out.",
  },
  "comunas-mas-seguras-santiago": {
    es: "Las comunas con menos delitos violentos por cada 100 mil habitantes son {{top:RS01:low:3}}. Las tasas más altas están en {{top:RS01:high:3}} (CEAD 2025).",
    en: "The comunas with the least violent crime per 100,000 residents are {{top:RS01:low:3}}. The highest rates are in {{top:RS01:high:3}} (CEAD 2025).",
  },
  "comunas-mejor-transporte-santiago": {
    es: "Las comunas con más buses y metro cerca de cada edificio son {{top:IN04:high:3}}, en salidas por hora entre las 7 y las 9. En servicios a pie lideran {{top:IN01:high:3:/100}}.",
    en: "The comunas with the most buses and metro near each building are {{top:IN04:high:3}}, in departures per hour between 7 and 9 am. For walkable services the leaders are {{top:IN01:high:3:/100}}.",
  },
  "comunas-mas-verdes-tranquilas-santiago": {
    es: "Las comunas más verdes son {{top:EN04:high:3}} (índice de vegetación NDVI). Las de menor ruido diurno promedio son {{top:EN03:low:3: dBA}}, y el aire con menos PM2.5 está en {{top:EN01:low:3: µg/m³}}.",
    en: "The greenest comunas are {{top:EN04:high:3}} (NDVI vegetation index). Average daytime noise is lowest in {{top:EN03:low:3: dBA}}, and PM2.5 is lowest in {{top:EN01:low:3: µg/m³}}.",
  },
  "comunas-departamentos-baratos-santiago": {
    es: "Los departamentos más baratos por m² del Gran Santiago están en {{top:Hd:low:4: UF/m²}}. La mediana de la Región Metropolitana es {{rm:Hd}} UF/m² (compraventas SII, {{from}} a {{to}}).",
    en: "The cheapest apartments per m² in Greater Santiago are in {{top:Hd:low:4: UF/m²}}. The Metropolitan Region median is {{rm:Hd}} UF/m² (SII sales, {{from}} to {{to}}).",
  },
  "comunas-menor-riesgo-natural-santiago": {
    es: "Las comunas con menos residentes en zonas de inundación son {{top:RS07:low:4:%}}. Las más expuestas a inundación son {{top:RS07:high:3:%}}, y a remoción en masa, {{top:RS09:high:2:%}}.",
    en: "The comunas with the fewest residents in flood zones are {{top:RS07:low:4:%}}. The most exposed to flooding are {{top:RS07:high:3:%}}, and to landslides, {{top:RS09:high:2:%}}.",
  },
  // articles
  "comunas-calidad-precio-santiago": {
    es: "Las comunas que dan más puntos de índice general por cada UF/m² pagada en departamentos son {{top:value:high:3}}, en puntos por cada 10 UF/m². Son comunas de precio bajo: el índice más alto en términos absolutos lo tienen {{top:QX00:high:2:/100}}.",
    en: "The comunas that give the most overall score per UF/m² paid for apartments are {{top:value:high:3}}, in points per 10 UF/m². These are low-price comunas: the highest score in absolute terms belongs to {{top:QX00:high:2:/100}}.",
  },
  "riesgo-inundacion-remocion-santiago": {
    es: "Las comunas con más residentes en zonas de inundación son {{top:RS07:high:3:%}}. En remoción en masa, {{top:RS09:high:2:%}}, y sobre suelo de muy mala respuesta sísmica, {{top:RS05:high:3:%}}.",
    en: "The comunas with the most residents in flood zones are {{top:RS07:high:3:%}}. For landslides, {{top:RS09:high:2:%}}, and for very poor seismic soil, {{top:RS05:high:3:%}}.",
  },
  "areas-verdes-ruido-aire-santiago": {
    es: "La vegetación y el aire mejoran hacia el oriente: las comunas más verdes son {{top:EN04:high:3}} (NDVI) y las de menos PM2.5, {{top:EN01:low:3: µg/m³}}. El ruido no sigue ese patrón: las más ruidosas de día son {{top:EN03:high:3: dBA}}.",
    en: "Vegetation and air improve towards the east: the greenest comunas are {{top:EN04:high:3}} (NDVI) and the lowest PM2.5 is in {{top:EN01:low:3: µg/m³}}. Noise does not follow that pattern: the loudest by day are {{top:EN03:high:3: dBA}}.",
  },
  "casa-o-departamento-santiago": {
    es: "Por m² construido, la casa suele ser más barata: la mediana de la Región Metropolitana es {{rm:Hc}} UF/m² en casas y {{rm:Hd}} UF/m² en departamentos. El precio de la casa incluye el terreno.",
    en: "Per built m², a house is usually cheaper: the Metropolitan Region median is {{rm:Hc}} UF/m² for houses and {{rm:Hd}} UF/m² for apartments. The house price includes the land.",
  },
  "invertir-departamento-santiago-2026": {
    es: "El mercado de departamentos con más movimiento, donde suele ser más fácil revender, está en {{top:n.Hd:high:5: ventas}} entre {{from}} y {{to}}.",
    en: "The most active apartment markets, where reselling tends to be easier, are {{top:n.Hd:high:5: sales}} between {{from}} and {{to}}.",
  },
  "donde-comprar-casa-santiago": {
    es: "Donde más casas se venden es en {{top:n.Hc:high:3: ventas}}. Las casas más caras por m² construido están en {{top:Hc:high:3: UF/m²}}; la mediana regional es {{rm:Hc}} UF/m².",
    en: "Most houses are sold in {{top:n.Hc:high:3: sales}}. The most expensive houses per built m² are in {{top:Hc:high:3: UF/m²}}; the regional median is {{rm:Hc}} UF/m².",
  },
  "precio-estacionamiento-bodega-santiago": {
    es: "En la Región Metropolitana, un estacionamiento se vende a una mediana de {{rm:Z}} UF y una bodega a {{rm:L}} UF. Los estacionamientos más caros están en {{top:Z:high:3: UF}} (compraventas SII, {{from}} a {{to}}).",
    en: "In the Santiago Metropolitan Region, a parking space sells at a median of {{rm:Z}} UF and a storage unit at {{rm:L}} UF. The most expensive parking is in {{top:Z:high:3: UF}} (SII sales, {{from}} to {{to}}).",
  },
  "precio-oficinas-locales-comerciales-santiago": {
    es: "En la Región Metropolitana, el m² de oficina se vende a una mediana de {{rm:O}} UF y el de local comercial a {{rm:C}} UF. Entre las comunas con más ventas de oficinas, Providencia está en {{O:providencia}} UF/m², Las Condes en {{O:las-condes}} y Santiago en {{O:santiago}}.",
    en: "In the Santiago Metropolitan Region, office space sells at a median of {{rm:O}} UF per m² and retail at {{rm:C}} UF. Among the comunas with the most office sales, Providencia stands at {{O:providencia}} UF/m², Las Condes at {{O:las-condes}} and Santiago at {{O:santiago}}.",
  },
  "seguridad-comunas-santiago-cead-enusc": {
    es: "Hay dos fuentes oficiales: el CEAD cuenta casos policiales y la ENUSC pregunta a los hogares si fueron víctimas. Santiago Centro lidera la primera ({{RS01:santiago}} casos por 100 mil habitantes) en parte por su población flotante; en la segunda, la mayor proporción de hogares víctimas está en {{top:RS03:high:3:%}}.",
    en: "There are two official sources: CEAD counts police cases and ENUSC asks households whether they were victims. Downtown Santiago tops the first ({{RS01:santiago}} cases per 100,000 residents) partly because of its daytime population; in the second, the highest share of victim households is in {{top:RS03:high:3:%}}.",
  },
};

/** "vivir en X" articles share one answer built from the comuna's own figures */
const LIVING = /^vivir-en-(.+)-pros-contras$/;
const SLUG_ALIAS: Record<string, string> = { "santiago-centro": "santiago" };

function livingAnswer(slug: string, ds: Dataset, l: Locale): string | null {
  const p = ds.profiles.find((x) => x.slug === (SLUG_ALIAS[slug] ?? slug));
  if (!p?.types.Hd || p.values.QX00 === undefined || p.values.RS01 === undefined) return null;
  const name = slug in SLUG_ALIAS && l === "es" ? "Santiago Centro" : p.name;
  const N = ds.total, safe = N + 1 - p.ranks.RS01;
  return l === "es"
    ? `${name} obtiene ${p.values.QX00}/100 en el índice general PROMETEO (puesto ${p.ranks.QX00} de ${N}). Un departamento se vende a una mediana de ${fmt(l, p.types.Hd.med, 1)} UF/m² (puesto ${p.ranks.Hd} de ${N}, de más caro a más barato) y la comuna registra ${fmt(l, p.values.RS01)} delitos violentos por 100 mil habitantes (puesto ${safe} de ${N}, de menos a más).`
    : `${name} scores ${p.values.QX00}/100 on the PROMETEO overall score (rank ${p.ranks.QX00} of ${N}). Apartments sell at a median of ${fmt(l, p.types.Hd.med, 1)} UF/m² (rank ${p.ranks.Hd} of ${N}, most expensive first), and the comuna records ${fmt(l, p.values.RS01)} violent crimes per 100,000 residents (rank ${safe} of ${N}, lowest first).`;
}

export function shortAnswer(slug: string, ds: Dataset, l: Locale): string | null {
  const living = slug.match(LIVING);
  if (living) return livingAnswer(living[1], ds, l);
  const src = ANSWERS[slug]?.[l];
  return src ? src.replace(/\{\{([^}]+)\}\}/g, (m, tok: string) => inlineValue(tok, ds, l) ?? m) : null;
}

export const ANSWER_SLUGS = Object.keys(ANSWERS);

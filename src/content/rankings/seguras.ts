import type { Ranking } from "./types";

const r: Ranking = {
  slug: "comunas-mas-seguras-santiago",
  updated: "2026-12-08",
  es: {
    title: "Comunas más seguras de Santiago 2026: delitos violentos por comuna (CEAD y ENUSC)",
    short: "Comunas más seguras",
    description: "Ranking de las 32 comunas del Gran Santiago según casos policiales por delitos violentos por cada 100 mil habitantes (CEAD 2025) y hogares víctimas (ENUSC 2024), con el precio del m².",
    seoTitle: "Comunas más seguras y más peligrosas de Santiago 2026",
    seoDescription: "Delitos violentos por 100 mil habitantes (CEAD 2025) y hogares víctimas (ENUSC) en las 32 comunas: de la más segura a la más peligrosa.",
    body: `
La seguridad es una de las primeras preguntas al elegir dónde vivir. Las cifras oficiales existen, pero están repartidas: el **CEAD** del Ministerio de Seguridad Pública publica los casos policiales por comuna y la **ENUSC** del INE pregunta a los hogares si fueron víctimas. PROMETEO las juntó en una sola tabla, por cada 100 mil residentes del Censo 2024.

## Ranking de comunas por delitos violentos

{{table:safety}}

## Lo que muestran los datos

- Las tasas más bajas están en [Vitacura](/comunas/vitacura) ({{RS01:vitacura}} casos por 100 mil hab.), [Las Condes](/comunas/las-condes) ({{RS01:las-condes}}) y [Lo Barnechea](/comunas/lo-barnechea) ({{RS01:lo-barnechea}}). Les siguen [La Reina](/comunas/la-reina) y [Peñalolén](/comunas/penalolen).
- Hay opciones más económicas con tasas bajo la mitad de la tabla: [Maipú](/comunas/maipu) ({{RS01:maipu}}), [La Florida](/comunas/la-florida) ({{RS01:la-florida}}), [Macul](/comunas/macul) ({{RS01:macul}}) y [Quilicura](/comunas/quilicura) ({{RS01:quilicura}}).
- [Santiago](/comunas/santiago) tiene la tasa más alta ({{RS01:santiago}}), pero buena parte se explica por la población flotante: cientos de miles de personas trabajan y circulan ahí sin ser residentes.
- En 2025 la mayoría de las comunas bajó respecto de 2024. Las mayores caídas fueron en [San Miguel](/comunas/san-miguel) ({{x:RS01_chg:san-miguel}}%), [Macul](/comunas/macul) ({{x:RS01_chg:macul}}%) y [La Cisterna](/comunas/la-cisterna) ({{x:RS01_chg:la-cisterna}}%).

## Cómo leer estas cifras

Los casos policiales cuentan denuncias y detenciones, no delitos totales: donde la gente denuncia más, la tasa sube. Por eso conviene mirarlos junto a la ENUSC, que pregunta directamente a los hogares. Y la comuna es un promedio: dentro de cada una hay barrios muy distintos. Lo explicamos en detalle en [cómo leer las cifras de delitos por comuna](/blog/seguridad-comunas-santiago-cead-enusc).

{{cta}}

## Preguntas frecuentes

### ¿Cuál es la comuna más segura de Santiago?

Por casos policiales de delitos violentos por habitante, Vitacura ({{RS01:vitacura}} por 100 mil), seguida de Las Condes ({{RS01:las-condes}}) y Lo Barnechea ({{RS01:lo-barnechea}}). En la ENUSC, Lo Barnechea y Vitacura tienen la menor proporción de hogares víctimas.

### ¿Qué comuna segura tiene departamentos más baratos?

Maipú combina una tasa de {{RS01:maipu}} casos por 100 mil habitantes con departamentos a {{Hd:maipu}} UF/m². Peñalolén ({{RS01:penalolen}}, {{Hd:penalolen}} UF/m²) y La Florida ({{RS01:la-florida}}, {{Hd:la-florida}} UF/m²) también están en la mitad más segura.

### ¿Por qué Santiago Centro aparece como la comuna más peligrosa?

Porque la tasa se calcula sobre los residentes, y Santiago recibe cada día a mucha más gente de la que vive ahí. Los delitos contra esa población flotante se suman a la comuna.

### ¿Cuáles son las comunas más peligrosas de Santiago?

Por casos policiales de delitos violentos por cada 100 mil residentes, las tasas más altas están en [Santiago](/comunas/santiago) ({{RS01:santiago}}), [La Cisterna](/comunas/la-cisterna) ({{RS01:la-cisterna}}), [Recoleta](/comunas/recoleta) ({{RS01:recoleta}}) y [Estación Central](/comunas/estacion-central) ({{RS01:estacion-central}}). En la encuesta ENUSC, la mayor proporción de hogares víctimas está en [Quinta Normal](/comunas/quinta-normal) ({{RS03:quinta-normal}}%) y La Cisterna ({{RS03:la-cisterna}}%). Dentro de cada comuna hay barrios muy distintos: revisa la dirección concreta en el mapa.
`,
  },
  en: {
    title: "Safest comunas in Santiago 2026: violent crime by comuna (CEAD and ENUSC)",
    short: "Safest comunas",
    description: "All 32 Greater Santiago comunas ranked by police cases of violent crime per 100,000 residents (CEAD 2025) and victim households (ENUSC 2024), next to the price per m².",
    seoTitle: "Safest and most dangerous comunas in Santiago 2026",
    seoDescription: "Violent crime per 100,000 residents (CEAD 2025) and victim households (ENUSC) in all 32 comunas: from the safest to the most dangerous.",
    body: `
Safety is one of the first questions when choosing where to live. Official figures exist but are scattered: Chile's Ministry of Public Security (**CEAD**) publishes police cases by comuna, and the national statistics office survey (**ENUSC**) asks households whether they were victims. PROMETEO put them in one table, per 100,000 residents of the 2024 Census.

## Comunas ranked by violent crime

{{table:safety}}

## What the data shows

- The lowest rates are in [Vitacura](/comunas/vitacura) ({{RS01:vitacura}} cases per 100k), [Las Condes](/comunas/las-condes) ({{RS01:las-condes}}) and [Lo Barnechea](/comunas/lo-barnechea) ({{RS01:lo-barnechea}}), followed by [La Reina](/comunas/la-reina) and [Peñalolén](/comunas/penalolen).
- There are cheaper options in the safer half: [Maipú](/comunas/maipu) ({{RS01:maipu}}), [La Florida](/comunas/la-florida) ({{RS01:la-florida}}), [Macul](/comunas/macul) ({{RS01:macul}}) and [Quilicura](/comunas/quilicura) ({{RS01:quilicura}}).
- [Santiago](/comunas/santiago) has the highest rate ({{RS01:santiago}}), but much of it comes from the daytime population: hundreds of thousands of people work and move through it without living there.
- In 2025 most comunas went down versus 2024. The biggest drops were in [San Miguel](/comunas/san-miguel) ({{x:RS01_chg:san-miguel}}%), [Macul](/comunas/macul) ({{x:RS01_chg:macul}}%) and [La Cisterna](/comunas/la-cisterna) ({{x:RS01_chg:la-cisterna}}%).

## How to read these figures

Police cases count reports and arrests, not all crime: where people report more, the rate rises. That is why they are best read next to ENUSC, which asks households directly. And a comuna is an average: each one contains very different neighbourhoods. We explain this in detail in [how to read crime figures by comuna](/blog/seguridad-comunas-santiago-cead-enusc).

{{cta}}

## Frequently asked questions

### What is the safest comuna in Santiago?

By police cases of violent crime per resident, Vitacura ({{RS01:vitacura}} per 100k), followed by Las Condes ({{RS01:las-condes}}) and Lo Barnechea ({{RS01:lo-barnechea}}). In ENUSC, Lo Barnechea and Vitacura have the lowest share of victim households.

### Which safe comuna has cheaper apartments?

Maipú combines a rate of {{RS01:maipu}} cases per 100k with apartments at {{Hd:maipu}} UF/m². Peñalolén ({{RS01:penalolen}}, {{Hd:penalolen}} UF/m²) and La Florida ({{RS01:la-florida}}, {{Hd:la-florida}} UF/m²) are also in the safer half.

### Why does downtown Santiago look like the most dangerous comuna?

Because the rate is computed per resident, and Santiago receives far more people every day than live there. Crimes against that daytime population count toward the comuna.

### Which are the most dangerous comunas in Santiago?

By police cases of violent crime per 100,000 residents, the highest rates are in [Santiago](/comunas/santiago) ({{RS01:santiago}}), [La Cisterna](/comunas/la-cisterna) ({{RS01:la-cisterna}}), [Recoleta](/comunas/recoleta) ({{RS01:recoleta}}) and [Estación Central](/comunas/estacion-central) ({{RS01:estacion-central}}). In the ENUSC survey, the highest share of victim households is in [Quinta Normal](/comunas/quinta-normal) ({{RS03:quinta-normal}}%) and La Cisterna ({{RS03:la-cisterna}}%). Each comuna contains very different neighbourhoods: check the specific address on the map.
`,
  },
};

export default r;

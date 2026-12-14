import type { Ranking } from "./types";

const r: Ranking = {
  slug: "comunas-departamentos-baratos-santiago",
  updated: "2026-12-08",
  es: {
    title: "Comunas con departamentos más baratos de Santiago 2026: precio real por m² (SII)",
    short: "Departamentos más baratos",
    description: "Dónde está el m² de departamento más económico del Gran Santiago según compraventas inscritas en el SII, con rango típico, volumen de ventas e índice de calidad de cada comuna.",
    seoTitle: "Comunas con departamentos más baratos de Santiago",
    seoDescription: "¿Dónde está el m² más barato? Desde unas 23 UF/m². Ranking 2026 con compraventas reales del SII, rango típico e índice de calidad por comuna.",
    body: `
Si el presupuesto manda, la primera pregunta es dónde rinde más cada UF. Esta tabla ordena las comunas del Gran Santiago desde el departamento más económico al más caro, con precios pagados en compraventas reales inscritas en el SII entre {{from}} y {{to}}, no precios de publicación.

## Ranking de comunas por precio del departamento

{{table:cheapest}}

## Lo que muestran los datos

- Las medianas más bajas están en [Lo Espejo](/comunas/lo-espejo) ({{Hd:lo-espejo}} UF/m²), [El Bosque](/comunas/el-bosque) ({{Hd:el-bosque}}), [Cerro Navia](/comunas/cerro-navia) ({{Hd:cerro-navia}}) y [San Ramón](/comunas/san-ramon) ({{Hd:san-ramon}}): menos de la mitad de la mediana regional ({{rm:Hd}} UF/m²).
- [Maipú](/comunas/maipu) ({{Hd:maipu}} UF/m²) y [Quilicura](/comunas/quilicura) ({{Hd:quilicura}}) combinan precio bajo con un mercado más activo que el resto de las comunas económicas: {{n:Hd:maipu}} y {{n:Hd:quilicura}} compraventas de departamentos en el período.
- Entre las económicas, [La Pintana](/comunas/la-pintana), [La Granja](/comunas/la-granja) y [Quinta Normal](/comunas/quinta-normal) tienen un índice general sobre 50, con buen transporte en hora punta.
- Ojo con el rango típico: en comunas con pocos edificios nuevos, la mediana refleja sobre todo departamentos antiguos o de vivienda social.

## Antes de decidir por precio

Un m² barato puede esconder costos: zona de inundación, suelo de mala respuesta sísmica, poco transporte o mucho ruido. Revisa la ficha de cada comuna y, para comparar calidad y precio juntos, [las comunas con mejor relación calidad-precio](/blog/comunas-calidad-precio-santiago). El ranking completo de precios está en [precio del m² en Santiago 2026](/blog/precio-m2-santiago-2026).

{{cta}}

## Preguntas frecuentes

### ¿Dónde están los departamentos más baratos de Santiago?

En Lo Espejo ({{Hd:lo-espejo}} UF/m²), El Bosque ({{Hd:el-bosque}}), Cerro Navia y San Ramón ({{Hd:san-ramon}}), según la mediana de compraventas inscritas en el SII.

### ¿Qué comuna barata tiene más oferta de departamentos?

Maipú, con {{n:Hd:maipu}} compraventas de departamentos a una mediana de {{Hd:maipu}} UF/m², y Quilicura, con {{n:Hd:quilicura}} a {{Hd:quilicura}} UF/m².

### ¿Cuánto cuesta en promedio un m² de departamento en Santiago?

La mediana de la Región Metropolitana es {{rm:Hd}} UF por m² construido, sobre {{rmn:Hd}} compraventas entre {{from}} y {{to}}.
`,
  },
  en: {
    title: "Santiago comunas with the cheapest apartments 2026: actual price per m² (SII)",
    short: "Cheapest apartments",
    description: "Where the cheapest apartment square metre in Greater Santiago is, from sales recorded by Chile's tax service (SII), with typical range, sales volume and the overall score of each comuna.",
    seoTitle: "Santiago comunas with the cheapest apartments",
    seoDescription: "Where is the cheapest m²? From about 23 UF/m². 2026 ranking from actual SII sales, with typical range and quality score per comuna.",
    body: `
When budget comes first, the question is where each UF goes furthest. This table sorts Greater Santiago comunas from the cheapest apartment to the most expensive, with prices paid in actual sales recorded by SII between {{from}} and {{to}}, not asking prices.

## Comunas ranked by apartment price

{{table:cheapest}}

## What the data shows

- The lowest medians are in [Lo Espejo](/comunas/lo-espejo) ({{Hd:lo-espejo}} UF/m²), [El Bosque](/comunas/el-bosque) ({{Hd:el-bosque}}), [Cerro Navia](/comunas/cerro-navia) ({{Hd:cerro-navia}}) and [San Ramón](/comunas/san-ramon) ({{Hd:san-ramon}}): less than half the regional median ({{rm:Hd}} UF/m²).
- [Maipú](/comunas/maipu) ({{Hd:maipu}} UF/m²) and [Quilicura](/comunas/quilicura) ({{Hd:quilicura}}) combine a low price with a more active market than the other cheap comunas: {{n:Hd:maipu}} and {{n:Hd:quilicura}} apartment sales in the period.
- Among the cheaper comunas, [La Pintana](/comunas/la-pintana), [La Granja](/comunas/la-granja) and [Quinta Normal](/comunas/quinta-normal) score above 50 overall, with good peak-hour transit.
- Mind the typical range: in comunas with few new buildings, the median mostly reflects older or social-housing apartments.

## Before deciding on price

A cheap square metre can hide costs: a flood zone, poor seismic soil, little transit or a lot of noise. Check each comuna's profile and, to weigh quality and price together, see [the comunas with the best value for money](/blog/comunas-calidad-precio-santiago). The full price ranking is in [price per m² in Santiago 2026](/blog/precio-m2-santiago-2026).

{{cta}}

## Frequently asked questions

### Where are the cheapest apartments in Santiago?

In Lo Espejo ({{Hd:lo-espejo}} UF/m²), El Bosque ({{Hd:el-bosque}}), Cerro Navia and San Ramón ({{Hd:san-ramon}}), by the median of sales recorded by SII.

### Which cheap comuna has the most apartments on the market?

Maipú, with {{n:Hd:maipu}} apartment sales at a median of {{Hd:maipu}} UF/m², and Quilicura, with {{n:Hd:quilicura}} at {{Hd:quilicura}} UF/m².

### What does an apartment square metre cost on average in Santiago?

The Metropolitan Region median is {{rm:Hd}} UF per built m², over {{rmn:Hd}} sales between {{from}} and {{to}}.
`,
  },
};

export default r;

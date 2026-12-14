import type { Ranking } from "./types";

const r: Ranking = {
  slug: "mejores-comunas-para-vivir-santiago",
  updated: "2026-12-08",
  es: {
    title: "Mejores comunas para vivir en Santiago 2026: ranking con datos oficiales",
    short: "Mejores comunas para vivir",
    description: "Las 32 comunas del Gran Santiago ordenadas por el índice general PROMETEO (0–100): entorno, acceso a servicios, clima y riesgos naturales, junto al precio real del m² según el SII.",
    seoTitle: "Mejores comunas para vivir en Santiago 2026",
    seoDescription: "Las 32 comunas ordenadas con datos oficiales: entorno, servicios, clima y riesgos, junto al precio real del m². ¿En qué puesto está la tuya?",
    body: `
"La mejor comuna" depende de lo que cada uno necesita, pero hay cosas que casi todos valoran: aire y áreas verdes, poco ruido, servicios a pie, buen transporte y no vivir en una zona de amenaza natural. El **índice general PROMETEO** resume eso en un número de 0 a 100 a partir de fuentes oficiales, comuna por comuna. No incluye el precio, para que puedas compararlo con lo que cuesta vivir ahí.

## Ranking de comunas por índice general

{{table:score}}

## Lo que muestra el ranking

- [Las Condes](/comunas/las-condes) ({{QX00:las-condes}}/100), [Providencia](/comunas/providencia) ({{QX00:providencia}}) y [Ñuñoa](/comunas/nunoa) ({{QX00:nunoa}}) encabezan la lista: combinan servicios a pie, áreas verdes y buen acceso al transporte.
- Un índice alto no siempre es caro. [Macul](/comunas/macul) ({{QX00:macul}}), [La Florida](/comunas/la-florida) ({{QX00:la-florida}}) e [Independencia](/comunas/independencia) ({{QX00:independencia}}) quedan en la mitad alta con departamentos bastante más baratos que el oriente.
- Vitacura y Lo Barnechea, las comunas más caras, no lideran: pierden puntos por ruido de grandes avenidas, zonas de inundación cerca del Mapocho y menos servicios a pie en sectores residenciales extensos.
- Al final de la lista están comunas con mucho suelo de mala respuesta sísmica o zonas de inundación, como [Cerrillos](/comunas/cerrillos), [Quilicura](/comunas/quilicura) y [Renca](/comunas/renca).

## Cómo se calcula

El índice es el promedio de percentiles en cuatro familias de datos: **entorno** (vegetación Sentinel-2, ruido MMA, PM2.5 SINCA), **acceso** (transporte DTPM y servicios a pie), **clima** (ARClim) y **riesgos** (zonas de amenaza MINVU cruzadas con el Censo 2024). 100 es lo mejor. Densidad y precio quedan fuera a propósito. Detalles en la [metodología](/methods).

Si lo que buscas es el mejor índice por cada UF pagada, revisa [las comunas con mejor relación calidad-precio](/blog/comunas-calidad-precio-santiago).

{{cta}}

## Preguntas frecuentes

### ¿Cuál es la mejor comuna para vivir en Santiago?

Según el índice general PROMETEO, Las Condes ({{QX00:las-condes}}/100), seguida de Providencia ({{QX00:providencia}}) y Ñuñoa ({{QX00:nunoa}}). El índice mide entorno, acceso, clima y riesgos, no el precio.

### ¿Qué comuna tiene buena calidad de vida y precios más bajos?

Macul, La Florida e Independencia tienen un índice general sobre la mediana con departamentos entre {{Hd:independencia}} y {{Hd:la-florida}} UF/m², frente a {{Hd:las-condes}} UF/m² en Las Condes.

### ¿El índice incluye la seguridad?

No. Las cifras de delitos dependen mucho de la población flotante y se muestran aparte, en el [ranking de comunas más seguras](/rankings/comunas-mas-seguras-santiago).
`,
  },
  en: {
    title: "Best comunas to live in Santiago 2026: a ranking from official data",
    short: "Best comunas to live in",
    description: "All 32 Greater Santiago comunas ranked by the PROMETEO overall score (0–100): environment, access to services, climate and natural hazards, next to the actual price per m² from SII.",
    seoTitle: "Best comunas to live in Santiago 2026",
    seoDescription: "All 32 comunas ranked with official data: environment, services, climate and hazards, next to the actual price per m². Where does yours rank?",
    body: `
"The best comuna" depends on what you need, but some things matter to almost everyone: clean air and green space, little noise, services within walking distance, good transit and not living in a natural hazard zone. The **PROMETEO overall score** sums that up as a number from 0 to 100, built from official sources, comuna by comuna. It leaves price out so you can compare it with what living there costs.

## Comunas ranked by overall score

{{table:score}}

## What the ranking shows

- [Las Condes](/comunas/las-condes) ({{QX00:las-condes}}/100), [Providencia](/comunas/providencia) ({{QX00:providencia}}) and [Ñuñoa](/comunas/nunoa) ({{QX00:nunoa}}) lead: walkable services, green space and good transit access.
- A high score is not always expensive. [Macul](/comunas/macul) ({{QX00:macul}}), [La Florida](/comunas/la-florida) ({{QX00:la-florida}}) and [Independencia](/comunas/independencia) ({{QX00:independencia}}) sit in the upper half with apartments much cheaper than the east.
- Vitacura and Lo Barnechea, the most expensive comunas, do not lead: they lose points for noise on large avenues, flood zones near the Mapocho river and fewer walkable services in spread-out residential areas.
- At the bottom are comunas with a lot of poor seismic soil or flood zones, such as [Cerrillos](/comunas/cerrillos), [Quilicura](/comunas/quilicura) and [Renca](/comunas/renca).

## How it is computed

The score is the mean of percentiles across four data families: **environment** (Sentinel-2 vegetation, Ministry of Environment noise, SINCA PM2.5), **access** (DTPM transit and walkable services), **climate** (ARClim) and **hazards** (MINVU hazard zones crossed with the 2024 Census). 100 is best. Density and price are left out on purpose. Details in the [methodology](/methods).

If you want the most score per UF paid, see [the comunas with the best value for money](/blog/comunas-calidad-precio-santiago).

{{cta}}

## Frequently asked questions

### What is the best comuna to live in Santiago?

By the PROMETEO overall score, Las Condes ({{QX00:las-condes}}/100), followed by Providencia ({{QX00:providencia}}) and Ñuñoa ({{QX00:nunoa}}). The score measures environment, access, climate and hazards, not price.

### Which comuna has a good quality of life and lower prices?

Macul, La Florida and Independencia score above the median with apartments between {{Hd:independencia}} and {{Hd:la-florida}} UF/m², against {{Hd:las-condes}} UF/m² in Las Condes.

### Does the score include safety?

No. Crime figures depend heavily on daytime population and are shown separately in the [safest comunas ranking](/rankings/comunas-mas-seguras-santiago).
`,
  },
};

export default r;

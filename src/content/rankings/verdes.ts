import type { Ranking } from "./types";

const r: Ranking = {
  slug: "comunas-mas-verdes-tranquilas-santiago",
  updated: "2026-12-08",
  es: {
    title: "Comunas más verdes y tranquilas de Santiago: vegetación, ruido y aire por comuna",
    short: "Comunas más verdes y tranquilas",
    description: "Ranking de las 32 comunas del Gran Santiago por vegetación (Sentinel-2), ruido diurno (Mapa de Ruido MMA) y material particulado PM2.5 (SINCA). Dónde hay más árboles, menos ruido y mejor aire.",
    seoTitle: "Comunas más verdes y tranquilas de Santiago",
    seoDescription: "Vegetación satelital, ruido diurno y PM2.5 en las 32 comunas del Gran Santiago: dónde hay más árboles, menos ruido y mejor aire.",
    body: `
Árboles, silencio y aire limpio se notan en la vida diaria y también en el precio. PROMETEO midió la vegetación con imágenes satelitales Sentinel-2, el ruido con el Mapa de Ruido del Gran Santiago del Ministerio del Medio Ambiente y el PM2.5 con las estaciones SINCA. Esta es la tabla comuna por comuna, de la más verde a la menos verde.

## Ranking de comunas por vegetación, ruido y aire

{{table:environment}}

## Lo que muestran los datos

- Las comunas más verdes son [Lo Barnechea](/comunas/lo-barnechea) (NDVI {{EN04:lo-barnechea}}), [Vitacura](/comunas/vitacura) ({{EN04:vitacura}}), [Las Condes](/comunas/las-condes) ({{EN04:las-condes}}) y [La Reina](/comunas/la-reina) ({{EN04:la-reina}}). Ahí también está el mejor aire: Lo Barnechea registra {{EN01:lo-barnechea}} µg/m³ de PM2.5.
- Verde no significa silencioso: Vitacura tiene el ruido diurno promedio más alto ({{EN03:vitacura}} dBA) por avenidas como Kennedy y Vitacura.
- Las comunas más tranquilas por ruido son [El Bosque](/comunas/el-bosque) ({{EN03:el-bosque}} dBA), [La Pintana](/comunas/la-pintana) ({{EN03:la-pintana}}) y [Quinta Normal](/comunas/quinta-normal) ({{EN03:quinta-normal}}), aunque tienen poca vegetación y más PM2.5.
- Entre las comunas céntricas, [Providencia](/comunas/providencia) ({{EN04:providencia}}) y [Ñuñoa](/comunas/nunoa) ({{EN04:nunoa}}) destacan por su arbolado urbano.

## Cómo leer estas cifras

El NDVI va de 0 a 1: sobre 0,3 indica mucha vegetación; bajo 0,15, un entorno casi sin árboles. El ruido es el nivel diurno promedio (Ld) en las fachadas; cada 3 dBA más equivale a duplicar la energía sonora. El PM2.5 es el promedio anual, y la norma chilena es 20 µg/m³. Más contexto en [áreas verdes, ruido y contaminación por comuna](/blog/areas-verdes-ruido-aire-santiago).

{{cta}}

## Preguntas frecuentes

### ¿Cuál es la comuna más verde de Santiago?

Lo Barnechea, con un NDVI promedio de {{EN04:lo-barnechea}} en enero de 2026, seguida de Vitacura ({{EN04:vitacura}}) y Las Condes ({{EN04:las-condes}}).

### ¿Qué comuna tiene el aire más limpio?

Lo Barnechea ({{EN01:lo-barnechea}} µg/m³ de PM2.5), Vitacura ({{EN01:vitacura}}) y Las Condes ({{EN01:las-condes}}). El aire empeora hacia el sur y poniente de la cuenca.

### ¿Cuál es la comuna más silenciosa?

Por ruido diurno promedio, El Bosque y La Pintana ({{EN03:el-bosque}} dBA). Dentro de cada comuna la diferencia entre una calle interior y una avenida es mucho mayor que entre comunas.
`,
  },
  en: {
    title: "Greenest and quietest comunas in Santiago: vegetation, noise and air by comuna",
    short: "Greenest and quietest comunas",
    description: "All 32 Greater Santiago comunas ranked by vegetation (Sentinel-2), daytime noise (Ministry of Environment noise map) and PM2.5 (SINCA). Where there are more trees, less noise and better air.",
    seoTitle: "Greenest and quietest comunas in Santiago",
    seoDescription: "Satellite vegetation, daytime noise and PM2.5 in all 32 Greater Santiago comunas: where there are more trees, less noise and cleaner air.",
    body: `
Trees, quiet and clean air show up in daily life and in price. PROMETEO measured vegetation from Sentinel-2 satellite imagery, noise from the Ministry of Environment's Greater Santiago noise map, and PM2.5 from SINCA stations. This is the comuna-by-comuna table, from greenest to least green.

## Comunas ranked by vegetation, noise and air

{{table:environment}}

## What the data shows

- The greenest comunas are [Lo Barnechea](/comunas/lo-barnechea) (NDVI {{EN04:lo-barnechea}}), [Vitacura](/comunas/vitacura) ({{EN04:vitacura}}), [Las Condes](/comunas/las-condes) ({{EN04:las-condes}}) and [La Reina](/comunas/la-reina) ({{EN04:la-reina}}). They also have the best air: Lo Barnechea records {{EN01:lo-barnechea}} µg/m³ of PM2.5.
- Green does not mean quiet: Vitacura has the highest average daytime noise ({{EN03:vitacura}} dBA) because of avenues like Kennedy and Vitacura.
- The quietest comunas are [El Bosque](/comunas/el-bosque) ({{EN03:el-bosque}} dBA), [La Pintana](/comunas/la-pintana) ({{EN03:la-pintana}}) and [Quinta Normal](/comunas/quinta-normal) ({{EN03:quinta-normal}}), though they have little vegetation and more PM2.5.
- Among central comunas, [Providencia](/comunas/providencia) ({{EN04:providencia}}) and [Ñuñoa](/comunas/nunoa) ({{EN04:nunoa}}) stand out for street trees.

## How to read these figures

NDVI runs from 0 to 1: above 0.3 means a lot of vegetation; below 0.15, almost no trees. Noise is the average daytime level (Ld) at façades; every 3 dBA more doubles the sound energy. PM2.5 is the annual mean, and the Chilean standard is 20 µg/m³. More context in [green space, noise and air pollution by comuna](/blog/areas-verdes-ruido-aire-santiago).

{{cta}}

## Frequently asked questions

### What is the greenest comuna in Santiago?

Lo Barnechea, with an average NDVI of {{EN04:lo-barnechea}} in January 2026, followed by Vitacura ({{EN04:vitacura}}) and Las Condes ({{EN04:las-condes}}).

### Which comuna has the cleanest air?

Lo Barnechea ({{EN01:lo-barnechea}} µg/m³ PM2.5), Vitacura ({{EN01:vitacura}}) and Las Condes ({{EN01:las-condes}}). Air gets worse toward the south and west of the basin.

### What is the quietest comuna?

By average daytime noise, El Bosque and La Pintana ({{EN03:el-bosque}} dBA). Within each comuna the gap between a side street and an avenue is much larger than between comunas.
`,
  },
};

export default r;

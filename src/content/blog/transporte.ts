import type { Post } from "./types";

const post: Post = {
  slug: "transporte-precio-departamento-santiago",
  date: "2026-12-08",
  tags: ["transporte", "precios", "análisis"],
  es: {
    title: "¿Más transporte, departamento más caro? Lo que de verdad explica el precio del m² en Santiago",
    description: "Cruzamos el precio real del m² (SII) con buses y metro (DTPM), servicios a pie, áreas verdes, ruido y delitos en las 32 comunas. El resultado contradice una idea muy repetida.",
    seoTitle: "¿El Metro sube el precio del m² en Santiago?",
    seoDescription: "Cruzamos el precio real del m² (SII) con buses y metro, servicios a pie, áreas verdes y delitos en 32 comunas. El resultado contradice una idea muy repetida.",
    body: `
"Cerca del Metro vale más" es una de las frases más repetidas del mercado inmobiliario. Dentro de una misma comuna suele ser cierto. Pero si se comparan comunas entre sí, los datos de Santiago cuentan otra historia: la frecuencia de transporte público no es lo que separa una comuna cara de una barata.

## Qué cruzamos

Para cada una de las {{total}} comunas del Gran Santiago tomamos la mediana del precio por m² de departamentos en compraventas inscritas en el SII ({{from}}–{{to}}) y la comparamos con:

- **Transporte:** salidas de buses y metro en hora punta a menos de 500 m de cada edificio (DTPM GTFS).
- **Servicios a pie:** comercio de alimentos, salud, farmacias y paraderos a 5–20 minutos caminando.
- **Vegetación** (NDVI Sentinel-2), **ruido** (MMA) y **delitos violentos** (CEAD 2025).

Luego calculamos la correlación entre cada variable y el precio: 1 significa que suben juntas, −1 que una sube cuando la otra baja, y 0 que no tienen relación.

## El resultado

- **Vegetación: +0,81.** Es, por lejos, la variable que más acompaña al precio. Las comunas con más árboles son las más caras.
- **Transporte en hora punta: −0,54.** Negativa: las comunas con más buses tienden a ser más baratas.
- **Delitos violentos: −0,47.** Más delitos por habitante, menor precio, como se esperaría.
- **Servicios a pie: +0,13.** Casi sin relación a nivel de comuna.

## Por qué el transporte "resta"

La red de buses de Santiago se diseñó para llevar a mucha gente desde la periferia hacia el centro y el oriente. Por eso comunas como [Lo Espejo](/comunas/lo-espejo) ({{IN04:lo-espejo}} salidas/h), [Lo Prado](/comunas/lo-prado) ({{IN04:lo-prado}}) o [La Pintana](/comunas/la-pintana) ({{IN04:la-pintana}}) tienen más buses por edificio que [Vitacura](/comunas/vitacura) ({{IN04:vitacura}}) o [Lo Barnechea](/comunas/lo-barnechea) ({{IN04:lo-barnechea}}), donde casi todos se mueven en auto. La frecuencia responde a la demanda de transporte, no al valor del suelo.

{{table:transit-value}}

La excepción es [Santiago](/comunas/santiago): lidera en transporte ({{IN04:santiago}} salidas/h) y tiene un precio medio ({{Hd:santiago}} UF/m²), porque ahí se juntan Metro, empleo y servicios.

## Qué sí vale la pena pagar

Que el transporte no explique las diferencias **entre** comunas no significa que no importe. Dentro de una comuna, un departamento a dos cuadras del Metro suele venderse más rápido y más caro que uno a quince. Lo que dicen estos datos es otra cosa:

1. **Para comparar comunas, mira el entorno.** Árboles, menos ruido y menos delitos explican mejor por qué una comuna vale más.
2. **Hay oportunidades con buen transporte.** [Independencia](/comunas/independencia) ({{IN04:independencia}} salidas/h, {{IN01:independencia}}/100 en servicios a pie) o [San Miguel](/comunas/san-miguel) ({{IN04:san-miguel}}; {{IN01:san-miguel}}/100) tienen buena conectividad a {{Hd:independencia}} y {{Hd:san-miguel}} UF/m², frente a {{Hd:providencia}} en Providencia.
3. **Para invertir, el transporte reduce riesgo.** Una propiedad bien conectada es más fácil de arrendar en cualquier ciclo.

El ranking completo está en [comunas con mejor transporte público](/rankings/comunas-mejor-transporte-santiago), y la relación entre calidad y precio en [comunas con mejor relación calidad-precio](/blog/comunas-calidad-precio-santiago).

{{cta}}

## Preguntas frecuentes

### ¿El Metro sube el precio de un departamento?

Dentro de una comuna, la cercanía al Metro suele asociarse a precios más altos y ventas más rápidas. Entre comunas, en cambio, la frecuencia de transporte no explica las diferencias de precio: las comunas con más buses tienden a ser más baratas.

### ¿Qué variable se relaciona más con el precio del m² en Santiago?

La vegetación. Entre las 32 comunas, la correlación entre el NDVI satelital y la mediana de UF/m² de departamentos es de 0,81.

### ¿Qué comuna tiene buen transporte y precio moderado?

Independencia y San Miguel combinan buena conectividad y servicios a pie con departamentos a {{Hd:independencia}} y {{Hd:san-miguel}} UF/m².
`,
  },
  en: {
    title: "More transit, pricier apartment? What really explains the price per m² in Santiago",
    description: "We crossed the actual price per m² (SII) with buses and metro (DTPM), walkable services, green space, noise and crime across 32 comunas. The result contradicts a common belief.",
    seoTitle: "Does the Metro raise the price per m² in Santiago?",
    seoDescription: "We crossed actual price per m² (SII) with buses and metro, walkable services, green space and crime in 32 comunas. The result contradicts a common belief.",
    body: `
"Near the Metro means more expensive" is one of the most repeated lines in real estate. Within a single comuna it is often true. But when you compare comunas with each other, Santiago's data tells a different story: public transport frequency is not what separates an expensive comuna from a cheap one.

## What we crossed

For each of the {{total}} Greater Santiago comunas we took the median price per m² of apartments in sales recorded by SII ({{from}}–{{to}}) and compared it with:

- **Transit:** peak-hour bus and metro departures within 500 m of each building (DTPM GTFS).
- **Walkable services:** groceries, health, pharmacies and stops within a 5–20 minute walk.
- **Vegetation** (Sentinel-2 NDVI), **noise** (Ministry of Environment) and **violent crime** (CEAD 2025).

Then we computed the correlation between each variable and price: 1 means they rise together, −1 that one rises as the other falls, and 0 no relationship.

## The result

- **Vegetation: +0.81.** By far the variable that tracks price most closely. The comunas with the most trees are the most expensive.
- **Peak-hour transit: −0.54.** Negative: comunas with more buses tend to be cheaper.
- **Violent crime: −0.47.** More crime per resident, lower price, as expected.
- **Walkable services: +0.13.** Almost no relationship at comuna level.

## Why transit "subtracts"

Santiago's bus network was designed to carry many people from the periphery to downtown and the east. That is why comunas like [Lo Espejo](/comunas/lo-espejo) ({{IN04:lo-espejo}} departures/h), [Lo Prado](/comunas/lo-prado) ({{IN04:lo-prado}}) or [La Pintana](/comunas/la-pintana) ({{IN04:la-pintana}}) have more buses per building than [Vitacura](/comunas/vitacura) ({{IN04:vitacura}}) or [Lo Barnechea](/comunas/lo-barnechea) ({{IN04:lo-barnechea}}), where almost everyone drives. Frequency follows transport demand, not land value.

{{table:transit-value}}

The exception is [Santiago](/comunas/santiago): it leads on transit ({{IN04:santiago}} departures/h) at a middle price ({{Hd:santiago}} UF/m²), because the Metro, jobs and services meet there.

## What is worth paying for

That transit does not explain differences **between** comunas does not mean it does not matter. Within a comuna, an apartment two blocks from the Metro usually sells faster and for more than one fifteen blocks away. What this data says is different:

1. **To compare comunas, look at the surroundings.** Trees, less noise and less crime better explain why one comuna is worth more.
2. **There are well-connected bargains.** [Independencia](/comunas/independencia) ({{IN04:independencia}} departures/h, {{IN01:independencia}}/100 walkable services) or [San Miguel](/comunas/san-miguel) ({{IN04:san-miguel}}; {{IN01:san-miguel}}/100) are well connected at {{Hd:independencia}} and {{Hd:san-miguel}} UF/m², against {{Hd:providencia}} in Providencia.
3. **For investors, transit lowers risk.** A well-connected property is easier to rent out in any cycle.

The full ranking is in [comunas with the best public transport](/rankings/comunas-mejor-transporte-santiago), and the quality-price link in [comunas with the best value for money](/blog/comunas-calidad-precio-santiago).

{{cta}}

## Frequently asked questions

### Does the Metro raise an apartment's price?

Within a comuna, being close to the Metro is usually associated with higher prices and faster sales. Between comunas, however, transit frequency does not explain price differences: comunas with more buses tend to be cheaper.

### Which variable relates most to the price per m² in Santiago?

Vegetation. Across the 32 comunas, the correlation between satellite NDVI and the median apartment UF/m² is 0.81.

### Which comuna has good transit at a moderate price?

Independencia and San Miguel combine good connectivity and walkable services with apartments at {{Hd:independencia}} and {{Hd:san-miguel}} UF/m².
`,
  },
};

export default post;

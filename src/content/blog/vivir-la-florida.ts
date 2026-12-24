import type { Post } from "./types";

const post: Post = {
  slug: "vivir-en-la-florida-pros-contras",
  date: "2026-12-24",
  tags: ["La Florida", "vivir en", "departamentos", "casas"],
  es: {
    title: "¿Es bueno vivir en La Florida? Pros y contras con datos oficiales",
    seoTitle: "Vivir en La Florida: pros y contras con datos",
    description: "La Florida es la tercera comuna con más compraventas de departamentos y la segunda en casas. Mercado amplio, Metro, buen índice general y pocos días de calor a favor; viajes largos, edificios nuevos en masa y el piedemonte en contra.",
    seoDescription: "Tercera en venta de deptos y segunda en casas. Mercado amplio, Metro y menos calor a favor; viajes largos, mucha oferta nueva y piedemonte en contra.",
    body: `
La Florida es una de las comunas más grandes de Santiago y una de las que más se compra. Aquí está [La Florida](/comunas/la-florida) frente a las otras {{total}} comunas del Gran Santiago, con fuentes oficiales.

## La comuna en una tabla

{{table:profile-la-florida}}

## A favor

- **Mercado profundo.** {{n:Hd:la-florida}} compraventas de departamentos y {{n:Hc:la-florida}} de casas entre {{from}} y {{to}}: tercera y segunda de la ciudad. Siempre hay comparables, y vender es más fácil.
- **Buen índice general.** {{QX00:la-florida}}/100, entre las cinco mejores comunas del Gran Santiago.
- **Metro.** Las líneas 4 y 5 la conectan con Providencia, Ñuñoa y el centro.
- **Seguridad razonable.** {{RS01:la-florida}} delitos violentos por 100 mil habitantes, por debajo de la mayoría de las comunas del sur.
- **Menos calor.** {{CL01:la-florida}} días al año sobre 30 °C, de los menos de la ciudad. Ver [comunas más calurosas](/blog/comunas-mas-calurosas-santiago).
- **Casas accesibles.** {{Hc:la-florida}} UF/m², menos de la mitad que en La Reina ({{Hc:la-reina}}).

## En contra

- **Precio de departamentos.** {{Hd:la-florida}} UF/m², más alto de lo que muchos esperan: es la séptima más cara, por encima de Macul ({{Hd:macul}}).
- **Mucha oferta nueva.** {{st:new:Hd:la-florida}}% de los departamentos se construyó desde 2015, en torres junto al Metro. Al revender competirás con muchos iguales.
- **Distancias.** El centro y Providencia quedan a más de media hora en Metro desde buena parte de la comuna, y el transporte por habitante es menor que en las comunas centrales ({{IN04:la-florida}} salidas por hora en la punta).
- **Piedemonte.** {{RS09:la-florida}}% de los residentes vive en zonas de remoción en masa del plan regulador, y el oriente de la comuna está en el área de la [falla San Ramón](/blog/falla-san-ramon-comprar-propiedad).

{{chart:liquidity}}

## ¿Para quién tiene sentido?

- **Familias** que buscan casa o departamento amplio a precio medio, con comercio y servicios grandes.
- **Quien vende y compra en la misma comuna**: el mercado es grande y líquido.
- **Menos ideal** para quien trabaja en el oriente y no quiere viajes largos.

Para comparar con las vecinas: [La Florida o Peñalolén](/comparar/la-florida-vs-penalolen) y [La Florida o Macul](/comparar/la-florida-vs-macul).

{{cta}}

## Preguntas frecuentes

### ¿Es seguro vivir en La Florida?

Más que la mayoría de las comunas del sur: {{RS01:la-florida}} casos de delitos violentos por 100 mil habitantes (CEAD 2025) y {{RS03:la-florida}}% de hogares víctimas (ENUSC 2024).

### ¿Cuánto cuesta un departamento en La Florida?

La mediana fue {{Hd:la-florida}} UF/m² entre {{from}} y {{to}}; el cuarto más caro se vendió sobre {{p75:Hd:la-florida}} UF/m². Las casas, {{Hc:la-florida}} UF/m².

### ¿La Florida tiene riesgo por la falla San Ramón?

El sector oriente, en el piedemonte, está en el área de influencia de la falla. La falla aún no está en el plan regulador; revisa la dirección exacta y lee [qué significa para comprar](/blog/falla-san-ramon-comprar-propiedad).
`,
  },
  en: {
    title: "Is La Florida a good place to live? Pros and cons with official data",
    seoTitle: "Living in La Florida: pros and cons with data",
    description: "La Florida is third for apartment sales and second for house sales in Santiago. A deep market, Metro, a good overall score and few hot days for it; long commutes, mass new building and the foothills against.",
    seoDescription: "Third in apartment sales and second in houses. Deep market, Metro and less heat for it; long commutes, lots of new supply and the foothills against.",
    body: `
La Florida is one of Santiago's largest comunas and one of the most bought. Here is [La Florida](/comunas/la-florida) against the other {{total}} comunas of Greater Santiago, with official sources.

## The comuna in one table

{{table:profile-la-florida}}

## For

- **Deep market.** {{n:Hd:la-florida}} apartment sales and {{n:Hc:la-florida}} house sales between {{from}} and {{to}}: third and second in the city. There are always comparables, and selling is easier.
- **Good overall score.** {{QX00:la-florida}}/100, among the five best comunas in Greater Santiago.
- **Metro.** Lines 4 and 5 link it to Providencia, Ñuñoa and the centre.
- **Reasonable safety.** {{RS01:la-florida}} violent crimes per 100,000 residents, below most southern comunas.
- **Less heat.** {{CL01:la-florida}} days a year above 30 °C, among the fewest in the city. See [hottest comunas](/blog/comunas-mas-calurosas-santiago).
- **Affordable houses.** {{Hc:la-florida}} UF/m², less than half of La Reina ({{Hc:la-reina}}).

## Against

- **Apartment price.** {{Hd:la-florida}} UF/m², higher than many expect: seventh most expensive, above Macul ({{Hd:macul}}).
- **Lots of new supply.** {{st:new:Hd:la-florida}}% of apartments were built in 2015 or later, in towers by the Metro. When you resell you will compete with many identical units.
- **Distances.** The centre and Providencia are more than half an hour by Metro from much of the comuna, and transit per resident is lower than in central comunas ({{IN04:la-florida}} peak departures an hour).
- **Foothills.** {{RS09:la-florida}}% of residents live in zoning-plan landslide zones, and the comuna's east lies in the [San Ramón fault](/blog/falla-san-ramon-comprar-propiedad) area.

{{chart:liquidity}}

## Who is it for?

- **Families** looking for a house or a roomy apartment at a mid-range price, with large shops and services.
- **People selling and buying in the same comuna**: the market is big and liquid.
- **Less ideal** for people working in the east who do not want long commutes.

To compare with its neighbours: [La Florida or Peñalolén](/comparar/la-florida-vs-penalolen) and [La Florida or Macul](/comparar/la-florida-vs-macul).

{{cta}}

## Frequently asked questions

### Is La Florida safe to live in?

Safer than most southern comunas: {{RS01:la-florida}} violent crimes per 100,000 residents (CEAD 2025) and {{RS03:la-florida}}% of households victimised (ENUSC 2024).

### How much does an apartment in La Florida cost?

The median was {{Hd:la-florida}} UF/m² between {{from}} and {{to}}; the top quarter sold above {{p75:Hd:la-florida}} UF/m². Houses: {{Hc:la-florida}} UF/m².

### Is La Florida at risk from the San Ramón fault?

The eastern foothills are in the fault's area of influence. The fault is not yet in the zoning plan; check the exact address and read [what it means for buyers](/blog/falla-san-ramon-comprar-propiedad).
`,
  },
};

export default post;

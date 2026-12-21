import type { Post } from "./types";

const post: Post = {
  slug: "vivir-en-santiago-centro-pros-contras",
  date: "2026-12-21",
  tags: ["Santiago Centro", "vivir en", "departamentos"],
  es: {
    title: "¿Es bueno vivir en Santiago Centro? Pros y contras con datos oficiales",
    seoTitle: "Vivir en Santiago Centro: pros y contras con datos",
    description: "El mejor transporte y los servicios más cercanos de la ciudad, el mercado de departamentos más grande y precios bajo la mediana, frente a delitos, calor y densidad. Santiago Centro comparado con las demás comunas.",
    seoDescription: "Mejor transporte de la ciudad, 1 de cada 5 ventas de deptos y precio bajo la mediana, frente a delitos, calor y densidad. Santiago Centro con datos.",
    body: `
Santiago Centro despierta opiniones fuertes: para unos es la comuna más práctica de la ciudad, para otros un lugar de paso. Los datos ayudan a separar lo cierto de la fama. Esta es la comuna de [Santiago](/comunas/santiago) frente a las otras {{total}} del Gran Santiago, con fuentes oficiales.

## La comuna en una tabla

{{table:profile-santiago}}

## A favor

- **Transporte imbatible.** En promedio, cada edificio tiene {{IN04:santiago}} salidas de buses y metro por hora en hora punta a menos de 500 m, la cifra más alta del Gran Santiago. Pasan las líneas 1, 2, 3 y 5 del Metro.
- **Todo a pie.** El índice de servicios a pie es {{IN01:santiago}}/100: alimentos, salud, farmacias y paraderos a pocos minutos.
- **El mercado más líquido.** Con {{n:Hd:santiago}} compraventas de departamentos entre {{from}} y {{to}}, Santiago concentra el {{share:Hd:santiago}}% del mercado regional. Comprar y vender es más rápido que en cualquier otra comuna.
- **Precio de entrada bajo.** La mediana es {{Hd:santiago}} UF/m², por debajo de la regional ({{rm:Hd}}) y muy por debajo de Providencia ({{Hd:providencia}}) o Ñuñoa ({{Hd:nunoa}}).
- **Bajo riesgo natural.** Solo {{RS07:santiago}}% de los residentes vive en zona de inundación, sin zonas de remoción en masa ni suelo sísmico muy malo.

## En contra

- **Delitos.** Santiago registra la tasa más alta de casos policiales por delitos violentos por residente ({{RS01:santiago}} por 100 mil hab.). Buena parte se explica por la población flotante: cada día llegan muchas más personas de las que viven ahí. La ENUSC, que pregunta a los residentes, muestra {{RS03:santiago}}% de hogares víctimas, en la parte media-alta de la tabla. Lo explicamos en [cómo leer las cifras de delitos por comuna](/blog/seguridad-comunas-santiago-cead-enusc).
- **Calor y poco verde.** {{CL01:santiago}} días al año sobre 30 °C y una vegetación (NDVI {{EN04:santiago}}) entre las más bajas. Ver [comunas más calurosas](/blog/comunas-mas-calurosas-santiago).
- **Densidad y ruido.** Es la comuna más densa ({{SO01:santiago}} hab/km²) y {{pct:EN03_night55:santiago}}% de sus residentes tiene ruido nocturno sobre 55 dB.
- **Mucha oferta parecida.** El {{st:new:Hd:santiago}}% de los departamentos se construyó desde 2015. Para quien invierte, eso significa competencia entre arrendadores.

## ¿Para quién tiene sentido?

- **Estudiantes, profesionales jóvenes y quien trabaja en el centro**, que valoran caminar y moverse sin auto.
- **Inversionistas que buscan liquidez** más que plusvalía rápida. Ver [invertir en departamentos en Santiago](/blog/invertir-departamento-santiago-2026).
- **Menos recomendable** para familias que buscan áreas verdes y tranquilidad, o para quien es sensible al ruido.

El barrio importa mucho: Lastarria, Barrio Brasil, Santa Isabel o el entorno del Parque Almagro son muy distintos entre sí. Busca la dirección en el mapa de PROMETEO para ver el precio y el entorno de la zona, o compara con sus vecinas en [Santiago o Providencia](/comparar/santiago-vs-providencia) y [Santiago o Independencia](/comparar/santiago-vs-independencia).

{{cta}}

## Preguntas frecuentes

### ¿Es seguro vivir en Santiago Centro?

Tiene la tasa más alta de delitos violentos por residente ({{RS01:santiago}} por 100 mil), aunque inflada por la población flotante. Según la ENUSC, {{RS03:santiago}}% de los hogares fue víctima de un delito violento, una cifra media-alta. La diferencia entre barrios y entre calles es grande.

### ¿Cuánto cuesta un departamento en Santiago Centro?

La mediana de las compraventas fue {{Hd:santiago}} UF por m² entre {{from}} y {{to}}, y el cuarto más caro se vendió sobre {{p75:Hd:santiago}} UF/m².

### ¿Conviene invertir en Santiago Centro?

Es el mercado más líquido de la ciudad y tiene demanda constante de arriendo, pero también mucha oferta nueva que compite por los mismos arrendatarios. Conviene elegir bien el edificio y el barrio.
`,
  },
  en: {
    title: "Is downtown Santiago a good place to live? Pros and cons with official data",
    seoTitle: "Living in downtown Santiago: pros and cons",
    description: "The city's best transit and closest services, the biggest apartment market and prices below the median, against crime, heat and density. Santiago comuna compared with all the others.",
    seoDescription: "Best transit in the city, 1 in 5 apartment sales and prices below the median, against crime, heat and density. Downtown Santiago with data.",
    body: `
Downtown Santiago stirs strong opinions: for some it is the most practical comuna in the city, for others a place to pass through. Data helps separate fact from reputation. This is the comuna of [Santiago](/comunas/santiago) against the other {{total}} in Greater Santiago, from official sources.

## The comuna in one table

{{table:profile-santiago}}

## For

- **Unbeatable transit.** On average each building has {{IN04:santiago}} bus and metro departures per peak hour within 500 m, the highest in Greater Santiago. Metro lines 1, 2, 3 and 5 run through it.
- **Everything on foot.** The walkable services index is {{IN01:santiago}}/100: groceries, health, pharmacies and stops minutes away.
- **The most liquid market.** With {{n:Hd:santiago}} apartment sales between {{from}} and {{to}}, Santiago holds {{share:Hd:santiago}}% of the regional market. Buying and selling is faster than in any other comuna.
- **Low entry price.** The median is {{Hd:santiago}} UF/m², below the regional {{rm:Hd}} and far below Providencia ({{Hd:providencia}}) or Ñuñoa ({{Hd:nunoa}}).
- **Low natural hazard.** Only {{RS07:santiago}}% of residents live in a flood zone, with no landslide or very poor seismic soil zones.

## Against

- **Crime.** Santiago has the highest rate of police cases of violent crime per resident ({{RS01:santiago}} per 100k). Much of it comes from the daytime population: far more people arrive every day than live there. ENUSC, which asks residents, shows {{RS03:santiago}}% of victim households, in the upper middle of the table. We explain it in [how to read crime figures by comuna](/blog/seguridad-comunas-santiago-cead-enusc).
- **Heat and little green.** {{CL01:santiago}} days a year above 30 °C and vegetation (NDVI {{EN04:santiago}}) among the lowest. See [hottest comunas](/blog/comunas-mas-calurosas-santiago).
- **Density and noise.** It is the densest comuna ({{SO01:santiago}} people/km²) and {{pct:EN03_night55:santiago}}% of residents get night noise above 55 dB.
- **A lot of similar supply.** {{st:new:Hd:santiago}}% of apartments were built in 2015 or later. For investors that means competition between landlords.

## Who is it for?

- **Students, young professionals and people who work downtown**, who value walking and getting around without a car.
- **Investors after liquidity** more than quick appreciation. See [investing in apartments in Santiago](/blog/invertir-departamento-santiago-2026).
- **Less suited** to families looking for green space and quiet, or to anyone sensitive to noise.

The neighbourhood matters a lot: Lastarria, Barrio Brasil, Santa Isabel or the area around Parque Almagro are very different. Search the address on the PROMETEO map to see the zone's price and surroundings, or compare with its neighbours in [Santiago vs Providencia](/comparar/santiago-vs-providencia) and [Santiago vs Independencia](/comparar/santiago-vs-independencia).

{{cta}}

## Frequently asked questions

### Is downtown Santiago safe to live in?

It has the highest violent crime rate per resident ({{RS01:santiago}} per 100k), though inflated by the daytime population. According to ENUSC, {{RS03:santiago}}% of households were victims of violent crime, an upper-middle figure. Differences between neighbourhoods and streets are large.

### How much does an apartment cost in downtown Santiago?

The median sale was {{Hd:santiago}} UF per m² between {{from}} and {{to}}, with the most expensive quarter above {{p75:Hd:santiago}} UF/m².

### Is downtown Santiago a good investment?

It is the city's most liquid market with steady rental demand, but also a lot of new supply competing for the same tenants. Choose the building and neighbourhood carefully.
`,
  },
};

export default post;

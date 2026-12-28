import type { Post } from "./types";

const post: Post = {
  slug: "vivir-en-penalolen-pros-contras",
  date: "2026-12-28",
  tags: ["Peñalolén", "vivir en", "casas"],
  es: {
    title: "¿Es bueno vivir en Peñalolén? Pros y contras con datos oficiales",
    seoTitle: "Vivir en Peñalolén: pros y contras con datos",
    description: "Peñalolén es de las comunas con más venta de casas y de las más seguras fuera del barrio alto, con poco calor y noches tranquilas. En contra: el piedemonte, la falla San Ramón y pocos servicios a pie.",
    seoDescription: "Mucha venta de casas, pocos delitos violentos, poco calor y noches tranquilas. En contra: piedemonte, falla San Ramón y pocos servicios a pie.",
    body: `
Peñalolén mezcla condominios en el piedemonte con barrios consolidados junto a Américo Vespucio. Aquí está [Peñalolén](/comunas/penalolen) frente a las otras {{total}} comunas del Gran Santiago, con fuentes oficiales.

## La comuna en una tabla

{{table:profile-penalolen}}

## A favor

- **Mercado de casas.** {{n:Hc:penalolen}} compraventas de casas en dos años, entre las cinco comunas con más ventas, a {{Hc:penalolen}} UF/m². Ver [dónde comprar casa](/blog/donde-comprar-casa-santiago).
- **Seguridad.** {{RS01:penalolen}} delitos violentos por 100 mil habitantes, de las tasas más bajas fuera de Las Condes, Vitacura, Lo Barnechea y La Reina.
- **Fresca y tranquila.** {{CL01:penalolen}} días al año sobre 30 °C y solo {{pct:EN03_night55:penalolen}}% de los residentes con ruido nocturno sobre 55 dB.
- **Verde.** NDVI {{EN04:penalolen}}, de los más altos de la ciudad, con la precordillera al lado.

## En contra

- **Piedemonte.** {{RS09:penalolen}}% de los residentes vive en zonas de remoción en masa del plan regulador, la segunda proporción más alta, y la comuna está en el área de la [falla San Ramón](/blog/falla-san-ramon-comprar-propiedad).
- **Pocos servicios a pie.** {{IN01:penalolen}}/100 y transporte bajo ({{IN04:penalolen}} salidas por hora en la punta): en la parte alta se vive en auto. La Línea 4 corre por el borde poniente.
- **Precios muy dispersos.** En departamentos, la mitad central de las ventas va de {{p25:Hd:penalolen}} a {{p75:Hd:penalolen}} UF/m²: conviven proyectos nuevos y barrios populares, y el promedio comunal sirve poco.
- **Mercado chico de departamentos.** Solo {{n:Hd:penalolen}} compraventas en dos años.

{{chart:houses}}

## ¿Para quién tiene sentido?

- **Familias** que buscan casa en condominio, con verde y tranquilidad, a menor precio que La Reina ({{Hc:la-reina}} UF/m²).
- **Quien trabaja en el oriente** y se mueve en auto.
- **Menos ideal** para quien depende del transporte público o compra en el piedemonte sin revisar la dirección.

Para comparar: [La Reina o Peñalolén](/comparar/la-reina-vs-penalolen) y [La Florida o Peñalolén](/comparar/la-florida-vs-penalolen).

{{cta}}

## Preguntas frecuentes

### ¿Es seguro vivir en Peñalolén?

Más que la mayoría de las comunas: {{RS01:penalolen}} casos de delitos violentos por 100 mil habitantes (CEAD 2025) y {{RS03:penalolen}}% de hogares víctimas (ENUSC 2024). Hay diferencias grandes entre sectores.

### ¿Peñalolén tiene riesgo por la falla San Ramón?

Sí: la falla corre por el piedemonte del oriente, incluido Peñalolén. Aún no está en el plan regulador; revisa la dirección y lee [qué significa para comprar](/blog/falla-san-ramon-comprar-propiedad).

### ¿Cuánto cuesta una casa en Peñalolén?

La mediana de las compraventas de casas fue {{Hc:penalolen}} UF por m² construido entre {{from}} y {{to}}, con el terreno incluido en el precio.
`,
  },
  en: {
    title: "Is Peñalolén a good place to live? Pros and cons with official data",
    seoTitle: "Living in Peñalolén: pros and cons with data",
    description: "Peñalolén is one of the top comunas for house sales and one of the safest outside the upper east, with little heat and quiet nights. Against: the foothills, the San Ramón fault and few walkable services.",
    seoDescription: "Lots of house sales, little violent crime, little heat and quiet nights. Against: the foothills, the San Ramón fault and few walkable services.",
    body: `
Peñalolén mixes gated communities in the foothills with established neighbourhoods along Américo Vespucio. Here is [Peñalolén](/comunas/penalolen) against the other {{total}} comunas of Greater Santiago, with official sources.

## The comuna in one table

{{table:profile-penalolen}}

## For

- **House market.** {{n:Hc:penalolen}} house sales in two years, among the five comunas with the most, at {{Hc:penalolen}} UF/m². See [where to buy a house](/blog/donde-comprar-casa-santiago).
- **Safety.** {{RS01:penalolen}} violent crimes per 100,000 residents, one of the lowest rates outside Las Condes, Vitacura, Lo Barnechea and La Reina.
- **Cool and quiet.** {{CL01:penalolen}} days a year above 30 °C and only {{pct:EN03_night55:penalolen}}% of residents with night noise above 55 dB.
- **Green.** NDVI {{EN04:penalolen}}, among the city's highest, with the Andes foothills next door.

## Against

- **Foothills.** {{RS09:penalolen}}% of residents live in zoning-plan landslide zones, the second highest share, and the comuna is in the [San Ramón fault](/blog/falla-san-ramon-comprar-propiedad) area.
- **Few walkable services.** {{IN01:penalolen}}/100 and low transit ({{IN04:penalolen}} peak departures an hour): in the upper part life runs by car. Line 4 runs along the western edge.
- **Widely spread prices.** For apartments, the middle half of sales runs from {{p25:Hd:penalolen}} to {{p75:Hd:penalolen}} UF/m²: new projects sit next to working-class neighbourhoods, so the comuna average says little.
- **Small apartment market.** Only {{n:Hd:penalolen}} sales in two years.

{{chart:houses}}

## Who is it for?

- **Families** looking for a house in a gated community, with greenery and calm, for less than La Reina ({{Hc:la-reina}} UF/m²).
- **People working in the east** who get around by car.
- **Less ideal** for people who rely on public transport, or buying in the foothills without checking the address.

To compare: [La Reina or Peñalolén](/comparar/la-reina-vs-penalolen) and [La Florida or Peñalolén](/comparar/la-florida-vs-penalolen).

{{cta}}

## Frequently asked questions

### Is Peñalolén safe to live in?

Safer than most comunas: {{RS01:penalolen}} violent crimes per 100,000 residents (CEAD 2025) and {{RS03:penalolen}}% of households victimised (ENUSC 2024). There are big differences between areas.

### Is Peñalolén at risk from the San Ramón fault?

Yes: the fault runs along the eastern foothills, including Peñalolén. It is not yet in the zoning plan; check the address and read [what it means for buyers](/blog/falla-san-ramon-comprar-propiedad).

### How much does a house in Peñalolén cost?

The median house sale was {{Hc:penalolen}} UF per built m² between {{from}} and {{to}}, with the land included in the price.
`,
  },
};

export default post;

import type { Post } from "./types";

const post: Post = {
  slug: "vivir-en-san-miguel-pros-contras",
  date: "2026-12-24",
  tags: ["San Miguel", "vivir en", "departamentos"],
  es: {
    title: "¿Es bueno vivir en San Miguel? Pros y contras con datos oficiales",
    seoTitle: "Vivir en San Miguel: pros y contras con datos",
    description: "San Miguel combina servicios a pie, Línea 2 y poco ruido nocturno con un m² bajo la mediana de Santiago. Pero casi seis de cada diez departamentos son nuevos y la densidad es de las más altas. Pros y contras con datos.",
    seoDescription: "Servicios a pie, Línea 2 y poco ruido nocturno, con m² bajo la mediana de Santiago. En contra: densidad alta y mucha oferta nueva. Datos oficiales.",
    body: `
San Miguel aparece cada vez más en la lista de quienes buscan departamento cerca del Metro sin pagar Ñuñoa. Aquí está [San Miguel](/comunas/san-miguel) frente a las otras {{total}} comunas del Gran Santiago, con fuentes oficiales.

## La comuna en una tabla

{{table:profile-san-miguel}}

## A favor

- **Servicios a pie.** {{IN01:san-miguel}}/100, entre las mejores de la ciudad: comercio de Gran Avenida, salud y colegios cerca.
- **Metro.** La Línea 2 recorre la comuna por Gran Avenida hasta el centro.
- **Noches tranquilas.** Solo {{pct:EN03_night55:san-miguel}}% de los residentes tiene ruido nocturno sobre 55 dB, de los porcentajes más bajos de Santiago. Ver [ruido nocturno por comuna](/blog/ruido-nocturno-comunas-santiago).
- **Precio.** {{Hd:san-miguel}} UF/m², bajo la mediana del Gran Santiago ({{rm:Hd}}) y muy por debajo de Ñuñoa ({{Hd:nunoa}}).
- **Mercado activo.** {{n:Hd:san-miguel}} compraventas de departamentos en dos años.

## En contra

- **Densidad.** {{SO01:san-miguel}} habitantes por km², de las más altas de la ciudad, con muchas torres en pocas cuadras.
- **Mucha oferta nueva.** {{st:new:Hd:san-miguel}}% de los departamentos se construyó desde 2015: al revender o arrendar habrá competencia. Ver [comunas emergentes](/blog/comunas-emergentes-invertir-departamento-santiago).
- **Seguridad media.** {{RS01:san-miguel}} delitos violentos por 100 mil habitantes y {{RS03:san-miguel}}% de hogares víctimas, en la mitad de la tabla.
- **Calor.** {{CL01:san-miguel}} días al año sobre 30 °C, más que la mayoría de las comunas.

{{chart:stock-new}}

## ¿Para quién tiene sentido?

- **Primeros compradores y parejas** que quieren Metro y servicios a pie a un precio medio.
- **Inversionistas** que buscan arriendo cerca de la Línea 2, sabiendo que compiten con mucha oferta nueva.
- **Menos ideal** para quien busca casa (hay pocas a la venta) o barrio de baja densidad.

Para comparar: [San Miguel o La Cisterna](/comparar/san-miguel-vs-la-cisterna) y [Ñuñoa o San Miguel](/comparar/nunoa-vs-san-miguel).

{{cta}}

## Preguntas frecuentes

### ¿Es seguro vivir en San Miguel?

Está en la mitad de la tabla: {{RS01:san-miguel}} casos de delitos violentos por 100 mil habitantes (CEAD 2025) y {{RS03:san-miguel}}% de hogares víctimas (ENUSC 2024), menos que en La Cisterna ({{RS03:la-cisterna}}%).

### ¿Cuánto cuesta un departamento en San Miguel?

La mediana fue {{Hd:san-miguel}} UF/m² entre {{from}} y {{to}}; la mitad central de las ventas estuvo entre {{p25:Hd:san-miguel}} y {{p75:Hd:san-miguel}} UF/m².

### ¿Qué conviene más, San Miguel o La Cisterna?

San Miguel es más barata ({{Hd:san-miguel}} frente a {{Hd:la-cisterna}} UF/m²), tiene más servicios a pie y menos hogares víctimas; La Cisterna tiene dos líneas de Metro. Ver [San Miguel o La Cisterna](/comparar/san-miguel-vs-la-cisterna).
`,
  },
  en: {
    title: "Is San Miguel a good place to live? Pros and cons with official data",
    seoTitle: "Living in San Miguel: pros and cons with data",
    description: "San Miguel combines walkable services, Line 2 and little night noise with an m² below Santiago's median. But almost six in ten apartments are new and density is among the highest. Pros and cons with data.",
    seoDescription: "Walkable services, Line 2 and little night noise, with an m² below Santiago's median. Against: high density and lots of new supply. Official data.",
    body: `
San Miguel increasingly makes the shortlist of people looking for an apartment near the Metro without paying Ñuñoa prices. Here is [San Miguel](/comunas/san-miguel) against the other {{total}} comunas of Greater Santiago, with official sources.

## The comuna in one table

{{table:profile-san-miguel}}

## For

- **Walkable services.** {{IN01:san-miguel}}/100, among the best in the city: Gran Avenida's shops, health care and schools nearby.
- **Metro.** Line 2 runs through the comuna along Gran Avenida to the centre.
- **Quiet nights.** Only {{pct:EN03_night55:san-miguel}}% of residents have night noise above 55 dB, among the lowest shares in Santiago. See [night noise by comuna](/blog/ruido-nocturno-comunas-santiago).
- **Price.** {{Hd:san-miguel}} UF/m², below the Greater Santiago median ({{rm:Hd}}) and well below Ñuñoa ({{Hd:nunoa}}).
- **Active market.** {{n:Hd:san-miguel}} apartment sales in two years.

## Against

- **Density.** {{SO01:san-miguel}} residents per km², among the city's highest, with many towers on few blocks.
- **Lots of new supply.** {{st:new:Hd:san-miguel}}% of apartments were built in 2015 or later: there will be competition when you resell or rent. See [up-and-coming comunas](/blog/comunas-emergentes-invertir-departamento-santiago).
- **Average safety.** {{RS01:san-miguel}} violent crimes per 100,000 residents and {{RS03:san-miguel}}% of households victimised, mid-table.
- **Heat.** {{CL01:san-miguel}} days a year above 30 °C, more than most comunas.

{{chart:stock-new}}

## Who is it for?

- **First-time buyers and couples** who want Metro and walkable services at a mid-range price.
- **Investors** looking for rentals near Line 2, knowing they compete with a lot of new supply.
- **Less ideal** for people looking for a house (few are for sale) or a low-density area.

To compare: [San Miguel or La Cisterna](/comparar/san-miguel-vs-la-cisterna) and [Ñuñoa or San Miguel](/comparar/nunoa-vs-san-miguel).

{{cta}}

## Frequently asked questions

### Is San Miguel safe to live in?

It is mid-table: {{RS01:san-miguel}} violent crimes per 100,000 residents (CEAD 2025) and {{RS03:san-miguel}}% of households victimised (ENUSC 2024), less than La Cisterna ({{RS03:la-cisterna}}%).

### How much does an apartment in San Miguel cost?

The median was {{Hd:san-miguel}} UF/m² between {{from}} and {{to}}; the middle half of sales was between {{p25:Hd:san-miguel}} and {{p75:Hd:san-miguel}} UF/m².

### San Miguel or La Cisterna: which is the better buy?

San Miguel is cheaper ({{Hd:san-miguel}} vs {{Hd:la-cisterna}} UF/m²), has more walkable services and fewer victimised households; La Cisterna has two Metro lines. See [San Miguel or La Cisterna](/comparar/san-miguel-vs-la-cisterna).
`,
  },
};

export default post;

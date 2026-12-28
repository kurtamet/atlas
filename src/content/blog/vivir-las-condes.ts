import type { Post } from "./types";

const post: Post = {
  slug: "vivir-en-las-condes-pros-contras",
  date: "2026-12-28",
  tags: ["Las Condes", "vivir en", "departamentos"],
  es: {
    title: "¿Es bueno vivir en Las Condes? Pros y contras con datos oficiales",
    seoTitle: "Vivir en Las Condes: pros y contras con datos",
    description: "Las Condes tiene el índice general más alto del Gran Santiago y es de las comunas más seguras. Seguridad, áreas verdes y Línea 1 a favor; precio, edificios de los 2000 y el piedemonte en contra.",
    seoDescription: "El índice general más alto de Santiago y de las comunas más seguras. Seguridad, áreas verdes y Línea 1 a favor; precio y piedemonte en contra.",
    body: `
Las Condes es la comuna que más aparece cuando se pregunta dónde vivir bien en Santiago. Aquí está [Las Condes](/comunas/las-condes) frente a las otras {{total}} comunas del Gran Santiago, con fuentes oficiales.

## La comuna en una tabla

{{table:profile-las-condes}}

## A favor

- **La mejor evaluada.** Índice general PROMETEO {{QX00:las-condes}}/100, el más alto de las {{total}} comunas.
- **Seguridad.** {{RS01:las-condes}} delitos violentos por 100 mil habitantes, solo detrás de Vitacura, y {{RS03:las-condes}}% de hogares víctimas en la ENUSC. Ver [comunas más seguras](/rankings/comunas-mas-seguras-santiago).
- **Verde y fresca.** NDVI {{EN04:las-condes}}, de las más arboladas, y solo {{CL01:las-condes}} días al año sobre 30 °C.
- **Servicios y Metro.** Servicios a pie {{IN01:las-condes}}/100 y la Línea 1 por Apoquindo hasta Los Dominicos.
- **Mercado amplio.** {{n:Hd:las-condes}} compraventas de departamentos y {{n:Hc:las-condes}} de casas en dos años: siempre hay comparables y salida.

## En contra

- **Precio.** {{Hd:las-condes}} UF/m² en departamentos y {{Hc:las-condes}} en casas, el tercer m² más caro de la ciudad en ambos casos. Ver [departamentos de lujo](/blog/departamentos-lujo-santiago-segmento-alto).
- **Edificios con años.** Solo {{st:new:Hd:las-condes}}% de los departamentos es de 2015 o después; el año típico es {{st:yr:Hd:las-condes}}.
- **Piedemonte.** {{RS09:las-condes}}% de los residentes vive en zonas de remoción en masa del plan regulador, y Las Condes alta está en el área de la [falla San Ramón](/blog/falla-san-ramon-comprar-propiedad).
- **Auto en la parte alta.** Lejos de Apoquindo y Las Condes, el transporte público baja ({{IN04:las-condes}} salidas por hora en la punta como promedio comunal, en la mitad de la tabla).

{{chart:apartments-p75}}

## ¿Para quién tiene sentido?

- **Familias** que priorizan seguridad, colegios y parques y pueden pagar el precio.
- **Profesionales** que trabajan en El Golf o Nueva Las Condes y quieren ir a pie o en Metro.
- **Menos ideal** para quien busca precio de entrada bajo o edificios nuevos.

Para decidir entre Las Condes y sus vecinas: [Las Condes o Vitacura](/blog/las-condes-o-vitacura-donde-comprar-departamento), [Providencia o Las Condes](/comparar/providencia-vs-las-condes) y [Ñuñoa o Las Condes](/comparar/nunoa-vs-las-condes).

{{cta}}

## Preguntas frecuentes

### ¿Es seguro vivir en Las Condes?

Sí: es la segunda comuna más segura del Gran Santiago, con {{RS01:las-condes}} casos de delitos violentos por 100 mil habitantes (CEAD 2025) y {{RS03:las-condes}}% de hogares víctimas (ENUSC 2024).

### ¿Cuánto cuesta un departamento en Las Condes?

La mediana fue {{Hd:las-condes}} UF/m² entre {{from}} y {{to}}; el cuarto más caro se vendió sobre {{p75:Hd:las-condes}} UF/m².

### ¿Qué zonas de Las Condes tienen riesgo natural?

El piedemonte del oriente: {{RS09:las-condes}}% de los residentes vive en zonas de remoción en masa, y ahí pasa la falla San Ramón. Revisa la dirección exacta en el [mapa](/).
`,
  },
  en: {
    title: "Is Las Condes a good place to live? Pros and cons with official data",
    seoTitle: "Living in Las Condes: pros and cons with data",
    description: "Las Condes has the highest overall score in Greater Santiago and is one of its safest comunas. Safety, green space and Line 1 for it; price, 2000s buildings and the foothills against.",
    seoDescription: "Santiago's highest overall score and one of its safest comunas. Safety, green space and Line 1 for it; price and the foothills against.",
    body: `
Las Condes is the comuna that comes up most when people ask where to live well in Santiago. Here is [Las Condes](/comunas/las-condes) against the other {{total}} comunas of Greater Santiago, with official sources.

## The comuna in one table

{{table:profile-las-condes}}

## For

- **The best rated.** PROMETEO overall score {{QX00:las-condes}}/100, the highest of all {{total}} comunas.
- **Safety.** {{RS01:las-condes}} violent crimes per 100,000 residents, behind only Vitacura, and {{RS03:las-condes}}% of households victimised in the ENUSC survey. See [safest comunas](/rankings/comunas-mas-seguras-santiago).
- **Green and cool.** NDVI {{EN04:las-condes}}, among the leafiest, and only {{CL01:las-condes}} days a year above 30 °C.
- **Services and Metro.** Walkable services {{IN01:las-condes}}/100 and Line 1 along Apoquindo to Los Dominicos.
- **Broad market.** {{n:Hd:las-condes}} apartment sales and {{n:Hc:las-condes}} house sales in two years: there are always comparables and an exit.

## Against

- **Price.** {{Hd:las-condes}} UF/m² for apartments and {{Hc:las-condes}} for houses, the city's third most expensive m² in both cases. See [luxury apartments](/blog/departamentos-lujo-santiago-segmento-alto).
- **Older buildings.** Only {{st:new:Hd:las-condes}}% of apartments date from 2015 or later; the typical year is {{st:yr:Hd:las-condes}}.
- **Foothills.** {{RS09:las-condes}}% of residents live in zoning-plan landslide zones, and upper Las Condes is in the [San Ramón fault](/blog/falla-san-ramon-comprar-propiedad) area.
- **Car in the upper part.** Away from Apoquindo and Las Condes avenue, public transport thins out ({{IN04:las-condes}} peak departures an hour as the comuna average, mid-table).

{{chart:apartments-p75}}

## Who is it for?

- **Families** who put safety, schools and parks first and can pay the price.
- **Professionals** working in El Golf or Nueva Las Condes who want to walk or take the Metro.
- **Less ideal** for people looking for a low entry price or new buildings.

To choose between Las Condes and its neighbours: [Las Condes or Vitacura](/blog/las-condes-o-vitacura-donde-comprar-departamento), [Providencia or Las Condes](/comparar/providencia-vs-las-condes) and [Ñuñoa or Las Condes](/comparar/nunoa-vs-las-condes).

{{cta}}

## Frequently asked questions

### Is Las Condes safe to live in?

Yes: it is the second safest comuna in Greater Santiago, with {{RS01:las-condes}} violent crimes per 100,000 residents (CEAD 2025) and {{RS03:las-condes}}% of households victimised (ENUSC 2024).

### How much does an apartment in Las Condes cost?

The median was {{Hd:las-condes}} UF/m² between {{from}} and {{to}}; the top quarter sold above {{p75:Hd:las-condes}} UF/m².

### Which parts of Las Condes have natural hazards?

The eastern foothills: {{RS09:las-condes}}% of residents live in landslide zones, and the San Ramón fault runs there. Check the exact address on the [map](/).
`,
  },
};

export default post;

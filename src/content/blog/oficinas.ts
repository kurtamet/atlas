import type { Post } from "./types";

const post: Post = {
  slug: "precio-oficinas-locales-comerciales-santiago",
  date: "2026-12-11",
  tags: ["oficinas", "locales comerciales", "precios", "SII"],
  es: {
    title: "Precio de oficinas y locales comerciales en Santiago por comuna: UF/m² de compraventas reales",
    description: "Cuánto se paga por m² de oficina y de local comercial en cada comuna del Gran Santiago según las compraventas inscritas en el SII, por qué Santiago centro es tan barato y qué revisar antes de invertir.",
    seoTitle: "Precio del m² de oficinas y locales en Santiago",
    seoDescription: "Oficinas a 60 UF/m² y locales a 45 UF/m² (mediana de compraventas SII). Ranking por comuna y por qué en el centro cuestan la mitad.",
    body: `
Oficinas y locales comerciales son la otra mitad del mercado para inversionistas: rentas más altas que la vivienda, pero también más riesgo de vacancia. Los portales muestran precios de publicación; aquí usamos lo que efectivamente se pagó, según las compraventas inscritas en el SII entre {{from}} y {{to}}.

## Oficinas: {{rm:O}} UF/m² en la región

La mediana de la Región Metropolitana es **{{rm:O}} UF por m² construido**, sobre {{rmn:O}} compraventas de oficinas.

{{chart:offices}}

- El oriente concentra los precios altos: [Vitacura](/comunas/vitacura) ({{O:vitacura}} UF/m²), [Las Condes](/comunas/las-condes) ({{O:las-condes}}) y [Lo Barnechea](/comunas/lo-barnechea) ({{O:lo-barnechea}}). [Peñalolén](/comunas/penalolen) aparece arriba ({{O:penalolen}}) con pocas ventas ({{n:O:penalolen}}) en un parque de oficinas muy reciente (año mediano 2024).
- [Providencia](/comunas/providencia) ({{O:providencia}} UF/m², {{n:O:providencia}} ventas) es el mercado más activo junto con Las Condes ({{n:O:las-condes}}).
- [Santiago](/comunas/santiago) es el gran contraste: {{n:O:santiago}} ventas a una mediana de **{{O:santiago}} UF/m²**, la mitad de la mediana regional. Es un parque antiguo: según el catastro del SII, la oficina mediana del centro se construyó en 1958, frente a 1995 en Providencia y 2009 en Las Condes.

## Locales comerciales: {{rm:C}} UF/m²

Los locales tienen una mediana regional de **{{rm:C}} UF/m²** ({{rmn:C}} compraventas), con un rango mucho más amplio que las oficinas: un local en una calle comercial y uno en el primer piso de un conjunto habitacional comparten categoría.

{{chart:retail}}

- Los más caros: [La Reina](/comunas/la-reina) ({{C:la-reina}} UF/m²), [Vitacura](/comunas/vitacura) ({{C:vitacura}}), [Las Condes](/comunas/las-condes) ({{C:las-condes}}) y [Providencia](/comunas/providencia) ({{C:providencia}}).
- [Santiago](/comunas/santiago) vuelve a ser el mercado con más ventas ({{n:C:santiago}}) a un precio medio ({{C:santiago}} UF/m²).
- En las comunas del sur y poniente los locales se venden por menos de 20 UF/m²: [Lo Espejo](/comunas/lo-espejo) ({{C:lo-espejo}}), [La Pintana](/comunas/la-pintana) ({{C:la-pintana}}), [San Ramón](/comunas/san-ramon) ({{C:san-ramon}}).

![Mapa de PROMETEO con la capa de precio mediano de compraventas por comuna: los tonos más oscuros en Las Condes, Vitacura y Lo Barnechea](/blog/precio-oficinas-locales/mapa-precio-es.webp 1400x768 "La capa «Valor y cambios» del mapa muestra el precio mediano de compraventas por comuna y, con más zoom, por zona de unos 600 m.")

## Qué revisar antes de comprar una oficina o un local

1. **Precio por m² frente a la comuna.** Compara con la mediana y el rango de la comuna. En oficinas el rango típico de la región va de unas 36 a 85 UF/m².
2. **Edificio y antigüedad.** Una oficina de los años 80 en el centro y una de un edificio con certificación en Las Condes son mercados distintos aunque compartan categoría.
3. **Estacionamientos.** En oficinas pesan mucho; revisa cuántos roles de estacionamiento vienen con la unidad. Te dejamos [los precios de estacionamientos por comuna](/blog/precio-estacionamiento-bodega-santiago).
4. **Destino en el rol.** El rol dice si la unidad es oficina, comercio o vivienda. Afecta las contribuciones y el financiamiento. Búscalo en el [mapa](/) ([cómo leer el rol](/blog/rol-avaluo-sii-buscar-propiedad)).
5. **Flujo de personas.** Para un local, el entorno lo es todo: transporte, servicios a pie y densidad de la zona se ven en las capas del mapa.

{{cta}}

> Medianas de compraventas de una sola oficina o local (más sus estacionamientos y bodegas) inscritas en el SII. Solo se muestran comunas con al menos 20 ventas; con pocas ventas, una mediana puede moverse mucho de un año a otro.

## Preguntas frecuentes

### ¿Cuánto cuesta el m² de oficina en Santiago?

La mediana de las compraventas de la Región Metropolitana es {{rm:O}} UF/m² ({{from}}–{{to}}). En Las Condes es {{O:las-condes}} UF/m², en Providencia {{O:providencia}} y en Santiago centro {{O:santiago}}.

### ¿Por qué las oficinas en Santiago centro son tan baratas?

Sobre todo por la antigüedad: la oficina mediana del centro se construyó en 1958, y compite con edificios mucho más nuevos en Providencia y Las Condes. Su mediana ({{O:santiago}} UF/m²) es la mitad de la regional.

### ¿Cuánto cuesta un local comercial en Santiago?

La mediana regional es {{rm:C}} UF/m². Va de menos de 10 UF/m² en Lo Espejo a más de 80 en Vitacura y La Reina.

### ¿Dónde se venden más oficinas?

En Providencia ({{n:O:providencia}} ventas), Las Condes ({{n:O:las-condes}}) y Santiago ({{n:O:santiago}}), según los registros del SII del período.
`,
  },
  en: {
    title: "Office and retail prices in Santiago by comuna: UF/m² from actual sales",
    description: "What buyers pay per m² for offices and retail units in each Greater Santiago comuna according to SII-recorded sales, why downtown Santiago is so cheap, and what to check before investing.",
    seoTitle: "Office and retail price per m² in Santiago",
    seoDescription: "Offices at 60 UF/m² and retail at 45 UF/m² (SII sales median). Ranked by comuna, and why downtown costs half.",
    body: `
Offices and retail units are the other half of the market for investors: higher yields than housing, but also more vacancy risk. Portals show asking prices; here we use what was actually paid, according to the sales recorded by SII between {{from}} and {{to}}.

## Offices: {{rm:O}} UF/m² in the region

The Metropolitan Region median is **{{rm:O}} UF per built m²**, over {{rmn:O}} office sales.

{{chart:offices}}

- The east holds the high prices: [Vitacura](/comunas/vitacura) ({{O:vitacura}} UF/m²), [Las Condes](/comunas/las-condes) ({{O:las-condes}}) and [Lo Barnechea](/comunas/lo-barnechea) ({{O:lo-barnechea}}). [Peñalolén](/comunas/penalolen) comes out on top ({{O:penalolen}}) with few sales ({{n:O:penalolen}}) in a very recent office stock (median year 2024).
- [Providencia](/comunas/providencia) ({{O:providencia}} UF/m², {{n:O:providencia}} sales) is the most active market together with Las Condes ({{n:O:las-condes}}).
- [Santiago](/comunas/santiago) is the big contrast: {{n:O:santiago}} sales at a median of **{{O:santiago}} UF/m²**, half the regional median. It is old stock: according to the SII catastro, the median downtown office was built in 1958, against 1995 in Providencia and 2009 in Las Condes.

## Retail units: {{rm:C}} UF/m²

Retail units have a regional median of **{{rm:C}} UF/m²** ({{rmn:C}} sales), with a much wider range than offices: a shop on a busy street and one on the ground floor of a housing estate share a category.

{{chart:retail}}

- The most expensive: [La Reina](/comunas/la-reina) ({{C:la-reina}} UF/m²), [Vitacura](/comunas/vitacura) ({{C:vitacura}}), [Las Condes](/comunas/las-condes) ({{C:las-condes}}) and [Providencia](/comunas/providencia) ({{C:providencia}}).
- [Santiago](/comunas/santiago) is again the market with the most sales ({{n:C:santiago}}) at a middling price ({{C:santiago}} UF/m²).
- In the southern and western comunas retail units sell for under 20 UF/m²: [Lo Espejo](/comunas/lo-espejo) ({{C:lo-espejo}}), [La Pintana](/comunas/la-pintana) ({{C:la-pintana}}), [San Ramón](/comunas/san-ramon) ({{C:san-ramon}}).

![PROMETEO map with the median sale price layer by comuna: the darkest shades in Las Condes, Vitacura and Lo Barnechea](/blog/precio-oficinas-locales/mapa-precio-en.webp 1400x768 "The “Value & change” layer shows the median sale price by comuna and, zoomed in, by zone of about 600 m.")

## What to check before buying an office or retail unit

1. **Price per m² against the comuna.** Compare with the comuna's median and range. For offices the region's typical range is about 36 to 85 UF/m².
2. **Building and age.** A 1980s office downtown and one in a certified building in Las Condes are different markets even if they share a category.
3. **Parking.** It matters a lot for offices; check how many parking rols come with the unit. See [parking prices by comuna](/blog/precio-estacionamiento-bodega-santiago).
4. **Use on the rol.** The rol says whether the unit is an office, retail or housing. It affects property tax and financing. Look it up on the [map](/) ([how to read a rol](/blog/rol-avaluo-sii-buscar-propiedad)).
5. **Foot traffic.** For a shop, surroundings are everything: transit, walkable services and density are visible in the map layers.

{{cta}}

> Medians of sales of a single office or retail unit (plus its parking and storage) recorded by SII. Only comunas with at least 20 sales are shown; with few sales, a median can move a lot from one year to the next.

## Frequently asked questions

### How much does an office m² cost in Santiago?

The Metropolitan Region sales median is {{rm:O}} UF/m² ({{from}}–{{to}}). In Las Condes it is {{O:las-condes}} UF/m², in Providencia {{O:providencia}} and in downtown Santiago {{O:santiago}}.

### Why are offices in downtown Santiago so cheap?

Mostly because of age: the median downtown office was built in 1958, and it competes with much newer buildings in Providencia and Las Condes. Its median ({{O:santiago}} UF/m²) is half the regional one.

### How much does a retail unit cost in Santiago?

The regional median is {{rm:C}} UF/m². It ranges from under 10 UF/m² in Lo Espejo to over 80 in Vitacura and La Reina.

### Where are the most offices sold?

In Providencia ({{n:O:providencia}} sales), Las Condes ({{n:O:las-condes}}) and Santiago ({{n:O:santiago}}), according to SII records for the period.
`,
  },
};

export default post;

import type { Post } from "./types";

const post: Post = {
  slug: "avaluo-fiscal-vs-precio-venta-santiago",
  date: "2026-12-10",
  tags: ["avalúo fiscal", "precios", "SII"],
  es: {
    title: "Avalúo fiscal vs. precio real: cuánto vale de verdad una propiedad en Santiago",
    description: "En el Gran Santiago un departamento se vende, en mediana, por unas dos veces su avalúo fiscal por m², y en algunas comunas por casi cuatro. Comparamos el avalúo del SII con las compraventas reales en 32 comunas y explicamos cómo estimar el valor de una propiedad.",
    seoTitle: "Avalúo fiscal vs. precio real de venta en Santiago",
    seoDescription: "Un departamento se vende por unas 2 veces su avalúo fiscal por m², y hasta 4 en algunas comunas. Cómo estimar cuánto vale tu propiedad con el rol.",
    body: `
"¿Cuánto vale mi propiedad?" es una de las preguntas más buscadas por quien vende, compra o hereda. La primera cifra que aparece suele ser el **avalúo fiscal** del SII, porque figura en el certificado de avalúo y en el cobro de contribuciones. Pero el avalúo no es el precio de mercado. Para medir cuánto se separan, cruzamos el avalúo de todos los departamentos y casas del catastro con las compraventas inscritas entre {{from}} y {{to}}.

## Qué es el avalúo fiscal

Es el valor que el SII asigna a cada rol para calcular el impuesto territorial (contribuciones). Se compone del valor del terreno y de las construcciones, según tablas de precios unitarios por zona, materialidad, calidad y antigüedad. El SII lo reajusta cada semestre por inflación y lo recalcula en los reavalúos periódicos, pero no sigue las ventas una a una. Por eso casi siempre queda por debajo de lo que se paga.

## Cuánto se separan en Santiago

- En la Región Metropolitana, el avalúo mediano de un departamento es **{{st:av:Hd}} UF por m²** construido. Las compraventas se cerraron en una mediana de **{{rm:Hd}} UF/m²**: unas **{{ratio:Hd}} veces** el avalúo.
- En las casas la relación es parecida: avalúo mediano de {{st:av:Hc}} UF/m² contra {{rm:Hc}} UF/m² en compraventas, unas {{ratio:Hc}} veces.
- La brecha cambia mucho entre comunas: va de unas {{ratio:Hd:recoleta}} veces en [Recoleta](/comunas/recoleta) a {{ratio:Hd:san-ramon}} en [San Ramón](/comunas/san-ramon).

{{chart:avaluo-ratio}}

{{table:avaluo}}

### Por qué la brecha no es igual en todas partes

- **Comunas con muchos edificios nuevos y avalúo reciente.** En [Estación Central](/comunas/estacion-central) ({{ratio:Hd:estacion-central}}×), [San Miguel](/comunas/san-miguel) ({{ratio:Hd:san-miguel}}×) y [Santiago](/comunas/santiago) ({{ratio:Hd:santiago}}×) gran parte del parque se construyó en los últimos quince años y su avalúo se fijó con valores más cercanos al mercado actual.
- **Comunas donde lo que se vende es distinto de lo que existe.** En [Peñalolén](/comunas/penalolen) ({{ratio:Hd:penalolen}}×), [La Granja](/comunas/la-granja) ({{ratio:Hd:la-granja}}×) o [San Ramón](/comunas/san-ramon) el catastro incluye muchos departamentos antiguos o de vivienda social con avalúo bajo, mientras que las compraventas se concentran en proyectos más nuevos. El cociente sube aunque nadie pague cuatro veces el avalúo de su propia unidad.
- **Oriente consolidado.** En [Providencia](/comunas/providencia), [Las Condes](/comunas/las-condes), [Ñuñoa](/comunas/nunoa) y [Vitacura](/comunas/vitacura) la relación ronda las dos veces: avalúos altos, pero precios todavía más altos.

## Cómo estimar el valor de una propiedad

1. **Busca el rol en el mapa.** Escribe el rol (por ejemplo 1234-56) en el buscador de PROMETEO: la ficha muestra la superficie construida, el año, el destino y el avalúo fiscal del SII.
2. **Multiplica con cuidado.** El cociente de tu comuna da un primer orden de magnitud. Si la unidad es más nueva o más antigua que la media del catastro, ajusta: en edificios recientes el avalúo suele estar más cerca del precio.
3. **Compara con el rango de compraventas.** La [página de cada comuna](/comunas) muestra la mediana y el rango típico (p25–p75) por m². Un precio fuera de ese rango necesita una razón concreta.
4. **Mira la manzana.** Ruido, áreas verdes, transporte y riesgos naturales explican buena parte de las diferencias dentro de una misma comuna. Revisa también [el precio del m² en las 32 comunas](/blog/precio-m2-santiago-2026).
5. **Para una cifra por unidad**, el informe de PROMETEO estima un rango de valor con las compraventas de inmuebles del mismo tipo en la zona.

{{cta}}

> El avalúo fiscal no es una tasación. Los bancos encargan su propia tasación comercial antes de un crédito hipotecario, y esa es la cifra que cuenta para el financiamiento.

## Preguntas frecuentes

### ¿El avalúo fiscal es el precio de venta de mi propiedad?

No. Es un valor administrativo para calcular contribuciones. En el Gran Santiago los departamentos se venden, en mediana, por unas {{ratio:Hd}} veces su avalúo fiscal por m², con diferencias grandes entre comunas.

### ¿Cómo sé el avalúo fiscal de una propiedad?

Con el rol de avalúo, en el sitio del SII (certificado de avalúo fiscal) o escribiendo el rol en el buscador del mapa de PROMETEO, que muestra el avalúo del catastro 2026-2 junto con la superficie y el año de construcción.

### ¿Por qué el avalúo fiscal es tan bajo?

Porque se calcula con tablas de valores por zona y tipo de construcción, se actualiza solo en reavalúos periódicos y descuenta la antigüedad de las construcciones. Las compraventas, en cambio, reflejan la demanda actual por la ubicación.

### ¿Cuántas veces el avalúo fiscal vale un departamento en Ñuñoa o Providencia?

En [Ñuñoa](/comunas/nunoa) la mediana de compraventas equivale a unas {{ratio:Hd:nunoa}} veces el avalúo mediano por m², y en [Providencia](/comunas/providencia) a unas {{ratio:Hd:providencia}} veces.
`,
  },
  en: {
    title: "Fiscal appraisal vs real price: what a property in Santiago is actually worth",
    description: "In Greater Santiago an apartment sells, at the median, for about twice its SII fiscal appraisal per m², and in some comunas for almost four times. We compare the appraisal with actual sales in 32 comunas and explain how to estimate a property's value.",
    seoTitle: "Fiscal appraisal vs real sale price in Santiago",
    seoDescription: "Apartments sell for about 2 times their fiscal appraisal per m², up to 4 in some comunas. How to estimate what your property is worth from its rol.",
    body: `
"What is my property worth?" is one of the most searched questions by anyone selling, buying or inheriting. The first figure people find is usually the SII **avalúo fiscal** (fiscal appraisal), because it appears on the appraisal certificate and on the property tax bill. But the appraisal is not the market price. To measure the gap, we crossed the appraisal of every apartment and house in the catastro with the sales recorded between {{from}} and {{to}}.

## What the fiscal appraisal is

It is the value SII assigns to each rol to calculate property tax (contribuciones). It combines land and buildings, using unit price tables by zone, material, quality and age. SII indexes it to inflation every half-year and recalculates it in periodic reappraisals, but it does not follow individual sales. That is why it almost always sits below what buyers pay.

## How far apart they are in Santiago

- In the Metropolitan Region the median appraisal of an apartment is **{{st:av:Hd}} UF per built m²**. Sales closed at a median of **{{rm:Hd}} UF/m²**: about **{{ratio:Hd}} times** the appraisal.
- For houses the ratio is similar: median appraisal of {{st:av:Hc}} UF/m² against {{rm:Hc}} UF/m² in sales, about {{ratio:Hc}} times.
- The gap varies a lot between comunas: from about {{ratio:Hd:recoleta}} times in [Recoleta](/comunas/recoleta) to {{ratio:Hd:san-ramon}} in [San Ramón](/comunas/san-ramon).

{{chart:avaluo-ratio}}

{{table:avaluo}}

### Why the gap differs

- **Comunas with many new buildings and recent appraisals.** In [Estación Central](/comunas/estacion-central) ({{ratio:Hd:estacion-central}}×), [San Miguel](/comunas/san-miguel) ({{ratio:Hd:san-miguel}}×) and [Santiago](/comunas/santiago) ({{ratio:Hd:santiago}}×) much of the stock was built in the last fifteen years and appraised closer to current market values.
- **Comunas where what sells differs from what exists.** In [Peñalolén](/comunas/penalolen) ({{ratio:Hd:penalolen}}×), [La Granja](/comunas/la-granja) ({{ratio:Hd:la-granja}}×) or [San Ramón](/comunas/san-ramon) the catastro includes many older or social-housing apartments with low appraisals, while sales concentrate in newer projects. The ratio rises even though nobody pays four times the appraisal of their own unit.
- **The established east.** In [Providencia](/comunas/providencia), [Las Condes](/comunas/las-condes), [Ñuñoa](/comunas/nunoa) and [Vitacura](/comunas/vitacura) the ratio is around two: high appraisals, but even higher prices.

## How to estimate a property's value

1. **Look up the rol on the map.** Type the rol (for example 1234-56) into the PROMETEO search box: the card shows built area, year, use and the SII fiscal appraisal.
2. **Multiply with care.** Your comuna's ratio gives a first order of magnitude. If the unit is newer or older than the catastro average, adjust: in recent buildings the appraisal tends to be closer to the price.
3. **Compare with the sales range.** Each [comuna page](/comunas) shows the median and typical range (p25–p75) per m². A price outside that range needs a concrete reason.
4. **Look at the block.** Noise, green space, transit and natural hazards explain much of the difference within a comuna. See also [price per m² in all 32 comunas](/blog/precio-m2-santiago-2026).
5. **For a per-unit figure**, the PROMETEO report estimates a value range from sales of the same property type in the area.

{{cta}}

> The fiscal appraisal is not a valuation. Banks commission their own commercial appraisal before a mortgage, and that is the figure that counts for financing.

## Frequently asked questions

### Is the fiscal appraisal the sale price of my property?

No. It is an administrative value used to calculate property tax. In Greater Santiago apartments sell, at the median, for about {{ratio:Hd}} times their fiscal appraisal per m², with large differences between comunas.

### How do I find a property's fiscal appraisal?

With the rol number, on the SII website (fiscal appraisal certificate) or by typing the rol into the PROMETEO map search, which shows the 2026-2 catastro appraisal together with built area and year built.

### Why is the fiscal appraisal so low?

Because it is calculated from value tables by zone and construction type, updated only in periodic reappraisals, and it discounts building age. Sales, by contrast, reflect current demand for the location.

### How many times the appraisal is an apartment in Ñuñoa or Providencia worth?

In [Ñuñoa](/comunas/nunoa) the sales median equals about {{ratio:Hd:nunoa}} times the median appraisal per m², and in [Providencia](/comunas/providencia) about {{ratio:Hd:providencia}} times.
`,
  },
};

export default post;

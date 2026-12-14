import type { Post } from "./types";

const post: Post = {
  slug: "precio-estacionamiento-bodega-santiago",
  date: "2026-12-11",
  tags: ["estacionamientos", "bodegas", "precios", "SII"],
  es: {
    title: "¿Cuánto cuesta un estacionamiento o una bodega en Santiago? Precios reales por comuna",
    description: "Precio mediano de estacionamientos y bodegas vendidos en el Gran Santiago según el SII, comuna por comuna, con el rango típico y qué revisar antes de comprarlos junto con un departamento o por separado.",
    seoTitle: "Precio de estacionamientos y bodegas en Santiago",
    seoDescription: "Un estacionamiento se vende en unas 366 UF y una bodega en 84 UF (mediana SII). Precio por comuna, cuántos hay por departamento y qué revisar.",
    body: `
Al comprar un departamento, el estacionamiento y la bodega suelen venderse aparte, cada uno con su propio rol. También se compran sueltos, como inversión o para un vecino del edificio. ¿Cuánto se paga realmente por ellos? Con las compraventas inscritas en el SII entre {{from}} y {{to}} se puede responder por comuna.

## Estacionamientos: unas {{rm:Z}} UF en la región

En la Región Metropolitana, un estacionamiento vendido solo se pagó en una mediana de **{{rm:Z}} UF**, sobre {{rmn:Z}} compraventas. La mitad central de los precios está entre unas 300 y 440 UF.

{{chart:parking}}

- Los más caros están en [Lo Barnechea](/comunas/lo-barnechea) ({{Z:lo-barnechea}} UF), [Vitacura](/comunas/vitacura) ({{Z:vitacura}}) y [Las Condes](/comunas/las-condes) ({{Z:las-condes}}).
- En [Ñuñoa](/comunas/nunoa), el mercado más activo con {{n:Z:nunoa}} ventas, la mediana es {{Z:nunoa}} UF.
- En [Santiago](/comunas/santiago) ({{Z:santiago}} UF) y [Estación Central](/comunas/estacion-central) ({{Z:estacion-central}}) son más baratos. Ahí hay pocos estacionamientos por departamento, pero la demanda también es menor, porque hay más Metro.

La diferencia entre comunas es mucho menor que en los departamentos: un estacionamiento en Vitacura cuesta menos del doble que en Renca, mientras que el m² de departamento cuesta más de tres veces.

![Ficha de PROMETEO para un estacionamiento en Las Condes: unos 13 m², avalúo fiscal de 142 UF y precio mediano de estacionamientos en la comuna](/blog/precio-estacionamiento-bodega/ficha-estacionamiento-es.webp 1000x1100 "Cada estacionamiento tiene su rol. Al buscarlo en el mapa, la ficha compara su avalúo fiscal con lo que se paga por un estacionamiento en la comuna.")

## ¿Cuántos estacionamientos hay por departamento?

El catastro del SII permite contar los roles de estacionamiento frente a los de departamento. En la región hay unos **{{st:park:Hd}} estacionamientos por cada 100 departamentos**, pero la diferencia entre comunas es enorme:

- [Vitacura](/comunas/vitacura): {{st:park:Hd:vitacura}} por cada 100 departamentos; [Las Condes](/comunas/las-condes): {{st:park:Hd:las-condes}}; [Providencia](/comunas/providencia): {{st:park:Hd:providencia}}.
- [Ñuñoa](/comunas/nunoa): {{st:park:Hd:nunoa}}; [Santiago](/comunas/santiago): {{st:park:Hd:santiago}}.
- [Estación Central](/comunas/estacion-central): {{st:park:Hd:estacion-central}}; [Independencia](/comunas/independencia): {{st:park:Hd:independencia}}.

Donde hay pocos estacionamientos por departamento, el que tiene uno tiene algo escaso: conviene comprarlo junto con la unidad si lo vas a necesitar, porque después puede no haber oferta en el mismo edificio.

## Bodegas: unas {{rm:L}} UF

Una bodega vendida sola se pagó en una mediana de **{{rm:L}} UF** en la región ({{rmn:L}} compraventas).

{{chart:storage}}

Las bodegas más caras están en [Lo Barnechea](/comunas/lo-barnechea) ({{L:lo-barnechea}} UF), [La Reina](/comunas/la-reina) ({{L:la-reina}}) y [Vitacura](/comunas/vitacura) ({{L:vitacura}}); las más baratas, en [Cerrillos](/comunas/cerrillos) ({{L:cerrillos}}) y [San Joaquín](/comunas/san-joaquin) ({{L:san-joaquin}}). Aquí el tamaño pesa mucho: una bodega de 2 m² y una de 8 m² comparten categoría, por eso el rango dentro de cada comuna es amplio.

## Qué revisar antes de comprar

1. **Que tenga rol propio.** Un estacionamiento con rol se puede vender, arrendar e hipotecar por separado. Uno «asignado» como bien común de uso exclusivo no.
2. **Que el rol corresponda al número.** El número pintado en el subterráneo no siempre coincide con el del rol; pide el plano de la copropiedad.
3. **Avalúo y contribuciones.** Cada rol tiene su avalúo fiscal. Búscalo en el [mapa](/) con el rol y la comuna, y compara con la mediana de la comuna.
4. **Medidas reales.** Estacionamientos en batería, en tándem (uno detrás de otro) o con pilares cerca valen menos. Pregunta por el ancho útil.
5. **Arriendo.** La demanda depende de cuántos estacionamientos hay por departamento en el edificio y de la distancia al Metro.

{{cta}}

> Precios de compraventas inscritas en el SII de un solo estacionamiento o una sola bodega, sin otra unidad en la misma escritura. Cuando se venden junto con el departamento, su precio queda incluido en el del departamento.

## Preguntas frecuentes

### ¿Cuánto cuesta un estacionamiento en Santiago?

La mediana de la Región Metropolitana es {{rm:Z}} UF ({{from}}–{{to}}). Va de unas {{Z:renca}} UF en Renca a {{Z:lo-barnechea}} en Lo Barnechea.

### ¿Cuánto cuesta un estacionamiento en Ñuñoa o Providencia?

En Ñuñoa la mediana es {{Z:nunoa}} UF y en Providencia {{Z:providencia}} UF, según las compraventas del SII.

### ¿Cuánto vale una bodega en un edificio?

La mediana regional de una bodega vendida sola es {{rm:L}} UF; en Las Condes {{L:las-condes}} UF y en Santiago {{L:santiago}} UF.

### ¿Conviene comprar un estacionamiento para arrendar?

Depende del edificio y del barrio: el precio de entrada es bajo comparado con un departamento, pero la demanda cambia mucho según la cantidad de estacionamientos por unidad y la cercanía al Metro. Revisa ambas cosas en el mapa antes de comprar.
`,
  },
  en: {
    title: "How much does a parking space or storage unit cost in Santiago? Actual prices by comuna",
    description: "Median price of parking spaces and storage units sold in Greater Santiago according to SII, comuna by comuna, with the typical range and what to check before buying them with an apartment or on their own.",
    seoTitle: "Parking space and storage prices in Santiago",
    seoDescription: "A parking space sells for about 366 UF and a storage unit for 84 UF (SII median). Prices by comuna, spaces per apartment and what to check.",
    body: `
When you buy an apartment, the parking space and storage unit are usually sold separately, each with its own rol. They are also bought on their own, as an investment or by a neighbour in the building. How much do people actually pay for them? With the sales recorded by SII between {{from}} and {{to}}, it can be answered by comuna.

## Parking: about {{rm:Z}} UF in the region

In the Metropolitan Region, a parking space sold on its own went for a median of **{{rm:Z}} UF**, over {{rmn:Z}} sales. The middle half of prices is between about 300 and 440 UF.

{{chart:parking}}

- The most expensive are in [Lo Barnechea](/comunas/lo-barnechea) ({{Z:lo-barnechea}} UF), [Vitacura](/comunas/vitacura) ({{Z:vitacura}}) and [Las Condes](/comunas/las-condes) ({{Z:las-condes}}).
- In [Ñuñoa](/comunas/nunoa), the most active market with {{n:Z:nunoa}} sales, the median is {{Z:nunoa}} UF.
- In [Santiago](/comunas/santiago) ({{Z:santiago}} UF) and [Estación Central](/comunas/estacion-central) ({{Z:estacion-central}}) they are cheaper. There are few parking spaces per apartment there, but demand is lower too, because there is more Metro.

The gap between comunas is much smaller than for apartments: a parking space in Vitacura costs less than twice one in Renca, while an apartment m² costs more than three times as much.

![PROMETEO card for a parking space in Las Condes: about 13 m², fiscal appraisal of 142 UF and the comuna's median parking price](/blog/precio-estacionamiento-bodega/ficha-estacionamiento-en.webp 1000x1100 "Every parking space has its own rol. Looking it up on the map, the card compares its fiscal appraisal with what a parking space sells for in the comuna.")

## How many parking spaces per apartment?

The SII catastro lets you count parking rols against apartment rols. The region has about **{{st:park:Hd}} parking spaces per 100 apartments**, but the gap between comunas is huge:

- [Vitacura](/comunas/vitacura): {{st:park:Hd:vitacura}} per 100 apartments; [Las Condes](/comunas/las-condes): {{st:park:Hd:las-condes}}; [Providencia](/comunas/providencia): {{st:park:Hd:providencia}}.
- [Ñuñoa](/comunas/nunoa): {{st:park:Hd:nunoa}}; [Santiago](/comunas/santiago): {{st:park:Hd:santiago}}.
- [Estación Central](/comunas/estacion-central): {{st:park:Hd:estacion-central}}; [Independencia](/comunas/independencia): {{st:park:Hd:independencia}}.

Where there are few parking spaces per apartment, owning one means owning something scarce: buy it with the unit if you will need it, because later there may be none for sale in the same building.

## Storage units: about {{rm:L}} UF

A storage unit sold on its own went for a median of **{{rm:L}} UF** in the region ({{rmn:L}} sales).

{{chart:storage}}

The most expensive storage units are in [Lo Barnechea](/comunas/lo-barnechea) ({{L:lo-barnechea}} UF), [La Reina](/comunas/la-reina) ({{L:la-reina}}) and [Vitacura](/comunas/vitacura) ({{L:vitacura}}); the cheapest in [Cerrillos](/comunas/cerrillos) ({{L:cerrillos}}) and [San Joaquín](/comunas/san-joaquin) ({{L:san-joaquin}}). Size matters a lot here: a 2 m² and an 8 m² unit share a category, so the range within each comuna is wide.

## What to check before buying

1. **That it has its own rol.** A parking space with a rol can be sold, rented and mortgaged separately. One “assigned” as a common area for exclusive use cannot.
2. **That the rol matches the number.** The number painted in the basement does not always match the rol; ask for the building's plan.
3. **Appraisal and property tax.** Each rol has its own fiscal appraisal. Look it up on the [map](/) with the rol and comuna, and compare with the comuna median.
4. **Real dimensions.** Tandem spaces (one behind the other) or spaces next to pillars are worth less. Ask about the usable width.
5. **Renting it out.** Demand depends on how many parking spaces per apartment the building has and on the distance to the Metro.

{{cta}}

> Prices of sales recorded by SII of a single parking space or storage unit, with no other unit in the same deed. When sold together with the apartment, their price is included in the apartment's.

## Frequently asked questions

### How much does a parking space cost in Santiago?

The Metropolitan Region median is {{rm:Z}} UF ({{from}}–{{to}}). It ranges from about {{Z:renca}} UF in Renca to {{Z:lo-barnechea}} in Lo Barnechea.

### How much is a parking space in Ñuñoa or Providencia?

In Ñuñoa the median is {{Z:nunoa}} UF and in Providencia {{Z:providencia}} UF, according to SII sales.

### How much is a storage unit in a building worth?

The regional median for a storage unit sold on its own is {{rm:L}} UF; in Las Condes {{L:las-condes}} UF and in Santiago {{L:santiago}} UF.

### Is it worth buying a parking space to rent out?

It depends on the building and the neighbourhood: the entry price is low compared with an apartment, but demand varies a lot with the number of parking spaces per unit and the distance to the Metro. Check both on the map before buying.
`,
  },
};

export default post;

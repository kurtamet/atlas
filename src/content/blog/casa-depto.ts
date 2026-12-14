import type { Post } from "./types";

const post: Post = {
  slug: "casa-o-departamento-santiago",
  date: "2026-12-08",
  tags: ["casas", "departamentos", "precios"],
  es: {
    title: "¿Casa o departamento en Santiago? El precio por m² comparado comuna por comuna",
    description: "En la mayoría de las comunas el m² construido de casa cuesta mucho menos que el de departamento, pero no en todas. Comparación con compraventas reales del SII y qué explica las diferencias.",
    seoTitle: "¿Casa o departamento en Santiago? Precio m² por comuna",
    seoDescription: "En casi todas las comunas el m² de casa cuesta menos que el de departamento, pero no en todas. Comparación con compraventas reales del SII.",
    body: `
La pregunta aparece en casi toda búsqueda de vivienda: ¿casa o departamento? Más allá de gustos, patio o mantención, hay un dato duro que se puede comparar: cuánto se paga por cada metro cuadrado construido. Con las compraventas inscritas en el SII entre {{from}} y {{to}}, PROMETEO lo calculó para cada comuna.

## El panorama regional

- Departamento: mediana de **{{rm:Hd}} UF/m²** construido ({{rmn:Hd}} compraventas).
- Casa: mediana de **{{rm:Hc}} UF/m²** construido ({{rmn:Hc}} compraventas).

Es decir, por cada m² construido una casa cuesta en promedio casi la mitad. Pero la casa incluye terreno, suele ser más antigua y está en otras zonas de la comuna, así que la comparación cambia mucho de un lugar a otro.

## Comuna por comuna

{{table:house-apartment}}

## Dónde la casa sale relativamente cara

En [Quilicura](/comunas/quilicura) (casas {{Hc:quilicura}} frente a departamentos {{Hd:quilicura}} UF/m²) y [Maipú](/comunas/maipu) ({{Hc:maipu}} frente a {{Hd:maipu}}), la casa cuesta más por m² que el departamento. Son comunas de casas en condominios y villas relativamente nuevas, mientras que muchos departamentos son bloques antiguos o de vivienda social. En [Peñalolén](/comunas/penalolen) y [Vitacura](/comunas/vitacura) también pasa, por el peso del terreno y los condominios de la precordillera.

## Dónde la casa sale relativamente barata

En [San Joaquín](/comunas/san-joaquin) (casas {{Hc:san-joaquin}} frente a departamentos {{Hd:san-joaquin}} UF/m²), [Independencia](/comunas/independencia) ({{Hc:independencia}} frente a {{Hd:independencia}}) y [La Florida](/comunas/la-florida) ({{Hc:la-florida}} frente a {{Hd:la-florida}}) el m² de casa cuesta menos de la mitad que el de departamento. Ahí la mayoría de las ventas de departamentos son edificios nuevos, mientras que las casas son antiguas y necesitan inversión. Para quien está dispuesto a remodelar, puede ser una oportunidad; para un inversionista, también un indicio de terrenos con potencial de densificación.

## Cómo decidir con estos números

1. **Compara el precio total, no solo el m².** Una casa de 120 m² y un departamento de 60 m² pueden costar lo mismo con valores por m² muy distintos.
2. **Suma la remodelación.** En comunas donde la casa es mucho más barata por m², gran parte de la diferencia se va en arreglos.
3. **Revisa el terreno.** En casas, el riesgo de inundación o el suelo sísmico pesan más que en un edificio con fundaciones profundas. Mira [las comunas con menos riesgo natural](/rankings/comunas-menor-riesgo-natural-santiago).
4. **Piensa en la reventa.** Los departamentos tienen mercados más líquidos en las comunas centrales; las casas, en la periferia y el oriente. Ver [dónde se compra y se vende de verdad](/blog/invertir-departamento-santiago-2026).

El ranking completo de precios por comuna está en [precio del m² en Santiago 2026](/blog/precio-m2-santiago-2026).

{{cta}}

## Preguntas frecuentes

### ¿Es más barato comprar casa o departamento en Santiago?

Por m² construido, la casa suele ser más barata: la mediana regional es {{rm:Hc}} UF/m² frente a {{rm:Hd}} en departamentos. Pero en Quilicura y Maipú ocurre lo contrario.

### ¿En qué comuna la casa es mucho más barata que el departamento?

En San Joaquín, Independencia y La Florida, donde el m² de casa cuesta menos de la mitad que el de departamento, porque las ventas de departamentos son sobre todo edificios nuevos.

### ¿El precio por m² de una casa incluye el terreno?

Sí. Se calcula sobre la superficie construida registrada en el Catastro del SII, pero el precio pagado incluye el terreno.
`,
  },
  en: {
    title: "House or apartment in Santiago? Price per m² compared comuna by comuna",
    description: "In most comunas a built square metre of house costs much less than one of apartment, but not in all. A comparison with actual SII sales and what explains the gaps.",
    seoTitle: "House or apartment in Santiago? Price per m² by comuna",
    seoDescription: "In almost every comuna a house m² costs less than an apartment m², but not in all. Compared with actual SII sales.",
    body: `
The question comes up in almost every home search: house or apartment? Beyond taste, garden or upkeep, there is one hard number to compare: what is paid per built square metre. With sales recorded by SII between {{from}} and {{to}}, PROMETEO computed it for each comuna.

## The regional picture

- Apartment: median of **{{rm:Hd}} UF per built m²** ({{rmn:Hd}} sales).
- House: median of **{{rm:Hc}} UF per built m²** ({{rmn:Hc}} sales).

So per built square metre a house costs on average almost half. But a house includes land, tends to be older and sits in different parts of the comuna, so the comparison changes a lot from place to place.

## Comuna by comuna

{{table:house-apartment}}

## Where houses are relatively expensive

In [Quilicura](/comunas/quilicura) (houses {{Hc:quilicura}} vs apartments {{Hd:quilicura}} UF/m²) and [Maipú](/comunas/maipu) ({{Hc:maipu}} vs {{Hd:maipu}}), a house costs more per m² than an apartment. These are comunas of relatively new houses in gated estates, while many apartments are older or social-housing blocks. [Peñalolén](/comunas/penalolen) and [Vitacura](/comunas/vitacura) show the same, because of land value and foothill estates.

## Where houses are relatively cheap

In [San Joaquín](/comunas/san-joaquin) (houses {{Hc:san-joaquin}} vs apartments {{Hd:san-joaquin}} UF/m²), [Independencia](/comunas/independencia) ({{Hc:independencia}} vs {{Hd:independencia}}) and [La Florida](/comunas/la-florida) ({{Hc:la-florida}} vs {{Hd:la-florida}}), a house square metre costs less than half of an apartment one. There most apartment sales are new buildings, while houses are old and need work. For someone ready to renovate it can be an opportunity; for an investor, also a hint of land with densification potential.

## How to decide with these numbers

1. **Compare the total price, not just per m².** A 120 m² house and a 60 m² apartment can cost the same with very different per-m² values.
2. **Add the renovation.** Where houses are much cheaper per m², much of the gap goes into repairs.
3. **Check the land.** For houses, flood risk or seismic soil weigh more than for a building with deep foundations. See [the comunas with the least natural hazard](/rankings/comunas-menor-riesgo-natural-santiago).
4. **Think about resale.** Apartments have more liquid markets in central comunas; houses, in the periphery and the east. See [where properties actually change hands](/blog/invertir-departamento-santiago-2026).

The full price ranking by comuna is in [price per m² in Santiago 2026](/blog/precio-m2-santiago-2026).

{{cta}}

## Frequently asked questions

### Is it cheaper to buy a house or an apartment in Santiago?

Per built m², a house is usually cheaper: the regional median is {{rm:Hc}} UF/m² against {{rm:Hd}} for apartments. But in Quilicura and Maipú it is the other way round.

### In which comuna is a house much cheaper than an apartment?

In San Joaquín, Independencia and La Florida, where a house square metre costs less than half of an apartment one, because apartment sales are mostly new buildings.

### Does a house's price per m² include the land?

Yes. It is computed over the built area in the SII property register, but the price paid includes the land.
`,
  },
};

export default post;

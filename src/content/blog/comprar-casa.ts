import type { Post } from "./types";

const post: Post = {
  slug: "donde-comprar-casa-santiago",
  date: "2026-12-21",
  tags: ["casas", "precios", "SII"],
  es: {
    title: "¿Dónde comprar casa en Santiago 2026? Precio, oferta y antigüedad por comuna",
    seoTitle: "Dónde comprar casa en Santiago 2026: por comuna",
    description: "Maipú, La Florida y Quilicura concentran el mercado de casas del Gran Santiago. Precio real por m² según el SII, cuántas se venden, de qué año son y qué revisar en cada comuna.",
    seoDescription: "Maipú, La Florida y Quilicura concentran la venta de casas. Precio real por m² (SII), volumen, año de construcción y qué revisar por comuna.",
    body: `
Mientras los departamentos se concentran en el centro y el oriente, el mercado de casas de Santiago está en otra parte. Entre {{from}} y {{to}} se inscribieron {{rmn:Hc}} compraventas de casas en la Región Metropolitana, a una mediana de **{{rm:Hc}} UF por m² construido**, con el terreno incluido en el precio. Esta guía muestra dónde se compran, a qué precio y qué tipo de casa vas a encontrar.

## Precio de las casas por comuna

{{chart:houses}}

## Dónde se compran más casas

{{table:houses-market}}

## Tres mercados distintos

### Casas de los 90 y 2000: Maipú, Quilicura, Pudahuel, Peñalolén

[Maipú](/comunas/maipu) es por lejos el mayor mercado de casas de la ciudad: {{n:Hc:maipu}} compraventas, a {{Hc:maipu}} UF/m². Con [Quilicura](/comunas/quilicura) ({{Hc:quilicura}} UF/m²), [Pudahuel](/comunas/pudahuel) y [Peñalolén](/comunas/penalolen) forman el cinturón de villas y condominios construidos desde los 90: año típico {{st:yr:Hc:maipu}} en Maipú y {{st:yr:Hc:quilicura}} en Quilicura. Son casas relativamente nuevas, con estacionamiento y patio, a precio medio. Revisa los riesgos: Quilicura tiene {{RS07:quilicura}}% de residentes en zona de inundación y casi toda su población sobre suelo de mala respuesta sísmica.

### El oriente: Las Condes, Lo Barnechea, Vitacura, La Reina

[Las Condes](/comunas/las-condes) ({{n:Hc:las-condes}} ventas, {{Hc:las-condes}} UF/m²) y [Lo Barnechea](/comunas/lo-barnechea) ({{Hc:lo-barnechea}}) son el mercado alto, con [Vitacura](/comunas/vitacura) sobre {{Hc:vitacura}} UF/m². En Vitacura y Las Condes la casa vale igual o más por m² que el departamento de la misma comuna, porque el terreno pesa mucho. En las laderas de La Reina y Peñalolén conviene revisar la [falla San Ramón](/blog/falla-san-ramon-comprar-propiedad) y las zonas de remoción en masa.

### Casas antiguas y baratas: el pericentro

En [San Joaquín](/comunas/san-joaquin), [Independencia](/comunas/independencia), [Recoleta](/comunas/recoleta) o [Pedro Aguirre Cerda](/comunas/pedro-aguirre-cerda), más de la mitad de las casas son anteriores a 1980 ({{st:old:Hc:san-joaquin}}% en San Joaquín) y el m² cuesta alrededor de 20 UF. Son terrenos bien ubicados, cerca del Metro, pero casi siempre hay que remodelar. Para un inversionista, también pueden ser lotes con potencial de densificación. Comparamos casa y departamento comuna por comuna en [¿casa o departamento en Santiago?](/blog/casa-o-departamento-santiago).

## Qué revisar al comprar una casa

1. **Regularización.** Las ampliaciones sin permiso son muy comunes en casas. Pide el certificado de recepción final y compara los m² construidos del catastro del SII con los reales. Ver [cómo buscar el rol y el avalúo de una propiedad](/blog/rol-avaluo-sii-buscar-propiedad).
2. **Año y materialidad.** Una casa de antes de 1980 puede tener instalaciones eléctricas y sanitarias por renovar. Ver [nuevo o usado](/blog/antiguedad-departamentos-comunas-santiago).
3. **El terreno.** En una casa, la zona de inundación o el suelo sísmico afectan directamente a la construcción. Revisa la dirección en el mapa de PROMETEO.
4. **Liquidez.** En comunas con pocas ventas de casas, vender después puede tomar más tiempo.

{{cta}}

## Preguntas frecuentes

### ¿En qué comuna de Santiago se venden más casas?

En Maipú, con {{n:Hc:maipu}} compraventas de casas entre {{from}} y {{to}}, seguida de La Florida ({{n:Hc:la-florida}}) y Quilicura ({{n:Hc:quilicura}}).

### ¿Cuánto cuesta el m² de una casa en Santiago?

La mediana de la Región Metropolitana es {{rm:Hc}} UF por m² construido, con el terreno incluido. Va desde unas 18 UF/m² en San Ramón o Lo Espejo hasta más de {{Hc:vitacura}} UF/m² en Vitacura.

### ¿Dónde hay casas nuevas a precio medio?

En Maipú ({{Hc:maipu}} UF/m², año típico {{st:yr:Hc:maipu}}) y Quilicura ({{Hc:quilicura}} UF/m², año típico {{st:yr:Hc:quilicura}}), donde predominan villas y condominios de los 90 y 2000.
`,
  },
  en: {
    title: "Where to buy a house in Santiago in 2026? Price, supply and age by comuna",
    seoTitle: "Where to buy a house in Santiago in 2026",
    description: "Maipú, La Florida and Quilicura make up most of Greater Santiago's house market. Actual price per m² from SII, how many sell, how old they are and what to check in each comuna.",
    seoDescription: "Maipú, La Florida and Quilicura lead house sales. Actual price per m² (SII), volume, year built and what to check by comuna.",
    body: `
While apartments cluster downtown and in the east, Santiago's house market is elsewhere. Between {{from}} and {{to}}, {{rmn:Hc}} house sales were recorded in the Metropolitan Region, at a median of **{{rm:Hc}} UF per built m²**, with the land included in the price. This guide shows where houses are bought, at what price and what kind of house you will find.

## House prices by comuna

{{chart:houses}}

## Where most houses are bought

{{table:houses-market}}

## Three different markets

### 1990s–2000s houses: Maipú, Quilicura, Pudahuel, Peñalolén

[Maipú](/comunas/maipu) is by far the city's largest house market: {{n:Hc:maipu}} sales at {{Hc:maipu}} UF/m². With [Quilicura](/comunas/quilicura) ({{Hc:quilicura}} UF/m²), [Pudahuel](/comunas/pudahuel) and [Peñalolén](/comunas/penalolen) it forms the belt of estates and gated communities built since the 1990s: typical year {{st:yr:Hc:maipu}} in Maipú and {{st:yr:Hc:quilicura}} in Quilicura. These are fairly new houses with parking and a garden at a middle price. Check the hazards: Quilicura has {{RS07:quilicura}}% of residents in flood zones and almost all its population on poor seismic soil.

### The east: Las Condes, Lo Barnechea, Vitacura, La Reina

[Las Condes](/comunas/las-condes) ({{n:Hc:las-condes}} sales, {{Hc:las-condes}} UF/m²) and [Lo Barnechea](/comunas/lo-barnechea) ({{Hc:lo-barnechea}}) are the top market, with [Vitacura](/comunas/vitacura) above {{Hc:vitacura}} UF/m². In Vitacura and Las Condes a house is worth as much or more per m² than an apartment in the same comuna, because land weighs heavily. On the slopes of La Reina and Peñalolén, check the [San Ramón fault](/blog/falla-san-ramon-comprar-propiedad) and landslide zones.

### Old, cheap houses: the inner ring

In [San Joaquín](/comunas/san-joaquin), [Independencia](/comunas/independencia), [Recoleta](/comunas/recoleta) or [Pedro Aguirre Cerda](/comunas/pedro-aguirre-cerda), more than half of houses predate 1980 ({{st:old:Hc:san-joaquin}}% in San Joaquín) and a square metre costs around 20 UF. These are well-located plots near the Metro, but they almost always need renovation. For investors they can also be plots with densification potential. We compare houses and apartments comuna by comuna in [house or apartment in Santiago?](/blog/casa-o-departamento-santiago).

## What to check when buying a house

1. **Permits.** Unpermitted extensions are very common. Ask for the final occupancy certificate (recepción final) and compare the built m² in the SII register with reality. See [how to find a property's rol and appraisal](/blog/rol-avaluo-sii-buscar-propiedad).
2. **Age and materials.** A pre-1980 house may need new wiring and plumbing. See [new or used](/blog/antiguedad-departamentos-comunas-santiago).
3. **The land.** For a house, a flood zone or poor seismic soil affects the building directly. Check the address on the PROMETEO map.
4. **Liquidity.** In comunas with few house sales, selling later can take longer.

{{cta}}

## Frequently asked questions

### Which Santiago comuna sells the most houses?

Maipú, with {{n:Hc:maipu}} house sales between {{from}} and {{to}}, followed by La Florida ({{n:Hc:la-florida}}) and Quilicura ({{n:Hc:quilicura}}).

### What does a house cost per m² in Santiago?

The Metropolitan Region median is {{rm:Hc}} UF per built m², land included. It ranges from about 18 UF/m² in San Ramón or Lo Espejo to over {{Hc:vitacura}} UF/m² in Vitacura.

### Where are newer houses at a middle price?

In Maipú ({{Hc:maipu}} UF/m², typical year {{st:yr:Hc:maipu}}) and Quilicura ({{Hc:quilicura}} UF/m², typical year {{st:yr:Hc:quilicura}}), dominated by 1990s and 2000s estates and gated communities.
`,
  },
};

export default post;

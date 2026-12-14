import type { Post } from "./types";

const post: Post = {
  slug: "antiguedad-departamentos-comunas-santiago",
  date: "2026-12-10",
  tags: ["antigüedad", "departamentos", "SII"],
  es: {
    title: "¿Departamento nuevo o usado? Dónde están los edificios nuevos y los antiguos en Santiago",
    description: "Año de construcción de casi 900 mil departamentos del catastro del SII: en qué comunas de Santiago predominan los edificios construidos desde 2015, dónde el parque es antiguo y qué revisar en cada caso.",
    seoTitle: "¿Departamento nuevo o usado? Antigüedad por comuna",
    seoDescription: "Año de construcción de 900 mil departamentos (SII): dónde predominan los edificios desde 2015, dónde el parque es antiguo y qué revisar en cada caso.",
    body: `
Comprar nuevo o usado es una de las dudas más frecuentes. La respuesta depende mucho de la comuna, porque la oferta no es igual en toda la ciudad: en algunas comunas casi todo lo que hay son torres de la última década y en otras el parque tiene cuarenta años. El catastro del SII registra el año de construcción de cada rol habitacional, así que se puede medir comuna por comuna.

## La foto general

- En las 32 comunas del Gran Santiago hay {{st:units:Hd}} departamentos en el catastro. El año de construcción mediano es **{{st:yr:Hd}}**.
- El **{{st:new:Hd}}%** se construyó desde 2015 y solo el {{st:old:Hd}}% antes de 1980.
- Las casas son mucho más antiguas: año mediano {{st:yr:Hc}}, y el {{st:old:Hc}}% es anterior a 1980.

{{chart:stock-new}}

{{table:stock-age}}

## Tres tipos de comuna

### Donde casi todo es nuevo

[Estación Central](/comunas/estacion-central) ({{st:new:Hd:estacion-central}}% construido desde 2015), [La Cisterna](/comunas/la-cisterna) ({{st:new:Hd:la-cisterna}}%), [Cerrillos](/comunas/cerrillos) ({{st:new:Hd:cerrillos}}%), [Independencia](/comunas/independencia) ({{st:new:Hd:independencia}}%), [La Florida](/comunas/la-florida) ({{st:new:Hd:la-florida}}%) y [San Miguel](/comunas/san-miguel) ({{st:new:Hd:san-miguel}}%) vivieron la ola de edificios en altura junto al Metro. Aquí "usado" suele significar un departamento de cinco a diez años. La pregunta clave no es la antigüedad sino la competencia: muchas unidades parecidas en venta y en arriendo a la vez.

### Oriente consolidado

En [Providencia](/comunas/providencia) el año mediano es {{st:yr:Hd:providencia}} y solo el {{st:new:Hd:providencia}}% es posterior a 2015; en [Las Condes](/comunas/las-condes), {{st:yr:Hd:las-condes}} y {{st:new:Hd:las-condes}}%. Son mercados caros con edificios de los años 80 a 2000, a menudo con plantas más grandes. Un departamento usado bien mantenido aquí puede tener mejor ubicación que uno nuevo en la periferia por un precio por m² parecido.

### Parque antiguo

[Pedro Aguirre Cerda](/comunas/pedro-aguirre-cerda) (año mediano {{st:yr:Hd:pedro-aguirre-cerda}}, {{st:old:Hd:pedro-aguirre-cerda}}% antes de 1980), [San Ramón](/comunas/san-ramon), [Lo Prado](/comunas/lo-prado), [Lo Espejo](/comunas/lo-espejo) y [Conchalí](/comunas/conchali) tienen una proporción alta de bloques construidos antes de 1980, muchos de vivienda social. Son los departamentos más baratos de la ciudad; conviene revisar el estado del edificio y los gastos de mantención antes de comprar.

## Qué revisar según la antigüedad

1. **Normativa sísmica.** Tras el terremoto de 2010 se actualizaron las normas de diseño sísmico de edificios. Un edificio anterior no es inseguro por definición, pero vale la pena preguntar por su comportamiento en 2010 y por reparaciones estructurales.
2. **Suelo.** La antigüedad importa menos que el terreno: revisa en el mapa si el edificio está sobre suelo de mala respuesta sísmica o en zona de inundación ([explicamos las capas aquí](/blog/riesgo-inundacion-remocion-santiago)).
3. **Gastos comunes y fondo de reserva.** En edificios antiguos pesan los ascensores, la impermeabilización y las instalaciones. En los nuevos, los primeros años pueden traer reparaciones de postventa.
4. **Precio por m².** Compara el valor pedido con el rango de compraventas de la comuna. En comunas con mucho stock nuevo, la reventa compite con proyectos en blanco.
5. **El rol dice el año.** Escribe el rol en el buscador de PROMETEO: la ficha muestra el año de construcción y la superficie registrados por el SII, para comparar con lo que dice el aviso.

{{cta}}

> El año del catastro corresponde a la construcción registrada en el SII para cada rol. Si un edificio tuvo ampliaciones, el registro puede combinar varias etapas.

## Preguntas frecuentes

### ¿En qué comunas de Santiago hay más departamentos nuevos?

En Estación Central ({{st:new:Hd:estacion-central}}% de los departamentos construidos desde 2015), La Cisterna ({{st:new:Hd:la-cisterna}}%) y Cerrillos ({{st:new:Hd:cerrillos}}%), según el catastro del SII 2026-2.

### ¿Conviene comprar un departamento usado en Santiago?

Puede convenir cuando el usado está en una mejor ubicación por un precio por m² parecido al de un nuevo en la periferia. Revisa el año de construcción, el estado del edificio, el fondo de reserva y el suelo antes de decidir.

### ¿Qué antigüedad tienen los departamentos en Providencia?

El año de construcción mediano de los departamentos de Providencia es {{st:yr:Hd:providencia}}; solo el {{st:new:Hd:providencia}}% se construyó desde 2015.

### ¿Cómo sé el año de construcción de un departamento?

Aparece en el certificado de avalúo fiscal del SII y en la ficha del rol en el mapa de PROMETEO, que muestra el año de construcción, la superficie y el avalúo.
`,
  },
  en: {
    title: "New or resale apartment? Where Santiago's new and old buildings are",
    description: "Year built of almost 900,000 apartments in the SII catastro: which Santiago comunas are dominated by buildings from 2015 on, where the stock is old, and what to check in each case.",
    seoTitle: "New or resale apartment? Building age by comuna",
    seoDescription: "Year built of 900,000 apartments (SII): where buildings from 2015 on dominate, where the stock is old, and what to check in each case.",
    body: `
New or resale is one of the most common questions. The answer depends a lot on the comuna, because supply differs across the city: in some comunas almost everything is towers from the last decade, in others the stock is forty years old. The SII catastro records the year built of every residential rol, so it can be measured comuna by comuna.

## The overall picture

- The 32 comunas of Greater Santiago have {{st:units:Hd}} apartments in the catastro. The median year built is **{{st:yr:Hd}}**.
- **{{st:new:Hd}}%** were built in 2015 or later and only {{st:old:Hd}}% before 1980.
- Houses are much older: median year {{st:yr:Hc}}, and {{st:old:Hc}}% predate 1980.

{{chart:stock-new}}

{{table:stock-age}}

## Three kinds of comuna

### Almost everything is new

[Estación Central](/comunas/estacion-central) ({{st:new:Hd:estacion-central}}% built since 2015), [La Cisterna](/comunas/la-cisterna) ({{st:new:Hd:la-cisterna}}%), [Cerrillos](/comunas/cerrillos) ({{st:new:Hd:cerrillos}}%), [Independencia](/comunas/independencia) ({{st:new:Hd:independencia}}%), [La Florida](/comunas/la-florida) ({{st:new:Hd:la-florida}}%) and [San Miguel](/comunas/san-miguel) ({{st:new:Hd:san-miguel}}%) went through the high-rise wave along the Metro. Here "resale" usually means a five-to-ten-year-old apartment. The key question is not age but competition: many similar units for sale and for rent at the same time.

### The established east

In [Providencia](/comunas/providencia) the median year is {{st:yr:Hd:providencia}} and only {{st:new:Hd:providencia}}% is from 2015 on; in [Las Condes](/comunas/las-condes), {{st:yr:Hd:las-condes}} and {{st:new:Hd:las-condes}}%. These are expensive markets with buildings from the 1980s to 2000s, often with larger floor plans. A well-kept resale apartment here can have a better location than a new one on the periphery at a similar price per m².

### Old stock

[Pedro Aguirre Cerda](/comunas/pedro-aguirre-cerda) (median year {{st:yr:Hd:pedro-aguirre-cerda}}, {{st:old:Hd:pedro-aguirre-cerda}}% before 1980), [San Ramón](/comunas/san-ramon), [Lo Prado](/comunas/lo-prado), [Lo Espejo](/comunas/lo-espejo) and [Conchalí](/comunas/conchali) have a high share of blocks built before 1980, many of them social housing. They are the cheapest apartments in the city; check the building's condition and maintenance costs before buying.

## What to check depending on age

1. **Seismic code.** After the 2010 earthquake the seismic design standards for buildings were updated. An older building is not unsafe by definition, but ask how it performed in 2010 and about structural repairs.
2. **Ground.** Age matters less than the ground: check on the map whether the building sits on poor seismic soil or in a flood zone ([we explain the layers here](/blog/riesgo-inundacion-remocion-santiago)).
3. **Common charges and reserve fund.** In older buildings, lifts, waterproofing and services weigh in. In new ones, the first years can bring post-sale repairs.
4. **Price per m².** Compare the asking price with the comuna's sales range. In comunas with a lot of new stock, resales compete with off-plan projects.
5. **The rol tells the year.** Type the rol into the PROMETEO search: the card shows year built and area as recorded by SII, to compare with the listing.

{{cta}}

> The catastro year is the construction recorded by SII for each rol. If a building was extended, the record may combine several stages.

## Frequently asked questions

### Which Santiago comunas have the most new apartments?

Estación Central ({{st:new:Hd:estacion-central}}% of apartments built since 2015), La Cisterna ({{st:new:Hd:la-cisterna}}%) and Cerrillos ({{st:new:Hd:cerrillos}}%), according to the SII 2026-2 catastro.

### Is it worth buying a resale apartment in Santiago?

It can be when the resale unit has a better location at a price per m² similar to a new one on the periphery. Check year built, building condition, reserve fund and ground before deciding.

### How old are apartments in Providencia?

The median year built of apartments in Providencia is {{st:yr:Hd:providencia}}; only {{st:new:Hd:providencia}}% were built in 2015 or later.

### How do I find out when an apartment was built?

It appears on the SII fiscal appraisal certificate and on the rol card in the PROMETEO map, which shows year built, area and appraisal.
`,
  },
};

export default post;

import type { Ranking } from "./types";

const r: Ranking = {
  slug: "comunas-menor-riesgo-natural-santiago",
  updated: "2026-12-08",
  es: {
    title: "Comunas con menos riesgo natural de Santiago: inundación, remoción en masa y suelo sísmico",
    short: "Menos riesgo natural",
    description: "Las 32 comunas del Gran Santiago ordenadas de menor a mayor proporción de residentes en zonas oficiales de inundación, remoción en masa y suelo de muy mala respuesta sísmica (MINVU, Censo 2024).",
    seoTitle: "Comunas con menos riesgo natural en Santiago",
    seoDescription: "Inundación, remoción en masa y suelo sísmico: % de residentes expuestos en las 32 comunas (MINVU, Censo 2024), de menor a mayor riesgo.",
    body: `
Ninguna comuna de Santiago está libre de sismos, pero algunas tienen mucha más población sobre zonas de amenaza reconocidas por el Estado. PROMETEO cruzó las áreas de riesgo del MINVU (Plan Regulador Metropolitano y estudios de amenaza) con la población del Censo 2024, manzana por manzana. Esta tabla las ordena de menor a mayor exposición.

## Ranking de comunas por exposición a amenazas naturales

{{table:safe-ground}}

## Lo que muestran los datos

- Las comunas con menos residentes en zonas de amenaza son [La Granja](/comunas/la-granja), [Independencia](/comunas/independencia) y [Providencia](/comunas/providencia): en cada una, menos del 5% de la población vive en alguna de las tres zonas.
- [Santiago](/comunas/santiago) ({{RS07:santiago}}% en zona de inundación) y [San Miguel](/comunas/san-miguel) ({{RS07:san-miguel}}%) también quedan entre las más seguras, sin remoción en masa ni suelo sísmico muy malo.
- El riesgo del oriente es la remoción en masa: [La Reina](/comunas/la-reina) ({{RS09:la-reina}}%) y [Peñalolén](/comunas/penalolen) ({{RS09:penalolen}}%), por quebradas y laderas de la precordillera.
- Al otro extremo, [Quilicura](/comunas/quilicura), [Cerro Navia](/comunas/cerro-navia), [Renca](/comunas/renca) y [Quinta Normal](/comunas/quinta-normal) tienen más del 90% de sus residentes sobre suelo de muy mala respuesta sísmica.

## Qué significa estar en una zona de amenaza

Las zonas del PRMS son de planificación: no son una probabilidad anual de desastre. Un edificio moderno en suelo sísmico malo puede estar muy bien diseñado, y muchas zonas de inundación tienen obras de mitigación. Pero son una señal para revisar el certificado de informaciones previas, el diseño estructural y el seguro. Lo explicamos comuna por comuna en [riesgo de inundación, remoción en masa y suelo sísmico en Santiago](/blog/riesgo-inundacion-remocion-santiago).

{{cta}}

## Preguntas frecuentes

### ¿Cuál es la comuna de Santiago con menos riesgo natural?

La Granja, Independencia y Providencia tienen menos del 5% de sus residentes en zonas de inundación, remoción en masa o suelo de muy mala respuesta sísmica, según el MINVU y el Censo 2024.

### ¿Qué comunas tienen peor suelo para terremotos?

Quilicura y Cerro Navia ({{RS05:quilicura}}% de residentes), Quinta Normal ({{RS05:quinta-normal}}%), Renca ({{RS05:renca}}%) y Conchalí ({{RS05:conchali}}%), sobre suelos finos o saturados del norte y poniente de la cuenca.

### ¿Cómo sé si una dirección está en zona de riesgo?

Búscala en el mapa de PROMETEO: las capas de inundación, remoción en masa y suelo sísmico se ven por zona y edificio. Para el detalle legal, pide el certificado de informaciones previas en la Dirección de Obras de la municipalidad.
`,
  },
  en: {
    title: "Santiago comunas with the least natural hazard: flooding, landslides and seismic soil",
    short: "Least natural hazard",
    description: "All 32 Greater Santiago comunas sorted from the lowest to the highest share of residents in official flood, landslide and very poor seismic soil zones (MINVU, 2024 Census).",
    seoTitle: "Santiago comunas with the least natural hazard",
    seoDescription: "Flooding, landslides and seismic soil: share of residents exposed in all 32 comunas (MINVU, 2024 Census), from least to most hazard.",
    body: `
No Santiago comuna is free of earthquakes, but some have far more people living on state-recognised hazard zones. PROMETEO crossed MINVU hazard areas (Metropolitan Zoning Plan and hazard studies) with 2024 Census population, block by block. This table sorts them from least to most exposed.

## Comunas ranked by exposure to natural hazards

{{table:safe-ground}}

## What the data shows

- The comunas with the fewest residents in hazard zones are [La Granja](/comunas/la-granja), [Independencia](/comunas/independencia) and [Providencia](/comunas/providencia): in each, under 5% of people live in any of the three zones.
- [Santiago](/comunas/santiago) ({{RS07:santiago}}% in a flood zone) and [San Miguel](/comunas/san-miguel) ({{RS07:san-miguel}}%) are also among the safest, with no landslide or very poor seismic soil zones.
- The eastern risk is landslides: [La Reina](/comunas/la-reina) ({{RS09:la-reina}}%) and [Peñalolén](/comunas/penalolen) ({{RS09:penalolen}}%), because of ravines and foothill slopes.
- At the other end, [Quilicura](/comunas/quilicura), [Cerro Navia](/comunas/cerro-navia), [Renca](/comunas/renca) and [Quinta Normal](/comunas/quinta-normal) have over 90% of residents on very poor seismic soil.

## What being in a hazard zone means

Zoning-plan hazard areas are for planning: they are not an annual probability of disaster. A modern building on poor seismic soil can be very well designed, and many flood zones have mitigation works. But they are a signal to check the zoning certificate (certificado de informaciones previas), structural design and insurance. We go comuna by comuna in [flood, landslide and seismic soil risk in Santiago](/blog/riesgo-inundacion-remocion-santiago).

{{cta}}

## Frequently asked questions

### Which Santiago comuna has the least natural hazard?

La Granja, Independencia and Providencia have under 5% of residents in flood, landslide or very poor seismic soil zones, according to MINVU and the 2024 Census.

### Which comunas have the worst soil for earthquakes?

Quilicura and Cerro Navia ({{RS05:quilicura}}% of residents), Quinta Normal ({{RS05:quinta-normal}}%), Renca ({{RS05:renca}}%) and Conchalí ({{RS05:conchali}}%), on fine or saturated soils in the north and west of the basin.

### How do I know if an address is in a hazard zone?

Search it on the PROMETEO map: flood, landslide and seismic soil layers show by zone and building. For the legal detail, request the zoning certificate (certificado de informaciones previas) from the municipal works department.
`,
  },
};

export default r;

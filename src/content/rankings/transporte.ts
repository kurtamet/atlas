import type { Ranking } from "./types";

const r: Ranking = {
  slug: "comunas-mejor-transporte-santiago",
  updated: "2026-12-08",
  es: {
    title: "Comunas con mejor transporte público de Santiago: buses, metro y servicios a pie",
    short: "Mejor transporte público",
    description: "Ranking de las 32 comunas del Gran Santiago por salidas de buses y metro en hora punta cerca de cada edificio (DTPM) y por servicios cotidianos a pie, con el precio del m².",
    seoTitle: "Comunas con mejor transporte público de Santiago",
    seoDescription: "Buses y metro en hora punta cerca de cada edificio (DTPM) y servicios a pie en las 32 comunas, con el precio del m². ¿Dónde se vive sin auto?",
    body: `
Vivir cerca de buen transporte ahorra tiempo todos los días y sostiene el valor de una propiedad. PROMETEO midió, para cada edificio del Gran Santiago, cuántas salidas de buses y metro hay en hora punta (7 a 9 h) a menos de 500 metros, y cuántos servicios cotidianos hay a pocos minutos caminando. Luego promedió por comuna.

## Ranking de comunas por transporte público

{{table:transit}}

## Lo que muestran los datos

- [Santiago](/comunas/santiago) lidera con {{IN04:santiago}} salidas por hora cerca de cada edificio en promedio: Metro, Alameda y casi todos los recorridos que cruzan la ciudad.
- Sorpresa: varias comunas del sur y poniente, como [Lo Espejo](/comunas/lo-espejo) ({{IN04:lo-espejo}}), [Lo Prado](/comunas/lo-prado) ({{IN04:lo-prado}}) y [Cerro Navia](/comunas/cerro-navia) ({{IN04:cerro-navia}}), tienen más buses en hora punta que Providencia o Las Condes. Los corredores troncales pasan por ahí.
- En servicios a pie el orden cambia: [Providencia](/comunas/providencia) ({{IN01:providencia}}/100), Santiago ({{IN01:santiago}}) y [Ñuñoa](/comunas/nunoa) ({{IN01:nunoa}}) son las más caminables.
- [Lo Barnechea](/comunas/lo-barnechea) tiene el menor transporte ({{IN04:lo-barnechea}} salidas/h) y el menor índice de servicios a pie ({{IN01:lo-barnechea}}/100): ahí casi todo se hace en auto.

## Cómo usar este ranking

Las salidas por hora miden frecuencia, no destino: un corredor de buses hacia el centro no equivale a una estación de Metro con combinaciones. Para decidir, combina transporte con servicios a pie y revisa la dirección exacta en el mapa. Analizamos la relación con el precio en [transporte y precio del departamento](/blog/transporte-precio-departamento-santiago).

{{cta}}

## Preguntas frecuentes

### ¿Qué comuna de Santiago tiene mejor transporte público?

Santiago, con {{IN04:santiago}} salidas de buses y metro por hora en hora punta a menos de 500 m de cada edificio, en promedio. Le siguen Lo Espejo ({{IN04:lo-espejo}}) y Lo Prado ({{IN04:lo-prado}}).

### ¿Cuál es la comuna más caminable?

Providencia, con un índice de servicios a pie de {{IN01:providencia}}/100, seguida de Santiago ({{IN01:santiago}}) y Ñuñoa ({{IN01:nunoa}}).

### ¿De dónde salen los datos de transporte?

Del GTFS de DTPM (Red Metropolitana de Movilidad y Metro), con todas las salidas programadas de un día hábil. Los servicios a pie vienen de Overture Maps.
`,
  },
  en: {
    title: "Santiago comunas with the best public transport: buses, metro and walkable services",
    short: "Best public transport",
    description: "All 32 Greater Santiago comunas ranked by peak-hour bus and metro departures near each building (DTPM) and by daily services within walking distance, next to the price per m².",
    seoTitle: "Santiago comunas with the best public transport",
    seoDescription: "Peak-hour buses and metro near each building (DTPM) and walkable services in all 32 comunas, with price per m². Where can you live without a car?",
    body: `
Living near good transit saves time every day and supports property value. For every building in Greater Santiago, PROMETEO counted the peak-hour (7 to 9 am) bus and metro departures within 500 metres, and the daily services a few minutes' walk away. Then it averaged by comuna.

## Comunas ranked by public transport

{{table:transit}}

## What the data shows

- [Santiago](/comunas/santiago) leads with {{IN04:santiago}} departures per hour near the average building: the Metro, the Alameda and nearly every cross-city route.
- Surprise: several southern and western comunas, such as [Lo Espejo](/comunas/lo-espejo) ({{IN04:lo-espejo}}), [Lo Prado](/comunas/lo-prado) ({{IN04:lo-prado}}) and [Cerro Navia](/comunas/cerro-navia) ({{IN04:cerro-navia}}), have more peak-hour buses than Providencia or Las Condes. Trunk bus corridors run through them.
- For walkable services the order changes: [Providencia](/comunas/providencia) ({{IN01:providencia}}/100), Santiago ({{IN01:santiago}}) and [Ñuñoa](/comunas/nunoa) ({{IN01:nunoa}}) are the most walkable.
- [Lo Barnechea](/comunas/lo-barnechea) has the least transit ({{IN04:lo-barnechea}} departures/h) and the lowest walkable services score ({{IN01:lo-barnechea}}/100): almost everything is done by car.

## How to use this ranking

Departures per hour measure frequency, not destination: a bus corridor to downtown is not the same as a Metro station with transfers. Combine transit with walkable services and check the exact address on the map. We look at the link with price in [transit and apartment prices](/blog/transporte-precio-departamento-santiago).

{{cta}}

## Frequently asked questions

### Which Santiago comuna has the best public transport?

Santiago, with {{IN04:santiago}} bus and metro departures per peak hour within 500 m of the average building. It is followed by Lo Espejo ({{IN04:lo-espejo}}) and Lo Prado ({{IN04:lo-prado}}).

### What is the most walkable comuna?

Providencia, with a walkable services score of {{IN01:providencia}}/100, followed by Santiago ({{IN01:santiago}}) and Ñuñoa ({{IN01:nunoa}}).

### Where does the transit data come from?

From the DTPM GTFS feed (Red Metropolitana de Movilidad and Metro), with every scheduled departure on a weekday. Walkable services come from Overture Maps.
`,
  },
};

export default r;

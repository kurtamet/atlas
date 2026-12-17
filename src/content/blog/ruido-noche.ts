import type { Post } from "./types";

const post: Post = {
  slug: "ruido-nocturno-comunas-santiago",
  date: "2026-12-17",
  tags: ["ruido", "entorno", "calidad de vida"],
  es: {
    title: "Ruido de noche en Santiago: qué comunas duermen más tranquilas según el Mapa de Ruido del MMA",
    seoTitle: "Ruido nocturno por comuna en Santiago (MMA 2023)",
    description: "En Cerrillos casi un tercio de los residentes duerme con más de 55 dB; en El Bosque, menos de uno de cada diez. Ruido de noche y de día por comuna, por qué Vitacura sale mal y cómo revisar un departamento.",
    seoDescription: "En Cerrillos el 31% de los residentes duerme con más de 55 dB; en El Bosque, el 7%. Ruido nocturno y diurno por comuna según el MMA y cómo revisar un depto.",
    body: `
Un departamento puede tener todo bien y aun así ser difícil de habitar si de noche pasan buses, camiones o motos frente a la ventana del dormitorio. El ruido nocturno es uno de los factores que más afectan el sueño y la salud, y uno de los que menos se revisan al comprar. El **Ministerio del Medio Ambiente** publicó el Mapa de Ruido del Gran Santiago Urbano 2023, con la población expuesta en cada comuna. Estos son los resultados.

## Qué se mide

- **Noche sobre 55 dB:** porcentaje de residentes cuya fachada recibe más de 55 decibeles en horario nocturno. Es el umbral que el MMA usa para exposición alta; la OMS recomienda niveles bastante menores para no afectar el sueño.
- **Día sobre 65 dB:** porcentaje de residentes con más de 65 dB de día, nivel típico de una avenida con tráfico intenso.

## Ruido nocturno por comuna

{{chart:night-noise}}

{{table:night-noise}}

## Lo que muestran los datos

- Las comunas con noches más tranquilas son [El Bosque](/comunas/el-bosque) ({{pct:EN03_night55:el-bosque}}% de residentes expuestos), [La Pintana](/comunas/la-pintana) ({{pct:EN03_night55:la-pintana}}%), [San Miguel](/comunas/san-miguel) ({{pct:EN03_night55:san-miguel}}%), [Recoleta](/comunas/recoleta) y [La Reina](/comunas/la-reina) ({{pct:EN03_night55:la-reina}}%).
- Las más expuestas son [Cerrillos](/comunas/cerrillos) ({{pct:EN03_night55:cerrillos}}%), [Lo Espejo](/comunas/lo-espejo) ({{pct:EN03_night55:lo-espejo}}%), [Vitacura](/comunas/vitacura) ({{pct:EN03_night55:vitacura}}%) y [Renca](/comunas/renca) ({{pct:EN03_night55:renca}}%). En Cerrillos, Lo Espejo y Renca pesan autopistas, rutas de camiones y zonas industriales.
- **Vitacura, la comuna más cara, está entre las más ruidosas.** Sus barrios se ordenan en torno a grandes avenidas como Kennedy, Vitacura y Américo Vespucio, y tiene la mayor proporción de residentes sobre 65 dB de día ({{pct:EN03_day65:vitacura}}%). Precio alto no garantiza silencio.
- Las comunas céntricas tienen menos exposición nocturna de lo que se cree: [Providencia](/comunas/providencia) y [Ñuñoa](/comunas/nunoa) quedan en {{pct:EN03_night55:providencia}}% y {{pct:EN03_night55:nunoa}}%, y [Santiago](/comunas/santiago) en {{pct:EN03_night55:santiago}}%.

## Cómo revisar el ruido de un departamento

1. **Visítalo de noche.** Entre las 22 y las 24 horas se nota el tránsito de buses nocturnos, camiones y motos que de día pasa desapercibido.
2. **Dónde da el dormitorio.** Un departamento con el dormitorio hacia el interior de la manzana puede ser mucho más silencioso que uno hacia la avenida, en el mismo edificio.
3. **Ventanas.** Un termopanel bien instalado reduce mucho el ruido interior. Pregunta si las ventanas son originales.
4. **Mira el mapa.** En PROMETEO la capa de ruido se ve por zonas de unos 600 m: busca la dirección y compárala con las zonas vecinas.
5. **Piensa en el futuro.** Nuevas autopistas, líneas de buses o un mall cercano pueden cambiar el ruido de un barrio. Revisa el plan regulador y los proyectos en la municipalidad.

Para el panorama completo de entorno (vegetación, ruido diurno y aire) revisa [áreas verdes, ruido y contaminación por comuna](/blog/areas-verdes-ruido-aire-santiago) y el ranking de [comunas más verdes y tranquilas](/rankings/comunas-mas-verdes-tranquilas-santiago).

{{cta}}

## Preguntas frecuentes

### ¿Cuál es la comuna más silenciosa de Santiago de noche?

Según el Mapa de Ruido 2023 del MMA, El Bosque, con solo {{pct:EN03_night55:el-bosque}}% de residentes expuestos a más de 55 dB de noche, seguida de La Pintana ({{pct:EN03_night55:la-pintana}}%) y San Miguel ({{pct:EN03_night55:san-miguel}}%).

### ¿Qué comuna tiene más ruido nocturno?

Cerrillos, donde {{pct:EN03_night55:cerrillos}}% de los residentes supera los 55 dB de noche, seguida de Lo Espejo ({{pct:EN03_night55:lo-espejo}}%) y Vitacura ({{pct:EN03_night55:vitacura}}%).

### ¿Cuánto ruido es demasiado para dormir?

La OMS recomienda que el ruido nocturno del tránsito en la fachada se mantenga bastante por debajo de 55 dB para evitar efectos en el sueño. Sobre 55 dB, el MMA considera la exposición como alta.
`,
  },
  en: {
    title: "Night noise in Santiago: which comunas sleep quietest, according to the Ministry of Environment noise map",
    seoTitle: "Night noise by comuna in Santiago (2023 map)",
    description: "In Cerrillos almost a third of residents sleep with more than 55 dB; in El Bosque, fewer than one in ten. Night and day noise by comuna, why Vitacura scores badly and how to check an apartment.",
    seoDescription: "In Cerrillos 31% of residents sleep with over 55 dB; in El Bosque, 7%. Night and day noise by comuna from the Ministry of Environment and how to check a flat.",
    body: `
An apartment can get everything right and still be hard to live in if buses, trucks or motorbikes pass under the bedroom window at night. Night noise is one of the factors that most affects sleep and health, and one of the least checked when buying. Chile's **Ministry of Environment** published the Greater Santiago Urban Noise Map 2023, with the exposed population in each comuna. These are the results.

## What is measured

- **Night above 55 dB:** share of residents whose façade gets more than 55 decibels at night. It is the threshold the ministry uses for high exposure; the WHO recommends considerably lower levels to avoid affecting sleep.
- **Day above 65 dB:** share of residents with more than 65 dB by day, typical of an avenue with heavy traffic.

## Night noise by comuna

{{chart:night-noise}}

{{table:night-noise}}

## What the data shows

- The comunas with the quietest nights are [El Bosque](/comunas/el-bosque) ({{pct:EN03_night55:el-bosque}}% of residents exposed), [La Pintana](/comunas/la-pintana) ({{pct:EN03_night55:la-pintana}}%), [San Miguel](/comunas/san-miguel) ({{pct:EN03_night55:san-miguel}}%), [Recoleta](/comunas/recoleta) and [La Reina](/comunas/la-reina) ({{pct:EN03_night55:la-reina}}%).
- The most exposed are [Cerrillos](/comunas/cerrillos) ({{pct:EN03_night55:cerrillos}}%), [Lo Espejo](/comunas/lo-espejo) ({{pct:EN03_night55:lo-espejo}}%), [Vitacura](/comunas/vitacura) ({{pct:EN03_night55:vitacura}}%) and [Renca](/comunas/renca) ({{pct:EN03_night55:renca}}%). In Cerrillos, Lo Espejo and Renca, motorways, truck routes and industrial areas weigh in.
- **Vitacura, the most expensive comuna, is among the noisiest.** Its neighbourhoods are organised around large avenues such as Kennedy, Vitacura and Américo Vespucio, and it has the highest share of residents above 65 dB by day ({{pct:EN03_day65:vitacura}}%). A high price does not guarantee quiet.
- Central comunas have less night exposure than people think: [Providencia](/comunas/providencia) and [Ñuñoa](/comunas/nunoa) are at {{pct:EN03_night55:providencia}}% and {{pct:EN03_night55:nunoa}}%, and [Santiago](/comunas/santiago) at {{pct:EN03_night55:santiago}}%.

## How to check an apartment's noise

1. **Visit at night.** Between 10 pm and midnight you notice night buses, trucks and motorbikes that go unnoticed by day.
2. **Where the bedroom faces.** An apartment with the bedroom facing the inside of the block can be much quieter than one facing the avenue, in the same building.
3. **Windows.** Well-fitted double glazing cuts indoor noise a lot. Ask whether the windows are original.
4. **Check the map.** On PROMETEO the noise layer shows by zones of about 600 m: search the address and compare it with neighbouring zones.
5. **Think ahead.** New motorways, bus routes or a nearby mall can change a neighbourhood's noise. Check the zoning plan and projects at the municipality.

For the full environmental picture (vegetation, day noise and air) see [green space, noise and air pollution by comuna](/blog/areas-verdes-ruido-aire-santiago) and the ranking of [greenest and quietest comunas](/rankings/comunas-mas-verdes-tranquilas-santiago).

{{cta}}

## Frequently asked questions

### What is the quietest comuna in Santiago at night?

According to the Ministry of Environment's 2023 noise map, El Bosque, with only {{pct:EN03_night55:el-bosque}}% of residents exposed to more than 55 dB at night, followed by La Pintana ({{pct:EN03_night55:la-pintana}}%) and San Miguel ({{pct:EN03_night55:san-miguel}}%).

### Which comuna has the most night noise?

Cerrillos, where {{pct:EN03_night55:cerrillos}}% of residents exceed 55 dB at night, followed by Lo Espejo ({{pct:EN03_night55:lo-espejo}}%) and Vitacura ({{pct:EN03_night55:vitacura}}%).

### How much noise is too much for sleep?

The WHO recommends that night traffic noise at the façade stay well below 55 dB to avoid effects on sleep. Above 55 dB, the Ministry of Environment classes exposure as high.
`,
  },
};

export default post;

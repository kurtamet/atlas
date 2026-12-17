import type { Post } from "./types";

const post: Post = {
  slug: "comunas-mas-calurosas-santiago",
  date: "2026-12-17",
  tags: ["clima", "calor", "áreas verdes"],
  es: {
    title: "Comunas más calurosas de Santiago: días sobre 30 °C hoy y en 2050, comuna por comuna",
    seoTitle: "Comunas más calurosas de Santiago: días >30 °C",
    description: "Quilicura tiene más de 70 días al año sobre 30 °C; Lo Barnechea, casi ninguno. Ranking de calor por comuna con ARClim, cuánto subirá hacia 2050 y qué tienen que ver los árboles y el precio.",
    seoDescription: "Quilicura suma 74 días al año sobre 30 °C y Lo Barnechea casi ninguno. Calor por comuna (ARClim), proyección a 2050 y su relación con árboles y precio.",
    body: `
Cada verano la pregunta vuelve: ¿por qué en algunas comunas el departamento es un horno y en otras corre brisa? Parte de la respuesta es la geografía de la cuenca: el norte y el poniente son más secos y bajos, el oriente está más alto y cerca de la cordillera. La otra parte es urbana: menos árboles y más pavimento acumulan calor. Con los datos climáticos de **ARClim** (Ministerio del Medio Ambiente y Centro de Ciencia del Clima y la Resiliencia), PROMETEO midió cuántos días al año la máxima supera los 30 °C en cada comuna, hoy y en la proyección a mediados de siglo.

## Ranking de calor por comuna

{{chart:hot-days}}

{{table:heat}}

## Lo que muestran los datos

- Las comunas más calurosas están en el norte y el poniente: [Quilicura](/comunas/quilicura) ({{CL01:quilicura}} días sobre 30 °C al año), [Lo Prado](/comunas/lo-prado) ({{CL01:lo-prado}}), [Cerro Navia](/comunas/cerro-navia) ({{CL01:cerro-navia}}) y [Cerrillos](/comunas/cerrillos) ({{CL01:cerrillos}}). [Santiago](/comunas/santiago) también supera los 60 días.
- Las más frescas están junto a la cordillera: [Lo Barnechea](/comunas/lo-barnechea) casi no registra días sobre 30 °C, y [Vitacura](/comunas/vitacura) ({{CL01:vitacura}}), [La Florida](/comunas/la-florida) ({{CL01:la-florida}}) y [Las Condes](/comunas/las-condes) ({{CL01:las-condes}}) tienen menos de 20.
- Hacia 2035–2065, en un escenario intermedio de emisiones, 25 de las 32 comunas suman entre 40 y 48 días calurosos más por año; junto a la cordillera el aumento es menor, de unos 25 a 35 días. Quilicura pasaría a unos {{hot2050:quilicura}} y Santiago a {{hot2050:santiago}}: más de tres meses de calor fuerte.

## Calor, árboles y precio

Entre las 32 comunas, la correlación entre días calurosos y vegetación satelital (NDVI) es de **−0,80**: donde hay más árboles hay menos días sobre 30 °C. Parte es geografía, porque el oriente es a la vez más alto y más verde, pero el efecto de las áreas verdes sobre la temperatura de la calle está bien documentado.

El calor también acompaña al precio: la correlación con la mediana de UF/m² de departamentos es de −0,69. Las comunas más frescas son las más caras. Ver más en [qué explica el precio del m² en Santiago](/blog/transporte-precio-departamento-santiago) y en las [comunas más verdes y tranquilas](/rankings/comunas-mas-verdes-tranquilas-santiago).

## Qué mirar en un departamento si te preocupa el calor

1. **Orientación.** En Santiago, un departamento con ventanas al poniente recibe el sol de la tarde, el más caluroso. Al oriente o al sur se mantiene más fresco.
2. **Piso y techo.** Los últimos pisos y las casas con techo sin aislación acumulan calor. Pregunta por la aislación térmica y si el edificio cumple la reglamentación térmica vigente.
3. **Árboles en la cuadra.** La diferencia entre una calle arbolada y una sin sombra se nota más que la diferencia entre comunas. En el mapa de PROMETEO la capa de vegetación se ve por zona.
4. **Ventilación cruzada.** Un departamento con ventanas en dos fachadas se enfría de noche; uno con una sola fachada, mucho menos.

{{cta}}

> ARClim trabaja con celdas de unos 5 km, así que estos números describen la comuna, no la calle. El promedio histórico es 1980–2010 y no incluye los veranos récord de la última década.

## Preguntas frecuentes

### ¿Cuál es la comuna más calurosa de Santiago?

Según ARClim, Quilicura, con {{CL01:quilicura}} días al año con máxima sobre 30 °C (promedio 1980–2010), seguida de Lo Prado ({{CL01:lo-prado}}) y Cerro Navia ({{CL01:cerro-navia}}).

### ¿Cuál es la comuna más fresca de Santiago?

Lo Barnechea, que casi no tiene días sobre 30 °C por su altura y cercanía a la cordillera. Le siguen Vitacura ({{CL01:vitacura}} días) y La Florida ({{CL01:la-florida}}).

### ¿Cuánto más calor habrá en Santiago hacia 2050?

En el escenario SSP2-4.5 de ARClim, la mayoría de las comunas suma entre 40 y 48 días calurosos más por año hacia 2035–2065. Santiago pasaría de {{CL01:santiago}} a unos {{hot2050:santiago}} días sobre 30 °C.
`,
  },
  en: {
    title: "Hottest comunas in Santiago: days above 30 °C today and by 2050, comuna by comuna",
    seoTitle: "Hottest comunas in Santiago: days above 30 °C",
    description: "Quilicura has more than 70 days a year above 30 °C; Lo Barnechea almost none. Heat ranking by comuna from ARClim, how much it will rise by 2050, and how trees and price relate to it.",
    seoDescription: "Quilicura has 74 days a year above 30 °C and Lo Barnechea almost none. Heat by comuna (ARClim), the 2050 projection and the link with trees and price.",
    body: `
Every summer the question comes back: why is an apartment an oven in some comunas while others get a breeze? Part of the answer is the basin's geography: the north and west are drier and lower, the east is higher and close to the Andes. The other part is urban: fewer trees and more pavement trap heat. Using climate data from **ARClim** (Ministry of Environment and the Center for Climate and Resilience Research), PROMETEO measured how many days a year the maximum exceeds 30 °C in each comuna, today and in the mid-century projection.

## Heat ranking by comuna

{{chart:hot-days}}

{{table:heat}}

## What the data shows

- The hottest comunas are in the north and west: [Quilicura](/comunas/quilicura) ({{CL01:quilicura}} days above 30 °C a year), [Lo Prado](/comunas/lo-prado) ({{CL01:lo-prado}}), [Cerro Navia](/comunas/cerro-navia) ({{CL01:cerro-navia}}) and [Cerrillos](/comunas/cerrillos) ({{CL01:cerrillos}}). [Santiago](/comunas/santiago) also passes 60 days.
- The coolest sit by the Andes: [Lo Barnechea](/comunas/lo-barnechea) records almost no days above 30 °C, and [Vitacura](/comunas/vitacura) ({{CL01:vitacura}}), [La Florida](/comunas/la-florida) ({{CL01:la-florida}}) and [Las Condes](/comunas/las-condes) ({{CL01:las-condes}}) have fewer than 20.
- By 2035–2065, in an intermediate emissions scenario, 25 of the 32 comunas add 40 to 48 more hot days a year; by the Andes the rise is smaller, about 25 to 35 days. Quilicura would reach about {{hot2050:quilicura}} and Santiago {{hot2050:santiago}}: over three months of strong heat.

## Heat, trees and price

Across the 32 comunas, the correlation between hot days and satellite vegetation (NDVI) is **−0.80**: more trees, fewer days above 30 °C. Part of it is geography, since the east is both higher and greener, but the cooling effect of green space on street temperature is well documented.

Heat also tracks price: the correlation with the median apartment UF/m² is −0.69. The coolest comunas are the most expensive. More in [what explains the price per m² in Santiago](/blog/transporte-precio-departamento-santiago) and the [greenest and quietest comunas](/rankings/comunas-mas-verdes-tranquilas-santiago).

## What to look for in an apartment if heat worries you

1. **Orientation.** In Santiago, windows facing west get the afternoon sun, the hottest. East or south facing stays cooler.
2. **Floor and roof.** Top floors and houses with uninsulated roofs build up heat. Ask about thermal insulation and whether the building meets current thermal regulations.
3. **Trees on the block.** The gap between a tree-lined street and one without shade is bigger than between comunas. On the PROMETEO map the vegetation layer shows by zone.
4. **Cross ventilation.** An apartment with windows on two façades cools down at night; one with a single façade, much less.

{{cta}}

> ARClim works with cells of about 5 km, so these figures describe the comuna, not the street. The historical average is 1980–2010 and does not include the record summers of the last decade.

## Frequently asked questions

### What is the hottest comuna in Santiago?

According to ARClim, Quilicura, with {{CL01:quilicura}} days a year with a maximum above 30 °C (1980–2010 average), followed by Lo Prado ({{CL01:lo-prado}}) and Cerro Navia ({{CL01:cerro-navia}}).

### What is the coolest comuna in Santiago?

Lo Barnechea, which has almost no days above 30 °C thanks to its altitude and closeness to the Andes. Then Vitacura ({{CL01:vitacura}} days) and La Florida ({{CL01:la-florida}}).

### How much hotter will Santiago get by 2050?

In ARClim's SSP2-4.5 scenario, most comunas add 40 to 48 more hot days a year by 2035–2065. Santiago would go from {{CL01:santiago}} to about {{hot2050:santiago}} days above 30 °C.
`,
  },
};

export default post;

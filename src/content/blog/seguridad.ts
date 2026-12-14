import type { Post } from "./types";

const post: Post = {
  slug: "seguridad-comunas-santiago-cead-enusc",
  date: "2026-12-08",
  tags: ["seguridad", "CEAD", "ENUSC"],
  es: {
    title: "Cómo leer las cifras de delitos por comuna en Santiago: CEAD, ENUSC y la trampa de la población flotante",
    description: "Por qué Santiago Centro parece la comuna más peligrosa, qué mide cada fuente oficial y cómo usar los datos de seguridad al elegir dónde comprar o arrendar.",
    seoTitle: "Delitos por comuna en Santiago: cómo leer CEAD y ENUSC",
    seoDescription: "¿Por qué Santiago Centro parece la comuna más peligrosa? Qué mide cada cifra oficial de delitos y cómo usarla al elegir dónde vivir.",
    body: `
"¿Es segura la comuna?" es casi siempre la primera pregunta al buscar vivienda. Las respuestas que circulan suelen basarse en una sola cifra, a veces mal leída. En Chile hay dos fuentes oficiales que miden cosas distintas, y entender la diferencia cambia las conclusiones.

## Dos fuentes, dos preguntas

- **CEAD (Ministerio de Seguridad Pública).** Cuenta los casos policiales: denuncias más detenciones en flagrancia, por comuna donde ocurrió el hecho. Es un registro administrativo, completo y anual.
- **ENUSC (INE).** Es una encuesta a hogares: pregunta si alguien del hogar fue víctima de un delito en los últimos doce meses, aunque no lo haya denunciado. Mide la experiencia de quienes viven en la comuna.

PROMETEO usa los casos policiales por **delitos violentos** de 2025 (robos con violencia o intimidación, robos por sorpresa, lesiones y homicidios, entre otros) por cada 100 mil residentes, y el porcentaje de hogares víctimas de la ENUSC 2024.

## La trampa de la población flotante

La tasa del CEAD se divide por los **residentes**, pero los delitos los sufre cualquiera que esté ahí. [Santiago](/comunas/santiago) registra {{RS01:santiago}} casos por 100 mil habitantes, la tasa más alta, porque cada día entran a la comuna cientos de miles de personas que trabajan, estudian o compran ahí. Algo parecido ocurre en [Providencia](/comunas/providencia) ({{RS01:providencia}}) y [Estación Central](/comunas/estacion-central) ({{RS01:estacion-central}}), con grandes ejes comerciales y de transporte.

La ENUSC corrige parte de ese efecto porque pregunta a los residentes. En Providencia, el {{RS03:providencia}}% de los hogares declaró haber sido víctima, muy por debajo de su posición en el CEAD. En Santiago, el {{RS03:santiago}}%.

## Cuando las dos fuentes coinciden

Las señales más confiables son las que aparecen en ambas fuentes:

- **Tasas bajas en las dos:** [Vitacura](/comunas/vitacura) ({{RS01:vitacura}} casos; {{RS03:vitacura}}% de hogares), [Las Condes](/comunas/las-condes) ({{RS01:las-condes}}; {{RS03:las-condes}}%) y [Lo Barnechea](/comunas/lo-barnechea) ({{RS01:lo-barnechea}}; {{RS03:lo-barnechea}}%). También [La Reina](/comunas/la-reina) y [Ñuñoa](/comunas/nunoa) están en la parte baja de ambas.
- **Tasas altas en las dos:** [La Cisterna](/comunas/la-cisterna) ({{RS01:la-cisterna}} casos; {{RS03:la-cisterna}}%) y [Quinta Normal](/comunas/quinta-normal) ({{RS01:quinta-normal}}; {{RS03:quinta-normal}}%, la proporción de hogares víctimas más alta).
- **Bajas para su precio:** [Maipú](/comunas/maipu) ({{RS01:maipu}} casos) y [Peñalolén](/comunas/penalolen) ({{RS01:penalolen}}) están entre las seis tasas más bajas de la tabla, con departamentos a {{Hd:maipu}} y {{Hd:penalolen}} UF/m².

## La tendencia también cuenta

En 2025 la mayoría de las comunas bajó sus casos de delitos violentos respecto de 2024. [San Miguel](/comunas/san-miguel) cayó {{x:RS01_chg:san-miguel}}%, [Macul](/comunas/macul) {{x:RS01_chg:macul}}% y [Lo Prado](/comunas/lo-prado) {{x:RS01_chg:lo-prado}}%. Una comuna con tasa media pero en baja sostenida puede ser mejor apuesta que una con tasa baja que sube.

El ranking completo, con ambas fuentes y el precio del m², está en [comunas más seguras de Santiago](/rankings/comunas-mas-seguras-santiago).

## Cómo usar estos datos al comprar

1. **Mira las dos fuentes.** Si el CEAD es alto pero la ENUSC es baja, probablemente pesa la población flotante.
2. **Baja al barrio.** Dentro de una comuna, una calle residencial y un eje comercial son mundos distintos. Recorre la cuadra de día y de noche.
3. **Compara con el precio.** Una comuna segura y cara puede no ser la mejor opción si otra con tasa similar cuesta la mitad. Para pares concretos, usa las [comparaciones de comunas](/comparar), como [Ñuñoa o Macul](/comparar/nunoa-vs-macul).
4. **Pregunta por la administración del edificio.** Conserjería, accesos y cámaras cambian mucho la experiencia diaria.

{{cta}}

## Preguntas frecuentes

### ¿Qué fuente es mejor para saber si una comuna es segura, CEAD o ENUSC?

Ninguna sola. El CEAD es un registro completo de casos policiales pero se distorsiona con la población flotante y la tasa de denuncia; la ENUSC mide la experiencia de los residentes pero es una encuesta con margen de error. Lo más confiable es lo que coincide en ambas.

### ¿Por qué Santiago Centro tiene la tasa de delitos más alta?

Porque la tasa se calcula sobre sus residentes, y la comuna recibe cada día a mucha más gente de la que vive en ella. Los delitos contra trabajadores, estudiantes y visitantes se suman a la comuna.

### ¿Qué comunas son seguras y no tan caras?

Maipú ({{RS01:maipu}} casos por 100 mil, {{Hd:maipu}} UF/m²), Peñalolén ({{RS01:penalolen}}, {{Hd:penalolen}} UF/m²) y La Florida ({{RS01:la-florida}}, {{Hd:la-florida}} UF/m²).
`,
  },
  en: {
    title: "How to read crime figures by comuna in Santiago: CEAD, ENUSC and the daytime-population trap",
    description: "Why downtown Santiago looks like the most dangerous comuna, what each official source measures, and how to use safety data when choosing where to buy or rent.",
    seoTitle: "Crime by comuna in Santiago: reading CEAD and ENUSC",
    seoDescription: "Why does downtown Santiago look like the most dangerous comuna? What each official crime figure measures and how to use it to choose where to live.",
    body: `
"Is the comuna safe?" is almost always the first question when house-hunting. The answers going around are usually based on a single figure, sometimes misread. Chile has two official sources that measure different things, and understanding the difference changes the conclusions.

## Two sources, two questions

- **CEAD (Ministry of Public Security).** Counts police cases: reports plus on-the-spot arrests, by the comuna where the event happened. It is an administrative, complete, yearly register.
- **ENUSC (INE, the statistics office).** A household survey: it asks whether anyone in the household was a crime victim in the last twelve months, even if they did not report it. It measures the experience of people who live in the comuna.

PROMETEO uses 2025 police cases for **violent crime** (robbery with violence or intimidation, snatch theft, assault and homicide, among others) per 100,000 residents, and the share of victim households from the 2024 ENUSC.

## The daytime-population trap

The CEAD rate is divided by **residents**, but crimes happen to anyone who is there. [Santiago](/comunas/santiago) records {{RS01:santiago}} cases per 100,000 residents, the highest rate, because hundreds of thousands of people enter the comuna every day to work, study or shop. Something similar happens in [Providencia](/comunas/providencia) ({{RS01:providencia}}) and [Estación Central](/comunas/estacion-central) ({{RS01:estacion-central}}), with large retail and transport hubs.

ENUSC corrects part of that effect because it asks residents. In Providencia, {{RS03:providencia}}% of households reported being victims, far below its CEAD position. In Santiago, {{RS03:santiago}}%.

## When both sources agree

The most reliable signals are the ones that show up in both sources:

- **Low in both:** [Vitacura](/comunas/vitacura) ({{RS01:vitacura}} cases; {{RS03:vitacura}}% of households), [Las Condes](/comunas/las-condes) ({{RS01:las-condes}}; {{RS03:las-condes}}%) and [Lo Barnechea](/comunas/lo-barnechea) ({{RS01:lo-barnechea}}; {{RS03:lo-barnechea}}%). [La Reina](/comunas/la-reina) and [Ñuñoa](/comunas/nunoa) are also in the low part of both.
- **High in both:** [La Cisterna](/comunas/la-cisterna) ({{RS01:la-cisterna}} cases; {{RS03:la-cisterna}}%) and [Quinta Normal](/comunas/quinta-normal) ({{RS01:quinta-normal}}; {{RS03:quinta-normal}}%, the highest share of victim households).
- **Low for their price:** [Maipú](/comunas/maipu) ({{RS01:maipu}} cases) and [Peñalolén](/comunas/penalolen) ({{RS01:penalolen}}) are among the six lowest rates in the table, with apartments at {{Hd:maipu}} and {{Hd:penalolen}} UF/m².

## The trend matters too

In 2025 most comunas reduced violent crime cases versus 2024. [San Miguel](/comunas/san-miguel) fell {{x:RS01_chg:san-miguel}}%, [Macul](/comunas/macul) {{x:RS01_chg:macul}}% and [Lo Prado](/comunas/lo-prado) {{x:RS01_chg:lo-prado}}%. A comuna with a middling but steadily falling rate can be a better bet than one with a low rate that is rising.

The full ranking, with both sources and the price per m², is in [safest comunas in Santiago](/rankings/comunas-mas-seguras-santiago).

## How to use this data when buying

1. **Look at both sources.** If CEAD is high but ENUSC is low, the daytime population probably weighs in.
2. **Go down to the neighbourhood.** Within a comuna, a residential street and a retail strip are different worlds. Walk the block by day and by night.
3. **Compare with price.** A safe, expensive comuna may not be the best choice if another with a similar rate costs half. For specific pairs, use the [comuna comparisons](/comparar), such as [Ñuñoa vs Macul](/comparar/nunoa-vs-macul).
4. **Ask about building management.** Concierge, access control and cameras change daily life a lot.

{{cta}}

## Frequently asked questions

### Which source is better for knowing whether a comuna is safe, CEAD or ENUSC?

Neither alone. CEAD is a complete register of police cases but is distorted by daytime population and reporting rates; ENUSC measures residents' experience but is a survey with a margin of error. What both agree on is most reliable.

### Why does downtown Santiago have the highest crime rate?

Because the rate is computed over its residents, and the comuna receives far more people every day than live in it. Crimes against workers, students and visitors count toward the comuna.

### Which comunas are safe and not too expensive?

Maipú ({{RS01:maipu}} cases per 100k, {{Hd:maipu}} UF/m²), Peñalolén ({{RS01:penalolen}}, {{Hd:penalolen}} UF/m²) and La Florida ({{RS01:la-florida}}, {{Hd:la-florida}} UF/m²).
`,
  },
};

export default post;

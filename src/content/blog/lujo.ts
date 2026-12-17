import type { Post } from "./types";

const post: Post = {
  slug: "departamentos-lujo-santiago-segmento-alto",
  date: "2026-12-17",
  tags: ["segmento alto", "precios", "Vitacura", "Las Condes"],
  es: {
    title: "Departamentos de lujo en Santiago: cuánto cuesta el segmento alto en Vitacura, Las Condes y Lo Barnechea",
    seoTitle: "Departamentos de lujo en Santiago: precio real 2026",
    description: "Desde qué precio por m² un departamento entra en el 25% más caro de su comuna, según compraventas del SII. Vitacura, Las Condes, Lo Barnechea, Ñuñoa y Providencia comparadas, y qué hay detrás de cada una.",
    seoDescription: "En Vitacura el 25% más caro de los departamentos se vende sobre 118 UF/m². Segmento alto por comuna con compraventas reales del SII.",
    body: `
"Departamento de lujo" es una etiqueta de portal, no una categoría oficial. Lo que sí se puede medir es dónde está el **segmento alto** de cada comuna: el precio por m² sobre el cual se cierra solo una de cada cuatro compraventas (el percentil 75). Con las compraventas inscritas en el SII entre {{from}} y {{to}}, estos son los umbrales.

## El umbral del 25% más caro, por comuna

{{chart:apartments-p75}}

{{table:luxury}}

## Lo que muestran los datos

- [Vitacura](/comunas/vitacura) es el mercado más caro: una de cada cuatro compraventas de departamentos supera **{{p75:Hd:vitacura}} UF/m²**, con una mediana de {{Hd:vitacura}}.
- [Las Condes](/comunas/las-condes) ({{p75:Hd:las-condes}} UF/m²) y [Lo Barnechea](/comunas/lo-barnechea) ({{p75:Hd:lo-barnechea}}) forman el segundo escalón. Las Condes tiene además el mercado más profundo del segmento: {{n:Hd:las-condes}} ventas en el período, frente a {{n:Hd:vitacura}} en Vitacura.
- [Ñuñoa](/comunas/nunoa) ({{p75:Hd:nunoa}}) y [Providencia](/comunas/providencia) ({{p75:Hd:providencia}}) tienen un segmento alto muy parecido, por sobre el de [La Reina](/comunas/la-reina) ({{p75:Hd:la-reina}}), referencia del oriente tradicional.
- [La Florida](/comunas/la-florida) sorprende con un p75 de {{p75:Hd:la-florida}} UF/m²: los edificios nuevos junto al Metro empujan su parte alta por sobre la de [Santiago](/comunas/santiago) ({{p75:Hd:santiago}}).

## Qué compra cada comuna

### Vitacura: escasez y entorno

Pocos edificios nuevos, mucho terreno y uno de los entornos más verdes de la ciudad (NDVI {{EN04:vitacura}}). También tiene la tasa de delitos violentos más baja del Gran Santiago ({{RS01:vitacura}} por 100 mil hab.). Contra: el ruido de avenidas como Kennedy y Vitacura ({{pct:EN03_day65:vitacura}}% de residentes sobre 65 dB de día) y {{RS07:vitacura}}% de residentes en zonas de inundación cerca del Mapocho. Revisa la dirección exacta.

### Las Condes: liquidez y servicios

El segmento alto más líquido, con el mejor índice general PROMETEO ({{QX00:las-condes}}/100), buenos servicios a pie ({{IN01:las-condes}}/100) y pocos días calurosos ({{CL01:las-condes}} al año). Para el inversionista, vender un departamento caro en Las Condes suele ser más rápido que en Vitacura o Lo Barnechea. Ver [Las Condes o Vitacura](/comparar/las-condes-vs-vitacura).

### Lo Barnechea: espacio y naturaleza

Casi sin días sobre 30 °C, el mejor aire de la ciudad (PM2.5 {{EN01:lo-barnechea}} µg/m³) y la mayor vegetación. A cambio, el menor transporte público ({{IN04:lo-barnechea}} salidas/h) y servicios a pie ({{IN01:lo-barnechea}}/100): todo se hace en auto. Ver [Vitacura o Lo Barnechea](/comparar/vitacura-vs-lo-barnechea).

## Antes de pagar precio de segmento alto

1. **Compara con el p75 de la comuna.** Si el precio pedido está muy por sobre ese umbral, pregunta qué lo justifica: vista, terminaciones, metraje de terraza, estacionamientos incluidos.
2. **Revisa el avalúo fiscal.** La relación entre precio y avalúo ayuda a detectar sobreprecios. Ver [avalúo fiscal vs. precio de venta](/blog/avaluo-fiscal-vs-precio-venta-santiago).
3. **Mira la calle, no solo la comuna.** Dentro de Vitacura o Las Condes el ruido y el riesgo cambian mucho de una cuadra a otra.

{{cta}}

## Preguntas frecuentes

### ¿Dónde están los departamentos más caros de Santiago?

En Vitacura, donde el 25% más caro de las compraventas supera {{p75:Hd:vitacura}} UF/m², seguida de Las Condes ({{p75:Hd:las-condes}}) y Lo Barnechea ({{p75:Hd:lo-barnechea}}).

### ¿Cuánto cuesta el m² de un departamento de lujo en Las Condes?

El cuarto más caro de las compraventas de departamentos en Las Condes se cerró sobre {{p75:Hd:las-condes}} UF/m², con una mediana de {{Hd:las-condes}} UF/m² ({{n:Hd:las-condes}} ventas entre {{from}} y {{to}}).

### ¿Qué comuna del segmento alto se vende más rápido?

Las Condes, por volumen: {{n:Hd:las-condes}} compraventas de departamentos en el período, más del triple que Vitacura o Lo Barnechea.
`,
  },
  en: {
    title: "Luxury apartments in Santiago: what the top segment costs in Vitacura, Las Condes and Lo Barnechea",
    seoTitle: "Luxury apartments in Santiago: actual prices 2026",
    description: "The price per m² at which an apartment enters its comuna's most expensive 25%, from SII sales. Vitacura, Las Condes, Lo Barnechea, Ñuñoa and Providencia compared, and what lies behind each.",
    seoDescription: "In Vitacura the most expensive 25% of apartments sell above 118 UF/m². The top segment by comuna from actual SII sales.",
    body: `
"Luxury apartment" is a listing label, not an official category. What can be measured is where each comuna's **top segment** starts: the price per m² above which only one in four sales closes (the 75th percentile). With sales recorded by SII between {{from}} and {{to}}, these are the thresholds.

## The top-25% threshold by comuna

{{chart:apartments-p75}}

{{table:luxury}}

## What the data shows

- [Vitacura](/comunas/vitacura) is the most expensive market: one in four apartment sales exceeds **{{p75:Hd:vitacura}} UF/m²**, with a median of {{Hd:vitacura}}.
- [Las Condes](/comunas/las-condes) ({{p75:Hd:las-condes}} UF/m²) and [Lo Barnechea](/comunas/lo-barnechea) ({{p75:Hd:lo-barnechea}}) form the second tier. Las Condes also has the deepest top-segment market: {{n:Hd:las-condes}} sales in the period, against {{n:Hd:vitacura}} in Vitacura.
- [Ñuñoa](/comunas/nunoa) ({{p75:Hd:nunoa}}) and [Providencia](/comunas/providencia) ({{p75:Hd:providencia}}) have a very similar top segment, above that of [La Reina](/comunas/la-reina) ({{p75:Hd:la-reina}}), the traditional eastern reference.
- [La Florida](/comunas/la-florida) surprises with a p75 of {{p75:Hd:la-florida}} UF/m²: new buildings by the Metro push its upper end above [Santiago](/comunas/santiago) ({{p75:Hd:santiago}}).

## What each comuna buys you

### Vitacura: scarcity and surroundings

Few new buildings, a lot of land and one of the greenest settings in the city (NDVI {{EN04:vitacura}}). It also has the lowest violent crime rate in Greater Santiago ({{RS01:vitacura}} per 100k). Against: noise from avenues like Kennedy and Vitacura ({{pct:EN03_day65:vitacura}}% of residents above 65 dB by day) and {{RS07:vitacura}}% of residents in flood zones near the Mapocho. Check the exact address.

### Las Condes: liquidity and services

The most liquid top segment, with the best PROMETEO overall score ({{QX00:las-condes}}/100), good walkable services ({{IN01:las-condes}}/100) and few hot days ({{CL01:las-condes}} a year). For investors, selling an expensive apartment in Las Condes is usually faster than in Vitacura or Lo Barnechea. See [Las Condes vs Vitacura](/comparar/las-condes-vs-vitacura).

### Lo Barnechea: space and nature

Almost no days above 30 °C, the cleanest air in the city (PM2.5 {{EN01:lo-barnechea}} µg/m³) and the most vegetation. In exchange, the least public transport ({{IN04:lo-barnechea}} departures/h) and walkable services ({{IN01:lo-barnechea}}/100): everything is done by car. See [Vitacura vs Lo Barnechea](/comparar/vitacura-vs-lo-barnechea).

## Before paying a top-segment price

1. **Compare with the comuna's p75.** If the asking price is far above that threshold, ask what justifies it: view, finishes, terrace size, included parking.
2. **Check the fiscal appraisal.** The price-to-appraisal ratio helps spot overpricing. See [fiscal appraisal vs sale price](/blog/avaluo-fiscal-vs-precio-venta-santiago).
3. **Look at the street, not just the comuna.** Within Vitacura or Las Condes noise and hazards change a lot from one block to the next.

{{cta}}

## Frequently asked questions

### Where are the most expensive apartments in Santiago?

In Vitacura, where the most expensive 25% of sales exceed {{p75:Hd:vitacura}} UF/m², followed by Las Condes ({{p75:Hd:las-condes}}) and Lo Barnechea ({{p75:Hd:lo-barnechea}}).

### What does a luxury apartment cost per m² in Las Condes?

The most expensive quarter of apartment sales in Las Condes closed above {{p75:Hd:las-condes}} UF/m², with a median of {{Hd:las-condes}} UF/m² ({{n:Hd:las-condes}} sales between {{from}} and {{to}}).

### Which top-segment comuna sells fastest?

Las Condes, by volume: {{n:Hd:las-condes}} apartment sales in the period, more than three times Vitacura or Lo Barnechea.
`,
  },
};

export default post;

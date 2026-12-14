import type { Post } from "./types";

const post: Post = {
  slug: "rol-avaluo-sii-buscar-propiedad",
  date: "2026-12-11",
  tags: ["rol SII", "avalúo fiscal", "guía"],
  es: {
    title: "Qué es el rol de avalúo del SII y cómo buscar una propiedad por su rol",
    description: "El rol identifica cada departamento, casa, estacionamiento y bodega ante el SII. Qué significa cada número, dónde encontrarlo, qué datos entrega y cómo usarlo para ver precio, avalúo y entorno en el mapa.",
    seoTitle: "Rol SII: busca el avalúo fiscal por rol en un mapa",
    seoDescription: "Qué es el rol de avalúo, dónde encontrarlo y cómo buscar cualquier rol del Gran Santiago en un mapa: superficie, año, destino y avalúo fiscal, gratis.",
    body: `
Cada propiedad en Chile tiene un **rol de avalúo**: el número con que el Servicio de Impuestos Internos (SII) la identifica para el avalúo fiscal y las contribuciones. Es el dato más útil para revisar una propiedad antes de comprar, porque no depende de cómo esté escrita la dirección en un aviso. Solo en las 32 comunas del Gran Santiago que cubre PROMETEO, el catastro del SII tiene más de 3 millones de roles.

## Cómo se lee un rol

Un rol tiene dos números separados por un guion, por ejemplo **3006-45**:

- El primero es la **manzana** en el catastro del SII.
- El segundo es el **predio** dentro de esa manzana.

El rol es único **dentro de cada comuna**: el mismo 3006-45 puede existir en Ñuñoa y en Maipú. Por eso siempre hay que indicar la comuna junto con el rol.

## Un edificio, muchos roles

En un edificio cada unidad tiene su propio rol: cada departamento, pero también cada estacionamiento y cada bodega. En el catastro de las 32 comunas hay unos 1,9 millones de roles de vivienda, 600 mil de estacionamientos y casi 400 mil de bodegas. Cuando compras un departamento con estacionamiento y bodega, normalmente compras tres roles, y cada uno tiene su avalúo y sus contribuciones.

## Dónde encontrar el rol

1. En el **certificado de avalúo fiscal** o en el cupón de pago de contribuciones.
2. En la **escritura** y en el certificado de dominio vigente del Conservador de Bienes Raíces.
3. Preguntando al vendedor o al corredor: es un dato público del inmueble y no revela quién es el dueño.

## Qué te dice el rol

Con el rol, el catastro del SII entrega:

- El **destino**: habitacional, estacionamiento, bodega, oficina, comercio.
- La **superficie construida** y el **año de construcción**.
- El **avalúo fiscal**, que no es el precio de mercado ([explicamos cuánto se separan](/blog/avaluo-fiscal-vs-precio-venta-santiago)).

![Ficha de PROMETEO para el rol 3006-45 de Ñuñoa: departamento de unos 44 m² construido en 2024, avalúo fiscal y precio de departamentos en la comuna](/blog/rol-avaluo-sii/ficha-rol-es.webp 1000x1100 "Buscar «rol 3006-45 Ñuñoa» en el mapa abre la ficha con los datos del catastro del SII, el precio de referencia de la comuna y lo que hay a pie.")

## Cómo buscar una propiedad por rol en el mapa

1. Escribe en el buscador del [mapa](/) el rol y la comuna, por ejemplo «rol 3006-45 Ñuñoa».
2. La ficha muestra la dirección registrada por el SII, el tipo de unidad, la superficie, el año y el avalúo, junto con el precio mediano de compraventas de ese tipo de propiedad en la comuna.
3. Debajo aparecen el transporte, los servicios a pie y los riesgos del lugar. Si es un edificio, puedes elegir la unidad exacta (departamento, oficina, estacionamiento o bodega) para el informe.

## Qué revisar al comparar el rol con el aviso

- **Superficie.** Si el aviso dice 60 m² y el rol 44 m², pregunta qué se está contando: terrazas, logia o una ampliación no regularizada.
- **Año.** Un «semi nuevo» de 1995 no es semi nuevo.
- **Destino.** Un departamento con destino oficina o comercio puede tener otras condiciones de crédito y contribuciones.
- **Unidades incluidas.** Confirma qué roles de estacionamiento y bodega entran en la venta.

{{cta}}

> El catastro del SII no incluye datos del propietario. PROMETEO muestra solo información del inmueble y agregados por comuna, sin datos personales.

## Preguntas frecuentes

### ¿Qué es el rol de una propiedad?

Es el número con que el SII identifica cada inmueble de una comuna para el avalúo fiscal y las contribuciones. Tiene la forma manzana-predio, por ejemplo 3006-45.

### ¿Cómo sé el rol de mi propiedad?

Aparece en el certificado de avalúo fiscal, en el cupón de contribuciones, en la escritura y en el certificado de dominio vigente.

### ¿El estacionamiento y la bodega tienen rol propio?

Normalmente sí. En un edificio cada departamento, estacionamiento y bodega tiene su propio rol, con su avalúo fiscal.

### ¿Puedo buscar una propiedad por rol?

Sí. En el mapa de PROMETEO escribe el rol y la comuna, por ejemplo «rol 3006-45 Ñuñoa», y verás la ficha con superficie, año, avalúo y precio de referencia de la comuna.
`,
  },
  en: {
    title: "What the SII rol number is and how to look up a property by its rol",
    description: "The rol identifies every apartment, house, parking space and storage unit with Chile's tax service (SII). What each number means, where to find it, what it tells you and how to use it to see price, appraisal and surroundings on the map.",
    seoTitle: "SII rol: look up the fiscal appraisal by rol on a map",
    seoDescription: "What the SII rol is, where to find it and how to look up any rol in Greater Santiago on a map: area, year, use and fiscal appraisal, free.",
    body: `
Every property in Chile has a **rol de avalúo**: the number the Servicio de Impuestos Internos (SII) uses to identify it for the fiscal appraisal and property tax. It is the most useful piece of data for checking a property before buying, because it does not depend on how an address is written in a listing. In the 32 Greater Santiago comunas that PROMETEO covers alone, the SII catastro holds more than 3 million rols.

## How to read a rol

A rol has two numbers separated by a hyphen, for example **3006-45**:

- The first is the **block** (manzana) in the SII catastro.
- The second is the **plot** (predio) within that block.

A rol is unique **within each comuna**: the same 3006-45 can exist in Ñuñoa and in Maipú. That is why the comuna must always go with the rol.

## One building, many rols

In a building every unit has its own rol: each apartment, but also each parking space and each storage unit. The catastro of the 32 comunas has about 1.9 million residential rols, 600,000 parking rols and almost 400,000 storage rols. When you buy an apartment with parking and storage, you usually buy three rols, each with its own appraisal and property tax.

## Where to find the rol

1. On the **fiscal appraisal certificate** or the property tax payment slip.
2. In the **deed** and the certificate of title from the Conservador de Bienes Raíces.
3. By asking the seller or broker: it is public property data and does not reveal who the owner is.

## What the rol tells you

With the rol, the SII catastro gives:

- The **use**: residential, parking, storage, office, retail.
- The **built area** and the **year built**.
- The **fiscal appraisal**, which is not the market price ([we explain how far apart they are](/blog/avaluo-fiscal-vs-precio-venta-santiago)).

![PROMETEO card for rol 3006-45 in Ñuñoa: an apartment of about 44 m² built in 2024, its fiscal appraisal and the comuna's apartment price](/blog/rol-avaluo-sii/ficha-rol-en.webp 1000x1100 "Searching “rol 3006-45 Ñuñoa” on the map opens the card with SII catastro data, the comuna's reference price and what is within walking distance.")

## How to look up a property by rol on the map

1. Type the rol and comuna into the [map](/) search box, for example “rol 3006-45 Ñuñoa”.
2. The card shows the address recorded by SII, unit type, area, year and appraisal, together with the median sale price of that property type in the comuna.
3. Below are transit, walkable services and hazards for the spot. In a building you can pick the exact unit (apartment, office, parking or storage) for the report.

## What to check when comparing the rol with the listing

- **Area.** If the listing says 60 m² and the rol 44 m², ask what is being counted: terraces, a utility room or an unregistered extension.
- **Year.** A “nearly new” unit from 1995 is not nearly new.
- **Use.** An apartment registered as office or retail may come with different mortgage and tax conditions.
- **Units included.** Confirm which parking and storage rols are part of the sale.

{{cta}}

> The SII catastro contains no owner data. PROMETEO shows only property information and comuna aggregates, with no personal data.

## Frequently asked questions

### What is a property's rol?

It is the number SII uses to identify each property in a comuna for the fiscal appraisal and property tax. It has the form block-plot, for example 3006-45.

### How do I find my property's rol?

It appears on the fiscal appraisal certificate, the property tax slip, the deed and the certificate of title.

### Do parking spaces and storage units have their own rol?

Usually yes. In a building every apartment, parking space and storage unit has its own rol, with its own fiscal appraisal.

### Can I look up a property by rol?

Yes. On the PROMETEO map type the rol and comuna, for example “rol 3006-45 Ñuñoa”, and you will see the card with area, year, appraisal and the comuna's reference price.
`,
  },
};

export default post;

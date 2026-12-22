import type { Post } from "./types";

const post: Post = {
  slug: "rol-avaluo-sii-buscar-propiedad",
  date: "2026-12-11",
  updated: "2026-12-22",
  tags: ["rol SII", "avalúo fiscal", "guía"],
  es: {
    title: "Rol de avalúo SII: cómo saber el rol de una propiedad por dirección y buscarla en el mapa",
    description: "El rol identifica cada departamento, casa, estacionamiento y bodega ante el SII. Qué significa cada número, dónde encontrarlo, qué datos entrega y cómo usarlo para ver precio, avalúo y entorno en el mapa.",
    seoTitle: "Rol de una propiedad por dirección: cómo saberlo gratis",
    seoDescription: "Cómo saber el rol de una propiedad por dirección o por RUT en el SII, qué es manzana y predio, y cómo ver el avalúo fiscal de un rol en un mapa, gratis.",
    body: `
Cada propiedad en Chile tiene un **rol de avalúo**: el número con que el Servicio de Impuestos Internos (SII) la identifica para el avalúo fiscal y las contribuciones. Es el dato más útil para revisar una propiedad antes de comprar, porque no depende de cómo esté escrita la dirección en un aviso. Solo en las 32 comunas del Gran Santiago que cubre PROMETEO, el catastro del SII tiene más de 3 millones de roles.

## Cómo se lee un rol: manzana y predio

Un rol tiene dos números separados por un guion, por ejemplo **3006-45**:

- El primero es la **manzana** en el catastro del SII.
- El segundo es el **predio** dentro de esa manzana.

El rol es único **dentro de cada comuna**: el mismo 3006-45 puede existir en Ñuñoa y en Maipú. Por eso siempre hay que indicar la comuna junto con el rol.

## Un edificio, muchos roles

En un edificio cada unidad tiene su propio rol: cada departamento, pero también cada estacionamiento y cada bodega. En el catastro de las 32 comunas hay unos 1,9 millones de roles de vivienda, 600 mil de estacionamientos y casi 400 mil de bodegas. Cuando compras un departamento con estacionamiento y bodega, normalmente compras tres roles, y cada uno tiene su avalúo y sus contribuciones.

## Cómo saber el rol de una propiedad por dirección

Es la búsqueda más común, y el SII la ofrece gratis y sin clave:

1. En sii.cl entra a **Servicios online → Avalúos y contribuciones de bienes raíces**.
2. Elige **Contribuciones y certificados de avalúo y antecedentes para terceros → Obtener certificado de avalúo o antecedentes utilizando ROL o dirección del bien raíz**.
3. Busca por dirección: basta con la **comuna y la calle**. Elige la propiedad en la lista.
4. Verás el rol y podrás descargar el certificado de avalúo fiscal simple o el documento de antecedentes.

En un edificio la lista trae todas las unidades de esa dirección: departamentos, estacionamientos y bodegas. Si no aparece, prueba sin el número o con el nombre antiguo de la calle.

## ¿Se puede buscar el rol por RUT?

Solo el de tus propias propiedades. Con tu Clave Tributaria o ClaveÚnica, en **Mis bienes raíces → Consultar antecedentes de bienes raíces**, el SII muestra las propiedades inscritas a tu nombre. No existe una búsqueda pública de roles por el RUT de otra persona.

## Otros lugares donde aparece el rol

1. En el **certificado de avalúo fiscal** o en el cupón de pago de contribuciones.
2. En la **escritura** y en el certificado de dominio vigente del Conservador de Bienes Raíces.
3. Preguntando al vendedor o al corredor: es un dato público del inmueble y no revela quién es el dueño.

## Certificado de avalúo fiscal: simple o detallado

- El **simple** muestra dirección, destino y avalúo total, exento y afecto. Cualquiera puede descargarlo gratis en línea, sin el nombre del dueño.
- El **detallado de terreno y construcción** agrega superficies, materialidad y exenciones. En línea solo lo obtiene el propietario registrado, con su clave. También es gratis.

## Qué te dice el rol

Con el rol, el catastro del SII entrega:

- El **destino**: habitacional, estacionamiento, bodega, oficina, comercio.
- La **superficie construida** y el **año de construcción**.
- El **avalúo fiscal**, que no es el precio de mercado ([explicamos cuánto se separan](/blog/avaluo-fiscal-vs-precio-venta-santiago)).

![Ficha de PROMETEO para el rol 3006-45 de Ñuñoa: departamento de unos 44 m² construido en 2024, avalúo fiscal y precio de departamentos en la comuna](/blog/rol-avaluo-sii/ficha-rol-es.webp 1000x1100 "Buscar «rol 3006-45 Ñuñoa» en el mapa abre la ficha con los datos del catastro del SII, el precio de referencia de la comuna y lo que hay a pie.")

## Cómo ver una propiedad por rol o dirección en el mapa

El SII te da el rol y el avalúo. Lo que no te dice es cuánto se paga de verdad en la comuna ni qué hay alrededor. Para eso está el mapa de PROMETEO:

1. Escribe en el buscador del [mapa](/) el rol y la comuna, por ejemplo «rol 3006-45 Ñuñoa». También puedes escribir la dirección con su número: la ficha muestra gratis, con **Ver el rol de cada unidad**, el rol y el avalúo fiscal de cada departamento, oficina, estacionamiento y bodega de esa dirección.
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

Aparece en el certificado de avalúo fiscal, en el cupón de contribuciones, en la escritura y en el certificado de dominio vigente. Con tu clave del SII lo ves en «Mis bienes raíces».

### ¿Cómo saber el rol de una propiedad por dirección?

En sii.cl, en la búsqueda de certificados de avalúo para terceros por rol o dirección: indicas comuna y calle, eliges la propiedad y ves su rol. Es gratis y no pide clave. En el Gran Santiago también puedes escribir la dirección con su número en el [mapa de PROMETEO](/): la ficha muestra gratis el rol de cada unidad.

### ¿Qué es manzana y predio en el SII?

Son las dos partes del rol. La manzana es el número de la manzana en el catastro del SII y el predio es la unidad dentro de ella. En el rol 3006-45, 3006 es la manzana y 45 el predio.

### ¿Puedo buscar el rol de otra persona por su RUT?

No. Por RUT solo puedes ver tus propias propiedades, entrando con tu clave. Las propiedades de terceros se buscan por dirección o por rol.

### ¿El estacionamiento y la bodega tienen rol propio?

Normalmente sí. En un edificio cada departamento, estacionamiento y bodega tiene su propio rol, con su avalúo fiscal.

### ¿Puedo buscar una propiedad por rol?

Sí. En el mapa de PROMETEO escribe el rol y la comuna, por ejemplo «rol 3006-45 Ñuñoa», y verás la ficha con superficie, año, avalúo y precio de referencia de la comuna.
`,
  },
  en: {
    title: "SII rol number: how to find a property's rol by address and look it up on the map",
    description: "The rol identifies every apartment, house, parking space and storage unit with Chile's tax service (SII). What each number means, where to find it, what it tells you and how to use it to see price, appraisal and surroundings on the map.",
    seoTitle: "Find a Chile property rol by address, free",
    seoDescription: "How to find a property's SII rol by address or by RUT, what manzana and predio mean, and how to see any rol's fiscal appraisal on a map, free.",
    body: `
Every property in Chile has a **rol de avalúo**: the number the Servicio de Impuestos Internos (SII) uses to identify it for the fiscal appraisal and property tax. It is the most useful piece of data for checking a property before buying, because it does not depend on how an address is written in a listing. In the 32 Greater Santiago comunas that PROMETEO covers alone, the SII catastro holds more than 3 million rols.

## How to read a rol: manzana and predio

A rol has two numbers separated by a hyphen, for example **3006-45**:

- The first is the **block** (manzana) in the SII catastro.
- The second is the **plot** (predio) within that block.

A rol is unique **within each comuna**: the same 3006-45 can exist in Ñuñoa and in Maipú. That is why the comuna must always go with the rol.

## One building, many rols

In a building every unit has its own rol: each apartment, but also each parking space and each storage unit. The catastro of the 32 comunas has about 1.9 million residential rols, 600,000 parking rols and almost 400,000 storage rols. When you buy an apartment with parking and storage, you usually buy three rols, each with its own appraisal and property tax.

## How to find a property's rol by address

This is the most common search, and SII offers it free and without a password:

1. On sii.cl go to **Servicios online → Avalúos y contribuciones de bienes raíces**.
2. Choose **Contribuciones y certificados de avalúo y antecedentes para terceros → Obtener certificado de avalúo o antecedentes utilizando ROL o dirección del bien raíz**.
3. Search by address: the **comuna and street** are enough. Pick the property from the list.
4. You will see the rol and can download the simple fiscal appraisal certificate or the property records document.

In a building the list shows every unit at that address: apartments, parking spaces and storage units. If nothing shows up, try without the number or with the street's old name.

## Can you look up a rol by RUT?

Only for your own properties. With your Clave Tributaria or ClaveÚnica, under **Mis bienes raíces → Consultar antecedentes de bienes raíces**, SII lists the properties registered in your name. There is no public search of rols by someone else's RUT.

## Other places the rol appears

1. On the **fiscal appraisal certificate** or the property tax payment slip.
2. In the **deed** and the certificate of title from the Conservador de Bienes Raíces.
3. By asking the seller or broker: it is public property data and does not reveal who the owner is.

## Fiscal appraisal certificate: simple or detailed

- The **simple** one shows address, use and the total, exempt and taxable appraisal. Anyone can download it free online, without the owner's name.
- The **detailed land and building** one adds areas, construction and exemptions. Online, only the registered owner can get it, with their password. It is also free.

## What the rol tells you

With the rol, the SII catastro gives:

- The **use**: residential, parking, storage, office, retail.
- The **built area** and the **year built**.
- The **fiscal appraisal**, which is not the market price ([we explain how far apart they are](/blog/avaluo-fiscal-vs-precio-venta-santiago)).

![PROMETEO card for rol 3006-45 in Ñuñoa: an apartment of about 44 m² built in 2024, its fiscal appraisal and the comuna's apartment price](/blog/rol-avaluo-sii/ficha-rol-en.webp 1000x1100 "Searching “rol 3006-45 Ñuñoa” on the map opens the card with SII catastro data, the comuna's reference price and what is within walking distance.")

## How to see a property by rol or address on the map

SII gives you the rol and the appraisal. What it does not tell you is what people actually pay in the comuna or what is around the property. That is what the PROMETEO map is for:

1. Type the rol and comuna into the [map](/) search box, for example “rol 3006-45 Ñuñoa”. You can also type the address with its number: under **See the rol of each unit** the card shows, free, the rol and fiscal appraisal of every apartment, office, parking space and storage unit at that address.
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

It appears on the fiscal appraisal certificate, the property tax slip, the deed and the certificate of title. With your SII password you can see it under “Mis bienes raíces”.

### How do I find a property's rol by address?

On sii.cl, in the third-party appraisal certificate search by rol or address: enter the comuna and street, pick the property and you will see its rol. It is free and needs no password. In Greater Santiago you can also type the address with its number into the [PROMETEO map](/): the card shows the rol of every unit, free.

### What are manzana and predio in SII?

They are the two parts of the rol. The manzana is the block number in the SII catastro and the predio is the unit within it. In rol 3006-45, 3006 is the block and 45 the plot.

### Can I look up someone else's rol by their RUT?

No. By RUT you can only see your own properties, after logging in. Other people's properties are searched by address or rol.

### Do parking spaces and storage units have their own rol?

Usually yes. In a building every apartment, parking space and storage unit has its own rol, with its own fiscal appraisal.

### Can I look up a property by rol?

Yes. On the PROMETEO map type the rol and comuna, for example “rol 3006-45 Ñuñoa”, and you will see the card with area, year, appraisal and the comuna's reference price.
`,
  },
};

export default post;

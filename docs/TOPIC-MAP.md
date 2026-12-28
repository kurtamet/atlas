# Карта тем PROMETEO (topic map), декабрь 2026

Цель: закрыть частые вопросы покупателей и инвесторов по Сантьяго так, чтобы на каждый был ответ с нашими данными (SII F2890, каталог SII, слои карты). Каждая опора = хаб (рейтинг или большая статья), кластеры ссылаются на хаб, страницы коммун и карту.

Источники вопросов: поисковая выдача Google и блоки «Похожие вопросы» по испанским запросам, заголовки статей порталов и СМИ Чили (Mercado Libre blog, RE/MAX, Meganoticias, Emol, DF, 24horas, T13), FAQ SII. Автодополнение Google и AnswerThePublic из облака недоступны (сеть закрыта); при желании можно прогнать вручную и дополнить.

Статус: ✅ есть, 🆕 добавлено в этом PR, ⏳ бэклог (по приоритету).

## 1. Цены и стоимость (опора: /blog/precio-m2-santiago-2026)
- ✅ ¿Cuánto cuesta el m² en Santiago? — precio-m2-santiago-2026
- ✅ Comunas con departamentos más baratos — /rankings/comunas-departamentos-baratos-santiago
- ✅ ¿Casa o departamento? — casa-o-departamento-santiago
- 🆕 ¿Cuánto vale mi propiedad? / avalúo fiscal vs valor comercial — avaluo-fiscal-vs-precio-venta-santiago
- 🆕 ¿Cuánto cuesta un estacionamiento / bodega? — precio-estacionamiento-bodega-santiago (12.12)
- 🆕 Precio de oficinas y locales comerciales — precio-oficinas-locales-comerciales-santiago (12.12)
- ✅ ¿Dónde comprar casa en Santiago? — donde-comprar-casa-santiago (21.12)
- ⏳ ¿Cuánto cuesta un terreno en Santiago? (тип W: мало сделок по коммунам, ждать больше данных)

## 2. Выбор коммуны и района (опора: /rankings/mejores-comunas-para-vivir-santiago)
- ✅ Mejores comunas para vivir; más seguras; más verdes; mejor transporte (рейтинги)
- ✅ Сравнения «X vs Y» (/comparar, 26 пар; 22.12 +La Cisterna–Cerrillos, Independencia–Estación Central, Cerrillos–Estación Central, Ñuñoa–San Miguel)
- ✅ Las Condes o Vitacura — las-condes-o-vitacura-donde-comprar-departamento (22.12, таблица {{table:set-a+b+c}})
- ✅ Calidad-precio — comunas-calidad-precio-santiago
- ⏳ Mejores comunas para familias con niños (нужен слой школ/детсадов)
- ✅ Mejores comunas para adultos mayores — mejores-comunas-adultos-mayores-santiago (17.12)
- ✅ Vivir en <comuna>: pros y contras — vivir-en-santiago-centro-pros-contras, vivir-en-nunoa-pros-contras (21.12, таблица {{table:profile-<slug>}}), vivir-en-providencia / la-florida / maipu / san-miguel-pros-contras (24.12), las-condes / macul / penalolen / independencia (28.12); ⏳ следующие: La Reina, Recoleta, Huechuraba, Quilicura, Estación Central, La Cisterna

## 3. Риски (опора: /blog/riesgo-inundacion-remocion-santiago)
- ✅ Inundación, remoción en masa, suelo sísmico; ranking menor riesgo
- 🆕 ¿Nuevo o usado? Antigüedad y norma sísmica — antiguedad-departamentos-comunas-santiago
- ✅ Falla de San Ramón — falla-san-ramon-comprar-propiedad (21.12; без слоя трассы, по отчёту Cámara 2023; когда разлом попадёт в PRMS, обновить)
- ✅ Comunas más calurosas (ARClim, días >30 °C hoy y 2035–2065) — comunas-mas-calurosas-santiago (17.12)
- ✅ Ruido nocturno por comuna (MMA 2023, % expuestos noche/día) — ruido-nocturno-comunas-santiago (17.12)

## 4. Инвестиции (опора: /blog/invertir-departamento-santiago-2026)
- ✅ Ликвидность и профили — invertir-departamento-santiago-2026
- ✅ Transporte y precio — transporte-precio-departamento-santiago
- 🆕 Línea 7 del Metro: precios hoy por comuna — linea-7-metro-precios-comunas
- 🆕 ¿Qué comunas tienen más plusvalía? + Ñuñoa / La Cisterna / Estación Central — plusvalia-comunas-santiago (14.12, из Search Console)
- ⏳ Líneas 8 y 9 del Metro (Puente Alto, La Pintana, La Florida) — тот же формат, когда добавим эти коммуны
- ✅ Comunas emergentes cerca del Metro + как оценить plusvalía района — comunas-emergentes-invertir-departamento-santiago (22.12)
- ⏳ Rentabilidad de arriendo — нет данных по аренде, только с открытой выдачей в отчёте

## 5. Процесс покупки (опора: /blog/como-evaluar-propiedad-santiago)
- ✅ Чеклист с открытыми данными
- 🆕 ¿Qué es el rol de avalúo y cómo buscarlo? — rol-avaluo-sii-buscar-propiedad (12.12)
- ✅ Comprar en verde / en blanco + cómo saber si la inmobiliaria es confiable (LGUC 138 bis, art. 18, декалог SERNAC 12.2026) — comprar-departamento-en-verde-inmobiliaria-confiable (22.12)
- ✅ Rol: статья расширена под «rol por dirección / por RUT / manzana y predio / certificado detallado» (22.12)
- ⏳ Contribuciones (17.12 отложено: цифры меняются каждый семестр, плюс обсуждается отмена налога на основное жильё; писать, когда будет ясность): cómo se calculan sobre el avalúo (только общие правила и ссылки на SII, без цифр, которые устаревают)
- ⏳ Gastos de compra (notaría, CBR, tasación) — общая тема, слабая связь с нашими данными, низкий приоритет; 21.12 источники расходятся по суммам (только частные сайты), нужен официальный тариф CBR

## Из Search Console (14.12.2026, 28 дней: 11 кликов, 193 показа)
- Главный кластер запросов: **plusvalía** (комуны с лучшей plusvalía, «comprar en pozo», Ñuñoa vs La Cisterna vs Estación Central, barrios del centro). Закрыто статьёй про plusvalía + 3 новыми сравнениями.
- **Безопасность**: «comunas más peligrosas», «conchalí es peligroso». Рейтинг безопасности переименован в «más seguras y más peligrosas», добавлен вопрос в FAQ.
- **Rol/avalúo**: «rol sii», «avaluo fiscal por rol», «mapas de roles sii», «sii avaluo fiscal detallado». Заголовок статьи про rol переписан под эти запросы.
- ⏳ Barrios del centro de Santiago (Lastarria, Barrio Brasil, Santa Isabel...): где покупать квартиру. Нужны наши зоны ~600 м с названиями районов.
- ✅ Departamentos de lujo: segmento alto por p75 — departamentos-lujo-santiago-segmento-alto (17.12)
- ⏳ Повторять разбор выгрузки раз в месяц.

## Из Search Console (22.12.2026, 3 месяца: 16 кликов, 769 показов)
- Показы ×10 за неделю (13→150/день), CTR упал из‑за состава: ~32% показов запросов — англ. мусор «noisy/dangerous X near me» (боты, ноль ценности), ~29% — длинные разговорные вопросы (AI‑режим Google, кликов почти нет), мобильный CTR 0,45% против 4,4% на ПК.
- Реальные кластеры: rol/avalúo по адресу (43 запроса, страница на 17‑й позиции), plusvalía в «emergentes» (La Cisterna, Cerrillos, Estación Central, Independencia), Las Condes vs Vitacura, «inmobiliaria confiable», «en pozo/en verde», cap rate.
- Главная: title был «Cada lugar, en contexto» (не объясняет сервис) → «mapa de precios y riesgos de propiedades en Santiago», описание начинается с «Gratis».
- ⏳ Идея: показывать роли юнитов здания бесплатно (сейчас в платном отчёте) — самый частый запрос; решение за Александром.

## 404 из Search Console (24.12.2026)
- 26 адресов вида /comunas/la-cisterna12 — это React-ключ `href + i` у столбиков графиков (BarChart): ключ попадал в RSC-данные страницы, и Google принял его за ссылку. Ключ заменён на индекс, со старых адресов стоит 301 на коммуну (next.config.ts).
- /mes и /month — строка «/mes» (суффикс цены) в переводах, которые уходят в каждую страницу. Заменено на «al mes» / «per month», 301 на /pricing.
- Правило: не класть строки, похожие на путь («/что-то»), в React key и в тексты интерфейса.

## «Заблокировано в robots.txt» (28.12.2026)
- В robots.txt были закрыты /account, /admin, /report. Ссылка на /account стоит в шапке каждой страницы, поэтому Google находил её и показывал как заблокированную. Теперь закрыт только /api/, а эти страницы Google может открыть и увидеть noindex (уйдут в «Исключено тегом noindex», это нормально).

## Правило
Новая статья = вопрос из карты + наша цифра + ссылки на хаб, страницы коммун и карту + блок FAQ (в схему FAQPage) + хотя бы одна картинка: график {{chart:key}} (src/lib/seo/charts.ts) и/или скриншот карты `![alt](/blog/<slug>/file.webp WxH "подпись")` в public/blog/<slug>/, ES и EN отдельно. Раз в месяц сверять с запросами в Search Console и двигать бэклог.

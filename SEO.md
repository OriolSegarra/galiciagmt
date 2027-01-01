# SEO.md — Cómo ganamos posiciones en Google

Objetivo: que galiciagmt.es sea **la referencia** (top 3, idealmente nº 1) en las búsquedas sobre la hora de Galicia, en gallego y en castellano. Nadie puede garantizar el nº 1; lo que sí depende de nosotros es publicar la mejor respuesta, técnicamente impecable, y conseguir que otros la enlacen.

## Palabras clave objetivo
Revisar la lista el día 1 de cada mes (añadir/quitar según `seo-posicions.md` y PostHog).

| # | Búsqueda | Idioma | Página que debe posicionar | Intención |
|---|---|---|---|---|
| 1 | hora de Galicia Portugal; en Portugal es una hora menos que en España | es | `/es/articulos/portugal-y-canarias/` | Informativa |
| 2 | por qué Galicia no tiene la hora de Portugal | es | `/es/articulos/galicia-al-oeste-de-greenwich/` | Informativa |
| 3 | huso horario Galicia | es | `/es/` | Informativa |
| 4 | fuso horario Galicia | gl | `/` | Informativa |
| 5 | a que hora amence en Galicia | gl | `/ferramentas/amencer/` | Herramienta |
| 6 | a qué hora amanece en Galicia | es | `/es/herramientas/amanecer/` | Herramienta |
| 7 | amanecer Santiago de Compostela / Vigo / A Coruña horario | es | `/es/herramientas/ano/` | Herramienta |
| 8 | cambio de hora Galicia | es | artículo de actualidad del cambio de hora vigente | Estacional |
| 9 | cambio de hora 1940 Franco | es | `/es/articulos/por-que-cambiamos-de-hora-en-1940/` | Informativa |
| 10 | horario de verano permanente Galicia amanecer 10 | es | artículo del cambio de hora | Estacional |
| 11 | Galicia GMT | gl/es | `/` | Marca |
| 12 | moción cambio de hora concello | gl/es | `/mocion/` | Campaña |
| 13 | a que hora amence en <concello> / a qué hora amanece en <concello> (Fisterra, Sanxenxo…) | gl/es | `/ferramentas/concello/`, `/es/herramientas/concello/` | Herramienta (añadida 23/11/2026; volumen sin medir, competencia: calculadoras genéricas) |
| 14 | quién puede cambiar la hora de Galicia; quen pode cambiar a hora de Galicia | es/gl | `/es/articulos/quien-puede-cambiar-la-hora-de-galicia/`, `/artigos/quen-pode-cambiar-a-hora-de-galicia/` | Informativa (añadida 3/12/2026; volumen sin medir: 1 impresión en Search Console) |
| 15 | día más corto del año 2026; a qué hora amanece y anochece el 21 de diciembre; día máis curto do ano 2026 | es/gl | `/es/articulos/dia-mas-corto-del-ano-2026/`, `/artigos/dia-mais-curto-do-ano-2026/` | Estacional (añadida 7/12/2026; pico 15-22/12; competencia: medios generalistas) |
| 16 | argumentos en contra de cambiar la hora (Galicia); argumentos en contra de cambiar a hora | es/gl | `/es/articulos/los-contraargumentos/`, `/artigos/os-contraargumentos/` | Informativa (añadida 6/12/2026; volumen sin medir, 0 impresiones en Search Console) |
| 18 | hora en Galicia; qué hora es en Galicia; hora Galicia España | es/gl | `/es/herramientas/hora/`, `/ferramentas/hora/` | Herramienta (añadida 1/1/2027; más de 400 impresiones en diciembre, que hoy recibe `/es/` en posición 10; competencia: time.is, time.now, 24timezones) |
| 19 | cuándo cambia la hora 2027; cambio de hora 2027 (marzo, octubre, España) | es/gl | por crear (N-12) | Estacional (añadida 1/1/2027; el autocompletado ya la ofrece con 10 variantes) |
| 20 | a qué hora amanece en febrero / marzo (en España, Madrid, Barcelona) | es/gl | por crear (N-16) | Estacional (añadida 1/1/2027; 10 variantes en el autocompletado para febrero) |
| 17 | cuándo empiezan a alargarse los días; cuándo empieza a anochecer más tarde; cando empezan a medrar os días | es/gl | `/es/articulos/cuando-empiezan-a-alargarse-los-dias/`, `/artigos/cando-empezan-a-medrar-os-dias/` | Estacional (añadida 29/12/2026; autocompletado de Google consultado el 27/12/2026: 10 y 7 variantes en castellano, 1 en gallego; pico previsible diciembre-enero; competencia: prensa generalista y tiempo.com) |

## Cómo medimos posiciones (cada lunes)
Sin Search Console vía MCP, medimos con Firecrawl:
- `firecrawl_search` con `query` = la búsqueda, `location: "Spain"`, `limit: 20`, `sources: ["web"]`, `highlights: false`.
- Posición = `position` del primer resultado cuyo `url` contenga `galiciagmt.es` (o `—` si no está en el top 20).
- Anota la fila en `seo-posicions.md` (una columna por semana) y quién está en el nº 1.
- Firecrawl no es Google exacto: úsalo como tendencia, no como verdad absoluta. Si Oriol pega datos de Search Console en Slack, esos mandan.

## Datos reais de Google (Search Console API)
Fonte principal cando estea configurada; Firecrawl queda como complemento.
- Script: `node scripts/gsc.mjs` (consultas, 28 días), `--dim page`, `--dim query,page`, `--days 7`, `--sitemaps`.
- Necesita a variable de contorno `GSC_SERVICE_ACCOUNT_JSON` (conta de servizo de Google Cloud con permiso de lectura na propiedade `sc-domain:galiciagmt.es`). Se falta, o script dío e segues con Firecrawl.
- Indexación: `node scripts/gsc.mjs --inspect /ruta/,/outra/` dá o estado e a data do último rastrexo. **Antes de medir un cambio, comprobar que Google volveu pasar pola páxina despois de publicalo**; os 28 días contan desde ese rastrexo.
- Cada luns: garda a táboa de consultas en `seo-posicions.md` (sección "Search Console") e compara coa semana anterior.
- **Oportunidades** = consultas con moitas impresións e posición 5-20: mellorar título, primeiro parágrafo e ligazóns internas desa páxina. Consultas con impresións e sen páxina boa = artigo ou páxina nova.

## Investigación de palabras clave (gratis)
- **Autocompletado de Google** vía Firecrawl (`firecrawl_scrape` con `formats: ["rawHtml"]`):
  `https://suggestqueries.google.com/complete/search?client=firefox&hl=es&gl=es&q=<termo>` (e `hl=gl` para galego).
  Proba o termo só e con prefixos ("por que", "cando", "a que hora", "<cidade>") e sufixos (a, b, c…). O que aparece é o que a xente busca de verdade.
- **Competencia**: `firecrawl_search` da búsqueda (ubicación España, top 10). Mira títulos, que preguntas responden e que formato gaña (ferramenta, noticia, explicación). Se gaña unha calculadora, a nosa resposta debe ser unha ferramenta mellor; se gaña prensa, unha peza máis completa e citable.
- **"A xente tamén pregunta"**: busca a pregunta exacta e recolle as preguntas relacionadas que aparezan nos resultados para a FAQ.
- Rexistra as palabras novas e o seu volume aproximado (alto/medio/baixo segundo autocompletado e competencia) en `SEO.md` → táboa de palabras clave, o día 1 de cada mes.

## Reglas on-page (el verificador las revisa en cada página nueva o tocada)
- **Título** (`titulo`): contiene la palabra clave principal, ≤ 60 caracteres si es posible, sin clickbait.
- **Entradilla** (se usa como meta description): responde la pregunta en la primera frase, 120-160 caracteres ideal.
- **Primer párrafo**: da la respuesta directa (Google premia responder pronto). Luego el detalle y las fuentes.
- **Slug** corto y descriptivo, en el idioma de la página.
- **Enlaces internos**: cada pieza nueva enlaza al menos 2 piezas existentes y recibe al menos 1 enlace desde una existente (la home o un artículo relacionado). Las herramientas se enlazan con estado preconfigurado cuando aporte.
- **Pareja gl/es** siempre (hreflang ya lo genera `Base.astro`).
- **Imagen/visual** cuando tenga sentido (ver "Prioridad: que se vea" en `CLAUDE.md`).
- Nada de relleno ni repetir la palabra clave artificialmente: escribimos para personas.

## Técnico (revisar el día 1 de cada mes)
- `sitemap-index.xml` y `robots.txt` responden 200; las páginas nuevas aparecen en el sitemap.
- Cada página tiene `<title>`, `description`, `canonical` y `og:image` correctos.
- Datos estructurados (JSON-LD): `Article` en artículos, `FAQPage` en la FAQ, `WebApplication` en herramientas (idea #SEO-1 en `ideas.md`).
- Velocidad: las páginas siguen siendo estáticas y ligeras; no añadir dependencias pesadas.

## Calendario estacional (lo más importante para el tráfico)
Los picos de búsqueda llegan con los cambios de hora: **último domingo de marzo** y **último domingo de octubre**.
- **3 semanas antes**: actualizar (`actualizado:`) la pieza del cambio de hora con las fechas nuevas y datos de la herramienta; revisar enlaces internos hacia ella desde la home.
- **1 semana antes**: pieza de actualidad o actualización con lo último (UE, Gobierno, Xunta), y la guía de prensa al día.
- **Semana del cambio**: no tocar estructura; solo correcciones.

## Enlaces entrantes (lo que más pesa y no podemos hacer solos)
El agente **no escribe a nadie** (regla fija 3). Lo que sí hace:
- Mantener `prensa/` / guía de prensa con datos citables y gráficos descargables (los medios enlazan a quien cita bien).
- Cada mes, preparar en `enlaces.md` una lista corta de **oportunidades** (medios que han publicado sobre el tema, Wikipedia gl/es, blogs de divulgación, concellos) con el texto que Oriol podría enviar. **Oriol decide y envía.**
- Avisar en Slack cuando una noticia reciente sea buena ocasión para que Oriol contacte con un medio.

## Palabras nuevas (1/11/2026, autocompletado de Google, es)
- "a qué hora amanece en <ciudad>": sugerencias de Madrid, Mallorca, Gran Canaria, Valencia, Sevilla, Málaga, Cantabria. Se busca por ciudad en toda España -> páginas por ciudad (N-1). Volumen: medio.
- "hora galicia hoy", "galicia hora actual", "hora amanecer galicia", "hora atardecer galicia": consultas de hora actual y de sol -> página de hora actual (N-2). Volumen: medio.
- "cuándo es el cambio de hora en galicia": estacional, preparar desde el 7/3/2027 (cambio el 28/3/2027).

## Palabras nuevas (1/12/2026, autocompletado de Google, es)
- "día más corto del año 2026 españa", "dia mas corto del año a que hora anochece", "día más corto del año en Madrid/Barcelona/Valencia": estacional (pico 15-22/12). Ninguna página nuestra lo responde -> N-8 (página del 21/12 con tabla de 52 ciudades). Volumen: alto en diciembre.
- "a que hora amanece en diciembre (en galicia / en españa / en madrid / en barcelona)": estacional; mismo destino (N-8) y enlaces a las páginas por ciudad. Volumen: medio.
- "solsticio de invierno 2026 españa": informativa; responder la fecha y hora del solsticio con fuente oficial (IGN/OAN) en N-8. Volumen: alto, competencia fuerte (medios).
- "amanecer más tardío del año": sin sugerencias; tratarlo como sección dentro de N-8, no como página.
- Revisión técnica 1/12: build OK (159 páginas), sitemap generado, JSON-LD con logo PNG desde el 29/11. Pendiente: Rich Results Test (no accesible desde el contenedor; Oriol).

## Palabras nuevas y revisión técnica (1/1/2027)
- "hora en galicia": "…españa", "…españa ahora", "…ahora", "…ourense", "hora en vigo/lugo galicia", "hora solar en galicia". Volumen: medio; competencia: relojes mundiales. -> N-14.
- "cambio de hora 2027": "…españa", "…marzo", "…octubre", "…verano", "…primavera", "…cuando es"; "cuando cambia la hora 2027". Volumen: alto en marzo y octubre. Google tarda semanas en volver a pasar por nuestras páginas: publicar a finales de enero, no en marzo. -> N-12.
- "a que hora amanece en febrero": con año, Madrid, Barcelona, España. Sin variante de Galicia. Volumen: medio. -> N-16.
- Gallego: "a que hora amence" no tiene sugerencias propias; Google ofrece las castellanas.
- Técnico: build OK (165 páginas), sin enlaces internos rotos, todas con título, descripción, canonical, hreflang y og:image, ningún título repetido. `robots.txt` y sitemap responden 200; Search Console leyó el sitemap el 31/12, sin errores.
- **El sitemap no lleva `lastmod`**: Google no sabe qué páginas han cambiado. -> N-15.
- **Último rastreo de Google** (inspección de URL): portugal-y-canarias es 14/12, herramienta es 10/12, Lugo 10/12, A Coruña 10/12, Pontevedra 12/12, Vigo 22/12, `/es/` 14/12, hora es 15/11; los-contraargumentos, el-colegio-a-oscuras, quien-puede-cambiar y preguntas-frecuentes, 23/10. `/es/herramientas/mapa/`, descubierta pero sin indexar. El artículo de los días que se alargan se rastreó el 30/12, al día siguiente de publicarse. Consecuencia: los cambios de SEO-2 (22/12), SEO-5 (25/12) y SEO-6 (26/12) no han llegado a Google en las páginas comprobadas y no se pueden medir todavía.
- Pendiente de Oriol: pedir la indexación en Search Console (la API no lo permite) y Rich Results Test.

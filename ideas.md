# ideas.md — Backlog

Puntuación: **Impacto** (1-5) × **Facilidad** (1-5, 5 = muy fácil) = **Prioridad**. Se trabaja de mayor a menor salvo el ritmo de AGENTE_NOCHE.md (lunes = herramienta o pieza grande; día 1 = revisión estratégica).
Estados: `pendiente` · `en curso` · `bloqueada` · `programada AAAA-MM-DD` · `hecha AAAA-MM-DD` · `descartada (motivo)`.

Última revisión: **2026-12-01** (revisión estratégica mensual). Diagnóstico: hay contenido de sobra (159 páginas, 6 herramientas); lo que falta es que Google haga clic, que la gente lo comparta y poder medirlo. Diciembre: menos piezas nuevas, más CTR, temporada del solsticio y auditoría de credibilidad del texto antiguo.

**Orden de trabajo de diciembre**: 2/12 N-9 (snippets de la herramienta y la home) → 3/12 N-11 auditoría (quien-puede-cambiar) → 4-5/12 SEO-2 (como-funciona-el-reloj) → **lunes 7/12 N-8 (día más corto del año, publicar como tarde el 10/12)** → N-11 auditorías → N-13 moción descargable → lunes 14/12 #13 OG por artículo o #5 test → del 18 al 22/12 solo correcciones en N-8 → N-10 si sale el estudio de la Comisión. Calendario: cambio de hora 28/3/2027, preparar desde el 7/3 (N-12).

## Pendientes (ordenadas por prioridad)

| # | Idea | Tipo | Imp. | Fac. | Prio. | Estado | Notas / por qué esta puntuación |
|---|---|---|---|---|---|---|---|
| N-7 | **Arreglar la medición de PostHog**: Oriol activa *Cookieless tracking* (Settings > Web analytics) y el agente cambia `Analytics.astro` a `cookieless_mode: 'always'` | Web | 5 | 5 | 25 | bloqueada (Oriol, desde el 16/11) | Sin esto «visitantes» = cargas de página y no sabemos si alguien pasa de la home. No tocar el código antes del ajuste |
| N-8 | **Día más corto del año 2026 en España: a qué hora amanece y anochece** (gl/es): fecha y hora del solsticio con fuente oficial, tabla de las 52 ciudades el 21/12 (amanecer, puesta, horas de luz) con hora actual y de Portugal, gráfico SVG este-oeste, sección «el amanecer más tardío no es el 21/12 sino a primeros de enero», enlaces a cada página por ciudad | Artículo/visual | 5 | 4 | 20 | hecha 2026-12-08 (borrador del 7/12 publicado); enlazada desde la home y las 104 páginas por ciudad el 13/12 | Nueva 1/12. Autocompletado: «día más corto del año 2026 españa», «…a qué hora anochece», «a qué hora amanece en diciembre en galicia». Encaja con «el desfase no es igual en toda España». Gancho natural para que Oriol lo difunda el 21/12 |
| N-9 | **CTR de los snippets**: reescribir `title`/meta description de `/es/herramientas/amanecer/` (112 impr., pos. 7,7, 0 clics) y de `/es/` (24 impr., pos. 6,3, 0 clics) para que prometan la respuesta concreta | Web/SEO | 4 | 5 | 20 | hecha 2026-12-02 (medida 30/12: herramienta 0 → 5 clics, CTR 0,6 %; /es/ 1 clic, 0,2 %; insuficiente, ver `seo-posicions.md`) | Nueva 1/12. Estamos en top 10 y nadie hace clic: el problema es el snippet, no la posición. Medir en 3-4 semanas con `gsc.mjs --dim page` |
| N-11 | **Auditoría de credibilidad del texto antiguo**: pasar el verificador sobre el archivo completo (no solo el diff) de las piezas de septiembre-octubre aún no revisadas: como-funciona-el-reloj, los-contraargumentos, cambio-de-hora-octubre-2026, partidos, mocion, preguntas-frecuentes (la respuesta «quién puede cambiar» dice que Canarias cambia «una hora antes»: es el mismo instante, 1:00 local frente a 2:00). Una por noche, corrigiendo con `actualizado:` | Web | 5 | 4 | 20 | hecha 2026-12-10 (quien-puede-cambiar 3/12; preguntas-frecuentes 4/12; como-funciona-el-reloj 5/12; los-contraargumentos 8/12; cambio-de-hora-octubre-2026 9/12; partidos 10/12) | Nueva 1/12. El 28/11 la revisión completa encontró en portugal-y-canarias un error publicado desde septiembre («latitud parecida»). La credibilidad es el activo principal |
| N-12 | **Campaña del cambio de hora de marzo 2027** (28/3): actualizar el artículo del cambio de hora y la guía de prensa, bloque en la home, palabras «cuándo cambia la hora 2027», «cambio de hora marzo 2027 galicia» | Artículo/SEO | 5 | 4 | 20 | programada 2027-03-07 | Nueva 1/12 (sale del calendario de `SEO.md`). Es el pico de búsquedas del año |
| SEO-2 | **Títulos y entradillas** contra `SEO.md`: portugal-y-canarias hecha 22/12 (partía de 1.057 impr., pos. 8,0, 0 clics en 23/11-20/12; medir hacia el 19/1); los-contraargumentos hecha 8/12 (como-funciona-el-reloj: entradillas 5/12) (quien-puede-cambiar hecha 3/12; combinar con N-11 cuando toque el mismo archivo) | Web/SEO | 4 | 4 | 16 | hecha 2026-12-22 (hechas en noviembre: portugal-y-canarias, herramienta amanecer, galicia-al-oeste, 1940, amaneceres-tardios, 104 páginas por ciudad, el-colegio-a-oscuras) | Baja de 20 a 16: las páginas que quedan tienen muy pocas impresiones |
| SEO-5 | **«A qué hora amanece en Galicia»** y variantes («a q hora amanece en galicia», «…en invierno»): ver qué página las responde y mejorarla (respuesta en el primer párrafo, título) | Web/SEO | 4 | 4 | 16 | hecha 2026-12-25 (medir hacia el 22/1) | Nueva 24/12. Search Console 25/11-22/12: 21 impr. (pos. 7,4), 18 (10,7) y 6 (6,3), 0 clics. No mezclar con la medición de N-9 (30/12) |
| SEO-6 | **Salida y puesta de sol de hoy en cada página por ciudad** (reutilizar `src/lib/hoxe.ts`) | Web/SEO | 4 | 4 | 16 | hecha 2026-12-26 (medir hacia el 23/1) | Nueva 25/12. Lugo 320 impr. (8,8), A Coruña 243 (10,9), Pontevedra 219 (9,7) en 26/11-23/12; esas páginas no dan la hora de hoy |
| FIX-3 | **Pasar de 2026 a 2027** las herramientas con el año fijo (`ANO = 2026` en `CidadeAmencer.astro`, `ToolConcello.astro` y `ToolAmencer.astro`): tablas mes a mes, días con amanecer tardío, gráfico anual y textos que citan esas cifras | Web | 4 | 4 | 16 | hecha 2026-12-30 (el año está en `ANO_DATOS`, `src/config.ts`; repetir en diciembre de 2027) | Nueva 26/12. Desde el 1/1 las páginas por ciudad mostrarán «hoy» de 2027 junto a tablas de 2026 (van etiquetadas con el año, no es un error) |
| PREC-1 | **Precisión de `src/lib/sol.ts`**: pasar al método completo de la NOAA (ya escrito en `scripts/medran.ts`) y revisar las cifras publicadas que salen de él (recuentos de días, tablas, figuras, PDF) | Web | 4 | 3 | 12 | hecha 2026-12-30 (recuentos sobre la hora truncada: Santiago 113 en 2026, 118 en 2027) | Nueva 27/12. La fórmula abreviada va 1-2 min tarde en febrero-marzo: dentro del margen que declaramos, pero mueve hasta 2 días las fechas de un umbral. **28/12**: comparada con el método completo en 52 ciudades y 365 días, se desvía hasta 2 min en el amanecer y hasta 3 en la puesta (395 de 18.980), más que el «±1-2 min» que declaramos. El método completo hay que usarlo **truncando** los minutos, no redondeando: con redondeo, el 9:01 de Santiago del 21/12 pasaría a 9:02; truncando coincide con timeanddate (diferencia máxima encontrada: 1 min). Días con amanecer después de las 8:30 en Santiago: 114 → 115 (2026) y 120 (2027). Hacer también: revisar cada texto con cifras de `sol.ts` |
| SEO-7 | **«Cuándo empiezan a alargarse los días»** (gl/es) | Artículo/visual | 4 | 4 | 16 | hecha 2026-12-29 (medir hacia el 26/1) | Nueva 27/12. 10 variantes en el autocompletado y ninguna página que respondiera |
| N-13 | **Moción descargable** (.pdf y .docx, gl/es) desde `/mocion/`, generada en build o con script, con fuentes | Campaña | 4 | 4 | 16 | hecha 2026-12-11 | Cierra lo que faltaba de #2/#24. Los concellos necesitan algo que adjuntar, no una URL |
| N-10 | **«Onde estamos»**: página actualizable con el estado de COM(2018) 639, el Consejo y el estudio de la Comisión (previsto para finales de 2026 según el Consejo; ver `fontes/noticias-2026-11-26.md`) | Artículo | 4 | 4 | 16 | pendiente (disparador: noticia del estudio) | Sustituye a #11. Si el estudio sale en diciembre, pasa a prioridad 1 como actualidad |
| 13 | Imagen OG por artículo | Web | 4 | 3 | 12 | hecha 2026-12-14 | `node scripts/og.ts` → `public/og/{gl,es}/<slug>.png`. El build no la genera: ejecutar el script al crear o retitular un artículo (sin PNG se usa og.png) |
| 5 | **Test: ¿cuánto te afecta el desfase?** (5 preguntas: hora de despertar, cronotipo, trabajo) | Herramienta | 4 | 3 | 12 | hecha 2026-12-21 (`/ferramentas/desfase/`) | No es diagnóstico médico; sin guardar datos. Candidata a un lunes de enero |
| 18 | Hoja de datos de 1 página (PDF) para imprimir | Campaña | 3 | 4 | 12 | hecha 2026-12-12 | `scripts/folla.ts` → `/descargas/folla-datos-{gl,es}.pdf`, enlazada desde /prensa/ |
| 28 | Dossier para Xunta/Parlamento: opciones, costes y calendario de trámite (sin atribuir posturas) | Campaña | 4 | 3 | 12 | hecha 2026-12-15 | Hecho como sección «Lo que costaría» dentro de `/partidos/` (opciones y trámite ya estaban). No hay cifra pública de coste: ver `fontes/custos-cambio-de-fuso.md` |
| 29 | Serie ritmo circadiano y mitad oeste (petición de Oriol 1/10): siguiente pieza, economía/productividad con fuentes españolas | Artículo | 4 | 3 | 12 | en curso (reloj del cuerpo 2/10, colegio 8/10) | Baja de 20 a 12: falta un dossier de fuentes españolas sólido; necesita investigador antes |
| 10 | La frontera del Miño: vivir con una hora de diferencia (Tui–Valença) | Artículo | 4 | 3 | 12 | bloqueada (16/12: sin fuente de problemas horarios ni cifra oficial de trabajadores) | Dossier en `fontes/fronteira-minho.md`: tráfico OTEP firme; falta lo demás. No reabrir sin una pista nueva |
| 30 | Ilustrar los artículos que aún no tienen figura propia | Web | 3 | 4 | 12 | hecha 2026-12-24 (17/12: os-contraargumentos; 19/12: amenceres-tardios, calendario de amaneceres tardíos en 10 ciudades; 20/12: 1940, hora legal 1901-2026; 23/12: quen-pode-cambiar, quién decide y quién puede pedir; 24/12: FAQ, cuatro horarios). La guía de prensa sigue sin figura: hacerla con N-12 | Revisar uno a uno al hacer N-11 |
| 6 | Mapa de apoyos (concellos/entidades con acuerdo o declaración pública enlazada) | Herramienta | 5 | 2 | 10 | bloqueada (no hay ningún apoyo público documentado) | No crear la página vacía |
| 20 | Accesibilidad y rendimiento: auditoría Lighthouse | Web | 2 | 4 | 8 | hecha 2026-12-16 | 8 de 9 páginas a 100 en las 4 categorías; ver `auditoria-lighthouse-2026-12-16.md` |
| N-5 | Comprobar el evento `sinatura_enviada` con la primera firma real | Web | 4 | 4 | 16 | bloqueada (depende de N-7 y de que haya una firma) | Revisada 17/11 sin fallo |

## Descartadas en esta revisión
- **#14** Portugal 1992-1996 en profundidad: la consulta ya la cubre portugal-y-canarias (169 impresiones); poco valor añadido.
- **#11** Seguimiento UE: absorbida por N-10.

## Hechas (resumen)
| Fecha | Idea |
|---|---|
| 2026-12-31 | FIX-3 (resto): figuras anuales de Santiago y recuentos de los contraargumentos a 2027. Sigue en 2026 la figura de tres horarios (artículo del cambio de octubre de 2026): decidir con N-12 |
| 2026-12-30 | FIX-3 y PREC-1: herramientas a 2027 con la fórmula solar completa; cifras de 11 artículos, figuras y PDF al día |
| 2026-12-29 | SEO-7 «Cuándo empiezan a alargarse los días» (gl/es), con figura y tabla de 12 ciudades |
| 2026-12-26 | SEO-6 salida y puesta de sol de hoy y de los seis días siguientes en las 104 páginas por ciudad |
| 2026-12-25 | SEO-5 salida y puesta de sol de hoy en Galicia (herramienta de amaneceres) |
| 2026-12-24 | #30 figura de los cuatro horarios en Santiago (FAQ) |
| 2026-12-23 | #30 (parcial) figura de quién decide la hora oficial y quién puede pedirla |
| 2026-12-22 | SEO-2 título, entradilla y primer párrafo de portugal-y-canarias (gl/es) |
| 2026-12-21 | #5 test del desfase horario (jet lag social MCTQ, reloj frente al sol, salir de noche) |
| 2026-12-20 | #30 (parcial) figura de la hora legal de España 1901-2026 (1940) |
| 2026-12-19 | #30 (parcial) figura de los días con amanecer tardío en 10 ciudades (amaneceres tardíos) |
| 2026-12-18 | N-8 corrección: nota sobre el redondeo de las horas de luz en la tabla (A Coruña 8 h 58) |
| 2026-12-17 | #30 (parcial) figura de la puesta de sol en Santiago (hora actual vs. Lisboa) en los contraargumentos |
| 2026-12-16 | #20 auditoría Lighthouse (contraste, PostHog diferido, preload de la fuente, dimensiones de figuras) |
| 2026-12-15 | #28 costes en /partidos/ («Lo que costaría: qué está estudiado y qué no») |
| 2026-12-14 | #13 imagen Open Graph por artículo (24 PNG) |
| 2026-12-13 | Enlaces a N-8 (día más corto) desde la home y las 104 páginas por ciudad |
| 2026-12-12 | #18 hoja de datos en una página (PDF gl/es) |
| 2026-12-10 | N-11 (6/6) auditoría de /partidos/ + tabla «Santiago con cada opción» (N-11 cerrada) |
| 2026-12-09 | N-11 (5/6) auditoría de cambio-de-hora-octubre-2026 (consulta 2018: 70 % Alemania, 54 % prefería verano) |
| 2026-12-08 | N-8 día más corto del año 2026 y N-11 (4/6) los-contraargumentos + SEO-2: borradores del 6 y 7/12 publicados |
| 2026-12-06 | N-11 (4/6) los-contraargumentos: hecha en borrador, sin publicar (NO APTO a la 2ª) |
| 2026-12-05 | N-11 (3/6) auditoría de como-funciona-el-reloj (Gibson y Shrader: solo EE. UU.) |
| 2026-12-04 | N-11 (2/6) auditoría de preguntas-frecuentes |
| 2026-12-03 | N-11 (1/6) auditoría de quien-puede-cambiar + SEO-2 de esa página |
| 2026-12-02 | N-9 snippets de la herramienta de amaneceres y la home |
| 2026-11-30 | #15 como herramienta «¿Mañana o tarde?» (`/ferramentas/luz/`) |
| 2026-11-29 | N-4 logo PNG en JSON-LD (falta Rich Results Test, Oriol) |
| 2026-11-25 | #1 buscador de los 313 concellos (`/ferramentas/concello/`) · FIX-2 margen «±1-2 min» |
| 2026-11-16 | #3 kit de prensa (`/prensa/`) |
| 2026-11-14 | N-6 piezas del 25/10 puestas al día para 2027 |
| 2026-11-12 | N-3 textos de difusión para Oriol (`enlaces.md`) |
| 2026-11-06 | N-2 hora actual Galicia/Portugal (`/ferramentas/hora/`) |
| 2026-11-04 | SEO-4 «Ler tamén» y enlaces internos |
| 2026-11-03 | N-1/SEO-3 páginas por ciudad (52 × gl/es) |
| 2026-10-29 | FIX-1 correcciones del verificador del 25/10 |
| 2026-10-24 | SEO-1 datos estructurados JSON-LD |
| 2026-10-23 | #4 formulario Tally en Asínao · #17 `/partidos/` |
| 2026-10-21 | #23 imágenes PNG para compartir |
| 2026-10-20 | #26 guía de prensa del cambio de hora |
| 2026-10-17 | #12 FAQ |
| 2026-10-12 | #22/#9 «Tu año de amaneceres» (`/ferramentas/ano/`) |
| 2026-10-08 | #8 el colegio a oscuras |
| 2026-10-07 | #27 enlaces con estado preconfigurado |
| 2026-10-06 | #24/#25 enlaces a la moción y auditoría de menú |
| 2026-10-05 | #21 mapa de España (`/ferramentas/mapa/`) |
| 2026-09-30 | #2 moción modelo (`/mocion/`) |
| 2026-09-29 | #7 quién puede cambiar la hora de Galicia |
| 2026-09-28 | Herramienta de amaneceres · artículo del cambio de hora del 25/10/2026 |
| 2026-09-27 | Lanzamiento: home, 5 artículos, Asínao, O proxecto, /ia |

Descartadas antes: #16 newsletter (1/11: sin audiencia; reabrir con >50 visitantes/semana), #19 Irlanda/Reino Unido (1/11: poco tráfico potencial).

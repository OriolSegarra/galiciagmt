# ideas.md — Backlog

Puntuación: **Impacto** (1-5) × **Facilidad** (1-5, 5 = muy fácil) = **Prioridad**. Se trabaja de mayor a menor salvo el ritmo de AGENTE_NOCHE.md (lunes = herramienta o pieza grande; día 1 = revisión estratégica).
Estados: `pendiente` · `en curso` · `bloqueada` · `programada AAAA-MM-DD` · `hecha AAAA-MM-DD` · `descartada (motivo)`.

Última revisión: **2027-01-01** (revisión estratégica mensual). Diagnóstico: en diciembre Google nos dio 21 clics (4 en noviembre) y 8 veces más impresiones, pero en los puestos 7-10. Dos causas que no habíamos visto: Google tarda semanas en volver a nuestras páginas (no ha leído los cambios del 22 al 26/12) y «hora en Galicia» cae en la home, que no es la página que da la hora. Además, la UE puede debatir el fin del cambio de hora en febrero y votarlo en junio.

**Orden de trabajo de enero**: 2/1 N-15 (`lastmod`, que ayuda a todo lo demás) → 3/1 N-14 (hora en Galicia) → **lunes 4/1 N-10 (en qué punto está la UE)** → N-17 → lunes 11/1 N-16 (amanecer mes a mes) → investigación de #29 → **lunes 25/1 N-12, fase 1 (cuándo cambia la hora en 2027)** → mediciones cuando Google haya vuelto a pasar. El resto de noches, revisión completa de un artículo.

## Pendientes (ordenadas por prioridad)

| # | Idea | Tipo | Imp. | Fac. | Prio. | Estado | Notas / por qué esta puntuación |
|---|---|---|---|---|---|---|---|
| N-15 | **`lastmod` en el sitemap**, con la fecha real de cada artículo (`actualizado` o `data`) y, en las herramientas, la del último cambio de contenido; nunca la del build | Web/SEO | 5 | 5 | 25 | pendiente (2/1) | Nueva 1/1. El sitemap no dice qué ha cambiado y hay páginas sin rastrear desde octubre |
| N-7 | **Arreglar la medición de PostHog**: Oriol activa *Cookieless tracking* (Settings > Web analytics) y el agente cambia `Analytics.astro` a `cookieless_mode: 'always'` | Web | 4 | 5 | 20 | bloqueada (Oriol, desde el 16/11) | Baja de 25 a 20: Search Console ya permite decidir; sin esto no sabemos si alguien pasa de la primera página. No tocar el código antes del ajuste |
| N-14 | **«Hora en Galicia»**: que `/es/herramientas/hora/` responda la consulta: título y H1 con «hora en Galicia», respuesta en el HTML (UTC+1/UTC+2, misma hora que Madrid, una más que Portugal), enlace visible desde la home y desde las páginas por ciudad. Corregir de paso: la tabla del sol usa la fecha del navegador y no la de Madrid (visto hoy: daba el 31/12 con el reloj en 1/1) | Web/SEO | 5 | 4 | 20 | pendiente (3/1) | Nueva 1/1. Más de 400 impresiones en diciembre, en `/es/` y puesto 10; la página de la hora en castellano, 8 |
| N-10 | **«En qué punto está el fin del cambio de hora»** (gl/es): página actualizable con línea de tiempo visual: propuesta de 2018, Parlamento en 2019, bloqueo en el Consejo, estudio de la Comisión, debate informal de febrero y voto previsto para finales de junio de 2027. Decir con claridad que no trata del huso de Galicia y que puede acabar en verano permanente | Artículo/visual | 5 | 4 | 20 | pendiente (lunes 4/1) | Sube de 16 a 20 y deja de esperar al estudio: hay calendario. Fuentes en `fontes/noticias-2027-01-01.md`; comprobar antes la agenda definitiva de la presidencia |
| N-12 | **Campaña del cambio de hora de marzo de 2027** (28/3). Fase 1, 25/1: página «Cuándo cambia la hora en 2027» con URL sin año, para reutilizarla en octubre. Fase 2, 7/3: guía de prensa (con figura), bloque en la home y la figura de tres horarios que sigue en 2026 | Artículo/SEO | 5 | 4 | 20 | programada 2027-01-25 y 2027-03-07 | Se adelanta la primera fase: ya hay búsquedas y Google tarda semanas en volver. Es el pico del año |
| N-16 | **«A qué hora amanece y anochece mes a mes»** en España y Galicia (gl/es): tabla por mes y ciudad con gráfico este-oeste | Artículo/visual | 4 | 4 | 16 | pendiente (lunes 11/1) | Nueva 1/1. Autocompletado de «…en febrero»: 10 variantes. El día más corto, del mismo tipo, dio 5 de los 21 clics de diciembre. Una página, no doce |
| N-5 | Comprobar el evento `sinatura_enviada` con la primera firma real | Web | 4 | 4 | 16 | bloqueada (depende de una firma) | Revisada 17/11 sin fallo |
| N-18 | **Medir SEO-2, SEO-5 y SEO-6** | SEO | 3 | 5 | 15 | pendiente (28 días después de que Google vuelva a pasar) | Nueva 1/1. Sustituye a las fechas del 19, 22 y 23/1, que medirían la versión antigua. SEO-7 sí se mide el 26/1 (rastreada el 30/12) |
| N-17 | **Enlaces internos hacia lo que Google no visita**: mapa (sin indexar), contraargumentos, colegio, quién puede cambiar y FAQ (sin rastrear desde el 23/10), desde las páginas que sí recorre | Web/SEO | 3 | 4 | 12 | pendiente | Nueva 1/1. Hacer después de N-15 y comprobar con `gsc.mjs --inspect` |
| 29 | Serie ritmo circadiano y mitad oeste (petición de Oriol 1/10): siguiente pieza, economía y productividad con fuentes españolas | Artículo | 4 | 3 | 12 | en curso (reloj del cuerpo 2/10, colegio 8/10) | Falta el dossier. En enero, una noche solo para investigar; si no hay fuentes sólidas, se cierra y se le dice a Oriol |
| 10 | La frontera del Miño: vivir con una hora de diferencia (Tui–Valença) | Artículo | 4 | 3 | 12 | bloqueada (16/12: sin fuente de problemas horarios ni cifra oficial de trabajadores) | Dossier en `fontes/fronteira-minho.md`. No reabrir sin una pista nueva |
| 6 | Mapa de apoyos (concellos/entidades con acuerdo o declaración pública enlazada) | Herramienta | 5 | 2 | 10 | bloqueada (no hay ningún apoyo público documentado) | No crear la página vacía |

## Cerradas en esta revisión
- **N-8, N-9, N-11, N-13, SEO-2, SEO-5, SEO-6, SEO-7, FIX-3, PREC-1, #5, #13, #18, #20, #28, #30**: hechas en diciembre (ver tabla). FIX-3 se repite en diciembre de 2027 (`ANO_DATOS` en `src/config.ts`).
- **#30**: la figura que falta, la de la guía de prensa, pasa a N-12.
- Descartadas el 1/12: **#14** Portugal 1992-1996 (la cubre portugal-y-canarias), **#11** seguimiento UE (absorbida por N-10).

## Hechas (resumen)
| Fecha | Idea |
|---|---|
| 2027-01-01 | Revisión estratégica de enero; `gsc.mjs --inspect` |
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
| 2026-12-11 | N-13 moción descargable (.pdf y .docx, gl/es) |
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

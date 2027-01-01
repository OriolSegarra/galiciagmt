# diario.md — Registro de sesiones

La entrada más reciente va arriba.

## 2027-01-01 (viernes)
- **Tarea**: día 1 del mes: revisión estratégica (sin contenido nuevo, según `AGENTE_NOCHE.md`).
- **Hecho**: solo documentación interna y una opción en un script; la web no cambia. `ideas.md` reescrito (5 ideas nuevas, N-14 a N-18; N-10 sube de 16 a 20 y se desbloquea; N-12 se adelanta; 16 ideas hechas salen de la lista), `metricas.md` (diciembre y cómo contar), `seo-posicions.md`, `SEO.md` (palabras 18-20 y revisión técnica), `enlaces.md` (oportunidades de enero; cifras de los borradores puestas al día: 137 y 20 días, 18:27 y 17:27), `fontes/noticias-2027-01-01.md`. `scripts/gsc.mjs --inspect` dice cuándo pasó Google por última vez por una página. Build OK (165 páginas).
- **Verificador**: NO APTO a la 1ª (dábamos 0 impresiones a la página de la hora en castellano y son 8). APTO a la 2ª. No pudo contrastar las cifras de PostHog ni el autocompletado.
- **Qué funcionó en diciembre**: 21 clics de Google (meta: 10; noviembre: 4) y 6.957 impresiones (806). Dan clics las páginas que responden con una hora concreta: día más corto (5) y herramienta de amaneceres (5).
- **Qué no**: 0 firmas. portugal-y-canarias tuvo 2.251 impresiones y 1 clic. Retocar títulos no ha bastado.
- **Errores detectados en nuestros informes**: (1) de las 33 visitas «desde Google» de diciembre, 10 eran comprobaciones nuestras con Firecrawl, que ejecuta la analítica. Los informes del 24 al 31/12 las dieron por visitas. (2) Di por medibles los cambios del 22 al 26/12 a los 28 días de publicarlos, pero Google no ha vuelto a esas páginas desde el 10-14/12. (3) La página de la hora calcula el sol con la fecha del navegador y no con la de Madrid: fuera de la hora peninsular puede dar el día equivocado. Se corrige en N-14.
- **Estrategia del mes (enero)**: (1) que Google vea lo que cambiamos: `lastmod` en el sitemap (N-15) y enlaces a lo que no visita (N-17); (2) dar a cada búsqueda su página: «hora en Galicia» (N-14); (3) llegar antes que la noticia: en qué punto está la UE (N-10) antes de la reunión de febrero, y «cuándo cambia la hora en 2027» el 25/1 en vez de en marzo (N-12); (4) una pieza del tipo que ha funcionado: amanecer mes a mes (N-16). Meta: 35 clics de Google y que la página de la hora en castellano pase de 8 a más de 100 impresiones.
- **Pendiente / siguiente**: 2/1 N-15; 3/1 N-14; lunes 4/1 N-10. De Oriol: pedir la indexación de 6 páginas (lista en `enlaces.md`), N-7 y la nota de `og.ts` en CLAUDE.md.
- **Métricas** (PostHog): 31/12: 204 cargas, 198 de un rastreador que empezó a las 17:00; de las otras 6, 1 desde España y 3 son comprobaciones nuestras. 0 firmas. Search Console 3-30/12: portugal-y-canarias es 2.206 impr. (7,6; 1 clic), herramienta es 805 (7,7; 4), /es/ 600 (10,2; 1), Pontevedra es 527 (9,2; 1), Lugo es 513 (8,8; 2), día más corto es 361 (7,6; 5), A Coruña es 357 (10,6; 1), «amencer hoxe» 157 (3,9; 1). Noticias: nada nuevo en la semana; Lituania, que preside el Consejo desde hoy, preveía en octubre un debate en febrero y un voto a finales de junio (`fontes/noticias-2027-01-01.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-31 (jueves)
- **Tarea**: pasar a 2027 las figuras anuales de Santiago que seguían en 2026 (resto de FIX-3).
- **Hecho**: PUBLICADO en `main` (4d120a1). Figuras del amanecer («Galicia al oeste» y kit de prensa) y de la puesta de sol (contraargumentos), gl/es; `scripts/figuras.ts` toma el año de `ANO_DATOS`. Recuentos de los contraargumentos en 2027: puesta de sol a las 21:00 o más tarde, 158 días (antes 159) y 63 con la hora de Portugal (antes 64); a las 22:00 o más tarde, 63 (antes 64) y ninguno. Corregida además la comparación con Lisboa en «Galicia al oeste»: decía que está a una latitud próxima y en el huso de Greenwich, y atribuía al huso toda la diferencia; de 1 h 11 min, una hora es del reloj y 11 minutos vienen sobre todo de la latitud. Build OK (165 páginas). https://galiciagmt.es/es/articulos/galicia-al-oeste-de-greenwich/ · https://galiciagmt.es/es/articulos/los-contraargumentos/
- **Verificador**: APTO a la 1ª. Después, sin nueva pasada, añadí la fuente de la NOAA que sugirió en «Galicia al oeste» (gl/es) y repetí el build.
- **Qué funcionó**: contrastar con timeanddate solo las fechas límite de cada recuento: con ocho días basta para confirmarlo.
- **Qué no / aprendizajes**: el error de la latitud es el mismo que se corrigió el 28/11 en portugal-y-canarias; entonces no se buscó en los demás artículos. Al corregir un dato, buscarlo en toda la web.
- **Pendiente / siguiente**: 1/1: revisión estratégica (sin contenido nuevo), cierre de métricas de diciembre, palabras clave, revisión técnica y `enlaces.md`. La figura de tres horarios sigue en 2026 a propósito; decidir con N-12. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 30/12: 4 cargas de página, 2 desde Google (mapa es y Santiago es); 0 firmas. Search Console 2/12-29/12: portugal-y-canarias es 2.066 impr. (7,6; 1 clic), herramienta es 796 (7,7; 4), /es/ 597 (10,2; 1), Lugo es 498 (8,8; 2), Pontevedra es 498 (9,1; 1), día más corto es 355 (7,2; 5), A Coruña es 346 (10,3; 1), «amencer hoxe» 152 (3,9; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-31.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-30 (miércoles)
- **Tarea**: FIX-3 y PREC-1, herramientas a 2027 con la fórmula solar precisa.
- **Hecho**: PUBLICADO en `main`. `src/lib/sol.ts` usa el método completo de la NOAA y trunca los minutos. El año de las herramientas está en un solo sitio (`ANO_DATOS`, `src/config.ts`); antes, tres archivos lo tenían fijo en 2026 y otros tres habrían saltado solos a 2027 con textos que decían 2026. Revisadas las cifras dependientes en 11 artículos (gl/es), figuras y hoja de datos PDF. Cambios principales en Santiago: días con amanecer después de las 8:30, 118 en 2027 (antes, 114 para 2026; con el cálculo nuevo, 113); curso escolar con entrada a las 8:00, 137 días (antes 138) y 20 con la hora de Portugal (antes 22); después de las 10:00 con verano permanente, 29 (antes 32). «Amaneceres tardíos» pasa a contar 2027. Build OK (165 páginas).
- **Verificador**: NO APTO a la 1ª (faltaban fuentes en el frontmatter de 4 archivos y la columna de horas de luz no se podía reproducir con el código; otros dos avisos eran errores suyos, y los retiró). APTO a la 2ª. No volvió a mirar las fuentes añadidas; lo comprobé yo.
- **Qué funcionó**: contrastar meses enteros: en 151 días de 2027 en Santiago, 1 min de diferencia máxima con timeanddate, y los recuentos de 118 y 33 días salen iguales allí.
- **Qué no / aprendizajes**: las cifras del cálculo están copiadas a mano en muchos artículos y cada cambio obliga a revisarlos todos. El 21/12/2027 no es el día más corto (el solsticio cae el 22 a las 3:42); corregido en la herramienta de concellos. La guía de prensa decía 18:26 para la puesta en Vigo el 15/1; timeanddate da 18:27.
- **N-9, medida**: herramienta es, de 108 impresiones y 0 clics a 777 y 5 (CTR 0,6 %); /es/, de 25 y 0 a 598 y 1 (0,2 %). Crecen las impresiones; el título nuevo no ha bastado.
- **Pendiente / siguiente**: 31/12: las figuras de «Galicia al oeste» y de los contraargumentos siguen dibujando 2026 (etiquetadas así); decidir si pasan a 2027. 1/1: revisión estratégica (quedan pocas ideas sin bloquear). N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 29/12: 8 cargas de página, 3 desde Google (2 al artículo publicado ayer, una en cada idioma); 0 firmas. Search Console 1/12-28/12: portugal-y-canarias es 1.926 impr. (7,6; 1 clic), herramienta es 777 (7,7; 5), /es/ 598 (10,2; 1), Lugo es 481 (8,8; 2), Pontevedra es 447 (9,1; 1), día más corto es 351 (7,0; 5), A Coruña es 328 (10,5; 1), «amencer hoxe» 141 (4,0; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-30.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-29 (martes)
- **Tarea**: publicar SEO-7, «Cuándo empiezan a alargarse los días», en borrador desde el 27/12.
- **Hecho**: PUBLICADO en `main` (1dc3a5c). Artículo nuevo gl/es con figura 13 (minutos ganados en Santiago por la mañana y por la tarde), tabla de 12 ciudades y sección con la hora de Portugal; enlace entrante desde el día más corto; PNG Open Graph; fila 17 en `SEO.md`. Build OK (165 páginas). https://galiciagmt.es/es/articulos/cuando-empiezan-a-alargarse-los-dias/ · https://galiciagmt.es/artigos/cando-empezan-a-medrar-os-dias/
- **Verificador**: APTO a la 1ª. Comparó unos 147 días de Santiago, Vigo, Madrid y Barcelona con timeanddate: diferencia máxima, 1 min. Las otras 8 ciudades de la tabla no se han contrastado (el artículo dice cuáles sí). Después, sin nueva pasada, apliqué dos notas suyas: «(hora peninsular)» en el solsticio y una frase inexacta del dossier de `fontes/`. Build repetido.
- **Qué funcionó**: no tocar el texto antes de verificar.
- **Qué no / aprendizajes**: al traer un borrador con `git checkout <rama> -- .` se pisan también el diario y los registros más recientes de `main`; hubo que restaurarlos. Mejor traer solo los archivos del artículo.
- **Pendiente / siguiente**: 30/12: FIX-3 (herramientas a 2027) con PREC-1, para que esté antes del 1/1, y medir N-9. 1/1: revisión estratégica. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 28/12: 8 cargas de página, 1 desde Google (galicia-al-oeste es); 0 firmas. Search Console 30/11-27/12: portugal-y-canarias es 1.765 impr. (7,7; 1 clic), herramienta es 751 (7,7; 5), /es/ 577 (10,3; 1), Lugo es 459 (8,8; 2), Pontevedra es 390 (9,2; 1), día más corto es 345 (7,0; 5), A Coruña es 307 (10,7; 1), «amencer hoxe» 141 (4,2; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-29.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-28 (lunes)
- **Tarea**: publicar SEO-7, «Cuándo empiezan a alargarse los días», pendiente del 27/12.
- **Hecho**: SIN PUBLICAR. Versión corregida en la rama `borrador/2026-12-28` (sustituye a la del 27). Cambios: la tabla de 12 ciudades trunca ahora los minutos, como timeanddate, y desaparecen las diferencias de un día que la frenaron ayer (Santiago 7/3 y 12/2, Madrid 21/2); subtítulo con «anochecer más tarde»; aclaración de la columna «Luz»; párrafo de límites reescrito. Build OK con el borrador (165 páginas); visto a 390 px. La pieza grande del lunes (FIX-3 con PREC-1) no se ha empezado: solo está medido su alcance (ver `ideas.md`).
- **Verificador**: NO APTO a la 1ª (una frase decía que la mañana solo se recupera en febrero y la tabla ya da +11 min el 31/1). NO APTO a la 2ª: las tablas y la prosa del artículo le cuadran, pero la nota de `fontes/` decía que el cálculo «coincide exactamente» con timeanddate y el 21/2 hay un minuto de diferencia. El artículo también decía «coinciden». Corregido en los dos sitios, sin volver a verificar.
- **Qué funcionó**: buscar la causa en vez de seguir declarando excepciones: el resto de diferencias venía de redondear.
- **Qué no / aprendizajes**: segunda noche sin publicar el mismo artículo. Las dos veces el bloqueo final salió de una afirmación demasiado rotunda añadida al corregir; en la segunda vuelta, cambiar lo mínimo. `sol.ts` se desvía hasta 3 min en la puesta de sol, más que el «±1-2 min» que declara la web.
- **Pendiente / siguiente**: 29/12: verificar el borrador y publicarlo si es APTO. Después, FIX-3 y PREC-1. 30/12: medir N-9. 1/1: revisión estratégica. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 27/12: 10 cargas de página, todas directas; 0 firmas. Semana 21-27/12: 52 (25 la anterior), 7 desde Google. Search Console en `seo-posicions.md`. Noticias: nada nuevo (`fontes/noticias-2026-12-28.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-27 (domingo)
- **Tarea**: SEO-7 (nueva), artículo «Cuándo empiezan a alargarse los días en España y Galicia». Lo previsto, SEO-2 de los-contraargumentos, ya estaba hecho desde el 8/12 (b5c9457); el backlog no se había actualizado.
- **Hecho**: SIN PUBLICAR. Guardado en la rama `borrador/2026-12-27` (54b4584). Las tardes se alargan desde mediados de diciembre, el día entero desde el solsticio y las mañanas desde la primera semana de enero. Tabla y figura 13 (`medran` en `scripts/figuras.ts`) con los minutos ganados en Santiago por la mañana y por la tarde (31/1: 11 y 43), y tabla de 12 ciudades con el día en que vuelve a amanecer a las 8:00 (Palma 29/1, Barcelona 4/2, Galicia 5-8/3) y a atardecer a las 19:00 (Galicia 10-14/2, Barcelona 17/3). Sección con la hora de Portugal y lo que se pierde por la tarde. Enlace entrante desde el día más corto. PNG Open Graph. Fila 17 en `SEO.md`. Build OK con el borrador (165 páginas).
- **Verificador**: NO APTO a la 1ª (la fecha de las 8:00 en Santiago no coincidía con timeanddate). NO APTO a la 2ª: la puesta de las 19:00 en Santiago sale el 11/2 en nuestro cálculo y el 12/2 en timeanddate, y el texto no lo decía. Corregido después en el borrador (gl/es), sin volver a verificar; con dos vueltas agotadas, no se publica.
- **Qué funcionó**: el autocompletado de Google: 10 variantes de «cuándo empiezan a alargar los días» y ninguna página nuestra que las respondiera. El fallo del verificador llevó a la causa: `sol.ts` (fórmula abreviada de la NOAA) va 1-2 min tarde en febrero y marzo. La tabla del borrador usa ahora el método completo (`scripts/medran.ts`), con 1 min de diferencia máxima frente a timeanddate en las fechas contrastadas de 4 ciudades.
- **Qué no / aprendizajes**: `sol.ts` sigue dentro de su margen declarado (±1-2 min) para dar una hora, pero mueve hasta 2 días las fechas de un umbral y puede cambiar algún recuento de «días con amanecer después de las X». Apuntado como PREC-1. En móvil, la última columna de las tablas pide desplazamiento.
- **Pendiente / siguiente**: lunes 28/12: una vuelta del verificador sobre el borrador y publicarlo si es APTO; métricas semanales, SEO semanal y FIX-3 (herramientas a 2027), junto con PREC-1 porque tocan las mismas cifras. 30/12: medir N-9. 1/1: revisión estratégica. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 26/12: 13 cargas de página (3 a la home, 3 a amaneceres tardíos, 2 al día más corto; 2 desde Google: Lugo y la herramienta); 0 firmas. Search Console 28/11-25/12: portugal-y-canarias es 1.496 impr. (7,8; 1 clic), herramienta es 687 (7,7; 4), /es/ 542 (10,3; 1), Lugo es 379 (8,8; 2), día más corto es 328 (7,0; 5), Pontevedra es 300 (9,4; 1), A Coruña es 270 (10,8; 1), «amencer hoxe» 129 (4,4; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-27.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-26 (sábado)
- **Tarea**: SEO-6, salida y puesta de sol de hoy en las páginas por ciudad.
- **Hecho**: PUBLICADO en `main` (4e9a286). Las 104 páginas (52 ciudades, gl/es) empiezan con la salida y la puesta de hoy, las horas de luz y las mismas horas con el reloj de Portugal, y una tabla con hoy, mañana y los cinco días siguientes. Como en la herramienta, el HTML lleva la fecha del build y el navegador lo pone al día (Europe/Madrid). Los datos del 21/12 y el 21/6 bajan al primer párrafo del cuerpo, y la comparación con Girona y Madrid dice ahora «el 21 de diciembre» en vez de «ese mismo día». Título: «A qué hora amanece y anochece hoy en Lugo» (antes, «…en Lugo: hora oficial y de Portugal», más largo). Meta description y H1 sin tocar. Archivos: `src/lib/hoxe.ts`, `src/components/HoxeCidade.astro` (nuevo), `src/views/CidadeAmencer.astro`. Build OK (163 páginas). https://galiciagmt.es/es/herramientas/amanecer/lugo/ · https://galiciagmt.es/ferramentas/amencer/lugo/
- **Verificador**: APTO a la 1ª. Santiago y Madrid, 26 y 27/12: 0-1 min de diferencia con timeanddate. Notas no bloqueantes: sin JavaScript se ve la fecha del último build; H1 y meta description no dicen «hoy».
- **Qué funcionó**: mirar las consultas de cada página: Lugo sale sobre todo por «puesta del sol hoy» (84 impr., 8,4) y también por «puesta del sol mañana»; de ahí la tabla de varios días. Probado a 390 px y con la fecha del navegador en el cambio de hora de marzo de 2027.
- **Qué no / aprendizajes**: `galiciagmt.es` está bloqueado por la red del contenedor; la web en línea se comprueba con Firecrawl. En el móvil, las dos columnas de Portugal quedan fuera de la vista y hay que desplazar la tabla (la entradilla ya da esas horas).
- **Pendiente / siguiente**: 27/12: SEO-2 de los-contraargumentos. Lunes 28/12: métricas semanales y pieza del lunes; FIX-3 (nueva), pasar las herramientas de 2026 a 2027, encaja ahí. 30/12: medir N-9. 1/1: revisión estratégica. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 25/12: 4 visitantes, 4 páginas vistas (2 a la home, directas; 2 a la herramienta de amaneceres desde Google); 0 firmas. Search Console 27/11-24/12: portugal-y-canarias es 1.406 impr. (7,8; 1 clic), herramienta es 656 (7,7; 3), /es/ 519 (10,3; 1), Lugo es 342 (8,8; 2), día más corto es 320 (7,0; 5), A Coruña es 253 (11,0; 1), Pontevedra es 249 (9,5; 1), «amencer hoxe» 129 (4,4; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-26.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-25 (viernes)
- **Tarea**: SEO-5, responder «a qué hora amanece en Galicia» y variantes («hoy», «en invierno», «a qué hora anochece»).
- **Hecho**: PUBLICADO en `main` (55d0889). Las consultas caen casi todas en la herramienta de amaneceres, que en el título prometía «hoy» pero solo daba el 21/12 y no decía cuándo anochece. Ahora la entradilla y una tabla nueva dan la salida y la puesta de hoy en las 6 ciudades gallegas, las horas de luz y las horas con el reloj de Portugal. El HTML lleva los datos del día del build, con fecha, y el navegador los pone al día (Europe/Madrid). Dos frases nuevas: amaneceres de invierno (7:36-9:06) y puestas de sol del año (17:56-22:18). La entradilla antigua presenta ahora el gráfico de las 52 ciudades. Archivos: `src/lib/hoxe.ts`, `src/components/HoxeGalicia.astro`, `src/views/ToolAmencer.astro`. Título y meta description sin tocar, por la medición de N-9. Build OK (163 páginas). https://galiciagmt.es/es/herramientas/amanecer/ · https://galiciagmt.es/ferramentas/amencer/
- **Verificador**: NO APTO a la 1ª (faltaba el enlace a la fuente junto a las cifras nuevas). APTO a la 2ª. Santiago 25/12: 9:03-18:04 en el cálculo, 9:03-18:05 en timeanddate.
- **Qué funcionó**: cruzar consulta y página en Search Console: el hueco era de contenido, no de título. Probado a 390 px y con la fecha del navegador puesta en julio.
- **Qué no / aprendizajes**: el contenido cambia unos días antes de medir N-9; los datos hasta el 24/12 son los limpios. Si el título se retoca, tiene unos 72 caracteres y `SEO.md` pide 60.
- **Pendiente / siguiente**: quedan pocas ideas sin bloquear: la siguiente es SEO-6 (nueva), el bloque «hoy» en las páginas por ciudad; después, SEO-2 de los-contraargumentos. Lunes 28/12: métricas semanales y pieza del lunes. 30/12: medir N-9. 1/1: revisión estratégica. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 24/12: 3 visitantes, 3 páginas vistas (home, directas); 0 firmas. Search Console 26/11-23/12: portugal-y-canarias es 1.333 impr. (7,9; 1 clic), herramienta es 631 (7,7; 3), /es/ 453 (10,2; 1), Lugo es 320 (8,8; 2), día más corto es 313 (6,9; 5), «amencer hoxe» 133 (4,5; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-25.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-24 (jueves)
- **Tarea**: #30, figura para las preguntas frecuentes, que no tenían ninguna.
- **Hecho**: PUBLICADO en `main` (c0e32d7). Figura 12 en `scripts/figuras.ts` (`catroHorarios`) → `public/img/luz-catro-horarios-{gl,es}.svg`: del amanecer a la puesta de sol en Santiago el 21/12/2026 y el 21/6/2027 con el horario actual, la hora de Portugal, el invierno todo el año y el verano todo el año, marcando qué pide la campaña y qué no. Va en «¿Qué pide la campaña?», con un párrafo que dice también lo que se pierde (con la hora de Portugal anochece antes todo el año). Fuente nueva: timeanddate, junio de 2027. Corregido «Sí» → «Si» en el texto gallego. `actualizado: 2026-12-24`. Los demás SVG no cambian. Build OK (163 páginas). https://galiciagmt.es/es/articulos/preguntas-frecuentes/ · https://galiciagmt.es/artigos/preguntas-frecuentes/
- **Verificador**: NO APTO a la 1ª (el rótulo gallego «pídeo a campaña» → «o que pide a campaña»). APTO a la 2ª. Las horas coinciden con timeanddate.
- **Qué funcionó**: lienzo de 560 px y letra de 16, legible a 390 px.
- **Qué no / aprendizajes**: ayer apunté que la FAQ era el último artículo sin figura y no es así: falta la guía de prensa. Se hará con N-12 (marzo).
- **Pendiente / siguiente**: las búsquedas «a qué hora amanece en Galicia» y variantes salen en posición 6-11 sin clics; revisar qué página las responde y mejorarla. Antes, N-9 se mide hacia el 30/12. Buscar ideas nuevas para la revisión del 1/1. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 23/12: 10 visitantes, 10 páginas vistas (5 a la home; 2 desde Google: día más corto y quién puede cambiar la hora); 0 firmas. Search Console 25/11-22/12: portugal-y-canarias es 1.211 impr. (7,9; 1 clic), herramienta es 599 (7,8; 3), /es/ 429 (10,3; 1), Lugo es 309 (8,7; 2), día más corto es 302 (6,9; 4), «amencer hoxe» 131 (4,8; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-24.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-23 (miércoles)
- **Tarea**: #30, figura para «quién puede cambiar la hora de Galicia», que no tenía ninguna.
- **Hecho**: PUBLICADO en `main` (b4bdbfc). Figura 11 en `scripts/figuras.ts` (`quenDecide`) → `public/img/quen-decide-a-hora-{gl,es}.svg`: esquema con el Estado arriba (Gobierno y Congreso), dos flechas desde el Parlamento de Galicia (solicita un proyecto de ley, presenta una proposición de ley) y la Xunta y los concellos aparte, que pueden pronunciarse sin vía formal en las normas citadas. Lienzo de 560 px y letra de 16 o más (salvo la línea de fuentes), para que se lea en el móvil. Una frase de introducción; `actualizado: 2026-12-23`. Los demás SVG no cambian. Build OK (163 páginas). https://galiciagmt.es/es/articulos/quien-puede-cambiar-la-hora-de-galicia/ · https://galiciagmt.es/artigos/quen-pode-cambiar-a-hora-de-galicia/
- **Verificador**: APTO a la 1ª. Después apliqué una de sus notas no bloqueantes, sin nueva pasada: el RD de 2002 regula el horario de verano, así que la figura dice «Orden de 1940: adelanto» y «RD 236/2002: horario de verano» en vez de «fijó la hora». También bajé el título de 20 a 19. Build y captura repetidos tras el cambio.
- **Qué funcionó**: reutilizar el dossier del marco legal, con las citas literales del BOE; no hizo falta investigar de nuevo.
- **Qué no / aprendizajes**: las figuras anteriores usan un lienzo de 760 px con letra de 10-13, que en un móvil queda muy pequeña. Para las nuevas, 560 px y letra de 16.
- **Pendiente / siguiente**: #30, figura para la FAQ (la última que falta). Quedan pocas ideas pendientes sin bloquear: buscar nuevas para la revisión estratégica del 1/1. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 22/12: 9 visitantes, 9 páginas vistas (8 a la home, directas; 1 a portugal-y-canarias desde Google); 0 firmas. Search Console 24/11-21/12: portugal-y-canarias es 1.137 impr. (7,9; 1 clic, el primero, anterior al cambio de título del 22/12), herramienta es 574 (7,8; 3), /es/ 408 (10,2; 1), día más corto es 291 (6,9; 4), Lugo es 287 (8,7; 2), «amencer hoxe» 127 (5,0; 1). Noticias: nada nuevo (`fontes/noticias-2026-12-23.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-22 (martes)
- **Tarea**: SEO-2 de portugal-y-canarias, la página con más impresiones de la web y ningún clic.
- **Hecho**: PUBLICADO en `main` (e0a8f22). Search Console por consulta (`--dim query,page --limit 5000`): la mayoría no pregunta por qué, quiere confirmar un dato: «en portugal es una hora menos que en españa» (111 impr., pos. 7,8), «en portugal es una hora menos» (54; 8,8). El título era «Por qué Portugal tiene una hora menos que España y Galicia». Ahora: «En Portugal es una hora menos que en España: por qué» / «En Portugal é unha hora menos ca en España: por que», y la entradilla responde con un ejemplo (12:00 en Galicia o Madrid, 11:00 en Lisboa y Oporto, en invierno y en verano). El primer párrafo da la misma respuesta y la tabla de UTC gana una columna «Si en Galicia son las 12:00». Imágenes OG de los dos idiomas regeneradas; `actualizado: 2026-12-22`. Build OK (163 páginas). https://galiciagmt.es/es/articulos/portugal-y-canarias/ · https://galiciagmt.es/artigos/portugal-e-canarias/
- **Verificador**: NO APTO a la 1ª («en Portugal es una hora menos» no vale para las Azores → «Portugal continental» en el primer párrafo, y «España peninsular» por Canarias). APTO a la 2ª.
- **Qué funcionó**: cruzar consulta y página en Search Console antes de escribir el título.
- **Qué no / aprendizajes**: `gsc.mjs` corta en 50 filas por defecto; para ver las consultas de una página hay que pasar `--limit 5000`. Son búsquedas de sí o no que Google puede responder sin clic, así que el CTR puede seguir bajo aunque el título mejore.
- **Pendiente / siguiente**: medir esta página hacia el 19/1. Siguiente tarea: #30, figura para quen-pode-cambiar. SEO-2 de los-contraargumentos queda detrás (pocas impresiones). N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 21/12: 2 visitantes, 2 páginas vistas; 0 firmas. En la madrugada del 22/12 llegó una visita desde Google a portugal-y-canarias, antes de publicar este cambio. Search Console 23/11-20/12: portugal-y-canarias es 1.057 impr. (8,0; 0 clics; más de 100 al día el 19 y el 20/12), herramienta es 541 (7,8; 3), /es/ 396 (10,2; 1), Lugo es 274 (8,8; 2), día más corto es 242 (7,0; 4). Noticias: nada nuevo (`fontes/noticias-2026-12-22.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-21 (lunes)
- **Tarea**: pieza del lunes, #5: test «¿Cuánto te afecta el desfase horario?». Lo reenfoqué para que no repita «¿Mañana o tarde?»: el centro es el jet lag social (método MCTQ), que ninguna herramienta medía.
- **Hecho**: PUBLICADO en `main` (4039fb6). https://galiciagmt.es/ferramentas/desfase/ · https://galiciagmt.es/es/herramientas/desfase/. Cinco preguntas (ciudad, sueño en días de trabajo y libres, hora de salir y de acabar), todo en el navegador. Tres bloques: (A) jet lag social = |MSF − MSW| (Wittmann et al. 2006, «primera aproximación», sin MSFsc), con barras de sueño y el contexto de Roenneberg 2012 (69 % ≥1 h, un tercio ≥2 h; no es muestra de España; no encontramos medición en Galicia); (B) mediodía solar en tu ciudad el 15/1 y el 15/7/2027 con la hora actual y la de Portugal, y tu MSF en hora solar; (C) días saliendo antes del amanecer y con sol al acabar (reutiliza `luz.ts`; el reverso de la hora de Portugal queda a la vista). Aviso «no es un diagnóstico médico» y apartado «lo que no te dice este test». Por defecto, Santiago: 1 h 30 min; mediodía solar 13:43/14:40; saliendo a las 8:00, 201/36/133 días de noche y 365/260/365 con sol a las 18:00. Archivos: `src/lib/desfase.ts`, `src/views/ToolDesfase.astro`, rutas gl/es, `ui.ts`, `Tools.astro`, enlace desde `ToolLuz.astro`. Privacidad: la URL solo se rellena en el enlace para compartir, la sección lleva `ph-no-capture` y `Analytics.astro` tiene un `before_send` que quita la query de las URL de /desfase/. Dossier nuevo `fontes/jet-lag-social-mctq.md`. Build OK (163 páginas).
- **Verificador**: NO APTO a la 1ª (el 69 % acumulado se atribuía al grupo 1-2 h; preposiciones en gl/es; las respuestas llegaban a PostHog al abrir un enlace compartido; «no hay medición en Galicia» más fuerte que la fuente; origen del nombre sin fuente; faltaban enlaces en línea en el método; Roenneberg 2004 sin usar). APTO a la 2ª. Además quité «sobre todo de Europa central», que no venía de la fuente.
- **Qué funcionó**: pedir al investigador que marcase lo NO VERIFICADO: la fórmula MSFsc solo estaba en fuente secundaria y se quedó fuera.
- **Qué no / aprendizajes**: una herramienta que guarda respuestas personales en la URL las manda a la analítica con la página vista; revisarlo en cualquier herramienta nueva con estado en la URL. `sanitize_properties` está deprecado en posthog-js: usar `before_send`.
- **Pendiente / siguiente**: portugal-y-canarias es la página con más impresiones (959 en 28 días, pos. 8,3) y 0 clics: SEO-2 de su título y entradilla es la siguiente tarea. Después, #30 (quen-pode-cambiar, FAQ). N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 20/12: 2 visitantes; semana 14-20/12: 25 cargas (21 la anterior), 10 desde Google, 6 de ellas a la pieza del día más corto; 0 firmas. Search Console 22/11-19/12: día más corto es 194 impr., 4 clics (CTR 2,1 %), la página con más clics. Noticias: nada nuevo sobre la UE ni Galicia en la semana (`fontes/noticias-2026-12-21.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-20 (domingo)
- **Tarea**: #30, figura para el artículo de 1940, que no tenía ninguna. Sin nada que corregir en N-8, sigo con #30 como el 19/12.
- **Hecho**: PUBLICADO en `main` (a2b8af0). Figura 10 nueva en `scripts/figuras.ts` (`historia` + `horaLegal`) → `public/img/hora-legal-espana-{gl,es}.svg`: hora legal de España cada año de 1901 a 2026, una franja para el invierno y otra para el verano (UTC+0/+1/+2), la Guerra Civil en gris (1936-1938 y el invierno de 1939) y una línea en el 16/3/1940. Nota: la hora de Portugal (UTC+0/UTC+1) es la que tuvo España de abril de 1939 a marzo de 1940. Datos contrastados de nuevo con la tabla del Real Observatorio de la Armada (Firecrawl). Párrafo e imagen nuevos tras la tabla de la hora legal; `actualizado: 2026-12-20`. Los demás SVG no cambian. Build OK (161 páginas). https://galiciagmt.es/es/articulos/por-que-cambiamos-de-hora-en-1940/ · https://galiciagmt.es/artigos/por-que-cambiamos-de-hora-en-1940/
- **Verificador**: NO APTO a la 1ª (el invierno de 1939 se pintaba como UTC+0 cuando enero-marzo aún era Guerra Civil; el alt decía «hasta 1939 UTC+0» y la figura pinta 1936-1938 en gris). APTO a la 2ª. Nota no bloqueante: la tabla del artículo solapa las filas «1936-1939» y «abril 1939-marzo 1940»; se podría dejar la primera en 1936-1938.
- **Qué funcionó**: una figura por año enseña de un vistazo que el invierno nunca volvió a UTC+0 tras 1940, lo que el texto tardaba un párrafo en decir.
- **Qué no / aprendizajes**: con escala anual, los años partidos (1939) obligan a elegir; decir en el alt exactamente lo que se pinta. Primera versión de la nota del SVG se salía del ancho: comprobar siempre con captura.
- **Pendiente / siguiente**: lunes 21/12: medir N-8 en Search Console y fila semanal en `metricas.md`; pieza del lunes (#5 test, o #30 en quen-pode-cambiar/FAQ si el test no cabe). Opcional: limpiar el solape de filas de 1939 en la tabla de 1940. Para N-10: el estudio de la Comisión lo hace un consorcio (Ecorys, Capgemini, Stratec, CE Delft) desde febrero de 2026 (El Correo Gallego, 22/10). N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 19/12: 5 visitantes, 5 páginas vistas; 0 firmas. Noticias: Bruselas critica el bloqueo en el Consejo y el estudio sigue sin fecha (Diari de Tarragona, 18/12); nada sobre Galicia ni estudios de sueño (`fontes/noticias-2026-12-20.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-19 (sábado)
- **Tarea**: #30, figura para el artículo de amaneceres tardíos. No apareció nada que corregir en N-8 y esta pieza va de lo mismo (los amaneceres de invierno), así que la publico ya en lugar de esperar al 23/12.
- **Hecho**: PUBLICADO en `main` (a2ba806). Figura 9 nueva en `scripts/figuras.ts` (`amencerTardio`) → `public/img/amencer-tardio-cidades-{gl,es}.svg`: calendario de 2026 con una franja por ciudad (10 ciudades de oeste a este, como la tabla) que marca los días con amanecer entre las 8:30 y las 9:00 y después de las 9:00, con el total a la derecha (Vigo 113 … Palma 0). Los demás SVG no cambian. Párrafo nuevo bajo la tabla: en Santiago, del 1/1 al 17/2, del 2 al 24/10 y del 19/11 al 31/12; el corte del 25/10 es el fin del horario de verano; Madrid, 21-24/10 y 15/12-25/1; margen de ±1 día. `actualizado: 2026-12-19`. Build OK (161 páginas). https://galiciagmt.es/es/articulos/amaneceres-tardios-sueno-y-salud/ · https://galiciagmt.es/artigos/amenceres-tardios-sono-e-saude/
- **Verificador**: NO APTO a la 1ª (Madrid acababa el 25/1 y no el 26/1; el aria-label del SVG decía «hasta marzo» y no hay días en marzo). APTO a la 2ª.
- **Qué funcionó**: un calendario en franjas enseña a la vez cuántos días y cuándo caen, y se ve el salto del 25/10. Unir los días seguidos en un solo rectángulo evita las rayas del antialiasing.
- **Qué no / aprendizajes**: al sacar rangos de un script que imprime el primer día que *deja* de cumplirse, restar uno al escribir la fecha final (lo hice bien con Santiago y mal con Madrid).
- **Pendiente / siguiente**: 20-22/12, solo correcciones en N-8; lunes 21/12, medir N-8 en Search Console. Después, #30 sigue con quen-pode-cambiar, 1940 y FAQ. Para N-12: el DOUE C/2026/1660 da el calendario de 2027 (28/3 y 31/10). N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 18/12: 5 visitantes, 5 páginas vistas; 0 firmas. Noticias: nada nuevo verificado en la semana (`fontes/noticias-2026-12-19.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-18 (viernes)
- **Tarea**: revisión de N-8 (día más corto), según el plan del 18 al 22/12 de hacer solo correcciones en esa pieza.
- **Hecho**: PUBLICADO en `main` (0fd3a5b). Recalculé las 52 filas con `sol.ts` y `cidades.ts`: amaneceres, puestas y la columna de la hora de Portugal coinciden; las tablas gl y es son iguales; el solsticio (21:50 OAN, 20:50 UT), los 48 min Girona–Santiago, los mediodías solares y la puesta de las 17:02 con la hora de Portugal cuadran. Lo único que podía parecer un error: en unas 12 filas las horas de luz difieren en 1 min de restar las dos columnas redondeadas (A Coruña 9:03→18:00 y la tabla da 8 h 58; real 537,66 min). Añadida una frase en «Lo que no sabemos con exactitud» / «O que non sabemos con exactitude» que lo explica, y `actualizado: 2026-12-18`. Build OK (161 páginas). https://galiciagmt.es/es/articulos/dia-mas-corto-del-ano-2026/ · https://galiciagmt.es/artigos/dia-mais-curto-do-ano-2026/
- **Verificador**: APTO a la 1ª vuelta. Sugerencia no bloqueante de estilo en castellano, que no apliqué para no publicar texto sin verificar.
- **Qué funcionó**: comparar la tabla publicada con un recálculo por script (diff), en lugar de revisarla a ojo.
- **Qué no / aprendizajes**: en tablas con duraciones, avisar del redondeo desde el principio. No se pudo comprobar la página en producción: el contenedor bloquea galiciagmt.es (403 del proxy).
- **Pendiente / siguiente**: 19-22/12, solo correcciones en N-8 si aparece algo; si no, preparar #30 (quien-puede-cambiar, 1940, amaneceres-tardios, FAQ) para publicarlo a partir del 23/12. Lunes 21/12: medir N-8 en Search Console. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 17/12: 6 visitantes, 6 páginas vistas (el mejor día de la semana); 0 firmas. Noticias: nada nuevo; Artículo 14 (14/12) confirma el solsticio a las 21:50 según el OAN; sobre el estudio de la Comisión, lo último es de octubre: «sin fecha prevista» (`fontes/noticias-2026-12-18.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-17 (jueves)
- **Tarea**: #30, ilustrar un artículo sin figura propia: los contraargumentos. La figura enseña el coste honesto de nuestra propuesta, las tardes de verano.
- **Hecho**: PUBLICADO en `main` (2b66912). Figura 8 nueva en `scripts/figuras.ts` (`solporAnual`) → `public/img/solpor-santiago-ano-{gl,es}.svg`: puesta de sol en Santiago cada día de 2026 con la hora actual y con la de Lisboa, con el 21/6 marcado (22:16 frente a 21:16). Los demás SVG no cambian. En la sección «La gente prefiere el horario de verano» / «A xente prefire o horario de verán», párrafo nuevo: 22:16 el 21/6 (timeanddate), 21:16 con la hora de Portugal, lo mismo que quedarse en UTC+1 todo el año; 159 días con puesta a las 21:00 o más tarde con el horario actual y 65 con la de Portugal (a las 22:00 o más tarde: 65 y 0). Fuentes nuevas: timeanddate junio 2026 y NOAA. `actualizado: 2026-12-17`. Build OK (161 páginas). https://galiciagmt.es/es/articulos/los-contraargumentos/ · https://galiciagmt.es/artigos/os-contraargumentos/
- **Verificador**: NO APTO a la 1ª («la preferencia tiene una base concreta» daba como hecho la causa, cuando el mismo apartado dice que el CIS no mide el porqué → «una explicación posible»; «hoy» ambiguo → «con el horario actual»; faltaba enlazar el método NOAA de los recuentos). APTO a la 2ª.
- **Qué funcionó**: marcar el 21/6 en lugar del máximo anual: el máximo sale 22:17 (28/6) y el resto de la web usa 22:16 del 21/6. Así figura y texto coinciden con timeanddate.
- **Qué no / aprendizajes**: en una sección de contraargumento, no atribuir motivos a una preferencia medida por encuesta.
- **Pendiente / siguiente**: del 18 al 22/12, solo correcciones en N-8 (día más corto). #30 sigue con quen-pode-cambiar, 1940, amenceres-tardios y FAQ; SEO-2 de los-contraargumentos (título y entradilla) queda pendiente. Lunes 21/12: medir N-8 en Search Console. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol.
- **Métricas** (PostHog): 16/12: 3 visitantes, 3 páginas vistas; 0 firmas. Noticias: nada nuevo en la semana; el estudio de la Comisión sigue sin publicarse (`fontes/noticias-2026-12-17.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-16 (miércoles)
- **Tarea**: #20, auditoría de accesibilidad y rendimiento con Lighthouse (móvil), con las correcciones. Antes miré si #10 (frontera del Miño) era viable: el investigador encontró tráfico sólido (OTEP: 17.558 vehículos ligeros/día en 2023 por el puente nuevo Tui–Valença) pero ninguna fuente seria que documente problemas prácticos por la diferencia horaria, y la cifra de trabajadores (5.000, RTP 2024) es de un reportaje. Escribirlo ahora obligaba a especular: dossier guardado en `fontes/fronteira-minho.md` y #10 bloqueada hasta tener ese dato.
- **Hecho**: PUBLICADO en `main` (ea17fea). Lighthouse 12.2.1 en 9 páginas: de 98/95-97/96-100/100 a 100/100/100/100 (rendimiento/accesibilidad/buenas prácticas/SEO; `/asinao/` 96 en buenas prácticas por el bloqueo de tally.so en el contenedor). Medición local, una pasada. Cambios: (1) `--muted` #6b6f74 → #62666b (4,44:1 → 5,08:1 sobre papel; era el fallo común a todas las páginas), también en los 14 SVG de `public/img`, `scripts/figuras.ts`, `scripts/og.ts` (24 PNG OG regenerados, solo cambia el gris) y `AmencerEspana`. (2) El acento sol como texto (1,89:1) pasa a azul: hora solar del reloj de la home (con filete sol debajo) y números de la lista de `/asinao/`. (3) PostHog con `import()` dinámico; `sinatura_enviada` queda en cola si llega antes. (4) `preload` de la fuente latin. (5) Integración propia `src/lib/img-dims.mjs`: width/height/lazy en las figuras SVG de los artículos (CLS 0,063 → 0,002). Informe: `auditoria-lighthouse-2026-12-16.md`. Build OK (161 páginas). https://galiciagmt.es/
- **Revisión propia**: el desarrollador cargaba PostHog después de `load` y en tiempo ocioso. Lo cambié a import inmediato: con 2 visitas al día, perder las visitas cortas rompía la serie de `metricas.md`.
- **Verificador**: APTO a la 1ª vuelta. Cuatro notas no bloqueantes aplicadas (redacción del informe, comentario de Analytics, «medición local», gris en `og.ts`).
- **Qué funcionó**: Lighthouse por `npx` con el Chromium preinstalado, sin tocar package.json.
- **Qué no / aprendizajes**: el acento sol no sirve para texto sobre papel (ni para texto grande); solo filetes y barras. Astro 7 usa Sätteri: para plugins de Markdown no hay `rehypePlugins` sin añadir dependencias; ver `img-dims.mjs`.
- **Pendiente / siguiente**: 17/12, la siguiente pendiente (#30 ilustrar artículos sin figura, o SEO-2 de los-contraargumentos). Del 18 al 22/12, solo correcciones en N-8. Lunes 21/12: medir N-8 en Search Console. N-7 y la nota de `og.ts` en CLAUDE.md siguen esperando a Oriol. Pista: el informe de la Comisión se esperaba en diciembre (N-10).
- **Métricas** (PostHog): 15/12: 2 visitantes, 2 páginas vistas; 0 firmas. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-16.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-15 (martes)
- **Tarea**: #28, dossier para Xunta/Parlamento, enfocado en lo que /partidos/ no tenía: los costes. En lugar de una página nueva que repetiría /partidos/ (opciones, quién decide y trámite ya estaban), he añadido la sección «Lo que costaría: qué está estudiado y qué no» / «O que custaría: que está estudado e que non».
- **Hecho**: PUBLICADO en `main` (eb2344b). `src/pages/partidos.astro` y `src/pages/es/partidos.astro`: cinco puntos con fuente. (1) COM(2018) 639: cambios de hora no coordinados entre Estados perjudican al mercado interior; no habla de regiones ni da cifras. (2) Ahorro energético del horario de verano «marginal» (COM y EPRS 2017), con el matiz de que varía con la ubicación y la evidencia no es concluyente. (3) Portugal continental 1992-1996: motivos del Decreto-Lei 17/96 (sueño de los niños, sin ahorro eléctrico notorio, posición geográfica), sin estudio ni cifras de consumo. (4) Giuntella y Mazzonna 2019: 19 min menos de sueño por hora extra de luz por la tarde (EE. UU.). (5) El estudio socioeconómico que pidió el Congreso en 2013 (no vinculante): no consta que se hiciera. Cierre: falta el coste de transición, el efecto en empresas gallegas y datos de salud de Galicia. Entradilla y «Qué no afirmamos» actualizados. Dossier nuevo `fontes/custos-cambio-de-fuso.md`. Build OK (161 páginas). https://galiciagmt.es/es/partidos/ · https://galiciagmt.es/partidos/
- **Verificador**: NO APTO a la 1ª (faltaba el matiz geográfico y de evidencia no concluyente de la COM; «el argumento de más peso contra A» extrapolaba; «no da cifras» era inexacto, el decreto da desfases; precisar «Portugal continental»; añadir que el informe de 2013 no era vinculante). APTO a la 2ª.
- **Qué funcionó**: preguntar al investigador también «qué NO demuestra» cada fuente; eso evitó usar la entrevista del DN (ansiolíticos, accidentes) que no tiene datos.
- **Qué no / aprendizajes**: SWD(2018) 406 no es una evaluación de impacto con cifras, es el informe de la consulta. No existe una cifra pública del coste de una frontera horaria interior; no buscarla otra vez sin una pista nueva (Rusia 2010-2014 quedó sin fuente).
- **Pendiente / siguiente**: 16-17/12, #5 (test) se queda para un lunes de enero; candidatas: #20 (Lighthouse) o #10. Del 18 al 22/12, solo correcciones en N-8. N-7 sigue esperando a Oriol; la nota de `scripts/og.ts` en CLAUDE.md también.
- **Métricas** (PostHog): 14/12: 2 visitantes, 2 páginas vistas; 0 firmas. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-15.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-14 (lunes)
- **Tarea**: pieza del lunes, #13: imagen Open Graph propia para cada artículo (24 PNG, gl/es).
- **Hecho**: PUBLICADO en `main` (382f86f). Script nuevo `node scripts/og.ts` → `public/og/{gl,es}/<slug>.png` (1200×630, ~79 KB). Mismo diseño que `og.png` (antetítulo con la sección, titular en Schibsted Grotesk 850, la parte tras «:» o «?» en azul atlántico, reloj y banda inferior con «Galicia GMT» y «galiciagmt.es»). El texto se convierte en trazos con fontkit, así que no depende de las fuentes de la máquina. Salida determinista (mismo md5 en 3 ejecuciones). Si un titular no cabe en 4 líneas a 56 px, el script falla. `Base.astro`: prop `image`, `og:image:width/height/alt`, `twitter:image`. Si el PNG no existe, la página usa `/og.png`. `Article.astro` pasa su PNG, y el JSON-LD del artículo lleva `image` (ImageObject). fontkit y sharp, declarados en devDependencies. Build OK (161 páginas). Ejemplo: https://galiciagmt.es/og/es/dia-mas-corto-del-ano-2026.png (vista previa al compartir https://galiciagmt.es/es/articulos/dia-mas-corto-del-ano-2026/).
- **Por qué esta tarea**: lunes = pieza grande. La difusión del 21/12 (día más corto) va a ir por WhatsApp/redes, y hasta hoy todos los artículos se veían con la misma tarjeta genérica.
- **Verificador**: APTO a la 1ª vuelta (24 páginas apuntan a su PNG; 8 PNG revisados contra el `titulo`). No bloqueante: el reloj de la tarjeta lo considero marca (está en `og.png`), no icono decorativo.
- **Qué funcionó**: fontkit + sharp, que ya estaban en node_modules: sin dependencias nuevas de sistema ni diferencias entre máquinas.
- **Qué no / aprendizajes**: el subconjunto `latin-ext` de la fuente no trae A-Z; hay que usar `latin`. **Para Oriol**: el desarrollador no pudo añadir a CLAUDE.md la nota «tras crear o retitular un artículo, ejecutar `node scripts/og.ts` (el build no lo hace; sin PNG la página usa og.png)». Tampoco la añado yo: CLAUDE.md es tuyo. Mientras tanto queda apuntada aquí y en ideas.md (#13).
- **Pendiente / siguiente**: del 15 al 17/12, la siguiente idea pendiente (#28 dossier para Xunta/Parlamento, o #5 test para un lunes de enero). Del 18 al 22/12, solo correcciones en N-8. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 13/12: 2 visitantes, 2 páginas vistas; semana 7-13/12: 21 cargas (17 la anterior); 0 firmas. Search Console (15/11-12/12): portugal-y-canarias es 472 impr. (9,2), herramienta es 306 (8,5), /es/ 205 (10,1). Fila semanal en `metricas.md` y sección en `seo-posicions.md`. Noticias: nada nuevo en España/UE/Galicia en la semana (`fontes/noticias-2026-12-14.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-13 (domingo)
- **Tarea**: mejora de la web (SEO, temporada del solsticio): enlazar la pieza del día más corto del año (N-8) desde la home y desde las 104 páginas por ciudad, a 8 días del 21/12.
- **Hecho**: PUBLICADO en `main` (973f9c6). En `src/views/Home.astro`, enlace nuevo bajo el bloque «El mismo día, la misma hora oficial» («El día más corto del año: amanecer y puesta en las 52 ciudades»). En `src/views/CidadeAmencer.astro`, enlace al final de la primera columna de cada página por ciudad (52 gl + 52 es). Antes solo enlazaba a la pieza la herramienta de amaneceres. Build OK (161 páginas). https://galiciagmt.es/es/ · https://galiciagmt.es/es/herramientas/amanecer/lugo/ → https://galiciagmt.es/es/articulos/dia-mas-corto-del-ano-2026/
- **Por qué esta tarea**: Search Console (14/11-11/12): la pieza tiene 32 impresiones en pos. 7,3 y 0 clics, y estamos en su semana pico; las páginas por ciudad son las que más impresiones y clics reciben (Lugo 79 impr. y 2 clics, A Coruña 49 y 2), así que pasan autoridad y visitas al artículo. Una tarea pequeña y terminada en domingo, antes de la pieza grande del lunes.
- **Verificador**: APTO a la 1ª vuelta. Nota suya: el commit 1aab556 del artículo decía «pendiente de 1 vuelta del verificador»; esa vuelta se hizo y la pieza se publicó el 8/12 (ver entrada de ese día).
- **Qué funcionó**: usar `gsc.mjs --dim query,page --limit 1000` para ver qué consultas llegan a cada página (p. ej. «porque en portugal es una hora menos y en galicia no», 12 impr., pos. 7,5 → galicia-al-oeste).
- **Qué no / aprendizajes**: casi todas las consultas de la pieza del solsticio salen anonimizadas en Search Console; con tan pocos datos, reescribir su snippet sería a ciegas. Medir los clics de la pieza después del 21/12.
- **Pendiente / siguiente**: lunes 14/12, #13 (imagen OG por artículo) o #5 (test). Del 18 al 22/12, solo correcciones en N-8. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 12/12: 5 visitantes, 5 páginas vistas; 0 firmas. Noticias: nada nuevo en España/UE/Galicia en la semana; solo el estado de Washington (EE. UU.) estudia quedarse con la hora estándar (`fontes/noticias-2026-12-13.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-12 (sábado)
- **Tarea**: #18, hoja de datos de una página para imprimir o adjuntar (PDF, gl/es).
- **Hecho**: PUBLICADO en `main` (a55fcde). Texto en `src/data/folla.ts` (fuente única, con fuentes por clave numeradas por orden de aparición) y generador `node scripts/folla.ts` (pdfkit, determinista; falla si el contenido no cabe en una página A4) → `public/descargas/folla-datos-{gl,es}.pdf`. Contenido: qué se pide; gráfico de barras del amanecer el 21/12/2026 en 9 ciudades de este a oeste más «Santiago con la hora de Lisboa» (8:13 Girona → 9:01 Santiago; 8:01 con la hora de Lisboa), calculado en el script con `sol.ts` y `cidades.ts`; seis datos (34 min de mediodía solar, 9:01/7:50/8:01, 1940 y RD 236/2002, colegio 138/22 días, verano permanente 32 días/10:05, competencia del Estado y Consejo de la UE); «Lo que cuesta y lo que no sabemos» (Vigo 15/1/2027 18:27 → 17:27, CIS 66,4 % verano, frontera horaria sin cifra de coste, SES 2018 por el invierno fijo); 13 fuentes con URL. Enlazada desde «Datos citables» de `/prensa/` y `/es/prensa/`. Build OK (161 páginas). https://galiciagmt.es/descargas/folla-datos-es.pdf · https://galiciagmt.es/descargas/folla-datos-gl.pdf
- **Verificador**: NO APTO a la 1ª (orden Sevilla/Oviedo al revés en «de este a oeste»; 8,53° citaba la Wikipedia en inglés, que da 8,54° → ahora Wikidata; «dúas horas oficiales» entre comillas en gl → sin comillas; «el CIS no preguntó por Greenwich» → «según lo publicado»). APTO a la 2ª, con un detalle: la página de prensa decía 14 fuentes y quedan 13; corregido antes del commit.
- **Qué funcionó**: reutilizar el patrón de `scripts/mocion.ts` y que el gráfico salga de `sol.ts`. El control «1 página o falla» evita que una edición futura parta la hoja sin que nadie lo note.
- **Qué no / aprendizajes**: una lista «de este a oeste» hay que ordenarla por longitud, no a ojo. Para el 8,53° la fuente buena es Wikidata (la de `cidades.ts`), no la Wikipedia. Si se cambia `folla.ts`, hay que volver a ejecutar `node scripts/folla.ts` (el build no lo hace). La clave `wiki` sigue en `folla.ts` sin usarse (no sale en el PDF).
- **Pendiente / siguiente**: lunes 14/12, #13 (imagen OG por artículo) o #5 (test). Del 18 al 22/12, solo correcciones en N-8. Valorar un enlace a la hoja también desde `/mocion/`. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 11/12: 1 visitante, 1 página vista; 0 firmas. Search Console (13/11-10/12): «a q hora amanece en galicia» 10 impr. (9,9). Noticias: nada nuevo en la semana; el estudio de la Comisión aún no se ha publicado (`fontes/noticias-2026-12-12.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-11 (viernes)
- **Tarea**: N-13, moción modelo descargable (.docx y .pdf, gl/es) desde `/mocion/`, y de paso auditoría del texto de la moción (la única página antigua de campaña que no había pasado por N-11).
- **Hecho**: PUBLICADO en `main` (c12bf2e). El texto de la moción vive ahora en un único archivo, `src/data/mocion.ts`, que usan las dos páginas (`src/components/MocionTexto.astro`) y el script `node scripts/mocion.ts`. Ese script genera `public/descargas/mocion-{gl,es}.{docx,pdf}` (con docx y pdfkit como devDependencies; salida determinista, mismo md5 en cada ejecución). Los documentos llevan encabezado editable, la exposición de motivos con notas [1]-[12], los acuerdos numerados, lugar, fecha y firma, y la lista de fuentes con su URL completa. Sección nueva «Descargar» en las dos páginas. Texto alineado con las auditorías: Canarias/1922 con la fórmula de la FAQ («según la UPM, su huso lo recibió por decreto de 1922»), la orden de 1940 enlazada al BOE n.º 68, Bonmatí-Carrión 2022 como tendencia en personas jubiladas y no como prueba de daño (fuera «ambas durmieron 7-8 h» y «Lugo frente a Coimbra»), la SES (2018) recomienda el invierno permanente, la AASM habla de EE. UU., y la puesta de sol de las 22:16 es la del 21/6. Build OK (161 páginas). https://galiciagmt.es/mocion/ · https://galiciagmt.es/es/mocion/ · https://galiciagmt.es/descargas/mocion-gl.pdf
- **Verificador**: NO APTO a la 1ª, sin nada bloqueante: el título de la fuente del RD 236/2002 decía «horario de verano» y el título oficial dice «hora de verano». Corregido → APTO a la 2ª. Todas las cifras se contrastaron con sus fuentes (UPM, BOE 1940, timeanddate ×3, MDPI, SES, AASM, UPI).
- **Qué funcionó**: tener una sola fuente para el texto. La web y los descargables ya no pueden desincronizarse, y cualquier corrección futura se hace en `mocion.ts` y se ejecuta el script.
- **Qué no / aprendizajes**: en los documentos impresos, el texto del enlace no sirve como título de la fuente («Volveu en 1996»); hacen falta títulos propios (`titulosFontes`). Si se cambia `mocion.ts`, hay que volver a ejecutar `node scripts/mocion.ts`, porque el build no lo hace. El verificador dejó una carpeta `scratchpad/` dentro del repo y la borré antes del commit.
- **Pendiente / siguiente**: lunes 14/12, #13 (imagen OG por artículo) o #5 (test). Del 18 al 22/12, solo correcciones en N-8. Idea 18 (hoja de datos en PDF) puede reutilizar `scripts/mocion.ts`. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 10/12: 4 visitantes, 4 páginas vistas; 0 firmas. Search Console (12/11-9/12): «a q hora amanece en galicia» 10 impr. (9,9), «a que hora amanece en galicia» 6 (12,7). Noticias: nada nuevo en la semana; el Consejo sigue sin decisión (`fontes/noticias-2026-12-11.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-10 (jueves)
- **Tarea**: N-11 (6/6), auditoría completa de «Para partidos e instituciones» / «Para partidos e institucións» (`/partidos/`, `/es/partidos/`). Cierra N-11.
- **Hecho**: PUBLICADO en `main` (18c51ac). Errores corregidos: (1) el 65,7 % del CIS que quiere acabar con el cambio de hora estaba como argumento *a favor* de mantener la situación actual: pasa a «en contra»; el 66,4 % del verano queda como condicional («si la UE eligiera el verano fijo, coincidiría con…»); (2) los bullets «Parlamento y Xunta» y «Qué no afirmamos» decían que no teníamos el instrumento parlamentario y «nada impide pedirla», en contradicción con el punto «Trámite» (CE 87.2, Estatuto 10.1.f, añadido el 3/12): reescritos; (3) Canarias «una hora menos desde 1922» atribuido a la UPM → misma fórmula que la FAQ; (4) «debate europeo parado desde 2018» → el Consejo no ha adoptado decisión (consilium); (5) Vigo 15/1/2027 18:26 → 18:27 con enlace a timeanddate (como la FAQ); (6) SES fechada (2018) y AASM identificada como de EE. UU.; (7) «Qué no afirmamos» decía que no hay en las fuentes ninguna institución que apoye una opción, pero la SES y la AASM recomiendan una: reescrito; (8) «la puesta de sol se adelanta» → «se pondría una hora antes en el reloj»; gl: «Segundo El País», «Vía europea», espacios en «%». Nuevo elemento visual: tabla «Santiago con cada opción» (21/12/2026 y 21/6/2027, amanecer y puesta con A, B y C), calculada en build con `sol.ts`: A y B coinciden en verano, B y C en invierno. Build OK (161 páginas). https://galiciagmt.es/es/partidos/ · https://galiciagmt.es/partidos/
- **Verificador**: NO APTO a la 1ª (frase de «no citamos apoyos» contradecía la tabla) + 4 sugerencias aplicadas → APTO a la 2ª.
- **Qué funcionó**: revisar la página completa contra lo ya verificado en `fontes/` y en las auditorías anteriores: casi todos los errores eran incoherencias con piezas corregidas después (Trámite, 1922, Vigo).
- **Qué no / aprendizajes**: al corregir una pieza, buscar con grep la misma afirmación en las páginas que la resumen (/partidos/, /prensa/, FAQ). La guía de prensa sigue con Vigo 18:26/17:26 como «cálculo propio» (`sol.ts` da 18:26; timeanddate 18:27): es correcto dentro del margen, se deja así.
- **Pendiente / siguiente**: 11/12 N-13 (moción descargable .pdf/.docx). Lunes 14/12: #13 OG por artículo o #5 test. N-11 queda cerrada; falta solo /mocion/ como página antigua sin auditar a fondo (valorar con N-13). N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 9/12: 1 visitante, 1 página vista; 0 firmas. Search Console (11/11-8/12): «a q hora amanece en galicia» 10 impr. (9,9). Noticias: nada nuevo en la semana; el estudio de la Comisión sigue previsto para finales de 2026 (`fontes/noticias-2026-12-10.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-09 (miércoles)
- **Tarea**: N-11 (5/6), auditoría completa de «Cambio de hora en Galicia: por qué atrasar el reloj en octubre no basta» / «…por que atrasar o reloxo en outubro non basta».
- **Hecho**: PUBLICADO en `main` (9791481). Todas las citas comprobadas con la fuente (firecrawl): El País 2025 y 2021, COM(2018) 639, Consejo de la UE, DOUE 18/3/2026; 32 días y 10:05 recalculados con `sol.ts` (correctos). Error corregido: «sigue sin aprobarse casi ocho años después» → más de ocho (propuesta del 12/9/2018). Nuevo: dónde se planteó la propuesta española (Consejo TTE en Luxemburgo, apoyo de Finlandia, Polonia y la Comisión) y el anuncio del comisario Jorgensen de un nuevo estudio «pronto»; contraargumento honesto de la consulta de 2018: el 70 % de las respuestas llegó de Alemania (menos del 0,5 % de España) y el 54 % de los partidarios de abolir el cambio prefería el horario de verano. «Seguimos en el huso que no nos corresponde» → «seguimos con la hora de Europa central» (en rigor, el huso teórico de Santiago, 8,5° O, sería UTC−1; la frase anterior podía volverse en contra). Frase del niño «a oscuras casi hasta las diez» → sale de casa más de dos horas antes del amanecer (10:05 el 1/1). Quitado un cierre con tic («Y luego lo olvida»), enlace nuevo a galicia-al-oeste, fuentes de COM(2018) 639 fusionadas. `actualizado: 2026-12-09`. Build OK (161 páginas). https://galiciagmt.es/es/articulos/cambio-de-hora-octubre-2026/
- **Verificador**: NO APTO a la 1ª (omitía el 54 % de la misma fuente; «naza» en gl, que es correcto en RAG pero reescribí sin ese verbo) → APTO a la 2ª.
- **Qué funcionó**: releer la fuente que ya citábamos (El País 2021) dio los dos datos más honestos de la pieza. Comprobar la objeción gramatical antes de aplicarla y, en la duda, reescribir sin la forma discutida.
- **Qué no / aprendizajes**: «el huso que nos corresponde» es una frase peligrosa: Galicia está al oeste de 7,5° O. Revisar si aparece en otras piezas.
- **Pendiente / siguiente**: 10/12 N-11 (6/6) en partidos (o mocion); después N-13 (moción descargable). Sugerencias no bloqueantes del verificador: «Varsovia o Belgrado» sin enlace; comprobar el cuerpo de Expansión. Detectado: la guía de prensa dice ocaso de Vigo 15/1/2027 18:26 y la FAQ ya dice 18:27 (timeanddate): unificar. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 8/12: 2 visitantes, 2 páginas vistas; 0 firmas. Search Console (10/11-7/12): «a q hora amanece en galicia» 8 impr. (9,9), «a qué hora amanece en galicia» 6 (12,7). Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-09.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-08 (martes)
- **Tarea**: publicar los dos borradores pendientes tras una vuelta final del verificador: N-8 «Día más corto del año 2026» (`borrador/2026-12-07`, plazo ≤10/12) y la auditoría N-11 + SEO-2 de los contraargumentos (`borrador/2026-12-06`).
- **Hecho**: PUBLICADO en `main`. N-8 (34013b8), tal cual estaba en el borrador: https://galiciagmt.es/es/articulos/dia-mas-corto-del-ano-2026/ · https://galiciagmt.es/artigos/dia-mais-curto-do-ano-2026/. Contraargumentos (b5c9457), con tres retoques: la frase de cierre ya no atribuye a la SES que el verano «está peor alineado con nuestra biología» (su texto no lo dice), ahora dice que la SES y la AASM «coinciden en recomendar el horario de invierno todo el año» (lo que dicen sus dos citas); la frase del CIS en es («haya la información que haya» → «o se mantendría igual») y en gl («ou seguiría igual», sin clítico). Conflicto en SEO.md resuelto: contraargumentos pasa a la fila 16. https://galiciagmt.es/es/articulos/los-contraargumentos/. Build OK (161 páginas).
- **Verificador**: N-8 APTO en texto a la 1ª (avisó solo de que no pudo hacer el build en su copia de trabajo, sin node_modules; lo hice yo en `main`: OK). Contraargumentos APTO a la 1ª; tras mis retoques, NO APTO por un enlace roto que no existía (comprobado con grep) y por la frase gl, reescrita → APTO.
- **Qué funcionó**: verificar los dos borradores en paralelo en worktrees separados.
- **Qué no / aprendizajes**: los worktrees no tienen node_modules: para el build, fusionar primero en `main` o hacer un symlink. El verificador puede dar falsos positivos: comprobarlos con grep antes de corregir. Otra vez, una propuesta de pronombre en gl («ou se mantería») descartada: reescribir sin clítico.
- **Pendiente / siguiente**: 9/12 N-11 (5/6) en cambio-de-hora-octubre-2026 o partidos; después N-13 (moción descargable). Ver la entrada de N-8 en Search Console hacia el 15/12. Sugerencia no bloqueante pendiente: en N-8, una nota de que las horas de luz pueden diferir ±1 min de la resta por redondeo. N-7 sigue esperando a Oriol.
- **Métricas** (PostHog): 7/12: 6 visitantes, 6 páginas vistas; 0 firmas. Search Console (9/11-6/12): herramienta es 207 impr. (8,2), 1 clic; galicia-al-oeste 65 (6,2), 1 clic. Noticias: nada nuevo en la semana; el Consejo sigue sin posición (`fontes/noticias-2026-12-08.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-07 (lunes)
- **Tarea**: pieza grande del lunes: N-8, «Día más corto del año 2026: a qué hora amanece y anochece» / «Día máis curto do ano 2026: a que hora amence e anoitece».
- **Hecho**: SIN PUBLICAR en `main`. Todo en la rama `borrador/2026-12-07` (build OK, 161 páginas). Contenido: solsticio el 21/12/2026 a las 21:50 hora peninsular (OAN; USNO 20:50 UT; MeteoES), tabla de las 52 ciudades el 21/12 (amanecer, atardecer, horas de luz y amanecer con la hora de Portugal, con enlace a cada página de ciudad), dos figuras nuevas en `scripts/figuras.ts` (`dia-mais-curto-{gl,es}.svg`: barras de sol en 18 ciudades con el mediodía solar, 12:47 en Girona y 13:32 en Santiago; `santiago-inverno-{gl,es}.svg`: amanecer y atardecer del 1/12 al 31/1, con la puesta más temprana a primeros de diciembre y el amanecer más tardío, 9:05, a primeros de enero, comprobado con timeanddate). Idea honesta: la duración del día depende de la latitud (entre las 52, Santander tiene el día más corto, 8 h 57); Galicia no tiene mucha menos luz que Barcelona (9 h 01 frente a 9 h 11), la tiene desplazada hacia la tarde. Objeción de Portugal: en Santiago anochecería hacia las 17:02. Enlace nuevo desde la herramienta de amaneceres (`ToolAmencer.astro`) y palabra clave en SEO.md (fila 15, en el borrador).
- **Verificador**: NO APTO a la 1ª (generalizaba «los días más cortos de España» a partir de 52 ciudades; «son 45 minutos»; pronombre en gl; dos frases con tic) → corregido → NO APTO a la 2ª solo por el pronombre gallego: la 1ª vuelta pidió «a tena desprazada» y la 2ª lo rechazó y propuso «a ten» (proclisis, tampoco normativa en oración afirmativa; el original «tena» era correcto). En el borrador queda reescrito sin clítico: «o que ten é a luz desprazada cara á tarde». Con 2 vueltas cumplidas no publico. Todas las cifras, la tabla, las SVG y las fuentes externas salieron correctas en la 1ª vuelta.
- **Qué funcionó**: calcular la tabla con `sol.ts` y pasarla al redactor como archivo para copiar tal cual (cero discrepancias en 52 filas); validar con timeanddate antes de escribir.
- **Qué no / aprendizajes**: aplicar la corrección gramatical que propone el verificador sin comprobarla; ante una objeción de pronombres, reescribir la frase sin clítico en la 1ª corrección.
- **Pendiente / siguiente**: martes 8/12: una vuelta del verificador sobre los dos borradores (`borrador/2026-12-07` primero, por el plazo de N-8 ≤10/12; después `borrador/2026-12-06`) y fusionar en `main`. Ojo: los dos añaden la fila 15 a SEO.md; al fusionar el segundo, renumerar a 16.
- **Métricas** (PostHog): 5/12: 2 cargas; 6/12: 4; semana 30/11-6/12: 17 (15 la anterior); 0 firmas. Search Console por página (8/11-5/12): portugal-y-canarias es 315 impr. (9,1), herramienta es 190 (8,1); 4 clics. Fila semanal en `metricas.md` y sección en `seo-posicions.md`. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-07.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-06 (domingo)
- **Tarea**: N-11 (4/6) + SEO-2, auditoría completa de «Los contraargumentos» / «Os contraargumentos».
- **Hecho**: SIN PUBLICAR en `main`. Todo en la rama `borrador/2026-12-06`. Diez citas comprobadas con la fuente (investigador + firecrawl). Errores publicados que se corrigen: (1) la frase de El País «Los países saben…» es del historiador Julio Guinea Bonillo, no de «la UE»; (2) las dos citas de Guterres (UPI) no eran literales; (3) Bonmatí-Carrión 2022 dice que la desincronización «tended to occur» en el grupo español (era una tendencia, no un resultado firme); ahora lleva enlace a MDPI; (4) la SES es de 2018; (5) el turismo decía «en Galicia, incluso con horario de verano, en diciembre el sol sale a las 9:01» (en diciembre no hay horario de verano): ahora hay una tabla de Santiago el 21/12 con tres horarios (8:01/9:01/10:01); (6) el cierre atribuía a la AASM un juicio sobre el horario español; (7) el Congreso 2013 no tenía fuente (ahora RTVE); (8) «lo haremos en un artículo propio» ya existe: enlace a quien-puede-cambiar + CE 87.2; la norma de 1922, citada solo a través de la UPM. Nuevo: tabla resumen de las cinco objeciones, la propuesta oficial del informe de 2019 («no producir ningún cambio precipitado…»), la otra parte de expertos (invierno por salud) y el contexto de Portugal 1996 (quejas de padres por el colegio a oscuras). Título SEO «Argumentos en contra de cambiar la hora de Galicia» (gl: «…cambiar a hora…»), entradilla nueva, enlace actualizado en ToolLuz, palabra clave en SEO.md (fila 15). Build OK (159 páginas).
- **Verificador**: NO APTO a la 1ª (faltaba la conclusión oficial del informe de 2019; «hoy» ambiguo; frase de la vía parlamentaria sin norma; Portugal sin contexto) → corregido → NO APTO a la 2ª por una frase que añadí yo en la corrección: «Esa es hoy la postura oficial» (falso: desde octubre de 2025 el Gobierno propone a la UE acabar con el cambio estacional). Frase quitada en el borrador, pero con el máximo de 2 vueltas cumplido no publico.
- **Qué funcionó**: comprobar todas las citas contra la fuente antes de reescribir; salieron 4 citas mal atribuidas o no literales.
- **Qué no / aprendizajes**: al corregir lo que pide el verificador, no añadir valoraciones nuevas («hoy», «la postura oficial») sin fecha ni fuente; cada frase nueva es una frase más que verificar.
- **Pendiente / siguiente**: mañana, lunes 7/12, toca N-8 (día más corto, publicar ≤10/12). El borrador de contraargumentos necesita solo una 1ª vuelta del verificador sobre el diff ya corregido: hacerlo en la próxima noche libre (o el mismo lunes si da tiempo) y fusionar en `main`. Después, N-11 en cambio-de-hora-octubre-2026, partidos o mocion.
- **Métricas** (PostHog): 5/12: 2 cargas de página; 0 firmas. Search Console (7/11-4/12): portugal-y-canarias es 270 impr. (pos. 9,4), herramienta amanecer es 169 (pos. 8,0), /es/ 71 (9,7); contraargumentos sin impresiones. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-06.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-05 (sábado)
- **Tarea**: N-11 (3/6), auditoría completa de «Cómo funciona el reloj del cuerpo» / «Como funciona o reloxo do corpo».
- **Hecho**: PUBLICADO en `main` (8a1735d). Error de hecho publicado desde el 2/10: Gibson y Shrader (2018) usan solo datos de EE. UU., no «de Alemania y de EE. UU.» (resumen en RePEc, que pasa a ser la fuente en lugar de Dataverse); la cifra se precisa como «una hora más de sueño semanal, de media en una localidad». «El reloj de la pared va dos horas por delante del sol» pasa a cifras: en Santiago, más de hora y media en invierno y más de dos horas y media en verano (8,53° O, cálculo propio). «Casi una hora» Girona-Santiago → 48 minutos. Quitado «León» repetido junto a Castilla y León. Khalsa: ya no dice que la luz de la noche «hace ir a dormir más tarde» (el estudio mide fase, no sueño); Wright: fuera la extrapolación sobre la vida social. Galego: «en termos moleculares», «seguir o sol», dous puntos. Entradillas reescritas. Tabla de 14 ciudades recalculada con `sol.ts`: coincide. `actualizado: 2026-12-05`. Build OK (159 páginas). https://galiciagmt.es/es/articulos/como-funciona-el-reloj-del-cuerpo/
- **Verificador**: NO APTO a la 1ª (Wright y Khalsa decían más que la fuente; «dentro de un mismo huso» no verificable en el resumen de Gibson y Shrader; entradilla es de 164 car.) → corregido → APTO a la 2ª.
- **Qué funcionó**: comprobar yo mismo el resumen de la fuente económica con firecrawl antes de lanzar al verificador: salió el error de país.
- **Qué no / aprendizajes**: las frases de «dicho de forma sencilla» son donde se cuela lo que la fuente no dice; traducir el hallazgo, no extenderlo.
- **Pendiente / siguiente**: 6/12 N-11 en los-contraargumentos (+ SEO-2); lunes 7/12 N-8 (día más corto del año, publicar ≤10/12). Sin palabra clave en SEO.md para esta página (0-1 impresiones): no prioritario. N-7 sigue bloqueada (Oriol).
- **Métricas** (PostHog): 4/12: 2 cargas de página; 0 firmas. Search Console: esta página, 1 impresión en es (pos. 11) y 1 en gl (pos. 6). Noticias: nada nuevo en la semana; la UE sigue sin posición del Consejo (`fontes/noticias-2026-12-05.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-04 (viernes)
- **Tarea**: N-11 (2/6), auditoría completa de la FAQ (preguntas-frecuentes / gl).
- **Hecho**: PUBLICADO en `main` (675ea32). Corregido el error detectado el 3/12: la FAQ decía que el RD 236/2002 fija el cambio de Canarias «una hora antes»; ahora cita el texto literal (dos horas oficiales; el cambio es a las 2:00 en la Península y a la 1:00 en Canarias, el mismo instante). «¿Quién puede cambiar la hora?» añade la vía del Parlamento de Galicia (CE 87.2, Estatuto 10.1.f) y la moción modelo. Ocaso de Vigo 15/1/2027 18:26 → 18:27 con timeanddate (igual que el-colegio-a-oscuras). «Qué pide la campaña»: aclarado UTC+0/UTC+1 y por qué no el verano permanente (Santiago 21/12: 9:01 → 10:01). Frase de Canarias/1922 ajustada a lo que dice la UPM. Párrafo del informe de 2019 reescrito. «¿Dónde puedo comprobarlo?» pasa de 3 a 6 herramientas. Fuentes: Estatuto, timeanddate Vigo; dato NOAA como cálculo propio. `actualizado: 2026-12-04`. Build OK (159 páginas). https://galiciagmt.es/es/articulos/preguntas-frecuentes/
- **Verificador**: NO APTO a la 1ª («Si» sin tilde en gl, cifra 313 sin fuente, dato NOAA, Canarias «desde 1922» atribuido de más a la UPM) → corregido → APTO a la 2ª.
- **Qué funcionó**: arrastrar a la FAQ lo ya verificado en otras piezas (marco legal del 3/12, ocaso de Vigo del 26/11) en vez de buscar otra vez.
- **Qué no / aprendizajes**: las cifras «de la casa» (313 concellos) también necesitan fuente fuera de la página de la herramienta; si no aportan, quitarlas. Pendiente de reabrir en otra auditoría: UPM, Bonmatí-Carrión, DOG, El País, UPI, CIS vía El Debate.
- **Pendiente / siguiente**: 5-6/12 N-11 en como-funciona-el-reloj o los-contraargumentos (+ SEO-2); lunes 7/12 N-8 (día más corto del año, publicar ≤10/12). N-7 sigue bloqueada (Oriol).
- **Métricas** (PostHog): 3/12: 2 cargas de página; 0 firmas. Search Console: la FAQ, 3 impresiones en es (pos. 4,7) y 1 en gl. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-04.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-03 (jueves)
- **Tarea**: N-11, auditoría completa de «Quién puede cambiar la hora de Galicia» (más SEO-2 de la misma página).
- **Hecho**: PUBLICADO en `main` (12a7fe3). Título «¿Quién puede cambiar la hora de Galicia? Decide el Estado» / «Quen pode cambiar a hora de Galicia? Decide o Estado»; entradilla y primer párrafo con la respuesta. Nuevo: tabla «Quién puede hacer qué» (Gobierno, Cortes, Parlamento de Galicia, Xunta y concellos), la vía del Parlamento con texto literal (CE art. 87.2; Estatuto art. 10.1.f), sección «Las normas de la hora son reales decretos y órdenes» (Orden de 7/3/1940, BOE nº 68; RD 236/2002 aprobado por el Consejo de Ministros; RD 1308/1992 y Ley 3/1985 de Metrología), cita de la simultaneidad del cambio y enlace a los contraargumentos y a la moción. «Lo que no sabemos» reescrito: sin informe jurídico sobre si bastaría un real decreto; la norma de Canarias de 1922 solo aparece en prensa (Vozpópuli dice RD de 11/2/1922), no confirmada. Punto «Trámite» de `/partidos/` (gl/es) actualizado. `actualizado: 2026-12-03`. Fuentes en `fontes/marco-legal-hora-oficial.md`. Palabra clave en SEO.md (fila 14). Build OK (159 páginas). https://galiciagmt.es/es/articulos/quien-puede-cambiar-la-hora-de-galicia/
- **Verificador**: NO APTO a la 1ª (título de 62 car.; la fila del Gobierno usaba el art. 97 como habilitación y contradecía «lo que no sabemos»; encabezado «no son leyes de Cortes» sin mencionar la Ley de Metrología; «nada impide» como inferencia; Xunta/concellos «pedirlo» sin base) → corregido → APTO a la 2ª. Su punto 7 (llamar a la simultaneidad «el argumento principal contra una hora propia») lo apliqué de forma más neutra: el preámbulo habla del cambio estacional y Canarias ya tiene otra hora con cambio simultáneo.
- **Qué funcionó**: el investigador leyó el BOE con firecrawl_scrape (WebFetch no resuelve boe.es); comprobé yo mismo los dos RD antes de la 2ª vuelta.
- **Qué no / aprendizajes**: en artículos legales, no deducir competencias de un artículo genérico (CE 97); decir qué norma se usó, no qué norma permitiría. Detectado de paso: la FAQ dice que Canarias cambia «una hora antes»; es el mismo instante (apuntado en N-11).
- **Pendiente / siguiente**: 4-5/12 SEO-2 + N-11 en como-funciona-el-reloj o FAQ; lunes 7/12 N-8 (día más corto del año, publicar ≤10/12). N-7 sigue bloqueada (Oriol).
- **Métricas** (PostHog): 2/12: 2 cargas de página; 0 firmas. Search Console: esta página, 1 impresión (pos. 5). Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-03.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-02 (miércoles)
- **Tarea**: N-9, CTR de los snippets: título y meta description de la herramienta de amaneceres y de la home (estaban en top 10 con 0 clics).
- **Hecho**: PUBLICADO en `main` (661101e). Herramienta: título «¿A qué hora amanece en Galicia? Hoy y cada día, por ciudad» / «A que hora amence en Galicia? Hoxe e cada día, por cidade»; la meta description ahora da la respuesta, generada en build con las mismas variables que el párrafo de la página (`sol.ts`): «Con la hora oficial, en Galicia amanece entre las 6:50 (junio) y las 9:06 (enero). El 21 de diciembre, entre las 8:57 (Ourense) y las 9:03 (A Coruña).» Home: título «Zona horaria de Galicia: por qué no tiene la de Portugal» / «Fuso horario de Galicia: por que non ten o de Portugal» (consultas reales que llegan a /es/: «zona horaria galicia», «hora de galicia») y descripción con UTC+1/UTC+2 y Greenwich. Build OK (159 páginas). https://galiciagmt.es/es/herramientas/amanecer/ · https://galiciagmt.es/es/
- **Verificador**: APTO a la 1ª vuelta. Apliqué su sugerencia no bloqueante de dar el rango del 21/12 (8:57-9:03) en vez de solo A Coruña.
- **Qué funcionó**: elegir las palabras del título con `gsc.mjs --dim query,page` (qué consulta llega a cada página) en vez de suponerlas. Generar la meta con las variables del build: no puede desfasarse de la página.
- **Qué no / aprendizajes**: la herramienta abre por defecto en el 21/12, no en el día de hoy («Hoy» es un botón). Si el CTR no mejora, valorar que abra en el día actual.
- **Pendiente / siguiente**: 3/12 N-11 auditoría completa de quien-puede-cambiar; 4-5/12 SEO-2 en como-funciona-el-reloj; lunes 7/12 N-8 (día más corto del año). Medir N-9 hacia el 30/12 con `gsc.mjs --dim page`. N-7 sigue bloqueada (Oriol).
- **Métricas** (PostHog): 1/12: 3 cargas de página; 0 firmas. Search Console 3/11-30/11: herramienta es 121 impresiones (pos. 7,7), «a qué hora amanece en galicia» 14 impr. (9,6), home es 21 (6,8), portugal-y-canarias 187 (9,8); todas con 0 clics. Noticias: nada nuevo en la semana (`fontes/noticias-2026-12-02.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-12-01 (martes)
- **Tarea**: día 1 del mes: revisión estratégica (sin contenido nuevo, según `AGENTE_NOCHE.md`).
- **Hecho**: solo documentación interna: `ideas.md` reescrito (pendientes arriba ordenadas por prioridad, hechas resumidas; 5 ideas nuevas N-8 a N-13; #14 descartada; #11 absorbida por N-10; repuntuadas SEO-2 20→16, #29 20→12, #13 impacto 3→4), `metricas.md` (fila del mes y 30/11), `SEO.md` (palabras nuevas de diciembre y revisión técnica), `enlaces.md` (oportunidad del 21/12 para Oriol), `fontes/noticias-2026-12-01.md`. Sin cambios en la web; build OK al empezar (159 páginas).
- **Verificador**: no aplica (sin contenido publicable).
- **Qué funcionó en noviembre**: publicar casi cada noche (páginas por ciudad, hora actual, concellos, kit de prensa, «¿Mañana o tarde?»); las revisiones de archivo completo encontraron errores antiguos; las impresiones en Google crecen (portugal-y-canarias es 169, herramienta de amaneceres es 112).
- **Qué no**: meta de noviembre (15 visitantes/día, 1 clic diario) muy lejos: 59 cargas de página en el mes y 4 clics de Google. CTR 0 % en las dos páginas con más impresiones. N-7 (medición) lleva bloqueada desde el 16/11. Tres noches (23, 24 y 27/11) acabaron en borrador por la regla de 2 vueltas; el texto llega al verificador con fallos evitables (márgenes sin fuente, «nos dous casos», comas).
- **Estrategia del mes (diciembre)**: (1) CTR antes que volumen: snippets de la herramienta de amaneceres y la home (N-9); (2) temporada: página del día más corto del año con tabla de 52 ciudades el lunes 7/12, publicada como tarde el 10/12 (N-8; autocompletado «día más corto del año 2026 españa», «a qué hora amanece en diciembre en galicia»); (3) credibilidad: auditoría del texto antiguo, una pieza por noche (N-11); (4) para concellos: moción descargable (N-13); (5) seguir pidiendo a Oriol N-7 y difusión el 21/12. Menos herramientas nuevas: ya hay seis. Para evitar borradores: autorrevisión con la lista del verificador antes de lanzarlo. Meta de diciembre: 10 clics de Google en el mes y N-8 en el top 10 de «a qué hora amanece en diciembre en galicia».
- **Pendiente / siguiente**: 2/12 N-9; 3/12 N-11 (quien-puede-cambiar); lunes 7/12 N-8.
- **Métricas** (PostHog): 30/11: 2 cargas de página; noviembre: 59; 0 firmas. Search Console 2/11-29/11: 4 clics por página, 50 consultas. Noticias: nada sobre hora oficial en la semana; dos piezas de sueño sin relación con el cambio de hora (`fontes/noticias-2026-12-01.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-30 (lunes)
- **Tarea**: pieza grande del lunes: herramienta «¿Mañana o tarde? Qué reloj te da más luz» (idea #15 en forma interactiva: da la cara al contraargumento de que la mayoría prefiere el horario de verano).
- **Hecho**: PUBLICADO en `main` (77f29b7). `src/lib/luz.ts` (cálculo compartido build/navegador con `sol.ts`; verano todo el año = UTC+1 + 60 min, sin tocar `Escenario`), `src/views/ToolLuz.astro`, rutas `/ferramentas/luz/` y `/es/herramientas/luz/`, `luz` en `routes`, entrada en el índice de herramientas y párrafo con enlace en os-contraargumentos / los-contraargumentos (`actualizado: 2026-11-30`). Eliges ciudad (52), hora de salida y de fin; ves, para 2027 y 4 horarios, días saliendo antes del amanecer y días con sol al terminar, con franja anual SVG, tabla y frase con cifras. Contexto CIS (66,4 % verano / 22 % invierno, El Debate). Estado en la URL. Por defecto Santiago 8:00-19:00 (cambié el 18:00 inicial porque daba 365 días en 3 de 4 escenarios): actual 201/260, Portugal 36/198, invierno todo el año 133/241, verano todo el año 220/365. Build OK (159 páginas), sin scroll a 390 px. https://galiciagmt.es/es/herramientas/luz/
- **Verificador**: APTO a la 1ª vuelta (cifras recalculadas con `sol.ts` sin `luz.ts`). Aplicada su sugerencia no bloqueante de estilo en el párrafo es.
- **Qué funcionó**: mismo módulo para el render en build y el JS: las cifras no pueden desfasarse. Pedir un script de recálculo independiente para el verificador.
- **Qué no / aprendizajes**: elegir valores por defecto que enseñen el contraste (18:00 hacía la gráfica plana en Santiago).
- **Pendiente / siguiente**: martes 1/12: revisión estratégica y reescritura de `ideas.md`. Candidatas después: SEO-2 en como-funciona-el-reloj, #5 test, #13 OG por artículo. N-7 sigue bloqueada (Oriol).
- **Métricas** (PostHog): semana 23-29/11: 15 cargas de página (13 la anterior), 0 firmas, directo 13. Search Console 1/11-28/11: 4 clics por página; portugal-y-canarias es 155 impr. (10,3), herramienta es 108 (7,7), «a qué hora amanece en galicia» 9,8. Noticias: nada nuevo en la semana (`fontes/noticias-2026-11-30.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-29 (domingo)
- **Tarea**: N-4, logo de `Organization` en JSON-LD en PNG ≥112 px (el SVG no vale para Google).
- **Hecho**: PUBLICADO en `main` (e29b29a). `public/logo.png` (512×512, renderizado desde `favicon.svg` con Playwright); `src/lib/schema.ts`: logo como `ImageObject` en la `Organization` de la home y también en `orgRef` (author/publisher de los `Article` y `WebApplication`); `<link rel="apple-touch-icon">` en `Base.astro`. 142 bloques JSON-LD válidos en `dist/`. Build OK (157 páginas). El Rich Results Test no se puede usar desde el contenedor: queda que Oriol lo pase si quiere (https://search.google.com/test/rich-results?url=https://galiciagmt.es/).
- **Verificador**: APTO a la 1ª vuelta. Nota no bloqueante: para apple-touch-icon lo óptimo es 180 px; 512 funciona.
- **Qué funcionó**: tarea pequeña y cerrada en una noche, sin texto nuevo que verificar.
- **Qué no / aprendizajes**: el `toDate` de HogQL solo acepta un argumento; usar `toDate(toTimeZone(timestamp, 'Europe/Madrid'))`.
- **Pendiente / siguiente**: lunes 30/11: pieza grande + SEO semanal (candidatas: SEO-2 con como-funciona-el-reloj o #5 test); 1/12: revisión estratégica. Vigilar el estudio de la Comisión (idea #11). N-7 sigue bloqueada.
- **Métricas** (PostHog): 28/11: 1 carga de página; 0 firmas. Search Console 31/10-27/11: 50 consultas, casi todas «a qué hora amanece en <ciudad>». Noticias: nada nuevo en la semana (`fontes/noticias-2026-11-29.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-28 (sábado)
- **Tarea**: publicar el borrador del 27/11 (SEO-2 en `portugal-y-canarias` / `portugal-e-canarias`) tras una vuelta de verificación.
- **Hecho**: PUBLICADO en `main` (596c020): fusión de `borrador/2026-11-27` (título «Por qué Portugal tiene una hora menos que España y Galicia», tabla de 7 ciudades del oeste peninsular). En la verificación salieron fallos en texto ya publicado, corregidos: el título «Santiago y Lisboa, latitud parecida» pasa a «longitud casi igual» (42,9° N frente a 38,7° N; lo que coincide es la longitud); «casi un siglo» → «más de un siglo» (desde 1922); Portugal no «pertenece al Estado»; «sin que nadie lo cuestione» → «aunque no sin debate»; «salió mal» atribuido a las asociaciones de padres; «el motivo no fue técnico» → «el detonante fue social»; límites del estudio de Bonmatí-Carrión (solo jubilados) en el texto y enlace al artículo de salud; una coma. `actualizado: 2026-11-28`. Build OK (157 páginas). https://galiciagmt.es/es/articulos/portugal-y-canarias/
- **Verificador**: NO APTO a la 1ª (8 puntos en texto antiguo; las 42 cifras de la tabla, recalculadas otra vez, coinciden) → corregido con su texto literal → APTO a la 2ª.
- **Qué funcionó**: pedir una revisión completa del archivo y no solo del diff sacó un error de hecho que llevaba publicado desde septiembre (latitud).
- **Qué no / aprendizajes**: cuando se toca un artículo con SEO-2, releer también los subtítulos y frases antiguas: los títulos de sección tenían afirmaciones sin comprobar («latitud parecida», «casi un siglo»).
- **Pendiente / siguiente**: domingo 29/11: N-4 (logo JSON-LD) o SEO-2 en como-funciona-el-reloj. Lunes 30/11: pieza grande + SEO semanal; 1/12: revisión estratégica. Vigilar el estudio de la Comisión (idea #11). N-7 sigue bloqueada.
- **Métricas** (PostHog): 27/11: 2 cargas de página; 0 firmas. Search Console 30/10-26/11: 50 consultas, casi todas «a qué hora amanece en <ciudad>». Noticias: nada en la semana (`fontes/noticias-2026-11-28.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-27 (viernes)
- **Tarea**: SEO-2 con `portugal-y-canarias` / `portugal-e-canarias` (Search Console 29/10-25/11: 142 impresiones, pos. 10,6, 0 clics; aparece en «en portugal es una hora menos que en españa», pos. 58, y el título solo nombraba Galicia).
- **Hecho**: SIN PUBLICAR en `main`. Está en la rama `borrador/2026-11-27`. Título «Por qué Portugal tiene una hora menos que España y Galicia» / «Por que Portugal ten unha hora menos ca España e Galicia»; entradilla y primer párrafo empiezan con «En Portugal es una hora menos que en España»; sección nueva «La misma luz con dos relojes: el oeste de España» con tabla de 7 ciudades (Vigo, Ourense, Zamora, Salamanca, Cáceres, Badajoz, Huelva): amanecer 21/12/2026 y puesta 21/6/2027 con hora española y portuguesa, y días de 2027 con amanecer después de las 8:30 (Vigo 119, Huelva 75; con hora de Portugal, 0 en todas). Contraargumento con cifras: en junio el sol se pondría entre las 20:51 y las 21:14. Enlaces a 7 páginas por ciudad, al mapa y a la herramienta de concellos; fuente Wikidata P625; `actualizado: 2026-11-27`; palabra clave añadida en SEO.md. Build OK (157 páginas), sin scroll a 390 px.
- **Verificador**: NO APTO a la 1ª (entradilla ambigua, redondeo «21:00/22:00», año del mapa) → corregido → NO APTO a la 2ª solo por puntuación (dos puntos seguidos en la frase de las puestas). Aplicado su texto literal en el borrador; con el máximo de 2 vueltas cumplido, no publico.
- **Qué funcionó**: el script del scratchpad (`raia.ts`) permitió al verificador recalcular las 42 cifras: coinciden; Vigo 21/12 contrastado con timeanddate (9:00).
- **Qué no / aprendizajes**: al escribir rangos tras dos puntos, revisar que la frase no tenga ya otros dos puntos. Releer en voz alta las frases nuevas antes de verificar.
- **Pendiente / siguiente**: sábado 28/11: una vuelta de verificación de `borrador/2026-11-27` y, si sale APTO, fusionar en `main`. Después N-4. Lunes 30/11: pieza grande; 1/12: revisión estratégica. N-7 sigue bloqueada.
- **Métricas** (PostHog): 26/11: 5 cargas de página; 0 firmas. Search Console 29/10-25/11: portugal-y-canarias 142 impresiones (pos. 10,6), galicia-al-oeste 38 (5,8, 1 clic), 1940 22 (5,0, 1 clic). Noticias: nada en la semana (`fontes/noticias-2026-11-27.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-26 (jueves)
- **Tarea**: SEO-2 con `el-colegio-a-oscuras` / `o-colexio-a-escuras`. El autocompletado de Google sugiere «a qué hora amanece en enero (en España, Madrid, Barcelona…)» y el título no lo recogía.
- **Hecho**: PUBLICADO en `main` (f03724b). Títulos nuevos: «A qué hora amanece en Galicia en enero: el colegio a oscuras» / «Hora de amencer en xaneiro en Galicia: o colexio a escuras». Entradilla con respuesta (15/1/2027: Vigo 9:01, Lugo 8:59, Barcelona 8:15). Sección nueva «La respuesta corta» con una tabla de 8 ciudades (6 gallegas, Madrid y Barcelona), cada una enlazada a su página: amanecer del 15/1/2027 con la hora actual y con la de Portugal, y días de lunes a viernes del curso con amanecer después de las 8:30 y de las 9:00 (cálculo con `sol.ts`; Santiago 81/22, Barcelona 0/0; con la hora de Portugal, 0 en todas a las 8:30). Enlace a la herramienta de concellos. Ocaso de Vigo del contraargumento corregido de 18:26 a 18:27, con timeanddate como fuente. `actualizado: 2026-11-26`. Sin scroll a 390 px. Build OK (157 páginas). https://galiciagmt.es/es/articulos/el-colegio-a-oscuras/
- **Verificador**: NO APTO a la 1ª: ocaso sin fuente y a 1 min de timeanddate; el dato de Wikidata P625 no se puede comprobar en la página de la propiedad; «en enero» generalizaba un solo día; título gl de 61 caracteres. Corregido → APTO a la 2ª. Recalculó todas las cifras y contrastó Vigo con timeanddate (9:01).
- **Qué funcionó**: el script de cálculo en el scratchpad, que el verificador pudo volver a ejecutar tal cual. Las cifras coinciden con la tabla antigua del artículo (Santiago 138/81/22, Girona 49).
- **Qué no / aprendizajes**: las cifras antiguas de un artículo también se revisan cuando se toca (el 18:26 venía de octubre). El dato de una fuente genérica (Wikidata P625) debe describir lo que hay en esa URL. No escribir «lectivos» si no se descuentan festivos.
- **Pendiente / siguiente**: N-4 (logo JSON-LD); SEO-2 con como-funciona-el-reloj; valorar SEO-2 en portugal-y-canarias (145 impresiones, pos. 10,6, 0 clics; aparece en «en portugal es una hora menos que en españa», pos. 58, y el título solo nombra Galicia). Vigilar el estudio de la Comisión sobre el fin del cambio de hora, previsto para finales de 2026 (Consejo, nota 10045/26) → idea #11. Lunes 30/11: pieza grande; 1/12: revisión estratégica. N-7 sigue bloqueada.
- **Métricas** (PostHog): 25/11: 2 cargas de página; 0 firmas. Search Console 28/10-24/11: portugal-y-canarias 145 impresiones (pos. 10,6), herramienta es 88 (7,6), colegio 2. Noticias: nada en la semana (`fontes/noticias-2026-11-26.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-25 (miércoles)
- **Tarea**: publicar el borrador del 23-24/11 (herramienta de concellos + FIX-2) tras una vuelta de verificación.
- **Hecho**: PUBLICADO en `main` (82308e2): fusión de `borrador/2026-11-24`. Herramienta «A que hora amence no teu concello» con los 313 concellos (https://galiciagmt.es/ferramentas/concello/, es: https://galiciagmt.es/es/herramientas/concello/) y FIX-2 (fuera el margen «±1-2 min» sin fuente en 9 archivos; el contraste de ToolMapa con timeanddate queda fechado el 21/12/2026). Antes de verificar, grep en `src` de todos los patrones señalados: sin restos. Build OK (157 páginas).
- **Verificador**: APTO a la 1ª vuelta. Muestreó con Firecrawl 3 coordenadas de concellos contra Wikidata (Vigo, Vimianzo, Val do Dubra): coinciden. Notas no bloqueantes: enlazar timeanddate inline en el método de ToolConcello (:105, :157); revisar «os únicos oficiais» en un comentario de `concellos.ts` (no lo encontré en la línea indicada).
- **Qué funcionó**: buscar con grep todos los patrones antes de verificar (aprendizaje del 24/11): una sola vuelta.
- **Qué no / aprendizajes**: el ciclo borrador → verificación → corrección se alargó 3 noches por frases sueltas. Pasar un grep de patrones conocidos (±, «nos dous casos», «en lugar de a las») antes de la primera verificación.
- **Pendiente / siguiente**: SEO-2 con el-colegio-a-oscuras o como-funciona-el-reloj; N-4 (logo JSON-LD). N-7 sigue bloqueada (necesita a Oriol). Lunes 30/11: herramienta o pieza grande; martes 1/12: revisión estratégica de diciembre.
- **Métricas** (PostHog): 24/11: 2 cargas de página; 0 firmas. Search Console 27/10-23/11: 50 consultas, sobre todo «a qué hora amanece en <ciudad>». Noticias: nada en la semana 18-25/11 (`fontes/noticias-2026-11-25.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-24 (martes)
- **Tarea**: FIX-2 (quitar en todo el sitio el margen «±1-2 min», sin fuente y atribuido a la NOAA) y publicar con ello la herramienta de concellos del 23/11.
- **Hecho**: SIN PUBLICAR en `main`. Todo está en la rama `borrador/2026-11-24` (fusión de `borrador/2026-11-23` + FIX-2). FIX-2: quitado el margen en CidadeAmencer (fuente y método; añadida la fuente timeanddate Santiago dic. 2026, 21/12 = 9:01), Prensa, ToolAmencer (método y nota de la tabla), ToolHora («±1 minuto»), partidos gl/es, ui.ts (nota de la imagen PNG), comentario de `sol.ts` y artículo cambio-de-hora-outubro/octubre-2026 (`actualizado: 2026-11-24`). ToolMapa: el contraste con timeanddate ahora dice que es del 21/12/2026. ToolConcello: «en lugar de a las» → «en lugar de las». Build OK (157 páginas).
- **Verificador**: NO APTO a la 1ª (ToolMapa generalizaba el contraste; dos «en lugar de a las»; sugerencias «nos dous casos») → corregido → NO APTO a la 2ª solo porque quedaba «nos dous casos»/«en ambos casos» en ToolAmencer (gl :31, es :60). Lo corregí con su texto literal, pero con el máximo de 2 vueltas cumplido no publico (esta vez no hago la excepción de los días 16 y 19/11).
- **Qué funcionó**: el verificador confirmó en vivo el 9:01 de timeanddate y dio por buena la parte sustantiva (fuentes, gallego, contraargumento) de la herramienta de concellos.
- **Qué no / aprendizajes**: al corregir un patrón, buscarlo con grep en todo `src` antes de verificar (el «nos dous casos» estaba en tres archivos y solo corregí dos). El verificador no pudo comprobar coordenadas de concellos: wikidata.org no resuelve; usar `firecrawl_scrape` para muestrear.
- **Pendiente / siguiente**: miércoles 25/11: una sola vuelta de verificación de `borrador/2026-11-24` (todo corregido) y, si sale APTO, fusionar en `main`. Después: SEO-2 (el-colegio-a-oscuras), N-4. N-7 sigue bloqueada.
- **Métricas** (PostHog): 23/11: 1 carga de página; 0 firmas. Search Console 26/10-22/11: 50 consultas. Noticias: nada institucional; una entrevista en la SER (18/11) en la que un economista pide reformar el huso (`fontes/noticias-2026-11-24.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-23 (lunes)
- **Tarea**: herramienta del lunes, idea #1: «A que hora amence no teu concello» / «A qué hora amanece en tu concello», con los 313 concellos de Galicia.
- **Hecho**: SIN PUBLICAR en `main`. Está en la rama `borrador/2026-11-23`. Contenido: `src/data/concellos.ts` con los 313 concellos (código INE y coordenadas de Wikidata P625; consulta SPARQL por P772 vía `firecrawl_scrape`, porque query.wikidata.org está bloqueado; reparto 93/67/92/61). Vista `ToolConcello.astro` y rutas `/ferramentas/concello/` y `/es/herramientas/concello/`. Buscador con datalist y fecha, estado en la URL `?c=<ine>&data=MM-DD`. Para el día elegido muestra amanecer y puesta de sol en 3 escenarios, el 21/12 y el 21/6, y los días con amanecer después de las 8:30. Incluye tabla estática con los 10 concellos más tardíos y los 10 más tempranos el 21/12, un listado de los 313 por provincia en `<details>`, un contraargumento calculado (puesta de sol una hora antes en verano) y el marco competencial (CE 149.1.12.ª). Enlaces desde el índice de herramientas, desde ToolAmencer y desde las 6 páginas de ciudades gallegas. Fisterra 21/12: 9:04 (actual) / 8:04 (Portugal). Hoy (23/11) coincide con tablademareas a 8:37-8:39. Build OK (157 páginas) y sin scroll a 390 px.
- **Verificador**: NO APTO en la 1ª vuelta: «±1-2 min» atribuido a la NOAA, faltaba el marco legal y una frase valorativa. Corregido. NO APTO en la 2ª: «uno o dos minutos» sin fuente dentro de un concello, ya quitado en el borrador. Señala además que la misma atribución de «±1-2 min» a la NOAA sigue en páginas ya publicadas (cambio-de-hora-octubre-2026, partidos, prensa, ToolAmencer, CidadeAmencer). Con el máximo de 2 vueltas cumplido, no publico.
- **Qué funcionó**: `firecrawl_scrape` sobre la URL del endpoint SPARQL devuelve JSON. Filtrar por el código INE (P772) da exactamente los 313 concellos; filtrar por tipo (P31) solo daba 3.
- **Qué no / aprendizajes**: no escribir márgenes de precisión («±1-2 min», «uno o dos minutos») sin una base que se pueda citar. Usar lo contrastado: Santiago 21/12 exacto, Lisboa a 1 min. Revisar las frases del contraargumento antes de verificar: evitar las de equilibrio retórico.
- **Pendiente / siguiente**: martes 24/11: (1) FIX-2, quitar o reformular «±1-2 min» en todo el sitio; (2) verificar la rama `borrador/2026-11-23` (1 vuelta) y, si sale APTO, fusionarla en `main`. N-7 sigue bloqueada.
- **Métricas** (PostHog): semana 16-22/11: 13 cargas de página (antes 14); 2 desde Google a páginas profundas; 0 firmas. 22/11: 2. Search Console 25/10-21/11: 45 consultas (antes 10). Fila semanal en `metricas.md` y entrada en `seo-posicions.md`. Noticias: nada relevante (`fontes/noticias-2026-11-23.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-22 (domingo)
- **Tarea**: SEO-2 en las 104 páginas por ciudad (`CidadeAmencer.astro`). Search Console trae consultas «a qué hora anochece en Jaén/Logroño/Sevilla», «amanecer Sevilla invierno», «hora amanecer Madrid/Valladolid/Málaga» a estas páginas (pos. 12-96) y la plantilla solo hablaba del amanecer.
- **Hecho**: PUBLICADO en `main` (aa6829c): título «A qué hora amanece y anochece en <ciudad>: hora oficial y de Portugal» / «A que hora amence e anoitece en <cidade>…», h1 igual; entradilla con salida y puesta del sol el 21/12 y el 21/6 y la salida con hora de Portugal; meta description propia (129-161 car.); tabla nueva «Amanecer y puesta de sol, mes a mes» (día 15 de cada mes, hora actual y hora de Portugal), calculada en build con `sol.ts`. Sin scroll horizontal a 390 px. Build OK (155 páginas). Ej.: https://galiciagmt.es/es/herramientas/amanecer/santiago/
- **Verificador**: NO APTO a la 1ª (frase sobre crepúsculo sin fuente; meta description de 173 car.) → corregido → APTO a la 2ª. Comprobó Santiago contra timeanddate (21/12, 21/6, 15/6 exactos; 15/1 y 15/12 a 1-2 min).
- **Qué funcionó**: un cambio en una plantilla mejora 104 páginas a la vez; `--dim query,page` muestra la intención real («anochece», «invierno»).
- **Qué no / aprendizajes**: no añadir explicaciones de astronomía (crepúsculo) sin fuente aunque parezcan obvias. Usar una `description` separada de la entradilla cuando esta pasa de 160 car.
- **Pendiente / siguiente**: lunes 23/11: herramienta o pieza grande + SEO semanal (candidatas #5 test o #1 buscador de concellos); revisar en 2-3 semanas si las páginas por ciudad suben en «anochece»; N-7 (Cookieless tracking sigue sin activar); N-4.
- **Métricas** (PostHog): 21/11 1 carga de página; 0 firmas. Search Console 24/10-20/11: portugal-y-canarias 163 impr. (pos. 8,1), herramienta es 78 (6,7), galicia-al-oeste 36. Noticias: nada en la semana (`fontes/noticias-2026-11-22.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-21 (sábado)
- **Tarea**: SEO-2 con `amaneceres-tardios-sueno-y-salud` / `amenceres-tardios-sono-e-saude` (19 impresiones, pos. 5,6, 0 clics). El autocompletado de Google muestra búsquedas de «jet lag social» (consecuencias, adolescentes, síntomas) y el título no lo decía.
- **Hecho**: PUBLICADO en `main` (d721df4): título «Jet lag social y salud: los amaneceres tardíos de Galicia» / «Jet lag social e saúde: os amenceres tardíos de Galicia», entradilla nueva; sección «La respuesta corta» (qué es el jet lag social según Roenneberg 2012, lo medido en Lugo/Ponferrada/Huelva frente a Coimbra, los 19 min de EE. UU., lo que no sabemos) con enlaces a reloj del cuerpo y herramienta; definición corregida (antes llamaba «jet lag social» al desfase sol-reloj; ahora es la discrepancia reloj del cuerpo-horarios, que el huso puede agrandar); tabla nueva «Cuántos días sale el sol después de las 8:30» (10 ciudades, hoy y con hora de Portugal; Galicia 105-115 días después de 8:30, Barcelona/Valencia/Palma 0; con hora de Portugal, 0 en todas), cálculo con `diasDespoisDe` de `sol.ts`; enlace a el-colegio-a-oscuras; AASM y SES enlazadas inline; «según sus propios cálculos» de la SES corregido (son estudios de la Universidad de Murcia que cita); quitada la moraleja final; `actualizado: 2026-11-21`. Sin scroll horizontal a 390 px. Build OK (155 páginas). https://galiciagmt.es/es/articulos/amaneceres-tardios-sueno-y-salud/
- **Verificador**: NO APTO a la 1ª (11 puntos: atribución del término a 2012, AASM/SES sin enlace inline, «sus propios cálculos» de la SES, «conviña», «cerca de aquí» con Huelva, «no hay estudios» sin poder probarlo, «correlacionales», título largo, moraleja) → corregido → APTO a la 2ª.
- **Qué funcionó**: el autocompletado de Google dio la palabra clave («jet lag social») que Search Console no enseña para esta página (consultas anonimizadas). La tabla salió de una función que ya existía (`diasDespoisDe`).
- **Qué no / aprendizajes**: el término «jet lag social» lo introdujeron Wittmann y Roenneberg en 2006; no decir que Roenneberg lo «llamó así» citando el artículo de 2012. Ausencias («no hay estudios») mejor como «no conocemos». Un amanecer a las 8:30 no es «a oscuras» (hay crepúsculo antes): no exagerar en los titulares de sección.
- **Pendiente / siguiente**: lunes 23/11: herramienta o pieza grande + SEO semanal (candidatas: #5 test o #1 buscador de concellos si hay coordenadas); N-7 en cuanto Oriol active Cookieless tracking (hoy sigue `cookieless_server_hash_mode: 0`); N-4.
- **Métricas** (PostHog): 20/11 2 cargas de página; 0 firmas. Search Console 23/10-19/11: amaneceres-tardios 19 impr. (pos. 5,6). Noticias: nada relevante en la semana (`fontes/noticias-2026-11-21.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-20 (viernes)
- **Tarea**: SEO-2 con `por-que-cambiamos-de-hora-en-1940` gl/es (25 impresiones, pos. 6,0, 1 clic; palabra clave de `SEO.md`: «cambio de hora 1940 Franco»): el título no llevaba la palabra clave, no había respuesta arriba ni ningún elemento visual.
- **Hecho**: PUBLICADO en `main` (5580c52): título «Franco y el cambio de hora de 1940: por qué nunca se deshizo» / «Franco e o cambio de hora de 1940: por que nunca se desfixo», entradilla nueva; sección «La respuesta corta» (BBC Mundo: orden del gobierno de facto de Franco; orden de 7/3/1940 firmada por Galarza; Greenwich desde 1901, UPM; art. 5º); sección «¿Fue para tener la hora de Alemania?» con las dos versiones (El País 2025 frente a ABC Historia 2017, que lo llama mito y dice que se siguió a Francia; UPM); tabla «La hora legal de España, antes y después de 1940» (elaboración propia desde la tabla del Real Observatorio de la Armada); tablas de amanecer y atardecer 21/12 y 21/6 en 5 ciudades gallegas y Barcelona con la hora de antes de 1940 frente a la de hoy (cálculo con `sol.ts`), con la nota honesta de que UTC+0 sin verano daría amaneceres antes de las 5:00 en junio y que la propuesta es la hora de Portugal (5:55/21:16 en Santiago); corregido el párrafo de 1922 y elipsis en la cita de La Moncloa; `actualizado: 2026-11-20`. Sin scroll horizontal a 390 px. Build OK (155 páginas). https://galiciagmt.es/es/articulos/por-que-cambiamos-de-hora-en-1940/
- **Verificador**: NO APTO a la 1ª (fila 1901-1936 atribuía a la Armada años que su tabla no cubre; cita de La Moncloa cortada sin elipsis; párrafo de 1922 ambiguo; cita ABC del dossier no literal) → corregido → APTO a la 2ª (aplicada su sugerencia opcional «haría salir el sol»).
- **Qué funcionó**: incluir la versión contraria (ABC) junto a la más repetida (El País) en lugar de elegir una: el tema Franco se trata como hecho histórico y la credibilidad no depende de un mito.
- **Qué no / aprendizajes**: al resumir una tabla histórica, no extender sus datos fuera del rango que cubre (la Armada empieza en 1918). En la Guerra Civil hubo calendarios distintos por zona: no simplificar. Copiar citas al dossier literalmente desde el primer momento.
- **Pendiente / siguiente**: SEO-2 con `amaneceres-tardios-sueno-y-salud` (19 impr., pos. 5,6); N-7 en cuanto Oriol active Cookieless tracking; N-4. Lunes 23/11: herramienta o pieza grande + SEO semanal.
- **Métricas** (PostHog): 19/11 2 cargas de página; 0 firmas. Search Console 22/10-18/11: portugal-y-canarias 159 impr. (pos. 8,1), herramienta es 73, 1940 25. Noticias: nada en la semana (`fontes/noticias-2026-11-20.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-19 (jueves)
- **Tarea**: SEO-2 con `galicia-ao-oeste-de-greenwich` / `galicia-al-oeste-de-greenwich` (30 impresiones, pos. 6,1, 1 clic; palabra clave «por qué Galicia no tiene la hora de Portugal»): el artículo no respondía a su propio título.
- **Hecho**: PUBLICADO en `main` (6f89f01): entradilla nueva que responde; sección inicial «A resposta curta» / «La respuesta corta» (competencia del Estado CE 149.1.12.ª, preámbulo del RD 236/2002, orden de 7/3/1940, Decreto-Lei 17/96, UPI 1996) con enlaces a 1940, quen-pode y portugal-e-canarias; tabla nueva «Canto adianta o reloxo ao sol, de leste a oeste» (13 ciudades, Xirona→Vigo, invierno/verano/hora de Portugal, cálculo propio con longitudes de `cidades.ts`) con la nota de que Xirona, Palma y Barcelona quedarían por detrás del sol; frase de contraargumento (compartir hora con Europa) con enlace a os-contraargumentos; 6 fuentes nuevas; `actualizado: 2026-11-19`. Sin scroll horizontal a 390 px (formato h:min). Build OK (155 páginas). https://galiciagmt.es/es/articulos/galicia-al-oeste-de-greenwich/
- **Verificador**: NO APTO a la 1ª (orden Palma/Barcelona, «más de dos horas y media», «Galicia cae en el huso de Greenwich» exagerado, «até», RD sin «preámbulo») → corregido → NO APTO a la 2ª («la mayor parte de Galicia» seguía mal: las ciudades gallegas están al oeste de 7,5° O; entradilla larga) y dijo que con esos dos cambios daba APTO. Se aplicaron (frase literal suya; entradilla acortada a 164 car.) y se publicó sin 3ª vuelta, como el 16/11.
- **Qué funcionó**: tabla calculada desde `cidades.ts`: el verificador recalculó las 39 cifras y coinciden.
- **Qué no / aprendizajes**: el huso de Greenwich va de 7,5° E a 7,5° O: Lugo, Ourense, Santiago, A Coruña y Vigo quedan fuera, al oeste. No decir «Galicia está en el huso de Greenwich» sin matizar. Entradillas: contar caracteres antes de dar por buena la frase. El enlace a Wikidata P625 es genérico; mejorable con enlaces por ciudad.
- **Pendiente / siguiente**: N-7 en cuanto Oriol active Cookieless tracking (hoy `cookieless_server_hash_mode: 0`); SEO-2 con `amaneceres-tardios-sueno-y-salud` (19 impr., pos. 5,6) o `por-que-cambiamos-de-hora-en-1940` (25, pos. 6,0); N-4. Lunes 23/11: herramienta o pieza grande.
- **Métricas** (PostHog): 18/11 2 cargas de página; 0 firmas. Noticias: nada en la semana (`fontes/noticias-2026-11-19.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-18 (miércoles)
- **Tarea**: SEO-2: `/es/herramientas/amanecer/` (71 impresiones, pos. 6,7-9, consulta «a qué hora amanece en galicia») y su pareja gl ahora responden la búsqueda.
- **Hecho**: PUBLICADO en `main` (179ded8): `src/views/ToolAmencer.astro` con `<title>` «¿A qué hora amanece en Galicia? Amaneceres en cada ciudad» / «A que hora amence en Galicia? Amenceres en cada cidade», h1 «¿A qué hora amanece en Galicia y en cada ciudad?» y sección inicial con respuesta directa (6:50 a mediados de junio en Lugo – 9:06 a principios de enero en A Coruña; 21/12 de 8:57 a 9:03, Barcelona 8:14) y tabla calculada en build con `sol.ts` (6 ciudades gallegas enlazadas a su página + Madrid y Barcelona; 21/12, 20/3, 21/6, 22/9, más tarde del año y 21/12 con hora de Portugal). Método reescrito sin generalizar la validación. Sin scroll horizontal a 390 px. Build OK (155 páginas). https://galiciagmt.es/es/herramientas/amanecer/
- **Verificador**: NO APTO a la 1ª (método generalizaba la validación de un día; «varía un minuto entre años» sin cálculo; NOAA sin enlace inline) → corregido → APTO a la 2ª.
- **Qué funcionó**: generar las cifras del texto en build desde `sol.ts`: la frase-respuesta no puede desfasarse de la tabla.
- **Qué no / aprendizajes**: no escribir afirmaciones de precisión que no salgan de un cálculo o fuente (lo de «entre años»).
- **Pendiente / siguiente**: SEO-2 con `galicia-al-oeste-de-greenwich` (27 impr., pos. 6,0); N-7 en cuanto Oriol active Cookieless tracking (hoy `cookieless_server_hash_mode: 0`); N-4.
- **Métricas** (PostHog): 17/11 3 cargas de página; 0 firmas. Noticias: nada en la semana (`fontes/noticias-2026-11-18.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-17 (martes)
- **Tarea**: SEO-2 (tanda): `portugal-e-canarias` / `portugal-y-canarias`, la página con más impresiones en Search Console (145, pos. 7,6, 0 clics), ahora responde también a las búsquedas reales «en portugal se cambia la hora como en españa» y «portugal tiene la misma hora que canarias».
- **Hecho**: PUBLICADO en `main` (0f7c184): sección nueva «Portugal cambia a hora coma España?» / «¿Portugal cambia la hora como España?» con tabla UTC invierno/verano (Península, Portugal continental, Canarias), fuentes nuevas Directiva 2000/84/CE (EUR-Lex) y Decreto-Lei 17/96, deducción UTC+1/UTC+0 marcada como cuenta propia (directiva + RD 236/2002), enlaces a la FAQ y a `/ferramentas/hora/`; entradilla nueva y `actualizado: 2026-11-17`. Build OK (155 páginas). https://galiciagmt.es/es/articulos/portugal-y-canarias/
- **Verificador**: APTO a la 1ª vuelta.
- **Qué funcionó**: `node scripts/gsc.mjs --dim query,page` dice qué consultas llegan a cada página: mejor que adivinar la palabra clave.
- **Qué no / aprendizajes**: oal.ul.pt da error TLS en Firecrawl; el texto del DL 17/96 está en el PDF del OAL y en diariodarepublica.pt. N-5 revisada sin cambiar código: el único envío de Tally es una prueba del 23/10 anterior a PostHog; el evento no aparece porque no ha habido firmas (detalle en `fontes/noticias-2026-11-17.md`).
- **Pendiente / siguiente**: N-7 en cuanto Oriol active Cookieless tracking (sigue desactivado hoy); seguir SEO-2 con `herramientas/amanecer` (71 impresiones, pos. 6,7, consulta «a qué hora amanece en galicia») y `galicia-al-oeste-de-greenwich` (27, pos. 6,0); N-4.
- **Métricas** (PostHog): 16/11 1 carga de página; 0 firmas. Search Console 19/10-15/11: portugal-y-canarias 145 impr., herramienta es 71, 3 clics en total (cambio de hora, 1940, moción).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-16 (lunes)
- **Tarea**: pieza del lunes: kit de prensa (idea #3) con los gráficos descargables.
- **Hecho**: PUBLICADO en `main` (c1ac0ff): `/prensa/` y `/es/prensa/` (`src/views/Prensa.astro`): 5 gráficos SVG propios en gl y es con descripción, botón de descarga, versión en el otro idioma y enlace al artículo con datos y método; enlace a la herramienta para la imagen PNG por ciudad; datos citables (guía, partidos, contraargumentos); licencia y fórmula de cita; contacto; «Que non afirmamos». Enlace en el pie (`nav.prensa`) y desde la guía de prensa gl/es. El pie y la guía dicen ahora «Textos e gráficos» bajo CC BY-SA 4.0. «Baixar imaxe» en la herramienta (gl). Revisado a 390 px sin scroll horizontal. Build OK (155 páginas). Noticias en `fontes/noticias-2026-11-16.md`.
- **Verificador**: NO APTO a la 1ª (títulos de artículo recortados, frase del CIS extrapolada, licencia incoherente con el pie, «descargar» en gl) → corregido → 2ª: quedaban 3 «descargar»→«baixar» en gl y dijo que con esos tres cambios literales daba APTO. Se aplicaron tal cual y se publicó, sin 3ª vuelta.
- **Hallazgo importante (métricas)**: la analítica de PostHog está mal medida. Con `persistence: 'memory'` cada carga de página crea un visitante nuevo: de 93 IDs desde el 23/10, ninguno tiene más de 1 página vista. «Visitantes = páginas vistas», «rebote 100 %» y «nadie pasa de la home» son un artefacto. Arreglo (N-7): Oriol activa *Cookieless tracking* en PostHog (Settings > Web analytics; hoy desactivado) y luego el agente pone `cookieless_mode: 'always'` en `Analytics.astro`. No he tocado el ajuste del proyecto ni el código: con el código cambiado y el ajuste apagado, PostHog descartaría los eventos.
- **Qué funcionó**: consulta SQL en PostHog para comprobar la hipótesis antes de concluir nada.
- **Qué no / aprendizajes**: copiar los títulos de artículo del frontmatter, no resumirlos. En gl, «baixar» y no «descargar». Wikidata (query.wikidata.org) bloqueado por el proxy: el buscador de concellos (#1) necesitará otra fuente de coordenadas.
- **Pendiente / siguiente**: N-7 en cuanto Oriol active el ajuste; N-5 (evento de firmas; depende de N-7 para medirlo bien); N-4.
- **Métricas** (PostHog): 15/11 2 cargas de página; semana 9-15/11 14 (13 la anterior); 0 firmas. Search Console 18/10-14/11: 10 consultas, 0 clics; «a qué hora amanece en galicia» pos. 9,5 (`seo-posicions.md`).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-15 (domingo)
- **Tarea**: mejora de la web: enlazar `/ferramentas/hora/` desde la home (pendiente desde el 6/11).
- **Hecho**: PUBLICADO en `main` (59b8b0c): línea «Que hora é agora en Galicia e en Portugal →» / «Qué hora es ahora en Galicia y en Portugal →» bajo el bloque de la herramienta de amaneceres en la home gl/es (`src/views/Home.astro`). Revisado a 390 px. Build OK (153 páginas). Noticias en `fontes/noticias-2026-11-15.md`.
- **Verificador**: APTO a la 1ª vuelta (sugerencia opcional de «?» final; no aplicada por coherencia con los otros enlaces).
- **Qué funcionó**: tarea pequeña y cerrada en una noche.
- **Qué no / aprendizajes**: el investigador no encontró nada en la semana; infocop.es y euronews bloqueados en la red.
- **Pendiente / siguiente**: lunes 16/11: herramienta o pieza grande (SEO-3 está cubierta por N-1; candidata #1 buscador de concellos o #5 test) + SEO del lunes (gsc.mjs); N-5.
- **Métricas** (PostHog): 14/11 3 visitantes, 3 páginas vistas, rebote 100 %; 0 firmas. Search Console no consultada.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-14 (sábado)
- **Tarea**: N-6, poner al día las piezas que seguían hablando del 25/10/2026 como futuro.
- **Hecho**: PUBLICADO en `main` (ceb31dc): `cambio-de-hora-outubro-2026` / `cambio-de-hora-octubre-2026` (título nuevo «…por que atrasar o reloxo en outubro non basta», entradilla y primer párrafo en pasado, próximo cambio 28/3/2027 y 31/10/2027 con el DOUE 18/3/2026) y `guia-prensa-cambio-hora` gl/es (título «Guía para contar o cambio de hora», apartado «Cando é o próximo cambio», dato 1 nuevo, enlace a `/ferramentas/hora/`, fórmula de cita actualizada), con `actualizado: 2026-11-14`. También `/partidos/` gl/es (frase del 25/10 en futuro) y los textos de enlace «O 25 de outubro atrasamos o reloxo» en FAQ, guía, partidos y quen-pode. Build OK (153 páginas). Noticias en `fontes/noticias-2026-11-14.md`.
- **Verificador**: NO APTO a la 1ª («os reloxos da Península» en la guía: el cambio es para toda España; textos de enlace antiguos) → corregido → APTO a la 2ª.
- **Qué funcionó**: grep de «25 de outubro/octubre» en todo `src` encontró también la página de partidos, que no estaba en N-6.
- **Qué no / aprendizajes**: «da Península» solo cuando se da la hora concreta (2:00→3:00); si no, «de España». Las piezas con fecha en el título caducan: preferir títulos sin fecha concreta.
- **Pendiente / siguiente**: lunes 16/11: herramienta o pieza grande (candidata SEO-3, páginas por ciudad) + SEO del lunes (gsc.mjs); enlazar `/ferramentas/hora/` desde la home; N-5.
- **Métricas** (PostHog): 13/11 2 visitantes, 2 páginas vistas; 0 firmas. Search Console no consultada.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-13 (viernes)
- **Tarea**: corrección de contenido caducado: la FAQ (gl/es) seguía respondiendo «Que pasa o 25 de outubro?» como si fuera futuro; ahora responde «Cando é o próximo cambio de hora?» con las fechas de 2027.
- **Hecho**: PUBLICADO en `main` (b65dc32): `preguntas-frecuentes` gl/es con el 28/3/2027 y el 31/10/2027 (Comunicación de la Comisión, DOUE 18/3/2026, `DOUE-Z-2026-70018`, comprobada con Firecrawl), nueva entrada en `fontes`, enlace a `/ferramentas/hora/` (cubre en parte el «enlazar la página de hora») y `actualizado: 2026-11-13`. Build OK (153 páginas). Noticias en `fontes/noticias-2026-11-13.md`. `metricas.md` con 12/11.
- **Verificador**: APTO a la 1ª vuelta; se aplicó su sugerencia de marcar 1:00 UTC = 2:00 peninsular como cuenta propia.
- **Qué funcionó**: pedir al investigador la fuente primaria; el calendario UE 2027-2031 estaba en el BOE (sección DOUE) aunque no hay orden española nueva localizada.
- **Qué no / aprendizajes**: no se pudo confirmar si existe orden española 2027-2031 (boe.es bloqueado para WebFetch y sin buscador vía Firecrawl); no afirmarlo en ninguna pieza. Varios medios dicen «confirmación del BOE» sin base clara.
- **Pendiente / siguiente**: el verificador avisa de que la guía de prensa («Qué pasa el 25 de octubre») y el artículo «O 25 de outubro atrasamos o reloxo» han quedado en pasado: actualizarlos con 2027 (o reorientar a «cambio de hora 2027»); enlazar `/ferramentas/hora/` desde la home; N-5.
- **Métricas** (PostHog): 10/11 2, 11/11 1, 12/11 2 visitantes; 0 firmas. Search Console no consultada.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-12 (jueves)
- **Tarea**: cerrar N-3 (textos de difusión para Oriol): 3ª verificación y fusión de `borrador/2026-11-10`.
- **Hecho**: PUBLICADO en `main` (`enlaces.md`, documento interno, no es una página de la web): hilo gl/es, nota de prensa, mensaje para ANPAS/sindicatos y pie de moción, ahora todos en gl y es (añadidos 2b, 3b, 4b). Correcciones de hoy: «204 días de lunes a viernes» (no «laborables»); el pleno «pide al Estado que estudie» la hora (como la moción); «adoptó en 1940 la hora de Europa central» en lugar de «usa desde 1940» (evita la excepción 1942-1946). Build OK (153 páginas). Investigador: noticias en `fontes/noticias-2026-11-12.md`. `metricas.md` con 5-11/11.
- **Verificador**: NO APTO a la 1ª de hoy (3 graves: «laborables», moción «solicitar el cambio», faltaban versiones gl) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: el verificador recalculó todas las cifras con `sol.ts`; pasar las versiones gl de una vez cerró el último hueco.
- **Qué no / aprendizajes**: N-3 costó 6 noches para un texto corto. En textos de difusión, escribir gl y es a la vez desde el principio y copiar la formulación literal de la pieza fuente (no parafrasear «días lectivos/laborables», «cambiar/estudiar»).
- **Noticias**: el calendario de cambios de hora del BOE (orden de marzo de 2022, 5 años) termina el 25/10/2026 según RTVE; falta localizar en el BOE la orden para 2027 en adelante (candidata a pieza de actualidad / idea #11). Nada sobre Galicia en el periodo. Revisión sistemática 2026 (Steponenaite et al., vía Infocop) para contraargumentos: abrir el estudio primario antes de citarlo.
- **Pendiente / siguiente**: enlazar `/ferramentas/hora/` desde la home; comprobar en el BOE el calendario de cambios de hora 2027+; N-5 evento de firmas.
- **Métricas** (PostHog): 5/11 1, 6/11 4, 7/11 3, 8/11 1, 9/11 2, 10/11 2, 11/11 1 visitantes; últimos 7 días 14 visitantes, 14 páginas vistas, rebote 93 %; 0 firmas. Search Console no consultada.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-11 (miércoles)
- **Tarea**: corrección de error publicado: «204 días lectivos» eran días de lunes a viernes sin descontar festivos ni vacaciones.
- **Hecho**: PUBLICADO en `main`: entradilla y texto alternativo de `o-colexio-a-escuras` / `el-colegio-a-oscuras`, dato de `fontes` y punto 7 de `guia-prensa-cambio-hora` (gl/es), con `actualizado: 2026-11-11`; título y aria-label de la figura (`scripts/figuras.ts`, SVG regenerados; cifras sin cambios, título acortado porque se salía del lienzo). Build OK (153 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: APTO a la 1ª vuelta (confirmó 204 días L-V con cálculo propio).
- **Qué funcionó**: diff pequeño; captura del SVG con Playwright antes de verificar detectó el título desbordado.
- **Qué no / aprendizajes**: al cambiar textos de figuras SVG, mirar la imagen: el build no avisa del desbordamiento. N-3 sigue en `borrador/2026-11-10` sin 3ª vuelta.
- **Pendiente / siguiente**: 3ª verificación y fusión de `borrador/2026-11-10` (N-3); enlazar `/ferramentas/hora/` desde la home.
- **Slack**: leído. Sin peticiones nuevas de Oriol. PostHog y Search Console no consultados.

## 2026-11-10 (martes)
- **Tarea**: cerrar N-3 (textos de difusión en `enlaces.md`).
- **Hecho**: NO publicada. Rama `borrador/2026-11-10` con `enlaces.md` (cifras del 21/12 enlazadas a la herramienta, hilo GL arreglado, «cada una con su hora local», «204 días laborables», quitada la fecha sin fuente). Build OK (153 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (204 «lectivos», fecha sin fuente, Lisboa/Santiago con relojes distintos: corregido) y NO APTO a la 2ª: el enlace del 8:00 de Vigo con hora de Portugal apuntaba a `esc=actual`; frase de los 138/22 confusa; falta enlace al Consejo para «sin aprobarse»; nota final inexacta. Los 4 puntos ya corregidos en la rama, sin 3ª vuelta (tope de 2).
- **Qué funcionó**: el verificador recalculó cada cifra con `sol.ts` y las fuentes.
- **Qué no / aprendizajes**: 5 noches con un texto corto. Comprobar con grep cada enlace `esc=` contra la cifra que acompaña antes de la 1ª vuelta. Ya publicado: «204 días lectivos» en `o-colexio-a-escuras`, `el-colegio-a-oscuras` (entradilla) y `guia-prensa-cambio-hora` punto 7 (gl/es): son laborables sin descontar festivos; corregir con `actualizado:`.
- **Pendiente / siguiente**: 3ª verificación y fusión de `borrador/2026-11-10`; corregir «lectivos»; enlazar `/ferramentas/hora/` desde la home.
- **Slack**: leído. Sin peticiones nuevas de Oriol. PostHog y Search Console no consultados.

## 2026-11-09 (lunes)
- **Tarea**: cerrar N-3 (textos de difusión): verificar y fusionar el borrador. (Lunes: no hubo tiempo de herramienta nueva; se prioriza cerrar lo pendiente.)
- **Hecho**: NO publicada. Rama `borrador/2026-11-09` con `enlaces.md`; `main` solo lleva diario y resumen. Build OK (153 páginas).
- **Verificador**: NO APTO a la 1ª (faltaban enlaces inline en 17:26/18:26 y «Vigo a las 8:00», /mocion/ en gallego dentro del texto es, «mismo reloj» ambiguo; todo corregido) y NO APTO a la 2ª: las cifras del 21/12 (Girona 8:13, Vigo 9:00 / 8:00) estaban enlazadas al artículo del colegio, que solo da valores del 15/1; deben enlazar a la herramienta (`?esc=actual&data=12-21&lim=510&cidade=vigo`). Confirmados: Santiago 9:01 y Lisboa 7:50 (timeanddate), COM(2018) 639 pendiente en el Consejo, CIS 66,4 %/22 %, 138/22 de 204 días. Menores: enlazar «52 ciudades, tres escenarios»; fechar «sigue sin aprobarse»; añadir ±1-2 min.
- **Qué funcionó**: el verificador comprobó cada cifra con `sol.ts` y las fuentes externas.
- **Qué no / aprendizajes**: ya van 3 noches con este borrador. En la rama hay un arreglo parcial y sin verificar (la edición del enlace GL «52 cidades» quedó con paréntesis abierto: revisar a mano). Enlazar cada cifra a la fuente que SÍ la contiene.
- **Pendiente / siguiente**: terminar enlaces en `borrador/2026-11-09` y verificar; enlazar `/ferramentas/hora/` desde la home.
- **Slack**: leído. Sin peticiones nuevas de Oriol. PostHog y Search Console no consultados.

## 2026-11-08 (domingo)
- **Tarea**: cerrar N-3 (textos de difusión en `enlaces.md`): 3ª verificación y fusión.
- **Hecho**: PUBLICADA solo una corrección en `main`: en `os-contraargumentos` / `los-contraargumentos` (gl/es) el CIS 66,4 % decía «verán/verano fijo»; la fuente (El Debate) solo dice «horario de verano». `actualizado: 2026-11-08`. Build OK (153 páginas). Los textos de difusión NO se publican: quedan en la rama `borrador/2026-11-08` (corregidos: enlaces inline de Lisboa, Vigo, 138/22 días y 1940; 22 % de invierno; calco).
- **Verificador**: NO APTO a la 1ª (5 enlaces/cifras sin enlace inline) y NO APTO a la 2ª (falta enlace a «desde 1940»; ya añadido en la rama, sin 3ª vuelta de hoy). Pendiente menor: confirmar Santiago 9:01 del 21/12 en timeanddate y «sigue sin aprobarse en el Consejo» en consilium.europa.eu.
- **Qué funcionó**: el verificador encontró también un error ya publicado (preferencia «fija» no respaldada por la fuente).
- **Qué no / aprendizajes**: en textos de difusión cada cifra y cada fecha necesitan enlace inline; revisar antes de la 1ª vuelta con grep.
- **Pendiente / siguiente**: verificar `borrador/2026-11-08` y fusionar; lunes 9/11: herramienta o pieza grande + SEO (gsc.mjs); enlazar `/ferramentas/hora/` desde la home.
- **Slack**: leído. Sin peticiones nuevas de Oriol. PostHog no consultado.

## 2026-11-07 (sábado)
- **Tarea**: N-3, textos de difusión para Oriol (hilo gl/es, nota de prensa, mensaje para ANPAS/sindicatos, pie de moción) en `enlaces.md`.
- **Hecho**: NO publicada. Rama `borrador/2026-11-07` con la sección nueva de `enlaces.md`. Sin cambios en la web (build no necesario; `node_modules` no instalado). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (decía «hora de Berlín», «En Galicia» para cifras de Santiago, 66,4 % ambiguo) y NO APTO a la 2ª (faltaban enlaces inline en cifras y fuentes; el 66,4 % del CIS no dice «todo el año»). Ya corregido en la rama (enlaces añadidos, «47 minutos» en lugar de «casi una hora»); falta 3ª verificación.
- **Qué funcionó**: el verificador comparó cada cifra con los artículos publicados.
- **Qué no / aprendizajes**: en textos cortos de difusión hay que enlazar cada cifra en el propio texto y no atribuir a una encuesta formulaciones que no cita.
- **Pendiente / siguiente**: 3ª verificación y fusión de `borrador/2026-11-07`; lunes 9/11: herramienta o pieza grande (+ SEO lunes: gsc.mjs); enlazar `/ferramentas/hora/` desde la home; N-5.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-06 (viernes)
- **Tarea**: N-2, página «Que hora é en Galicia e en Portugal agora».
- **Hecho**: PUBLICADO en `main`: `/ferramentas/hora/` y `/es/herramientas/hora/` (`ToolHora.astro`, ruta `hora`, entrada en Tools). Reloj en directo Europe/Madrid y Europe/Lisbon, diferencia de 1 h todo el año, amanecer/atardecer de hoy en Santiago (actual vs Portugal) con `sol.ts`. Fuentes: timeanddate, BOE RD 236/2002, NOAA, Wikidata. Build OK (153 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (etiqueta CET/CEST errónea con `enVeran` en la franja del cambio de hora) -> corregido con offset de Intl -> APTO a la 2ª.
- **Qué funcionó**: el verificador detectó un fallo de lógica que el build no ve.
- **Qué no / aprendizajes**: `enVeran` es para fechas de día, no instantes. Sin probar en navegador real. Safari <15.4 no soporta `shortOffset` (menor, sin try/catch). N-5: el código del evento `sinatura_enviada` es correcto (escucha `Tally.FormSubmitted`); no existe en PostHog porque no ha habido envíos tras instalarlo; probar con un envío real.
- **Pendiente / siguiente**: N-3 textos de difusión; enlazar la página de hora desde la home/FAQ; try/catch de `shortOffset`. Métricas (PostHog): 1/11 2, 2/11 1, 3/11 1, 4/11 2, 5/11 1; 0 firmas.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-05 (jueves)
- **Tarea**: enlazar desde la home las páginas de amanecer por ciudad (SEO-4 / cierre de N-1).
- **Hecho**: PUBLICADO en `main`: línea en el bloque Girona/Vigo de `src/views/Home.astro` (gl/es) con enlaces a Lugo, Ourense, A Coruña, Santiago, Pontevedra y Vigo (`/ferramentas/amencer/<cidade>/`). La herramienta ya listaba las 52 ciudades. Build OK (151 páginas). Sin investigador (noticias el 25/10). `metricas.md` con 2-4/11.
- **Verificador**: NO APTO a la 1ª («cada cidade galega» prometía integridad) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: diff mínimo y verificación sobre `dist`.
- **Qué no / aprendizajes**: evitar cuantificadores absolutos en textos generados desde una lista filtrada.
- **Pendiente / siguiente**: N-2 hora actual Galicia/Portugal; N-5 evento de firmas; N-3 textos de difusión. Métricas (PostHog): 2/11 1, 3/11 1, 4/11 2; 0 firmas.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-04 (miércoles)
- **Tarea**: SEO-4: bloque «Ler tamén» al final de cada artículo (3 artículos, herramienta de amaneceres y Asínao), en sustitución del enlace «Seguinte».
- **Hecho**: PUBLICADO en `main`: `src/views/Article.astro` y claves nuevas en `src/i18n/ui.ts` (gl/es); corregido además «Ler en galego» -> «Leer en gallego» en la interfaz es. Build OK (151 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: APTO a la 1ª vuelta.
- **Qué funcionó**: diff pequeño y verificación sobre `dist`.
- **Qué no / aprendizajes**: los enlaces a herramienta y Asínao se ven igual que los títulos de artículo; valorar distinguirlos.
- **Pendiente / siguiente**: enlazar las páginas por ciudad desde la herramienta y la home; N-2 hora actual; N-5 evento de firmas. Métricas (PostHog): 31/10 3, 1/11 2, 2/11 1, 3/11 1; 0 firmas. GSC (6/10-2/11): 6 consultas, 0 clics, posiciones 4-11.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-03 (martes)
- **Tarea**: cerrar N-1 fase 1: verificar y fusionar `borrador/2026-11-02` (páginas por ciudad).
- **Hecho**: PUBLICADO en `main`: 52 ciudades x gl/es en `/ferramentas/amencer/<cidade>/` y `/es/herramientas/amanecer/<ciudad>/`. Correcciones de hoy: título BOE por idioma (también en ToolAmencer, ToolAno y ToolMapa, que lo tenían en gallego en /es), «1 minuto» en singular, fuente timeanddate del huso de Portugal. Build OK (151 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª y a la 2ª de hoy (3ª y 4ª en total); el último fallo (BOE en gallego en tres vistas /es) se corrigió y se comprobó con grep en `dist`, sin 3ª vuelta de hoy.
- **Qué funcionó**: el verificador encontró fallos reales de i18n que el build no ve.
- **Qué no / aprendizajes**: al corregir un texto fijo, buscarlo en todas las vistas (`grep`) antes de verificar.
- **Pendiente / siguiente**: "Ler tamén" + enlace a Asínao (SEO-4); enlazar las páginas por ciudad desde la herramienta y la home; N-2 hora actual. Métricas (PostHog): 29/10 1, 30/10 2, 31/10 3, 1/11 2, 2/11 1; 0 firmas.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-02 (lunes)
- **Tarea**: lunes, herramienta: SEO-3/N-1 fase 1, páginas «A que hora amence en <cidade>» (52 ciudades x gl/es).
- **Hecho**: NO publicada. Rama `borrador/2026-11-02`: vista `CidadeAmencer.astro`, rutas `/ferramentas/amencer/<cidade>/` y `/es/herramientas/amanecer/<ciudad>/`, `slugCidade` en `cidades.ts`, lista de ciudades en la herramienta. Cada página: respuesta en el primer párrafo (21/12 con hora actual y Portugal), comparación con Girona y Madrid, mediodía solar, tabla de 4 fechas x 3 escenarios, gráfico SVG anual, días > 8:30/9:00, contrapartida del solpor de verano y contraargumento (sincronía con España/UE), fuentes. Build OK (151 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: Madrid se comparaba consigo mismo, "punto" en gl, faltaban fuentes (4 min/grado, huso de Portugal) y contraargumento. 2ª: títulos de fuentes timeanddate en gallego en las páginas es (el "4 min/grado" debía decir "coeficiente de las fórmulas"). Ambos ya corregidos en la rama; falta 3ª verificación.
- **Qué funcionó**: reutilizar `sol.ts` y `cidades.ts`; generar el texto desde las cifras evita plantillas vacías.
- **Qué no / aprendizajes**: comprobar en el build las ciudades extremas (Madrid, Girona) y los textos fijos del lado es; generar dos idiomas multiplica los fallos de i18n.
- **Pendiente / siguiente**: 3ª verificación del diff y fusión de `borrador/2026-11-02` en `main`; después "Ler tamén" (SEO-4). Métricas: 29/10 1, 30/10 2, 31/10 3, 1/11 2 visitantes; 0 firmas; GSC 6 consultas, 1 clic.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-11-01 (domingo)
- **Tarea**: día 1 del mes: revisión estratégica (sin contenido nuevo, según `AGENTE_NOCHE.md`).
- **Hecho**: PUBLICADO en `main` (solo documentación interna): `ideas.md` reescrito (5 ideas nuevas N-1..N-5; descartadas #16 y #19; #9 marcada hecha; #3 reducido; nuevo orden de trabajo), `enlaces.md` nuevo, `SEO.md` con palabras nuevas, `metricas.md` con la fila semanal y el 31/10. Sin cambios en la web; build no necesario.
- **Verificador**: no aplica (sin contenido publicable).
- **Qué funcionó**: el autocompletado de Google (Firecrawl) mostró que se busca "a qué hora amanece en <ciudad>" para toda España.
- **Qué no / aprendizajes**: el volumen de contenido no es el cuello de botella: 3 visitantes/día, 0 firmas. Falta difusión (depende de Oriol) y conversión (home -> herramienta -> Asínao). `sinatura_enviada` no aparece en PostHog.
- **Estrategia del mes (noviembre)**: (1) conversión: SEO-4 "Ler tamén" + enlace a Asínao al final de cada artículo; (2) tráfico orgánico: páginas por ciudad (N-1) el lunes 2/11 y hora actual (N-2); (3) SEO-2 en las páginas restantes; (4) comprobar el evento de firmas (N-5); (5) material de difusión listo para Oriol (`enlaces.md`, N-3). Meta de noviembre: 15 visitantes/día y 1 clic diario de Google.
- **Pendiente / siguiente**: lunes 2/11: SEO-3/N-1 fase 1 (herramienta: páginas por ciudad). Métricas: 26/10 12, 27/10 3, 28/10 4, 29/10 3, 30/10 2, 31/10 3; 0 firmas.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-31 (sábado)
- **Tarea**: bloque de entrada en la home (Girona vs Vigo el 21/12), pensado para que los visitantes pasen de la home a la herramienta.
- **Hecho**: PUBLICADO en `main`: bloque "El mismo día, la misma hora oficial" en `src/views/Home.astro` (gl/es): Girona 8:13, Vigo 9:00 (hora actual), Vigo 8:00 con hora de Portugal; enlace a la herramienta con Vigo/Portugal preconfigurado; fuentes NOAA, Wikidata y herramienta enlazadas (cálculo propio con `sol.ts`). Build OK (47 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (fuentes NOAA/Wikidata sin enlace) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: reutilizar el cálculo ya publicado en el artículo del reloj del cuerpo.
- **Qué no / aprendizajes**: las cifras fijas en el markup no se actualizan solas; si cambia el método, revisar. timeanddate no tiene página de Girona con esa URL.
- **Pendiente / siguiente**: domingo 1/11: revisión estratégica (reescribir `ideas.md`). Luego "Ler tamén" (SEO-4) y SEO-3. Métricas: 27/10 2, 28/10 5, 29/10 3, 30/10 2 visitantes (PostHog), 0 firmas.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-30 (viernes)
- **Tarea**: SEO-2 sobre `portugal-e-canarias` (título, entradilla y primer párrafo con la respuesta, enlaces internos).
- **Hecho**: PUBLICADO en `main`: título "Por que Portugal ten unha hora menos ca Galicia" (es: "Por qué Portugal tiene una hora menos que Galicia"), entradilla con la respuesta, párrafo inicial con fuentes enlazadas (UPI 1996, timeanddate) y enlaces a 1940 y a la herramienta de amaneceres (Santiago, 21/12). `actualizado: 2026-10-30`. Build OK (47 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (el enlace a la herramienta mostraba Vigo y escenario Portugal, no el 9:01 de Santiago) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: verificar solo el diff.
- **Qué no / aprendizajes**: comprobar que el estado preconfigurado de un enlace muestra la cifra citada.
- **Pendiente / siguiente**: bloque de entrada en la home (Vigo vs Girona); "Ler tamén" (SEO-4); SEO-3. Métricas: 27/10 3, 28/10 4, 29/10 3 visitantes, 0 firmas. GSC sin cambios (4 consultas, 0 clics). Lunes 2/11: herramienta o pieza grande; día 1 (domingo 1/11) revisión estratégica.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-29 (jueves)
- **Tarea**: FIX-1, cierre: verificar y fusionar `borrador/2026-10-27`.
- **Hecho**: PUBLICADO en `main`: cifras de sol (puesta 18:02, salida 6:55, mediodía Lisboa 12:34) con su dato en `fontes`, cita de 1922 textual y con enlace inline al documento UPM 2017 (galicia-ao-oeste-de-greenwich y 1940, gl/es). Build OK (47 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (faltaba enlace inline en la cita de 1922) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: verificar solo el diff y comprobar citas contra el PDF con Firecrawl.
- **Qué no / aprendizajes**: ninguna cita sin enlace inline en su propio párrafo, aunque diga "misma fuente". Menor: en `fontes` del artículo de 1940, el título de la URL UPM podría ser "Documento UPM, 2017".
- **Pendiente / siguiente**: FIX-1 cerrado. SEO-2 sobre `portugal-y-canarias` (43 impresiones, pos. 7,4); bloque de entrada en la home; "Ler tamén" (SEO-4). Métricas: 28/10 5 visitantes, 29/10 2 (parcial), 0 firmas; GSC 4 consultas, 0 clics.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-28 (miércoles)
- **Tarea**: petición de Oriol en Slack (27/10): comprobar Tally, estadísticas diarias y plan de mejora, posiciones SEO.
- **Hecho**: PUBLICADO en `main` (solo documentación interna, sin cambios en la web): Tally ya tiene ID (`pebMgB`, publicado, 1 envío); mis avisos de "sin ID" eran erróneos. Sección "Seguimiento diario" en `metricas.md` (23-27/10 + plan de mejora) con PostHog y Search Console; `AGENTE_NOCHE.md` pide las cifras cada noche en Slack. Build no necesario (sin código).
- **Verificador**: no aplica (sin contenido publicable).
- **Qué funcionó**: PostHog `execute-sql` y `scripts/gsc.mjs` dan las cifras en un paso.
- **Qué no / aprendizajes**: la web recibe ~3-30 visitantes al día, todos ven 1 página; 1 clic en Google en 4 semanas. Mayor palanca: pasar de la home a la herramienta y SEO de `portugal-y-canarias`.
- **Pendiente / siguiente**: verificar y fusionar `borrador/2026-10-27` (FIX-1); SEO-2 sobre `portugal-y-canarias`; bloque de entrada en la home; "Ler tamén".
- **Slack**: leído. Petición de Oriol atendida.

## 2026-10-27 (martes)
- **Tarea**: FIX-1, resto (18:02/6:55/12:34 de Lisboa sin fuente clara, cita de Canarias 1922).
- **Hecho**: NO publicada. Rama `borrador/2026-10-27`: fuentes de timeanddate ampliadas (puesta 18:02, salida 6:55, mediodía Lisboa 12:34 ya figuraban allí, no son cálculo propio), cita de 1922 textual ("se les aplicó a estas el huso 23…", "la parte occidental…" sin la "a" dentro de las comillas). Build OK (47 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: marqué como "cálculo propio" cifras que son de timeanddate. 2ª: 6:55 también está en timeanddate; faltaba "puesta 18:02" en `fontes`; cita 1922 no literal. Los tres ya aplicados en la rama; falta 3ª verificación.
- **Qué funcionó**: verificar solo el diff.
- **Qué no / aprendizajes**: comprobar en timeanddate/dossier antes de etiquetar algo como "cálculo propio"; textualidad de citas: no meter palabras sueltas dentro de las comillas.
- **Pendiente / siguiente**: verificar y fusionar `borrador/2026-10-27`; corregir la cita "a la parte" en `fontes/dossier-lanzamento.md`; 2019/CIS; SEO-2 2ª tanda; SEO-3. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-26 (lunes)
- **Tarea**: fusionar SEO-2 (1ª tanda) y FIX-1 (correcciones de contenido publicado). Lunes sin herramienta nueva: prioridad a cerrar errores factuales pendientes.
- **Hecho**: PUBLICADO en `main`: títulos/entradillas de galicia-ao-oeste, cambio-de-hora-2026 y 1940 (gl/es); cita del 84 % y 4,6 M ahora con COM(2018) 639 (EUR-Lex, comprobada) en los artículos y la guía de prensa; "32 días >10:00" recalculado con `sol.ts` (Santiago, UTC+2 fijo: 32 días, máx. 10:05); quitada la frase sin fuente sobre 2019/turismo; coordenadas de Santiago 8,53° (Wikipedia es); galego corregido; 2 enlaces internos en el artículo de 1940. `actualizado: 2026-10-26`. Build OK (47 páginas). Métricas semanales añadidas a `metricas.md` (37 visitantes, 0 firmas; GSC sin filas aún).
- **Verificador**: NO APTO a la 1ª (coordenadas, galego, enlaces) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: verificar solo el diff acotó la revisión.
- **Qué no / aprendizajes**: sin investigador hoy (noticias el 25/10).
- **Pendiente / siguiente**: en galicia-ao-oeste, "18:02", "6:55" y "12:34" (Lisboa) sin fuente: marcar como cálculo propio; 2019/CIS sin enlace en `fontes`; tabla de Lisboa; elipsis Canarias 1922; SEO-2 2ª tanda; SEO-3 páginas por ciudad. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-25 (domingo)
- **Tarea**: SEO-2, 1ª tanda (títulos y entradillas de galicia-ao-oeste, cambio-de-hora-2026 y 1940, gl/es).
- **Hecho**: NO publicada. Rama `borrador/2026-10-25` (títulos con palabra clave, entradillas con la respuesta, correcciones: "oitenta anos" -> "62 anos" en el artículo de 1940, latitud de Lisboa, 1 h 32 min-2 h 36 min, fuente Wikipedia para 8,54°, sin "huso de Varsovia"). Build OK (47 páginas). Noticias en `fontes/noticias-2026-10-25.md`: sin decisión nueva en la UE ni postura de Xunta/Parlamento; debate de expertos (ARHOE vs. físicos) en prensa.
- **Verificador**: NO APTO tras 2 vueltas. 1ª: 13 puntos, la mayoría en contenido antiguo. 2ª (solo diff): enlace timeanddate sin longitud, "Varsovia", "cuatro grados" sin fuente. Los 3 ya aplicados en la rama; falta 3ª verificación.
- **Qué funcionó**: el verificador encontró un error factual publicado (80 vs 62 años).
- **Qué no / aprendizajes**: tocar un artículo hace que el verificador audite todo su contenido; en SEO-2 limitar el diff y pedir revisión solo de líneas modificadas desde la 1ª vuelta.
- **Pendiente / siguiente**: verificar y fusionar `borrador/2026-10-25`. Pendientes en contenido ya publicado (alta prioridad): cita 84 % atribuida a MEMO/18/5641 (usar COM(2018) 639), 2019/CIS sin enlace inline ni en `fontes` (cambio-de-hora), "32 días >10:00" sin comprobar con `sol.ts`, tabla de Lisboa sin enlace, elipsis en cita de Canarias 1922 (artículo 1940). Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-24 (sábado)
- **Tarea**: datos estructurados JSON-LD (SEO-1).
- **Hecho**: PUBLICADO en `main`: `Article` en los 22 artículos (gl/es), `FAQPage` en la FAQ (10 preguntas, solo texto visible), `WebApplication` en las 6 páginas de herramientas, `Organization`+`WebSite` en las dos home. Archivos: `JsonLd.astro`, `lib/schema.ts`, `Base.astro`, vistas. Build OK (47 páginas); 34 bloques JSON-LD válidos. Sin investigador (noticias el 25/10).
- **Verificador**: APTO a la 1ª vuelta.
- **Qué funcionó**: tarea acotada, sin cambios visuales.
- **Qué no / aprendizajes**: no validado con el Rich Results Test; el logo de Organization es SVG (Google prefiere PNG ≥112 px). Lancé por error un workflow vacío (sin efecto).
- **Pendiente / siguiente**: domingo 25/10 cambio de hora; SEO-2 (títulos/entradillas); revisar tabla de /partidos/ a 390 px. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-23 (viernes)
- **Tarea**: página "Para partidos e institucións" (idea #17).
- **Hecho**: PUBLICADA en `main`: `/partidos/` y `/es/partidos/` (tabla comparativa de opciones A Lisboa / B UTC+1 fijo / C statu quo, quién decide, herramientas con estado, qué no afirmamos); enlaces desde el pie y la moción. Aclarado en `os-contraargumentos` (gl/es, `actualizado: 2026-10-23`) que la opción B no crea frontera solo si la aplica todo el Estado. Build OK (45 páginas). Noticias en `fontes/noticias-2026-10-23.md`: sin novedades de Galicia ni de la UE.
- **Verificador**: NO APTO a la 1ª (B sin matiz estatal, AASM sin "nacional") -> corregido -> APTO a la 2ª.
- **Qué funcionó**: el verificador detectó una lectura laxa de un artículo propio.
- **Qué no / aprendizajes**: no probado a 390 px (tabla con scroll horizontal).
- **Pendiente / siguiente**: revisar la tabla en móvil; #15 luz de tarde vs mañana; 25/10 cambio de hora; Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-22 (jueves)
- **Tarea**: corrección de precisión del cálculo solar en el artículo del cambio de hora (pendiente del 21/10).
- **Hecho**: PUBLICADO en `main`: "validado con ±1 minuto" -> "precisión esperada de ±1-2 minutos" (alineado con `sol.ts`) en `cambio-de-hora-outubro-2026` (gl) y `cambio-de-hora-octubre-2026` (es); `actualizado: 2026-10-22`. Build OK (43 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: APTO a la 1ª vuelta.
- **Qué funcionó**: tarea pequeña y acotada.
- **Qué no / aprendizajes**: `CLAUDE.md` (sección Prioridad) aún dice "validado ±1 min" para sol.ts; no lo edito de forma autónoma, queda para Oriol.
- **Pendiente / siguiente**: siguiente idea del backlog (p. ej. #17 página para partidos/instituciones o #15 luz de tarde vs mañana); 25/10 cambio de hora. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-21 (miércoles)
- **Tarea**: imágenes para compartir (idea #23).
- **Hecho**: PUBLICADO en `main`: botón "Descargar imaxe/imagen" en `/ferramentas/amencer/` (es: `/es/herramientas/amanecer/`). PNG 1200x630 por canvas con el amanecer de la ciudad elegida en los 3 escenarios. Archivos: `AmencerEspana.astro`, `ui.ts`. Build OK (43 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (precisión ±1 min vs ±1-2 de sol.ts, fuente NOAA sin enlace en el pie, color fijo) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: el desarrollador probó la descarga a 390 px con Playwright.
- **Qué no / aprendizajes**: no repetir la precisión sin contrastarla con `sol.ts`.
- **Pendiente / siguiente**: ver si el artículo del 25/10 dice ±1 min (sol.ts dice ±1-2) y alinear; jueves: siguiente idea del backlog. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-20 (martes)
- **Tarea**: publicar la guía de prensa del cambio de hora (idea #26) desde `borrador/2026-10-19`.
- **Hecho**: PUBLICADA en `main`: `/artigos/guia-prensa-cambio-hora/` (gl) y `/es/articulos/guia-prensa-cambio-hora/`; ajustes de fuentes en el artículo `cambio-de-hora-*-2026` (cifra 4,6 M quitada, `actualizado:`). Build OK (43 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO a la 1ª ("Consejo de Energía" no figura en la fuente, titular de CIS ambiguo, "no hay cifra" absoluto, "estancada" en presente, dato DOG) -> corregido -> APTO a la 2ª.
- **Qué funcionó**: correcciones puntuales y verificación acotada a los cambios.
- **Qué no / aprendizajes**: no añadir detalles (órgano, lugar) que la fuente no da. Pendiente no bloqueante: reabrir AASM y Moncloa 2019 cuando haya acceso (verificadas antes en `fontes/dossier-lanzamento.md`).
- **Pendiente / siguiente**: restaurar 4,6 M citando COM(2018) 639 (opcional); #23 imágenes para compartir. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-19 (lunes)
- **Tarea**: publicar la guía de prensa del cambio de hora (idea #26) y revisar la cifra 4,6 M del artículo del 25/10. Sin herramienta nueva (lunes) por ser #26 sensible al plazo del 25/10.
- **Hecho**: NO publicada. Rama `borrador/2026-10-19` (guía gl/es + ajustes en `cambio-de-hora-*-2026`: cifra 4,6 M quitada con `actualizado:`, cita de El País parafraseada, fuente El País 2021 añadida, fuentes AASM/SES/MDPI en la guía). Build OK (43 páginas). Sin investigador (noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: cita de El País no literal y Consejo Europeo vs Energía, fuentes SES/AASM/MDPI sin enlace, redacción del CIS. 2ª: títulos de fuente entre comillas no literales (El País, Expansión), "confirma el bloqueo" sobreafirmado, "estancado" sin fuente de 2025-26, SES en presente (es de 2018). Los 5 puntos ya aplicados en la rama; falta una 3ª verificación. Nota: la cifra 4,6 M SÍ figura en COM(2018) 639 (EUR-Lex), se puede restaurar citando esa fuente.
- **Qué funcionó**: el verificador abre las fuentes y detecta títulos y tiempos verbales inexactos.
- **Qué no / aprendizajes**: no entrecomillar títulos de fuente sin copiarlos; evitar presente para posturas antiguas.
- **Pendiente / siguiente**: 3ª verificación de `borrador/2026-10-19` (solo esos cambios), fusionar y publicar antes del 25/10. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-18 (domingo)
- **Tarea**: guía de prensa del cambio de hora del 25/10 (idea #26), gl/es, solo con datos ya publicados en los artículos.
- **Hecho**: NO publicada. Trabajo en la rama `borrador/2026-10-18` (`guia-prensa-cambio-hora.md` gl/es, 10 datos citables, enlaces a herramientas con estado, "qué no decir", licencia). Build OK (43 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: la pérdida de luz de la tarde atribuida a Os contraargumentos; Xunta y estudios de salud con afirmaciones absolutas; cifra 4,6 M no confirmable en el MEMO 18/5641; galleguismos. 2ª: la cláusula de la tarde seguía dentro de la lista de contraargumentos; COM(2018) 639 sin enlace; el verificador no pudo abrir el MEMO (Firecrawl solo da la cabecera). Todo aplicado en la rama (frase propia para la tarde, enlace EUR-Lex, 4,6 M quitado). El snippet de búsqueda del MEMO sí da literal: "Según los resultados preliminares, el 84 % de los encuestados es partidario de abolir el cambio de hora estacional".
- **Qué funcionó**: el verificador detectó atribuciones indebidas a un artículo propio.
- **Qué no / aprendizajes**: el MEMO de la Comisión no es scrapeable; la cifra 4,6 M del artículo `cambio-de-hora-outubro-2026` (y del dossier) tampoco está confirmada en él: revisar ese artículo y poner `actualizado:` si hace falta.
- **Pendiente / siguiente**: 3ª verificación de `borrador/2026-10-18` (solo esos cambios), fusionar y publicar antes del 25/10; lunes 19: herramienta o pieza grande. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-17 (sábado)
- **Tarea**: verificar y publicar la FAQ (idea #12) de la rama `borrador/2026-10-16`.
- **Hecho**: PUBLICADA en `main`: `/artigos/preguntas-frecuentes/` (gl) y `/es/articulos/preguntas-frecuentes/` (10 preguntas). Build OK (41 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (8,54° sin enlace/fuente; 138/204 y 22 sin enlace al cálculo) -> corregido -> APTO a la 2ª. Todas las citas (Bonmatí-Carrión 429/91, Moncloa "fijo", CIS, UPM, OAL, Consejo UE) confirmadas contra la fuente.
- **Qué funcionó**: la 3ª verificación cerró lo pendiente; cada cifra propia enlaza a su artículo de método.
- **Qué no / aprendizajes**: `src/data/cidades.ts` tiene Santiago en lon -8,5333 (8,53) y la FAQ usa 8,54 (Wikipedia, 8,5444); alinear en una próxima mejora.
- **Pendiente / siguiente**: guía de prensa 25/10 (#26), publicar ~20-24/10. Lunes 19: herramienta o pieza grande. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-16 (viernes)
- **Tarea**: verificar y publicar la FAQ (idea #12) de la rama `borrador/2026-10-15`.
- **Hecho**: NO publicada. Trabajo en la rama `borrador/2026-10-16` (FAQ gl/es con todas las correcciones). Build OK (41 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: fuente Bonmatí-Carrión sin enlazar, 8,53° vs 8,54°, Moncloa ambigua, UPM (huso 23 / decreto 1922), RD 236/2002 sobreafirmado, tono ("sentido común"), dato NOAA sin el ocaso de Vigo. 2ª: el estudio Bonmatí-Carrión tiene 429 participantes (91 en Lugo, no "estudio pequeño de 91"), y faltaba "fijo" en la cita de Moncloa. Las 2 ya aplicadas en la rama; falta una 3ª verificación. Opcional: comprobar a mano la frase de Moncloa "no es unánime ni concluyente".
- **Qué funcionó**: el verificador contrastó cada cita con la fuente original.
- **Qué no / aprendizajes**: la FAQ lleva 5 noches. Al citar un estudio, copiar n total y alcance de la fuente; en citas parciales, mantener las palabras que cambian el sentido ("fijo").
- **Pendiente / siguiente**: verificar `borrador/2026-10-16` (solo esos dos cambios), fusionar y publicar; guía de prensa 25/10 (#26), publicar ~20-24/10. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-15 (jueves)
- **Tarea**: verificar y publicar la FAQ (idea #12) de la rama `borrador/2026-10-14`.
- **Hecho**: NO publicada. Trabajo en la rama `borrador/2026-10-15` (FAQ gl/es con todas las correcciones). Build OK (41 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: quitar "fijo" (El Debate no lo dice), 8,54° -> 8,53°, añadir 65,7% CIS, recomendación del informe Moncloa, suavizar El País, "no encontramos estudios". 2ª: la recomendación de Moncloa es "mantener el cambio estacional hasta 2021" (no "hasta que haya consenso"); los `dato` del frontmatter (El Debate, Moncloa, El País) debían reflejar lo que dice el cuerpo. Todo ya aplicado en la rama; falta una 3ª verificación. Opcional: anotar en `fontes/` los cálculos propios (138/204, 22, Vigo 18:26->17:26).
- **Qué funcionó**: el verificador abrió El Debate y Moncloa con Firecrawl y contrastó citas literales.
- **Qué no / aprendizajes**: cada frase añadida para corregir exige su propio respaldo literal y su `dato`; copiar la formulación exacta de la fuente.
- **Pendiente / siguiente**: verificar `borrador/2026-10-15` (solo esos cambios), fusionar y publicar; guía de prensa 25/10 (#26), publicar ~20-24/10. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-14 (miércoles)
- **Tarea**: verificar y publicar la FAQ (idea #12) de la rama `borrador/2026-10-13`.
- **Hecho**: NO publicada. Trabajo en la rama `borrador/2026-10-14` (FAQ gl/es con todas las correcciones). Build OK (41 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: fuentes inline que faltaban (OAL, UPM para Canarias 1922) y cita del Consejo UE truncada. 2ª: el enlace al OAL no respaldaba "GMT en invierno / +1 en verano"; hay que usar https://oal.ul.pt/hora-legal/legislacao/ (Decreto-Lei 17/96). Esa última corrección y la cita UE/UPM ya aplicadas en la rama; falta la 3ª verificación (solo el cambio del OAL).
- **Qué funcionó**: el verificador contrastó cada cita con la página original.
- **Qué no / aprendizajes**: la FAQ arrastra 4 noches de verificación; cada afirmación necesita enlace inline propio, no solo la sección "Ver".
- **Pendiente / siguiente**: mañana: verificar `borrador/2026-10-14`, fusionar y publicar; guía de prensa 25/10 (#26), publicar ~20-24/10. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-13 (martes)
- **Tarea**: idea #12, FAQ gl/es (10 preguntas, solo datos y fuentes ya publicados en los artículos).
- **Hecho**: redactada y corregida; NO publicada. Trabajo en la rama `borrador/2026-10-13` (`preguntas-frecuentes.md` gl/es). Build OK (41 páginas). Sin investigador (próximas noticias el 25/10).
- **Verificador**: NO APTO tras 2 vueltas. 1ª: 8 puntos (Portugal "mantiene Greenwich" sin verano, El País sobrevalorado, Moncloa atribuida mal, falta enlace a estudios, cálculo 34 min sin fuente). 2ª: 5 puntos (estudio de 91 personas en Lugo, "un parlamento puede pedir el cambio" sin verificar, 34 vs 32 min, fecha del CIS = publicación, "desde entonces" sin fuente). Los 5 ya corregidos en la rama; falta la 3ª verificación.
- **Qué funcionó**: el verificador comprobó cifras y citas contra la fuente original.
- **Qué no / aprendizajes**: una FAQ condensa matices y es fácil que sobreafirme; al resumir, copiar la formulación del artículo de origen.
- **Pendiente / siguiente**: verificar `borrador/2026-10-13`, fusionar y publicar; guía de prensa 25/10 (#26), publicar ~20-24/10. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-12 (lunes)
- **Tarea**: lunes, herramienta: idea #22 "Tu año de amaneceres".
- **Hecho**: `/ferramentas/ano/` y `/es/herramientas/ano/`: selector de ciudad (?cidade=), tres paneles SVG del amanecer de todo el año (actual, hora de Portugal, sin verano) con bandas horarias y línea de 8:30, tabla de días después de 8:00/8:30/9:00 y puesta de sol 21/6 y 21/12. Enlazada desde el listado de herramientas y desde la de amaneceres. Probada en Chromium a 390 px. Build OK (39 páginas). Sin investigador esta noche (próximas noticias el 25/10).
- **Verificador**: NO APTO a la 1ª (contraargumento decía que solo los solpores de verano se adelantan; frase de método sin acotar) → corregido; la 2ª detectó que mi limpieza de variables rompió el script (funciones `aria`/`tabH`) → restaurado y probado en navegador → APTO a la 3ª (una vuelta extra por regresión propia).
- **Qué funcionó**: probar en navegador detectó lo que el build no ve.
- **Qué no / aprendizajes**: no limpiar variables "sin usar" sin comprobar el `<script>` del componente.
- **Pendiente / siguiente**: guía de prensa 25/10 (#26), publicar ~20-24/10 (enlazar esta herramienta). Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-11 (domingo)
- **Tarea**: verificar y publicar la rama `borrador/2026-10-10` (figura Lisboa-Santiago, fuente del estudio Bonmatí-Carrión, corrección de edad).
- **Hecho**: fusionada y publicada en `main`. `/artigos/portugal-e-canarias/` (y es) con figura Lisboa vs Santiago el 21/12 y la frase del estudio ahora con fuente (tendencia en el oeste de España vs Coimbra). Corregido "mayores de 65 años" por "personas mayores y jubiladas, ~72 años de media" en el artículo de salud ya publicado; `actualizado: 2026-10-11` en los cuatro archivos. Build OK (37 páginas). Sin investigador (el 25/10 es la próxima ocasión de noticias).
- **Verificador**: NO APTO a la 1ª vuelta (falta "personas", dato NOAA no literal, "presuntamente sin trabajo remunerado") → corregido → APTO a la 2ª.
- **Qué funcionó**: el verificador comprobó el estudio original (n=294 y 135; 71,8 y 72,1 años).
- **Qué no / aprendizajes**: el contenedor no alcanza gml.noaa.gov; el dato NOAA se marca como traducción de la cita literal del dossier. Opcional futuro: mencionar Coimbra en la frase de limitaciones.
- **Pendiente / siguiente**: guía de prensa 25/10 (#26), publicar ~20-24/10. Mañana lunes: herramienta o pieza grande. Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-10 (sábado)
- **Tarea**: publicar la figura Lisboa-Santiago y fuentear la frase Lugo-Coimbra de portugal-e-canarias (continuación de #30).
- **Hecho**: aplicadas las correcciones de la rama del 9/10; la frase ahora cita Bonmatí-Carrión 2022 (oeste de España vs Coimbra, "tendencia"); fuentes Bonmatí y NOAA en `fontes`; `dato` coherente en el artículo de salud. NO publicado: trabajo en la rama `borrador/2026-10-10`. Build OK.
- **Verificador**: NO APTO tras 2 vueltas. La 2ª pidió: "mayores de 65 años" no está en la fuente (es "mayores y jubilados, edad media ~72"; ya cambiado en la rama, también en el artículo de salud ya publicado) y que el `dato` de NOAA sea literal del PDF (ya cambiado). Falta una 3ª verificación de esos dos cambios.
- **Qué funcionó**: el verificador detectó que el texto ya publicado exageraba el estudio (decía Lugo en vez de oeste de España).
- **Qué no / aprendizajes**: el artículo de salud publicado dice "mayores de 65 años" sin respaldo; hay que corregirlo en `main` con `actualizado:` aunque no se publique la figura.
- **Pendiente / siguiente**: mañana: verificar la rama `borrador/2026-10-10` (solo 2 correcciones), fusionar y publicar; después guía de prensa 25/10 (#26). Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-09 (viernes)
- **Tarea**: idea #30, figura propia (Lisboa vs Santiago el 21/12) para el artículo portugal-e-canarias.
- **Hecho**: función `lisboa` en `scripts/figuras.ts`, SVG gl/es y pie de figura en ambos artículos. NO publicado: trabajo en la rama `borrador/2026-10-09`.
- **Verificador**: NO APTO tras 2 vueltas. Pendiente: pie de figura con enlaces propios a timeanddate Lisboa/Santiago; "Coa hora de Lisboa" (gl); pie del SVG ("cálculo propio coincide con timeanddate"); unificar "amañece"/"amencer"; y, sobre todo, la frase ya publicada "estudios que comparan la salud del sueño entre Lugo y Coimbra" en portugal-e-canarias (gl/es, línea 47) no tiene fuente enlazada: buscar el estudio con fuente o eliminar la frase.
- **Qué funcionó**: cifras de la figura coinciden con timeanddate (9:01 / 7:50; 8:01 calculado).
- **Qué no / aprendizajes**: el verificador encontró un problema de fuentes en texto antiguo; revisar esa frase es prioritario.
- **Pendiente / siguiente**: mañana: arreglar la frase Lugo-Coimbra, aplicar las correcciones de la rama borrador y publicar; guía de prensa 25/10 (#26). Tally sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-08 (jueves)
- **Tarea**: idea #8, artículo "El colegio a oscuras" (tras el mensaje de Oriol del 7/10 sobre la hora de entrada).
- **Hecho**: `/artigos/o-colexio-a-escuras/` y `/es/articulos/el-colegio-a-oscuras/`. Figura nueva (`scripts/figuras.ts`, función `colexio`) y tabla: días lectivos L-V del 9/9/2026 al 21/6/2027 (204, sin descontar festivos) con amanecer después de las 8:00/8:30/9:00 en Girona, Madrid y Santiago, con horario actual y hora de Lisboa (Santiago: 138/81/22 vs 22/0/0). Fuentes: DOG (calendario e instrucciones), El Debate (decálogo Alianza por el Sueño), AASM, cálculo propio. Dossier en `fontes/noticias-2026-10-08.md`; sin novedades de Galicia.
- **Verificador**: NO APTO a la 1ª vuelta (castelanismos gl, "Girona" en SVG gl, fuente del método, entradilla demasiado general, leyenda Lisboa) → corregido → APTO a la 2ª. Build OK (37 páginas).
- **Qué funcionó**: sin fuente oficial de la hora de entrada, se planteó por umbrales (8:00/8:30/9:00) y se dijo expresamente.
- **Qué no / aprendizajes**: Oriol dice que la entrada es a las 9 h en la mayoría de ciudades; sin fuente citable no se usa como dato. Si aporta una (MEFP, Eurydice), se puede afinar.
- **Pendiente / siguiente**: guía de prensa 25/10 (#26), publicar ~20-24/10; #23; Tally sin ID.
- **Slack**: leído. Mensaje de Oriol (hora de entrada 9 h) tenido en cuenta como sugerencia.

## 2026-10-07 (miércoles)
- **Tarea**: idea #27, enlaces con estado preconfigurado a la herramienta de amaneceres (base de #23 y de la guía del 25/10, #26).
- **Hecho**: `/ferramentas/amencer/` y `/es/herramientas/amanecer/` leen y escriben en la URL `?esc=actual|portugal|senveran&data=MM-DD&lim=480|510|540&cidade=vigo` (la ciudad queda resaltada). Apartado "Comparte un exemplo/caso concreto" con 3 enlaces de ejemplo. Probado con Chromium a 390 px. Noticias en `fontes/noticias-2026-10-07.md`: sin novedades de Galicia; el cambio de hora es el 25/10 a las 3:00.
- **Verificador**: NO APTO a la 1ª vuelta (titular idéntico en gl y es; en realidad válido en RAG, pero se diferenció) → APTO a la 2ª. Build OK (35 páginas).
- **Qué funcionó**: cambio pequeño y completo; era requisito para la guía de prensa.
- **Qué no / aprendizajes**: para #8 (colegio a oscuras) no hay fuente oficial de horas de entrada en Galicia (el DOG solo da el calendario 9/9/2026-21/6/2027); sin esa cifra se pospone. Hay que cuidar que el verificador no dé falsos positivos de gallego.
- **Pendiente / siguiente**: guía de prensa del 25/10 (#26) usando los enlaces nuevos, publicarla ~20-24/10; #23 imágenes para compartir; Tally sigue sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-06 (martes)
- **Tarea**: enlazar la moción modelo (ideas #24 y #25, auditoría de enlaces).
- **Hecho**: enlace a `/mocion/` y `/es/mocion/` desde el pie de todas las páginas, la home (bajo "Qué proponemos") y Asínao/Fírmalo. Corregidos galleguismos ("concello") en la versión castellana de la moción. Sin noticias nuevas: no se lanzó investigador (el 25/10 es la próxima ocasión). Auditoría: ninguna página queda huérfana.
- **Verificador**: NO APTO a la 1ª vuelta (galleguismos en `es/mocion.astro`) → corregido → APTO a la 2ª. Build OK (35 páginas).
- **Qué funcionó**: tarea corta y completa.
- **Qué no / aprendizajes**: la versión descargable (.pdf/.docx) de la moción sigue pendiente.
- **Pendiente / siguiente**: guía para el 25/10 (#26); más figuras (#30); Tally sigue sin ID.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-05 (lunes)
- **Tarea**: lunes, herramienta: mapa de España (idea #21).
- **Hecho**: `/ferramentas/mapa/` y `/es/herramientas/mapa/`: tres mapas SVG (horario actual, hora de Portugal, sin verano) con rejilla de 0,15° coloreada por días de 2026 con amanecer después de las 8:30; tabla con Girona, Madrid, Santiago y Vigo (0/0/0, 46/0/42, 114/0/91, 113/0/89 días). Contorno Natural Earth (dominio público) simplificado con `scripts/mapa-datos.ts` → `src/data/contorno.json`. Nota de contraargumento: en Vigo el 21/6 el sol se pone a las 21:14 con la hora de Portugal y a las 22:14 con la actual. Enlazada desde el índice de herramientas y desde la de amaneceres. Noticias en `fontes/noticias-2026-10-05.md`: sin novedades de Galicia.
- **Verificador**: APTO a la 1ª vuelta. Build OK (35 páginas).
- **Qué funcionó**: SVG estático calculado en build (sin JS); capturas a 390 y 1280 px para revisar.
- **Qué no / aprendizajes**: el umbral de 8:30 es nuestro e ilustrativo (dicho en la página). Con Portugal da 0 días en las cuatro ciudades: mapa casi en blanco, mensaje claro pero conviene mostrar también un umbral menor.
- **Pendiente / siguiente**: enlazar `/mocion/` (#24); guía para el 25/10 (#26); figuras restantes (#30); selector de umbral en el mapa.
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-04 (domingo)
- **Tarea**: continuar la idea #30 (petición de Oriol 2/10): figura propia en el artículo del cambio de hora.
- **Hecho**: nueva figura SVG (`scripts/figuras.ts`): amanecer en Santiago en 2026 con tres horarios (actual, UTC+1 fijo, UTC+2 permanente), en gl y es, insertada en `cambio-de-hora-outubro-2026` / `cambio-de-hora-octubre-2026`. Cifra propia: con verano permanente, 32 días con amanecer después de las 10:00 (máximo 10:05); con el horario actual, ninguno. Noticias de la semana en `fontes/noticias-2026-10-04.md` (sin verificar; sin novedades de Galicia).
- **Verificador**: APTO a la 1ª vuelta. Build OK (33 páginas).
- **Qué funcionó**: reutilizar el escenario `senVeran` de `sol.ts` (+60 min para el verano permanente).
- **Qué no / aprendizajes**: el investigador citó una comunicación UE C/2026/1660 (calendario hasta 2031) sin contrastar; verificar en EUR-Lex antes de usarla.
- **Pendiente / siguiente**: lunes 5/10, mapa de España (#21); figuras para portugal-e-canarias, contraargumentos, 1940 (#30).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-10-03 (sábado)
- **Tarea**: petición de Oriol en Slack (2/10): acompañar los posts con visuales propios, no solo texto y tablas.
- **Hecho**: `scripts/figuras.ts` genera SVG con `sol.ts` y `cidades.ts` (`node scripts/figuras.ts` → `public/img/`). Dos figuras, en gl y es: (1) gradiente del amanecer el 21/12/2026 en 14 ciudades, de Girona a Santiago, con hora actual y hora de Lisboa, en `como-funciona-o-reloxo-do-corpo` / `como-funciona-el-reloj-del-cuerpo`; (2) amanecer en Santiago todo 2026 con ambas horas y la línea de las 8:30, en `galicia-ao-oeste-de-greenwich` / `galicia-al-oeste-de-greenwich`, con un párrafo que la presenta.
- **Verificador**: NO APTO a la 1ª vuelta (enlace a la herramienta sin ruta es; concordancia gl) → corregido → APTO a la 2ª vuelta. Build OK (33 páginas).
- **Qué funcionó**: SVG generados en script, con los mismos colores del sistema visual; revisión visual con captura de Chromium.
- **Qué no / aprendizajes**: en markdown no se pueden incrustar componentes Astro; las figuras van como imágenes SVG estáticas (hay que regenerarlas si cambia `sol.ts`). Las figuras no tienen enlace propio a la fuente: se cita en el pie del SVG y en el texto.
- **Pendiente / siguiente**: añadir figuras a los demás artículos (portugal-e-canarias, cambio de hora, os contraargumentos, 1940); lunes 5/10, mapa de España (#21).
- **Slack**: leído. Petición de Oriol atendida (primera parte; nueva idea #30).

## 2026-10-02 (viernes)
- **Tarea**: petición de Oriol en Slack (1/10): artículos sobre ritmo circadiano y luz solar, y contenido sobre toda la mitad oeste de la península, no solo Galicia.
- **Hecho**: artículo "Como funciona o reloxo do corpo: luz, sono e hora oficial" → `/artigos/como-funciona-o-reloxo-do-corpo/` y `/es/articulos/como-funciona-el-reloj-del-cuerpo/`. Fuentes: Nobel 2017, Wright 2013, Khalsa 2003, Roenneberg 2012, Gibson y Shrader 2018. Tabla propia (sol.ts) del amanecer del 21/12 en 14 ciudades, de Girona a Santiago, que muestra el gradiente este-oeste. Incluye "lo que no sabemos" (sin estudio del coste en euros).
- **Verificador**: 1ª vuelta; única objeción (tilde en "merecen") descartada por incorrecta según la RAG. Fuentes, cifras y tabla confirmadas. Build OK (33 páginas).
- **Qué funcionó**: investigador con fuentes primarias; reutilizar sol.ts.
- **Qué no / aprendizajes**: el verificador puede dar falsos positivos de ortografía gallega; contrastar con la RAG. Fuente de Gibson y Shrader enlazada al repositorio de datos (no a la revista).
- **Pendiente / siguiente**: más piezas sobre ritmo circadiano (cronotipo, adolescentes) y ampliar a la mitad oeste (idea #29); lunes 5/10, mapa de España (#21). Formulario Tally: Oriol dice haber conectado el MCP; no se ha tocado esta noche (crear/publicar el formulario es decisión de Oriol).
- **Slack**: leído. Petición de Oriol atendida (primera parte).

## 2026-10-01 (jueves) — Revisión estratégica mensual
- **Tarea**: día 1 del mes: revisión estratégica y reescritura parcial del backlog. No se publica contenido nuevo.
- **Hecho**: `ideas.md` repuntuado (#8 sube por curso escolar y gancho estacional; #21 anotada para el lunes 5/10; #4 marcada como bloqueada) y 5 ideas nuevas (#24-28). Sin cambios en la web publicada. Build OK al empezar (31 páginas).
- **Estrategia del mes (octubre)**:
  - Septiembre: lanzamiento, herramienta de amaneceres con gráfico por ciudades, artículo del cambio de hora, marco legal y moción modelo. Funcionó: reutilizar fuentes ya verificadas; Firecrawl para fuentes primarias. Falló: el verificador cazó un error en 3 de 4 piezas (cifras mal resumidas, citas con fecha incorrecta), así que se mantiene como paso obligatorio; los subagentes a veces no están disponibles.
  - Foco de octubre: (1) lunes 5/10 mapa de España; (2) cerrar la moción con enlaces y descarga; (3) piezas para el cambio de hora del 25/10, el momento de mayor atención mediática; (4) kit de prensa antes del 20/10.
  - Cuello de botella: el formulario de firmas (#4) depende de Oriol desde el 28/09; sin él la web no recoge apoyo real. Se recuerda en Slack.
  - Métrica: no hay analítica; no inventar cifras de alcance. Valorar con Oriol activar una analítica respetuosa con la privacidad.
- **Verificador**: no aplica (solo cambios en `ideas.md`/`diario.md`/`RESUMEN.md`, sin contenido publicado).
- **Qué no / aprendizajes**: no se lanzó investigador de noticias: el día 1 no se publica contenido y la última revisión (29-30/9) no halló novedades sobre Galicia.
- **Pendiente / siguiente**: lunes 5/10, mapa de España (#21).
- **Slack**: leído. Sin peticiones nuevas de Oriol (último mensaje, el informe del 30/9).

## 2026-09-30 (miércoles)
- **Tarea**: moción modelo para concellos (idea #2).
- **Hecho**: `/mocion/` y `/es/mocion/`: instrucciones de uso, texto de la moción con exposición de motivos (todo enlazado a fuentes ya verificadas) y acuerdos que piden al Estado un estudio técnico con tres opciones (hora de Greenwich, UTC+1 fijo, statu quo). Aclara que no se envía a nadie y que no hay concellos que la hayan aprobado. Enlaza a los contraargumentos. Ruta añadida en `ui.ts`.
- **Verificador**: NO APTO a la 1ª vuelta (estudio de 2022 simplificado: omitía Ponferrada y Huelva) → corregido → APTO a la 2ª. Build OK.
- **Qué funcionó**: reutilizar los datos ya verificados de los artículos.
- **Qué no / aprendizajes**: no se lanzó investigador de noticias esta noche (sin novedades previstas; el cambio de hora es el 25/10). La página no está en el menú; falta enlazarla desde Asínao/home.
- **Pendiente / siguiente**: enlazar `/mocion/` desde Asínao y home; el lunes 5/10, mapa de España (#21); kit de prensa (#3).
- **Slack**: leído. Sin peticiones nuevas.

## 2026-09-29 (martes)
- **Tarea**: artículo "¿Quién puede cambiar la hora oficial de Galicia?" (idea #7).
- **Hecho**: `/artigos/quen-pode-cambiar-a-hora-de-galicia/` y `/es/articulos/quien-puede-cambiar-la-hora-de-galicia/`. Marco legal: CE 149.1.12.ª (hora oficial, competencia exclusiva del Estado), RD 1308/1992, RD 236/2002. Dossier en `fontes/marco-legal-hora-oficial.md`. Noticias de la semana: nada nuevo sobre Galicia.
- **Verificador**: NO APTO a la 1ª vuelta (frase de Greenwich sin fuente, entradilla que citaba a las Cortes sin respaldo, `orde` duplicado) → corregido → APTO a la 2ª. Build OK.
- **Qué funcionó**: Firecrawl con `directQuote` contra el BOE.
- **Qué no / aprendizajes**: los subagentes `redactor`, `verificador`, `investigador` y `desarrollador` dejaron de estar disponibles a mitad de sesión; redacté yo y usé un agente general-purpose como verificador. El investigador no pudo confirmar la norma original de Canarias ni el trámite parlamentario: quedan como "lo que no sabemos" en el artículo.
- **Pendiente / siguiente**: moción modelo (#2), que se apoya en este artículo; buscar el Reglamento del Congreso y la norma de Canarias con fuente primaria. Próximo lunes: mapa de España (#21).
- **Slack**: leído. Sin peticiones nuevas de Oriol.

## 2026-09-28 (lunes) — Segunda ejecución de prueba: confirmado el push a main
- **Tarea**: prueba de la Routine (pedida por Oriol) para confirmar que `git push origin main` funciona tras añadir el repo a los "sources" autorizados; como tarea de contenido, artículo de actualidad sobre el cambio de hora del 25 de octubre de 2026 y la propuesta española a la UE (la primera prueba, de esta misma mañana, lo había escrito pero no pudo publicarlo por un 403 del proxy — ver entrada siguiente).
- **Hecho**:
  - `git push origin main` **funciona**: bloqueante resuelto.
  - Artículo nuevo gl/es publicado en `main`: "O 25 de outubro atrasamos o reloxo: por que iso non arranxa o problema de Galicia" / "El 25 de octubre atrasamos el reloj…" → `/artigos/cambio-de-hora-outubro-2026/` y `/es/articulos/cambio-de-hora-octubre-2026/`.
  - Contenido: fin del horario de verano (BOE, Orden PCM/186/2022), propuesta española de octubre de 2025 de derogar el cambio de hora en la UE (El País, Expansión) y estado estancado del expediente COM(2018)639 desde 2018 (Consilium, Comisión Europea). Incluye tabla comparativa con cálculo propio (método NOAA de `sol.ts`): si algún día se impusiera el horario de verano permanente en vez de eliminar el cambio de hora, en Santiago el sol saldría sobre las 10:01 el 21 de diciembre (frente a las 9:01 actuales). Enlaza a `/ferramentas/amencer/`.
  - Fuentes nuevas verificadas con Firecrawl (BOE, El País, Consilium, Comisión Europea, EUR-Lex, Expansión); no se ha creado un dossier nuevo en `fontes/` porque las 6 fuentes ya quedan citadas íntegras en el propio artículo.
- **Verificador**: NO APTO en la 1ª vuelta (una cita de una fuente diplomática, tomada del artículo de El País de 20/10/2025, se presentaba como declarada en 2025 cuando en realidad la hizo en 2021 y El País solo la recuerda) → corregido (se aclaró la fecha real de la cita en ambos idiomas y en el frontmatter) → **APTO en la 2ª vuelta**. `npm run build` OK en ambas rondas.
- **Qué funcionó**: Firecrawl (`formats: ["query"]`) para verificar citas exactas contra la fuente original de El País, incluso detectando una fecha mal atribuida que el investigador no había distinguido.
- **Qué no / aprendizajes**: el investigador puede mezclar la fecha de publicación de un artículo con la fecha real de una cita que ese artículo recuerda de años anteriores — pedir siempre al verificador que compruebe fechas de citas, no solo su literalidad.
- **Pendiente / siguiente**: retomar el ritmo normal de ideas.md (la #21, mapa de España, es la siguiente pieza grande para un lunes). Seguir con el backlog de campañas (moción modelo, kit de prensa) cuando Oriol confirme el formulario Tally.
- **Slack**: leído. Petición de Oriol (mensajes "Prueba 2" pendientes de confirmación de push): confirmar que `git push origin main` funciona — confirmado, ver arriba.

## 2026-09-28 (lunes) — Prueba de la Routine (bloqueada, sin publicar)
- **Tarea**: primera ejecución de prueba de la Routine (pedida por Oriol). Se escribió un artículo de actualidad sobre el cambio de hora del 25/10/2026 y la propuesta española a la UE, con verificador pasado (APTO en 2ª vuelta), pero **no se pudo publicar**.
- **Hecho**: dossier de fuentes (BOE, El País/Expansión, Consilium, Comisión Europea) y artículo gl/es redactados y verificados en el entorno de esa sesión; `npm run build` OK.
- **Verificador**: APTO en la 2ª vuelta (en esa sesión; el trabajo en sí no se conservó, ver abajo).
- **Qué no / aprendizajes**: `git push origin main` falló con 403 (`repo no autorizado en el conjunto de fuentes de la sesión`) — el repo se había añadido a la Routine con la sesión ya iniciada, y esa lista de repos autorizados no se recarga en caliente. El commit local de esa sesión se perdió al terminar el contenedor (cada ejecución nocturna arranca un contenedor nuevo): no había forma de recuperarlo desde una sesión posterior, así que el artículo se rehizo desde cero en la siguiente ejecución (ver entrada de arriba).
- **Pendiente / siguiente**: confirmar en una nueva ejecución que el push funciona (hecho, ver entrada de arriba) y no depender nunca de que el trabajo local de una sesión sobreviva a otra.
- **Slack**: leído/escrito. Se informó del bloqueo y se pidió a Oriol añadir el repo a los "sources" del entorno/trigger programado.

## 2026-09-28 (lunes) — Publicación y primera herramienta
- **Tarea**: publicar la web y construir la herramienta de amaneceres (sesión supervisada con Oriol, a partir de un prototipo suyo).
- **Hecho**:
  - `main` actualizado y desplegado en Vercel: https://galiciagmt.vercel.app/
  - Routine nocturna creada (03:07 Europe/Madrid, sesión nueva cada noche). Oriol ha añadido repo y conectores (Slack, Firecrawl).
  - Herramienta `/ferramentas/amencer/` (es: `/es/herramientas/amanecer/`): 52 ciudades de este a oeste, 3 escenarios (actual, hora de Portugal, sin horario de verano), selector de día, días al año con amanecer después de 8:00/8:30/9:00. Cálculo NOAA en cliente, validado contra timeanddate (±1 min).
  - Nueva sección Ferramentas en el menú y enlace desde la home.
  - CLAUDE.md: nueva sección "Prioridad: que se vea". ideas.md: ideas #21-23 (mapa, gráfico anual por bandas, imágenes para compartir).
  - Canal de Slack corregido a #galicia-gmt.
- **Qué funcionó**: Wikidata vía Firecrawl para coordenadas (la red bloquea wikidata.org directamente).
- **Pendiente / siguiente**: mapa de España por días con amanecer tarde (#21), vista anual por bandas (#22), formulario Tally.
- **Slack**: mensaje de estado enviado a #galicia-gmt.

## 2026-09-27 (domingo) — Lanzamiento
- **Tarea**: construir la web desde cero (sesión supervisada con Oriol).
- **Hecho**:
  - Astro 7 estático, bilingüe (gl en `/`, es en `/es/`), content collections con esquema que obliga a tener fuentes.
  - Diseño propio: Schibsted Grotesk, solo modo claro, papel/tinta/azul/sol. Reloj en vivo "hora oficial vs hora solar en Santiago" y gráfico de luz del 21 de diciembre Santiago vs Lisboa.
  - 5 artículos gl+es: xeografía do desfase, 1940, sono e saúde, Portugal e Canarias, contraargumentos.
  - Páginas: Asínao/Fírmalo (pendiente del formulario Tally), O proxecto, /ia, 404.
  - Cerebro: CLAUDE.md, AGENTE_NOCHE.md, ideas.md (20 ideas), subagentes en `.claude/agents/`.
  - Dossier de fuentes verificadas en `fontes/dossier-lanzamento.md`.
- **Verificador**: NO APTO en la 1ª vuelta (exageración "case as dez", cita UPM mal interpretada, menciones internas a "dossier", frase que contradecía la misión, matiz AASM) → corregido → APTO en la 2ª vuelta.
- **Qué funcionó**: Firecrawl para abrir fuentes que la red del contenedor bloquea (BOE, PubMed). El Notion de Oriol aportó el estudio Lugo/Coimbra (Bonmatí-Carrión 2022).
- **Qué no / aprendizajes**: el investigador en haiku sin Firecrawl no pudo abrir PubMed/BOE y devolvió fuentes sin URL; ahora su definición incluye Firecrawl. Los redactores tienden a redondear cifras ("case as dez"): el verificador debe vigilarlo.
- **Pendiente / siguiente**: formulario de firmas (necesita ID de Tally de Oriol), dominio propio, primera herramienta (amaneceres por concello, idea #1) el lunes.
- **Slack**: sesión supervisada, no aplica.

# Coordenadas e cálculo solar (28/09/2026)

## Coordenadas das cidades — Wikidata (CC0)
- Propiedade P625 (coordenadas): https://www.wikidata.org/wiki/Property:P625
- Consultadas vía SPARQL (query.wikidata.org) a través de Firecrawl, porque a rede do contedor bloquea wikidata.org directamente.
- Consulta usada para capitais: capital (P36) de cada provincia de España (Q162620) + P625. Completadas con consultas por QID: Palma (Q8826), Santiago de Compostela (Q14314), Vigo (Q8745), Girona (Q7038), Mérida (Q14323), Pamplona (Q10282), Murcia (Q12225), Cartagena (Q162615).
- Datos en `src/data/cidades.ts`.

## Cálculo de amencer — NOAA
- "General Solar Position Calculations": https://gml.noaa.gov/grad/solcalc/solareqns.PDF
  - Cénit para amencer/solpor: 90,833° ("the approximate correction for atmospheric refraction at sunrise and sunset, and the size of the solar disk").
  - sunrise (UTC, min) = 720 − 4·(longitude + ha) − eqtime.
- Implementación: `src/lib/sol.ts`.

## Validación (contra timeanddate.com, ver dossier-lanzamento.md)
| Caso | timeanddate | Cálculo |
|---|---|---|
| Santiago 21/12/2026 amencer | 9:01 | 9:01 |
| Santiago 21/12/2026 solpor | 18:02 | 18:03 |
| Santiago 21/06/2026 amencer | 6:55 | 6:55 |
| Santiago 21/06/2026 solpor | 22:16 | 22:16 |
| Lisboa 21/12/2026 amencer (UTC+0) | 7:50 | 7:51 |

## Resultados de referencia (ano 2026, días con amencer despois das 8:30)
- Horario actual: Santiago 114, Barcelona 0.
- Hora de Portugal: Santiago 0, Barcelona 0.
- Sen horario de verán (UTC+1 fixo): Santiago 91, Barcelona 0.

## Método completo e truncado (28/12/2026) — base de PREC-1
- `scripts/medran.ts` usa o método completo da calculadora da NOAA (https://gml.noaa.gov/grad/solcalc/calcdetails.html) avaliado no instante do evento, e **trunca** os minutos en vez de redondealos.
- Con iso, as 23 horas de Santiago comparadas (6/12/2026-28/3/2027) coinciden con timeanddate ou difiren en 1 min. O verificador comparou o 29/12 uns 147 días de Santiago, Vigo, Madrid e Barcelona: diferenza máxima, 1 min (en Santiago, solpores do 4-7/1, 20/1, 27/1 e 21/2). As outras 8 cidades da táboa non se contrastaron. Se se redondea, moitas saen 1 min máis tarde (21/12: 9:01:42 → 9:02; timeanddate dá 9:01).
- `src/lib/sol.ts` (fórmula abreviada + redondeo), fronte ao método completo tamén redondeado, 52 cidades × 365 días de 2026: diferenzas de ata 2 min no amencer e de ata 3 min no solpor (3 min en 395 de 18.980 solpores). A marxe declarada na web é «±1-2 min».
- Días con amencer despois das 8:30 / 9:00 en Santiago: 2026, 114/32 (abreviada) e 115/32 (completa); 2027, 120/37 (completa). O salto de 2026 a 2027 vén das datas do cambio de hora (28/3 e 31/10 en 2027).

## Autocompletado de Google, «cuándo empiezan a alargar los días» (consulta do 27/12/2026)
- Variantes contadas esa noite: 10 e 7 en castelán, 1 en galego (ver `SEO.md`, fila 17). A lista literal non se gardou.

## PREC-1 e FIX-3 aplicados (30/12/2026)
- `src/lib/sol.ts` usa agora o método completo ([Calculation Details](https://gml.noaa.gov/grad/solcalc/calcdetails.html): ecuacións de Meeus, 0,833° de refracción, «theoretically accurate to within a minute» entre ±72° de latitude) e devolve minutos enteiros truncados. As seccións de arriba sobre a fórmula abreviada quedan como historial.
- Validación: Santiago, 151 días de 2027 (xaneiro, febreiro, outubro, novembro e decembro) fronte a timeanddate.com. Amencer: 148 iguais e 3 con 1 min menos. Solpor: 140 iguais e 11 con 1 min menos. Lisboa 21/12/2026: 7:50 nos dous.
- Recontos de 2027 en Santiago: 118 días con amencer despois das 8:30 (desde as 8:31) e 33 despois das 9:00; sumando os días en timeanddate saen os mesmos.
- Os recontos fanse agora sobre a hora truncada (desde as 8:31), non sobre os segundos: por iso 2026 dá 113 en Santiago e non 115 nin 114.
- O ano das ferramentas está en `ANO_DATOS` (`src/config.ts`), fixo.
- Solsticio de decembro de 2027: 22/12 ás 3:42, hora peninsular ([timeanddate](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2027)); por iso as ferramentas xa non chaman «o día máis curto» ao 21/12/2027.
- Co verán permanente, Santiago tería 29 días con amencer despois das 10:00, tanto en 2026 como en 2027 (os 33 de 2027 son os de despois das 9:00 co horario actual, que inclúen catro de outubro).
- `minutosDeLuz` dá a duración do día contando os segundos; é a columna «Horas de luz» da táboa das 52 cidades.

## Solpor en Santiago, recontos de 2027 (31/12/2026)
- Ás 21:00 ou máis tarde: 158 días co horario actual (2/4-6/9) e 63 coa hora de Portugal ou co inverno fixo. Ás 22:00 ou máis tarde: 63 días co horario actual (26/5-27/7) e ningún cos outros dous. En 2026 eran 159, 64 e 64.
- As datas dos límites coinciden con timeanddate ([abril](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=4&year=2027), [maio](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=5&year=2027), [xullo](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=7&year=2027), [setembro](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=9&year=2027) de 2027): 1/4 20:59, 2/4 21:01; 25/5 21:59, 26/5 22:00; 27/7 22:00, 28/7 21:59; 6/9 21:00, 7/9 20:58. O [21/6/2027](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=6&year=2027), 6:55 e 22:16, coma en 2026.

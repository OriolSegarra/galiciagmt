---
titulo: "En Portugal es una hora menos que en España: por qué"
entradilla: "Si en Galicia o Madrid son las 12:00, en Lisboa y Oporto son las 11:00, en invierno y en verano. Portugal usa la hora de Greenwich; España, la centroeuropea."
data: 2026-09-27
actualizado: 2026-12-30
par: comparativa
orde: 4
seccion: comparativa
fontes:
  - titulo: "EUR-Lex — Directiva 2000/84/CE, relativa a las disposiciones sobre la hora de verano"
    url: "https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32000L0084"
    dato: "El periodo de la hora de verano comienza y termina «en todos los Estados miembros a la 1 de la madrugada, hora universal» del último domingo de marzo y de octubre"
  - titulo: "Diário da República — Decreto-Lei n.º 17/96, de 8 de março"
    url: "https://diariodarepublica.pt/dr/detalhe/decreto-lei/17-1996-621299"
    dato: "«A hora legal de Portugal continental coincide com o tempo universal coordenado (UTC)» en invierno y con el UTC «aumentado de sessenta minutos» en verano"
  - titulo: "UPI Archives, 'Portugal turns back the clock' (1996)"
    url: "https://www.upi.com/Archives/1996/02/16/Portugal-turns-back-the-clock/1455824446800/"
    dato: "Portugal abandonó en 1996 cuatro años de hora centroeuropea"
  - titulo: "Observatório Astronómico de Lisboa — Hora Legal"
    url: "https://oal.ul.pt/hora-legal/"
    dato: "El OAL tiene la incumbencia legal de la hora en Portugal"
  - titulo: "Documento UPM, 'Es nuestro huso horario un problema' (2017)"
    url: "https://oa.upm.es/45296/1/CCG_2017_Es-nuestro-huso-horario-un-problema.pdf"
    dato: "Desde 1922, Canarias tiene un huso horario menos que la Península"
  - titulo: "BOE — Real Decreto 236/2002"
    url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2002-4221"
    dato: "El cambio de hora se aplica 'a la una hora de la madrugada en Canarias'"
  - titulo: "timeanddate.com — Santiago de Compostela, diciembre 2026"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026"
    dato: "El 21/12/2026 el sol sale en Santiago a las 9:01"
  - titulo: "timeanddate.com — Lisboa, diciembre 2026"
    url: "https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026"
    dato: "El 21/12/2026 el sol sale en Lisboa a las 7:50"
  - titulo: "Bonmatí-Carrión et al. (2022), Biology"
    url: "https://www.mdpi.com/2079-7737/11/8/1130"
    dato: "Tendencia a mayor desincronización circadiana en el oeste de España (Lugo, Ponferrada, Huelva) que en Coimbra, en personas mayores y jubiladas, de unos 72 años de media"
  - titulo: "Método NOAA de ecuacións solares (base do cálculo propio, src/lib/sol.ts)"
    url: "https://gml.noaa.gov/grad/solcalc/calcdetails.html"
    dato: "(traducción) «El cénit se fija en 90,833° (corrección aproximada por la refracción atmosférica al amanecer y atardecer y por el tamaño del disco solar)»"
  - titulo: "Wikidata, propiedad P625 (coordenadas de las ciudades usadas en el cálculo)"
    url: "https://www.wikidata.org/wiki/Property:P625"
    dato: "Coordenadas tomadas de Wikidata (propiedad P625, CC0) y recogidas en src/data/cidades.ts"
---

En Portugal continental es una hora menos que en la España peninsular durante todo el año: si en Galicia o en Madrid son las 12:00, en Lisboa y en Oporto son las 11:00, la misma hora que en Canarias. La razón es que su hora oficial es la de Greenwich, mientras que España lleva la centroeuropea (CET) desde la orden de 1940, que [explicamos en otro artículo](/es/articulos/por-que-cambiamos-de-hora-en-1940/). Portugal probó la CET entre 1992 y 1996 y la abandonó ([UPI, 1996](https://www.upi.com/Archives/1996/02/16/Portugal-turns-back-the-clock/1455824446800/)). El resultado se ve en el amanecer: el 21 de diciembre sale a las 7:50 en [Lisboa](https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026) y a las 9:01 en [Santiago](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026), como muestra la [herramienta de amaneceres](/es/herramientas/amanecer/?esc=actual&data=12-21&lim=510&cidade=santiago).

Cuando se plantea que Galicia use la hora de Greenwich, suele salir la misma objeción: "eso sería un lío". Pero ya tenemos dos ejemplos reales, muy cerca de nosotros, de territorios que viven con una hora distinta a la de su entorno: Portugal, un país vecino, y Canarias, parte de España. Uno, según las asociaciones de padres que presionaron para cambiarlo, salió mal y se rectificó. El otro lleva más de un siglo funcionando, aunque no sin debate. Merece la pena mirar los dos con calma antes de sacar conclusiones.

## ¿Portugal cambia la hora como España?

Sí. Portugal y España adelantan y atrasan el reloj el mismo día y en el mismo instante, porque la [Directiva 2000/84/CE](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32000L0084) fija el cambio «en todos los Estados miembros a la 1 de la madrugada, hora universal» del último domingo de marzo y del último de octubre. Lo que cambia es la hora de partida. En Portugal continental, la hora legal «coincide com o tempo universal coordenado (UTC)» en invierno y va sesenta minutos por delante en verano ([Decreto-Lei 17/96](https://diariodarepublica.pt/dr/detalhe/decreto-lei/17-1996-621299)). En España, el [Real Decreto 236/2002](https://www.boe.es/buscar/doc.php?id=BOE-A-2002-4221) sitúa ese mismo cambio a las dos de la madrugada peninsulares, «la una hora de la madrugada en Canarias». Como ese instante es la 1:00 UTC, la Península va en UTC+1 en invierno y Canarias, igual que Portugal, en UTC+0 (cuenta propia a partir de las dos normas).

| | Invierno | Verano | Si en Galicia son las 12:00 |
|---|---|---|---|
| Galicia y resto de la España peninsular | UTC+1 | UTC+2 | 12:00 |
| Portugal continental | UTC+0 | UTC+1 | 11:00 |
| Canarias | UTC+0 | UTC+1 | 11:00 |

Por eso Portugal continental y Canarias tienen siempre la misma hora, y Galicia siempre una más. El próximo cambio es el 28 de marzo de 2027, como contamos en las [preguntas frecuentes](/es/articulos/preguntas-frecuentes/); qué hora es ahora a cada lado se puede ver en el [reloj de Galicia y Portugal](/es/herramientas/hora/).

## La misma luz con dos relojes: el oeste de España

La frontera con Portugal separa dos relojes. La tabla toma siete ciudades del oeste peninsular, de Vigo a Huelva, y da, para cada ciudad, la hora de amanecer del 21 de diciembre de 2026 y la puesta de sol del 21 de junio de 2027 con la hora española y con la portuguesa, y cuántos días de 2027 sale el sol después de las 8:30.

| Ciudad | Amanecer 21/12, hora española | Con hora de Portugal | Puesta de sol 21/6, hora española | Con hora de Portugal | Días con amanecer después de las 8:30 (hora española / de Portugal) |
|---|---|---|---|---|---|
| [Vigo](/es/herramientas/amanecer/vigo/) | 9:00 | 8:00 | 22:14 | 21:14 | 118 / 0 |
| [Ourense](/es/herramientas/amanecer/ourense/) | 8:57 | 7:57 | 22:11 | 21:11 | 110 / 0 |
| [Zamora](/es/herramientas/amanecer/zamora/) | 8:46 | 7:46 | 22:00 | 21:00 | 83 / 0 |
| [Salamanca](/es/herramientas/amanecer/salamanca/) | 8:43 | 7:43 | 21:58 | 20:58 | 79 / 0 |
| [Cáceres](/es/herramientas/amanecer/caceres/) | 8:42 | 7:42 | 21:56 | 20:56 | 80 / 0 |
| [Badajoz](/es/herramientas/amanecer/badajoz/) | 8:42 | 7:42 | 21:56 | 20:56 | 83 / 0 |
| [Huelva](/es/herramientas/amanecer/huelva/) | 8:37 | 7:37 | 21:51 | 20:51 | 73 / 0 |

Cálculo propio con el [método NOAA](https://gml.noaa.gov/grad/solcalc/calcdetails.html) y las coordenadas de cada ciudad tomadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625); la columna «con hora de Portugal» aplica a esas mismas coordenadas la hora legal portuguesa (UTC+0 en invierno, UTC+1 en verano).

Galicia es el extremo, pero no el único caso: Huelva, Badajoz o Zamora también suman entre 73 y 83 días al año con amanecer después de las 8:30. El precio de la hora portuguesa también aparece en la tabla: en junio el sol se pondría una hora antes, entre las 20:51 y las 21:14 en lugar de entre las 21:51 y las 22:14. Cuántos días de 2027 amanece tarde en cada provincia se ve en el [mapa de amaneceres](/es/herramientas/mapa/), y cada municipio gallego tiene su cálculo en [a qué hora amanece en tu concello](/es/herramientas/concello/).

## Portugal probó lo contrario y dio marcha atrás

En 1992 Portugal hizo el movimiento inverso al que aquí se propone: adelantó el reloj para adoptar la hora centroeuropea (CET), con la idea de alinearse con la mayoría de los socios de la Unión Europea. El experimento duró cuatro años. En febrero de 1996, el entonces primer ministro António Guterres anunció que el país abandonaba "a four-year experiment with Central European Time" ([UPI, 1996](https://www.upi.com/Archives/1996/02/16/Portugal-turns-back-the-clock/1455824446800/)).

El detonante fue social: según recoge esa misma crónica, hubo "fierce pressure from parents' associations which complained that children were going to school in the dark and refused to go to bed at night because it was still light". La propia UPI describe el cambio de 1992 como algo que había puesto el reloj "about 2 hours ahead of the sun". Guterres justificó la marcha atrás con una frase que resume bien el argumento de fondo de este debate: "There are undoubted advantages in bringing legal time back closer to solar time. It is wrong to go against nature" ([UPI, 1996](https://www.upi.com/Archives/1996/02/16/Portugal-turns-back-the-clock/1455824446800/)).

Desde entonces, Portugal mantiene la hora de Greenwich (con horario de verano, igual que España), y quien custodia esa hora legal es una institución concreta: el Observatório Astronómico de Lisboa, que "é a instituição que tem a incumbência legal de manter e distribuir a Hora Legal em Portugal" ([OAL](https://oal.ul.pt/hora-legal/)). Es decir: hay un organismo claro, con nombre y sede, responsable de que la hora oficial portuguesa siga siendo la que es.

## Canarias lleva más de un siglo con una hora menos

El otro caso es todavía más cercano, porque es parte del mismo Estado. Desde 1922, al archipiélago canario "se les aplicó a estas el huso 23, uno menos que el resto de España", según recoge el documento del Archivo Digital de la UPM sobre el problema del huso horario español ([UPM, 2017](https://oa.upm.es/45296/1/CCG_2017_Es-nuestro-huso-horario-un-problema.pdf)). Ese mismo documento señala que la franja occidental de Galicia comparte huso geográfico con Canarias desde ese año, aunque en la práctica mantuvo siempre la hora peninsular.

Hoy esa diferencia sigue regulada por ley. El Real Decreto 236/2002, que fija el horario de verano en España, distingue explícitamente a Canarias en su propio articulado: el cambio "comenzará el último domingo del mes de marzo de cada año a las dos horas de la madrugada (la una hora de la madrugada en Canarias)" ([BOE, RD 236/2002](https://www.boe.es/buscar/doc.php?id=BOE-A-2002-4221)). No es una excepción escondida ni una anomalía tolerada: está escrita en el mismo decreto que regula el horario para todo el Estado.

## Santiago y Lisboa, longitud casi igual, horas distintas

La diferencia entre tener GMT o CET se hace visible al comparar el amanecer. El 21 de diciembre de 2026, el sol sale en Santiago de Compostela a las 9:01 de la mañana; en Lisboa, ese mismo día, sale a las 7:50 ([timeanddate, Santiago](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026); [timeanddate, Lisboa](https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026)). Más de una hora de diferencia en cuándo amanece, entre dos puntos que comparten huso geográfico pero no hora oficial. Un estudio de 2022 comparó a personas mayores y jubiladas, de unos 72 años de media (solo personas jubiladas, y el propio estudio advierte de que sus resultados pueden no generalizarse), del oeste de España (Lugo, Ponferrada y Huelva) con las de Coimbra y encontró una tendencia a mayor desincronización circadiana en las primeras ([Bonmatí-Carrión et al., Biology](https://www.mdpi.com/2079-7737/11/8/1130)); sus limitaciones se explican en el [artículo dedicado a la salud](/es/articulos/amaneceres-tardios-sueno-y-salud/).

![Gráfico: hora del amanecer en Lisboa y en Santiago el 21 de diciembre de 2026](/img/amencer-lisboa-santiago-es.svg)

Con la hora de Lisboa, Santiago amanecería a las 8:01 (cálculo propio: el 9:01 de [timeanddate, Santiago](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026) en hora de invierno, restando una hora). Lisboa, 7:50 según [timeanddate, Lisboa](https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026); nuestro cálculo para Santiago coincide con el de timeanddate (9:01).

## Un Estado, un archipiélago y el caso gallego

Conviene ser honestos con lo que cada ejemplo demuestra y con lo que no. Portugal es un Estado entero: cuando cambia la hora, cambia para todo el territorio, sin ninguna frontera horaria interna que gestionar. Canarias es un archipiélago separado por mar del resto de España: la frontera horaria no la cruza nadie caminando o conduciendo cada día.

Galicia sería un caso distinto de los dos: una frontera terrestre interna, dentro del mismo Estado, entre una comunidad con hora propia y el resto de la Península. Eso no tiene equivalente exacto ni en Portugal ni en Canarias. Al mismo tiempo, la frontera con el Miño ya existe hoy en día: quien la cruza hacia Portugal ya vive, cada vez que lo hace, con una hora de diferencia respecto a la que deja atrás en Galicia. No es, por tanto, una situación desconocida en la práctica cotidiana de quienes viven cerca de esa raya, aunque eso no equivale a decir que se gestione de un modo u otro sin coste alguno.

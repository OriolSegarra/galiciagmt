---
titulo: "Día más corto del año 2026: a qué hora amanece y anochece"
entradilla: "El día más corto del año es el 21 de diciembre. En Galicia amanece hacia las 9:00 y anochece hacia las 18:00; en Girona y Barcelona el sol sale a las 8:13 y a las 8:14."
data: 2026-12-07
actualizado: 2026-12-27
par: dia-mais-curto-2026
orde: 11
seccion: xeografia
fontes:
  - titulo: "Observatorio Astronómico Nacional (OAN), Información astronómica para 2026"
    url: "https://www.oan.es/servidorEfem/"
    dato: "Solsticio de invierno el 21 de diciembre de 2026, a las 21:50:06"
  - titulo: "MeteoES (30/11/2026): el invierno de 2026 comienza el 21 de diciembre"
    url: "https://meteoes.com/2026/11/30/invierno-2026-comienza/"
    dato: "El solsticio llega el 21 de diciembre de 2026 a las 21:50, hora oficial peninsular, según el OAN; en Madrid, 9 horas y 17 minutos de sol ese día"
  - titulo: "US Naval Observatory: estaciones del año 2026 (hora UT)"
    url: "https://aa.usno.navy.mil/calculated/seasons?year=2026&tz=0"
    dato: "Solsticio el 21/12/2026 a las 20:50 UT"
  - titulo: "timeanddate.com — amanecer y ocaso en Santiago de Compostela, diciembre de 2026"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026"
    dato: "21/12/2026: amanecer a las 9:01, ocaso a las 18:02, 9 h 01 min de luz; la puesta más temprana, a las 17:59, del 6 al 12 de diciembre"
  - titulo: "timeanddate.com — amanecer y ocaso en Santiago de Compostela, enero de 2027"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027"
    dato: "El amanecer más tardío, a las 9:05, del 1 al 6 de enero de 2027"
  - titulo: "Método NOAA de ecuaciones solares (base del cálculo propio, src/lib/sol.ts)"
    url: "https://gml.noaa.gov/grad/solcalc/solareqns.PDF"
    dato: "Amanecer, atardecer, horas de luz y mediodía solar del 21/12/2026 en 52 ciudades, con la hora oficial actual; precisión de ±1-2 min"
  - titulo: "Wikidata, propiedad P625 (coordenadas de las ciudades usadas en el cálculo)"
    url: "https://www.wikidata.org/wiki/Property:P625"
    dato: "Coordenadas tomadas de Wikidata (propiedad P625, CC0) y recogidas en src/data/cidades.ts"
---

El solsticio de invierno cae el lunes [21 de diciembre de 2026 a las 21:50 hora peninsular](https://www.oan.es/servidorEfem/), según el Observatorio Astronómico Nacional (OAN). Ese es el día con menos horas de luz del año. Pero la hora a la que amanece y anochece cambia mucho de este a oeste: en Santiago el sol sale a las [9:01 y se pone a las 18:02](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026), mientras que en Girona sale a las 8:13 y se pone a las 17:20, según nuestro cálculo con el [método NOAA](https://gml.noaa.gov/grad/solcalc/solareqns.PDF) y coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625).

## El solsticio, en tres fuentes

El OAN da la hora exacta: [21:50:06](https://www.oan.es/servidorEfem/). [MeteoES](https://meteoes.com/2026/11/30/invierno-2026-comienza/) recoge el mismo dato, a las 21:50 en hora oficial peninsular. El observatorio naval de Estados Unidos lo sitúa a las [20:50 en tiempo universal (UT)](https://aa.usno.navy.mil/calculated/seasons?year=2026&tz=0), que es el mismo instante: la hora de diferencia es la que la hora oficial peninsular lleva sobre el UT en invierno.

## Dónde amanece más tarde y dónde anochece antes

Con nuestro cálculo para el 21 de diciembre y la hora oficial actual, las ciudades donde el sol sale más tarde son gallegas: A Coruña a las 9:03, Santiago a las 9:01, Pontevedra y Vigo a las 9:00. En el otro extremo están Palma (8:06), Girona (8:13) y Barcelona (8:14). Entre Girona y Santiago hay 48 minutos de diferencia en el amanecer.

Por la tarde el orden se invierte. Anochece antes en Girona (17:20), Barcelona (17:25) y Palma (17:28), y más tarde en Huelva (18:14), Cádiz (18:13), Sevilla y Badajoz (18:09).

![Gráfico de barras horizontales: horas de sol el 21 de diciembre de 2026 en 18 ciudades, de Girona a Vigo, con una marca en el mediodía solar de cada una; las barras se desplazan hacia la derecha, hacia la tarde, cuanto más al oeste está la ciudad](/img/dia-mais-curto-es.svg)

El gráfico enseña la idea central. Las barras tienen una longitud parecida, pero no están en el mismo sitio del reloj. El mediodía solar, el punto medio entre el amanecer y la puesta, llega a las 12:47 en Girona, a las 12:49 en Barcelona, a las 13:13 en Madrid y a las 13:32 en Santiago. Restando, hay 45 minutos de diferencia entre Girona y Santiago. Puedes comprobarlo para cualquier ciudad en la [herramienta de amaneceres](/es/herramientas/amanecer/?data=12-21).

## Galicia no es la que menos luz tiene

Conviene separar dos cosas. La duración del día depende de la latitud: cuanto más al norte, más corto es en invierno. Por eso, entre las 52 ciudades de la tabla, los días más cortos el 21 de diciembre, según nuestro cálculo, están en el Cantábrico: Santander con 8 h 57 min, y A Coruña, Oviedo, Bilbao y San Sebastián con 8 h 58 min. Los más largos, entre esas 52, están en el sur: Cádiz con 9 h 40 min, Málaga con 9 h 39 min y Almería con 9 h 38 min.

Para Madrid nuestro cálculo da 9 h 17 min, y coincide con el dato que [el OAN calcula para ese día según MeteoES](https://meteoes.com/2026/11/30/invierno-2026-comienza/).

La hora a la que sale y se pone el sol depende de otra cosa: de la longitud y del huso horario. Santiago tiene 9 h 01 min de luz y Barcelona 9 h 11 min, una diferencia de minutos. Lo que cambia de verdad es cuándo llega esa luz. Galicia no tiene mucha menos luz que Barcelona: la tiene desplazada hacia la tarde. El desfase tampoco es igual en toda España. El Mediterráneo encaja bien en UTC+1 y, hacia el Atlántico, encaja cada vez peor; lo explicamos en [por qué Galicia está al oeste de Greenwich](/es/articulos/galicia-al-oeste-de-greenwich/).

## El amanecer más tardío no es el 21 de diciembre

El día más corto no es el del amanecer más tardío ni el de la puesta más temprana. Los dos extremos no coinciden con el solsticio.

En Santiago, según timeanddate, la puesta más temprana es a las [17:59, del 6 al 12 de diciembre](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026). El amanecer más tardío es a las [9:05, del 1 al 6 de enero de 2027](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027). Nuestro cálculo da un resultado coherente, dentro de ±1 minuto: puesta mínima a las 18:00 hacia el 7-14 de diciembre y amanecer máximo a las 9:05 entre el 30 de diciembre y el 8 de enero.

![Gráfico de líneas: hora de amanecer y de atardecer en Santiago de Compostela del 1 de diciembre de 2026 al 31 de enero de 2027; la puesta más temprana cae a principios de diciembre y el amanecer más tardío a principios de enero](/img/santiago-inverno-es.svg)

En la práctica, las tardes empiezan a alargarse antes del solsticio, mientras que el amanecer sigue retrasándose hasta principios de enero. Para quien va temprano al trabajo o al colegio, las mañanas más oscuras llegan en enero, como contamos en [el colegio a oscuras](/es/articulos/el-colegio-a-oscuras/). Cuánto se gana cada quincena, en [cuándo empiezan a alargarse los días](/es/articulos/cuando-empiezan-a-alargarse-los-dias/).

## ¿Y con la hora de Portugal?

Con la hora de Portugal, una hora menos que la actual, Santiago amanecería el 21 de diciembre a las 8:01 y Vigo a las 8:00. Pero esa misma hora se restaría también por la tarde: en Santiago anochecería hacia las 17:02. Esa objeción la recogemos en [los contraargumentos](/es/articulos/los-contraargumentos/). Ganar luz por la mañana supone perderla por la tarde.

## Las 52 ciudades, el 21 de diciembre de 2026

Ordenadas de oeste a este, con la hora oficial actual y nuestro cálculo ([método NOAA](https://gml.noaa.gov/grad/solcalc/solareqns.PDF), coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625)). En negrita, las ciudades gallegas.

| Ciudad | Amanecer | Atardecer | Horas de luz (h min) | Amanecer con la hora de Portugal |
|---|---|---|---|---|
| **[Vigo](/es/herramientas/amanecer/vigo/)** | 9:00 | 18:05 | 9 h 05 | 8:00 |
| **[Pontevedra](/es/herramientas/amanecer/pontevedra/)** | 9:00 | 18:04 | 9 h 04 | 8:00 |
| **[Santiago](/es/herramientas/amanecer/santiago/)** | 9:01 | 18:02 | 9 h 01 | 8:01 |
| **[A Coruña](/es/herramientas/amanecer/a-coruna/)** | 9:03 | 18:00 | 8 h 58 | 8:03 |
| **[Ourense](/es/herramientas/amanecer/ourense/)** | 8:57 | 18:02 | 9 h 05 | 7:57 |
| **[Lugo](/es/herramientas/amanecer/lugo/)** | 8:58 | 17:58 | 9 h 00 | 7:58 |
| [Badajoz](/es/herramientas/amanecer/badajoz/) | 8:43 | 18:09 | 9 h 26 | 7:43 |
| [Huelva](/es/herramientas/amanecer/huelva/) | 8:38 | 18:14 | 9 h 36 | 7:38 |
| [Cáceres](/es/herramientas/amanecer/caceres/) | 8:42 | 18:05 | 9 h 23 | 7:42 |
| [Mérida](/es/herramientas/amanecer/merida/) | 8:40 | 18:06 | 9 h 26 | 7:40 |
| [Cádiz](/es/herramientas/amanecer/cadiz/) | 8:33 | 18:13 | 9 h 40 | 7:33 |
| [Sevilla](/es/herramientas/amanecer/sevilla/) | 8:34 | 18:09 | 9 h 35 | 7:34 |
| [Oviedo](/es/herramientas/amanecer/oviedo/) | 8:52 | 17:50 | 8 h 58 | 7:52 |
| [Zamora](/es/herramientas/amanecer/zamora/) | 8:46 | 17:56 | 9 h 10 | 7:46 |
| [Salamanca](/es/herramientas/amanecer/salamanca/) | 8:44 | 17:57 | 9 h 14 | 7:44 |
| [León](/es/herramientas/amanecer/leon/) | 8:49 | 17:52 | 9 h 03 | 7:49 |
| [Córdoba](/es/herramientas/amanecer/cordoba/) | 8:31 | 18:03 | 9 h 32 | 7:31 |
| [Valladolid](/es/herramientas/amanecer/valladolid/) | 8:42 | 17:51 | 9 h 09 | 7:42 |
| [Ávila](/es/herramientas/amanecer/avila/) | 8:39 | 17:54 | 9 h 16 | 7:39 |
| [Palencia](/es/herramientas/amanecer/palencia/) | 8:43 | 17:49 | 9 h 07 | 7:43 |
| [Málaga](/es/herramientas/amanecer/malaga/) | 8:26 | 18:05 | 9 h 39 | 7:26 |
| [Segovia](/es/herramientas/amanecer/segovia/) | 8:37 | 17:51 | 9 h 14 | 7:37 |
| [Toledo](/es/herramientas/amanecer/toledo/) | 8:34 | 17:54 | 9 h 20 | 7:34 |
| [Ciudad Real](/es/herramientas/amanecer/ciudad-real/) | 8:31 | 17:56 | 9 h 26 | 7:31 |
| [Santander](/es/herramientas/amanecer/santander/) | 8:45 | 17:42 | 8 h 57 | 7:45 |
| [Jaén](/es/herramientas/amanecer/jaen/) | 8:27 | 17:59 | 9 h 33 | 7:27 |
| [Madrid](/es/herramientas/amanecer/madrid/) | 8:34 | 17:51 | 9 h 17 | 7:34 |
| [Burgos](/es/herramientas/amanecer/burgos/) | 8:40 | 17:45 | 9 h 05 | 7:40 |
| [Granada](/es/herramientas/amanecer/granada/) | 8:24 | 18:00 | 9 h 36 | 7:24 |
| [Guadalajara](/es/herramientas/amanecer/guadalajara/) | 8:33 | 17:48 | 9 h 16 | 7:33 |
| [Bilbao](/es/herramientas/amanecer/bilbao/) | 8:40 | 17:39 | 8 h 58 | 7:40 |
| [Vitoria](/es/herramientas/amanecer/vitoria/) | 8:38 | 17:39 | 9 h 01 | 7:38 |
| [Soria](/es/herramientas/amanecer/soria/) | 8:33 | 17:42 | 9 h 08 | 7:33 |
| [Almería](/es/herramientas/amanecer/almeria/) | 8:19 | 17:57 | 9 h 38 | 7:19 |
| [Logroño](/es/herramientas/amanecer/logrono/) | 8:36 | 17:40 | 9 h 04 | 7:36 |
| [Cuenca](/es/herramientas/amanecer/cuenca/) | 8:27 | 17:46 | 9 h 19 | 7:27 |
| [San Sebastián](/es/herramientas/amanecer/san-sebastian/) | 8:37 | 17:35 | 8 h 58 | 7:37 |
| [Albacete](/es/herramientas/amanecer/albacete/) | 8:22 | 17:48 | 9 h 26 | 7:22 |
| [Pamplona](/es/herramientas/amanecer/pamplona/) | 8:34 | 17:35 | 9 h 01 | 7:34 |
| [Murcia](/es/herramientas/amanecer/murcia/) | 8:17 | 17:48 | 9 h 32 | 7:17 |
| [Teruel](/es/herramientas/amanecer/teruel/) | 8:24 | 17:41 | 9 h 18 | 7:24 |
| [Cartagena](/es/herramientas/amanecer/cartagena/) | 8:15 | 17:49 | 9 h 34 | 7:15 |
| [Zaragoza](/es/herramientas/amanecer/zaragoza/) | 8:27 | 17:36 | 9 h 09 | 7:27 |
| [Alicante](/es/herramientas/amanecer/alicante/) | 8:15 | 17:45 | 9 h 30 | 7:15 |
| [Huesca](/es/herramientas/amanecer/huesca/) | 8:26 | 17:32 | 9 h 06 | 7:26 |
| [Valencia](/es/herramientas/amanecer/valencia/) | 8:18 | 17:41 | 9 h 23 | 7:18 |
| [Castellón](/es/herramientas/amanecer/castellon/) | 8:18 | 17:38 | 9 h 20 | 7:18 |
| [Lleida](/es/herramientas/amanecer/lleida/) | 8:21 | 17:30 | 9 h 09 | 7:21 |
| [Tarragona](/es/herramientas/amanecer/tarragona/) | 8:16 | 17:29 | 9 h 13 | 7:16 |
| [Barcelona](/es/herramientas/amanecer/barcelona/) | 8:14 | 17:25 | 9 h 11 | 7:14 |
| [Palma](/es/herramientas/amanecer/palma/) | 8:06 | 17:28 | 9 h 22 | 7:06 |
| [Girona](/es/herramientas/amanecer/girona/) | 8:13 | 17:20 | 9 h 07 | 7:13 |

## Lo que no sabemos con exactitud

Las horas de la tabla son un cálculo propio con una precisión de ±1-2 minutos y se refieren al centro de cada ciudad. En un municipio grande, o en una aldea a unos kilómetros, el amanecer puede variar algún minuto. Los datos de timeanddate para Santiago sirven de contraste y coinciden con nuestro cálculo dentro de ese margen. Las horas de luz se calculan con los segundos y no restando las dos columnas redondeadas, así que en algunas filas difieren en un minuto de esa resta: en A Coruña, de 9:03 a 18:00 saldrían 8 h 57, y la tabla da 8 h 58.

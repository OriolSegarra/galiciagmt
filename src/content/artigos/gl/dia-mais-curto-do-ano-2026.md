---
titulo: "Día máis curto do ano 2026: a que hora amence e anoitece"
entradilla: "O día máis curto do ano é o 21 de decembro. En Galicia amence cara ás 9:00 e anoitece cara ás 18:00; en Xirona e Barcelona o sol sae ás 8:13 e ás 8:14."
data: 2026-12-07
actualizado: 2026-12-28
par: dia-mais-curto-2026
orde: 11
seccion: xeografia
fontes:
  - titulo: "Observatorio Astronómico Nacional (OAN), Información astronómica para 2026"
    url: "https://www.oan.es/servidorEfem/"
    dato: "Solsticio de inverno o 21 de decembro de 2026, ás 21:50:06"
  - titulo: "MeteoES (30/11/2026): o inverno de 2026 comeza o 21 de decembro"
    url: "https://meteoes.com/2026/11/30/invierno-2026-comienza/"
    dato: "O solsticio chega o 21 de decembro de 2026 ás 21:50, hora oficial peninsular, segundo o OAN; en Madrid, 9 horas e 17 minutos de sol ese día"
  - titulo: "US Naval Observatory: estacións do ano 2026 (hora UT)"
    url: "https://aa.usno.navy.mil/calculated/seasons?year=2026&tz=0"
    dato: "Solsticio o 21/12/2026 ás 20:50 UT"
  - titulo: "timeanddate.com — amencer e solpor en Santiago de Compostela, decembro de 2026"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026"
    dato: "21/12/2026: amencer ás 9:01, solpor ás 18:02, 9 h 01 min de luz; o solpor máis temperán, ás 17:59, do 6 ao 12 de decembro"
  - titulo: "timeanddate.com — amencer e solpor en Santiago de Compostela, xaneiro de 2027"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027"
    dato: "O amencer máis tardío, ás 9:05, do 1 ao 6 de xaneiro de 2027"
  - titulo: "Método NOAA de ecuacións solares (base do cálculo propio, src/lib/sol.ts)"
    url: "https://gml.noaa.gov/grad/solcalc/solareqns.PDF"
    dato: "Amencer, solpor, horas de luz e mediodía solar do 21/12/2026 en 52 cidades, coa hora oficial actual; precisión de ±1-2 min"
  - titulo: "Wikidata, propiedade P625 (coordenadas das cidades usadas no cálculo)"
    url: "https://www.wikidata.org/wiki/Property:P625"
    dato: "Coordenadas tomadas de Wikidata (propiedade P625, CC0) e recollidas en src/data/cidades.ts"
---

O solsticio de inverno cae o luns [21 de decembro de 2026 ás 21:50 hora peninsular](https://www.oan.es/servidorEfem/), segundo o Observatorio Astronómico Nacional (OAN). Ese é o día con menos horas de luz do ano. Pero a hora á que amence e anoitece cambia moito de leste a oeste: en Santiago o sol sae ás [9:01 e ponse ás 18:02](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026), mentres que en Xirona sae ás 8:13 e ponse ás 17:20, segundo o noso cálculo co [método NOAA](https://gml.noaa.gov/grad/solcalc/solareqns.PDF) e coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625).

## O solsticio, en tres fontes

O OAN dá a hora exacta: [21:50:06](https://www.oan.es/servidorEfem/). [MeteoES](https://meteoes.com/2026/11/30/invierno-2026-comienza/) recolle o mesmo dato, ás 21:50 en hora oficial peninsular. O observatorio naval dos Estados Unidos sitúao ás [20:50 en tempo universal (UT)](https://aa.usno.navy.mil/calculated/seasons?year=2026&tz=0), que é o mesmo instante: a hora de diferenza é a que a hora oficial peninsular leva sobre o UT en inverno.

## Onde amence máis tarde e onde anoitece antes

Co noso cálculo para o 21 de decembro e a hora oficial actual, as cidades onde o sol sae máis tarde son galegas: A Coruña ás 9:03, Santiago ás 9:01, Pontevedra e Vigo ás 9:00. No outro extremo están Palma (8:06), Xirona (8:13) e Barcelona (8:14). Entre Xirona e Santiago hai 48 minutos de diferenza no amencer.

Pola tarde a orde invértese. Anoitece antes en Xirona (17:20), Barcelona (17:25) e Palma (17:28), e máis tarde en Huelva (18:14), Cádiz (18:13), Sevilla e Badaxoz (18:09).

![Gráfico de barras horizontais: horas de sol o 21 de decembro de 2026 en 18 cidades, de Xirona a Vigo, cunha marca no mediodía solar de cada unha; as barras desprázanse cara á dereita, cara á tarde, canto máis ao oeste está a cidade](/img/dia-mais-curto-gl.svg)

O gráfico mostra a idea central. As barras teñen unha lonxitude parecida, pero non están no mesmo sitio do reloxo. O mediodía solar, o punto medio entre o amencer e o solpor, chega ás 12:47 en Xirona, ás 12:49 en Barcelona, ás 13:13 en Madrid e ás 13:32 en Santiago. Restando, hai 45 minutos de diferenza entre Xirona e Santiago. Podes comprobalo para calquera cidade na [ferramenta de amenceres](/ferramentas/amencer/?data=12-21).

## Galicia non é a que menos luz ten

Convén separar dúas cousas. A duración do día depende da latitude: canto máis ao norte, máis curto é en inverno. Por iso, entre as 52 cidades da táboa, os días máis curtos o 21 de decembro, segundo o noso cálculo, están no Cantábrico: Santander con 8 h 57 min, e A Coruña, Oviedo, Bilbao e Donostia con 8 h 58 min. Os máis longos, entre esas 52, están no sur: Cádiz con 9 h 40 min, Málaga con 9 h 39 min e Almería con 9 h 38 min.

Para Madrid o noso cálculo dá 9 h 17 min, e coincide co dato que [o OAN calcula para ese día segundo MeteoES](https://meteoes.com/2026/11/30/invierno-2026-comienza/).

A hora á que sae e se pon o sol depende doutra cousa: da lonxitude e do fuso horario. Santiago ten 9 h 01 min de luz e Barcelona 9 h 11 min, unha diferenza de minutos. O que cambia de verdade é cando chega esa luz. Galicia non ten moita menos luz que Barcelona; o que ten é a luz desprazada cara á tarde. O desfase tampouco é igual en toda España. O Mediterráneo encaixa ben en UTC+1 e, cara ao Atlántico, encaixa cada vez peor; explicámolo en [por que Galicia está ao oeste de Greenwich](/artigos/galicia-ao-oeste-de-greenwich/).

## O amencer máis tardío non é o 21 de decembro

O día máis curto non é o do amencer máis tardío nin o do solpor máis temperán. Os dous extremos non coinciden co solsticio.

En Santiago, segundo timeanddate, o solpor máis temperán é ás [17:59, do 6 ao 12 de decembro](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026). O amencer máis tardío é ás [9:05, do 1 ao 6 de xaneiro de 2027](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027). O noso cálculo dá un resultado coherente, dentro de ±1 minuto: solpor mínimo ás 18:00 cara ao 7-14 de decembro e amencer máximo ás 9:05 entre o 30 de decembro e o 8 de xaneiro.

![Gráfico de liñas: hora de amencer e de solpor en Santiago de Compostela do 1 de decembro de 2026 ao 31 de xaneiro de 2027; o solpor máis temperán cae a comezos de decembro e o amencer máis tardío a comezos de xaneiro](/img/santiago-inverno-gl.svg)

Na práctica, as tardes comezan a alongarse antes do solsticio, mentres que o amencer segue atrasándose ata comezos de xaneiro. Para quen vai cedo ao traballo ou á escola, as mañás máis escuras chegan en xaneiro, como contamos en [o colexio ás escuras](/artigos/o-colexio-a-escuras/). Canto se gaña cada quincena, en [cando empezan a medrar os días](/artigos/cando-empezan-a-medrar-os-dias/).

## E coa hora de Portugal?

Coa hora de Portugal, unha hora menos que a actual, Santiago amencería o 21 de decembro ás 8:01 e Vigo ás 8:00. Pero a mesma hora restaríase tamén á tarde: en Santiago anoitecería cara ás 17:02. Esa obxección recollémola en [os contraargumentos](/artigos/os-contraargumentos/). Gañar luz pola mañá significa perdela pola tarde.

## As 52 cidades, o 21 de decembro de 2026

Ordenadas de oeste a leste, coa hora oficial actual e o noso cálculo ([método NOAA](https://gml.noaa.gov/grad/solcalc/solareqns.PDF), coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625)). En negriña, as cidades galegas.

| Cidade | Amencer | Solpor | Horas de luz (h min) | Amencer coa hora de Portugal |
|---|---|---|---|---|
| **[Vigo](/ferramentas/amencer/vigo/)** | 9:00 | 18:05 | 9 h 05 | 8:00 |
| **[Pontevedra](/ferramentas/amencer/pontevedra/)** | 9:00 | 18:04 | 9 h 04 | 8:00 |
| **[Santiago](/ferramentas/amencer/santiago/)** | 9:01 | 18:02 | 9 h 01 | 8:01 |
| **[A Coruña](/ferramentas/amencer/a-coruna/)** | 9:03 | 18:00 | 8 h 58 | 8:03 |
| **[Ourense](/ferramentas/amencer/ourense/)** | 8:57 | 18:02 | 9 h 05 | 7:57 |
| **[Lugo](/ferramentas/amencer/lugo/)** | 8:58 | 17:58 | 9 h 00 | 7:58 |
| [Badaxoz](/ferramentas/amencer/badaxoz/) | 8:43 | 18:09 | 9 h 26 | 7:43 |
| [Huelva](/ferramentas/amencer/huelva/) | 8:38 | 18:14 | 9 h 36 | 7:38 |
| [Cáceres](/ferramentas/amencer/caceres/) | 8:42 | 18:05 | 9 h 23 | 7:42 |
| [Mérida](/ferramentas/amencer/merida/) | 8:40 | 18:06 | 9 h 26 | 7:40 |
| [Cádiz](/ferramentas/amencer/cadiz/) | 8:33 | 18:13 | 9 h 40 | 7:33 |
| [Sevilla](/ferramentas/amencer/sevilla/) | 8:34 | 18:09 | 9 h 35 | 7:34 |
| [Oviedo](/ferramentas/amencer/oviedo/) | 8:52 | 17:50 | 8 h 58 | 7:52 |
| [Zamora](/ferramentas/amencer/zamora/) | 8:46 | 17:56 | 9 h 10 | 7:46 |
| [Salamanca](/ferramentas/amencer/salamanca/) | 8:44 | 17:57 | 9 h 14 | 7:44 |
| [León](/ferramentas/amencer/leon/) | 8:49 | 17:52 | 9 h 03 | 7:49 |
| [Córdoba](/ferramentas/amencer/cordoba/) | 8:31 | 18:03 | 9 h 32 | 7:31 |
| [Valladolid](/ferramentas/amencer/valladolid/) | 8:42 | 17:51 | 9 h 09 | 7:42 |
| [Ávila](/ferramentas/amencer/avila/) | 8:39 | 17:54 | 9 h 16 | 7:39 |
| [Palencia](/ferramentas/amencer/palencia/) | 8:43 | 17:49 | 9 h 07 | 7:43 |
| [Málaga](/ferramentas/amencer/malaga/) | 8:26 | 18:05 | 9 h 39 | 7:26 |
| [Segovia](/ferramentas/amencer/segovia/) | 8:37 | 17:51 | 9 h 14 | 7:37 |
| [Toledo](/ferramentas/amencer/toledo/) | 8:34 | 17:54 | 9 h 20 | 7:34 |
| [Cidade Real](/ferramentas/amencer/cidade-real/) | 8:31 | 17:56 | 9 h 26 | 7:31 |
| [Santander](/ferramentas/amencer/santander/) | 8:45 | 17:42 | 8 h 57 | 7:45 |
| [Xaén](/ferramentas/amencer/xaen/) | 8:27 | 17:59 | 9 h 33 | 7:27 |
| [Madrid](/ferramentas/amencer/madrid/) | 8:34 | 17:51 | 9 h 17 | 7:34 |
| [Burgos](/ferramentas/amencer/burgos/) | 8:40 | 17:45 | 9 h 05 | 7:40 |
| [Granada](/ferramentas/amencer/granada/) | 8:24 | 18:00 | 9 h 36 | 7:24 |
| [Guadalajara](/ferramentas/amencer/guadalajara/) | 8:33 | 17:48 | 9 h 16 | 7:33 |
| [Bilbao](/ferramentas/amencer/bilbao/) | 8:40 | 17:39 | 8 h 58 | 7:40 |
| [Vitoria](/ferramentas/amencer/vitoria/) | 8:38 | 17:39 | 9 h 01 | 7:38 |
| [Soria](/ferramentas/amencer/soria/) | 8:33 | 17:42 | 9 h 08 | 7:33 |
| [Almería](/ferramentas/amencer/almeria/) | 8:19 | 17:57 | 9 h 38 | 7:19 |
| [Logroño](/ferramentas/amencer/logrono/) | 8:36 | 17:40 | 9 h 04 | 7:36 |
| [Cuenca](/ferramentas/amencer/cuenca/) | 8:27 | 17:46 | 9 h 19 | 7:27 |
| [Donostia](/ferramentas/amencer/donostia/) | 8:37 | 17:35 | 8 h 58 | 7:37 |
| [Albacete](/ferramentas/amencer/albacete/) | 8:22 | 17:48 | 9 h 26 | 7:22 |
| [Pamplona](/ferramentas/amencer/pamplona/) | 8:34 | 17:35 | 9 h 01 | 7:34 |
| [Murcia](/ferramentas/amencer/murcia/) | 8:17 | 17:48 | 9 h 32 | 7:17 |
| [Teruel](/ferramentas/amencer/teruel/) | 8:24 | 17:41 | 9 h 18 | 7:24 |
| [Cartaxena](/ferramentas/amencer/cartaxena/) | 8:15 | 17:49 | 9 h 34 | 7:15 |
| [Zaragoza](/ferramentas/amencer/zaragoza/) | 8:27 | 17:36 | 9 h 09 | 7:27 |
| [Alacant](/ferramentas/amencer/alacant/) | 8:15 | 17:45 | 9 h 30 | 7:15 |
| [Huesca](/ferramentas/amencer/huesca/) | 8:26 | 17:32 | 9 h 06 | 7:26 |
| [Valencia](/ferramentas/amencer/valencia/) | 8:18 | 17:41 | 9 h 23 | 7:18 |
| [Castelló](/ferramentas/amencer/castello/) | 8:18 | 17:38 | 9 h 20 | 7:18 |
| [Lleida](/ferramentas/amencer/lleida/) | 8:21 | 17:30 | 9 h 09 | 7:21 |
| [Tarragona](/ferramentas/amencer/tarragona/) | 8:16 | 17:29 | 9 h 13 | 7:16 |
| [Barcelona](/ferramentas/amencer/barcelona/) | 8:14 | 17:25 | 9 h 11 | 7:14 |
| [Palma](/ferramentas/amencer/palma/) | 8:06 | 17:28 | 9 h 22 | 7:06 |
| [Xirona](/ferramentas/amencer/xirona/) | 8:13 | 17:20 | 9 h 07 | 7:13 |

## O que non sabemos con exactitude

As horas da táboa son un cálculo propio cunha precisión de ±1-2 minutos e refírense ao centro de cada cidade. Nun concello grande, ou nunha aldea a uns quilómetros, o amencer pode variar algún minuto. Os datos de timeanddate para Santiago serven de contraste e coinciden co noso cálculo dentro desa marxe. As horas de luz calcúlanse cos segundos e non restando as dúas columnas redondeadas, así que nalgunhas filas difiren nun minuto desa resta: na Coruña, das 9:03 ás 18:00 sairían 8 h 57, e a táboa dá 8 h 58.

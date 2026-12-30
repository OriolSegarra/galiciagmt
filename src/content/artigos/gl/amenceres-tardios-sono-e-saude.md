---
titulo: "Jet lag social e saúde: os amenceres tardíos de Galicia"
entradilla: "Hai indicios de que vivir co reloxo adiantado ao sol desordena o ritmo do corpo e quita algo de sono, pero en Galicia só hai un estudo, pequeno e con xubilados."
data: 2026-09-27
actualizado: 2026-12-30
par: saude
orde: 3
seccion: saude
fontes:
  - titulo: "Bonmatí-Carrión et al. (2022), Biology"
    url: "https://www.mdpi.com/2079-7737/11/8/1130"
    dato: "Tendencia a maior desincronización circadiana no oeste de España (Lugo, Ponferrada, Huelva) ca en Coimbra, aínda que ambas as poboacións durmiron 7-8 horas"
  - titulo: "Giuntella & Mazzonna (2019), Journal of Health Economics"
    url: "https://pubmed.ncbi.nlm.nih.gov/31030116/"
    dato: "Nos EUA, unha hora extra de luz pola tarde reduce o sono en 19 minutos de media"
  - titulo: "AASM (2020), posicionamento oficial"
    url: "https://aasm.org/advocacy/position-statements/daylight-saving-time-an-american-academy-of-sleep-medicine-position-statement/"
    dato: "A academia estadounidense do sono pide abolir os cambios estacionais a favor dun horario estándar fixo todo o ano"
  - titulo: "Sociedad Española de Sueño, vía Salud a Diario (2018)"
    url: "https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/"
    dato: "A SES pide que o inverno permanente (GMT+1) substitúa os cambios de hora"
  - titulo: "Roenneberg et al. (2012), Current Biology"
    url: "https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9"
    dato: "O «jet lag social» mide a discrepancia entre o reloxo circadiano e o social, que leva a unha perda crónica de sono; asociouse a maior índice de masa corporal"
  - titulo: "timeanddate.com, Santiago de Compostela, xaneiro de 2027"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027"
    dato: "Hora do amencer de cada día; sumando os meses de 2027, 118 días despois das 8:30 e 33 despois das 9:00 (reconto noso)"
  - titulo: "Cálculo propio co método NOAA (src/lib/sol.ts), coordenadas de Wikidata"
    url: "https://www.wikidata.org/wiki/Property:P625"
    dato: "Días de 2027 nos que o sol sae despois das 8:30 e das 9:00, coa hora oficial actual e coa de Portugal, en dez cidades; coordenadas de src/data/cidades.ts consultadas en Wikidata o 28/09/2026"
---

## A resposta curta

- **Que é o jet lag social.** O equipo de Till Roenneberg usa este termo para a [discrepancia entre o reloxo circadiano e o social](https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9), que leva a unha perda crónica de sono. Explicámolo en [como funciona o reloxo do corpo](/artigos/como-funciona-o-reloxo-do-corpo/).
- **Que está medido no oeste peninsular.** En persoas xubiladas de Lugo, Ponferrada e Huelva, o ritmo circadiano foi menos robusto ca en Coimbra, coa hora de Portugal, aínda que os dous grupos durmiron entre 7 e 8 horas ([Bonmatí-Carrión et al., 2022](https://www.mdpi.com/2079-7737/11/8/1130)).
- **Que vén de fóra.** Nos Estados Unidos, unha hora máis de luz pola tarde asóciase a 19 minutos menos de sono de media ([Giuntella e Mazzonna, 2019](https://pubmed.ncbi.nlm.nih.gov/31030116/)).
- **Que non sabemos.** Non coñecemos estudos sobre a poboación galega activa nin sobre nenos e adolescentes. Ninguén demostrou que o horario de Galicia cause enfermidades.

Cando se fala de amenceres tardíos en Galicia, adoita mesturarse todo: o horario de verán, o fuso horario e o sono. Convén separalos. Aquí imos ao que hai investigado sobre o desfase entre o reloxo solar (o que marca a posición do sol) e o reloxo social (o que marca o horario oficial, con ou sen cambio estacional), e sobre a súa relación coa saúde. Non todo o que circula ten o mesmo respaldo, así que distinguimos o que está medido do que segue sendo hipótese.

## Que é o desfase entre o reloxo solar e o social

Cando o horario oficial non coincide co movemento do sol, o corpo recibe sinais de luz que non casan coas horas do reloxo: amencer e anoitecer chegan máis tarde do que marcaría a posición xeográfica real. O equipo de Roenneberg fala de ["jet lag social"](https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9) para a discrepancia entre o reloxo do corpo e os horarios de traballo, escola e comidas, porque se parece a cambiar de fuso horario sen viaxar; un horario oficial adiantado ao sol é unha das cousas que poden agrandala. A cuestión que interesa aquí é se ese desfase ten consecuencias medibles no sono e, a partir de aí, na saúde.

## Cantos días sae o sol despois das 8:30

A táboa conta os días de 2027 nos que o sol sae despois das 8:30 e despois das 9:00, en dez cidades ordenadas de oeste a leste. A primeira parella de columnas é coa hora oficial actual; a segunda, coa de Portugal (unha hora menos todo o ano, co mesmo cambio de verán). É un cálculo propio co método NOAA da nosa [ferramenta de amenceres](/ferramentas/amencer/) e as coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625).

| Cidade | Despois das 8:30, hoxe | Despois das 9:00, hoxe | Despois das 8:30, hora de Portugal | Despois das 9:00, hora de Portugal |
|---|---|---|---|---|
| Vigo | 118 | 28 | 0 | 0 |
| Santiago | 118 | 33 | 0 | 0 |
| A Coruña | 118 | 36 | 0 | 0 |
| Ourense | 110 | 1 | 0 | 0 |
| Lugo | 109 | 12 | 0 | 0 |
| Sevilla | 59 | 0 | 0 | 0 |
| Madrid | 50 | 0 | 0 | 0 |
| Valencia | 0 | 0 | 0 | 0 |
| Barcelona | 0 | 0 | 0 | 0 |
| Palma | 0 | 0 | 0 | 0 |

Nas cidades galegas, o sol sae despois das 8:30 en máis de cen días ao ano; en Barcelona, Valencia ou Palma, en ningún. Coa hora de Portugal, ningunha das dez pasaría das 8:30. Que o sol saia tarde non proba por si só un dano para a saúde: é o punto de partida da pregunta que tentan responder os estudos de abaixo. Para ver como afecta ao horario escolar, mira [o colexio ás escuras](/artigos/o-colexio-a-escuras/).

![Gráfico: para dez cidades de oeste a leste, os días de 2027 nos que o sol sae despois das 8:30 e despois das 9:00 coa hora oficial actual; as cidades galegas acumulan máis de cen días entre outubro e febreiro, Barcelona, Valencia e Palma ningún](/img/amencer-tardio-cidades-gl.svg)

O gráfico mostra cando caen eses días. En Santiago, do 1 de xaneiro ao 15 de febreiro, do 1 ao 30 de outubro e do 20 de novembro ao 31 de decembro. O corte do 31 de outubro é o fin do horario de verán, que adianta o amencer unha hora; menos dun mes despois, o sol volve saír despois das 8:30. En Madrid son 50 días: do 1 ao 24 de xaneiro, do 21 ao 30 de outubro e do 16 ao 31 de decembro. Contamos desde as 8:31 e as 9:01. Para Santiago, os dous recontos (118 e 33) coinciden cos que saen de sumar os días en [timeanddate](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027); coa marxe do cálculo (±1-2 minutos), nas outras cidades cada data pode moverse un día.

## O estudo máis próximo a Galicia: Lugo fronte a Coimbra

O traballo que mellor achega datos dunha zona comparable á nosa é o de Bonmatí-Carrión e equipo, publicado en 2022 en Biology. Compararon poboación de Lugo, Ponferrada e Huelva (España occidental) coa de Coimbra (Portugal), que usa a hora GMT/Europa-Lisboa. É importante coñecer quen participou: persoas maiores e xubiladas, de preto de 72 anos de media, sen traballo remunerado, o que limita canto se pode extrapolar a poboación activa ou a nenos e adolescentes, cuxos horarios escolares e laborais introducen outras presións.

O resultado principal non foi que unha poboación durmise menos ca outra: ambas as mostras durmiron dentro do rango recomendado para a súa idade, entre 7 e 8 horas. A diferenza apareceu noutro plano, o da robustez do ritmo circadiano —medida a través de indicadores como a estabilidade interdiaria e a amplitude relativa—, que foi maior en Portugal, especialmente entre semana. En España occidental detectouse maior desincronización. Ademais, unha vez corrixidos os horarios a GMT+0, as comidas tiveron lugar máis tarde en España ca en Portugal.

É un estudo pequeno (91 participantes en Lugo) e cunha mostra moi específica en idade e situación laboral. Non permite afirmar que o horario de verán ou o fuso horario causen enfermidade; si mostra que, nunha poboación real da zona, os marcadores de ritmo circadiano diverxen entre os dous lados da fronteira horaria, aínda que a cantidade de sono durmido fose similar.

## O que din os datos dos Estados Unidos

A evidencia máis citada sobre luz vespertina e sono vén doutro contexto: o traballo de Giuntella e Mazzonna (2019), publicado no Journal of Health Economics, que aproveita as fronteiras de fuso horario dentro dos Estados Unidos como experimento natural. O seu achado central: unha hora extra de luz natural pola tarde reduce a duración do sono en [19 minutos de media](https://pubmed.ncbi.nlm.nih.gov/31030116/) e aumenta a probabilidade de reportar sono insuficiente. O estudo tamén atopa asociacións con obesidade, diabetes, enfermidades cardiovasculares e cancro de mama, ademais de con ingresos per cápita.

Hai que ser claros co alcance: son datos dos Estados Unidos, cun deseño baseado en descontinuidade de fronteiras de fuso e fontes coma o CDC e o censo estadounidense. As asociacións coa saúde son observacionais dentro dun deseño cuasiexperimental: non proban causalidade directa e non se replicaron en poboación galega ou portuguesa. Serven como indicio de que máis luz vespertina se asocia a menos sono nun contexto concreto, non como proba definitiva aplicable a calquera lugar.

## As posicións das sociedades médicas e o caso español

[A Academia Americana de Medicina do Sono (AASM)](https://aasm.org/advocacy/position-statements/daylight-saving-time-an-american-academy-of-sleep-medicine-position-statement/) publicou en 2020 unha declaración de postura clara: pide abolir os cambios de hora estacionais a favor dun horario estándar fixo durante todo o ano. Un matiz importante que a propia AASM recoñece: os efectos crónicos de manter o horario de verán de forma permanente non están ben estudados. É dicir, a academia defende o horario estándar (equivalente ao inverno), pero admite que faltan datos sobre que pasaría se se fixase o horario de verán para sempre.

No caso español, a [Sociedad Española de Sueño (SES)](https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/) manifestouse en 2018 a favor de que o último cambio de hora fose definitivo e de manter despois, de forma permanente, o horario de inverno (GMT+1). É importante non tergiversar isto: a SES non pide o fuso GMT (o de Portugal e Canarias), pide GMT+1 permanente, que segue sendo un fuso adiantado respecto ao solar en boa parte do territorio. Aínda así, o seu argumento sinala na mesma dirección que a defensa do fuso GMT: evitar que se fixe o horario de verán todo o ano, porque, segundo os estudos da Universidade de Murcia que cita, con verán permanente en algunhas cidades españolas o amencer non chegaría antes das 9:30 en inverno, mentres que en verán o solpor non se produciría ata as 22:00.

## Que non sabemos

A evidencia dispoñible é parcial e convén dicilo con claridade. Non coñecemos estudos específicos sobre a poboación galega en xeral —o traballo sobre Lugo, Ponferrada e Huelva cinguiuse a persoas maiores e xubiladas, de preto de 72 anos de media, presuntamente sen traballo remunerado—. Non coñecemos datos que midan directamente en Galicia os efectos en saúde que Giuntella e Mazzonna atoparon nos Estados Unidos; eses achados son doutro país, doutro sistema sanitario e doutras condicións sociais. Tampouco está claro, segundo recoñece a propia AASM, que pasaría a longo prazo cun horario de verán permanente, opción que en todo caso non é a que defende este medio. O que si mostran os datos dispoñibles é que existe un desfase medible entre reloxo solar e social nesta zona, que sociedades médicas de referencia piden acabar cos cambios estacionais, e que a discusión sobre cal debe ser o horario fixo —inverno, verán ou GMT— segue aberta e necesita datos sobre Galicia.

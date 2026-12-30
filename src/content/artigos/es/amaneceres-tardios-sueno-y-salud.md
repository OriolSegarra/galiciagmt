---
titulo: "Jet lag social y salud: los amaneceres tardíos de Galicia"
entradilla: "Hay indicios de que vivir con el reloj adelantado al sol desordena el ritmo del cuerpo y quita algo de sueño, pero en Galicia solo hay un estudio, pequeño y con jubilados."
data: 2026-09-27
actualizado: 2026-12-30
par: saude
orde: 3
seccion: saude
fontes:
  - titulo: "Bonmatí-Carrión et al. (2022), Biology"
    url: "https://www.mdpi.com/2079-7737/11/8/1130"
    dato: "Tendencia a mayor desincronización circadiana en el oeste de España (Lugo, Ponferrada, Huelva) que en Coimbra, aunque ambas poblaciones durmieron 7-8 horas"
  - titulo: "Giuntella & Mazzonna (2019), Journal of Health Economics"
    url: "https://pubmed.ncbi.nlm.nih.gov/31030116/"
    dato: "En EE. UU., una hora extra de luz por la tarde reduce el sueño 19 minutos de media"
  - titulo: "AASM (2020), posicionamiento oficial"
    url: "https://aasm.org/advocacy/position-statements/daylight-saving-time-an-american-academy-of-sleep-medicine-position-statement/"
    dato: "La academia estadounidense del sueño pide abolir los cambios estacionales a favor de un horario estándar fijo todo el año"
  - titulo: "Sociedad Española de Sueño, vía Salud a Diario (2018)"
    url: "https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/"
    dato: "La SES pide que el invierno permanente (GMT+1) sustituya a los cambios de hora"
  - titulo: "Roenneberg et al. (2012), Current Biology"
    url: "https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9"
    dato: "El «jet lag social» mide la discrepancia entre el reloj circadiano y el social, que lleva a una pérdida crónica de sueño; se asoció a mayor índice de masa corporal"
  - titulo: "timeanddate.com, Santiago de Compostela, enero de 2027"
    url: "https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027"
    dato: "Hora del amanecer de cada día; sumando los meses de 2027, 118 días después de las 8:30 y 33 después de las 9:00 (recuento nuestro)"
  - titulo: "Cálculo propio con el método NOAA (src/lib/sol.ts), coordenadas de Wikidata"
    url: "https://www.wikidata.org/wiki/Property:P625"
    dato: "Días de 2027 en que el sol sale después de las 8:30 y de las 9:00, con la hora oficial actual y con la de Portugal, en diez ciudades; coordenadas de src/data/cidades.ts consultadas en Wikidata el 28/09/2026"
---

## La respuesta corta

- **Qué es el jet lag social.** El equipo de Till Roenneberg usa este término para [la discrepancia entre el reloj circadiano y el social](https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9), que lleva a una pérdida crónica de sueño. Lo explicamos en [cómo funciona el reloj del cuerpo](/es/articulos/como-funciona-el-reloj-del-cuerpo/).
- **Qué está medido en el oeste peninsular.** En personas jubiladas de Lugo, Ponferrada y Huelva, el ritmo circadiano fue menos robusto que en Coimbra, con la hora de Portugal, aunque ambos grupos durmieron entre 7 y 8 horas ([Bonmatí-Carrión et al., 2022](https://www.mdpi.com/2079-7737/11/8/1130)).
- **Qué viene de fuera.** En Estados Unidos, una hora más de luz por la tarde se asocia a 19 minutos menos de sueño de media ([Giuntella y Mazzonna, 2019](https://pubmed.ncbi.nlm.nih.gov/31030116/)).
- **Qué no sabemos.** No conocemos estudios sobre la población gallega activa ni sobre niños y adolescentes. Nadie ha demostrado que el horario de Galicia cause enfermedades.

Cuando se habla de amaneceres tardíos en Galicia, suele mezclarse todo: el horario de verano, el huso horario y el sueño. Conviene separarlos. Vamos a lo que hay investigado sobre el desajuste entre el reloj solar (el que marca la posición del sol) y el reloj social (el que marca el horario oficial, con o sin cambio estacional), y sobre su relación con la salud. No todo lo que circula tiene el mismo respaldo, así que distinguimos lo que está medido de lo que sigue siendo hipótesis.

## Qué es el desajuste entre el reloj solar y el social

Cuando el horario oficial no coincide con el movimiento del sol, el cuerpo recibe señales de luz que no encajan con las horas del reloj: el amanecer y el anochecer llegan más tarde de lo que marcaría la posición geográfica real. El equipo de Roenneberg habla de ["jet lag social"](https://www.cell.com/current-biology/fulltext/S0960-9822(12)00325-9) para la discrepancia entre el reloj del cuerpo y los horarios de trabajo, escuela y comidas, porque se parece a cambiar de huso horario sin viajar; un horario oficial adelantado al sol es una de las cosas que pueden agrandarla. La cuestión que interesa aquí es si ese desfase tiene consecuencias medibles en el sueño y, a partir de ahí, en la salud.

## Cuántos días sale el sol después de las 8:30

La tabla cuenta los días de 2027 en que el sol sale después de las 8:30 y después de las 9:00, en diez ciudades ordenadas de oeste a este. La primera pareja de columnas es con la hora oficial actual; la segunda, con la de Portugal (una hora menos todo el año, con el mismo cambio de verano). Es un cálculo propio con el método NOAA de nuestra [herramienta de amaneceres](/es/herramientas/amanecer/) y las coordenadas de [Wikidata](https://www.wikidata.org/wiki/Property:P625).

| Ciudad | Después de las 8:30, hoy | Después de las 9:00, hoy | Después de las 8:30, hora de Portugal | Después de las 9:00, hora de Portugal |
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

En las ciudades gallegas, el sol sale después de las 8:30 en más de cien días al año; en Barcelona, Valencia o Palma, ninguno. Con la hora de Portugal, ninguna de las diez pasaría de las 8:30. Que el sol salga tarde no prueba por sí solo un daño para la salud: es el punto de partida de la pregunta que intentan responder los estudios de abajo. Para ver cómo afecta al horario escolar, mira [el colegio a oscuras](/es/articulos/el-colegio-a-oscuras/).

![Gráfico: para diez ciudades de oeste a este, los días de 2027 en los que el sol sale después de las 8:30 y después de las 9:00 con la hora oficial actual; las ciudades gallegas acumulan más de cien días entre octubre y febrero, Barcelona, Valencia y Palma ninguno](/img/amencer-tardio-cidades-es.svg)

El gráfico muestra cuándo caen esos días. En Santiago, del 1 de enero al 15 de febrero, del 1 al 30 de octubre y del 20 de noviembre al 31 de diciembre. El corte del 31 de octubre es el fin del horario de verano, que adelanta el amanecer una hora; menos de un mes después, el sol vuelve a salir después de las 8:30. En Madrid son 50 días: del 1 al 24 de enero, del 21 al 30 de octubre y del 16 al 31 de diciembre. Contamos desde las 8:31 y las 9:01. Para Santiago, los dos recuentos (118 y 33) coinciden con los que salen de sumar los días en [timeanddate](https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=1&year=2027); con el margen del cálculo (±1-2 minutos), en las otras ciudades cada fecha puede moverse un día.

## El estudio más cercano a Galicia: Lugo frente a Coimbra

El trabajo que mejor aporta datos de una zona comparable a la nuestra es el de Bonmatí-Carrión y equipo, publicado en 2022 en Biology. Compararon población de Lugo, Ponferrada y Huelva (España occidental) con la de Coimbra (Portugal), que usa la hora GMT/Europa-Lisboa. Es importante conocer quién participó: personas mayores y jubiladas, de unos 72 años de media, sin trabajo remunerado, lo que limita cuánto se puede extrapolar a población activa o a niños y adolescentes, cuyos horarios escolares y laborales introducen otras presiones.

El resultado principal no fue que una población durmiera menos que otra: ambas muestras durmieron dentro del rango recomendado para su edad, entre 7 y 8 horas. La diferencia apareció en otro plano, el de la robustez del ritmo circadiano —medida mediante indicadores como la estabilidad interdiaria y la amplitud relativa—, que fue mayor en Portugal, especialmente entre semana. En España occidental se detectó mayor desincronización. Además, una vez corregidos los horarios a GMT+0, las comidas tuvieron lugar más tarde en España que en Portugal.

Es un estudio pequeño (91 participantes en Lugo) y con una muestra muy específica en edad y situación laboral. No permite afirmar que el horario de verano o el huso horario causen enfermedad; sí muestra que, en una población real de la zona, los marcadores de ritmo circadiano divergen entre los dos lados de la frontera horaria, aunque la cantidad de sueño dormido fuera similar.

## Lo que dicen los datos de Estados Unidos

La evidencia más citada sobre luz vespertina y sueño viene de otro contexto: el trabajo de Giuntella y Mazzonna (2019), publicado en el Journal of Health Economics, que aprovecha las fronteras de huso horario dentro de Estados Unidos como experimento natural. Su hallazgo central: una hora extra de luz natural por la tarde reduce la duración del sueño en [19 minutos de media](https://pubmed.ncbi.nlm.nih.gov/31030116/) y aumenta la probabilidad de reportar sueño insuficiente. El estudio también encuentra asociaciones con obesidad, diabetes, enfermedades cardiovasculares y cáncer de mama, además de con los ingresos per cápita.

Hay que ser claros con el alcance: son datos de Estados Unidos, con un diseño basado en discontinuidad de fronteras de huso horario y fuentes como el CDC y el censo estadounidense. Las asociaciones con la salud son observacionales dentro de un diseño cuasiexperimental: no prueban causalidad directa y no se han replicado en población gallega o portuguesa. Sirven como indicio de que más luz vespertina se asocia a menos sueño en un contexto concreto, no como prueba definitiva aplicable a cualquier lugar.

## Las posiciones de las sociedades médicas y el caso español

[La Academia Americana de Medicina del Sueño (AASM)](https://aasm.org/advocacy/position-statements/daylight-saving-time-an-american-academy-of-sleep-medicine-position-statement/) publicó en 2020 una declaración de postura clara: pide abolir los cambios de hora estacionales a favor de un horario estándar fijo durante todo el año. Un matiz importante que la propia AASM reconoce: los efectos crónicos de mantener el horario de verano de forma permanente no están bien estudiados. Es decir, la academia defiende el horario estándar (equivalente al invierno), pero admite que faltan datos sobre qué pasaría si se fijara el horario de verano para siempre.

En el caso español, [la Sociedad Española de Sueño (SES)](https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/) se manifestó en 2018 a favor de que el último cambio de hora fuera definitivo y de mantener después, de forma permanente, el horario de invierno (GMT+1). Es importante no tergiversar esto: la SES no pide el huso GMT (el de Portugal y Canarias), pide GMT+1 permanente, que sigue siendo un huso adelantado respecto al solar en buena parte del territorio. Aun así, su argumento apunta en la misma dirección que la defensa del huso GMT: evitar que se fije el horario de verano todo el año, porque, según los estudios de la Universidad de Murcia que cita, con verano permanente en algunas ciudades españolas el amanecer no llegaría antes de las 9:30 en invierno, mientras que en verano el anochecer no se produciría hasta las 22:00.

## Qué no sabemos

La evidencia disponible es parcial y conviene decirlo con claridad. No conocemos estudios específicos sobre la población gallega en general —el trabajo sobre Lugo, Ponferrada y Huelva se ciñó a personas mayores y jubiladas, de unos 72 años de media, presuntamente sin trabajo remunerado—. No conocemos datos que midan directamente en Galicia los efectos en salud que Giuntella y Mazzonna encontraron en Estados Unidos; esos hallazgos son de otro país, otro sistema sanitario y otras condiciones sociales. Tampoco está claro, según reconoce la propia AASM, qué pasaría a largo plazo con un horario de verano permanente, opción que en todo caso no es la que defiende este medio. Lo que sí muestran los datos disponibles es que existe un desajuste medible entre reloj solar y social en esta zona, que sociedades médicas de referencia piden acabar con los cambios estacionales, y que la discusión sobre cuál debe ser el horario fijo —invierno, verano o GMT— sigue abierta y necesita datos sobre Galicia.

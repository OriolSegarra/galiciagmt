/**
 * Texto da folla de datos imprimible (1 páxina A4, gl/es).
 * Fonte única para scripts/folla.ts → public/descargas/folla-datos-{gl,es}.pdf.
 * Cada dato leva as súas fontes por clave (ver FONTES); o script numera as fontes
 * pola orde na que aparecen. As cifras de «cálculo propio» saen dos artigos
 * ligados (método NOAA, src/lib/sol.ts) e da guía de prensa.
 */

export const FONTES = {
  wiki: 'https://en.wikipedia.org/wiki/Santiago_de_Compostela',
  noaa: 'https://gml.noaa.gov/grad/solcalc/calcdetails.html',
  wikidata: 'https://www.wikidata.org/wiki/Property:P625',
  tadScq: 'https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026',
  tadLis: 'https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026',
  tadVigo: 'https://www.timeanddate.com/sun/spain/vigo?month=1&year=2027',
  orde1940: 'https://boe.es/gazeta/dias/1940/03/08/pdfs/BOE-1940-68.pdf',
  rd2002: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2002-4221',
  ce: 'https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229',
  consilium: 'https://www.consilium.europa.eu/es/policies/seasonal-time-changes/',
  colexioGl: 'https://galiciagmt.es/artigos/o-colexio-a-escuras/',
  colexioEs: 'https://galiciagmt.es/es/articulos/el-colegio-a-oscuras/',
  outubroGl: 'https://galiciagmt.es/artigos/cambio-de-hora-outubro-2026/',
  octubreEs: 'https://galiciagmt.es/es/articulos/cambio-de-hora-octubre-2026/',
  cis: 'https://www.eldebate.com/sociedad/20260420/657-espanoles-quiere-espana-acabe-cambio-horario-664-quedaria-verano_408848.html',
  ses: 'https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/',
} as const;
export type ClaveFonte = keyof typeof FONTES;

export interface Dato {
  t: string;
  f: ClaveFonte[];
}

export interface Folla {
  marca: string;
  titulo: string;
  pedimos: string;
  graficoTitulo: string;
  graficoNota: string;
  graficoFontes: ClaveFonte[];
  /** Etiqueta da fila extra: Santiago coa hora de Lisboa. */
  filaLisboa: string;
  datosTitulo: string;
  datos: Dato[];
  custosTitulo: string;
  custos: Dato[];
  fontesTitulo: string;
  titulosFontes: Record<ClaveFonte, string>;
  pe: string;
  pdfTitulo: string;
}

export const folla: Record<'gl' | 'es', Folla> = {
  gl: {
    marca: 'GALICIA GMT · FOLLA DE DATOS',
    titulo: 'A hora de Galicia, nunha páxina',
    pedimos:
      'Que se estude para Galicia a hora de Greenwich (zona Europe/Lisbon, como Portugal e Canarias) ou, como mínimo, que non se adiante o reloxo no verán e quede todo o ano en UTC+1.',
    graficoTitulo: 'Amencer o 21 de decembro de 2026, de leste a oeste',
    graficoNota: 'Hora oficial actual. Cálculo propio coas ecuacións solares da NOAA e coordenadas de Wikidata.',
    graficoFontes: ['noaa', 'wikidata'],
    filaLisboa: 'Santiago coa hora de Lisboa',
    datosTitulo: 'Datos',
    datos: [
      {
        t: 'Santiago está a 8,53° oeste. A 4 minutos por grao, o mediodía solar chega uns 34 minutos despois ca en Greenwich (cálculo propio).',
        f: ['wikidata'],
      },
      {
        t: 'O 21/12/2026 o sol sae en Santiago ás 9:01 e en Lisboa ás 7:50. Coa hora de Lisboa, Santiago amencería ás 8:01 (cálculo propio).',
        f: ['tadScq', 'tadLis'],
      },
      {
        t: 'A Península ten a hora de Europa central desde que unha orde de 7 de marzo de 1940 adiantou o reloxo. Canarias xa ten unha hora menos: o Real Decreto 236/2002 fala de dúas horas oficiais.',
        f: ['orde1940', 'rd2002'],
      },
      {
        t: 'No curso 2026-27 (204 días de luns a venres), cunha entrada ás 8:00 o sol sae despois da entrada 137 días en Santiago co horario actual e 20 coa hora de Lisboa (cálculo propio).',
        f: ['colexioGl'],
      },
      {
        t: 'Co verán permanente (UTC+2), o sol sairía en Santiago despois das 10:00 durante 29 días do ano, como moi tarde ás 10:05 (cálculo propio).',
        f: ['outubroGl'],
      },
      {
        t: 'A hora oficial é competencia exclusiva do Estado (art. 149.1.12.ª da Constitución). Na UE, a proposta de 2018 para acabar co cambio estacional segue sen decisión do Consello.',
        f: ['ce', 'consilium'],
      },
    ],
    custosTitulo: 'O que custa e o que non sabemos',
    custos: [
      {
        t: 'Coa hora de Lisboa, o sol poríase unha hora antes: en Vigo, o 15/1/2027, ás 17:27 en vez de ás 18:27.',
        f: ['tadVigo'],
      },
      {
        t: 'Segundo o CIS (abril de 2026), o 65,7 % quere acabar co cambio de hora, o 66,4 % prefire o horario de verán e o 22 % o de inverno. Segundo o publicado, non se preguntou pola hora de Greenwich.',
        f: ['cis'],
      },
      {
        t: 'Unha Galicia con hora propia crearía unha fronteira horaria co resto de España. Non atopamos ningunha cifra do seu custo. A Sociedade Española de Sono aconsellou en 2018 o horario de inverno fixo (UTC+1).',
        f: ['ses'],
      },
    ],
    fontesTitulo: 'Fontes',
    titulosFontes: {
      wiki: 'Wikipedia, Santiago de Compostela (coordenadas)',
      noaa: 'NOAA, ecuacións solares',
      wikidata: 'Wikidata, propiedade P625 (coordenadas)',
      tadScq: 'timeanddate.com, Santiago, decembro de 2026',
      tadLis: 'timeanddate.com, Lisboa, decembro de 2026',
      tadVigo: 'timeanddate.com, Vigo, xaneiro de 2027',
      orde1940: 'Orde de 7 de marzo de 1940 (BOE n.º 68)',
      rd2002: 'Real Decreto 236/2002 (BOE)',
      ce: 'Constitución Española, art. 149 (BOE)',
      consilium: 'Consello da UE, cambio de hora estacional',
      colexioGl: 'Galicia GMT, «O colexio a escuras» (método)',
      colexioEs: 'Galicia GMT, «El colegio a oscuras» (método)',
      outubroGl: 'Galicia GMT, «Cambio de hora en Galicia» (método)',
      octubreEs: 'Galicia GMT, «Cambio de hora en Galicia» (método)',
      cis: 'El Debate (20/4/2026), barómetro do CIS',
      ses: 'Salud a Diario (2018), Sociedade Española de Sono',
    },
    pe: 'galiciagmt.es · CC BY-SA 4.0 · decembro de 2026. Non falamos en nome de ningunha institución, partido nin persoa.',
    pdfTitulo: 'A hora de Galicia, nunha páxina (folla de datos)',
  },
  es: {
    marca: 'GALICIA GMT · HOJA DE DATOS',
    titulo: 'La hora de Galicia, en una página',
    pedimos:
      'Que se estudie para Galicia la hora de Greenwich (zona Europe/Lisbon, como Portugal y Canarias) o, como mínimo, que no se adelante el reloj en verano y quede todo el año en UTC+1.',
    graficoTitulo: 'Amanecer el 21 de diciembre de 2026, de este a oeste',
    graficoNota: 'Hora oficial actual. Cálculo propio con las ecuaciones solares de la NOAA y coordenadas de Wikidata.',
    graficoFontes: ['noaa', 'wikidata'],
    filaLisboa: 'Santiago con la hora de Lisboa',
    datosTitulo: 'Datos',
    datos: [
      {
        t: 'Santiago está a 8,53° oeste. A 4 minutos por grado, el mediodía solar llega unos 34 minutos después que en Greenwich (cálculo propio).',
        f: ['wikidata'],
      },
      {
        t: 'El 21/12/2026 el sol sale en Santiago a las 9:01 y en Lisboa a las 7:50. Con la hora de Lisboa, Santiago amanecería a las 8:01 (cálculo propio).',
        f: ['tadScq', 'tadLis'],
      },
      {
        t: 'La Península tiene la hora de Europa central desde que una orden del 7 de marzo de 1940 adelantó el reloj. Canarias ya tiene una hora menos: el Real Decreto 236/2002 habla de «dos horas oficiales».',
        f: ['orde1940', 'rd2002'],
      },
      {
        t: 'En el curso 2026-27 (204 días de lunes a viernes), con entrada a las 8:00 el sol sale después de la entrada 137 días en Santiago con el horario actual y 20 con la hora de Lisboa (cálculo propio).',
        f: ['colexioEs'],
      },
      {
        t: 'Con el verano permanente (UTC+2), el sol saldría en Santiago después de las 10:00 durante 29 días del año, como muy tarde a las 10:05 (cálculo propio).',
        f: ['octubreEs'],
      },
      {
        t: 'La hora oficial es competencia exclusiva del Estado (art. 149.1.12.ª de la Constitución). En la UE, la propuesta de 2018 para acabar con el cambio estacional sigue sin decisión del Consejo.',
        f: ['ce', 'consilium'],
      },
    ],
    custosTitulo: 'Lo que cuesta y lo que no sabemos',
    custos: [
      {
        t: 'Con la hora de Lisboa, el sol se pondría una hora antes: en Vigo, el 15/1/2027, a las 17:27 en vez de a las 18:27.',
        f: ['tadVigo'],
      },
      {
        t: 'Según el CIS (abril de 2026), el 65,7 % quiere acabar con el cambio de hora, el 66,4 % prefiere el horario de verano y el 22 % el de invierno. Según lo publicado, no se preguntó por la hora de Greenwich.',
        f: ['cis'],
      },
      {
        t: 'Una Galicia con hora propia crearía una frontera horaria con el resto de España. No hemos encontrado ninguna cifra de su coste. La Sociedad Española de Sueño aconsejó en 2018 el horario de invierno fijo (UTC+1).',
        f: ['ses'],
      },
    ],
    fontesTitulo: 'Fuentes',
    titulosFontes: {
      wiki: 'Wikipedia, Santiago de Compostela (coordenadas)',
      noaa: 'NOAA, ecuaciones solares',
      wikidata: 'Wikidata, propiedad P625 (coordenadas)',
      tadScq: 'timeanddate.com, Santiago, diciembre de 2026',
      tadLis: 'timeanddate.com, Lisboa, diciembre de 2026',
      tadVigo: 'timeanddate.com, Vigo, enero de 2027',
      orde1940: 'Orden de 7 de marzo de 1940 (BOE n.º 68)',
      rd2002: 'Real Decreto 236/2002 (BOE)',
      ce: 'Constitución Española, art. 149 (BOE)',
      consilium: 'Consejo de la UE, cambio de hora estacional',
      colexioGl: 'Galicia GMT, «O colexio a escuras» (método)',
      colexioEs: 'Galicia GMT, «El colegio a oscuras» (método)',
      outubroGl: 'Galicia GMT, «Cambio de hora en Galicia» (método)',
      octubreEs: 'Galicia GMT, «Cambio de hora en Galicia» (método)',
      cis: 'El Debate (20/4/2026), barómetro del CIS',
      ses: 'Salud a Diario (2018), Sociedad Española de Sueño',
    },
    pe: 'galiciagmt.es · CC BY-SA 4.0 · diciembre de 2026. No hablamos en nombre de ninguna institución, partido ni persona.',
    pdfTitulo: 'La hora de Galicia, en una página (hoja de datos)',
  },
};

/** Cidades do gráfico, de leste a oeste (nomes como en src/data/cidades.ts). */
export const CIDADES_GRAFICO = ['Girona', 'Barcelona', 'Valencia', 'Madrid', 'Oviedo', 'Sevilla', 'A Coruña', 'Santiago', 'Vigo'];

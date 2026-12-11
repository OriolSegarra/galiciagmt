/**
 * Texto da moción modelo (gl/es). Fonte única para /mocion/, /es/mocion/
 * e para os arquivos descargables (scripts/mocion.ts → public/descargas/).
 * Cada parágrafo é unha lista de anacos: texto simple ou { t, href } (ligazón á fonte).
 */
export type Anaco = string | { t: string; href: string };
export type Paragrafo = Anaco[];

export interface Mocion {
  titulo: string;
  exposicion: string;
  motivos: Paragrafo[];
  acordosTitulo: string;
  acordos: string[];
  fontesTitulo: string;
  nota: string;
  /** Título de cada fonte (por URL) para a lista de fontes dos descargables. */
  titulosFontes: Record<string, string>;
}

const UPM = 'https://oa.upm.es/45296/1/CCG_2017_Es-nuestro-huso-horario-un-problema.pdf';
const CE = 'https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229';
const RD1992 = 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-1992-26093';
const RD2002 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2002-4221';
const ORDE1940 = 'https://boe.es/gazeta/dias/1940/03/08/pdfs/BOE-1940-68.pdf';
const TAD_SCQ_DEC = 'https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=12&year=2026';
const TAD_LIS_DEC = 'https://www.timeanddate.com/sun/portugal/lisbon?month=12&year=2026';
const TAD_SCQ_XUN = 'https://www.timeanddate.com/sun/spain/santiago-de-compostela?month=6&year=2026';
const MDPI = 'https://www.mdpi.com/2079-7737/11/8/1130';
const SES = 'https://www.saludadiario.es/profesionales/la-sociedad-espanola-de-sueno-aconseja-suprimir-los-cambios-horarios/';
const AASM = 'https://aasm.org/advocacy/position-statements/daylight-saving-time-an-american-academy-of-sleep-medicine-position-statement/';
const UPI = 'https://www.upi.com/Archives/1996/02/16/Portugal-turns-back-the-clock/1455824446800/';

export const mocion: Record<'gl' | 'es', Mocion> = {
  gl: {
    titulo: 'MOCIÓN PARA SOLICITAR O ESTUDO DA HORA OFICIAL EN GALICIA',
    exposicion: 'Exposición de motivos',
    motivos: [
      [
        'A hora oficial en España é competencia exclusiva do Estado, segundo o ',
        { t: 'artigo 149.1.12.ª da Constitución', href: CE },
        '. A base da hora legal é o tempo universal coordinado, segundo o ',
        { t: 'Real Decreto 1308/1992', href: RD1992 },
        ', e o ',
        { t: 'Real Decreto 236/2002', href: RD2002 },
        ' recoñece dúas horas oficiais en España: a da Península e Baleares, e a de Canarias.',
      ],
      [
        'Segundo un ',
        { t: 'documento da Universidade Politécnica de Madrid', href: UPM },
        ', a España, agás Canarias e parte do oeste de Galicia, correspóndelle polo seu meridiano o fuso GMT+0, e o oeste de Galicia queda no fuso 23, o mesmo ca Canarias, que o recibiu por decreto de 1922. Con todo, a Península vive coa hora centroeuropea desde que unha ',
        { t: 'orde da Presidencia do Goberno de 7 de marzo de 1940', href: ORDE1940 },
        ' adiantou o reloxo.',
      ],
      [
        'A consecuencia é medible. O 21 de decembro de 2026, o sol sae en ',
        { t: 'Santiago de Compostela ás 9:01', href: TAD_SCQ_DEC },
        ' e en ',
        { t: 'Lisboa ás 7:50', href: TAD_LIS_DEC },
        '. O 21 de xuño, o ',
        { t: 'sol ponse en Santiago ás 22:16', href: TAD_SCQ_XUN },
        '.',
      ],
      [
        'Na investigación sobre o sono hai evidencia parcial, non concluínte. Un ',
        { t: 'estudo de 2022', href: MDPI },
        ' comparou persoas xubiladas de Lugo, Ponferrada e Huelva con outras de Coimbra (Portugal, hora de Greenwich) e observou que a desincronización do ritmo circadiano tendía a ser maior no grupo español. É unha tendencia en persoas maiores, non unha proba de dano. A ',
        { t: 'Sociedade Española de Sono aconsellou en 2018', href: SES },
        ' suprimir os cambios estacionais e manter de forma permanente o horario de inverno, e a ',
        { t: 'Academia Estadounidense de Medicina do Sono', href: AASM },
        ' defende tamén para os Estados Unidos un horario estándar fixo todo o ano.',
      ],
      [
        'Unha hora distinta á do resto do Estado non é descoñecida: Canarias ten unha hora menos ca a Península (segundo o ',
        { t: 'documento da UPM', href: UPM },
        ', o seu fuso recibiuno por decreto de 1922), e Portugal ',
        { t: 'volveu en 1996', href: UPI },
        ' á hora de Greenwich tras catro anos coa hora centroeuropea.',
      ],
      [
        'Recoñécese que o desfase non é igual en toda España e que un cambio de fuso pode producir efectos distintos noutras zonas, como recolle o citado documento da UPM.',
      ],
    ],
    acordosTitulo: 'Acordos',
    acordos: [
      'Solicitar ao Goberno de España que encargue un estudo técnico e independente sobre o impacto da hora oficial en Galicia, con datos de luz solar, sono, saúde, educación, economía e mobilidade.',
      'Solicitar que dito estudo valore como mínimo estas opcións: (a) adoptar en Galicia a hora de Greenwich (zona Europe/Lisbon, coma Portugal e Canarias); (b) manter todo o ano o horario de inverno actual (UTC+1), sen adiantar o reloxo en primavera; (c) manter a situación actual.',
      'Solicitar que se escoite o sector educativo, sanitario, económico e transfronteirizo, e que os resultados se fagan públicos.',
      'Dar traslado do acordo ao Goberno de España, ao Parlamento de Galicia e á Xunta de Galicia, e comunicalo á Federación Galega de Municipios e Provincias.',
    ],
    fontesTitulo: 'Fontes',
    nota: 'Texto modelo de galiciagmt.es/mocion/ (CC BY-SA 4.0). Adáptao ao teu concello antes de presentalo.',
    titulosFontes: {
      [CE]: 'Constitución Española, art. 149.1.12.ª (BOE)',
      [RD1992]: 'Real Decreto 1308/1992, hora legal (BOE)',
      [RD2002]: 'Real Decreto 236/2002, hora de verán (BOE)',
      [UPM]: 'Universidade Politécnica de Madrid (2017), «¿Es nuestro huso horario un problema?»',
      [ORDE1940]: 'Orde da Presidencia do Goberno de 7 de marzo de 1940 (BOE n.º 68, 8/3/1940)',
      [TAD_SCQ_DEC]: 'timeanddate.com, Santiago de Compostela, decembro de 2026',
      [TAD_LIS_DEC]: 'timeanddate.com, Lisboa, decembro de 2026',
      [TAD_SCQ_XUN]: 'timeanddate.com, Santiago de Compostela, xuño de 2026',
      [MDPI]: 'Bonmatí-Carrión et al. (2022), Biology 11(8):1130',
      [SES]: 'Sociedade Española de Sono, vía Salud a Diario (27/10/2018)',
      [AASM]: 'American Academy of Sleep Medicine (2020), declaración sobre o horario de verán',
      [UPI]: 'UPI (16/2/1996), «Portugal turns back the clock»',
    },
  },
  es: {
    titulo: 'MOCIÓN PARA SOLICITAR EL ESTUDIO DE LA HORA OFICIAL EN GALICIA',
    exposicion: 'Exposición de motivos',
    motivos: [
      [
        'La hora oficial en España es competencia exclusiva del Estado, según el ',
        { t: 'artículo 149.1.12.ª de la Constitución', href: CE },
        '. La base de la hora legal es el tiempo universal coordinado, según el ',
        { t: 'Real Decreto 1308/1992', href: RD1992 },
        ', y el ',
        { t: 'Real Decreto 236/2002', href: RD2002 },
        ' reconoce dos horas oficiales en España: la de la Península y Baleares, y la de Canarias.',
      ],
      [
        'Según un ',
        { t: 'documento de la Universidad Politécnica de Madrid', href: UPM },
        ', a España, salvo Canarias y parte del oeste de Galicia, le corresponde por su meridiano el huso GMT+0, y el oeste de Galicia queda en el huso 23, el mismo que Canarias, que lo recibió por decreto de 1922. Sin embargo, la Península vive con la hora centroeuropea desde que una ',
        { t: 'orden de la Presidencia del Gobierno de 7 de marzo de 1940', href: ORDE1940 },
        ' adelantó el reloj.',
      ],
      [
        'La consecuencia es medible. El 21 de diciembre de 2026, el sol sale en ',
        { t: 'Santiago de Compostela a las 9:01', href: TAD_SCQ_DEC },
        ' y en ',
        { t: 'Lisboa a las 7:50', href: TAD_LIS_DEC },
        '. El 21 de junio, el ',
        { t: 'sol se pone en Santiago a las 22:16', href: TAD_SCQ_XUN },
        '.',
      ],
      [
        'En la investigación sobre el sueño hay evidencia parcial, no concluyente. Un ',
        { t: 'estudio de 2022', href: MDPI },
        ' comparó a personas jubiladas de Lugo, Ponferrada y Huelva con otras de Coimbra (Portugal, hora de Greenwich) y observó que la desincronización del ritmo circadiano tendía a ser mayor en el grupo español. Es una tendencia en personas mayores, no una prueba de daño. La ',
        { t: 'Sociedad Española de Sueño aconsejó en 2018', href: SES },
        ' suprimir los cambios estacionales y mantener de forma permanente el horario de invierno, y la ',
        { t: 'Academia Estadounidense de Medicina del Sueño', href: AASM },
        ' defiende también para Estados Unidos un horario estándar fijo todo el año.',
      ],
      [
        'Una hora distinta a la del resto del Estado no es desconocida: Canarias tiene una hora menos que la Península (según el ',
        { t: 'documento de la UPM', href: UPM },
        ', su huso lo recibió por decreto de 1922), y Portugal ',
        { t: 'volvió en 1996', href: UPI },
        ' a la hora de Greenwich tras cuatro años con la hora centroeuropea.',
      ],
      [
        'Se reconoce que el desfase no es igual en toda España y que un cambio de huso puede producir efectos distintos en otras zonas, como recoge el citado documento de la UPM.',
      ],
    ],
    acordosTitulo: 'Acuerdos',
    acordos: [
      'Solicitar al Gobierno de España que encargue un estudio técnico e independiente sobre el impacto de la hora oficial en Galicia, con datos de luz solar, sueño, salud, educación, economía y movilidad.',
      'Solicitar que dicho estudio valore como mínimo estas opciones: (a) adoptar en Galicia la hora de Greenwich (zona Europe/Lisbon, como Portugal y Canarias); (b) mantener todo el año el horario de invierno actual (UTC+1), sin adelantar el reloj en primavera; (c) mantener la situación actual.',
      'Solicitar que se escuche a los sectores educativo, sanitario, económico y transfronterizo, y que los resultados se hagan públicos.',
      'Dar traslado del acuerdo al Gobierno de España, al Parlamento de Galicia y a la Xunta de Galicia, y comunicarlo a la Federación Gallega de Municipios y Provincias.',
    ],
    fontesTitulo: 'Fuentes',
    nota: 'Texto modelo de galiciagmt.es/es/mocion/ (CC BY-SA 4.0). Adáptalo a tu ayuntamiento antes de presentarlo.',
    titulosFontes: {
      [CE]: 'Constitución Española, art. 149.1.12.ª (BOE)',
      [RD1992]: 'Real Decreto 1308/1992, hora legal (BOE)',
      [RD2002]: 'Real Decreto 236/2002, hora de verano (BOE)',
      [UPM]: 'Universidad Politécnica de Madrid (2017), «¿Es nuestro huso horario un problema?»',
      [ORDE1940]: 'Orden de la Presidencia del Gobierno de 7 de marzo de 1940 (BOE n.º 68, 8/3/1940)',
      [TAD_SCQ_DEC]: 'timeanddate.com, Santiago de Compostela, diciembre de 2026',
      [TAD_LIS_DEC]: 'timeanddate.com, Lisboa, diciembre de 2026',
      [TAD_SCQ_XUN]: 'timeanddate.com, Santiago de Compostela, junio de 2026',
      [MDPI]: 'Bonmatí-Carrión et al. (2022), Biology 11(8):1130',
      [SES]: 'Sociedad Española de Sueño, vía Salud a Diario (27/10/2018)',
      [AASM]: 'American Academy of Sleep Medicine (2020), declaración sobre el horario de verano',
      [UPI]: 'UPI (16/2/1996), «Portugal turns back the clock»',
    },
  },
};

/** Lista de fontes únicas (texto da ligazón + URL), na orde de aparición. */
export function fontesDe(m: Mocion): { t: string; href: string }[] {
  const vistas = new Map<string, string>();
  for (const p of m.motivos) for (const a of p) if (typeof a !== 'string' && !vistas.has(a.href)) vistas.set(a.href, a.t);
  return [...vistas].map(([href, t]) => ({ t: m.titulosFontes[href] ?? t, href }));
}

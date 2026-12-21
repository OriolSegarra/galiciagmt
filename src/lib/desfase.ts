/**
 * Test «Canto che afecta o desfase horario?».
 * Jet lag social segundo Wittmann et al. (2006): |MSF − MSW|, onde MSW e MSF son o punto medio
 * do sono nos días de traballo e nos días libres (sen a corrección MSFsc).
 * Mediodía solar = punto medio entre amencer e solpor de src/lib/sol.ts (NOAA, cénit 90,833°).
 * Compartido polo render en build e polo script do navegador, para que dean o mesmo.
 * Todo se calcula no navegador; non se garda nin se envía nada.
 */
import { amencer, solpor, type Escenario } from './sol';
import { ANO_LUZ, htmlGrafico, htmlTaboa, type ResultadoLuz } from './luz';

type L = 'gl' | 'es';

const DIA = 1440;
const norm = (m: number) => ((m % DIA) + DIA) % DIA;

/** "3:30" para minutos desde a medianoite (admite valores fóra de 0..1439). */
export const reloxo = (min: number) => {
  const m = norm(Math.round(min));
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};

/** "1 h 30 min", "45 min", "2 h". */
export const duracion = (min: number) => {
  const m = Math.round(Math.abs(min));
  const h = Math.floor(m / 60);
  const r = m % 60;
  // Espazos non separables, para que «1 h 30 min» non se parta entre liñas.
  if (h === 0) return `${r}\u00a0min`;
  return r === 0 ? `${h}\u00a0h` : `${h}\u00a0h\u00a0${r}\u00a0min`;
};

export interface Sono {
  deita: number;
  esperta: number;
  /** Duración en minutos (cruza a medianoite se fai falta). */
  dur: number;
  /** Punto medio en minutos desde a medianoite (0..1439). */
  medio: number;
}

export function sono(deita: number, esperta: number): Sono {
  const dur = norm(esperta - deita);
  // Redondeado ao minuto, para que a diferenza coincida coas horas que se amosan.
  return { deita, esperta, dur, medio: norm(Math.round(deita + dur / 2)) };
}

/** MSF − MSW con signo, no intervalo (−720, 720]: positivo = os días libres durmes máis tarde. */
export function difMedio(msw: number, msf: number): number {
  const d = norm(msf - msw);
  return d > 720 ? d - DIA : d;
}

export interface ResultadoDesfase {
  traballo: Sono;
  libre: Sono;
  /** MSF − MSW con signo, en minutos. */
  dif: number;
  /** Jet lag social: |MSF − MSW|, en minutos. */
  jetlag: number;
}

export function calcularDesfase(dt: number, et: number, dl: number, el: number): ResultadoDesfase {
  const traballo = sono(dt, et);
  const libre = sono(dl, el);
  const dif = difMedio(traballo.medio, libre.medio);
  return { traballo, libre, dif, jetlag: Math.abs(dif) };
}

/* ---------- Bloque B: o reloxo fronte ao sol ---------- */

export interface FilaSol {
  /** Mes (0 = xaneiro, 6 = xullo); día 15. */
  mes: number;
  /** Mediodía solar en hora oficial, en minutos. */
  actual: number;
  portugal: number;
  /** O teu MSF en hora solar (coa hora actual): MSF − (mediodía solar − 12:00). */
  msfSolar: number;
}

const medioDia = (d: Date, lat: number, lon: number, esc: Escenario) => (amencer(d, lat, lon, esc) + solpor(d, lat, lon, esc)) / 2;

export const MESES_SOL = [0, 6];

export function calcularSol(lat: number, lon: number, msf: number, ano = ANO_LUZ): FilaSol[] {
  return MESES_SOL.map((mes) => {
    const d = new Date(Date.UTC(ano, mes, 15, 12));
    const actual = medioDia(d, lat, lon, 'actual');
    const portugal = medioDia(d, lat, lon, 'portugal');
    return { mes, actual, portugal, msfSolar: msf - (actual - 720) };
  });
}

/* ---------- Bloque C: escenarios que se amosan ---------- */

export const ESC_C = ['actual', 'portugal', 'senVeran'] as const;
export const filtrarLuz = (res: ResultadoLuz[]) => res.filter((r) => (ESC_C as readonly string[]).includes(r.esc));

/* ---------- Textos e HTML compartidos ---------- */

export const TEXTOS_DESFASE = {
  gl: {
    traballo: 'Días de traballo ou clase',
    libre: 'Días libres',
    medio: 'punto medio',
    jetlag: (j: number) => (j === 0 ? 'Sen jet lag social' : duracion(j)),
    sentido: (d: number) =>
      d === 0
        ? 'O punto medio do teu sono é o mesmo nos días de traballo e nos libres.'
        : d > 0
          ? `Nos días libres, o punto medio do teu sono vai ${duracion(d)} máis tarde ca nos días de traballo.`
          : `Nos días libres, o punto medio do teu sono vai ${duracion(d)} máis cedo ca nos días de traballo.`,
    grupo: (j: number) =>
      j >= 120
        ? 'Estás en 2 h ou máis. Na base de datos de Roenneberg, un terzo declara 2 h ou máis.'
        : j >= 60
          ? 'Estás entre 1 h e 2 h. Na base de datos de Roenneberg, o 69 % declara 1 h ou máis, e un terzo 2 h ou máis.'
          : 'Estás por baixo de 1 h: na base de datos de Roenneberg, o 69 % declara 1 h ou máis.',
    aria: (t: string, l: string, j: string) =>
      `Sono nos días de traballo, ${t}, e nos días libres, ${l}, nunha escala das 18:00 ás 14:00 do día seguinte. Distancia entre os puntos medios: ${j}.`,
    tramo: (s: Sono) => `${reloxo(s.deita)}–${reloxo(s.esperta)}, ${duracion(s.dur)} · punto medio ${reloxo(s.medio)}`,
    mes: ['15 de xaneiro', '15 de xullo'],
    cols: ['Día', 'Mediodía solar coa hora actual', 'Mediodía solar coa hora de Portugal', 'O teu punto medio dos días libres, en hora solar'],
    resumoB: (c: string, f: FilaSol[], msf: number) =>
      `En ${c}, o sol está no punto máis alto ás ${reloxo(f[0].actual)} o 15 de xaneiro e ás ${reloxo(f[1].actual)} o 15 de xullo. ` +
      `O teu punto medio dos días libres (${reloxo(msf)} no reloxo) corresponde ás ${reloxo(f[0].msfSolar)} de hora solar en xaneiro e ás ${reloxo(f[1].msfSolar)} en xullo.`,
    resumoC: (s: string, f: string, r: ResultadoLuz[]) =>
      `Saíndo ás ${s}, sairías antes do amencer ${r[0].escuro} días ao ano coa hora actual, ${r[1].escuro} coa de Portugal e ${r[2].escuro} con inverno todo o ano. ` +
      `Ao rematar ás ${f}, terías sol ${r[0].luz} días coa hora actual, ${r[1].luz} coa de Portugal e ${r[2].luz} con inverno todo o ano.`,
  },
  es: {
    traballo: 'Días de trabajo o clase',
    libre: 'Días libres',
    medio: 'punto medio',
    jetlag: (j: number) => (j === 0 ? 'Sin jet lag social' : duracion(j)),
    sentido: (d: number) =>
      d === 0
        ? 'El punto medio de tu sueño es el mismo en los días de trabajo y en los libres.'
        : d > 0
          ? `En los días libres, el punto medio de tu sueño va ${duracion(d)} más tarde que en los días de trabajo.`
          : `En los días libres, el punto medio de tu sueño va ${duracion(d)} más temprano que en los días de trabajo.`,
    grupo: (j: number) =>
      j >= 120
        ? 'Estás en 2 h o más. En la base de datos de Roenneberg, un tercio declara 2 h o más.'
        : j >= 60
          ? 'Estás entre 1 h y 2 h. En la base de datos de Roenneberg, el 69 % declara 1 h o más, y un tercio 2 h o más.'
          : 'Estás por debajo de 1 h: en la base de datos de Roenneberg, el 69 % declara 1 h o más.',
    aria: (t: string, l: string, j: string) =>
      `Sueño en los días de trabajo, ${t}, y en los días libres, ${l}, en una escala de las 18:00 a las 14:00 del día siguiente. Distancia entre los puntos medios: ${j}.`,
    tramo: (s: Sono) => `${reloxo(s.deita)}–${reloxo(s.esperta)}, ${duracion(s.dur)} · punto medio ${reloxo(s.medio)}`,
    mes: ['15 de enero', '15 de julio'],
    cols: ['Día', 'Mediodía solar con la hora actual', 'Mediodía solar con la hora de Portugal', 'Tu punto medio de los días libres, en hora solar'],
    resumoB: (c: string, f: FilaSol[], msf: number) =>
      `En ${c}, el sol está en su punto más alto a las ${reloxo(f[0].actual)} el 15 de enero y a las ${reloxo(f[1].actual)} el 15 de julio. ` +
      `Tu punto medio de los días libres (${reloxo(msf)} en el reloj) corresponde a las ${reloxo(f[0].msfSolar)} de hora solar en enero y a las ${reloxo(f[1].msfSolar)} en julio.`,
    resumoC: (s: string, f: string, r: ResultadoLuz[]) =>
      `Saliendo a las ${s}, saldrías antes del amanecer ${r[0].escuro} días al año con la hora actual, ${r[1].escuro} con la de Portugal y ${r[2].escuro} con invierno todo el año. ` +
      `Al terminar a las ${f}, tendrías sol ${r[0].luz} días con la hora actual, ${r[1].luz} con la de Portugal y ${r[2].luz} con invierno todo el año.`,
  },
};

/** Escala do gráfico A: das 18:00 (x = 0) ás 14:00 do día seguinte (x = 1200). */
export const ESCALA_INI = 1080;
export const ESCALA_LON = 1200;
const xEscala = (min: number) => Math.min(ESCALA_LON, Math.max(0, norm(min - ESCALA_INI)));

const escAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Dúas barras de sono (traballo en tinta, libres en azul) con marcas no punto medio e a distancia entre elas. */
export function svgSono(lang: L, r: ResultadoDesfase): string {
  const t = TEXTOS_DESFASE[lang];
  const aria = t.aria(t.tramo(r.traballo), t.tramo(r.libre), t.jetlag(r.jetlag));
  const H = 74;
  const filas: [Sono, number, string][] = [
    [r.traballo, 4, '#111417'],
    [r.libre, 46, '#0d3b66'],
  ];
  let s = `<svg viewBox="0 0 ${ESCALA_LON} ${H}" preserveAspectRatio="none" role="img" aria-label="${escAttr(aria)}" focusable="false" width="100%" height="${H}">`;
  s += `<title>${escAttr(aria)}</title>`;
  for (const [so, y, cor] of filas) {
    s += `<rect x="0" y="${y}" width="${ESCALA_LON}" height="24" fill="#e9e4d8"/>`;
    const x0 = xEscala(so.deita);
    const x1 = x0 + Math.min(so.dur, ESCALA_LON - x0);
    s += `<rect x="${x0}" y="${y}" width="${Math.max(0, x1 - x0)}" height="24" fill="${cor}"/>`;
  }
  for (let x = 120; x < ESCALA_LON; x += 120)
    s += `<line x1="${x}" x2="${x}" y1="0" y2="${H}" stroke="#f3f0e8" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  const xt = xEscala(r.traballo.medio);
  const xl = xEscala(r.libre.medio);
  s += `<line x1="${xt}" x2="${xt}" y1="0" y2="37" stroke="#e8a33d" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
  s += `<line x1="${xl}" x2="${xl}" y1="37" y2="${H}" stroke="#e8a33d" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
  s += `<line x1="${Math.min(xt, xl)}" x2="${Math.max(xt, xl)}" y1="37" y2="37" stroke="#e8a33d" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
  return s + '</svg>';
}

/** Etiquetas de hora da escala (cada 2 h), en porcentaxe do ancho. */
export const ETIQUETAS_ESCALA = Array.from({ length: 11 }, (_, i) => ({
  pct: (i * 120 * 100) / ESCALA_LON,
  txt: reloxo(ESCALA_INI + i * 120),
}));

export function htmlSono(lang: L, r: ResultadoDesfase): string {
  const t = TEXTOS_DESFASE[lang];
  return (
    `<p class="sfila"><b>${t.traballo}</b> <span>${t.tramo(r.traballo)}</span></p>` +
    `<p class="sfila l"><b>${t.libre}</b> <span>${t.tramo(r.libre)}</span></p>` +
    svgSono(lang, r)
  );
}

export function htmlTaboaSol(lang: L, f: FilaSol[]): string {
  const t = TEXTOS_DESFASE[lang];
  let h = `<thead><tr>${t.cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>`;
  f.forEach((x, i) => {
    h +=
      `<tr><th scope="row">${t.mes[i]}</th>` +
      `<td class="n">${reloxo(x.actual)}</td><td class="n">${reloxo(x.portugal)}</td><td class="n">${reloxo(x.msfSolar)}</td></tr>`;
  });
  return h + '</tbody>';
}

/** Todo o HTML dinámico dos resultados, nun só obxecto para o build e o navegador. */
export function resultados(
  lang: L,
  cidade: string,
  d: ResultadoDesfase,
  sol: FilaSol[],
  luz: ResultadoLuz[],
  saida: number,
  fin: number,
) {
  const t = TEXTOS_DESFASE[lang];
  const l3 = filtrarLuz(luz);
  return {
    jetlag: t.jetlag(d.jetlag),
    sentido: t.sentido(d.dif),
    grupo: t.grupo(d.jetlag),
    sono: htmlSono(lang, d),
    resumoB: t.resumoB(cidade, sol, d.libre.medio),
    taboaSol: htmlTaboaSol(lang, sol),
    resumoC: t.resumoC(reloxo(saida), reloxo(fin), l3),
    graficoC: htmlGrafico(lang, cidade, l3, saida, fin),
    taboaC: htmlTaboa(lang, l3, saida, fin),
  };
}

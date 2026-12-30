/**
 * Ferramenta «Mañá ou tarde?»: cantos días do ano saes da casa antes do amencer
 * e cantos días aínda queda sol ao rematar, en catro escenarios horarios.
 * Usa src/lib/sol.ts (NOAA, cénit 90,833°). Non modifica o tipo `Escenario`:
 * o verán todo o ano (UTC+2) calcúlase como «sen verán» (UTC+1) + 60 min.
 * Compartido polo render en build e polo script do navegador, para que dean o mesmo.
 */
import { amencer, enVeran, solpor } from './sol';
import { ANO_DATOS } from '../config';

export type EscenarioLuz = 'actual' | 'portugal' | 'senVeran' | 'veranTodo';
export const ESCENARIOS_LUZ: EscenarioLuz[] = ['actual', 'portugal', 'senVeran', 'veranTodo'];

export const ANO_LUZ = ANO_DATOS;

export interface ResultadoLuz {
  esc: EscenarioLuz;
  /** Días en que o sol sae despois da hora de saída. */
  escuro: number;
  /** Días en que o sol se pon despois da hora de remate. */
  luz: number;
  amencerMax: { min: number; dia: number };
  solporMin: { min: number; dia: number };
  /** Por día (0..n-1): sae a escuras / hai sol ao rematar. */
  diasEscuro: boolean[];
  diasLuz: boolean[];
}

function diasDoAno(ano: number): number {
  return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0 ? 366 : 365;
}

export function dataDoDia(ano: number, i: number): Date {
  return new Date(Date.UTC(ano, 0, 1 + i, 12));
}

function eventos(d: Date, lat: number, lon: number, esc: EscenarioLuz): [number, number] {
  if (esc === 'veranTodo') return [amencer(d, lat, lon, 'senVeran') + 60, solpor(d, lat, lon, 'senVeran') + 60];
  return [amencer(d, lat, lon, esc), solpor(d, lat, lon, esc)];
}

/** saida e fin en minutos de hora oficial (480 = 8:00). */
export function calcularLuz(lat: number, lon: number, saida: number, fin: number, ano = ANO_LUZ): ResultadoLuz[] {
  const n = diasDoAno(ano);
  return ESCENARIOS_LUZ.map((esc) => {
    const r: ResultadoLuz = {
      esc,
      escuro: 0,
      luz: 0,
      amencerMax: { min: -1, dia: 0 },
      solporMin: { min: 1e9, dia: 0 },
      diasEscuro: [],
      diasLuz: [],
    };
    for (let i = 0; i < n; i++) {
      const [a, s] = eventos(dataDoDia(ano, i), lat, lon, esc);
      const e = a > saida;
      const l = s > fin;
      r.diasEscuro.push(e);
      r.diasLuz.push(l);
      if (e) r.escuro++;
      if (l) r.luz++;
      if (a > r.amencerMax.min) r.amencerMax = { min: a, dia: i };
      if (s < r.solporMin.min) r.solporMin = { min: s, dia: i };
    }
    return r;
  });
}

/** Índices (0..n-1) dos días de cambio de hora no ano, para marcalos no gráfico. */
export function diasCambio(ano = ANO_LUZ): number[] {
  const out: number[] = [];
  const n = diasDoAno(ano);
  for (let i = 1; i < n; i++) if (enVeran(dataDoDia(ano, i)) !== enVeran(dataDoDia(ano, i - 1))) out.push(i);
  return out;
}

/** Tramos consecutivos de días verdadeiros: [inicio, lonxitude]. */
function tramos(v: boolean[]): [number, number][] {
  const out: [number, number][] = [];
  let ini = -1;
  v.forEach((x, i) => {
    if (x && ini < 0) ini = i;
    if (!x && ini >= 0) {
      out.push([ini, i - ini]);
      ini = -1;
    }
  });
  if (ini >= 0) out.push([ini, v.length - ini]);
  return out;
}

/**
 * SVG dunha franxa anual: arriba, días saíndo antes do amencer (tinta);
 * abaixo, días con sol ao rematar (azul). Marcas finas de cor sol nos cambios de hora.
 */
export function svgFranxa(r: ResultadoLuz, aria: string, ano = ANO_LUZ): string {
  const n = r.diasEscuro.length;
  const H = 30;
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  let s = `<svg viewBox="0 0 ${n} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(aria)}" focusable="false" width="100%" height="${H}">`;
  s += `<title>${esc(aria)}</title>`;
  s += `<rect x="0" y="0" width="${n}" height="13" fill="#e9e4d8"/>`;
  s += `<rect x="0" y="17" width="${n}" height="13" fill="#e9e4d8"/>`;
  for (const [i, l] of tramos(r.diasEscuro)) s += `<rect x="${i}" y="0" width="${l}" height="13" fill="#111417"/>`;
  for (const [i, l] of tramos(r.diasLuz)) s += `<rect x="${i}" y="17" width="${l}" height="13" fill="#0d3b66"/>`;
  for (let m = 1; m < 12; m++) {
    const x = Math.round((Date.UTC(ano, m, 1) - Date.UTC(ano, 0, 1)) / 86_400_000);
    s += `<line x1="${x}" x2="${x}" y1="0" y2="${H}" stroke="#f3f0e8" stroke-width="1" vector-effect="non-scaling-stroke"/>`;
  }
  if (r.esc === 'actual' || r.esc === 'portugal') {
    for (const x of diasCambio(ano))
      s += `<line x1="${x}" x2="${x}" y1="13" y2="17" stroke="#e8a33d" stroke-width="3" vector-effect="non-scaling-stroke"/>`;
  }
  return s + '</svg>';
}

/** Lista de horas en minutos: de `de` a `ata`, cada `paso`. */
export function horas(de: number, ata: number, paso: number): number[] {
  const out: number[] = [];
  for (let m = de; m <= ata; m += paso) out.push(m);
  return out;
}

/** "8:00" ou "8.00" → 480; null se non é válido. */
export function lerHora(s: string | null): number | null {
  const m = s?.match(/^(\d{1,2})[:.h]?(\d{2})$/);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
}

/* ---------- Textos e HTML compartidos (build e navegador) ---------- */

type L = 'gl' | 'es';

const fmt = (min: number) => {
  const m = Math.round(min);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
};

export const TEXTOS_LUZ = {
  gl: {
    meses: ['xan', 'feb', 'mar', 'abr', 'mai', 'xuñ', 'xul', 'ago', 'set', 'out', 'nov', 'dec'],
    esc: { actual: 'Hora actual', portugal: 'Hora de Portugal', senVeran: 'Inverno todo o ano', veranTodo: 'Verán todo o ano' },
    sub: { actual: 'UTC+1, verán UTC+2', portugal: 'UTC+0, verán UTC+1', senVeran: 'UTC+1 sen cambios', veranTodo: 'UTC+2 sen cambios' },
    cols: (s: string, f: string) => ['Horario', `Días saíndo ás ${s} antes do amencer`, `Días con sol ás ${f}`, 'Amencer máis tardío', 'Solpor máis cedo'],
    escuro: (n: number) => `${n} días saíndo antes do amencer`,
    luz: (n: number) => `${n} días con sol ao rematar`,
    aria: (c: string, e: string, s: string, f: string, a: number, b: number) =>
      `${c}, ${e}, ano ${ANO_LUZ}: ${a} días saíndo ás ${s} antes do amencer (franxa superior) e ${b} días con sol ás ${f} (franxa inferior).`,
    resumo: (c: string, s: string, f: string, e: number[], l: number[]) =>
      `En ${c}, saíndo da casa ás ${s}, sairías antes do amencer ${e[0]} días ao ano coa hora actual, ${e[1]} coa de Portugal, ${e[2]} con inverno todo o ano e ${e[3]} con verán todo o ano. ` +
      `Ao rematar ás ${f}, aínda terías sol ${l[0]} días coa hora actual, ${l[1]} coa de Portugal, ${l[2]} con inverno todo o ano e ${l[3]} con verán todo o ano.`,
  },
  es: {
    meses: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
    esc: { actual: 'Hora actual', portugal: 'Hora de Portugal', senVeran: 'Invierno todo el año', veranTodo: 'Verano todo el año' },
    sub: { actual: 'UTC+1, verano UTC+2', portugal: 'UTC+0, verano UTC+1', senVeran: 'UTC+1 sin cambios', veranTodo: 'UTC+2 sin cambios' },
    cols: (s: string, f: string) => ['Horario', `Días saliendo a las ${s} antes del amanecer`, `Días con sol a las ${f}`, 'Amanecer más tardío', 'Puesta más temprana'],
    escuro: (n: number) => `${n} días saliendo antes del amanecer`,
    luz: (n: number) => `${n} días con sol al terminar`,
    aria: (c: string, e: string, s: string, f: string, a: number, b: number) =>
      `${c}, ${e}, año ${ANO_LUZ}: ${a} días saliendo a las ${s} antes del amanecer (franja superior) y ${b} días con sol a las ${f} (franja inferior).`,
    resumo: (c: string, s: string, f: string, e: number[], l: number[]) =>
      `En ${c}, saliendo de casa a las ${s}, saldrías antes del amanecer ${e[0]} días al año con la hora actual, ${e[1]} con la de Portugal, ${e[2]} con invierno todo el año y ${e[3]} con verano todo el año. ` +
      `Al terminar a las ${f}, aún tendrías sol ${l[0]} días con la hora actual, ${l[1]} con la de Portugal, ${l[2]} con invierno todo el año y ${l[3]} con verano todo el año.`,
  },
};

const diaTxt = (lang: L, i: number, ano = ANO_LUZ) => {
  const d = dataDoDia(ano, i);
  return `${d.getUTCDate()} ${TEXTOS_LUZ[lang].meses[d.getUTCMonth()]}`;
};

export function htmlTaboa(lang: L, res: ResultadoLuz[], saida: number, fin: number): string {
  const t = TEXTOS_LUZ[lang];
  const cols = t.cols(fmt(saida), fmt(fin));
  let h = `<thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>`;
  for (const r of res) {
    h +=
      `<tr><th scope="row">${t.esc[r.esc]}<span class="sub">${t.sub[r.esc]}</span></th>` +
      `<td class="n">${r.escuro}</td><td class="n">${r.luz}</td>` +
      `<td>${fmt(r.amencerMax.min)}<span class="sub">${diaTxt(lang, r.amencerMax.dia)}</span></td>` +
      `<td>${fmt(r.solporMin.min)}<span class="sub">${diaTxt(lang, r.solporMin.dia)}</span></td></tr>`;
  }
  return h + '</tbody>';
}

export function htmlGrafico(lang: L, cidade: string, res: ResultadoLuz[], saida: number, fin: number): string {
  const t = TEXTOS_LUZ[lang];
  let h = '';
  for (const r of res) {
    const aria = t.aria(cidade, t.esc[r.esc], fmt(saida), fmt(fin), r.escuro, r.luz);
    h +=
      `<div class="fx"><p class="fxh"><b>${t.esc[r.esc]}</b> <span>${t.sub[r.esc]}</span></p>` +
      svgFranxa(r, aria) +
      `<p class="fxn"><span class="e">${t.escuro(r.escuro)}</span><span class="l">${t.luz(r.luz)}</span></p></div>`;
  }
  return h;
}

export function textoResumo(lang: L, cidade: string, res: ResultadoLuz[], saida: number, fin: number): string {
  return TEXTOS_LUZ[lang].resumo(cidade, fmt(saida), fmt(fin), res.map((r) => r.escuro), res.map((r) => r.luz));
}

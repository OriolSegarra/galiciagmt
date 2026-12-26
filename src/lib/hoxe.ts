/**
 * Amencer e solpor de hoxe nas cidades galegas. Úsase no build (data do build) e no navegador (data real),
 * así o HTML xa trae unha resposta datada e o cliente só a pon ao día.
 */
import type { Lang } from '../i18n/ui';
import { amencer, solpor, hhmm } from './sol';

export interface Punto {
  nome: string;
  lat: number;
  lon: number;
}

/** Hoxe en Galicia (Europe/Madrid), como data ás 12:00 UTC, que é o que espera sol.ts. */
export function hoxeGalicia(agora = new Date()): Date {
  const [a, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(agora)
    .split('-')
    .map(Number);
  return new Date(Date.UTC(a, m - 1, d, 12));
}

const MESES = {
  gl: ['xaneiro', 'febreiro', 'marzo', 'abril', 'maio', 'xuño', 'xullo', 'agosto', 'setembro', 'outubro', 'novembro', 'decembro'],
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
};

export function dataLonga(d: Date, lang: Lang): string {
  return `${d.getUTCDate()} de ${MESES[lang][d.getUTCMonth()]} de ${d.getUTCFullYear()}`;
}

export function filasHoxe(d: Date, puntos: Punto[]) {
  return puntos.map((p) => {
    const am = amencer(d, p.lat, p.lon, 'actual');
    const po = solpor(d, p.lat, p.lon, 'actual');
    // A partir das horas xa redondeadas, para que a resta cadre coas columnas.
    const luz = Math.round(po) - Math.round(am);
    return {
      nome: p.nome,
      am,
      po,
      celas: [
        hhmm(am),
        hhmm(po),
        `${Math.floor(luz / 60)} h ${String(luz % 60).padStart(2, '0')} min`,
        hhmm(amencer(d, p.lat, p.lon, 'portugal')),
        hhmm(solpor(d, p.lat, p.lon, 'portugal')),
      ],
    };
  });
}

/** Frase que responde "a que hora amence e anoitece hoxe en Galicia". */
export function fraseHoxe(d: Date, puntos: Punto[], lang: Lang): string {
  const f = filasHoxe(d, puntos);
  const por = (k: 'am' | 'po') => [...f].sort((a, b) => a[k] - b[k]);
  const [am, po] = [por('am'), por('po')];
  const [a0, a1, p0, p1] = [am[0], am[am.length - 1], po[0], po[po.length - 1]];
  return lang === 'gl'
    ? `Hoxe, ${dataLonga(d, lang)}, o sol sae en Galicia entre as ${hhmm(a0.am)} (${a0.nome}) e as ${hhmm(a1.am)} (${a1.nome}), e ponse entre as ${hhmm(p0.po)} (${p0.nome}) e as ${hhmm(p1.po)} (${p1.nome}).`
    : `Hoy, ${dataLonga(d, lang)}, el sol sale en Galicia entre las ${hhmm(a0.am)} (${a0.nome}) y las ${hhmm(a1.am)} (${a1.nome}), y se pone entre las ${hhmm(p0.po)} (${p0.nome}) y las ${hhmm(p1.po)} (${p1.nome}).`;
}

/** Os sete días que empezan en `d` nunha cidade: etiqueta, saída, posta, horas de luz e o mesmo coa hora de Portugal. */
export function semana(d: Date, p: Punto, lang: Lang): { dia: string; celas: string[] }[] {
  const nomes = lang === 'gl' ? ['Hoxe', 'Mañá'] : ['Hoy', 'Mañana'];
  return Array.from({ length: 7 }, (_, i) => {
    const x = new Date(d.getTime() + i * 86_400_000);
    const data = `${x.getUTCDate()} de ${MESES[lang][x.getUTCMonth()]}`;
    return { dia: nomes[i] ? `${nomes[i]}, ${data}` : data, celas: filasHoxe(x, [p])[0].celas };
  });
}

/** Frase que responde "a que hora amence e anoitece hoxe en <cidade>". */
export function fraseHoxeCidade(d: Date, p: Punto, lang: Lang): string {
  const [am, po, luz, amPt, poPt] = filasHoxe(d, [p])[0].celas;
  return lang === 'gl'
    ? `Hoxe, ${dataLonga(d, lang)}, o sol sae en ${p.nome} ás ${am} e ponse ás ${po}: ${luz} de luz. Coa hora de Portugal, sairía ás ${amPt} e poríase ás ${poPt}.`
    : `Hoy, ${dataLonga(d, lang)}, el sol sale en ${p.nome} a las ${am} y se pone a las ${po}: ${luz} de luz. Con la hora de Portugal, saldría a las ${amPt} y se pondría a las ${poPt}.`;
}

/**
 * Datas da táboa «Cando volve amencer antes das 8:00» (artigo cando-empezan-a-medrar-os-dias).
 * Uso: node scripts/medran.ts
 *
 * Usa o método completo da calculadora da NOAA (Meeus; https://gml.noaa.gov/grad/solcalc/calcdetails.html),
 * avaliado no instante de cada evento. src/lib/sol.ts usa a versión abreviada, que en febreiro e marzo
 * vai 1-2 min tarde: abonda para dar unha hora, pero despraza ata dous días as datas dun limiar.
 * Os minutos trúncanse (non se redondean), como fai timeanddate.com: así a diferenza máxima atopada é de 1 min.
 */
import { cidades } from '../src/data/cidades.ts';

const R = Math.PI / 180;
const sin = (g: number) => Math.sin(g * R), cos = (g: number) => Math.cos(g * R), tan = (g: number) => Math.tan(g * R);

/** Minutos UTC do amencer (+1) ou solpor (−1); `dia` = medianoite UTC. */
export function evento(dia: number, lat: number, lon: number, signo: 1 | -1): number {
  let t = 720 - 4 * lon;
  for (let i = 0; i < 4; i++) {
    const T = ((dia + t * 60_000) / 86_400_000 + 2440587.5 - 2451545) / 36525;
    const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const om = 125.04 - 1934.136 * T;
    const lam = L + C - 0.00569 - 0.00478 * sin(om);
    const ob = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * cos(om);
    const dec = Math.asin(sin(ob) * sin(lam)) / R;
    const y = tan(ob / 2) ** 2;
    const eq = (4 / R) * (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L) - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M));
    const ha = Math.acos(cos(90.833) / (cos(lat) * cos(dec)) - tan(lat) * tan(dec)) / R;
    t = 720 - 4 * (lon + signo * ha) - eq;
  }
  return t;
}
const hm = (m: number) => { const r = Math.floor(m); return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')}`; };

for (const n of ['Santiago', 'A Coruña', 'Vigo', 'Pontevedra', 'Lugo', 'Ourense', 'Bilbao', 'Madrid', 'Sevilla', 'Valencia', 'Barcelona', 'Palma']) {
  const c = cidades.find((k) => k.gl === n)!;
  let max = 0, oito = '', sete = '';
  // Do 26/12/2026 ao 27/3/2027: todo en UTC+1.
  for (let d = Date.UTC(2026, 11, 26); d <= Date.UTC(2027, 2, 27); d += 86_400_000) {
    const a = evento(d, c.lat, c.lon, 1) + 60, p = evento(d, c.lat, c.lon, -1) + 60, f = new Date(d);
    const s = `${f.getUTCDate()}/${f.getUTCMonth() + 1}`;
    max = Math.max(max, a);
    if (!oito && Math.floor(a) <= 480) oito = s;
    if (!sete && Math.floor(p) >= 1140) sete = s;
    if (process.argv.includes('--horas')) console.log(n, s, hm(a), hm(p));
  }
  console.log(`${n} | ${hm(max)} | ${oito} | ${sete}`);
}

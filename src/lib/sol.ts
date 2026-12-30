/**
 * Cálculo de amencer e solpor.
 * Método: o da calculadora solar da NOAA (Meeus; https://gml.noaa.gov/grad/solcalc/calcdetails.html),
 * avaliado no instante de cada evento, con cénit de 90,833° (refracción + disco solar).
 * As horas trúncanse ao minuto, como fai timeanddate.com: sae sempre un número enteiro de minutos,
 * e así as restas e os recontos de días cadran coas horas que se amosan.
 * Validación contra timeanddate.com: fontes/coordenadas-e-calculo-solar.md.
 */

export type Escenario = 'actual' | 'portugal' | 'senVeran';

const RAD = Math.PI / 180;

function diasDoAno(ano: number): number {
  return (ano % 4 === 0 && ano % 100 !== 0) || ano % 400 === 0 ? 366 : 365;
}

/** Minutos UTC (con decimais) desde a medianoite do amencer (signo +1) ou solpor (−1). */
function eventoUTC(data: Date, lat: number, lon: number, signo: 1 | -1): number {
  const sin = (g: number) => Math.sin(g * RAD);
  const cos = (g: number) => Math.cos(g * RAD);
  const tan = (g: number) => Math.tan(g * RAD);
  const dia = Math.floor(data.getTime() / 86_400_000); // días desde 1970, medianoite UTC
  let t = 720 - 4 * lon;
  for (let i = 0; i < 4; i++) {
    const T = (dia + t / 1440 + 2440587.5 - 2451545) / 36525; // séculos xulianos desde J2000
    const L = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
    const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
    const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
    const C = sin(M) * (1.914602 - T * (0.004817 + 0.000014 * T)) + sin(2 * M) * (0.019993 - 0.000101 * T) + sin(3 * M) * 0.000289;
    const om = 125.04 - 1934.136 * T;
    const lam = L + C - 0.00569 - 0.00478 * sin(om);
    const ob = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * cos(om);
    const decl = Math.asin(sin(ob) * sin(lam)) / RAD;
    const y = tan(ob / 2) ** 2;
    const eqtime =
      (4 / RAD) * (y * sin(2 * L) - 2 * e * sin(M) + 4 * e * y * sin(M) * cos(2 * L) - 0.5 * y * y * sin(4 * L) - 1.25 * e * e * sin(2 * M));
    const cosHa = cos(90.833) / (cos(lat) * cos(decl)) - tan(lat) * tan(decl);
    const ha = Math.acos(Math.min(1, Math.max(-1, cosHa))) / RAD;
    t = 720 - 4 * (lon + signo * ha) - eqtime;
  }
  return t;
}

/** Último domingo dun mes (UTC). */
function ultimoDomingo(ano: number, mes: number): Date {
  const d = new Date(Date.UTC(ano, mes + 1, 0));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d;
}

/** Horario de verán da UE (RD 236/2002): do último domingo de marzo ao último de outubro, ás 01:00 UTC. */
export function enVeran(data: Date): boolean {
  const ano = data.getUTCFullYear();
  const ini = ultimoDomingo(ano, 2).getTime() + 3_600_000;
  const fin = ultimoDomingo(ano, 9).getTime() + 3_600_000;
  const t = data.getTime() + 6 * 3_600_000; // mañá do día: xa aplicado o cambio
  return t >= ini && t < fin;
}

/** Desprazamento respecto a UTC, en horas, para un escenario e data. */
export function desprazamento(esc: Escenario, data: Date): number {
  if (esc === 'senVeran') return 1;
  const base = esc === 'actual' ? 1 : 0;
  return base + (enVeran(data) ? 1 : 0);
}

/** Amencer en minutos enteiros de hora oficial local (p.ex. 541 = 9:01). */
export function amencer(data: Date, lat: number, lon: number, esc: Escenario): number {
  return Math.floor(eventoUTC(data, lat, lon, 1)) + desprazamento(esc, data) * 60;
}

export function solpor(data: Date, lat: number, lon: number, esc: Escenario): number {
  return Math.floor(eventoUTC(data, lat, lon, -1)) + desprazamento(esc, data) * 60;
}

/** Duración do día en minutos, contando os segundos e redondeada: pode diferir nun minuto da resta solpor − amencer. */
export function minutosDeLuz(data: Date, lat: number, lon: number): number {
  return Math.round(eventoUTC(data, lat, lon, -1) - eventoUTC(data, lat, lon, 1));
}

/** Días do ano nos que o sol sae despois de `limite` minutos (hora oficial): con 510, desde as 8:31. */
export function diasDespoisDe(ano: number, lat: number, lon: number, esc: Escenario, limite: number): number {
  let c = 0;
  const n = diasDoAno(ano);
  for (let i = 0; i < n; i++) {
    const d = new Date(Date.UTC(ano, 0, 1 + i, 12));
    if (amencer(d, lat, lon, esc) > limite) c++;
  }
  return c;
}

export function hhmm(min: number): string {
  const m = Math.round(min);
  const h = Math.floor(m / 60);
  return `${h}:${String(m % 60).padStart(2, '0')}`;
}

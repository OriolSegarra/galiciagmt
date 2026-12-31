/**
 * Xera as figuras SVG dos artigos (public/img/*.svg) co mesmo cálculo solar que a ferramenta.
 * Uso: node scripts/figuras.ts
 */
import { writeFileSync } from 'node:fs';
import { amencer, solpor, hhmm } from '../src/lib/sol.ts';
import { cidades } from '../src/data/cidades.ts';
import { ANO_DATOS } from '../src/config.ts';

const INK = '#111417', MUTED = '#62666b', RULE = '#cfc8b8', BLUE = '#0d3b66', SUN = '#e8a33d', PAPER = '#f3f0e8';
const FONT = "font-family=\"'Schibsted Grotesk', 'Helvetica Neue', Arial, sans-serif\"";
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

type L = 'gl' | 'es';

// ---------- Figura 1: gradiente este-oeste (21/12/2026) ----------
const nomes = ['Xirona', 'Barcelona', 'Valencia', 'Madrid', 'Sevilla', 'Valladolid', 'Cáceres', 'Badaxoz', 'Salamanca', 'León', 'Oviedo', 'Lugo', 'Vigo', 'Santiago'];
const dia = new Date(Date.UTC(2026, 11, 21, 12));

function gradiente(lang: L): string {
  const T = {
    gl: { t: 'Amencer o 21 de decembro de 2026, de leste a oeste', cet: 'Hora actual (CET)', gmt: 'Hora de Lisboa (UTC+0)', fonte: 'Cálculo propio (método NOAA, ±1-2 min). Coordenadas: Wikidata.', desc: 'Gráfico: hora do amencer en 14 cidades, coa hora actual e coa de Lisboa' },
    es: { t: 'Amanecer el 21 de diciembre de 2026, de este a oeste', cet: 'Hora actual (CET)', gmt: 'Hora de Lisboa (UTC+0)', fonte: 'Cálculo propio (método NOAA, ±1-2 min). Coordenadas: Wikidata.', desc: 'Gráfico: hora del amanecer en 14 ciudades, con la hora actual y con la de Lisboa' },
  }[lang];
  const W = 760, rowH = 26, top = 92, left = 120, right = 30;
  const H = top + nomes.length * rowH + 52;
  const x0 = 7 * 60, x1 = 9.25 * 60;
  const X = (m: number) => left + ((m - x0) / (x1 - x0)) * (W - left - right);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<circle cx="24" cy="58" r="5" fill="${INK}"/><text x="36" y="62" font-size="13" fill="${INK}">${esc(T.cet)}</text>`;
  s += `<circle cx="230" cy="58" r="5" fill="${SUN}"/><text x="242" y="62" font-size="13" fill="${INK}">${esc(T.gmt)}</text>`;
  for (let m = 7 * 60; m <= 9 * 60; m += 30) {
    s += `<line x1="${X(m)}" x2="${X(m)}" y1="${top - 8}" y2="${top + nomes.length * rowH}" stroke="${RULE}" stroke-width="1"/>`;
    s += `<text x="${X(m)}" y="${top - 14}" font-size="12" text-anchor="middle" fill="${MUTED}">${hhmm(m)}</text>`;
  }
  nomes.forEach((n, i) => {
    const c = cidades.find((k) => k.gl === n)!;
    const y = top + i * rowH + rowH / 2;
    const a = amencer(dia, c.lat, c.lon, 'actual');
    const b = amencer(dia, c.lat, c.lon, 'portugal');
    const gal = !!c.galicia;
    const nome = lang === 'gl' ? c.gl : c.es;
    s += `<text x="${left - 12}" y="${y + 4}" font-size="14" text-anchor="end" font-weight="${gal ? 800 : 500}" fill="${gal ? BLUE : INK}">${esc(nome)}</text>`;
    s += `<line x1="${X(b)}" x2="${X(a)}" y1="${y}" y2="${y}" stroke="${gal ? BLUE : MUTED}" stroke-width="${gal ? 3 : 2}"/>`;
    s += `<circle cx="${X(b)}" cy="${y}" r="5" fill="${SUN}"/><circle cx="${X(a)}" cy="${y}" r="5" fill="${gal ? BLUE : INK}"/>`;
    s += `<text x="${X(a) + 10}" y="${y + 4}" font-size="12" fill="${gal ? BLUE : INK}">${hhmm(a)}</text>`;
  });
  s += `<text x="20" y="${H - 14}" font-size="11" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 2: amencer en Santiago todo o ano ----------
function anual(lang: L): string {
  const T = {
    gl: { t: `Amencer en Santiago ao longo de ${ANO_DATOS}`, cet: 'Hora actual: CET en inverno, CEST en verán', gmt: 'Hora de Lisboa: UTC+0 en inverno, UTC+1 en verán', lim: '8:30', meses: ['X', 'F', 'M', 'A', 'M', 'X', 'X', 'A', 'S', 'O', 'N', 'D'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), aplicando o horario de verán da UE.', desc: `Gráfico: hora do amencer en Santiago cada día de ${ANO_DATOS} coa hora actual e coa de Lisboa` },
    es: { t: `Amanecer en Santiago a lo largo de ${ANO_DATOS}`, cet: 'Hora actual: CET en invierno, CEST en verano', gmt: 'Hora de Lisboa: UTC+0 en invierno, UTC+1 en verano', lim: '8:30', meses: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), aplicando el horario de verano de la UE.', desc: `Gráfico: hora del amanecer en Santiago cada día de ${ANO_DATOS} con la hora actual y con la de Lisboa` },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const W = 760, H = 430, l = 56, r = 24, top = 100, bot = 50;
  const y0 = 6 * 60, y1 = 10 * 60;
  const X = (i: number) => l + (i / 364) * (W - l - r);
  const Y = (m: number) => top + ((m - y0) / (y1 - y0)) * (H - top - bot);
  const path = (esc2: 'actual' | 'portugal') => {
    let d = '';
    let prev = NaN;
    for (let i = 0; i < 365; i++) {
      const v = amencer(new Date(Date.UTC(ANO_DATOS, 0, 1 + i, 12)), c.lat, c.lon, esc2);
      const brk = !isNaN(prev) && Math.abs(v - prev) > 30;
      d += `${i === 0 || brk ? 'M' : 'L'}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `;
      prev = v;
    }
    return d;
  };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<line x1="24" x2="48" y1="56" y2="56" stroke="${INK}" stroke-width="3"/><text x="56" y="60" font-size="13" fill="${INK}">${esc(T.cet)}</text>`;
  s += `<line x1="24" x2="48" y1="78" y2="78" stroke="${SUN}" stroke-width="3"/><text x="56" y="82" font-size="13" fill="${INK}">${esc(T.gmt)}</text>`;
  for (let m = 6 * 60; m <= 10 * 60; m += 60) {
    s += `<line x1="${l}" x2="${W - r}" y1="${Y(m)}" y2="${Y(m)}" stroke="${RULE}"/><text x="${l - 8}" y="${Y(m) + 4}" font-size="12" text-anchor="end" fill="${MUTED}">${m / 60}:00</text>`;
  }
  s += `<line x1="${l}" x2="${W - r}" y1="${Y(510)}" y2="${Y(510)}" stroke="${BLUE}" stroke-dasharray="4 4"/><text x="${W - r}" y="${Y(510) - 6}" font-size="12" text-anchor="end" fill="${BLUE}">${T.lim}</text>`;
  const ini = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  ini.forEach((d, i) => { s += `<text x="${X(d + 15)}" y="${H - 24}" font-size="12" text-anchor="middle" fill="${MUTED}">${T.meses[i]}</text>`; });
  s += `<path d="${path('portugal')}" fill="none" stroke="${SUN}" stroke-width="2.5"/>`;
  s += `<path d="${path('actual')}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<text x="20" y="${H - 2}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 3: tres horarios posibles en Santiago (cambio de hora 2026) ----------
function escenarios(lang: L): string {
  const T = {
    gl: { t: 'Amencer en Santiago en 2026 con tres horarios', a: 'Horario actual (CET/CEST)', b: 'Inverno fixo todo o ano (UTC+1)', c: 'Verán permanente (UTC+2)', fonte: 'Cálculo propio (método NOAA, ±1-2 min). O verán permanente suma unha hora ao horario de inverno todo o ano.', meses: ['X', 'F', 'M', 'A', 'M', 'X', 'X', 'A', 'S', 'O', 'N', 'D'], desc: 'Gráfico: hora do amencer en Santiago cada día de 2026 con tres horarios: o actual, o inverno fixo e o verán permanente' },
    es: { t: 'Amanecer en Santiago en 2026 con tres horarios', a: 'Horario actual (CET/CEST)', b: 'Invierno fijo todo el año (UTC+1)', c: 'Verano permanente (UTC+2)', fonte: 'Cálculo propio (método NOAA, ±1-2 min). El verano permanente suma una hora al horario de invierno todo el año.', meses: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], desc: 'Gráfico: hora del amanecer en Santiago cada día de 2026 con tres horarios: el actual, el invierno fijo y el verano permanente' },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const W = 760, H = 450, l = 56, r = 24, top = 122, bot = 50;
  const y0 = 6 * 60, y1 = 11 * 60;
  const X = (i: number) => l + (i / 364) * (W - l - r);
  const Y = (m: number) => top + ((m - y0) / (y1 - y0)) * (H - top - bot);
  const path = (f: (d: Date) => number) => {
    let d = '';
    let prev = NaN;
    for (let i = 0; i < 365; i++) {
      const v = f(new Date(Date.UTC(2026, 0, 1 + i, 12)));
      const brk = !isNaN(prev) && Math.abs(v - prev) > 30;
      d += `${i === 0 || brk ? 'M' : 'L'}${X(i).toFixed(1)} ${Y(v).toFixed(1)} `;
      prev = v;
    }
    return d;
  };
  const fx = (d: Date) => amencer(d, c.lat, c.lon, 'actual');
  const fy = (d: Date) => amencer(d, c.lat, c.lon, 'senVeran');
  const fz = (d: Date) => amencer(d, c.lat, c.lon, 'senVeran') + 60;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<line x1="24" x2="48" y1="56" y2="56" stroke="${INK}" stroke-width="3"/><text x="56" y="60" font-size="13" fill="${INK}">${esc(T.a)}</text>`;
  s += `<line x1="24" x2="48" y1="78" y2="78" stroke="${BLUE}" stroke-width="3"/><text x="56" y="82" font-size="13" fill="${INK}">${esc(T.b)}</text>`;
  s += `<line x1="24" x2="48" y1="100" y2="100" stroke="${SUN}" stroke-width="3"/><text x="56" y="104" font-size="13" fill="${INK}">${esc(T.c)}</text>`;
  for (let m = 6 * 60; m <= 11 * 60; m += 60) {
    s += `<line x1="${l}" x2="${W - r}" y1="${Y(m)}" y2="${Y(m)}" stroke="${RULE}"/><text x="${l - 8}" y="${Y(m) + 4}" font-size="12" text-anchor="end" fill="${MUTED}">${m / 60}:00</text>`;
  }
  const ini = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  ini.forEach((d, i) => { s += `<text x="${X(d + 15)}" y="${H - 24}" font-size="12" text-anchor="middle" fill="${MUTED}">${T.meses[i]}</text>`; });
  s += `<path d="${path(fz)}" fill="none" stroke="${SUN}" stroke-width="2.5"/>`;
  s += `<path d="${path(fy)}" fill="none" stroke="${BLUE}" stroke-width="2.5"/>`;
  s += `<path d="${path(fx)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  s += `<text x="20" y="${H - 2}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 4: días de luns a venres con amencer despois da hora de entrada ----------
function colexio(lang: L): string {
  const T = {
    gl: { t: 'Curso 2026-27: días con amencer despois da entrada', a: 'Horario actual', b: 'Hora de Lisboa (UTC+0; UTC+1 no verán)', ent: 'Entrada ás', dias: 'días', fonte: 'Cálculo propio (método NOAA, ±1-2 min): días de luns a venres entre o 9/9/2026 e o 21/6/2027 (204), sen descontar festivos.', desc: 'Gráfico de barras: días de luns a venres do curso con amencer despois das 8:00, 8:30 e 9:00 en Xirona, Madrid e Santiago co horario actual e coa hora de Lisboa' },
    es: { t: 'Curso 2026-27: días con amanecer después de la entrada', a: 'Horario actual', b: 'Hora de Lisboa (UTC+0; UTC+1 en verano)', ent: 'Entrada a las', dias: 'días', fonte: 'Cálculo propio (método NOAA, ±1-2 min): días de lunes a viernes entre el 9/9/2026 y el 21/6/2027 (204), sin descontar festivos.', desc: 'Gráfico de barras: días de lunes a viernes del curso con amanecer después de las 8:00, 8:30 y 9:00 en Girona, Madrid y Santiago con el horario actual y con la hora de Lisboa' },
  }[lang];
  const nm = lang === 'gl' ? ['Xirona', 'Madrid', 'Santiago'] : ['Girona', 'Madrid', 'Santiago'];
  const ids = ['Xirona', 'Madrid', 'Santiago'];
  const ini = Date.UTC(2026, 8, 9), fin = Date.UTC(2027, 5, 21);
  const conta = (id: string, esc: 'actual' | 'portugal', lim: number) => {
    const c = cidades.find((k) => k.gl === id)!;
    let n = 0;
    for (let t = ini; t <= fin; t += 864e5) {
      const d = new Date(t + 12 * 36e5);
      const w = d.getUTCDay();
      if (w === 0 || w === 6) continue;
      if (amencer(d, c.lat, c.lon, esc) > lim) n++;
    }
    return n;
  };
  const lims = [480, 510, 540];
  const W = 760, H = 500, l = 120, r = 56, maxV = 204;
  const bw = (W - l - r);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<rect x="24" y="52" width="18" height="12" fill="${INK}"/><text x="50" y="63" font-size="13" fill="${INK}">${esc(T.a)}</text>`;
  s += `<rect x="224" y="52" width="18" height="12" fill="${SUN}"/><text x="250" y="63" font-size="13" fill="${INK}">${esc(T.b)}</text>`;
  let y = 96;
  for (const lim of lims) {
    s += `<text x="20" y="${y}" font-size="14" font-weight="700" fill="${BLUE}">${esc(T.ent)} ${hhmm(lim)}</text>`;
    s += `<line x1="${l}" x2="${W - r}" y1="${y + 8}" y2="${y + 8}" stroke="${RULE}"/>`;
    y += 14;
    ids.forEach((id, i) => {
      s += `<text x="${l - 8}" y="${y + 17}" font-size="13" text-anchor="end" fill="${INK}">${esc(nm[i])}</text>`;
      (['actual', 'portugal'] as const).forEach((e, j) => {
        const v = conta(id, e, lim);
        const w = (v / maxV) * bw;
        const yy = y + j * 12;
        s += `<rect x="${l}" y="${yy}" width="${Math.max(w, 0)}" height="10" fill="${j ? SUN : INK}"/>`;
        s += `<text x="${l + w + 6}" y="${yy + 9}" font-size="11" fill="${INK}">${v}</text>`;
      });
      y += 32;
    });
    y += 14;
  }
  s += `<text x="20" y="${H - 8}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 5: Santiago e Lisboa o 21/12/2026 ----------
function lisboa(lang: L): string {
  const T = {
    gl: { t: 'Amencer o 21 de decembro de 2026: Lisboa e Santiago', a: 'Lisboa, hora de Portugal', b: 'Santiago, hora de inverno (CET)', c: 'Santiago, coa hora de Lisboa', fonte: 'Lisboa: timeanddate.com. Santiago: cálculo propio (método NOAA).', desc: 'Gráfico: hora do amencer en Lisboa e en Santiago o 21 de decembro de 2026' },
    es: { t: 'Amanecer el 21 de diciembre de 2026: Lisboa y Santiago', a: 'Lisboa, hora de Portugal', b: 'Santiago, hora de invierno (CET)', c: 'Santiago, con la hora de Lisboa', fonte: 'Lisboa: timeanddate.com. Santiago: cálculo propio (método NOAA).', desc: 'Gráfico: hora del amanecer en Lisboa y en Santiago el 21 de diciembre de 2026' },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const d = new Date(Date.UTC(2026, 11, 21, 12));
  const filas = [
    { n: T.a, v: 7 * 60 + 50, col: SUN },
    { n: T.b, v: amencer(d, c.lat, c.lon, 'actual'), col: INK },
    { n: T.c, v: amencer(d, c.lat, c.lon, 'portugal'), col: BLUE },
  ];
  const W = 760, left = 210, right = 60, top = 70, rowH = 46, H = top + filas.length * rowH + 50;
  const x0 = 6.5 * 60, x1 = 9.5 * 60;
  const X = (m: number) => left + ((m - x0) / (x1 - x0)) * (W - left - right);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  for (let m = 7 * 60; m <= 9 * 60; m += 60) {
    s += `<line x1="${X(m)}" x2="${X(m)}" y1="${top - 8}" y2="${top + filas.length * rowH - 10}" stroke="${RULE}"/>`;
    s += `<text x="${X(m)}" y="${top - 14}" font-size="12" text-anchor="middle" fill="${MUTED}">${hhmm(m)}</text>`;
  }
  filas.forEach((f, i) => {
    const y = top + i * rowH;
    s += `<text x="${left - 12}" y="${y + 18}" font-size="14" text-anchor="end" font-weight="${i ? 700 : 500}" fill="${INK}">${esc(f.n)}</text>`;
    s += `<rect x="${left}" y="${y + 4}" width="${X(f.v) - left}" height="20" fill="${f.col}"/>`;
    s += `<text x="${X(f.v) + 8}" y="${y + 19}" font-size="14" font-weight="700" fill="${INK}">${hhmm(f.v)}</text>`;
  });
  s += `<text x="20" y="${H - 14}" font-size="11" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 6: o día máis curto (21/12/2026), luz de leste a oeste ----------
const curtas = ['Xirona', 'Palma', 'Barcelona', 'Valencia', 'Zaragoza', 'Murcia', 'Bilbao', 'Madrid', 'Granada', 'Valladolid', 'Sevilla', 'Oviedo', 'Badaxoz', 'Lugo', 'Ourense', 'A Coruña', 'Santiago', 'Vigo'];
function diaCurto(lang: L): string {
  const T = {
    gl: { t: 'O día máis curto de 2026 (21 de decembro), de leste a oeste', s: 'Barra: horas de sol coa hora oficial actual (CET). Marca: mediodía solar.', fonte: 'Cálculo propio (método NOAA, ±1-2 min). Coordenadas: Wikidata.', desc: 'Gráfico: de que hora a que hora hai sol o 21 de decembro de 2026 en 18 cidades, de Xirona a Vigo' },
    es: { t: 'El día más corto de 2026 (21 de diciembre), de este a oeste', s: 'Barra: horas de sol con la hora oficial actual (CET). Marca: mediodía solar.', fonte: 'Cálculo propio (método NOAA, ±1-2 min). Coordenadas: Wikidata.', desc: 'Gráfico: de qué hora a qué hora hay sol el 21 de diciembre de 2026 en 18 ciudades, de Girona a Vigo' },
  }[lang];
  const W = 760, rowH = 26, top = 96, left = 120, right = 54;
  const H = top + curtas.length * rowH + 44;
  const x0 = 7.5 * 60, x1 = 18.75 * 60;
  const X = (m: number) => left + ((m - x0) / (x1 - x0)) * (W - left - right);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<text x="20" y="56" font-size="13" fill="${MUTED}">${esc(T.s)}</text>`;
  for (let m = 8 * 60; m <= 18 * 60; m += 60) {
    s += `<line x1="${X(m)}" x2="${X(m)}" y1="${top - 8}" y2="${top + curtas.length * rowH}" stroke="${RULE}" stroke-width="1"/>`;
    s += `<text x="${X(m)}" y="${top - 14}" font-size="12" text-anchor="middle" fill="${MUTED}">${hhmm(m)}</text>`;
  }
  curtas.forEach((n, i) => {
    const c = cidades.find((k) => k.gl === n)!;
    const y = top + i * rowH + rowH / 2;
    const a = amencer(dia, c.lat, c.lon, 'actual');
    const p = solpor(dia, c.lat, c.lon, 'actual');
    const gal = !!c.galicia;
    const col = gal ? BLUE : INK;
    const nome = lang === 'gl' ? c.gl : c.es;
    s += `<text x="${left - 12}" y="${y + 4}" font-size="14" text-anchor="end" font-weight="${gal ? 800 : 500}" fill="${col}">${esc(nome)}</text>`;
    s += `<rect x="${X(a)}" y="${y - 7}" width="${X(p) - X(a)}" height="14" fill="${gal ? BLUE : SUN}"/>`;
    const mid = X((a + p) / 2);
    s += `<line x1="${mid}" x2="${mid}" y1="${y - 7}" y2="${y + 7}" stroke="${gal ? PAPER : INK}" stroke-width="2"/>`;
    s += `<text x="${X(a) - 6}" y="${y + 4}" font-size="11" text-anchor="end" fill="${col}">${hhmm(a)}</text>`;
    s += `<text x="${X(p) + 6}" y="${y + 4}" font-size="11" fill="${col}">${hhmm(p)}</text>`;
  });
  s += `<text x="20" y="${H - 14}" font-size="11" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 7: Santiago, do 1/12 ao 31/1: amencer e solpor ----------
function santiagoInverno(lang: L): string {
  const T = {
    gl: { t: 'Santiago, de decembro a xaneiro: o amencer máis serodio chega en xaneiro', a: 'Amencer', p: 'Solpor', d21: '21/12', meses: ['1 dec', '15 dec', '1 xan', '15 xan', '31 xan'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), hora oficial actual (CET).', desc: 'Gráfico: hora do amencer e do solpor en Santiago cada día do 1 de decembro de 2026 ao 31 de xaneiro de 2027' },
    es: { t: 'Santiago, de diciembre a enero: el amanecer más tardío llega en enero', a: 'Amanecer', p: 'Atardecer', d21: '21/12', meses: ['1 dic', '15 dic', '1 ene', '15 ene', '31 ene'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), hora oficial actual (CET).', desc: 'Gráfico: hora del amanecer y del atardecer en Santiago cada día del 1 de diciembre de 2026 al 31 de enero de 2027' },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const N = 62;
  const ds = Array.from({ length: N }, (_, i) => new Date(Date.UTC(2026, 11, 1 + i, 12)));
  const am = ds.map((d) => amencer(d, c.lat, c.lon, 'actual'));
  const so = ds.map((d) => solpor(d, c.lat, c.lon, 'actual'));
  const W = 760, l = 60, r = 70, H = 480;
  const X = (i: number) => l + (i / (N - 1)) * (W - l - r);
  const panel = (vals: number[], y0: number, h: number, lo: number, hi: number, lab: string, col: string, ext: 'max' | 'min') => {
    const Y = (m: number) => y0 + h - ((m - lo) / (hi - lo)) * h;
    let o = `<text x="20" y="${y0 - 20}" font-size="14" font-weight="700" fill="${INK}">${esc(lab)}</text>`;
    for (let m = lo; m <= hi; m += 10) {
      o += `<line x1="${l}" x2="${W - r}" y1="${Y(m)}" y2="${Y(m)}" stroke="${RULE}"/>`;
      o += `<text x="${l - 8}" y="${Y(m) + 4}" font-size="11" text-anchor="end" fill="${MUTED}">${hhmm(m)}</text>`;
    }
    o += `<polyline fill="none" stroke="${col}" stroke-width="3" points="${vals.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ')}"/>`;
    const rr = vals.map((v) => Math.round(v));
    const tgt = ext === 'max' ? Math.max(...rr) : Math.min(...rr);
    const idx = rr.map((v, i) => (v === tgt ? i : -1)).filter((i) => i >= 0);
    const mi = idx[Math.floor(idx.length / 2)];
    o += `<circle cx="${X(mi)}" cy="${Y(vals[mi])}" r="5" fill="${SUN}"/>`;
    o += `<text x="${X(mi)}" y="${Y(vals[mi]) + (ext === 'max' ? -12 : 20)}" font-size="12" font-weight="700" text-anchor="middle" fill="${INK}">${hhmm(tgt)}</text>`;
    o += `<circle cx="${X(20)}" cy="${Y(vals[20])}" r="5" fill="${INK}"/>`;
    o += `<text x="${X(20)}" y="${Y(vals[20]) + (ext === 'max' ? 20 : -12)}" font-size="12" text-anchor="middle" fill="${INK}">${esc(T.d21)}: ${hhmm(vals[20])}</text>`;
    return o;
  };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += panel(am, 100, 120, 8 * 60 + 40, 9 * 60 + 10, T.a, BLUE, 'max');
  s += panel(so, 290, 120, 17 * 60 + 50, 18 * 60 + 50, T.p, INK, 'min');
  [0, 14, 31, 45, 61].forEach((i, k) => {
    s += `<line x1="${X(i)}" x2="${X(i)}" y1="${100}" y2="${410}" stroke="${RULE}" stroke-dasharray="2 3"/>`;
    s += `<text x="${X(i)}" y="430" font-size="12" text-anchor="middle" fill="${MUTED}">${T.meses[k]}</text>`;
  });
  s += `<text x="20" y="${H - 14}" font-size="11" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 8: solpor en Santiago todo o ano (o custo honesto: tardes de verán) ----------
function solporAnual(lang: L): string {
  const T = {
    gl: { t: `Solpor en Santiago ao longo de ${ANO_DATOS}`, cet: 'Hora actual: CET en inverno, CEST en verán', gmt: 'Hora de Lisboa: UTC+0 en inverno, UTC+1 en verán', meses: ['X', 'F', 'M', 'A', 'M', 'X', 'X', 'A', 'S', 'O', 'N', 'D'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), aplicando o horario de verán da UE.', desc: `Gráfico: hora do solpor en Santiago cada día de ${ANO_DATOS} coa hora actual e coa de Lisboa; no verán o sol ponse unha hora antes coa hora de Lisboa` },
    es: { t: `Puesta de sol en Santiago a lo largo de ${ANO_DATOS}`, cet: 'Hora actual: CET en invierno, CEST en verano', gmt: 'Hora de Lisboa: UTC+0 en invierno, UTC+1 en verano', meses: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], fonte: 'Cálculo propio (método NOAA, ±1-2 min), aplicando el horario de verano de la UE.', desc: `Gráfico: hora de la puesta de sol en Santiago cada día de ${ANO_DATOS} con la hora actual y con la de Lisboa; en verano el sol se pone una hora antes con la hora de Lisboa` },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const W = 760, H = 430, l = 56, r = 24, top = 100, bot = 50;
  const y0 = 16 * 60, y1 = 23 * 60;
  const X = (i: number) => l + (i / 364) * (W - l - r);
  const Y = (m: number) => top + ((y1 - m) / (y1 - y0)) * (H - top - bot);
  const vals = (e: 'actual' | 'portugal') => Array.from({ length: 365 }, (_, i) => solpor(new Date(Date.UTC(ANO_DATOS, 0, 1 + i, 12)), c.lat, c.lon, e));
  const path = (v: number[]) => v.map((m, i) => `${i === 0 || Math.abs(m - v[i - 1]) > 30 ? 'M' : 'L'}${X(i).toFixed(1)} ${Y(m).toFixed(1)}`).join(' ');
  const va = vals('actual'), vp = vals('portugal');
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<line x1="24" x2="48" y1="56" y2="56" stroke="${INK}" stroke-width="3"/><text x="56" y="60" font-size="13" fill="${INK}">${esc(T.cet)}</text>`;
  s += `<line x1="24" x2="48" y1="78" y2="78" stroke="${SUN}" stroke-width="3"/><text x="56" y="82" font-size="13" fill="${INK}">${esc(T.gmt)}</text>`;
  for (let m = y0; m <= y1; m += 60) {
    s += `<line x1="${l}" x2="${W - r}" y1="${Y(m)}" y2="${Y(m)}" stroke="${RULE}"/><text x="${l - 8}" y="${Y(m) + 4}" font-size="12" text-anchor="end" fill="${MUTED}">${m / 60}:00</text>`;
  }
  const ini = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  ini.forEach((d, i) => { s += `<text x="${X(d + 15)}" y="${H - 24}" font-size="12" text-anchor="middle" fill="${MUTED}">${T.meses[i]}</text>`; });
  s += `<path d="${path(vp)}" fill="none" stroke="${SUN}" stroke-width="2.5"/>`;
  s += `<path d="${path(va)}" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
  // 21 de xuño (índice 171) en cada liña
  const xi = 171;
  for (const [v, col, dy] of [[va, INK, -10], [vp, BLUE, 20]] as const) {
    s += `<circle cx="${X(xi)}" cy="${Y(v[xi])}" r="5" fill="${col === INK ? INK : SUN}"/>`;
    s += `<text x="${X(xi)}" y="${Y(v[xi]) + dy}" font-size="12" font-weight="700" text-anchor="middle" fill="${col}">21/6: ${hhmm(v[xi])}</text>`;
  }
  s += `<text x="20" y="${H - 2}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 9: calendario dos amenceres despois das 8:30 e das 9:00 en dez cidades ----------
function amencerTardio(lang: L): string {
  const T = {
    gl: { t: 'Días de 2027 nos que o sol sae tarde', a: 'Entre as 8:30 e as 9:00', b: 'Despois das 9:00', d: 'días', meses: ['X', 'F', 'M', 'A', 'M', 'X', 'X', 'A', 'S', 'O', 'N', 'D'], nota: 'Coa hora de Portugal, ningunha das dez cidades tería un só día marcado.', fonte: 'Cálculo propio (método NOAA, ±1-2 min), hora oficial actual co horario de verán da UE. Coordenadas: Wikidata.', desc: 'Gráfico: para dez cidades de oeste a leste, os días de 2027 nos que o sol sae despois das 8:30 e despois das 9:00 coa hora oficial actual; as cidades galegas acumulan máis de cen días entre outubro e febreiro, Barcelona, Valencia e Palma ningún' },
    es: { t: 'Días de 2027 en los que el sol sale tarde', a: 'Entre las 8:30 y las 9:00', b: 'Después de las 9:00', d: 'días', meses: ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'], nota: 'Con la hora de Portugal, ninguna de las diez ciudades tendría un solo día marcado.', fonte: 'Cálculo propio (método NOAA, ±1-2 min), hora oficial actual con el horario de verano de la UE. Coordenadas: Wikidata.', desc: 'Gráfico: para diez ciudades de oeste a este, los días de 2027 en los que el sol sale después de las 8:30 y después de las 9:00 con la hora oficial actual; las ciudades gallegas acumulan más de cien días entre octubre y febrero, Barcelona, Valencia y Palma ninguno' },
  }[lang];
  const lista = ['Vigo', 'Santiago', 'A Coruña', 'Ourense', 'Lugo', 'Sevilla', 'Madrid', 'Valencia', 'Barcelona', 'Palma'];
  const W = 760, l = 110, r = 70, top = 104, fila = 30, alto = 18;
  const H = top + lista.length * fila + 64;
  const X = (i: number) => l + (i / 365) * (W - l - r);
  const cw = (W - l - r) / 365;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  s += `<rect x="24" y="48" width="16" height="12" fill="${BLUE}" fill-opacity="0.35"/><text x="48" y="59" font-size="13" fill="${INK}">${esc(T.a)}</text>`;
  s += `<rect x="236" y="48" width="16" height="12" fill="${BLUE}"/><text x="260" y="59" font-size="13" fill="${INK}">${esc(T.b)}</text>`;
  const ini = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
  ini.forEach((d, i) => {
    s += `<line x1="${X(d)}" x2="${X(d)}" y1="${top - 6}" y2="${top + lista.length * fila - 6}" stroke="${RULE}"/>`;
    s += `<text x="${X(d + 15)}" y="${top - 12}" font-size="12" text-anchor="middle" fill="${MUTED}">${T.meses[i]}</text>`;
  });
  lista.forEach((n, k) => {
    const c = cidades.find((q) => q.gl === n || q.es === n)!;
    const y = top + k * fila;
    // nivel de cada día: 0 antes das 8:30, 1 despois das 8:30, 2 despois das 9:00; os días seguidos co mesmo nivel van nun só rectángulo
    const nivel = Array.from({ length: 365 }, (_, i) => {
      const m = amencer(new Date(Date.UTC(2027, 0, 1 + i, 12)), c.lat, c.lon, 'actual');
      return m > 540 ? 2 : m > 510 ? 1 : 0;
    });
    const n830 = nivel.filter((v) => v > 0).length;
    for (let i = 0; i < 365; ) {
      let j = i;
      while (j < 365 && nivel[j] === nivel[i]) j++;
      if (nivel[i] > 0) s += `<rect x="${X(i).toFixed(2)}" y="${y}" width="${((j - i) * cw).toFixed(2)}" height="${alto}" fill="${BLUE}"${nivel[i] === 2 ? '' : ' fill-opacity="0.35"'}/>`;
      i = j;
    }
    s += `<line x1="${l}" x2="${W - r}" y1="${y + alto}" y2="${y + alto}" stroke="${RULE}"/>`;
    s += `<text x="${l - 10}" y="${y + 14}" font-size="13" text-anchor="end" fill="${INK}"${c.galicia ? ' font-weight="700"' : ''}>${esc(lang === 'gl' ? c.gl : c.es)}</text>`;
    s += `<text x="${W - r + 8}" y="${y + 14}" font-size="13" fill="${INK}" font-weight="700">${n830}</text>`;
  });
  s += `<text x="${W - r + 8}" y="${top - 12}" font-size="11" fill="${MUTED}">&gt; 8:30</text>`;
  s += `<text x="20" y="${H - 30}" font-size="13" fill="${INK}">${esc(T.nota)}</text>`;
  s += `<text x="20" y="${H - 10}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 10: hora legal de España por ano, 1901-2026 (inverno e verán) ----------
// Datos: táboa de cambios de hora do Real Observatorio da Armada (desde 1918) e documento UPM 2017 (Greenwich desde 1901).
// -1 = Guerra Civil, distinta en cada zona (1936-1938; inverno de 1939, ata abril).
function horaLegal(ano: number, vera: boolean): number {
  if (ano >= 1936 && ano <= 1938) return -1;
  if (ano === 1939 && !vera) return -1;
  if (!vera) return ano >= 1940 ? 1 : 0;
  if ([1918, 1919, 1924, 1926, 1927, 1928, 1929, 1939, 1940, 1941, 1947, 1948].includes(ano)) return 1;
  if ((ano >= 1942 && ano <= 1946) || ano === 1949 || ano >= 1974) return 2;
  if (ano >= 1950) return 1;
  return 0;
}

function historia(lang: L): string {
  const T = {
    gl: { t: 'A hora legal de España, 1901-2026', inv: 'Inverno', ver: 'Verán', guerra: 'Guerra Civil: distinta en cada zona', orde: '16/3/1940: adiántase o reloxo e non se volve atrasar', nota: 'Hora de Portugal: UTC+0 no inverno e UTC+1 no verán, como España de abril de 1939 a marzo de 1940.', fonte: 'Fontes: Real Observatorio de la Armada (cambios desde 1918) e documento UPM, 2017 (hora de Greenwich desde 1901). Sen Canarias.', desc: 'Gráfico: hora legal de España cada ano de 1901 a 2026 no inverno e no verán; ata 1935 o inverno é UTC+0, de 1936 a 1939 a Guerra Civil deixa unha hora distinta en cada zona e desde 1940 é UTC+1; desde 1974 o verán é UTC+2' },
    es: { t: 'La hora legal de España, 1901-2026', inv: 'Invierno', ver: 'Verano', guerra: 'Guerra Civil: distinta en cada zona', orde: '16/3/1940: se adelanta el reloj y no se vuelve a atrasar', nota: 'Hora de Portugal: UTC+0 en invierno y UTC+1 en verano, como España de abril de 1939 a marzo de 1940.', fonte: 'Fuentes: Real Observatorio de la Armada (cambios desde 1918) y documento UPM, 2017 (hora de Greenwich desde 1901). Sin Canarias.', desc: 'Gráfico: hora legal de España cada año de 1901 a 2026 en invierno y en verano; hasta 1935 el invierno es UTC+0, de 1936 a 1939 la Guerra Civil deja una hora distinta en cada zona y desde 1940 es UTC+1; desde 1974 el verano es UTC+2' },
  }[lang];
  const A0 = 1901, A1 = 2026, n = A1 - A0 + 1;
  const W = 760, l = 84, r = 20, top = 128, alto = 34, gap = 14, H = top + 2 * alto + gap + 96;
  const cw = (W - l - r) / n;
  const X = (a: number) => l + (a - A0) * cw;
  const op = ['0.18', '0.55', '1'];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += `<text x="20" y="32" font-size="20" font-weight="800" fill="${INK}">${esc(T.t)}</text>`;
  ['UTC+0', 'UTC+1', 'UTC+2'].forEach((k, i) => {
    s += `<rect x="${24 + i * 100}" y="48" width="16" height="12" fill="${BLUE}" fill-opacity="${op[i]}"/><text x="${48 + i * 100}" y="59" font-size="13" fill="${INK}">${k}</text>`;
  });
  s += `<rect x="324" y="48" width="16" height="12" fill="${RULE}"/><text x="348" y="59" font-size="13" fill="${INK}">${esc(T.guerra)}</text>`;
  [[T.inv, false], [T.ver, true]].forEach(([nome, vera], k) => {
    const y = top + k * (alto + gap);
    for (let a = A0; a <= A1; ) {
      const v = horaLegal(a, vera as boolean);
      let b = a;
      while (b <= A1 && horaLegal(b, vera as boolean) === v) b++;
      s += `<rect x="${X(a).toFixed(2)}" y="${y}" width="${((b - a) * cw).toFixed(2)}" height="${alto}" fill="${v < 0 ? RULE : BLUE}"${v < 0 ? '' : ` fill-opacity="${op[v]}"`}/>`;
      a = b;
    }
    s += `<text x="${l - 10}" y="${y + alto / 2 + 5}" font-size="13" text-anchor="end" fill="${INK}" font-weight="700">${esc(nome as string)}</text>`;
  });
  const yb = top + 2 * alto + gap;
  for (const a of [1901, 1920, 1940, 1960, 1980, 2000, 2026]) {
    const x = X(a) + cw / 2;
    s += `<line x1="${x}" x2="${x}" y1="${yb}" y2="${yb + 5}" stroke="${MUTED}"/><text x="${x}" y="${yb + 19}" font-size="12" text-anchor="middle" fill="${MUTED}">${a}</text>`;
  }
  const x40 = X(1940);
  s += `<line x1="${x40}" x2="${x40}" y1="${top - 30}" y2="${yb}" stroke="${INK}" stroke-width="2"/>`;
  s += `<text x="${x40 + 6}" y="${top - 18}" font-size="12" font-weight="700" fill="${INK}">${esc(T.orde)}</text>`;
  s += `<text x="20" y="${H - 30}" font-size="13" fill="${INK}">${esc(T.nota)}</text>`;
  s += `<text x="20" y="${H - 10}" font-size="10" fill="${MUTED}">${esc(T.fonte)}</text></svg>`;
  return s;
}

// ---------- Figura 11: quen decide a hora oficial e quen a pode pedir ----------
// Base: CE arts. 87.2 e 149.1.12.ª, Estatuto de Galicia art. 10.1.f, Orde do 7/3/1940 e RD 236/2002 (ver fontes/marco-legal-hora-oficial.md).
function quenDecide(lang: L): string {
  const T = {
    gl: {
      t: 'Quen decide a hora de Galicia e quen a pode pedir',
      n1: 'Decide: o Estado', b1: 'Competencia exclusiva (Constitución, art. 149.1.12.ª)',
      gob: ['Goberno de España', 'Orde de 1940: adianto', 'RD 236/2002: horario', 'de verán'],
      con: ['Congreso', 'Recibe na súa Mesa', 'as proposicións de lei', 'autonómicas'],
      f1: ['solicita un', 'proxecto de lei'], f2: ['presenta unha', 'proposición de lei'],
      n2: 'Pode pedilo por unha vía formal', par: 'Parlamento de Galicia', parb: 'Constitución, art. 87.2 · Estatuto, art. 10.1.f',
      n3: 'Poden pronunciarse', xun: 'Xunta e concellos', xunb: 'Sen vía formal nas normas citadas',
      fonte: 'Fontes: Constitución, Estatuto de Galicia, Orde do 7/3/1940 e RD 236/2002 (BOE).',
      desc: 'Esquema: o Estado decide a hora oficial; o Parlamento de Galicia pode solicitar un proxecto de lei ao Goberno ou presentar unha proposición de lei no Congreso; a Xunta e os concellos poden pronunciarse, sen vía formal nas normas citadas',
    },
    es: {
      t: 'Quién decide la hora de Galicia y quién la puede pedir',
      n1: 'Decide: el Estado', b1: 'Competencia exclusiva (Constitución, art. 149.1.12.ª)',
      gob: ['Gobierno de España', 'Orden de 1940: adelanto', 'RD 236/2002: horario', 'de verano'],
      con: ['Congreso', 'Recibe en su Mesa', 'las proposiciones de ley', 'autonómicas'],
      f1: ['solicita un', 'proyecto de ley'], f2: ['presenta una', 'proposición de ley'],
      n2: 'Puede pedirlo por una vía formal', par: 'Parlamento de Galicia', parb: 'Constitución, art. 87.2 · Estatuto, art. 10.1.f',
      n3: 'Pueden pronunciarse', xun: 'Xunta y concellos', xunb: 'Sin vía formal en las normas citadas',
      fonte: 'Fuentes: Constitución, Estatuto de Galicia, Orden de 7/3/1940 y RD 236/2002 (BOE).',
      desc: 'Esquema: el Estado decide la hora oficial; el Parlamento de Galicia puede solicitar un proyecto de ley al Gobierno o presentar una proposición de ley en el Congreso; la Xunta y los concellos pueden pronunciarse, sin vía formal en las normas citadas',
    },
  }[lang];
  // Lenzo estreito e letra grande: a 390 px segue sendo lexible.
  const W = 560, H = 632, m = 20, bw = 252, x2 = W - m - bw;
  const txt = (x: number, y: number, t: string, size: number, fill: string, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  s += txt(m, 34, T.t, 19, INK, 'font-weight="800"');
  s += txt(m, 74, T.n1, 18, BLUE, 'font-weight="800"') + txt(m, 96, T.b1, 16, INK);
  [[m, T.gob], [x2, T.con]].forEach(([x, ls]) => {
    s += `<rect x="${x}" y="110" width="${bw}" height="112" fill="${BLUE}"/>`;
    (ls as string[]).forEach((t, i) => { s += txt((x as number) + 14, 138 + i * 23, t, i ? 16 : 19, PAPER, i ? '' : 'font-weight="800"'); });
  });
  // Frechas do Parlamento de Galicia cara ao Goberno e ao Congreso
  [[m + 34, T.f1], [x2 + 34, T.f2]].forEach(([x, ls]) => {
    const a = x as number;
    s += `<line x1="${a}" x2="${a}" y1="340" y2="240" stroke="${INK}" stroke-width="2"/><path d="M${a - 8} 242 L${a} 226 L${a + 8} 242 Z" fill="${INK}"/>`;
    (ls as string[]).forEach((t, i) => { s += txt(a + 16, 280 + i * 21, t, 16, INK, 'font-weight="700"'); });
  });
  s += `<rect x="${m}" y="340" width="${W - 2 * m}" height="100" fill="none" stroke="${BLUE}" stroke-width="2"/>`;
  s += txt(m + 14, 368, T.n2, 16, BLUE, 'font-weight="700"') + txt(m + 14, 396, T.par, 20, INK, 'font-weight="800"') + txt(m + 14, 422, T.parb, 16, INK);
  s += `<rect x="${m}" y="476" width="${W - 2 * m}" height="100" fill="none" stroke="${MUTED}" stroke-dasharray="5 5"/>`;
  s += txt(m + 14, 504, T.n3, 16, MUTED, 'font-weight="700"') + txt(m + 14, 532, T.xun, 20, INK, 'font-weight="800"') + txt(m + 14, 558, T.xunb, 16, INK);
  s += txt(m, H - 18, T.fonte, 13, MUTED) + '</svg>';
  return s;
}

// ---------- Figura 12: luz en Santiago nos dous solsticios con catro horarios (FAQ) ----------
function catroHorarios(lang: L): string {
  const T = {
    gl: {
      t: 'Santiago: do amencer ao solpor con catro horarios',
      d: ['21 de decembro de 2026', '21 de xuño de 2027'],
      o: ['Horario actual', 'Hora de Portugal', 'Inverno todo o ano (UTC+1)', 'Verán todo o ano (UTC+2)'],
      pide: 'o que pide a campaña', min: 'mínimo que pide', non: 'non o pide',
      fonte: 'Cálculo propio (método NOAA, ±1-2 min), en hora oficial.',
      desc: 'Gráfico: hora do amencer e do solpor en Santiago o 21 de decembro de 2026 e o 21 de xuño de 2027 con catro horarios',
    },
    es: {
      t: 'Santiago: del amanecer al atardecer con cuatro horarios',
      d: ['21 de diciembre de 2026', '21 de junio de 2027'],
      o: ['Horario actual', 'Hora de Portugal', 'Invierno todo el año (UTC+1)', 'Verano todo el año (UTC+2)'],
      pide: 'lo que pide la campaña', min: 'mínimo que pide', non: 'no lo pide',
      fonte: 'Cálculo propio (método NOAA, ±1-2 min), en hora oficial.',
      desc: 'Gráfico: hora del amanecer y del atardecer en Santiago el 21 de diciembre de 2026 y el 21 de junio de 2027 con cuatro horarios',
    },
  }[lang];
  const c = cidades.find((k) => k.gl === 'Santiago')!;
  const W = 560, m = 20, H = 720, x0 = 5 * 60, x1 = 23 * 60;
  const X = (v: number) => m + ((v - x0) / (x1 - x0)) * (W - 2 * m);
  const txt = (x: number, y: number, t: string, size: number, fill: string, extra = '') => `<text x="${x.toFixed(1)}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
  const notas = ['', T.pide, T.min, T.non];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>` + txt(m, 34, T.t, 18, INK, 'font-weight="800"');
  [new Date(Date.UTC(2026, 11, 21, 12)), new Date(Date.UTC(2027, 5, 21, 12))].forEach((d, k) => {
    const y0 = 76 + k * 318;
    s += txt(m, y0, T.d[k], 18, BLUE, 'font-weight="800"');
    for (let h = 6; h <= 22; h += 4) {
      s += `<line x1="${X(h * 60).toFixed(1)}" x2="${X(h * 60).toFixed(1)}" y1="${y0 + 14}" y2="${y0 + 264}" stroke="${RULE}"/>`;
      s += txt(X(h * 60), y0 + 283, `${h}:00`, 16, MUTED, 'text-anchor="middle"');
    }
    // «Verán todo o ano» = UTC+2: unha hora máis ca UTC+1 en calquera data.
    const ops: [number, number][] = (['actual', 'portugal', 'senVeran'] as const).map((e) => [amencer(d, c.lat, c.lon, e), solpor(d, c.lat, c.lon, e)]);
    ops.push([ops[2][0] + 60, ops[2][1] + 60]);
    ops.forEach(([a, b], i) => {
      const y = y0 + 32 + i * 60, nosa = i === 1 || i === 2;
      s += `<rect x="${m}" y="${y - 15}" width="${W - 2 * m}" height="20" fill="${PAPER}"/>`;
      s += txt(m, y, T.o[i], 16, INK, 'font-weight="700"') + (notas[i] ? txt(W - m, y, notas[i], 16, nosa ? BLUE : MUTED, 'text-anchor="end"') : '');
      s += `<rect x="${X(a).toFixed(1)}" y="${y + 7}" width="${(X(b) - X(a)).toFixed(1)}" height="25" fill="${SUN}"/>`;
      s += txt(X(a) + 7, y + 25, hhmm(a), 16, INK, 'font-weight="700"') + txt(X(b) - 7, y + 25, hhmm(b), 16, INK, 'font-weight="700" text-anchor="end"');
    });
  });
  return s + txt(m, H - 18, T.fonte, 13, MUTED) + '</svg>';
}

// ---------- Figura 13: minutos de luz gañados desde o solsticio, mañá e tarde (Santiago) ----------
// Horas oficiais de timeanddate.com (decembro 2026 - febreiro 2027), en minutos: [día, amencer, solpor].
const medra: [string, number, number][] = [
  ['12-31', 544, 1089], ['01-15', 542, 1104], ['01-31', 530, 1125], ['02-15', 511, 1145], ['02-28', 492, 1161],
];
function medran(lang: L): string {
  const T = {
    gl: { t: 'Santiago: minutos de luz gañados desde o 21/12', man: 'Pola mañá', tar: 'Pola tarde', mes: { '12': 'decembro', '01': 'xaneiro', '02': 'febreiro' }, fonte: 'Datos: timeanddate.com, inverno 2026-2027. Restas propias.', desc: 'Gráfico: minutos de luz gañados en Santiago pola mañá e pola tarde desde o 21 de decembro de 2026' },
    es: { t: 'Santiago: minutos de luz ganados desde el 21/12', man: 'Por la mañana', tar: 'Por la tarde', mes: { '12': 'diciembre', '01': 'enero', '02': 'febrero' }, fonte: 'Datos: timeanddate.com, invierno 2026-2027. Restas propias.', desc: 'Gráfico: minutos de luz ganados en Santiago por la mañana y por la tarde desde el 21 de diciembre de 2026' },
  }[lang];
  const W = 560, m = 20, top = 92, rowH = 88, H = top + medra.length * rowH + 34, zero = 60;
  const K = (W - zero - 100) / 80;
  const txt = (x: number, y: number, t: string, size: number, fill: string, extra = '') => `<text x="${x.toFixed(1)}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(t)}</text>`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(T.desc)}" ${FONT}>`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>` + txt(m, 34, T.t, 18, INK, 'font-weight="800"');
  s += `<rect x="${m}" y="51" width="14" height="14" fill="${BLUE}"/>` + txt(m + 22, 64, T.man, 16, INK);
  s += `<rect x="${m + 160}" y="51" width="14" height="14" fill="${SUN}"/>` + txt(m + 182, 64, T.tar, 16, INK);
  medra.forEach(([d, a, p], i) => {
    const y = top + i * rowH, [mm, dd] = d.split('-');
    s += txt(m, y + 16, `${Number(dd)} de ${T.mes[mm as '12' | '01' | '02']}`, 16, INK, 'font-weight="700"');
    ([[541 - a, BLUE], [p - 1082, SUN]] as [number, string][]).forEach(([v, cor], k) => {
      const yy = y + 26 + k * 25;
      s += `<rect x="${(zero + Math.min(0, v) * K).toFixed(1)}" y="${yy}" width="${(Math.abs(v) * K).toFixed(1)}" height="21" fill="${cor}"/>`;
      s += txt(zero + Math.max(0, v) * K + 8, yy + 16, `${v > 0 ? '+' : '−'}${Math.abs(v)} min`, 16, INK, 'font-weight="700"');
    });
    s += `<line x1="${zero}" x2="${zero}" y1="${y + 24}" y2="${y + 74}" stroke="${INK}"/>`;
  });
  return s + txt(m, H - 14, T.fonte, 13, MUTED) + '</svg>';
}

for (const lang of ['gl', 'es'] as const) {
  writeFileSync(`public/img/medran-os-dias-${lang}.svg`, medran(lang));
  writeFileSync(`public/img/luz-catro-horarios-${lang}.svg`, catroHorarios(lang));
  writeFileSync(`public/img/quen-decide-a-hora-${lang}.svg`, quenDecide(lang));
  writeFileSync(`public/img/hora-legal-espana-${lang}.svg`, historia(lang));
  writeFileSync(`public/img/amencer-tardio-cidades-${lang}.svg`, amencerTardio(lang));
  writeFileSync(`public/img/gradiente-amencer-${lang}.svg`, gradiente(lang));
  writeFileSync(`public/img/amencer-santiago-ano-${lang}.svg`, anual(lang));
  writeFileSync(`public/img/amencer-santiago-tres-horarios-${lang}.svg`, escenarios(lang));
  writeFileSync(`public/img/colexio-amencer-${lang}.svg`, colexio(lang));
  writeFileSync(`public/img/amencer-lisboa-santiago-${lang}.svg`, lisboa(lang));
  writeFileSync(`public/img/dia-mais-curto-${lang}.svg`, diaCurto(lang));
  writeFileSync(`public/img/santiago-inverno-${lang}.svg`, santiagoInverno(lang));
  writeFileSync(`public/img/solpor-santiago-ano-${lang}.svg`, solporAnual(lang));
}
console.log('ok');

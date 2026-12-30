/**
 * Datas da táboa «Cando volve amencer antes das 8:00» (artigo cando-empezan-a-medrar-os-dias).
 * Uso: node scripts/medran.ts [--horas]
 * O método é o de src/lib/sol.ts (NOAA completo, minutos truncados), que naceu aquí.
 */
import { cidades } from '../src/data/cidades.ts';
import { amencer, solpor, hhmm } from '../src/lib/sol.ts';

for (const n of ['Santiago', 'A Coruña', 'Vigo', 'Pontevedra', 'Lugo', 'Ourense', 'Bilbao', 'Madrid', 'Sevilla', 'Valencia', 'Barcelona', 'Palma']) {
  const c = cidades.find((k) => k.gl === n)!;
  let max = 0, oito = '', sete = '';
  // Do 26/12/2026 ao 27/3/2027: todo en UTC+1.
  for (let d = Date.UTC(2026, 11, 26); d <= Date.UTC(2027, 2, 27); d += 86_400_000) {
    const f = new Date(d + 43_200_000), a = amencer(f, c.lat, c.lon, 'actual'), p = solpor(f, c.lat, c.lon, 'actual');
    const s = `${f.getUTCDate()}/${f.getUTCMonth() + 1}`;
    max = Math.max(max, a);
    if (!oito && a <= 480) oito = s;
    if (!sete && p >= 1140) sete = s;
    if (process.argv.includes('--horas')) console.log(n, s, hhmm(a), hhmm(p));
  }
  console.log(`${n} | ${hhmm(max)} | ${oito} | ${sete}`);
}

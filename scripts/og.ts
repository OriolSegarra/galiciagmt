/**
 * Xera a imaxe Open Graph (1200×630 PNG) de cada artigo en public/og/<lang>/<slug>.png.
 * Uso: node scripts/og.ts
 *
 * O texto convértese a <path> con fontkit a partir da Schibsted Grotesk variable de
 * @fontsource-variable (con kerning), así que o resultado non depende das fontes do sistema.
 * O SVG pásase a PNG con sharp. Saída determinista: mesma entrada, mesmos bytes.
 * Se un titular non cabe en 4 liñas a 56 px, o script falla.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as fontkit from 'fontkit';
import sharp from 'sharp';
import { t, type Lang } from '../src/i18n/ui.ts';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const FONT_FILE = ROOT + 'node_modules/@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2';

const W = 1200, H = 630;
const PAPER = '#f3f0e8', INK = '#111417', BLUE = '#0d3b66', SUN = '#e8a33d', MUTED = '#62666b';
const LEFT = 72, RIGHT = 72;
const BAND_H = 90;
const BAND_Y = H - BAND_H;
const KICKER_BASE = 84;
const HEAD_TOP = 132; // altura das maiúsculas da primeira liña
const HEAD_BOTTOM = BAND_Y - 36; // límite inferior (inclúe descendentes)
const CLOCK = { cx: 1037, cy: 155, r: 88 };
const NARROW = CLOCK.cx - CLOCK.r - 40 - LEFT; // ancho dispoñible xunto ao reloxo
const WIDE = W - LEFT - RIGHT; // ancho dispoñible por debaixo do reloxo
const CLOCK_BOTTOM = CLOCK.cy + CLOCK.r + 14;
const SIZES = [92, 86, 80, 74, 68, 62, 56];
const MAX_LINES = 4;

// ---------- Fonte ----------
const font: any = (fontkit as any).openSync(FONT_FILE);
const UPM: number = font.unitsPerEm;
const CAP = font.capHeight / UPM;
const DESC = -font.descent / UPM;
const ACC = 0.2; // marxe sobre as maiúsculas para acentos (Á, É…)
const variants = new Map<number, any>();
const weight = (w: number) => {
  if (!variants.has(w)) variants.set(w, font.getVariation({ wght: w }));
  return variants.get(w);
};

const n = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

type Run = { d: string; width: number };

/** Texto → path SVG. tracking en em. Devolve o "d" e o ancho en px. */
function shape(text: string, wght: number, size: number, x: number, baseline: number, tracking = 0): Run {
  const f = weight(wght);
  const run = f.layout(text);
  const k = size / UPM;
  let pen = 0;
  let d = '';
  run.glyphs.forEach((g: any, i: number) => {
    if (g.id === 0) throw new Error(`Carácter sen glifo na fonte (subconxunto latin): «${text}»`);
    const p = run.positions[i];
    const gx = x + (pen + p.xOffset) * k;
    const gy = baseline - p.yOffset * k;
    for (const c of g.path.commands) {
      const a = c.args as number[];
      const pt = (j: number) => `${n(gx + a[j] * k)} ${n(gy - a[j + 1] * k)}`;
      switch (c.command) {
        case 'moveTo': d += `M${pt(0)}`; break;
        case 'lineTo': d += `L${pt(0)}`; break;
        case 'quadraticCurveTo': d += `Q${pt(0)} ${pt(2)}`; break;
        case 'bezierCurveTo': d += `C${pt(0)} ${pt(2)} ${pt(4)}`; break;
        case 'closePath': d += 'Z'; break;
      }
    }
    pen += p.xAdvance + (i < run.glyphs.length - 1 ? tracking * UPM : 0);
  });
  return { d, width: pen * k };
}

const widthOf = (text: string, wght: number, size: number, tracking = 0) => shape(text, wght, size, 0, 0, tracking).width;

// ---------- Titular ----------
const HEAD_W = 850;
const HEAD_TRACK = -0.03;

type Word = { text: string; blue: boolean };
type Layout = { size: number; lh: number; lines: Word[][] };

/** Marca en azul o que vai despois de ":" ou "?" (o núcleo); se non hai, a última liña. */
function words(titulo: string): Word[] {
  const ws = titulo.trim().split(/\s+/);
  const cut = ws.findIndex((w, i) => i < ws.length - 1 && /[:?]$/.test(w));
  return ws.map((w, i) => ({ text: w, blue: cut >= 0 && i > cut }));
}

function lineTop(i: number, size: number, lh: number) {
  return HEAD_TOP + i * lh - ACC * size;
}

function fit(titulo: string): Layout {
  const ws = words(titulo);
  for (const size of SIZES) {
    const lh = Math.round(size * 1.02);
    const space = widthOf(' ', HEAD_W, size);
    const maxW = (i: number) => (lineTop(i, size, lh) > CLOCK_BOTTOM ? WIDE : NARROW);
    const lines: Word[][] = [[]];
    let cur = 0;
    let ok = true;
    for (const w of ws) {
      const ww = widthOf(w.text, HEAD_W, size, HEAD_TRACK);
      const line = lines[lines.length - 1];
      const add = line.length ? space + ww : ww;
      if (cur + add <= maxW(lines.length - 1)) {
        line.push(w);
        cur += add;
      } else {
        if (!line.length || ww > maxW(lines.length)) { ok = false; break; }
        lines.push([w]);
        cur = ww;
      }
    }
    const last = HEAD_TOP + CAP * size + (lines.length - 1) * lh + DESC * size;
    if (ok && lines.length <= MAX_LINES && last <= HEAD_BOTTOM) {
      if (!ws.some((w) => w.blue) && lines.length > 1) lines[lines.length - 1].forEach((w) => (w.blue = true));
      return { size, lh, lines };
    }
  }
  throw new Error(`O titular non cabe en ${MAX_LINES} liñas a ${SIZES.at(-1)} px: «${titulo}». Acúrtao.`);
}

// ---------- SVG ----------
function svg(lang: Lang, titulo: string, seccion: string): string {
  const kicker = t(lang, `section.${seccion}` as any).toLocaleUpperCase(lang);
  const { size, lh, lines } = fit(titulo);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  s += `<rect width="${W}" height="${H}" fill="${PAPER}"/>`;
  // Antetítulo
  s += `<path fill="${MUTED}" d="${shape(kicker, 700, 20, LEFT, KICKER_BASE, 0.14).d}"/>`;
  // Reloxo de liña (como og.png)
  s += `<circle cx="${CLOCK.cx}" cy="${CLOCK.cy}" r="${CLOCK.r}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  s += `<line x1="${CLOCK.cx - 3}" y1="${CLOCK.cy}" x2="${CLOCK.cx - 49}" y2="${CLOCK.cy - 55}" stroke="${SUN}" stroke-width="5"/>`;
  s += `<line x1="${CLOCK.cx}" y1="${CLOCK.cy}" x2="${CLOCK.cx}" y2="${CLOCK.cy - 70}" stroke="${INK}" stroke-width="5"/>`;
  // Titular
  const space = widthOf(' ', HEAD_W, size);
  let ink = '', blue = '';
  lines.forEach((line, i) => {
    const base = HEAD_TOP + CAP * size + i * lh;
    let x = LEFT;
    for (const w of line) {
      const r = shape(w.text, HEAD_W, size, x, base, HEAD_TRACK);
      if (w.blue) blue += r.d; else ink += r.d;
      x += r.width + space;
    }
  });
  if (ink) s += `<path fill="${INK}" d="${ink}"/>`;
  if (blue) s += `<path fill="${BLUE}" d="${blue}"/>`;
  // Banda inferior
  s += `<rect x="0" y="${BAND_Y}" width="${W}" height="${BAND_H}" fill="${INK}"/>`;
  const fb = BAND_Y + 55;
  const g = shape('Galicia', 700, 26, LEFT, fb);
  s += `<path fill="${PAPER}" d="${g.d}"/>`;
  s += `<path fill="${PAPER}" d="${shape('GMT', 400, 26, LEFT + g.width + 14, fb).d}"/>`;
  const dom = 'galiciagmt.es';
  const dw = widthOf(dom, 400, 24);
  s += `<path fill="${PAPER}" d="${shape(dom, 400, 24, W - RIGHT - dw, fb).d}"/>`;
  s += `</svg>`;
  return s;
}

// ---------- Frontmatter mínimo ----------
function field(fm: string, key: string): string | undefined {
  const m = fm.match(new RegExp(`^${key}:\\s*(.+?)\\s*$`, 'm'));
  if (!m) return undefined;
  const v = m[1];
  if (v.startsWith('"')) return JSON.parse(v);
  if (v.startsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

/** Igual que o id do loader glob de Astro: ruta sen extensión, en minúsculas. */
const slugFromFile = (file: string) => file.replace(/\.md$/, '').toLowerCase();

let total = 0;
for (const lang of ['gl', 'es'] as Lang[]) {
  const dir = ROOT + `src/content/artigos/${lang}/`;
  const out = ROOT + `public/og/${lang}/`;
  mkdirSync(out, { recursive: true });
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const src = readFileSync(dir + file, 'utf8');
    const fm = src.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
    if (!fm) throw new Error(`Sen frontmatter: ${lang}/${file}`);
    if (field(fm, 'borrador') === 'true') continue;
    const titulo = field(fm, 'titulo');
    const seccion = field(fm, 'seccion');
    if (!titulo || !seccion) throw new Error(`Falta titulo ou seccion: ${lang}/${file}`);
    const slug = field(fm, 'slug') ?? slugFromFile(file);
    const png = await sharp(Buffer.from(svg(lang, titulo, seccion)))
      .png({ compressionLevel: 9, adaptiveFiltering: true })
      .toBuffer();
    writeFileSync(out + slug + '.png', png);
    total++;
    console.log(`og/${lang}/${slug}.png  ${Math.round(png.length / 1024)} KB`);
  }
}
console.log(`${total} imaxes xeradas.`);

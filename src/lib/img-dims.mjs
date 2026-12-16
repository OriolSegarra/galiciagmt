// Plugin hast sen dependencias: engade width/height (lidos do viewBox) ás
// imaxes SVG locais dos artigos (/img/*.svg en public/) para reservar o espazo
// antes de que carguen (evita saltos de maquetación, CLS) e marca carga diferida.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const cache = new Map();

function dims(src) {
  if (cache.has(src)) return cache.get(src);
  let out = null;
  const file = join(process.cwd(), 'public', src);
  if (existsSync(file)) {
    const head = readFileSync(file, 'utf8').slice(0, 2000);
    const tag = head.match(/<svg\b[^>]*>/)?.[0] ?? '';
    const w = tag.match(/\swidth="([\d.]+)"/)?.[1];
    const h = tag.match(/\sheight="([\d.]+)"/)?.[1];
    const vb = tag.match(/viewBox="[\d.\-]+[\s,]+[\d.\-]+[\s,]+([\d.]+)[\s,]+([\d.]+)"/);
    if (w && h) out = [Math.round(+w), Math.round(+h)];
    else if (vb) out = [Math.round(+vb[1]), Math.round(+vb[2])];
  }
  cache.set(src, out);
  return out;
}

/** Plugin hast para Sätteri (o procesador Markdown por defecto de Astro 7). */
export const imgDimsPlugin = {
  name: 'galiciagmt-img-dims',
  element: {
    filter: ['img'],
    visit(node, ctx) {
      const p = node.properties || {};
      const src = typeof p.src === 'string' ? p.src : '';
      if (!src.startsWith('/') || !src.endsWith('.svg')) return;
      const d = dims(src);
      if (d && p.width == null && p.height == null) {
        ctx.setProperty(node, 'width', d[0]);
        ctx.setProperty(node, 'height', d[1]);
      }
      if (p.loading == null) ctx.setProperty(node, 'loading', 'lazy');
      if (p.decoding == null) ctx.setProperty(node, 'decoding', 'async');
    },
  },
};

/**
 * Integración: engade o plugin ao procesador Markdown xa resolto, sen importar
 * paquetes que non estean en package.json.
 */
export default function imgDims() {
  return {
    name: 'galiciagmt-img-dims',
    hooks: {
      'astro:config:setup': ({ config, logger }) => {
        const opts = config.markdown?.processor?.options;
        if (opts && Array.isArray(opts.hastPlugins)) opts.hastPlugins.push(imgDimsPlugin);
        else logger.warn('Non se puido engadir o plugin de dimensións de imaxe ao procesador Markdown.');
      },
    },
  };
}

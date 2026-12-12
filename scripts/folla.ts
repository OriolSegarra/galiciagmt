/**
 * Xera a folla de datos imprimible (1 páxina A4, gl e es) en public/descargas/
 * a partir de src/data/folla.ts. O gráfico de amenceres calcúlase aquí con src/lib/sol.ts,
 * así que non pode desfasarse das ferramentas da web.
 * Uso: node scripts/folla.ts
 *
 * PDF con pdfkit e Helvetica (fonte estándar, sen incrustar). Saída determinista
 * (datas fixas nos metadatos). Se o contido non cabe nunha páxina, o script falla.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import PDFDocument from 'pdfkit';
import { folla, FONTES, CIDADES_GRAFICO, type ClaveFonte, type Dato } from '../src/data/folla.ts';
import { cidades } from '../src/data/cidades.ts';
import { amencer, hhmm } from '../src/lib/sol.ts';

type L = 'gl' | 'es';
const OUT = new URL('../public/descargas/', import.meta.url);
const DATA_FIXA = new Date(Date.UTC(2026, 11, 12, 0, 0, 0));
const DIA = new Date(Date.UTC(2026, 11, 21, 12));

const TINTA = '#111417';
const AZUL = '#0d3b66';
const SOL = '#e8a33d';
const GRIS = '#5b6068';
const FILETE = '#b9b4a8';

function filas(lang: L) {
  const f = CIDADES_GRAFICO.map((nome) => {
    const c = cidades.find((x) => x.es === nome);
    if (!c) throw new Error(`Cidade non atopada: ${nome}`);
    return { nome: c[lang], min: amencer(DIA, c.lat, c.lon, 'actual'), lisboa: false };
  });
  const scq = cidades.find((x) => x.es === 'Santiago')!;
  f.push({ nome: folla[lang].filaLisboa, min: amencer(DIA, scq.lat, scq.lon, 'portugal'), lisboa: true });
  return f;
}

function pdf(lang: L): Promise<Buffer> {
  const F = folla[lang];
  const M = (1.6 / 2.54) * 72;
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: M, bottom: M, left: M, right: M },
    lang: lang === 'gl' ? 'gl-ES' : 'es-ES',
    displayTitle: true,
    bufferPages: true,
    info: {
      Title: F.pdfTitulo,
      Author: 'galiciagmt.es',
      Creator: 'galiciagmt.es',
      Producer: 'PDFKit',
      CreationDate: DATA_FIXA,
      ModDate: DATA_FIXA,
    },
  });
  const chunks: Buffer[] = [];
  doc.on('data', (c: Buffer) => chunks.push(c));
  const fin = new Promise<Buffer>((res) => doc.on('end', () => res(Buffer.concat(chunks))));

  const W = doc.page.width - 2 * M;
  const X = M;

  // Numeración das fontes pola orde de aparición.
  const orde: ClaveFonte[] = [];
  const num = (k: ClaveFonte) => {
    if (!orde.includes(k)) orde.push(k);
    return orde.indexOf(k) + 1;
  };
  const refs = (ks: ClaveFonte[]) => ks.map((k) => `[${num(k)}]`).join('');

  const filete = (y: number, cor = TINTA, w = 0.6) => {
    doc.moveTo(X, y).lineTo(X + W, y).lineWidth(w).strokeColor(cor).stroke();
  };
  const seccion = (t: string) => {
    doc.moveDown(0.5);
    filete(doc.y, TINTA, 0.8);
    doc.moveDown(0.35);
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(TINTA).text(t, X, doc.y, { width: W });
    doc.moveDown(0.3);
  };

  // Cabeceira
  doc.font('Helvetica-Bold').fontSize(8).fillColor(AZUL).text(F.marca, X, M, { width: W, characterSpacing: 0.8 });
  doc.moveDown(0.3);
  doc.font('Helvetica-Bold').fontSize(24).fillColor(TINTA).text(F.titulo, X, doc.y, { width: W, lineGap: -2 });
  doc.moveDown(0.3);
  doc.font('Helvetica').fontSize(10.5).fillColor(TINTA).text(F.pedimos, X, doc.y, { width: W, lineGap: 1.5 });

  // Gráfico
  seccion(`${F.graficoTitulo} ${refs(F.graficoFontes)}`);
  const fs = filas(lang);
  const etW = 150;
  const valW = 34;
  const barX = X + etW;
  const barW = W - etW - valW;
  const ini = 7 * 60 + 30;
  const fim = 9 * 60 + 30;
  const px = (m: number) => barX + ((m - ini) / (fim - ini)) * barW;
  const rowH = 13;
  let y = doc.y + 2;
  // Liñas de referencia cada media hora
  doc.font('Helvetica').fontSize(7).fillColor(GRIS);
  for (let m = ini; m <= fim; m += 30) {
    const x = px(m);
    doc.moveTo(x, y).lineTo(x, y + rowH * fs.length).lineWidth(0.4).strokeColor(FILETE).stroke();
    doc.text(hhmm(m), x - 15, y + rowH * fs.length + 2, { width: 30, align: 'center' });
  }
  for (const f of fs) {
    const cor = f.lisboa ? AZUL : f.nome === 'Santiago' ? SOL : TINTA;
    doc
      .font(f.lisboa || f.nome === 'Santiago' ? 'Helvetica-Bold' : 'Helvetica')
      .fontSize(8.5)
      .fillColor(TINTA)
      .text(f.nome, X, y + 2, { width: etW - 6, lineBreak: false });
    doc.rect(barX, y + 3, px(f.min) - barX, rowH - 6).fillColor(cor).fill();
    doc.font('Helvetica-Bold').fontSize(8.5).fillColor(TINTA).text(hhmm(f.min), px(f.min) + 4, y + 2, { width: valW, lineBreak: false });
    y += rowH;
  }
  doc.y = y + 14;
  doc.font('Helvetica').fontSize(7.5).fillColor(GRIS).text(F.graficoNota, X, doc.y, { width: W });

  // Listas numeradas
  const lista = (ds: Dato[]) => {
    const ind = 14;
    ds.forEach((d, i) => {
      const yy = doc.y;
      doc.font('Helvetica-Bold').fontSize(9).fillColor(AZUL).text(`${i + 1}`, X, yy, { width: ind });
      doc
        .font('Helvetica')
        .fontSize(9)
        .fillColor(TINTA)
        .text(`${d.t} ${refs(d.f)}`, X + ind, yy, { width: W - ind, lineGap: 1.2 });
      doc.moveDown(0.3);
    });
  };
  seccion(F.datosTitulo);
  lista(F.datos);
  seccion(F.custosTitulo);
  lista(F.custos);

  // Fontes
  seccion(F.fontesTitulo);
  for (const [i, k] of orde.entries()) {
    doc
      .font('Helvetica')
      .fontSize(6.8)
      .fillColor(TINTA)
      .text(`[${i + 1}] ${F.titulosFontes[k]}. `, X, doc.y, { width: W, continued: true })
      .fillColor(GRIS)
      .text(FONTES[k], { link: FONTES[k], underline: false });
  }

  // Pé
  doc.moveDown(0.6);
  filete(doc.y, TINTA, 0.4);
  doc.moveDown(0.3);
  doc.font('Helvetica').fontSize(7.5).fillColor(GRIS).text(F.pe, X, doc.y, { width: W });

  const paxinas = doc.bufferedPageRange().count;
  if (paxinas !== 1) throw new Error(`folla-datos-${lang}.pdf ocupa ${paxinas} páxinas (máximo 1)`);
  doc.end();
  return fin;
}

mkdirSync(OUT, { recursive: true });
for (const lang of ['gl', 'es'] as const) {
  const p = await pdf(lang);
  writeFileSync(new URL(`folla-datos-${lang}.pdf`, OUT), p);
  console.log(`folla-datos-${lang}.pdf ${p.length} B · ${filas(lang).map((f) => `${f.nome} ${hhmm(f.min)}`).join(', ')}`);
}

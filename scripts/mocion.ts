/**
 * Xera a moción modelo descargable (.docx e .pdf, gl e es) en public/descargas/
 * a partir do texto único de src/data/mocion.ts.
 * Uso: node scripts/mocion.ts
 *
 * - .docx con `docx` (Arial 11, negro), editable en Word e LibreOffice.
 * - .pdf con `pdfkit` (Helvetica, A4, marxes de 2,5 cm). Helvetica é unha fonte estándar
 *   do PDF (codificación WinAnsi), así que non hai que incrustar ningunha e saen ben
 *   á é í ó ú ñ ª « ».
 * Os arquivos son deterministas: data fixa nos metadatos e no zip, e IDs pseudoaleatorios
 * con semente fixa, para que volver executar o script non cambie os binarios se o texto non cambia.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import {
  AlignmentType,
  Document,
  ExternalHyperlink,
  LevelFormat,
  Packer,
  Paragraph,
  TextRun,
} from 'docx';
import PDFDocument from 'pdfkit';
import { mocion, fontesDe, type Mocion } from '../src/data/mocion.ts';

type L = 'gl' | 'es';
const OUT = new URL('../public/descargas/', import.meta.url);
const DATA_FIXA = new Date(Date.UTC(2026, 11, 11, 0, 0, 0));

const T = {
  gl: {
    grupo: '[Nome do grupo municipal]',
    concello: '[Concello de …]',
    presenta:
      'presenta ao Pleno, para o seu debate e, se é o caso, aprobación, a seguinte moción:',
    lugar: 'En ……, a … de …… de 20…',
    asina: '[Sinatura]',
    lang: 'gl-ES',
  },
  es: {
    grupo: '[Nombre del grupo municipal]',
    concello: '[Ayuntamiento de …]',
    presenta:
      'presenta al Pleno, para su debate y, en su caso, aprobación, la siguiente moción:',
    lugar: 'En ……, a … de …… de 20…',
    asina: '[Firma]',
    lang: 'es-ES',
  },
} as const;

/** Parágrafos como texto plano: o texto das ligazóns queda normal e leva [n] cara á lista de fontes. */
function parrafosPlanos(m: Mocion): string[] {
  const nums = new Map(fontesDe(m).map((f, i) => [f.href, i + 1]));
  return m.motivos.map((p) =>
    p.map((a) => (typeof a === 'string' ? a : `${a.t} [${nums.get(a.href)}]`)).join(''),
  );
}

const maiuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Executa fn con Date e Math.random fixos (docx usa a data actual e nanoid). */
async function deterministico<R>(fn: () => Promise<R>): Promise<R> {
  const RealDate = Date;
  const realRandom = Math.random;
  const fixo = DATA_FIXA.getTime();
  class FixedDate extends RealDate {
    constructor(...a: unknown[]) {
      if (a.length === 0) super(fixo);
      // @ts-expect-error argumentos variables
      else super(...a);
    }
    static now() {
      return fixo;
    }
  }
  let s = 42;
  globalThis.Date = FixedDate as DateConstructor;
  Math.random = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32);
  try {
    return await fn();
  } finally {
    globalThis.Date = RealDate;
    Math.random = realRandom;
  }
}

// ---------------------------------------------------------------- DOCX
async function docx(lang: L): Promise<Buffer> {
  const m = mocion[lang];
  const t = T[lang];
  const fontes = fontesDe(m);
  const P = (text: string, o: { bold?: boolean; after?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; size?: number } = {}) =>
    new Paragraph({
      alignment: o.align,
      spacing: { after: o.after ?? 200 },
      children: [new TextRun({ text, bold: o.bold, size: o.size })],
    });

  return deterministico(async () => {
    const doc = new Document({
      title: m.titulo,
      creator: 'galiciagmt.es',
      lastModifiedBy: 'galiciagmt.es',
      description: m.nota,
      styles: {
        default: {
          document: {
            run: { font: 'Arial', size: 22, color: '000000', language: { value: t.lang } },
            paragraph: { spacing: { line: 276 } },
          },
        },
      },
      numbering: {
        config: [
          {
            reference: 'acordos',
            levels: [
              {
                level: 0,
                format: LevelFormat.DECIMAL,
                text: '%1.',
                alignment: AlignmentType.START,
                style: { paragraph: { indent: { left: 400, hanging: 400 } } },
              },
            ],
          },
        ],
      },
      sections: [
        {
          properties: {
            page: {
              size: { width: 11906, height: 16838 }, // A4
              margin: { top: 1417, bottom: 1417, left: 1417, right: 1417 }, // 2,5 cm
            },
          },
          children: [
            P(t.grupo, { after: 0 }),
            P(t.concello, { after: 240 }),
            P(t.presenta, { after: 360 }),
            P(m.titulo, { bold: true, after: 360, align: AlignmentType.CENTER }),
            P(m.exposicion, { bold: true }),
            ...parrafosPlanos(m).map((x) => P(x, { align: AlignmentType.BOTH })),
            P(m.acordosTitulo, { bold: true, after: 200 }),
            ...m.acordos.map(
              (a) =>
                new Paragraph({
                  numbering: { reference: 'acordos', level: 0 },
                  alignment: AlignmentType.BOTH,
                  spacing: { after: 160 },
                  children: [new TextRun(a)],
                }),
            ),
            new Paragraph({ spacing: { before: 400, after: 600 }, children: [new TextRun(t.lugar)] }),
            P(t.asina, { after: 600 }),
            P(m.fontesTitulo, { bold: true }),
            ...fontes.map(
              (f, i) =>
                new Paragraph({
                  spacing: { after: 120 },
                  indent: { left: 480, hanging: 480 },
                  children: [
                    new TextRun(`[${i + 1}]\t${f.t}.`),
                    new ExternalHyperlink({
                      link: f.href,
                      children: [new TextRun({ text: f.href, size: 19, break: 1 })],
                    }),
                  ],
                  tabStops: [{ type: 'left', position: 480 }],
                }),
            ),
            new Paragraph({
              spacing: { before: 360 },
              children: [new TextRun({ text: m.nota, size: 18, italics: true })],
            }),
          ],
        },
      ],
    });
    return Packer.toBuffer(doc);
  });
}

// ---------------------------------------------------------------- PDF
function pdf(lang: L): Promise<Buffer> {
  const m = mocion[lang];
  const t = T[lang];
  const fontes = fontesDe(m);
  const margin = (2.5 / 2.54) * 72; // 2,5 cm en puntos
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: margin, bottom: margin, left: margin, right: margin },
    lang: t.lang,
    displayTitle: true,
    info: {
      Title: m.titulo,
      Author: 'galiciagmt.es',
      Subject: m.nota,
      Creator: 'galiciagmt.es',
      Producer: 'PDFKit',
      CreationDate: DATA_FIXA,
      ModDate: DATA_FIXA,
    },
  });
  const chunks: Buffer[] = [];
  doc.on('data', (c: Buffer) => chunks.push(c));
  const fin = new Promise<Buffer>((res) => doc.on('end', () => res(Buffer.concat(chunks))));

  const W = doc.page.width - 2 * margin;
  const left = margin;
  const regular = () => doc.font('Helvetica').fontSize(11).fillColor('#000000');
  const bold = () => doc.font('Helvetica-Bold').fontSize(11).fillColor('#000000');
  const gap = (pt: number) => doc.moveDown(pt / 11);
  const line = 3;

  regular();
  doc.text(t.grupo, left, doc.y, { width: W });
  doc.text(t.concello, { width: W });
  gap(10);
  doc.text(t.presenta, { width: W, lineGap: line });
  gap(18);
  bold().fontSize(12).text(m.titulo, { width: W, align: 'center', lineGap: line });
  gap(18);
  bold().text(m.exposicion, { width: W });
  gap(8);
  regular();
  for (const p of parrafosPlanos(m)) {
    doc.text(p, left, doc.y, { width: W, align: 'justify', lineGap: line });
    gap(8);
  }
  gap(4);
  bold().text(m.acordosTitulo, left, doc.y, { width: W });
  gap(8);
  regular();
  const ind = 20;
  m.acordos.forEach((a, i) => {
    if (doc.y > doc.page.height - margin - 40) doc.addPage();
    const y = doc.y;
    doc.text(`${i + 1}.`, left, y, { width: ind });
    doc.text(a, left + ind, y, { width: W - ind, align: 'justify', lineGap: line });
    gap(6);
  });
  gap(18);
  doc.text(t.lugar, left, doc.y, { width: W });
  gap(30);
  doc.text(t.asina, left, doc.y, { width: W });
  gap(30);

  if (doc.y > doc.page.height - margin - 120) doc.addPage();
  bold().text(m.fontesTitulo, left, doc.y, { width: W });
  gap(8);
  const indF = 24;
  fontes.forEach((f, i) => {
    if (doc.y > doc.page.height - margin - 40) doc.addPage();
    const y = doc.y;
    regular().text(`[${i + 1}]`, left, y, { width: indF });
    doc.text(`${f.t}.`, left + indF, y, { width: W - indF });
    doc.fontSize(9.5).text(f.href, left + indF, doc.y, { width: W - indF, link: f.href, underline: false });
    gap(6);
  });
  gap(18);
  doc.font('Helvetica-Oblique').fontSize(9).fillColor('#000000').text(m.nota, left, doc.y, { width: W });

  doc.end();
  return fin;
}

mkdirSync(OUT, { recursive: true });
for (const lang of ['gl', 'es'] as const) {
  const d = await docx(lang);
  writeFileSync(new URL(`mocion-${lang}.docx`, OUT), d);
  const p = await pdf(lang);
  writeFileSync(new URL(`mocion-${lang}.pdf`, OUT), p);
  console.log(`mocion-${lang}.docx ${d.length} B · mocion-${lang}.pdf ${p.length} B`);
}

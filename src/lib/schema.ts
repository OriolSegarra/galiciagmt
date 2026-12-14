import { SITE_URL } from '../config';
import type { Lang } from '../i18n/ui';

const ORG_NAME = 'Galicia GMT';
const CTX = 'https://schema.org';

const abs = (path: string) => new URL(path, SITE_URL).toString();

/** Logo PNG cadrado (512 px, xerado desde favicon.svg): Google pide >=112 px e formato ráster. */
const LOGO = () => ({ '@type': 'ImageObject', url: abs('/logo.png'), width: 512, height: 512 });

export const orgRef = () => ({ '@type': 'Organization', name: ORG_NAME, url: SITE_URL + '/', logo: LOGO() });

export function articleSchema(o: {
  lang: Lang;
  path: string;
  titulo: string;
  entradilla: string;
  data: Date;
  actualizado?: Date;
  /** Ruta da imaxe Open Graph (1200×630). */
  image?: string;
}) {
  return {
    '@context': CTX,
    '@type': 'Article',
    headline: o.titulo,
    description: o.entradilla,
    datePublished: o.data.toISOString(),
    dateModified: (o.actualizado ?? o.data).toISOString(),
    inLanguage: o.lang,
    author: orgRef(),
    publisher: orgRef(),
    mainEntityOfPage: { '@type': 'WebPage', '@id': abs(o.path) },
    ...(o.image ? { image: { '@type': 'ImageObject', url: abs(o.image), width: 1200, height: 630 } } : {}),
  };
}

/** Limpa markdown básico a texto plano. */
function plain(md: string): string {
  return md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`]+/g, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .replace(/\s*\n\s*/g, ' ')
    .trim();
}

/** Extrae pares pregunta/resposta dos "## Título" do corpo markdown, sen engadir nada novo. */
export function faqSchema(lang: Lang, body: string) {
  const parts = body.split(/^## +/m).slice(1);
  const mainEntity = parts
    .map((p) => {
      const nl = p.indexOf('\n');
      const q = plain(p.slice(0, nl));
      const a = plain(p.slice(nl + 1));
      return { q, a };
    })
    .filter((x) => x.q && x.a)
    .map((x) => ({
      '@type': 'Question',
      name: x.q,
      acceptedAnswer: { '@type': 'Answer', text: x.a },
    }));
  return { '@context': CTX, '@type': 'FAQPage', inLanguage: lang, mainEntity };
}

export function webAppSchema(o: { lang: Lang; path: string; name: string; description: string }) {
  return {
    '@context': CTX,
    '@type': 'WebApplication',
    name: o.name,
    description: o.description,
    url: abs(o.path),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: o.lang,
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    publisher: orgRef(),
  };
}

export function homeSchema(lang: Lang, description: string) {
  const url = abs(lang === 'gl' ? '/' : '/es/');
  return [
    {
      '@context': CTX,
      '@type': 'Organization',
      name: ORG_NAME,
      url: SITE_URL + '/',
      logo: LOGO(),
      description,
    },
    {
      '@context': CTX,
      '@type': 'WebSite',
      name: ORG_NAME,
      url,
      inLanguage: lang,
      publisher: orgRef(),
    },
  ];
}

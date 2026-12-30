// Configuración global. Cambia aquí o dominio e o formulario de sinaturas.

/** URL pública da web (sen barra final). Cámbiaa cando teñas dominio propio. */
export const SITE_URL = 'https://galiciagmt.es';

/**
 * ID do formulario de Tally para "Asínao" (a parte final de https://tally.so/r/XXXXXX).
 * Mentres estea baleiro, a páxina amosa un aviso en lugar do formulario.
 */
export const TALLY_FORM_ID = 'pebMgB';

/** Lonxitude de Santiago de Compostela (graos, oeste negativo). Fonte no artigo de xeografía. */
export const SANTIAGO_LON = -8.5448;

/**
 * Ano de referencia das ferramentas (táboas mes a mes, recontos de días, gráficos anuais).
 * Fixo a propósito: os textos e artigos citan as mesmas cifras. Cámbiase a man cada decembro, revisando
 * os artigos que o nomean (ver ideas.md, FIX-3).
 */
export const ANO_DATOS = 2027;

/** Correo de contacto público. Baleiro = non se amosa. */
export const CONTACT_EMAIL = 'info@galiciagmt.es';

/**
 * PostHog (analítica sen cookies, rexión UE). A clave de proxecto é pública.
 * Baleiro = sen analítica.
 */
export const POSTHOG_KEY = 'phc_oXXBGQMkYfSkga5NfKueFrwMHJtk74fLcfkVKK5hmzeV';
export const POSTHOG_HOST = 'https://eu.i.posthog.com';

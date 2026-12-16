# Auditoría Lighthouse — 16/12/2026

Ferramenta: **Lighthouse 12.2.1** (`npx`, sen engadilo a package.json), perfil móbil por defecto (Moto G, 4G simulado), Chromium 1243 headless, contra `astro preview` do build estático. Medición local, unha corrida por páxina (non son datos de campo). Puntuacións: Rendemento / Accesibilidade / Boas prácticas / SEO.

## Antes e despois

| Páxina | Antes | Despois |
|---|---|---|
| `/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/es/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/es/herramientas/amanecer/` | 98 / 97 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/es/herramientas/amanecer/lugo/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/es/articulos/dia-mas-corto-del-ano-2026/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/es/articulos/portugal-y-canarias/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/asinao/` | 98 / 95 / 96 / 100 | 100 / 100 / 96 / 100 |
| `/es/partidos/` | 98 / 95 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/ferramentas/mapa/` | 98 / 96 / 100 / 100 | 100 / 100 / 100 / 100 |

Métricas típicas: FCP 1,8 s → 0,9 s; LCP 1,8–2,0 s → 1,2–1,5 s; CLS máx. 0,063 → 0,002. Comprobación extra só de accesibilidade (despois): `/ferramentas/amencer/`, `/artigos/`, `/mocion/`, `/prensa/`, `/ferramentas/luz/`, `/ferramentas/ano/` → 100.

## Que se corrixiu

| Ficheiro | Cambio | Motivo |
|---|---|---|
| `src/styles/global.css` | `--muted` `#6b6f74` → `#62666b` | Contraste 4,44:1 sobre papel (AA pide 4,5:1). Agora 5,08:1 (4,56:1 sobre `--paper-2`). Afectaba a kickers, pés, cabeceiras de táboa e selector de idioma en todas as páxinas. Diferenza visual mínima. |
| `public/img/*.svg`, `scripts/figuras.ts`, `src/components/AmencerEspana.astro` | Mesmo gris novo no texto das figuras e no canvas (valor de reserva) | Coherencia co token e mesmo contraste no texto das gráficas. |
| `src/components/SolarClock.astro` | A hora solar pasa de cor sol a azul, cun filete sol baixo a cifra | O acento sol sobre papel dá 1,89:1, por baixo do 3:1 de texto grande. O sol segue identificando a hora solar como filete. |
| `src/views/Sign.astro` | Números da lista de razóns en azul en vez de sol | Texto pequeno co acento sol (1,89:1). |
| `src/components/Analytics.astro` | PostHog cárgase con `import()` dinámico nun bloque aparte (revisión do CEO: sen esperar a `load`, para non perder visitas curtas) | Os ~90 KB de PostHog descargábanse e avaliábanse en todas as páxinas antes de que a páxina quedase lista (Lighthouse: 87 KB de JS sen usar). O evento `sinatura_enviada` mantense (se chega antes de cargar, queda en cola). |
| `src/layouts/Base.astro` | `preload` da fonte Schibsted Grotesk (subconxunto latin) | A fonte só se descubría tras descargar o CSS; agora pídese en paralelo. Mesmo ficheiro con hash que usa o CSS, sen descarga dobre. |
| `src/lib/img-dims.mjs` (novo), `astro.config.mjs` | Integración sen dependencias que engade ao procesador Markdown de Astro 7 (Sätteri) un plugin hast: `width`/`height` lidos do `viewBox` das SVG de `public/img/`, `loading="lazy"` e `decoding="async"` | As figuras dos artigos non tiñan dimensións e movían o texto ao cargar (CLS 0,063 en Portugal e Canarias). |
| `src/styles/global.css` | `img { height: auto }` | Para que as imaxes con `width`/`height` escalen sen deformarse. |

## Pendente e por que

- **Boas prácticas 96 en `/asinao/`**: o erro de consola é o fallo ao cargar `tally.so/widgets/embed.js`, bloqueado pola rede do contedor. En produción non debería aparecer. Non é un problema do sitio.
- **Puntuacións de rendemento e PostHog**: Lighthouse corre con `navigator.webdriver = true`, e o código xa non cargaba PostHog nese caso; agora tampouco o descarga. Tras a revisión do CEO, o módulo pídese xa ao executarse o script (diferido), non despois de `load`; a cifra de rendemento con usuarios reais pode ser algo menor ca 100. A mellora real está en FCP/LCP; o 100 exacto está algo favorecido pola medición automatizada.
- **`legacy-javascript` (8 KB)**: vén do propio paquete posthog-js; non se pode cambiar sen substituír a biblioteca.
- **`label-content-name-mismatch` no logotipo** (auditoría experimental, peso 0): o `aria-label` "Galicia GMT" e o texto visible "GaliciaGMT" (sen espazo real, separado por marxe) non coinciden letra a letra. Para arranxalo habería que meter un espazo real e cambiaría lixeiramente o logotipo; non se tocou.
- **Imaxes OG (`scripts/og.ts`)**: seguen co gris antigo; son PNG para redes, non texto da páxina, e non se rexeneraron.

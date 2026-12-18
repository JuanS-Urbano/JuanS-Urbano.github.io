// Genera la imagen para compartir (og.png) y los íconos con la tipografía real.
// Uso: node scripts/imagenes.mjs   (usa el Chromium de Playwright)
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Incrustada como data URL: desde about:blank Chromium no carga archivos locales.
const fuente = `data:font/woff2;base64,${readFileSync(
  'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2',
).toString('base64')}`;
const base = (cuerpo, estilo) => `<!doctype html><html><head><style>
@font-face{font-family:B;src:url(${fuente}) format('woff2-variations');font-weight:200 800;font-stretch:75% 100%}
html,body{margin:0}body{font-family:B;${estilo}}</style></head><body>${cuerpo}</body></html>`;

const piezas = [
  {
    archivo: 'public/og.png', ancho: 1200, alto: 630,
    html: base(
      `<div style="position:absolute;left:80px;bottom:72px;right:80px">
        <div style="font-size:132px;font-weight:700;line-height:.92;letter-spacing:-.02em;color:#ECE7E1">Juan Sebastian<br>Urbano</div>
        <div style="margin-top:36px;font-size:34px;font-weight:500;color:#A8A29A;font-variation-settings:'wdth' 92">Construyo backend con Java y Spring Boot.</div>
      </div>`,
      'width:1200px;height:630px;background:#14161A;position:relative;border-top:12px solid #D9925B;box-sizing:border-box',
    ),
  },
  ...[['public/favicon.png', 64], ['public/apple-touch-icon.png', 180]].map(([archivo, lado]) => ({
    archivo, ancho: lado, alto: lado,
    html: base(
      `<div style="width:${lado}px;height:${lado}px;display:grid;place-items:center;font-size:${Math.round(lado * 0.42)}px;font-weight:700;letter-spacing:-.01em;color:#D9925B;font-variation-settings:'wdth' 85">JSU</div>`,
      `background:#14161A;width:${lado}px;height:${lado}px`,
    ),
  })),
];

const navegador = await chromium.launch();
for (const p of piezas) {
  const pagina = await navegador.newPage({ viewport: { width: p.ancho, height: p.alto } });
  await pagina.setContent(p.html);
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.screenshot({ path: p.archivo });
  await pagina.close();
  console.log(`${p.archivo} (${p.ancho}×${p.alto})`);
}
await navegador.close();

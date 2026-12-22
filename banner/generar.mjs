/**
 * Genera el banner de fiestas en PNG a partir de banner.html.
 *
 *   node banner/generar.mjs
 *
 * Datos del entorno, igual que en el sitio y el brochure:
 *   CONTACT_PHONE_DISPLAY, CONTACT_WEB, ANIO
 */
import { chromium } from 'playwright';
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));

const DATOS = {
  __CONTACT_PHONE_DISPLAY__: process.env.CONTACT_PHONE_DISPLAY || '261 575 3964',
  __CONTACT_WEB__: process.env.CONTACT_WEB || 'jpsecuritysas.com.ar',
  __ANIO__: process.env.ANIO || String(new Date().getFullYear() + 1)
};

const plantilla = await readFile(join(AQUI, 'banner.html'), 'utf8');
let html = plantilla;
for (const [marca, valor] of Object.entries(DATOS)) html = html.replaceAll(marca, valor);

const quedan = html.match(/__[A-Z_]+__/g);
if (quedan) throw new Error(`Marcadores sin reemplazar: ${[...new Set(quedan)].join(', ')}`);

const temporal = join(AQUI, '.banner-generado.html');
await writeFile(temporal, html, 'utf8');

try {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage({
    viewport: { width: 1080, height: 1350 },
    deviceScaleFactor: 1
  });

  await pagina.goto(pathToFileURL(temporal).href, { waitUntil: 'networkidle' });
  await pagina.evaluate(() => document.fonts.ready);

  // Dos versiones: solo JP Security, y JP Security junto a Argen Security
  const versiones = [
    ['JP-Security-SAS-Felices-Fiestas.png', false],
    ['JP-Security-SAS-Argen-Security-Felices-Fiestas.png', true]
  ];

  for (const [archivo, conArgen] of versiones) {
    await pagina.evaluate((v) => {
      document.body.classList.toggle('con-argen', v);
    }, conArgen);
    await pagina.locator('.lienzo').screenshot({ path: join(AQUI, archivo) });
    console.log(`Banner generado: ${join(AQUI, archivo)}`);
  }

  await navegador.close();
} finally {
  await unlink(temporal).catch(() => {});
}

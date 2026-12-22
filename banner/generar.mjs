/**
 * Genera los banners de fiestas en PNG.
 *
 *   node banner/generar.mjs
 *
 * Datos del entorno:
 *   CONTACT_PHONE_DISPLAY, CONTACT_WEB, CONTACT_PHONE_AGEN, ANIO
 */
import { chromium } from 'playwright';
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));

const DATOS = {
  __CONTACT_PHONE_DISPLAY__: process.env.CONTACT_PHONE_DISPLAY || '261 575 3964',
  __CONTACT_WEB__: process.env.CONTACT_WEB || 'jpsecuritysas.com.ar',
  __CONTACT_PHONE_AGEN__: process.env.CONTACT_PHONE_AGEN || '261 575 3964',
  __ANIO__: process.env.ANIO || String(new Date().getFullYear() + 1)
};

/* Cada plantilla con los PNG que salen de ella. El tercer valor dice si
   el cuerpo lleva la clase con-agen (las dos marcas juntas). */
const TRABAJOS = [
  ['banner.html', 'JP-Security-SAS-Felices-Fiestas.png', false],
  ['banner.html', 'JP-Security-SAS-Agen-Security-Felices-Fiestas.png', true],
  ['banner-agen.html', 'Agen-Security-Felices-Fiestas.png', false]
];

const navegador = await chromium.launch();
const pagina = await navegador.newPage({
  viewport: { width: 1080, height: 1350 },
  deviceScaleFactor: 1
});

try {
  for (const [plantilla, archivo, conAgen] of TRABAJOS) {
    let html = await readFile(join(AQUI, plantilla), 'utf8');
    for (const [marca, valor] of Object.entries(DATOS)) html = html.replaceAll(marca, valor);

    const quedan = html.match(/__[A-Z_]+__/g);
    if (quedan) throw new Error(`${plantilla}: marcadores sin reemplazar: ${[...new Set(quedan)].join(', ')}`);

    const temporal = join(AQUI, '.banner-generado.html');
    await writeFile(temporal, html, 'utf8');

    try {
      await pagina.goto(pathToFileURL(temporal).href, { waitUntil: 'networkidle' });
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.evaluate((v) => { document.body.classList.toggle('con-agen', v); }, conAgen);
      await pagina.locator('.lienzo').screenshot({ path: join(AQUI, archivo) });
      console.log(`Banner generado: ${join(AQUI, archivo)}`);
    } finally {
      await unlink(temporal).catch(() => {});
    }
  }
} finally {
  await navegador.close();
}

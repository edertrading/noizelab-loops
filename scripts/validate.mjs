// Valida cada loop .noize con el motor real de NoizeLab (en Chromium, con Playwright):
//  - encabezado de 2 líneas:  // Nombre · Name   y   // N bpm · autor: … · CC0
//  - el código corre sin errores en engine.evaluate() y tiene al menos una capa $:
// Uso:  node scripts/validate.mjs            (motor de https://noizelab.org)
//       NOIZELAB_URL=http://127.0.0.1:8790 node scripts/validate.mjs   (motor local)
import { chromium } from 'playwright';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const BASE = (process.env.NOIZELAB_URL || 'https://noizelab.org').replace(/\/$/, '');
const ROOT = new URL('..', import.meta.url).pathname;
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    if (f.startsWith('.') || f === 'node_modules' || f === 'scripts') continue;
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p); else if (f.endsWith('.noize')) files.push(p);
  }
})(ROOT);

const errors = [];
const NAME = /^[a-z0-9][a-z0-9-]*\/[a-z0-9][a-z0-9-]*\.noize$/;
for (const f of files) {
  const rel = relative(ROOT, f), lines = readFileSync(f, 'utf8').split('\n');
  if (!NAME.test(rel)) errors.push(`${rel}: el nombre debe ser genero/nombre.noize (minúsculas, números y guiones)`);
  if (!/^\/\/ .+ · .+$/.test(lines[0] || '')) errors.push(`${rel}: la línea 1 debe ser «// Nombre en español · Name in English»`);
  if (!/^\/\/ \d+ bpm.* · autor: (IA|IA \+ .+|.+) · CC0/.test(lines[1] || '')) errors.push(`${rel}: la línea 2 debe ser «// N bpm · autor: … · CC0 …» (autor: IA, IA + Nombre, o tu nombre)`);
}

const browser = await chromium.launch();
const page = await browser.newPage();
const engineSrc = await (await fetch(BASE + '/code/engine.js')).text();
await page.goto(BASE + '/robots.txt');   // mismo origen que los samples (manifest.json)
await page.addScriptTag({ content: engineSrc });
for (const f of files) {
  const rel = relative(ROOT, f), code = readFileSync(f, 'utf8');
  const r = await page.evaluate(async ({ code, samples }) => {
    const eng = NLCode.createEngine({ ctx: new OfflineAudioContext(2, 44100, 44100), destination: null, samples });
    await eng.samplesReady;
    const out = eng.evaluate(code);
    return { ok: out.ok, layers: out.layers, error: out.error && String(out.error.message || out.error) };
  }, { code, samples: BASE + '/code/samples/vcsl/' });
  if (!r.ok) errors.push(`${rel}: el motor dio un error: ${r.error}`);
  else if (!r.layers) errors.push(`${rel}: no tiene ninguna capa $:`);
  else console.log(`✓ ${rel} (${r.layers} capas)`);
}
await browser.close();
if (errors.length) { console.error('\n' + errors.map(e => '✗ ' + e).join('\n')); process.exit(1); }
console.log(`\n${files.length} loops válidos.`);

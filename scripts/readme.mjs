// Regenera la tabla de loops del README a partir de los archivos .noize (entre los marcadores).
// Uso: node scripts/readme.mjs          → escribe README.md
//      node scripts/readme.mjs --check  → falla si el README no está al día (lo usa la prueba automática)
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
const ROOT = new URL('..', import.meta.url).pathname;
const rows = [];
for (const g of readdirSync(ROOT).sort()) {
  const d = join(ROOT, g);
  if (g.startsWith('.') || g === 'node_modules' || g === 'scripts' || !statSync(d).isDirectory()) continue;
  for (const f of readdirSync(d).sort()) {
    if (!f.endsWith('.noize')) continue;
    const [l1 = '', l2 = ''] = readFileSync(join(d, f), 'utf8').split('\n');
    const [es, en] = l1.replace(/^\/\/\s*/, '').split(' · ');
    const bpm = (/(\d+) bpm/.exec(l2) || [])[1] || '';
    const autor = (/autor: ([^·]+)/.exec(l2) || [])[1]?.trim() || '';
    const path = relative(ROOT, join(d, f)).replace(/\.noize$/, '');
    rows.push(`| ${g} | **${es}** · ${en || ''} | ${bpm} | ${autor} | [▶ Abrir en NoizeLab](https://noizelab.org/code/?loop=${path}) · [código](${path}.noize) |`);
  }
}
const table = ['| Género · Genre | Loop | BPM | Autor · Author | |', '|---|---|---|---|---|', ...rows].join('\n');
const file = join(ROOT, 'README.md'), md = readFileSync(file, 'utf8');
const out = md.replace(/<!-- loops:inicio -->[\s\S]*<!-- loops:fin -->/, `<!-- loops:inicio -->\n${table}\n<!-- loops:fin -->`);
if (process.argv.includes('--check')) {
  if (out !== md) { console.error('✗ El README no está al día: corre «node scripts/readme.mjs» y sube el cambio.'); process.exit(1); }
  console.log('✓ README al día'); process.exit(0);
}
writeFileSync(file, out);
console.log(`README: ${rows.length} loops.`);

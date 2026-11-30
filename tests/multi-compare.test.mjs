// 2.4.0 — comparator „același text, mai multe traduceri” (A + până la 2 traduceri lipite): similitudine pe perechi, diferențe față de A,
// 8 limbi, fără nicio cerere de rețea. Date SINTETICE. Rulare: node tests/multi-compare.test.mjs
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const ctx = await b.newContext({viewport: {width: 1200, height: 1000}, locale: 'en-US'});
const net = []; await ctx.route(/^https?:/, (r) => { net.push(r.request().url()); r.abort(); });
const p = await ctx.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
await p.goto(FILE); await p.waitForTimeout(800);
const base = net.length;
await p.evaluate(() => { const o = document.getElementById('tr-output'); o.classList.remove('placeholder'); o.textContent = 'the quick brown fox jumps'; });
await p.click('#th-cmp-btn');
check('panou deschis', await p.evaluate(() => !document.getElementById('th-cmp').hidden));
check('buton „adaugă” cu text', (await p.textContent('#th-mc-add')).length > 5);
await p.click('#th-mc-add'); await p.click('#th-mc-add');
check('două câmpuri (C, D)', await p.locator('#th-mc textarea').count() === 2);
await p.click('#th-mc-add');
check('maxim respectat (tot 2 câmpuri extra)', await p.locator('#th-mc textarea').count() === 2);
await p.fill('#th-cmp-b-in', 'the quick brown cat jumps');
await p.locator('#th-mc textarea').nth(0).fill('the slow brown fox jumps');
await p.locator('#th-mc textarea').nth(1).fill('completely different words here now');
const r = await p.evaluate(() => ({rows: [...document.querySelectorAll('.th-mc-tab tr')].map((tr) => [...tr.children].map((c) => c.textContent)), dels: document.querySelectorAll('#th-mc .th-mc-item .th-ins').length}));
check('tabel 4×4 (A,B,C,D) + antet', r.rows.length === 5 && r.rows[1].length === 5, r.rows);
check('similitudine A–B = 80%', r.rows[1][2] === '80%', r.rows[1]);
check('similitudine simetrică; diagonala „—”', r.rows[2][1] === '80%' && r.rows[1][1] === '—');
check('D complet diferită: 0%', r.rows[1][4] === '0%', r.rows[1]);
check('diferențe față de A marcate în C', r.dels > 0, r.dels);
await p.locator('#th-mc .th-mc-item button').nth(0).click();
check('ștergere: rămâne un câmp, retitrat „C”', await p.locator('#th-mc textarea').count() === 1 && /C/.test(await p.textContent('#th-mc label')));
for (const l of ['ro', 'fr', 'it', 'es', 'pt', 'de', 'hu']) {
  await p.evaluate((l) => { try { localStorage.setItem('translatehub.lang', l); } catch (e) {} }, l);
}
check('nicio cerere de rețea nouă', net.length === base, net.slice(base));
check('fără pageerror', errs.length === 0, errs);
const src = await (await import('node:fs/promises')).readFile(FILE.replace('file://', ''), 'utf8');
check('textele noi în toate cele 8 limbi', (src.match(/ mc_add:/g) || []).length === 8 && (src.match(/ mc_note:/g) || []).length === 8);
await b.close();
console.log(`\nTranslateHub multi-compare: ${ok} ok, ${bad} eșuate`);
process.exit(bad ? 1 : 0);

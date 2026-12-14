// Captures de travail : node _suivi/voir.mjs <chemin> <largeur>x<hauteur> [defilement en px...] [--souris x,y] [--attente ms]
import { demarrerServeur } from '../_audit/serveur.mjs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('/usr/local/lib/node_modules_global/playwright');
const args = process.argv.slice(2);
const chemin = args[0] || '/';
const [w, h] = (args[1] || '1440x900').split('x').map(Number);
const souris = (args.find((a) => a.startsWith('--souris=')) || '').split('=')[1];
const attente = +((args.find((a) => a.startsWith('--attente=')) || '').split('=')[1] || 3200);
const positions = args.slice(2).filter((a) => /^\d+$/.test(a) || /^[.#]/.test(a));
const nom = (args.find((a) => a.startsWith('--nom=')) || '').split('=')[1] || 'capture';
const srv = await demarrerServeur(process.cwd());
const base = srv.adresse;
const navig = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const tel = w < 761;
const ctx = await navig.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: tel, isMobile: tel });
const page = await ctx.newPage();
const erreurs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.text()); });
page.on('pageerror', (e) => erreurs.push('PAGE ' + e.message));
await page.goto(`${base}${chemin}`, { waitUntil: 'load' });
await page.waitForTimeout(attente);
if (souris) { const [x, y] = souris.split(',').map(Number); await page.mouse.move(x, y, { steps: 8 }); await page.waitForTimeout(700); }
const liste = positions.length ? positions.map((p) => (/^\d+$/.test(p) ? +p : p)) : [0];
for (const [i, y] of liste.entries()) {
  if (typeof y === 'string') { await page.evaluate((s) => { const e = document.querySelector(s); if (e) window.scrollTo(0, e.getBoundingClientRect().top + scrollY - 70); }, y); } else await page.evaluate((y) => window.scrollTo(0, y), +y);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `_suivi/captures/${nom}-${w}-${i}.jpg`, quality: 70, type: 'jpeg' });
}
console.log(JSON.stringify({ erreurs: erreurs.slice(0, 12), hauteur: await page.evaluate(() => document.documentElement.scrollHeight), webgl: await page.evaluate(() => document.documentElement.className) }));
await navig.close(); await srv.fermer();
process.exit(0);

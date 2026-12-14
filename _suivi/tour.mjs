// Tour complet : node _suivi/tour.mjs <largeur>x<hauteur> [pages...]  -> captures écran par écran + planche par page
import { demarrerServeur } from '../_audit/serveur.mjs';
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const req = createRequire(import.meta.url);
const { chromium } = req('/usr/local/lib/node_modules_global/playwright');
const sharp = req('/usr/local/lib/node_modules_global/sharp');
const [w, h] = (process.argv[2] || '1440x900').split('x').map(Number);
const pages = process.argv.slice(3).length ? process.argv.slice(3) : ['/', '/boutique', '/atelier', '/sur-mesure', '/contact', '/404'];
const srv = await demarrerServeur(process.cwd());
const navig = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const tel = w < 761;
const dossier = '_suivi/tour';
mkdirSync(dossier, { recursive: true });
for (const p of pages) {
  const ctx = await navig.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: tel, isMobile: tel });
  const page = await ctx.newPage();
  const err = [];
  page.on('pageerror', (e) => err.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') err.push(m.text()); });
  await page.goto(srv.adresse + p, { waitUntil: 'load' });
  await page.waitForTimeout(4200);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  const pas = Math.round(h * 0.85);
  const fichiers = [];
  let i = 0;
  for (let y = 0; y < H; y += pas) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), y);
    await page.waitForTimeout(1300);
    const f = `${dossier}/${(p.replace(/\W/g, '') || 'accueil')}-${w}-${String(i).padStart(2, '0')}.jpg`;
    await page.screenshot({ path: f, type: 'jpeg', quality: 72 });
    fichiers.push(f); i++;
    if (i > 30) break;
  }
  const col = tel ? 6 : 4;
  const tw = tel ? 260 : 480, th = Math.round(tw * h / w);
  const lignes = Math.ceil(fichiers.length / col);
  const comp = await Promise.all(fichiers.map(async (f, k) => ({ input: await sharp(f).resize(tw, th).toBuffer(), left: (k % col) * (tw + 8), top: Math.floor(k / col) * (th + 8) })));
  await sharp({ create: { width: col * (tw + 8), height: lignes * (th + 8), channels: 3, background: '#888' } }).composite(comp).jpeg({ quality: 78 }).toFile(`${dossier}/planche-${(p.replace(/\W/g, '') || 'accueil')}-${w}.jpg`);
  console.log(p, 'hauteur', H, 'écrans', fichiers.length, err.length ? 'ERREURS ' + err.slice(0, 3).join(' | ') : '');
  await ctx.close();
}
await navig.close(); await srv.fermer(); process.exit(0);

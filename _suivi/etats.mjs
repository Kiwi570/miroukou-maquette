// États interactifs : node _suivi/etats.mjs  -> _suivi/captures/etat-*.jpg
import { demarrerServeur } from '../_audit/serveur.mjs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('/usr/local/lib/node_modules_global/playwright');
const srv = await demarrerServeur(process.cwd());
const B = srv.adresse;
const nav = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
const ctxDe = async (w, h) => { const tel = w < 761; return nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: tel, isMobile: tel }); };
const cap = (p, n) => p.screenshot({ path: `_suivi/captures/etat-${n}.jpg`, type: 'jpeg', quality: 72 });
const att = (p, ms) => p.waitForTimeout(ms);
const errs = [];
// Téléphone
{
  const ctx = await ctxDe(390, 844); const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(B + '/', { waitUntil: 'load' }); await att(p, 4000);
  await p.locator('.menu-bouton, [data-menu-bouton], button:has-text("Menu")').first().click(); await att(p, 900); await cap(p, 'menu-390');
  await p.keyboard.press('Escape'); await att(p, 700);
  await p.goto(B + '/boutique', { waitUntil: 'load' }); await att(p, 3500);
  const aj = p.locator('.chapitre [data-ajouter]');
  await aj.nth(0).scrollIntoViewIfNeeded(); await aj.nth(0).click(); await att(p, 600); await cap(p, 'ajout-390');
  await aj.nth(5).scrollIntoViewIfNeeded(); await aj.nth(5).click(); await att(p, 900);
  await p.locator('[data-panier-ouvrir]:visible').first().click(); await att(p, 900); await cap(p, 'panier-390');
  await p.keyboard.press('Escape'); await att(p, 600);
  await p.locator('button[data-filtre-coll="mer"]').click(); await att(p, 900); await cap(p, 'filtre-mer-390');
  await p.goto(B + '/', { waitUntil: 'load' }); await att(p, 3500);
  const f = p.locator('.badge-face').nth(1); await f.scrollIntoViewIfNeeded(); await att(p, 1800); await f.click(); await att(p, 900); await cap(p, 'badge-390');
  await p.goto(B + '/contact', { waitUntil: 'load' }); await att(p, 3500);
  const btn = p.locator('form [type="submit"]').first(); await btn.scrollIntoViewIfNeeded(); await btn.click(); await att(p, 700); await cap(p, 'contact-erreurs-390');
  await p.fill('input[name="prenom"], #prenom', 'Paul').catch(() => {});
  await p.fill('input[name="nom"], #nom', 'Martin').catch(() => {});
  await p.fill('input[type="email"]', 'paul@exemple.fr');
  await p.fill('textarea', 'Bonjour, je voudrais un carnet Renard.');
  await btn.click(); await att(p, 1200); await cap(p, 'contact-envoye-390');
  await p.goto(B + '/page-inconnue', { waitUntil: 'load' }); await att(p, 3500); await cap(p, '404-390');
  await ctx.close();
}
// Ordinateur
{
  const ctx = await ctxDe(1440, 900); const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(B + '/boutique', { waitUntil: 'load' }); await att(p, 3500);
  const aj = p.locator('.chapitre [data-ajouter]');
  for (const i of [0, 3, 8]) { await aj.nth(i).scrollIntoViewIfNeeded(); await aj.nth(i).click(); await att(p, 700); }
  await p.locator('[data-panier-ouvrir]:visible').first().click(); await att(p, 900); await cap(p, 'panier-1440');
  await p.keyboard.press('Escape'); await att(p, 500);
  await p.goto(B + '/', { waitUntil: 'load' }); await att(p, 4200);
  await p.mouse.move(1000, 300, { steps: 10 }); await att(p, 900); await cap(p, 'moment-1440');
  await p.locator('[data-couv="seiches"]').click().catch(() => {}); await att(p, 1500); await cap(p, 'moment-seiches-1440');
  await p.goto(B + '/contact', { waitUntil: 'load' }); await att(p, 3500); await cap(p, 'contact-1440');
  await ctx.close();
}
console.log(JSON.stringify(errs));
await nav.close(); await srv.fermer(); process.exit(0);

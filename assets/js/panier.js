/* Panier simulé, le même sur toutes les pages et dans tous les onglets (stockage local + événement storage).
   Prix en centimes. Tiroir : rôle dialog, focus gardé dedans puis rendu au bouton, Échap et le voile ferment.
   L'article ajouté s'envole jusqu'au bouton du panier visible (module envol). Rien n'est commandé ni payé. */
import { envol } from './modules/envol/module.js?v=4';
import { suivre, lacher } from './socle/index.js?v=4';

const CLE = 'miroukou-panier';
const SEUIL_OFFERT = 1500; // marque-page offert dès 15 € d'achat (offre du site)
const euros = (c) => (c / 100).toFixed(2).replace('.', ',') + ' €';
const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

function lire() {
  try {
    const v = JSON.parse(localStorage.getItem(CLE) || '[]');
    if (!Array.isArray(v)) throw new Error('forme');
    return v.filter((l) => l && typeof l.id === 'string' && Number.isFinite(l.prix) && l.qte > 0).map((l) => ({ ...l, qte: Math.min(99, Math.round(l.qte)) }));
  } catch (e) { try { localStorage.removeItem(CLE); } catch (x) { /* stockage refusé */ } return []; }
}
let lignes = lire();
const ecrire = () => { try { localStorage.setItem(CLE, JSON.stringify(lignes)); } catch (e) { /* le panier tient le temps de la page */ } };

export function initPanier() {
  const tiroir = document.querySelector('[data-panier]');
  if (!tiroir) return;
  const corps = tiroir.querySelector('[data-panier-corps]');
  const total = tiroir.querySelector('[data-panier-total]');
  const offert = tiroir.querySelector('[data-panier-offert]');
  const annonce = tiroir.querySelector('[data-panier-annonce]');
  const simule = tiroir.querySelector('[data-panier-simule]');
  const commander = tiroir.querySelector('[data-panier-commander]');
  const T = JSON.parse(tiroir.querySelector('[data-panier-textes]').textContent);
  let retour = null;
  let avant = lignes.reduce((x, l) => x + l.prix * l.qte, 0);
  /* Le marque-page est gagné : une pluie de petits cœurs part du bouton du panier. */
  function coeurs() {
    const b = [...document.querySelectorAll('[data-panier-ouvrir]')].find((x) => x.offsetParent !== null);
    if (!b || !window.gsap) return;
    const r = b.getBoundingClientRect();
    for (let i = 0; i < 12; i++) {
      const c = document.createElement('span'); c.className = 'coeur-vol'; c.setAttribute('aria-hidden', 'true');
      c.style.left = `${r.left + r.width / 2}px`; c.style.top = `${r.top + r.height / 2}px`;
      document.body.appendChild(c);
      const a = (i / 12) * Math.PI * 2, d = 40 + Math.random() * 50;
      window.gsap.fromTo(c, { x: 0, y: 0, scale: .4, opacity: 1, rotate: -45 }, { x: Math.cos(a) * d, y: Math.sin(a) * d + 40, scale: 1, opacity: 0, rotate: -45, duration: 1.1 + Math.random() * .4, ease: 'power2.out', onComplete: () => c.remove() });
    }
  }

  const somme = () => lignes.reduce((s, l) => s + l.prix * l.qte, 0);
  const nombre = () => lignes.reduce((s, l) => s + l.qte, 0);

  function rendre() {
    const n = nombre();
    document.querySelectorAll('[data-panier-compte]').forEach((el) => { el.textContent = String(n); });
    document.querySelectorAll('[data-panier-ouvrir]').forEach((b) => b.setAttribute('aria-label', `Panier, ${n} article${n > 1 ? 's' : ''}`));
    corps.innerHTML = lignes.length
      ? lignes.map((l) => `<div class="panier-ligne" data-ligne="${esc(l.id)}">
          <img src="${esc(l.image)}" alt="" width="64" height="64" loading="lazy">
          <div><p><strong>${esc(l.nom)}</strong></p><p>${euros(l.prix)}</p>
            <div class="panier-qte"><button type="button" data-moins aria-label="Un de moins : ${esc(l.nom)}">−</button><span aria-live="polite">${l.qte}</span><button type="button" data-plus aria-label="Un de plus : ${esc(l.nom)}">+</button></div></div>
          <button type="button" class="panier-retirer" data-retirer>${esc(T.retirer)}</button>
        </div>`).join('')
      : `<p class="panier-vide">${esc(T.vide)}</p>`;
    const s = somme();
    total.textContent = euros(s);
    const atteint = s >= SEUIL_OFFERT;
    offert.textContent = atteint ? T.offertOk : `${T.offert}${s ? ` : encore ${euros(SEUIL_OFFERT - s)}` : ''}`;
    offert.classList.toggle('atteint', atteint);
    if (atteint && avant < SEUIL_OFFERT) { coeurs(); annonce.textContent = T.offertOk; }
    avant = s;
    commander.hidden = !lignes.length;
    offert.style.setProperty('--p', String(Math.min(1, s / SEUIL_OFFERT)));
    /* Un article déjà au panier : son bouton le dit, et un clic ouvre le panier (la quantité se règle dans le tiroir). */
    document.querySelectorAll('[data-ajouter]').forEach((b) => {
      const dedans = lignes.some((l) => l.id === b.dataset.ajouter);
      if (!b.dataset.libelle) { b.dataset.libelle = b.textContent.trim(); b.dataset.aria = b.getAttribute('aria-label') || ''; }
      b.classList.toggle('ajoute', dedans);
      b.textContent = dedans ? T.auPanier : b.dataset.libelle;
      if (dedans) b.setAttribute('aria-label', `${T.voirPanier} : ${b.dataset.nom}`);
      else if (b.dataset.aria) b.setAttribute('aria-label', b.dataset.aria); else b.removeAttribute('aria-label');
    });
  }

  function ajouter(b) {
    lignes = lire();
    const id = b.dataset.ajouter, prix = Math.round(parseFloat(String(b.dataset.prix).replace(',', '.')) * 100);
    const l = lignes.find((x) => x.id === id);
    if (l) l.qte = Math.min(99, l.qte + 1); else lignes.push({ id, nom: b.dataset.nom, prix, qte: 1, image: b.dataset.image || '' });
    ecrire(); rendre();
    annonce.textContent = `${b.dataset.nom} ${T.ajoute}. ${nombre()} article${nombre() > 1 ? 's' : ''}.`;
    const carte = b.closest('[data-envol-carte]');
    envol({ depuis: carte ? carte.querySelector('img') : b, vers: '[data-envol-cible]' });
  }

  const focusables = () => [...tiroir.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.hidden && x.offsetParent !== null);
  function ouvrir(depuis) {
    retour = depuis || document.activeElement;
    simule.hidden = true;
    tiroir.hidden = false;
    document.documentElement.classList.add('panier-ouvert');
    document.querySelectorAll('body > :not([data-panier]):not(script)').forEach((el) => { el.inert = true; });
    suivre && suivre(tiroir);
    requestAnimationFrame(() => { tiroir.classList.add('ouvert'); (tiroir.querySelector('.panier-fermer') || tiroir).focus(); });
  }
  function fermer() {
    if (tiroir.hidden) return;
    tiroir.classList.remove('ouvert');
    document.documentElement.classList.remove('panier-ouvert');
    document.querySelectorAll('body > [inert]').forEach((el) => { el.inert = false; });
    lacher && lacher(tiroir);
    setTimeout(() => { tiroir.hidden = true; }, 420);
    if (retour && retour.focus) retour.focus();
  }

  document.addEventListener('click', (e) => {
    const aj = e.target.closest('[data-ajouter]');
    if (aj) { e.preventDefault(); if (aj.classList.contains('ajoute')) ouvrir(aj); else ajouter(aj); return; }
    const ouv = e.target.closest('[data-panier-ouvrir]');
    if (ouv) { e.preventDefault(); ouvrir(ouv); return; }
    if (e.target.closest('[data-panier-fermer]')) { fermer(); return; }
    const ligne = e.target.closest('[data-ligne]');
    if (ligne) {
      const l = lignes.find((x) => x.id === ligne.dataset.ligne); if (!l) return;
      if (e.target.closest('[data-plus]')) l.qte = Math.min(99, l.qte + 1);
      else if (e.target.closest('[data-moins]')) l.qte -= 1;
      else if (e.target.closest('[data-retirer]')) l.qte = 0;
      else return;
      const garde = e.target.closest('[data-plus]') ? '[data-plus]' : e.target.closest('[data-moins]') ? '[data-moins]' : null;
      lignes = lignes.filter((x) => x.qte > 0); ecrire(); rendre();
      const meme = garde && corps.querySelector(`[data-ligne="${CSS.escape(l.id)}"] ${garde}`);
      (meme || tiroir.querySelector('.panier-fermer')).focus();
    }
  });
  commander.addEventListener('click', () => {
    lignes = []; ecrire(); rendre();
    simule.hidden = false; simule.focus();
  });
  tiroir.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); if (!f.length) return;
    const premier = f[0], dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  });
  window.addEventListener('storage', (e) => { if (e.key === CLE) { lignes = lire(); rendre(); } });
  window.addEventListener('pageshow', () => { lignes = lire(); rendre(); });
  rendre();
}

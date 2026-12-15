/* Boutique : les articles sont rangés en chapitres, un par collection. Filtres par collection et par type d'article, gardés
   dans l'adresse (?collection=mer&type=carnets) pour partager une sélection ; un chapitre sans article visible se replie.
   Les fiches réapparaissent en fondu seulement (aucun déplacement), puis les positions sont recalculées. */
import { rafraichir } from './socle/index.js?v=4';

export function initBoutique() {
  const grille = document.querySelector('[data-grille]');
  if (!grille) return;
  const items = [...grille.querySelectorAll('li[data-collection]')];
  const chapitres = [...grille.querySelectorAll('[data-chapitre]')];
  const boutons = [...document.querySelectorAll('button[data-filtre-coll]')];
  const select = document.querySelector('[data-filtre-type]');
  const compte = document.querySelector('[data-compte]');
  const aucun = document.querySelector('[data-aucun]');
  const section = grille.closest('section');
  const params = new URLSearchParams(location.search);
  let coll = params.get('collection') || 'tout', type = params.get('type') || 'tout';
  if (!boutons.some((b) => b.dataset.filtreColl === coll)) coll = 'tout';
  if (![...select.options].some((o) => o.value === type)) type = 'tout';

  /* Une rubrique vide pour le choix en cours est grisée. */
  function griser() {
    boutons.forEach((b) => {
      const k = b.dataset.filtreColl;
      const n = items.filter((li) => (k === 'tout' || li.dataset.collection === k) && (type === 'tout' || li.dataset.type === type)).length;
      b.classList.toggle('filtre-vide', n === 0);
    });
    [...select.options].forEach((o) => {
      const n = items.filter((li) => (coll === 'tout' || li.dataset.collection === coll) && (o.value === 'tout' || li.dataset.type === o.value)).length;
      o.disabled = n === 0 && o.value !== type;
    });
  }
  function appliquer(anime) {
    let n = 0;
    items.forEach((li) => {
      const ok = (coll === 'tout' || li.dataset.collection === coll) && (type === 'tout' || li.dataset.type === type);
      li.hidden = !ok; if (ok) n++;
      if (ok && anime && window.gsap) window.gsap.fromTo(li, { opacity: 0 }, { opacity: 1, duration: .45, ease: 'power1.out', clearProps: 'opacity' });
    });
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtreColl === coll)));
    select.value = type;
    compte.textContent = String(n);
    chapitres.forEach((ch) => {
      const vus = [...ch.querySelectorAll('li[data-collection]')].filter((li) => !li.hidden).length;
      const etait = ch.hidden;
      ch.hidden = vus === 0;
      const n = ch.querySelector('[data-chapitre-compte]'); if (n) n.textContent = String(vus);
      if (!ch.hidden && etait && anime && window.gsap) window.gsap.fromTo(ch.querySelector('.chapitre-tete'), { opacity: 0 }, { opacity: 1, duration: .5, clearProps: 'opacity' });
    });
    aucun.hidden = n > 0;
    griser();
    const u = new URL(location.href);
    coll === 'tout' ? u.searchParams.delete('collection') : u.searchParams.set('collection', coll);
    type === 'tout' ? u.searchParams.delete('type') : u.searchParams.set('type', type);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    if (anime) {
      rafraichir();
      /* La grille a raccourci : on ramène le haut de la grille à l'écran, sans à-coup. */
      const barre = document.querySelector('[data-filtres]');
      const entete = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 0;
      const cible = grille.getBoundingClientRect().top - (barre ? barre.offsetHeight : 0) - entete - 12;
      if (cible < 0 || section.getBoundingClientRect().top < 0) window.scrollTo({ top: Math.max(0, window.scrollY + cible), behavior: 'auto' });
    }
  }
  boutons.forEach((b) => b.addEventListener('click', () => { coll = b.dataset.filtreColl; appliquer(true); }));
  select.addEventListener('change', () => { type = select.value; appliquer(true); });
  appliquer(false);
}

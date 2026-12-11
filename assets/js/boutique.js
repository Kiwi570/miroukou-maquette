/* Boutique : filtres par collection et par article, gardés dans l'adresse (?collection=mer&type=carnets) pour partager une
   sélection. Les fiches réapparaissent en fondu seulement (aucun déplacement), puis les positions sont recalculées. */
import { rafraichir } from './socle/index.js?v=2';

export function initBoutique() {
  const grille = document.querySelector('[data-grille]');
  if (!grille) return;
  const items = [...grille.children];
  const boutons = [...document.querySelectorAll('button[data-filtre-coll]')];
  const select = document.querySelector('[data-filtre-type]');
  const compte = document.querySelector('[data-compte]');
  const aucun = document.querySelector('[data-aucun]');
  const section = grille.closest('section');
  const intros = [...document.querySelectorAll('[data-coll-intro]')];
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
    intros.forEach((d) => { const ok = d.dataset.collIntro === coll; if (ok && d.hidden && anime && window.gsap) window.gsap.fromTo(d, { opacity: 0 }, { opacity: 1, duration: .5, clearProps: 'opacity' }); d.hidden = !ok; });
    aucun.hidden = n > 0;
    griser();
    const u = new URL(location.href);
    coll === 'tout' ? u.searchParams.delete('collection') : u.searchParams.set('collection', coll);
    type === 'tout' ? u.searchParams.delete('type') : u.searchParams.set('type', type);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    if (anime) {
      rafraichir();
      /* La grille a raccourci : on ramène le haut de la grille à l'écran, sans à-coup. */
      const haut = section.getBoundingClientRect().top;
      if (haut < 0) window.scrollTo({ top: window.scrollY + haut - 8, behavior: 'auto' });
    }
  }
  boutons.forEach((b) => b.addEventListener('click', () => { coll = b.dataset.filtreColl; appliquer(true); }));
  select.addEventListener('change', () => { type = select.value; appliquer(true); });
  appliquer(false);
}

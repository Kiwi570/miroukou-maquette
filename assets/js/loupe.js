/* Loupe des articles : un clic sur la photo d'une fiche (ou sur son bouton loupe) ouvre la photo en grand, avec le nom,
   la collection, le prix et le même bouton Ajouter. La photo grandit depuis sa place dans la fiche (FLIP). Échap, le voile
   ou Fermer la referment ; le focus revient au bouton d'origine. */
import { suivre, lacher } from './socle/index.js?v=4';

export function initLoupe() {
  const f = document.querySelector('[data-loupe-fenetre]');
  if (!f || !document.querySelector('[data-loupe]')) return;
  const img = f.querySelector('[data-loupe-image]');
  const nom = f.querySelector('[data-loupe-nom]'), coll = f.querySelector('[data-loupe-coll]');
  const prix = f.querySelector('[data-loupe-prix]'), action = f.querySelector('[data-loupe-action]');
  const boite = f.querySelector('.loupe-boite');
  let retour = null;

  function ouvrir(carte, depuis) {
    retour = depuis;
    const src = carte.querySelector('.produit-visuel img');
    const base = (src.currentSrc || src.src).replace(/-(320|640)\.webp.*$/, '');
    img.src = `${base}-640.webp`;
    img.alt = src.alt || '';
    nom.textContent = carte.querySelector('.produit-nom').textContent;
    coll.textContent = carte.querySelector('.produit-coll').textContent;
    prix.innerHTML = carte.querySelector('.produit-prix').innerHTML;
    action.innerHTML = '';
    const b = carte.querySelector('[data-ajouter], .produit-rupture');
    if (b) action.appendChild(b.cloneNode(true));
    f.hidden = false;
    document.documentElement.classList.add('panier-ouvert');
    document.querySelectorAll('body > :not([data-loupe-fenetre]):not(script)').forEach((el) => { el.inert = true; });
    suivre && suivre(f);
    requestAnimationFrame(() => {
      f.classList.add('ouvert');
      const g = window.gsap, a = src.getBoundingClientRect(), z = img.getBoundingClientRect();
      if (g && z.width) g.fromTo(img, { x: a.left + a.width / 2 - (z.left + z.width / 2), y: a.top + a.height / 2 - (z.top + z.height / 2), scale: a.width / z.width }, { x: 0, y: 0, scale: 1, duration: .55, ease: 'power3.out', clearProps: 'transform' });
      f.querySelector('.loupe-fermer').focus();
    });
  }
  function fermer() {
    if (f.hidden) return;
    f.classList.remove('ouvert');
    lacher && lacher(f);
    /* Le panier a pu s'ouvrir par-dessus (bouton « Au panier ») : il garde alors la page bloquée. */
    const panier = document.querySelector('[data-panier]');
    if (!panier || panier.hidden) {
      document.documentElement.classList.remove('panier-ouvert');
      document.querySelectorAll('body > [inert]').forEach((el) => { el.inert = false; });
    }
    setTimeout(() => { f.hidden = true; img.removeAttribute('src'); }, 320);
    const panierOuvert = document.querySelector('[data-panier]:not([hidden])');
    if (!panierOuvert && retour && retour.focus) retour.focus();
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-loupe]');
    const photo = !b && e.target.closest('.produit-visuel img');
    if (b || photo) {
      const carte = (b || photo).closest('.produit');
      if (carte) { e.preventDefault(); ouvrir(carte, b || carte.querySelector('[data-loupe]')); }
      return;
    }
    if (e.target.closest('[data-loupe-fermer]')) fermer();
  });
  /* Un ajout depuis la loupe la referme : le panier prend la suite (l'envol part de la fiche). */
  action.addEventListener('click', () => setTimeout(fermer, 60));
  document.addEventListener('keydown', (e) => {
    if (f.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    if (e.key === 'Tab') {
      const el = [...f.querySelectorAll('button')].filter((x) => x.offsetParent !== null);
      if (!el.length) return;
      const i = el.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); el[el.length - 1].focus(); }
      else if (!e.shiftKey && i === el.length - 1) { e.preventDefault(); el[0].focus(); }
    }
  });
}

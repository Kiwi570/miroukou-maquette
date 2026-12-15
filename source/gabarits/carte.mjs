/* Fiche produit (boutique et accueil) : photo, nom, collection, prix réel, bouton Ajouter (ou « Rupture de stock »). */
import { html, brut } from '../../outils/gabarit.mjs';

export const prix = (n) => n.toFixed(2).replace('.', ',') + ' €';

export function carte(c, p, { tailles = '(max-width: 760px) 46vw, 22vw', titre = 'h3', sansId = false } = {}) {
  const img = c.donnees.images[p.image];
  const coll = c.s(`colls.${p.collection}`);
  const balise = brut(titre);
  return html`<article class="produit"${sansId ? '' : brut(` id="${p.id}"`)} data-produit="${p.id}" data-collection="${p.collection}" data-type="${p.type}" data-envol-carte>
  <div class="produit-visuel">
    ${c.media({ nom: p.image, alt: img ? img.alt : p.nom, sizes: tailles, classe: 'produit-media' })}
    ${p.avant ? html`<span class="produit-etiquette">-${Math.round((1 - p.prix / p.avant) * 100)} %</span>` : ''}
    <button type="button" class="produit-loupe" data-loupe aria-label="${c.s('boutique.loupe')} : ${p.nom}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"/></svg></button>
  </div>
  <${balise} class="produit-nom">${p.nom}</${balise}>
  <p class="produit-coll">${coll}</p>
  <p class="produit-bas">
    <span class="produit-prix" data-prix>${prix(p.prix)}${p.avant ? html` <s><span class="visuellement-cache">au lieu de </span>${prix(p.avant)}</s>` : ''}</span>
    ${p.rupture
      ? html`<span class="produit-rupture">${c.t('boutique.rupture')}</span>`
      : html`<button type="button" class="bouton-ajout" data-ajouter="${p.id}" data-nom="${p.nom}" data-prix="${p.prix}" data-image="/assets/images/${p.image}-320.webp" aria-label="${c.s('boutique.ajouter')} : ${p.nom}">${c.t('boutique.ajouter')}</button>`}
  </p>
</article>`;
}

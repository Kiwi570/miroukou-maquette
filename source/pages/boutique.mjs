/* La boutique : ouverture en éventail de trois carnets · filtres et articles · livraison et paiement · question. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carte, prix } from '../gabarits/carte.mjs';

export const page = { cle: 'boutique', fichier: 'boutique', imagePartage: 'p-grand-carnet-renard-640.webp' };

const ORDRE_COLL = ['noel', 'art-nouveau', 'mer', 'oiseaux', 'trombinoscope', 'miroukou', 'hors'];
const IMAGE_CHAPITRE = { noel: 'p-coffret-noel-3', hors: 'p-stylo' };
const ORDRE_TYPE = ['carnets', 'cahiers', 'cartes', 'notes', 'coffrets', 'badges', 'bijoux', 'papeterie', 'livre'];

export default (c) => {
  const P = c.donnees.produits;
  const img = c.donnees.images;
  const eventail = ['grand-carnet-chouette', 'grand-carnet-renard', 'grand-carnet-poissons'].map((id) => P.find((p) => p.id === id));
  return html`
<section class="boutique-ouv ecran ouv" id="debut" aria-labelledby="boutique-titre">
  <div class="conteneur boutique-ouv-grille">
    <div class="boutique-ouv-texte">
      <p class="surtitre" data-ouv>${c.t('boutique.surtitre')}</p>
      <h1 id="boutique-titre" data-ouv>${c.t('boutique.titre')}</h1>
      <p class="chapo masque-ecran-bas" data-ouv>${c.t('boutique.texte')}</p>
      <p class="boutique-ouv-actions" data-ouv>
        <a class="bouton" href="#articles" data-action-principale data-sans-transition>${c.t('boutique.action')}</a>
        <span class="boutique-info" data-info-cle>${c.t('boutique.info')}</span>
      </p>
    </div>
    <div class="eventail" data-effet="eventail-boutique" aria-hidden="true">
      ${eventail.map((p, i) => html`<div class="eventail-carnet" style="--i:${i}"${i === 1 ? brut(' data-iris-centre') : ''}>${c.media({ nom: p.image, alt: '', sizes: '(max-width: 760px) 40vw, 22vw', priorite: true })}</div>`)}
    </div>
  </div>
</section>

<section class="articles" id="articles" aria-labelledby="articles-titre">
  <div class="filtres" data-filtres>
    <div class="conteneur filtres-rangee">
      <h2 id="articles-titre" class="visuellement-cache">${c.t('boutique.titre')}</h2>
      <div class="filtres-groupe" role="group" aria-label="${c.s('boutique.filtreCollection')}">
        <button type="button" class="filtre" data-filtre-coll="tout" aria-pressed="true">${c.t('boutique.tout')}</button>
        ${ORDRE_COLL.map((k) => html`<button type="button" class="filtre" data-filtre-coll="${k}" aria-pressed="false">${c.t(`colls.${k}`)}</button>`)}
      </div>
      <div class="filtres-type">
        <label for="filtre-type">${c.t('boutique.filtreType')}</label>
        <select id="filtre-type" data-filtre-type>
          <option value="tout">${c.t('boutique.tousTypes')}</option>
          ${ORDRE_TYPE.map((k) => html`<option value="${k}">${c.t(`types.${k}`)}</option>`)}
        </select>
      </div>
      <p class="filtres-compte" aria-live="polite"><strong data-compte>${P.length}</strong> ${c.t('boutique.trouves')}</p>
    </div>
  </div>
  <div class="conteneur">
    <div class="chapitres" data-grille data-effet="chapitres">
      ${ORDRE_COLL.map((k) => {
        const liste = P.filter((p) => p.collection === k);
        if (!liste.length) return '';
        const info = c.donnees.collections.find((x) => x.id === k);
        const image = info ? info.image : IMAGE_CHAPITRE[k];
        const des = Math.min(...liste.map((p) => p.prix));
        return html`<div class="chapitre" data-chapitre="${k}">
        <div class="chapitre-tete">
          ${c.media({ nom: image, alt: '', sizes: '96px', classe: 'chapitre-media' })}
          <div class="chapitre-texte"><h3>${c.t(`colls.${k}`)}</h3><p>${info ? info.phrase : c.t(`boutique.phrase.${k}`)}</p></div>
          <p class="chapitre-meta"><span data-chapitre-compte>${liste.length}</span> ${c.t('boutique.trouves')} · <span data-prix>${c.t('boutique.des')} ${prix(des)}</span></p>
        </div>
        <ul class="grille-produits" data-anime="cascade">
          ${liste.map((p) => html`<li data-collection="${p.collection}" data-type="${p.type}">${carte(c, p, { sansId: true, titre: 'h4' })}</li>`)}
        </ul>
      </div>`;
      })}
    </div>
    <p class="aucun" data-aucun hidden>${c.t('boutique.aucun')}</p>
    <p class="mention-demo">${c.t('boutique.simulation')}</p>
  </div>
</section>

<section class="livraison fond-vert" id="livraison" aria-labelledby="livraison-titre">
  <div class="conteneur livraison-grille">
    <svg class="tampon" viewBox="0 0 200 200" aria-hidden="true" data-effet="tampon">
      <g class="tampon-g">
        <circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="70"/>
        <path d="M30 100 C 60 86 80 114 100 100 S 140 86 170 100"/><path d="M30 116 C 60 102 80 130 100 116 S 140 102 170 116"/>
        <text x="100" y="62" text-anchor="middle">STRASBOURG</text><text x="100" y="152" text-anchor="middle">FRANCE · BELGIQUE</text>
      </g>
    </svg>
    <div>
      <h2 id="livraison-titre" data-anime="lignes">${c.t('boutique.livraisonTitre')}</h2>
      <ul class="livraison-liste" data-anime="cascade">
        <li>${c.t('boutique.l1')}</li>
        <li>${c.t('boutique.l2')}</li>
        <li>${c.t('boutique.l3')}</li>
      </ul>
    </div>
  </div>
</section>

<section class="bande" aria-labelledby="bande-titre">
  <div class="conteneur bande-grille">
    ${c.media({ nom: 'severine-avatar', alt: c.donnees.images['severine-avatar'].alt, sizes: '96px', classe: 'bande-avatar', attrs: 'data-effet="coucou"' })}
    <div>
      <h2 id="bande-titre" data-anime="lignes">${c.t('boutique.finTitre')}</h2>
      <p>${c.t('boutique.finTexte')}</p>
    </div>
    <p>${c.lien('contact', { params: 'sujet=commande', classe: 'bouton', texte: c.t('boutique.finAction') })}</p>
  </div>
</section>
`;
};

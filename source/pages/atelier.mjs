/* L'atelier : Miroukou en plein cadre · le parcours de Séverine · le nom · de la feuille au carnet · le bilan des quatre ans
   · les points de vente · bande de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'miroukou-photo-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const m = (nom, o = {}) => c.media({ nom, alt: img[nom] ? img[nom].alt : '', ...o });
  return html`
<section class="atelier-ouv ecran ouv" id="debut" aria-labelledby="atelier-titre">
  ${m('miroukou-carre', { classe: 'atelier-ouv-media', priorite: true, sizes: '(max-width: 760px) 100vw, 70vw', attrs: 'data-effet="respiration"' })}
  <div class="conteneur atelier-ouv-contenu">
    <div class="atelier-carte" data-iris-centre>
      <p class="surtitre" data-ouv>${c.t('atelier.surtitre')}</p>
      <h1 id="atelier-titre"><span data-ouv>${c.t('atelier.titre1')}</span> <span data-ouv>${c.t('atelier.titre2')}</span></h1>
      <p class="masque-ecran-bas" data-ouv>${c.t('atelier.texte')}</p>
      <p class="atelier-actions" data-ouv>
        <a class="bouton" href="#points-de-vente" data-action-principale data-sans-transition>${c.t('atelier.action')}</a>
        <span class="atelier-info" data-info-cle>${c.t('atelier.info')}</span>
      </p>
    </div>
  </div>
</section>

<section class="parcours" id="parcours" aria-labelledby="parcours-titre">
  <div class="conteneur">
    <p class="surtitre">${c.t('atelier.parcoursSurtitre')}</p>
    <h2 id="parcours-titre" data-anime="lignes">${c.t('atelier.parcoursTitre')}</h2>
    <div class="frise" data-effet="frise">
      <span class="frise-rail" aria-hidden="true"><span class="frise-plein"></span></span>
      <ol class="frise-etapes">
        ${[1, 2, 3, 4].map((n) => html`<li class="frise-etape"><span class="frise-point" aria-hidden="true"></span><p class="frise-date">${c.t(`atelier.e${n}a`)}</p><p>${c.t(`atelier.e${n}`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="nom fond-nuit" id="miroukou" aria-labelledby="nom-titre">
  <div class="conteneur nom-grille">
    <div class="nom-dessin" data-effet="balancoire">
      <img src="/assets/images/logo-clair.svg" alt="Miroukou dessinée d'un trait par Séverine : les oreilles, les moustaches, les yeux dorés et le nez rose" width="420" height="206" loading="lazy" data-visuel>
    </div>
    <div>
      <p class="surtitre">${c.t('atelier.chatSurtitre')}</p>
      <h2 id="nom-titre" data-anime="lignes">${c.t('atelier.chatTitre')}</h2>
      <p class="chapo">${c.t('atelier.chatTexte')}</p>
      <p>${c.t('atelier.chatTexte2')}</p>
      <p>${c.lien('boutique', { params: 'collection=miroukou', classe: 'bouton bouton--clair', texte: c.t('atelier.chatAction') })}</p>
    </div>
  </div>
</section>

<section class="feuille" id="fabrication" aria-labelledby="feuille-titre">
  ${m('grok/table-atelier', { classe: 'feuille-fond', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="conteneur feuille-contenu">
    <div class="feuille-tete">
      <p class="surtitre">${c.t('atelier.fabSurtitre')}</p>
      <h2 id="feuille-titre" data-anime="lignes">${c.t('atelier.fabTitre')}</h2>
    </div>
    <ol class="feuilles" data-effet="feuilles">
      ${[[1, 'grok/carnet-croquis'], [2, 'trait-oiseau'], [3, 'bons-a-tirer'], [4, 'vernis-gros-plan']].map(([n, im]) => html`<li class="feuille-etape" style="--i:${n - 1}">
        ${m(im, { classe: 'feuille-media', sizes: '(max-width: 760px) 86vw, (max-width: 1080px) 44vw, 280px', ratio: '4 / 3' })}
        <span class="feuille-num" aria-hidden="true">${n}</span><h3>${c.t(`atelier.f${n}t`)}</h3><p>${c.t(`atelier.f${n}`)}</p>
      </li>`)}
    </ol>
  </div>
</section>

<section class="bilan fond-vert" id="bilan" aria-labelledby="bilan-titre">
  <div class="conteneur">
    <h2 id="bilan-titre" class="surtitre bilan-surtitre">${c.t('atelier.chiffresSurtitre')}</h2>
    <ul class="bilan-chiffres" data-anime="cascade">
      <li><span class="bilan-nombre"><small>${c.t('atelier.c1p')}</small> <span data-compteur="60">60</span></span><span>${c.t('atelier.c1')}</span></li>
      <li><span class="bilan-nombre"><span data-compteur="7">7</span></span><span>${c.t('atelier.c2')}</span></li>
      <li><span class="bilan-nombre"><span data-compteur="12">12</span></span><span>${c.t('atelier.c3')}</span></li>
    </ul>
    <p class="bilan-note">${c.t('atelier.chiffresNote')}</p>
    <p class="labels" aria-label="${c.s('atelier.labels')}">${['label-imprimvert', 'label-marque-alsace', 'label-artisan'].map((n) => html`<img src="/assets/images/${n}-160.webp" alt="${img[n].alt}" width="80" height="48" loading="lazy">`)}</p>
  </div>
</section>

<section class="adresses" id="points-de-vente" aria-labelledby="adresses-titre">
  <div class="conteneur">
    <div class="adresses-tete">
      <div>
        <p class="surtitre">${c.t('atelier.boutiquesSurtitre')}</p>
        <h2 id="adresses-titre" data-anime="lignes">${c.t('atelier.boutiquesTitre')}</h2>
      </div>
      <p>${c.t('atelier.boutiquesTexte')}</p>
    </div>
    <ul class="polaroids" data-effet="polaroids">
      ${c.donnees.boutiques.map((b, i) => html`<li class="polaroid" style="--i:${i};--r:${(((i * 37) % 7) - 3) * 0.7}deg">
        ${m(b.photo, { classe: 'polaroid-media', sizes: '(max-width: 760px) 44vw, (max-width: 1080px) 30vw, 280px', ratio: '4 / 3' })}
        <h3>${b.nom}</h3>
        <p>${b.adresse}<br>${b.ville}</p>
      </li>`)}
    </ul>
    <p class="adresses-fin"><span>${c.t('atelier.finTexte')}</span> ${c.lien('boutique', { classe: 'bouton', texte: c.t('atelier.finAction') })}</p>
  </div>
</section>

`;
};

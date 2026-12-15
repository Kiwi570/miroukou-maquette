/* Sur mesure et pros : grand titre puis bandeau (Nina et Velours) · ce qu'elle dessine · références · comment ça se passe ·
   cadeaux d'entreprise (10, 17, 30 €) · revendeurs · carte de fin. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'sur-mesure', fichier: 'sur-mesure', imagePartage: 'nina-velours-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const m = (nom, o = {}) => c.media({ nom, alt: img[nom] ? img[nom].alt : '', ...o });
  const refs = [
    { k: 1, image: 'humains-nous-pages' },
    { k: 3, image: 'proman-dessin' },
    { k: 4, image: 'piton-logo' },
  ];
  return html`
<section class="mesure-ouv ouv" id="debut" aria-labelledby="mesure-titre">
  <div class="conteneur mesure-ouv-tete">
    <p class="surtitre" data-ouv>${c.t('surMesure.surtitre')}</p>
    <h1 id="mesure-titre"><span data-ouv>${c.t('surMesure.titre1')}</span> <span data-ouv>${c.t('surMesure.titre2')}</span></h1>
    <div class="mesure-ouv-bas" data-ouv>
      <p class="chapo masque-ecran-bas">${c.t('surMesure.texte')}</p>
      <p class="mesure-actions">
        ${c.lien('contact', { params: 'sujet=dessin', classe: 'bouton', texte: c.t('surMesure.action'), attrs: 'data-action-principale' })}
        <span class="mesure-info" data-info-cle>${c.t('surMesure.info')}</span>
      </p>
    </div>
  </div>
  <figure class="conteneur mesure-bandeau" data-iris-centre data-ouv>
    ${m('nina-velours', { classe: 'mesure-bandeau-media', priorite: true, sizes: '(max-width: 760px) 100vw, 1240px', ratio: '1708 / 864', attrs: 'data-effet="bandeau-nina"' })}
    <figcaption>${c.t('surMesure.legendeNina')}</figcaption>
  </figure>
</section>

<section class="quoi" id="dessin" aria-labelledby="quoi-titre">
  <div class="conteneur quoi-grille">
    <div>
      <p class="surtitre">${c.t('surMesure.quoiSurtitre')}</p>
      <h2 id="quoi-titre" data-anime="lignes">${c.t('surMesure.quoiTitre')}</h2>
    </div>
    <ul class="quoi-liste" data-anime="cascade">
      ${[1, 2, 3, 4, 5, 6].map((n) => html`<li>${c.t(`surMesure.q${n}`)}</li>`)}
    </ul>
  </div>
  <ul class="conteneur tirages" data-effet="tirages">
    ${[['dessin-cerf-volant', 'surMesure.e1'], ['fable-chat', 'surMesure.e2'], ['dessin-coeurs', 'surMesure.e1'], ['fable-chiens', 'surMesure.e2']].map(([n, l], i) => html`<li class="tirage" style="--i:${i}">${m(n, { sizes: '(max-width: 760px) 44vw, 22vw', classe: 'tirage-media', ratio: n.startsWith('fable') ? '2 / 3' : '1 / 1' })}<p>${c.t(l)}</p></li>`)}
  </ul>
</section>

<section class="references fond-vert" id="references" aria-labelledby="ref-titre">
  <div class="conteneur">
    <p class="surtitre">${c.t('surMesure.refSurtitre')}</p>
    <h2 id="ref-titre" data-anime="lignes">${c.t('surMesure.refTitre')}</h2>
    <ul class="ref-grille" data-anime="cascade">
      ${refs.map((r) => html`<li class="ref${r.image ? '' : ' ref--texte'}">
        ${r.image ? m(r.image, { classe: 'ref-media', sizes: '(max-width: 760px) 92vw, 24vw', ratio: '3 / 4' }) : html`<div class="ref-pastilles" aria-hidden="true"><span></span><span></span></div>`}
        <p class="ref-annee">${c.t(`surMesure.r${r.k}a`)}</p>
        <h3>${c.t(`surMesure.r${r.k}t`)}</h3>
        <p>${c.t(`surMesure.r${r.k}`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="comment" id="comment" aria-labelledby="comment-titre">
  <div class="conteneur comment-grille">
    <figure class="comment-visuel">
      ${m('severine-miroukou-dessin', { classe: 'comment-media', sizes: '(max-width: 760px) 92vw, 46vw', ratio: '2 / 1' })}
      <figcaption>${c.t('surMesure.commentLegende')}</figcaption>
    </figure>
    <div>
      <p class="surtitre">${c.t('surMesure.commentSurtitre')}</p>
      <h2 id="comment-titre" data-anime="lignes">${c.t('surMesure.commentTitre')}</h2>
      <ol class="etapes" data-effet="crayon">
        ${[1, 2, 3].map((n) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${n}</span><div><h3>${c.t(`surMesure.s${n}t`)}</h3><span class="etape-trait" aria-hidden="true"></span><p>${c.t(`surMesure.s${n}`)}</p></div></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="cadeaux fond-nuit" id="cadeaux" aria-labelledby="cadeaux-titre">
  <div class="conteneur">
    <div class="cadeaux-tete">
      <div>
        <p class="surtitre">${c.t('surMesure.cadeauxSurtitre')}</p>
        <h2 id="cadeaux-titre" data-anime="lignes">${c.t('surMesure.cadeauxTitre')}</h2>
      </div>
      <p>${c.t('surMesure.cadeauxTexte')}</p>
    </div>
    <ul class="offres" data-effet="offres-depliees">
      ${[1, 2, 3].map((n) => html`<li class="offre" style="--i:${n - 1}">
        ${m(`offre-${['', '10', '17', '30'][n]}`, { classe: 'offre-media', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '4 / 3', cadrage: '50% 72%' })}
        <p class="offre-nom">${c.t(`surMesure.o${n}t`)}</p>
        <p class="offre-prix" data-prix>${c.t(`surMesure.o${n}p`)}</p>
      </li>`)}
    </ul>
    <p class="cadeaux-finitions">${c.t('surMesure.oTexte')} ${c.t('surMesure.finitions')}</p>
    <p>${c.lien('contact', { params: 'sujet=cadeaux', classe: 'bouton', texte: c.t('surMesure.cadeauxAction') })}</p>
  </div>
</section>

<section class="revendeurs" id="revendeurs" aria-labelledby="rev-titre">
  <div class="conteneur rev-grille">
    <div>
      <p class="surtitre">${c.t('surMesure.revSurtitre')}</p>
      <h2 id="rev-titre" data-anime="lignes">${c.t('surMesure.revTitre')}</h2>
      <p class="chapo">${c.t('surMesure.revTexte')}</p>
      <ul class="conditions" data-anime="cascade">
        ${[1, 2, 3, 4].map((n) => html`<li><h3>${c.t(`surMesure.v${n}t`)}</h3><p>${c.t(`surMesure.v${n}`)}</p></li>`)}
      </ul>
      <p>${c.lien('contact', { params: 'sujet=revendeur', classe: 'bouton bouton--contour', texte: c.t('surMesure.revAction') })}</p>
    </div>
    <figure class="rev-visuel">
      ${m('stand-expo', { classe: 'rev-media', sizes: '(max-width: 760px) 92vw, 520px', ratio: '16 / 10', attrs: 'data-anime="rideau"' })}
      <figcaption class="legende">${c.t('surMesure.standLegende')}</figcaption>
    </figure>
  </div>
</section>

<section class="bande" aria-labelledby="mesure-fin-titre">
  <div class="conteneur bande-grille bande-grille--nuit">
    ${c.media({ nom: 'severine-avatar', alt: c.donnees.images['severine-avatar'].alt, sizes: '96px', classe: 'bande-avatar', attrs: 'data-effet="coucou"' })}
    <div>
      <h2 id="mesure-fin-titre" data-anime="lignes">${c.t('surMesure.finTitre')}</h2>
      <p>${c.t('surMesure.finTexte')}</p>
    </div>
    <p>${c.lien('contact', { params: 'sujet=dessin', classe: 'bouton', texte: c.t('surMesure.action') })}</p>
  </div>
</section>
`;
};

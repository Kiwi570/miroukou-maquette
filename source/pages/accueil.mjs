/* Accueil Miroukou. Plan : le carnet sous la lampe (le moment) · cinq collections · coffrets de Noël · fait à Strasbourg ·
   Miroukou et Séverine · Trombinoscope · où trouver Miroukou · sur mesure et pros · avis et lettre. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carte } from '../gabarits/carte.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'miroukou-photo-1280.webp' };

const COUVERTURES = [
  { id: 'renard', nom: 'Renard', coll: 'Esprit Art Nouveau', fond: '#f8e6a4', produit: 'grand-carnet-renard' },
  { id: 'chouette', nom: 'Chouette', coll: 'Esprit Art Nouveau', fond: '#cce9e4', produit: 'grand-carnet-chouette' },
  { id: 'seiches', nom: 'Seiches', coll: 'Mer', fond: '#263473', produit: 'grand-carnet-seiches' },
  { id: 'poissons', nom: 'Poissons', coll: 'Mer', fond: '#ebe7dc', produit: 'grand-carnet-poissons' },
];

export default (c) => {
  const img = c.donnees.images;
  const m = (nom, o = {}) => c.media({ nom, alt: img[nom] ? img[nom].alt : '', ...o });
  const prod = (id) => c.donnees.produits.find((p) => p.id === id);
  const prix = (n) => n.toFixed(2).replace('.', ',') + ' €';
  const coffrets = ['coffret-noel-inedits', 'coffret-noel-3', 'coffret-carre-notes'].map(prod);
  const badges = ['badge-siamois', 'badge-shiba', 'badge-teckel', 'badge-labrador', 'badge-chat-noir', 'badge-chartreux', 'badge-ecaille'].map(prod);
  return html`
<section class="lampe ecran fond-nuit ouv" id="debut" data-moment aria-labelledby="lampe-titre">
  ${m('grok/bureau-nuit', { classe: 'lampe-fond', priorite: true, sizes: '100vw' })}
  <div class="lampe-nuit" aria-hidden="true" data-effet="lampe"></div>
  <div class="lampe-texte">
    <p class="surtitre lampe-surtitre" data-ouv>${c.t('accueil.lampe.surtitre')}</p>
    <h1 class="lampe-titre" id="lampe-titre"><span class="lampe-l1" data-ouv>${c.t('accueil.lampe.titre1')}</span> <em class="lampe-l2" data-ouv>${c.t('accueil.lampe.titre2')}</em></h1>
    <p class="lampe-intro masque-ecran-bas" data-ouv>${c.t('accueil.lampe.texte')}</p>
    <p class="lampe-actions" data-ouv>
      ${c.lien('boutique', { params: 'type=carnets', classe: 'bouton', texte: c.t('accueil.lampe.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="lampe-info" data-info-cle>${c.t('accueil.lampe.info')}</span>
    </p>
  </div>
  <div class="lampe-scene">
    <div class="carnet" data-iris-centre role="img" aria-label="${c.s('accueil.lampe.carnet')}" style="--couv-fond:${COUVERTURES[0].fond}">
      <div class="carnet-pages" aria-hidden="true"></div>
      <div class="carnet-couv">
        ${COUVERTURES.map((k, i) => html`<div class="carnet-dessin" data-dessin="${k.id}"${i ? brut(' hidden') : ''}>${m(`couverture-${k.id}`, { sizes: '(max-width: 760px) 80vw, 34vw', priorite: i === 0 })}</div>`)}
        <canvas class="carnet-lumiere" aria-hidden="true"></canvas>
        <div class="carnet-reflet" aria-hidden="true"></div>
      </div>
    </div>
    <p class="carnet-consigne" aria-hidden="true" data-ouv><span class="consigne-souris">${c.t('accueil.lampe.consigne')}</span><span class="consigne-tactile">${c.t('accueil.lampe.consigneTactile')}</span></p>
    <div class="carnet-choix" data-ouv role="group" aria-label="${c.s('accueil.lampe.choix')}">
      ${COUVERTURES.map((k, i) => html`<button type="button" class="pastille" data-couv="${k.id}" data-fond="${k.fond}" data-nom="${k.nom}" data-coll="${k.coll}" data-produit="${k.produit}" aria-pressed="${i ? 'false' : 'true'}"><span class="pastille-rond" style="background:${k.fond}" aria-hidden="true"></span><span class="pastille-nom">${k.nom}</span></button>`)}
    </div>
    <p class="carnet-legende" aria-live="polite" data-ouv><strong data-carnet-nom>Grand carnet ${COUVERTURES[0].nom}</strong> · ${prix(14)} · <span class="carnet-coll" data-carnet-coll>${COUVERTURES[0].coll}</span></p>
    <p class="carnet-finition masque-ecran-bas" data-ouv>${c.t('accueil.lampe.finition')} <span>· ${c.t('accueil.lampe.simulation')}</span></p>
  </div>
</section>

<section class="collections" id="collections" aria-labelledby="collections-titre">
  <div class="conteneur entete-section">
    <p class="surtitre">${c.t('accueil.collections.surtitre')}</p>
    <h2 id="collections-titre" data-anime="lignes">${c.t('accueil.collections.titre')}</h2>
    <p class="chapo">${c.t('accueil.collections.texte')}</p>
  </div>
  <ol class="conteneur collections-liste" data-effet="animaux-qui-se-posent">
    ${c.donnees.collections.map((k, i) => html`<li class="collection" style="--i:${i}">
      <a href="${c.url('boutique', '', `collection=${k.id}`)}" data-libelle="${c.libelle('boutique')}" class="collection-lien">
        <span class="collection-dessin">${m(k.image, { sizes: '(max-width: 760px) 44vw, 18vw' })}</span>
        <span class="collection-nom">${k.nom}</span>
        <span class="collection-phrase">${k.phrase}</span>
        <span class="collection-meta"><span>${k.articles}</span><span class="collection-prix" data-prix>${k.des}</span></span>
      </a>
    </li>`)}
  </ol>
</section>

<section class="noel fond-vert" id="noel" aria-labelledby="noel-titre">
  <div class="conteneur noel-grille">
    <div class="noel-texte">
      <p class="surtitre">${c.t('accueil.noel.surtitre')}</p>
      <h2 id="noel-titre" data-anime="lignes">${c.t('accueil.noel.titre')}</h2>
      <p>${c.t('accueil.noel.texte')}</p>
      <p>${c.lien('boutique', { params: 'type=coffrets', classe: 'bouton bouton--contour', texte: c.t('accueil.noel.action') })}</p>
    </div>
    <ul class="noel-eventail" data-effet="coffrets-en-eventail">
      ${coffrets.map((p, i) => html`<li class="noel-carte" style="--i:${i}">${carte(c, p, { tailles: '(max-width: 760px) 70vw, 24vw' })}</li>`)}
    </ul>
  </div>
</section>

<section class="fabrique" id="fabrique" aria-labelledby="fabrique-titre">
  <div class="conteneur fabrique-grille">
    <div class="fabrique-visuel">
      ${m('vernis-gros-plan', { sizes: '(max-width: 760px) 92vw, 44vw', attrs: 'data-fx="zoom"' })}
      <span class="fabrique-eclat" aria-hidden="true" data-effet="eclat-vernis"></span>
      <p class="legende">${c.t('accueil.fabrique.legende')}</p>
    </div>
    <div class="fabrique-texte">
      <p class="surtitre">${c.t('accueil.fabrique.surtitre')}</p>
      <h2 id="fabrique-titre" data-anime="lignes">${c.t('accueil.fabrique.titre')}</h2>
      <p class="chapo">${c.t('accueil.fabrique.texte')}</p>
      <ol class="preuves" data-anime="cascade">
        ${[1, 2, 3, 4].map((n) => html`<li><span class="preuve-num" aria-hidden="true">${n}</span><h3>${c.t(`accueil.fabrique.p${n}t`)}</h3><p>${c.t(`accueil.fabrique.p${n}`)}</p></li>`)}
      </ol>
      <p class="labels">${['label-imprimvert', 'label-marque-alsace', 'label-artisan'].map((n) => html`<img src="/assets/images/${n}-160.webp" alt="${img[n].alt}" width="80" height="48" loading="lazy">`)}</p>
      <p>${c.lien('atelier', { classe: 'lien-fleche', texte: c.t('accueil.fabrique.action') })}</p>
    </div>
  </div>
</section>

<section class="histoire fond-nuit" id="histoire" aria-labelledby="histoire-titre">
  <div class="histoire-duo" data-effet="duo">
    <div class="duo-cartes">
      <figure class="duo-carte duo-photo">
        ${m('miroukou-carre', { sizes: '(max-width: 760px) 70vw, 30vw' })}
        <figcaption>${c.t('accueil.histoire.enVrai')}</figcaption>
      </figure>
      <figure class="duo-carte duo-dessin">
        <img class="duo-trait" src="/assets/images/miroukou-trait-360.webp" srcset="/assets/images/miroukou-trait-360.webp 360w, /assets/images/miroukou-trait-720.webp 720w" sizes="(max-width: 760px) 40vw, 18vw" width="360" height="611" alt="${c.t('accueil.histoire.dessinAlt')}" loading="lazy" decoding="async">
        <figcaption>${c.t('accueil.histoire.enDessin')}</figcaption>
      </figure>
    </div>
    <button type="button" class="duo-bouton" data-duo aria-pressed="false" data-texte-photo="${c.t('accueil.histoire.voirPhoto')}">${c.t('accueil.histoire.voirDessin')}</button>
  </div>
  <div class="histoire-texte">
    <svg class="moustaches" viewBox="0 0 220 90" aria-hidden="true" data-effet="moustaches">
      <g class="moustaches-g"><path d="M10 40 C 50 42 80 46 100 50"/><path d="M14 62 C 50 58 78 56 98 56"/><path d="M28 82 C 58 70 80 62 100 60"/></g>
      <g class="moustaches-d"><path d="M210 40 C 170 42 140 46 120 50"/><path d="M206 62 C 170 58 142 56 122 56"/><path d="M192 82 C 162 70 140 62 120 60"/></g>
      <path class="moustaches-nez" d="M104 50 Q110 46 116 50 Q113 58 110 59 Q107 58 104 50 Z"/>
    </svg>
    <p class="surtitre">${c.t('accueil.histoire.surtitre')}</p>
    <h2 id="histoire-titre" data-anime="lignes">${c.t('accueil.histoire.titre')}</h2>
    <p>${c.t('accueil.histoire.texte')}</p>
    <div class="histoire-severine">
      ${m('severine-portrait', { classe: 'histoire-portrait', sizes: '120px' })}
      <p>${c.t('accueil.histoire.texte2')}</p>
    </div>
    <p>${c.lien('atelier', { classe: 'bouton bouton--clair', texte: c.t('accueil.histoire.action') })}</p>
  </div>
</section>

<section class="trombi" id="trombinoscope" aria-labelledby="trombi-titre">
  <div class="conteneur trombi-tete">
    <div>
      <p class="surtitre">${c.t('accueil.trombi.surtitre')}</p>
      <h2 id="trombi-titre" data-anime="lignes">${c.t('accueil.trombi.titre')}</h2>
    </div>
    <p>${c.t('accueil.trombi.texte')}</p>
  </div>
  <ul class="trombi-rangee" data-effet="badges-qui-roulent">
    ${badges.map((p, i) => html`<li class="badge" style="--i:${i};--zoom:${({ 'p-badge-siamois': 1.23, 'p-badge-shiba': 1.23, 'p-badge-teckel': 1.27, 'p-badge-labrador': 1.07, 'p-badge-chat-noir': 1.12, 'p-badge-chartreux': 1.14, 'p-badge-ecaille': 1.14 })[p.image] || 1.04}" data-envol-carte>
      <div class="badge-carte">
        <button type="button" class="badge-face" aria-expanded="false" aria-controls="badge-verso-${i}" aria-label="${c.s('accueil.trombi.retourner')} : ${p.nom.replace('Badge ', '')}">
          <span class="badge-rond">${m(p.image, { sizes: '(max-width: 760px) 34vw, 13vw' })}</span>
        </button>
        <div class="badge-verso" id="badge-verso-${i}" data-face="dos" inert>
          <img src="/assets/images/badge-dos-320.webp" alt="" width="320" height="320" loading="lazy">
          <span class="badge-verso-texte">${c.t('accueil.trombi.metal')}</span>
          <button type="button" class="badge-ajout" data-ajouter="${p.id}" data-nom="${p.nom}" data-prix="${p.prix}" data-image="/assets/images/${p.image}-320.webp">${c.t('boutique.ajouter')}</button>
        </div>
      </div>
      <span class="badge-nom">${p.nom.replace('Badge ', '')}</span>
      <span class="badge-prix" data-prix>${prix(p.prix)}</span>
    </li>`)}
  </ul>
  <div class="conteneur trombi-pied">
    <p>${c.t('accueil.trombi.astuce')} ${c.t('accueil.trombi.manque')}</p>
    <p>${c.lien('boutique', { params: 'collection=trombinoscope', classe: 'bouton', texte: c.t('accueil.trombi.action') })}</p>
  </div>
</section>

<section class="boutiques fond-vert" id="points-de-vente" aria-labelledby="boutiques-titre">
  <div class="conteneur boutiques-grille">
    <div class="boutiques-texte">
      <p class="surtitre">${c.t('accueil.boutiques.surtitre')}</p>
      <h2 id="boutiques-titre" data-anime="lignes">${c.t('accueil.boutiques.titre')}</h2>
      <p>${c.t('accueil.boutiques.texte')}</p>
      <ul class="boutiques-liste" data-anime="cascade">
        ${c.donnees.boutiques.map((b) => html`<li data-groupe="${b.groupe}"><strong>${b.nom}</strong><span>${b.adresse}, ${b.ville}</span></li>`)}
      </ul>
    </div>
    <figure class="carte-france" data-visuel data-effet="ondes-boutiques">
      ${brut(c.donnees.carte.svg)}
      <figcaption class="visuellement-cache">${c.t('accueil.boutiques.carte')}</figcaption>
    </figure>
  </div>
</section>

<section class="pros" id="pros" aria-labelledby="pros-titre">
  <div class="conteneur">
    <p class="surtitre">${c.t('accueil.pros.surtitre')}</p>
    <h2 id="pros-titre" data-anime="lignes">${c.t('accueil.pros.titre')}</h2>
    <ul class="pros-grille" data-anime="cascade">
      ${[['nina-velours', 'dessin', 1], ['offre-17', 'cadeaux', 2], ['stand-expo', 'revendeurs', 3]].map(([n, ancre, k]) => html`<li class="pro">
        <a href="${c.url('sur-mesure', ancre)}" data-libelle="${c.libelle('sur-mesure')}">
          ${m(n, { sizes: '(max-width: 760px) 92vw, 30vw', classe: 'pro-media', ratio: '3 / 2' })}
          <h3>${c.t(`accueil.pros.t${k}`)}</h3>
          <p>${c.t(`accueil.pros.d${k}`)}</p>
          <span class="lien-fleche">${c.t('accueil.pros.action')}</span>
        </a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="fin fond-nuit" id="lettre" aria-labelledby="fin-titre">
  <div class="conteneur fin-grille">
    <div class="avis" data-effet="avis-qui-tournent">
      <p class="surtitre">${c.t('accueil.avis.surtitre')}</p>
      <blockquote class="avis-carte"><p>«&nbsp;${c.t('accueil.avis.a1')}&nbsp;»</p><footer>${c.t('accueil.avis.n1')}</footer></blockquote>
      <blockquote class="avis-carte"><p>«&nbsp;${c.t('accueil.avis.a2')}&nbsp;»</p><footer>${c.t('accueil.avis.n2')}</footer></blockquote>
    </div>
    <div class="fin-texte">
      <h2 id="fin-titre" data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
      <p>${c.t('accueil.fin.texte')}</p>
      <form class="lettre" data-formulaire novalidate>
        <label for="lettre-email">${c.t('accueil.fin.email')}</label>
        <div class="lettre-ligne">
          <input id="lettre-email" name="email" type="email" autocomplete="email" required placeholder="prenom@exemple.fr">
          <button type="submit" class="bouton">${c.t('accueil.fin.inscrire')}</button>
        </div>
        <p class="lettre-rgpd">${c.t('accueil.fin.rgpd')}</p>
        <p class="lettre-message" data-message-envoi hidden>${c.t('accueil.fin.simule')}</p>
      </form>
      <div class="fin-bas">
        <p>${c.lien('boutique', { classe: 'bouton bouton--clair', texte: c.t('accueil.fin.action') })}</p>
        <a class="fin-carte" href="${c.url('boutique', '', 'collection=oiseaux&type=cartes')}" data-libelle="${c.libelle('boutique')}" data-effet="carte-postale">
          ${m('p-carte-troglodyte', { classe: 'fin-carte-media', sizes: '(max-width: 760px) 46vw, 240px' })}
          <span class="fin-carte-texte">${c.t('accueil.fin.carte')}</span>
        </a>
      </div>
    </div>
  </div>
</section>
`;
};

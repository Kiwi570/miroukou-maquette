/* Page 404 : « page froissée ». */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/papier-froisse', alt: c.donnees.images['grok/papier-froisse'].alt, priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="conteneur introuvable-texte">
    <p class="surtitre">404</p>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('introuvable.boutique') })}</p>
  </div>
</section>
`;

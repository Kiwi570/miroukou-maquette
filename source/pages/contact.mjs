/* Contact : texte et enveloppes · formulaire (sujet prérempli par l'adresse) et les autres façons de joindre Séverine. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/enveloppes-1280.webp' };

export default (c) => {
  const img = c.donnees.images;
  const s = c.site.contact;
  return html`
<section class="contact-ouv ecran ouv" id="debut" aria-labelledby="contact-titre">
  <div class="conteneur contact-ouv-grille">
    <div>
      <p class="surtitre" data-ouv>${c.t('contact.surtitre')}</p>
      <h1 id="contact-titre" data-ouv>${c.t('contact.titre')}</h1>
      <p class="chapo masque-ecran-bas" data-ouv>${c.t('contact.texte')}</p>
      <p class="contact-actions" data-ouv>
        <a class="bouton" href="#formulaire" data-action-principale data-sans-transition>${c.t('contact.action')}</a>
        <span class="contact-info" data-info-cle><a href="mailto:${s.email}">${s.email}</a> · <a href="tel:${s.telephoneLien}">${s.telephone}</a></span>
      </p>
    </div>
    <div class="contact-ouv-visuel" data-iris-centre data-ouv>
      ${c.media({ nom: 'grok/enveloppes', alt: img['grok/enveloppes'].alt, priorite: true, classe: 'contact-ouv-media', sizes: '(max-width: 760px) 92vw, 50vw', ratio: '16 / 10' })}
      <span class="timbre" aria-hidden="true" data-effet="timbre"><img src="/assets/images/logo-chat.svg" alt="" width="70" height="34"></span>
    </div>
  </div>
</section>

<section class="ecrire" id="formulaire" aria-labelledby="form-titre">
  <div class="conteneur ecrire-grille">
    <form class="formulaire" data-formulaire novalidate>
      <h2 id="form-titre" data-anime="lignes">${c.t('contact.formTitre')}</h2>
      <div class="champ">
        <label for="sujet">${c.t('contact.sujet')}</label>
        <select id="sujet" name="sujet" required>
          <option value="commande">${c.t('contact.sCommande')}</option>
          <option value="dessin">${c.t('contact.sDessin')}</option>
          <option value="cadeaux">${c.t('contact.sCadeaux')}</option>
          <option value="revendeur">${c.t('contact.sRevendeur')}</option>
          <option value="autre">${c.t('contact.sAutre')}</option>
        </select>
      </div>
      <div class="champs-deux">
        <div class="champ"><label for="nom">${c.t('contact.nom')}</label><input id="nom" name="nom" autocomplete="family-name" required></div>
        <div class="champ"><label for="prenom">${c.t('contact.prenom')}</label><input id="prenom" name="prenom" autocomplete="given-name" required></div>
      </div>
      <div class="champ"><label for="email">${c.t('contact.email')}</label><input id="email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="message">${c.t('contact.message')}</label><textarea id="message" name="message" rows="6" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.rgpd')}</p>
      <p><button type="submit" class="bouton">${c.t('contact.envoyer')}</button></p>
      <p class="message-envoi" data-message-envoi data-texte="${c.s('contact.simule')}" hidden tabindex="-1">${c.t('contact.simule')}</p>
    </form>
    <aside class="autres" aria-labelledby="autres-titre">
      <div class="autres-severine">
        ${c.media({ nom: 'severine-avatar', alt: c.donnees.images['severine-avatar'].alt, sizes: '96px', classe: 'bande-avatar', attrs: 'data-effet="coucou"' })}
        <p>${c.t('boutique.finTexte')}</p>
      </div>
      <h2 id="autres-titre" class="autres-titre">${c.t('contact.infosTitre')}</h2>
      <ul class="autres-liste" data-anime="cascade">
        <li><h3>${c.t('contact.telTitre')}</h3><p><a class="lien-contact" href="tel:${s.telephoneLien}">${s.telephone}</a></p></li>
        <li><h3>${c.t('contact.mailTitre')}</h3><p><a class="lien-contact" href="mailto:${s.email}">${s.email}</a></p></li>
        <li><h3>${c.t('contact.atelierTitre')}</h3><p>${c.t('contact.atelierTexte')}</p></li>
        <li><h3>${c.t('contact.reseauxTitre')}</h3><p>${c.t('commun.reseaux')}</p></li>
        <li><h3>${c.t('contact.boutiquesTitre')}</h3><p>${c.t('contact.boutiquesTexte')}</p><p>${c.lien('atelier', { ancre: 'points-de-vente', classe: 'lien-fleche', texte: c.t('contact.boutiquesAction') })}</p></li>
        <li><h3>${c.t('contact.lettreTitre')}</h3><p>${c.t('contact.lettreTexte')}</p></li>
      </ul>
    </aside>
  </div>
</section>
`;
};

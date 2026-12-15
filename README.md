# Miroukou · maquette v4

Maquette du futur site de Miroukou (papeterie design et illustrations de Séverine Vos, Strasbourg), faite d'après www.miroukou.fr.
Adresse de la maquette : https://miroukou-maquette.vercel.app

Direction « Papier et lumière » : blanc papier, encre bleu nuit, rouge renard ; titres en Sorts Mill Goudy, texte en Nunito Sans (polices hébergées avec le site).

## Pages

- **Accueil** : le carnet sous la lampe (moment : la lumière fait briller le vernis en relief, quatre grands carnets au choix), cinq collections, coffrets de Noël, fabrication, Miroukou en vrai et en dessin, Trombinoscope, huit points de vente sur une carte, sur mesure et professionnels, avis, lettre d'information et carte postale.
- **La boutique** : 59 articles réels avec leurs prix, rangés en chapitres par collection, loupe sur chaque photo, filtres par collection et par type d'article (gardés dans l'adresse), panier en tiroir simulé avec la jauge du marque-page offert, livraison et paiement.
- **L'atelier** : Miroukou, le parcours de Séverine, de la feuille au carnet en quatre images, le bilan des quatre ans, les huit points de vente en photos.
- **Sur mesure et pros** : dessins sur mesure, références, cadeaux d'entreprise (10, 17 et 30 €), conditions revendeurs.
- **Contact** : formulaire simulé (sujet prérempli par l'adresse : `?sujet=commande`, `dessin`, `cadeaux`, `revendeur`), téléphone, e-mail.
- **404** : « Cette page a été froissée ».

## À fournir par le client (à compléter)

- Mentions légales : éditeur (Miroukou, micro-entreprise, Séverine Vos, SIREN 799 130 034, RM 799 130 034 RE 670, 1 rue Saint-Pierre Le Jeune, 67000 Strasbourg, à confirmer), SIRET complet, directeur de la publication.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaires, lettre d'information, panier).
- Conditions générales de vente à jour, avec les **frais de port** (non publiés sur le site actuel : le panier dit « calculés à la commande »).
- Les adresses exactes des comptes Facebook, Instagram, Pinterest et LinkedIn (la maquette les cite sans lien).
- Formats, nombre de pages et grammage de chaque carnet et cahier, et le contenu exact des boîtes et coffrets (absents du site actuel).
- Le contenu de la page 2 du Trombinoscope et de la boutique (non lue : la maquette montre 59 articles).
- Les trois points de vente sans nom de la page actuelle, si ce ne sont pas ceux de la carte (8 adresses reprises des visuels du site).
- Des photos des carnets en plus grande définition (les photos actuelles font 800 à 1 000 px : elles restent en cartes).
- Des photos des huit points de vente en plus grande définition : la maquette recadre celles des visuels du site actuel (536 × 398 px, cadre rose retiré).
- Une version vectorielle du logo (la maquette utilise un tracé fait d'après le logo JPEG).

## Ce qui a été retiré ou remplacé faute d'information

- Frais de port : remplacés par « Frais de port calculés à la commande · France métropolitaine et Belgique ».
- Tarifs des dessins sur mesure : non affichés (le site actuel n'en donne pas).
- Remise revendeur : non affichée.
- Le chiffre « plus de 60 articles, 7 collections, 12 revendeurs » vient du visuel du bilan des quatre ans : à mettre à jour si besoin.

## Incohérences relevées sur le site actuel

- « chat » et « chatte » pour Miroukou (la maquette dit « chatte », choix validé).
- Mondial Relay annoncé dans le blog, « non proposé » dans les CGV.
- « 5 articles » annoncés pour six types d'articles listés (page professionnels).
- Méta-description de la collection Miroukou qui parle des badges du Trombinoscope.
- Série de 4 broches Miroukou citée sans prix.

## Crédits des images

- Dessins, photos de produits, portrait, photo de Miroukou et photos des points de vente : Séverine Vos / Miroukou (site actuel).
- Cinq ambiances générées avec Grok (bureau de nuit, table d'atelier, carnet de croquis, enveloppes, papier froissé), sans aucun dessin ni produit de la marque : chacune porte la mention « Illustration générée », **à garder sur le site final**.
- Fond de carte : Natural Earth (domaine public), via world-atlas.

## À retirer à la mise en ligne définitive

- `noindex` dans les pages (`source/gabarits/commun.mjs`) et l'en-tête `X-Robots-Tag` dans `vercel.json`.
- Panier, commande, formulaire et inscription simulés (à brancher sur la vraie boutique et le vrai formulaire).
- Les mentions « à compléter » du pied de page, remplacées par les vraies pages (et un lien vers la politique de confidentialité sous les formulaires).
- La phrase « Simulation de la finition » du moment, si le client préfère.

## Fabrication

- Pages générées par `node outils/generer.mjs` depuis `donnees/` et `source/` (ne pas modifier les `.html` à la main).
- Images : `plan-images.json` et le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

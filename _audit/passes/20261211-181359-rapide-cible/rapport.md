# Rapport d’audit

Projet : `miroukou-maquette` · 11/12/2026 18:25:54 · 12 min · 4 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /boutique,/atelier,/sur-mesure,/contact

## Résumé

- Statut : **17 échec(s)**
- Passe : `20261211-181359-rapide-cible` · version ?v=1
- Échecs : **17**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (24), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens profonds (2), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (18), vitesse (4), captures (1)

## Échecs

### contraste insuffisant (4)

- **contraste insuffisant** — `/atelier` — h2#bilan-titre « Au bilan des quatre ans » — 4.31:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div.conteneur.livraison-grille > svg.tampon > g.tampon-g > text:nth-of-type(1) — 4.31:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div.conteneur.livraison-grille > svg.tampon > g.tampon-g > text:nth-of-type(2) — 4.31:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/sur-mesure` — section#references > div.conteneur > p.surtitre « Références » — 4.31:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (6)

- **photo faible affichée en grand** — `/atelier` — div.nom-dessin:nth-of-type(1) > figure.media > picture > img « Miroukou, le chat blanc, assis sur une palissade p » — dessin-miroukou-fleurs (4/5, faible, 34 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/atelier` — figure.feuille-vernis > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 32 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/atelier` — div.nom-dessin:nth-of-type(1) > figure.media > picture > img « Miroukou, le chat blanc, assis sur une palissade p » — dessin-miroukou-fleurs (4/5, faible, 46 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/atelier` — figure.feuille-vernis > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/sur-mesure` — li.ref:nth-of-type(1) > figure.media.ref-media > picture > img « Pages du livre « Les humains et nous » avec une il » — humains-nous-pages (4/5, faible, 46 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/sur-mesure` — div.conteneur.rev-grille > figure.media.rev-media > picture > img « Le stand Miroukou en exposition-vente : cartes, ca » — stand-expo (3/5, faible, 26 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/atelier` — #bilan-titre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/sur-mesure` — #references > .conteneur > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### élément recouvert (2)

- **élément recouvert** — `/contact` — aside.autres > ul.autres-liste.fx-fini > li:nth-of-type(1) > h3 « Téléphone » — par ul.autres-liste.fx-fini > li:nth-of-type(1) > p > a « 06 50 18 38 13 » _(390×844 normal)_
- **élément recouvert** — `/contact` — aside.autres > ul.autres-liste.fx-fini > li:nth-of-type(2) > h3 « E-mail » — par ul.autres-liste.fx-fini > li:nth-of-type(2) > p > a « contact@miroukou.fr » _(390×844 normal)_

### débordement horizontal (2)

- **débordement horizontal** — `/sur-mesure` — section#revendeurs > div.conteneur.rev-grille > figure.media.rev-media > picture — page large de 406 px pour un écran de 390 px _(390×844 normal, 390×844 sansWebgl)_
- **débordement horizontal** — `/sur-mesure` — section#revendeurs > div.conteneur.rev-grille > figure.media.rev-media > picture — page large de 880 px pour un écran de 844 px _(844×390 normal)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/atelier` — section#bilan.bilan.fond-vert — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 5 image(s) : grok/bureau-nuit, grok/table-atelier, grok/carnet-croquis, grok/enveloppes, grok/papier-froisse (poser les vraies images puis relancer produire.mjs)

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — section#fabrication > figure.media.feuille-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.conteneur.contact-ouv-grille > div.contact-ouv-visuel:nth-of-type(2) > figure.media.contact-ouv-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/sur-mesure` — section#comment > div.conteneur.comment-grille > figure.media.comment-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (7)

- **section sans visuel** — `/atelier` — section#parcours « Le parcours De l'imprimerie à l'illustration Liège » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/atelier` — section#bilan « Au bilan des quatre ans plus de 60 articles 7 coll » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/atelier` — main#contenu > section.bande:nth-of-type(7) « Envie d'un carnet ? Les cinq collections sont en l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/boutique` — main#contenu > section.bande:nth-of-type(4) « Une question sur un article ? Séverine répond à to » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Sujet Une commande Un dessin sur mes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansJs, 844×390 normal, 1366×768 normal, 320×568 sansJs, 390×844 sansWebgl)_
- **section sans visuel** — `/sur-mesure` — section#dessin « Ce qu'elle dessine Des animaux, des personnages, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/sur-mesure` — main#contenu > section.bande:nth-of-type(7) « Parlons-en ensemble Un échange direct et réactif a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/atelier` — à 82 ms (différence 48 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/boutique` — à 84 ms (différence 46 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/boutique` — à 76 ms (différence 30 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 62 min de travail pour 55 min de budget, 21 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 28 min pour 15 prévues.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit rapide : étapes lourdes sur /atelier, /boutique, /contact, /sur-mesure.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /atelier (1366×768) : 2713 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2692 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2698 ms depuis le premier octet
- Ouverture /sur-mesure (1366×768) : 2744 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2715 ms depuis le premier octet
- film de l'ouverture /atelier 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (390×844) : 2606 ms depuis le premier octet
- Ouverture /contact (390×844) : 2640 ms depuis le premier octet
- Ouverture /sur-mesure (390×844) : 2707 ms depuis le premier octet
- bords de l’écran /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 353 images d’intro, 9 de voile et 103 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /sur-mesure : aucune section épinglée ou plein écran.
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 283, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 0 % d'images lentes sur 438, tâche la plus longue 56 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 126, tâche la plus longue 0 ms
- Fluidité /sur-mesure 1366×768 (molette) : 0 % d'images lentes sur 303, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /sur-mesure 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- mouvement /atelier 1366×768 : 6 section(s) sur 7 bougent au défilement
- mouvement /boutique 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /atelier 390×844 : 6 section(s) sur 7 bougent au défilement
- mouvement /boutique 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse /atelier : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.81 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /sur-mesure : 0.47 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/atelier,/boutique,/contact,/sur-mesure --seulement=fichiers,mesures,mouvement
```

# Rapport d’audit

Projet : `miroukou-maquette` · 11/12/2026 18:45:07 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261211-182725-standard` · version ?v=1
- Échecs : **12**
- À regarder : **14**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (8), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (18), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-181359-rapide-cible | rapide | /boutique,/atelier,/sur-mesure,/contact | toutes | 17 | 16 | 1 | échecs |
| **20261211-182725-standard** (celle-ci) | standard | toutes | toutes | 12 | 14 | 1 | échecs |

## Échecs

### texte coupé (5)

- **texte coupé** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > div.carnet-choix:nth-of-type(2) > button.pastille:nth-of-type(3) « Seiches » — coupé par section#debut « Illustration générée Papeterie illustrée · Strasbo » _(768×1024 normal)_
- **texte coupé** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > p.carnet-legende:nth-of-type(2) « Grand carnet Renard · 14,00 € · Esprit Art Nouveau » — coupé par section#debut « Illustration générée Papeterie illustrée · Strasbo » _(768×1024 normal)_
- **texte coupé** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > p.carnet-legende:nth-of-type(2) > span.carnet-coll « Esprit Art Nouveau » — coupé par section#debut « Illustration générée Papeterie illustrée · Strasbo » _(768×1024 normal)_
- **texte coupé** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > p.carnet-finition.masque-ecran-bas:nth-of-type(3) « Vernis sélectif 3D · fin pelliculage · encres écol » — coupé par section#debut « Illustration générée Papeterie illustrée · Strasbo » _(768×1024 normal)_
- **texte coupé** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > p.carnet-finition.masque-ecran-bas:nth-of-type(3) > span « · Simulation de la finition » — coupé par section#debut « Illustration générée Papeterie illustrée · Strasbo » _(768×1024 normal)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/` — div.fabrique-visuel:nth-of-type(1) > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.fabrique-visuel:nth-of-type(1) > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/atelier` — figure.feuille-vernis > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### contraste sur image (3)

- **contraste sur image** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > div.carnet-choix:nth-of-type(2) > button.pastille:nth-of-type(2) « Chouette » — 1.19:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal, 1366×768 normal)_
- **contraste sur image** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > div.carnet-choix:nth-of-type(2) > button.pastille:nth-of-type(4) « Poissons » — 1.14:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal, 1366×768 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.surtitre:nth-of-type(1) « 404 » — 4.49:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/sur-mesure` — page large de 343 px — largeurs : 320 à 880 px (15 largeurs) _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#lettre « Ils en parlent « J'aime beaucoup le design des ill » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +5)_
- **section sans visuel** — `/atelier` — section#parcours « Le parcours De l'imprimerie à l'illustration Liège » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/atelier` — section#bilan « Au bilan des quatre ans plus de 60 articles 7 coll » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/atelier` — main#contenu > section.bande:nth-of-type(7) « Envie d'un carnet ? Les cinq collections sont en l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/boutique` — main#contenu > section.bande:nth-of-type(4) « Une question sur un article ? Séverine répond à to » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Sujet Une commande Un dessin sur mes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sur-mesure` — section#dessin « Ce qu'elle dessine Des animaux, des personnages, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/sur-mesure` — main#contenu > section.bande:nth-of-type(7) « Parlons-en ensemble Un échange direct et réactif a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### typographie française (2)

- **typographie française** — `/` — div.conteneur.fin-grille > div.avis:nth-of-type(1) > blockquote.avis-carte:nth-of-type(1) > p « « J'aime beaucoup le design des illustrations qui  » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — div.conteneur.fin-grille > div.avis:nth-of-type(1) > blockquote.avis-carte:nth-of-type(2) > p « « Il y a de l'ingéniosité et une note d'humour dan » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

### au retour arrière, élément qui réapparaît en s’animant (1)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.carnet > div.carnet-couv > canvas.carnet-lumiere _(1366×768 retour arrière, 390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/boutique` — à 84 ms (différence 45 %) (films/retour-avant-390.png) _(390×844 retour avant)_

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
- Journal v1 : 6 étape(s) notée(s), 76 min de travail pour 55 min de budget, 21 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 28 min pour 15 prévues.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /contact, /sur-mesure.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2888 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /atelier (1366×768) : 2690 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2706 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2694 ms depuis le premier octet
- Ouverture /sur-mesure (1366×768) : 2660 ms depuis le premier octet
- Ouverture / (390×844) : 2876 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2671 ms depuis le premier octet
- film de l'ouverture /atelier 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (390×844) : 2612 ms depuis le premier octet
- Ouverture /contact (390×844) : 2688 ms depuis le premier octet
- Ouverture /sur-mesure (390×844) : 2679 ms depuis le premier octet
- bords de l’écran /atelier 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /boutique 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /contact 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 427 images d’intro, 11 de voile et 146 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /sur-mesure : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 380, tâche la plus longue 54 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 0 % d'images lentes sur 420, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 130, tâche la plus longue 0 ms
- Fluidité /sur-mesure 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1381, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1372, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1333, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /sur-mesure 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /atelier 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /boutique 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /atelier 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /boutique 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.53 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.20 s de calcul au chargement (téléphone ralenti).
- Vitesse /sur-mesure : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/atelier,/sur-mesure --seulement=fichiers,mesures
```

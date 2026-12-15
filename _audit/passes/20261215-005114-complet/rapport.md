# Rapport d’audit

Projet : `miroukou-maquette` · 15/12/2026 01:14:42 · 23 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261215-005114-complet` · version ?v=4
- Échecs : **0**
- À regarder : **6**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (8), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (24), souris immobile (1), vitesse (5), captures (1)

## Échecs

Aucun.

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/atelier` — section#parcours « Le parcours De l'imprimerie à l'illustration Liège » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/atelier` — section#bilan « Au bilan des quatre ans plus de 60 articles 7 coll » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### au retour arrière, élément qui réapparaît en s’animant (1)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.carnet > div.carnet-couv > canvas.carnet-lumiere _(1366×768 retour arrière, 390×844 retour arrière)_

### lien vers une ancre : changement brusque (1)

- **lien vers une ancre : changement brusque** — `/ → /sur-mesure#dessin` — à 1382 ms (différence 20 %) (films/ancre-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.2 %), voir comparaisons/rechargement-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — svg — ondes-boutiques : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=4
- Journal v4 : 1 étape(s) notée(s), 9 min de travail, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2860 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2756 ms depuis le premier octet
- film de l'ouverture /atelier 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (1366×768) : 2690 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2712 ms depuis le premier octet
- Ouverture /sur-mesure (1366×768) : 2730 ms depuis le premier octet
- Ouverture / (390×844) : 2864 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2727 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2681 ms depuis le premier octet
- Ouverture /contact (390×844) : 2727 ms depuis le premier octet
- Ouverture /sur-mesure (390×844) : 2687 ms depuis le premier octet
- Bords de l’écran : 380 images d’intro, 6 de voile et 191 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /sur-mesure : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 2 % d'images lentes sur 374, tâche la plus longue 51 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 277, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 1 % d'images lentes sur 522, tâche la plus longue 58 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 129, tâche la plus longue 0 ms
- Fluidité /sur-mesure 1366×768 (molette) : 0 % d'images lentes sur 339, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1128, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1407, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /sur-mesure 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /atelier 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /boutique 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /atelier 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /boutique 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /sur-mesure 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.89 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.67 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.78 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /sur-mesure : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`

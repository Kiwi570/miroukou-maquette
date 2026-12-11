# Rapport d’audit

Projet : `miroukou-maquette` · 11/12/2026 18:52:26 · 6 min · 6 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261211-184618-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-181359-rapide-cible | rapide | /boutique,/atelier,/sur-mesure,/contact | toutes | 17 | 16 | 1 | échecs |
| 20261211-182725-standard | standard | toutes | toutes | 12 | 14 | 1 | échecs |
| **20261211-184618-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 3 | 12 | 0 | échecs |

## Échecs

### contraste sur image (2)

- **contraste sur image** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > div.carnet-choix:nth-of-type(2) > button.pastille:nth-of-type(2) « Chouette » — 1.19:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal, 1366×768 normal)_
- **contraste sur image** — `/` — section#debut > div.lampe-scene:nth-of-type(3) > div.carnet-choix:nth-of-type(2) > button.pastille:nth-of-type(4) « Poissons » — 1.14:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal, 1366×768 normal)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/atelier` — figure.feuille-vernis > figure.media > picture > img « Gros plan du vernis en relief : les cœurs et le no » — vernis-gros-plan (4/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (8)

- **section sans visuel** — `/` — section#lettre « Ils en parlent « J'aime beaucoup le design des ill » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/atelier` — section#parcours « Le parcours De l'imprimerie à l'illustration Liège » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/atelier` — section#bilan « Au bilan des quatre ans plus de 60 articles 7 coll » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/atelier` — main#contenu > section.bande:nth-of-type(7) « Envie d'un carnet ? Les cinq collections sont en l » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/boutique` — main#contenu > section.bande:nth-of-type(4) « Une question sur un article ? Séverine répond à to » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#formulaire « Votre message Sujet Une commande Un dessin sur mes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/sur-mesure` — section#dessin « Ce qu'elle dessine Des animaux, des personnages, d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/sur-mesure` — main#contenu > section.bande:nth-of-type(7) « Parlons-en ensemble Un échange direct et réactif a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### typographie française (2)

- **typographie française** — `/` — div.conteneur.fin-grille > div.avis:nth-of-type(1) > blockquote.avis-carte:nth-of-type(1) > p « « J'aime beaucoup le design des illustrations qui  » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — div.conteneur.fin-grille > div.avis:nth-of-type(1) > blockquote.avis-carte:nth-of-type(2) > p « « Il y a de l'ingéniosité et une note d'humour dan » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 76 min de travail pour 55 min de budget, 21 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 28 min pour 15 prévues.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /sur-mesure : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/atelier --seulement=fichiers,mesures
```

# Rapport d’audit

Projet : `miroukou-maquette` · 11/12/2026 19:22:09 · 1 min · 1 page(s) · audit complet ciblé sur / (étapes : fichiers, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261211-192131-complet-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), films d’ouverture (2), films de transition (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261211-181359-rapide-cible | rapide | /boutique,/atelier,/sur-mesure,/contact | toutes | 17 | 16 | 1 | échecs |
| 20261211-182725-standard | standard | toutes | toutes | 12 | 14 | 1 | échecs |
| 20261211-184618-complet-partiel | complet | toutes | fichiers, mesures, ecran | 3 | 12 | 0 | échecs |
| 20261211-185243-complet-cible-partiel | complet | /,/atelier | fichiers, mesures | 0 | 6 | 0 | complet |
| 20261211-185511-standard-cible-partiel | standard | /atelier | fichiers, mesures, mouvement, captures | 0 | 4 | 0 | complet |
| 20261211-185958-complet | complet | toutes | toutes | 0 | 11 | 2 | INCOMPLET |
| **20261211-192131-complet-cible-partiel** (celle-ci) | complet | / | fichiers, films | 0 | 6 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `index.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### au retour arrière, élément qui réapparaît en s’animant (1)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.carnet > div.carnet-couv > canvas.carnet-lumiere _(1366×768 retour arrière, 390×844 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/boutique` — à 86 ms (différence 65 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/boutique` — à 85 ms (différence 45 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 105 min de travail pour 100 min de budget, 21 min d’attente de l’utilisateur.
- Journal : « analyse, bibliothèque et questions » 28 min pour 15 prévues.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2887 ms depuis le premier octet
- Ouverture / (390×844) : 2880 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`

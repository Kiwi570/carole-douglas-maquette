# Rapport d’audit

Projet : `carole-douglas-maquette` · 26/11/2026 15:43:40 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261126-142554-standard` · version ?v=1
- Échecs : **3**
- À regarder : **4**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (7), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (5), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✓ présent | sur les 5 page(s) |
| 5. Un titre fait l’événement sur chaque page | ✓ présent | sur les 5 page(s) |
| 6. La scène est un geste du métier | ✓ présent | geste du métier sur / |
| 7. L’action principale a un retour physique | ✓ présent | sur /rendez-vous |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-140503-standard | standard | toutes | toutes | 27 | 31 | 1 | échecs |
| **20261126-142554-standard** (celle-ci) | standard | toutes | toutes | 3 | 4 | 1 | échecs |

## Échecs

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — section#renaissance > div > figure.media > figcaption.mention-ia « Illustration générée » — avec section#renaissance > div > p.renaissance-mots:nth-of-type(1) > span:nth-of-type(1) « Renaissance » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/` — section#renaissance > div > figure.media > figcaption.mention-ia « Illustration générée » — avec section#renaissance > div > p.renaissance-mots:nth-of-type(1) > span:nth-of-type(2) « Énergie » _(1366×768 sansJs)_
- **textes qui se chevauchent** — `/renaissance-energie` — section#formule > div.conteneur.chiffres-geants-grille > p.chiffre-geant:nth-of-type(1) « 3 mois » — avec section#formule > div.conteneur.chiffres-geants-grille > p.chiffre-geant.mot-accent:nth-of-type(2) « 490 € » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (1)

- **section sans visuel** — `/renaissance-energie` — section#formule « 3 mois 490 € Au cabinet, avenue Foch, ou en visio. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/renaissance-energie` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-renaissance-energie-*.png _(1366×768)_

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
- Journal v1 : 5 étape(s) notée(s), 50 min de travail pour 115 min de budget, 56 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /accompagnements, /entreprises, /renaissance-energie, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2744 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2779 ms depuis le premier octet
- Ouverture /entreprises (1366×768) : 2708 ms depuis le premier octet
- Ouverture /renaissance-energie (1366×768) : 2619 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2578 ms depuis le premier octet
- film de l'ouverture /rendez-vous 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2794 ms depuis le premier octet
- Ouverture /accompagnements (390×844) : 2739 ms depuis le premier octet
- Ouverture /entreprises (390×844) : 2713 ms depuis le premier octet
- Ouverture /renaissance-energie (390×844) : 2642 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2544 ms depuis le premier octet
- Bords de l’écran : 359 images d’intro, 17 de voile et 128 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /renaissance-energie : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 442, tâche la plus longue 56 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 346, tâche la plus longue 0 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /renaissance-energie 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 134, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /renaissance-energie 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Vitesse / : 0.38 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.59 s de calcul au chargement (téléphone ralenti).
- Vitesse /renaissance-energie : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/renaissance-energie --seulement=fichiers,mesures
```

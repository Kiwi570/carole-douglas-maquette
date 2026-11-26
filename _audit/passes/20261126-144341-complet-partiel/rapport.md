# Rapport d’audit

Projet : `carole-douglas-maquette` · 26/11/2026 15:50:02 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **5 échec(s)**
- Passe : `20261126-144341-complet-partiel` · version ?v=1
- Échecs : **5**
- À regarder : **1**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-140503-standard | standard | toutes | toutes | 27 | 31 | 1 | échecs |
| 20261126-142554-standard | standard | toutes | toutes | 3 | 4 | 1 | échecs |
| **20261126-144341-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 5 | 1 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Prendre rendez-vous » _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.info-cle:nth-of-type(3) « Cabinet au 107 avenue Foch, Le Havre · ou en visio » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — section#renaissance > div > figure.media > figcaption.mention-ia « Illustration générée » — avec section#renaissance > div > p.renaissance-mots:nth-of-type(1) > span:nth-of-type(1) « Renaissance » _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs)_
- **textes qui se chevauchent** — `/` — section#renaissance > div > figure.media > figcaption.mention-ia « Illustration générée » — avec section#renaissance > div > p.renaissance-mots:nth-of-type(1) > span:nth-of-type(2) « Énergie » _(844×390 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, 1728×1000 sansJs)_
- **textes qui se chevauchent** — `/renaissance-energie` — section#formule > div.conteneur.chiffres-geants-grille > p.chiffre-geant:nth-of-type(1) « 3 mois » — avec section#formule > div.conteneur.chiffres-geants-grille > p.chiffre-geant.mot-accent:nth-of-type(2) « 490 € » _(375×667 normal, 320×568 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_

## À regarder

### section sans visuel (1)

- **section sans visuel** — `/renaissance-energie` — section#formule « 3 mois 490 € Au cabinet, avenue Foch, ou en visio. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /renaissance-energie : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/renaissance-energie --seulement=fichiers,mesures
```

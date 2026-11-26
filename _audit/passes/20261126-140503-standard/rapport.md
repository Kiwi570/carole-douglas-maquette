# Rapport d’audit

Projet : `carole-douglas-maquette` · 26/11/2026 15:22:48 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **27 échec(s)**
- Passe : `20261126-140503-standard` · version ?v=1
- Échecs : **27**
- À regarder : **31**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (5), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ⚠ à regarder | présent sur / ; absent sur /accompagnements, /entreprises, /renaissance-energie, /rendez-vous |
| 5. Un titre fait l’événement sur chaque page | ✓ présent | sur les 5 page(s) |
| 6. La scène est un geste du métier | ✓ présent | geste du métier sur / |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/` — section#debut > div.hero-texte:nth-of-type(1) > span.surtitre « Sophrologue et naturopathe · Le Havre » — avec section#debut > div.hero-texte:nth-of-type(1) > h1 > span.hero-ligne:nth-of-type(1) « Retrouver » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/` — li#levier-stress > h3 « Stress et système nerveux » — avec li#levier-stress > p « Comprendre l'effet du stress sur l'énergie, la réc » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/accompagnements` — section#debut > div.titre-bandeau-tete > h1 « Mes accompagnements » — avec section#debut > div.titre-bandeau-tete > div > p.chapo:nth-of-type(1) « Une approche centrée sur la prévention santé : com » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/accompagnements` — section#debut > div.titre-bandeau-tete > h1 « Mes accompagnements » — avec div.titre-bandeau-tete > div > p.actions:nth-of-type(2) > span.info-cle « Sophrologie 65 € · Naturopathie 75 € » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/accompagnements` — section#debut > div.titre-bandeau-tete > h1 > span.mot-accent « accompagnements » — avec section#debut > div.titre-bandeau-tete > div > p.chapo:nth-of-type(1) « Une approche centrée sur la prévention santé : com » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/accompagnements` — section#debut > div.titre-bandeau-tete > h1 > span.mot-accent « accompagnements » — avec div.titre-bandeau-tete > div > p.actions:nth-of-type(2) > span.info-cle « Sophrologie 65 € · Naturopathie 75 € » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > span.surtitre « Accompagnement premium · dédié aux femmes » — avec section#debut > div.plein-cadre-texte.conteneur > h1 « Renaissance Énergie » _(1920×1080 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-grille > div > p.info-cle:nth-of-type(3) « 107 avenue Foch, Le Havre · 06 28 20 96 64 » _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > p.actions:nth-of-type(2) > span.info-cle « Appel de 30 minutes offert, sans engagement » _(1366×768 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.introuvable-grille > div > p.actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > p.actions:nth-of-type(2) > a.bouton « Réserver l'appel découverte » _(1366×768 sansJs)_

### zone tactile sous 44 px (2)

- **zone tactile sous 44 px** — `/entreprises` — div > ul.points > li:nth-of-type(2) > a « 06 28 20 96 64 » — 326 × 26 px _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/rendez-vous` — dl > div.ligne-info:nth-of-type(1) > dd > a « 06 28 20 96 64 » — 117 × 19 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### contraste insuffisant (1)

- **contraste insuffisant** — `/entreprises` — div.conteneur.devis-grille > form.formulaire.formulaire-clair > p.mention-donnees:nth-of-type(1) > a « Politique de confidentialité : à compléter » — 1.00:1 (minimum 4.5:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### contraste sur image (4)

- **contraste sur image** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > span.surtitre « Accompagnement premium · dédié aux femmes » — 1.34:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > h1 « Renaissance Énergie » — 2.69:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > h1 > span.mot-accent « Énergie » — 2.49:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/renaissance-energie` — section#debut > div.plein-cadre-texte.conteneur > span.surtitre « Accompagnement premium · dédié aux femmes » — 2.91:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### élément recouvert (5)

- **élément recouvert** — `/rendez-vous` — div.choix-grille > label.choix:nth-of-type(1) > span.choix-texte > small « 65 € » — par fieldset.rdv-etape:nth-of-type(1) > div.choix-grille > label.choix:nth-of-type(1) > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/rendez-vous` — div.choix-grille > label.choix:nth-of-type(2) > span.choix-texte > small « 75 € » — par fieldset.rdv-etape:nth-of-type(1) > div.choix-grille > label.choix:nth-of-type(2) > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/rendez-vous` — div.choix-grille > label.choix:nth-of-type(3) > span.choix-texte > small « offert » — par fieldset.rdv-etape:nth-of-type(1) > div.choix-grille > label.choix:nth-of-type(3) > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/rendez-vous` — div.choix-grille > label.choix:nth-of-type(4) > span.choix-texte > small « tarif au rappel » — par fieldset.rdv-etape:nth-of-type(1) > div.choix-grille > label.choix:nth-of-type(4) > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/rendez-vous` — div.choix-grille > label.choix:nth-of-type(5) > span.choix-texte > small « Carole vous oriente » — par fieldset.rdv-etape:nth-of-type(1) > div.choix-grille > label.choix:nth-of-type(5) > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/renaissance-energie` — page large de 340 px — largeurs : 320 px _(balayage 320–1920 normal)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#renaissance > div > p.renaissance-mots:nth-of-type(1) « Renaissance Énergie » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#renaissance > div > p.renaissance-mots:nth-of-type(1) « Renaissance Énergie » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#renaissance > div > p.renaissance-mots:nth-of-type(1) « Renaissance Énergie » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `entreprises.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : rien ne relie les sections (point 4) (4)

- **grille : rien ne relie les sections (point 4)** — `/accompagnements` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"
- **grille : rien ne relie les sections (point 4)** — `/entreprises` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"
- **grille : rien ne relie les sections (point 4)** — `/renaissance-energie` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"
- **grille : rien ne relie les sections (point 4)** — `/rendez-vous` — absent de cette page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/rendez-vous` — 0 × 0 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (4)

- **section sans visuel** — `/` — section#renaissance-detail « Renaissance Énergie Trois mois pour sortir du stre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/renaissance-energie` — section#formule « 3 mois 490 € Au cabinet, avenue Foch, ou en visio. » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#debut « Prendre rendez-vous Choisissez une prestation et v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#debut « Prendre rendez-vous Appeler le 06 28 20 96 64 107  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (16)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-visuel:nth-of-type(2) > figure.media.hero-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#reconnaitre > figure.media.reconnaitre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.outils-grille:nth-of-type(2) > article.outil:nth-of-type(1) > figure.media.outil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.outils-grille:nth-of-type(2) > article.outil:nth-of-type(2) > figure.media.outil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.outils-grille:nth-of-type(2) > article.outil:nth-of-type(3) > figure.media.outil-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#renaissance > div > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#entreprises > div.conteneur.entreprises-bande > figure.media.entreprises-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > div.conteneur.introuvable-grille > figure.media.forme-galet-large > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#debut > figure.media.bandeau-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#sophrologie > div.conteneur.deux-colonnes > figure.media.forme-galet-large > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#naturopathie > div.deux-colonnes.deux-colonnes--inverse > figure.media.forme-galet > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnements` — section#collectif > div.conteneur.deux-colonnes > figure.media.collectif-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#debut > div.conteneur.ouverture-scindee-grille > figure.media.forme-galet > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/entreprises` — section#ateliers > div.conteneur.deux-colonnes > figure.media.forme-galet-large > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/renaissance-energie` — section#debut > figure.media.plein-cadre-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/renaissance-energie` — section#pour-qui > figure.media.forme-galet > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/renaissance-energie` — écran différent à la même position après rechargement (6.0 %), voir comparaisons/rechargement-renaissance-energie-*.png _(1366×768)_

### effet qui dérive sous la souris immobile (1)

- **effet qui dérive sous la souris immobile** — `/` — [data-souris] onde — léger changement (0.4 %) 1,5 à 4,5 s après l’arrêt de la souris _(1366×768 souris)_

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
- Audit standard : étapes lourdes sur /, /accompagnements, /entreprises, /renaissance-energie, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2730 ms depuis le premier octet
- Ouverture /accompagnements (1366×768) : 2711 ms depuis le premier octet
- Ouverture /entreprises (1366×768) : 2728 ms depuis le premier octet
- Ouverture /renaissance-energie (1366×768) : 2649 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2531 ms depuis le premier octet
- Ouverture / (390×844) : 2781 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /accompagnements (390×844) : 2750 ms depuis le premier octet
- film de l'ouverture /accompagnements 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /entreprises (390×844) : 2688 ms depuis le premier octet
- film de l'ouverture /entreprises 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /renaissance-energie (390×844) : 2631 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2565 ms depuis le premier octet
- Bords de l’écran : 351 images d’intro, 18 de voile et 124 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /accompagnements : aucune section épinglée ou plein écran.
- Tient dans l'écran /entreprises : aucune section épinglée ou plein écran.
- Tient dans l'écran /renaissance-energie : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 435, tâche la plus longue 60 ms
- Fluidité /accompagnements 1366×768 (molette) : 0 % d'images lentes sur 300, tâche la plus longue 0 ms
- Fluidité /entreprises 1366×768 (molette) : 0 % d'images lentes sur 246, tâche la plus longue 0 ms
- Fluidité /renaissance-energie 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 133, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /accompagnements 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /entreprises 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /renaissance-energie 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnements : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /entreprises : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /renaissance-energie : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.37 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/accompagnements,/entreprises,/renaissance-energie,/rendez-vous --seulement=fichiers,mesures,ecran
```

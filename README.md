# Carole Douglas · maquette v2

Maquette du futur site de Carole Douglas, sophrologue, naturopathe et formatrice au Havre (site actuel : carole-douglas.com, sur Wix).
Adresse de la maquette : https://carole-douglas-maquette.vercel.app

Direction « Le cairn de galets » : galet clair, sable gris, ardoise et bleu Manche, titres en Young Serif, texte en Albert Sans. Cinq galets empilés en équilibre, comme sur la plage du Havre, représentent les cinq leviers de l'approche de Carole (stress, sommeil, respiration, mouvement, alimentation).

## Pages

| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` | titre à gauche, mer en forme de galet à droite (en bandeau au-dessus du titre sur téléphone), cairn qui se pose à l'intro |
| Accompagnements | `/accompagnements` | grand titre, puis bandeau panoramique qui s'ouvre d'une découpe en galet |
| Renaissance Énergie | `/renaissance-energie` | photo plein cadre, puis « 3 mois · 490 € » en très grand, enchaîné avec « Pour qui » |
| Entreprises | `/entreprises` | fond ardoise, image en galet à gauche, texte à droite |
| Rendez-vous | `/rendez-vous` | la demande en trois étapes dès le premier écran |
| 404 | `/404` | un galet seul sur le sable |

Non reprises pour l'instant (prévues au lot 2) : Blog, Studio en ligne et programmes, les cinq sous-pages de l'approche (fondues dans Accompagnements), page Tarifs séparée (les tarifs sont dans Accompagnements).

## Fiche : ce que le client doit fournir (à compléter)

**Obligatoire avant la mise en ligne définitive**
- Mentions légales : à compléter (nom ou raison sociale, adresse, SIRET, directeur de la publication).
- Politique de confidentialité : à compléter (newsletter, formulaires de rendez-vous et de devis).
- Hébergeur : Vercel Inc., adresse à vérifier sur vercel.com/legal au moment de la mise en ligne.
- SIRET : à compléter.
- Assurance responsabilité civile professionnelle : à compléter si Carole souhaite l'afficher.
- Crédits des illustrations générées : les images marquées « Illustration générée » ont été créées avec Grok (xAI) ; garder cette mention sur le site final.

**Retiré ou remplacé faute d'information**
- Témoignages et avis : aucun sur le site actuel, donc aucune section témoignages (Accueil, Renaissance Énergie).
- Diplômes, formations et parcours de Carole : absents du site actuel, donc rien n'est affiché (Accueil, section « Votre accompagnante »).
- Horaires d'ouverture du cabinet : absents (« sur rendez-vous uniquement »). La page Rendez-vous ne propose donc aucun créneau : Carole rappelle pour fixer l'heure.
- Tarifs des forfaits (bilan + 4 séances de sophrologie, bilan + 3 séances de naturopathie), du Programme sérénité, du Programme Vitalité et de l'Immersion Renaissance Énergie : non affichés sur le site actuel, remplacés par « tarif donné à la réservation » (Accompagnements, Renaissance Énergie, Rendez-vous).
- Tarif de la sophrologie collective chez À Corps et Âmes : non affiché ; le bouton renvoie vers la réservation d'À Corps et Âmes.
- Photo de la séance collective (« 20240403 ») : absente du zip reçu, remplacée par des illustrations générées (Accueil : salle aux tapis ; Accompagnements : groupe en cercle).
- Studio en ligne et blog : non repris pour l'instant (voir plus haut).
- Code postal du cabinet : non affiché sur le site actuel, donc non repris (« 107 avenue Foch, Le Havre »).

**À confirmer par Carole**
- Les deux photos où l'on voit Carole (sur le canapé, et le portrait sur fond noir) : identifiées d'après ses vidéos YouTube.
- Durée exacte de Renaissance Énergie : « 3 mois » sur sa page, « 3 à 4 mois » dans la description, « 1 h1 » dans la fiche de réservation Wix.
- Conditions de paiement : « chèque et espèces le jour de la séance » d'un côté, acompte de 100 € et paiement en deux fois pour Renaissance de l'autre. La maquette reprend les deux, chacune à sa place.
- La liste « Ce que nous travaillons » (Renaissance) reprend sa section « Ce que vous pouvez transformer », reformulée en objectifs, sans promesse de résultat ; « retrouver un poids d'équilibre plus naturel » a été retiré (allégation de santé à éviter).

## Incohérences relevées sur le site actuel
- Le nom de l'atelier s'écrit de quatre façons (A Corps&Âmes, À Corps et Âmes, Corps & âmes, Corps&Ames) : la maquette écrit « À Corps et Âmes ».
- La page Naturopathie a le titre et la description de partage de la sophrologie collective.
- Pas de mentions légales ni de politique de confidentialité, alors que la newsletter et les formulaires collectent des données.

## À retirer ou remplacer à la mise en ligne définitive
- La consigne `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`.
- Les formulaires simulés (rendez-vous, devis, lettre) : à brancher sur un vrai envoi (e-mail ou outil de réservation).
- La mention « Maquette de présentation » du pied de page, et les mentions « à compléter » une fois les textes fournis.
- Les phrases d'attente (« tarif donné à la réservation ») par les vrais tarifs si Carole souhaite les publier.

**À garder** : la mention « Illustration générée » sur chaque image créée par IA.

## Fabriquer le site

- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` ; pages : `source/pages/*.mjs` ; style : `assets/css/site.css` ; effets : `assets/js/site.js`.
- `node outils/generer.mjs` écrit les pages HTML (ne jamais modifier les pages produites à la main).
- Galets dessinés : `node outils/galets.mjs`.
- Images : `plan-images.json`, puis le pipeline de la bibliothèque des maquettes (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

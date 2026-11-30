// Ajoute au plan des images les nouvelles images Grok de la v2 (lot 1 du rapport d'audit).
import fs from 'node:fs';
const f = 'plan-images.json';
const p = JSON.parse(fs.readFileSync(f, 'utf8'));
const nouv = [
  { source: 'recu/grok/mains-respiration.jpg', nom: 'grok/mains-respiration', role: 'carte-service', page: 'Accueil', emplacement: 'carte Sophrologie', priorite: 'Indispensable', ratio: '4:5', largeurs: [640, 960, 1168], gabarit: 'scene-metier', alt: 'Mains posées sur le ventre, allongée sur un tapis, dans la lumière du matin',
    consigne_scene: 'Seen from slightly above, a woman lying on her back on a pale linen mat in soft morning light, only her torso visible from the shoulders to the hips, both hands resting gently on her lower belly as she breathes, an oatmeal wool sweater, relaxed fingers, a folded blanket beside her, calm and intimate, her head out of the frame' },
  { source: 'recu/grok/collectif-cercle.jpg', nom: 'grok/collectif-cercle', role: 'carte-service', page: 'Accompagnements', emplacement: 'section Sophrologie en groupe', priorite: 'Indispensable', ratio: '4:5', largeurs: [640, 960, 1168], gabarit: 'scene-metier', alt: 'Un petit groupe assis en cercle sur des coussins, vu de dos, le soir',
    consigne_scene: 'A small group of five women seen strictly from behind, sitting cross-legged on round cushions in a loose circle in a bright wooden-floored studio in the early evening, shoulders relaxed, eyes closed, warm soft lamps and the last blue light of dusk through tall windows, faces never visible, each person clearly separated, calm and gentle' },
  { source: 'recu/grok/renaissance-aube.jpg', source_mobile: 'recu/grok/renaissance-aube-mobile.jpg', nom: 'grok/renaissance-aube', role: 'ouverture', page: 'Accueil', emplacement: 'Renaissance Énergie, image qui s’ouvre en plein écran au lever du jour', priorite: 'Indispensable', ratio: '16:9', mobile: '9:16', zone_texte: 'centre', alt: 'Lever du soleil sur la Manche, vu depuis une plage de galets',
    consigne_scene: 'A wide calm sea at the very first minutes of sunrise seen from a pebble beach, the sun just above the horizon slightly left of center, a long path of warm golden light on the water, smooth grey and white flint pebbles in the foreground, pale blue sky turning apricot near the horizon, light sea mist, nobody, no boat, vast and hopeful' },
  { source: 'recu/grok/mains-tasse.jpg', nom: 'grok/mains-tasse', role: 'portrait', page: 'Renaissance Énergie', emplacement: 'section Pour qui', priorite: 'Indispensable', ratio: '4:5', largeurs: [640, 960, 1168], gabarit: 'scene-metier', alt: 'Deux mains tiennent une tasse chaude près d’une fenêtre qui donne sur la mer',
    consigne_scene: 'Close-up of two hands of one woman holding a warm matte ceramic mug, the sleeves of a soft oatmeal wool sweater, steam rising gently, a window behind with the grey sea blurred in soft morning light, only the hands and forearms visible, no face, intimate and quiet' },
  { source: 'recu/grok/entreprises-pause.jpg', nom: 'grok/entreprises-pause', role: 'galerie', page: 'Entreprises', emplacement: 'section Ateliers QVCT', priorite: 'Conseillée', ratio: '4:5', largeurs: [640, 960, 1168], alt: 'Une petite équipe vue de dos fait une pause étirements dans un bureau lumineux',
    consigne_scene: 'In a bright modern office with large windows, three colleagues seen strictly from behind stand near their desks doing a gentle stretching break, arms raised slowly overhead, each person clearly separated, plain unbranded laptops closed on the desks, plants, soft morning light, calm and friendly, faces never visible' },
];
for (const e of nouv) if (!p.find((x) => x.nom === e.nom)) p.push(e);
fs.writeFileSync(f, JSON.stringify(p, null, 2));
console.log(p.length, 'entrées');

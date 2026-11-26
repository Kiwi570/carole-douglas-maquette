#!/usr/bin/env node
/* Galets dessinés pour le cairn (accueil, leviers, appel final, 404).
   Rendus une fois en PNG transparents (pas de filtre SVG recalculé à chaque image dans la page) :
   forme de silex roulé, ombrage doux, grain fin, parfois une veine claire.
   Usage : node outils/galets.mjs   (écrit assets/images/galets/galet-<n>.png et .webp) */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const sortie = join(racine, 'assets/images/galets');
mkdirSync(sortie, { recursive: true });

/* Du bas vers le haut du cairn : du plus large au plus petit. l × h en px CSS (rendu en 2x). */
const GALETS = [
  { n: 1, l: 300, h: 92, teinte: ['#9c968c', '#6f6a62', '#c4bfb5'], veine: false, graine: 3, bosse: [0.02, -0.04] },
  { n: 2, l: 250, h: 84, teinte: ['#8a8f91', '#5d6467', '#b9bfc0'], veine: true, graine: 7, bosse: [-0.03, 0.03] },
  { n: 3, l: 210, h: 76, teinte: ['#b1aa9e', '#7d776d', '#d6d1c7'], veine: false, graine: 11, bosse: [0.04, 0.02] },
  { n: 4, l: 170, h: 66, teinte: ['#7e7a75', '#55524e', '#aaa59f'], veine: false, graine: 17, bosse: [-0.02, -0.03] },
  { n: 5, l: 128, h: 56, teinte: ['#a39c92', '#746e66', '#cbc5bb'], veine: true, graine: 23, bosse: [0.03, 0.04] },
];

/* Contour de galet : ellipse un peu aplatie dessous, légèrement asymétrique. */
function contour(w, h, [bx, by]) {
  const cx = w / 2, cy = h / 2, rx = w / 2 * 0.92, ry = h / 2 * 0.9;
  const pts = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const dessous = Math.sin(a) > 0 ? 1 - 0.1 * Math.sin(a) ** 3 : 1;           /* base plus plate : il tient debout */
    const irr = 1 + bx * Math.cos(2 * a) + by * Math.sin(3 * a);
    pts.push([cx + Math.cos(a) * rx * irr, cy + Math.sin(a) * ry * irr * dessous]);
  }
  /* Courbe lisse (Catmull-Rom vers Bézier). */
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length], p3 = pts[(i + 2) % pts.length];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}

for (const g of GALETS) {
  const k = 2, w = g.l * k, h = g.h * k;
  const d = contour(w, h, g.bosse);
  const [moyen, ombre, lumiere] = g.teinte;
  const veine = g.veine
    ? `<path d="M${w * 0.18} ${h * 0.78} C ${w * 0.38} ${h * 0.52}, ${w * 0.6} ${h * 0.58}, ${w * 0.86} ${h * 0.22}" fill="none" stroke="#efece6" stroke-opacity=".38" stroke-width="${h * 0.07}" stroke-linecap="round" filter="url(#flou)"/>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <clipPath id="forme"><path d="${d}"/></clipPath>
    <radialGradient id="relief" cx="38%" cy="30%" r="80%">
      <stop offset="0" stop-color="${lumiere}"/><stop offset=".45" stop-color="${moyen}"/><stop offset="1" stop-color="${ombre}"/>
    </radialGradient>
    <linearGradient id="dessous" x1="0" y1="0" x2="0" y2="1">
      <stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/>
    </linearGradient>
    <radialGradient id="reflet" cx="34%" cy="22%" r="30%">
      <stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="${g.graine}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 .9 -.35"/>
    </filter>
    <filter id="taches" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="2" seed="${g.graine + 5}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -.72"/>
    </filter>
    <filter id="flou"><feGaussianBlur stdDeviation="${h * 0.012}"/></filter>
    <filter id="points" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="${g.graine + 2}"/>
      <feColorMatrix type="matrix" values="0 0 0 0 .95  0 0 0 0 .94  0 0 0 0 .92  0 0 0 9 -6.2"/>
    </filter>
    <radialGradient id="bord" cx="50%" cy="46%" r="54%">
      <stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/>
    </radialGradient>
  </defs>
  <g clip-path="url(#forme)">
    <rect width="${w}" height="${h}" fill="url(#relief)"/>
    <rect width="${w}" height="${h}" filter="url(#taches)" opacity=".22"/>
    ${veine}
    <rect width="${w}" height="${h}" filter="url(#grain)" opacity=".75" style="mix-blend-mode:overlay"/>
    <rect width="${w}" height="${h}" filter="url(#points)" opacity=".35"/>
    <ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2}" ry="${h / 2}" fill="url(#bord)"/>
    <rect width="${w}" height="${h}" fill="url(#dessous)"/>
    <rect width="${w}" height="${h}" fill="url(#reflet)"/>
  </g>
</svg>`;
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  await sharp(png).toFile(join(sortie, `galet-${g.n}.png`));
  await sharp(png).webp({ quality: 86, alphaQuality: 90 }).toFile(join(sortie, `galet-${g.n}.webp`));
  console.log(`galet-${g.n} : ${g.l}×${g.h} (rendu ${w}×${h})`);
}

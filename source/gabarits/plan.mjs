/* Plan schématique du centre du Havre (accueil, rendez-vous) : l'avenue Foch mène à la mer, repère du cabinet.
   Volontairement non à l'échelle, et dit comme tel. */
import { html } from '../../outils/gabarit.mjs';

export const plan = (c, classe = '') => html`<figure class="plan ${classe}" data-visuel>
    <svg viewBox="0 0 600 480" role="img" aria-label="${c.s('accueil.cabinet.planTitre')}" data-fx="trace">
      <path class="plan-mer" d="M0 0 H150 C 128 90, 168 170, 140 250 C 118 320, 150 400, 132 480 H0 Z"/>
      <path class="plan-cote" data-fx-trait d="M150 0 C 128 90, 168 170, 140 250 C 118 320, 150 400, 132 480"/>
      <text class="plan-mer-texte" x="64" y="250" text-anchor="middle" transform="rotate(-90 64 250)">${c.t('accueil.cabinet.mer')}</text>
      <path class="plan-rue" d="M240 40 C 300 120, 300 300, 250 460"/>
      <path class="plan-rue" d="M380 30 L 400 460"/>
      <path class="plan-rue" d="M520 40 L 500 450"/>
      <path class="plan-rue" d="M200 380 C 320 360, 430 372, 600 350"/>
      <path class="plan-avenue" data-fx-trait d="M150 196 C 260 190, 420 196, 590 188"/>
      <text class="plan-avenue-texte" x="420" y="176">${c.t('accueil.cabinet.avenue')}</text>
      <circle class="plan-onde" cx="330" cy="193" r="22"/>
      <circle class="plan-repere-fond" cx="330" cy="193" r="11" data-repere/>
      <text class="plan-repere-texte" x="306" y="244">${c.t('accueil.cabinet.repere')}</text>
    </svg>
    <figcaption>${c.t('accueil.cabinet.plan')}</figcaption>
  </figure>`;

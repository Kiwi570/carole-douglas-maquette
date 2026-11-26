/* Renaissance Énergie : ouverture plein cadre, puis « 3 mois · 490 € » en très grand.
   Pour qui, cinq piliers sur un trait qui se dessine, ce qui se travaille et ce qui est compris, modalités. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'renaissance-energie', fichier: 'renaissance-energie', imagePartage: 'grok/renaissance-ouverture-1280.webp' };

const galet = (n, classe = '') => html`<img class="${classe}" src="/assets/images/galets/galet-${n}.webp" alt="" width="${[0, 300, 250, 210, 170, 128][n]}" height="${[0, 92, 84, 76, 66, 56][n]}" loading="lazy" decoding="async">`;

export default (c) => html`
<section class="plein-cadre ecran" id="debut">
  ${c.media({ nom: 'grok/renaissance-ouverture', alt: c.s('renaissance.alt'), cadrage: '64% 55%', cadrageMobile: '58% 60%', priorite: true, classe: 'plein-cadre-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="7"' })}
  <div class="plein-cadre-texte conteneur">
    <span class="surtitre" data-ouverture-page>${c.t('renaissance.surtitre')}</span>
    <h1 data-ouverture-page data-iris-centre data-grille="typo">${c.t('renaissance.titre1')}<br><span class="mot-accent">${c.t('renaissance.titre2')}</span></h1>
    <p class="chapo masque-ecran-tres-bas" data-ouverture-page>${c.t('renaissance.texte')}</p>
    <p class="actions" data-ouverture-page>${c.lien('rendez-vous', { params: 'prestation=renaissance', classe: 'bouton', texte: c.t('renaissance.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
    <span class="info-cle" data-info-cle>${c.t('renaissance.info')}</span></p>
  </div>
</section>

<section class="section bande-sable chiffres-geants" id="formule">
  <div class="conteneur chiffres-geants-grille">
    <p class="chiffre-geant" data-anime="lignes" data-prix>${c.t('renaissance.duree')}</p>
    <p class="chiffre-geant mot-accent" data-anime="lignes" data-prix>${c.t('renaissance.prix')}</p>
    <p class="chiffre-geant-texte" data-anime>${c.t('renaissance.modalites')}. ${c.t('accueil.renaissance.texte')}</p>
  </div>
</section>

<section class="section conteneur deux-colonnes" id="pour-qui">
  ${c.media({ nom: 'grok/accueil-reconnaissez', alt: c.s('accueil.reconnaitre.alt'), cadrage: '50% 45%', classe: 'forme-galet pour-qui-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
  <div>
    <h2 data-anime="lignes">${c.t('renaissance.pourqui.titre')}</h2>
    <p class="chapo">${c.t('renaissance.pourqui.texte')}</p>
    <ul class="situations situations--compactes">
      <li class="situations-fil" aria-hidden="true" data-effet="phrases-allumees"><span></span></li>
      ${c.donnees.renaissance.pourqui.map((s) => html`<li class="situation">${s}</li>`)}
    </ul>
  </div>
</section>

<section class="section ardoise" id="piliers">
  <div class="conteneur">
    <div class="piliers-tete">
      <h2 data-anime="lignes">${c.t('renaissance.piliers.titre')}</h2>
      <p class="chapo" data-anime>${c.t('renaissance.piliers.texte')}</p>
    </div>
    <div class="piliers">
      <svg class="piliers-trait" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path data-fx-trait d="M10 70 C 120 20, 200 110, 300 64 S 480 18, 600 66 S 800 112, 990 52" fill="none" stroke="#8CC7C4" stroke-width="2.5" stroke-linecap="round"/></svg>
      <ol class="piliers-liste" data-anime="cascade" data-visuel data-grille="fil">
        ${c.donnees.renaissance.piliers.map((p) => html`<li>${galet(p.galet, 'pilier-galet')}<h3>${p.titre}</h3></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="section conteneur" id="contenu-accompagnement">
  <div class="deux-colonnes deux-colonnes--haut">
    <div>
      <h2 data-anime="lignes">${c.t('renaissance.travail.titre')}</h2>
      <ul class="points points--grands" data-anime="cascade">
        ${c.donnees.renaissance.travail.map((t) => html`<li>${t}</li>`)}
      </ul>
      <p class="note-sante">${c.t('renaissance.travail.note')} ${c.t('commun.sante')}</p>
    </div>
    <div>
      <h2 data-anime="lignes">${c.t('renaissance.inclus.titre')}</h2>
      <ul class="inclus inclus--cartes" data-anime="cascade" data-visuel>
        ${c.donnees.renaissance.inclus.map((x, i) => html`<li>${galet([5, 4, 3, 2][i])}<div><h3>${x.titre}</h3><p>${x.texte}</p></div></li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="section ardoise appel-final" id="appel">
  <div class="conteneur appel">
    <div>
      <h2 data-anime="lignes">${c.t('renaissance.appel.titre')}</h2>
      <p class="chapo" data-anime>${c.t('renaissance.appel.texte')}</p>
      <ul class="points">
        <li>${c.t('renaissance.acompte')}</li>
        <li>${c.t('renaissance.deuxFois')}</li>
        <li>${c.t('renaissance.annulation')}</li>
      </ul>
      <p class="actions">
        ${c.lien('rendez-vous', { params: 'prestation=renaissance', classe: 'bouton', texte: c.t('renaissance.appel.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.appel.appeler')}</a>
      </p>
      <p class="petit">${c.t('renaissance.immersion')}</p>
    </div>
    <div class="avec-carole">
      ${c.media({ nom: 'carole-douglas-portrait', alt: c.s('renaissance.appel.altPortrait'), cadrage: '48% 40%', classe: 'forme-galet avec-carole-portrait', sizes: '220px', attrs: 'data-effet="decoupe-galet"' })}
      <p>${c.t('renaissance.appel.avec')}</p>
    </div>
  </div>
</section>
`;

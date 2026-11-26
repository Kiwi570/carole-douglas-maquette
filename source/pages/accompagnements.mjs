/* Accompagnements : grand titre puis bandeau panoramique qui s'ouvre d'une découpe en galet.
   Approche (5 leviers), sophrologie, naturopathie, séance collective, tarifs et conditions. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accompagnements', fichier: 'accompagnements', imagePartage: 'grok/accompagnements-ouverture-1280.webp' };

const galet = (n, classe = '') => html`<img class="${classe}" src="/assets/images/galets/galet-${n}.webp" alt="" width="${[0, 300, 250, 210, 170, 128][n]}" height="${[0, 92, 84, 76, 66, 56][n]}" loading="lazy" decoding="async">`;

export default (c) => html`
<section class="page-titre conteneur titre-bandeau" id="debut">
  <div class="titre-bandeau-tete">
    <h1 data-ouverture-page data-grille="typo">${c.t('accompagnements.titre1')} <span class="mot-accent">${c.t('accompagnements.titre2')}</span></h1>
    <div data-ouverture-page>
      <p class="chapo">${c.t('accompagnements.texte')}</p>
      <p class="actions">${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accompagnements.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="info-cle" data-info-cle data-prix>${c.t('accompagnements.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/accompagnements-ouverture', alt: c.s('accompagnements.alt'), cadrage: '50% 55%', priorite: true, classe: 'bandeau-media', sizes: '(max-width: 760px) 100vw, 1280px', attrs: 'data-fx="parallaxe" data-fx-force="8" data-iris-centre' })}
  <nav class="sommaire-page-nav" aria-label="${c.s('accompagnements.sommaire')}">
    <ul class="sommaire-page">
      <li><a href="#approche">${c.t('accompagnements.approche.titre')}</a></li>
      <li><a href="#sophrologie">${c.t('accompagnements.sophro.titre')}</a></li>
      <li><a href="#naturopathie">${c.t('accompagnements.naturo.titre')}</a></li>
      <li><a href="#collectif">${c.t('accompagnements.collectif.titre')}</a></li>
      <li><a href="#tarifs">${c.t('accompagnements.tarifs.titre')}</a></li>
    </ul>
  </nav>
</section>

<section class="section conteneur approche" id="approche">
  <div class="approche-tete">
    <h2 data-anime="lignes">${c.t('accompagnements.approche.titre')}</h2>
    <p class="chapo" data-anime>${c.t('accompagnements.approche.texte')}</p>
  </div>
  <ol class="approche-liste" data-anime="cascade" data-visuel data-grille="fil">
    ${c.donnees.leviers.map((l) => html`<li id="approche-${l.id}">${galet(l.galet, 'approche-galet')}<h3>${l.titre}</h3><p>${l.texte}</p></li>`)}
  </ol>
</section>

<section class="section bande-sable" id="sophrologie">
  <div class="conteneur deux-colonnes fiche-outil">
    <div>
      <span class="surtitre" data-prix>${c.t('accompagnements.sophro.surtitre')}</span>
      <h2 data-anime="lignes">${c.t('accompagnements.sophro.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accompagnements.sophro.texte')}</p>
      <dl>
        <div class="ligne-info"><dt>Outils</dt><dd>${c.t('accompagnements.sophro.outils')}</dd></div>
        <div class="ligne-info"><dt>Objectif</dt><dd>${c.t('accompagnements.sophro.but')}</dd></div>
        <div class="ligne-info"><dt>Où</dt><dd>${c.t('commun.visio')}</dd></div>
        <div class="ligne-info"><dt>Forfait</dt><dd>${c.t('accompagnements.sophro.forfait')}</dd></div>
      </dl>
      <p class="actions" style="margin-top:24px">${c.lien('rendez-vous', { params: 'prestation=sophrologie', classe: 'bouton', texte: c.t('accompagnements.action') })}</p>
    </div>
    ${c.media({ nom: 'grok/sophrologie-souffle', alt: c.s('accompagnements.sophro.alt'), cadrage: '50% 55%', classe: 'forme-galet-large', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-effet="decoupe-galet"' })}
  </div>
</section>

<section class="section conteneur" id="naturopathie">
  <div class="deux-colonnes deux-colonnes--inverse fiche-outil">
    <div>
      <span class="surtitre" data-prix>${c.t('accompagnements.naturo.surtitre')}</span>
      <h2 data-anime="lignes">${c.t('accompagnements.naturo.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accompagnements.naturo.texte')}</p>
      <dl>
        <div class="ligne-info"><dt>Leviers</dt><dd>${c.t('accompagnements.naturo.outils')}</dd></div>
        <div class="ligne-info"><dt>Déroulé</dt><dd>${c.t('accompagnements.naturo.but')}</dd></div>
        <div class="ligne-info"><dt>Où</dt><dd>${c.t('commun.visio')}</dd></div>
        <div class="ligne-info"><dt>Forfait</dt><dd>${c.t('accompagnements.naturo.forfait')}</dd></div>
      </dl>
      <p class="actions" style="margin-top:24px">${c.lien('rendez-vous', { params: 'prestation=naturopathie', classe: 'bouton', texte: c.t('accompagnements.action') })}</p>
    </div>
    ${c.media({ nom: 'grok/naturopathie-table', alt: c.s('accompagnements.naturo.alt'), cadrage: '50% 50%', classe: 'forme-galet', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="section ardoise" id="collectif">
  <div class="conteneur deux-colonnes">
    ${c.media({ nom: 'grok/outil-collective', alt: c.s('accompagnements.collectif.alt'), cadrage: '50% 55%', classe: 'collectif-media forme-galet', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-effet="decoupe-galet"' })}
    <div>
      <span class="surtitre">${c.t('accompagnements.collectif.surtitre')}</span>
      <h2 data-anime="lignes">${c.t('accompagnements.collectif.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accompagnements.collectif.texte')}</p>
      <p class="citation" data-anime>${c.t('accompagnements.collectif.citation')}</p>
      <p class="info-cle">${c.t('accompagnements.collectif.lieu')}</p>
      <p class="actions"><a class="bouton" href="https://www.acorpsetameslehavre.com/" target="_blank" rel="noopener" aria-label="${c.s('accompagnements.collectif.reserver') + ' ' + c.s('commun.nouvelOnglet')}">${c.t('accompagnements.collectif.reserver')}</a></p>
    </div>
  </div>
</section>

<section class="section conteneur tarifs" id="tarifs">
  <div class="tarifs-grille">
    <div>
      <h2 data-anime="lignes">${c.t('accompagnements.tarifs.titre')}</h2>
      <p class="chapo">${c.t('accompagnements.tarifs.texte')}</p>
      <table class="tarifs-table" data-anime>
        <tbody>
          <tr><th scope="row">${c.t('accompagnements.sophro.titre')}<small>Séance individuelle, 1 h à 1 h 30</small></th><td data-prix>65 €</td></tr>
          <tr><th scope="row">${c.t('accompagnements.naturo.titre')}<small>Séance individuelle</small></th><td data-prix>75 €</td></tr>
          <tr><th scope="row">${c.t('pages.renaissance-energie.nav')}<small>Accompagnement premium de 3 mois</small></th><td data-prix>490 €</td></tr>
          <tr><th scope="row">${c.t('accompagnements.tarifs.entreprise')}<small>Formations, ateliers, séances</small></th><td data-prix>${c.t('accompagnements.tarifs.devis')}</td></tr>
        </tbody>
      </table>
      <ul class="points">
        <li>${c.t('accompagnements.tarifs.paiement')}</li>
        <li>${c.t('accompagnements.tarifs.mutuelle')}</li>
        <li>${c.t('accompagnements.tarifs.annulation')}</li>
      </ul>
      <p class="note-sante">${c.t('commun.sante')}</p>
    </div>
    <div class="appel-cairn tarifs-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[1, 3, 5].map((n) => galet(n))}</div>
  </div>
</section>

<section class="section ardoise appel-final" id="appel">
  <div class="conteneur appel">
    <div>
      <h2 data-anime="lignes">${c.t('accompagnements.appel.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accompagnements.appel.texte')}</p>
      <p class="actions">
        ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accompagnements.appel.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.appel.appeler')}</a>
      </p>
    </div>
    <div class="appel-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[2, 4, 5].map((n) => galet(n))}</div>
  </div>
</section>
`;

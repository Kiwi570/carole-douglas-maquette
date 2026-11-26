/* Entreprises (TINOVA Formation) : ouverture sur fond ardoise, image en galet à gauche, texte à droite.
   Formations, ateliers QVCT, sophrologie en entreprise, conférences, demande de devis simulée. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'entreprises', fichier: 'entreprises', imagePartage: 'grok/entreprises-ouverture-1280.webp' };

const galet = (n, classe = '') => html`<img class="${classe}" src="/assets/images/galets/galet-${n}.webp" alt="" width="${[0, 300, 250, 210, 170, 128][n]}" height="${[0, 92, 84, 76, 66, 56][n]}" loading="lazy" decoding="async">`;
const FORMATS = [
  ['stress', 'Formation gestion du stress et prévention de l’épuisement'],
  ['sommeil', 'Formation sommeil et récupération'],
  ['atelier', 'Atelier QVCT'],
  ['sophrologie', 'Sophrologie en entreprise'],
  ['evenement', 'Conférence, séminaire ou team-building'],
  ['autre', 'Je ne sais pas encore'],
];

export default (c) => html`
<section class="ecran ardoise ouverture-scindee" id="debut">
  <div class="conteneur ouverture-scindee-grille">
    ${c.media({ nom: 'grok/entreprises-ouverture', alt: c.s('entreprises.alt'), cadrage: '50% 55%', priorite: true, classe: 'forme-galet ouverture-scindee-media', sizes: '(max-width: 760px) 70vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
    <div>
      <span class="surtitre" data-ouverture-page>${c.t('entreprises.surtitre')}</span>
      <h1 data-ouverture-page data-grille="typo">${c.t('entreprises.titre1')} <span class="mot-accent">${c.t('entreprises.titre2')}</span></h1>
      <p class="chapo masque-ecran-tres-bas" data-ouverture-page>${c.t('entreprises.texte')}</p>
      <p class="actions" data-ouverture-page>${c.lien('entreprises', { ancre: 'devis', classe: 'bouton', texte: c.t('entreprises.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="info-cle" data-info-cle data-ouverture-page>${c.t('entreprises.info')}</p>
    </div>
  </div>
</section>

<section class="section conteneur" id="formations">
  <div class="outils-tete">
    <h2 data-anime="lignes">${c.t('entreprises.formations.titre')}</h2>
    <p class="chapo" data-anime>${c.t('entreprises.formations.texte')}</p>
  </div>
  <div class="formations-grille" data-anime="cascade" data-visuel data-grille="fil">
    ${c.donnees.entreprises.formations.map((f, i) => html`<article class="carte-douce carte-formation">
      ${galet(i ? 3 : 1, 'carte-douce-galet')}
      <span class="surtitre">Formation</span>
      <h3>${f.titre}</h3>
      <p>${f.texte}</p>
      ${c.lien('entreprises', { ancre: 'devis', params: `format=${i ? 'sommeil' : 'stress'}`, classe: 'lien-fleche', texte: c.t('entreprises.action') })}
    </article>`)}
  </div>
</section>

<section class="section bande-sable" id="ateliers">
  <div class="conteneur deux-colonnes">
    <div>
      <h2 data-anime="lignes">${c.t('entreprises.ateliers.titre')}</h2>
      <p class="chapo" data-anime>${c.t('entreprises.ateliers.texte')}</p>
      <ol class="liste-numerotee" data-anime="cascade">
        ${c.donnees.entreprises.ateliers.map((a) => html`<li><h3>${a.titre}</h3><p>${a.texte}</p></li>`)}
      </ol>
      <p>${c.lien('entreprises', { ancre: 'devis', params: 'format=atelier', classe: 'lien-fleche', texte: c.t('entreprises.action') })}</p>
    </div>
    ${c.media({ nom: 'grok/entreprises-atelier', alt: c.s('entreprises.ateliers.alt'), cadrage: '50% 50%', classe: 'forme-galet-large', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-effet="decoupe-galet"' })}
  </div>
</section>

<section class="section conteneur" id="sophrologie-entreprise">
  <div class="deux-cartes">
    <article class="carte-douce carte-grande">
      <span class="surtitre" data-prix>${c.t('entreprises.sophro.duree')}</span>
      <h2 data-anime="lignes">${c.t('entreprises.sophro.titre')}</h2>
      <p>${c.t('entreprises.sophro.texte')}</p>
      <ul class="points">${c.donnees.entreprises.themes.map((t) => html`<li>${t}</li>`)}</ul>
      ${c.lien('entreprises', { ancre: 'devis', params: 'format=sophrologie', classe: 'lien-fleche', texte: c.t('entreprises.action') })}
    </article>
    <article class="carte-douce carte-grande" id="evenements">
      <span class="surtitre">TINOVA</span>
      <h2 data-anime="lignes">${c.t('entreprises.evenements.titre')}</h2>
      <p>${c.t('entreprises.evenements.texte')}</p>
      <div class="appel-cairn carte-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[2, 3, 5].map((n) => galet(n))}</div>
      ${c.lien('entreprises', { ancre: 'devis', params: 'format=evenement', classe: 'lien-fleche', texte: c.t('entreprises.action') })}
    </article>
  </div>
</section>

<section class="section ardoise appel-final" id="devis">
  <div class="conteneur devis-grille">
    <div>
      <h2 data-anime="lignes">${c.t('entreprises.devis.titre')}</h2>
      <p class="chapo" data-anime>${c.t('entreprises.devis.texte')}</p>
      <ul class="points">
        <li>${c.t('commun.declaration')}</li>
        <li><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a> · <span class="pied-email">${c.site.contact.email}</span></li>
      </ul>
      <div class="appel-cairn devis-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[1, 3, 5].map((n) => galet(n))}</div>
    </div>
    <form class="formulaire formulaire-clair" data-formulaire action="#" novalidate>
      <div class="champs-deux">
        <div class="champ"><label for="d-entreprise">${c.t('entreprises.devis.entreprise')}</label><input id="d-entreprise" name="entreprise" autocomplete="organization" required></div>
        <div class="champ"><label for="d-nom">${c.t('entreprises.devis.nom')}</label><input id="d-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="d-email">${c.t('entreprises.devis.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="d-tel">${c.t('entreprises.devis.tel')}</label><input id="d-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
      <div class="champ"><label for="d-format">${c.t('entreprises.devis.format')}</label>
        <select id="d-format" name="format">${FORMATS.map(([v, t]) => html`<option value="${v}"${v === 'autre' ? html` selected` : ''}>${t}</option>`)}</select></div>
      <div class="champ"><label for="d-effectif">${c.t('entreprises.devis.effectif')}</label><input id="d-effectif" name="effectif" inputmode="numeric"></div>
      <div class="champ"><label for="d-message">${c.t('entreprises.devis.message')}</label><textarea id="d-message" name="message" rows="4" required></textarea></div>
      <p class="mention-donnees">${c.tb('entreprises.devis.donnees')}</p>
      <button type="submit" class="bouton">${c.t('entreprises.devis.envoyer')}</button>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>
`;

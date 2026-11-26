/* Accueil · direction « Le cairn de galets ».
   Ordre de lecture de la visiteuse : se reconnaître, comprendre l'approche (5 leviers), voir les outils et les prix,
   l'accompagnement phare, le cabinet, puis les entreprises et les ressources, enfin l'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const galet = (n, classe = '', attrs = '') => html`<img class="${classe}" src="/assets/images/galets/galet-${n}.webp" alt="" width="${[0, 300, 250, 210, 170, 128][n]}" height="${[0, 92, 84, 76, 66, 56][n]}" decoding="async"${brut(attrs ? ' ' + attrs : '')}>`;

export default (c) => html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <span class="surtitre">${c.t('accueil.hero.surtitre')}</span>
    <h1 data-anime="gsap" data-grille="typo"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span><span class="hero-ligne">${c.t('accueil.hero.titre2')}</span><span class="hero-ligne mot-accent">${c.t('accueil.hero.titre3')}</span></h1>
    <p class="chapo" data-anime>${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime>
      ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('accompagnements', { ancre: 'approche', classe: 'bouton bouton--contour', texte: c.t('accueil.hero.approche') })}
    </p>
    <p class="info-cle" data-info-cle data-anime>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-visuel">
    ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', priorite: true, classe: 'hero-media forme-galet', sizes: '(max-width: 760px) 80vw, 42vw', attrs: 'data-fx="onde"' })}
    <div class="cairn" role="img" aria-label="${c.s('accueil.hero.cairn')}" data-iris-centre data-effet="cairn" data-grille="manipuler fil">
      ${[1, 2, 3, 4, 5].map((n) => galet(n, 'cairn-galet', n === 1 ? 'fetchpriority="high"' : ''))}
    </div>
  </div>
</section>

<section class="section conteneur reconnaitre" id="reconnaitre">
  ${c.media({ nom: 'grok/accueil-reconnaissez', alt: c.s('accueil.reconnaitre.alt'), cadrage: '50% 45%', classe: 'reconnaitre-media forme-galet', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
  <div>
    <h2 data-anime="lignes">${c.t('accueil.reconnaitre.titre')}</h2>
    <p class="chapo">${c.t('accueil.reconnaitre.intro')}</p>
    <ul class="situations">
      <li class="situations-fil" aria-hidden="true" data-effet="phrases-allumees"><span></span></li>
      ${c.donnees.situations.map((s) => html`<li class="situation">${s}</li>`)}
    </ul>
    <p class="reconnaitre-conclusion" data-anime>${c.t('accueil.reconnaitre.conclusion')}</p>
    <p>${c.lien('renaissance-energie', { classe: 'lien-fleche', texte: c.t('accueil.reconnaitre.lien') })}</p>
  </div>
</section>

<section class="section bande-sable" id="leviers">
  <div class="conteneur">
    <div class="leviers-tete">
      <div>
        <span class="surtitre">${c.t('accueil.leviers.surtitre')}</span>
        <h2 data-anime="lignes">${c.t('accueil.leviers.titre')}</h2>
      </div>
      <p class="chapo" data-anime>${c.t('accueil.leviers.texte')}</p>
    </div>
    <ol class="leviers-grille" data-effet="cairn-defait" data-grille="scene" data-visuel>
      ${c.donnees.leviers.map((l) => html`<li class="levier" id="levier-${l.id}">
        <div class="levier-galet">${galet(l.galet, 'levier-galet-img')}</div>
        <h3>${l.titre}</h3>
        <p>${l.texte}</p>
      </li>`)}
    </ol>
    <p class="leviers-lien">${c.lien('accompagnements', { ancre: 'approche', classe: 'lien-fleche', texte: c.t('accueil.leviers.lien') })}</p>
  </div>
</section>

<section class="section conteneur" id="outils">
  <div class="outils-tete">
    <span class="surtitre">${c.t('accueil.outils.surtitre')}</span>
    <h2 data-anime="lignes">${c.t('accueil.outils.titre')}</h2>
    <p class="chapo" data-anime>${c.t('accueil.outils.texte')}</p>
  </div>
  <div class="outils-grille">
    <article class="outil">
      ${c.media({ nom: 'grok/outil-sophrologie', alt: c.s('accompagnements.sophro.alt'), classe: 'outil-media forme-galet', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
      <span class="surtitre" data-prix>${c.t('accompagnements.sophro.surtitre')}</span>
      <h3>${c.t('accompagnements.sophro.titre')}</h3>
      <p>${c.t('accompagnements.sophro.outils')}. ${c.t('commun.visio')}.</p>
      ${c.lien('accompagnements', { ancre: 'sophrologie', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
    </article>
    <article class="outil">
      ${c.media({ nom: 'grok/outil-naturopathie', alt: c.s('accompagnements.naturo.alt'), classe: 'outil-media forme-galet', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
      <span class="surtitre" data-prix>${c.t('accompagnements.naturo.surtitre')}</span>
      <h3>${c.t('accompagnements.naturo.titre')}</h3>
      <p>${c.t('accompagnements.naturo.outils')}. ${c.t('commun.visio')}.</p>
      ${c.lien('accompagnements', { ancre: 'naturopathie', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
    </article>
    <article class="outil">
      ${c.media({ nom: 'grok/outil-collective', alt: c.s('accompagnements.collectif.alt'), classe: 'outil-media forme-galet', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
      <span class="surtitre">${c.t('accompagnements.collectif.surtitre')}</span>
      <h3>${c.t('accompagnements.collectif.titre')}</h3>
      <p>${c.t('accompagnements.collectif.lieu')}.</p>
      ${c.lien('accompagnements', { ancre: 'collectif', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
    </article>
  </div>
</section>

<section class="renaissance-scene" id="renaissance" data-fx="plein-ecran" data-entete-cache data-fx-depart="inset(16% 22% 16% 22% round 46%)">
  <div data-collant>
    ${c.media({ nom: 'grok/renaissance-ouverture', alt: c.s('accueil.renaissance.alt'), cadrage: '62% 55%', sizes: '100vw' })}
    <p class="renaissance-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.renaissance.mot1')}</span><span data-fx-ecarte="d">${c.t('accueil.renaissance.mot2')}</span></p>
    <p class="renaissance-legende" data-fx-apres>${c.t('accueil.renaissance.legende')}</p>
  </div>
</section>
<section class="section ardoise renaissance-detail" id="renaissance-detail">
  <div class="conteneur renaissance-grille">
    <div>
      <span class="surtitre">${c.t('pages.renaissance-energie.nav')}</span>
      <h2 data-anime="lignes">${c.t('accueil.renaissance.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.renaissance.texte')}</p>
      <p class="prix-grand" data-prix><span>${c.t('renaissance.duree')}</span><span>${c.t('renaissance.prix')}</span></p>
      <div class="renaissance-actions">
        ${c.lien('renaissance-energie', { classe: 'bouton', texte: c.t('accueil.renaissance.action'), attrs: 'data-survol="magnetique"' })}
        ${c.lien('rendez-vous', { params: 'prestation=renaissance', classe: 'bouton bouton--contour', texte: c.t('accueil.renaissance.appel') })}
      </div>
    </div>
    <ul class="inclus" data-anime="cascade" data-visuel>
      <li>${galet(5)}<span>${c.t('accueil.renaissance.inclus1')}</span></li>
      <li>${galet(4)}<span>${c.t('accueil.renaissance.inclus2')}</span></li>
      <li>${galet(3)}<span>${c.t('accueil.renaissance.inclus3')}</span></li>
    </ul>
  </div>
</section>

<section class="section conteneur cabinet carole" id="cabinet">
  <div class="carole-visuel">
    ${c.media({ nom: 'carole-douglas', alt: c.s('accueil.cabinet.altCarole'), cadrage: '52% 40%', classe: 'forme-galet carole-media', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-effet="decoupe-galet"' })}
    ${c.media({ nom: 'cabinet', alt: c.s('accueil.cabinet.altCabinet'), cadrage: '50% 55%', classe: 'forme-galet-large carole-cabinet', sizes: '(max-width: 760px) 44vw, 18vw', attrs: 'data-fx="vitesse" data-superpose' })}
  </div>
  <div>
    <span class="surtitre">${c.t('accueil.cabinet.surtitre')}</span>
    <h2 data-anime="lignes">${c.t('accueil.cabinet.titre')}</h2>
    <p class="chapo" data-anime>${c.t('accueil.cabinet.texte')}</p>
    <ul class="points" data-anime="cascade">
      <li>${c.t('accueil.cabinet.point1')}</li>
      <li>${c.t('accueil.cabinet.point2')}</li>
      <li>${c.t('accueil.cabinet.point3')}</li>
    </ul>
    <p class="actions">${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accueil.cabinet.action') })}${c.lien('rendez-vous', { ancre: 'contact', classe: 'lien-fleche', texte: c.t('accueil.cabinet.acces') })}</p>
  </div>
</section>

<section class="section bande-sable" id="entreprises">
  <div class="conteneur entreprises-bande">
    <div>
      <span class="surtitre">${c.t('accueil.entreprises.surtitre')}</span>
      <h2 data-anime="lignes">${c.t('accueil.entreprises.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.entreprises.texte')}</p>
      <ul class="etiquettes" data-anime="cascade">
        ${c.donnees.entreprises.ateliers.map((a) => html`<li>${a.titre}</li>`)}
      </ul>
      <p class="actions">
        ${c.lien('entreprises', { classe: 'bouton', texte: c.t('accueil.entreprises.action') })}
        ${c.lien('entreprises', { ancre: 'devis', classe: 'lien-fleche', texte: c.t('accueil.entreprises.devis') })}
      </p>
    </div>
    ${c.media({ nom: 'grok/entreprises-atelier', alt: c.s('accueil.entreprises.alt'), classe: 'entreprises-media', sizes: '(max-width: 760px) 100vw, 42vw', attrs: 'data-fx="vitesse"' })}
  </div>
</section>


<section class="section ardoise appel-final" id="appel">
  <div class="conteneur appel">
    <div>
      <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="actions">
        ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.appel.appeler')}</a>
      </p>
    </div>
    <div class="appel-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[1, 3, 5].map((n) => galet(n))}</div>
  </div>
</section>
`;

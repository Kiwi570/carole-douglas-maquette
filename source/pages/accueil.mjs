/* Accueil v2 · direction « Le cairn de galets », en 7 blocs (rapport d'audit du 30 novembre 2026) :
   ouverture, « Vous vous reconnaissez ? », Carole (remontée), le jeu des leviers (qui mène aux outils),
   les outils et les prix, Renaissance Énergie au lever du jour, puis l'appel final avec les entreprises.
   Une seule photo en forme de galet (l'ouverture) ; galets dessinés seulement à l'intro, au jeu et à l'appel. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

const L = [0, 300, 250, 210, 170, 128], H = [0, 92, 84, 76, 66, 56];
const galet = (n, classe = '', attrs = '') => html`<img class="${classe}" src="/assets/images/galets/galet-${n}.webp" alt="" width="${L[n]}" height="${H[n]}" decoding="async"${brut(attrs ? ' ' + attrs : '')}>`;

/* Une piste du jeu des leviers : écrite dans la page (lisible sans JavaScript, lue par les lecteurs d'écran). */
const piste = (c, cle, prestation, page, ancre) => html`<div class="jeu-piste" data-piste="${cle}">
  <p class="surtitre" data-prix>${c.t(`accueil.jeu.${cle}.prix`)}</p>
  <p class="jeu-piste-titre">${c.t(`accueil.jeu.${cle}.titre`)}</p>
  <p>${c.t(`accueil.jeu.${cle}.texte`)}</p>
  <p class="actions">${c.lien('rendez-vous', { params: `prestation=${prestation}`, classe: 'bouton', texte: c.t('accueil.hero.action') })}${c.lien(page, { ancre, classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}</p>
</div>`;

export default (c) => html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <span class="surtitre">${c.t('accueil.hero.surtitre')}</span>
    <h1 data-anime="gsap" data-grille="typo"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span><span class="hero-ligne">${c.t('accueil.hero.titre2')}</span><span class="hero-ligne mot-accent">${c.t('accueil.hero.titre3')}</span></h1>
    <p class="chapo" data-anime>${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime>
      ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#leviers" data-sans-transition>${c.t('accueil.hero.approche')}</a>
    </p>
    <p class="info-cle" data-info-cle data-anime>${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-visuel">
    ${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '50% 60%', cadrageMobile: '50% 62%', priorite: true, classe: 'hero-media forme-galet', sizes: '(max-width: 760px) 80vw, 42vw', attrs: 'data-fx="onde"' })}
    <div class="cairn" role="img" aria-label="${c.s('accueil.hero.cairn')}" data-iris-centre data-effet="cairn" data-grille="fil">
      ${[1, 2, 3, 4, 5].map((n) => galet(n, 'cairn-galet', n === 1 ? 'fetchpriority="high"' : ''))}
    </div>
  </div>
</section>

<section class="section conteneur reconnaitre" id="reconnaitre">
  ${c.media({ nom: 'grok/accueil-reconnaissez', alt: c.s('accueil.reconnaitre.alt'), cadrage: '50% 45%', classe: 'reconnaitre-media', sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-fx="parallaxe"' })}
  <div>
    <h2 data-anime="lignes">${c.t('accueil.reconnaitre.titre')}</h2>
    <p class="chapo">${c.t('accueil.reconnaitre.intro')}</p>
    <ul class="situations">
      <li class="situations-fil" aria-hidden="true" data-effet="phrases-allumees"><span></span></li>
      ${c.donnees.situations.map((s) => html`<li class="situation">${s}</li>`)}
    </ul>
    <p class="reconnaitre-conclusion" data-anime>${c.t('accueil.reconnaitre.conclusion')}</p>
    <p><a class="lien-fleche" href="#leviers" data-sans-transition>${c.t('accueil.reconnaitre.lienJeu')}</a></p>
  </div>
</section>

<section class="section bande-sable" id="cabinet">
  <div class="conteneur cabinet carole">
    <div class="carole-visuel">
      ${c.media({ nom: 'carole-douglas', alt: c.s('accueil.cabinet.altCarole'), cadrage: '52% 40%', classe: 'carole-media', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-effet="decoupe-galet"' })}
      ${c.media({ nom: 'cabinet', alt: c.s('accueil.cabinet.altCabinet'), cadrage: '50% 55%', classe: 'carole-cabinet', sizes: '(max-width: 760px) 44vw, 18vw', attrs: 'data-fx="vitesse" data-superpose' })}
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
  </div>
</section>

<section class="section conteneur jeu" id="leviers">
  <div class="jeu-tete">
    <span class="surtitre">${c.t('accueil.jeu.surtitre')}</span>
    <h2 data-anime="lignes">${c.t('accueil.jeu.titre')}</h2>
    <p class="chapo" data-anime>${c.t('accueil.jeu.texte')}</p>
  </div>
  <ul class="jeu-leviers" data-jeu-leviers>
    ${c.donnees.leviers.map((l) => html`<li><button type="button" class="jeu-levier" aria-pressed="false" data-levier="${l.id}">${galet(l.galet, 'jeu-levier-galet')}<span class="jeu-levier-nom">${l.titre}</span><span class="jeu-levier-texte">${l.texte}</span></button></li>`)}
  </ul>
  <div class="jeu-scene">
    <div class="jeu-cairn" aria-hidden="true" data-effet="cairn-jeu" data-grille="manipuler scene retour" data-visuel>
      ${c.donnees.leviers.map((l) => html`<div class="jeu-pierre" data-pierre="${l.id}">${galet(l.galet, 'jeu-pierre-galet')}<span class="jeu-etiquette">${l.court}</span></div>`)}
    </div>
    <div class="jeu-resultat" aria-live="polite" data-jeu-resultat>
      <div class="jeu-piste jeu-piste--attente" data-piste="attente">
        <p class="jeu-piste-titre">${c.t('accueil.jeu.attente.titre')}</p>
        <p>${c.t('accueil.jeu.attente.texte')}</p>
      </div>
      ${piste(c, 'sophrologie', 'sophrologie', 'accompagnements', 'sophrologie')}
      ${piste(c, 'naturopathie', 'naturopathie', 'accompagnements', 'naturopathie')}
      ${piste(c, 'renaissance', 'renaissance', 'renaissance-energie', '')}
      <p class="jeu-note">${c.t('accueil.jeu.note')}</p>
    </div>
  </div>
</section>

<section class="section bande-sable" id="outils">
  <div class="conteneur">
    <div class="outils-tete">
      <span class="surtitre">${c.t('accueil.outils.surtitre')}</span>
      <h2 data-anime="lignes">${c.t('accueil.outils.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.outils.texte')}</p>
    </div>
    <div class="outils-grille">
      <article class="outil" data-outil="sophrologie">
        ${c.media({ nom: 'grok/mains-respiration', alt: c.s('accueil.outils.altSophro'), classe: 'outil-media', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
        <span class="outil-piste">${c.t('accueil.jeu.votrePiste')}</span>
        <span class="surtitre" data-prix>${c.t('accompagnements.sophro.surtitre')}</span>
        <h3>${c.t('accompagnements.sophro.titre')}</h3>
        <p>${c.t('accompagnements.sophro.outils')}. ${c.t('commun.visio')}.</p>
        ${c.lien('accompagnements', { ancre: 'sophrologie', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
      </article>
      <article class="outil" data-outil="naturopathie">
        ${c.media({ nom: 'grok/outil-naturopathie', alt: c.s('accompagnements.naturo.alt'), classe: 'outil-media', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
        <span class="outil-piste">${c.t('accueil.jeu.votrePiste')}</span>
        <span class="surtitre" data-prix>${c.t('accompagnements.naturo.surtitre')}</span>
        <h3>${c.t('accompagnements.naturo.titre')}</h3>
        <p>${c.t('accompagnements.naturo.outils')}. ${c.t('commun.visio')}.</p>
        ${c.lien('accompagnements', { ancre: 'naturopathie', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
      </article>
      <article class="outil" data-outil="collectif">
        ${c.media({ nom: 'grok/outil-collective', alt: c.s('accompagnements.collectif.alt'), classe: 'outil-media', sizes: '(max-width: 900px) 92vw, 30vw', attrs: 'data-effet="decoupe-galet"' })}
        <span class="surtitre">${c.t('accompagnements.collectif.surtitre')}</span>
        <h3>${c.t('accompagnements.collectif.titre')}</h3>
        <p>${c.t('accompagnements.collectif.lieu')}.</p>
        ${c.lien('accompagnements', { ancre: 'collectif', classe: 'lien-fleche', texte: c.t('accueil.outils.voir') })}
      </article>
    </div>
  </div>
</section>

<section class="renaissance-scene" id="renaissance" data-fx="plein-ecran" data-entete-cache data-fx-depart="inset(16% 22% 16% 22% round 46%)">
  <div data-collant>
    <div class="renaissance-cadre" data-fx-cible>
      ${c.media({ nom: 'grok/renaissance-aube', alt: c.s('accueil.renaissance.altAube'), cadrage: '48% 45%', cadrageMobile: '50% 42%', sizes: '100vw' })}
      <div class="aube" aria-hidden="true" data-effet="lever-du-jour"><span class="aube-nuit"></span><span class="aube-lumiere"></span></div>
    </div>
    <p class="renaissance-mots" aria-hidden="true"><span>${c.t('accueil.renaissance.mot1')}</span><span class="mot-accent">${c.t('accueil.renaissance.mot2')}</span></p>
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
    <ul class="inclus" data-anime="cascade">
      <li><span class="repere" aria-hidden="true"></span><span>${c.t('accueil.renaissance.inclus1')}</span></li>
      <li><span class="repere" aria-hidden="true"></span><span>${c.t('accueil.renaissance.inclus2')}</span></li>
      <li><span class="repere" aria-hidden="true"></span><span>${c.t('accueil.renaissance.inclus3')}</span></li>
    </ul>
  </div>
</section>

<section class="section bande-sable appel-final" id="appel">
  <div class="conteneur appel appel--double">
    <div class="appel-principal">
      <div class="appel-cairn" aria-hidden="true" data-effet="equilibre" data-visuel>${[1, 3, 5].map((n) => galet(n))}</div>
      <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
      <p class="chapo" data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="actions">
        ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.appel.appeler')}</a>
      </p>
    </div>
    <aside class="appel-entreprises" id="entreprises" aria-labelledby="titre-entreprises">
      <span class="surtitre">${c.t('accueil.entreprises.surtitre')}</span>
      <h3 id="titre-entreprises">${c.t('accueil.entreprises.titre')}</h3>
      <p>${c.t('accueil.entreprises.texte')}</p>
      <ul class="etiquettes">
        ${c.donnees.entreprises.ateliers.map((a) => html`<li>${a.titre}</li>`)}
      </ul>
      <p class="actions">
        ${c.lien('entreprises', { classe: 'lien-fleche', texte: c.t('accueil.entreprises.action') })}
        ${c.lien('entreprises', { ancre: 'devis', classe: 'lien-fleche', texte: c.t('accueil.entreprises.devis') })}
      </p>
    </aside>
  </div>
</section>
`;

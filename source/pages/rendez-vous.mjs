/* Rendez-vous et contact : l'outil d'abord. Demande en trois étapes (prestation, préférences, coordonnées),
   récapitulatif en direct ; Carole rappelle pour fixer l'heure : aucun créneau n'est inventé. Puis contact et accès. */
import { html } from '../../outils/gabarit.mjs';
import { plan } from '../gabarits/plan.mjs';

export const page = { cle: 'rendez-vous', fichier: 'rendez-vous', imagePartage: 'cabinet-1168.webp' };

const radio = (nom, valeur, libelle, extra = '') => html`<label class="choix"><input type="radio" name="${nom}" value="${valeur}"><span class="choix-texte">${libelle}${extra ? html`<small data-prix>${extra}</small>` : ''}</span></label>`;

export default (c) => html`
<section class="rdv conteneur" id="debut">
  <div class="rdv-principal">
    <h1 data-ouverture-page data-grille="typo" data-iris-centre>${c.t('rdv.titre')}</h1>
    <p class="chapo masque-ecran-bas" data-ouverture-page>${c.t('rdv.texte')}</p>
    <p class="rdv-contact-rapide" data-ouverture-page>
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.t('accueil.appel.appeler')}</a>
      <span class="info-cle" data-info-cle>107 avenue Foch, Le Havre · ou en visio</span>
    </p>
    <form class="rdv-form" data-formulaire data-rdv action="#" novalidate aria-describedby="rdv-etapes">
      <p class="rdv-etapes" id="rdv-etapes">${c.t('rdv.etapes')}</p>
      <ol class="rdv-progression" aria-hidden="true">
        <li class="actif">${c.t('rdv.etape1')}</li><li>${c.t('rdv.etape2')}</li><li>${c.t('rdv.etape3')}</li>
      </ol>
      <div class="rdv-cadre">
        <fieldset class="rdv-etape" data-etape="1">
          <legend>${c.t('rdv.choisir')}</legend>
          <div class="choix-grille">${c.donnees.prestations.map((p) => radio('prestation', p.id, p.titre, p.prix))}</div>
          <p class="rdv-boutons"><button type="button" class="bouton" data-suivant>${c.t('rdv.suivant')}</button></p>
        </fieldset>
        <fieldset class="rdv-etape" data-etape="2">
          <legend>${c.t('rdv.lieu')}</legend>
          <div class="choix-grille choix-grille--deux">${radio('lieu', 'cabinet', c.s('rdv.cabinet'))}${radio('lieu', 'visio', c.s('rdv.visio'))}</div>
          <p class="legende-champ" id="moment-titre">${c.t('rdv.moment')}</p>
          <div class="choix-grille choix-grille--trois" role="radiogroup" aria-labelledby="moment-titre">${radio('moment', 'matin', c.s('rdv.matin'))}${radio('moment', 'apres-midi', c.s('rdv.apresmidi'))}${radio('moment', 'soir', c.s('rdv.soir'))}</div>
          <div class="champ"><label for="r-precision">${c.t('rdv.precision')}</label><textarea id="r-precision" name="precision" rows="3"></textarea></div>
          <p class="rdv-boutons"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('rdv.precedent')}</button><button type="button" class="bouton" data-suivant>${c.t('rdv.suivant')}</button></p>
        </fieldset>
        <fieldset class="rdv-etape" data-etape="3">
          <legend>${c.t('rdv.etape3')}</legend>
          <div class="champ"><label for="r-nom">${c.t('rdv.nom')}</label><input id="r-nom" name="nom" autocomplete="name" required></div>
          <div class="champs-deux">
            <div class="champ"><label for="r-email">${c.t('rdv.email')}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
            <div class="champ"><label for="r-tel">${c.t('rdv.tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel" required></div>
          </div>
          <p class="mention-donnees">${c.tb('rdv.donnees')}</p>
          <p class="rdv-boutons"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('rdv.precedent')}</button><button type="submit" class="bouton">${c.t('rdv.envoyer')}</button></p>
          <p data-message-envoi role="status" tabindex="-1" hidden></p>
        </fieldset>
      </div>
    </form>
  </div>
  <aside class="rdv-cote">
    ${c.media({ nom: 'cabinet', alt: c.s('accueil.cabinet.altCabinet'), cadrage: '50% 55%', priorite: true, classe: 'forme-galet rdv-media', sizes: '(max-width: 900px) 60vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div class="recap" aria-live="polite">
      <div class="recap-tete"><p class="recap-titre">${c.t('rdv.recap')}</p><div class="appel-cairn recap-cairn" aria-hidden="true" data-effet="equilibre" data-visuel data-grille="fil retour">${[2, 4, 5].map((n) => html`<img src="/assets/images/galets/galet-${n}.webp" alt="" width="${[0, 300, 250, 210, 170, 128][n]}" height="${[0, 92, 84, 76, 66, 56][n]}" loading="lazy" decoding="async">`)}</div></div>
      <dl class="recap-liste" data-recap>
        <div><dt>${c.t('rdv.etape1')}</dt><dd data-recap-prestation>${c.t('rdv.recapVide')}</dd></div>
        <div><dt>${c.t('rdv.lieu')}</dt><dd data-recap-lieu>${c.t('rdv.aChoisir')}</dd></div>
        <div><dt>${c.t('rdv.moment')}</dt><dd data-recap-moment>${c.t('rdv.aChoisir')}</dd></div>
      </dl>
      <p class="recap-note">${c.t('rdv.rappel')}</p>
    </div>
  </aside>
</section>

<section class="section bande-sable" id="contact">
  <div class="conteneur cabinet">
    <div>
      <h2 data-anime="lignes">${c.t('rdv.contact.titre')}</h2>
      <dl>
        <div class="ligne-info"><dt>${c.t('rdv.contact.telephone')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div class="ligne-info"><dt>${c.t('rdv.contact.email')}</dt><dd><span class="pied-email">${c.site.contact.email}</span></dd></div>
        <div class="ligne-info"><dt>${c.t('rdv.contact.adresse')}</dt><dd>${c.site.contact.adresse} · ${c.t('commun.surRendezVous')}</dd></div>
        <div class="ligne-info"><dt>${c.t('rdv.contact.collectif')}</dt><dd>${c.t('rdv.contact.collectifLieu')}</dd></div>
      </dl>
      <p class="petit" style="margin-top:18px">${c.t('rdv.contact.conditions')}</p>
    </div>
    ${plan(c)}
  </div>
</section>
`;

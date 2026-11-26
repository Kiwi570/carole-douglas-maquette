/* Page 404 aux couleurs de Carole Douglas : un galet seul sur le sable. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="conteneur introuvable-grille">
    <div>
      <h1 data-ouverture-page>${c.t('introuvable.titre')}</h1>
      <p class="chapo" data-ouverture-page>${c.t('introuvable.texte')}</p>
      <p class="actions" data-ouverture-page>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('rendez-vous', { classe: 'bouton bouton--contour', texte: c.t('introuvable.rdv') })}</p>
      <p class="info-cle" data-info-cle>${c.site.contact.adresse} · ${c.site.contact.telephone}</p>
    </div>
    ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '50% 60%', priorite: true, classe: 'forme-galet-large introuvable-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe" data-fx-force="6" data-iris-centre' })}
  </div>
</section>
`;

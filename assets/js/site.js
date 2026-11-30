/* Effets propres à Carole Douglas (direction « Le cairn de galets »). Le socle gère l'ouverture, le voile,
   l'en-tête, le menu, les mesures et la bibliothèque d'effets (lignes, cascade, parallaxe, onde, plein écran…).
   Effets du plan, chacun marqué data-effet :
   - cairn            : cinq galets qui tombent et s'empilent à l'intro, puis s'écartent un peu au défilement ;
   - cairn-defait     : le cairn se défait au défilement, chaque galet devient un levier ;
   - decoupe-galet    : une photo se révèle par une découpe en galet qui s'ouvre ;
   - phrases-allumees : les phrases de « Vous vous reconnaissez ? » s'allument une à une, un fil se remplit ;
   - equilibre        : le petit cairn de l'appel final oscille puis retrouve son équilibre. */
import { demarrer, versObjet } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Cairn de l'ouverture : petit écart au défilement (x et rotation ; y reste à l'intro) ---------- */
function cairnDefilement() {
  const cairn = $('.cairn');
  if (!cairn) return;
  const galets = $$('.cairn-galet', cairn);
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 } })
    .fromTo(galets, { x: 0, rotation: 0 }, {
      x: (i) => (i % 2 ? 1 : -1) * i * 7,
      rotation: (i) => (i % 2 ? 1 : -1) * (1 + i * 1.6),
      ease: 'none', duration: 1,
    }, 0);
}

/* ---------- Photo révélée par une découpe en galet ---------- */
function decoupeGalet() {
  $$('[data-effet="decoupe-galet"]').forEach((fig) => {
    const img = $('img', fig);
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 92%', end: 'top 38%', scrub: 0.6 } });
    tl.fromTo(fig, { clipPath: 'inset(13% 13% 13% 13% round 42%)' }, { clipPath: 'inset(0% 0% 0% 0% round 22px)', ease: 'power2.out', duration: 1 }, 0);
    if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, ease: 'power2.out', duration: 1 }, 0);
  });
}

/* ---------- Phrases qui s'allument (couleur sans transition, galet qui grossit, fil qui se remplit) ---------- */
function phrasesAllumees() {
  const liste = $('.situations');
  if (!liste) return;
  $$('.situation', liste).forEach((li) => {
    ST().create({ trigger: li, start: 'top 64%', toggleClass: { targets: li, className: 'allumee' } });
  });
  const fil = $('.situations-fil span', liste);
  if (fil) gsap.fromTo(fil, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: liste, start: 'top 66%', end: 'bottom 60%', scrub: 0.4 } });
}

/* ---------- Petit cairn de l'appel final : il oscille à l'arrivée, puis retrouve son équilibre ---------- */
function equilibre() {
  $$('[data-effet="equilibre"]').forEach((el) => {
    const g = $$('img', el);
    const jouer = () => gsap.timeline()
      .fromTo(g, { rotation: 0, x: 0 }, { rotation: (i) => [0, -4, 7][i] || 0, x: (i) => [0, -3, 6][i] || 0, duration: 0.5, ease: 'sine.inOut' })
      .to(g, { rotation: (i) => [0, 3, -5][i] || 0, x: (i) => [0, 2, -4][i] || 0, duration: 0.7, ease: 'sine.inOut' })
      .to(g, { rotation: (i) => [0, -1.5, 2.5][i] || 0, x: (i) => [0, -1, 2][i] || 0, duration: 0.7, ease: 'sine.inOut' })
      .to(g, { rotation: 0, x: 0, duration: 0.9, ease: 'sine.out' });
    ST().create({ trigger: el, start: 'top 85%', end: 'bottom 10%', onEnter: jouer, onEnterBack: jouer });
  });
}


/* ---------- Demande de rendez-vous en trois étapes (simulée) ---------- */
function rendezVous() {
  const f = $('[data-rdv]');
  if (!f) return;
  const etapes = $$('.rdv-etape', f);
  const cadre = $('.rdv-cadre', f);
  const prog = $$('.rdv-progression li', f);
  const libelle = (nom) => { const c = $(`input[name="${nom}"]:checked`, f); return c ? c.closest('.choix').querySelector('.choix-texte').firstChild.textContent.trim() : null; };
  const prix = () => { const c = $('input[name="prestation"]:checked', f); const s = c && c.closest('.choix').querySelector('small'); return s ? s.textContent.trim() : ''; };
  const recap = () => {
    const p = libelle('prestation');
    const d = (sel, v) => { const el = $(sel); if (el && v) el.textContent = v; };
    d('[data-recap-prestation]', p ? `${p}${prix() ? ' · ' + prix() : ''}` : null);
    d('[data-recap-lieu]', libelle('lieu'));
    d('[data-recap-moment]', libelle('moment'));
  };
  let courante = 0;
  const montrer = (i, focus = true) => {
    const avant = cadre.offsetHeight;
    etapes.forEach((e, k) => { e.hidden = k !== i; });
    prog.forEach((li, k) => { li.classList.toggle('actif', k === i); li.classList.toggle('fait', k < i); });
    courante = i;
    const apres = cadre.offsetHeight;
    if (gsap && avant !== apres && avant) gsap.fromTo(cadre, { height: avant }, { height: apres, duration: 0.45, ease: 'power2.out', clearProps: 'height', onComplete: () => window.ScrollTrigger && window.ScrollTrigger.refresh() });
    if (gsap) gsap.fromTo(etapes[i], { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' });
    if (focus) { const l = $('legend', etapes[i]); if (l) { l.tabIndex = -1; l.focus({ preventScroll: true }); } }
  };
  const erreur = (etape, msg) => {
    let p = $('.rdv-erreur', etape);
    if (!msg) { if (p) p.remove(); return true; }
    if (!p) { p = document.createElement('p'); p.className = 'rdv-erreur'; p.setAttribute('role', 'alert'); $('.rdv-boutons', etape).before(p); }
    p.textContent = msg;
    return false;
  };
  const valide = (i) => {
    if (i === 0) return erreur(etapes[0], $('input[name="prestation"]:checked', f) ? '' : 'Choisissez une prestation pour continuer.');
    if (i === 1) return erreur(etapes[1], $('input[name="lieu"]:checked', f) ? '' : 'Indiquez si vous préférez le cabinet ou la visio.');
    return true;
  };
  $$('[data-suivant]', f).forEach((b) => b.addEventListener('click', () => { if (valide(courante)) montrer(Math.min(etapes.length - 1, courante + 1)); }));
  $$('[data-precedent]', f).forEach((b) => b.addEventListener('click', () => montrer(Math.max(0, courante - 1))));
  f.addEventListener('change', recap);
  /* Choix déjà fait selon le bouton d'où l'on vient (?prestation=renaissance) : le socle coche, on part de l'étape 2. */
  recap();
  etapes.forEach((e, k) => { e.hidden = k !== 0; });
  if ($('input[name="prestation"]:checked', f)) montrer(1, false);
  f.addEventListener('submit', () => { if (!$('input[name="lieu"]:checked', f)) { montrer(1); valide(1); } }, true);
  /* Retour physique : une fois la demande (simulée) partie, un galet se pose en haut du petit cairn du récapitulatif. */
  f.addEventListener('submit', () => requestAnimationFrame(() => {
    const msg = $('[data-message-envoi]', f), cairn = $('.recap-cairn');
    if (!msg || msg.hidden || !cairn || cairn.dataset.pose) return;
    cairn.dataset.pose = '1';
    const g = document.createElement('img');
    g.src = '/assets/images/galets/galet-3.webp'; g.alt = ''; g.width = 210; g.height = 76; g.className = 'recap-galet-pose';
    cairn.appendChild(g);
    if (gsap) gsap.fromTo(g, { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'bounce.out' });
    const note = $('.recap-note'); if (note) note.textContent = 'Demande simulée : Carole vous rappellerait pour fixer l\u2019heure.';
  }));
}

/* ---------- Bandeau de la page Accompagnements : il s'ouvre d'une découpe en galet ---------- */
function ouvrirBandeau(tl, a) {
  const b = $('.bandeau-media');
  if (!b) return;
  tl.fromTo(b, { clipPath: 'inset(12% 34% 12% 34% round 48%)' }, { clipPath: 'inset(0% 0% 0% 0% round 0%)', duration: 1.1, ease: 'power3.inOut', immediateRender: false }, a);
}


/* ---------- Vaciller puis retrouver l'équilibre (cairn de l'ouverture, jeu des leviers) ---------- */
function vaciller(els, force = 1) {
  if (!gsap || !els || !els.length) return null;
  const a = (i) => (i % 2 ? 1 : -1) * (2 + i * 0.8) * force;
  return gsap.timeline()
    .to(els, { rotation: (i) => a(i), duration: 0.22, ease: 'sine.out', overwrite: 'auto' })
    .to(els, { rotation: (i) => -a(i) * 0.6, duration: 0.3, ease: 'sine.inOut' })
    .to(els, { rotation: (i) => a(i) * 0.3, duration: 0.3, ease: 'sine.inOut' })
    .to(els, { rotation: 0, duration: 0.5, ease: 'sine.out' });
}

/* ---------- Le cairn de l'ouverture vacille au survol (souris) ---------- */
function cairnSurvol() {
  const zone = $('.hero-visuel'), cairn = $('.cairn');
  if (!zone || !cairn || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let pret = true;
  zone.addEventListener('pointerenter', () => {
    if (!pret || !document.documentElement.classList.contains('intro-finie')) return;
    pret = false;
    const tl = vaciller([cairn], 1.2);
    if (tl) tl.eventCallback('onComplete', () => { pret = true; });
  });
}

/* ---------- Le jeu des leviers : « Qu'est-ce qui pèse sur votre énergie ? » ---------- */
const MENTAL = ['stress', 'sommeil', 'respiration'], CORPS = ['alimentation', 'mouvement'];
function pisteDe(choix) {
  if (!choix.length) return 'attente';
  if (choix.length >= 3) return 'renaissance';
  if (choix.every((c) => MENTAL.includes(c))) return 'sophrologie';
  if (choix.every((c) => CORPS.includes(c))) return 'naturopathie';
  return 'renaissance';
}
function jeu() {
  const boutons = $$('.jeu-levier');
  if (!boutons.length) return;
  const pierres = $$('.jeu-pierre');
  const pierre = (id) => $(`.jeu-pierre[data-pierre="${id}"]`);
  const pistes = $$('[data-piste]');
  const montrer = (cle) => {
    pistes.forEach((p) => p.classList.toggle('visible', p.dataset.piste === cle));
    $$('[data-outil]').forEach((o) => o.classList.toggle('outil--piste', o.dataset.outil === cle));
  };
  montrer('attente');
  boutons.forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(on));
    const p = pierre(b.dataset.levier);
    if (p) {
      p.classList.toggle('choisie', on);
      if (gsap) gsap.fromTo(p, { y: on ? -26 : -10 }, { y: 0, duration: 0.6, ease: 'bounce.out', overwrite: 'auto' });
    }
    vaciller(pierres, on ? 1 : 0.6);
    montrer(pisteDe(boutons.filter((x) => x.getAttribute('aria-pressed') === 'true').map((x) => x.dataset.levier)));
  }));
  /* Entrée : les cinq galets tombent et s'empilent quand le jeu arrive à l'écran. */
  if (!gsap || !ST()) return;
  const mode = document.documentElement.dataset.arrivee;
  if (mode === 'retour' || document.documentElement.classList.contains('secours')) return;
  gsap.set(pierres, { opacity: 0, y: (i) => -90 - i * 24 });
  ST().create({ trigger: '.jeu-cairn', start: 'top 85%', once: true, onEnter: () => {
    gsap.to(pierres, { opacity: 1, y: 0, duration: 0.55, ease: 'bounce.out', stagger: 0.1, overwrite: 'auto', onComplete: () => vaciller(pierres, 0.5) });
  } });
}

/* ---------- Renaissance : la nuit se retire et la lumière de l'aube monte au défilement ---------- */
function leverDuJour() {
  const scene = $('#renaissance'), aube = $('.aube');
  if (!scene || !aube || !gsap || !ST()) return;
  const img = $('.renaissance-cadre img', scene);
  const tl = gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
  tl.fromTo($('.aube-nuit', aube), { opacity: 1 }, { opacity: 0, ease: 'power1.inOut', duration: 0.85 }, 0)
    .fromTo($('.aube-lumiere', aube), { opacity: 0 }, { opacity: 1, ease: 'power1.inOut', duration: 0.75 }, 0.25);
  if (img) tl.fromTo(img, { scale: 1.1 }, { scale: 1, ease: 'none', duration: 1 }, 0);
  /* Le jour monte : le titre passe du clair à l'encre pour rester lisible sur le ciel. */
  const [mot1, mot2] = $$('.renaissance-mots span', scene);
  if (mot1 && mot2) {
    tl.fromTo(mot1, { color: '#ECEAE6', textShadow: '0 2px 28px rgba(31,43,51,0.35)' }, { color: '#1F2B33', textShadow: '0 2px 28px rgba(255,244,232,0.55)', ease: 'power1.inOut', duration: 0.2 }, 0.47)
      .fromTo(mot2, { color: '#F6D8B8', textShadow: '0 2px 28px rgba(31,43,51,0.35)' }, { color: '#17616E', textShadow: '0 2px 28px rgba(255,244,232,0.55)', ease: 'power1.inOut', duration: 0.2 }, 0.47);
  }
}

/* ---------- Ouverture de l'accueil ---------- */
const lignes = () => $$('.hero-ligne');
const galetsCairn = () => $$('.cairn-galet');

function tomber(tl, debut, stagger = 0.1, duree = 0.55) {
  const g = galetsCairn();
  if (!g.length) return;
  tl.fromTo(g, { y: (i) => -110 - i * 26, opacity: 0 }, { y: 0, opacity: 1, duration: duree, ease: 'bounce.out', stagger, immediateRender: false }, debut);
}

demarrer({
  preparer() {
    if (!gsap || !ST()) return;
    cairnDefilement();
    decoupeGalet();
    phrasesAllumees();
    equilibre();
    rendezVous();
    jeu();
    leverDuJour();
    cairnSurvol();
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.55 }, 0.1)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.72);
    versObjet(tl, { a: 0.92, duree: 0.48, ouverture: 0.8 });
    const h1 = $('.hero h1');
    if (h1) gsap.set(h1, { opacity: 1 });
    tomber(tl, 1.5);
    if (lignes().length) tl.fromTo(lignes(), { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.1, immediateRender: false }, 1.62);
    /* Pages intérieures : le titre et l'ouverture de la page arrivent pendant que le panneau s'ouvre. */
    const interieur = $$('[data-ouverture-page]');
    if (interieur.length) tl.fromTo(interieur, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, immediateRender: false }, 1.5);
    ouvrirBandeau(tl, 1.45);
    if ($('.cairn')) tl.call(() => vaciller([$('.cairn')], 0.8), null, 2.62);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero h1', { opacity: 1 });
    gsap.set([...galetsCairn(), ...lignes(), ...$$('[data-ouverture-page]')], { opacity: 1, y: 0, yPercent: 0 });
    if ($('.bandeau-media')) gsap.set('.bandeau-media', { clipPath: 'inset(0% 0% 0% 0% round 0%)' });
    gsap.set($$('.jeu-pierre'), { opacity: 1, y: 0 });
  },
  arrivee() {
    if (!gsap) return;
    const h1 = $('.hero h1');
    if (h1) gsap.set(h1, { opacity: 1 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    tomber(tl, 0.1, 0.07, 0.48);
    if ($('.cairn')) tl.call(() => vaciller([$('.cairn')], 0.8), null, 0.95);
    if (lignes().length) tl.fromTo(lignes(), { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.05);
    const interieur = $$('[data-ouverture-page]');
    if (interieur.length) tl.fromTo(interieur, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.05);
    ouvrirBandeau(tl, 0);
  },
});

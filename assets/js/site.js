/* Effets propres à Carole Douglas (direction « Le cairn de galets »). Le socle gère l'ouverture, le voile,
   l'en-tête, le menu, les mesures et la bibliothèque d'effets (lignes, cascade, parallaxe, onde, plein écran…).
   Effets du plan, chacun marqué data-effet :
   - cairn            : cinq galets qui tombent et s'empilent à l'intro, puis s'écartent un peu au défilement ;
   - cairn-defait     : le cairn se défait au défilement, chaque galet devient un levier ;
   - decoupe-galet    : une photo se révèle par une découpe en galet qui s'ouvre ;
   - phrases-allumees : les phrases de « Vous vous reconnaissez ? » s'allument une à une, un fil se remplit ;
   - equilibre        : le petit cairn de l'appel final oscille puis retrouve son équilibre. */
import { demarrer, versObjet } from './socle/index.js?v=1';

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

/* ---------- Le cairn se défait : les galets partent d'une pile au centre et rejoignent leur levier ---------- */
function cairnDefait() {
  const grille = $('[data-effet="cairn-defait"]');
  if (!grille) return;
  const imgs = $$('.levier-galet-img', grille);
  const textes = $$('.levier h3, .levier p', grille);
  const mm = gsap.matchMedia();
  /* Positions lues dans la mise en page (offsetLeft/Top, sans transformations), recalculées à chaque refresh. */
  const pos = (el) => { let x = 0, y = 0, n = el; while (n && n !== grille) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x, y, l: el.offsetWidth, h: el.offsetHeight }; };
  const pile = () => {
    const p = imgs.map(pos);
    const base = p[0].y + p[0].h + Math.min(150, grille.offsetHeight * 0.35);
    let bas = base;
    return p.map((q, i) => {
      if (i) bas -= p[i - 1].h * 0.8;
      return { dx: grille.offsetWidth / 2 - (q.x + q.l / 2) + (i % 2 ? 6 : -4), dy: bas - q.h - q.y };
    });
  };
  mm.add('(min-width: 761px)', () => {
    let cibles = pile();
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: grille, start: 'top 88%', end: 'top 28%', scrub: 0.7, invalidateOnRefresh: true,
        onRefreshInit: () => { cibles = pile(); },
      },
    });
    imgs.forEach((img, i) => {
      tl.fromTo(img, { x: () => cibles[i].dx, y: () => cibles[i].dy, rotation: (i % 2 ? 4 : -3) },
        { x: 0, y: 0, rotation: 0, ease: 'power2.inOut', duration: 0.62 }, 0.08 + (4 - i) * 0.06);
    });
    tl.fromTo(textes, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% -10% 0%)', ease: 'power2.out', duration: 0.3, stagger: 0.02 }, 0.7);
    return () => gsap.set([...imgs, ...textes], { clearProps: 'transform,clipPath' });
  });
  mm.add('(max-width: 760px)', () => {
    imgs.forEach((img, i) => {
      gsap.fromTo(img, { xPercent: -150, rotation: -150 }, {
        xPercent: 0, rotation: 0, ease: 'power2.out',
        scrollTrigger: { trigger: img.closest('.levier'), start: 'top 95%', end: 'top 62%', scrub: 0.6 },
      });
    });
    return () => gsap.set(imgs, { clearProps: 'transform' });
  });
}

/* ---------- Photo révélée par une découpe en galet ---------- */
function decoupeGalet() {
  $$('[data-effet="decoupe-galet"]').forEach((fig) => {
    const img = $('img', fig);
    const tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 92%', end: 'top 38%', scrub: 0.6 } });
    tl.fromTo(fig, { clipPath: 'ellipse(30% 22% at 50% 56%)' }, { clipPath: 'ellipse(76% 76% at 50% 50%)', ease: 'power2.out', duration: 1 }, 0);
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
    cairnDefait();
    decoupeGalet();
    phrasesAllumees();
    equilibre();
    rendezVous();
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
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero h1', { opacity: 1 });
    gsap.set([...galetsCairn(), ...lignes(), ...$$('[data-ouverture-page]')], { opacity: 1, y: 0, yPercent: 0 });
    if ($('.bandeau-media')) gsap.set('.bandeau-media', { clipPath: 'inset(0% 0% 0% 0% round 0%)' });
  },
  arrivee() {
    if (!gsap) return;
    const h1 = $('.hero h1');
    if (h1) gsap.set(h1, { opacity: 1 });
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    tomber(tl, 0.1, 0.07, 0.48);
    if (lignes().length) tl.fromTo(lignes(), { yPercent: 45, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.05);
    const interieur = $$('[data-ouverture-page]');
    if (interieur.length) tl.fromTo(interieur, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08 }, 0.05);
    ouvrirBandeau(tl, 0);
  },
});

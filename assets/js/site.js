/* Miroukou : effets propres au client. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets (posés par attributs dans les pages). Chaque effet propre porte data-effet. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=4';
import { initLampe } from './lampe.js?v=4';
import { initPanier } from './panier.js?v=4';
import { initBoutique } from './boutique.js?v=4';
import { initLoupe } from './loupe.js?v=4';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Déclencheur « une seule fois » : il vise la section, garde son ScrollTrigger et se joue aussi au rechargement
   et après un lien profond (onEnter, onEnterBack ou position déjà dépassée). */
function unefois(section, fn, start = 'top 75%') {
  if (!section || !ST) { fn && fn(); return; }
  let fait = false;
  const go = () => { if (!fait) { fait = true; fn(); } };
  ST.create({ trigger: section, start, onEnter: go, onEnterBack: go, onRefresh: (s) => { if (s.progress > 0) go(); } });
}

/* Les animaux se posent sur leur collection : chaque dessin tombe de haut et rebondit, l'un après l'autre. */
function animauxQuiSePosent() {
  const liste = $('.collections-liste'); if (!liste) return;
  const dessins = $$('.collection-dessin', liste);
  unefois(liste.closest('section'), () => {
    gsap.fromTo(dessins, { y: -60, rotate: -6, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: .9, ease: 'bounce.out', stagger: .12,
      onComplete: () => { liste.classList.add('poses'); gsap.set(dessins, { clearProps: 'transform,opacity' }); } });
  });
}

/* Les coffrets de Noël s'ouvrent en éventail depuis une pile. */
function coffretsEnEventail() {
  const ev = $('.noel-eventail'); if (!ev) return;
  const cartes = $$('.noel-carte', ev);
  unefois(ev.closest('section'), () => {
    gsap.fromTo(cartes, { xPercent: (i) => (1 - i) * 100, y: 20, rotate: (i) => (i - 1) * 7 }, { xPercent: 0, y: 0, rotate: 0, duration: 1, ease: 'power3.out', stagger: .06,
      onComplete: () => { ev.classList.add('ouvert'); gsap.set(cartes, { clearProps: 'transform' }); } });
  }, 'top 70%');
}

/* Un éclat de lumière passe sur le vernis de la photo pendant qu'elle traverse l'écran. */
function eclatVernis() {
  const e = $('.fabrique-eclat'); if (!e || !ST) return;
  gsap.fromTo(e, { '--eclat': '-60%' }, { '--eclat': '480%', ease: 'none', scrollTrigger: { trigger: e, start: 'top 85%', end: 'bottom 20%', scrub: .6 } });
}

/* Les moustaches du chat frémissent de temps en temps. */
function moustaches() {
  const svg = $('.moustaches'); if (!svg) return;
  const g = $('.moustaches-g', svg), d = $('.moustaches-d', svg);
  let prochain = 1.2, phase = -1;
  boucle(svg, (dt, t) => {
    if (phase < 0 && t > prochain) phase = 0;
    let a = 0;
    if (phase >= 0) { phase += dt; a = Math.sin(phase * 26) * Math.exp(-phase * 3.2) * 7; if (phase > 1.4) { phase = -1; prochain = t + 2.2 + Math.random() * 2; } }
    g.style.transform = `rotate(${a.toFixed(2)}deg)`;
    d.style.transform = `rotate(${(-a).toFixed(2)}deg)`;
  });
}

/* Miroukou en vrai et en dessin : le dessin glisse de derrière la photo et se trace de haut en bas ; un toucher sur une
   carte, ou le bouton, bat les deux cartes (celle de devant part sur le côté et revient derrière). */
function duo() {
  const d = $('.histoire-duo'); if (!d) return;
  const photo = $('.duo-photo', d), dessin = $('.duo-dessin', d), trait = $('.duo-trait', d), b = $('[data-duo]', d);
  const base = (el) => (el === photo ? -4 : 5);
  gsap.set(photo, { rotate: -4 }); gsap.set(dessin, { rotate: 5 });
  unefois(d.closest('section'), () => {
    gsap.timeline()
      .fromTo(dessin, { xPercent: -70, rotate: -6, opacity: 0 }, { xPercent: 0, rotate: 5, opacity: 1, duration: 1.1, ease: 'power3.out' }, .15)
      .fromTo(trait, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power1.inOut' }, .55)
      .fromTo(photo, { rotate: 2, y: 30 }, { rotate: -4, y: 0, duration: 1, ease: 'power3.out' }, 0);
    d.classList.add('pose');
  }, 'top 70%');
  let occupe = false;
  const battre = () => {
    if (occupe) return; occupe = true;
    const devant = d.classList.contains('dessin-devant') ? dessin : photo;
    const sens = devant === photo ? -1 : 1;
    gsap.timeline({ onComplete: () => { occupe = false; } })
      .to(devant, { xPercent: 52 * sens, rotate: base(devant) + 10 * sens, duration: .34, ease: 'power2.out' })
      .add(() => {
        const dessinDevant = d.classList.toggle('dessin-devant');
        b.setAttribute('aria-pressed', String(dessinDevant));
        if (!b.dataset.textePlein) b.dataset.textePlein = b.textContent;
        b.textContent = dessinDevant ? b.dataset.textePhoto : b.dataset.textePlein;
      })
      .to(devant, { xPercent: 0, rotate: base(devant), duration: .55, ease: 'power3.out' });
  };
  b.addEventListener('click', battre);
  [photo, dessin].forEach((c) => c.addEventListener('click', battre));
}

/* Les badges du Trombinoscope roulent jusqu'à leur place. */
function badgesQuiRoulent() {
  const r = $('.trombi-rangee'); if (!r) return;
  const badges = $$('.badge', r), ronds = $$('.badge-rond', r);
  unefois(r.closest('section'), () => {
    const tl = gsap.timeline({ onComplete: () => { r.classList.add('roules'); gsap.set([...badges, ...ronds], { clearProps: 'transform' }); } });
    tl.fromTo(badges, { x: (i) => -window.innerWidth * .6 - i * 30 }, { x: 0, duration: 1.3, ease: 'power3.out', stagger: .07 }, 0)
      .fromTo(ronds, { rotate: -540 }, { rotate: 0, duration: 1.3, ease: 'power3.out', stagger: .07 }, 0);
  }, 'top 70%');
}

/* Une onde part de chaque point de vente, de Strasbourg à Antibes, puis Strasbourg bat doucement. */
function ondesBoutiques() {
  const svg = $('.carte-svg'); if (!svg) return;
  const fig = svg.closest('figure') || svg.parentElement;
  /* Les ondes sont des cercles HTML posés au-dessus de la carte : seules leurs transformations s'animent (composition),
     la carte SVG n'est plus repeinte à chaque image ; animations en pause hors de l'écran (data-boucle-css). */
  const vb = svg.viewBox.baseVal;
  const calque = document.createElement('div');
  calque.className = 'ondes-calque'; calque.setAttribute('aria-hidden', 'true');
  $$('.onde', svg).forEach((c, k) => {
    const o = document.createElement('span');
    o.className = 'onde-html';
    o.style.left = `${(c.cx.baseVal.value - vb.x) / vb.width * 100}%`;
    o.style.top = `${(c.cy.baseVal.value - vb.y) / vb.height * 100}%`;
    o.style.setProperty('--k', k);
    calque.appendChild(o);
    c.remove();
  });
  fig.style.position = 'relative';
  fig.appendChild(calque);
  fig.setAttribute('data-boucle-css', '');
  if (!fig.classList.contains('hors-ecran') && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => fig.classList.toggle('hors-ecran', !e.isIntersecting))).observe(fig);
  }
  const ondes = $$('.onde-html', calque);
  unefois(svg.closest('section'), () => {
    calque.classList.add('ondule');
    setTimeout(() => { if (ondes[0]) ondes[0].classList.add('bat'); }, 4200);
  }, 'top 65%');
}

/* Les deux avis se posent l'un après l'autre, en tournant légèrement. */
function avisQuiTournent() {
  const a = $('.avis'); if (!a) return;
  const cartes = $$('.avis-carte', a);
  gsap.fromTo(cartes, { rotate: (i) => (i ? 4 : -4), y: 40 }, { rotate: 0, y: 0, ease: 'none', stagger: .15, scrollTrigger: { trigger: a, start: 'top 90%', end: 'top 40%', scrub: .6 } });
}


/* ——— Pages intérieures ——— */

/* La boutique : les trois carnets s'ouvrent en éventail, puis s'écartent un peu plus quand on descend. */
function eventailBoutique() {
  const ev = $('.eventail'); if (!ev) return;
  const carnets = $$('.eventail-carnet', ev);
  gsap.set(ev, { '--ouv': '16deg' });
  if (ST) gsap.fromTo(ev, { '--ouv': '16deg' }, { '--ouv': '24deg', ease: 'none', scrollTrigger: { trigger: ev, start: 'top 30%', end: 'bottom top', scrub: .5 } });
  carnets.forEach((c, i) => { if (i !== 1) gsap.fromTo(c, { y: 0 }, { y: -10 - 6 * i, ease: 'none', scrollTrigger: { trigger: ev, start: 'top 30%', end: 'bottom top', scrub: .5 } }); });
}

/* Le tampon de la poste se pose sur la section livraison. */
function tampon() {
  const t = $('.tampon'); if (!t) return;
  const g = $('.tampon-g', t);
  unefois(t.closest('section'), () => {
    gsap.fromTo(g, { scale: 1.8, rotate: -24, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, rotate: -8, opacity: 1, duration: .5, ease: 'back.out(2.2)', transformOrigin: '50% 50%' });
  });
}

/* L'atelier : la photo de Miroukou respire lentement. */
function respiration() {
  const fig = $('.atelier-ouv-media'); if (!fig) return;
  const imgEl = $('img', fig);
  boucle(fig, (dt, t) => { gsap.set(imgEl, { scale: 1.035 + .025 * Math.sin(t * .7) }); }, { lourde: true });
}

/* Le parcours de Séverine : le rail se remplit au défilement, chaque étape s'allume quand il l'atteint. */
function frise() {
  const f = $('.frise'); if (!f || !ST) return;
  const etapes = $$('.frise-etape', f);
  gsap.fromTo(f, { '--frise': 0 }, { '--frise': 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 80%', end: 'bottom 50%', scrub: .4,
    onUpdate: (st) => etapes.forEach((e, i) => e.classList.toggle('atteinte', st.progress >= i / etapes.length + .02)),
    onRefresh: (st) => etapes.forEach((e, i) => e.classList.toggle('atteinte', st.progress >= i / etapes.length + .02)) } });
}

/* Miroukou se balance sur sa palissade quand la section passe. */
function balancoire() {
  const d = $('.nom-dessin'); if (!d || !ST) return;
  gsap.fromTo(d, { rotate: -5 }, { rotate: 4, ease: 'sine.inOut', scrollTrigger: { trigger: d, start: 'top bottom', end: 'bottom top', scrub: .8 } });
}

/* De la feuille au carnet : chaque étape se pose comme une feuille sur la table. */
function feuilles() {
  const l = $('.feuilles'); if (!l) return;
  const f = $$('.feuille-etape', l);
  unefois(l.closest('section'), () => {
    gsap.fromTo(f, { y: -40, rotate: (i) => (i % 2 ? 6 : -6), opacity: 0 }, { y: 0, rotate: (i) => (i % 2 ? 1.2 : -1.2), opacity: 1, duration: .7, ease: 'power3.out', stagger: .14 });
    l.classList.add('poses');
  }, 'top 65%');
}

/* Sur mesure : le bandeau de Nina et Velours glisse doucement dans son cadre. */
function bandeauNina() {
  const fig = $('.mesure-bandeau-media'); if (!fig || !ST) return;
  const imgEl = $('img', fig);
  gsap.fromTo(imgEl, { scale: 1.08, xPercent: -2 }, { scale: 1.08, xPercent: 2, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: .5 } });
}

/* Comment ça se passe : un trait de crayon se tire sous chaque étape. */
function crayon() {
  const l = $('.etapes'); if (!l) return;
  const traits = $$('.etape-trait', l);
  unefois(l, () => { gsap.fromTo(traits, { scaleX: 0 }, { scaleX: 1, duration: .8, ease: 'power2.out', stagger: .25 }); }, 'top 75%');
}

/* Cadeaux d'entreprise : les trois offres se déplient, de 10 € à 30 €. */
function offresDepliees() {
  const o = $('.offres'); if (!o) return;
  const cartes = $$('.offre', o);
  unefois(o, () => {
    gsap.fromTo(cartes, { rotateX: -70, opacity: 0 }, { rotateX: 0, opacity: 1, duration: .9, ease: 'back.out(1.4)', stagger: .18,
      onComplete: () => { o.classList.add('depliees'); gsap.set(cartes, { clearProps: 'transform,opacity' }); } });
  }, 'top 75%');
}

/* Contact : le timbre se pose sur l'enveloppe, puis tremble un peu quand on écrit. */
function timbre() {
  const t = $('.timbre'); if (!t) return;
  gsap.fromTo(t, { rotate: 0 }, { rotate: 8, ease: 'none', scrollTrigger: { trigger: t, start: 'top 60%', end: 'bottom top', scrub: .6 } });
  const form = $('[data-formulaire]');
  if (form) form.addEventListener('input', () => gsap.fromTo(t, { y: -4 }, { y: 0, duration: .3, ease: 'bounce.out' }));
}


/* Trombinoscope : un badge touché se retourne et montre son dos en métal, avec le bouton pour l'ajouter. */
function badgesQuiSeRetournent() {
  $$('.badge-carte').forEach((carte) => {
    const face = $('.badge-face', carte), verso = $('.badge-verso', carte);
    const tourner = (ouvrir) => {
      carte.classList.toggle('retourne', ouvrir);
      face.setAttribute('aria-expanded', String(ouvrir));
      verso.inert = !ouvrir; face.tabIndex = ouvrir ? -1 : 0;
      if (ouvrir) setTimeout(() => $('.badge-ajout', verso).focus({ preventScroll: true }), 350);
      else face.focus({ preventScroll: true });
    };
    face.addEventListener('click', () => tourner(true));
    verso.addEventListener('click', (e) => { if (!e.target.closest('.badge-ajout')) tourner(false); });
    verso.addEventListener('keydown', (e) => { if (e.key === 'Escape') tourner(false); });
  });
}

/* Points de vente : survoler ou toucher une adresse fait battre son point sur la carte. */
function carteReliee() {
  $$('[data-groupe]').forEach((el) => {
    if (el.closest('svg')) return;
    const sec = el.closest('section'); if (!sec) return;
    const point = $(`.carte-svg [data-groupe="${el.dataset.groupe}"]`, sec); if (!point) return;
    const on = () => { $$('.carte-svg .point.actif', sec).forEach((p) => p.classList.remove('actif')); point.classList.add('actif'); el.classList.add('actif'); };
    const off = () => { point.classList.remove('actif'); el.classList.remove('actif'); };
    el.addEventListener('pointerenter', on); el.addEventListener('pointerleave', off); el.addEventListener('click', on);
  });
}

/* Sur mesure : les dessins se posent comme des tirages sur la table, légèrement de travers. */
function tirages() {
  const l = $('.tirages'); if (!l) return;
  const t = $$('.tirage', l);
  unefois(l, () => {
    gsap.fromTo(t, { y: 60, rotate: (i) => (i % 2 ? 8 : -8), opacity: 0 }, { y: 0, rotate: (i) => [-2.5, 1.5, -1, 2.5][i % 4], opacity: 1, duration: .8, ease: 'back.out(1.6)', stagger: .12 });
    l.classList.add('poses');
  }, 'top 85%');
}

/* Boutique : un chapitre par collection ; son animal saute à sa place quand on arrive au chapitre. */
function chapitres() {
  $$('.chapitre').forEach((ch) => {
    const m = $('.chapitre-media', ch); if (!m) return;
    unefois(ch, () => gsap.fromTo(m, { y: -28, rotate: -10, scale: .86 }, { y: 0, rotate: 0, scale: 1, duration: .95, ease: 'bounce.out', clearProps: 'transform' }), 'top 85%');
  });
}

/* L'atelier : les photos des points de vente se posent comme des polaroïds épinglés, l'une après l'autre. */
function polaroids() {
  const l = $('.polaroids'); if (!l) return;
  const p = $$('.polaroid', l);
  const angle = (i) => ((i * 37) % 7 - 3) * 0.7;
  unefois(l, () => {
    gsap.fromTo(p, { y: -50, rotate: (i) => angle(i) * 4, opacity: 0 }, { y: 0, rotate: (i) => angle(i), opacity: 1, duration: .75, ease: 'back.out(1.5)', stagger: .09, clearProps: 'transform,opacity' });
    l.classList.add('poses');
  }, 'top 85%');
}

/* Accueil, fin : la carte postale se pose de travers sur la table, puis se redresse un peu au survol. */
function cartePostale() {
  const a = $('.fin-carte'); if (!a) return;
  unefois(a, () => { gsap.fromTo(a, { y: 60, rotate: 14, opacity: 0 }, { y: 0, rotate: 4, opacity: 1, duration: .9, ease: 'back.out(1.6)', clearProps: 'transform,opacity' }); a.classList.add('posee'); }, 'top 90%');
}

/* Les bandes de fin : Séverine, dessinée par elle-même, fait un petit coucou en arrivant à l'écran et au survol. */
function coucou() {
  $$('.bande-avatar').forEach((a) => {
    const salut = () => gsap.fromTo(a, { rotate: 0 }, { keyframes: [{ rotate: -12, duration: .14 }, { rotate: 10, duration: .16 }, { rotate: -6, duration: .14 }, { rotate: 0, duration: .2 }], ease: 'sine.inOut', transformOrigin: '50% 90%' });
    unefois(a, () => gsap.fromTo(a, { scale: .6, opacity: 0 }, { scale: 1, opacity: 1, duration: .7, ease: 'back.out(2)', onComplete: salut }), 'top 92%');
    a.addEventListener('pointerenter', salut);
  });
}

/* Ouverture générique des pages : les éléments [data-ouv] de la première section montent l'un après l'autre. */
const elementsOuverture = () => $$('main > section:first-of-type [data-ouv]');
function finOuverture() { const s = $('main > section:first-of-type'); if (s) s.classList.add('ouverte'); }

let lampe = null;

demarrer({
  preparer() {
    lampe = initLampe();
    initPanier();
    initLoupe();
    initBoutique && initBoutique();
    if (!gsap) return;
    animauxQuiSePosent();
    coffretsEnEventail();
    eclatVernis();
    moustaches();
    duo();
    badgesQuiRoulent();
    ondesBoutiques();
    avisQuiTournent();
    eventailBoutique();
    tampon();
    respiration();
    frise();
    balancoire();
    feuilles();
    bandeauNina();
    crayon();
    offresDepliees();
    timbre();
    badgesQuiSeRetournent();
    carteReliee();
    tirages();
    chapitres();
    polaroids();
    cartePostale();
    coucou();
  },
  pret: [new Promise((ok) => setTimeout(ok, 0)).then(() => lampe && lampe.pret)],
  /* Intro (moins de 3 s) : le chat du logo sur la nuit, il glisse jusqu'à l'objet de la page, le panneau s'ouvre en cercle
     depuis lui ; sur l'accueil, la lampe s'allume au-dessus du carnet. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { scale: .85, opacity: 0 }, { scale: 1, opacity: 1, duration: .45 }, 0)
      .fromTo('.ouverture-nom', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .5 }, .1)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: .4 }, .3)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: .25 }, .85);
    versObjet(tl, { a: 1.0 });
    if (lampe) tl.call(() => lampe.allumer(1.2), null, 1.5);
    const els = elementsOuverture();
    if (els.length) tl.fromTo(els, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, immediateRender: false }, 1.55);
    tl.call(finOuverture, null, 2.35);
    return tl;
  },
  etatFinal() {
    finOuverture();
    if (gsap) gsap.set(elementsOuverture(), { clearProps: 'transform,opacity' });
    if (lampe) lampe.allumer(0);
  },
  arrivee() {
    const els = elementsOuverture();
    if (lampe) lampe.allumer(.9);
    if (!gsap || !els.length) { finOuverture(); return; }
    gsap.fromTo(els, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, ease: 'power3.out', delay: .1, onComplete: finOuverture });
  },
});

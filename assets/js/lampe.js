/* Le moment de l'accueil : « Le vernis prend la lumière ».
   Une lampe suit la souris (ou le doigt) au-dessus du carnet. Un shader WebGL éclaire la couverture : le papier reçoit
   une lumière diffuse et reste mat, les éléments vernis du dessin (carte de relief vernis-<carnet>.webp) brillent et
   accrochent la lumière sur leurs bords. Avant le premier geste, la lampe se promène seule ; elle s'arrête au premier
   geste, définitivement. Sans WebGL : un reflet CSS posé sur le seul dessin (masque du vernis).
   Rien n'est lu dans la mise en page pendant le défilement : positions gardées, recalculées au redimensionnement. */
import { boucle } from './socle/index.js?v=4';

const VS = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const FS = `precision mediump float;
varying vec2 v;
uniform sampler2D tDessin; uniform sampler2D tVernis;
uniform vec3 uFond; uniform float uA; uniform vec3 uLampe; uniform float uI; uniform vec2 uTexel;
vec2 sq(vec2 uv){ return vec2(uv.x, (uv.y - (1. - uA) * .5) / uA); }
float H(vec2 s){ return (s.y < 0. || s.y > 1.) ? 0. : texture2D(tVernis, s).r; }
void main(){
  vec2 s = sq(v);
  bool dedans = s.y >= 0. && s.y <= 1.;
  vec3 base = uFond;
  if (dedans) { vec4 d = texture2D(tDessin, s); base = mix(uFond, d.rgb, d.a); }
  float h = dedans ? H(s) : 0.;
  float m = smoothstep(.08, .3, h);
  float hx = H(s + vec2(uTexel.x, 0.)) - H(s - vec2(uTexel.x, 0.));
  float hy = H(s + vec2(0., uTexel.y)) - H(s - vec2(0., uTexel.y));
  vec3 N = normalize(vec3(-hx * 5., hy * 5., 1.));
  vec3 P = vec3(v.x, (1. - v.y) / uA, h * .006);
  vec3 L = vec3(uLampe.x, (1. - uLampe.y) / uA, uLampe.z);
  vec3 D = L - P; float dist = length(D.xy); vec3 Ld = normalize(D);
  float lamb = max(dot(N, Ld), 0.);
  float fall = 1. / (1. + dist * dist * 2.6);
  vec3 lampe = vec3(1., .97, .92);
  vec3 Hh = normalize(Ld + vec3(0., 0., 1.));
  float nh = max(dot(N, Hh), 0.);
  vec3 col = base * (.56 + (.04 + .42 * lamb * fall) * lampe * uI);
  col += lampe * uI * m * (pow(nh, 140.) * 1.4 + pow(nh, 22.) * .12) * (.3 + 1.1 * fall);
  col += lampe * uI * (1. - m) * pow(nh, 6.) * .05 * fall;
  float bord = smoothstep(0., .05, v.x) * smoothstep(1., .97, v.x) * smoothstep(0., .02, v.y) * smoothstep(1., .98, v.y);
  col *= mix(.82, 1., bord);
  gl_FragColor = vec4(col, 1.);
}`;

export function initLampe() {
  const section = document.querySelector('.lampe');
  if (!section) return null;
  const carnet = section.querySelector('.carnet');
  const canvas = section.querySelector('.carnet-lumiere');
  const reflet = section.querySelector('.carnet-reflet');
  const nuit = section.querySelector('.lampe-nuit');
  const boutons = [...section.querySelectorAll('[data-couv]')];
  const nom = section.querySelector('[data-carnet-nom]'), coll = section.querySelector('[data-carnet-coll]');
  const gsap = window.gsap;
  const telephone = matchMedia('(max-width: 760px)').matches;
  const etat = {
    actif: boutons[0]?.dataset.couv || 'renard', intensite: 0, demo: true, geste: false,
    cible: { x: .62, y: .4 }, lum: { x: .62, y: .4 }, z: .55,
    rect: null, sect: null, pret: false,
  };
  const masques = {};

  /* Positions gardées (page) : mesurées au départ et au redimensionnement, jamais pendant le défilement. */
  const mesurer = () => {
    const r = carnet.getBoundingClientRect(), s = section.getBoundingClientRect();
    etat.rect = { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
    etat.sect = { x: s.left + scrollX, y: s.top + scrollY, w: s.width, h: s.height };
    if (gl) taille();
  };

  /* WebGL. */
  let gl = null, prog = null, tex = {}, uni = {};
  try { gl = canvas.getContext('webgl', { alpha: false, antialias: false, premultipliedAlpha: false }); } catch (e) { gl = null; }
  const compiler = () => {
    const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('lien');
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    for (const n of ['tDessin', 'tVernis', 'uFond', 'uA', 'uLampe', 'uI', 'uTexel']) uni[n] = gl.getUniformLocation(prog, n);
    gl.uniform1i(uni.tDessin, 0); gl.uniform1i(uni.tVernis, 1);
    for (const k of ['dessin', 'vernis']) {
      tex[k] = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex[k]);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }
  };
  const taille = () => {
    if (!etat.rect) return;
    const dpr = Math.min(window.devicePixelRatio || 1, telephone ? 1.5 : 1.25);
    const w = Math.round(etat.rect.w * dpr), h = Math.round(etat.rect.h * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  };
  const charger = (src) => new Promise((ok, ko) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  const imageDe = (id) => section.querySelector(`[data-dessin="${id}"] img`);
  const envoyer = (k, img) => { gl.activeTexture(k === 'dessin' ? gl.TEXTURE0 : gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex[k]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); };
  const fondRGB = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

  async function preparerCarnet(id) {
    const b = boutons.find((x) => x.dataset.couv === id);
    const imgDom = imageDe(id);
    const src = imgDom ? (imgDom.currentSrc || imgDom.src) : '';
    const dessin = await charger(src.replace(/-640\.webp/, '-1080.webp'));
    const vernis = masques[id] || (masques[id] = await charger(`/assets/moment/vernis-${id}.webp`));
    return { dessin, vernis, fond: b ? b.dataset.fond : '#f8e6a4' };
  }
  function poser(c) {
    if (gl && prog) {
      envoyer('dessin', c.dessin); envoyer('vernis', c.vernis);
      gl.uniform3fv(uni.uFond, fondRGB(c.fond));
      gl.uniform2f(uni.uTexel, 1.6 / c.vernis.naturalWidth, 1.6 / c.vernis.naturalHeight);
    }
    reflet.style.setProperty('--masque', `url("${c.vernis.src}")`);
  }

  function dessiner() {
    if (!gl || !prog || !etat.pret) return;
    const a = etat.rect ? etat.rect.w / etat.rect.h : .72;
    gl.uniform1f(uni.uA, a);
    gl.uniform3f(uni.uLampe, etat.lum.x, etat.lum.y, etat.z);
    gl.uniform1f(uni.uI, etat.intensite * etat.flamme);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /* La lampe : cible suivie en douceur (temps écoulé), vacillement léger, inclinaison du carnet. */
  etat.flamme = 1;
  const appliquer = () => {
    const r = etat.rect, s = etat.sect;
    if (!r || !s) return;
    const px = r.x - s.x + etat.lum.x * r.w, py = r.y - s.y + etat.lum.y * r.h;
    nuit.style.setProperty('--lx', `${px.toFixed(1)}px`);
    nuit.style.setProperty('--ly', `${py.toFixed(1)}px`);
    nuit.style.setProperty('--lr', `${Math.round(Math.max(r.w, r.h) * (.55 + .25 * etat.intensite))}px`);
    reflet.style.setProperty('--rx', `${(etat.lum.x * 100).toFixed(1)}%`);
    reflet.style.setProperty('--ry', `${(etat.lum.y * 100).toFixed(1)}%`);
    const ry = (etat.lum.x - .5) * 7 * etat.intensite, rx = -(etat.lum.y - .5) * 5 * etat.intensite;
    carnet.style.transform = `rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;
  };

  const versCarnet = (pageX, pageY) => {
    const r = etat.rect; if (!r) return null;
    return { x: (pageX - r.x) / r.w, y: (pageY - r.y) / r.h };
  };
  const premierGeste = () => {
    if (etat.geste) return;
    etat.geste = true; etat.demo = false;
    section.classList.add('lampe-touchee');
  };
  section.addEventListener('pointermove', (e) => {
    if (!etat.rect) return;
    if (e.pointerType === 'touch' && !e.isPrimary) return;
    const c = versCarnet(e.pageX, e.pageY); if (!c) return;
    premierGeste();
    etat.cible.x = Math.max(-.6, Math.min(1.6, c.x)); etat.cible.y = Math.max(-.5, Math.min(1.5, c.y));
  }, { passive: true });
  section.addEventListener('pointerdown', (e) => {
    const c = versCarnet(e.pageX, e.pageY); if (!c) return;
    premierGeste();
    etat.cible.x = Math.max(-.6, Math.min(1.6, c.x)); etat.cible.y = Math.max(-.5, Math.min(1.5, c.y));
  }, { passive: true });

  boucle(section, (dt, t) => {
    if (etat.demo) {
      etat.cible.x = .5 + .58 * Math.sin(t * .55);
      etat.cible.y = .44 + .36 * Math.sin(t * .83 + .8);
    }
    const k = 1 - Math.exp(-dt * (etat.demo ? 2.2 : 9));
    /* La lampe se balance un peu au bout de son fil, même immobile : le carnet ne s'éteint jamais tout à fait. */
    const bx = .035 * Math.sin(t * 1.3) + .012 * Math.sin(t * 3.1), by = .025 * Math.sin(t * 1.7 + .6);
    etat.lum.x += (etat.cible.x + bx - etat.lum.x) * k;
    etat.lum.y += (etat.cible.y + by - etat.lum.y) * k;
    etat.flamme = 1 + .06 * Math.sin(t * 5.3) + .035 * Math.sin(t * 11.7 + 1.3);
    appliquer();
    dessiner();
  });

  /* Changer de carnet : la couverture se retourne, la texture change au milieu. */
  boutons.forEach((b) => b.addEventListener('click', async () => {
    premierGeste();
    const id = b.dataset.couv;
    if (id === etat.actif) return;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const imgDom = imageDe(id);
    if (imgDom && imgDom.loading === 'lazy') imgDom.loading = 'eager';
    let pret;
    try { pret = await preparerCarnet(id); } catch (e) { pret = null; }
    const changer = () => {
      section.querySelectorAll('[data-dessin]').forEach((d) => { d.hidden = d.dataset.dessin !== id; });
      carnet.style.setProperty('--couv-fond', b.dataset.fond);
      if (nom) nom.textContent = `Grand carnet ${b.dataset.nom}`;
      if (coll) coll.textContent = b.dataset.coll;
      if (pret) poser(pret);
      etat.actif = id;
    };
    if (gsap) {
      const couv = carnet.querySelector('.carnet-couv');
      gsap.timeline()
        .to(couv, { scaleX: .04, duration: .22, ease: 'power2.in', transformOrigin: '0% 50%' })
        .add(changer)
        .to(couv, { scaleX: 1, duration: .38, ease: 'power3.out' });
    } else changer();
  }));

  /* Préparation : WebGL compilé et textures envoyées avant l'ouverture (dans le délai maximal du socle). */
  const pret = (async () => {
    mesurer();
    window.addEventListener('resize', () => requestAnimationFrame(mesurer), { passive: true });
    window.addEventListener('socle:rafraichi', mesurer);
    document.addEventListener('socle:rafraichi', mesurer);
    let premier = null;
    try { premier = await preparerCarnet(etat.actif); } catch (e) { premier = null; }
    if (gl) {
      try { compiler(); taille(); } catch (err) { console.warn('[lampe] WebGL indisponible', err); gl = null; }
    }
    if (!gl) document.documentElement.classList.add('sans-webgl');
    if (premier) poser(premier);
    etat.pret = true;
    if (gl) { dessiner(); document.documentElement.classList.add('webgl-pret'); }
    appliquer();
  })();

  return {
    pret,
    /* La lampe s'allume (fin de l'intro, arrivée par le voile) ou est déjà allumée (retour, secours). */
    allumer(duree = 1.1) {
      if (gsap && duree) gsap.to(etat, { intensite: 1, duration: duree, ease: 'power2.out', onUpdate: () => { appliquer(); } });
      else { etat.intensite = 1; appliquer(); dessiner(); }
    },
    mesurer,
  };
}

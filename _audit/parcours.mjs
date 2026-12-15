/* Parcours propres à Miroukou : panier (total vérifié par le calcul, deux onglets, donnée abîmée), filtres de la boutique
   (chapitres, compte, adresse partageable, rechargement), cartes « en vrai / en dessin » de l'accueil, badges qui se
   retournent, polaroïds des points de vente. Chaque problème part au rapport (R.echec ou R.regarder). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const centimes = (t) => Math.round(parseFloat(String(t).replace(/\s| /g, '').replace('€', '').replace(',', '.')) * 100);

  /* 1. Panier : deux articles de la boutique, total du tiroir = somme des prix, synchronisé dans un second onglet. */
  for (const nom of ['390×844', '1366×768']) {
    const taille = T(nom);
    const { ctx, page } = await contexte({ taille });
    try {
      await page.goto(BASE + '/boutique', { waitUntil: 'load' });
      await attendrePret(page);
      await page.evaluate(() => localStorage.removeItem('miroukou-panier'));
      const boutons = page.locator('.chapitre [data-ajouter]');
      const choisis = [];
      for (const i of [0, 4]) {
        const b = boutons.nth(i);
        await b.scrollIntoViewIfNeeded();
        choisis.push(await b.getAttribute('data-prix'));
        await b.click();
        await attendre(500);
      }
      const attendu = choisis.reduce((a, p) => a + Math.round(parseFloat(p) * 100), 0);
      const compte = await page.evaluate(() => [...document.querySelectorAll('[data-panier-compte]')].map((e) => e.textContent.trim()));
      if (!compte.every((c) => c === '2')) R.echec('panier', `compteur ${compte.join('/')} au lieu de 2 après deux ajouts`, { page: '/boutique', taille: nom });
      const ouvrir = page.locator('[data-panier-ouvrir]:visible').first();
      if (!(await ouvrir.count())) R.echec('panier', 'aucun bouton Panier visible', { page: '/boutique', taille: nom });
      else {
        await ouvrir.click();
        await attendre(700);
        const total = await page.evaluate(() => { const t = document.querySelector('[data-panier-total]'); return t ? t.textContent : null; });
        if (total == null) R.echec('panier', 'le tiroir ne montre pas de total ([data-panier-total])', { page: '/boutique', taille: nom });
        else if (Math.abs(centimes(total) - attendu) > 0) R.echec('panier', `total affiché ${total} au lieu de ${(attendu / 100).toFixed(2)} €`, { page: '/boutique', taille: nom });
        await page.keyboard.press('Escape');
        await attendre(500);
        const ouvert = await page.evaluate(() => { const d = document.querySelector('#panier'); return d ? d.open || d.classList.contains('ouvert') : false; });
        if (ouvert) R.echec('panier', 'Échap ne ferme pas le tiroir du panier', { page: '/boutique', taille: nom });
      }
      /* Second onglet : même panier. */
      const autre = await ctx.newPage();
      await autre.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(autre);
      const c2 = await autre.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
      if (c2 !== '2') R.echec('panier', `second onglet : compteur ${c2} au lieu de 2`, { page: '/', taille: nom });
      /* Donnée abîmée : le site repart avec un panier vide. */
      await autre.evaluate(() => localStorage.setItem('miroukou-panier', '{abîmé'));
      await autre.reload({ waitUntil: 'load' });
      if ((await attendrePret(autre)) === 'jamais-pret') R.echec('panier', 'une donnée abîmée bloque le site', { page: '/', taille: nom });
      const c3 = await autre.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
      if (c3 !== '0') R.echec('panier', `donnée abîmée : compteur ${c3} au lieu de 0`, { page: '/', taille: nom });
    } finally { await ctx.close(); }
  }

  /* 2. Filtres : une collection, puis un type ; compte, chapitres repliés, adresse, rechargement. */
  {
    const nom = '1366×768';
    const { ctx, page } = await contexte({ taille: T(nom) });
    try {
      await page.goto(BASE + '/boutique', { waitUntil: 'load' });
      await attendrePret(page);
      const total = await page.locator('.chapitre li[data-collection]').count();
      const dit = async () => +(await page.locator('[data-compte]').textContent());
      if ((await dit()) !== total) R.echec('filtres', `compte affiché ${await dit()} pour ${total} articles`, { page: '/boutique', taille: nom });
      await page.locator('button[data-filtre-coll="mer"]').click();
      await attendre(600);
      const mer = await page.locator('.chapitre li[data-collection="mer"]').count();
      const visibles = await page.evaluate(() => [...document.querySelectorAll('.chapitre li[data-collection]')].filter((li) => !li.hidden).length);
      const chap = await page.evaluate(() => [...document.querySelectorAll('[data-chapitre]')].filter((c) => !c.hidden).map((c) => c.dataset.chapitre));
      if (visibles !== mer || (await dit()) !== mer) R.echec('filtres', `Mer : ${visibles} visibles, compte ${await dit()}, attendu ${mer}`, { page: '/boutique', taille: nom });
      if (chap.join() !== 'mer') R.echec('filtres', `Mer : chapitres visibles ${chap.join(', ')}`, { page: '/boutique', taille: nom });
      if (!page.url().includes('collection=mer')) R.echec('filtres', 'le choix n’est pas gardé dans l’adresse', { page: '/boutique', taille: nom });
      await page.locator('[data-filtre-type]').selectOption('carnets');
      await attendre(600);
      const attendus = await page.evaluate(() => [...document.querySelectorAll('.chapitre li[data-collection="mer"][data-type="carnets"]')].length);
      if ((await dit()) !== attendus) R.echec('filtres', `Mer + carnets : compte ${await dit()} au lieu de ${attendus}`, { page: '/boutique', taille: nom });
      const compteChap = await page.evaluate(() => document.querySelector('[data-chapitre="mer"] [data-chapitre-compte]').textContent.trim());
      if (+compteChap !== attendus) R.echec('filtres', `le chapitre Mer annonce ${compteChap} articles au lieu de ${attendus}`, { page: '/boutique', taille: nom });
      await page.reload({ waitUntil: 'load' });
      await attendrePret(page);
      if ((await dit()) !== attendus) R.echec('filtres', 'le rechargement perd la sélection', { page: '/boutique', taille: nom });
      await page.locator('button[data-filtre-coll="tout"]').click();
      await page.locator('[data-filtre-type]').selectOption('tout');
      await attendre(600);
      const tousChap = await page.evaluate(() => [...document.querySelectorAll('[data-chapitre]')].filter((c) => !c.hidden).length);
      if (tousChap !== 7 || (await dit()) !== total) R.echec('filtres', `retour à Tout : ${tousChap} chapitres, compte ${await dit()}`, { page: '/boutique', taille: nom });
    } finally { await ctx.close(); }
  }

  /* 3. Accueil : les cartes « en vrai / en dessin » s'échangent au bouton et au toucher ; un badge se retourne. */
  for (const nom of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(nom) });
    try {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      const b = page.locator('[data-duo]');
      await b.scrollIntoViewIfNeeded();
      await attendre(1800);
      await b.click();
      await attendre(1100);
      const etat = await page.evaluate(() => ({ p: document.querySelector('[data-duo]').getAttribute('aria-pressed'), c: document.querySelector('.histoire-duo').classList.contains('dessin-devant') }));
      if (etat.p !== 'true' || !etat.c) R.echec('duo', 'le bouton ne met pas le dessin devant', { page: '/', taille: nom });
      await page.locator('.duo-dessin').click({ position: { x: 30, y: 30 } });
      await attendre(1100);
      const etat2 = await page.evaluate(() => document.querySelector('.histoire-duo').classList.contains('dessin-devant'));
      if (etat2) R.echec('duo', 'un toucher sur la carte ne remet pas la photo devant', { page: '/', taille: nom });
      const face = page.locator('.badge-face').first();
      await face.scrollIntoViewIfNeeded();
      await attendre(1600);
      await face.click();
      await attendre(800);
      const ret = await page.evaluate(() => document.querySelector('.badge-carte').classList.contains('retourne'));
      if (!ret) R.echec('badges', 'le premier badge ne se retourne pas', { page: '/', taille: nom });
    } finally { await ctx.close(); }
  }

  /* 4. L'atelier : les huit polaroïds sont posés, photo chargée, et aucun ne déborde de l'écran. */
  {
    const nom = '390×844';
    const { ctx, page } = await contexte({ taille: T(nom) });
    try {
      await page.goto(BASE + '/atelier', { waitUntil: 'load' });
      await attendrePret(page);
      await page.locator('.polaroids').scrollIntoViewIfNeeded();
      await attendre(2200);
      const r = await page.evaluate(() => [...document.querySelectorAll('.polaroid')].map((p) => {
        const b = p.getBoundingClientRect(); const i = p.querySelector('img');
        return { op: +getComputedStyle(p).opacity, droite: b.right <= innerWidth + 1, charge: i && i.complete && i.naturalWidth > 0 };
      }));
      if (r.length !== 8) R.echec('polaroids', `${r.length} polaroïds au lieu de 8`, { page: '/atelier', taille: nom });
      if (r.some((x) => x.op < .99)) R.echec('polaroids', 'un polaroïd reste invisible après sa pose', { page: '/atelier', taille: nom });
      if (r.some((x) => !x.droite)) R.echec('polaroids', 'un polaroïd déborde à droite', { page: '/atelier', taille: nom });
    } finally { await ctx.close(); }
  }

  /* 5. Loupe : la photo d'une fiche s'ouvre en grand, Échap la referme et rend le focus ; un article déjà au panier
     dit « Au panier » et son bouton ouvre le panier. */
  for (const nom of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(nom) });
    try {
      await page.goto(BASE + '/boutique', { waitUntil: 'load' });
      await attendrePret(page);
      await page.evaluate(() => localStorage.removeItem('miroukou-panier'));
      const carte = page.locator('.chapitre .produit').nth(6);
      await carte.scrollIntoViewIfNeeded();
      await attendre(500);
      await carte.locator('.produit-visuel img').click();
      await attendre(900);
      const l = await page.evaluate(() => { const f = document.querySelector('[data-loupe-fenetre]'); const i = f.querySelector('img'); return { ouvert: !f.hidden, charge: i.complete && i.naturalWidth > 0, nom: f.querySelector('[data-loupe-nom]').textContent, focus: document.activeElement.className }; });
      const nomCarte = (await carte.locator('.produit-nom').textContent()).trim();
      if (!l.ouvert) R.echec('loupe', 'un clic sur la photo n’ouvre pas la loupe', { page: '/boutique', taille: nom });
      else {
        if (!l.charge) R.echec('loupe', 'la photo en grand ne se charge pas', { page: '/boutique', taille: nom });
        if (l.nom.trim() !== nomCarte) R.echec('loupe', `la loupe montre « ${l.nom} » au lieu de « ${nomCarte} »`, { page: '/boutique', taille: nom });
        if (!/loupe-fermer/.test(l.focus)) R.echec('loupe', 'le focus ne va pas dans la loupe', { page: '/boutique', taille: nom });
        await page.keyboard.press('Escape');
        await attendre(500);
        const apres = await page.evaluate(() => ({ cache: document.querySelector('[data-loupe-fenetre]').hidden, inertes: document.querySelectorAll('body > [inert]').length, focus: document.activeElement.hasAttribute('data-loupe') }));
        if (!apres.cache) R.echec('loupe', 'Échap ne ferme pas la loupe', { page: '/boutique', taille: nom });
        if (apres.inertes) R.echec('loupe', 'la page reste bloquée après la loupe', { page: '/boutique', taille: nom });
        if (!apres.focus) R.regarder('loupe', 'le focus ne revient pas sur le bouton loupe', { page: '/boutique', taille: nom });
      }
      const b = carte.locator('[data-ajouter]');
      await b.click();
      await attendre(500);
      const txt = (await b.textContent()).trim();
      if (txt !== 'Au panier') R.echec('panier', `après un ajout, le bouton dit « ${txt} »`, { page: '/boutique', taille: nom });
      await b.click();
      await attendre(700);
      const ouvert = await page.evaluate(() => !document.querySelector('[data-panier]').hidden);
      if (!ouvert) R.echec('panier', 'le bouton « Au panier » n’ouvre pas le panier', { page: '/boutique', taille: nom });
      const n = await page.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
      if (n !== '1') R.echec('panier', `le second clic a changé la quantité (${n})`, { page: '/boutique', taille: nom });
    } finally { await ctx.close(); }
  }
}

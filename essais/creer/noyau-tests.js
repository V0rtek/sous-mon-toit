// ---- 🧩 Les tests du noyau (06/12). node essais/creer/noyau-tests.js  (ou dans la page : NOYAU_TESTS.run())
(function (root) {
  const N = root.NOYAU || require('../../noyau.js'), C = root.NOYAU_CAS || require('./noyau-cas.js');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const T = [];
  const t = (n, f) => T.push({ n, f });
  const parc = () => N.jouer(C.PARC, C.PARC_SCENES);
  const lines = (sc) => sc.steps.flatMap((s) => s.jeu.map((j) => j.t).filter(Boolean));

  t('Le parc : les 4 scènes, tous les blocs tiennent', () => parc().scenes.every((sc) => sc.steps.every((s) => s.ok)));
  t('Le parc : scène 2 = Il en sait trop + Ne pas répondre ; scène 4 = Il en sait trop (par l’écho)', () => { const r = parc(), k = (i) => r.scenes[i].techs.filter((x) => !x.piste && x.ok).map((x) => x.tech).join('+');
    return k(1) === 'ensaittrop+nepasrepondre' && k(3) === 'ensaittrop' && r.scenes[3].techs[0].pont.kind === 'echo'; });
  t('Le parc : les lignes viennent des types (le pont, la sorte, l’activité)', () => { const L = lines(parc().scenes[1]);
    return L.includes('Vous prenez des risques, pour un pharmacien.') && L.includes('Je vous ai dit que j’étais pharmacien ?') && L.includes('Jouez.'); });
  t('Les boucles : 🔎 et ❓ ouvertes en 2, fermées en 3 ; ❓ devient ⏳ ; ⏳ relancée en 4', () => { const B = parc().final.boucles;
    return B.length === 3 && B[0].kind === 'source' && B[0].ouverte.scene === 'sc2' && B[0].fermee.scene === 'sc3' && B[1].kind === 'secret' && B[1].fermee.scene === 'sc3'
      && B[2].kind === 'issue' && B[2].ouverte.scene === 'sc3' && B[2].signes.some((x) => x.scene === 'sc4') && !B[2].fermee; });
  t('Les objectifs des 4 scènes sont atteints', () => parc().scenes.every((sc) => sc.objectifs.every((o) => o.ok)));
  t('Scène 4 : l’ironie (le public a vu la voiture ; J, non) remplace 🔎', () => { const s = parc().scenes[3], e = s.steps[6].effets;
    return e.some((x) => x.r === 'R2' && /ironie/.test(x.t)) && !e.some((x) => x.mv === 'ouvre') && s.S.ironie.length === 1; });
  t('h2 est devenue un fait : en scène 4, « J est pharmacien » ne passe plus (J sait déjà que le mari le sait)', () => { const r = N.essaiTrou(C.PARC, C.PARC_SCENES, 3, 6, 'info', 'i_pharma'); return !r.ok && /sait déjà/.test(r.why); });
  t('Le pont : « Vous jouez bien » se pose, mais casse le bloc qui suit (aucun trait), avec ce qui marcherait', () => { const r = N.essaiTrou(C.PARC, C.PARC_SCENES, 1, 4, 'geste', 'gagne');
    return r.ok && /aucun trait/.test(r.casse[0].why) && /ce qui marcherait/.test(r.casse[0].why) && /ne sait pas que/.test(r.casse[1].why); });
  t('Un secret ne passe pas par un détail', () => { const r = N.essaiTrou(C.PARC, C.PARC_SCENES, 3, 6, 'info', 'i_mari_sait'); return !r.ok && /ne passe pas par un détail/.test(r.why); });
  t('On ne sait pas ce qu’on ne sait pas : Sophia ne peut pas laisser voir que J est pharmacien', () => { const r = N.essaiTrou(C.PARC, C.PARC_SCENES, 1, 5, 'qui', 'sophia'); return !r.ok && /ne sait pas/.test(r.why); });
  t('La voiture : on ne part pas d’une voiture qui roule', () => { const sc = clone(C.HISTOIRES[2].scenes); sc[0].blocs[3] = { b: 'part', s: { qui: 'theo' } }; const s = N.jouer(C.VOITURE, sc).scenes[0].steps[3]; return !s.ok && s.fails[0].c === 'sortir'; });
  t('La voiture : Théo, la honte → il commence, s’arrête ; on s’attache (R5 : les 3 conditions)', () => { const s = N.jouer(C.VOITURE, C.HISTOIRES[2].scenes).scenes[0], e = s.steps[3].effets.find((x) => x.r === 'R5');
    return lines(s).includes('C’est…') && e && e.ok && s.techs.some((x) => x.tech === 'nepasrepondre' && x.ok); });
  t('La taverne : l’écho (« Dix ans. ») ; le public ne sait pas l’info → « Qu’est-ce que Ray sait de Justin ? »', () => { const s = N.jouer(C.TAVERNE, C.HISTOIRES[1].scenes).scenes[0];
    return lines(s).includes('Dix ans.') && s.steps[5].effets.some((x) => /Qu’est-ce que Ray sait de Justin/.test(x.t)); });
  t('Sans raison de cacher : les blocs tombent, la boucle s’ouvre (le public), mais Ne pas répondre n’y est pas (rien à payer)', () => {
    const m = clone(C.VOITURE); m.persos[0].motifs = [{ m: 'besoin', sur: 'i_amour' }]; const s = N.jouer(m, C.HISTOIRES[2].scenes).scenes[0], npr = s.techs.find((x) => x.tech === 'nepasrepondre');
    return s.steps[3].effets.some((x) => x.r === 'R3' && x.mv === 'ouvre') && npr && !npr.ok && npr.conds.some((c) => !c.ok && /rien à payer/.test(c.t)); });
  t('La scène coupe sur son silence : c’est une sortie (Ne pas répondre, « la scène coupe »)', () => { const sc = clone(C.HISTOIRES[2].scenes); sc[0].blocs.pop(); const s = N.jouer(C.VOITURE, sc).scenes[0];
    return s.fin.effets.some((x) => x.r === 'R3') && s.techs.some((x) => x.tech === 'nepasrepondre' && x.sortie === 'la scène coupe'); });
  t('« Il revient à l’activité » demande une activité en cours', () => { const sc = clone(C.HISTOIRES[2].scenes); sc[0].blocs.shift(); sc[0].blocs[2].s.maniere = 'retour'; const s = N.jouer(C.VOITURE, sc).scenes[0].steps[2]; return !s.ok && s.fails[0].c === 'maniereOk'; });
  t('h3 est devenue un fait : ne pas répondre une 2e fois sur la même chose → presque (confrontation)', () => { const sc = clone(C.HISTOIRES[2].scenes); sc.push({ ...clone(sc[0]), id: 'v2' }); sc.push({ ...clone(sc[0]), id: 'v3' });
    const r = N.jouer(C.VOITURE, sc), npr = r.scenes[2].techs.find((x) => x.tech === 'nepasrepondre'); return npr && !npr.ok && npr.conds.some((c) => c.c === 'pasDoute' && !c.ok); });
  t('h1 : la même technique par la même personne deux scènes de suite → presque', () => { const sc = clone(C.HISTOIRES[2].scenes); sc.push({ ...clone(sc[0]), id: 'v2' });
    const npr = N.jouer(C.VOITURE, sc).scenes[1].techs.find((x) => x.tech === 'nepasrepondre'); return npr && !npr.ok && npr.conds.some((c) => c.c === 'h1'); });
  t('Le moteur propose : la scène 2 du parc, refaite à partir des intentions, donne les mêmes lignes', () => {
    const c = N.construire(C.PARC, { id: 'sc2', lieu: 'parc', act: 'echecs', P: 'mari', Q: 'joueur', X: 'i_pharma', H: 'i_mari_sait', objectifs: C.PARC_SCENES[1].objectifs }, C.PARC_SCENES.slice(0, 1));
    const a = lines(c.r), b = lines(parc().scenes[1]); return c.ok && a.join('|') === b.join('|') && c.r.objectifs.every((o) => o.ok); });
  t('Le banc d’essai : sans piège les deux marchent ; chaque piège fait tomber sa technique', () => N.essais(40, 5).every((e) => {
    if (e.piege === 'aucun') return e.attendu.ensaittrop && e.attendu.nepasrepondre;
    const tech = N.PIEGES[e.piege].tech; return tech === 'les deux' ? !e.attendu.ensaittrop && !e.attendu.nepasrepondre : !e.attendu[tech]; }));
  t('La technique seule, en texte : ses 4 parties (Utiliser quand, Requiert, Exécution, Effets)', () => ['ensaittrop', 'nepasrepondre'].every((k) => { const s = N.isoler(k); return ['UTILISER QUAND', 'REQUIERT', 'EXÉCUTION', 'EFFETS'].every((h) => s.includes(h)); }));

  // ---- v2 (06/12)
  const sitR = (id) => N.situation(N.SIT.find((x) => x.id === id));
  t('v2 · Les 42 situations du banc donnent ce qu’on attend (technique ✓/✗, bloc refusé, réplique)', () => N.situations().every((s) => s.ok));
  t('v2 · Lien faible : « Vous savez vous arrêter », comptable → refusé, avec les deux raisons et ce qui marcherait', () => { const s = sitR('s-p1'), f = s.r.steps.find((x) => x.b === 'laisseVoir');
    return !f.ok && /lien faible/.test(f.fails[0].why) && /ne montre pas clairement/.test(f.fails[0].why) && /pas ce qu’on dit d’abord/.test(f.fails[0].why) && /ce qui marcherait/.test(f.fails[0].why); });
  t('v2 · Ton exemple : « Vous comptez vite. L’avantage d’être comptable, j’imagine. » (comme sa réputation, par arrogance)', () => sitR('s-v7').lignes.includes('Vous comptez vite. L’avantage d’être comptable, j’imagine.'));
  t('v2 · La même info, 5 formes selon le motif de fuir', () => { const W = N.monde({ persos: [{ id: 'p', n: 'P', motifs: [] }], infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'comptable' }] });
    const p = N.pontDe(W, { info: 'x', act: 'des', geste: 'compte', P: 'p' }); return p.ok && p.kind === 'accord' && new Set(p.formes.map((f) => f.line)).size === 5; });
  t('v2 · Détenu : « il part » est refusé ; la scène coupe sur son silence', () => { const s = sitR('s-p2'), f = s.r.steps.find((x) => x.b === 'part'); return !f.ok && /détenu/.test(f.fails[0].why) && s.res.nepasrepondre; });
  t('v2 · R9 : le témoin entend et apprend ; à voix basse, il n’entend pas', () => { const a = sitR('s-trois').r.steps.flatMap((x) => x.effets), b = sitR('s-basse').r.steps.flatMap((x) => x.effets);
    return a.some((e) => e.r === 'R9' && e.touche) && b.some((e) => e.r === 'R9' && /voix basse/.test(e.t)) && !b.some((e) => e.r === 'R9' && /apprend/.test(e.t)); });
  t('v2 · Un autre répond à sa place : R10, la question tombe, Sam l’apprend', () => { const s = sitR('s-f2'); return s.res.unautre && s.r.steps.some((x) => x.effets.some((e) => e.r === 'R10')) && s.r.S.sait.q.includes('h'); });
  t('v2 · L’émotion change le jeu : en colère, le silence de la honte raccourcit (1,8 s → 1,1 s) et on ne voit plus l’effort', () => {
    const sil = (id) => sitR(id).r.steps.find((x) => x.b === 'setait').jeu[0].sil; return sil('s-emo1') === 1800 && sil('s-emo3') === 1100 && sil('s-emo4') === 2500; });
  t('v2 · On ne demande pas « comment vous savez ? » sur rien (saitQue)', () => { const s = sitR('s-p1'), f = s.r.steps.find((x) => x.b === 'demandeComment'); return !f.ok && f.fails.some((x) => x.c === 'saitQue'); });
  t('v2 · Un monde apporte son catalogue : un métier, une activité, un lieu inventés', () => {
    const seed = { lieux: { forge: { n: 'La forge', activites: ['forger'], sortir: true } }, activites: { forger: { n: 'forger', installe: '{Q} attise le feu.', relance: { vous: 'Frappez.', tu: 'Frappe.' }, comportements: { trempe: { dit: 'Vous trempez trop tôt', n: '{Q} trempe la lame encore rouge.', trait: ['patience', -1], net: 2 } } } },
      roles: { moine: { un: 'un moine', nu: 'moine', lieu: 'au monastère', rep: { patience: 2 } } },
      persos: [{ id: 'p', n: 'Ada', motifs: [{ m: 'doute' }] }, { id: 'q', n: 'Bo', role: 'moine', motifs: [] }], infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'moine', v: 'Bo était moine' }], events: [{ id: 'e', qui: 'p', fait: 'l’a vu au monastère', donne: ['x'] }] };
    const r = N.jouer(seed, [{ id: 's', lieu: 'forge', la: ['p', 'q'], blocs: [{ b: 'commence', s: { qui: 'q', act: 'forger' } }, { b: 'joue', s: { qui: 'q', geste: 'trempe' } }, { b: 'laisseVoir', s: { qui: 'p', a: 'q', info: 'x' } }] }]);
    return r.scenes[0].steps.every((x) => x.ok) && r.scenes[0].steps[2].jeu[0].t === 'Vous trempez trop tôt, pour un moine.'; });
  const run = () => T.map(({ n, f }) => { try { return { n, ok: !!f() }; } catch (e) { return { n, ok: false, err: String(e && e.stack || e) }; } });
  const api = { run, T };
  if (typeof module !== 'undefined' && module.exports && require.main === module) { const R = run(); R.forEach((r) => console.log(`${r.ok ? '✓' : '✗'} ${r.n}${r.err ? '\n   ' + r.err : ''}`)); console.log(`${R.filter((r) => r.ok).length}/${R.length}`); process.exitCode = R.every((r) => r.ok) ? 0 : 1; }
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NOYAU_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

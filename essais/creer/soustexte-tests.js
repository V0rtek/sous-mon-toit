// ---- 🎭 Sous-texte en blocs · les tests (05/12). Ce qu'ils prouvent : que le moteur (soustexte.js) fait ce qui est écrit, dans
// d'autres contextes (un autre métier, une autre activité, une autre sorte d'info, d'autres motifs, ce que sait le public, deux
// scènes de suite dans le même monde). Ce qu'ils NE prouvent PAS : que c'est juste (presque tout est C, à valider par Justin).
// node essais/creer/soustexte-tests.js (-v : tout afficher) · la page : Écrire › 🔬 Revue des techniques › En blocs ----
(function (root) {
  const node = typeof module !== 'undefined' && module.exports;
  const S = node ? require('../../soustexte.js') : root.SOUSTEXTE, C = node ? require('./soustexte-cas.js') : root.SOUSTEXTE_CAS;
  const run1 = (seed, d) => { const W = S.monde(seed); return { W, r: S.scene(W, d) }; };
  const tags = (r, i) => r.steps[i].tags.map((t) => t[0]);
  const ef = (r, tech, k) => (r.effets[tech] || []).filter((e) => e.k === k);
  const blocs = (r) => r.steps.map((s) => s.bloc).join(' ');

  const TESTS = [
    { n: 'Spécificité : « pour un pharmacien » tient seulement contre sa réputation (sa règle, 05/12)',
      run: () => { const W = S.monde({ infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'pharmacien' }] });
        return { att: S.pont(W, { info: 'x', act: 'echecs', comportement: 'attaque' }), bien: S.pont(W, { info: 'x', act: 'echecs', comportement: 'gagne' }),
          des: S.pont(W, { info: 'x', act: 'des', comportement: 'mise' }), compte: S.pont(W, { info: 'x', act: 'des', comportement: 'compte' }), temps: S.pont(W, { info: 'x', act: 'echecs', comportement: 'reflechit' }) }; },
      expect: (r) => [['échecs, il attaque → « Vous prenez des risques, pour un pharmacien. » (contraste)', r.att.ok && r.att.kind === 'contraste' && r.att.line === 'Vous prenez des risques, pour un pharmacien.'],
        ['échecs, « Vous jouez bien, pour un pharmacien » → refusé : aucun trait', !r.bien.ok && /aucun trait/.test(r.bien.why)],
        ['le refus propose ce qui marche (le contraste d’abord)', r.bien.alts.length >= 1 && r.bien.alts[0].kind === 'contraste'],
        ['dés, il mise gros → « Vous misez gros, pour un pharmacien. »', r.des.ok && r.des.line === 'Vous misez gros, pour un pharmacien.'],
        ['dés, il compte vite → comme sa réputation (accord), signalé plus faible', r.compte.ok && r.compte.kind === 'accord' && !!r.compte.faible],
        ['il prend son temps → refusé : on ne dit rien de la patience des pharmaciens', !r.temps.ok]] },
    { n: 'Un autre métier change tout : le pompier qui prend des risques n’est plus un contraste',
      run: () => { const W = S.monde({ infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'pompier' }] }); return { att: S.pont(W, { info: 'x', act: 'echecs', comportement: 'attaque' }), def: S.pont(W, { info: 'x', act: 'echecs', comportement: 'defend' }) }; },
      expect: (r) => [['pompier + il attaque → accord (« Comme à la caserne ? »)', r.att.ok && r.att.kind === 'accord' && /caserne/.test(r.att.line)], ['pompier + il défend → refusé', !r.def.ok]] },
    { n: 'A · Le parc : Il en sait trop, puis Ne pas répondre, entremêlés (le public n’a pas vu le mari suivre J)',
      run: () => run1(C.PARC, C.D.parc),
      expect: ({ r, W }) => [['construite', r.ok],
        ['la suite : prétexte → déclencheur → info bizarre → remarque → silence → sortie', blocs(r) === 'invite invite accepte installe comportement infoBizarre remarque remarque silence sortieRetour'],
        ['la ligne vient des types : « Vous prenez des risques, pour un pharmacien. »', r.steps[5].line === 'Vous prenez des risques, pour un pharmacien.'],
        ['la question de Q est sur 2 techniques (Il en sait trop la pose, Ne pas répondre la prend)', tags(r, 7).includes('ensaittrop') && tags(r, 7).includes('nepasrepondre')],
        ['« Jouez. » est sur 2 techniques (Ne pas répondre sort, le prétexte reprend après sa pause)', r.steps[9].line === 'Jouez.' && tags(r, 9).includes('pretexte') && tags(r, 9).includes('nepasrepondre')],
        ['le prétexte est en pause entre ses blocs', (() => { const at = r.uses.pretexte.map((u) => u[0]); return at.some((x, k) => k && x - at[k - 1] > 1); })()],
        ['🔎 la source s’ouvre : « Comment le mari sait-il que J est pharmacien ? »', W.boucles.some((b) => b.kind === 'source' && b.q === 'Comment le mari sait-il que J est pharmacien ?' && b.prevue === 'sc3')],
        ['❓ « Le mari sait-il ? » : ouverte par Il en sait trop, relancée par Ne pas répondre', W.boucles.some((b) => b.kind === 'secret' && b.info === 'i_mari_sait' && b.ouverte.tech === 'ensaittrop' && b.signes.length === 1 && b.signes[0].tech === 'nepasrepondre')],
        ['attachement ✗ (stratégie) et menace ✓', !ef(r, 'nepasrepondre', 'attachement')[0].ok && ef(r, 'nepasrepondre', 'menace').length === 1],
        ['silence 2 s, les yeux sur lui (motif : stratégie)', r.steps[8].sil === 2000 && r.steps[8].how === 'les yeux sur lui'],
        ['l’historique garde exactement : la ligne, le pont, la réputation, le comportement, les motifs, les boucles', W.hist.length === 2 && W.hist[0].ligne === 'Vous prenez des risques, pour un pharmacien.' && W.hist[0].slots.ref === 'réputation : pharmacien · risque' && W.hist[0].slots.comportement === 'attaque' && W.hist[1].slots.motifs.join() === 'strategie,doute']] },
    { n: 'B · Le public a vu le mari suivre J : même chaîne, autres effets',
      run: () => run1(C.PARC_VU, C.D.parc),
      expect: ({ r, W }) => [['même chaîne que A', blocs(r) === blocs(run1(C.PARC, C.D.parc).r)], ['pas de 🔎 (le public sait comment)', !W.boucles.some((b) => b.kind === 'source')],
        ['⏳ « J va-t-il comprendre que le mari sait ? » à la place de ❓', W.boucles.some((b) => b.kind === 'issue' && b.info === 'i_mari_sait')], ['plus de tension (+3, l’ironie)', ef(r, 'nepasrepondre', 'tension')[0].n === 3]] },
    { n: 'C · Théo, la honte : la question est ajoutée, l’attachement se gagne (ses 3 conditions)',
      run: () => run1(C.VOITURE, C.D.voiture),
      expect: ({ r, W }) => [['pas d’Il en sait trop : Théo ne sait rien de bizarre sur Sam', !r.uses.ensaittrop],
        ['la question vient d’une question banale de la sorte « lien » (tu) : « T’as quelqu’un, en ce moment ? »', r.steps[1].bloc === 'questionSur' && r.steps[1].line === 'T’as quelqu’un, en ce moment ?'],
        ['il commence, s’arrête (motif de fuir : besoin → n1)', blocs(r).endsWith('silence sortieCoupe sortieCoupe sortieCoupe') && r.steps[3].line === 'C’est…'],
        ['attachement ✓ : honte · le public sait · l’effort se voit', ef(r, 'nepasrepondre', 'attachement')[0].ok && ef(r, 'nepasrepondre', 'attachement')[0].conds.every((c) => c[0])],
        ['⏳ « Théo va-t-il le lui dire ? »', W.boucles.some((b) => b.kind === 'issue' && b.q === 'Théo va-t-il le lui dire ?')], ['pas de menace', !ef(r, 'nepasrepondre', 'menace').length]] },
    { n: 'D · Ray : une autre sorte d’info (un passé) → le pont est l’écho, l’info expose',
      run: () => run1(C.TAVERNE, C.D.taverne),
      expect: ({ r, W }) => [['le déclencheur est la phrase vague de Justin', r.steps[4].bloc === 'replique'], ['« Dix ans. » (l’écho, sur le temps)', r.steps[5].line === 'Dix ans.' && r.est.pont.kind === 'echo'],
        ['maladresse : il se rend compte (un silence de plus)', r.steps[6].how === 'il se rend compte'], ['Q remarque par la sorte « passé » : « Comment vous savez ça ? »', r.steps[8].line === 'Comment vous savez ça ?'],
        ['exposition ✓ (le public ne savait pas)', ef(r, 'ensaittrop', 'exposition')[0].ok], ['« Euh… » avant la sortie : Ray est anxieux (n5)', /^Euh… /.test(r.steps[10].line)],
        ['❓ « Qui est Ray, pour Justin ? »', W.boucles.some((b) => b.kind === 'secret' && b.q === 'Qui est Ray, pour Justin ?')]] },
    { n: 'D bis · l’écho refuse une phrase qui ne touche à rien de ce qu’il sait',
      run: () => run1(C.TAVERNE, { ...C.D.taverne, replique: { t: 'Il fait froid, ce soir.', touche: [] } }),
      expect: ({ r }) => [['Il en sait trop refusé (pas de pont)', !r.ok || !r.uses.ensaittrop], ['la raison est dite', r.journal.some((j) => !j.ok && /pas de pont/.test(j.t))]] },
    { n: 'X · « Vous jouez bien, pour un pharmacien » : refus, et Ne pas répondre tombe avec',
      run: () => run1(C.PARC, { ...C.D.parc, comportement: 'gagne' }),
      expect: ({ r }) => [['refus', !r.ok], ['Il en sait trop : pas de pont, avec ce qui marcherait', r.journal.some((j) => j.tech === 'ensaittrop' && !j.ok && /essayer/.test(j.t))],
        ['Ne pas répondre : plus de question (elle venait d’Il en sait trop)', r.journal.some((j) => j.tech === 'nepasrepondre' && !j.ok && /aucune question/.test(j.t))]] },
    { n: 'Le moteur choisit le comportement quand la demande le laisse (auto) : le contraste d’abord',
      run: () => run1(C.PARC, { ...C.D.parc, comportement: 'auto' }),
      expect: ({ r }) => [['il prend « il attaque »', r.est && r.est.comportement === 'attaque'], ['et le dit dans le journal', r.journal.some((j) => /choisi par le moteur/.test(j.t))]] },
    { n: 'E · Le monde ne dit pas comment il sait : le moteur écrit la source (D), avec ce qu’elle trahirait',
      run: () => run1(C.PARC_SANS, C.D.parc),
      expect: ({ r, W }) => [['un événement écrit, provenance D', r.ecrit.length === 1 && W.evt(r.ecrit[0]).by === 'D'], ['le moins engageant qui va avec son motif', W.evt(r.ecrit[0]).fait === 'a cherché son nom (internet, l’annuaire)'],
        ['il trahit ce que P cache sur Q', W.evt(r.ecrit[0]).revele.join() === 'i_mari_sait'], ['🔎 ouverte sur cet événement', W.boucles.some((b) => b.kind === 'source' && b.evt === r.ecrit[0])]] },
    { n: 'Deux scènes de suite, puis la fermeture : l’historique empêche de spammer, la boucle se ferme par ce qui existe',
      run: () => { const W = S.monde(C.PARC); S.scene(W, C.D.parc); const tout = S.scene(W, { ...C.D.parc, id: 'sc2b' });
        const b = W.boucles.find((x) => x.kind === 'source'); const f = S.fermer(W, b.id, C.D.revele); const apres = S.scene(W, { ...C.D.parc, id: 'sc4', comportement: 'auto' }); return { W, tout, f, apres, b }; },
      expect: ({ W, tout, f, apres, b }) => [['la scène d’après : refusée (h1, la même personne, deux scènes de suite)', !tout.ok && /h1/.test(tout.refus)],
        ['🔎 fermée en sc3 par une trace (la voiture grise), les autres fermetures dites', f.ok && f.par.f === 'trace' && b.fermee.scene === 'sc3' && f.opts.some((o) => o.f === 'aveu' && !o.ok)],
        ['le public a maintenant vu l’événement', W.evt('e_suivi').public === 'sc3'],
        ['plus tard : h2 (Q sait), h3 (Ne pas répondre deux fois)', !apres.ok && /h2/.test(apres.refus) && /h3/.test(apres.refus)],
        ['en auto, le moteur évite déjà la réputation qui a servi (h4) : il prend « Vous ne laissez rien passer »', apres.journal.some((j) => /choisi par le moteur : « Vous ne laissez rien passer »/.test(j.t))],
        ['l’historique a 3 entrées : 2 techniques, 1 fermeture', W.hist.length === 3 && W.hist[2].tech === 'fermeture' && W.hist[2].slots.par === 'trace']] },
    { n: 'Sans motif de fuir, Ne pas répondre ne se fait pas (il mentirait sans accroc)',
      run: () => { const m = JSON.parse(JSON.stringify(C.VOITURE)); m.persos[0].motifs = m.persos[0].motifs.filter((x) => x.m !== 'besoin'); return run1(m, C.D.voiture); },
      expect: ({ r }) => [['refus', !r.ok], ['la raison : aucun motif de fuir', r.journal.some((j) => /laisser fuir/.test(j.t))]] },
  ];

  function run() { return TESTS.map((t) => { const r = t.run(); const ex = t.expect(r); return { ...t, r, ex, ok: ex.every(([, v]) => v) }; }); }
  const api = { TESTS, run };
  if (node) {
    module.exports = api;
    if (require.main === module) {
      const res = run(); let bad = 0;
      for (const t of res) { console.log(`${t.ok ? '✓' : '✗'} ${t.n}`); for (const [l, v] of t.ex) { if (!v) bad++; if (!v || process.argv.includes('-v')) console.log(`   ${v ? '·' : '✗'} ${l}`); } }
      console.log(`\n${res.filter((t) => t.ok).length}/${res.length} tests, ${bad} attente(s) ratée(s)`); process.exitCode = bad ? 1 : 0;
    }
  } else root.SOUSTEXTE_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

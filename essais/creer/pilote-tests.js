// ---- 🎬 Les tests du pilote (06/12). node essais/creer/pilote-tests.js
// Ils testent le chemin sans appeler Claude : la lecture souple des réponses, la conversion en blocs, le jeu par le noyau.
// L'exemple (pilote-exemple.js) a été écrit par Claude dans le chat, à la forme exacte de ce que Haiku doit rendre.
(function (root) {
  const N = root.NOYAU || require('../../noyau.js'), P = root.PILOTE || require('./pilote.js'), E = root.PILOTE_EXEMPLE || require('./pilote-exemple.js');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const T = [], t = (n, f) => T.push({ n, f });
  const rec = () => { const r = P.normaliser(clone(E.r1)); r.scenes = P.scenesDe(clone(E.r2), r); return r; };
  const joue = (r) => { const H = P.histoire(r); return N.jouer(H.monde, H.scenes); };

  t('L’exemple : les 2 scènes se jouent, tous les blocs tiennent', () => joue(rec()).scenes.every((sc) => sc.steps.every((s) => s.ok)));
  t('L’exemple : les objectifs des 2 scènes sont atteints', () => joue(rec()).scenes.every((sc) => sc.objectifs.length && sc.objectifs.every((o) => o.ok)));
  t('L’exemple : scène 2 = Il en sait trop + Ne pas répondre ; la réplique vient du pont (avocat, ruse : « Ça se voit »)', () => { const sc = joue(rec()).scenes[1];
    const k = sc.techs.filter((x) => !x.piste && x.ok).map((x) => x.tech).join('+'), L = sc.steps.flatMap((s) => s.jeu.map((j) => j.t)).filter(Boolean);
    return k === 'ensaittrop+nepasrepondre' && L.includes('Vous bluffez bien. Ça se voit, que vous êtes avocat.'); });
  t('L’exemple : à voix basse, Marc n’entend pas (R9) ; il ne sait toujours rien', () => { const r = joue(rec()), sc = r.scenes[1];
    return sc.steps.some((s) => s.effets.some((e) => e.r === 'R9' && /n’entend pas/.test(e.t))) && !sc.S.sait.marc.includes('i_avocat'); });
  t('Le monde de Claude s’ajoute au catalogue (la plonge, la cuisine) sans le remplacer', () => { const W = N.monde(rec().seed); return !!W.act('plonge') && !!W.act('cartes') && W.lieu('cuisine').activites[0] === 'plonge'; });
  t('Les répliques « dit » deviennent des phrases du monde, avec ce qu’elles touchent ; marquées IA', () => { const r = rec(), R = r.seed.repliques, k = Object.keys(R);
    return k.length >= 8 && R[k[0]].t === 'Trente ans, ce soir.' && R[k[0]].touche[0] === 'temps' && R[k[0]].by === 'IA'; });
  t('Lecture souple : du texte autour, des virgules en trop', () => { const j = P.lireJSON('Voici :\n```json\n{"a": [1, 2,], "b": {"c": 3,},}\n```'); return j.a.length === 2 && j.b.c === 3; });
  t('Ce qui ne tient pas est laissé (pas renvoyé) : bloc inconnu, personne inconnue, sorte inconnue, émotion inconnue', () => {
    const j1 = clone(E.r1); j1.infos.push({ id: 'i_x', sur: 'personne', sorte: 'identite', v: '?' }, { id: 'i_y', sur: 'marc', sorte: 'rumeur', v: '?' }); j1.persos[0].humeur = 'mélancolique';
    const r = P.normaliser(j1), j2 = clone(E.r2); j2.scenes[0].blocs.push({ b: 'danse', s: { qui: 'marc' } });
    const sc = P.scenesDe(j2, r);
    return !r.seed.infos.some((i) => i.id === 'i_x' || i.id === 'i_y') && r.seed.persos[0].humeur === 'détendu' && !sc[0].blocs.some((b) => b.b === 'danse'); });
  t('Un bloc qui ne tient pas est refusé par le noyau avec sa raison (une vue, pas un renvoi à l’IA)', () => { const r = rec(); r.scenes[1].blocs.splice(6, 1);   // on enlève « Yanis bluffe »
    const s = joue(r).scenes[1].steps.find((x) => x.b === 'laisseVoir'); return !s.ok && s.fails.some((f) => f.c === 'pont' && /rien juste avant/.test(f.why)); });
  t('Un métier sans réputation connue : l’info d’identité devient un passé (elle ne pourra pas sortir par la réputation)', () => { const j1 = clone(E.r1); j1.infos[0].role = 'astronaute';
    return P.normaliser(j1).seed.infos[0].sorte === 'passe'; });
  t('Les poses : 6 par personne pour la planche, la base et « il parle » d’abord, les visages des scènes ensuite', () => { const r = rec(), n = P.posesDe(r, joue(r));
    return Object.values(n).every((x) => x.planche.length === 6 && x.planche[0] === '' && x.planche[1] === 'talk') && n.yanis.utilisees.includes('scared') && n.yanis.planche.includes('scared'); });
  t('Les prompts : le catalogue et les règles du lien fort sont dedans ; Haiku ; le format de la planche (vert, 3 × 2)', () => { const r = rec(), p1 = P.prompt1('une idée'), p2 = P.prompt2(r);
    return /pharmacien : .*★★/.test(p1) && /D’ABORD/.test(p1) && /laisseVoir/.test(p2) && /Ne pas répondre/.test(p2) && P.MODEL === 'claude-haiku-5-5'
      && /#00FF00/.test(P.promptPlanche(r.seed.persos[0], ['', 'talk', 'think', 'cold', 'down', 'smirk'])) && /3 columns × 2 rows/.test(P.promptPlanche(r.seed.persos[0], ['', 'talk', 'think', 'cold', 'down', 'smirk'])); });

  const run = () => T.map(({ n, f }) => { try { return { n, ok: !!f() }; } catch (e) { return { n, ok: false, err: String(e && e.stack || e) }; } });
  const api = { run, T };
  if (typeof module !== 'undefined' && module.exports && require.main === module) { const R = run(); R.forEach((r) => console.log(`${r.ok ? '✓' : '✗'} ${r.n}${r.err ? '\n   ' + r.err : ''}`)); console.log(`${R.filter((r) => r.ok).length}/${R.length}`); process.exitCode = R.every((r) => r.ok) ? 0 : 1; }
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

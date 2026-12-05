// ---- 🧩 Blocs de scène · les tests (05/12). La preuve que le SYSTÈME sait Agenda, sans ce chat : chaque test est une demande
// (un autre contexte : humeur, secret, lieu, personnes, ce que le public sait), ce que le constructeur en fait, et ce qu'on
// attend. Tourne dans node (node essais/creer/blocs-tests.js) et dans la page (Écrire › 🧩 Blocs de scène › Tests) ----
(function (root) {
  const B = typeof module !== 'undefined' && module.exports ? require('../../blocs.js') : root.BLOCS;

  // les personnes des tests : des demandes de test, pas l'histoire (les faits qu'elles écrivent restent dans une copie du monde)
  const RAY = { id: 'h_ray', n: 'Ray', humeur: 'anxieux' }, JUSTIN = { id: 'justin', n: 'Justin' }, MEL = { id: 'melissa', n: 'Melissa', humeur: 'calme' }, JAMES = { id: 'james', n: 'James' };
  const SECRET_RAY = { veut: 'retrouver l’homme qui a témoigné contre son frère', surQ: 'Justin a témoigné contre son frère, il y a dix ans' };
  const FIL = { id: 'f-temoin', kind: 'q', q: 'Que veut Ray ?', move: 'open', paie: 'ép. 2 : Ray dit le nom de son frère' };
  const base = { id: 'ray-temoin', titre: 'Le témoin', lieu: 'taverne', P: RAY, Q: JUSTIN, cible: 'Q', secret: SECRET_RAY, fil: FIL, public: 'ne sait pas', fin: 'part',
    contraintes: [{ k: 'ignore', t: 'Justin ne sait pas ce que Ray veut' }] };
  const melissa = { id: 'mel-lettre', titre: 'La lettre', lieu: 'taverne', P: MEL, Q: JAMES, cible: 'Q',
    secret: { veut: 'récupérer la lettre que James garde', surQ: 'James a menti sur la nuit du 12' },
    fil: { id: 'f-lettre', kind: 'q', q: 'Que veut Melissa à James ?', move: 'open', paie: 'ép. 3 : la lettre' }, public: 'ne sait pas', fin: 'part' };

  // ce qui se lit dans le résultat
  const acts = (r) => r.steps.map((x) => x.a).join(' ');
  const has = (r, k) => r.steps.some((x) => x.tech === k);
  const good = (r) => [['toutes les actions sont possibles', r.check.possible], ['le prétexte avant les signes', r.check.pretexteAvant], ['2 à 4 signes', r.check.nombre],
    ['jamais deux signes de suite', r.check.ecartes], ['le but est atteint par une action', r.check.but], ['les contraintes tiennent', r.check.contraintes]];

  const TESTS = [
    { id: 'base', n: 'Base : Ray, anxieux → Justin, la taverne', d: 'Ce qu’on a vu dans la v4, fait par le système. Ray sait une vérité sur Justin ; la taverne offre les dés (à tours).',
      run: (W) => B.build(base, W),
      expect: (r) => [...good(r), ['entre par la porte (rien dans le monde : déduit « ailleurs »)', r.via === 'porte' && r.wrote.some((f) => f.k === 'habite' && f.src === 'D')],
        ['4 signes (anxieux, et tout est possible)', r.signs.length === 4], ['Sous-texte après le retard (le contraste)', r.steps.findIndex((x) => x.tech === 'soustexte') > r.steps.findIndex((x) => x.tech === 'retard')],
        ['Inattention en dernier', r.steps.filter((x) => x.tech).pop().tech === 'inattention'], ['il part par la porte, sans avoir joué', r.steps[r.steps.length - 1].a === 'part' && /sans avoir joué/.test(r.steps[r.steps.length - 1].what)]] },
    { id: 'calme', n: 'Humeur : Melissa, calme → James', d: 'Autres personnes, autre humeur. Le monde sait que Melissa loue une chambre en haut (Justin, 05/12).',
      run: (W) => B.build(melissa, W),
      expect: (r) => [...good(r), ['arrive par l’escalier (lu dans le monde, fait de Justin)', r.via === 'escalier' && r.read.some((f) => f.s === 'melissa' && f.src === 'J')],
        ['pas de Retard : calme, elle ne se trahit pas en hésitant', !has(r, 'retard')], ['ses signes : regard, sous-texte, inattention', ['regard', 'soustexte', 'inattention'].every((k) => has(r, k))],
        ['repart par l’escalier (vers sa chambre)', r.steps[r.steps.length - 1].via === 'escalier'], ['rien n’est écrit sur Melissa (déjà connu)', !r.wrote.some((f) => f.s === 'melissa')]] },
    { id: 'sait', n: 'Le public sait', d: 'Une scène plus tôt a montré ce que Ray veut. Le fil approche (⏳). Mêmes actions, autre effet : l’ironie.',
      run: (W) => B.build({ ...base, public: 'sait', fil: { ...FIL, move: 'approach' } }, W),
      expect: (r, W) => { const b = B.build(base, B.world()); return [...good(r), ['mêmes actions que la base', acts(r) === acts(b)], ['ce que lit le public change', r.steps.some((x, i) => x.aud && x.aud !== b.steps[i].aud)],
        ['effet : tension (ironie)', r.eng.join() === 'tension (ironie)']]; } },
    { id: 'remarque', n: 'Justin remarque', d: 'Après deux signes, Justin demande s’ils se connaissent. Les signes s’arrêtent ; Ray esquive.',
      run: (W) => B.build({ ...base, remarque: true }, W),
      expect: (r) => [['toutes les actions sont possibles', r.check.possible], ['le prétexte avant les signes', r.check.pretexteAvant], ['exactement 2 signes, puis ■', r.signs.length === 2 && r.steps.some((x) => x.hit && x.hit.agenda && x.hit.agenda[0] === '■')],
        ['Esquive : il répond à côté, puis il joue (il refait semblant)', r.steps.filter((x) => x.tech === 'esquive').length === 2], ['le monde garde que Justin soupçonne', r.wrote.some((f) => f.s === 'justin' && f.k === 'soupçonne')],
        ['la contrainte tient (il soupçonne, il ne sait pas)', r.check.contraintes]] },
    { id: 'chose', n: 'La cible est une chose : Ray → l’escalier', d: 'Ray veut quelqu’un qui dort en haut. Pas de personne visée : le prétexte vient du comptoir (boire).',
      run: (W) => B.build({ ...base, id: 'ray-escalier', cible: 'l’escalier', secret: { veut: 'monter voir quelqu’un qui loge en haut' }, contraintes: [] }, W),
      expect: (r) => [...good(r), ['prétexte : boire, au comptoir', r.pre === 'boire' && r.spot === 'comptoir'], ['le regard va sur l’escalier', r.steps.some((x) => x.tech === 'regard' && x.to === 'l’escalier')],
        ['pas de Sous-texte (la cible est une chose)', !has(r, 'soustexte')], ['Inattention, forme chope : « sa chope reste pleine »', r.steps.some((x) => x.tech === 'inattention' && /chope/.test(x.what))]] },
    { id: 'chose-mel', n: 'Refus : Melissa → l’escalier', d: 'Même demande, avec Melissa. Elle loue une chambre en haut : regarder l’escalier est normal pour elle.',
      run: (W) => B.build({ ...melissa, cible: 'l’escalier' }, W),
      expect: (r) => [['refusé : la cible est ordinaire pour elle', !r.ok && r.refus.k === 'la cible est ordinaire'], ['à cause du fait de Justin', r.read.some((f) => f.s === 'melissa' && f.src === 'J')], ['propose autre chose', !!r.refus.instead]] },
    { id: 'quai', n: 'Lieu : le quai', d: 'Un autre lieu : la rue et la passerelle, un banc, attendre le bateau. Rien ne s’y fait à tours.',
      run: (W) => B.build({ ...base, id: 'ray-quai', lieu: 'quai' }, W),
      expect: (r) => [...good(r), ['entre par la rue', r.via === 'rue'], ['prétexte : l’heure du bateau', /bateau/.test(r.steps.find((x) => x.hit && x.hit.agenda && x.hit.agenda[1] === 'le prétexte').what)],
        ['pas d’Inattention (attendre ne laisse rien à ne pas faire)', !has(r, 'inattention')], ['pas de pièce jouable (le lecteur n’a pas ce décor)', B.toPiece(r, {}) === null]] },
    { id: 'subtil', n: 'Subtil : 2 signes', d: 'On veut juste semer (🌱). Deux signes, les plus faibles, écartés ; il répond vrai le reste du temps.',
      run: (W) => B.build({ ...base, P: { ...RAY, humeur: '' }, signes: 'subtil', fil: { ...FIL, kind: 'seed', move: 'seed' } }, W),
      expect: (r) => [...good(r), ['2 signes', r.signs.length === 2], ['les plus faibles : regard, inattention', has(r, 'regard') && has(r, 'inattention') && !has(r, 'soustexte')],
        ['au moins 3 actions entre les deux', r.signs[1] - r.signs[0] >= 4], ['il répond vrai', r.steps.some((x) => x.a === 'repond' && x.what === 'vrai')]] },
    { id: 'ensaittrop', n: 'Il en sait trop (demandé)', d: 'On demande le signe le plus fort. Il vient en dernier, et Justin l’entend forcément.',
      run: (W) => B.build({ ...base, avec: ['ensaittrop'] }, W),
      expect: (r) => [...good(r), ['Dit en dernier signe', r.steps[r.signs[r.signs.length - 1] - 1].a === 'dit'], ['Justin l’a entendu : il soupçonne (écrit)', r.wrote.some((f) => f.s === 'justin' && f.k === 'soupçonne')],
        ['toujours 4 au plus', r.signs.length <= 4]] },
    { id: 'refus', n: 'Refus : pas le bon outil', d: 'Trois demandes où Agenda n’est pas la bonne technique : le système dit pourquoi, et quoi faire.',
      run: (W) => ({ noPay: B.build({ ...base, fil: { ...FIL, paie: '' } }, W), noSecret: B.build({ ...base, secret: {} }, W), reveal: B.build({ ...base, fil: { ...FIL, move: 'answer' } }, W), want: B.build({ ...base, fil: { ...FIL, kind: 'line', move: 'want' } }, W) }),
      expect: (r) => [['pas de paiement → refusé', !r.noPay.ok && r.noPay.refus.k === 'pas de paiement'], ['rien de caché → refusé', !r.noSecret.ok && r.noSecret.refus.k === 'rien de caché'],
        ['la scène de la révélation → refusé (c’est le paiement)', !r.reveal.ok && r.reveal.refus.k === 'c’est la révélation'], ['le fil veut qu’on voie → refusé', !r.want.ok], ['chaque refus dit quoi faire', [r.noPay, r.noSecret, r.reveal, r.want].every((x) => !!x.refus.instead)]] },
    { id: 'suite', n: 'D’une scène à l’autre : le monde garde', d: 'Quatre scènes dans le même monde : la base, puis le rappel, puis une demande qui fait descendre Ray l’escalier sans raison, puis avec une raison.',
      run: (W) => { const a = B.build(base, W), b = B.build({ ...base, id: 'ray-rappel', fil: { ...FIL, move: 'remind' } }, W), c = B.build({ ...base, id: 'ray-3', vient: 'étage' }, W), d = B.build({ ...base, id: 'ray-4', vient: 'étage', raison: 'il a pris une chambre pour la nuit' }, W); return { a, b, c, d, W }; },
      expect: (r) => [['scène 1 : Ray « ailleurs » est déduit et écrit', r.a.wrote.some((f) => f.s === 'h_ray' && f.src === 'D')],
        ['rappel : un seul signe, un de ceux plantés (lu dans le monde)', r.b.signs.length === 1 && r.b.read.some((f) => f.k === 'planté') && r.b.planted.length <= 1],
        ['scène 3 : sans raison, on garde le monde → la porte', r.c.via === 'porte' && r.c.read.some((f) => f.s === 'h_ray' && f.src === 'D')],
        ['scène 4 : avec une raison, le fait change (R) → l’escalier', r.d.via === 'escalier' && r.d.wrote.some((f) => f.s === 'h_ray' && f.src === 'R')],
        ['l’ancien fait reste, marqué remplacé', r.W.list.some((f) => f.s === 'h_ray' && f.v === 'ailleurs' && f.old)]] },
    { id: 'intention', n: 'Une technique, plusieurs intentions', d: 'Inattention et Sous-texte ne sont pas à Agenda : leurs réglages changent avec l’intention.',
      run: () => ({ ia: B.useTech('inattention', 'agenda'), ic: B.useTech('inattention', 'chagrin'), sa: B.useTech('soustexte', 'agenda'), sc: B.useTech('soustexte', 'chagrin'), rm: B.useTech('retard', 'menace') }),
      expect: (r) => [['Inattention dans un agenda : vise la cible', /cible/.test(r.ia.aim)], ['Inattention dans un chagrin : vise le vide, une chose qui rappelle', /vide|rappelle/.test(r.ic.aim) && r.ic.aud !== r.ia.aud],
        ['Sous-texte dans un chagrin : parle du disparu', /disparu/.test(r.sc.aim)], ['Retard ne sert pas la menace (pas de réglage)', r.rm === null]] },
    { id: 'but', n: 'À partir de quel but ?', d: 'Le système choisit à partir du mouvement du fil (fils.js), pas d’une scène donnée.',
      run: () => [['open', 'ne sait pas'], ['seed', 'ne sait pas'], ['glimpse', 'ne sait pas'], ['approach', 'sait'], ['remind', 'ne sait pas'], ['answer', 'ne sait pas'], ['want', 'ne sait pas'], ['approach', 'ne sait pas']]
        .map(([m, p]) => [m, p, B.choose({ secret: SECRET_RAY, public: p, fil: { ...FIL, move: m } })]),
      expect: (r) => r.map(([m, p, c]) => [`${m} (le public ${p}) → ${c.ok ? (c.phase === 'rappel' ? 'Agenda, rappel' : 'Agenda') : 'non : ' + c.k}`, (['open', 'seed', 'glimpse'].includes(m) && p === 'ne sait pas') || (m === 'approach' && p === 'sait') || m === 'remind' ? c.ok : !c.ok]) },
  ];

  function run() {
    return TESTS.map((t) => { const W = B.world(); const r = t.run(W); const ex = t.expect(r, W); return { ...t, r, ex, ok: ex.every(([, v]) => v) }; });
  }
  const api = { TESTS, run, base, melissa };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    if (require.main === module) {
      const res = run(); let bad = 0;
      for (const t of res) { console.log(`${t.ok ? '✓' : '✗'} ${t.n}`); for (const [l, v] of t.ex) { if (!v) bad++; console.log(`   ${v ? '·' : '✗'} ${l}`); } }
      console.log(`\n${res.filter((t) => t.ok).length}/${res.length} tests, ${bad} attente(s) ratée(s)`); process.exitCode = bad ? 1 : 0;
    }
  } else root.BLOCS_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

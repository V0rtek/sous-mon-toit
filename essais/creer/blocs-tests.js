// ---- 🧩 Blocs de scène · les tests (05/12, v5). Ce qu'ils prouvent : que le moteur fait ce qui est écrit dans blocs.js, dans
// d'autres contextes (personnalité, lien, lieu, secret, ce que sait le public), et que le lecteur de chaîne (analyse) voit
// ce que le constructeur visait. Ce qu'ils NE prouvent PAS : que ce qui est écrit est juste (les réglages C sont des
// lectures à valider par Justin : voir TECHNIQUES-AUDIT.md). Tourne dans node (node essais/creer/blocs-tests.js) et dans
// la page (Écrire › 🧩 Blocs de scène) ----
(function (root) {
  const B = typeof module !== 'undefined' && module.exports ? require('../../blocs.js') : root.BLOCS;

  // les personnes des tests : des demandes de test, pas l'histoire (les faits qu'elles écrivent restent dans une copie du monde)
  const RAY = { id: 'h_ray', n: 'Ray', perso: 'anxieux' }, JUSTIN = { id: 'justin', n: 'Justin' }, MEL = { id: 'melissa', n: 'Melissa', perso: 'calme' }, JAMES = { id: 'james', n: 'James' };
  const SECRET_RAY = { veut: 'retrouver l’homme qui a témoigné contre son frère', surQ: 'Justin a témoigné contre son frère, il y a dix ans', kind: 'vengeance' };
  const FIL = { id: 'f-temoin', kind: 'q', q: 'Que veut Ray ?', move: 'open', paie: 'ép. 2 : Ray dit le nom de son frère' };
  const base = { id: 'ray-temoin', titre: 'Le témoin', lieu: 'taverne', P: RAY, Q: JUSTIN, cible: 'Q', secret: SECRET_RAY, fil: FIL, public: 'ne sait pas', fin: 'part',
    contraintes: [{ k: 'ignore', t: 'Justin ne sait pas ce que Ray veut' }] };
  const melissa = { id: 'mel-lettre', titre: 'La lettre', lieu: 'taverne', P: MEL, Q: JAMES, cible: 'Q',
    secret: { veut: 'récupérer la lettre que James garde', surQ: 'James a menti sur la nuit du 12' },
    fil: { id: 'f-lettre', kind: 'q', q: 'Que veut Melissa à James ?', move: 'open', paie: 'ép. 3 : la lettre' }, public: 'ne sait pas', fin: 'part' };
  // Stranger's Pawn, retourné dans notre monde : le mari sait que Justin voit sa femme (Justin, 05/12 : « le gars arrogant voit
  // une fille, c'est la femme de l'autre (marié) »). Ici P = le mari, qui sait
  const mari = { id: 'sp-mari', titre: 'Le mari', lieu: 'taverne', P: { id: 'h_ray', n: 'Le mari', perso: 'confiant' }, Q: JUSTIN, cible: 'Q',
    secret: { veut: 'confronter Justin', surQ: 'Justin voit sa femme en cachette', kind: 'trahison' },
    fil: { id: 'f-mari', kind: 'q', q: 'Que veut cet homme ?', move: 'open', paie: 'ép. 2 : « Sophia est ma femme »' }, public: 'ne sait pas', fin: 'part' };

  const acts = (r) => r.steps.map((x) => x.a).join(' ');
  const has = (r, k) => r.steps.some((x) => x.tech === k);
  const step = (r, k) => r.steps.find((x) => x.tech === k);
  const good = (r) => [['toutes les actions sont possibles', r.check.possible], ['le prétexte avant les signes', r.check.pretexteAvant], ['2 à 4 signes', r.check.nombre],
    ['jamais deux signes de suite', r.check.ecartes], ['le but est atteint par une action', r.check.but], ['le moteur et le lecteur sont d’accord', r.check.coherent], ['les contraintes tiennent', r.check.contraintes]];

  const TESTS = [
    // ---- ce qui marchait déjà (v4), refait par la v5
    { id: 'base', n: 'Base : Ray, anxieux → Justin, la taverne', d: 'Ray sait une vérité sur Justin ; la taverne offre les dés (à tours).',
      run: (W) => B.build(base, W),
      expect: (r) => [...good(r), ['entre par la porte (rien dans le monde : déduit « ailleurs »)', r.via === 'porte' && r.wrote.some((f) => f.k === 'habite' && f.src === 'D')],
        ['4 signes (anxieux, et tout est possible)', r.signs.length === 4], ['Sous-texte après le retard (le contraste)', r.steps.indexOf(step(r, 'soustexte')) > r.steps.indexOf(step(r, 'retard'))],
        ['le Retard répond vrai, tard (comme le film)', step(r, 'retard').ton === 'vrai'],
        ['Inattention en dernier', r.steps.filter((x) => x.tech).pop().tech === 'inattention'], ['il part, sans avoir joué', r.steps[r.steps.length - 1].a === 'part' && /sans avoir joué/.test(r.steps[r.steps.length - 1].what)]] },
    { id: 'calme', n: 'Melissa, calme → James', d: 'Le monde sait que Melissa loue une chambre en haut (Justin, 05/12).',
      run: (W) => B.build(melissa, W),
      expect: (r) => [...good(r), ['arrive par l’escalier (le fait de Justin)', r.via === 'escalier' && r.read.some((f) => f.s === 'melissa' && f.src === 'J')],
        ['pas de Retard (calme)', !has(r, 'retard')], ['regard, sous-texte, inattention', ['regard', 'soustexte', 'inattention'].every((k) => has(r, k))],
        ['repart par l’escalier', r.steps[r.steps.length - 1].via === 'escalier'], ['rien n’est écrit sur Melissa (déjà connu)', !r.wrote.some((f) => f.s === 'melissa')]] },
    { id: 'sait', n: 'Le public sait', d: 'Le fil approche (⏳). Mêmes actions, autre effet : l’ironie.',
      run: (W) => B.build({ ...base, public: 'sait', fil: { ...FIL, move: 'approach' } }, W),
      expect: (r) => { const b = B.build(base, B.world()); return [...good(r), ['mêmes actions que la base', acts(r) === acts(b)], ['ce que lit le public change', r.steps.some((x, i) => x.aud && x.aud !== b.steps[i].aud)],
        ['effet : tension (ironie)', r.eng.join() === 'tension (ironie)']]; } },
    { id: 'chose', n: 'La cible est une chose : Ray → l’escalier', d: 'Pas de personne visée : le prétexte vient du comptoir (boire).',
      run: (W) => B.build({ ...base, id: 'ray-escalier', cible: 'l’escalier', secret: { veut: 'monter voir quelqu’un qui loge en haut' }, contraintes: [] }, W),
      expect: (r) => [...good(r), ['prétexte : boire, au comptoir', r.pre === 'boire' && r.spot === 'comptoir'], ['le regard va sur l’escalier', r.steps.some((x) => x.tech === 'regard' && x.to === 'l’escalier')],
        ['pas de Sous-texte (la cible est une chose)', !has(r, 'soustexte')], ['Inattention : la chope offerte reste pleine', step(r, 'inattention') && step(r, 'inattention').form === 'trace']] },
    { id: 'chose-mel', n: 'Refus : Melissa → l’escalier', d: 'Elle loue une chambre en haut : regarder l’escalier est normal pour elle.',
      run: (W) => B.build({ ...melissa, cible: 'l’escalier' }, W),
      expect: (r) => [['refusé : la cible est ordinaire pour elle', !r.ok && r.refus.k === 'la cible est ordinaire'], ['à cause du fait de Justin', r.read.some((f) => f.s === 'melissa' && f.src === 'J')], ['propose autre chose', !!r.refus.instead]] },
    { id: 'quai', n: 'Le quai', d: 'Un banc, attendre le bateau. Rien à suivre.',
      run: (W) => B.build({ ...base, id: 'ray-quai', lieu: 'quai' }, W),
      expect: (r) => [...good(r), ['entre par la rue', r.via === 'rue'], ['prétexte : l’heure du bateau', /bateau/.test(r.steps.find((x) => x.hit.agenda && x.hit.agenda[1] === 'le prétexte').what)],
        ['pas d’Inattention (rien à ne pas faire)', !has(r, 'inattention')], ['pas de pièce (le lecteur n’a pas ce décor)', B.toPiece(r, {}) === null]] },
    { id: 'subtil', n: 'Subtil : 2 signes', d: 'On sème (🌱). Deux signes, les plus faibles, écartés.',
      run: (W) => B.build({ ...base, P: { ...RAY, perso: '' }, signes: 'subtil', fil: { ...FIL, kind: 'seed', move: 'seed' } }, W),
      expect: (r) => [...good(r), ['2 signes', r.signs.length === 2], ['regard, inattention', has(r, 'regard') && has(r, 'inattention') && !has(r, 'soustexte')],
        ['au moins 3 actions entre les deux', r.signs[1] - r.signs[0] >= 4], ['il répond vrai, sans retard', r.steps.some((x) => x.a === 'repond' && x.ton === 'vrai' && !x.tech)]] },
    { id: 'ensaittrop', n: 'Il en sait trop (demandé)', d: 'Le plus fort, en dernier ; Justin l’entend forcément.',
      run: (W) => B.build({ ...base, avec: ['ensaittrop'] }, W),
      expect: (r) => [...good(r), ['Dit en dernier signe', r.steps[r.signs[r.signs.length - 1] - 1].a === 'dit'], ['Justin soupçonne (écrit)', r.wrote.some((f) => f.s === 'justin' && f.k === 'soupçonne')],
        ['pas d’Esquive (personne n’a demandé)', !has(r, 'esquive')]] },
    { id: 'refus', n: 'Refus : pas le bon outil', d: 'Agenda n’est pas la technique : le système dit pourquoi, et quoi faire.',
      run: (W) => ({ noPay: B.build({ ...base, fil: { ...FIL, paie: '' } }, W), noSecret: B.build({ ...base, secret: {} }, W), want: B.build({ ...base, fil: { ...FIL, kind: 'line', move: 'want' } }, W), echo: B.build({ ...base, fil: { ...FIL, move: 'echo' } }, W) }),
      expect: (r) => [['pas de paiement → refusé', !r.noPay.ok && r.noPay.refus.k === 'pas de paiement'], ['rien de caché → refusé', !r.noSecret.ok && r.noSecret.refus.k === 'rien de caché'],
        ['le fil veut qu’on voie → refusé', !r.want.ok], ['echo → refusé (pas ce mouvement)', !r.echo.ok], ['chaque refus dit quoi faire', [r.noPay, r.noSecret, r.want, r.echo].every((x) => !!x.refus.instead)]] },
    { id: 'intention', n: 'Une technique, plusieurs intentions', d: 'Les réglages changent avec l’intention.',
      run: () => ({ ia: B.useTech('inattention', 'agenda'), ic: B.useTech('inattention', 'chagrin'), sc: B.useTech('soustexte', 'chagrin'), rm: B.useTech('retard', 'menace') }),
      expect: (r) => [['agenda : vise la cible', /cible/.test(r.ia.aim)], ['chagrin : le vide, une chose qui rappelle', /vide|rappelle/.test(r.ic.aim) && r.ic.aud !== r.ia.aud],
        ['Sous-texte dans un chagrin : le disparu', /disparu/.test(r.sc.aim)], ['Retard ne sert pas la menace', r.rm === null]] },
    { id: 'but', n: 'À partir de quel but ?', d: 'Le système choisit à partir du mouvement du fil (fils.js).',
      run: () => [['open', 'ne sait pas'], ['seed', 'ne sait pas'], ['glimpse', 'ne sait pas'], ['approach', 'sait'], ['remind', 'ne sait pas'], ['answer', 'ne sait pas'], ['pay', 'sait'], ['want', 'ne sait pas'], ['approach', 'ne sait pas'], ['echo', 'ne sait pas']]
        .map(([m, p]) => [m, p, B.choose({ secret: SECRET_RAY, public: p, fil: { ...FIL, move: m } })]),
      expect: (r) => r.map(([m, p, c]) => [`${m} (le public ${p}) → ${c.ok ? 'Agenda, ' + c.phase : 'non : ' + c.k}`,
        (['open', 'seed', 'glimpse'].includes(m) && p === 'ne sait pas') || (m === 'approach' && p === 'sait') || ['remind', 'answer', 'pay'].includes(m) ? c.ok : !c.ok]) },

    // ---- 05/12 : la personnalité
    { id: 'confiant', n: 'Confiant : pas de « euh »', d: 'Justin : « si plus confiant, pas de euh ». Ses signes sont dans ce qu’il fait.',
      run: (W) => B.build({ ...base, P: { ...RAY, perso: 'confiant' } }, W),
      expect: (r) => [...good(r), ['pas de Retard', !has(r, 'retard')], ['aucune précision « tard »', !r.steps.some((x) => (x.mods || []).some(([m]) => m === 'tard'))],
        ['le journal dit pourquoi (la phrase de Justin)', r.journal.some((j) => /pas de euh/.test(j.t))], ['Sous-texte en forme ironie (C : ma lecture)', step(r, 'soustexte').form === 'ironie']] },
    { id: 'chope', n: 'La chope offerte (Justin)', d: 'Justin : « si l’autre lui offre une chope, qu’ils font du small talk et que l’autre ne la boit pas ».',
      run: (W) => B.build({ ...base, activite: 'boire' }, W),
      expect: (r) => { const off = r.steps.findIndex((x) => x.a === 'demande' && x.quoi === 'offre'), ina = r.steps.indexOf(step(r, 'inattention'));
        return [...good(r), ['Justin (Q) lui offre une chope', off >= 0 && r.steps[off].who === 'Q'], ['Ray dit oui', r.steps[off + 1].a === 'repond' && r.steps[off + 1].ton === 'oui'],
          ['du small talk entre les deux', r.steps.slice(off + 2, ina).filter((x) => x.who === 'Q' && x.a === 'questionne').length >= 1],
          ['Inattention : sa chope reste pleine', step(r, 'inattention').form === 'trace'], ['l’offre est marquée ○ (ce qu’il faut avant)', r.steps[off].hit.inattention && r.steps[off].hit.inattention[0] === '○'],
          ['la pièce montre la chope (insert)', B.toPiece(r, {}).inserts.some((i) => i.id === 'chope')]]; } },

    // ---- 05/12 : « quel moyen pour que ça fonctionne autant dans une voiture que quand ils ne sont pas étrangers »
    { id: 'voiture', n: 'La voiture (une fiche de lieu, pas de code)', d: 'Il se fait déposer ; le prétexte appelle une réponse (« c’est où ? »).',
      run: (W) => B.build({ ...base, id: 'ray-voiture', lieu: 'voiture' }, W),
      expect: (r) => [...good(r), ['entre par la portière', r.via === 'portiere'], ['prétexte : Demande de le déposer', r.steps.some((x) => x.a === 'demande' && x.quoi === 'deposer' && x.hit.agenda)],
        ['Inattention : il ne répond pas à « c’est où ? » (C)', step(r, 'inattention') && step(r, 'inattention').form === 'consigne'], ['pas de pièce (pas de décor)', B.toPiece(r, {}) === null]] },
    { id: 'connaissances', n: 'Ils se connaissent', d: 'Pas besoin de demander : il dit pourquoi il est là et s’assoit. La question neutre change.',
      run: (W) => B.build({ ...base, lien: 'connaissances' }, W),
      expect: (r) => [...good(r), ['prétexte : Dit (il passait), pas de question', r.steps.find((x) => x.hit.agenda && x.hit.agenda[1] === 'le prétexte').a === 'dit'],
        ['il est dans la partie sans demander (son tour existe)', step(r, 'inattention') && step(r, 'inattention').form === 'tour'],
        ['la question neutre : ce qu’il devient', r.steps.some((x) => x.sujet === 'neutre' && /devient/.test(x.what))], ['rien n’est réécrit sur leur lien après', !r.wrote.some((f) => f.k === 'lien' && f.v === 'se sont vus')]] },
    { id: 'proches', n: 'Proches : le regard qu’il évite (C)', d: 'Entre proches, se regarder est normal : le signe est d’éviter ses yeux. Il en sait trop n’existe pas.',
      run: (W) => B.build({ ...base, lien: 'proches', avec: ['ensaittrop'] }, W),
      expect: (r) => [...good(r), ['le regard : « sans le regarder »', (step(r, 'regard').mods || []).some(([m]) => m === 'sans le regarder')],
        ['aucun « les yeux sur »', !r.steps.some((x) => x.who === 'P' && (x.mods || []).some(([m]) => /^les yeux sur/.test(m)))], ['pas d’Il en sait trop, même demandé', !has(r, 'ensaittrop')],
        ['la question neutre : comment il va, vraiment', r.steps.some((x) => x.sujet === 'neutre' && /vraiment/.test(x.what))]] },

    // ---- 05/12 : « et si ça dépendait du secret » (Stranger's Pawn : c'est la femme de l'autre)
    { id: 'trahison', n: 'Le secret : une trahison (Stranger’s Pawn)', d: 'Le sous-texte passe par l’absente : « I grow tired of it sometimes. » / « But my wife loves it here. »',
      run: (W) => B.build(mari, W),
      expect: (r) => [...good(r), ['Sous-texte par l’absente (tiers)', step(r, 'soustexte').form === 'tiers'], ['le prompt donne l’exemple du film', /my wife loves it here/.test(B.toPrompt(r))],
        ['confiant : pas de Retard', !has(r, 'retard')]] },

    // ---- Esquive : quand Q remarque (4 variantes proposées, C)
    { id: 'esquive', n: 'Q remarque → Esquive', d: 'Après deux signes, Justin demande s’ils se connaissent. Les signes s’arrêtent ; la variante dépend de la personnalité (C) ou de la demande.',
      run: (W) => Object.fromEntries(['anxieux', 'calme', 'timide', 'confiant'].map((p) => [p, B.build({ ...base, P: { ...RAY, perso: p }, remarque: true }, W.copy())]).concat([['demandee', B.build({ ...base, remarque: true, esquive: 'demi' }, W.copy())]])),
      expect: (r) => [['2 signes, puis ■, puis plus aucun signe', Object.values(r).every((x) => x.signs.length === 2 && x.steps.some((s) => s.hit.agenda && s.hit.agenda[0] === '■'))],
        ['anxieux → part', r.anxieux.esquive === 'part'], ['calme → une demi-vérité', r.calme.esquive === 'demi'], ['timide → retour au prétexte (il joue, cette fois)', r.timide.esquive === 'pretexte' && r.timide.steps.some((x) => x.tech === 'esquive' && x.op === 'joue')],
        ['confiant → il renvoie la question', r.confiant.esquive === 'renvoi'], ['demandée : la demi-vérité, même anxieux', r.demandee.esquive === 'demi'],
        ['le monde garde que Justin soupçonne', Object.values(r).every((x) => x.wrote.some((f) => f.s === 'justin' && f.k === 'soupçonne'))], ['la contrainte tient (il soupçonne, il ne sait pas)', Object.values(r).every((x) => x.check.contraintes)],
        ['moteur et lecteur d’accord', Object.values(r).every((x) => x.coherent)]] },

    // ---- d'une scène à l'autre : planter, rappeler, payer
    { id: 'suite', n: 'Planter → rappeler → payer', d: 'Le même monde : la base (la réplique plantée est gardée), le rappel, le paiement (3 variantes), puis Agenda refuse : le fil est fermé.',
      run: (W) => {
        const a = B.build(base, W); B.remember(a, { lines: { [a.steps.indexOf(step(a, 'soustexte')) + 1]: { bubbles: ['Un petit bled.', 'Tout le monde s’y connaît.'] } } }, W);
        const b = B.build({ ...base, id: 'ray-rappel', fil: { ...FIL, move: 'remind' } }, W);
        const pay = (v) => { const W2 = W.copy(); const r = B.build({ ...base, id: 'ray-paie', contraintes: [], fil: { ...FIL, move: 'answer' }, paie: { variante: v, fait: 'il parle du procès, sans savoir' } }, W2); return { r, again: B.build({ ...base, id: 'ray-5' }, W2) }; };
        return { a, b, cote: pay('cote'), dit: pay('dit'), acte: pay('acte'), W };
      },
      expect: (r) => [['scène 1 : les signes plantés sont écrits dans le monde', r.W.list.some((f) => f.k === 'planté' && f.scene === 'ray-temoin')],
        ['scène 1 : la réplique du sous-texte est gardée', r.W.get('f-temoin', 'réplique') && /petit bled/.test(r.W.get('f-temoin', 'réplique').v)],
        ['scène 1 : ils se sont vus (écrit)', r.W.list.some((f) => f.k === 'lien' && f.v === 'se sont vus' && f.scene === 'ray-temoin')],
        ['rappel : un seul signe, un de ceux plantés', r.b.signs.length === 1 && r.b.read.some((f) => f.k === 'planté')],
        ['rappel : ils se sont vus (lu)', r.b.read.some((f) => f.k === 'lien')],
        ['paie, de côté : Justin dit sans savoir → Ray se tait, le même regard → ça sort', ['relie', 'secret'].every((k) => r.cote.r.steps.some((x) => x.fait === k)) && r.cote.r.steps.some((x) => x.hit.agenda && x.hit.agenda[1] === 'il confirme sans un mot')],
        ['paie : la réplique plantée revient, mot pour mot', r.cote.r.steps.some((x) => x.echo && /petit bled/.test(x.what))],
        ['paie, il le dit : pas de détour', !r.dit.r.steps.some((x) => x.fait === 'relie') && r.dit.r.steps.some((x) => x.fait === 'secret')],
        ['paie, un geste : Touche avant la ligne', r.acte.r.steps.findIndex((x) => x.a === 'touche') < r.acte.r.steps.findIndex((x) => x.fait === 'secret')],
        ['paie : le monde écrit Justin sait, le fil fermé', r.cote.r.wrote.some((f) => f.k === 'sait') && r.cote.r.wrote.some((f) => f.k === 'fermé')],
        ['après : Agenda refuse (déjà payé)', !r.cote.again.ok && r.cote.again.refus.k === 'déjà payé']] },
    { id: 'monde', n: 'Le monde garde d’où il vient', d: 'Une demande qui fait descendre Ray l’escalier sans raison, puis avec une raison.',
      run: (W) => { B.build(base, W); const c = B.build({ ...base, id: 'ray-3', vient: 'étage' }, W), d = B.build({ ...base, id: 'ray-4', vient: 'étage', raison: 'il a pris une chambre pour la nuit' }, W); return { c, d, W }; },
      expect: (r) => [['sans raison, on garde le monde → la porte', r.c.via === 'porte'], ['avec une raison, le fait change (R) → l’escalier', r.d.via === 'escalier' && r.d.wrote.some((f) => f.s === 'h_ray' && f.src === 'R')],
        ['l’ancien fait reste, marqué remplacé', r.W.list.some((f) => f.s === 'h_ray' && f.v === 'ailleurs' && f.old)]] },

    // ---- le lecteur de chaîne : une chaîne faite à la main (comme dans l'éditeur)
    { id: 'main', n: 'Une chaîne faite à la main', d: 'Pas de constructeur : 10 blocs posés à la main. Le lecteur y trouve les techniques, et dit ce qui est impossible.',
      run: () => {
        const ctx = { lieu: 'taverne', cast: { P: RAY, Q: JUSTIN }, secret: SECRET_RAY, public: 'ne sait pas', fil: FIL, lien: 'étrangers', cible: 'Q', phase: 'plante', startQ: 'table' };
        const chain = [{ a: 'fait', who: 'Q', act: 'des', op: 'installe' }, { a: 'arrive', who: 'P', via: 'porte' }, { a: 'questionne', who: 'P', to: 'Q', sujet: 'pretexte' }, { a: 'repond', who: 'Q', ton: 'oui' },
          { a: 'rejoint', who: 'P', to: 'Q', mods: ['les yeux sur Q'] }, { a: 'questionne', who: 'Q', to: 'P', sujet: 'neutre' }, { a: 'repond', who: 'P', ton: 'surQ' }, { a: 'fait', who: 'Q', act: 'des', op: 'joue' }, { a: 'setait', who: 'P' }, { a: 'part', who: 'P' }];
        const bad = [{ a: 'repond', who: 'P', ton: 'oui' }, { a: 'fait', who: 'P', act: 'des', op: 'joue' }];
        return { ok: B.analyse(chain, ctx), bad: B.analyse(bad, ctx) };
      },
      expect: (r) => [['regard, sous-texte, inattention reconnus', ['regard', 'soustexte', 'inattention'].every((k) => r.ok.steps.some((x) => x.tech === k))], ['3 signes, après le prétexte', r.ok.signs.length === 3 && r.ok.check.pretexteAvant],
        ['le ○ : la question neutre avant le sous-texte', r.ok.steps[5].hit.soustexte && r.ok.steps[5].hit.soustexte[0] === '○'],
        ['impossible marqué, sans bloquer : « rien n’attend sa réponse », « pas là »', !!r.bad.steps[0].bad && !!r.bad.steps[1].bad && r.bad.steps.length === 2]] },
  ];

  function run() {
    return TESTS.map((t) => { const W = B.world(); const r = t.run(W); const ex = t.expect(r, W); return { ...t, r, ex, ok: ex.every(([, v]) => v) }; });
  }
  const api = { TESTS, run, base, melissa, mari };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    if (require.main === module) {
      const res = run(); let bad = 0;
      for (const t of res) { console.log(`${t.ok ? '✓' : '✗'} ${t.n}`); for (const [l, v] of t.ex) { if (!v) bad++; if (!v || process.argv.includes('-v')) console.log(`   ${v ? '·' : '✗'} ${l}`); } }
      console.log(`\n${res.filter((t) => t.ok).length}/${res.length} tests, ${bad} attente(s) ratée(s)`); process.exitCode = bad ? 1 : 0;
    }
  } else root.BLOCS_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

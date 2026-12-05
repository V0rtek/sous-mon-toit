// ---- 🧩 Blocs de scène · le moteur (05/12, v5). Lire BLOCS-PROTOCOLE.md avant d'y toucher.
// Le but : que le SYSTÈME (pas le chat) sache une technique : quand s'en servir (à partir de quel but), ce qu'il lui faut,
// comment la construire, et ce qu'elle donne dans d'autres contextes (humeur, lien, lieu, secret, ce que sait le public).
// Les couches, séparées :
//   MONDE       la source de vérité : des faits avec leur provenance. J = Justin l'a dit · R = la demande d'une scène l'a
//               apporté · D = le moteur l'a déduit (la valeur qui engage le moins) et l'a écrit, pour que la scène suivante
//               le garde. Rien n'est inventé sans être écrit.
//   LIEUX       les fiches de lieu : entrées, endroits, activités (et comment on les suit : à tours, une trace, une consigne)
//   LIENS       ce qu'ils sont l'un pour l'autre (étrangers, se sont vus, connaissances, proches) : ça change le prétexte, la
//               question neutre, ce que « en savoir trop » veut dire, et même le regard
//   PERSOS      la personnalité : ça change la forme des signes (un confiant ne dit pas « euh »)
//   SECRETS     le genre de secret : ça change le sous-texte (une trahison passe par l'absente : « ma femme adore cet endroit »)
//   ACTS        les 12 actions génériques, avec leurs trous (sujet, ton, fait…) : ce que chacune exige (check), ce qu'elle
//               change (apply), sur un état simulé
//   TECHS       les techniques, autonomes, réglées PAR INTENTION · INTENTIONS : un but qui en regroupe (Agenda)
//   ESQUIVES, PAIES   les variantes proposées d'Esquive (quand l'autre remarque) et du paiement (quand ça sort)
//   EXEC        les exécutions gardées (le timing, les visages), rejouées par la pièce
// analyse(steps, ctx) → LIT une chaîne (faite par le moteur ou à la main dans l'éditeur) : ce qui est possible, quelles
//   techniques y sont, ce que le public lit, si c'est une bonne sortie. Les techniques sont des motifs sur la chaîne : c'est
//   ici qu'elles sont reconnues, pas écrites à la main sur les blocs.
// choose(req) → est-ce le bon outil · build(req, monde) → CONSTRUIT la chaîne (planter, rappeler, payer), puis la passe à
//   analyse : le moteur et le lecteur doivent être d'accord (un test le vérifie).
// toPrompt(r) → ce que l'IA reçoit pour écrire les mots · toPiece(r, mots) → la pièce du vrai lecteur (MISE.play) ·
// remember(r, mots, monde) → le monde garde la réplique plantée (pour qu'elle revienne au paiement).
// Le même code tourne dans le navigateur (window.BLOCS) et dans node (les tests) ----
(function (root) {
  'use strict';

  // ===================================================================== 1. LE MONDE
  // Un fait : { s, k, v, src: 'J' | 'R' | 'D', note, scene }. Clés : habite ('étage' | 'ailleurs'), lien (s = 'a|b', trié),
  // soupçonne, planté (les signes d'un fil), réplique (la ligne plantée), sait, fermé.
  const MONDE = [
    { s: 'melissa', k: 'habite', v: 'étage', src: 'J', note: 'Justin, 05/12 : « Melissa loue une chambre en haut », connu du système et gardé d’une scène à l’autre' },
  ];
  const SRC = { J: 'Justin l’a dit', R: 'apporté par la demande d’une scène', D: 'déduit par le moteur (le moins engageant), écrit pour rester' };
  function world(facts) {
    const list = (facts || MONDE).map((f) => ({ ...f }));
    const W = {
      list,
      get(s, k) { for (let i = list.length - 1; i >= 0; i--) if (list[i].s === s && list[i].k === k && !list[i].old) return list[i]; return null; },
      put(f) { const prev = W.get(f.s, f.k); if (prev && prev.v === f.v) return null; if (prev) prev.old = f.scene || 'remplacé'; list.push({ ...f }); return f; },
      copy() { return world(list); },
    };
    return W;
  }
  const pair = (a, b) => [a, b].sort().join('|');

  // ===================================================================== 2. LES LIEUX
  // acts : suivi = comment le public suit l'activité ('tour' : à qui c'est le tour · 'trace' : la chope offerte qui reste
  // pleine · 'consigne' : une question que le prétexte appelle, « c'est où ? » · null : rien à suivre). stage = le décor du
  // lecteur (mise-data.js) ; null = la chaîne et les mots, oui ; la pièce jouée, pas encore.
  const LIEUX = {
    taverne: {
      n: 'La taverne',
      entrees: { porte: { n: 'la porte', vers: 'ailleurs' }, escalier: { n: 'l’escalier', vers: 'étage' } },
      spots: { table: { n: 'à une table', acts: ['des', 'boire'] }, comptoir: { n: 'au comptoir', acts: ['boire'] } },
      acts: {
        des: { n: 'une partie de dés', suivi: 'tour', installe: 'installe une partie de dés', joue: 'joue son tour', rejoindre: 's’il peut jouer', simple: 's’il joue souvent', insert: 'gobelet', sans: 'sans avoir joué' },
        boire: { n: 'boire', suivi: 'trace', offre: 'lui offre une chope', boit: 'boit', trace: 'sa chope reste pleine', rejoindre: 's’il peut s’asseoir', simple: 's’il est de passage', insert: 'chope', sans: 'sans avoir bu' },
      },
      choses: ['l’escalier', 'la porte', 'la caisse'],
      ordinaire: { 'l’escalier': ['habite', 'étage'] },
      idle: { table: ['joue avec une pièce', 'fixe sa chope'], comptoir: ['fixe sa chope', 'la fait tourner'] },
      events: ['la porte s’ouvre (le froid entre)', 'un verre casse', 'la cloche de la fermeture'],
      stage: { table: ['s2', 's3', 's1', 's4'], debout: 'd1', comptoir: ['a1', 'a2'], cote: { porte: 'r', escalier: 'l' }, salle: 'La taverne, le soir.' },
    },
    quai: {
      n: 'Le quai',
      entrees: { rue: { n: 'la rue', vers: 'ailleurs' }, passerelle: { n: 'la passerelle', vers: 'bateau' } },
      spots: { banc: { n: 'sur le banc', acts: ['attendre'] } },
      acts: { attendre: { n: 'attendre le bateau', suivi: null, rejoindre: 'à quelle heure passe le bateau', accord: 'l’heure', simple: 's’il part loin', sans: 'sans attendre le bateau' } },
      neutre: 'où il va',
      choses: ['l’eau', 'le bateau', 'la passerelle'],
      ordinaire: {},
      idle: { banc: ['remonte son col', 'regarde l’eau'] },
      events: ['la cloche du bateau', 'une mouette crie'],
      stage: null,
    },
    // 05/12, Justin : « quel moyen pour que ça fonctionne autant dans une voiture ». Une fiche de plus, aucune ligne de code :
    // le prétexte (se faire déposer), ce qui se suit (la consigne : « c'est où ? »), l'entrée (la portière)
    voiture: {
      n: 'La voiture',
      entrees: { portiere: { n: 'la portière', vers: 'ailleurs' } },
      spots: { voiture: { n: 'dans la voiture', acts: ['trajet'] } },
      acts: { trajet: { n: 'un trajet', suivi: 'consigne', demande: 'de le déposer', accord: 'oui', consigne: 'c’est où, exactement', simple: 's’il va loin', sans: 'sans avoir dit où il allait' } },
      choses: ['la route', 'le rétroviseur', 'la boîte à gants'],
      ordinaire: { 'la route': ['*'] },
      idle: { voiture: ['regarde la route', 'tapote sur la portière'] },
      events: ['un feu passe au rouge', 'la pluie sur le pare-brise'],
      stage: null,
    },
  };
  const entreeVers = (L, vers) => Object.keys(L.entrees).find((e) => L.entrees[e].vers === vers) || Object.keys(L.entrees)[0];

  // ===================================================================== 3. LES LIENS, LES PERSONNALITÉS, LES SECRETS
  // by : J = Justin · C = proposé, à valider
  const LIENS = {
    'étrangers': { by: 'C', n: 'étrangers', pretexte: 'demande', neutre: 'd’où il vient', ensaittrop: 'son nom, une habitude', regard: 'yeux', prompt: 'They are strangers: they have never met.' },
    'se sont vus': { by: 'C', n: 'se sont déjà vus une fois', pretexte: 'demande', neutre: 'ce qu’il fait encore dans le coin', ensaittrop: 'une chose qu’il ne lui a jamais dite', regard: 'yeux', prompt: 'They have met once before, briefly.' },
    connaissances: { by: 'C', n: 'se connaissent', pretexte: 'dit', neutre: 'ce qu’il devient', ensaittrop: 'une chose privée et récente', regard: 'yeux', prompt: 'They know each other (not close). No need to ask to sit down.' },
    proches: { by: 'C', n: 'proches', pretexte: 'dit', neutre: 'comment il va, vraiment', ensaittrop: null, regard: 'evite', prompt: 'They are close: they read each other well.', note: 'Entre proches, se regarder est normal : le signe, c’est d’éviter son regard.' },
  };
  const PERSOS = {
    anxieux: { by: 'C', n: 'anxieux', retard: ['tard'], lent: true, regard: 'le fixe, lentement', sous: null, esquive: 'part', prompt: 'nervous: he hesitates (« Euh… » is fine), his eyes come back to the other' },
    timide: { by: 'C', n: 'timide', retard: ['tard', 'sans le regarder'], regard: 'le regarde quand l’autre ne voit pas', sous: null, esquive: 'pretexte', prompt: 'shy: short answers, eyes down' },
    calme: { by: 'C', n: 'calme', retard: null, regard: 'le regarde, sans ciller', sous: null, esquive: 'demi', prompt: 'calm and controlled: no hesitation, few words' },
    confiant: { by: 'J', n: 'confiant', retard: null, regard: 'soutient son regard, un sourire', sous: 'ironie', esquive: 'renvoi', prompt: 'confident: he NEVER hesitates, never says « Euh », he smiles', note: 'Justin, 05/12 : « si plus confiant, pas de euh »' },
    arrogant: { by: 'C', n: 'arrogant', retard: null, regard: 'le toise', sous: 'ironie', esquive: 'renvoi', prompt: 'arrogant: amused, a little contempt, never hesitates' },
  };
  const persoOf = (p) => PERSOS[(p && (p.perso || p.humeur)) || ''] || { n: '', retard: ['tard'], regard: 'le fixe', sous: null, esquive: 'pretexte', prompt: '' };
  // le sous-texte prend sa forme du secret (puis de la personnalité) : variantes de techniques.js › spSubtext
  const SECRETS = {
    vengeance: { by: 'C', n: 'une vengeance (l’autre lui a fait du mal)', sous: 'sombre' },
    trahison: { by: 'J', n: 'une trahison (l’autre lui prend quelqu’un)', sous: 'tiers', note: 'Stranger’s Pawn : il sait que l’autre voit sa femme → « I grow tired of it sometimes. » / « But my wife loves it here. »' },
    butin: { by: 'C', n: 'une chose à prendre', sous: null, cible: 'chose' },
    autre: { by: 'C', n: 'autre', sous: 'sombre' },
  };
  const SOUS = {
    sombre: { by: 'J', n: 'plus sombre que la question', prompt: 'ONE line, on the topic, darker than the question, aimed at him' },
    ironie: { by: 'J', n: 'sombre, puis tourné avec ironie', prompt: 'a dark line, then a second line that turns it with irony (a smile)' },
    tiers: { by: 'J', n: 'par quelqu’un d’absent', prompt: 'a dark line, then a second line about someone absent who links them (« But my wife loves it here. »)' },
  };

  // ===================================================================== 4. LES 12 ACTIONS
  // trous : ce que l'éditeur propose de remplir. check(s, x) → '' si c'est possible, sinon pourquoi · apply(s, x) → ce que ça
  // change. s = l'état : here {id: endroit} · wait {id: {from, sujet, at}} · act {id, spot, players, turn} · chope {id: {at, bu}}
  const TY = { move: 'Bouger', speak: 'Parler', body: 'Corps', place: 'Lieu', event: 'Événement' };
  const SUJETS = { pretexte: 'le prétexte (pour en être)', simple: 'une question simple', neutre: 'une question neutre', consigne: 'la consigne du prétexte (c’est où ?)', connait: 's’ils se connaissent', libre: 'une banalité' };
  const TONS = { oui: 'oui', non: 'non', vrai: 'la vérité', evasif: 'évasif', acote: 'à côté', surQ: 'sur le sujet, mais c’est sur l’autre', demi: 'une demi-vérité' };
  const FAITS = { pretexte: 'une raison d’être là', surQ: 'un fait sur l’autre qu’il ne devrait pas savoir', relie: 'sans le savoir, un fait qui touche au secret', secret: 'la vérité, en une ligne', echo: 'la réplique d’avant, mot pour mot', libre: 'autre chose' };
  const QUOI = { offre: 'lui offre à boire', deposer: 'de le déposer', rester: 'de rester', partir: 'de partir', libre: 'autre chose' };
  const there = (s, id) => !!s.here[id];
  const both = (s, x) => (!there(s, x.who) || !there(s, x.to) ? 'les deux doivent être là' : '');
  const ACTS = {
    arrive: { n: 'Arrive', ty: 'move', trous: [], sig: '👤', needs: '👤 n’est pas là ; une raison d’arriver', after: '👤 est là, à l’entrée', auto: 'Par où : déduit du monde (habite à l’étage → l’escalier ; ailleurs → la porte).',
      check: (s, x) => (there(s, x.who) ? 'déjà là' : ''), apply: (s, x) => { s.here[x.who] = 'entrée'; } },
    part: { n: 'Part', ty: 'move', trous: [], sig: '👤', needs: '👤 est là', after: '👤 n’est plus là', auto: 'Par où : déduit de là où il va.',
      check: (s, x) => (there(s, x.who) ? '' : 'pas là'), apply: (s, x) => { delete s.here[x.who]; delete s.wait[x.who]; if (s.act) s.act.players = s.act.players.filter((p) => p !== x.who); } },
    rejoint: { n: 'Rejoint', ty: 'move', trous: ['to'], sig: '👤 → 👤, ou un endroit du lieu', needs: '👤 est là', after: '👤 est à côté (et dans l’activité, si on l’a accepté)',
      check: (s, x, L) => (!there(s, x.who) ? 'pas là' : !x.to ? 'rejoindre qui, ou où ?' : !there(s, x.to) && !L.spots[x.to] ? 'personne ni endroit : ' + x.to : ''),
      apply: (s, x) => { const spot = s.here[x.to] || x.to; s.here[x.who] = spot; if (s.act && s.act.spot === spot && s.ok[x.who] && !s.act.players.includes(x.who)) s.act.players.push(x.who); } },
    questionne: { n: 'Questionne', ty: 'speak', trous: ['to', 'sujet'], sig: '👤 → 👤 · sur quoi', needs: 'les deux sont là', after: 'une question attend l’autre',
      check: both, apply: (s, x, L, i) => { s.wait[x.to] = { from: x.who, sujet: x.sujet || 'libre', at: i }; } },
    repond: { n: 'Répond', ty: 'speak', trous: ['ton'], sig: '👤 · oui, la vérité, évasif, à côté, sur l’autre…', needs: 'une question ou une demande attend 👤', after: 'plus rien n’attend',
      check: (s, x) => (s.wait[x.who] ? '' : 'rien n’attend sa réponse'),
      apply: (s, x, L, i) => { const w = s.wait[x.who]; delete s.wait[x.who]; if (!w) return;
        if (w.sujet === 'pretexte' && x.ton === 'oui') s.ok[w.from] = true;
        if (w.sujet === 'offre' && x.ton === 'oui') s.chope[x.who] = { at: i, bu: false }; } },
    dit: { n: 'Dit', ty: 'speak', trous: ['to', 'fait'], sig: '👤 → 👤 · un fait', needs: 'les deux sont là ; 👤 sait ce fait', after: 'l’autre le sait ; le public aussi. Une raison d’être là, entre gens qui se connaissent : il en est, sans demander', note: 'Accuser, avouer, révéler = Dit, avec un autre fait.',
      check: (s, x) => (there(s, x.who) && (!x.to || there(s, x.to)) ? '' : 'les deux doivent être là'), apply: (s, x) => { if (x.fait === 'pretexte') s.ok[x.who] = true; } },
    demande: { n: 'Demande', ty: 'speak', trous: ['to', 'quoi'], sig: '👤 → 👤 · de faire quoi (offre à boire, de le déposer…)', needs: 'les deux sont là', after: 'une demande attend l’autre',
      check: both, apply: (s, x, L, i) => { s.wait[x.to] = { from: x.who, sujet: x.quoi === 'deposer' ? 'pretexte' : x.quoi || 'libre', at: i }; } },
    regarde: { n: 'Regarde', ty: 'body', trous: ['to'], sig: '👤 → 👤 ou une chose du lieu', needs: '👤 est là ; la cible aussi (ou c’est une chose du lieu)', after: 'le public le voit ; l’autre peut le remarquer', note: 'Seulement un regard qui se remarque.',
      check: (s, x, L) => (!there(s, x.who) ? 'pas là' : x.to && !there(s, x.to) && !L.choses.includes(x.to) ? 'ni ici ni une chose du lieu : ' + x.to : ''), apply: () => {} },
    setait: { n: 'Se tait', ty: 'body', trous: [], sig: '👤', needs: '👤 est là', after: 'Si quelque chose attend 👤 (une question, son tour, sa chope) : ça reste ouvert et ça pèse. Sinon : un moment d’humeur ; le lieu souffle à l’IA comment le montrer.',
      check: (s, x) => (there(s, x.who) ? '' : 'pas là'), apply: () => {} },
    touche: { n: 'Touche', ty: 'body', trous: ['to'], sig: '👤 → 👤 · une main sur l’épaule, le col', needs: '👤 est à côté de l’autre', after: '—',
      check: (s, x) => (there(s, x.who) && s.here[x.who] === s.here[x.to] ? '' : 'il faut être à côté'), apply: () => {} },
    fait: { n: 'Fait', ty: 'place', trous: ['op'], sig: '👤 · une activité que le lieu offre là où il est', needs: 'le lieu l’offre ici ; son tour, si c’est à tours', after: 'l’activité avance (le tour passe, la chope baisse)',
      check: (s, x, L) => {
        if (!there(s, x.who)) return 'pas là'; const sp = L.spots[s.here[x.who]], A = L.acts[x.act];
        if (!A || !sp || !sp.acts.includes(x.act)) return `le lieu n’offre pas ${A ? '« ' + A.n + ' »' : 'cette activité'} ${sp ? sp.n : 'ici'}`;
        if (x.op === 'joue' && (!s.act || s.act.turn !== x.who)) return 'ce n’est pas son tour';
        if (x.op === 'boit' && !s.chope[x.who]) return 'il n’a pas de chope';
        return ''; },
      apply: (s, x) => {
        if (x.op === 'installe') s.act = { id: x.act, spot: s.here[x.who], players: [x.who], turn: x.who };
        if (x.op === 'joue') { const p = s.act.players; s.act.turn = p[(p.indexOf(x.who) + 1) % p.length]; }
        if (x.op === 'boit') s.chope[x.who].bu = true;
      } },
    evenement: { n: 'Événement', ty: 'event', trous: ['what'], sig: 'ce que le lieu peut produire', needs: 'le lieu l’offre', after: 'tout le monde le voit, l’entend',
      check: (s, x, L) => (L.events.includes(x.what) ? '' : 'le lieu ne l’offre pas'), apply: () => {} },
  };
  const MODS = ['tard', 'tout de suite', 'les yeux sur Q', 'les yeux sur P', 'sans le regarder', 'lentement'];

  // ===================================================================== 5. LES TECHNIQUES (autonomes, réglées par intention)
  const TECHS = {
    regard: { n: 'Le regard', c: '#58a6ff', ok: false, from: 'Stranger’s Pawn : « looking at J whole time »',
      porte: 'Regarde, ou « les yeux sur 👤 » sur une autre action (Rejoint, Répond). Entre proches : « sans le regarder ».',
      faut: 'P voit sa cible (une personne présente, ou une chose du lieu)',
      by: {
        agenda: { by: 'J', aim: 'la cible de l’agenda', aud: 'pourquoi il le regarde comme ça ?', audSait: 'il le tient à l’œil ; lui ne voit rien' },
        amour: { by: 'C', aim: 'la personne aimée, quand elle ne le voit pas', aud: 'il l’aime ?' },
        chagrin: { by: 'C', aim: 'une chose qui rappelle quelqu’un (une chaise vide, une chope)', aud: 'il pense à quelqu’un' },
        inquietude: { by: 'C', aim: 'la porte (ce qui peut arriver)', aud: 'il attend quelqu’un ? il a peur ?' },
        menace: { by: 'C', aim: 'la personne, sans ciller, quand elle le voit', aud: 'il le menace' },
      } },
    retard: { n: 'Le retard', c: '#9fb4c8', ok: false, from: 'Stranger’s Pawn : « Dude has a moment of silence looking at J "uh..." … Takes a moment to recall. Perturbed (thinking about something else) "I moved here about 25, 26 years ago" »',
      porte: 'Répond « tard » à une question qui l’attend', faut: 'une question attend P ; P n’est pas confiant (Justin : « si plus confiant, pas de euh »)',
      by: {
        agenda: { by: 'J', aim: 'la question n’est pas ce qui l’occupe', aud: 'il n’est pas venu pour ça ?', audSait: 'il ment ; on sait pourquoi' },
        chagrin: { by: 'C', aim: 'sa tête est avec quelqu’un', aud: 'il est ailleurs' },
        amour: { by: 'C', aim: 'la personne l’intimide', aud: 'elle lui fait de l’effet' },
      } },
    inattention: { n: 'Inattention', c: '#c58af0', ok: false, from: 'Stranger’s Pawn : « Its dude time and he hasnt played yet »',
      porte: 'Se tait quand c’est à P de faire le prétexte',
      faut: 'une activité qu’on suit : son tour (dés) · la chope que l’autre lui a offerte, qui reste pleine pendant qu’ils parlent · la consigne (« c’est où ? ») à laquelle il ne répond pas',
      formes: { tour: { by: 'J', what: 'c’est son tour : il ne joue pas' }, trace: { by: 'J', what: 'sa chope reste pleine', note: 'Justin, 05/12 : « si l’autre lui offre une chope, qu’ils font du small talk et que l’autre ne la boit pas »' }, consigne: { by: 'C', what: 'il ne répond pas : il ne sait même pas où il va' } },
      by: {
        agenda: { by: 'J', aim: 'la cible de l’agenda', aud: 'est-il vraiment là pour ça ?', audSait: 'il ne fait même plus semblant' },
        chagrin: { by: 'C', aim: 'rien : le vide, ou une chose qui rappelle', aud: 'il est ailleurs' },
        amour: { by: 'C', aim: 'la personne aimée', aud: 'il ne voit qu’elle' },
        inquietude: { by: 'C', aim: 'la porte', aud: 'il guette quelque chose' },
      } },
    soustexte: { n: 'Sous-texte', c: '#ff7a6b', ok: false, from: 'Stranger’s Pawn : « I grow tired of it sometimes »',
      porte: 'Répond tout de suite, sur le sujet de la question, mais la réponse vise l’autre (forme : sombre, ironie, par un absent)',
      faut: 'P sait une vérité sur celui qui demande ; une question neutre',
      by: {
        agenda: { by: 'J', aim: 'celui qui demande', aud: 'pourquoi si sombre ? c’est sur lui ?', audSait: 'il le lui dit en face, et l’autre n’entend rien' },
        chagrin: { by: 'C', aim: 'le disparu', aud: 'il parle de quelqu’un qu’il a perdu' },
        amour: { by: 'C', aim: 'celui qui demande', aud: 'c’est une déclaration ?' },
        menace: { by: 'C', aim: 'celui qui demande (un avertissement en conseil)', aud: 'c’est une menace' },
      } },
    ensaittrop: { n: 'Il en sait trop', c: '#ffd60a', ok: false, from: 'proposé (C), pas dans le breakdown',
      porte: 'Dit un fait sur l’autre que l’autre ne lui a jamais dit', faut: 'P sait ce fait ; l’autre l’entend forcément (il remarque) ; pas entre proches (savoir est normal)',
      by: { agenda: { by: 'C', aim: 'la cible de l’agenda', aud: 'il le connaît : depuis quand ?', audSait: 'il vient de se trahir' } } },
    esquive: { n: 'Esquive', c: '#7c8594', ok: false, from: 'à choisir (Justin) : ce que fait P quand l’autre remarque. 4 variantes proposées',
      porte: 'Après « on se connaît ? » : répondre à côté et refaire le prétexte · une demi-vérité · renvoyer la question · partir', faut: 'l’autre a remarqué un signe',
      by: { agenda: { by: 'C', aim: 'remettre le prétexte devant', aud: 'il cache quelque chose', audSait: 'il se rattrape' } } },
  };
  const useTech = (id, intent) => { const t = TECHS[id], b = t && t.by[intent]; return b ? { id, n: t.n, ...b } : null; };
  // Esquive : les variantes (C). Par défaut, celle de la personnalité
  const ESQUIVES = {
    pretexte: { n: 'Retour au prétexte', d: 'Il répond à côté, tout de suite, puis refait ce qu’il était censé faire (il joue, il boit).', aud: 'il fait semblant maintenant' },
    demi: { n: 'Une demi-vérité', d: 'Un vrai fait, anodin, qui explique le regard (« Vous ressemblez à quelqu’un. »). Il sème autre chose.', aud: 'c’est vrai… à moitié ?' },
    renvoi: { n: 'Renvoyer la question', d: 'Il retourne la question (« Et vous, vous connaissez du monde ici ? »). La pression change de côté.', aud: 'c’est lui qui mène' },
    part: { n: 'Partir', d: 'Il se lève et part. L’autre reste avec la question.', aud: 'il fuit' },
  };
  // le paiement : les variantes (C). « de côté » suit la carte (techniques.js › spAgenda.later)
  const PAIES = {
    cote: { n: 'Ça arrive de côté', d: 'L’autre dit, sans savoir, un fait qui touche au secret ; P se tait, le même regard qu’avant ; puis une ligne, sans expliquer.' },
    dit: { n: 'Il le dit', d: 'P le dit, en une ligne, sans préparation. Plus brutal.' },
    acte: { n: 'Un geste', d: 'P le montre par un geste (il le saisit au col) avant la ligne.' },
  };

  // ===================================================================== 6. LES INTENTIONS
  const INTENTIONS = {
    agenda: {
      n: 'Agenda', long: 'Montrer que quelqu’un a peut-être un agenda', ok: false, structure: 'J', from: 'Justin, Stranger’s Pawn ; une intention qui regroupe des techniques : son idée, validée le 05/12',
      aim: 'Le public se demande ce que P veut vraiment. S’il le sait déjà : il attend que l’autre comprenne (ironie).',
      but: {
        fil: 'un fil ❓ (question) ou ⚔️ (ligne de désir) dont la réponse est ce que P veut en cachette',
        moves: { 'ne sait pas': ['open', 'seed', 'clue', 'glimpse'], sait: ['raise', 'approach'] },
        rappel: '🔔 rappel : un seul signe, un de ceux plantés',
        paie: 'un paiement prévu, plus tard : 💡 réponse, 🎁 payé (la scène où ça sort : construite aussi)',
      },
      phases: [['plante', 'open, seed, clue, glimpse (ou raise, approach si le public sait) : un prétexte et 2 à 4 signes'], ['rappel', 'remind : un seul signe, déjà planté'], ['paie', 'answer, pay : ça sort ; un signe planté revient avec son sens']],
      quandPas: [
        ['rien de caché', 'P n’a rien à cacher : ses signes mentiraient au public.'],
        ['pas de paiement', 'Aucune scène où ça sort : un mystère vide casse la confiance.'],
        ['déjà payé', 'Le fil est fermé : tout est sorti.'],
        ['le fil veut qu’on voie', 'Le fil demande qu’on VOIE ce qu’il veut (🎯 veut) : Agenda le cache.'],
        ['la cible est ordinaire', 'P a une raison connue de regarder sa cible (elle habite en haut et regarde l’escalier) : pas un signe.'],
      ],
      entrees: [
        ['P', 'qui, sa personnalité (la forme des signes), d’où il vient (le monde), ce qu’il veut en cachette'],
        ['Q', 'qui ; le lien entre eux (le monde : étrangers, se sont vus, connaissances, proches)'],
        ['cible', 'Q, ou une chose du lieu'],
        ['secret', 'ce que P veut (jamais dit) · le genre (vengeance, trahison, une chose à prendre) · ce qu’il sait sur Q'],
        ['fil', 'le fil, son mouvement dans cette scène, où ça paie'],
        ['lieu', 'sa fiche : les entrées, l’activité du prétexte et comment on la suit'],
        ['public', 'ne sait pas (curiosité + tension) · sait (tension, ironie)'],
        ['réglages', 'Q remarque ? · Esquive · le paiement · combien de signes'],
      ],
      signes: ['regard', 'retard', 'soustexte', 'inattention', 'ensaittrop'],
      regles: [
        ['exige', 'P veut quelque chose, caché, ≠ le prétexte ; un paiement est prévu'],
        ['d’abord', 'le prétexte : étrangers → il demande à en être ; se connaissent → il dit pourquoi il est là, et s’assoit'],
        ['puis', '2 à 4 signes, jamais deux de suite (une action de l’autre entre deux)'],
        ['si', 'P est confiant (calme, arrogant) → pas de Retard, pas de « euh » ; ses signes sont dans ce qu’il fait'],
        ['si', 'P sait une vérité sur Q → Sous-texte ; sa forme vient du secret (une trahison passe par l’absente), puis de la personnalité (confiant → ironie)'],
        ['si', 'l’activité se suit (son tour, la chope offerte, la consigne) → Inattention, en dernier'],
        ['si', 'ils sont proches → le regard qui dit quelque chose, c’est celui qu’il évite'],
        ['si', 'la cible est une chose → les signes visent la chose ; pas de Sous-texte'],
        ['mais si', 'Q remarque → les signes s’arrêtent ; P esquive (la variante de sa personnalité) ; le monde garde que Q soupçonne'],
        ['sauf si', 'subtil → 2 signes, écartés, et P répond vrai le reste du temps'],
        ['toujours', 'Il en sait trop seulement si on le demande, en dernier, jamais entre proches'],
        ['plus tard', 'rappel : un seul signe planté · paiement : ça sort, un signe revient (la réplique, mot pour mot)'],
        ['effet', 'le public ne sait pas → curiosité + tension · il sait → tension (ironie)'],
      ],
    },
    chagrin: { n: 'Chagrin', todo: true, aim: 'Le public sent que P porte une perte qu’il ne dit pas.', signes: ['regard', 'retard', 'inattention', 'soustexte'] },
    amour: { n: 'Amour caché', todo: true, aim: 'Le public voit que P aime quelqu’un, avant que l’autre le sache.', signes: ['regard', 'retard', 'inattention', 'soustexte'] },
    inquietude: { n: 'Inquiétude', todo: true, aim: 'Le public sent que P attend quelque chose de mauvais.', signes: ['regard', 'inattention'] },
    menace: { n: 'Menace', todo: true, aim: 'Le public sent que P menace Q sans le dire.', signes: ['regard', 'soustexte'] },
  };

  // ===================================================================== 7. LES EXÉCUTIONS GARDÉES
  const EXEC = [
    { id: 'sp-regard', tech: 'regard', intent: 'agenda', on: 'rejoint', ok: false, from: 'Stranger’s Pawn : « He slowly sits looking at J whole time »',
      what: 'Il s’assoit lentement, les yeux sur l’autre ; le plan tient sur son regard.', beats: { move: { face: 'serious' }, sit: { hold: 1800 }, look: { face: 'serious', hold: 2800 } } },
    { id: 'sp-retard', tech: 'retard', intent: 'agenda', on: 'repond', ok: false, from: 'Stranger’s Pawn : « Dude has a moment of silence looking at J "uh..." … Takes a moment to recall. Perturbed (thinking about something else) "I moved here about 25, 26 years ago" »',
      what: 'Un plan muet sur lui avant la réponse (il cherche), puis la réponse.', beats: { pre: { face: 'doubt', hold: 2000 }, say: { face: 'doubt' } } },
    { id: 'sp-soustexte', tech: 'soustexte', intent: 'agenda', on: 'repond', ok: false, from: 'Stranger’s Pawn : « He says no hesitation, and looking at J »',
      what: 'Pas de plan avant (le contraste avec l’hésitation) ; la réplique, froide ; puis l’autre, un temps, sans réponse.', beats: { say: { face: 'cold' }, after: { face: 'doubt', hold: 2200 } } },
    { id: 'sp-inattention', tech: 'inattention', intent: 'agenda', on: 'setait', ok: false, from: 'Stranger’s Pawn : « Its dude time and he hasnt played yet »',
      what: 'Le gobelet (ou la chope) en gros plan, puis le plan tient sur lui, sans bulle.', beats: { insert: { hold: 1800 }, look: { face: 'serious', hold: 3200 } } },
  ];

  // ===================================================================== 8. LIRE UNE CHAÎNE : les techniques reconnues
  // ctx : { lieu, cast: {P, Q}, secret: {veut, surQ, kind}, public, fil, lien, cible, phase, startQ }. Une étape :
  // { a, who: 'P'|'Q', to, sujet, ton, fait, quoi, act, op, what, mods: ['tard', …], echo }. Rien ne bloque : une étape
  // impossible est marquée (bad) et la lecture continue.
  function analyse(steps, ctx) {
    const L = LIEUX[ctx.lieu], P = ctx.cast.P.id, Q = ctx.cast.Q.id, ids = { P, Q };
    const lien = LIENS[ctx.lien] || LIENS['étrangers'], pub = ctx.public === 'sait' ? 'sait' : 'ne sait pas';
    const secret = ctx.secret || {}, hidden = !!secret.veut, knows = !!secret.surQ, cibleQ = !ctx.cible || ctx.cible === 'Q';
    const st = { here: {}, wait: {}, ok: {}, act: null, chope: {} };
    st.here[Q] = ctx.startQ || Object.keys(L.spots)[0];
    if (ctx.Pla) st.here[P] = st.here[Q];
    const out = steps.map((s) => ({ ...s, mods: (s.mods || []).map((m) => (Array.isArray(m) ? m[0] : m)), hit: {}, bad: '', tech: null, aud: '' }));
    const prov = []; let pretextAt = 0, signN = 0, noticed = 0, asked = 0, esqDone = false, relieAt = 0;
    const mark = (i, t, m, l) => { if (i >= 0 && out[i] && !out[i].hit[t]) out[i].hit[t] = [m, l]; };
    const yeux = (s) => s.mods.some((m) => /^les yeux sur/.test(m)), evite = (s) => s.mods.includes('sans le regarder');
    out.forEach((s, i) => {
      const y = { ...s, who: ids[s.who] || s.who, to: ids[s.to] || s.to }, A = ACTS[s.a];
      if (!A) { s.bad = 'action inconnue'; return; }
      s.bad = A.check(st, y, L) || '';
      const isP = s.who === 'P', isQ = s.who === 'Q', w = st.wait[y.who];
      if (s.a === 'repond' && w) s.rep = w.sujet;
      let sign = null, form = null;
      if (!s.bad && hidden && ctx.phase !== 'paie') {
        if (!pretextAt && isP && ((s.a === 'questionne' && s.sujet === 'pretexte') || (s.a === 'demande' && s.quoi === 'deposer') || (s.a === 'dit' && s.fait === 'pretexte'))) { pretextAt = i + 1; mark(i, 'agenda', '●', 'le prétexte'); }
        else if (isP && pretextAt && !noticed) {
          if (s.a === 'repond' && s.ton === 'surQ' && w && w.from === Q && knows && cibleQ) { sign = 'soustexte'; mark(w.at, 'soustexte', '○', 'la question neutre'); }
          else if (s.a === 'repond' && s.mods.includes('tard') && w && w.from === Q) { sign = 'retard'; mark(w.at, 'retard', '○', 'une question l’attend'); }
          else if (s.a === 'setait') {
            if (st.act && st.act.turn === y.who && st.act.players.includes(y.who)) { sign = 'inattention'; form = 'tour'; }
            else if (st.chope[y.who] && !st.chope[y.who].bu && i - st.chope[y.who].at >= 2) { sign = 'inattention'; form = 'trace'; mark(st.chope[y.who].at - 1, 'inattention', '○', 'il lui offre une chope'); }
            else if (w && w.sujet === 'consigne') { sign = 'inattention'; form = 'consigne'; mark(w.at, 'inattention', '○', 'la consigne'); }
          }
          if (!sign && s.a === 'dit' && s.fait === 'surQ' && knows && lien.ensaittrop) sign = 'ensaittrop';
          if (!sign && (lien.regard === 'evite' ? evite(s) : (yeux(s) || (s.a === 'regarde' && y.to === (cibleQ ? Q : ctx.cible))))) sign = 'regard';
        }
        if (isQ && s.a === 'questionne' && s.sujet === 'connait' && signN && !asked) { noticed = noticed || i + 1; asked = i + 1; mark(i, 'agenda', '■', 'Q remarque : les signes s’arrêtent'); }
        else if (asked && isP && !esqDone && i + 1 > asked && i + 1 <= asked + 4) {
          const e = s.a === 'repond' && ['acote', 'evasif'].includes(s.ton) ? ['pretexte', 'il répond à côté'] : s.a === 'repond' && s.ton === 'demi' ? ['demi', 'une demi-vérité'] : s.a === 'questionne' ? ['renvoi', 'il renvoie la question']
            : s.a === 'fait' && ['joue', 'boit'].includes(s.op) ? ['pretexte', 'il refait semblant'] : s.a === 'part' ? ['part', 'il part'] : null;
          // répondre à côté ouvre l'Esquive ; le geste qui suit (refaire semblant, renvoyer, partir) la décide et la ferme
          if (e) { s.hit.esquive = ['●', e[1]]; s.tech = s.tech || 'esquive'; s.esq = e[0]; s.aud = ESQUIVES[e[0]].aud; s.esqOpen = s.a === 'repond' && s.ton !== 'demi'; if (!s.esqOpen) esqDone = true; }
        }
      }
      if (!s.bad && hidden && ctx.phase === 'paie') {
        if (isQ && s.a === 'dit' && s.fait === 'relie') { relieAt = i + 1; mark(i, 'agenda', '○', 'ça arrive de côté'); s.aud = 'il ne sait pas ce qu’il vient de dire'; }
        else if (isP && relieAt && (s.a === 'setait' || s.a === 'regarde') && !out.some((x) => x.hit.agenda && x.hit.agenda[1] === 'il confirme sans un mot')) { mark(i, 'agenda', '●', 'il confirme sans un mot'); mark(i, 'regard', '●', 'le même regard'); s.tech = 'regard'; s.aud = pub === 'sait' ? 'ça y est' : 'c’était ça, depuis le début ?'; }
        else if (isP && s.a === 'dit' && s.fait === 'secret') { mark(i, 'agenda', '●', 'ça sort'); s.aud = 'tout ce qu’on a vu prend son sens'; s.tech = 'agenda'; }
        else if (isP && s.echo) { mark(i, 'agenda', '●', 'la réplique revient'); mark(i, 'soustexte', '●', 'se réentend'); s.tech = 'soustexte'; s.aud = 'la phrase d’avant voulait dire ça'; }
        else if (isP && s.a === 'touche') { mark(i, 'agenda', '●', 'un geste le montre'); }
      }
      if (sign) {
        signN++; const t = useTech(sign, 'agenda');
        s.tech = sign; s.form = form || s.form; s.hit[sign] = ['●', form ? TECHS.inattention.formes[form].what : sign === 'regard' && lien.regard === 'evite' ? 'il évite son regard' : t.n.toLowerCase()];
        s.hit.agenda = ['●', `S${signN} ${t.n.toLowerCase()}`]; s.aud = pub === 'sait' ? t.audSait || t.aud : t.aud;
        if (sign === 'soustexte' && out.slice(0, i).some((x) => x.tech === 'retard')) s.hit.soustexte[1] = 'tout de suite, contre le retard d’avant';
        if (sign === 'ensaittrop') noticed = noticed || i + 1;
      }
      // à quelle technique sert chaque précision (aucune = elle appartient au calque visuel)
      s.mods = s.mods.map((m) => [m, m === 'tard' ? (s.tech === 'retard' ? 'retard' : null) : m === 'tout de suite' ? (['soustexte', 'esquive'].includes(s.tech) ? s.tech : null)
        : /^les yeux sur/.test(m) || m === 'lentement' || m === 'sans le regarder' ? (s.tech && s.tech !== 'agenda' ? s.tech : null) : null]);
      if (!s.bad) A.apply(st, y, L, i);
      if (s.a === 'fait' && s.op === 'joue' && st.act && st.act.turn === P && signN === 0 && !s.hit.inattention) prov.push(i);
    });
    // le tour qui passe à P avant son inattention
    out.forEach((s, i) => { if (s.tech === 'inattention' && s.form === 'tour') { for (let k = i - 1; k >= 0; k--) if (out[k].a === 'fait' && out[k].op === 'joue') { mark(k, 'inattention', '○', 'le tour passe à P'); break; } const inst = out.findIndex((x) => x.op === 'installe'); mark(inst, 'inattention', '○', 'une activité à tours'); } });
    const signs = out.map((s, i) => (s.hit.agenda && /^S\d/.test(s.hit.agenda[1]) ? i + 1 : 0)).filter(Boolean);
    // les pistes : Agenda, puis dans l'ordre où chaque technique a lieu (●), puis le reste
    const first = (k, m) => out.findIndex((s) => s.hit[k] && (!m || s.hit[k][0] === m));
    const lanes = [...new Set(out.flatMap((s) => Object.keys(s.hit)))].filter((k) => k !== 'agenda')
      .sort((a, b) => ((first(a, '●') + 1 || 999) - (first(b, '●') + 1 || 999)) || first(a) - first(b));
    if (hidden || out.some((s) => s.hit.agenda)) lanes.unshift('agenda');
    // l'Esquive : la variante qui se lit (partir l'emporte, puis renvoyer, la demi-vérité, revenir au prétexte)
    const esqs = out.filter((s) => s.esq), esquive = esqs.length ? (esqs.find((s) => !s.esqOpen) || esqs[0]).esq : null;
    const mv = (ctx.fil || {}).move, sortAt = out.findIndex((s) => s.hit.agenda && s.hit.agenda[1] === 'ça sort') + 1;
    const at = ctx.phase === 'paie' ? sortAt : mv === 'open' ? signs[1] : mv === 'raise' || mv === 'approach' ? signs[signs.length - 1] : signs[0];
    const how = ctx.phase === 'paie' ? 'ça sort : ce que P voulait est dit' : mv === 'open' ? 'au 2e signe, la question existe : deux choses qui ne collent pas au prétexte' : mv === 'seed' ? 'le 1er signe, glissé, personne ne le relève' : mv === 'glimpse' ? 'le 1er signe que Q ne voit pas' : mv === 'clue' ? 'chaque signe est une pièce' : mv === 'remind' ? 'le signe planté revient' : 'le dernier signe : on attend que Q comprenne';
    const check = {
      possible: out.every((s) => !s.bad),
      pretexteAvant: !hidden || ctx.phase === 'paie' || ctx.phase === 'rappel' || (pretextAt > 0 && signs.every((x) => x > pretextAt)),
      nombre: !hidden || ctx.phase === 'paie' || (ctx.phase === 'rappel' ? signs.length === 1 : signs.length >= 2 && signs.length <= 4),
      ecartes: signs.every((x, k) => !k || x - signs[k - 1] > 1),
      but: !hidden || !!at,
    };
    return { steps: out, signs, lanes, noticed, asked, esquive, pretextAt, check, goal: { move: mv, at, how }, eng: pub === 'sait' ? ['tension (ironie)'] : ['curiosité', 'tension'] };
  }

  // ===================================================================== 9. QUAND : est-ce le bon outil ?
  function choose(req, W) {
    const f = req.fil || {}, s = req.secret || {}, no = (k, why, instead) => ({ ok: false, k, why, instead });
    const I = INTENTIONS.agenda, pub = req.public === 'sait' ? 'sait' : 'ne sait pas';
    if (!s.veut) return no('rien de caché', 'P n’a rien à cacher : ses signes mentiraient au public.', 'Montrer ce qu’il veut à découvert (🎯 veut) : Dit, Demande.');
    if (f.move === 'want') return no('le fil veut qu’on voie', 'Ce fil demande qu’on VOIE ce qu’il veut (🎯) ; Agenda le cache.', 'Dit / Demande, à découvert.');
    if (W && f.id && W.get(f.id, 'fermé')) return no('déjà payé', 'Ce fil est fermé : ce que P voulait est sorti.', 'Un autre fil.');
    if (['answer', 'pay'].includes(f.move)) return { ok: true, intent: 'agenda', phase: 'paie', why: 'C’est la scène où ça sort (💡) : le paiement d’Agenda. Ce qui a été planté revient.' };
    if (['echo', 'close', 'arrive'].includes(f.move)) return no('pas ce mouvement', `« ${f.move} » ferme le fil autrement.`, 'Le paiement d’Agenda se demande avec 💡 réponse ou 🎁 payé.');
    if (!f.paie) return no('pas de paiement', 'Aucun paiement prévu : un mystère vide casse la confiance.', 'Prévoir la scène où ça sort (💡 réponse, 🎁 payé) ; ou montrer une humeur (Chagrin, Inquiétude), qui n’a pas besoin d’être payée.');
    if (f.move === 'remind') return { ok: true, intent: 'agenda', phase: 'rappel', why: 'Le fil revient (🔔 rappel) : un seul signe, un de ceux plantés.' };
    if (!I.but.moves[pub].includes(f.move)) return no('pas ce mouvement', `Le mouvement « ${f.move} » ne se fait pas avec Agenda quand le public ${pub}.`, `Agenda sert : ${I.but.moves[pub].join(', ')}.`);
    return { ok: true, intent: 'agenda', phase: 'plante', why: `Le fil « ${f.q || f.id} » doit bouger (${f.move}) ; P cache ce qu’il veut ; ça paie plus tard (${f.paie}).` };
  }

  // ===================================================================== 10. CONSTRUIRE
  // req : { id, titre, lieu, P: {id, n, perso}, Q: {id, n}, lien, cible, secret: {veut, surQ, kind}, fil: {id, kind, q, move,
  //   paie}, public, remarque, esquive, paie: {variante, fait, secret}, signes, avec, activite, fin, vient, raison, faits }
  function build(req, W) {
    W = W || world();
    const L = LIEUX[req.lieu], J = [], read = [], wrote = [], steps = [], say = (k, t) => J.push({ k, t });
    const r = { req, cast: { P: req.P, Q: req.Q }, lieu: req.lieu, steps, journal: J, read, wrote, lanes: [], signs: [], planted: [] };
    if (!L) { r.ok = false; r.refus = { k: 'lieu', why: 'Lieu inconnu : ' + req.lieu }; return r; }
    const ch = choose(req, W); r.choice = ch;
    if (!ch.ok) { r.ok = false; r.refus = ch; say('quand', `Pas Agenda : ${ch.why} → ${ch.instead}`); return r; }
    say('quand', ch.why);
    const P = req.P.id, Q = req.Q.id, cibleQ = !req.cible || req.cible === 'Q', cible = cibleQ ? 'Q' : req.cible, phase = ch.phase;
    const perso = persoOf(req.P), sec = SECRETS[(req.secret || {}).kind] || null;

    // -- le monde : ce que la demande apporte, d'où vient P, ce qu'ils sont l'un pour l'autre
    for (const f of req.faits || []) { const w = W.put({ ...f, src: 'R', scene: req.id }); if (w) { wrote.push(w); say('monde', `Écrit (la demande) : ${f.s} ${f.k} = ${f.v}.`); } }
    let hab = W.get(P, 'habite');
    if (req.vient && (!hab || hab.v !== req.vient)) {
      if (req.raison) { const w = W.put({ s: P, k: 'habite', v: req.vient, src: 'R', scene: req.id, note: req.raison }); wrote.push(w); hab = w; say('monde', `La demande le fait venir de « ${req.vient} » avec une raison (${req.raison}) : écrit, ça remplace l’ancien fait.`); }
      else say('monde', `La demande le fait venir de « ${req.vient} », mais le monde dit ${hab ? `« ${hab.v} » (${SRC[hab.src]}${hab.scene ? ', scène ' + hab.scene : ''})` : 'rien'} et elle ne donne pas de raison : on garde le monde.`);
    }
    if (hab) { read.push(hab); say('monde', `Lu : ${req.P.n} habite « ${hab.v} » (${SRC[hab.src]}${hab.scene ? ', scène ' + hab.scene : ''}).`); }
    else { const w = W.put({ s: P, k: 'habite', v: 'ailleurs', src: 'D', scene: req.id, note: 'rien ne dit qu’il vit ici : la valeur qui engage le moins' }); wrote.push(w); hab = w; say('monde', `${req.P.n} : rien dans le monde. Déduit « ailleurs » (il n’habite pas ici : ça n’engage à rien) et écrit.`); }
    const via = L.entrees[entreeVers(L, hab.v)] && L.entrees[entreeVers(L, hab.v)].vers === hab.v ? entreeVers(L, hab.v) : Object.keys(L.entrees)[0];
    say('entrée', `Arrive : par ${L.entrees[via].n}${L.entrees[via].vers === hab.v ? `, parce qu’il habite « ${hab.v} »` : ` (le lieu n’a que celle-là)`}.`);
    let lienF = W.get(pair(P, Q), 'lien');
    if (req.lien && (!lienF || lienF.v !== req.lien)) { const w = W.put({ s: pair(P, Q), k: 'lien', v: req.lien, src: 'R', scene: req.id }); wrote.push(w); lienF = w; say('lien', `La demande dit : ${LIENS[req.lien].n}. Écrit.`); }
    else if (lienF) { read.push(lienF); say('lien', `Lu : ${req.P.n} et ${req.Q.n} ${LIENS[lienF.v].n} (${SRC[lienF.src]}${lienF.scene ? ', scène ' + lienF.scene : ''}).`); }
    else { const w = W.put({ s: pair(P, Q), k: 'lien', v: 'étrangers', src: 'D', scene: req.id, note: 'rien ne dit qu’ils se connaissent' }); wrote.push(w); lienF = w; say('lien', `Rien sur leur lien : déduit « étrangers », écrit.`); }
    const lk = lienF.v, lien = LIENS[lk];
    say('perso', perso.n ? `${req.P.n} est ${perso.n} : ${perso.retard ? 'il peut hésiter' : 'pas de « euh »'} ; son regard : ${perso.regard}.` : `Pas de personnalité donnée : il peut hésiter.`);

    // -- la cible : une chose ordinaire pour lui n'est pas un signe
    if (!cibleQ) {
      if (!L.choses.includes(cible)) { r.ok = false; r.refus = { k: 'cible', why: `« ${cible} » n’est pas une chose de ${L.n}.`, instead: 'Choisir dans : ' + L.choses.join(', ') }; say('cible', r.refus.why); return r; }
      const o = L.ordinaire[cible], f = o && o[0] !== '*' && W.get(P, o[0]);
      if (o && (o[0] === '*' || (f && f.v === o[1]))) { if (f) read.push(f); r.ok = false; r.refus = { k: 'la cible est ordinaire', why: o[0] === '*' ? `Regarder ${cible} est normal pour tout le monde ici : ce n’est pas un signe.` : `${req.P.n} ${o[0]} « ${o[1]} » (${SRC[f.src]}) : regarder ${cible} est normal pour elle, ce n’est pas un signe.`, instead: 'Viser une personne (Q), ou une autre chose du lieu.' }; say('cible', r.refus.why); return r; }
    }

    // -- le prétexte : une activité que le lieu offre ; comment le public la suit
    let pre = req.activite && L.acts[req.activite] ? req.activite : null;
    if (!pre) pre = cibleQ ? (Object.keys(L.acts).find((k) => L.acts[k].suivi === 'tour') || Object.keys(L.acts).find((k) => L.acts[k].suivi) || Object.keys(L.acts)[0]) : (Object.keys(L.acts).find((k) => L.acts[k].suivi === 'trace') || Object.keys(L.acts)[0]);
    const A = L.acts[pre], spot = cibleQ ? Object.keys(L.spots).find((sp) => L.spots[sp].acts.includes(pre)) : (Object.keys(L.spots).find((sp) => L.spots[sp].acts.includes(pre) && !L.spots[sp].acts.some((a) => L.acts[a].suivi === 'tour')) || Object.keys(L.spots)[0]);
    say('prétexte', `${A.n} (${L.spots[spot].n}) : ${A.suivi === 'tour' ? 'à tours (on sait à qui c’est)' : A.suivi === 'trace' ? 'l’autre lui offre une chope ; elle peut rester pleine' : A.suivi === 'consigne' ? 'le prétexte appelle une réponse (« c’est où ? »)' : 'rien à suivre'}.`);

    // -- les signes possibles, et pourquoi pas les autres
    const av = req.avec || [], knows = !!(req.secret && req.secret.surQ);
    const can = {
      regard: [true, ''],
      retard: [!!perso.retard, `${req.P.n} est ${perso.n} : pas de « euh » (Justin : « si plus confiant, pas de euh »)`],
      soustexte: [knows && cibleQ, !cibleQ ? 'la cible est une chose' : 'P ne sait rien sur Q'],
      inattention: [!!A.suivi, `${A.n} ne se suit pas : rien à « ne pas faire »`],
      ensaittrop: [knows && cibleQ && av.includes('ensaittrop') && !!lien.ensaittrop, !lien.ensaittrop ? 'entre proches, savoir des choses est normal' : av.includes('ensaittrop') ? 'P ne sait rien sur Q' : 'pas demandé (le plus fort : Q l’entend forcément)'],
    };
    if (phase === 'plante') for (const [k, [ok, why]] of Object.entries(can)) if (!ok) say('signes', `Pas ${TECHS[k].n} : ${why}.`);
    const avail = Object.keys(can).filter((k) => can[k][0]), subtil = req.signes === 'subtil';
    let want = typeof req.signes === 'number' ? req.signes : subtil ? 2 : perso.n === 'anxieux' ? 4 : 3;
    const order = subtil ? ['regard', 'inattention', 'retard', 'soustexte'] : ['regard', 'soustexte', 'retard', 'inattention'];
    let use = order.filter((k) => avail.includes(k));
    if (avail.includes('ensaittrop')) use = ['ensaittrop', ...use];
    want = Math.max(2, Math.min(4, want)); use = use.slice(0, want);
    if (phase === 'plante' && use.length < 2) { r.ok = false; r.refus = { k: 'pas assez de signes', why: 'Moins de 2 signes possibles ici : le public ne verrait qu’un geste.', instead: 'Une activité qui se suit (à tours, une chope offerte), ou donner à P quelque chose qu’il sait sur Q.' }; say('signes', r.refus.why); return r; }
    const seq = ['regard', 'retard', 'soustexte', 'inattention', 'ensaittrop'];
    use = seq.filter((k) => use.includes(k));
    if (phase === 'plante') say('signes', `${use.length} signes : ${use.map((k) => TECHS[k].n).join(' → ')}${subtil ? ' (subtil : les plus faibles, écartés)' : ''}.`);
    // la forme du sous-texte : une trahison passe par l'absente ; sinon la personnalité (confiant → ironie) ; sinon sombre
    const sousForme = sec && sec.sous === 'tiers' ? 'tiers' : perso.sous || (sec && sec.sous) || 'sombre';
    if (use.includes('soustexte') && phase === 'plante') say('sous-texte', `Forme : ${SOUS[sousForme].n}${sousForme === 'tiers' ? ` (le secret : ${sec.n})` : perso.sous ? ` (${req.P.n} est ${perso.n})` : ' (par défaut)'}.`);

    // -- la chaîne. Chaque étape dit ce qu'elle vise ; analyse() dira ce qu'il y a vraiment
    let lastSign = false;
    const push = (x) => { const y = { mods: [], ...x }; steps.push(y); lastSign = !!x.vise; return y; };
    const eyesQ = () => (lien.regard === 'evite' ? ['sans le regarder'] : ['les yeux sur Q']);
    const regardMods = () => (lien.regard === 'evite' ? ['sans le regarder'] : perso.lent ? ['les yeux sur Q', 'lentement'] : ['les yeux sur Q']);
    const filler = (why) => push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'libre', what: 'une banalité (le temps, la soirée)', why: why || 'une action de l’autre entre deux signes' });
    const sujetTxt = { simple: A.simple, neutre: L.neutre || lien.neutre, consigne: A.consigne, connait: 's’ils se connaissent' };
    const esq = req.esquive || perso.esquive || 'pretexte';

    if (phase === 'paie') {
      // ---- le paiement : ce qui a été planté revient
      const pl = W.get(req.fil.id, 'planté'), line = W.get(req.fil.id, 'réplique'), pv = (req.paie && req.paie.variante) || 'cote';
      if (pl) read.push(pl); if (line) read.push(line);
      say('paie', pl ? `Planté avant (scène ${pl.scene}) : ${pl.v.split(',').map((k) => TECHS[k].n).join(', ')}.` : 'Rien de planté dans le monde : le paiement tombe à froid (il faudrait des signes avant).');
      say('paie', `Variante : ${PAIES[pv].n} — ${PAIES[pv].d}`);
      push({ a: 'arrive', who: 'P', via, why: `par ${L.entrees[via].n} (le monde)` });
      if (lien.pretexte === 'dit') push({ a: 'dit', who: 'P', to: 'Q', fait: 'pretexte', what: 'une raison d’être là' });
      else { push({ a: 'questionne', who: 'P', to: 'Q', sujet: 'pretexte', what: A.rejoindre || A.demande || 's’il peut s’asseoir' }); push({ a: 'repond', who: 'Q', ton: 'oui', what: A.accord || 'oui' }); }
      push({ a: 'rejoint', who: 'P', to: 'Q', what: L.spots[spot].n });
      if (pv === 'cote') {
        push({ a: 'dit', who: 'Q', to: 'P', fait: 'relie', what: (req.paie && req.paie.fait) || 'un fait de son passé qui touche au secret', why: 'la vérité arrive de côté : il ne sait pas ce qu’il dit' });
        push({ a: 'setait', who: 'P', mods: ['les yeux sur Q'], why: 'il confirme sans un mot : le même regard qu’avant' });
      }
      if (pv === 'acte') push({ a: 'touche', who: 'P', to: 'Q', what: 'le saisit au col', why: 'un geste le montre' });
      push({ a: 'dit', who: 'P', to: 'Q', fait: 'secret', what: (req.paie && req.paie.secret) || req.secret.veut, why: 'une ligne, sans expliquer les signes (le public fait le calcul)' });
      push({ a: 'setait', who: 'Q', mods: ['les yeux sur P'], why: 'il comprend' });
      if (pl && pl.v.split(',').includes('soustexte')) push({ a: 'dit', who: 'P', to: 'Q', fait: 'echo', echo: true, what: line ? `« ${line.v} »` : 'la réplique du sous-texte, mot pour mot', why: 'un signe planté revient avec son sens' });
      if (req.fin === 'part') push({ a: 'part', who: 'P', via });
      W.put({ s: Q, k: 'sait', v: req.secret.veut, src: 'D', scene: req.id }) && wrote.push(W.get(Q, 'sait'));
      W.put({ s: req.fil.id, k: 'fermé', v: 'payé', src: 'D', scene: req.id }) && wrote.push(W.get(req.fil.id, 'fermé'));
    } else if (phase === 'rappel') {
      const pl = W.get(req.fil.id, 'planté'), was = pl ? pl.v.split(',') : []; if (pl) read.push(pl);
      const k = was.find((x) => avail.includes(x) && ['regard', 'inattention', 'retard'].includes(x)) || 'regard';
      say('rappel', pl ? `Planté avant (scène ${pl.scene}) : ${was.map((x) => TECHS[x].n).join(', ')}. Un seul revient : ${TECHS[k].n}.` : 'Rien de planté : on rappelle par le regard.');
      if (cibleQ && A.suivi === 'tour') push({ a: 'fait', who: 'Q', act: pre, op: 'installe', what: A.installe });
      push({ a: 'arrive', who: 'P', via, why: `par ${L.entrees[via].n} (le monde)` });
      if (lien.pretexte === 'dit') push({ a: 'dit', who: 'P', to: 'Q', fait: 'pretexte', what: 'une raison d’être là' });
      else { push({ a: 'questionne', who: 'P', to: 'Q', sujet: 'pretexte', what: A.rejoindre || 's’il peut s’asseoir' }); push({ a: 'repond', who: 'Q', ton: 'oui', what: A.accord || 'oui' }); }
      if (k === 'regard') push({ a: 'rejoint', who: 'P', to: 'Q', what: L.spots[spot].n, mods: regardMods(), vise: 'regard', why: 'le signe planté revient, un seul' });
      else { push({ a: 'rejoint', who: 'P', to: 'Q', what: L.spots[spot].n }); push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'simple', what: A.simple }); push({ a: 'repond', who: 'P', ton: 'vrai', mods: perso.retard || ['tard'], vise: 'retard', why: 'le signe planté revient' }); }
    } else {
      // ---- planter. 1. avant qu'il arrive : l'activité existe
      if (cibleQ && A.suivi === 'tour') push({ a: 'fait', who: 'Q', act: pre, op: 'installe', what: A.installe + ', ' + L.spots[spot].n, why: 'le prétexte doit exister avant (on saura à qui c’est le tour)' });
      // 2. il arrive (l'entrée vient du monde)
      push({ a: 'arrive', who: 'P', via, why: `par ${L.entrees[via].n} : il habite « ${hab.v} »` });
      // 3. le prétexte, d'abord ; il dépend du lien
      if (cibleQ) {
        if (lien.pretexte === 'dit') push({ a: 'dit', who: 'P', to: 'Q', fait: 'pretexte', what: 'une raison d’être là (il passait)', why: `ils ${lien.n} : il ne demande pas, il dit pourquoi il est là` });
        else if (A.demande) { push({ a: 'demande', who: 'P', to: 'Q', quoi: 'deposer', what: A.demande, why: 'le prétexte d’abord (le lieu l’offre : se faire déposer)' }); push({ a: 'repond', who: 'Q', ton: 'oui', what: A.accord }); }
        else { push({ a: 'questionne', who: 'P', to: 'Q', sujet: 'pretexte', what: A.rejoindre, why: 'règle : le prétexte d’abord, avant tout signe' }); push({ a: 'repond', who: 'Q', ton: 'oui', what: A.accord || 'oui' }); }
        const rg = use.includes('regard');
        push({ a: 'rejoint', who: 'P', to: 'Q', what: L.spots[spot].n.replace(/^à une/, 'à sa'), mods: rg ? regardMods() : [], vise: rg ? 'regard' : null, why: rg ? (lien.regard === 'evite' ? 'entre proches, le signe est le regard qu’il évite' : 'le regard posé sur un mouvement qu’il fait de toute façon') : 'il s’installe' });
        if (A.suivi === 'trace') { push({ a: 'demande', who: 'Q', to: 'P', quoi: 'offre', what: A.offre, why: 'Justin : l’autre lui offre une chope' }); push({ a: 'repond', who: 'P', ton: 'oui', what: 'oui' }); }
      } else {
        push({ a: 'rejoint', who: 'P', to: spot, what: L.spots[spot].n });
        push({ a: 'dit', who: 'P', to: 'Q', fait: 'pretexte', what: 'il vient boire un verre', why: 'règle : le prétexte d’abord' });
        if (A.suivi === 'trace') { push({ a: 'demande', who: 'Q', to: 'P', quoi: 'offre', what: A.offre }); push({ a: 'repond', who: 'P', ton: 'oui', what: 'oui' }); }
        if (use.includes('regard')) push({ a: 'regarde', who: 'P', to: cible, mods: ['lentement'], vise: 'regard', why: 'la cible est une chose : le regard va sur elle' });
      }
      // 4. Q parle, P répond. Q remarque peut tout arrêter
      let noticed = false;
      const stop = () => {
        if (noticed) return true; if (!req.remarque) return false;
        if (steps.filter((x) => x.vise).length < 2) return false;
        noticed = true;
        push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'connait', what: 's’ils se connaissent', why: 'règle : si Q remarque, les signes s’arrêtent' });
        const E = ESQUIVES[esq]; say('esquive', `${E.n} (${req.esquive ? 'demandée' : perso.n ? 'celle d’un ' + perso.n : 'par défaut'}) : ${E.d}`);
        if (esq === 'pretexte') { push({ a: 'repond', who: 'P', ton: 'acote', mods: ['tout de suite'], why: 'Esquive : il répond à côté' }); if (A.suivi === 'tour') { push({ a: 'fait', who: 'Q', act: pre, op: 'joue', what: A.joue }); push({ a: 'fait', who: 'P', act: pre, op: 'joue', what: A.joue + ', cette fois', why: 'Esquive : il remet le prétexte devant' }); } else if (A.suivi === 'trace') push({ a: 'fait', who: 'P', act: pre, op: 'boit', what: A.boit + ', enfin', why: 'Esquive : il remet le prétexte devant' }); }
        if (esq === 'demi') push({ a: 'repond', who: 'P', ton: 'demi', what: 'une demi-vérité qui explique le regard', why: 'Esquive : un vrai fait, anodin' });
        if (esq === 'renvoi') { push({ a: 'repond', who: 'P', ton: 'acote', what: 'un sourire, pas de réponse', mods: ['tout de suite'] }); push({ a: 'questionne', who: 'P', to: 'Q', sujet: 'libre', what: 'la même question, retournée', why: 'Esquive : il renvoie la question' }); }
        if (esq === 'part') { push({ a: 'repond', who: 'P', ton: 'acote', what: 'non' }); push({ a: 'part', who: 'P', via, what: 'tout de suite', why: 'Esquive : il part' }); }
        const left = use.filter((k) => !steps.some((x) => x.vise === k)); if (left.length) say('remarque', `Q a remarqué : ${left.map((k) => TECHS[k].n).join(', ')} n’ont pas lieu.`);
        return true;
      };
      if (use.includes('retard') && !stop()) { push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'simple', what: A.simple }); push({ a: 'repond', who: 'P', ton: 'vrai', mods: perso.retard, vise: 'retard', why: 'une question simple ; il répond vrai, mais tard (le film : « 25, 26 years ago »)' }); }
      else if (subtil && !noticed) { push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'simple', what: A.simple }); push({ a: 'repond', who: 'P', ton: 'vrai', why: 'subtil : il répond vrai, rien ne dépasse' }); }
      if (use.includes('soustexte') && !stop()) {
        push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'neutre', what: sujetTxt.neutre });
        push({ a: 'repond', who: 'P', ton: 'surQ', form: sousForme, mods: ['tout de suite', ...eyesQ()], vise: 'soustexte', why: `Sous-texte (${SOUS[sousForme].n})${use.includes('retard') ? ' : la réponse sûre tranche avec l’hésitation' : ''}` });
      }
      if (subtil && !noticed && !use.includes('soustexte')) { push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'neutre', what: sujetTxt.neutre }); push({ a: 'repond', who: 'P', ton: 'vrai', why: 'subtil : écartés' }); }
      if (use.includes('inattention') && !stop()) {
        if (A.suivi === 'tour') push({ a: 'fait', who: 'Q', act: pre, op: 'joue', what: A.joue });
        else if (A.suivi === 'consigne') push({ a: 'questionne', who: 'Q', to: 'P', sujet: 'consigne', what: A.consigne });
        else if (lastSign || steps.length - steps.findIndex((x) => x.quoi === 'offre') < 4) filler('le temps passe : sa chope devrait baisser');
        push({ a: 'setait', who: 'P', mods: cibleQ ? eyesQ() : [], what: TECHS.inattention.formes[A.suivi].what, vise: 'inattention', why: `Inattention (${A.suivi}) : il ne fait pas son prétexte` });
      }
      if (use.includes('ensaittrop') && !noticed) {
        if (lastSign) filler();
        push({ a: 'dit', who: 'P', to: 'Q', fait: 'surQ', what: lien.ensaittrop, vise: 'ensaittrop', why: 'le dernier signe : Q l’entend forcément' });
        push({ a: 'setait', who: 'Q', mods: ['les yeux sur P'], why: 'Q l’a entendu' });
        noticed = true;
      }
      stop();
      if (req.fin === 'part' && !steps.some((x) => x.a === 'part')) push({ a: 'part', who: 'P', via, what: use.includes('inattention') && !noticed ? A.sans : '', why: `par ${L.entrees[via].n} : il retourne « ${hab.v} »` });
      r.noticedBuild = noticed;
    }

    // -- lire la chaîne qu'on vient de construire : le moteur et le lecteur doivent être d'accord
    const ctx = { lieu: req.lieu, cast: r.cast, secret: req.secret, public: req.public, fil: req.fil, lien: lk, cible: cibleQ ? 'Q' : cible, phase, startQ: spot };
    const a = analyse(steps, ctx);
    steps.splice(0, steps.length, ...a.steps.map((s) => ({ ...s, why: s.why || '' })));
    Object.assign(r, { ctx, lanes: a.lanes, signs: a.signs, goal: { fil: req.fil, ...a.goal }, eng: a.eng, noticed: !!a.noticed, asked: !!a.asked, esquive: a.esquive, via, pre, spot, phase, lien: lk, sousForme: use.includes('soustexte') ? sousForme : null });
    r.coherent = steps.every((s) => !s.vise || s.tech === s.vise);
    if (!r.coherent) say('lecture', 'Le lecteur ne voit pas ce que le moteur visait : ' + steps.filter((s) => s.vise && s.tech !== s.vise).map((s) => s.vise).join(', '));

    // -- ce que le monde garde
    if (a.noticed && phase === 'plante') { const w = W.put({ s: Q, k: 'soupçonne', v: `${req.P.n} cache quelque chose`, src: 'D', scene: req.id, note: 'Q a remarqué un signe : la prochaine scène en tient compte' }); if (w) { wrote.push(w); say('monde', `Écrit : ${req.Q.n} soupçonne ${req.P.n}.`); } }
    r.planted = ['regard', 'retard', 'soustexte', 'inattention', 'ensaittrop'].filter((k) => steps.some((x) => x.tech === k));
    if (phase === 'plante' && req.fil && req.fil.id) { const w = W.put({ s: req.fil.id, k: 'planté', v: r.planted.join(','), src: 'D', scene: req.id, note: 'les signes plantés : le rappel et le paiement les retrouveront' }); if (w) wrote.push(w); }
    if (lk === 'étrangers') { const w = W.put({ s: pair(P, Q), k: 'lien', v: 'se sont vus', src: 'D', scene: req.id, note: 'ils se sont rencontrés dans cette scène' }); if (w) { wrote.push(w); say('lien', `Écrit : ils se sont vus (la prochaine fois, ils ne sont plus étrangers).`); } }
    r.contraintes = (req.contraintes || []).map((c) => {
      if (c.k === 'ignore') { const told = steps.some((x) => x.a === 'dit' && x.fait === 'secret'); return { t: c.t, ok: !told, why: told ? 'un Dit le révèle' : a.noticed ? 'Q soupçonne, mais ne sait pas' : 'rien ne le lui dit' }; }
      return { t: c.t, ok: true, why: '' };
    });
    r.check = { ...a.check, contraintes: r.contraintes.every((c) => c.ok), coherent: r.coherent };
    r.ok = true;
    return r;
  }

  // ===================================================================== 11. LES MOTS : le prompt pour l'IA
  const nm = (r, x) => (x === 'P' || x === 'Q' ? r.cast[x].n : x);
  const MODTXT = { tard: 'LATE (from the film): a silence, his eyes on the other; « Euh… »; then he looks at the activity to think; then the true answer, approximate (« I moved here about 25, 26 years ago »)', 'tout de suite': 'RIGHT AWAY: no hesitation at all', lentement: 'SLOWLY', 'sans le regarder': 'WITHOUT looking at him' };
  const TONTXT = { oui: 'yes', non: 'no', vrai: 'the truth, simply', evasif: 'evasive (he answers without answering)', acote: 'off the point', demi: 'a half-truth that explains his look (« Vous ressemblez à quelqu’un. »)' };
  function lineOf(r, x, i) {
    const who = nm(r, x.who), to = x.to ? nm(r, x.to) : '', L = LIEUX[r.lieu];
    const mods = (x.mods || []).map(([m]) => MODTXT[m] || (/^les yeux sur/.test(m) ? 'his eyes on ' + nm(r, m.replace('les yeux sur ', '')) : m)).join('; ');
    const what = String(x.what || '').replace(/\bQ\b/g, r.cast.Q.n).replace(/\bP\b/g, r.cast.P.n), ent = x.via ? L.entrees[x.via].n : '';
    const rep = x.a === 'repond' ? (x.ton === 'surQ' ? `on the topic of the question, but it is about ${to || (x.who === 'P' ? r.cast.Q.n : r.cast.P.n)} — ${SOUS[x.form || 'sombre'].prompt}` : TONTXT[x.ton] || what) : '';
    const dit = x.a === 'dit' ? ({ pretexte: `a reason to be here, innocent (${what})`, surQ: `something about ${to} he should not know (${what})`, relie: `without knowing it, a fact that touches the secret: ${what}`, secret: `THE TRUTH, in one short line, no explanation: ${what}`, echo: `repeats his line from before, word for word: ${what}` }[x.fait] || what) : '';
    const V = { arrive: `${who} ARRIVES by ${ent}`, part: `${who} LEAVES by ${ent}${what ? ' (' + what + ')' : ''}`, rejoint: `${who} JOINS ${to || what}${to && what ? ' (' + what + ')' : ''}`, questionne: `${who} ASKS ${to}: ${what}`, repond: `${who} ANSWERS: ${rep}`, dit: `${who} TELLS ${to}: ${dit}`, demande: `${who} ${x.quoi === 'offre' ? 'OFFERS' : 'ASKS'} ${to}${x.quoi === 'offre' ? ': ' + what : ' TO: ' + what}`, regarde: `${who} LOOKS at ${to}`, setait: `${who} IS SILENT${what ? ': ' + what : ''}`, fait: `${who} DOES: ${what}`, touche: `${who} TOUCHES ${to}: ${what}`, evenement: `EVENT: ${what}` };
    const aud = x.aud ? ` → the audience must feel: « ${String(x.aud).replace(/\bQ\b/g, r.cast.Q.n)} » (never say it)` : '';
    return `${i + 1}. ${V[x.a]}${mods ? ' — ' + mods : ''}${aud}`;
  }
  function toPrompt(r) {
    const L = LIEUX[r.lieu], q = r.req, idle = Object.entries(L.idle).map(([k, v]) => `${L.spots[k] ? L.spots[k].n : k}: ${v.join(', ')}`).join(' · ');
    const pp = persoOf(q.P), lien = LIENS[r.lien] || LIENS['étrangers'], sec = SECRETS[(q.secret || {}).kind];
    return `You write the WORDS of one short scene of a visual story, in French. The scene is already decided, action by action: you only give each action its words. Reply with the JSON only.

PLACE: ${L.n}. ${idle ? 'If someone is silent, the place offers: ' + idle + ' (pick one if it helps, or nothing).' : ''}
PEOPLE:
- ${r.cast.P.n}${pp.prompt ? ': ' + pp.prompt : ''}. What he really wants (SECRET: never said${r.phase === 'paie' ? ' until the action that says it' : ''}): ${q.secret.veut}.${sec ? ' It is ' + sec.n + '.' : ''}${q.secret.surQ ? ` What he knows about ${r.cast.Q.n}: ${q.secret.surQ}.` : ''}
- ${r.cast.Q.n}. ${r.phase === 'paie' ? 'He does not know, until he is told.' : 'He knows nothing of this.'}
TOGETHER: ${lien.prompt}
THE AUDIENCE ${q.public === 'sait' ? 'ALREADY KNOWS what ' + r.cast.P.n + ' wants: play the irony, ' + r.cast.Q.n + ' must not see it.' : r.phase === 'paie' ? 'has seen the signs before: now it understands. Do not explain them.' : 'DOES NOT KNOW what ' + r.cast.P.n + ' wants: it must start wondering, and never get the answer here.'}

THE ACTIONS (in this order, nothing added, nothing removed):
${r.steps.map((x, i) => lineOf(r, x, i)).join('\n')}

RULES
1. A spoken action (ASKS, ANSWERS, TELLS, OFFERS) = one line, cut into 1 to 3 short bubbles (« Okay. » / « I come out. »). Never many words at once.
2. A body action (JOINS, LOOKS, IS SILENT, DOES, ARRIVES, LEAVES) = a narration of 60 characters at most, present tense, only what a picture does not already show. Often nothing.
3. The pretext is innocent and short. The signs are never explained: nobody says « tu me fixes », nobody says why.
4. An answer « on the topic, but about him » stays literally on the topic of the question (heard alone, it is just small talk with an edge), and it is aimed at the one who asked.
5. A face for each action, from: neutral, smile, amused, serious, cold, doubt, suspicious, worried, hurt, surprised, threat.

FORMAT
{"title": "...", "open": "one narration for the first picture (place, time), 60 characters at most",
 "lines": {"1": {"narr": "...", "face": "..."}, "3": {"bubbles": ["...", "..."], "face": "..."}, ...}}
Keys = the action numbers. Every spoken action needs "bubbles".`;
  }

  // ===================================================================== 12. LA PIÈCE : ce que le lecteur joue
  function toPiece(r, words) {
    const L = LIEUX[r.lieu], S = L.stage; if (!S) return null;
    const w = (words && words.lines) || {}, P = r.cast.P.id, Q = r.cast.Q.id, id = (x) => (x === 'P' ? P : x === 'Q' ? Q : null);
    const atTable = r.spot === 'table', seats = atTable ? S.table : S.comptoir, beats = [], inserts = [];
    const exec = (x) => EXEC.find((e) => x.tech === e.tech && e.on === x.a && e.intent === 'agenda');
    const useInsert = (k) => { if (k && !inserts.includes(k)) inserts.push(k); return k; };
    beats.push({ shot: 'salle', narr: (words && words.open) || S.salle });
    r.steps.forEach((x, i) => {
      const wd = w[i + 1] || {}, who = id(x.who), to = id(x.to), e = exec(x), eb = (e && e.beats) || {}, face = wd.face || undefined, other = who === P ? Q : P;
      let marked = false;
      const B = (b, k) => { const o = { ...b, ...(eb[k] || {}) }; if (e && !marked) { o.ex = e.id; marked = true; } if (wd.face && !['pre', 'after', 'insert'].includes(k)) o.face = wd.face; for (const kk of Object.keys(o)) if (o[kk] === undefined) delete o[kk]; beats.push(o); };
      const says = () => (wd.bubbles || []).forEach((t, k) => B({ who, to: to || other, face, text: t }, k ? 'say2' : 'say'));
      const eyes = (x.mods || []).some(([m]) => /^les yeux sur/.test(m));
      switch (x.a) {
        case 'arrive': B({ do: 'enter', who, to: [S.debout], from: S.cote[x.via], face, narr: wd.narr || '' }, 'enter'); break;
        case 'part': if (wd.narr) B({ do: 'look', who, face, narr: wd.narr }, 'look'); B({ do: 'exit', who }, 'exit'); break;
        case 'rejoint': B({ do: 'move', who, to: [seats[1]], face, narr: '' }, 'move'); if (atTable) B({ do: 'sit', who }, 'sit');
          if (eyes) B({ do: 'look', who, at: other, face, narr: wd.narr || '' }, 'look'); else if (wd.narr) B({ do: 'look', who, face, narr: wd.narr }, 'look'); break;
        case 'questionne': case 'dit': case 'demande': says(); break;
        case 'repond': if ((x.mods || []).some(([m]) => m === 'tard')) B({ do: 'look', who, face: 'doubt', narr: wd.narr || '' }, 'pre'); says();
          if (x.rep === 'offre' && x.ton === 'oui') B({ insert: useInsert('chope'), narr: '' }, 'insert2');
          if (eb.after) B({ do: 'look', who: other, at: who, narr: '' }, 'after'); break;
        case 'regarde': B({ do: 'look', who, at: to || undefined, face, narr: wd.narr || '' }, 'look'); break;
        case 'setait': if (x.tech === 'inattention') { const ins = L.acts[r.pre] && L.acts[r.pre].insert; if (ins) B({ insert: useInsert(ins), narr: '' }, 'insert'); }
          B({ do: 'look', who, at: eyes ? other : undefined, face, narr: wd.narr || '' }, 'look'); break;
        case 'fait': { const ins = x.act && L.acts[x.act] && L.acts[x.act].insert; if (ins && x.op === 'installe') B({ insert: useInsert(ins), narr: wd.narr || '' }, 'insert'); else B({ do: 'look', who, face, narr: wd.narr || '' }, 'look'); break; }
        case 'touche': B({ do: 'near', who, to, face, narr: wd.narr || '' }, 'near'); break;
        case 'evenement': B({ shot: 'salle', narr: wd.narr || x.what }, 'event'); break;
      }
    });
    const PR = { gobelet: 'Un gobelet de dés renversé sur une table de taverne en bois ; trois dés.', chope: 'Une chope de bière pleine, intacte, sur une table de taverne en bois.' };
    return {
      title: (words && words.title) || r.req.titre || 'Scène',
      cast: [{ id: Q, name: r.cast.Q.n, sprite: r.cast.Q.sprite || Q, player: Q === 'justin' }, { id: P, name: r.cast.P.n, sprite: r.cast.P.sprite || P }],
      start: { [Q]: seats[0] }, empty: [], inserts: inserts.map((k) => ({ id: k, prop: k, desc: PR[k] || k })),
      beats,
    };
  }
  // le monde garde la réplique du sous-texte : au paiement, elle revient mot pour mot
  function remember(r, words, W) {
    const k = r.steps.findIndex((s) => s.tech === 'soustexte'), l = k >= 0 && words && words.lines && words.lines[k + 1];
    if (!l || !l.bubbles || !r.req.fil) return null;
    return W.put({ s: r.req.fil.id, k: 'réplique', v: l.bubbles.join(' / '), src: 'D', scene: r.req.id, note: 'la réplique plantée, pour le paiement' });
  }

  const api = { MONDE, SRC, world, pair, LIEUX, LIENS, PERSOS, SECRETS, SOUS, TY, SUJETS, TONS, FAITS, QUOI, ACTS, MODS, TECHS, useTech, ESQUIVES, PAIES, INTENTIONS, EXEC, analyse, choose, build, toPrompt, toPiece, remember };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BLOCS = api;
})(typeof window !== 'undefined' ? window : globalThis);

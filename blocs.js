// ---- 🧩 Blocs de scène · le constructeur (05/12). Ce que la maquette v4 dessinait à la main, fait par le système à partir de
// données : pour que le SYSTÈME (pas le chat) sache une technique : quand s'en servir (à partir de quel but), ce qu'il lui faut,
// comment la construire, et ce qu'elle donne dans d'autres contextes. Lire BLOCS-PROTOCOLE.md avant d'y toucher.
// Quatre couches, séparées :
//   MONDE       la source de vérité : des faits avec leur provenance. J = Justin l'a dit · R = la demande d'une scène l'a
//               apporté · D = le constructeur l'a déduit (la valeur qui engage le moins) et l'a écrit, pour que la scène
//               suivante le garde. Rien n'est inventé sans être écrit.
//   LIEUX       les fiches de lieu : entrées, endroits, ce qu'on peut y faire (activités, pistes de silence, choses, événements)
//   ACTS        les 12 actions génériques : ce que chacune exige (check) et ce qu'elle change (apply), sur un état simulé
//   TECHS       les techniques : petites, autonomes, avec des réglages PAR INTENTION (le même regard ne dit pas la même chose
//               dans un agenda ou dans un chagrin) · INTENTIONS : un but qui regroupe des techniques (Agenda : lesquelles,
//               quand, à partir de quoi, les règles, ce qui paie plus tard)
// choose(req) → est-ce le bon outil, et sinon quoi · build(req, monde) → la chaîne, les pistes, le journal de chaque choix,
// les faits lus et écrits · toPrompt(r) → ce que l'IA reçoit pour écrire les mots · toPiece(r, mots) → la pièce que le vrai
// lecteur joue (MISE.play). Le même code tourne dans le navigateur (window.BLOCS) et dans node (les tests) ----
(function (root) {
  'use strict';

  // ===================================================================== 1. LE MONDE : la source de vérité
  // Un fait : { s: de qui / de quoi, k: la clé, v: la valeur, src: 'J' | 'R' | 'D', note: d'où ça vient, scene: la scène }
  // Clés utilisées : habite ('étage' = une chambre en haut de la taverne · 'ailleurs' = pas à la taverne), soupçonne, planté.
  const MONDE = [
    { s: 'melissa', k: 'habite', v: 'étage', src: 'J', note: 'Justin, 05/12 : « Melissa loue une chambre en haut », connu du système et gardé d’une scène à l’autre' },
  ];
  const SRC = { J: 'Justin l’a dit', R: 'apporté par la demande d’une scène', D: 'déduit par le constructeur (le moins engageant), écrit pour rester' };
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

  // ===================================================================== 2. LES LIEUX
  // entrees : par où on entre, et d'où ça vient · spots : où on peut être · acts : ce qu'on y fait (turns = une activité à
  // tours, que le public peut suivre ; trace = ce qui reste quand on ne le fait pas) · idle : pistes pour un silence,
  // soufflées à l'IA (elle choisit) · ordinaire : une chose qu'il est normal de regarder pour qui a ce fait (pas un signe)
  // · stage : comment le lieu se pose sur le décor du lecteur (mise-data.js : la table s1–s4, d1, l'aparté a1/a2, la porte
  // hors champ à droite). Le comptoir n'existe pas dans le décor : il devient l'aparté.
  const LIEUX = {
    taverne: {
      n: 'La taverne',
      entrees: { porte: { n: 'la porte', vers: 'ailleurs' }, escalier: { n: 'l’escalier', vers: 'étage' } },
      spots: {
        table: { n: 'à une table', acts: ['des', 'boire'] },
        comptoir: { n: 'au comptoir', acts: ['boire'] },
      },
      acts: {
        des: { n: 'une partie de dés', turns: true, installe: 'installe une partie de dés', joue: 'joue son tour', rejoindre: 's’il peut jouer', accord: 'oui', simple: 's’il joue souvent', insert: 'gobelet', sans: 'sans avoir joué' },
        boire: { n: 'boire', turns: false, prend: 'prend une chope', trace: 'sa chope reste pleine', simple: 's’il est de passage', sans: 'sans avoir bu' },
      },
      neutre: 'd’où il vient',
      choses: ['l’escalier', 'la porte', 'la caisse'],
      ordinaire: { 'l’escalier': ['habite', 'étage'] },
      idle: { table: ['joue avec une pièce', 'fixe sa chope'], comptoir: ['fixe sa chope', 'la fait tourner'] },
      events: ['la porte s’ouvre (le froid entre)', 'un verre casse', 'la cloche de la fermeture'],
      stage: { table: ['s2', 's3', 's1', 's4'], debout: 'd1', comptoir: ['a1', 'a2'], cote: { porte: 'r', escalier: 'l' }, salle: 'La taverne, le soir.' },
    },
    quai: {
      n: 'Le quai',
      entrees: { rue: { n: 'la rue', vers: 'ailleurs' }, passerelle: { n: 'la passerelle', vers: 'bateau' } },
      spots: { banc: { n: 'sur le banc', acts: ['attendre'] }, bord: { n: 'au bord', acts: ['attendre'] } },
      acts: { attendre: { n: 'attendre le bateau', turns: false, rejoindre: 'à quelle heure passe le bateau', accord: 'l’heure', simple: 's’il part loin', sans: 'sans attendre le bateau' } },
      neutre: 'd’où il vient',
      choses: ['l’eau', 'le bateau', 'la passerelle'],
      ordinaire: {},
      idle: { banc: ['remonte son col'], bord: ['regarde l’eau'] },
      events: ['la cloche du bateau', 'une mouette crie'],
      stage: null,   // pas de décor dans le lecteur : la chaîne et les mots, oui ; la pièce jouée, pas encore
    },
  };
  const entreeVers = (L, vers) => Object.keys(L.entrees).find((e) => L.entrees[e].vers === vers) || Object.keys(L.entrees).find((e) => L.entrees[e].vers === 'ailleurs');

  // ===================================================================== 3. LES 12 ACTIONS
  // check(s, x) → '' si c'est possible, sinon pourquoi · apply(s, x) → ce que ça change. s = l'état simulé de la scène :
  // here {id: endroit} · wait {id: 'question' | 'demande'} · act {id, spot, players, turn} · chope {id: true} · ask {id: de qui}
  const TY = { move: 'Bouger', speak: 'Parler', body: 'Corps', place: 'Lieu', event: 'Événement' };
  const there = (s, id) => !!s.here[id];
  const ACTS = {
    arrive: { n: 'Arrive', ty: 'move', sig: '👤', needs: '👤 n’est pas là ; une raison d’arriver', after: '👤 est là, à l’entrée', auto: 'Par où : déduit du monde (habite à l’étage → l’escalier ; ailleurs → la porte).', check: (s, x) => (there(s, x.who) ? 'déjà là' : ''), apply: (s, x) => { s.here[x.who] = 'entrée'; } },
    part: { n: 'Part', ty: 'move', sig: '👤', needs: '👤 est là ; une raison de partir', after: '👤 n’est plus là', auto: 'Par où : déduit de là où il va (sa chambre → l’escalier ; ailleurs → la porte).', check: (s, x) => (there(s, x.who) ? '' : 'pas là'), apply: (s, x) => { delete s.here[x.who]; delete s.wait[x.who]; if (s.act) s.act.players = s.act.players.filter((p) => p !== x.who); } },
    rejoint: { n: 'Rejoint', ty: 'move', sig: '👤 → 👤, ou un endroit du lieu', needs: '👤 est là', after: '👤 est à côté (et dans l’activité, si on l’a accepté)', check: (s, x, L) => (!there(s, x.who) ? 'pas là' : x.to && !there(s, x.to) && !L.spots[x.to] ? 'personne ni endroit : ' + x.to : ''),
      apply: (s, x) => { const spot = s.here[x.to] || x.to; s.here[x.who] = spot; if (s.act && s.act.spot === spot && s.ok[x.who] && !s.act.players.includes(x.who)) s.act.players.push(x.who); } },
    questionne: { n: 'Questionne', ty: 'speak', sig: '👤 → 👤 · sur quoi', needs: 'les deux sont là', after: 'une question attend l’autre', check: (s, x) => (!there(s, x.who) || !there(s, x.to) ? 'les deux doivent être là' : ''), apply: (s, x) => { s.wait[x.to] = 'question'; s.from[x.to] = x.who; if (x.join) s.ask[x.who] = x.to; } },
    repond: { n: 'Répond', ty: 'speak', sig: '👤 · vrai / évasif / ment — ou oui / non', needs: 'une question ou une demande attend 👤', after: 'plus rien n’attend', check: (s, x) => (s.wait[x.who] ? '' : 'rien n’attend sa réponse'), apply: (s, x) => { delete s.wait[x.who]; const asker = s.from[x.who]; if (asker && s.ask[asker] === x.who && x.oui) s.ok[asker] = true; } },
    dit: { n: 'Dit', ty: 'speak', sig: '👤 → 👤 · un fait', needs: 'les deux sont là ; 👤 sait ce fait', after: 'l’autre le sait ; le public aussi', note: 'Accuser, avouer, révéler = Dit, avec un autre fait.', check: (s, x) => (!there(s, x.who) || !there(s, x.to) ? 'les deux doivent être là' : ''), apply: () => {} },
    demande: { n: 'Demande', ty: 'speak', sig: '👤 → 👤 · de faire quoi', needs: 'les deux sont là', after: 'une demande attend l’autre', check: (s, x) => (!there(s, x.who) || !there(s, x.to) ? 'les deux doivent être là' : ''), apply: (s, x) => { s.wait[x.to] = 'demande'; s.from[x.to] = x.who; } },
    regarde: { n: 'Regarde', ty: 'body', sig: '👤 → 👤 ou une chose du lieu', needs: 'les deux sont là (ou la chose est du lieu)', after: 'le public le voit ; l’autre peut le remarquer', note: 'Seulement un regard qui se remarque.', check: (s, x, L) => (!there(s, x.who) ? 'pas là' : x.to && !there(s, x.to) && !L.choses.includes(x.to) ? 'ni ici ni une chose du lieu : ' + x.to : ''), apply: () => {} },
    setait: { n: 'Se tait', ty: 'body', sig: '👤', needs: '👤 est là', after: 'Si quelque chose attend 👤 (une question, son tour) : ça reste ouvert et ça pèse. Sinon : un moment d’humeur ; le lieu souffle à l’IA comment le montrer.', check: (s, x) => (there(s, x.who) ? '' : 'pas là'), apply: () => {} },
    touche: { n: 'Touche', ty: 'body', sig: '👤 → 👤 · une main sur l’épaule, le col', needs: '👤 est à côté de l’autre', after: '—', check: (s, x) => (there(s, x.who) && s.here[x.who] === s.here[x.to] ? '' : 'il faut être à côté'), apply: () => {} },
    fait: { n: 'Fait', ty: 'place', sig: '👤 · une activité que le lieu offre là où il est', needs: 'le lieu l’offre ici ; son tour, si c’est à tours', after: 'l’activité avance (le tour passe)', check: (s, x, L) => {
      if (!there(s, x.who)) return 'pas là'; const spot = L.spots[s.here[x.who]]; if (!spot || !spot.acts.includes(x.act)) return `le lieu n’offre pas « ${x.act} » ${spot ? spot.n : 'ici'}`;
      if (x.op === 'joue' && (!s.act || s.act.turn !== x.who)) return 'ce n’est pas son tour';
      return ''; },
      apply: (s, x) => {
        if (x.op === 'installe') s.act = { id: x.act, spot: s.here[x.who], players: [x.who], turn: x.who };
        if (x.op === 'joue') { const p = s.act.players; s.act.turn = p[(p.indexOf(x.who) + 1) % p.length]; }
        if (x.op === 'prend') s.chope[x.who] = true;
      } },
    evenement: { n: 'Événement', ty: 'event', sig: 'ce que le lieu peut produire', needs: 'le lieu l’offre', after: 'tout le monde le voit, l’entend', check: (s, x, L) => (L.events.includes(x.what) ? '' : 'le lieu ne l’offre pas'), apply: () => {} },
  };
  const MODS = ['tard', 'tout de suite', 'les yeux sur 👤', 'sans le regarder', 'lentement'];

  // ===================================================================== 4. LES TECHNIQUES (autonomes, réglées par intention)
  // Chacune : ce qu'elle porte (sur quelle action), ce qu'il lui faut, et ses réglages PAR INTENTION : sur qui ou quoi elle
  // vise (aim), ce que le public lit (aud ; audSait quand le public sait déjà), avec quelles précisions (mods).
  // by : J = de Justin (un breakdown) · C = proposé, à valider. ok: false = ma lecture, pas encore validée.
  const TECHS = {
    regard: { n: 'Le regard', c: '#58a6ff', ok: false, from: 'Stranger’s Pawn : « looking at J whole time »',
      porte: 'Regarde, ou « les yeux sur 👤 » posé sur une autre action de P (Rejoint, Répond)',
      faut: 'P voit sa cible (une personne présente, ou une chose du lieu)',
      by: {
        agenda: { by: 'J', aim: 'la cible de l’agenda', mods: ['les yeux sur cible'], aud: 'pourquoi il le regarde comme ça ?', audSait: 'il le tient à l’œil ; lui ne voit rien' },
        amour: { by: 'C', aim: 'la personne aimée, quand elle ne le voit pas', mods: ['les yeux sur cible'], aud: 'il l’aime ?' },
        chagrin: { by: 'C', aim: 'une chose qui rappelle quelqu’un (une chaise vide, une chope)', mods: ['lentement'], aud: 'il pense à quelqu’un' },
        inquietude: { by: 'C', aim: 'la porte (ce qui peut arriver)', mods: [], aud: 'il attend quelqu’un ? il a peur ?' },
        menace: { by: 'C', aim: 'la personne, sans ciller, quand elle le voit', mods: ['les yeux sur cible'], aud: 'il le menace' },
      } },
    retard: { n: 'Le retard', c: '#9fb4c8', ok: false, from: 'Stranger’s Pawn : « Uhh… 34 » (il répond tard, perturbé)',
      porte: 'Répond « tard » à une question simple',
      faut: 'une question simple attend P ; P n’est pas calme (un calme ne se trahit pas en hésitant)',
      by: {
        agenda: { by: 'J', aim: 'la question n’est pas ce qui l’occupe', mods: ['tard'], aud: 'il n’est pas venu pour ça ?', audSait: 'il ment ; on sait pourquoi' },
        chagrin: { by: 'C', aim: 'sa tête est avec quelqu’un', mods: ['tard'], aud: 'il est ailleurs' },
        amour: { by: 'C', aim: 'la personne l’intimide', mods: ['tard'], aud: 'elle lui fait de l’effet' },
      } },
    inattention: { n: 'Inattention', c: '#c58af0', ok: false, from: 'Stranger’s Pawn : « Its dude time and he hasnt played yet »',
      porte: 'Se tait quand c’est à P de faire l’activité',
      faut: 'une activité que le public peut suivre : à tours (forme « tour », celle de Justin) ou qui laisse une trace (forme « chope » : proposée)',
      formes: { tour: { by: 'J', what: 'c’est son tour : il ne joue pas' }, chope: { by: 'C', what: 'sa chope reste pleine' } },
      by: {
        agenda: { by: 'J', aim: 'la cible de l’agenda', mods: ['les yeux sur cible'], aud: 'est-il vraiment là pour ça ?', audSait: 'il ne fait même plus semblant' },
        chagrin: { by: 'C', aim: 'rien : le vide, ou une chose qui rappelle', mods: [], aud: 'il est ailleurs' },
        amour: { by: 'C', aim: 'la personne aimée', mods: ['les yeux sur cible'], aud: 'il ne voit qu’elle' },
        inquietude: { by: 'C', aim: 'la porte', mods: [], aud: 'il guette quelque chose' },
      } },
    soustexte: { n: 'Sous-texte', c: '#ff7a6b', ok: false, from: 'Stranger’s Pawn : « I grow tired of it sometimes »',
      porte: 'Répond « tout de suite », sur le sujet de la question, mais la réponse vise l’autre',
      faut: 'P sait une vérité sur celui qui demande (ou sur ce dont on parle) ; une question neutre qui peut porter deux sens',
      by: {
        agenda: { by: 'J', aim: 'celui qui demande', mods: ['tout de suite', 'les yeux sur cible'], aud: 'pourquoi si sombre ? c’est sur lui ?', audSait: 'il le lui dit en face, et l’autre n’entend rien' },
        chagrin: { by: 'C', aim: 'le disparu', mods: ['tout de suite'], aud: 'il parle de quelqu’un qu’il a perdu' },
        amour: { by: 'C', aim: 'celui qui demande', mods: ['les yeux sur cible'], aud: 'c’est une déclaration ?' },
        menace: { by: 'C', aim: 'celui qui demande (un avertissement en conseil)', mods: ['tout de suite', 'les yeux sur cible'], aud: 'c’est une menace' },
      } },
    ensaittrop: { n: 'Il en sait trop', c: '#ffd60a', ok: false, from: 'proposé (C), pas dans le breakdown',
      porte: 'Dit un fait sur l’autre que l’autre ne lui a jamais dit (son nom, une habitude)',
      faut: 'P sait ce fait ; l’autre l’entend forcément : c’est le dernier signe, et l’autre a remarqué',
      by: { agenda: { by: 'C', aim: 'la cible de l’agenda', mods: [], aud: 'il le connaît : depuis quand ?', audSait: 'il vient de se trahir' } } },
    esquive: { n: 'Esquive', c: '#7c8594', ok: false, todo: true, from: 'à définir (Justin) : ce que fait P quand on le remarque',
      porte: 'Répond « tout de suite » à côté, puis refait le prétexte (joue son tour)', faut: 'l’autre a remarqué un signe',
      by: { agenda: { by: 'C', aim: 'remettre le prétexte devant', mods: ['tout de suite'], aud: 'il cache quelque chose', audSait: 'il se rattrape' } } },
  };
  // le réglage d'une technique pour une intention ; null si cette technique ne sert pas cette intention
  const useTech = (id, intent) => { const t = TECHS[id], b = t && t.by[intent]; return b ? { id, n: t.n, ...b } : null; };

  // ===================================================================== 5. LES INTENTIONS
  // Agenda : la seule construite. Les autres sont posées (quelles techniques elles prendraient) pour montrer que les
  // techniques ne lui appartiennent pas.
  const INTENTIONS = {
    agenda: {
      n: 'Agenda', long: 'Montrer que quelqu’un a peut-être un agenda', ok: false, from: 'Justin, Stranger’s Pawn (le nom et le besoin : « Showing that someone may have an agenda is important »)',
      aim: 'Le public se demande ce que P veut vraiment. S’il le sait déjà : il attend que l’autre comprenne (ironie).',
      but: {
        fil: 'un fil ❓ (question) ou ⚔️ (ligne de désir) dont la réponse est ce que P veut en cachette',
        moves: { 'ne sait pas': ['open', 'seed', 'clue', 'glimpse'], sait: ['raise', 'approach'] },
        rappel: 'remind : un seul signe, déjà planté (la phase « rappel » de la technique longue)',
        paie: 'un paiement prévu, plus tard : 💡 réponse, 🎁 payé ou 🔄 tout revient',
      },
      quandPas: [
        ['rien de caché', 'P n’a rien à cacher : ses signes mentiraient au public.'],
        ['pas de paiement', 'Aucune scène où ça sort : un mystère vide casse la confiance.'],
        ['c’est la révélation', 'La scène où ça sort : trop tard pour des signes ; c’est le paiement (plus tard).'],
        ['le fil veut qu’on voie', 'Le fil demande qu’on VOIE ce qu’il veut (🎯 veut) : Agenda le cache.'],
        ['la cible est ordinaire', 'P a une raison connue de regarder sa cible (elle habite en haut et regarde l’escalier) : pas un signe.'],
      ],
      entrees: [
        ['P', 'qui (fiche : humeur), d’où il vient (le monde), ce qu’il veut en cachette'],
        ['cible', 'une personne présente (Q) ou une chose du lieu'],
        ['secret', 'ce que P veut (jamais dit) · ce qu’il sait sur Q (permet Sous-texte, Il en sait trop)'],
        ['fil', 'le fil, le mouvement de cette scène, où ça paie'],
        ['lieu', 'sa fiche : les entrées, les activités (à tours ?), les choses'],
        ['public', 'ne sait pas (curiosité + tension) · sait (tension, ironie)'],
        ['remarque', 'Q remarque-t-il ?'],
        ['signes', 'auto · subtil (2) · un nombre (2 à 4)'],
      ],
      signes: ['regard', 'retard', 'soustexte', 'inattention', 'ensaittrop'],
      regles: [
        ['exige', 'P veut quelque chose, caché, ≠ le prétexte ; un paiement est prévu'],
        ['d’abord', 'P donne le prétexte (une activité que le lieu offre), avant tout signe'],
        ['puis', '2 à 4 signes, jamais deux de suite (une action de l’autre entre deux)'],
        ['si', 'P sait une vérité sur Q → Sous-texte possible ; il vient après une hésitation si elle existe (le contraste)'],
        ['si', 'P est calme → pas de Retard : ses signes sont dans ce qu’il fait, pas dans comment il répond'],
        ['si', 'l’activité se suit (à tours, ou une chope) → Inattention, en dernier (elle coiffe les autres)'],
        ['si', 'la cible est une chose → les signes visent la chose ; pas de Sous-texte'],
        ['mais si', 'Q remarque → les signes s’arrêtent ; P esquive (et le monde garde que Q soupçonne)'],
        ['sauf si', 'subtil → 2 signes, écartés, et P répond vrai le reste du temps'],
        ['toujours', 'Il en sait trop seulement si on le demande, en dernier : Q l’entend forcément'],
        ['effet', 'le public ne sait pas → curiosité + tension · il sait → tension (ironie)'],
      ],
      later: 'Plus tard (la technique longue) : rappel (un signe revient, un seul) → paiement (ça sort de côté, un geste confirme, un signe revient avec son sens). Le monde garde quels signes ont été plantés.',
    },
    chagrin: { n: 'Chagrin', todo: true, aim: 'Le public sent que P porte une perte qu’il ne dit pas.', signes: ['regard', 'retard', 'inattention', 'soustexte'] },
    amour: { n: 'Amour caché', todo: true, aim: 'Le public voit que P aime quelqu’un, avant que l’autre le sache.', signes: ['regard', 'retard', 'inattention', 'soustexte'] },
    inquietude: { n: 'Inquiétude', todo: true, aim: 'Le public sent que P attend quelque chose de mauvais.', signes: ['regard', 'inattention'] },
    menace: { n: 'Menace', todo: true, aim: 'Le public sent que P menace Q sans le dire.', signes: ['regard', 'soustexte'] },
  };

  // ===================================================================== 6. LES EXÉCUTIONS GARDÉES
  // Quand une exécution est bonne (timing, visage), on la garde sur la technique + l'intention + l'action qui la porte.
  // toPiece la rejoue quand ce signe retombe sur la même action. ok: false = proposée par moi, à valider par Justin.
  const EXEC = [
    { id: 'sp-regard', tech: 'regard', intent: 'agenda', on: 'rejoint', ok: false, from: 'Stranger’s Pawn : « He slowly sits looking at J whole time »',
      what: 'Il s’assoit lentement, les yeux sur l’autre ; le plan tient sur son regard.', beats: { move: { face: 'serious' }, sit: { hold: 1800 }, look: { face: 'serious', hold: 2800 } } },
    { id: 'sp-retard', tech: 'retard', intent: 'agenda', on: 'repond', ok: false, from: 'Stranger’s Pawn : « Uhh… 34 »',
      what: 'Un plan muet sur lui avant la réponse (il cherche), puis la réponse.', beats: { pre: { face: 'doubt', hold: 2000 }, say: { face: 'doubt' } } },
    { id: 'sp-soustexte', tech: 'soustexte', intent: 'agenda', on: 'repond', ok: false, from: 'Stranger’s Pawn : « He says no hesitation, and looking at J »',
      what: 'Pas de plan avant (le contraste avec l’hésitation) ; la réplique, froide ; puis l’autre, un temps, sans réponse.', beats: { say: { face: 'cold' }, after: { face: 'doubt', hold: 2200 } } },
    { id: 'sp-inattention', tech: 'inattention', intent: 'agenda', on: 'setait', ok: false, from: 'Stranger’s Pawn : « Its dude time and he hasnt played yet »',
      what: 'Le gobelet en gros plan (c’est son tour), puis le plan tient sur lui, sans bulle.', beats: { insert: { hold: 1800 }, look: { face: 'serious', hold: 3200 } } },
  ];

  // ===================================================================== 7. QUAND : est-ce le bon outil ?
  function choose(req) {
    const f = req.fil || {}, s = req.secret || {}, no = (k, why, instead) => ({ ok: false, k, why, instead });
    const I = INTENTIONS.agenda, pub = req.public === 'sait' ? 'sait' : 'ne sait pas';
    if (!s.veut) return no('rien de caché', 'P n’a rien à cacher : ses signes mentiraient au public.', 'Montrer ce qu’il veut à découvert (🎯 veut) : Dit, Demande.');
    if (f.move === 'want') return no('le fil veut qu’on voie', 'Ce fil demande qu’on VOIE ce qu’il veut (🎯) ; Agenda le cache.', 'Dit / Demande, à découvert.');
    if (['answer', 'pay', 'echo', 'close', 'arrive'].includes(f.move)) return no('c’est la révélation', 'C’est la scène où ça sort : trop tard pour des signes.', 'Le paiement d’Agenda : ça sort de côté, un geste confirme, un signe planté revient (le monde sait lesquels).');
    if (!f.paie) return no('pas de paiement', 'Aucun paiement prévu : un mystère vide casse la confiance.', 'Prévoir la scène où ça sort (💡 réponse, 🎁 payé) ; ou montrer une humeur (Chagrin, Inquiétude), qui n’a pas besoin d’être payée.');
    if (f.move === 'remind') return { ok: true, intent: 'agenda', phase: 'rappel', why: 'Le fil revient (🔔 rappel) : un seul signe, un de ceux plantés.' };
    if (!I.but.moves[pub].includes(f.move)) return no('pas ce mouvement', `Le mouvement « ${f.move} » ne se fait pas avec Agenda quand le public ${pub}.`, `Agenda sert : ${I.but.moves[pub].join(', ')}.`);
    return { ok: true, intent: 'agenda', phase: 'plante', why: `Le fil « ${f.q || f.id} » doit bouger (${f.move}) ; P cache ce qu’il veut ; ça paie plus tard (${f.paie}).` };
  }

  // ===================================================================== 8. CONSTRUIRE
  // req : { id, lieu, P: {id, n, humeur}, Q: {id, n}, cible: 'Q' | une chose, secret: {veut, surQ}, fil: {id, kind, q, move,
  //   paie}, public, remarque, signes, avec: [techniques demandées], fin: 'part' | 'reste', vient, raison, faits: [...] }
  function build(req, W) {
    W = W || world();
    const L = LIEUX[req.lieu], J = [], read = [], wrote = [], steps = [], say = (k, t) => J.push({ k, t });
    const r = { req, cast: { P: req.P, Q: req.Q }, lieu: req.lieu, steps, journal: J, read, wrote, lanes: [], signs: [] };
    if (!L) { r.ok = false; r.refus = { k: 'lieu', why: 'Lieu inconnu : ' + req.lieu }; return r; }
    const ch = choose(req); r.choice = ch;
    if (!ch.ok) { r.ok = false; r.refus = ch; say('quand', `Pas Agenda : ${ch.why} → ${ch.instead}`); return r; }
    say('quand', ch.why);
    const pub = req.public === 'sait' ? 'sait' : 'ne sait pas', P = req.P.id, Q = req.Q.id, ids = { P, Q };
    const cibleQ = !req.cible || req.cible === 'Q', cible = cibleQ ? 'Q' : req.cible;

    // -- le monde : les faits que la demande apporte, puis d'où vient P
    for (const f of req.faits || []) { const w = W.put({ ...f, src: 'R', scene: req.id }); if (w) { wrote.push(w); say('monde', `Écrit (la demande) : ${f.s} ${f.k} = ${f.v}${f.note ? ' — ' + f.note : ''}.`); } }
    let hab = W.get(P, 'habite');
    if (req.vient && (!hab || hab.v !== req.vient)) {
      if (req.raison) { const w = W.put({ s: P, k: 'habite', v: req.vient, src: 'R', scene: req.id, note: req.raison }); wrote.push(w); hab = w; say('monde', `La demande le fait venir de « ${req.vient} » avec une raison (${req.raison}) : écrit, ça remplace l’ancien fait.`); }
      else say('monde', `La demande le fait venir de « ${req.vient} », mais le monde dit ${hab ? `« ${hab.v} » (${SRC[hab.src]}${hab.scene ? ', scène ' + hab.scene : ''})` : 'rien'} et elle ne donne pas de raison : on garde le monde.`);
    }
    if (hab) { read.push(hab); say('monde', `Lu : ${req.P.n} habite « ${hab.v} » (${SRC[hab.src]}${hab.scene ? ', scène ' + hab.scene : ''}).`); }
    else { const w = W.put({ s: P, k: 'habite', v: 'ailleurs', src: 'D', scene: req.id, note: 'rien ne dit qu’il vit ici : la valeur qui engage le moins' }); wrote.push(w); hab = w; say('monde', `${req.P.n} : rien dans le monde. Déduit « ailleurs » (il n’habite pas ici : ça n’engage à rien) et écrit, pour la prochaine fois.`); }
    const via = entreeVers(L, hab.v);
    say('entrée', `Arrive : par ${L.entrees[via].n}, parce qu’il habite « ${hab.v} ».`);

    // -- la cible : une chose ordinaire pour lui n'est pas un signe
    if (!cibleQ) {
      if (!L.choses.includes(cible)) { r.ok = false; r.refus = { k: 'cible', why: `« ${cible} » n’est pas une chose de ${L.n}.`, instead: 'Choisir dans : ' + L.choses.join(', ') }; say('cible', r.refus.why); return r; }
      const o = L.ordinaire[cible], f = o && W.get(P, o[0]);
      if (f && f.v === o[1]) { read.push(f); r.ok = false; r.refus = { k: 'la cible est ordinaire', why: `${req.P.n} ${o[0]} « ${o[1]} » (${SRC[f.src]}) : regarder ${cible} est normal pour elle, ce n’est pas un signe.`, instead: 'Viser une personne (Q), ou une autre chose du lieu.' }; say('cible', r.refus.why); return r; }
    }

    // -- le prétexte : une activité que le lieu offre. Avec une personne : rejoindre son activité (à tours si le lieu en a une)
    const actOf = (k) => L.acts[k];
    let pre, spot;
    if (cibleQ) { pre = Object.keys(L.acts).find((k) => L.acts[k].turns) || Object.keys(L.acts).find((k) => L.acts[k].rejoindre); spot = Object.keys(L.spots).find((sp) => L.spots[sp].acts.includes(pre)); }
    else { pre = Object.keys(L.acts).find((k) => L.acts[k].prend) || Object.keys(L.acts)[0]; spot = Object.keys(L.spots).find((sp) => L.spots[sp].acts.includes(pre) && !L.spots[sp].acts.some((a) => L.acts[a].turns)) || Object.keys(L.spots)[0]; }
    const A = actOf(pre);
    say('prétexte', `${A.n} (${L.spots[spot].n}) : ${cibleQ ? (A.turns ? 'une activité à tours que Q mène ; P demande à en être' : 'P la partage avec Q') : 'la cible est une chose ; P a une raison d’être là : ' + A.n}.`);

    // -- les signes possibles, et pourquoi pas les autres
    const hum = (req.P.humeur || '').toLowerCase(), calme = /calme/.test(hum), av = req.avec || [];
    const can = {
      regard: [true, ''],
      retard: [!calme, 'P est calme : il ne se trahit pas en hésitant'],
      soustexte: [!!(req.secret && req.secret.surQ) && cibleQ, !cibleQ ? 'la cible est une chose' : 'P ne sait rien sur Q'],
      inattention: [!!(A.turns || A.trace), `${A.n} ne se suit pas (ni tours, ni trace) : rien à « ne pas faire »`],
      ensaittrop: [!!(req.secret && req.secret.surQ) && cibleQ && av.includes('ensaittrop'), av.includes('ensaittrop') ? 'P ne sait rien sur Q' : 'pas demandé (le plus fort : Q l’entend forcément)'],
    };
    for (const [k, [ok, why]] of Object.entries(can)) if (!ok) say('signes', `Pas ${TECHS[k].n} : ${why}.`);
    const avail = Object.keys(can).filter((k) => can[k][0]);
    const subtil = req.signes === 'subtil';
    let want = typeof req.signes === 'number' ? req.signes : subtil ? 2 : ch.phase === 'rappel' ? 1 : /anx|nerv|tendu/.test(hum) ? 4 : 3;
    // le plus faible d'abord pour subtil ; sinon : le regard, puis ce qui paiera (Sous-texte), puis le retard, puis l'inattention
    const order = subtil ? ['regard', 'inattention', 'retard', 'soustexte'] : ['regard', 'soustexte', 'retard', 'inattention', 'ensaittrop'];
    let pick = order.filter((k) => avail.includes(k));
    if (av.includes('ensaittrop') && avail.includes('ensaittrop')) pick = ['ensaittrop', ...pick.filter((k) => k !== 'ensaittrop')];
    if (ch.phase === 'rappel') { const pl = W.get(req.fil.id, 'planté'); const was = pl ? pl.v.split(',') : []; if (pl) read.push(pl); pick = was.filter((k) => avail.includes(k)).slice(0, 1); if (!pick.length) pick = ['regard']; say('rappel', pl ? `Planté avant (scène ${pl.scene}) : ${was.map((k) => TECHS[k].n).join(', ')}. Un seul revient : ${TECHS[pick[0]].n}.` : 'Rien de planté dans le monde : on rappelle par le regard.'); }
    want = Math.max(ch.phase === 'rappel' ? 1 : 2, Math.min(4, want));
    let use = pick.slice(0, want);
    if (use.length < want) say('signes', `Il en voulait ${want}, le contexte en offre ${use.length}.`);
    if (ch.phase !== 'rappel' && use.length < 2) { r.ok = false; r.refus = { k: 'pas assez de signes', why: 'Moins de 2 signes possibles ici : le public ne verrait qu’un geste.', instead: 'Changer de lieu (une activité à tours), ou donner à P quelque chose qu’il sait sur Q.' }; say('signes', r.refus.why); return r; }
    // dans la chaîne, l'ordre suit la logique : le regard en entrant, le retard à la première question, le sous-texte après
    // (le contraste), l'inattention en dernier (elle coiffe), il-en-sait-trop tout à la fin (Q l'entend)
    const seq = ['regard', 'retard', 'soustexte', 'inattention', 'ensaittrop'];
    use = seq.filter((k) => use.includes(k));
    say('signes', `${use.length} signe${use.length > 1 ? 's' : ''} : ${use.map((k) => TECHS[k].n).join(' → ')}${subtil ? ' (subtil : les plus faibles, écartés)' : ''}.`);

    // -- la chaîne : chaque action passe par check (possible ?) puis apply (ce qu'elle change)
    const st = { here: {}, wait: {}, from: {}, ask: {}, ok: {}, act: null, chope: {} };
    const role = (x) => (x === 'P' || x === 'Q' ? ids[x] : x);
    const push = (x) => {
      const y = { ...x, who: role(x.who), to: role(x.to) }, A2 = ACTS[x.a], bad = A2.check(st, y, L);
      if (bad) { x.bad = bad; say('impossible', `#${steps.length + 1} ${A2.n} : ${bad}`); } else A2.apply(st, y, L);
      steps.push(x); return x;
    };
    st.here[Q] = spot;   // Q est déjà là, à l'endroit du prétexte (un client : rien de plus n'est supposé)
    const intent = 'agenda', T = (k) => useTech(k, intent), audOf = (t) => (pub === 'sait' ? t.audSait || t.aud : t.aud);
    const sign = (k, extra) => { const t = T(k), n = use.indexOf(k) + 1; return { tech: k, hit: { agenda: ['●', `S${n} ${t.n.toLowerCase()}`], [k]: ['●', extra || t.n.toLowerCase()] }, aud: audOf(t), mods: t.mods.map((m) => [m.replace('cible', cibleQ ? 'Q' : cible), k]) }; };
    const filler = (why) => { if (A.turns && st.act && st.act.turn === Q) push({ a: 'fait', who: 'Q', act: pre, op: 'joue', what: A.joue, why }); else push({ a: 'questionne', who: 'Q', to: 'P', what: L.neutre === 'd’où il vient' ? 'ce qu’il fait dans le coin' : L.neutre, why }); };
    const lastIsSign = () => { const s = steps[steps.length - 1]; return !!(s && s.hit && s.hit.agenda && /^S/.test(s.hit.agenda[1])); };
    let noticed = false, signsDone = 0;

    if (ch.phase === 'rappel') {
      // rappel : P est là, le signe planté revient une fois
      push({ a: 'arrive', who: 'P', via, why: `par ${L.entrees[via].n} (le monde)` });
      const k = use[0], s = sign(k, 'revient');
      s.hit.agenda = ['●', 'rappel : ' + TECHS[k].n.toLowerCase()];
      if (k === 'regard') push({ a: 'regarde', who: 'P', to: cibleQ ? 'Q' : cible, ...s, why: 'le signe planté revient, un seul' });
      else if (k === 'inattention') push({ a: 'setait', who: 'P', ...s, why: 'le signe planté revient' });
      else { push({ a: 'questionne', who: 'Q', to: 'P', what: L.neutre }); push({ a: 'repond', who: 'P', what: 'sur le sujet, mais c’est sur Q', ...s }); }
    } else {
      // 1. avant qu'il arrive : l'activité existe (Inattention a besoin qu'on sache à qui c'est le tour)
      if (cibleQ && A.turns) push({ a: 'fait', who: 'Q', act: pre, op: 'installe', what: A.installe + ', ' + L.spots[spot].n, hit: use.includes('inattention') ? { inattention: ['○', 'une activité à tours'] } : {}, why: 'le prétexte doit exister avant (on saura à qui c’est le tour)' });
      // 2. il arrive (l'entrée vient du monde)
      push({ a: 'arrive', who: 'P', via, why: `par ${L.entrees[via].n} : il habite « ${hab.v} »` });
      // 3. le prétexte, d'abord
      if (cibleQ) {
        push({ a: 'questionne', who: 'P', to: 'Q', what: A.rejoindre || 's’il peut se joindre', join: true, hit: { agenda: ['●', 'le prétexte'] }, aud: '', why: 'règle : le prétexte d’abord, avant tout signe' });
        push({ a: 'repond', who: 'Q', what: A.accord || 'oui', oui: true });
        const s = use.includes('regard') ? sign('regard', 'les yeux sur Q') : {};
        if (use.includes('regard') && /anx|nerv|tendu/.test(hum)) s.mods.push(['lentement', 'regard']);
        push({ a: 'rejoint', who: 'P', to: 'Q', what: L.spots[spot].n.replace(/^à une/, 'à sa').replace(/^sur le/, 'sur son'), ...s, why: use.includes('regard') ? 'S1 posé sur un mouvement qu’il doit faire de toute façon : le regard se voit sans action de plus' : 'il s’installe' });
        if (use.includes('regard')) signsDone++;
      } else {
        push({ a: 'rejoint', who: 'P', to: spot, what: L.spots[spot].n });
        push({ a: 'fait', who: 'P', act: pre, op: 'prend', what: A.prend, hit: { agenda: ['●', 'le prétexte'] }, why: 'règle : le prétexte d’abord' });
        if (use.includes('regard')) { if (lastIsSign()) filler(); const s = sign('regard', 'sur ' + cible); s.mods = [['lentement', 'regard']]; push({ a: 'regarde', who: 'P', to: cible, ...s, why: 'la cible est une chose : le regard va sur elle' }); signsDone++; }
      }
      // 4. Q parle, P répond : le retard, puis le sous-texte ; Q remarque peut tout arrêter
      const stopIfNoticed = () => {
        if (noticed) return true;   // déjà remarqué : plus aucun signe
        if (!req.remarque || signsDone < 2) return false;
        noticed = true;
        push({ a: 'questionne', who: 'Q', to: 'P', what: 's’ils se connaissent', hit: { agenda: ['■', 'Q remarque : les signes s’arrêtent'] }, aud: 'Q l’a remarqué', why: 'règle : si Q remarque, les signes s’arrêtent' });
        const e = useTech('esquive', intent);
        push({ a: 'repond', who: 'P', what: 'à côté', mods: [['tout de suite', 'esquive']], tech: 'esquive', hit: { esquive: ['●', 'il esquive'] }, aud: audOf(e), why: 'Esquive (à définir) : il répond à côté' });
        if (A.turns && st.act) { if (st.act.turn === Q) push({ a: 'fait', who: 'Q', act: pre, op: 'joue', what: A.joue }); push({ a: 'fait', who: 'P', act: pre, op: 'joue', what: A.joue + ', cette fois', tech: 'esquive', hit: { esquive: ['●', 'il refait semblant'] }, aud: 'il fait semblant maintenant', why: 'Esquive : il remet le prétexte devant' }); }
        const left = use.filter((k) => !steps.some((x) => x.tech === k));
        if (left.length) say('remarque', `Q a remarqué : ${left.map((k) => TECHS[k].n).join(', ')} n’ont pas lieu.`);
        return true;
      };
      if (use.includes('retard') && !stopIfNoticed()) {
        push({ a: 'questionne', who: 'Q', to: 'P', what: A.simple, hit: { retard: ['○', 'une question simple'] } });
        push({ a: 'repond', who: 'P', what: 'évasif', ...sign('retard', 'il répond tard'), why: 'S2 : une question simple, une réponse tard' });
        signsDone++;
      } else if (subtil && !noticed) { push({ a: 'questionne', who: 'Q', to: 'P', what: A.simple }); push({ a: 'repond', who: 'P', what: 'vrai', why: 'subtil : il répond vrai, rien ne dépasse' }); }
      if (use.includes('soustexte') && !stopIfNoticed()) {
        push({ a: 'questionne', who: 'Q', to: 'P', what: L.neutre + ' (une question neutre)', hit: { soustexte: ['○', 'la question neutre'] } });
        const s = sign('soustexte', 'la réponse vise Q');
        if (use.includes('retard')) s.hit.soustexte[1] = 'tout de suite, contre le retard d’avant';
        push({ a: 'repond', who: 'P', what: 'sur le sujet, mais c’est sur Q', ...s, why: use.includes('retard') ? 'Sous-texte après le retard : la réponse sûre tranche avec l’hésitation' : 'Sous-texte : P sait une vérité sur Q' });
        signsDone++;
      }
      if (subtil && !noticed && use.length === 2 && !use.includes('soustexte')) { push({ a: 'questionne', who: 'Q', to: 'P', what: L.neutre }); push({ a: 'repond', who: 'P', what: 'vrai', why: 'subtil : écartés' }); }
      if (use.includes('inattention') && !stopIfNoticed()) {
        const s = sign('inattention', A.turns ? TECHS.inattention.formes.tour.what : TECHS.inattention.formes.chope.what);
        if (A.turns) { if (st.act && st.act.turn === Q) push({ a: 'fait', who: 'Q', act: pre, op: 'joue', what: A.joue, hit: { inattention: ['○', 'le tour passe à P'] } }); }
        else if (lastIsSign()) filler('le temps passe : sa chope devrait baisser');
        if (!cibleQ) s.mods = [];
        push({ a: 'setait', who: 'P', what: A.turns ? 'c’est son tour : il ne joue pas' : A.trace, ...s, why: A.turns ? 'Inattention, forme « tour » : c’est son tour, il ne fait pas le prétexte' : 'Inattention, forme « chope » (proposée) : le prétexte reste intact' });
        signsDone++;
      }
      if (use.includes('ensaittrop') && !noticed) {
        if (lastIsSign()) filler();
        push({ a: 'dit', who: 'P', to: 'Q', what: 'un fait sur Q que Q ne lui a jamais dit', ...sign('ensaittrop', 'il sait ce qu’il ne devrait pas'), why: 'Il en sait trop : le dernier signe, Q l’entend' });
        push({ a: 'setait', who: 'Q', what: 'il a entendu', mods: [['les yeux sur P', 'ensaittrop']], hit: { ensaittrop: ['○', 'Q l’a entendu'] }, aud: 'il a compris quelque chose', why: 'Q l’entend forcément' });
        noticed = true; signsDone++;
      }
      stopIfNoticed();
      // 5. la fin : il reste, ou il part (par où il est venu : le monde)
      if (req.fin === 'part') {
        const sans = use.includes('inattention') && !noticed ? ' ' + A.sans : '';
        push({ a: 'part', who: 'P', via, what: sans.trim(), hit: sans ? { inattention: ['●', 'il part ' + A.sans] } : {}, why: `par ${L.entrees[via].n} : il retourne « ${hab.v} »` });
      }
    }

    // -- ce que le monde garde
    if (noticed) { const w = W.put({ s: Q, k: 'soupçonne', v: `${req.P.n} cache quelque chose`, src: 'D', scene: req.id, note: 'Q a remarqué un signe : la prochaine scène en tient compte' }); if (w) { wrote.push(w); say('monde', `Écrit : ${req.Q.n} soupçonne ${req.P.n}.`); } }
    const planted = use.filter((k) => steps.some((x) => x.tech === k));
    if (ch.phase !== 'rappel' && req.fil && req.fil.id) { const w = W.put({ s: req.fil.id, k: 'planté', v: planted.join(','), src: 'D', scene: req.id, note: 'les signes plantés : le rappel et le paiement les retrouveront' }); if (w) wrote.push(w); }

    // -- les pistes (Agenda + chaque technique qui apparaît), les signes, le but, les contraintes
    r.lanes = ['agenda']; for (const x of steps) for (const k of Object.keys(x.hit || {})) if (!r.lanes.includes(k)) r.lanes.push(k);
    r.signs = steps.map((x, i) => (x.hit && x.hit.agenda && /^S\d|^rappel/.test(x.hit.agenda[1]) ? i + 1 : 0)).filter(Boolean);
    const preIdx = steps.findIndex((x) => x.hit && x.hit.agenda && x.hit.agenda[1] === 'le prétexte') + 1;
    const mv = req.fil.move, at = mv === 'open' ? r.signs[1] : mv === 'raise' || mv === 'approach' ? r.signs[r.signs.length - 1] : r.signs[0];
    r.goal = { fil: req.fil, move: mv, at, how: mv === 'open' ? 'au 2e signe, la question existe : deux choses qui ne collent pas au prétexte' : mv === 'seed' ? 'le 1er signe, glissé, personne ne le relève' : mv === 'glimpse' ? 'le 1er signe que Q ne voit pas' : mv === 'clue' ? 'chaque signe est une pièce' : 'le dernier signe : on attend que Q comprenne' };
    r.eng = pub === 'sait' ? ['tension (ironie)'] : ['curiosité', 'tension'];
    r.contraintes = (req.contraintes || []).map((c) => {
      if (c.k === 'ignore') { const told = steps.some((x) => x.a === 'dit' && /secret|ce qu’il veut/.test(x.what || '')); return { t: c.t, ok: !told, why: told ? 'un Dit le révèle' : noticed ? 'Q soupçonne, mais ne sait pas' : 'rien ne le lui dit' }; }
      return { t: c.t, ok: true, why: '' };
    });
    r.check = {
      possible: steps.every((x) => !x.bad),
      pretexteAvant: preIdx > 0 && r.signs.every((i) => i > preIdx),
      nombre: ch.phase === 'rappel' ? r.signs.length === 1 : r.signs.length >= 2 && r.signs.length <= 4,
      ecartes: r.signs.every((x, k) => !k || x - r.signs[k - 1] > 1),
      but: !!at,
      contraintes: r.contraintes.every((c) => c.ok),
      chaqueActionServie: steps.every((x) => x.why || x.hit || x.a === 'repond' || x.a === 'questionne'),
    };
    if (ch.phase === 'rappel') r.check.pretexteAvant = true;
    r.ok = true; r.noticed = noticed; r.via = via; r.pre = pre; r.spot = spot; r.planted = planted;
    return r;
  }

  // ===================================================================== 9. LES MOTS : le prompt pour l'IA
  const nm = (r, x) => (x === 'P' || x === 'Q' ? r.cast[x].n : x);
  const MODTXT = { tard: 'LATE: he hesitates, his mind elsewhere (a held beat, then a short answer; “Euh…” is allowed)', 'tout de suite': 'RIGHT AWAY: no hesitation at all, it contrasts with before', lentement: 'SLOWLY', 'sans le regarder': 'without looking at him' };
  function lineOf(r, x, i) {
    const who = nm(r, x.who), to = x.to ? nm(r, x.to) : '', mods = (x.mods || []).map(([m]) => (MODTXT[m] || (/^les yeux sur/.test(m) ? 'his eyes on ' + nm(r, m.replace('les yeux sur ', '')) : m))).join('; ');
    const what = String(x.what || '').replace(/\bQ\b/g, r.cast.Q.n).replace(/\bP\b/g, r.cast.P.n);
    const ent = x.via ? LIEUX[r.lieu].entrees[x.via].n : '';
    const V = { arrive: `${who} ARRIVES by ${ent}`, part: `${who} LEAVES by ${ent}${what ? ' (' + what + ')' : ''}`, rejoint: `${who} JOINS ${to || what} ${to ? '(' + what + ')' : ''}`, questionne: `${who} ASKS ${to}: ${what}`, repond: `${who} ANSWERS (${what})`, dit: `${who} TELLS ${to}: ${what}`, demande: `${who} ASKS ${to} TO: ${what}`, regarde: `${who} LOOKS at ${to}`, setait: `${who} IS SILENT: ${what}`, fait: `${who} DOES: ${what}`, touche: `${who} TOUCHES ${to}: ${what}`, evenement: `EVENT: ${what}` };
    const aud = x.aud ? ` → the audience must feel: « ${String(x.aud).replace(/\bQ\b/g, r.cast.Q.n)} » (never say it)` : '';
    return `${i + 1}. ${V[x.a]}${mods ? ' — ' + mods : ''}${aud}`;
  }
  function toPrompt(r) {
    const L = LIEUX[r.lieu], q = r.req, idle = Object.entries(L.idle).map(([k, v]) => `${L.spots[k] ? L.spots[k].n : k}: ${v.join(', ')}`).join(' · ');
    return `You write the WORDS of one short scene of a visual story, in French. The scene is already decided, action by action: you only give each action its words. Reply with the JSON only.

PLACE: ${L.n}. ${idle ? 'If someone is silent, the place offers: ' + idle + ' (pick one if it helps, or nothing).' : ''}
PEOPLE:
- ${r.cast.P.n}${q.P.humeur ? ' (' + q.P.humeur + ')' : ''}. What he really wants (SECRET: never said, never hinted in words beyond the actions below): ${q.secret.veut}.${q.secret.surQ ? ` What he knows about ${r.cast.Q.n} (never said): ${q.secret.surQ}.` : ''}
- ${r.cast.Q.n}. He knows nothing of this.
THE AUDIENCE ${q.public === 'sait' ? 'ALREADY KNOWS what ' + r.cast.P.n + ' wants: play the irony, ' + r.cast.Q.n + ' must not see it.' : 'DOES NOT KNOW what ' + r.cast.P.n + ' wants: it must start wondering, and never get the answer here.'}

THE ACTIONS (in this order, nothing added, nothing removed):
${r.steps.map((x, i) => lineOf(r, x, i)).join('\n')}

RULES
1. A spoken action (ASKS, ANSWERS, TELLS) = one line, cut into 1 to 3 short bubbles (« Okay. » / « I come out. »). Never many words at once.
2. A body action (JOINS, LOOKS, IS SILENT, DOES, ARRIVES, LEAVES) = a narration of 60 characters at most, present tense, only what a picture does not already show. Often nothing.
3. The pretext is innocent and short. The signs are never explained: nobody says « tu me fixes », nobody says why.
4. An answer « on the topic but about him » stays literally on the topic of the question (heard alone, it is just a dark answer), and it is aimed at the one who asked.
5. A face for each action, from: neutral, smile, amused, serious, cold, doubt, suspicious, worried, hurt, surprised, threat.

FORMAT
{"title": "...", "open": "one narration for the first picture (place, time), 60 characters at most",
 "lines": {"1": {"narr": "...", "face": "..."}, "3": {"bubbles": ["...", "..."], "face": "..."}, ...}}
Keys = the action numbers. Every spoken action needs "bubbles".`;
  }

  // ===================================================================== 10. LA PIÈCE : ce que le lecteur joue
  // Déterministe : la chaîne + les mots → les temps de MISE (mise-data.js : la table s1–s4, d1, l'aparté a1/a2). Les temps
  // gardés (EXEC) donnent le timing et les visages quand leur signe retombe sur la même action.
  function toPiece(r, words) {
    const L = LIEUX[r.lieu], S = L.stage; if (!S) return null;
    const w = (words && words.lines) || {}, P = r.cast.P.id, Q = r.cast.Q.id, id = (x) => (x === 'P' ? P : x === 'Q' ? Q : null);
    const atTable = r.spot === 'table', seats = atTable ? S.table : S.comptoir, beats = [];
    const exec = (x) => EXEC.find((e) => x.tech === e.tech && e.on === x.a && e.intent === 'agenda');
    const inserts = [];
    beats.push({ shot: 'salle', narr: (words && words.open) || S.salle });
    r.steps.forEach((x, i) => {
      const wd = w[i + 1] || {}, who = id(x.who), to = id(x.to), e = exec(x), eb = (e && e.beats) || {}, face = wd.face || undefined;
      let marked = false;
      const B = (b, k) => { const o = { ...b, ...(eb[k] || {}) }; if (e && !marked) { o.ex = e.id; marked = true; } if (wd.face && k !== 'pre' && k !== 'after' && k !== 'insert') o.face = wd.face; for (const kk of Object.keys(o)) if (o[kk] === undefined) delete o[kk]; beats.push(o); };
      const says = () => (wd.bubbles || []).forEach((t, k) => B({ who, to: to || (who === P ? Q : P), face, text: t }, k ? 'say2' : 'say'));
      switch (x.a) {
        case 'arrive': B({ do: 'enter', who, to: [S.debout], from: S.cote[x.via], face, narr: wd.narr || '' }, 'enter'); break;
        case 'part': if (wd.narr) B({ do: 'look', who, face, narr: wd.narr }, 'look'); B({ do: 'exit', who }, 'exit'); break;
        case 'rejoint': B({ do: 'move', who, to: [seats[1]], face, narr: '' }, 'move'); if (atTable) B({ do: 'sit', who }, 'sit');
          if ((x.mods || []).some(([m]) => /^les yeux sur/.test(m))) B({ do: 'look', who, at: Q, face, narr: wd.narr || '' }, 'look'); else if (wd.narr) B({ do: 'look', who, face, narr: wd.narr }, 'look'); break;
        case 'questionne': case 'dit': case 'demande': says(); break;
        case 'repond': if ((x.mods || []).some(([m]) => m === 'tard')) B({ do: 'look', who, face: 'doubt', narr: wd.narr || '' }, 'pre'); says();
          if (eb.after) B({ do: 'look', who: who === P ? Q : P, at: who, face: undefined, narr: '' }, 'after'); break;
        case 'regarde': B({ do: 'look', who, at: to || undefined, face, narr: wd.narr || '' }, 'look'); break;
        case 'setait': if (x.tech === 'inattention' && r.req.lieu === 'taverne' && LIEUX.taverne.acts[r.pre].insert) { const ins = LIEUX.taverne.acts[r.pre].insert; if (!inserts.includes(ins)) inserts.push(ins); B({ insert: ins, narr: '' }, 'insert'); }
          B({ do: 'look', who, at: (x.mods || []).some(([m]) => /^les yeux sur/.test(m)) ? (who === P ? Q : P) : undefined, face, narr: wd.narr || '' }, 'look'); break;
        case 'fait': { const ins = x.act && L.acts[x.act].insert; if (ins && (x.op === 'installe' || x.op === 'joue') && i < 2) { if (!inserts.includes(ins)) inserts.push(ins); B({ insert: ins, narr: wd.narr || '' }, 'insert'); } else B({ do: 'look', who, face, narr: wd.narr || '' }, 'look'); break; }
        case 'touche': B({ do: 'near', who, to, face, narr: wd.narr || '' }, 'near'); break;
        case 'evenement': B({ shot: 'salle', narr: wd.narr || x.what }, 'event'); break;
      }
    });
    const PR = { gobelet: 'Un gobelet de dés renversé sur une table de taverne en bois ; trois dés.' };
    return {
      title: (words && words.title) || r.req.titre || 'Scène',
      cast: [{ id: Q, name: r.cast.Q.n, sprite: r.cast.Q.sprite || Q, player: Q === 'justin' }, { id: P, name: r.cast.P.n, sprite: r.cast.P.sprite || P }],
      start: { [Q]: seats[0] }, empty: [], inserts: inserts.map((k) => ({ id: k, prop: k, desc: PR[k] || k })),
      beats,
    };
  }

  const api = { MONDE, SRC, world, LIEUX, TY, ACTS, MODS, TECHS, useTech, INTENTIONS, EXEC, choose, build, toPrompt, toPiece };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BLOCS = api;
})(typeof window !== 'undefined' ? window : globalThis);

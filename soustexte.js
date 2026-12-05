// ---- 🎭 Sous-texte : une CATÉGORIE de techniques, en types et en blocs (05/12). Lire BLOCS-PROTOCOLE.md avant d'y toucher.
// Sa demande (05/12, mot pour mot dans BLOCS-SCENE.md) : « Sous-texte est une catégorie avec plusieurs techniques. Par exemple :
// "Ne pas répondre" (et ses attributs qui ne sont pas juste du texte mais des trucs qui s'intègrent dans le système, qui seront
// réutilisés entre scènes) » · « all of those shouldnt just be fking floating text but it should be connected to a system. The open
// loop opens x type of information. Like its fucking code or scratch. Logical. » · « I like these blocs [information bizarrement
// connue de l'autre] » · « shouldnt the kind of technique that u putted in columns next to action blocs juste be like a suite of
// blocs » · « et oui garde l'historique de exactement ce qui a été utilisé ».
//
// Les couches :
//   TYPES     la forme des trous (comme Scratch : un trou n'accepte que son type) : personne, info, événement, boucle, motif…
//   SORTES    la sorte d'une info (qui il est, une habitude, un lien, un passé) : elle décide par quel pont l'info peut sortir et
//             quelle question y touche
//   BOUCLES   les boucles ouvertes, typées : ce qu'elles demandent, ce qui les ferme (FERMETURES)
//   MOTIFS    pourquoi P cache, pourquoi ça fuit (sa liste, 05/12) ; chacun change le jeu (le silence, le regard, la sortie)
//   ROLES, ACTIVITES, PONTS   la SPÉCIFICITÉ (son exemple du pharmacien) : une info bizarrement connue sort pour une raison qui
//             corrèle avec ce qui vient de se passer. Sinon, le bloc ne s'emboîte pas, et le moteur dit pourquoi.
//   BLOCS     les blocs typés, réutilisables (« Mes blocs » de Scratch), faits des 12 actions de blocs.js
//   TECHS     les techniques de la catégorie : quand (histoire, personnage), requiert, effets (calculés), exécution = une SUITE
//             de blocs. Les 10 voies sont rangées dans CATEGORIE ; deux sont construites.
//   monde()   ce que le système sait : personnes (fiches vivantes, motifs), infos (qui sait, le public sait-il), événements (comment
//             on l'a su, pourquoi on l'a fait, qui l'a vu, la trace), boucles (ouvertes, signes, fermées), l'historique exact
//   scene(W, demande)   choisit les techniques par les intentions de la scène, trouve ce qu'elles requièrent (au besoin chez une
//             autre technique), construit la chaîne, calcule les effets, ouvre / relance les boucles, écrit ce qui manquait (D),
//             garde l'historique · fermer(W, boucle, scène) : ferme une boucle avec ce qui est disponible
// by : J = Justin (cité) · C-lu = lu dans ses notes, cadré par moi · C = ma proposition · D = le moteur l'a déduit et l'a écrit.
// Rien ici n'est validé (ok: false) : c'est à lui de dire. Le même code tourne dans le navigateur (window.SOUSTEXTE) et dans node.
(function (root) {
  'use strict';

  // ===================================================================== 1. LES TYPES (la forme des trous)
  const TYPES = {
    perso: { ic: '👤', n: 'une personne' },
    info: { ic: 'ℹ️', n: 'une info du monde : sur qui, de quelle sorte, qui la sait, le public la sait-il' },
    evenement: { ic: '📅', n: 'un événement : qui a fait quoi, pourquoi, qui l’a vu, la trace qu’il laisse' },
    boucle: { ic: '❓', n: 'une boucle ouverte : la question que le public garde, ce qui la fermera' },
    motif: { ic: '💭', n: 'un motif : pourquoi il cache, pourquoi ça fuit (avec « parce que »)' },
    comportement: { ic: '🎲', n: 'ce qu’on vient de lui voir faire, dans l’activité' },
    reputation: { ic: '🏷️', n: 'ce qu’on dit des gens comme lui' },
    replique: { ic: '💬', n: 'ce que l’autre vient de dire, et ce qu’elle touche (un temps, un lieu, une personne)' },
    question: { ic: '❔', n: 'une question qui attend quelqu’un' },
    pont: { ic: '🌉', n: 'pourquoi l’info sort maintenant (contre sa réputation, comme elle, il finit la phrase)' },
  };

  // ===================================================================== 2. LES SORTES D'INFO
  // « The open loop opens x type of information » : la sorte dit par quel pont une info peut sortir (ponts), quelle question
  // banale y touche (q, tu / vous) et ce que Q dit quand il remarque (remarque).
  const SORTES = {
    identite: { by: 'C', n: 'qui il est (son métier, d’où il vient)', ponts: ['contraste', 'accord'],
      q: { vous: 'Vous faites quoi, dans la vie ?', tu: 'Tu fais quoi, en ce moment ?' },
      remarque: (i, tu) => (tu ? `Je t’ai dit que j’étais ${ROLES[i.role].nu} ?` : `Je vous ai dit que j’étais ${ROLES[i.role].nu} ?`) },
    habitude: { by: 'C', n: 'ce qu’il fait, quand, où', ponts: ['echo'],
      q: { vous: 'Vous venez souvent ?', tu: 'T’es là tous les jours ?' }, remarque: (i, tu) => (tu ? 'Comment tu sais ça ?' : 'Comment vous savez ça ?') },
    lien: { by: 'C', n: 'avec qui (un amour, une famille, un complice)', ponts: ['echo'],
      q: { vous: 'Vous êtes marié ?', tu: 'T’as quelqu’un, en ce moment ?' }, remarque: (i, tu) => (tu ? 'Comment tu sais ça ?' : 'Comment vous savez ça ?') },
    passe: { by: 'C', n: 'ce qu’il a fait, avant', ponts: ['echo'],
      q: { vous: 'Vous êtes d’ici ?', tu: 'T’étais où, avant ?' }, remarque: (i, tu) => (tu ? 'Comment tu sais ça ?' : 'Comment vous savez ça ?') },
    secret: { by: 'C', n: 'ce qu’on cache (le fond de l’histoire)', ponts: [], q: null, remarque: null },
  };

  // ===================================================================== 3. LES BOUCLES (typées) et ce qui les ferme
  const BOUCLES = {
    source: { by: 'C', n: 'la source', ic: '🔎', q: (W, b) => `Comment ${W.nomIn(b.qui)} sait-il ${W.info(b.info).que} ?`, ferme: 'un événement : qui a fait quoi', fermetures: ['trace', 'tiers', 'aveu', 'montrer'],
      quand: 'le public ne sait pas comment P l’a su' },
    secret: { by: 'C', n: 'le secret', ic: '❓', q: (W, b) => W.info(b.info).q, ferme: 'une info : la vérité', fermetures: ['trace', 'tiers', 'aveu', 'montrer'],
      quand: 'le public ne sait pas ce que P cache' },
    issue: { by: 'C', n: 'l’issue', ic: '⏳', q: (W, b) => W.info(b.info).issue, ferme: 'un acte : ça sort, ou c’est trop tard', fermetures: ['aveu', 'trace', 'tiers'],
      quand: 'le public sait déjà ce que P cache : la question devient « est-ce que ça va sortir ? »' },
  };
  const FERMETURES = {
    trace: { by: 'C', n: 'une trace', how: 'Q (ou le public) tombe sur une trace de l’événement',
      ok: (W, b) => { const e = b.evt && W.evt(b.evt); return e && e.trace ? [true, `l’événement laisse une trace : ${e.trace}`] : [false, 'l’événement ne laisse pas de trace écrite dans le monde']; } },
    tiers: { by: 'C', n: 'un autre le dit', how: 'quelqu’un d’autre, qui sait, le dit devant Q (ou devant nous)',
      ok: (W, b) => { const e = b.evt && W.evt(b.evt); const t = e && (e.temoins || []).filter((x) => x !== b.qui && x !== b.a); return t && t.length ? [true, `${t.map(W.nom).join(', ')} le sait`] : [false, 'personne d’autre ne le sait']; } },
    aveu: { by: 'C', n: 'il le dit', how: 'P le dit lui-même',
      ok: (W, b, d) => (d && d.phase === 'confrontation' ? [true, 'c’est la confrontation : il n’a plus de raison de cacher'] : [false, 'pas avant la confrontation : il a encore son motif de cacher']) },
    montrer: { by: 'C', n: 'on le montre', how: 'une scène montre l’événement (un retour en arrière)',
      ok: () => [false, 'à décider : le jeu fait-il des retours en arrière ?'] },
  };

  // ===================================================================== 4. LES MOTIFS (sa liste, 05/12)
  // Justin : « Le personnage a une raison d'avoir honte ou de ne pas dire la vérité à 100 % » (cacher) · « une raison de leak
  // cette information aussi (maladresse / arrogance / a besoin de semer le doute à cause de [x]) » (fuir).
  // jeu : ce que le motif change à l'exécution. attache : peut donner de l'attachement (avec les autres conditions, plus bas).
  const MOTIFS = {
    honte: { cote: 'cacher', by: 'J', n: 'la honte', jeu: { regard: 'baisse les yeux', face: 'gêné', sil: 1800, look: 'away' }, sortie: 'retour', attache: true },
    proteger: { cote: 'cacher', by: 'C', n: 'protéger quelqu’un', jeu: { regard: 'regarde ailleurs', face: 'triste', sil: 1600, look: 'away' }, sortie: 'retour', attache: true },
    strategie: { cote: 'cacher', by: 'C', n: 'une stratégie (parler le découvrirait)', jeu: { regard: 'les yeux sur lui', face: 'froid', sil: 2000 }, sortie: 'retour', attache: false },
    peur: { cote: 'cacher', by: 'C', n: 'la peur (de ce que l’autre ferait)', jeu: { regard: 'regarde la porte', face: 'peur', sil: 1500, look: 'away' }, sortie: 'retour', attache: false },
    maladresse: { cote: 'fuir', by: 'J', n: 'la maladresse', dit: { how: 'vite, sans réfléchir', face: 'neutre' }, apres: { sil: 600, how: 'il se rend compte', face: 'peur', look: 'away' } },
    arrogance: { cote: 'fuir', by: 'J', n: 'l’arrogance', dit: { how: 'en souriant', face: 'sourire' }, sortie: 'renvoi' },
    doute: { cote: 'fuir', by: 'J', n: 'semer le doute', dit: { how: 'en jouant, sans lever les yeux', face: 'neutre', look: 'away' }, faut: 'parce que [x]' },
    tester: { cote: 'fuir', by: 'C', n: 'tester (voir s’il réagit)', dit: { how: 'les yeux sur lui', face: 'neutre' } },
    besoin: { cote: 'fuir', by: 'C', n: 'au fond, il veut que ça se sache', dit: { how: 'il commence', face: 'gêné' }, sortie: 'coupe' },
  };

  // ===================================================================== 5. LA SPÉCIFICITÉ : réputations, comportements, ponts
  // Justin (05/12) : « l'[information bizarrement connue de l'autre] doit être révélée pour une raison qui corrèle avec []. Si les
  // pharmaciens ne sont pas réputés pour bien jouer aux dés (s'ils jouent aux dés) alors ça fait du sens. Sinon, non. THIS IS THE
  // KIND OF THING I MEAN BY SPECIFICITY AND WHERE AI GOES WRONG OFTEN. »
  // rep : ce qu'on dit des gens de ce métier, trait par trait (+1 : réputés pour · -1 : réputés pour le contraire). Tout est C.
  const TRAITS = { risque: ['aime le risque', 'évite le risque'], prudence: ['prudent', 'imprudent'], precision: ['précis', 'approximatif'], patience: ['patient', 'pressé'], force: ['fort', 'sans force'], calme: ['calme', 'nerveux'] };
  const ROLES = {
    pharmacien: { by: 'C', un: 'un pharmacien', nu: 'pharmacien', lieu: 'à la pharmacie', rep: { prudence: 1, precision: 1, risque: -1 } },
    comptable: { by: 'C', un: 'un comptable', nu: 'comptable', lieu: 'au bureau', rep: { precision: 1, prudence: 1, risque: -1 } },
    chirurgien: { by: 'C', un: 'un chirurgien', nu: 'chirurgien', lieu: 'au bloc', rep: { precision: 1, calme: 1 } },
    pompier: { by: 'C', un: 'un pompier', nu: 'pompier', lieu: 'à la caserne', rep: { risque: 1, force: 1, calme: 1 } },
    prof: { by: 'C', un: 'un prof', nu: 'prof', lieu: 'à l’école', rep: { patience: 1 } },
    avocat: { by: 'C', un: 'un avocat', nu: 'avocat', lieu: 'au tribunal', rep: {} },
  };
  // ce qu'on voit faire dans une activité, et le trait que ça montre (null = aucun trait : rien à quoi une réputation peut répondre)
  const ACTIVITES = {
    echecs: { by: 'C', n: 'une partie d’échecs', invite: { vous: 'Une partie ?', tu: 'Une partie ?' }, accepte: { vous: 'Allez.', tu: 'Allez.' }, installe: '{Q} place les pièces.',
      relance: { vous: 'Jouez.', tu: 'Joue.' }, joue: '{Q} joue.',
      comportements: {
        attaque: { by: 'C', dit: 'Vous prenez des risques', n: '{Q} sort sa dame au troisième coup.', trait: ['risque', 1] },
        defend: { by: 'C', dit: 'Vous ne laissez rien passer', n: '{Q} protège chaque pièce.', trait: ['prudence', 1] },
        reflechit: { by: 'C', dit: 'Vous prenez votre temps', n: '{Q} réfléchit longtemps avant chaque coup.', trait: ['patience', 1] },
        vite: { by: 'C', dit: 'Vous jouez vite', n: '{Q} joue sans réfléchir.', trait: ['patience', -1] },
        gagne: { by: 'J', dit: 'Vous jouez bien', n: '{Q} prend un fou.', trait: null, note: 'Justin, 05/12 : « Vous jouez bien, pour un pharmacien » ne tient que si les pharmaciens sont réputés mal jouer. Ils ne le sont pas.' },
      } },
    des: { by: 'C', n: 'une partie de dés', invite: { vous: 'Je peux ?', tu: 'Je peux ?' }, accepte: { vous: 'Asseyez-vous.', tu: 'Assieds-toi.' }, installe: '{Q} pousse le gobelet vers lui.',
      relance: { vous: 'À vous de lancer.', tu: 'À toi.' }, joue: '{Q} lance les dés.',
      comportements: {
        mise: { by: 'C', dit: 'Vous misez gros', n: '{Q} pousse toutes ses pièces au milieu.', trait: ['risque', 1] },
        compte: { by: 'C', dit: 'Vous comptez vite', n: '{Q} fait le compte avant que les dés s’arrêtent.', trait: ['precision', 1] },
        arrete: { by: 'C', dit: 'Vous savez vous arrêter', n: '{Q} ramasse ses gains et s’arrête.', trait: ['prudence', 1] },
        chance: { by: 'C', dit: 'Vous avez de la chance', n: '{Q} fait un double six.', trait: null },
      } },
    billard: { by: 'C', n: 'le billard', invite: { vous: 'Une partie ?', tu: 'Une partie ?' }, accepte: { vous: 'Allez.', tu: 'Allez.' }, installe: '{Q} place les boules.',
      relance: { vous: 'À vous.', tu: 'À toi.' }, joue: '{Q} joue.',
      comportements: {
        vise: { by: 'C', dit: 'Vous visez bien', n: '{Q} rentre une boule de loin.', trait: ['precision', 1] },
        casse: { by: 'C', dit: 'Vous cassez fort', n: '{Q} casse : les boules claquent.', trait: ['force', 1] },
        tente: { by: 'C', dit: 'Vous tentez l’impossible', n: '{Q} tente un coup par trois bandes.', trait: ['risque', 1] },
      } },
    trajet: { by: 'C', n: 'un trajet en voiture', qHow: 'léger, les yeux sur la route', installe: '{Q} conduit. Il fait nuit.', relance: { vous: 'Regardez la route.', tu: 'Regarde la route.' }, joue: '{Q} conduit.', comportements: {} },
  };
  // un pont = pourquoi l'info sort MAINTENANT. Il se choisit par la sorte de l'info et par ce qui vient d'arriver (le déclencheur).
  const PONTS = {
    contraste: { by: 'C-lu', n: 'contre sa réputation', decl: 'comportement', sortes: ['identite'],
      from: 'Justin, 05/12 : « Si les pharmaciens ne sont pas réputés pour bien jouer aux dés (s’ils jouent aux dés) alors ça fait du sens. Sinon, non. »',
      regle: 'Ce qu’on vient de voir Q faire va CONTRE ce qu’on dit des gens de son métier (un trait réputé, de signe opposé).',
      formes: [
        { by: 'C', f: (c, r) => `${c.dit}, pour ${r.un}.` },
        { by: 'C', f: (c, r) => `${c.dit}. On vous apprend pas ça, ${r.lieu}.` },
      ] },
    accord: { by: 'C', n: 'comme sa réputation', decl: 'comportement', sortes: ['identite'],
      regle: 'Ce qu’on vient de voir Q faire va DANS LE SENS de ce qu’on dit des gens de son métier.',
      faible: 'Q peut le prendre pour une devinette (« vous en avez la tête ») : moins de tension que le contraste.',
      formes: [{ by: 'C', f: (c, r) => `${c.dit}. Comme ${r.lieu} ?` }] },
    echo: { by: 'C', n: 'il finit la phrase de Q', decl: 'replique', sortes: ['habitude', 'lien', 'passe'],
      regle: 'Q vient de dire une chose vague sur lui (un temps, un lieu, une personne) ; P donne le détail exact, que Q n’a pas dit.',
      formes: [{ by: 'C', f: (i, asp) => i.detail[asp] }] },
  };
  // pont(W, {info, act, comportement | replique}) → { ok, kind, line, formes, why, alts }
  function pont(W, x) {
    const I = W.info(x.info), S = SORTES[I.sorte];
    if (!S || !S.ponts.length) return { ok: false, why: `une info de sorte « ${S ? S.n : I.sorte} » ne sort pas par un détail` };
    if (I.sorte === 'identite') {
      const R = ROLES[I.role], A = ACTIVITES[x.act], C = A && A.comportements[x.comportement];
      if (!C) return { ok: false, why: `aucun comportement « ${x.comportement} » dans ${A ? A.n : x.act}` };
      const alts = () => (x.sansAlts ? [] : Object.keys(A.comportements).filter((k) => k !== x.comportement).map((k) => ({ k, r: pont(W, { ...x, comportement: k, sansAlts: true }) }))).filter((a) => a.r.ok).map((a) => ({ comportement: a.k, kind: a.r.kind, line: a.r.line }));
      if (!C.trait) return { ok: false, why: `« ${C.dit} » ne montre aucun trait : on ne dit rien des ${R.nu}s là-dessus. « ${C.dit}, pour ${R.un} » ne tient pas.`, alts: alts(), plat: `${C.dit}, pour ${R.un}.` };
      const [t, s] = C.trait, rep = R.rep[t];
      if (!rep) return { ok: false, why: `« ${C.dit} » = ${TRAITS[t][s > 0 ? 0 : 1]} ; on ne dit rien des ${R.nu}s là-dessus : ça ne corrèle avec rien.`, alts: alts(), plat: `${C.dit}, pour ${R.un}.` };
      const kind = rep * s < 0 ? 'contraste' : 'accord', P = PONTS[kind];
      return { ok: true, kind, trait: t, line: P.formes[0].f(C, R), formes: P.formes.map((f) => f.f(C, R)),
        why: `« ${C.dit} » = ${TRAITS[t][s > 0 ? 0 : 1]} ; on dit des ${R.nu}s : ${TRAITS[t][rep > 0 ? 0 : 1]} → ${P.n}`, ref: `réputation : ${R.nu} · ${t}`, faible: P.faible };
    }
    const asp = x.replique && (x.replique.touche || []).find((a) => I.detail && I.detail[a]);
    if (!asp) return { ok: false, why: x.replique ? `ce que Q vient de dire (« ${x.replique.t} ») ne touche à rien de ce que P sait (${Object.keys(I.detail || {}).join(', ') || '—'})` : 'il faut que Q vienne de dire une chose vague sur lui' };
    return { ok: true, kind: 'echo', aspect: asp, line: I.detail[asp], formes: [I.detail[asp]], why: `Q vient de parler ${asp === 'temps' ? 'd’un temps' : asp === 'lieu' ? 'd’un lieu' : 'd’une personne'} sans le dire ; P donne le détail exact`, ref: `écho : ${asp}` };
  }
  // la grille (pour voir la règle) : chaque métier × chaque comportement d'une activité
  function grille(acts, roles) {
    const W = monde({ infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'pharmacien' }] });
    return (acts || ['echecs', 'des', 'billard']).map((a) => ({ act: a, n: ACTIVITES[a].n, rows: Object.keys(ACTIVITES[a].comportements).map((c) => ({ c, dit: ACTIVITES[a].comportements[c].dit,
      cells: (roles || Object.keys(ROLES)).map((r) => { W.info('x').role = r; const p = pont(W, { info: 'x', act: a, comportement: c }); return { r, ok: p.ok, kind: p.kind, line: p.ok ? p.line : p.plat, why: p.why }; }) })) }));
  }

  // ===================================================================== 6. LES BLOCS TYPÉS (« Mes blocs ») : faits des 12 actions
  // slots : les trous, avec leur type (TYPES). actions : les actions génériques de blocs.js qu'il pose sur la chaîne.
  const BLOCS = {
    invite: { by: 'C-lu', n: 'il demande à en être', cat: 'pretexte', slots: { P: 'perso', Q: 'perso' }, actions: ['rejoint', 'demande'], donne: 'une demande attend Q' },
    accepte: { by: 'C', n: 'il accepte', cat: 'pretexte', slots: { Q: 'perso' }, actions: ['repond'] },
    installe: { by: 'C', n: 'l’activité commence', cat: 'pretexte', slots: { Q: 'perso' }, actions: ['fait'] },
    comportement: { by: 'C', n: 'ce qu’on vient de lui voir faire', cat: 'declencheur', slots: { Q: 'perso', comportement: 'comportement' }, actions: ['fait'], donne: 'un trait vu (pour un pont)' },
    replique: { by: 'C', n: 'il dit une chose vague sur lui', cat: 'declencheur', slots: { Q: 'perso', replique: 'replique' }, actions: ['dit'], donne: 'un temps, un lieu ou une personne touché (pour un pont)' },
    infoBizarre: { by: 'J', n: 'information bizarrement connue de l’autre', cat: 'soustexte', slots: { P: 'perso', Q: 'perso', info: 'info', pont: 'pont', declencheur: 'comportement|replique' }, actions: ['dit'],
      from: 'Justin, 05/12 : « I like these blocs [information bizarrement connue de l’autre]. Cause then these blocs or the things they do can easily be reused / linked to other techniques. »',
      faut: ['P sait [info] par un 📅 événement (sinon le moteur en écrit un, D)', 'Q ne l’a jamais dit à P (ils ne se connaissent pas, ou il ne lui a pas dit)', 'un 🌉 pont : le déclencheur juste avant corrèle avec [info]', 'un 💭 motif de fuir chez P'],
      donne: 'Q sait que P sait · ouvre 🔎 la source (si le public ne l’a pas vue) · relance ❓ ce que l’événement trahit' },
    remarque: { by: 'C-lu', n: 'il remarque', cat: 'soustexte', slots: { Q: 'perso', info: 'info' }, actions: ['setait', 'questionne'], donne: '❔ une question attend P : « comment il sait »' },
    questionSur: { by: 'J', n: 'une question sur', cat: 'soustexte', slots: { Q: 'perso', P: 'perso', sur: 'info' }, actions: ['questionne'], donne: '❔ une question attend P sur [info]' },
    silence: { by: 'C-lu', n: 'un silence qui pèse', cat: 'soustexte', slots: { P: 'perso', duree: 'ms', regard: 'regard' }, actions: ['setait'], donne: 'la question reste ouverte' },
    sortieRetour: { by: 'C-lu', n: 'il revient au prétexte', cat: 'sortie', slots: { P: 'perso' }, actions: ['demande'], note: 'la question reste sans réponse' },
    sortieRenvoi: { by: 'C', n: 'il renvoie la question', cat: 'sortie', slots: { P: 'perso' }, actions: ['questionne'] },
    sortieCoupe: { by: 'C', n: 'il commence, s’arrête', cat: 'sortie', slots: { P: 'perso' }, actions: ['dit', 'setait', 'dit'] },
    sortiePart: { by: 'C', n: 'il part', cat: 'sortie', slots: { P: 'perso' }, actions: ['part'] },
    trace: { by: 'C', n: 'il tombe sur une trace', cat: 'fermeture', slots: { Q: 'perso', evenement: 'evenement' }, actions: ['evenement', 'regarde'] },
  };
  const SORTIES = { retour: 'sortieRetour', renvoi: 'sortieRenvoi', coupe: 'sortieCoupe', part: 'sortiePart' };

  // ===================================================================== 7. LA CATÉGORIE ET SES TECHNIQUES
  // Les 10 voies de la revue (« Tes questions », 05/12) : « ce sont tous des excellents exemples. Et peut-être des techniques
  // différentes ». Les noms sont à lui (C = proposé) ; deux sont construites dans ce format.
  const CATEGORIE = { id: 'soustexte', n: 'Sous-texte', by: 'J', from: 'Justin, 05/12 : « Sous-texte est une catégorie avec plusieurs techniques. »',
    membres: [
      { id: 'reponse', voie: 'reponse', n: 'La réponse qui parle de l’autre', nom: 'C', fait: false, ex: '« I grow tired of it sometimes. »' },
      { id: 'nepasrepondre', voie: 'silence', n: 'Ne pas répondre', nom: 'J', fait: true, ex: '… 2 s · « Jouez. »' },
      { id: 'ensaittrop', voie: 'detail', n: 'Il en sait trop', nom: 'C', fait: true, ex: '« Vous prenez des risques, pour un pharmacien. »' },
      { id: 'questionsait', voie: 'question', n: 'La question qui sait', nom: 'C', fait: false, ex: '« Vous jouez tous les jours ? »' },
      { id: 'pretexte', voie: 'pretexte', n: 'Le prétexte', nom: 'C', fait: false, ex: 'il ne joue pas', lane: true },
      { id: 'activite', voie: 'activite', n: 'L’activité qui dit la suite', nom: 'C', fait: false, ex: '« Pas cette fois. »' },
      { id: 'autre', voie: 'autre', n: 'Un autre, à sa place', nom: 'C', fait: false, ex: '« Sa femme est partie. »' },
      { id: 'objet', voie: 'objet', n: 'Un geste, un objet', nom: 'C', fait: false, ex: 'il tourne son alliance' },
      { id: 'ton', voie: 'ton', n: 'Les mots disent oui, le reste dit non', nom: 'C', fait: false, ex: '« Bien joué. … Vraiment. »' },
      { id: 'situation', voie: 'situation', n: 'La situation seule', nom: 'C', fait: false, ex: '« Très belle. »' },
    ] };

  // Une technique : quand (histoire, personnage), requiert, effets (calculés par effets()), suite (l'exécution = des blocs),
  // pasQuand (l'historique). La structure est la sienne (J) ; ce qui la remplit est C sauf où c'est dit.
  const TECHS = {
    nepasrepondre: { n: 'Ne pas répondre', c: '#ff7a6b', cat: 'soustexte', ok: false, nom: 'J',
      from: 'Justin, 05/12 : « Par exemple : "Ne pas répondre" … Utiliser quand / Requiert / Effet / Exécution »',
      quand: {
        histoire: [{ by: 'J', t: 'On veut teaser [info] / ouvrir une boucle sur [info], à cause de [y]', k: ['teaser', 'ouvrir'] }],
        perso: [
          { by: 'J', cote: 'cacher', t: 'P a une raison d’avoir honte ou de ne pas dire la vérité à 100 % (sur ce que la réponse trahirait)' },
          { by: 'J', cote: 'fuir', t: 'P a aussi une raison de laisser fuir (maladresse, arrogance, semer le doute à cause de [x]) : sinon il mentirait sans accroc' },
        ] },
      requiert: [{ by: 'J', k: 'question', t: 'Qu’on lui pose une question sur [info] : une question dont la vraie réponse trahirait ce qu’il cache',
        note: 'Justin : « peut-être maintenant le système va essayer de trouver moyen d’intégrer cette question (peut-être même provient-elle d’une autre technique) ». Le moteur la cherche : 1. une technique de la scène la pose (Il en sait trop → Q remarque) ; 2. sinon une question banale qui touche à la sorte de [info] (SORTES › q).' }],
      effets: [
        { k: 'exposition', by: 'J', t: 'Peut servir d’exposition', si: 'la question nomme une info que le public ne savait pas (C)' },
        { k: 'boucle', by: 'J', t: 'Open loop / tease de [info]', si: 'le public ne sait pas ce qu’il cache → ❓ le secret · il le sait déjà → ⏳ l’issue (C)' },
        { k: 'attachement', by: 'J', t: 'Attachement au personnage par conflit intérieur, seulement si x critère est vrai', si: '3 conditions, toutes (C) : le motif de cacher est la honte ou protéger quelqu’un · le public sait ce qu’il cache · on voit l’effort (il commence, s’arrête ; ou il baisse les yeux)' },
        { k: 'tension', by: 'J', t: 'Augmenter la tension de la scène', si: '+1 toujours (une question reste ouverte entre eux) · +1 si ce qu’il cache touche le secret de Q · +1 si le public en sait plus que Q (C)' },
      ],
      suite: [
        { bloc: 'questionSur', requis: true, t: 'la question (fournie par une autre technique, ou ajoutée)' },
        { bloc: 'silence', colle: true, t: 'le silence : sa durée et son regard viennent du motif de cacher' },
        { bloc: 'sortie', colle: true, t: 'la sortie : revenir au prétexte · renvoyer · commencer et s’arrêter · partir (selon les motifs)' },
      ],
      regles: [
        { id: 'n1', k: 'SI', c: 'le motif de fuir est « au fond, il veut que ça se sache »', d: 'il commence, s’arrête (« C’est… » / silence / « Laisse tomber. »)', by: 'C' },
        { id: 'n2', k: 'SINON SI', c: 'le motif de fuir est l’arrogance', d: 'il renvoie la question (« Et vous ? »)', by: 'C' },
        { id: 'n3', k: 'SINON', c: '', d: 'il revient au prétexte (« Jouez. »), sans un mot sur la question', by: 'C-lu' },
        { id: 'n4', k: 'TOUJOURS', c: '', d: 'le silence vient tout de suite après la question ; sa durée et son regard viennent du motif de cacher', by: 'C' },
        { id: 'n5', k: 'SI', c: 'P est anxieux', d: '« Euh… » avant la sortie (Justin : « si plus confiant, pas de euh »)', by: 'J' },
      ],
      pasQuand: ['h1', 'h3'] },
    ensaittrop: { n: 'Il en sait trop', c: '#ffd60a', cat: 'soustexte', ok: false, nom: 'C', bloc: 'infoBizarre',
      from: 'La voie « Le détail qu’il ne devrait pas savoir » (C-lu : la règle du 2 + 2 de tes notes) · ton bloc [information bizarrement connue de l’autre] · ta règle de spécificité (le pharmacien)',
      quand: {
        histoire: [{ by: 'C', t: 'On veut ouvrir 🔎 la source (« comment il sait ? ») ou teaser ❓ ce que P sait de plus grave', k: ['ouvrir', 'teaser'] }],
        perso: [
          { by: 'C', cote: 'sait', t: 'P sait sur Q une info que Q ne lui a jamais dite, par un événement' },
          { by: 'J', cote: 'fuir', t: 'P a une raison de la laisser voir (maladresse, arrogance, semer le doute à cause de [x], tester)' },
        ] },
      requiert: [
        { by: 'J', k: 'pont', t: 'Une raison, juste avant, qui corrèle avec l’info (le pont) : un comportement contre (ou comme) la réputation de son métier · une phrase vague de Q que P complète' },
        { by: 'C', k: 'public', t: 'Le public sait que Q ne l’a pas dit à P (sinon ce n’est pas bizarre) ; s’il ne sait pas l’info, c’est de l’exposition' },
      ],
      effets: [
        { k: 'exposition', by: 'C', t: 'Exposition en passant', si: 'le public ne savait pas l’info' },
        { k: 'boucle', by: 'J', t: 'Ouvre une boucle qui ne se ferme pas ici', si: '🔎 la source, si le public n’a pas vu comment P l’a su · ❓ ce que cet événement trahit (le plus grave)' },
        { k: 'tension', by: 'C', t: 'Q tique', si: '+1 (Q remarque) · +1 si le public en sait plus que Q' },
        { k: 'donne', by: 'C', t: 'Donne à une autre technique', si: '❔ la question de Q (« comment vous savez ? ») : ce que Ne pas répondre requiert' },
      ],
      suite: [
        { bloc: 'declencheur', t: 'le déclencheur : un comportement dans l’activité, ou une phrase vague de Q' },
        { bloc: 'infoBizarre', colle: true, t: 'l’info bizarrement connue, par le pont' },
        { bloc: 'remarque', colle: true, t: 'Q remarque : un silence, puis « Comment vous savez ? » (la forme vient de la sorte de l’info)' },
      ],
      regles: [
        { id: 'e1', k: 'SI', c: 'l’info dit qui est Q (son métier)', d: 'pont par la réputation : le comportement qu’on vient de voir va contre (ou comme) ce qu’on dit des gens de ce métier', by: 'J' },
        { id: 'e2', k: 'SAUF SI', c: 'le comportement ne montre aucun trait réputé (« jouer bien » aux échecs)', d: 'le bloc ne s’emboîte pas ; le moteur propose un comportement qui marche', by: 'J' },
        { id: 'e3', k: 'SINON SI', c: 'l’info est une habitude, un lien, un passé', d: 'pont par l’écho : Q dit une chose vague (un temps, un lieu, une personne), P donne le détail exact', by: 'C' },
        { id: 'e4', k: 'SI', c: 'le monde ne dit pas comment P le sait', d: 'le moteur écrit l’événement qui engage le moins (D), et l’ouvre en 🔎 boucle', by: 'C' },
        { id: 'e5', k: 'TOUJOURS', c: '', d: 'la forme de la réplique vient du motif de fuir (doute : en passant, sans lever les yeux · maladresse : vite, puis il se rend compte · arrogance : un sourire · tester : les yeux sur lui)', by: 'C' },
      ],
      pasQuand: ['h1', 'h2', 'h4'] },
    pretexte: { n: 'Le prétexte', c: '#9fb4c8', cat: 'agenda', ok: false, nom: 'C', lane: true, from: 'blocs.js (Agenda) · la voie « Le prétexte »',
      suite: [{ bloc: 'invite', t: 'il demande à en être' }, { bloc: 'installe', t: 'l’activité' }, { bloc: 'sortieRetour', t: 'il y revient' }] },
  };

  // l'historique : ce qui ne se refait pas (C). Lu par scene() avant de choisir.
  const HIST = {
    h1: { by: 'C', t: 'la même technique, par la même personne, pas deux scènes de suite', test: (W, d, tech) => { const last = W.scenes[W.scenes.length - 1]; return last && W.hist.some((h) => h.scene === last && h.tech === tech && h.P === d.P); } },
    h2: { by: 'C', t: 'une info déjà dite à Q par « Il en sait trop » ne se redit pas : Q la sait', test: (W, d, tech, x) => W.hist.some((h) => h.tech === 'ensaittrop' && h.Q === d.Q && h.slots.info === (x && x.info)) },
    h3: { by: 'C-lu', t: '« Ne pas répondre » deux fois à la même personne sur la même chose : Q comprend qu’on lui cache quelque chose (on passe à la confrontation)', from: 'la voie « Ne pas répondre » : « rate si ça arrive deux fois »',
      test: (W, d, tech, x) => W.hist.some((h) => h.tech === 'nepasrepondre' && h.Q === d.Q && h.slots.cache === (x && x.cache)) },
    h4: { by: 'C', t: 'une réputation (un métier + un trait) sert une fois par histoire', test: (W, d, tech, x) => !!(x && x.ref) && W.hist.some((h) => h.slots.ref === x.ref) },
  };

  // ===================================================================== 8. LE MONDE (ce que le système sait, et garde)
  // persos : { id, n, perso, role?, motifs: [{ m, sur, parce, by }] } · infos : { id, sur, sorte, v, que, q, issue, role?, detail?,
  // grave, public: scène où le public l'a apprise | null, by } · events : { id, qui, fait, quand, pourquoi: { m, parce }, donne,
  // revele, temoins, trace, public, by } · boucles · hist (l'historique exact) · scenes
  const low = (s) => String(s).replace(/^(Le|La|Les) /, (m) => m.toLowerCase());
  const parceQue = (t) => (t ? (/^[aeiouéèêh]/i.test(t) ? ' parce qu’' : ' parce que ') + t : '');
  function monde(seed) {
    const S = JSON.parse(JSON.stringify(seed || {}));
    const W = { persos: S.persos || [], infos: S.infos || [], events: S.events || [], boucles: S.boucles || [], hist: S.hist || [], scenes: S.scenes || [], ecrits: S.ecrits || [] };
    W.perso = (id) => W.persos.find((p) => p.id === id) || { id, n: id, motifs: [] };
    W.nom = (id) => W.perso(id).n;
    W.nomIn = (id) => low(W.perso(id).n);
    W.info = (id) => W.infos.find((i) => i.id === id);
    W.evt = (id) => W.events.find((e) => e.id === id);
    W.source = (who, info) => W.events.find((e) => e.qui === who && (e.donne || []).includes(info));
    W.motif = (who, cote, sur) => (W.perso(who).motifs || []).find((m) => MOTIFS[m.m] && MOTIFS[m.m].cote === cote && (!sur || !m.sur || m.sur === sur));
    // le public sait une info s'il l'a apprise, ou s'il a vu un événement qui la trahit
    W.publicSait = (id) => { const i = W.info(id); if (i && i.public) return i.public; const e = W.evt(id); if (e) return e.public || null; const ev = W.events.find((x) => x.public && (x.revele || []).includes(id)); return ev ? ev.public : null; };
    W.boucle = (kind, cible) => W.boucles.find((b) => b.kind === kind && (b.info === cible || b.evt === cible) && !b.fermee);
    W.json = () => ({ persos: W.persos, infos: W.infos, events: W.events, boucles: W.boucles, hist: W.hist, scenes: W.scenes, ecrits: W.ecrits });
    W.copy = () => monde(W.json());
    return W;
  }
  // les sources possibles quand le monde ne dit pas comment P sait (C) : la moins engageante d'abord (BLOCS-PROTOCOLE : « prendre
  // la valeur qui engage le moins, et l'écrire »). engage = combien de faits nouveaux ça crée.
  const SOURCES = [
    { id: 'cherche', by: 'C', engage: 1, fait: 'a cherché son nom (internet, l’annuaire)', motifs: ['strategie', 'tester', 'doute'], trace: 'l’historique de recherche' },
    { id: 'suivi', by: 'C', engage: 2, fait: 'l’a suivi un jour', motifs: ['doute', 'strategie', 'peur'], trace: 'une voiture vue deux fois au même endroit' },
    { id: 'dit', by: 'C', engage: 2, fait: 'quelqu’un le lui a dit', motifs: ['*'], trace: null },
    { id: 'vu', by: 'C', engage: 1, fait: 'l’a vu là-bas, par hasard', motifs: ['maladresse', 'besoin', 'arrogance'], trace: null },
  ];

  // ===================================================================== 9. LES EFFETS (calculés, jamais écrits à la main)
  function effetsNPR(W, d, x) {
    const P = d.P, Q = d.Q, cache = x.cache, mc = W.motif(P, 'cacher', cache), mf = W.motif(P, 'fuir'), pubH = !!W.publicSait(cache), I = W.info(cache);
    // la question expose seulement si elle NOMME une info que le public ne savait pas avant elle (pas redite juste avant)
    const qInfo = x.question.nomme ? x.question.info : null, expo = !!qInfo && !W.publicSait(qInfo) && !(x.dejaDit === qInfo);
    const kind = pubH ? 'issue' : 'secret';
    const att = [
      [!!(mc && MOTIFS[mc.m].attache), `motif de cacher : ${mc ? MOTIFS[mc.m].n : '—'}${mc && MOTIFS[mc.m].attache ? '' : ' (pas la honte ni protéger quelqu’un)'}`],
      [pubH, pubH ? 'le public sait ce qu’il cache' : 'le public ne sait pas encore ce qu’il cache (on ne voit pas ce que ça lui coûte)'],
      [x.sortie === 'coupe' || (mc && /baisse/.test(MOTIFS[mc.m].jeu.regard)), x.sortie === 'coupe' ? 'on voit l’effort : il commence, s’arrête' : mc && /baisse/.test(MOTIFS[mc.m].jeu.regard) ? 'on voit l’effort : il baisse les yeux' : 'on ne voit pas d’effort (il tient son regard)'],
    ];
    const tens = [[true, 'une question reste ouverte entre eux'], [!!(I && I.touche === Q), 'ce qu’il cache touche le secret de Q'], [pubH, 'le public en sait plus que Q']];
    return [
      { k: 'exposition', ok: !!expo, why: expo ? `la question nomme une info que le public ne savait pas : ${W.info(qInfo).v}` : x.question.nomme ? 'la question nomme une info que le public sait déjà (ou vient d’entendre)' : `la question ne nomme rien (« ${x.question.t} »)` },
      { k: 'boucle', ok: true, kind, info: cache, why: pubH ? `le public sait déjà (${I.v}) : ⏳ « ${I.issue} »` : `le public ne sait pas ce qu’il cache : ❓ « ${I.q} »` },
      { k: 'attachement', ok: att.every((a) => a[0]), conds: att, why: att.every((a) => a[0]) ? 'conflit intérieur visible : il veut et ne peut pas' : mc && mc.m === 'strategie' ? 'non : il cache par stratégie ; on ne s’attache pas, on le craint (menace)' : 'non : ' + att.filter((a) => !a[0]).map((a) => a[1]).join(' ; ') },
      { k: 'tension', ok: true, n: tens.filter((t) => t[0]).length, conds: tens, why: `+${tens.filter((t) => t[0]).length}` },
      ...(mc && mc.m === 'strategie' && !(mf && mf.m === 'besoin') ? [{ k: 'menace', ok: true, why: 'il cache par stratégie, les yeux sur lui : le silence se lit comme une menace' }] : []),
    ];
  }
  function effetsEST(W, d, x) {
    const pubI = W.publicSait(x.info), e = W.evt(x.evt), pubE = e && e.public, revele = ((e && e.revele) || [])[0];
    return [
      { k: 'exposition', ok: !pubI, why: pubI ? 'le public savait déjà l’info' : `le public l’apprend en passant : ${W.info(x.info).v}` },
      { k: 'boucle', ok: !pubE, kind: 'source', evt: e && e.id, why: pubE ? `pas de 🔎 : le public a vu comment il l’a su (${pubE}) → ironie : il sait que P sait, Q non` : `🔎 « ${BOUCLES.source.q(W, { qui: d.P, info: x.info })} »` },
      ...(revele ? [{ k: 'boucle', ok: true, kind: W.publicSait(revele) ? 'issue' : 'secret', info: revele, why: `${W.publicSait(revele) ? '⏳' : '❓'} ce que l’événement trahit : ${W.info(revele).v}` }] : []),
      { k: 'tension', ok: true, n: 1 + (pubE ? 1 : 0), why: pubE ? '+2 : Q tique, et le public en sait plus que lui' : '+1 : Q tique' },
      { k: 'donne', ok: true, why: '❔ la question de Q, que Ne pas répondre peut prendre' },
    ];
  }

  // ===================================================================== 10. LA SCÈNE : intentions → techniques → chaîne
  // demande : { id, ep, n, lieu, act, P, Q, lien: 'tu' | 'vous', intentions: [{ k: 'ouvrir' | 'teaser' | 'reveler', boucle?, info, pour? }],
  //   comportement: 'auto' | clé, replique: { t, touche: ['temps', 'lieu', 'personne'] }, phase? }
  function scene(W, d) {
    const journal = [], steps = [], uses = {}, effets = {}, opened = [], signed = [], ecrit = [], entries = [];
    const tu = d.lien === 'tu', A = ACTIVITES[d.act], Pn = W.nom(d.P), Qn = W.nom(d.Q), pp = W.perso(d.P), pq = W.perso(d.Q);
    const log = (tech, ok, t) => journal.push({ tech, ok, t });
    const fill = (s) => s.replace(/\{Q\}/g, Qn).replace(/\{P\}/g, Pn);
    const add = (s, tags) => { const i = steps.push({ ...s, tags: [] }) - 1; (tags || []).forEach(([t, k]) => tag(i, t, k)); return i; };
    const tag = (i, t, k) => { steps[i].tags.push([t, k]); (uses[t] = uses[t] || []).push([i, k]); };
    const bad = (tech, x) => (TECHS[tech].pasQuand || []).filter((h) => HIST[h].test(W, d, tech, x)).map((h) => `${h} : ${HIST[h].t}`);

    // --- 1. ce que chaque intention appelle
    const want = { ensaittrop: null, nepasrepondre: null };
    for (const it of d.intentions) {
      if (it.k === 'reveler') { log('—', true, `révéler : on ferme une boucle (fermer())`); continue; }
      // Il en sait trop : ouvrir la source d'une info sur Q, ou teaser ce qu'un événement trahit
      if (it.boucle === 'source' || (it.k === 'teaser' && W.events.some((e) => e.qui === d.P && (e.revele || []).includes(it.info)))) {
        const info = it.boucle === 'source' ? it.info : (W.infos.find((i) => i.sur === d.Q && W.source(d.P, i.id) && (W.source(d.P, i.id).revele || []).includes(it.info)) || {}).id;
        if (info && !want.ensaittrop) want.ensaittrop = { info, it };
      }
      // Ne pas répondre : teaser / ouvrir ce que P cache
      if (it.k === 'teaser' || (it.k === 'ouvrir' && it.boucle !== 'source')) { if (!want.nepasrepondre) want.nepasrepondre = { cache: it.info, it }; }
    }
    // --- 2. Il en sait trop : quand, requiert, pont
    let est = null;
    if (want.ensaittrop) {
      const info = want.ensaittrop.info, I = W.info(info), why = [];
      let ev = W.source(d.P, info);
      const mf = W.motif(d.P, 'fuir');
      if (!I || I.sur !== d.Q) why.push(`${Pn} ne sait rien sur ${Qn} que ${Qn} ne lui ait dit`);
      if (!mf) why.push(`${Pn} n’a aucune raison de laisser voir qu’il sait (motif de fuir : aucun)`);
      // le pont
      let comp = d.comportement, p = null;
      if (I && !why.length) {
        if (I.sorte === 'identite') {
          if (!comp || comp === 'auto') { const ks = Object.keys(A.comportements); const pick = ks.map((k) => [k, pont(W, { info, act: d.act, comportement: k })]).filter(([, r]) => r.ok && !HIST.h4.test(W, d, 'ensaittrop', { ref: r.ref })).sort((a, b) => (a[1].kind === 'contraste' ? 0 : 1) - (b[1].kind === 'contraste' ? 0 : 1))[0];
            if (pick) { comp = pick[0]; log('ensaittrop', true, `comportement choisi par le moteur : « ${A.comportements[comp].dit} » (le premier qui donne un pont, le contraste d’abord, sans une réputation qui a déjà servi : h4)`); } }
          p = comp && pont(W, { info, act: d.act, comportement: comp });
        } else p = pont(W, { info, replique: d.replique });
        if (!p || !p.ok) why.push(`pas de pont : ${p ? p.why : 'aucun comportement de cette activité ne corrèle'}${p && p.alts && p.alts.length ? ` → essayer : ${p.alts.map((a) => `« ${a.line} »`).join(' · ')}` : ''}`);
      }
      why.push(...bad('ensaittrop', { info, ref: p && p.ref }));
      if (why.length) { log('ensaittrop', false, why.join(' · ')); }
      else {
        if (!ev) { // la source manque : écrire la moins engageante qui va avec son motif
          const mot = W.motif(d.P, 'cacher') || mf; const S = SOURCES.filter((s) => s.motifs.includes('*') || s.motifs.includes(mot.m)).sort((a, b) => a.engage - b.engage)[0];
          // ce que l'événement trahirait : ce que P cache et qui touche Q (s'il savait comment P sait, Q comprendrait pourquoi il cherchait)
          const mc0 = W.motif(d.P, 'cacher'), rev = mc0 && mc0.sur && W.info(mc0.sur) && W.info(mc0.sur).touche === d.Q ? [mc0.sur] : [];
          ev = { id: `e_${d.P}_${info}`, qui: d.P, fait: S.fait, quand: 'avant cette scène', pourquoi: { m: mot.m, parce: mot.parce || '' }, donne: [info], revele: rev, trace: S.trace, public: null, by: 'D', note: `écrit par le moteur (« ${S.id} » : engage ${S.engage}) ; les autres : ${SOURCES.filter((s) => s !== S).map((s) => s.fait).join(' · ')}` };
          W.events.push(ev); ecrit.push(ev.id); W.ecrits.push({ scene: d.id, evt: ev.id });
          log('ensaittrop', true, `le monde ne disait pas comment ${low(Pn)} sait ${I.que} : écrit (D) « ${Pn} ${ev.fait} »`);
        }
        est = { info, evt: ev.id, pont: p, comportement: comp, ref: p.ref };
        log('ensaittrop', true, `${Pn} sait ${I.que} (${W.evt(ev.id).fait}) · fuir : ${MOTIFS[mf.m].n},${parceQue(mf.parce)} · pont ${PONTS[p.kind].n} : ${p.why}`);
      }
    }
    // --- 3. Ne pas répondre : quand, puis la question requise (cherchée chez une autre technique)
    let npr = null;
    if (want.nepasrepondre) {
      const cache = want.nepasrepondre.cache, H = W.info(cache), why = [];
      const mc = W.motif(d.P, 'cacher', cache), mf = W.motif(d.P, 'fuir');
      if (!mc) why.push(`${Pn} n’a pas de raison de cacher « ${H ? H.v : cache} »`);
      if (!mf) why.push(`${Pn} n’a pas de raison de laisser fuir : il mentirait sans accroc (motif de fuir : aucun)`);
      // la question : d'abord une technique de la scène, sinon une question banale de la sorte
      let question = null;
      if (est) { const e = W.evt(est.evt); if ((e.revele || []).includes(cache) || est.info === cache) question = { from: 'ensaittrop', sur: 'source', info: est.info, nomme: W.info(est.info).sorte === 'identite', t: SORTES[W.info(est.info).sorte].remarque(W.info(est.info), tu), why: `Il en sait trop la fait poser (Q remarque) ; y répondre dirait « ${Pn} ${e.fait} », qui trahit « ${H.v} »` }; }
      if (!question && H && SORTES[H.sorte] && SORTES[H.sorte].q) question = { from: 'neutre', sur: 'info', info: null, t: SORTES[H.sorte].q[tu ? 'tu' : 'vous'], why: `une question banale qui touche à la sorte « ${SORTES[H.sorte].n} » (aucune technique de la scène ne la pose)` };
      if (!question) why.push('aucune question possible : rien dans la scène ne la pose, et la sorte de l’info n’a pas de question banale');
      why.push(...bad('nepasrepondre', { cache }));
      if (why.length) log('nepasrepondre', false, why.join(' · '));
      else {
        const sortie = (mf && MOTIFS[mf.m].sortie) || MOTIFS[mc.m].sortie || 'retour';
        npr = { cache, question, sortie, mc, mf, dejaDit: est && est.info };
        log('nepasrepondre', true, `cacher : ${MOTIFS[mc.m].n},${parceQue(mc.parce)} · fuir : ${MOTIFS[mf.m].n} · la question : ${question.why} · sortie : ${BLOCS[SORTIES[sortie]].n} (règle ${sortie === 'coupe' ? 'n1' : sortie === 'renvoi' ? 'n2' : 'n3'})`);
      }
    }
    if (!est && !npr) return { ok: false, journal, refus: journal.filter((j) => !j.ok).map((j) => j.t).join(' · ') || 'aucune intention de sous-texte', steps: [], uses: {} };

    // --- 4. la chaîne. Le prétexte d'abord (il se mettra en pause), puis les suites dans l'ordre de ce qu'elles requièrent.
    if (A.invite) {
      add({ a: 'rejoint', who: d.P, to: d.Q, bloc: 'invite', n: `${Pn} s’assoit en face de ${Qn}.` }, [['pretexte', 'il s’assoit']]);
      add({ a: 'demande', who: d.P, to: d.Q, bloc: 'invite', line: A.invite[tu ? 'tu' : 'vous'], how: 'il s’assoit sans attendre la réponse', face: 'neutre' }, [['pretexte', 'il demande à en être']]);
      add({ a: 'repond', who: d.Q, bloc: 'accepte', line: A.accepte[tu ? 'tu' : 'vous'], face: 'neutre' }, [['pretexte', 'Q accepte']]);
    }
    add({ a: 'fait', who: d.Q, bloc: 'installe', n: fill(A.installe) }, [['pretexte', 'l’activité']]);
    if (est) {
      const I = W.info(est.info), mf = W.motif(d.P, 'fuir'), F = MOTIFS[mf.m];
      if (est.pont.kind === 'echo') add({ a: 'dit', who: d.Q, to: d.P, bloc: 'replique', line: d.replique.t, how: 'léger', face: 'neutre', slots: { replique: d.replique.touche.join(', ') } }, [['ensaittrop', '1 · le déclencheur : une phrase vague']]);
      else add({ a: 'fait', who: d.Q, bloc: 'comportement', op: 'joue', n: fill(A.comportements[est.comportement].n), slots: { comportement: est.comportement, trait: est.pont.trait } }, [['ensaittrop', '1 · le déclencheur : ce qu’il fait'], ['pretexte', 'l’activité']]);
      const iB = add({ a: 'dit', who: d.P, to: d.Q, bloc: 'infoBizarre', line: est.pont.line, how: F.dit.how, face: F.dit.face, look: F.dit.look, slots: { info: est.info, pont: est.pont.kind, ref: est.pont.ref, motif: mf.m } }, [['ensaittrop', '2 · l’info bizarrement connue']]);
      if (F.apres) add({ a: 'setait', who: d.P, bloc: 'infoBizarre', sil: F.apres.sil, how: F.apres.how, face: F.apres.face, look: F.apres.look }, [['ensaittrop', '2 · il se rend compte']]);
      const anx = pq.perso === 'anxieux';
      add({ a: 'setait', who: d.Q, bloc: 'remarque', sil: anx ? 1500 : 1200, how: 'il s’arrête', face: 'doute' }, [['ensaittrop', '3 · Q remarque']]);
      const qi = add({ a: 'questionne', who: d.Q, to: d.P, bloc: 'remarque', line: (anx ? '… ' : '') + SORTES[I.sorte].remarque(I, tu), face: 'soupçonneux', slots: { sur: 'source', info: est.info } }, [['ensaittrop', '3 · Q remarque : la question']]);
      est.at = iB; est.q = qi;
    }
    if (npr) {
      let qi = est ? est.q : -1;
      if (qi < 0) qi = add({ a: 'questionne', who: d.Q, to: d.P, bloc: 'questionSur', line: npr.question.t, how: A.qHow || 'léger', face: 'neutre', look: A.qHow ? 'away' : undefined, slots: { sur: npr.cache } });
      tag(qi, 'nepasrepondre', `1 · la question${npr.question.from === 'ensaittrop' ? ' (fournie par Il en sait trop)' : ' (ajoutée : question banale)'}`);
      const J = MOTIFS[npr.mc.m].jeu, anx = pp.perso === 'anxieux';
      const si = add({ a: 'setait', who: d.P, bloc: 'silence', sil: J.sil, how: J.regard, face: J.face, look: J.look, slots: { duree: J.sil, regard: J.regard } }, [['nepasrepondre', '2 · le silence']]);
      const B = SORTIES[npr.sortie];
      if (npr.sortie === 'coupe') {
        add({ a: 'dit', who: d.P, to: d.Q, bloc: B, line: 'C’est…', how: 'il commence', face: 'gêné', look: 'away' }, [['nepasrepondre', '3 · il commence']]);
        add({ a: 'setait', who: d.P, bloc: B, sil: 900, how: 'il s’arrête', face: 'gêné', look: 'away' }, [['nepasrepondre', '3 · il s’arrête']]);
        add({ a: 'dit', who: d.P, to: d.Q, bloc: B, line: tu ? 'Laisse tomber.' : 'Peu importe.', face: 'triste', look: 'away' }, [['nepasrepondre', '3 · la sortie']]);
      } else if (npr.sortie === 'renvoi') add({ a: 'questionne', who: d.P, to: d.Q, bloc: B, line: tu ? 'Et toi ?' : 'Et vous ?', how: 'tout de suite', face: 'sourire' }, [['nepasrepondre', '3 · il renvoie']]);
      else if (npr.sortie === 'part') add({ a: 'part', who: d.P, bloc: B, n: `${Pn} se lève et s’en va.` }, [['nepasrepondre', '3 · il part']]);
      else add({ a: 'demande', who: d.P, to: d.Q, bloc: B, line: (anx ? 'Euh… ' : '') + A.relance[tu ? 'tu' : 'vous'], how: anx ? 'il regarde le jeu' : J.regard, face: J.face, look: anx ? 'away' : J.look }, [['nepasrepondre', '3 · la sortie : il revient au prétexte'], ['pretexte', 'il y revient']]);
      npr.at = qi; npr.si = si;
    }

    // --- 5. les effets, les boucles, ce qu'on écrit, l'historique exact
    const openOrSign = (kind, cible, isEvt, i, tech, pour, info) => {
      const b0 = W.boucle(kind, cible);
      if (b0) { b0.signes.push({ scene: d.id, at: i, tech, mv: 'clue' }); signed.push(b0.id); return b0.id; }
      const b = { id: `b${W.boucles.length + 1}`, kind, [isEvt ? 'evt' : 'info']: cible, qui: d.P, a: d.Q, ouverte: { scene: d.id, at: i, tech }, signes: [], fermee: null, prevue: pour || null };
      if (isEvt) b.info = info || (W.evt(cible).donne || [])[0];
      b.q = BOUCLES[kind].q(W, b); W.boucles.push(b); opened.push(b.id); return b.id;
    };
    const pour = (t) => (d.intentions.find((it) => it.pour && (it.info === t)) || {}).pour;
    if (est) {
      effets.ensaittrop = effetsEST(W, d, est);
      const ids = [];
      for (const ef of effets.ensaittrop) if (ef.k === 'boucle' && ef.ok) ids.push(openOrSign(ef.kind, ef.kind === 'source' ? ef.evt : ef.info, ef.kind === 'source', est.at, 'ensaittrop', pour(ef.kind === 'source' ? est.info : ef.info), est.info));
      entries.push({ tech: 'ensaittrop', at: steps.map((s, i) => (s.tags.some((t) => t[0] === 'ensaittrop') ? i : -1)).filter((i) => i >= 0),
        slots: { info: est.info, evt: est.evt, pont: est.pont.kind, ref: est.pont.ref, comportement: est.comportement || null, motif: W.motif(d.P, 'fuir').m }, ligne: est.pont.line, boucles: ids });
    }
    if (npr) {
      effets.nepasrepondre = effetsNPR(W, d, npr);
      const b = effets.nepasrepondre.find((e) => e.k === 'boucle');
      const id = openOrSign(b.kind, npr.cache, false, npr.si, 'nepasrepondre', pour(npr.cache));
      entries.push({ tech: 'nepasrepondre', at: steps.map((s, i) => (s.tags.some((t) => t[0] === 'nepasrepondre') ? i : -1)).filter((i) => i >= 0),
        slots: { cache: npr.cache, question: npr.question.from, sortie: npr.sortie, motifs: [npr.mc.m, npr.mf.m] }, ligne: steps[npr.at].line, boucles: [id] });
    }
    for (const e of entries) W.hist.push({ n: W.hist.length + 1, scene: d.id, ep: d.ep || 1, P: d.P, Q: d.Q, ...e, lignes: e.at.map((i) => steps[i].line || (steps[i].sil ? `… ${steps[i].sil / 1000} s` : steps[i].n)).filter(Boolean) });
    W.scenes.push(d.id);
    return { ok: true, id: d.id, journal, steps, uses, effets, opened, signed, ecrit, hist: W.hist.filter((h) => h.scene === d.id), est, npr };
  }

  // fermer une boucle (une intention « révéler ») : ce qui est disponible, dans l'ordre de BOUCLES[kind].fermetures (C)
  function fermer(W, bid, d) {
    const b = W.boucles.find((x) => x.id === bid); if (!b) return { ok: false, why: 'pas de boucle ' + bid };
    if (b.fermee) return { ok: false, why: `déjà fermée (${b.fermee.scene})` };
    const opts = BOUCLES[b.kind].fermetures.map((f) => { const [ok, why] = FERMETURES[f].ok(W, b, d); return { f, n: FERMETURES[f].n, ok, why }; });
    const pick = (d && d.par && opts.find((o) => o.f === d.par && o.ok)) || opts.find((o) => o.ok);
    if (!pick) return { ok: false, opts, why: 'aucune fermeture disponible : ' + opts.map((o) => `${o.n} (${o.why})`).join(' · ') };
    b.fermee = { scene: d.id, par: pick.f, why: pick.why };
    const e = b.evt && W.evt(b.evt); if (e && !e.public) e.public = d.id;
    W.hist.push({ n: W.hist.length + 1, scene: d.id, ep: d.ep || 1, P: b.qui, Q: b.a, tech: 'fermeture', at: [], slots: { boucle: b.id, par: pick.f }, ligne: pick.why, boucles: [b.id], lignes: [] });
    W.scenes.push(d.id);
    return { ok: true, b, par: pick, opts };
  }

  const api = { version: 'v1 · 05/12', TYPES, SORTES, BOUCLES, FERMETURES, MOTIFS, TRAITS, ROLES, ACTIVITES, PONTS, BLOCS, SORTIES, CATEGORIE, TECHS, HIST, SOURCES, monde, pont, grille, scene, fermer };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SOUSTEXTE = api;
})(typeof window !== 'undefined' ? window : globalThis);

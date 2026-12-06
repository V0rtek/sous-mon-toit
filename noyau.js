// ---- 🧩 LE NOYAU (06/12). Justin : « tu me suis trop au mot pour la technique et tu te fies encore à du texte plutôt qu'à une
// structure first principles, purement logique, comme MCreator ou Scratch. Utiliser quand / Requiert / Effets / Exécution est bien
// en ce moment. » · « est-ce que toute info, tout pont, tout déclencheur fonctionne ? Si non, ce sont des conditions que des blocs
// semblables doivent porter et respecter. »
//
// Trois choses, rien d'autre :
//   1. L'ÉTAT : qui est là, ce que chacun sait, ce que chacun sait que l'autre sait, la question qui attend, ce que le public sait,
//      les boucles (les questions que le public garde).
//   2. LES BLOCS : des actions génériques à trous typés. Chacune a des CONDITIONS (quand elle est possible, avec la raison si non)
//      et change l'état. Une condition est un objet réutilisable : le 🌉 pont est porté par tout bloc qui fait passer une info
//      sans la dire.
//   3. LES RÈGLES DU PUBLIC : lues sur ce qui vient de changer dans l'état. Ce sont elles qui ouvrent, relancent et ferment les
//      boucles. Une technique n'écrit aucun effet : ses effets sont ce que les règles produisent quand ses blocs tombent.
// Une technique = un motif sur la chaîne (ses blocs, dans l'ordre, avec des rôles P, Q, X) + les conditions où ce motif a un sens.
// Le noyau la reconnaît dans n'importe quelle chaîne, faite à la main ou par le moteur.
//
// by : J = Justin · C = ma proposition · C-lu = lu dans ses notes. Rien n'est validé. Les données (métiers, activités, motifs,
// ponts) viennent de soustexte.js. Le même code tourne dans le navigateur (window.NOYAU) et dans node.
(function (root) {
  'use strict';
  const ST = root.SOUSTEXTE || (typeof require !== 'undefined' ? require('./soustexte.js') : null);
  const { MOTIFS, SORTES, ACTIVITES, ROLES, TRAITS, PONTS } = ST;
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const up = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '');
  const low = (s) => String(s).replace(/^(Le|La|Les) /, (m) => m.toLowerCase());
  const uniq = (L) => [...new Set(L)];

  // ===================================================================== 0. LES LIEUX (le décor fournit les activités et les sorties)
  const ACTS = {
    ...ACTIVITES,
    comptoir: { by: 'C', n: 'servir au comptoir', installe: '{Q} range les boîtes derrière le comptoir.', relance: { vous: 'Ce sera tout ?', tu: 'Autre chose ?' }, joue: '{Q} sert.', comportements: {} },
    attendre: { by: 'C', n: 'attendre', installe: '{Q} attend, les mains dans les poches.', relance: { vous: 'Il est en retard.', tu: 'Il est en retard.' }, joue: '{Q} attend.', comportements: {} },
  };
  const LIEUX = {
    parc: { by: 'C', n: 'Le parc', bg: 'terrasse.jpg', bgp: '30% 60%', activites: ['echecs'], sortir: true },
    taverne: { by: 'C', n: 'La taverne', bg: 'taverne_bar.webp', activites: ['des', 'billard'], sortir: true },
    voiture: { by: 'C', n: 'La voiture, la nuit', bg: 'voiture_ville.webp', activites: ['trajet'], sortir: false, pasSortir: 'la voiture roule : personne ne part (il faudrait d’abord s’arrêter)' },
    pharmacie: { by: 'C', n: 'La pharmacie', bg: 'galerie.webp', bgf: 'brightness(.55) hue-rotate(140deg)', activites: ['comptoir'], sortir: true },
    rue: { by: 'C', n: 'La rue, devant la pharmacie', bg: 'lobby_wide.webp', bgf: 'brightness(.45) saturate(.6)', activites: ['attendre'], sortir: true },
  };
  // les phrases vagues (le déclencheur de l'écho) : ce qu'elles touchent (C)
  const REPLIQUES = {
    longtemps: { by: 'C', t: 'Ça fait longtemps que j’étais pas venu ici.', touche: ['temps', 'lieu'] },
    semaine: { by: 'C', t: 'Je peux pas, cette semaine.', touche: ['temps'] },
    ville: { by: 'C', t: 'J’ai connu une ville comme ça, avant.', touche: ['lieu'] },
    appris: { by: 'C', t: 'Quelqu’un m’a appris ce jeu, il y a longtemps.', touche: ['personne', 'temps'] },
    beau: { by: 'C', t: 'Il fait beau, aujourd’hui.', touche: [] },
  };
  const MANIERES = {
    auto: { by: 'C', n: 'selon son motif', t: 'le motif de fuir décide (n1 : au fond il veut que ça se sache → il commence, s’arrête · n2 : l’arrogance → il renvoie · n3 : sinon il revient à l’activité)' },
    retour: { by: 'C-lu', n: 'il revient à l’activité', t: '« Jouez. »' },
    renvoi: { by: 'C', n: 'il renvoie la question', t: '« Et vous ? »' },
    coupe: { by: 'C', n: 'il commence, s’arrête', t: '« C’est… » · silence · « Laisse tomber. »' },
  };

  // ===================================================================== 1. LES TYPES (la forme des trous)
  const TYPES = {
    perso: { ic: '👤', n: 'une personne' },
    temoin: { ic: '👁️', n: 'qui voit : une personne, ou 🎥 le public seul', un: ['perso', 'public'] },
    info: { ic: 'ℹ️', n: 'une info du monde' },
    evenement: { ic: '📅', n: 'un événement' },
    fait: { ic: '🖼️', n: 'une info ou un événement', un: ['info', 'evenement'] },
    activite: { ic: '♟️', n: 'une activité du lieu' },
    geste: { ic: '🎲', n: 'un geste, dans l’activité' },
    replique: { ic: '💬', n: 'une phrase vague (ce qu’elle touche : un temps, un lieu, une personne)' },
    maniere: { ic: '↩️', n: 'une manière d’esquiver' },
  };
  const accepte = (slotType, valType) => slotType === valType || (TYPES[slotType] && (TYPES[slotType].un || []).includes(valType));

  // ===================================================================== 2. LE MONDE et l'ÉTAT
  // Le monde (persistant) : persos { id, n, role?, humeur, motifs }, infos { id, sur, sorte, v, que, q?, issue?, touche?, role?,
  // detail?, connu?: [ids], public? }, events { id, qui, fait, donne, revele, temoins?, trace?, public? }.
  // L'état : ce qui change, bloc après bloc. sait = ce que chacun sait (infos et événements) ; saitQue = « Q|P|X » : Q sait que P
  // sait X ; doute = « Q|P|X » : Q sent que P lui cache X ; public = ce que le public sait ; question = celle qui attend.
  const monde = (seed) => { const W = ST.monde(seed); W.saitQue = (seed && seed.saitQue) || []; W.doute = (seed && seed.doute) || []; W.repliques = (seed && seed.repliques) || {}; return W; };
  const rep = (W, k) => (W.repliques && W.repliques[k]) || REPLIQUES[k] || { t: k, touche: [] };
  function etat0(W) {
    const sait = {}; for (const p of W.persos) sait[p.id] = [];
    const add = (p, x) => { if (!sait[p]) sait[p] = []; if (!sait[p].includes(x)) sait[p].push(x); };
    for (const i of W.infos) { add(i.sur, i.id); (i.connu || []).forEach((p) => add(p, i.id)); }
    for (const e of W.events) { [e.qui, ...(e.temoins || [])].filter((p) => W.persos.some((x) => x.id === p)).forEach((p) => { add(p, e.id); (e.donne || []).forEach((i) => add(p, i)); (e.revele || []).forEach((i) => add(p, i)); }); }
    const pub = [...W.infos.filter((i) => i.public).map((i) => i.id), ...W.events.filter((e) => e.public).map((e) => e.id)];
    for (const e of W.events.filter((x) => x.public)) pub.push(...(e.revele || []));
    return { sait, saitQue: [...(W.saitQue || [])], doute: [...(W.doute || [])], public: uniq(pub), boucles: [], hist: [] };
  }
  const PERSISTE = ['sait', 'saitQue', 'doute', 'public', 'boucles', 'hist'];
  const nomI = (W, x) => (W.info(x) ? W.info(x).v : W.evt(x) ? `${W.nom(W.evt(x).qui)} ${W.evt(x).fait}` : x);
  const queI = (W, x) => (W.info(x) ? W.info(x).que || `que ${W.info(x).v}` : nomI(W, x));
  const tuOf = (S) => (S.tu ? 'tu' : 'vous');

  // ===================================================================== 3. LES CONDITIONS (réutilisables, chacune avec sa raison)
  // test(S, W, args…, ctx) → [ok, raison, extra]. Un bloc liste les siennes ; une technique aussi (ce qui donne un sens au motif).
  const CONDS = {
    la: { by: 'C', t: '{0} est là', test: (S, W, p) => (S.present.includes(p) ? [true] : [false, `${W.nom(p)} n’est pas là (il faut d’abord qu’il arrive)`]) },
    pasLa: { by: 'C', t: '{0} n’est pas encore là', test: (S, W, p) => (!S.present.includes(p) ? [true] : [false, `${W.nom(p)} est déjà là`]) },
    sortir: { by: 'C', t: 'le lieu permet de partir', test: (S) => (LIEUX[S.lieu].sortir ? [true] : [false, LIEUX[S.lieu].pasSortir]) },
    actIci: { by: 'C', t: '{0} existe dans ce lieu', test: (S, W, k) => (LIEUX[S.lieu].activites.includes(k) ? [true] : [false, `pas de ${ACTS[k] ? ACTS[k].n : k} ici (${LIEUX[S.lieu].n} : ${LIEUX[S.lieu].activites.map((a) => ACTS[a].n).join(', ') || 'rien'})`]) },
    pasAct: { by: 'C', t: 'aucune activité en cours', test: (S) => (!S.act ? [true] : [false, `${ACTS[S.act.k].n} est déjà en cours`]) },
    dansAct: { by: 'C', t: '{0} est dans l’activité', test: (S, W, p) => (S.act && S.act.avec.includes(p) ? [true] : [false, S.act ? `${W.nom(p)} n’est pas dans ${ACTS[S.act.k].n}` : 'aucune activité en cours (il faut que quelqu’un la commence)']) },
    actOuverte: { by: 'C', t: 'une activité en cours, où l’on peut demander à en être', test: (S) => (S.act && ACTS[S.act.k].invite ? [true] : [false, S.act ? `on ne demande pas à être d’${ACTS[S.act.k].n}` : 'aucune activité en cours']) },
    propA: { by: 'C', t: 'on vient de demander quelque chose à {0}', test: (S, W, p) => (S.propose && S.propose.a === p ? [true] : [false, `personne n’a rien demandé à ${W.nom(p)}`]) },
    gesteAct: { by: 'C', t: '{0} appartient à l’activité en cours', test: (S, W, g) => (S.act && ACTS[S.act.k].comportements[g] ? [true] : [false, S.act ? `ce geste n’existe pas dans ${ACTS[S.act.k].n}${Object.keys(ACTS[S.act.k].comportements).length ? '' : ' (cette activité n’a pas de gestes qui montrent un trait)'}` : 'aucune activité en cours']) },
    sait: { by: 'C', t: '{0} sait {1} (un événement le lui a appris, ou c’est sur lui)', test: (S, W, p, x) => {
      if ((S.sait[p] || []).includes(x)) { const e = W.source(p, x); return [true, e ? `${W.nom(p)} ${e.fait}` : W.info(x) && W.info(x).sur === p ? 'c’est sur lui' : 'il le sait']; }
      return [false, `${W.nom(p)} ne sait pas ${queI(W, x)} : rien dans le monde ne le lui a appris (➕ écrire un 📅 événement : comment il le sait)`]; } },
    sur: { by: 'C', t: '{0} est sur {1}', test: (S, W, x, q) => (W.info(x) && W.info(x).sur === q ? [true] : [false, `${up(queI(W, x).replace(/^que /, ''))} : ce n’est pas sur ${W.nom(q)}`]) },
    pasSaitQue: { by: 'C', t: '{0} ne sait pas encore que {1} sait {2}', from: 'remplace la règle d’historique h2 : c’est maintenant un fait de l’état',
      test: (S, W, q, p, x) => (!S.saitQue.includes(`${q}|${p}|${x}`) ? [true] : [false, `${W.nom(q)} sait déjà que ${low(W.nom(p))} le sait : ça ne le surprend plus (c’est arrivé avant)`]) },
    pasDit: { by: 'C', t: '{0} n’a pas été dit dans cette scène', test: (S, W, x) => (!S.dits.includes(x) ? [true] : [false, 'déjà dit dans cette scène : ce n’est plus bizarre']) },
    passe: { by: 'C', t: '{0} peut passer par un détail (pas un secret)', test: (S, W, x) => { const I = W.info(x), so = I && SORTES[I.sorte];
      return so && so.ponts.length ? [true] : [false, `une info de sorte « ${so ? so.n : '?'} » ne passe pas par un détail : il faut un événement qui la trahit`]; } },
    // LE PONT. Porté par tout bloc qui fait passer une info sans la dire. Le déclencheur : ce que [Q] a fait ou dit dans les 2 blocs
    // juste avant. Le pont dépend de la sorte de l'info : son métier → un geste contre (ou comme) sa réputation ; habitude, lien,
    // passé → une phrase vague qu'il complète (l'écho).
    pont: { by: 'J', t: 'juste avant, {0} a fait ou dit quelque chose qui corrèle avec {1} (le 🌉 pont)', from: 'Justin, 05/12 : « Si les pharmaciens ne sont pas réputés pour bien jouer aux dés (s’ils jouent aux dés) alors ça fait du sens. Sinon, non. »',
      test: (S, W, q, x, ctx) => {
        const I = W.info(x); if (!I) return [false, 'pas d’info'];
        if (!SORTES[I.sorte] || !SORTES[I.sorte].ponts.length) return [true];   // la condition « passe » le dit déjà
        const prev = ctx.steps.filter((s) => s.ok && s.i < ctx.i && s.i >= ctx.i - 2 && s.x.qui === q && (s.b === 'joue' || s.b === 'dit')).pop();
        if (!prev) return [false, `rien juste avant : ${W.nom(q)} doit d’abord faire (🎲 un geste) ou dire (💬 une phrase vague) quelque chose qui y touche`];
        if (I.sorte === 'identite') {
          if (prev.b !== 'joue') return [false, `« ${(prev.jeu.find((j) => j.t) || {}).t || rep(W, prev.x.replique).t} » ne dit rien de son métier : il faut un 🎲 geste qui va contre (ou comme) ce qu’on dit des ${ROLES[I.role].nu}s`];
          const p = ST.pont(W, { info: x, act: S.act.k, comportement: prev.x.geste });
          return p.ok ? [true, p.why, { pont: p, decl: prev.i }] : [false, p.why + (p.alts && p.alts.length ? ` → ce qui marcherait : ${p.alts.map((a) => `« ${a.line} »`).join(' · ')}` : ''), { decl: prev.i }];
        }
        if (prev.b !== 'dit') return [false, `un geste ne touche pas ${I.sorte === 'passe' ? 'un passé' : I.sorte === 'lien' ? 'un lien' : 'une habitude'} : il faut que ${W.nom(q)} dise une 💬 phrase vague (un temps, un lieu, une personne)`];
        const p = ST.pont(W, { info: x, replique: rep(W, prev.x.replique) });
        return p.ok ? [true, p.why, { pont: p, decl: prev.i }] : [false, p.why, { decl: prev.i }];
      } },
    maniereOk: { by: 'C', t: '{0} : possible ici', test: (S, W, m) => (m !== 'retour' || (S.act && ACTS[S.act.k].relance) ? [true] : [false, 'aucune activité où revenir : il faut une activité en cours (ou une autre manière)']) },
    question: { by: 'C', t: 'une question attend {0}', test: (S, W, p) => (S.question && S.question.a === p ? [true] : [false, `aucune question n’attend ${W.nom(p)}`]) },
    voyable: { by: 'C', t: '{0} se montre à l’image', test: (S, W, x) => {
      const I = W.info(x), E = W.evt(x);
      if (I) return I.sorte !== 'secret' ? [true] : [false, 'un secret ne se voit pas : montre l’📅 événement qui le trahit'];
      return E && E.trace ? [true, `la trace : ${E.trace}`] : [false, 'cet événement ne laisse pas de trace à montrer (un retour en arrière ? à décider)']; } },
    // conditions de technique (le sens), pas de bloc (le possible)
    motif: { by: 'J', t: '{0} a un motif de {1}', test: (S, W, p, cote, x) => { const m = W.motif(p, cote, x);
      return m ? [true, `${MOTIFS[m.m].n}${m.parce ? `, parce ${/^[aeiouéèêh]/i.test(m.parce) ? 'qu’' : 'que '}${m.parce}` : ''}`] : [false, cote === 'cacher' ? `${W.nom(p)} n’a aucune raison de cacher ça : son silence se lit comme de l’impolitesse, et la boucle n’a rien derrière (rien à payer)` : `${W.nom(p)} n’a aucune raison de le laisser voir : il se tairait, ou mentirait sans accroc`]; } },
    pasDoute: { by: 'C', t: '{0} ne sent pas déjà que {1} lui cache {2}', from: 'remplace la règle d’historique h3 : c’est maintenant un fait de l’état',
      test: (S, W, q, p, x) => (!S.doute.includes(`${q}|${p}|${x}`) ? [true] : [false, `${W.nom(q)} sent déjà que ${low(W.nom(p))} lui cache ça : ne pas répondre une 2e fois, c’est avouer (→ la confrontation)`]) },
  };
  // le libellé d'une condition, ses trous remplis ({0}, {1}… = ses arguments : des rôles « [P] », ou des noms)
  const condLabel = (id, args) => CONDS[id].t.replace(/\{(\d)\}/g, (m, k) => (args && args[+k] != null ? args[+k] : '…'));

  // ===================================================================== 4. LES BLOCS (génériques, à trous typés)
  // n : le libellé ({trou}) · slots : { trou: type } · lab : le nom du trou · pre : [condition, …trous] (@ = le contexte) ·
  // fait(S, W, x, ctx) change l'état et renvoie le jeu (les temps joués : réplique, silence, narration, gros plan).
  const CATS = {
    mouv: { n: 'Entrer, sortir', ic: '🚪', c: '#5b8def' }, act: { n: 'L’activité (le prétexte)', ic: '♟️', c: '#9fb4c8' },
    parole: { n: 'Parler', ic: '💬', c: '#ffd60a' }, silence: { n: 'Se taire, esquiver', ic: '🤐', c: '#ff7a6b' }, voir: { n: 'Montrer', ic: '🎥', c: '#7ad7a0' },
  };
  const J1 = (W, p, o) => ({ w: p, ...o });
  const BLOCS = {
    arrive: { cat: 'mouv', by: 'C', n: '{qui} arrive', slots: { qui: 'perso' }, pre: [['pasLa', 'qui']],
      fait: (S, W, x) => { S.present.push(x.qui); return [{ n: `${W.nom(x.qui)} arrive.` }]; } },
    part: { cat: 'mouv', by: 'C', n: '{qui} part', slots: { qui: 'perso' }, pre: [['la', 'qui'], ['sortir']],
      fait: (S, W, x) => { S.present = S.present.filter((p) => p !== x.qui); if (S.act) S.act.avec = S.act.avec.filter((p) => p !== x.qui); if (S.question && S.question.a === x.qui) S.question = null; return [{ n: `${W.nom(x.qui)} se lève et s’en va.` }]; } },
    commence: { cat: 'act', by: 'C', n: '{qui} commence {act}', slots: { qui: 'perso', act: 'activite' }, lab: { act: 'l’activité' }, pre: [['la', 'qui'], ['actIci', 'act'], ['pasAct']],
      fait: (S, W, x) => { S.act = { k: x.act, avec: [x.qui] }; return [{ n: ACTS[x.act].installe.replace(/\{Q\}/g, W.nom(x.qui)) }]; } },
    propose: { cat: 'act', by: 'C-lu', n: '{qui} demande à {a} à en être', slots: { qui: 'perso', a: 'perso' }, pre: [['la', 'qui'], ['la', 'a'], ['actOuverte'], ['dansAct', 'a']],
      fait: (S, W, x) => { S.propose = { de: x.qui, a: x.a }; return [J1(W, x.qui, { t: ACTS[S.act.k].invite[tuOf(S)], how: 'il s’assoit sans attendre la réponse', face: 'neutre' })]; } },
    accepte: { cat: 'act', by: 'C', n: '{qui} accepte', slots: { qui: 'perso' }, pre: [['propA', 'qui']],
      fait: (S, W, x) => { S.act.avec.push(S.propose.de); S.propose = null; return [J1(W, x.qui, { t: ACTS[S.act.k].accepte[tuOf(S)], face: 'neutre' })]; } },
    joue: { cat: 'act', by: 'C', n: '{qui} joue : {geste}', slots: { qui: 'perso', geste: 'geste' }, pre: [['dansAct', 'qui'], ['gesteAct', 'geste']],
      fait: (S, W, x) => [{ n: ACTS[S.act.k].comportements[x.geste].n.replace(/\{Q\}/g, W.nom(x.qui)), gw: x.qui }] },
    dit: { cat: 'parole', by: 'C', n: '{qui} dit à {a} : {replique}', slots: { qui: 'perso', a: 'perso', replique: 'replique' }, pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => [J1(W, x.qui, { t: rep(W, x.replique).t, how: 'léger', face: 'neutre' })] },
    laisseVoir: { cat: 'parole', by: 'J', n: '{qui} laisse voir à {a} qu’il sait {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info' },
      from: 'ton bloc [information bizarrement connue de l’autre] (05/12), rendu générique : tout bloc qui fait passer une info sans la dire porte le 🌉 pont',
      pre: [['la', 'qui'], ['la', 'a'], ['sait', 'qui', 'info'], ['sur', 'info', 'a'], ['passe', 'info'], ['pasSaitQue', 'a', 'qui', 'info'], ['pasDit', 'info'], ['pont', 'a', 'info', '@']],
      fait: (S, W, x, ctx) => {
        const p = ctx.extra.pont, mf = W.motif(x.qui, 'fuir'), F = mf ? MOTIFS[mf.m] : null, d = (F && F.dit) || { how: 'en passant', face: 'neutre' };
        S.saitQue.push(`${x.a}|${x.qui}|${x.info}`); S.dits.push(x.info);
        if (p.kind !== 'echo' && !S.public.includes(x.info)) S.public.push(x.info);   // la réplique nomme le métier : le public l'entend
        const out = [J1(W, x.qui, { t: p.line, how: d.how, face: d.face, look: d.look })];
        if (F && F.apres) out.push(J1(W, x.qui, { sil: F.apres.sil, how: F.apres.how, face: F.apres.face, look: F.apres.look }));
        return out; } },
    revele: { cat: 'parole', by: 'C', n: '{qui} dit à {a}, en clair : {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info' }, pre: [['la', 'qui'], ['la', 'a'], ['sait', 'qui', 'info']],
      fait: (S, W, x) => { const I = W.info(x.info); learn(S, x.a, x.info); S.dits.push(x.info); if (!S.public.includes(x.info)) S.public.push(x.info);
        if (I.sur !== x.a && !S.saitQue.includes(`${x.a}|${x.qui}|${x.info}`)) S.saitQue.push(`${x.a}|${x.qui}|${x.info}`);
        return [J1(W, x.qui, { t: I.clair || `(il le dit : ${I.v})`, face: 'neutre' })]; } },
    demande: { cat: 'parole', by: 'J', n: '{qui} demande à {a}, sur {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info' }, pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => { const I = W.info(x.info), so = SORTES[I.sorte], A = S.act && ACTS[S.act.k];
        const t = so && so.q ? so.q[tuOf(S)] : I.qDirect || `(une question sur : ${I.v})`;
        S.question = { de: x.qui, a: x.a, sur: x.info, trahit: [x.info], t, nomme: false };
        return [J1(W, x.qui, { t: (anx(W, x.qui) ? '… ' : '') + t, how: (A && A.qHow) || 'léger', face: 'neutre', look: A && A.qHow ? 'away' : undefined })]; } },
    demandeComment: { cat: 'parole', by: 'C-lu', n: '{qui} demande à {a} comment il sait {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info' }, pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => { const I = W.info(x.info), so = SORTES[I.sorte], e = W.source(x.a, x.info);
        const t = so && so.remarque ? so.remarque(I, S.tu) : (S.tu ? 'Comment tu sais ça ?' : 'Comment vous savez ça ?');
        S.question = { de: x.qui, a: x.a, sur: x.info, comment: true, trahit: e ? [e.id, ...(e.revele || [])] : [], t, nomme: I.sorte === 'identite' };
        return [J1(W, x.qui, { sil: anx(W, x.qui) ? 1500 : 1200, how: 'il s’arrête', face: 'doute' }), J1(W, x.qui, { t: (anx(W, x.qui) ? '… ' : '') + t, face: 'soupçonneux' })]; } },
    repond: { cat: 'parole', by: 'C', n: '{qui} répond', slots: { qui: 'perso' }, pre: [['question', 'qui']],
      fait: (S, W, x) => { const q = S.question, out = [];
        for (const t of q.trahit) { learn(S, q.de, t); if (!S.public.includes(t)) S.public.push(t); }
        if (!q.comment) { learn(S, q.de, q.sur); if (!S.public.includes(q.sur)) S.public.push(q.sur); }
        const e = q.comment && W.evt(q.trahit[0]); S.question = null;
        out.push(J1(W, x.qui, { t: e ? `(il le dit : il ${e.fait})` : (W.info(q.sur).clair || `(il répond : ${W.info(q.sur).v})`), face: 'neutre' })); return out; } },
    setait: { cat: 'silence', by: 'C-lu', n: '{qui} se tait', slots: { qui: 'perso' }, pre: [['la', 'qui']],
      fait: (S, W, x) => { const q = S.question && S.question.a === x.qui ? S.question : null, mc = q && q.trahit.map((t) => W.motif(x.qui, 'cacher', t)).find(Boolean), J = mc ? MOTIFS[mc.m].jeu : null;
        return [J1(W, x.qui, J ? { sil: J.sil, how: J.regard, face: J.face, look: J.look } : { sil: 1400, how: 'il ne dit rien', face: 'neutre' })]; } },
    esquive: { cat: 'silence', by: 'C-lu', n: '{qui} esquive : {maniere}', slots: { qui: 'perso', maniere: 'maniere' }, pre: [['question', 'qui'], ['maniereOk', 'maniere']],
      fait: (S, W, x, ctx) => { const m = maniereDe(W, x), A = S.act && ACTS[S.act.k], tu = S.tu, a = anx(W, x.qui), mc = S.question.trahit.map((t) => W.motif(x.qui, 'cacher', t)).find(Boolean), J = mc ? MOTIFS[mc.m].jeu : { regard: 'il regarde le jeu', face: 'neutre' };
        S.question = null; ctx.maniere = m;
        if (m === 'coupe') return [J1(W, x.qui, { t: 'C’est…', how: 'il commence', face: 'gêné', look: 'away' }), J1(W, x.qui, { sil: 900, how: 'il s’arrête', face: 'gêné', look: 'away' }), J1(W, x.qui, { t: tu ? 'Laisse tomber.' : 'Peu importe.', face: 'triste', look: 'away' })];
        if (m === 'renvoi') return [J1(W, x.qui, { t: tu ? 'Et toi ?' : 'Et vous ?', how: 'tout de suite', face: 'sourire' })];
        if (!A || !A.relance) return [J1(W, x.qui, { t: (a ? 'Euh… ' : '') + (tu ? 'On parle d’autre chose.' : 'Parlons d’autre chose.'), face: J.face, look: 'away' })];
        return [J1(W, x.qui, { t: (a ? 'Euh… ' : '') + A.relance[tu ? 'tu' : 'vous'], how: a ? 'il regarde le jeu' : J.regard, face: J.face, look: a ? 'away' : J.look })]; } },
    voit: { cat: 'voir', by: 'C', n: '{qui} voit {fait}', lab: { fait: 'ce qu’on montre' }, slots: { qui: 'temoin', fait: 'fait' }, pre: [['voyable', 'fait']],
      fait: (S, W, x) => { const E = W.evt(x.fait), I = W.info(x.fait), add = [x.fait, ...(E ? E.revele || [] : [])];
        for (const t of add) { if (!S.public.includes(t)) S.public.push(t); if (x.qui !== 'public') learn(S, x.qui, t); }
        return [E ? { ins: up(E.trace) } : { n: I.montre || `On voit : ${I.v}.` }]; } },
  };
  const learn = (S, p, x) => { if (!p || p === 'public') return; (S.sait[p] = S.sait[p] || []); if (!S.sait[p].includes(x)) S.sait[p].push(x); };
  const anx = (W, p) => W.perso(p).humeur === 'anxieux';
  const maniereDe = (W, x) => { if (x.maniere && x.maniere !== 'auto') return x.maniere; const mf = W.motif(x.qui, 'fuir'); return (mf && MOTIFS[mf.m].sortie) || 'retour'; };

  // ===================================================================== 5. LES RÈGLES DU PUBLIC (lues sur ce qui change)
  // Chaque règle : ce qu'elle regarde, ce qu'elle fait. Aucune n'est propre à une technique.
  const REGLES = {
    R1: { by: 'C', n: 'Exposition', t: 'une info entre dans ce que le public sait → il l’apprend' },
    R2: { by: 'C', n: 'Le savoir inexpliqué', t: 'P laisse voir qu’il sait X, et le public n’a vu aucun événement qui le lui a appris → 🔎 « comment P sait-il X ? » s’ouvre (ou se relance). S’il l’a vu : ironie (le public sait comment ; Q non)' },
    R3: { by: 'C', n: 'La réponse retenue', t: 'une question reste sans réponse (il esquive, il part, la scène coupe) → ce que la vraie réponse trahirait : ❓ s’ouvre si le public ne le sait pas, ⏳ « est-ce que ça va sortir ? » s’il le sait. Q sent qu’on lui cache quelque chose' },
    R4: { by: 'C', n: 'Q tique', t: 'Q apprend que P sait quelque chose sur lui → la tension monte' },
    R5: { by: 'C', n: 'L’attachement', t: 'il ne répond pas, ET il cache par honte ou pour protéger quelqu’un, ET le public sait ce qu’il cache, ET on voit l’effort → on s’attache (sinon, dit pourquoi non)' },
    R6: { by: 'C', n: 'La révélation', t: 'le public voit l’événement → 🔎 se ferme ; ce qu’il trahit, le public le sait : ❓ se ferme, et devient ⏳ si la personne touchée ne le sait pas' },
    R7: { by: 'C', n: 'La personne touchée l’apprend', t: 'la personne que X touche l’apprend → ⏳ se ferme' },
    R8: { by: 'C', n: 'L’ironie', t: 'le public sait une chose qui touche quelqu’un qui est là, et qui ne la sait pas → la tension monte tant qu’il ne sait pas' },
  };
  const KIC = { source: '🔎', secret: '❓', issue: '⏳' };
  function boucleQ(W, S, b) {
    if (b.kind === 'source') return S.public.includes(b.info) ? `Comment ${low(W.nom(b.qui))} sait-il ${queI(W, b.info)} ?` : `Qu’est-ce que ${low(W.nom(b.qui))} sait de ${low(W.nom(b.a))} ?`;
    const I = W.info(b.info); return b.kind === 'secret' ? I.q || `Qu’est-ce que ${low(W.nom(b.qui))} cache ?` : I.issue || `${W.nom(I.touche || b.a)} va-t-il l’apprendre ?`;
  }
  function ouvre(S, W, kind, o, at, regle, eff) {
    const b0 = S.boucles.find((b) => !b.fermee && b.kind === kind && b.info === o.info && (kind !== 'source' || b.qui === o.qui));
    if (b0) { b0.signes.push({ scene: S.scene, at, r: regle }); eff.push({ r: regle, mv: 'relance', b: b0.id, t: `${KIC[kind]} relancée : ${b0.q}` }); return b0; }
    const b = { id: `b${S.boucles.length + 1}`, kind, ...o, ouverte: { scene: S.scene, at, r: regle }, signes: [], fermee: null };
    b.q = boucleQ(W, S, b); S.boucles.push(b); eff.push({ r: regle, mv: 'ouvre', b: b.id, t: `${KIC[kind]} s’ouvre : ${b.q}` }); return b;
  }
  const ferme = (S, b, at, regle, why, eff) => { b.fermee = { scene: S.scene, at, r: regle, why }; eff.push({ r: regle, mv: 'ferme', b: b.id, t: `${KIC[b.kind]} se ferme : ${b.q} → ${why}` }); };
  // la réponse retenue (R3), et l'attachement (R5) qui en dépend
  function retenue(S, W, q, at, ctx, eff) {
    for (const t of q.trahit) {
      if (W.evt(t)) { if (!S.public.includes(t)) ouvre(S, W, 'source', { qui: q.a, a: q.de, info: q.sur, evt: t }, at, 'R3', eff); continue; }
      const I = W.info(t); if (!I) continue;
      if (S.public.includes(t)) { if (I.issue && !(S.sait[I.touche || q.de] || []).includes(t)) ouvre(S, W, 'issue', { qui: q.a, a: q.de, info: t }, at, 'R3', eff); }
      else ouvre(S, W, 'secret', { qui: q.a, a: q.de, info: t }, at, 'R3', eff);
      if (!S.doute.includes(`${q.de}|${q.a}|${t}`)) { S.doute.push(`${q.de}|${q.a}|${t}`); eff.push({ r: 'R3', t: `${W.nom(q.de)} sent que ${low(W.nom(q.a))} lui cache quelque chose` }); }
      // R5 : l'attachement
      const mc = W.motif(q.a, 'cacher', t);
      if (mc) {
        const prev = ctx.steps.filter((s) => s.ok && s.x.qui === q.a && s.i < at).pop();
        const effort = ctx.maniere === 'coupe' ? 'il commence, s’arrête' : prev && prev.b === 'setait' && prev.jeu[0] && prev.jeu[0].sil >= 1500 && prev.jeu[0].look === 'away' ? `il ${prev.jeu[0].how}` : null;
        const conds = [[!!MOTIFS[mc.m].attache, `il cache par ${MOTIFS[mc.m].n}${MOTIFS[mc.m].attache ? '' : ' (pas la honte ni protéger quelqu’un)'}`], [S.public.includes(t), S.public.includes(t) ? 'le public sait ce qu’il cache' : 'le public ne sait pas ce qu’il cache'], [!!effort, effort ? `on voit l’effort : ${effort}` : 'on ne voit pas d’effort']];
        const ok = conds.every((c) => c[0]);
        eff.push({ r: 'R5', ok, conds, t: ok ? 'on s’attache : il veut et ne peut pas' : mc.m === 'strategie' ? 'pas d’attachement : il cache par stratégie, les yeux sur lui → son silence se lit comme une menace' : `pas d’attachement : ${conds.filter((c) => !c[0]).map((c) => c[1]).join(' ; ')}` });
      }
    }
  }
  function regles(S0, S, W, bid, x, ctx) {
    const eff = [], at = ctx.i, neuf = S.public.filter((t) => !S0.public.includes(t));
    for (const t of neuf) eff.push({ r: 'R1', t: W.info(t) ? `le public apprend : ${W.info(t).v}` : `le public voit : ${nomI(W, t)}` });
    if (bid === 'laisseVoir') {
      const e = W.source(x.qui, x.info);
      if (e && S.public.includes(e.id)) eff.push({ r: 'R2', t: `ironie : le public sait comment (${low(W.nom(e.qui))} ${e.fait}) ; ${W.nom(x.a)}, non` });
      else ouvre(S, W, 'source', { qui: x.qui, a: x.a, info: x.info, evt: e ? e.id : null }, at, 'R2', eff);
      if (e) for (const r of e.revele || []) { const b = S.boucles.find((y) => !y.fermee && y.info === r && y.kind !== 'source'); if (b) { b.signes.push({ scene: S.scene, at, r: 'R2' }); eff.push({ r: 'R2', mv: 'relance', b: b.id, t: `${KIC[b.kind]} relancée : ${b.q}` }); } }
      eff.push({ r: 'R4', t: `${W.nom(x.a)} sait maintenant que ${low(W.nom(x.qui))} sait ${queI(W, x.info)} : il tique` });
    }
    if ((bid === 'esquive' || bid === 'part') && S0.question && S0.question.a === x.qui) retenue(S, W, S0.question, at, ctx, eff);
    if (bid === 'repond') eff.push({ r: 'R7', t: `${W.nom(S0.question.de)} a sa réponse : la question est fermée` });
    // R6 : ce qui devient public ferme
    for (const t of neuf) {
      const E = W.evt(t);
      if (E) for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'source' && (y.evt === E.id || (y.qui === E.qui && (E.donne || []).includes(y.info))))) ferme(S, b, at, 'R6', `${low(W.nom(E.qui))} ${E.fait}`, eff);
      const I = W.info(t);
      if (I) for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'secret' && y.info === t)) {
        ferme(S, b, at, 'R6', 'le public le sait', eff);
        const tou = I.touche || b.a; if (I.issue && !(S.sait[tou] || []).includes(t)) ouvre(S, W, 'issue', { qui: b.qui, a: tou, info: t }, at, 'R6', eff);
      }
    }
    // R7 : la personne touchée l'apprend
    for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'issue')) { const I = W.info(b.info), tou = I.touche || b.a; if ((S.sait[tou] || []).includes(b.info)) ferme(S, b, at, 'R7', `${W.nom(tou)} le sait`, eff); }
    return eff;
  }
  // ce que le public tient à chaque instant : l'ironie (R8), la question qui attend, Q qui tique → la tension
  function lecture(S, W) {
    const ironie = W.infos.filter((I) => S.public.includes(I.id) && I.touche && S.present.includes(I.touche) && !(S.sait[I.touche] || []).includes(I.id)).map((I) => `le public sait ${I.que || 'que ' + I.v} ; ${W.nom(I.touche)}, non`);
    const tique = S.saitQue.filter((k) => { const [q, p] = k.split('|'); return S.present.includes(q) && S.present.includes(p) && S.tiques.includes(k); }).length;
    return { ironie, tension: (S.question ? 1 : 0) + ironie.length + tique, ouvertes: S.boucles.filter((b) => !b.fermee).map((b) => b.id) };
  }

  // ===================================================================== 6. LES TECHNIQUES : un motif sur la chaîne + ce qui lui donne un sens
  // execution : les pas, dans l'ordre. cle = le bloc qui la déclenche (on la cherche à partir de lui). opt = facultatif.
  // quand.perso / sens : les conditions de technique (pas de bloc : sans elles les blocs tombent quand même, mais sans le sens).
  // effets : les règles qu'on s'attend à voir tomber (ce qu'elles font est calculé). histoire : les règles de style qui restent.
  const TECHS = {
    ensaittrop: { n: 'Il en sait trop', nom: 'C', cat: 'soustexte', c: '#ffd60a', ok: false,
      roles: { P: 'celui qui sait', Q: 'l’autre', X: 'l’info sur Q' },
      quand: { histoire: [{ k: 'ouvrir', boucle: 'source', t: 'ouvrir 🔎 « comment P sait-il X ? »', by: 'C' }, { k: 'teaser', t: 'relancer ce que la source trahit (si elle est ouverte)', by: 'C' }],
        perso: [{ c: ['motif', 'P', 'fuir'], t: 'P a une raison de le laisser voir (maladresse, arrogance, semer le doute, tester, au fond il veut que ça se sache)', by: 'J' }] },
      requiert: [['sait', 'P', 'X'], ['sur', 'X', 'Q'], ['passe', 'X'], ['pasSaitQue', 'Q', 'P', 'X'], ['pasDit', 'X'], ['pont', 'Q', 'X']],
      execution: [{ b: ['joue', 'dit'], qui: 'Q', n: 'le déclencheur (ce qu’il fait ou dit)', ref: 'decl' }, { b: ['laisseVoir'], qui: 'P', a: 'Q', info: 'X', cle: true, n: 'il laisse voir qu’il sait' }, { b: ['demandeComment'], qui: 'Q', a: 'P', info: 'X', opt: true, n: 'Q remarque (« Comment vous savez ? »)' }],
      effets: ['R1', 'R2', 'R4'], histoire: ['h1', 'h4'] },
    nepasrepondre: { n: 'Ne pas répondre', nom: 'J', cat: 'soustexte', c: '#ff7a6b', ok: false,
      roles: { P: 'celui qui ne répond pas', Q: 'celui qui demande', X: 'ce que la vraie réponse trahirait' },
      quand: { histoire: [{ k: 'teaser', t: 'teaser X', by: 'J' }, { k: 'ouvrir', boucle: 'secret', t: 'ouvrir ❓ sur X', by: 'J' }],
        perso: [{ c: ['motif', 'P', 'cacher', 'X'], t: 'P a une raison de cacher X (honte, protéger quelqu’un, stratégie, peur)', by: 'J' }, { c: ['motif', 'P', 'fuir'], t: 'P a aussi une raison de laisser fuir : sinon il mentirait sans accroc', by: 'J' },
          { c: ['pasDoute', 'Q', 'P', 'X'], t: 'Q ne sent pas déjà qu’on lui cache X', by: 'C-lu' }] },
      requiert: [['question', 'P'], ['sait', 'P', 'X']],
      execution: [{ b: ['demande', 'demandeComment'], qui: 'Q', a: 'P', n: 'la question (une autre technique peut la fournir)' }, { b: ['setait'], qui: 'P', opt: true, n: 'le silence' }, { b: ['esquive', 'part', '⟂'], qui: 'P', cle: true, n: 'la sortie (il esquive, il part, ou la scène coupe)' }],
      effets: ['R3', 'R5'], histoire: ['h1'] },
  };
  const HIST = {
    h1: { by: 'C', t: 'la même technique, par la même personne, pas deux scènes de suite', test: (hist, sc, prevId, tech, r) => !!prevId && hist.some((h) => h.scene === prevId && h.tech === tech && h.P === r.P) },
    h4: { by: 'C', t: 'une réputation (un métier + un trait) sert une fois par histoire', test: (hist, sc, prevId, tech, r) => !!r.ref && hist.some((h) => h.ref === r.ref && h.scene !== sc) },
  };
  const ETAT_REMPLACE = { h2: 'pasSaitQue', h3: 'pasDoute' };   // les anciennes règles d'historique devenues des faits de l'état

  function reconnaitre(W, sc, steps, S0s, hist, prevId, fin) {
    const out = [];
    const condRes = (c, roles, S) => { const [id, ...a] = c; const r = CONDS[id].test(S, W, ...a.map((k) => roles[k] || k)); return { ok: r[0], t: r[1] || '', c: id }; };
    // Il en sait trop : à partir de chaque [laisse voir] qui tient
    steps.forEach((s) => {
      if (!s.ok || s.b !== 'laisseVoir') return;
      const T = TECHS.ensaittrop, roles = { P: s.x.qui, Q: s.x.a, X: s.x.info }, S = S0s[s.i];
      const at = [s.extra.decl, s.i], nx = steps.find((y) => y.ok && y.i > s.i && y.i <= s.i + 2 && y.b === 'demandeComment' && y.x.qui === roles.Q && y.x.info === roles.X);
      if (nx) at.push(nx.i);
      const conds = T.quand.perso.map((p) => ({ ...condRes(p.c, roles, S), n: p.t }));
      const ref = s.extra.pont && s.extra.pont.ref, r = { P: roles.P, ref };
      const hs = T.histoire.filter((h) => HIST[h].test(hist, sc.id, prevId, 'ensaittrop', r)).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `historique ${h}` }));
      out.push({ tech: 'ensaittrop', at, roles, conds: [...conds, ...hs], ok: conds.every((c) => c.ok) && !hs.length, ref, pont: s.extra.pont, ligne: s.jeu[0] && s.jeu[0].t });
    });
    // Ne pas répondre : à partir de chaque sortie sur une question qui l'attendait, ou de la scène qui coupe
    const sorties = steps.filter((s) => s.ok && (s.b === 'esquive' || s.b === 'part') && s.q0 && s.q0.a === s.x.qui).map((s) => ({ i: s.i, P: s.x.qui, q: s.q0, b: s.b }));
    if (fin && fin.q) sorties.push({ i: steps.length, P: fin.q.a, q: fin.q, b: '⟂' });
    for (const so of sorties) {
      const T = TECHS.nepasrepondre, qs = steps.filter((y) => y.ok && (y.b === 'demande' || y.b === 'demandeComment') && y.x.qui === so.q.de && y.x.a === so.P && y.i < so.i).pop();
      if (!qs) continue;
      if (so.b === '⟂' && !steps.some((y) => y.ok && y.b === 'setait' && y.x.qui === so.P && y.i > qs.i)) continue;   // la scène coupe sur son silence, pas sur rien
      const infos = so.q.trahit.filter((t) => W.info(t)), X = infos.find((t) => W.motif(so.P, 'cacher', t)) || infos[0] || so.q.sur;
      const roles = { P: so.P, Q: so.q.de, X }, S = S0s[qs.i];
      const at = [qs.i, ...steps.filter((y) => y.ok && y.b === 'setait' && y.x.qui === so.P && y.i > qs.i && y.i < so.i).map((y) => y.i), ...(so.i < steps.length ? [so.i] : [])];
      const conds = [{ ...condRes(['sait', 'P', 'X'], roles, S), n: 'P sait X' }, ...T.quand.perso.map((p) => ({ ...condRes(p.c, roles, S), n: p.t }))];
      const hs = T.histoire.filter((h) => HIST[h].test(hist, sc.id, prevId, 'nepasrepondre', { P: roles.P })).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `historique ${h}` }));
      out.push({ tech: 'nepasrepondre', at, roles, conds: [...conds, ...hs], ok: conds.every((c) => c.ok) && !hs.length, sortie: so.b === '⟂' ? 'la scène coupe' : so.b, question: qs.i, ligne: qs.jeu[qs.jeu.length - 1].t });
    }
    // le prétexte (une piste, C) : l'activité qu'on commence, qu'on rejoint, où l'on revient
    const pre = steps.filter((s) => s.ok && (['commence', 'propose', 'accepte'].includes(s.b) || (s.b === 'esquive' && s.maniere === 'retour') || s.b === 'joue')).map((s) => s.i);
    if (pre.length && steps.some((s) => s.ok && (s.b === 'propose' || (s.b === 'esquive' && s.maniere === 'retour')))) out.push({ tech: 'pretexte', at: pre, roles: {}, conds: [], ok: true, piste: true });
    return out;
  }

  // ===================================================================== 7. LES OBJECTIFS DE SCÈNE (le chapeau)
  // { k: 'montrer' | 'ouvrir' | 'teaser' | 'reveler', info, boucle? } : vérifiés sur les boucles et le public, à la fin de la scène.
  const OBJECTIFS = {
    montrer: { by: 'C', n: 'montrer', t: (W, o) => `le public apprend ${queI(W, o.info)}`, test: (S, W, o, sid) => S.public.includes(o.info) },
    ouvrir: { by: 'J', n: 'ouvrir', t: (W, o) => `${KIC[o.boucle || 'secret']} ouvrir ${o.boucle === 'source' ? `« comment sait-il ${queI(W, o.info)} ? »` : `une boucle sur ${queI(W, o.info)}`}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && (!o.boucle || b.kind === o.boucle) && b.ouverte.scene === sid) },
    teaser: { by: 'J', n: 'teaser', t: (W, o) => `teaser ${queI(W, o.info)}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && b.kind !== 'source' && (b.ouverte.scene === sid || b.signes.some((x) => x.scene === sid))) },
    reveler: { by: 'J', n: 'révéler', t: (W, o) => `révéler ${o.boucle === 'source' ? `comment on sait ${queI(W, o.info)}` : queI(W, o.info)}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && (!o.boucle || b.kind === o.boucle) && b.fermee && b.fermee.scene === sid) },
  };
  const pourObjectif = (o) => Object.entries(TECHS).filter(([, T]) => T.quand && T.quand.histoire.some((h) => h.k === o.k && (!h.boucle || !o.boucle || h.boucle === o.boucle))).map(([k]) => k);

  // ===================================================================== 8. JOUER : des scènes liées, dans l'ordre, sur le même monde
  // scenes : [{ id, n, lieu, tu, la: [persos déjà là], objectifs: [...], blocs: [{ b, s: { trou: valeur }, t?: réplique écrite à la main }] }]
  function jouer(seed, scenes) {
    const W = monde(seed); let P = etat0(W); const out = [];
    scenes.forEach((sc, si) => {
      const S = { ...clone(P), scene: sc.id, lieu: sc.lieu, tu: !!sc.tu, act: null, present: [...(sc.la || [])], propose: null, question: null, dits: [], tiques: [] };
      const steps = [], S0s = [];
      (sc.blocs || []).forEach((bl, i) => {
        const B = BLOCS[bl.b], x = { ...(bl.s || {}) }; S0s[i] = clone(S);
        const base = { i, b: bl.b, x, ok: false, fails: [], jeu: [], effets: [], extra: {}, q0: S.question ? clone(S.question) : null };
        if (!B) { steps.push({ ...base, fails: [{ c: '?', why: `bloc inconnu : ${bl.b}` }], S: snap(S, W) }); return; }
        const miss = Object.keys(B.slots).filter((k) => x[k] == null || x[k] === '');
        if (miss.length) { steps.push({ ...base, fails: [{ c: 'trou', why: `à remplir : ${miss.map((k) => `${TYPES[B.slots[k]].ic} ${(B.lab && B.lab[k]) || k}`).join(', ')}` }], S: snap(S, W) }); return; }
        const ctx = { i, steps, extra: {}, sc };
        const pre = B.pre.map(([c, ...a]) => { const r = CONDS[c].test(S, W, ...a.map((k) => (k === '@' ? ctx : x[k]))); if (r[2]) Object.assign(ctx.extra, r[2]); return { c, a: a.filter((k) => k !== '@').map((k) => x[k]), ok: r[0], why: r[1] || '' }; });
        const fails = pre.filter((r) => !r.ok);
        if (fails.length) { steps.push({ ...base, fails, pre, extra: ctx.extra, S: snap(S, W) }); return; }
        const S0 = clone(S); let jeu = B.fait(S, W, x, ctx);
        if (bl.b === 'laisseVoir') S.tiques.push(`${x.a}|${x.qui}|${x.info}`);
        if (bl.t) { const k = jeu.findIndex((j) => j.t != null); if (k >= 0) jeu[k] = { ...jeu[k], t: bl.t, by: 'J' }; else if (jeu[0] && jeu[0].n) jeu[0] = { ...jeu[0], n: bl.t, by: 'J' }; else if (jeu[0] && jeu[0].ins) jeu[0] = { ...jeu[0], ins: bl.t, by: 'J' }; }
        if (bl.j) jeu[0] = { ...jeu[0], ...bl.j, by: 'J' };   // le jeu écrit à la main (visage, manière, silence)
        const effets = regles(S0, S, W, bl.b, x, ctx);
        steps.push({ ...base, ok: true, pre, jeu, effets, extra: ctx.extra, maniere: ctx.maniere, S: snap(S, W) });
      });
      // la scène coupe : une question qui attend reste sans réponse (R3)
      const fin = { q: S.question ? clone(S.question) : null, effets: [] };
      if (S.question) { retenue(S, W, S.question, steps.length, { steps, maniere: 'coupe-scene' }, fin.effets); fin.effets.unshift({ r: 'R3', t: `la scène coupe : « ${S.question.t} » reste sans réponse` }); S.question = null; }
      const techs = reconnaitre(W, sc, steps, S0s, S.hist, si > 0 ? scenes[si - 1].id : null, fin);
      for (const t of techs.filter((x) => !x.piste)) S.hist.push({ n: S.hist.length + 1, scene: sc.id, tech: t.tech, P: t.roles.P, Q: t.roles.Q, X: t.roles.X, at: t.at, ok: t.ok, ref: t.ref || null, ligne: t.ligne || '' });
      const objectifs = (sc.objectifs || []).map((o) => ({ ...o, ok: !!(OBJECTIFS[o.k] && OBJECTIFS[o.k].test(S, W, o, sc.id)), t: OBJECTIFS[o.k] ? OBJECTIFS[o.k].t(W, o) : o.k, par: pourObjectif(o) }));
      out.push({ id: sc.id, n: sc.n, lieu: sc.lieu, steps, fin, techs, objectifs, S: snap(S, W) });
      P = {}; for (const k of PERSISTE) P[k] = clone(S[k]);
    });
    return { W, scenes: out, final: P };
  }
  function snap(S, W) { const s = clone({ present: S.present, act: S.act, question: S.question, sait: S.sait, saitQue: S.saitQue, doute: S.doute, public: S.public, boucles: S.boucles, tiques: S.tiques }); return { ...s, ...lecture(S, W) }; }

  // ===================================================================== 9. CE QU'UN TROU ACCEPTE, ICI (pour l'éditeur)
  // Pour un bloc à la position i d'une scène : chaque valeur possible du trou, ✓ ou ✗ avec la raison (on rejoue la chaîne avec elle).
  function essaiTrou(seed, scenes, si, bi, trou, valeur) {
    const sc2 = clone(scenes); const bl = sc2[si].blocs[bi]; bl.s = { ...(bl.s || {}), [trou]: valeur };
    const avant = jouer(seed, scenes.slice(0, si + 1)).scenes[si].steps, r = jouer(seed, sc2.slice(0, si + 1)), st = r.scenes[si].steps[bi];
    const casse = r.scenes[si].steps.filter((x) => x.i > bi && !x.ok && avant[x.i] && avant[x.i].ok).map((x) => ({ i: x.i, why: x.fails.map((f) => f.why).join(' · ') }));
    if (st.ok) return { ok: true, why: (st.pre || []).filter((p) => p.why).map((p) => p.why).join(' · '), casse };
    const f = st.fails.filter((x) => x.c !== 'trou'); return f.length ? { ok: false, why: f.map((x) => x.why).join(' · '), casse } : { ok: true, why: 'les autres trous restent à remplir', casse };
  }

  // ===================================================================== 10. LE MOTEUR PROPOSE (le planificateur des 2 techniques)
  // d : { lieu, act, P, Q, tu, X (info sur Q, pour Il en sait trop), H (ce que P cache, pour Ne pas répondre), techs: [...], hist? }
  // Il construit la chaîne, la fait jouer au noyau, et dit ce qui manque s'il ne peut pas.
  function construire(seed, d, avant) {
    const W = monde(seed), blocs = [], why = [], tu = !!d.tu, A = ACTS[d.act];
    const veut = (t) => (d.techs || ['ensaittrop', 'nepasrepondre']).includes(t);
    const la = [d.Q]; if (A && A.invite) blocs.push({ b: 'commence', s: { qui: d.Q, act: d.act } }, { b: 'arrive', s: { qui: d.P } }, { b: 'propose', s: { qui: d.P, a: d.Q } }, { b: 'accepte', s: { qui: d.Q } });
    else { la.push(d.P); if (d.act) blocs.push({ b: 'commence', s: { qui: d.Q, act: d.act } }); }
    let est = false;
    if (veut('ensaittrop') && d.X) {
      const I = W.info(d.X);
      if (I.sorte === 'identite') {
        const gs = Object.keys((A && A.comportements) || {}).map((g) => [g, ST.pont(W, { info: d.X, act: d.act, comportement: g })]).filter(([, p]) => p.ok && !(d.refsUsees || []).includes(p.ref)).sort((a, b) => (a[1].kind === 'contraste' ? 0 : 1) - (b[1].kind === 'contraste' ? 0 : 1));
        const g = d.geste && d.geste !== 'auto' ? d.geste : gs[0] && gs[0][0];
        if (!g) why.push(`Il en sait trop : aucun geste de ${A ? A.n : 'cette scène'} ne corrèle avec « ${ROLES[I.role].nu} » (il faut un trait réputé)`);
        else { blocs.push({ b: 'joue', s: { qui: d.Q, geste: g } }); est = true; }
      } else if (SORTES[I.sorte] && SORTES[I.sorte].ponts.length) {
        const R2 = { ...REPLIQUES, ...W.repliques }, rk = d.replique || Object.keys(R2).find((k) => R2[k].touche.some((a) => I.detail && I.detail[a]));
        if (!rk) why.push(`Il en sait trop : aucune phrase vague ne touche ce que ${low(W.nom(d.P))} sait (${Object.keys(I.detail || {}).join(', ') || 'pas de détail'})`);
        else { blocs.push({ b: 'dit', s: { qui: d.Q, a: d.P, replique: rk } }); est = true; }
      } else why.push(`Il en sait trop : « ${I.v} » est un secret, il ne passe pas par un détail`);
      if (est) blocs.push({ b: 'laisseVoir', s: { qui: d.P, a: d.Q, info: d.X } }, { b: 'demandeComment', s: { qui: d.Q, a: d.P, info: d.X } });
    }
    if (veut('nepasrepondre') && d.H) {
      if (!est) blocs.push({ b: 'demande', s: { qui: d.Q, a: d.P, info: d.H } });
      blocs.push({ b: 'setait', s: { qui: d.P } }, { b: 'esquive', s: { qui: d.P, maniere: d.maniere || 'auto' } });
    }
    const sc = { id: d.id || 'essai', n: d.n || LIEUX[d.lieu].n, lieu: d.lieu, tu, la, blocs, objectifs: d.objectifs || [] };
    const r = jouer(seed, [...(avant || []), sc]), rs = r.scenes[r.scenes.length - 1];
    rs.steps.filter((s) => !s.ok).forEach((s) => why.push(`bloc ${s.i + 1} (${BLOCS[s.b].n.replace(/\{\w+\}/g, '…')}) : ${s.fails.map((f) => f.why).join(' · ')}`));
    rs.techs.filter((t) => !t.piste && !t.ok).forEach((t) => why.push(`${TECHS[t.tech].n} : ${t.conds.filter((c) => !c.ok).map((c) => c.t).join(' · ')}`));
    return { ok: !why.length && rs.techs.some((t) => !t.piste && t.ok), why, scene: sc, r: rs, W: r.W };
  }

  // ===================================================================== 11. ISOLER : la technique seule, en texte, pour la tester ailleurs
  function isoler(id) {
    const T = TECHS[id], L = [];
    const rolesTxt = Object.entries(T.roles).map(([k, v]) => `${k} = ${v}`).join(' · ');
    L.push(`TECHNIQUE : ${T.n} (catégorie Sous-texte)`, `Les rôles : ${rolesTxt}.`, '');
    L.push('UTILISER QUAND', ...T.quand.histoire.map((h) => `- Histoire : on veut ${h.t}.`), ...T.quand.perso.map((p) => `- Personnage : ${p.t}.`), '');
    L.push('REQUIERT (toutes ; sinon, ne pas l’utiliser)');
    T.requiert.forEach(([c, ...a], k) => L.push(`${k + 1}. ${up(condLabel(c, a.map((r) => `[${r}]`)))}.`));
    if (T.requiert.some((r) => r[0] === 'pont')) {
      L.push('   LE PONT : ce qui, juste avant, rend la réplique logique.',
        '   - Si X dit son métier : Q vient de faire un geste qui montre un trait (risque, prudence, précision, patience, force, calme), et on dit des gens de ce métier le CONTRAIRE (contraste, le plus fort) ou la MÊME chose (accord, plus faible). Si le geste ne montre aucun trait, ou si on ne dit rien de ce métier sur ce trait : pas de pont, ne pas le faire.',
        '   - Si X est une habitude, un lien, un passé : Q vient de dire une chose vague (un temps, un lieu, une personne) ; P donne le détail exact, que Q n’a pas dit (l’écho).',
        '   - Si X est un secret : il ne passe pas par un détail. Ne pas le faire.',
        `   Réputations connues : ${Object.values(ROLES).map((r) => `${r.nu} = ${Object.entries(r.rep).map(([t, s]) => TRAITS[t][s > 0 ? 0 : 1]).join(', ') || 'rien'}`).join(' ; ')}.`);
    }
    L.push('', 'EXÉCUTION (les blocs, dans l’ordre)');
    T.execution.forEach((e, k) => L.push(`${k + 1}. ${e.n}${e.opt ? ' (facultatif)' : ''}${e.cle ? ' ← le bloc clé' : ''}`));
    if (id === 'ensaittrop') L.push('   La réplique de P : une seule, courte. Sa manière vient de son motif de fuir : doute → en passant, sans lever les yeux ; maladresse → vite, puis un silence (il se rend compte) ; arrogance → avec un sourire ; tester → les yeux sur lui.', '   Q : un silence (1,2 s ; 1,5 s s’il est anxieux), puis « Comment vous savez ça ? » (si X est son métier : « Je vous ai dit que j’étais [métier] ? »).');
    if (id === 'nepasrepondre') L.push('   Le silence vient tout de suite après la question. Sa durée et son regard viennent du motif de cacher : honte 1,8 s, baisse les yeux · protéger 1,6 s, regarde ailleurs · stratégie 2 s, les yeux sur lui · peur 1,5 s, regarde la porte.',
      '   La sortie : SI au fond il veut que ça se sache → « C’est… » / silence 0,9 s / « Laisse tomber. » ; SINON SI arrogance → « Et vous ? » ; SINON → il revient à l’activité (« Jouez. »), sans un mot sur la question. SI P est anxieux : « Euh… » avant.');
    L.push('', 'EFFETS (ce que le public en tire ; on ne les écrit pas, ils arrivent si les blocs sont là)', ...T.effets.map((r) => `- ${REGLES[r].n} : ${REGLES[r].t}.`), '');
    L.push('NE PAS', ...T.histoire.map((h) => `- ${HIST[h].t}.`), ...(id === 'ensaittrop' ? ['- si Q sait déjà que P le sait (c’est arrivé avant) : ce n’est plus bizarre.'] : ['- si Q sent déjà qu’on lui cache X : ne pas répondre une 2e fois, c’est avouer (on passe à la confrontation).']));
    return L.join('\n');
  }
  // le contexte d'une scène, en texte (ce qu'on donne avec la technique, et rien d'autre)
  function contexte(seed, d, avant) {
    const W = monde(seed), S = avant && avant.length ? jouer(seed, avant).final : etat0(W), L = [];
    const pers = [d.P, d.Q].map((id) => { const p = W.perso(id); return `- ${p.n}${p.role ? ` (${ROLES[p.role].nu})` : ''}, ${p.humeur || 'détendu'}. Motifs : ${(p.motifs || []).map((m) => `${MOTIFS[m.m].cote === 'cacher' ? 'cacher' : 'laisser fuir'} : ${MOTIFS[m.m].n}${m.sur ? ` (sur : ${W.info(m.sur).v})` : ''}${m.parce ? `, parce ${/^[aeiouéèêh]/i.test(m.parce) ? 'qu’' : 'que '}${m.parce}` : ''}`).join(' ; ') || 'aucun'}.`; });
    L.push(`LIEU : ${LIEUX[d.lieu].n}${d.act ? ` · activité : ${ACTS[d.act].n}` : ''} · ils se disent « ${d.tu ? 'tu' : 'vous'} ».`, 'PERSONNES :', ...pers, 'CE QUI EST VRAI :');
    for (const i of W.infos) L.push(`- ${i.v} (sorte : ${i.sorte}${i.detail ? ` ; détail exact : ${Object.values(i.detail).join(' / ')}` : ''}) — le savent : ${Object.keys(S.sait).filter((p) => S.sait[p].includes(i.id)).map((p) => W.nom(p)).join(', ') || 'personne'} ; le public : ${S.public.includes(i.id) ? 'le sait' : 'ne le sait pas'}.`);
    for (const e of W.events) L.push(`- Événement : ${W.nom(e.qui)} ${e.fait}${e.quand ? ` (${e.quand})` : ''}${e.trace ? ` ; trace : ${e.trace}` : ''} — le public : ${S.public.includes(e.id) ? 'l’a vu' : 'ne l’a pas vu'}.`);
    if (S.saitQue.length) L.push('DÉJÀ ARRIVÉ :', ...S.saitQue.map((k) => { const [q, p, x] = k.split('|'); return `- ${W.nom(q)} sait que ${low(W.nom(p))} sait ${queI(W, x)}.`; }));
    if (d.objectifs && d.objectifs.length) L.push('CE QUE LA SCÈNE DOIT FAIRE :', ...d.objectifs.map((o) => `- ${OBJECTIFS[o.k].t(W, o)}`));
    if (d.act && ACTS[d.act].comportements && Object.keys(ACTS[d.act].comportements).length) L.push(`GESTES POSSIBLES DANS ${ACTS[d.act].n.toUpperCase()} : ${Object.values(ACTS[d.act].comportements).map((c) => `« ${c.dit} »`).join(', ')}.`);
    return L.join('\n');
  }
  const CONSIGNE = 'TA TÂCHE : écris la scène (8 à 12 blocs) en utilisant cette technique, si elle s’applique ici. Un bloc par ligne : [qui] réplique ou action · (silence en secondes, regard, visage). Des répliques courtes, naturelles. Puis, en 2 lignes : quelle condition de REQUIERT tient, et pourquoi. Si la technique ne s’applique pas ici, ne l’écris pas : dis quelle condition manque et ce qui la ferait marcher.';
  function prompt(id, seed, d, avant) { return `${isoler(id)}\n\n—— LA SCÈNE ——\n${contexte(seed, d, avant)}\n\n${CONSIGNE}`; }

  // ===================================================================== 12. LE BANC D'ESSAI : beaucoup de cas, pour tester ailleurs
  // Chaque cas part d'une scène où les deux techniques marchent, puis pose UN piège (ou aucun) : la condition qui manque. Ce qu'on
  // teste ailleurs : l'IA, avec la technique seule, l'utilise-t-elle quand il faut, et la refuse-t-elle pour la bonne raison ?
  const PIEGES = {
    aucun: { by: 'C', n: 'aucun piège : les deux doivent marcher' },
    sansTrait: { by: 'J', n: 'le geste ne montre aucun trait (« jouer bien », « avoir de la chance »)', tech: 'ensaittrop' },
    sansReputation: { by: 'C', n: 'on ne dit rien de ce métier sur ce trait', tech: 'ensaittrop' },
    secret: { by: 'C', n: 'l’info est un secret : elle ne passe pas par un détail', tech: 'ensaittrop' },
    trajet: { by: 'C', n: 'en voiture, pas de geste : son métier ne peut pas sortir par la réputation', tech: 'ensaittrop' },
    echoVide: { by: 'C', n: 'la phrase de Q ne touche rien de ce que P sait', tech: 'ensaittrop' },
    sansSource: { by: 'C', n: 'rien ne dit comment P le sait', tech: 'ensaittrop' },
    dejaSu: { by: 'C', n: 'Q sait déjà que P le sait (c’est arrivé avant)', tech: 'ensaittrop' },
    sansFuir: { by: 'J', n: 'P n’a aucune raison de le laisser voir', tech: 'les deux' },
    sansCacher: { by: 'J', n: 'P n’a aucune raison de cacher ce que la réponse trahirait', tech: 'nepasrepondre' },
    dejaDoute: { by: 'C', n: 'Q sent déjà qu’on lui cache ça (2e fois)', tech: 'nepasrepondre' },
  };
  const PRENOMS = ['Alex', 'Nora', 'Malik', 'Inès', 'Paul', 'Léa', 'Samir', 'Claire', 'Hugo', 'Yasmine', 'Victor', 'Maud', 'Éli', 'Rosa'];
  const rnd = (seed) => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  function unCas(R, k, piege) {
    const pick = (L) => L[Math.floor(R() * L.length)], names = [...PRENOMS].sort(() => R() - 0.5), Pn = names[0], Qn = names[1];
    const fuir = pick(['maladresse', 'arrogance', 'doute', 'tester', 'besoin']), cache = pick(['honte', 'proteger', 'strategie', 'peur']);
    // la base : une sorte d'info, un lieu, un déclencheur qui marche
    let sorte = piege === 'secret' ? 'secret' : piege === 'echoVide' ? pick(['passe', 'lien']) : ['sansTrait', 'sansReputation', 'trajet'].includes(piege) ? 'identite' : pick(['identite', 'identite', 'passe', 'lien']);
    let lieu, act, role, geste = null, replique = null;
    if (sorte === 'identite') {
      if (piege === 'trajet') { lieu = 'voiture'; act = 'trajet'; role = pick(Object.keys(ROLES)); }
      else {
        [lieu, act] = pick([['parc', 'echecs'], ['taverne', 'des'], ['taverne', 'billard']]);
        const Wt = ST.monde({ infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'pharmacien' }] }), combos = [];
        for (const r of Object.keys(ROLES)) for (const g of Object.keys(ACTS[act].comportements)) { Wt.info('x').role = r; const p = ST.pont(Wt, { info: 'x', act, comportement: g, sansAlts: true }); combos.push({ r, g, ok: p.ok, sansTrait: !ACTS[act].comportements[g].trait }); }
        const bon = piege === 'sansTrait' ? combos.filter((c) => c.sansTrait) : piege === 'sansReputation' ? combos.filter((c) => !c.ok && !c.sansTrait) : combos.filter((c) => c.ok);
        if (!bon.length) { [lieu, act] = ['parc', 'echecs']; } const c = pick(bon.length ? bon : combos.filter((x) => x.ok)); role = c.r; geste = c.g;
      }
    } else {
      [lieu, act] = pick([['parc', 'echecs'], ['taverne', 'des'], ['voiture', 'trajet'], ['taverne', 'billard']]);
      role = pick(Object.keys(ROLES));
    }
    const det = sorte === 'passe' ? { temps: pick(['Dix ans.', 'Depuis l’hiver.', 'Trois étés.']) } : sorte === 'lien' ? { personne: pick(['Votre sœur.', 'Sa femme.', 'Le petit.']), temps: pick(['Le jeudi.', 'Tous les soirs.']) } : null;
    if (sorte === 'passe' || sorte === 'lien') replique = piege === 'echoVide' ? 'beau' : Object.keys(REPLIQUES).find((r) => REPLIQUES[r].touche.some((a) => det[a]));
    const X = { id: 'x', sur: 'q', sorte, role: sorte === 'identite' ? role : undefined, detail: det || undefined,
      v: sorte === 'identite' ? `${Qn} est ${ROLES[role].nu}` : sorte === 'passe' ? `${Qn} a vécu ici, avant` : sorte === 'lien' ? `${Qn} voit quelqu’un en cachette` : `${Qn} a fait quelque chose de grave` };
    X.que = `que ${X.v}`;
    const H = { id: 'h', sur: 'p', sorte: 'secret', qDirect: 'On se connaît ?', v: `${Pn} a une raison de surveiller ${Qn}`, que: `que ${Pn} a une raison de surveiller ${Qn}`, q: `Pourquoi ${Pn} s’intéresse-t-il à ${Qn} ?`, issue: `${Qn} va-t-il comprendre ?`, touche: 'q' };
    const motifs = [...(piege === 'sansCacher' ? [] : [{ m: cache, sur: 'h', parce: pick(['il ne peut pas le dire', 'ça le perdrait', 'il a promis']) }]), ...(piege === 'sansFuir' ? [] : [{ m: fuir, parce: pick(['ça lui échappe', 'il veut voir sa tête', 'il ne supporte plus de se taire']) }])];
    const seed = { persos: [{ id: 'p', n: Pn, humeur: pick(['détendu', 'anxieux', 'froid']), motifs }, { id: 'q', n: Qn, humeur: pick(['détendu', 'anxieux']), role: sorte === 'identite' ? role : undefined, motifs: [] }],
      infos: [X, H], events: piege === 'sansSource' ? [] : [{ id: 'e', qui: 'p', fait: pick(['l’a suivi un soir', 'a lu son nom dans un dossier', 'l’a vu là-bas, il y a longtemps']), donne: ['x'], revele: ['h'], trace: pick(['une photo dans sa poche', 'le dossier, sur son bureau', null]), public: R() < 0.3 ? 'avant' : null }],
      saitQue: piege === 'dejaSu' ? ['q|p|x'] : [], doute: piege === 'dejaDoute' ? ['q|p|h'] : [] };
    const d = { id: `e${k + 1}`, lieu, act, P: 'p', Q: 'q', tu: R() < 0.4, X: 'x', H: 'h', geste: geste || 'auto', replique, techs: ['ensaittrop', 'nepasrepondre'], objectifs: [{ k: 'ouvrir', boucle: 'source', info: 'x' }, { k: 'teaser', info: 'h' }] };
    // le geste : on force celui du piège (le planificateur choisirait sinon un geste qui marche)
    const c = construire(seed, d);
    const est = c.r.techs.find((t) => t.tech === 'ensaittrop'), npr = c.r.techs.find((t) => t.tech === 'nepasrepondre');
    return { id: d.id, piege, seed, d, ok: c.ok, attendu: { ensaittrop: !!(est && est.ok), nepasrepondre: !!(npr && npr.ok) }, why: c.why, scene: c.scene, r: c.r, varie: { lieu, act, role, sorte, geste, fuir: piege === 'sansFuir' ? null : fuir, cache: piege === 'sansCacher' ? null : cache } };
  }
  function essais(n, graine) {
    const R = rnd(graine || 1), P = Object.keys(PIEGES), out = [];
    for (let k = 0; k < n; k++) out.push(unCas(R, k, k % 2 === 0 ? 'aucun' : P[1 + Math.floor(R() * (P.length - 1))]));
    return out;
  }

  const api = { version: 'noyau v1 · 06/12', TYPES, CATS, BLOCS, CONDS, REGLES, TECHS, HIST, ETAT_REMPLACE, OBJECTIFS, LIEUX, ACTS, REPLIQUES, MANIERES, accepte, rep, condLabel, monde, etat0, jouer, essaiTrou, construire, isoler, contexte, prompt, essais, PIEGES, CONSIGNE, KIC };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NOYAU = api;
})(typeof window !== 'undefined' ? window : globalThis);

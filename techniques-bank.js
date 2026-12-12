// ---- 📚 THE TECHNIQUE BANK (07/12), techniques-bank.js (bank.js is the media bank: sounds, guides, prompts). Justin: « La on as une organisation très messy et surtout polluée de tout. Possible de
// garder purement l'infos de technique faites qqpart? Une banque actually clean? »
// Only the techniques that are made, in the format he chose (07/12: « B pour le moment »): roles · use when · requires · steps
// · effects · don't. Each field names things that exist in core.js (blocks, conditions, rules): no floating text.
// Each technique also says: where it comes from (his words), its status, who decided what (J = Justin, C = my proposal, C-lu =
// read in his notes), what it ADDED to the core (blocks, conditions, rules: « les techniques peuvent en ajouter », yes), and
// where it is tested.
// Nothing here is validated by him yet: status « draft ». What he validates moves to « validated ».
// The FIND part at the bottom is how the core recognizes each technique on any chain (code, not info: the page doesn't show it).
(function (root) {
  'use strict';
  // What a technique is for: his sentence, at the top of the techniques (08/12). « Is it true yet? »: STATUS, read on the code.
  const GOAL = { by: 'J', when: '08/12', statusWhen: '10/12', t: 'A technique goal is to deliver a scene objective by being aligned with how characters behave (while being engaging).',
    status: [
      ['✓', 'delivers a scene objective', '10/12: the planner (planner.js) CHOOSES: objective → the techniques that serve it → who plays each role → its blocks, played and checked (✓ / ✗ per objective). Your ✓ 10/12. Still to do: the people’s own goals, and an episode → its scenes.'],
      ['~', 'aligned with how characters behave', 'who plays P comes from their reasons (to hide, to let slip); a block that costs something asks the trait (kind | direct: does it / torn / refuses), and the trait picks the way out of a dodge. Not yet: how they feel choosing an optional step (afraid → silent, not « how? »), their own goals, beliefs.'],
      ['~', 'while being engaging', 'the audience rules compute what the audience gets (irony, a question left open, « we care »); the planner keeps the version that reaches the most objectives. No measure on real viewers yet.'],
    ] };
  const FORMAT = {
    chosen: { by: 'J', when: '07/12', q: '« B pour le moment »' },
    fields: [
      ['Roles', 'the variables of the technique (P, Q, X…) and their type. Every condition talks about them.'],
      ['Use when', 'story: the scene objectives it serves (open 🔎, tease, reveal) · person: the conditions of meaning (a reason to hide, to let it slip…).'],
      ['Requires', 'the conditions of its key block, named from the core’s list. They are the blocks’ own: not rewritten, named.'],
      ['Steps', 'the blocks, in order, each with its roles (who does it, to whom, about what); one key block (where the core finds it); optional ones.'],
      ['Effects', 'the audience rules expected (R1…). What they do is computed: the technique writes no effect.'],
      ['Don’t', 'the style rules that remain (h1, h4), and what to avoid.'],
      ['Examples', 'pairs: a bench situation where it works and the SAME situation with ONE thing changed where it doesn’t, in one neutral box (his format, 08/12): you mark it ✓ (green) or ✗ (red), a reason if you want. The criterion = the condition that refuses it. Mine are C until you mark them (Justin, 07/12: « keep good examples & especially bad examples next to good examples »).'],
    ],
    process: { by: 'J', when: '07/12', q: '« Ton processus en 5 étapes pour la technique est très bien. »', steps: [
      'You describe what you see in a real scene (your breakdown).',
      'We look for its blocks: the core’s first; a new block only if an action is missing.',
      'We name its roles, its key block, its conditions (from the list; a new condition = a new reusable object).',
      'We look at which audience rules it triggers (its effects). If none: it does nothing, or a rule is missing.',
      'We test it on the bench: cases where it must work, traps where it must not.',
    ] },
  };

  const TECHS = {
    knowsTooMuch: {
      name: 'Knows too much', nameBy: 'C', fr: 'Il en sait trop', category: 'Subtext', color: '#ffd60a', status: 'draft',
      source: [
        { by: 'J', when: '05/12', q: 'his block « [information bizarrement connue de l’autre] » (Stranger’s Pawn)' },
        { by: 'J', when: '05/12', q: '« l’[information bizarrement connue de l’autre] doit être révélée pour une raison qui corrèle avec []. Si les pharmaciens ne sont pas réputés pour bien jouer aux dés (s’ils jouent aux dés) alors ça fait du sens. Sinon, non. THIS IS THE KIND OF THING I MEAN BY SPECIFICITY AND WHERE AI GOES WRONG OFTEN. »' },
        { by: 'J', when: '06/12', q: '« Fais attention aux liens faibles : “Vous savez vous arrêter” comme “comptable”. Btw don’t always keep it simplistic : “I see you’re good at math. perks to be an accountant I presume.” »' },
        { by: 'J', when: '07/12', q: '« pt une blague/tease du genre "Ingenior hands do wonders eh?" »' },
      ],
      roles: { P: ['person', 'the one who knows'], Q: ['person', 'the other'], X: ['info', 'the info about Q'] },
      useWhen: {
        story: [{ goal: 'open', loop: 'source', t: 'open 🔎 « how does P know X? »', by: 'C' }, { goal: 'tease', x: 'betrays', t: 'bring back what the source betrays (if it is open)', by: 'C' }],
        person: [{ c: ['motive', 'P', 'leak'], t: 'P has a reason to let it show (a slip, arrogance, sowing doubt, testing, deep down wants it known, teasing)', by: 'J' }],
      },
      requires: [['knows', 'P', 'X'], ['about', 'X', 'Q'], ['canSlip', 'X'], ['notYetKnowsThat', 'Q', 'P', 'X'], ['notSaid', 'X'], ['bridge', 'Q', 'X']],
      steps: [
        { blocks: ['plays', 'says'], who: 'Q', n: 'the trigger (what Q does or says)' },
        { blocks: ['letsSlip'], who: 'P', to: 'Q', info: 'X', key: true, n: 'P lets it show' },
        { blocks: ['asksHow'], who: 'Q', to: 'P', info: 'X', optional: true, n: 'Q notices (« How do you know that? »)',
          else: { blocks: ['silent'], who: 'Q', n: 'Q doesn’t dare ask: goes silent', by: 'C', from: 'Justin, 12/12 (the plan, item 2): « J a peur → il se tait au lieu de demander »' } },
      ],
      play: [
        'P’s line: one, short. Its form and manner come from P’s reason to let it slip (example: « You count fast », an accountant):',
      ],
      effects: ['R1', 'R2', 'R4', 'R9'],
      history: ['h1', 'h4'],
      dont: ['if Q already knows that P knows (it happened before): it isn’t strange anymore.', 'a weak link (the move can read otherwise, or the trait isn’t what people say first about the job).'],
      adds: { blocks: ['letsSlip', 'asksHow'], conditions: ['bridge', 'canSlip', 'notYetKnowsThat', 'knowsThat', 'notSaid'], rules: ['R2', 'R4'], catalog: 'the reputations of jobs (weighted ★★ / ★), the moves of each activity and the trait they show, the vague lines and what they touch, the 6 forms of the line' },
      variants: [
        { n: 'against the reputation (contrast)', t: 'Q’s move goes against what people say first about their job: the strongest.' },
        { n: 'like the reputation (match)', t: 'Q’s move is what people say about their job: weaker, Q can take it as a guess.' },
        { n: 'the echo', t: 'Q says something vague (a time, a place, a person); P gives the exact detail.' },
        { n: 'the source given (C, 07/12)', t: 'Q asks how; P answers with the source (« Your sister told me »), and the source raises a new question (R11).' },
      ],
      // ✓ / ✗ pairs: { good: a bench situation (bench.js SIT), change: the ONE thing changed for the ✗, what: that change in words,
      //   crit: the criterion in words, cond: the core condition that refuses it (or the 'use when' one),
      //   pre: true = the core checks it before placing the block (it doesn’t even try), by }
      examples: [
        { id: 'kt-weak', good: 'k8', change: { move: 'stop' }, what: 'Justin stops after a win (instead of counting fast)', cond: 'bridge', by: 'J',
          crit: 'The move must show a trait people say FIRST about the job. « Stops after a win » can read as tired or lucky, and « careful » isn’t the first thing said of accountants: weak link, refused.' },
        { id: 'kt-job', good: 'k8', change: { Q: { name: 'Justin', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Justin is a pharmacist' } }, what: 'Justin is a pharmacist (same move: counts fast)', cond: 'bridge', by: 'C',
          crit: 'The same move doesn’t fit every job: « good with numbers » isn’t what people say first about pharmacists.' },
        { id: 'kt-ride', good: 'w5', change: { act: 'ride', move: undefined }, what: 'Nora drives, Hugo is the passenger (instead of Hugo driving)', cond: 'bridge', pre: true, by: 'C',
          crit: 'Q must DO something that shows a trait. A passenger does nothing: nothing to hang the line on.' },
        { id: 'kt-secret', good: 'k1', change: { X: { kind: 'secret', v: 'Hugo is a pharmacist' } }, what: 'his job is a secret (instead of just his job)', cond: 'canSlip', pre: true, by: 'C',
          crit: 'A secret doesn’t come out through a detail in a game: it takes another technique.' },
        { id: 'kt-again', good: 'k1', change: { knowsThat: ['q|p|x'] }, what: 'Hugo already knows that Nora knows (it happened before)', cond: 'notYetKnowsThat', by: 'C',
          crit: 'It works once. The second time it isn’t strange anymore: no surprise, no question.' },
        { id: 'kt-source', good: 'k1', change: { noSource: true }, what: 'nothing in the world says how Nora knows', cond: 'knows', by: 'C',
          crit: 'P must have learned it somewhere (an event). Otherwise the core refuses: she can’t know it.' },
        { id: 'kt-noleak', good: 'k1', change: { P: { name: 'Nora' } }, what: 'Nora has no reason to let it show', cond: 'motive', by: 'J',
          crit: 'The lines can be the same, but nothing explains why she says it: she’d stay quiet, or lie smoothly.' },
      ],
      tests: ['core-tests: « The park », « Weak link », « 6 forms »', 'bench: 🔍 Knows too much: its variants, 🌍 Elsewhere, 👥 Several people'],
    },
    dontAnswer: {
      name: 'Don’t answer', nameBy: 'J', fr: 'Ne pas répondre', category: 'Subtext', color: '#ff7a6b', status: 'draft',
      source: [
        { by: 'J', when: '05/12', q: '« Sous-texte est une catégorie avec plusieurs techniques. Par exemple : "Ne pas répondre" (et ces attributs qui ne sont pas juste du texte mais des trucs qui sintegre dans le systeme. qui seront réutilisé entre scenes) Utiliser quand: * Story wise : On veux Tease x information / ouvrir x open loop a cause que y * Character wise : Le personnage a une raison d’avoir honte ou de ne pas dire la vérité a 100%. * Character wise : Le personnage a une raison de leak cette information aussi (maladresse / arrogance / a besoin de semé le doute a cause de [x]) Requiert (a créer??): - Qu’on lui pose une question sur (pt maintenant le systeme va essayer de trouver moyen d’intégré cette question (peut etre meme provient elle d’une autre techniqu )) Effet : * Peux être utiliser pour de l’exposition * Open loop / Tease d’un potentiel secret ou genre tease [info] * Attachement au personnage par conflit intérieur? mais seulement si x critere est vrai * Augmenter la tension de la scène (engagingness) »' },
      ],
      roles: { P: ['person', 'the one who doesn’t answer'], Q: ['person', 'the one who asks'], X: ['info', 'what the real answer would betray'] },
      useWhen: {
        story: [{ goal: 'tease', t: 'tease X', by: 'J' }, { goal: 'open', loop: 'secret', t: 'open ❓ on X', by: 'J' }],
        person: [{ c: ['motive', 'P', 'hide', 'X'], t: 'P has a reason to hide X (shame, protecting someone, strategy, fear)', by: 'J' }, { c: ['motive', 'P', 'leak'], t: 'P also has a reason to let it slip: otherwise they’d lie smoothly', by: 'J' },
          { c: ['notDoubting', 'Q', 'P', 'X'], t: 'Q doesn’t already sense X is being hidden', by: 'C-lu' }],
      },
      requires: [['asked', 'P'], ['knows', 'P', 'X']],
      steps: [
        { blocks: ['asks', 'asksHow'], who: 'Q', to: 'P', n: 'the question (another technique can bring it)' },
        { blocks: ['silent'], who: 'P', optional: true, n: 'the silence' },
        { blocks: ['dodges', 'leaves', '⟂'], who: 'P', key: true, n: 'the way out (dodges, leaves, or the scene cuts)' },
      ],
      play: [
        'The silence comes right after the question. Its length and look come from the reason to hide: shame 1.8 s, looks down · protecting 1.6 s, looks away · strategy 2 s, eyes on the other · fear 1.5 s, glances at the door.',
        'The way out: IF deep down they want it known → « It’s… » / silence 0.9 s / « Forget it. »; ELSE IF arrogance or teasing → « What about you? »; ELSE → back to the activity (« Your move. »), not a word about the question. IF P is anxious: « Uh… » first. IF P can’t leave (held, a moving car): no leaving.',
      ],
      effects: ['R3', 'R5'],
      history: ['h1'],
      dont: ['if Q already senses X is hidden: not answering a 2nd time is a confession (→ the confrontation).'],
      adds: { blocks: ['asks', 'silent', 'dodges'], conditions: ['asked', 'dodgeOk', 'notDoubting', 'motive'], rules: ['R3', 'R5'], catalog: 'the reasons to hide and how each is played (silence, look, face), the 4 ways to dodge' },
      variants: [
        { n: 'back to the activity', t: '« Your move. » → R3' },
        { n: 'turns it around', t: '« What about you? » → R3' },
        { n: 'starts, stops', t: '« It’s… » / « Forget it. » → R3, and R5 can hold (we see the effort)' },
        { n: 'leaves', t: '→ R3, Q stays alone with the doubt (refused where nobody can leave)' },
        { n: 'the scene cuts on the silence', t: '→ R3, stronger' },
      ],
      examples: [
        { id: 'da-nohide', good: 'd1', change: { P: { name: 'Theo', mood: 'anxious', leak: 'doubt' } }, what: 'Theo has no reason to hide it (no shame)', cond: 'motive', by: 'J',
          crit: 'Without a reason to hide, the silence reads as rudeness and the question has nothing behind it.' },
        { id: 'da-doubts', good: 'd1', change: { doubts: ['q|p|h'] }, what: 'Ines already senses he’s hiding it (2nd time)', cond: 'notDoubting', by: 'C-lu',
          crit: 'Not answering a 2nd time is a confession: it calls for the confrontation, not the same dodge.' },
        { id: 'da-noleak', good: 'd2', change: { P: { name: 'Victor', hide: 'protect' } }, what: 'Victor has no reason to let it slip (he doesn’t want to tell her)', cond: 'motive', by: 'J',
          crit: 'If nothing pushes him to say it, he lies smoothly: no visible effort, nothing for the audience to read.' },
      ],
      tests: ['core-tests: « The car », « Without a reason to hide », « The scene cuts »', 'bench: 🤐 Don’t answer: its variants, ⏱️ Moments'],
    },
    answersFor: {
      name: 'Someone answers for them', nameBy: 'C', fr: 'Un autre répond à sa place', category: 'Subtext', color: '#7ad7a0', status: 'draft',
      source: [{ by: 'C', when: '06/12', q: 'my proposal: Don’t answer, with a witness who knows (the 3rd way out)' }],
      roles: { P: ['person', 'the one who goes silent'], Z: ['person', 'the one who answers instead'], Q: ['person', 'the one who asks'], X: ['info', 'what P was keeping quiet'] },
      useWhen: {
        story: [{ goal: 'reveal', t: 'reveal X without P confessing it', by: 'C' }],
        person: [{ c: ['motive', 'P', 'hide', 'X'], t: 'P has a reason to hide X (otherwise nothing is stolen from them)', by: 'C' }, { c: ['motive', 'Z', 'leak'], t: 'Z has a reason to say it (arrogance, a slip, deep down wants it known…)', by: 'C' }],
      },
      requires: [['asked', 'P'], ['knowsAnswer', 'Z', 'P']],
      steps: [
        { blocks: ['asks', 'asksHow'], who: 'Q', to: 'P', n: 'the question' },
        { blocks: ['silent'], who: 'P', optional: true, n: 'the silence' },
        { blocks: ['answersFor'], who: 'Z', instead: 'P', key: true, n: 'someone answers instead' },
      ],
      play: ['Z says the truth plainly, instead of P. Then P looks at Z, a silence (1.3 s), the face closed.'],
      effects: ['R1', 'R7', 'R9', 'R10'],
      history: ['h1'],
      dont: ['if Z doesn’t know what P is keeping quiet.'],
      adds: { blocks: ['answersFor'], conditions: ['knowsAnswer'], rules: ['R10'] },
      variants: [],
      examples: [
        { id: 'af-noknow', good: 'f2', change: { Z: [{ name: 'Jules', leak: 'arrogance' }] }, what: 'Jules doesn’t know what Theo hides', cond: 'knowsAnswer', by: 'C',
          crit: 'Z can only answer what Z knows.' },
        { id: 'af-noleak', good: 'f2', change: { Z: [{ name: 'Jules', knows: ['h'] }] }, what: 'Jules knows, but has no reason to say it', cond: 'motive', by: 'C',
          crit: 'Saying someone else’s secret takes a reason (arrogance, a slip, wanting the lie to stop).' },
      ],
      tests: ['bench: 🔗 Merges (« Don’t answer → someone answers »), 🪤 Traps (« answers, but doesn’t know »)'],
    },
  };

  // ===================================================================== FIND: how the core recognizes each one on a chain
  // ctx = { W, sc, steps, S0s, end, cond(condition, roles, state) → { ok, t, c }, T }. Returns the matches: { at, roles, conds, … }.
  const FIND = {
    // from each « lets slip » that holds
    knowsTooMuch({ W, steps, S0s, cond, T }) {
      return steps.filter((s) => s.ok && s.b === 'letsSlip').map((s) => {
        const roles = { P: s.x.who, Q: s.x.to, X: s.x.info }, S = S0s[s.i];
        const at = [s.extra.trigger, s.i], nx = steps.find((y) => y.ok && y.i > s.i && y.i <= s.i + 2 && y.b === 'asksHow' && y.x.who === roles.Q && y.x.info === roles.X);
        if (nx) at.push(nx.i);
        const conds = T.useWhen.person.map((p) => ({ ...cond(p.c, roles, S), n: p.t }));
        return { at, roles, conds, ref: s.extra.bridge && s.extra.bridge.ref, bridge: s.extra.bridge, line: s.beats[0] && s.beats[0].t };
      });
    },
    // from each way out of a question that was waiting for them, or from the scene that cuts
    dontAnswer({ W, steps, S0s, end, cond, T }) {
      const outs = steps.filter((s) => s.ok && (s.b === 'dodges' || s.b === 'leaves') && s.q0 && s.q0.to === s.x.who).map((s) => ({ i: s.i, P: s.x.who, q: s.q0, b: s.b }));
      if (end && end.q) outs.push({ i: steps.length, P: end.q.to, q: end.q, b: '⟂' });
      const found = [];
      for (const o of outs) {
        const qs = steps.filter((y) => y.ok && (y.b === 'asks' || y.b === 'asksHow') && y.x.who === o.q.from && y.x.to === o.P && y.i < o.i).pop();
        if (!qs) continue;
        if (o.b === '⟂' && !steps.some((y) => y.ok && y.b === 'silent' && y.x.who === o.P && y.i > qs.i)) continue;   // the scene cuts on their silence, not on nothing
        const infos = o.q.betrays.filter((t) => W.info(t)), X = infos.find((t) => W.motive(o.P, 'hide', t)) || infos[0] || o.q.on;
        const roles = { P: o.P, Q: o.q.from, X }, S = S0s[qs.i];
        const at = [qs.i, ...steps.filter((y) => y.ok && y.b === 'silent' && y.x.who === o.P && y.i > qs.i && y.i < o.i).map((y) => y.i), ...(o.i < steps.length ? [o.i] : [])];
        const conds = [{ ...cond(['knows', 'P', 'X'], roles, S), n: 'P knows X' }, ...T.useWhen.person.map((p) => ({ ...cond(p.c, roles, S), n: p.t }))];
        found.push({ at, roles, conds, exit: o.b === '⟂' ? 'the scene cuts' : o.b, question: qs.i, line: qs.beats[qs.beats.length - 1].t });
      }
      return found;
    },
    // from each « answers instead » that holds
    answersFor({ W, steps, S0s, cond, T }) {
      return steps.filter((s) => s.ok && s.b === 'answersFor' && s.q0).map((s) => {
        const q = s.q0, k = q.how ? q.betrays : [q.on], X = k.find((t) => W.info(t) && W.motive(s.x.instead, 'hide', t)) || k.find((t) => W.info(t)) || k[0];
        const roles = { P: s.x.instead, Z: s.x.who, Q: q.from, X }, S = S0s[s.i];
        const qs = steps.filter((y) => y.ok && (y.b === 'asks' || y.b === 'asksHow') && y.x.to === roles.P && y.i < s.i).pop();
        const at = [...(qs ? [qs.i] : []), ...steps.filter((y) => y.ok && y.b === 'silent' && y.x.who === roles.P && qs && y.i > qs.i && y.i < s.i).map((y) => y.i), s.i];
        const conds = T.useWhen.person.map((p) => ({ ...cond(p.c, roles, S), n: p.t }));
        return { at, roles, conds, line: s.beats[0] && s.beats[0].t };
      });
    },
  };

  const api = { GOAL, FORMAT, TECHS, FIND, version: 'bank · 10/12' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TECHBANK = api;
})(typeof window !== 'undefined' ? window : globalThis);

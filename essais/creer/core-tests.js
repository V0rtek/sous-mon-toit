// ---- 🧩 The core tests (07/12, English; was noyau-tests.js). node essais/creer/core-tests.js  (or in the page: CORE_TESTS.run())
(function (root) {
  const C = root.CORE || require('../../core.js'), K = root.CORE_CASES || require('./core-cases.js'), B = root.BENCH || require('./bench.js'), BK = root.TECHBANK || require('../../techniques-bank.js');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const T = [];
  const t = (n, f) => T.push({ n, f });
  const park = () => C.play(K.PARK, K.PARK_SCENES);
  const lines = (sc) => sc.steps.flatMap((s) => s.beats.map((j) => j.t).filter(Boolean));
  const bench = (id) => B.run(B.SIT.find((x) => x.id === id));

  t('The park: the 4 scenes, every block holds', () => park().scenes.every((sc) => sc.steps.every((s) => s.ok)));
  t('The park: scene 2 = Knows too much + Don’t answer; scene 4 = Knows too much (by the echo)', () => { const r = park(), k = (i) => r.scenes[i].techs.filter((x) => !x.track && x.ok).map((x) => x.tech).join('+');
    return k(1) === 'knowsTooMuch+dontAnswer' && k(3) === 'knowsTooMuch' && r.scenes[3].techs[0].bridge.kind === 'echo'; });
  t('The park: the lines come from the types (the bridge, the kind, the activity)', () => { const L = lines(park().scenes[1]);
    return L.includes('You take risks for a pharmacist.') && L.includes('Did I tell you I was a pharmacist?') && L.includes('Your move.'); });
  t('The loops: 🔎 and ❓ open in 2, close in 3; ❓ becomes ⏳; ⏳ comes back in 4', () => { const L = park().final.loops;
    return L.length === 3 && L[0].kind === 'source' && L[0].opened.scene === 'sc2' && L[0].closed.scene === 'sc3' && L[1].kind === 'secret' && L[1].closed.scene === 'sc3'
      && L[2].kind === 'issue' && L[2].opened.scene === 'sc3' && L[2].signs.some((x) => x.scene === 'sc4') && !L[2].closed; });
  t('The objectives of the 4 scenes are met', () => park().scenes.every((sc) => sc.objectives.every((o) => o.ok)));
  t('Scene 4: irony (the audience saw the car; J didn’t) replaces 🔎', () => { const s = park().scenes[3], e = s.steps[6].effects;
    return e.some((x) => x.r === 'R2' && /irony/i.test(x.t)) && !e.some((x) => x.mv === 'opens') && s.S.irony.length === 1; });
  t('h2 is now a fact: in scene 4, « J is a pharmacist » doesn’t hold anymore (J already knows the husband knows)', () => { const r = C.trySlot(K.PARK, K.PARK_SCENES, 3, 6, 'info', 'i_pharma'); return !r.ok && /already knows/.test(r.why); });
  t('The bridge: « You play well » can be placed, but breaks the next block (no trait), with what would work', () => { const r = C.trySlot(K.PARK, K.PARK_SCENES, 1, 4, 'move', 'wins');
    return r.ok && /shows no trait/.test(r.breaks[0].why) && /what would work/.test(r.breaks[0].why) && /doesn’t know that/.test(r.breaks[1].why); });
  t('A secret doesn’t come out through a detail', () => { const r = C.trySlot(K.PARK, K.PARK_SCENES, 3, 6, 'info', 'i_husband_knows'); return !r.ok && /doesn’t come out through a detail/.test(r.why); });
  t('You don’t know what you don’t know: Sophia can’t let on that J is a pharmacist', () => { const r = C.trySlot(K.PARK, K.PARK_SCENES, 1, 5, 'who', 'sophia'); return !r.ok && /doesn’t know/.test(r.why); });
  t('The car: nobody leaves a moving car', () => { const sc = clone(K.CAR_SCENES); sc[0].blocks[3] = { b: 'leaves', s: { who: 'theo' } }; const s = C.play(K.CAR, sc).scenes[0].steps[3]; return !s.ok && s.fails[0].c === 'canLeave'; });
  t('The car: Theo, shame → starts, stops; we care (R5: the 3 conditions)', () => { const s = C.play(K.CAR, K.CAR_SCENES).scenes[0], e = s.steps[3].effects.find((x) => x.r === 'R5');
    return lines(s).includes('It’s…') && e && e.ok && s.techs.some((x) => x.tech === 'dontAnswer' && x.ok); });
  t('The tavern: the echo (« Ten years. »); the audience doesn’t know the info → « What does Ray know about Justin? »', () => { const s = C.play(K.TAVERN, K.TAVERN_SCENES).scenes[0];
    return lines(s).includes('Ten years.') && s.steps[5].effects.some((x) => /What does Ray know about Justin/.test(x.t)); });
  t('No reason to hide: the blocks hold, the loop opens (the audience), but Don’t answer isn’t there (nothing to pay off)', () => {
    const m = clone(K.CAR); m.people[0].motives = [{ m: 'need', on: 'i_love' }]; const s = C.play(m, K.CAR_SCENES).scenes[0], da = s.techs.find((x) => x.tech === 'dontAnswer');
    return s.steps[3].effects.some((x) => x.r === 'R3' && x.mv === 'opens') && da && !da.ok && da.conds.some((c) => !c.ok && /nothing to pay off/.test(c.t)); });
  t('The scene cuts on their silence: it’s a way out (Don’t answer, « the scene cuts »)', () => { const sc = clone(K.CAR_SCENES); sc[0].blocks.pop(); const s = C.play(K.CAR, sc).scenes[0];
    return s.end.effects.some((x) => x.r === 'R3') && s.techs.some((x) => x.tech === 'dontAnswer' && x.exit === 'the scene cuts'); });
  t('« Back to the activity » needs an activity going on', () => { const sc = clone(K.CAR_SCENES); sc[0].blocks.shift(); sc[0].blocks[2].s.dodge = 'back'; const s = C.play(K.CAR, sc).scenes[0].steps[2]; return !s.ok && s.fails[0].c === 'dodgeOk'; });
  t('h3 is now a fact: not answering a 2nd time on the same thing → almost (the confrontation)', () => { const sc = clone(K.CAR_SCENES); sc.push({ ...clone(sc[0]), id: 'v2' }); sc.push({ ...clone(sc[0]), id: 'v3' });
    const da = C.play(K.CAR, sc).scenes[2].techs.find((x) => x.tech === 'dontAnswer'); return da && !da.ok && da.conds.some((c) => c.c === 'notDoubting' && !c.ok); });
  t('h1: the same technique by the same person two scenes in a row → almost', () => { const sc = clone(K.CAR_SCENES); sc.push({ ...clone(sc[0]), id: 'v2' });
    const da = C.play(K.CAR, sc).scenes[1].techs.find((x) => x.tech === 'dontAnswer'); return da && !da.ok && da.conds.some((c) => c.c === 'h1'); });
  t('The engine proposes: scene 2 of the park, rebuilt from the intentions, gives the same lines', () => {
    const c = C.build(K.PARK, { id: 'sc2', place: 'park', act: 'chess', P: 'husband', Q: 'j', X: 'i_pharma', H: 'i_husband_knows', objectives: K.PARK_SCENES[1].objectives }, K.PARK_SCENES.slice(0, 1));
    return c.ok && lines(c.r).join('|') === lines(park().scenes[1]).join('|') && c.r.objectives.every((o) => o.ok); });
  t('The random bench: without a trap both work; each trap knocks out its technique', () => B.cases(40, 5).every((e) => {
    if (e.trap === 'none') return e.got.knowsTooMuch && e.got.dontAnswer;
    const tech = B.TRAPS[e.trap].tech; return tech === 'both' ? !e.got.knowsTooMuch && !e.got.dontAnswer : !e.got[tech]; }));
  t('The technique alone, as text: its parts (Use when, Requires, Steps, Effects, Don’t)', () => Object.keys(C.TECHS).every((k) => { const s = C.isolate(k); return ['USE WHEN', 'REQUIRES', 'STEPS', 'EFFECTS', 'DON’T'].every((h) => s.includes(h)); }));

  // ---- the bench (situations written by hand, each with its context, agendas, intent)
  t('Bench · every situation gives what is expected (technique ✓/✗, refused block, line)', () => B.all().every((s) => s.ok));
  t('Bench · every situation says why here, why now, what each one wants, and the intent behind the line', () => B.SIT.every((s) => s.context && s.intent && s.agenda && s.agenda.P && s.agenda.Q));
  t('Bench · weak link: « You know when to stop », accountant → refused, with both reasons and what would work', () => { const s = bench('t1'), f = s.r.steps.find((x) => x.b === 'letsSlip');
    return !f.ok && /weak link/.test(f.fails[0].why) && /doesn’t clearly show/.test(f.fails[0].why) && /isn’t what people say first/.test(f.fails[0].why) && /what would work/.test(f.fails[0].why); });
  t('Bench · your example: « You count fast. Perks of being an accountant, I presume. » (like the reputation, arrogance)', () => bench('k8').lines.includes('You count fast. Perks of being an accountant, I presume.'));
  t('Bench · the same info, 6 forms depending on the reason to let it slip', () => { const W = C.world({ people: [{ id: 'p', name: 'P', motives: [] }], infos: [{ id: 'x', about: 'q', kind: 'identity', role: 'accountant' }] });
    const p = C.bridgeOf(W, { info: 'x', act: 'dice', move: 'count', P: 'p' }); return p.ok && p.kind === 'match' && new Set(p.forms.map((f) => f.line)).size === 6; });
  t('Bench · held: « leaves » is refused; the scene cuts on the silence', () => { const s = bench('t2'), f = s.r.steps.find((x) => x.b === 'leaves'); return !f.ok && /is held/.test(f.fails[0].why) && s.got.dontAnswer; });
  t('Bench · R9: the witness hears and learns; in a low voice, they don’t hear', () => { const a = bench('g1').r.steps.flatMap((x) => x.effects), b = bench('g3').r.steps.flatMap((x) => x.effects);
    return a.some((e) => e.r === 'R9' && e.touch) && b.some((e) => e.r === 'R9' && /said low/.test(e.t)) && !b.some((e) => e.r === 'R9' && /learns/.test(e.t)); });
  t('Bench · someone answers for them: R10, the question falls, Sam learns it', () => { const s = bench('f2'); return s.got.answersFor && s.r.steps.some((x) => x.effects.some((e) => e.r === 'R10')) && s.r.S.knows.q.includes('h'); });
  // 07/12: the feeling now picks the silence's variant (SILENCES); before, it only stretched the silence of shame (1.8 s → 1.1 s angry, 2.5 s sad)
  t('Bench · the feeling picks how the silence comes out: relaxed, the silence of shame (1.8 s, looks down); anxious, nervous (« Uh… I— », looks away); angry, threatening (2.6 s, cold); sad, hurt (2 s)', () => {
    const st = (id) => bench(id).r.steps.find((x) => x.b === 'silent'), last = (id) => st(id).beats[st(id).beats.length - 1];
    return last('mood1').sil === 1800 && !last('mood1').var && st('mood2').beats[0].t === 'Uh… I—' && last('mood2').var === 'nervous'
      && last('mood3').var === 'threatening' && last('mood3').sil === 2600 && last('mood4').var === 'hurt'; });
  t('Bench · you don’t ask « how do you know? » about nothing (knowsThat)', () => { const s = bench('t1'), f = s.r.steps.find((x) => x.b === 'asksHow'); return !f.ok && f.fails.some((x) => x.c === 'knowsThat'); });
  t('A world brings its own catalog: a job, an activity, a place, invented', () => {
    const seed = { places: { forge: { n: 'The forge', acts: ['forging'], canLeave: true } }, activities: { forging: { n: 'forging', setup: '{Q} stokes the fire.', nudge: 'Strike.', moves: { quench: { say: 'You quench too early', see: '{Q} quenches the blade still red.', trait: ['patience', -1], clear: 2 } } } },
      roles: { monk: { a: 'a monk', noun: 'monk', pl: 'monks', at: 'at the monastery', rep: { patience: 2 } } },
      people: [{ id: 'p', name: 'Ada', motives: [{ m: 'doubt' }] }, { id: 'q', name: 'Bo', role: 'monk', motives: [] }], infos: [{ id: 'x', about: 'q', kind: 'identity', role: 'monk', v: 'Bo was a monk' }], events: [{ id: 'e', who: 'p', did: 'saw him at the monastery', gives: ['x'] }] };
    const r = C.play(seed, [{ id: 's', place: 'forge', here: ['p', 'q'], blocks: [{ b: 'starts', s: { who: 'q', act: 'forging' } }, { b: 'plays', s: { who: 'q', move: 'quench' } }, { b: 'letsSlip', s: { who: 'p', to: 'q', info: 'x' } }] }]);
    return r.scenes[0].steps.every((x) => x.ok) && r.scenes[0].steps[2].beats[0].t === 'You quench too early for a monk.'; });

  // ---- 07/12: what came with this round
  t('07/12 · teasing (your line): « Engineer hands do wonders, eh? »; asked back, they turn it around', () => { const s = bench('k12');
    const W = C.world(s.seed), dodge = C.MOTIVES.tease.exit; return s.lines.includes('Engineer hands do wonders, eh?') && dodge === 'turn' && s.r.steps.find((x) => x.b === 'letsSlip').beats[0].how === 'with a grin' && s.r.steps.find((x) => x.b === 'letsSlip').beats[0].manner === 'playful'; });
  t('07/12 · the source given raises a question (R11): « Your sister told me. » → 🔎 closes, ❓ opens; she answers → ❓ closes', () => { const s = bench('e3'), E = s.r.steps.flatMap((x) => x.effects.map((e) => ({ ...e, i: x.i })));
    const c6 = E.find((e) => e.r === 'R6' && e.mv === 'closes'), o11 = E.find((e) => e.r === 'R11' && e.mv === 'opens'), cl = E.filter((e) => e.mv === 'closes');
    return c6 && o11 && c6.i === o11.i && cl.length === 2 && cl[1].b === o11.b && s.lines.includes('We were seeing each other. For a year.'); });
  t('07/12 · each person’s goal in the scene, with its status (park, scene 2): the husband gets under J’s skin ✓; J doesn’t find out how he knows ⏳', () => { const g = park().scenes[1].goals;
    return g.find((x) => x.p === 'husband').st === 'done' && g.find((x) => x.p === 'j').st === 'open'; });
  t('07/12 · a goal derived from a reason to hide is only against someone who doesn’t know yet (scene 1: Sophia already knows → none)', () => { const r = park();
    return !r.scenes[0].goals.length && r.scenes[3].goals.some((g) => g.p === 'husband' && g.k === 'hide' && g.derived && g.st === 'holding'); });
  t('07/12 · the beat-by-beat track: at « lets slip », J listens, and a new feeling comes in (unsettled)', () => { const st = park().scenes[1].steps[5], j = st.track.j, h = st.track.husband;
    return j.does === 'listens' && j.innerNew.some((x) => /unsettled/.test(x)) && /You take risks/.test(h.does) && h.goal && h.goal.st === 'done' && /make the other feel watched/.test(h.deep); });
  t('07/12 · the bank is clean: every condition, block and rule a technique names exists in the core', () => Object.values(BK.TECHS).every((T) =>
    T.requires.every(([c]) => C.CONDS[c]) && T.steps.every((s) => s.blocks.every((b) => b === '⟂' || C.BLOCKS[b])) && T.effects.every((r) => C.RULES[r])
    && T.adds.blocks.every((b) => C.BLOCKS[b]) && T.adds.conditions.every((c) => C.CONDS[c]) && T.adds.rules.every((r) => C.RULES[r]) && T.history.every((h) => C.HIST[h])
    && T.useWhen.person.every((p) => C.CONDS[p.c[0]]) && BK.FIND[Object.keys(BK.TECHS).find((k) => BK.TECHS[k] === T)]));
  t('07/12 · the bank keeps his words: each technique has a source, J lines are quoted', () => Object.values(BK.TECHS).every((T) => T.source.length && T.source.every((s) => s.by && s.q)));

  t('07/12 · the bank’s ✓ / ✗ examples: each pair = the same situation, ONE thing changed; ✓ works, ✗ doesn’t, refused by the named condition', () => Object.entries(BK.TECHS).every(([k, T]) => (T.examples || []).every((x) => {
    const o = B.SIT.find((y) => y.id === x.good), a = B.run({ ...o, expect: {} }), b = B.run({ ...o, ...x.change, id: `${o.id}-${x.id}`, expect: {} });
    const ok = (r) => { const z = r.r.techs.find((y) => y.tech === k); return !!(z && z.ok); };
    const named = b.r.steps.some((s) => s.fails.some((f) => f.c === x.cond)) || (b.r.techs.find((y) => y.tech === k) || { conds: [] }).conds.some((c) => !c.ok && c.c === x.cond);
    const pre = x.pre && (b.why || []).some((w) => w.startsWith(`${C.TECHS[k].name}:`));
    return C.CONDS[x.cond] && ok(a) && !ok(b) && (x.pre ? pre : named); })));

  t('07/12 · « goes silent » variants: each of the 8 examples on the bank page gets the variant it expects (personality > feeling > reason to hide)', () => B.SIL_EX.length === 8
    && B.SIL_EX.every((e) => B.silOf(B.silRun(e)) === e.expect) && Object.values(C.SILENCES).every((V) => V.sil && C.GAZES[V.gaze] && C.FACES.includes(V.face) && V.by && !V.how && !V.t && !V.start));

  // 08/12 (his: « we must avoid free text as much as we can, unless it's the final output »): a silence is enums
  t('08/12 · a silence is types only: manner, gaze, face (+ the feeling under it), length; the on-screen words come from the gaze', () => B.SIL_EX.every((x) => {
    const st = B.silRun(x).r.steps.find((y) => y.b === 'silent'), j = st.beats[st.beats.length - 1], V = C.SILENCES[j.manner];
    return V && j.gaze === V.gaze && j.face === V.face && j.how === C.GAZES[V.gaze].out && j.from && j.from.by; }));
  t('08/12 · two emotions mixed: Theo sad AND confident → his face neutral, sad UNDER it; anxious + nervous → nothing under (the same face)', () => {
    const j = (id) => { const st = B.silRun(B.SIL_EX.find((x) => x.id === id)).r.steps.find((y) => y.b === 'silent'); return st.beats[st.beats.length - 1]; };
    return j('sv-sad-conf').face === 'neutral' && j('sv-sad-conf').under === 'sad' && j('sv-anx').manner === 'nervous' && !j('sv-anx').under; });
  t('08/12 · the manner is an optional slot of « goes silent »: set by hand, it beats the personality; a behavior « only » for another block is ignored', () => {
    const sc = clone(K.PARK_SCENES), at = sc.map((s, i) => [i, s.blocks.findIndex((b) => b.b === 'silent')]).find(([, k]) => k >= 0);
    if (!at) return false; const [si, bi] = at, who = sc[si].blocks[bi].s.who, seed = clone(K.PARK);
    seed.people = seed.people.map((p) => (p.id === who ? { ...p, behaviors: [{ manner: 'threatening', only: 'says' }] } : p));
    const last = (r) => { const b = r.scenes[si].steps[bi].beats; return b[b.length - 1]; };
    const a = last(C.play(seed, sc)); sc[si].blocks[bi].s.manner = 'playful'; const b = last(C.play(seed, sc));
    return a.manner !== 'threatening' && b.manner === 'playful' && b.from.by === 'hand' && b.why === 'set by hand'; });

  // 08/12 · Traits and the Would gate (his ✓)
  t('08/12 · the Would gate: Ines kind 78 doesn’t press (refused, with why) · direct 80 presses · 50/50 torn: a hesitation, then a nervous question', () => B.WOULD_EX.every((x) => B.wouldOf(B.wouldRun(x)) === x.expect)
    && (() => { const e = B.wouldRun(B.WOULD_EX[0]), s = e.r.steps[e.r.steps.length - 1]; return s.fails.some((f) => f.c === 'would' && /kind 78%.*They wouldn’t/.test(f.why)); })());
  t('08/12 · no traits, or nothing at stake: the gate says nothing (the first question costs nothing; the bench and the pilot are unchanged)', () => {
    const e = B.silRun(), s = e.r.steps.find((y) => y.b === 'asks'); return s.ok && (s.pre || []).some((p) => p.c === 'would' && p.ok && !p.why); });

  t('07/12 · the system map is coherent: 33 cards, numbered 1…33, every link and phase exists, each has its one line and a class or an idea box (or the card it was merged into), the pack points to real cards', () => {
    const SY = root.SYSTEM || require('../../system.js'), ids = new Set(SY.D.map((d) => d.id));
    return SY.D.length === 33 && SY.D.every((d, i) => d.no === i + 1 && d.line && SY.CATS[d.cat] && d.links.every((l) => ids.has(l)) && d.phases.every((p) => SY.PHASES[p])
      && (d.merged ? ids.has(d.merged) && !SY.byId[d.merged].merged : d.logic || d.ideas.length)) && SY.NEXT.every((n) => n.t && n.first && n.cards.every((c) => ids.has(c))); });

  t('08/12 · the same moment, three people: every cell of kind / torn / direct gives what is expected (press, dodge, drop, answer for, let slip)', () =>
    B.TRAIT_EX.every((x) => B.TRAIT_COLS.every((c) => B.traitOf(B.traitRun(x, c.w), x) === x.expect[c.k])));
  t('08/12 · the dodge by trait: kind → back to the meal · torn → « It’s… / Forget it. » · direct → « What about you? »', () => { const x = B.TRAIT_EX.find((y) => y.id === 'tx-dodge');
    const L = B.TRAIT_COLS.map((c) => B.traitRun(x, c.w).lines.join(' | ')); return /Eat/.test(L[0]) && /It’s…/.test(L[1]) && /What about you/.test(L[2]); });
  t('08/12 · a trait shifts: receive (+5 ×3), cost (−5, −5), major (78 → 10), witness (60 → 55), each with its history; disprove (12/12: a conviction falls, 75 → 70)', () => {
    const T2 = (id) => { const x = B.SHIFT_EX.find((y) => y.id === id); return B.shiftTrack(B.shiftRun(x), x.who); };
    const r = T2('sh-receive'), c = T2('sh-cost'), m = T2('sh-major'), w = T2('sh-witness');
    return r.w.map((z) => z.w).join() === '25,30,35' && c.w.map((z) => z.w).join() === '72,67,62' && m.hist[0].size === 'major' && m.hist[0].to === 10 && w.hist[0].kind === 'witness' && w.hist[0].to === 55
      && B.shiftTrack(B.shiftRun(B.SHIFT_EX.find((y) => y.id === 'sh-disprove')), 'ines').hist[0].kind === 'disprove'; });
  t('08/12 · no free « how » left on a block: every beat says how in types, the words come from howOf only', () => {
    const raw = Object.values(C.BLOCKS).map((b) => b.run.toString()).join('\n'); return !/how: ['`][a-z]/.test(raw); });
  // ---- A1 (12/12): the beliefs, one table · the interpretation (his: « X sees [Y punching Z]. X = new belief: Y is dangerous »)
  const fight = (mod) => { const w = clone(K.FIGHT); if (mod) mod(w); return C.play(w, K.FIGHT_SCENES).scenes[0]; };
  const fx = (st) => st.effects.map((e) => e.t).join(' | ');
  t('Beliefs · one table: knows, knowsThat, doubts and public are views of S.beliefs (each row has its source)', () => { const r = park(), F = r.final;
    return Array.isArray(F.beliefs) && F.beliefs.length > 0 && F.beliefs.every((b) => b.h && b.c && b.c.k && typeof b.sure === 'number')
      && Object.entries(F.knows).every(([p, L]) => L.every((x) => F.beliefs.some((b) => b.h === p && b.c.k === 'fact' && b.c.info === x)))
      && F.public.every((x) => F.beliefs.some((b) => b.h === 'public' && b.c.info === x)) && F.knowsThat.length + F.doubts.length > 0
      && F.beliefs.some((b) => b.src && b.src.scene && b.src.b); });
  t('Beliefs · the live state has no lists: only the table (a block that wrote to a list would break here)', () => { const r = park(); return r.scenes.every((sc) => sc.steps.every((s) => s.S.beliefs)) && !('knows' in C.state0(C.world(K.PARK))); });
  t('Interpretation · Ines only sees the punch: she believes Theo is dangerous (70); the audience saw Marc start it: he had a reason (60)', () => {
    const st = fight().steps[0], J = st.S.judged, ines = J.find((b) => b.h === 'ines'), aud = J.find((b) => b.h === 'public');
    return ines.v && ines.sure === 70 && ines.src.ev === 'e_hit' && !aud.v && aud.sure === 60 && /saw Marc start it/.test(fx(st)); });
  t('Interpretation · the irony is computed (the audience’s row ≠ Ines’s row, Ines is there) and raises the tension', () => { const S = fight().steps[0].S;
    return S.irony.some((x) => /audience believes Theo is not dangerous.*Ines believes Theo is dangerous/.test(x)) && S.tension >= 1; });
  t('Interpretation · it drives behavior: Ines is scared (her face), and won’t confide in Theo (the condition « trusts », with the why)', () => { const sc = fight(), a = sc.steps[0], b = sc.steps[1];
    return a.S.mood.ines === 'scared' && /Ines is scared of Theo/.test(fx(a)) && !b.ok && b.fails.some((f) => f.c === 'trusts' && /believes Theo is dangerous \(70, from what they saw: Theo punched Marc\)/.test(f.why)); });
  t('Interpretation · disproved: Marc admits he started it → Ines no longer believes it (70 → 60), isn’t scared anymore, and confides', () => { const sc = fight(), c = sc.steps[2], d = sc.steps[3];
    return /Disproved: Ines no longer believes Theo is dangerous \(70 → 60/.test(fx(c)) && c.S.mood.ines === 'relaxed' && d.ok && d.S.knows.theo.includes('i_debt'); });
  t('Interpretation · the same punch, kind Ines (80 %): less sure (55), so she still confides', () => { const sc = fight((w) => { w.people[0].traits = [{ a: 'kind', b: 'direct', w: 80 }]; });
    const r = sc.steps[0].S.judged.find((b) => b.h === 'ines'); return r.sure === 55 && /benefit of the doubt/.test(r.why.join()) && sc.steps[1].ok && sc.steps[0].S.mood.ines === 'relaxed'; });
  t('Interpretation · she already trusted Theo (80): she finds a reason (30), no fear', () => { const sc = fight((w) => { w.beliefs = [{ h: 'ines', c: { k: 'judge', who: 'theo', q: 'trustworthy' }, sure: 80 }]; });
    const r = sc.steps[0].S.judged.find((b) => b.h === 'ines' && b.c.q === 'dangerous'); return r.sure === 30 && sc.steps[1].ok; });
  t('Interpretation · the next scene: the belief stays, and gives her a goal (stay away from Theo, from the belief) and the fear when he is there', () => {
    const w = clone(K.FIGHT), r = C.play(w, [{ ...K.FIGHT_SCENES[0], blocks: [K.FIGHT_SCENES[0].blocks[0]] }, { id: 'f2', n: 'The next day', place: 'park', here: ['ines', 'theo'], blocks: [{ b: 'looks', s: { who: 'ines', to: 'theo' } }] }]);
    const s2 = r.scenes[1], g = s2.goals.find((x) => x.p === 'ines'); return g && g.k === 'avoid' && g.who === 'theo' && g.st === 'open' && s2.start.some((e) => /scared of Theo/.test(e.t)) && s2.steps[0].beats[0].face === 'afraid'; });
  // ---- 12/12, the two holes of A1: an act IN the scene · a conviction that falls moves the trait (the 5th shift)
  const brawl = (w0) => C.play({ people: [{ id: 'ines', name: 'Ines', traits: [{ a: 'kind', b: 'direct', w: w0 }] }, { id: 'theo', name: 'Theo' }, { id: 'marc', name: 'Marc' }], infos: [], events: [], beliefs: [{ h: 'ines', c: { k: 'conviction', value: 'peopleAreGood' }, sure: 85 }] },
    [{ id: 's1', n: 'The bar', place: 'tavern', here: ['ines', 'theo', 'marc'], blocks: [{ b: 'acts', s: { who: 'theo', evact: 'hits', to: 'marc' } }, { b: 'acts', s: { who: 'theo', evact: 'threatens', to: 'ines' } }] },
      { id: 's2', n: 'Again', place: 'tavern', here: ['theo', 'marc'], blocks: [{ b: 'acts', s: { who: 'marc', evact: 'pushes', to: 'theo' } }, { b: 'arrives', s: { who: 'ines' } }, { b: 'acts', s: { who: 'theo', evact: 'hits', to: 'marc' } }] }]);
  const eff = (r, si, i) => r.scenes[si].steps[i].effects.map((e) => e.t).join(' | ');
  t('An act in the scene (« acts »): it becomes an event, everyone here and the audience saw it; they judge it (several acts add up)', () => { const r = brawl(50), a = r.scenes[0].steps[0], b = r.scenes[0].steps[1];
    return a.ok && a.beats[0].n === 'Theo hits Marc.' && /Ines believes Theo is dangerous \(70\)/.test(eff(r, 0, 0)) && /The audience is sure Theo is dangerous \(80: 2 times\)/.test(eff(r, 0, 1)); });
  t('An act in the scene: its cause is computed (Marc shoved first); Ines came in after the shove, so for her it is one more unprovoked hit; the audience saw it, so nothing changes for them', () => { const r = brawl(50), x = eff(r, 1, 2);
    return /Ines is sure Theo is dangerous \(90: 3 times\)/.test(x) && !/audience (believes|is sure|wonders)/.test(x) && r.W.events.find((e) => e.id === 'ev_s2_2').cause === 'ev_s2_0'; });
  t('A conviction that falls (the 5th shift, « disprove »): « people are good » shaken by each act against it, falls below 50, and Ines’s kind moves toward direct, with its history', () => { const r = brawl(75), T = r.final.traits.ines[0];
    return /conviction « people are good, deep down » is shaken \(85 → 55\)/.test(eff(r, 0, 1)) && /Disproved: Ines no longer believes « people are good, deep down »/.test(eff(r, 1, 2)) && T.w === 70 && T.history[0].kind === 'disprove' && T.history[0].toward === 'direct'; });
  t('A rescue: Theo saves Ines → she trusts him; « you can’t trust anyone » is shaken, « people are good » confirmed', () => { const r = C.play({ people: [{ id: 'ines', name: 'Ines', traits: [{ a: 'kind', b: 'direct', w: 60 }] }, { id: 'theo', name: 'Theo' }], infos: [], events: [], beliefs: [{ h: 'ines', c: { k: 'conviction', value: 'trustNobody' }, sure: 80 }, { h: 'ines', c: { k: 'conviction', value: 'peopleAreGood' }, sure: 70 }] },
      [{ id: 's1', n: 'Saved', place: 'street', here: ['ines', 'theo'], blocks: [{ b: 'acts', s: { who: 'theo', evact: 'saves', to: 'ines' } }] }]);
    const x = eff(r, 0, 0); return /« you can’t trust anyone » is shaken \(80 → 50\)/.test(x) && /« people are good, deep down » is confirmed \(70 → 80\)/.test(x); });
  // ---- 12/12, the merge (R1–R11 → the audience's interpretations): a loop is an audience row that wonders
  t('Merge · the loops are rows of the table (h = the audience, k = wonder); the live state has no S.loops; the pages get the same list', () => { const r = park(), F = r.final, W = F.beliefs.filter((b) => b.c.k === 'wonder');
    return W.length === F.loops.length && W.every((b) => b.h === 'public' && b.loop && b.loop.id) && !('loops' in C.state0(C.world(K.PARK))) && r.scenes.every((sc) => sc.steps.every((s) => !('loops' in s.S) || Array.isArray(s.S.loops))); });
  t('Merge · how much the audience wants to know: a loop opens at 20, each time it comes back +10, answered → 100', () => { const F = park().final, rows = F.beliefs.filter((b) => b.c.k === 'wonder');
    return rows.every((b) => (b.loop.closed ? b.sure === 100 : b.sure === Math.min(45, 20 + 10 * b.loop.signs.length))) && rows.some((b) => b.loop.signs.length && !b.loop.closed && b.sure > 20); });
  t('Merge · every rule says what it reads: the audience (R1–R3, R6–R8, R11), anyone there (R9, I1–I3), a feeling (R4, R5, R10)', () => Object.values(C.RULES).every((R) => C.READS[R.reads]) && Object.values(C.INTERPRET).every((I) => I.reads === 'all') && C.RULES.R9.reads === 'all' && ['R4', 'R5', 'R10'].every((k) => C.RULES[k].reads === 'feeling'));
  const run = () => T.map(({ n, f }) => { try { return { n, ok: !!f() }; } catch (e) { return { n, ok: false, err: String(e && e.stack || e) }; } });
  const api = { run, T };
  if (typeof module !== 'undefined' && module.exports && require.main === module) { const R = run(); R.forEach((r) => console.log(`${r.ok ? '✓' : '✗'} ${r.n}${r.err ? '\n   ' + r.err : ''}`)); console.log(`${R.filter((r) => r.ok).length}/${R.length}`); process.exitCode = R.every((r) => r.ok) ? 0 : 1; }
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CORE_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

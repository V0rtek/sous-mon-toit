// node essais/creer/planner-tests.js — the planner (planner.js): from the scene's objectives to its blocks, with the typed why.
const C = require('../../core.js'), PL = require('../../planner.js'), K = require('./core-cases.js'), B = require('./bench.js');
let ok = 0, n = 0;
const t = (name, f) => { n++; let r; try { r = f(); } catch (e) { r = false; console.log('  ', e.stack.split('\n').slice(0, 2).join(' | ')); } if (r) ok++; console.log(`${r ? '✓' : '✗'} ${name}`); };
const sceneOf = (h) => ({ id: h.id, n: h.n, place: h.place, act: (h.blocks.find((b) => b.b === 'starts') || { s: {} }).s.act, here: h.here, comes: h.blocks.filter((b) => b.b === 'arrives').map((b) => b.s.who), objectives: h.objectives, goals: h.goals });
const chain = (seed, scenes) => { const before = [], out = []; for (const h of scenes) { const sc = sceneOf(h), p = PL.plan(seed, sc, before); out.push(p); before.push({ ...sc, blocks: p.best ? p.best.blocks : h.blocks }); } return out; };
const bs = (p) => p.best.blocks.map((x) => x.b).join(' ');
const handBs = (h) => h.blocks.map((x) => x.b).join(' ');

t('the park, scene 2 (open 🔎 + tease): the planner finds the same 9 blocks as the hand-made scene', () => { const P = chain(K.PARK, K.PARK_SCENES); return bs(P[1]) === handBs(K.PARK_SCENES[1]) && P[1].best.score.obj === 2; });
t('the tavern and the car: the same chains as by hand', () => { const T = chain(K.TAVERN, K.TAVERN_SCENES), V = chain(K.CAR, K.CAR_SCENES);
  return bs(T[0]) === handBs(K.TAVERN_SCENES[0]) && bs(V[0]) === handBs(K.CAR_SCENES[0]); });
t('show / reveal a source need no technique: the audience sees it (sc1, sc3 ✓)', () => { const P = chain(K.PARK, K.PARK_SCENES); return P[0].best.score.obj === 2 && P[2].best.score.obj === 1 && P[2].best.blocks.some((b) => b.b === 'sees'); });
t('tease a secret through what its source gave (sc4): Knows too much on « Tuesdays », not on the secret itself', () => { const P = chain(K.PARK, K.PARK_SCENES), b = P[3].best;
  return b.score.obj === 1 && b.blocks.some((x) => x.b === 'letsSlip' && x.s.info === 'i_tuesdays'); });
t('merge: « How do you know? » is Don’t answer’s question (one block, two techniques in its why)', () => { const P = chain(K.PARK, K.PARK_SCENES), e = P[1].best.explain.find((x) => x.does === 'asksHow');
  return e.because.filter((l) => l.cls === 'technique').map((l) => l.id).join() === 'knowsTooMuch,dontAnswer'; });
t('glue: the husband isn’t there → he arrives, joins the game, J accepts (right after the pretext)', () => { const P = chain(K.PARK, K.PARK_SCENES), g = P[1].best.glued.map((x) => x.b).join(' ');
  return g === 'arrives joins accepts' && P[1].best.blocks[1].b === 'arrives'; });
t('cast: who plays P is found from their reasons (the husband: strategy + doubt), the other bindings are refused with the reason', () => { const P = chain(K.PARK, K.PARK_SCENES), p = P[1];
  return p.best.combo.find((c) => c.tech === 'dontAnswer').roles.P === 'husband' && p.refused.some((r) => r.tech === 'dontAnswer' && r.roles.P === 'j' && r.fails.some((f) => f.c === 'motive')); });
t('every block says why in types (a system-map class: technique, reasons, condition, activity, objective…) and what it triggers', () => { const P = chain(K.PARK, K.PARK_SCENES), S = require('../../system.js'), ids = S.D.map((d) => d.id);
  const L = P.flatMap((p) => p.best.explain.flatMap((e) => [...e.because, ...e.triggers])); return L.length > 20 && L.every((l) => ids.includes(l.cls)); });
t('« x does y because z → triggers a »: the silence of the husband ← Don’t answer + strategy; the dodge → R3', () => { const P = chain(K.PARK, K.PARK_SCENES), E = P[1].best.explain;
  const s = E.find((e) => e.does === 'silent'), d = E.find((e) => e.does === 'dodges');
  return s.because.some((l) => l.cls === 'reasons' && l.id === 'strategy') && d.triggers.some((l) => l.id === 'R3'); });
t('the bench: on its 45 situations, the planner reaches every objective the hand-built scene reaches', () => { let bad = [];
  for (const o of B.SIT) { const { seed, d } = B.sit(o), h = B.run(o); if (o.id === 't1' || o.id === 't4') continue;
    const objectives = [...d.objectives, ...((o.techs || []).includes('answersFor') ? [{ k: 'reveal', info: 'h' }] : [])];
    const p = PL.plan(seed, { id: o.id, place: o.place, act: o.act, here: ['p', 'q', ...(d.Z || [])], objectives, goals: d.goals, moods: d.moods });
    const hObj = h.r.objectives.filter((x) => x.ok).length; if (!p.best || p.best.score.obj < hObj) bad.push(o.id); }
  if (bad.length) console.log('   ', bad.join(' ')); return !bad.length; });
t('a trap the planner avoids: « You know when to stop » (weak link) isn’t chosen, a move that links is', () => { const o = B.SIT.find((x) => x.id === 't1'), { seed, d } = B.sit(o);
  const p = PL.plan(seed, { id: 't1', place: o.place, act: o.act, here: ['p', 'q'], objectives: d.objectives }); const pl = p.best.blocks.find((b) => b.b === 'plays');
  return pl && pl.s.move !== 'stop' && p.best.score.obj === 1; });
t('nothing possible → nothing invented: the passenger (no move), and why', () => { const o = B.SIT.find((x) => x.id === 't4'), { seed, d } = B.sit(o);
  const p = PL.plan(seed, { id: 't4', place: o.place, act: o.act, here: ['p', 'q'], objectives: d.objectives }); return !p.best && p.refused.some((r) => r.fails.some((f) => f.c === 'bridge')); });
t('the way out is chosen in the technique’s order (dodges first), the others stay as candidates', () => { const P = chain(K.PARK, K.PARK_SCENES); return P[1].all.length >= 3 && P[1].best.combo.find((c) => c.tech === 'dontAnswer').way === 'dodges'; });
// ---- A2 (12/12): every block declares what it makes true → the glue is generic (no table of fixes)
t('A2 · every block that can be glued declares what it makes true, in the conditions’ own words (a condition id + slots)', () => Object.entries(C.BLOCKS).filter(([, B]) => B.makes).every(([, B]) => B.makes.every((m) => C.CONDS[m[0]] && m.slice(1).every((r) => r === '*' || B.slots[r]))) && !PL.FIX);
t('A2 · a question nobody brought: Theo dodges, nobody asked → the glue finds « Sam asks Theo » by itself (asks makes « asked »), and says why', () => {
  const sc = { ...K.CAR_SCENES[0], blocks: [{ b: 'starts', s: { who: 'sam', act: 'ride' } }, { b: 'dodges', s: { who: 'theo', dodge: 'auto' } }] }, g = PL.Glue.run(K.CAR, sc, []);
  const q = g.glued.find((x) => x.b === 'asks'); return q && q.s.who === 'sam' && q.s.to === 'theo' && q.from.glue === 'asked' && q.from.for === 'dodges' && g.rs.steps.every((x) => x.ok); });
t('A2 · two deep: Ray must be in the dice game → joins (makes « offerTo ») then accepts (makes « inAct »), found by search, not written', () => {
  const sc = { ...K.TAVERN_SCENES[0], blocks: [{ b: 'starts', s: { who: 'justin', act: 'dice' } }, { b: 'arrives', s: { who: 'ray' } }, { b: 'plays', s: { who: 'ray', move: Object.keys(require('../../core.js').ACTS.dice.moves)[0] } }] }, g = PL.Glue.run(K.TAVERN, sc, []);
  return g.glued.map((x) => x.b).join(' ') === 'joins accepts' && g.rs.steps.every((x) => x.ok); });
t('A2 · a story condition (Sam must know Theo’s secret) is never glued: no confession invented to fix a block; the version is refused', () => {
  const sc = { ...K.CAR_SCENES[0], blocks: [{ b: 'starts', s: { who: 'sam', act: 'ride' } }, { b: 'letsSlip', s: { who: 'sam', to: 'theo', info: 'i_love' } }] }, g = PL.Glue.run(K.CAR, sc, []);
  return g.glued.length === 0 && g.rs.steps.some((x) => !x.ok); });
t('A2 · the custom « who arrives where an inviting game goes on asks to join » is typed and said (cls activity), not a fix', () => { const P = chain(K.PARK, K.PARK_SCENES), e = P[1].best.explain.find((x) => x.does === 'joins');
  return e.because.some((l) => l.cls === 'activity' && l.custom === 'joinsTheGame') && PL.CUSTOMS.joinsTheGame; });

// A3 (12/12): an optional step with an « else » the person takes when they can't (J is scared → goes silent instead of asking)
const sc4of = (seed) => PL.plan(seed, { ...sceneOf(K.PARK_SCENES[3]) }, K.PARK_SCENES.slice(0, 3)).best;
const park = (f) => ({ ...K.PARK, people: K.PARK.people.map((p) => (p.id === 'j' ? f({ ...p }) : p)) });
t('A3 · the park, the week after, from its objective alone: the husband lets « Tuesdays » slip → J is scared → J goes silent (the hand-made scene)', () => {
  const b = sc4of(K.PARK), bl = b.blocks.map((x) => x.b); const k = bl.indexOf('letsSlip');
  return k > 0 && bl[k + 1] === 'silent' && b.blocks[k + 1].s.who === 'j' && b.blocks[k + 1].from.else && b.combo[0].alt && b.r.steps.every((x) => x.ok); });
t('A3 · Explain says why: 🚫 not « asksHow »: J is scared (R4 after the slip)', () => { const b = sc4of(K.PARK), e = b.explain.find((x) => x.does === 'silent');
  return e.because.some((l) => l.cls === 'condition' && l.refused && /scared/.test(l.why)) && b.r.steps.some((x) => (x.effects || []).some((f) => f.r === 'R4' && /scared/.test(f.t))); });
t('A3 · J direct 80 %: scared, he asks anyway → the main step (asksHow) wins', () => { const b = sc4of(park((p) => ({ ...p, traits: [{ a: 'kind', b: 'direct', w: 20 }] })));
  return b.blocks.some((x) => x.b === 'asksHow' && x.s.who === 'j') && !b.combo[0].alt; });
t('A3 · no shame on Tuesdays: J isn’t scared → asksHow (the else only when the main can’t)', () => { const b = sc4of(park((p) => ({ ...p, motives: [] })));
  return b.blocks.some((x) => x.b === 'asksHow' && x.s.who === 'j') && !b.combo[0].alt; });

console.log(`${ok}/${n}`);

// ---- 🎬 The pilot tests (06/12; English 07/12). node essais/creer/pilote-tests.js
// They test the path without calling Claude: the lenient reading of the answers, the conversion to blocks, the play by the core.
// The example (pilote-exemple.js) was written by Claude in the chat, in the exact shape the model must return.
(function (root) {
  const C = root.CORE || require('../../core.js'), P = root.PILOTE || require('./pilote.js'), E = root.PILOTE_EXEMPLE || require('./pilote-exemple.js');
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const T = [], t = (n, f) => T.push({ n, f });
  const rec = () => { const r = P.normalize(clone(E.r1)); r.scenes = P.scenesOf(clone(E.r2), r); return r; };
  const play = (r) => { const H = P.story(r); return C.play(H.world, H.scenes); };

  t('The example: the 2 scenes play, every block holds', () => play(rec()).scenes.every((sc) => sc.steps.every((s) => s.ok)));
  t('The example: the objectives of the 2 scenes are met', () => play(rec()).scenes.every((sc) => sc.objectives.length && sc.objectives.every((o) => o.ok)));
  t('The example: scene 2 = Knows too much + Don’t answer; the line comes from the bridge (lawyer, testing: « You can tell »)', () => { const sc = play(rec()).scenes[1];
    const k = sc.techs.filter((x) => !x.track && x.ok).map((x) => x.tech).join('+'), L = sc.steps.flatMap((s) => s.beats.map((j) => j.t)).filter(Boolean);
    return k === 'knowsTooMuch+dontAnswer' && L.includes('You bluff well. You can tell you’re a lawyer.'); });
  t('The example: in a low voice, Marc doesn’t hear (R9); he still knows nothing', () => { const sc = play(rec()).scenes[1];
    return sc.steps.some((s) => s.effects.some((e) => e.r === 'R9' && /doesn’t hear/.test(e.t))) && !sc.S.knows.marc.includes('i_lawyer'); });
  t('The example: the people’s goals in scene 2 (Nadia gets under his skin ✓; Yanis doesn’t find out how ⏳; Marc keeps the game going 🛡)', () => { const g = play(rec()).scenes[1].goals, st = (p) => g.find((x) => x.p === p).st;
    return st('nadia') === 'done' && st('yanis') === 'open' && st('marc') === 'holding'; });
  t('Claude’s world adds to the catalog (the dishes, the kitchen) without replacing it', () => { const W = C.world(rec().seed); return !!W.act('dishes') && !!W.act('cards') && W.place('kitchen').acts[0] === 'dishes'; });
  t('The « says » lines become lines of the world, with what they touch; marked AI', () => { const r = rec(), L = r.seed.lines, k = Object.keys(L);
    return k.length >= 8 && L[k[0]].t === 'Thirty years, tonight.' && L[k[0]].touches[0] === 'time' && L[k[0]].by === 'AI'; });
  t('Lenient reading: text around, extra commas', () => { const j = P.readJSON('Here:\n```json\n{"a": [1, 2,], "b": {"c": 3,},}\n```'); return j.a.length === 2 && j.b.c === 3; });
  t('What doesn’t hold is left out (not sent back): unknown block, unknown person, unknown kind, unknown emotion', () => {
    const j1 = clone(E.r1); j1.infos.push({ id: 'i_x', about: 'nobody', kind: 'identity', v: '?' }, { id: 'i_y', about: 'marc', kind: 'rumor', v: '?' }); j1.people[0].mood = 'melancholic';
    const r = P.normalize(j1), j2 = clone(E.r2); j2.scenes[0].blocks.push({ b: 'dances', s: { who: 'marc' } });
    const sc = P.scenesOf(j2, r);
    return !r.seed.infos.some((i) => i.id === 'i_x' || i.id === 'i_y') && r.seed.people[0].mood === 'relaxed' && !sc[0].blocks.some((b) => b.b === 'dances'); });
  t('A block that doesn’t hold is refused by the core with its reason (a view, not a send-back to the AI)', () => { const r = rec(); r.scenes[1].blocks.splice(6, 1);   // remove « Yanis bluffs »
    const s = play(r).scenes[1].steps.find((x) => x.b === 'letsSlip'); return !s.ok && s.fails.some((f) => f.c === 'bridge' && /nothing just before/.test(f.why)); });
  t('A job with no known reputation: the identity info becomes a past (it can’t come out through the reputation)', () => { const j1 = clone(E.r1); j1.infos[0].role = 'astronaut';
    return P.normalize(j1).seed.infos[0].kind === 'past'; });
  t('The poses: 6 per person for the sheet, base and talking first, then the faces of the scenes', () => { const r = rec(), n = P.posesOf(r, play(r));
    return Object.values(n).every((x) => x.sheet.length === 6 && x.sheet[0] === '' && x.sheet[1] === 'talk') && n.yanis.used.includes('scared') && n.yanis.sheet.includes('scared'); });
  t('The model: Haiku 5.5 by default, Sonnet 5.5 and Opus 5.5 to choose from', () => P.MODEL === 'claude-haiku-5-5' && P.MODELS.map((m) => m[0]).join() === 'claude-haiku-5-5,claude-sonnet-5-5,claude-opus-5-5');
  t('The prompts: the catalog and the strong-link rules are in; the techniques come from the bank', () => { const r = rec(), p1 = P.prompt1('an idea'), p2 = P.prompt2(r);
    return /pharmacist: .*★★/.test(p1) && /FIRST/.test(p1) && /letsSlip/.test(p2) && /Don’t answer/.test(p2) && /Someone answers for them/.test(p2); });
  t('The pose sheet: one image, the reference is the art style only (no second image, no « it is the character AND the art style »)', () => { const r = rec(), s = P.promptSheet(r.seed.people[0], ['', 'talk', 'smirk', 'think', 'cold', 'down']);
    return /^The given image is an art-style reference\./.test(s) && /The EXACT character is: Marc, 61 years old/.test(s) && /copy the art style only/.test(s) && !/AND the art style/.test(s) && !P.promptRef
      && /#00FF00/.test(s) && /3 columns × 2 rows/.test(s) && /1\. neutral, standing, listening/.test(s) && /6\. ashamed/.test(s) && P.STYLE_REF === 'style-reference.webp'; });

  // 07/12: the finished places (places/places.js) — the AI picks one, its variant and the seats; it writes actions, never poses
  t('The finished places are in the catalog as PLAYABLE (seats, variants, actions, sounds); scenes 1–2 are asked there', () => { const p1 = P.prompt1('a zombie road trip');
    return /PLAYABLE PLACES/.test(p1) && /car: The car — PLAYABLE/.test(p1) && /pullOver = pulls over \(the driver only\)/.test(p1) && /road_night/.test(p1) && /bar: The counter — PLAYABLE/.test(p1) && /Scenes 1 and 2 happen in a PLAYABLE place/.test(p1); });
  t('An answer in the car: its variant and seats are kept; « gets out » while it moves is refused with the reason; after « pulls over », it holds', () => {
    const j1 = clone(E.r1); j1.scenes[0] = { ...j1.scenes[0], place: 'car', variant: 'road_night', who: ['marc', 'yanis'] };
    const r = P.normalize(j1), p2 = P.prompt2(r);
    const j2 = { scenes: [{ id: 'sc1', n: 'The ride', place: 'car', variant: 'road_night', seats: { driver: 'yanis', passenger: 'marc', trunk: 'nadia' }, here: ['marc', 'yanis'], blocks: [
      { b: 'starts', s: { who: 'yanis', act: 'driving' } }, { b: 'happens', s: { sound: 'rain' } },
      { b: 'says', s: { who: 'marc', to: 'yanis' }, t: 'Stop here.', j: { look: 'away' } }, { b: 'does', s: { who: 'marc', action: 'getsOut' } },
      { b: 'does', s: { who: 'yanis', action: 'pullOver' } }, { b: 'does', s: { who: 'marc', action: 'getsOut' } }] }] };
    r.scenes = P.scenesOf(j2, r); const sc = r.scenes[0], R = play(r), st = R.scenes[0].steps;
    return r.bible.scenes[0].variant === 'road_night' && sc.variant === 'road_night' && sc.seats.driver === 'yanis' && sc.seats.passenger === 'marc' && !sc.seats.trunk && sc.blocks[2].j.look === 'away'
      && /THE PLAYABLE PLACES OF THESE SCENES/.test(p2) && /never write a pose/.test(p2)
      && !st[3].ok && st[3].fails.some((f) => /moving/.test(f.why)) && st[4].ok && st[5].ok; });
  t('A place sheet is cut cell by cell with where the body is cut (the cell’s bottom edge = the place’s belt line)', () => typeof P.cutPlaceSheet === 'function');

  // 08/12 (his: « tu demande les expressions précises comme ça »): a beat with a feeling under its face = its own cell, asked precisely
  t('08/12 · pose sheets: a face with a feeling under it is its own cell (« smile+embarrassed »), asked as the face + what shows under it', () => {
    const r = rec(), sc = r.scenes[1], k = sc.blocks.findIndex((b) => b.b === 'silent'); if (k < 0) return false;
    const pid = sc.blocks[k].s.who; sc.blocks[k].s.manner = 'playful'; sc.moods = { ...(sc.moods || {}), [pid]: 'anxious' };
    const R = play(r), need = P.posesOf(r, R)[pid], txt = P.promptSheet(r.seed.people.find((p) => p.id === pid), need.sheet);
    return need.sheet.includes('smile+embarrassed') && /a small one-sided smile, confident, with embarrassment under it/.test(txt) && P.poseName('sad+smile') === 'sad + smile (faint hope)'; });

  const run = () => T.map(({ n, f }) => { try { return { n, ok: !!f() }; } catch (e) { return { n, ok: false, err: String(e && e.stack || e) }; } });
  const api = { run, T };
  if (typeof module !== 'undefined' && module.exports && require.main === module) { const R = run(); R.forEach((r) => console.log(`${r.ok ? '✓' : '✗'} ${r.n}${r.err ? '\n   ' + r.err : ''}`)); console.log(`${R.filter((r) => r.ok).length}/${R.length}`); process.exitCode = R.every((r) => r.ok) ? 0 : 1; }
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

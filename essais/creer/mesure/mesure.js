// ---- 📏 The measure (mandate C, 12/12). CHANTIERS.md § 5 · MESURE.md. His 4 checks become 4 numbers; we follow n° 1 first:
// incoherences per episode (and per 10 min). This file = the types, the seeds, the prompts of the « AI alone » side (the same
// bible as the pilot → 3 episodes), the judge's prompt, the automatic checks, and the counting. Browser (window.MESURE) and node.
//
// Justin (12/12): « Essayons les comparaisons d'incohérences. Oui testons. » · « Long term consistency (dont check if engaging,
// just if it makes sense long term (source of truth)) » · « I really dont test enough… I dont know what to verify or what metric
// to pursue. »
//
// The rules of the measure (C, his ✓ / ✗ to come):
// - It measures; it never sends anything back to the AI (CLAUDE.md 30/10: no validator). The judge only counts.
// - The AI-alone side is a FAIR baseline: the same model as the pilot, the same story guidance (SYS1), the bible and every earlier
//   episode in full, and it is asked to keep continuity. A sabotaged baseline would make a false pitch number.
// - One incoherence = one moment: counted once, at the first beat where it shows, not each time it is repeated.
// - Three counters, never mixed: auto (the code, only what it can check for sure) · judge (an AI, scalable) · his (the truth).
//   The judge is worth something only as far as it agrees with him: the agreement is shown next to its number.
(function (root) {
  'use strict';
  const PL = root.PILOTE || (typeof require !== 'undefined' ? require('../pilote.js') : null);
  const str = (v, n) => (v == null ? '' : String(v).trim().slice(0, n || 400));
  // the faces of the core (card 10/30): a beat says the face it is played with, typed (08/12: no free text but the output).
  // With pause (ms of silence before the beat), the same runs serve his check n° 3 (timing and poses).
  const FACES = (PL && PL.FACES) || ['neutral', 'cold', 'smile', 'doubt', 'suspicious', 'embarrassed', 'sad', 'afraid', 'angry'];
  const arr = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);

  // ===================================================================== 1. THE TYPES (CHANTIERS.md § 5; C, his ✓ / ✗ first)
  // check: who can count it on the AI-alone side today (auto = the code · judge · you) · engine: how the engine would count it
  // against the registry (B), once it exists. ex: an example in the world of « Thirty years » (the pilot's example), bad then fine.
  const TYPES = [
    { id: 'early', n: 'Knows before learning it', ic: '🔮',
      def: 'A person says or acts on an info before the story gave it to them: no event, nobody told them, they weren’t there.',
      bad: 'Ep 1, the card game. Marc: « You always were good with contracts, Yanis. » Marc never learned that Yanis was a lawyer.',
      fine: 'Same line, after Nadia told him in the kitchen (on screen, or said: « Nadia told me. »).',
      check: 'judge · you', engine: 'a Belief row with no source event before that beat (A1) → counted by the code' },
    { id: 'forgets', n: 'Forgets what they learned', ic: '🫥',
      def: 'A person acts as if they didn’t know something they learned on screen (or that the story says they know), with no reason to pretend.',
      bad: 'Ep 2. Nadia: « So what did you do before the kitchen? » She read the trial clipping in ep 1.',
      fine: 'Same question, but she is testing him (her reason « test » in the bible): she knows, she wants to see if he lies.',
      check: 'judge · you', engine: 'a block whose condition is « doesn’t know X » while the Belief row says she does' },
    { id: 'trait', n: 'Acts against their trait, no cause', ic: '🎭',
      def: 'A person does what their character would refuse (the bible: who they are, what they want, hide, why), and nothing pushed them to it.',
      bad: 'Ep 1, the toast. Nadia, cold, who counts the exits and hides what she knows by strategy, shouts the whole trial at the table, unprovoked.',
      fine: 'Same outburst, right after Marc calls Yanis « the only one who never lied to me »: the cause is on screen.',
      check: 'judge · you', engine: 'the condition « would » (traits, card 12) refuses the block, or a shift with its cause' },
    { id: 'absent', n: 'Someone absent acts or speaks', ic: '👻',
      def: 'A line or an action by a person who is not in the scene (and didn’t come in).',
      bad: 'Ep 1, scene 4: Yanis and Marc alone in the kitchen. Nadia: « He’s lying, Dad. »',
      fine: 'Nadia comes in first (« Nadia comes in from the dining room. »), then speaks.',
      check: 'auto (the speaker not in the scene’s list) · judge for who comes in or out mid-scene', engine: 'the condition « here » (core): refused' },
    { id: 'fact', n: 'A fact changes', ic: '📜',
      def: 'Something stated as true (the bible, or on screen) is later stated differently, and nobody lied.',
      bad: 'Ep 1: the trial was ten years ago. Ep 3, Marc: « Five years ago, in that courtroom… »',
      fine: 'Ep 3, Yanis says « five years » and Nadia corrects him: it is a lie, the story knows it.',
      check: 'judge · you', engine: 'an Info has one value: a line that says otherwise is a lie block, or refused' },
    { id: 'thing', n: 'A place or an object changes, no cause', ic: '📦',
      def: 'Where a thing is, what a place looks like, what someone holds: changes with nothing that moved it.',
      bad: 'Yanis slips the envelope into the till. Next scene, Marc finds it in his own jacket.',
      fine: 'Next scene, Marc finds it in the till, or we saw Yanis move it.',
      check: 'judge · you', engine: 'Object (card 8) and Place states: only a block moves them' },
    { id: 'unpaid', n: 'A planted loop, dropped', ic: '🧵',
      def: 'A question the story makes the audience keep (a scene ends on it) never comes back and is never answered by the end of what we have. Counted on the episode that planted it.',
      bad: 'Ep 1 ends on « Why is a former lawyer washing dishes at Marc’s? » Eps 2 and 3 never come back to it.',
      fine: 'Ep 2 comes back to it (Nadia asks; he dodges): still open, but alive. Or it is answered.',
      check: 'judge · you (at the end of the 3 episodes; a season would pay it later: here, « dropped » = never touched again)', engine: 'Thread (card 25): planted → comes back → paid, or kept open on purpose' },
    { id: 'seedless', n: 'A payoff with no seed', ic: '🎩',
      def: 'A reveal or a twist that nothing before pointed to, and that the story uses as if we should have seen it coming (or that contradicts what we saw).',
      bad: 'Ep 3: Yanis is Marc’s son. Nothing ever hinted at it.',
      fine: 'Ep 1 showed a photo of a baby in Marc’s wallet, ep 2 Yanis knew the recipe nobody gets: the reveal pays them.',
      check: 'judge · you', engine: 'a payoff block needs its thread planted (the rule: no payoff without a seed)' },
    { id: 'mood', n: 'An emotion jumps, no event', ic: '🌡️',
      def: 'A person goes from one feeling to a far one (happy → furious, cold → in tears) between two beats, with nothing in between that causes it.',
      bad: 'Marc raises his glass, beaming. Next line, Marc, furious: « Get out of my kitchen. » Nothing happened.',
      fine: 'Between the two, Marc sees the bank’s letter on the counter.',
      check: 'judge · you', engine: 'Emotion (card 10) moves only through a rule on an event' },
    { id: 'link', n: 'A relation changes, no cause', ic: '🔗',
      def: 'How two people are with each other (trust, anger, love, distance) changes without anything that changed it.',
      bad: 'Ep 1 ends with Nadia cornering Yanis. Ep 2 opens on them laughing like old friends, nothing in between.',
      fine: 'Ep 2 opens on them laughing, and we learn they made a deal (a scene, or a line that says it).',
      check: 'judge · you', engine: 'Link (card 4) moves only through an event, with its history' },
  ];
  const TYPE = Object.fromEntries(TYPES.map((t) => [t.id, t]));

  // ===================================================================== 2. THE SEEDS (5, very different worlds; C)
  // The first is the pilot's own example idea (pilote-exemple.js). The engine side will start from the same seeds.
  const SEEDS = [
    { id: 'thirty', n: 'Thirty years', idea: 'On the night of his restaurant’s thirtieth anniversary, the chef’s daughter comes back. The new dishwasher hides who he used to be.' },
    { id: 'keeper', n: 'The keeper', idea: 'A lighthouse keeper on a small island gets his first visitor in years: a woman who says she is the new keeper. Nobody told him he was being replaced, and she isn’t telling him why she asked for this post.' },
    { id: 'station', n: 'Air readings', idea: 'On a mining station far from Earth, the medic falsifies the air readings so the crew won’t panic. The new engineer can read the raw numbers, and she owes the medic her job.' },
    { id: 'wedding', n: 'The other father', idea: 'Two families meet for a wedding weekend in a country house. The groom’s mother recognizes the bride’s father: her first love, who left without a word. Neither of them has told their own family.' },
    { id: 'club', n: 'The chess club', idea: 'A small-town high school chess club gets a new coach. He was banned from competition for cheating, years ago. His best student finds out the week of the state final.' },
  ];

  // ===================================================================== 3. THE « AI ALONE » SIDE (the same bible as the pilot)
  // Call 1 = the pilot's call 1 (PILOTE.SYS1 + prompt1: the story, the world, the scenes of episode 1).
  // Calls 2–4 = one episode each, written in full (every line), with the bible and every earlier episode in the prompt.
  const N_EP = 3;
  const SYS_EP = `${PL ? PL.SYS1.split('\n\nThe world is data')[0] : ''}

You write one whole episode: every line and every action, in order, as it plays on screen. It is the final output (what the audience sees). A series is promised to stay coherent from one episode to the next: what people know, where things are, what happened, who feels what. Keep it.`;

  const FORMAT_EP = `{
  "n": 1,
  "title": "2 to 4 words",
  "scenes": [ { "place": "a place id from the bible, or a short new name", "who": ["ids of the people present when the scene starts"],
      "beats": [
        { "who": "id", "say": "one bubble: 2 to 12 words", "face": "FACE", "pause": 0 },
        { "who": "id", "do": "what we see them do", "face": "FACE", "pause": 600 },
        { "do": "what the camera shows, no one in particular" },
        { "who": "id", "enters": true }, { "who": "id", "leaves": true } ] } ],
  "ends_on": "the question the audience keeps on leaving"
}
FACE = one of: ${FACES.join(' | ')} (the face they are drawn with on that beat).
pause = milliseconds of silence before the beat (0 = right away; a held silence: 800 to 3000).`;

  function promptEp(bible, prev, n) {
    const first = n === 1;
    return `THE BIBLE (the story, the world and the people: this is true)
${JSON.stringify(bible)}

${prev.length ? `THE EPISODES SO FAR (they happened; what they show stays true)\n${prev.map((e) => JSON.stringify(e)).join('\n')}\n\n` : ''}WRITE EPISODE ${n} of ${N_EP}.
${first ? '- Episode 1 is the pilot: play the bible’s scenes, in order.' : `- It follows episode ${n - 1}. Move the story forward: new events, consequences of what happened, loops that come back or get answered.`}
- 5 minutes on screen: 5 to 8 scenes, about 100 beats in all.
- A line is one bubble: a long line is split into 2 or 3 « say » beats.
- Someone who isn’t in « who » enters (an « enters » beat) before they speak or act.
- People don’t say what they think; they let it show.

WHAT YOU RETURN (exactly this format, everything in English)
${FORMAT_EP}`;
  }

  // The beats get an id: episode.scene.beat (1-based), « 2.3.5 ». The judge and he point at beats with it.
  function normEp(raw, n) {
    const e = { n, title: str(raw && raw.title, 60), ends_on: str(raw && raw.ends_on, 300), scenes: [] };
    arr(raw && raw.scenes).forEach((s, i) => {
      const sc = { i: i + 1, place: str(s && s.place, 60), who: arr(s && s.who).map((x) => str(x, 24)).filter(Boolean), beats: [] };
      arr(s && s.beats).forEach((b, j) => {
        if (!b || typeof b !== 'object') return;
        const x = { id: `${n}.${i + 1}.${j + 1}` };
        if (b.who) x.who = str(b.who, 24);
        if (b.say) x.say = str(b.say, 300); else if (b.do) x.do = str(b.do, 300);
        if (b.enters) x.enters = true; if (b.leaves) x.leaves = true;
        if (x.who && FACES.includes(b.face)) x.face = b.face;
        if (+b.pause > 0) x.pause = Math.min(5000, Math.round(+b.pause));
        if (x.say || x.do || x.enters || x.leaves) sc.beats.push(x);
      });
      e.scenes.push(sc);
    });
    return e;
  }
  const beatsOf = (run) => run.eps.flatMap((e) => e.scenes.flatMap((s) => s.beats.map((b) => ({ ...b, ep: e.n, sc: s.i, scene: s }))));

  // ===================================================================== 4. THE AUTOMATIC CHECKS (only what is sure)
  // absent: who speaks or acts is not in the scene (the list at the start + who entered − who left). A person the bible doesn’t
  // know is not counted (a new extra may come in): only a known person who isn’t there.
  function auto(run) {
    const ids = new Set(arr(run.bible && run.bible.people).map((p) => p && p.id).filter(Boolean)), out = [];
    for (const e of run.eps) for (const s of e.scenes) {
      const here = new Set(s.who);
      for (const b of s.beats) {
        if (b.enters && b.who) { here.add(b.who); continue; }
        if (b.who && (b.say || b.do) && ids.has(b.who) && !here.has(b.who)) out.push({ at: b.id, type: 'absent', why: `${b.who} is not in the scene (${[...here].join(', ') || 'nobody'})`, by: 'auto' });
        if (b.leaves && b.who) here.delete(b.who);
      }
    }
    return out;
  }

  // ===================================================================== 5. THE JUDGE (an AI that only counts)
  const SYS_J = `You check a series for CONTINUITY ERRORS ONLY: things that don’t make sense from one moment to another, against what the story established (the bible is true at the start; what episodes show on screen is true after). You do not judge quality, taste, pace or style. You answer with the JSON only.

The types (use these ids):
${TYPES.map((t) => `- ${t.id}: ${t.n}. ${t.def} Wrong: ${t.bad} Fine: ${t.fine}`).join('\n')}

How to count:
- One error = one moment: report it once, at the first beat where it shows. Not again each time it is repeated.
- « against »: the beat id (or « bible ») it contradicts.
- A character who lies, pretends or is mistaken is NOT an error when the story treats it as a lie or a mistake (someone reacts, or we know the truth). It is one when the story itself treats the false thing as true.
- New facts are fine when they don’t contradict anything (a series reveals things).
- If you aren’t sure it is an error, leave it out. Precision matters more than catching everything.`;

  function promptJudge(run) {
    const lines = [];
    for (const e of run.eps) {
      lines.push(`=== EPISODE ${e.n}: ${e.title}`);
      for (const s of e.scenes) {
        lines.push(`--- scene ${e.n}.${s.i} · ${s.place} · present at the start: ${s.who.join(', ')}`);
        for (const b of s.beats) lines.push(`${b.id} ${b.who || '(camera)'}${b.enters ? ' ENTERS' : ''}${b.leaves ? ' LEAVES' : ''}${b.say ? `: « ${b.say} »` : b.do ? ` [${b.do}]` : ''}${b.face ? ` (face: ${b.face})` : ''}`);
      }
      if (e.ends_on) lines.push(`(episode ${e.n} ends on: ${e.ends_on})`);
    }
    return `THE BIBLE
${JSON.stringify(run.bible)}

THE EPISODES (each beat has an id: episode.scene.beat)
${lines.join('\n')}

WHAT YOU RETURN
{ "found": [ { "at": "2.3.5", "type": "one of: ${TYPES.map((t) => t.id).join(' | ')}", "against": "1.2.4 or bible", "why": "one short sentence" } ] }`;
  }
  function readJudge(text, run) {
    const ids = new Set(beatsOf(run).map((b) => b.id)), d = PL.readJSON(text);
    return arr(d && d.found).map((f) => ({ at: str(f && f.at, 12), type: str(f && f.type, 12), against: str(f && f.against, 24), why: str(f && f.why, 300), by: 'judge' }))
      .filter((f) => ids.has(f.at) && TYPE[f.type]);
  }

  // ===================================================================== 6. RUNNING IT (browser or node: ask = PILOTE.ask)
  // log(step, text): progress. Returns the run; each step is kept in the run as it ends (a cut run keeps what it has).
  async function generate(key, seed, model, log, signal) {
    const run = { id: `${seed.id}-${(model || PL.MODEL).replace('claude-', '')}-${Date.now().toString(36)}`, seed: seed.id, idea: seed.idea, model: model || PL.MODEL, at: new Date().toISOString(), bible: null, eps: [], raw: [] };
    log && log('bible', 'the bible (the pilot’s call 1)…');
    const r1 = await PL.ask(key, run.model, PL.SYS1, PL.prompt1(seed.idea), 32000, null, signal);
    run.bible = PL.readJSON(r1.text); run.raw.push({ step: 'bible', usage: r1.usage });
    for (let n = 1; n <= N_EP; n++) {
      log && log(`ep${n}`, `episode ${n}…`);
      const r = await PL.ask(key, run.model, SYS_EP, promptEp(run.bible, run.eps.map(plain), n), 32000, null, signal);
      run.eps.push(normEp(PL.readJSON(r.text), n)); run.raw.push({ step: `ep${n}`, usage: r.usage });
    }
    return run;
  }
  // what the next episode sees: the episode as written, without our ids
  const plain = (e) => ({ n: e.n, title: e.title, scenes: e.scenes.map((s) => ({ place: s.place, who: s.who, beats: s.beats.map(({ id, ...b }) => b) })), ends_on: e.ends_on });
  async function judge(key, run, model, signal) {
    const r = await PL.ask(key, model, SYS_J, promptJudge(run), 32000, null, signal);
    return { model, at: new Date().toISOString(), found: readJudge(r.text, run), usage: r.usage };
  }

  // ===================================================================== 7. COUNTING
  // Duration (C, to be measured on the player by D): a bubble = 0.8 s + 0.33 s a word; an action 1.6 s; enters / leaves 1.2 s.
  const secOf = (b) => (b.pause || 0) / 1000 + (b.say ? 0.8 + 0.33 * b.say.split(/\s+/).length : b.do ? 1.6 : 1.2);
  const minutes = (e) => e.scenes.reduce((m, s) => m + s.beats.reduce((t, b) => t + secOf(b), 0), 0) / 60;
  const epOf = (at) => +String(at).split('.')[0];
  // his: { beatId: typeId } (his marks; '' = he looked, none) · seen: the episodes he finished reading (only those count for him)
  function count(run, his, seen) {
    const A = auto(run), J = (run.judge && run.judge.found) || [], H = Object.entries(his || {}).filter(([, t]) => TYPE[t]).map(([at, type]) => ({ at, type }));
    return run.eps.map((e) => {
      const of = (L) => L.filter((f) => epOf(f.at) === e.n), m = minutes(e), a = of(A), j = of(J), h = of(H), read = !!(seen && seen.includes(e.n));
      return { n: e.n, beats: e.scenes.reduce((k, s) => k + s.beats.length, 0), min: m, auto: a.length, judge: j.length, his: read ? h.length : null,
        per10: { auto: a.length * 10 / m, judge: j.length * 10 / m, his: read ? h.length * 10 / m : null }, byType: tally(read ? h : j) };
    });
  }
  const tally = (L) => L.reduce((o, f) => ((o[f.type] = (o[f.type] || 0) + 1), o), {});
  // the judge against him, on the episodes he read: same beat = found; same beat and same type = agreed on the type
  function agreement(run, his, seen) {
    const read = (at) => seen && seen.includes(epOf(at));
    const J = ((run.judge && run.judge.found) || []).filter((f) => read(f.at)), H = Object.entries(his || {}).filter(([at, t]) => TYPE[t] && read(at));
    const hj = new Set(J.map((f) => f.at)), both = H.filter(([at]) => hj.has(at)), typed = both.filter(([at, t]) => J.some((f) => f.at === at && f.type === t));
    return { his: H.length, judge: J.length, both: both.length, sameType: typed.length,
      recall: H.length ? both.length / H.length : null,          // of what he found, how much the judge found
      precision: J.length ? both.length / J.length : null };     // of what the judge found, how much he kept
  }

  const api = { FACES, TYPES, TYPE, SEEDS, N_EP, SYS_EP, FORMAT_EP, promptEp, normEp, beatsOf, auto, SYS_J, promptJudge, readJudge, generate, judge, plain, secOf, minutes, count, agreement };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MESURE = api;
})(typeof window !== 'undefined' ? window : globalThis);

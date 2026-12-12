// ---- 🎬 The pilot (06/12; English 07/12): an idea → the story → the first 2 scenes in blocks (the core plays them) → the rest as
// slides. Justin (06/12): « Ok so I want prompt to story. Then to scenes (the 2 first scenes and the rest as slideshow) lets make
// it. Simple asf screen that shows me 1. Screen to put a prompt 2. If no claude key ask for one 3. It generates 4. Ask me for the
// necessary pose sheets ig (ref imgs + prompts) (I can put em or not, for missing poses ull just put a text over the character
// telling what he does). 5. I can check the 2 scenes view like Blocs de scène -> "L'éditeur" format OR just play it 6. Alternate »
// Justin (07/12): « moyen de choisir entre haiku/sonnet/opus possible un ti dropdown par défaut à haiku? 5.5 oui. » ·
// « for pose sheet you didnt get it, dont gen 2 imgs (pas d'image de référence pour le moment). The first image is the pose sheet.
// Always give artstyle reference (justin base posesheet with green background I gave u). » → style-reference.webp, one prompt.
//
// Two calls to Claude (the model he picks, Haiku by default; if the story comes out wrong, the prompt is fixed):
//   1. the story: the philosophical conflict, the people (what they want, hide, why), the world as data (places, activities and
//      their moves, jobs and their reputation, infos, events), the scenes;
//   2. the first 2 scenes, in blocks of the core (the same as the editor), with short lines.
// Then the core plays them: what it refuses, it says (✗ and the reason, in the editor); it isn't a validator: nothing is sent back
// to the AI (CLAUDE.md, 30/10). What can't be read in an answer is left out.
// The same code runs in the browser (window.PILOTE) and in node (the tests).
(function (root) {
  'use strict';
  const C = root.CORE || (typeof require !== 'undefined' ? require('../../core.js') : null);
  const MODELS = [['claude-haiku-5-5', 'Haiku 5.5'], ['claude-sonnet-5-5', 'Sonnet 5.5'], ['claude-opus-5-5', 'Opus 5.5']];
  const MODEL = MODELS[0][0], VERSION = '2026-10-21';
  const STYLE_REF = 'style-reference.webp';   // Justin's base pose sheet, green background: the art style, always given with the prompt
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const slug = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 24) || 'x';
  const str = (v, n) => (v == null ? '' : String(v).trim().slice(0, n || 400));
  const arr = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);
  const FACES = C.FACES;
  // the finished places (places/places.js, 07/12): drawn, seated, with their actions and their pose sheets
  const SET = root.PLACES_SET || (typeof require !== 'undefined' ? (() => { try { return require('../../places/places.js'); } catch (e) { return null; } })() : null);
  const done = (id) => !!(SET && SET.PLACES[id]);

  // ===================================================================== 1. THE CATALOG, as text (for the prompt)
  function catalog() {
    const W = C.world({}), T = W.traits;
    const tr = (t, s) => (T[t] ? T[t][s > 0 ? 0 : 1] : t);
    const places = Object.entries(W.places).map(([k, L]) => `${k}: ${L.n} → ${L.acts.join(', ')}${done(k) ? ' · PLAYABLE (see below)' : ''}${L.canLeave === false ? ' (nobody leaves)' : ''}${L.touch === false ? ' (no touching)' : ''}`).join('\n');
    const acts = Object.entries(W.acts).map(([k, A]) => `${k}: ${A.n}${A.invite ? ' (one can ask to join)' : ''}\n${Object.entries(A.moves || {}).map(([g, M]) => `   - ${g} « ${M.say} » = ${M.trait ? tr(M.trait[0], M.trait[1]) + (M.clear === 1 ? ' (ambiguous)' : '') : 'no trait'}`).join('\n') || '   (no moves)'}`).join('\n');
    const roles = Object.entries(W.roles).map(([k, R]) => `${k}: ${Object.entries(R.rep || {}).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).map(([t, v]) => `${tr(t, v)} ${Math.abs(v) === 2 ? '★★' : '★'}`).join(', ')}`).join('\n');
    const traits = Object.entries(T).map(([k, [a, b]]) => `${k} (${a} / ${b})`).join(' · ');
    const mh = Object.entries(C.MOTIVES).filter(([, m]) => m.side === 'hide').map(([k, m]) => `${k} (${m.n})`).join(', ');
    const ml = Object.entries(C.MOTIVES).filter(([, m]) => m.side === 'leak').map(([k, m]) => `${k} (${m.n})`).join(', ');
    const playable = SET ? `\n\nPLAYABLE PLACES (finished: drawn, with seats, a camera and pose sheets; the scenes played in them are seen for real, the others are a colored background and silhouettes)\n${SET.catalogText()}` : '';
    return `PLACES (id: name → its activities)\n${places}${playable}\n\nACTIVITIES and their MOVES (id « what you'd say to them » = the trait the move shows)\n${acts}\n\nJOBS (what people say about them: ★★ = what they say first, ★ = they say it too)\n${roles}\n\nTRAITS (id (what you see / its opposite))\n${traits}\n\nREASONS to hide: ${mh}\nREASONS to let it slip: ${ml}\n\nEMOTIONS: ${Object.keys(C.EMOTIONS).join(', ')}`;
  }

  // ===================================================================== 2. THE PROMPTS
  const SYS1 = `You write the pilot of a series played in a game: short scenes, drawn characters, speech bubbles. You answer with the JSON only, no text around it.

What makes a good story here:
- A philosophical conflict: two beliefs that clash (« we owe the truth to the people we love » against « some truths only hurt »), carried by people, not an abstract theme.
- Each person wants one concrete thing, and hides another, for a reason (shame, protecting someone, strategy, fear).
- The audience sometimes knows more than a character (irony): we show them something another one doesn't know.
- Specific, never the most likely: a precise job, a precise move, a precise place, an exact detail (« Tuesday is sacred. »). Not « he is mysterious ».
- Subtext: people don't say what they think. Someone lets on they know something they shouldn't; someone doesn't answer a question.

The world is data an engine reads. Take what fits from the catalog; otherwise add your own places, activities, jobs, traits, in the same format.`;

  const FORMAT1 = `{
  "title": "2 to 4 words",
  "logline": "one sentence",
  "conflict": { "a": "one's belief", "b": "the opposite belief", "who_a": "id", "who_b": "id" },
  "people": [ { "id": "short, lowercase", "name": "First name", "age": 34, "look": "to draw them: face, hair, body, clothes, colors (one sentence)",
      "mood": "an emotion", "wants": "what they want, concrete", "hides": "what they hide",
      "motives": [ { "m": "a reason to hide", "on": "id of the hidden info", "because": "the reason, precise" }, { "m": "a reason to let it slip", "because": "…" } ],
      "side": "optional: a or b, if there are two groups", "captive": false } ],
  "roles": { "id": { "a": "a guard", "noun": "guard", "pl": "guards", "at": "at the prison", "rep": { "trait id": 2 } } },
  "traits": { "id": ["what you see", "its opposite"] },
  "places": { "id": { "n": "The place's name", "acts": ["id"], "canLeave": true, "touch": true, "decor": "to draw the background: the place, the time, the light (one sentence)" } },
  "activities": { "id": { "n": "a family dinner", "setup": "{Q} fills the plates.", "plays": "{Q} eats.", "nudge": "Eat.", "invite": "Can I sit? (only if one can ask to join)", "accept": "Sit down.",
      "moves": { "id": { "say": "You cut everything into equal pieces", "see": "{Q} cuts the meat into perfect squares.", "trait": "trait id", "sign": 1, "clear": 2 } } } },
  "infos": [ { "id": "i_…", "about": "the person's id", "kind": "identity | habit | link | past | secret", "v": "Yanis was a lawyer", "that": "that Yanis was a lawyer",
      "role": "job id (if identity)", "detail": { "time | place | person": "the exact detail one would say (habit, link, past)" },
      "known": ["ids who already know"], "shows": "what the camera would show to teach it to the audience", "q": "the question the audience asks (secret)", "next": "the question after (secret)", "touches": "id of the person it touches (secret)",
      "ask": "optional: the question someone would ask about it", "clear": "optional: the answer, said plainly" } ],
  "events": [ { "id": "e_…", "who": "id", "did": "kept the article about the trial", "when": "ten years ago", "gives": ["ids of infos they learn"], "betrays": ["ids of secrets it gives away"], "trace": "what one could see later that proves it", "says": "optional: how they'd say where they know it from (« Your sister told me. »)", "witnesses": [] } ],
  "scenes": [ { "id": "sc1", "n": "short title", "place": "id", "variant": "for a PLAYABLE place: the variant id that fits the world", "who": ["ids"], "summary": "2 sentences: what happens, what changes", "keeps": "the question the audience keeps on leaving" } ]
}`;

  function prompt1(idea) {
    return `THE IDEA: ${str(idea, 1200) || '(none: pick a story, not the most likely one)'}

THE CATALOG (what the engine already knows)
${catalog()}

WHAT YOU RETURN (exactly this format; everything in English)
${FORMAT1}

The engine's rules, so the first 2 scenes can be played:
- Scenes 1 and 2 happen in a PLAYABLE place whenever the story allows it (almost any world has a car or a counter: a ride home, a bar, an inn, a cantina): pick its variant by the world. A playable place holds at most as many people as it has seats (the car: 2). The later scenes can be anywhere.
- 3 to 5 people. 6 to 8 scenes: a real 5-minute pilot. Scene 1 sets up (the people in an activity, and the audience learns something another one doesn't know); scene 2 has subtext.
- « Knows too much » through a job: Q makes a move (in an activity); P, who knows Q's real job through an event, lets it show. It only holds if the move's trait is what people say FIRST about the job (★★) and the move shows it clearly (clear 2). A weak link is refused (« You know when to stop », for an accountant: no).
- « Knows too much » through the echo: Q says something vague (a time, a place, a person); P gives the exact detail (the info's detail field).
- A secret doesn't come out through a detail: it takes an event that betrays it (the trace field).
- Every info someone « shouldn't know » has its event (who learned it, how).
- The traits of a new job: 2 = what people say first, 1 = too, −2 = the opposite.`;
  }

  const SYS2 = `You write the first 2 scenes of a pilot in BLOCKS: generic actions an engine plays (who is there, who knows what, what the audience learns). You answer with the JSON only, no text around it.

Each block has conditions. If it doesn't meet them, the engine refuses it and the scene loses that moment: respect the order. The engine writes some lines itself (« lets slip »: the line comes from the link between the move and the job); the others you write (t), short: 2 to 10 words. A long line is split into 2 or 3 « says » blocks.
Subtext: people don't say what they think. A silence, a move, an unanswered question are worth more than an explanation.`;

  function blocksRef() {
    const W = C.world({});
    const L = Object.entries(C.BLOCKS).map(([k, B]) => {
      const cs = B.pre.map(([c, ...a]) => C.condLabel(c, a.filter((z) => z !== '@').map((z) => `{${z}}`))).join('; ');
      return `- ${k}: ${B.n} — slots: ${Object.entries(B.slots).map(([s, t]) => `${s}${(B.opt || []).includes(s) ? '?' : ''} (${C.TYPES[t].n})`).join(', ')}${cs ? ` — needs: ${cs}` : ''}`;
    }).join('\n');
    const techs = Object.values(C.TECHS).map((T) => `- ${T.name}: ${T.steps.map((s) => `[${s.blocks.map((b) => (b === '⟂' ? 'the scene stops there' : b)).join(' or ')}${s.optional ? ' (optional)' : ''}]`).join(' → ')}. Use when: ${T.useWhen.person.map((p) => p.t).join('; ')}.`).join('\n');
    return `${L}

The values: tone = ${Object.keys(C.TONES).join(' | ')} · emotion = ${Object.keys(C.EMOTIONS).join(' | ')} · dodge = ${Object.keys(C.DODGES).join(' | ')} (auto = by their reason) · evact = ${Object.keys(C.EV_ACTS).join(' | ')} (« acts »: done to someone here and now; who saw it judges them) · sees: who = "public" (the camera only) or a person; fact = an info id (its « shows ») or an event id (its « trace »). move = a move id of the current activity (${Object.keys(W.acts).slice(0, 3).join(', ')}… and the world's).
For « says »: write the line in t, and in touches what it brushes without saying it (["time"], ["place"], ["person"], or []): that is what makes the echo possible.

THE TECHNIQUES (chains of blocks; P, Q, Z = people, X = an info)
${techs}`;
  }
  const FORMAT2 = `{
  "scenes": [ { "id": "sc1", "n": "the title", "place": "id", "variant": "id (a playable place)", "seats": { "seat id": "person id (a playable place)" }, "here": ["ids already there at the start"], "moods": { "id": "emotion at the start" },
      "objectives": [ { "k": "show", "info": "id" }, { "k": "open", "loop": "source | secret", "info": "id" }, { "k": "tease", "info": "id" }, { "k": "reveal", "info": "id" } ],
      "goals": { "person id": { "k": "learn | source | hide | unsettle | keep", "info": "id (learn, source, hide)", "from": "id (source: who knows; hide: from whom)", "who": "id (unsettle)", "act": "id (keep)" } },
      "blocks": [ { "b": "starts", "s": { "who": "id", "act": "id" } },
                  { "b": "says", "s": { "who": "id", "to": "id", "tone": "optional" }, "t": "the line", "touches": [], "j": { "sil": 0, "how": "how, in 3 to 6 words", "face": "neutral", "look": "away (optional: said without looking at them)" } },
                  { "b": "does", "s": { "who": "id", "action": "an action of the place", "to": "id (if the action has one)" } },
                  { "b": "happens", "s": { "sound": "a sound of the place" } } ] } ]
}`;

  function prompt2(rec) {
    const b = rec.bible, w = rec.seed;
    const world = { people: w.people.map((p) => ({ id: p.id, name: p.name, role: p.role, mood: p.mood, wants: p.wants, hides: p.hides, motives: p.motives, side: p.side, captive: p.captive })),
      infos: w.infos, events: w.events, places: w.places, activities: w.activities, roles: w.roles, traits: w.traits };
    const sc = b.scenes.slice(0, 2).map((s) => `${s.id} · ${s.n} (${s.place}${s.variant ? `, ${s.variant}` : ''}) — ${s.summary}${s.keeps ? ` The audience keeps: ${s.keeps}` : ''}`).join('\n');
    const ids = [...new Set(b.scenes.slice(0, 2).map((s) => s.place))].filter(done);
    const here = SET && ids.length ? `\n\nTHE PLAYABLE PLACES OF THESE SCENES (their seats, actions and sounds)\n${SET.catalogText(ids)}` : '';
    return `THE STORY: ${b.title} — ${b.logline}
The conflict: ${b.conflict.a} / ${b.conflict.b}

THE WORLD (its data; the engine's catalog adds to it)
${JSON.stringify(world)}

THE 2 SCENES TO WRITE
${sc}${here}

THE BLOCKS
${blocksRef()}

WHAT YOU RETURN (exactly this format)
${FORMAT2}

- 10 to 16 blocks per scene. The people not in "here" come in with « arrives ».
- Who is in a scene: the people of its outline ("who"), no one else, and every block speaks to someone who is there. Don't put in a scene someone who has no reason to be in it.
- j (optional): how a line is played. sil = the silence before, in ms (0 to 2500); face = ${FACES.join(' | ')}.
- Scene 2 has at least one of the techniques, with the right people: P knows X through an event of the world.
- The objectives say what the scene must do; the goals, what each person wants in it (the engine checks both at the end).
- In a PLAYABLE place: say who sits where (seats). What the body does = « does » with one of the place's actions, « looks » (at someone), or j.look "away" on a line. You never write a pose, a camera or a side: the place picks them from who looks at whom. Its sounds = « happens » (shown as gray subtitles). An action the place doesn't have: write it in j.how (« wipes the glass »); it is shown as text on the person.
- The place's states hold: in a moving car nobody gets out — the driver « does pullOver » first. The driver « starts » driving at the top of the scene.`;
  }

  // ===================================================================== 3. READING THE ANSWERS (lenient: what doesn't hold is left out)
  function readJSON(t) {
    const s = String(t || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('no JSON in the answer');
    const raw = s.slice(a, b + 1);
    try { return JSON.parse(raw); } catch (e) { /* try more leniently */ }
    try { return JSON.parse(raw.replace(/,\s*([}\]])/g, '$1').replace(/[“”]/g, '"')); } catch (e) { throw new Error(`the JSON can’t be read (${e.message})`); }
  }
  const GRADS = ['#2b3a55,#0b0f18', '#4a2f2a,#120b0a', '#24433a,#0a1310', '#3d3352,#0e0b16', '#4b4426,#13110a', '#2f4650,#0a1114'];
  const hashS = (t) => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  // answer 1 → the bible (what is told) + the world's seed (what the core reads)
  function normalize(j) {
    const W0 = C.world({});
    const traits = {}; for (const [k, v] of Object.entries(j.traits || {})) if (Array.isArray(v) && v.length >= 2) traits[slug(k)] = [str(v[0], 60), str(v[1], 60)];
    const okTrait = (t) => !!(W0.traits[t] || traits[t]);
    const roles = {}; for (const [k, R] of Object.entries(j.roles || {})) { if (!R) continue; const rep = {};
      for (const [t, v] of Object.entries(R.rep || {})) if (okTrait(slug(t)) && Math.abs(+v) >= 1) rep[slug(t)] = Math.max(-2, Math.min(2, Math.round(+v)));
      const noun = str(R.noun, 40) || k; roles[slug(k)] = { by: 'AI', a: str(R.a, 60) || `a ${noun}`, noun, pl: str(R.pl, 40) || `${noun}s`, at: str(R.at, 60) || 'at work', rep }; }
    const activities = {}; for (const [k, A] of Object.entries(j.activities || {})) { if (!A) continue;
      const moves = {}; for (const [g, M] of Object.entries(A.moves || {})) { if (!M || !M.say) continue; const t = slug(M.trait);
        moves[slug(g)] = { by: 'AI', say: str(M.say, 90).replace(/[.!]$/, ''), see: str(M.see, 140) || `{Q}: ${str(M.say, 60)}.`, trait: M.trait && okTrait(t) ? [t, +M.sign < 0 ? -1 : 1] : null, clear: +M.clear === 1 ? 1 : 2, ...(M.ambiguous ? { ambiguous: str(M.ambiguous, 120) } : {}) }; }
      activities[slug(k)] = { by: 'AI', n: str(A.n, 60) || k, setup: str(A.setup, 120) || '{Q} starts.', plays: str(A.plays, 80) || '{Q} goes on.', nudge: str(A.nudge, 80) || 'Go on.',
        ...(A.invite ? { invite: str(A.invite, 80), accept: str(A.accept, 80) || 'Sure.' } : {}), ...(A.askHow ? { askHow: str(A.askHow, 60) } : {}), moves }; }
    const okAct = (a) => !!(W0.acts[a] || activities[a]);
    const places = {}; for (const [k, L] of Object.entries(j.places || {})) { if (!L) continue; const id = slug(k);
      places[id] = { by: 'AI', n: str(L.n, 60) || k, acts: arr(L.acts).map(slug).filter(okAct), canLeave: L.canLeave !== false, ...(L.touch === false ? { touch: false } : {}), decor: str(L.decor, 300), grad: `linear-gradient(${GRADS[hashS(id) % GRADS.length]})` }; }
    const okPlace = (l) => !!(W0.places[l] || places[l]);
    const people = arr(j.people).filter((p) => p && (p.id || p.name)).slice(0, 6).map((p) => ({ id: slug(p.id || p.name), name: str(p.name, 30) || p.id, age: p.age, look: str(p.look, 400),
      mood: C.EMOTIONS[p.mood] ? p.mood : 'relaxed', wants: str(p.wants, 200), hides: str(p.hides, 200), ...(p.side ? { side: str(p.side, 12) } : {}), ...(p.captive ? { captive: true } : {}),
      motives: arr(p.motives).filter((m) => m && C.MOTIVES[m.m]).map((m) => ({ m: m.m, ...(m.on ? { on: slug(m.on) } : {}), because: str(m.because, 200), by: 'AI' })) }));
    const ids = new Set(people.map((p) => p.id)), okP = (p) => ids.has(slug(p));
    const roleOk = (r) => !!(W0.roles[r] || roles[r]);
    const infos = arr(j.infos).filter((i) => i && i.id && okP(i.about) && C.KINDS[i.kind]).map((i) => { const det = {};
      for (const [a, v] of Object.entries(i.detail || {})) if (['time', 'place', 'person'].includes(a) && v) det[a] = str(v, 120);
      const id0 = i.kind === 'identity' && roleOk(slug(i.role));
      return { id: slug(i.id), about: slug(i.about), kind: i.kind === 'identity' && !id0 ? 'past' : i.kind, v: str(i.v, 160), that: str(i.that, 160) || `that ${str(i.v, 150)}`,
        ...(id0 ? { role: slug(i.role) } : {}), ...(Object.keys(det).length ? { detail: det } : {}), known: arr(i.known).filter(okP).map(slug),
        ...(i.shows ? { shows: str(i.shows, 200) } : {}), ...(i.q ? { q: str(i.q, 140) } : {}), ...(i.next ? { next: str(i.next, 140) } : {}), ...(i.touches && okP(i.touches) ? { touches: slug(i.touches) } : {}),
        ...(i.ask ? { ask: str(i.ask, 120) } : {}), ...(i.clear ? { clear: str(i.clear, 160) } : {}), by: 'AI' }; });
    const iids = new Set(infos.map((i) => i.id)), okI = (x) => iids.has(slug(x));
    const events = arr(j.events).filter((e) => e && e.id && okP(e.who)).map((e) => ({ id: slug(e.id), who: slug(e.who), did: str(e.did, 160), when: str(e.when, 60),
      gives: arr(e.gives).filter(okI).map(slug), betrays: arr(e.betrays).filter(okI).map(slug), trace: str(e.trace, 200) || str(e.did, 160), ...(e.says ? { says: str(e.says, 120) } : {}), witnesses: arr(e.witnesses).filter(okP).map(slug), by: 'AI' }));
    people.forEach((p) => { p.motives = p.motives.filter((m) => !m.on || iids.has(m.on)); });
    const variant = (pl, v) => (done(pl) && SET.PLACES[pl].variants[v] ? { variant: v } : {});
    const scenes = arr(j.scenes).filter(Boolean).slice(0, 10).map((s, k) => ({ id: `sc${k + 1}`, n: str(s.n, 60) || `Scene ${k + 1}`, place: okPlace(slug(s.place)) ? slug(s.place) : Object.keys(places)[0] || 'park',
      ...variant(slug(s.place), str(s.variant, 40)), who: arr(s.who).filter(okP).map(slug), summary: str(s.summary, 400), keeps: str(s.keeps, 200) }));
    const c = j.conflict || {};
    const bible = { title: str(j.title, 60) || 'The pilot', logline: str(j.logline, 300), conflict: { a: str(c.a, 200), b: str(c.b, 200), who_a: okP(c.who_a) ? slug(c.who_a) : '', who_b: okP(c.who_b) ? slug(c.who_b) : '' }, scenes };
    const seed = { people, infos, events, places, activities, roles, traits, lines: {} };
    return { bible, seed };
  }
  // answer 2 → the scenes in blocks (the « says » lines become lines of the world, with what they touch)
  function scenesOf(j, rec) {
    const seed = rec.seed, W = C.world(seed), ids = new Set(seed.people.map((p) => p.id));
    const pid = (v) => (v === 'public' ? 'public' : slug(v));
    let nl = Object.keys(seed.lines || {}).length;
    return arr(j.scenes).filter(Boolean).slice(0, 2).map((s, k) => {
      const o = rec.bible.scenes[k] || {}, place = W.places[slug(s.place)] ? slug(s.place) : o.place || 'park';
      const blocks = arr(s.blocks).filter((b) => b && C.BLOCKS[b.b]).slice(0, 30).map((b) => {
        const B = C.BLOCKS[b.b], x = {};
        for (const [k2, t] of Object.entries(B.slots)) { let v = (b.s || {})[k2]; if (v == null || v === '') continue;
          if (t === 'person' || t === 'witness') v = pid(v); else if (['info', 'event', 'fact', 'activity', 'move'].includes(t)) v = slug(v); else v = String(v);
          x[k2] = v; }
        if (b.b === 'says' && !x.line) { nl += 1; const k3 = `l${nl}`; seed.lines[k3] = { by: 'AI', t: str(b.t, 160) || '…', touches: arr(b.touches).filter((a) => ['time', 'place', 'person'].includes(a)) }; x.line = k3; }
        const bl = { b: b.b, s: x };
        if (b.t && b.b !== 'says') { bl.t = str(b.t, 160); bl.by = 'AI'; }
        const jj = b.j || {}, jo = {};
        if (+jj.sil > 0) jo.sil = Math.min(4000, Math.round(+jj.sil)); if (jj.how) jo.how = str(jj.how, 60); if (FACES.includes(jj.face)) jo.face = jj.face; if (jj.look === 'away') jo.look = 'away';
        if (Object.keys(jo).length) { bl.j = jo; bl.by = 'AI'; }
        return bl; });
      const moods = {}; for (const [p, e] of Object.entries(s.moods || {})) if (ids.has(slug(p)) && C.EMOTIONS[e]) moods[slug(p)] = e;
      const goals = {}; for (const [p, g] of Object.entries(s.goals || {})) if (ids.has(slug(p)) && g && C.GOALS[g.k]) goals[slug(p)] = { k: g.k, ...['info', 'from', 'who', 'act'].reduce((a, f) => (g[f] ? { ...a, [f]: slug(g[f]) } : a), {}), by: 'AI' };
      const PL0 = done(place) ? SET.PLACES[place] : null, v = str(s.variant, 40) || o.variant, seats = {};
      if (PL0) for (const [st, p] of Object.entries(s.seats || {})) if (PL0.seats[st] && ids.has(slug(p))) seats[st] = slug(p);
      return { id: `sc${k + 1}`, n: str(s.n, 60) || o.n || `Scene ${k + 1}`, place, ...(PL0 && PL0.variants[v] ? { variant: v } : {}), ...(Object.keys(seats).length ? { seats } : {}),
        ...(PL0 && s.state && PL0.states[s.state] ? { state: s.state } : {}), here: arr(s.here).filter((p) => ids.has(slug(p))).map(slug), ...(Object.keys(moods).length ? { moods } : {}),
        objectives: arr(s.objectives).filter((x) => x && C.OBJECTIVES[x.k] && x.info).map((x) => ({ k: x.k, info: slug(x.info), ...(x.loop && ['source', 'secret', 'issue'].includes(x.loop) ? { loop: x.loop } : {}) })),
        ...(Object.keys(goals).length ? { goals } : {}), blocks };
    });
  }
  // everything together: what the editor and the player read
  function story(rec) { return { world: rec.seed, scenes: rec.scenes || [] }; }

  // ===================================================================== 4. THE POSES and the backgrounds (the image prompts)
  // The minivid's poses: '' = base (listening), talk = talking, and one per face (MINIVID.POSE).
  const POSES = { '': 'neutral, standing, listening', talk: 'talking, mouth open, one hand slightly raised', cold: 'cold and closed: arms crossed, flat stare', smirk: 'a small one-sided smile, confident',
    think: 'doubtful: eyes narrowed, a hand near the chin', down: 'ashamed: eyes down, shoulders in', scared: 'afraid: a step back, eyes wide', angry: 'angry: jaw tight, leaning forward' };
  const POSE_N = { '': 'base (listening)', talk: 'talking', cold: 'cold', smirk: 'half smile', think: 'doubting', down: 'embarrassed / sad', scared: 'afraid', angry: 'angry' };
  // 08/12 (his: « now in pose sheets generation dans Le pilote, tu demande les expressions précises comme ça »): a beat can carry
  // two emotions, its face and the feeling UNDER it (core.js, the silent block). That is its own cell, keyed « face+under »
  // (« smile+embarrassed »), asked precisely: the main face, then what shows under it. His reference (Faces & poses, McCloud
  // p. 85) names some mixes; joy = smile, sadness = sad, fear = afraid, anger = angry.
  const FACE_POSE = { cold: 'cold', smile: 'smirk', doubt: 'think', suspicious: 'think', embarrassed: 'down', sad: 'down', afraid: 'scared', angry: 'angry' };
  const UNDER = { embarrassed: 'embarrassment under it: cheeks a little flushed, the eyes slipping away for a moment', sad: 'sadness under it: heavy, wet eyes the face doesn’t hide',
    afraid: 'fear under it: shoulders slightly up, hands tense', angry: 'anger under it: the jaw set, one fist closed', cold: 'coldness under it: the eyes don’t warm up',
    doubt: 'doubt under it: one eyebrow slightly raised', suspicious: 'suspicion under it: the eyes checking the other', smile: 'amusement under it: a corner of the mouth twitching' };
  const MIX_NAMES = { 'afraid+angry': 'caged animal', 'angry+smile': 'cruelty', 'angry+sad': 'betrayal', 'afraid+smile': 'desperation', 'afraid+sad': 'devastation', 'sad+smile': 'faint hope' };
  const mixOf = (k) => { const m = /^([a-z]+)\+([a-z]+)$/.exec(k || ''); return m && UNDER[m[2]] ? { face: m[1], under: m[2], name: MIX_NAMES[[m[1], m[2]].sort().join('+')] } : null; };
  const poseText = (k) => { const M = mixOf(k); if (!M) return POSES[k] || k;
    return `${POSES[FACE_POSE[M.face] || ''] || M.face}, with ${UNDER[M.under]}${M.name ? ` (two emotions mixed: « ${M.name} »)` : ''}`; };
  const poseName = (k) => { const M = mixOf(k); return M ? `${M.face} + ${M.under}${M.name ? ` (${M.name})` : ''}` : POSE_N[k] || k; };
  // what the 2 scenes ask for, per person (the most used first), for a sheet of 6
  function posesOf(rec, R) {
    const POSE = (root.MINIVID && root.MINIVID.POSE) || { cold: 'cold', smile: 'smirk', doubt: 'think', suspicious: 'think', embarrassed: 'down', sad: 'down', afraid: 'scared', angry: 'angry' };
    const n = {}; for (const p of rec.seed.people) n[p.id] = {};
    for (const sc of (R && R.scenes) || []) for (const s of sc.steps) if (s.ok) for (const j of s.beats) { if (!n[j.w]) continue; const k = j.under && UNDER[j.under] ? `${j.face || 'neutral'}+${j.under}` : POSE[j.face] || (j.t ? 'talk' : ''); n[j.w][k] = (n[j.w][k] || 0) + 1; }
    const out = {}; for (const [p, c] of Object.entries(n)) {
      const used = Object.entries(c).filter(([k]) => k && k !== 'talk').sort((a, b) => b[1] - a[1]).map(([k]) => k);
      const L = ['', 'talk', ...used]; for (const k of ['smirk', 'think', 'cold', 'down', 'scared', 'angry']) if (L.length < 6 && !L.includes(k)) L.push(k);
      out[p] = { sheet: L.slice(0, 6), used: Object.keys(c) }; }
    return out;
  }
  // ONE image: the pose sheet. The only image given with it is the art-style reference (Justin's base sheet, green background).
  // His prompt (07/12, « it worked tho »), kept in his order; the contradiction removed (« Image 1 is the reference: it is the
  // character AND the art style » — the reference is the style only; the character is the one written here).
  function promptSheet(p, poses) {
    const cells = poses.map(poseText);
    return `The given image is an art-style reference.

The EXACT character is: ${p.name}${p.age ? `, ${p.age} years old` : ''}, for a 2D story game. ${p.look || ''}

Create a character pose sheet of THIS EXACT character, full body. From the reference, copy the art style only: line, shading, colors, proportions, level of detail. Not the person in it: the character is the one described here. Nothing added, nothing removed.

WHO THEY ARE: ${p.name}. ${p.look || ''} ${p.wants ? `They want: ${p.wants}.` : ''}

Format: portrait image, 2:3. An invisible grid of 6 equal cells, 3 columns × 2 rows, exactly the same size. NO lines, NO borders, NO frames between them.

Background: one flat, pure chroma-key green (#00FF00) everywhere, the same green in every cell. No gradient, no shadow, no glow. The character wears nothing green.

In every cell: the same character, full body from head to feet, centered, same size, feet at the same height, with a clear margin of green on all sides. No text, no labels, no props.

Angle, the same in all 6 cells: three-quarter view, turned slightly toward the right, like the reference. Camera at chest height.

Row 1, left to right:
1. ${cells[0]}
2. ${cells[1]}
3. ${cells[2]}

Row 2, left to right:
4. ${cells[3]}
5. ${cells[4]}
6. ${cells[5]}

The face says what they feel; the mouth is open only where a cell says so. Keep it natural, like the reference.`;
  }
  function promptDecor(id, L, rec) {
    return `A background for a 2D story game: ${L.decor || L.n}. Wide 16:10, eye level, no people, no text. Room in the lower half for characters standing in front. Clean modern illustration, soft light, a mood that fits: ${rec.bible.logline}`;
  }

  // ===================================================================== 5. CLAUDE (in the browser, with his key; streamed)
  // model: one of MODELS (Haiku 5.5 by default). The 5.5 models think by themselves (adaptive): the thinking counts in
  // max_tokens, so it is wide. No temperature, no prefill (refused on Haiku 5.5).
  async function ask(key, model, system, user, max, onText, signal) {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal,
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': VERSION, 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: model || MODEL, max_tokens: max || 32000, stream: true, system, messages: [{ role: 'user', content: user }] }) });
    if (!r.ok) { const d = await r.json().catch(() => ({})); const m = (d.error && d.error.message) || ''; throw new Error(r.status === 401 ? `key refused (401)${m ? ': ' + m : ''}` : m || `error ${r.status}`); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = '', usage = {};
    for (;;) { const { value, done } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true });
      let k; while ((k = buf.indexOf('\n\n')) >= 0) { const ev = buf.slice(0, k); buf = buf.slice(k + 2);
        const line = ev.split('\n').find((l) => l.startsWith('data:')); if (!line) continue; let d; try { d = JSON.parse(line.slice(5)); } catch (e) { continue; }
        if (d.type === 'content_block_delta' && d.delta && d.delta.type === 'text_delta') { text += d.delta.text; if (onText) onText(text); }
        else if (d.type === 'message_delta') { stop = (d.delta && d.delta.stop_reason) || stop; usage = { ...usage, ...(d.usage || {}) }; }
        else if (d.type === 'message_start' && d.message) usage = { ...usage, ...(d.message.usage || {}) };
        else if (d.type === 'error') throw new Error((d.error && d.error.message) || 'error during the answer'); } }
    if (stop === 'refusal') throw new Error('Claude declined this idea');
    if (stop === 'max_tokens') throw new Error('the answer was cut (too long)');
    return { text, usage };
  }

  // ===================================================================== 6. THE IMAGES (IndexedDB, in this browser only)
  // the base stays 'smt-pilote': the images already put there are kept (keys: run id | person | pose)
  const IMG = (() => {
    let dbp = null; const db = () => dbp || (dbp = new Promise((ok, ko) => { const r = indexedDB.open('smt-pilote', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); }));
    const tx = async (mode, f) => { const d = await db(); return new Promise((ok, ko) => { const t = d.transaction('img', mode), s = t.objectStore('img'), r = f(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }); };
    return { put: (k, v) => tx('readwrite', (s) => s.put(v, k)), del: (k) => tx('readwrite', (s) => s.delete(k)),
      all: async (pre) => { const d = await db(); return new Promise((ok, ko) => { const out = {}, t = d.transaction('img', 'readonly'), c = t.objectStore('img').openCursor();
        c.onsuccess = () => { const cur = c.result; if (!cur) return; if (String(cur.key).startsWith(pre)) out[String(cur.key).slice(pre.length)] = cur.value; cur.continue(); }; t.oncomplete = () => ok(out); t.onerror = () => ko(t.error); }); } };
  })();
  // an image → (green removed, cropped, shrunk) as a dataURL
  function loadImg(file) { return new Promise((ok, ko) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { ok(im); URL.revokeObjectURL(u); }; im.onerror = () => ko(new Error('unreadable image')); im.src = u; }); }
  function green(d, i) { const r = d[i], g = d[i + 1], b = d[i + 2]; return g > 140 && g - Math.max(r, b) > 70; }   // the sheet's green (#00FF00), not a dark green piece of clothing
  function cut(im, sx, sy, sw, sh, maxH, key, meta) {
    const c = document.createElement('canvas'); c.width = sw; c.height = sh; const x = c.getContext('2d'); x.drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
    const D = x.getImageData(0, 0, sw, sh), d = D.data; let x0 = sw, y0 = sh, x1 = -1, y1 = -1;
    const k0 = key == null ? green(d, 0) && green(d, (sw - 1) * 4) : key;
    for (let y = 0; y < sh; y++) for (let k = 0; k < sw; k++) { const i = (y * sw + k) * 4;
      if (k0 && green(d, i)) { d[i + 3] = 0; continue; }
      if (k0) { const r = d[i], g = d[i + 1], b = d[i + 2]; if (g > r && g > b) d[i + 1] = Math.max(r, b); }   // the green spill on the edges
      if (d[i + 3] > 20) { if (k < x0) x0 = k; if (k > x1) x1 = k; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    x.putImageData(D, 0, 0); if (x1 < 0) return null;
    const w = x1 - x0 + 1, h = y1 - y0 + 1; if (meta) Object.assign(meta, { x0, y0, w, h });
    const s = Math.min(1, (maxH || 720) / h), o = document.createElement('canvas'); o.width = Math.round(w * s); o.height = Math.round(h * s);
    o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, o.width, o.height); return o.toDataURL('image/png');
  }
  async function cutSheet(file) { const im = await loadImg(file), w = Math.floor(im.naturalWidth / 3), h = Math.floor(im.naturalHeight / 2), out = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) out.push(cut(im, c * w, r * h, w, h, 720)); return out; }
  // a finished place's sheet (places.js: S.cellK = a cell's height in the person's full heights; the body is cut by the cell's
  // bottom edge, on the place's belt line) → { pose: { url, hk, wk, axf, belt, rk } } for the minivid
  async function cutPlaceSheet(file, S) {
    const im = await loadImg(file), w = Math.floor(im.naturalWidth / 3), h = Math.floor(im.naturalHeight / 2), out = {};
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
      const q = S.poses[r * 3 + c], m = {}, url = q && cut(im, c * w, r * h, w, h, 720, null, m); if (!url) continue;
      const K = S.cellK / h;
      out[q] = { url, hk: m.h * K, wk: m.w * K, axf: 0.5, belt: S.belt, rk: (h - m.y0) * K };
    }
    return out;
  }
  async function onePose(file) { const im = await loadImg(file); return cut(im, 0, 0, im.naturalWidth, im.naturalHeight, 720); }
  async function oneDecor(file) { const im = await loadImg(file), s = Math.min(1, 1600 / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.86); }

  // the game's faces (chars/, window.SPRITES): a minivid pose → the closest pose of that character
  const NEAR = { '': ['listen', 'stand', 'idle'], talk: ['talk', 'explaining', 'drunk_talk'], cold: ['cold', 'holding', 'listen'], smirk: ['smirk', 'smile', 'flirty', 'drunk_smile'],
    think: ['thinking', 'think', 'worried'], down: ['down', 'sad', 'worried', 'awkward', 'drunk_sad'], scared: ['surprised', 'scared', 'worried', 'nervous'], angry: ['angry', 'cu_anger'] };
  function spritePose(S, name, pose) { const P = (S && S[name] && S[name].poses) || {}; return (NEAR[pose] || [pose]).find((k) => P[k]) || null; }

  const api = { MODELS, MODEL, VERSION, STYLE_REF, SYS1, SYS2, FACES, POSES, POSE_N, mixOf, poseText, poseName, catalog, prompt1, prompt2, blocksRef, readJSON, normalize, scenesOf, story, posesOf, promptSheet, promptDecor,
    ask, IMG, cutSheet, cutPlaceSheet, onePose, oneDecor, spritePose, slug, clone };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE = api;
})(typeof window !== 'undefined' ? window : globalThis);

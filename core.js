// ---- 🧩 THE CORE (07/12). The English version of noyau.js (v2, 06/12), asked by Justin on 07/12: « Jaimerai un major switch en
// anglais honnetement. La plupart des choses en anglais. » Same logic, English ids and lines, plus what he asked the same day:
// the people's goals in the scene, the beat-by-beat tracking (what each one does / really wants / feels), the teasing reason
// (« Engineer hands do wonders eh? »), and a source that raises a new question (« Votre sœur me l'a dit »).
//
// Three things, nothing else:
//   1. THE STATE: who is here, what each one knows, what each one knows the other knows, the question waiting, what the audience
//      knows, the loops (the questions the audience keeps), each one's mood, and what each one feels inside (the inner notes).
//   2. THE BLOCKS: generic actions with typed slots. Each has CONDITIONS (when it is possible, with the reason if not) and changes
//      the state. A condition is a reusable object: the 🌉 bridge is carried by any block that passes an info without saying it.
//   3. THE AUDIENCE RULES: read on what just changed in the state. They open, relaunch and close the loops. A technique writes no
//      effect: its effects are what the rules produce when its blocks land.
// A technique = a pattern on the chain (its blocks, in order, with roles P, Q, X) + the conditions that give the pattern a meaning.
// The techniques live in bank.js (the clean bank). A technique can add blocks, conditions and rules here: the bank says which.
//
// THE CATALOG (places, activities and their moves, jobs and their reputations, traits, lines) is a default: a world can bring
// its own (seed.places, seed.activities, seed.roles, seed.traits, seed.lines). The conditions stay the same.
//
// by: J = Justin · C = my proposal · C-lu = read in his notes · IA = written by the AI. Nothing is validated unless marked J.
// The same code runs in the browser (window.CORE) and in node.
(function (root) {
  'use strict';
  const BANK = root.TECHBANK || (typeof require !== 'undefined' ? require('./techniques-bank.js') : null);
  // the finished places (places/places.js, 07/12): their actions, states and seats come from there (a page that doesn't load it
  // keeps the old car: one bool, nobody leaves)
  const SET = root.PLACES_SET || (typeof require !== 'undefined' ? (() => { try { return require('./places/places.js'); } catch (e) { return null; } })() : null);
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const up = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '');
  const uniq = (L) => [...new Set(L)];
  const because = (t) => (t ? `, because ${t}` : '');

  // ===================================================================== 0. THE CATALOG (default; a world can add to it)
  // traits: [what you see, its opposite]
  const TRAITS = {
    risk: ['takes risks', 'avoids risk'], caution: ['careful', 'careless'], precision: ['precise', 'sloppy'], patience: ['patient', 'impatient'],
    strength: ['strong', 'weak'], calm: ['calm', 'nervous'], numbers: ['good with numbers', 'bad with numbers'], care: ['caring', 'self-first'],
    discipline: ['disciplined', 'undisciplined'], cunning: ['cunning', 'straightforward'],
  };
  // Reputations, WEIGHTED: 2 = what people say first about this job · 1 = they say it too, less · minus = the opposite. A bridge
  // only holds if the link is strong: the trait is what people say first (2) AND the move shows it clearly (clear 2). Otherwise:
  // « weak link », refused with the reason (Justin, 06/12: « Vous savez vous arrêter » for an accountant).
  const R = (a, noun, pl, at, rep) => ({ by: 'C', a, noun, pl, at, rep });
  const ROLES = {
    pharmacist: R('a pharmacist', 'pharmacist', 'pharmacists', 'behind the counter', { caution: 2, precision: 2, risk: -2, numbers: 1 }),
    accountant: R('an accountant', 'accountant', 'accountants', 'at the office', { numbers: 2, precision: 2, risk: -2, caution: 1 }),
    surgeon: R('a surgeon', 'surgeon', 'surgeons', 'in the OR', { precision: 2, calm: 2, patience: 1 }),
    firefighter: R('a firefighter', 'firefighter', 'firefighters', 'at the firehouse', { risk: 2, strength: 2, calm: 1, discipline: 1 }),
    teacher: R('a teacher', 'teacher', 'teachers', 'in class', { patience: 2, care: 1 }),
    lawyer: R('a lawyer', 'lawyer', 'lawyers', 'in court', { cunning: 2 }),
    nurse: R('a nurse', 'nurse', 'nurses', 'on the ward', { care: 2, calm: 1, patience: 1 }),
    soldier: R('a soldier', 'soldier', 'soldiers', 'in the army', { discipline: 2, strength: 1, risk: 1 }),
    pilot: R('a pilot', 'pilot', 'pilots', 'in the cockpit', { calm: 2, precision: 1, risk: 1 }),
    engineer: R('an engineer', 'engineer', 'engineers', 'in the lab', { numbers: 2, precision: 2 }),
    mechanic: R('a mechanic', 'mechanic', 'mechanics', 'at the garage', { precision: 1, strength: 1 }),
    cop: R('a cop', 'cop', 'cops', 'on the force', { discipline: 2, caution: 1 }),
  };
  // Activities (the pretext) and their moves. A move: what you say about it (say), what you see (see), the trait it shows
  // [trait, sign] or null (none), clear = 2 if it shows it clearly, 1 if it can read otherwise (ambiguous: how).
  const M = (say, see, trait, clear, more) => ({ by: 'C', say, see, trait, clear, ...(more || {}) });
  const ACTS = {
    chess: { by: 'C', n: 'a game of chess', invite: 'A game?', accept: 'Sure.', setup: '{Q} sets up the pieces.', nudge: 'Your move.', plays: '{Q} plays.',
      moves: {
        attack: M('You take risks', '{Q} brings the queen out on move three.', ['risk', 1], 2),
        defend: M('You don’t let anything through', '{Q} guards every piece.', ['caution', 1], 2),
        think: M('You take your time', '{Q} thinks a long time before each move.', ['patience', 1], 1, { ambiguous: 'it can also read as hesitating, or being lost' }),
        fast: M('You play fast', '{Q} plays without thinking.', ['patience', -1], 2),
        wins: { by: 'J', say: 'You play well', see: '{Q} takes a bishop.', trait: null, note: 'Justin, 05/12: « Vous jouez bien, pour un pharmacien » only holds if pharmacists are known to play badly. They are not.' },
      } },
    dice: { by: 'C', n: 'a game of dice', invite: 'Mind if I join?', accept: 'Sit down.', setup: '{Q} shakes the cup.', nudge: 'Your roll.', plays: '{Q} rolls.',
      moves: {
        bet: M('You bet big', '{Q} pushes every coin to the middle.', ['risk', 1], 2),
        count: M('You count fast', '{Q} has the total before the dice stop.', ['numbers', 1], 2),
        stop: M('You know when to stop', '{Q} picks up the winnings and stops.', ['caution', 1], 1, { ambiguous: 'it can also read as being tired, or having won enough for tonight',
          note: 'Justin, 06/12: « Fais attention aux liens faibles : “Vous savez vous arrêter” comme “comptable”. »' }),
        luck: M('You’re lucky', '{Q} rolls a double six.', null, 0),
      } },
    pool: { by: 'C', n: 'a game of pool', invite: 'Rack them up?', accept: 'Sure.', setup: '{Q} racks the balls.', nudge: 'Your shot.', plays: '{Q} shoots.',
      moves: {
        aim: M('You aim well', '{Q} sinks a ball from across the table.', ['precision', 1], 2),
        break: M('You break hard', '{Q} breaks: the balls crack.', ['strength', 1], 2),
        tries: M('You go for the impossible', '{Q} tries a three-cushion shot.', ['risk', 1], 2),
      } },
    cards: { by: 'C', n: 'a game of cards', invite: 'Deal me in?', accept: 'Sit down.', setup: '{Q} deals.', nudge: 'Your bet.', plays: '{Q} plays.',
      moves: {
        allin: M('You go all in without looking', '{Q} pushes everything in without looking at the cards.', ['risk', 1], 2),
        count: M('You count cards', '{Q} knows what’s left in the deck.', ['numbers', 1], 2),
        bluff: M('You bluff well', '{Q} raises with nothing, without blinking.', ['cunning', 1], 2),
        fold: M('You fold fast', '{Q} folds on the first round.', ['caution', 1], 1, { ambiguous: 'it can also read as a bad hand' }),
      } },
    meal: { by: 'C', n: 'a meal at the table', invite: 'Can I sit?', accept: 'Sit, there’s plenty.', setup: '{Q} fills the plates.', nudge: 'Eat, it’s getting cold.', plays: '{Q} eats.',
      moves: {
        serves: M('You serve everyone before yourself', '{Q} fills every plate before their own.', ['care', 1], 2),
        cuts: M('You cut everything into equal pieces', '{Q} cuts the meat into perfect squares.', ['precision', 1], 2),
        wolfs: M('You eat fast', '{Q} clears the plate in three minutes.', ['patience', -1], 1, { ambiguous: 'it can also read as being hungry' }),
        tastes: M('You taste before you salt', '{Q} tastes, thinks, then salts a little.', ['caution', 1], 1, { ambiguous: 'it can also read as loving to cook' }),
        seconds: M('You like it', '{Q} goes back for seconds.', null, 0),
      } },
    fight: { by: 'C', n: 'a fight', setup: '{Q} raises the fists.', nudge: 'Fight.', plays: '{Q} swings.', askHow: 'out of breath, guard still up',
      moves: {
        guard: M('You keep your guard up', '{Q} never drops the hands.', ['discipline', 1], 2),
        liver: M('You know where to hit', '{Q} hits the liver, once, clean.', ['precision', 1], 2),
        charges: M('You charge in', '{Q} charges in, head down.', ['risk', 1], 2),
        takes: M('You can take a hit', '{Q} takes a punch without stepping back.', ['strength', 1], 1, { ambiguous: 'it can also read as being dazed' }),
        breath: M('You breathe slow', '{Q} gets the breath back, calm, between two punches.', ['calm', 1], 2),
      } },
    driving: { by: 'C', n: 'driving', setup: '{Q} drives.', nudge: 'Eyes on the road.', plays: '{Q} drives.', askHow: 'light, eyes on the road',
      moves: {
        light: M('You run the lights', '{Q} goes through a very late orange.', ['risk', 1], 2),
        signal: M('You signal on an empty street', '{Q} signals. There’s nobody.', ['caution', 1], 2),
        park: M('You park in one go', '{Q} parks in a single move.', ['precision', 1], 2),
        speed: M('You drive fast', '{Q} speeds up on the highway.', ['risk', 1], 1, { ambiguous: 'it can also read as being in a hurry' }),
      } },
    repair: { by: 'C', n: 'fixing a machine', setup: '{Q} opens the panel. Wires everywhere.', nudge: 'Pass me the wrench.', plays: '{Q} works.',
      moves: {
        screws: M('You tighten every screw the same', '{Q} tightens each screw, one by one, to the same torque.', ['precision', 1], 2),
        live: M('You touch live wires', '{Q} touches the live wire.', ['risk', 1], 2),
        manual: M('You read the manual first', '{Q} rereads the manual before touching anything.', ['caution', 1], 2),
      } },
    watch: { by: 'C', n: 'the watch, in front of the screens', setup: '{Q} takes the watch. The screens blink.', nudge: 'Watch the screen.', plays: '{Q} watches.',
      moves: {
        spots: M('You saw it before the alarm', '{Q} points at a blip, one second before the alarm.', ['precision', 1], 2),
        still: M('You don’t move', '{Q} stays still, eyes on the screen, for hours.', ['patience', 1], 2),
        steer: M('You steer without looking at the controls', '{Q} corrects the course by hand, without looking.', ['calm', 1], 2),
        salutes: M('You still salute', '{Q} stands and salutes when the officer walks in.', ['discipline', 1], 2),
      } },
    visit: { by: 'C', n: 'the visiting room (glass between them)', setup: '{Q} picks up the phone. The glass between them.', nudge: 'We have ten minutes left.', plays: '{Q} waits.',
      moves: {
        clock: M('You keep looking at the clock', '{Q} looks at the clock, again.', ['patience', -1], 1, { ambiguous: 'it can also read as being afraid it ends' }),
        low: M('You talk low', '{Q} lowers the voice when the guard walks by.', ['caution', 1], 2),
        hand: M('You put your hand on the glass', '{Q} puts a hand on the glass.', null, 0),
      } },
    ride: { by: 'C', n: 'a car ride (passenger)', askHow: 'light, eyes on the road', setup: '{Q} drives. It’s night.', nudge: 'Eyes on the road.', plays: '{Q} drives.', moves: {} },
    ...(SET ? SET.ACTIVITIES : {}),
    counter: { by: 'C', n: 'serving at the counter', setup: '{Q} stacks boxes behind the counter.', nudge: 'Will that be all?', plays: '{Q} serves.', moves: {} },
    wait: { by: 'C', n: 'waiting', setup: '{Q} waits, hands in pockets.', nudge: 'They’re late.', plays: '{Q} waits.', moves: {} },
  };
  // Places: the activities they provide, and what they allow (leaving, touching). bg = an image of the repo; grad = a drawn
  // background when there is no image.
  const PLACES = {
    park: { by: 'C', n: 'The park', bg: 'terrasse.jpg', bgp: '30% 60%', acts: ['chess'], canLeave: true },
    tavern: { by: 'C', n: 'The tavern', bg: 'taverne_bar.webp', acts: ['dice', 'pool', 'cards'], canLeave: true },
    // 07/12: « The car, at night » → the car (its name never says the state); « nobody leaves » is its state « moving » (places/places.js)
    car: SET ? { ...SET.forCore('car'), bg: 'voiture_ville.webp' } : { by: 'C', n: 'The car', bg: 'voiture_ville.webp', acts: ['ride', 'driving'], canLeave: false, noLeave: 'the car is moving: nobody leaves (it would have to stop first)' },
    ...(SET ? { bar: { ...SET.forCore('bar'), bg: 'taverne_bar.webp' } } : {}),
    pharmacy: { by: 'C', n: 'The pharmacy', bg: 'galerie.webp', bgf: 'brightness(.55) hue-rotate(140deg)', acts: ['counter'], canLeave: true },
    street: { by: 'C', n: 'The street, outside the pharmacy', bg: 'lobby_wide.webp', bgf: 'brightness(.45) saturate(.6)', acts: ['wait'], canLeave: true },
    table: { by: 'C', n: 'The table, at home', bg: 'salon.jpg', acts: ['meal'], canLeave: true },
    roof: { by: 'C', n: 'The roof, at night', bg: 'roof_lights.webp', acts: ['fight'], canLeave: true },
    station: { by: 'C', n: 'The station bridge', grad: 'radial-gradient(120% 90% at 50% 30%,#26477a,#0a1022 70%)', acts: ['watch', 'repair'], canLeave: true },
    prison: { by: 'C', n: 'The prison visiting room', grad: 'linear-gradient(#59625f,#23292a)', acts: ['visit'], canLeave: true, touch: false, noTouch: 'glass between them: no touching' },
  };
  // vague lines (the trigger of the echo): what they touch (C)
  const LINES = {
    longtime: { by: 'C', t: 'Haven’t been here in a long time.', touches: ['time', 'place'] },
    week: { by: 'C', t: 'I can’t this week.', touches: ['time'] },
    town: { by: 'C', t: 'I knew a town like this, once.', touches: ['place'] },
    taught: { by: 'C', t: 'Someone taught me this game, a long time ago.', touches: ['person', 'time'] },
    nobody: { by: 'C', t: 'Outside, I’ve got nobody left.', touches: ['person'] },
    nice: { by: 'C', t: 'Nice weather today.', touches: [] },
  };
  const DODGES = {
    auto: { by: 'C', n: 'by their reason', t: 'their reason to let it slip decides (deep down wants it known → starts, stops · arrogance or teasing → turns it around · otherwise back to the activity)' },
    back: { by: 'C-lu', n: 'back to the activity', t: '« Your move. »' },
    turn: { by: 'C', n: 'turns the question around', t: '« What about you? »' },
    cut: { by: 'C', n: 'starts, stops', t: '« It’s… » · silence · « Forget it. »' },
  };
  // Faces (what the minivid shows) and emotions: each one's mood, at the start of the scene or when it changes (🌡️ feels). It
  // changes how everything they do is played: silence length (sil ×), face, voice. Not an effect: what you see.
  const FACES = ['neutral', 'cold', 'smile', 'doubt', 'suspicious', 'embarrassed', 'sad', 'afraid', 'angry'];
  const EMOTIONS = {
    relaxed: { by: 'C', face: 'neutral', sil: 1, shows: 'breathes out; the shoulders drop' },
    anxious: { by: 'C', face: 'embarrassed', sil: 1, shows: 'rubs the hands', note: '« Uh… » before what they say (in the blocks)' },
    cold: { by: 'C', face: 'cold', sil: 1, shows: 'the face closes' },
    angry: { by: 'C', face: 'angry', sil: 0.6, voice: 'sharp', shows: 'the jaw tightens' },
    sad: { by: 'C', face: 'sad', sil: 1.4, voice: 'low', shows: 'eyes shine; looks away', look: 'away' },
    elated: { by: 'C', face: 'smile', sil: 0.7, voice: 'fast, laughing', shows: 'laughs' },
    exhausted: { by: 'C', face: 'neutral', sil: 1.5, voice: 'slowly', shows: 'rubs the eyes' },
    scared: { by: 'C', face: 'afraid', sil: 1.2, voice: 'in a shaky voice', shows: 'steps back', look: 'away' },
  };
  // Tones: an optional slot on the blocks that talk. It changes the manner (how, face, look); « low » also changes what the others
  // hear (R9).
  const TONES = {
    shy: { by: 'C-lu', n: 'shyly', from: 'v3: « Shyly »', manner: 'nervous', gaze: 'away', face: 'embarrassed', look: 'away' },
    dry: { by: 'C', n: 'dryly', manner: 'dismissive', face: 'cold' },
    mocking: { by: 'C', n: 'mocking', manner: 'playful', face: 'smile' },
    soft: { by: 'C', n: 'softly', volume: 'soft', face: 'neutral' },
    threat: { by: 'C', n: 'as a threat', manner: 'threatening', gaze: 'holds', face: 'cold' },
    passing: { by: 'C', n: 'in passing', manner: 'dismissive', gaze: 'down', look: 'away' },
    low: { by: 'C', n: 'in a low voice', volume: 'low', effect: 'the others there don’t hear (R9)' },
  };

  // The « goes silent » block's VARIANTS (07/12). Justin: « It’s way more about how the technique would be outputted/variants.
  // You can leave a confident silence, and you can give a "uh.." nervous silence. » The block says WHAT happens (a silence);
  // the variant says HOW it comes out. Every technique that uses « goes silent » gets them (Don’t answer, Someone answers for them).
  // by J = his list (07/12) · C-lu = the AI answer he pasted (07/12). start = a few words before the silence (cut off).
  // 08/12 (his: « we must avoid free text as much as we can, unless it's the final output that we see on screen »): a variant is
  // ENUMS only. manner = the key (one Manner for every block, his yes 08/12: « for now yea »; only silent reads it so far) · gaze
  // (GAZES) · face (FACES) · sil (ms) · starts (a few cut-off words before the silence; the words are output: CUTOFF).
  // The sentences that were here (« smiles, waits ») are gone: the on-screen wording comes from GAZES[gaze].out.
  const GAZES = {
    holds: { ic: '👁', n: 'holds', out: 'holds the eyes' },
    away: { ic: '↗', n: 'away', out: 'looks away' },
    down: { ic: '⬇', n: 'down', out: 'looks down' },
  };
  const CUTOFF = 'Uh… I—';   // output: the words of a start that stops (« starts: true »)
  // 08/12 (his: « the free how text still on the other blocks »): a beat says HOW in types, never in a sentence:
  //   manner (SILENCES keys) · gaze (GAZES) + at (a person, or 'activity') · timing · volume · gesture · starts · feel (an emotion)
  // howOf turns them into the words on screen (the only place): the final output, as he allows.
  const TIMING = { cuts: 'cutting in', quick: 'right away' };
  const VOLUME = { soft: 'softly', low: 'in a low voice' };
  const GESTURES = { sits: 'sits down without waiting for an answer', stops: 'stops moving', realizes: 'realizes', door: 'glances at the door' };
  // a manner on a spoken line reads differently than on a silence (the words on screen only)
  const SAID_AS = { confident: 'smiling', nervous: 'shyly', threatening: 'eye to eye, no smile', playful: 'with a grin', dismissive: 'in passing', judgmental: 'flatly', hurt: 'quietly', contemplative: 'slowly' };
  const TYPED = ['manner', 'gaze', 'at', 'timing', 'volume', 'gesture', 'starts'];
  function howOf(j, W, S) {
    const L = [];
    if (j.timing && TIMING[j.timing]) L.push(TIMING[j.timing]);
    if (j.starts && j.t) L.push('starts');
    if (j.gesture && GESTURES[j.gesture]) L.push(GESTURES[j.gesture]);
    if (j.manner && SILENCES[j.manner] && !j.sil) L.push(j.t ? SAID_AS[j.manner] : SILENCES[j.manner].n);
    if (j.at === 'activity') { const A = S && S.act && W.act(S.act.k); L.push(A && A.askHow ? A.askHow : 'looks at the game'); }
    else if (j.at) L.push(`looks at ${W.name(j.at)}`);
    else if (j.gaze && GAZES[j.gaze] && !(j.gaze === 'holds' && j.t)) L.push(GAZES[j.gaze].out);
    if (j.volume && VOLUME[j.volume]) L.push(VOLUME[j.volume]);
    if (j.feel && EMOTIONS[j.feel] && EMOTIONS[j.feel].voice && j.t) L.push(EMOTIONS[j.feel].voice);
    return L.join(', ');
  }
  const WORDS = { dropsIt: 'It’s fine. Forget I asked.', turn: 'What about you?', cutStart: 'It’s…', cutEnd: 'Forget it.', elsewhere: 'Let’s talk about something else.' };   // the output words (08/12: free text only where it is the final output)
  const SILENCES = {
    confident: { by: 'J', n: 'confident', ic: '😌', gaze: 'holds', face: 'neutral', sil: 2200 },
    nervous: { by: 'J', n: 'nervous', ic: '😬', gaze: 'away', face: 'embarrassed', sil: 1400, starts: true },
    threatening: { by: 'J', n: 'threatening', ic: '😠', gaze: 'holds', face: 'cold', sil: 2600 },
    playful: { by: 'J', n: 'playful', ic: '😏', gaze: 'holds', face: 'smile', sil: 1800 },
    dismissive: { by: 'J', n: 'dismissive', ic: '🙄', gaze: 'away', face: 'neutral', sil: 500 },
    judgmental: { by: 'C-lu', n: 'judgmental', ic: '🤨', gaze: 'holds', face: 'cold', sil: 2000 },
    hurt: { by: 'C-lu', n: 'hurt', ic: '😞', gaze: 'down', face: 'sad', sil: 2000 },
    contemplative: { by: 'C-lu', n: 'contemplative', ic: '🤔', gaze: 'away', face: 'doubt', sil: 2400 },
  };
  // Which one (C, to correct with the ✓ / ✗ examples). Personality = how they usually react to what is in their mind (his model,
  // 07/12), so it comes first: the most specific of their behaviors that matches (with the one asking > a feeling > their reason
  // to hide > always). Without one, the mind decides: a strong feeling first, then the reason to hide.
  // A behavior (08/12, his: « personality is list of behaviors + their trigger/conditions »), types only, no sentence:
  //   { manner: 'nervous', when?: { with?: person, feels?: emotion, hides?: motive }, only?: block (none = every block), source?: event }
  // The answer is typed too (from): { by: 'hand' | 'personality' | 'feeling' | 'reason' | 'none', when?, feels?, motive? };
  // whyOf(W, from) writes it for the screen.
  const SILENCE_BY_FEELING = { anxious: 'nervous', scared: 'nervous', sad: 'hurt', angry: 'threatening', elated: 'playful' };   // C
  function silenceOf(W, S, who, forced) {
    if (forced && SILENCES[forced]) return { k: forced, from: { by: 'hand' } };
    const q = S.question && S.question.to === who ? S.question : null, mood = S.mood && S.mood[who];
    const mh = q && q.betrays.map((t) => W.motive(who, 'hide', t)).find(Boolean);
    const fits = (b) => SILENCES[b.manner] && (!b.only || b.only === 'silent') && (!b.when || ((!b.when.with || (q ? q.from === b.when.with : S.present.includes(b.when.with)))
      && (!b.when.feels || b.when.feels === mood) && (!b.when.hides || (mh && mh.m === b.when.hides))));
    const rank = (b) => (b.when ? (b.when.with ? 4 : 0) + (b.when.feels ? 2 : 0) + (b.when.hides ? 1 : 0) : 0);
    const B = (W.person(who).behaviors || []).filter(fits).sort((a, b) => rank(b) - rank(a))[0];
    if (B) return { k: B.manner, from: { by: 'personality', when: B.when || null } };
    if (SILENCE_BY_FEELING[mood]) return { k: SILENCE_BY_FEELING[mood], from: { by: 'feeling', feels: mood } };
    if (mh) return { k: null, from: { by: 'reason', motive: mh.m }, play: MOTIVES[mh.m].play };
    return { k: null, from: { by: 'none' } };
  }
  function whyOf(W, f) {
    if (!f) return '';
    if (f.by === 'hand') return 'set by hand';
    if (f.by === 'personality') { const w = f.when || {}, c = [w.with && `with ${W.name(w.with)}`, w.feels && `when ${w.feels}`, w.hides && `when hiding out of ${MOTIVES[w.hides] ? MOTIVES[w.hides].n : w.hides}`].filter(Boolean);
      return `their personality${c.length ? ` (${c.join(', ')})` : ' (always)'}`; }
    if (f.by === 'feeling') return `they feel ${f.feels}`;
    if (f.by === 'reason') return MOTIVES[f.motive] ? MOTIVES[f.motive].n : f.motive;
    return 'nothing says how';
  }
  // ===== 08/12 · TRAITS and THE WOULD GATE (his ✓: « Trait: Be kind 78% vs Be direct 22% » · a Value = what it protects, what
  // it sacrifices · the editor refuses a block the person wouldn't do · torn = nervous + a hesitation, to test).
  // A person: traits: [{ a: 'kind', b: 'direct', w: 78 }] (w = % of a). Only 2 stakes and 2 values so far, on purpose:
  // TRAITS-EXAMPLES.md checks his 88 conflicts and proposes 12 stakes × whose.
  const STAKES = { myGoal: { by: 'C', n: 'their own goal' }, theirFeelings: { by: 'C', n: 'the other’s feelings' } };
  const VALUES = {
    kind: { by: 'J', n: 'kind', protects: 'theirFeelings', sacrifices: 'myGoal', from: '« Be kind even if it means losing progress on personal goal »' },
    direct: { by: 'J', n: 'direct', protects: 'myGoal', sacrifices: 'theirFeelings', from: '« Be direct to move forward on personal goal even tho it means hurting people »' },
  };
  const SURE = 65, TORN = 35;   // C: ≥ 65 the pole decides · 35–64 torn · < 35 they wouldn't
  // What a block costs, when (C): pressing a question they already sense is hidden = their goal over the other's feelings.
  const LEAK_AT = ['doubt', 'test', 'arrogance', 'tease'];   // the reasons to let it slip that aim at the other (a slip or a need don't)
  const COSTS = {
    letsSlip: (S, W, x) => { const m = W.motive(x.who, 'leak'); return m && LEAK_AT.includes(m.m) ? { protects: 'myGoal', sacrifices: 'theirFeelings', on: x.to, why: `letting ${W.name(x.to)} see they know, to get under their skin` } : null; },
    answersFor: (S, W, x) => ({ protects: 'myGoal', sacrifices: 'theirFeelings', on: x.instead, why: `saying what ${W.name(x.instead)} keeps quiet, in front of them` }),
    dropsIt: (S, W, x) => ({ protects: 'theirFeelings', sacrifices: 'myGoal', on: x.to, why: `letting it go, so as not to push ${W.name(x.to)}` }),
    asks: (S, W, x) => (senses(S, x.who, x.to, x.info) ? { protects: 'myGoal', sacrifices: 'theirFeelings', on: x.to, why: `they already sense ${W.name(x.to)} is hiding it, so asking again means pressing them` } : null),
    asksHow: (S, W, x) => (senses(S, x.who, x.to, x.info) ? { protects: 'myGoal', sacrifices: 'theirFeelings', on: x.to, why: `they already sense ${W.name(x.to)} is hiding it, so asking again means pressing them` } : null),
  };
  // the pole of their traits that this cost acts on, and how much of them it is
  const traitsOf = (S, W, who) => (S && S.traits && S.traits[who]) || W.person(who).traits || [];
  function poleOf(S, W, who, c) {
    for (const T of traitsOf(S, W, who)) for (const k of ['a', 'b']) { const V = VALUES[T[k]];
      if (V && V.protects === c.protects && V.sacrifices === c.sacrifices) return { pole: T[k], other: T[k === 'a' ? 'b' : 'a'], w: k === 'a' ? T.w : 100 - T.w }; }
    return null;
  }
  function wouldOf(S, W, b, x) {
    const c = COSTS[b] && COSTS[b](S, W, x); if (!c) return null;
    const P = poleOf(S, W, x.who, c); if (!P) return null;
    return { ...P, cost: c, k: P.w >= SURE ? 'yes' : P.w >= TORN ? 'torn' : 'no' };
  }
  // The dodge, by trait (08/12, C): turning the question around puts the other on the spot (my goal over their feelings) →
  // direct · torn → starts, stops · kind → back to the activity. Without a trait: their reason to let it slip, as before.
  const TURN_COST = { protects: 'myGoal', sacrifices: 'theirFeelings' };
  function dodgeOf(W, x, S) {
    if (x.dodge && x.dodge !== 'auto') return x.dodge;
    const P = S && poleOf(S, W, x.who, TURN_COST); if (P) return P.w >= SURE ? 'turn' : P.w >= TORN ? 'cut' : 'back';
    const ml = W.motive(x.who, 'leak'); return (ml && MOTIVES[ml.m].exit) || 'back';
  }
  // ===== 08/12 · SHIFTS: a trait moves (his: « multiple small events that shift progressively or/and 1 big event that shifts
  // majorly (trauma) » · « also keep list of events that shifted this » · « Don't make every event simply move a slider »).
  // 4 kinds (TRAITS-EXAMPLES.md § 1.3); 3 built, typed, computed from the choices made on a pole (S.choices):
  //   receive  · someone acts on a pole that protects THEM → they move toward it (minor)
  //   cost     · they acted on pole A for someone, and that someone now hurts them → toward the other pole (a block: minor ·
  //              a betrayal: major = to the far end, his 08/12)
  //   witness  · they see someone act on pole B and get what they wanted (at the end of the scene) → toward B (minor)
  //   disprove · a conviction under the trait falls (12/12: CONVICTIONS, shake) → toward the other pole
  const MINOR = 5, FAR = 10;
  const SHIFT_N = { receive: 'receives', cost: 'it cost them', witness: 'sees it work', disprove: 'a conviction fell' };
  function moveTrait(S, W, who, pole, kind, size, src, eff) {
    const L = S.traits && S.traits[who]; if (!L) return;
    const T = L.find((t) => t.a === pole || t.b === pole); if (!T) return;
    const w0 = T.w, toA = pole === T.a, w1 = size === 'major' ? (toA ? 100 - FAR : FAR) : Math.max(0, Math.min(100, w0 + (toA ? MINOR : -MINOR)));
    if (w1 === w0) return;
    T.w = w1; const h = { scene: S.scene, at: src.i, kind, size, toward: pole, from: w0, to: w1, by: src.who, block: src.b }; T.history.push(h);
    eff.push({ r: 'Δ', shift: { who, ...h }, t: `${W.name(who)}: ${VALUES[T.a].n} ${w0}% → ${w1}% (${size === 'major' ? 'a major event' : SHIFT_N[kind]}: ${src.t || `${W.name(src.who)} ${src.b === 'betrays' ? 'betrays them' : 'acts ' + VALUES[src.pole || pole].n}`})` });
  }
  // after a block that made a choice on a pole (and after a betrayal)
  function shiftsAfter(S, W, ch, eff) {
    const V = VALUES[ch.pole];
    // receive: the pole protected the one it was done to (their feelings)
    if (V && V.protects === 'theirFeelings' && ch.on) moveTrait(S, W, ch.on, ch.pole, 'receive', 'minor', ch, eff);
    // cost: the one it hurts had acted on a pole FOR the one hurting them (earlier, this scene or before)
    const hurts = ch.b === 'betrays' || (V && V.sacrifices === 'theirFeelings');
    if (hurts && ch.on) { const mine = [...S.choices].reverse().find((c) => c.who === ch.on && c.on === ch.who && VALUES[c.pole] && VALUES[c.pole].protects === 'theirFeelings');
      if (mine) moveTrait(S, W, ch.on, mine.other, 'cost', ch.b === 'betrays' ? 'major' : 'minor', ch, eff); }
  }
  // at the end of the scene: witness (they saw a pole get someone what they wanted)
  function shiftsAtEnd(S, W, goals, eff) {
    for (const ch of S.choices.filter((c) => c.scene === S.scene && c.pole)) {
      const g = goals[ch.who]; if (!g || !GOALS[g.k] || GOALS[g.k].st(S, W, g, ch.who) !== 'done') continue;
      for (const w of S.present.filter((p) => p !== ch.who && p !== ch.on)) moveTrait(S, W, w, ch.pole, 'witness', 'minor', ch, eff);
    }
  }

  // The face of a beat = the variant's face; what they feel shows UNDER it when it differs (his reference, 08/12: two emotions
  // mix into a third face, « emotion-mixes » on Faces & poses). Typed: { face, under }.
  const underOf = (S, who, face) => { const E = EMOTIONS[S.mood && S.mood[who]], f = E && E.face; return f && f !== face && f !== 'neutral' ? f : undefined; };

  // ===================================================================== 0b. INFO KINDS and MOTIVES (were in soustexte.js)
  // The kind says through which bridge an info can come out, the small-talk question that touches it, and what Q says on noticing.
  const KINDS = {
    identity: { by: 'C', n: 'who they are (their job, where they come from)', bridges: ['contrast', 'match'], ask: 'So what do you do?' },
    habit: { by: 'C', n: 'what they do, when, where', bridges: ['echo'], ask: 'You come here often?' },
    link: { by: 'C', n: 'who with (a love, a family, an accomplice)', bridges: ['echo'], ask: 'Seeing anyone these days?' },
    past: { by: 'C', n: 'what they did, before', bridges: ['echo'], ask: 'You from around here?' },
    secret: { by: 'C', n: 'what they hide (the heart of the story)', bridges: [], ask: null },
  };
  // Justin (05/12): « Le personnage a une raison d'avoir honte ou de ne pas dire la vérité à 100 % » (hide) · « une raison de leak
  // cette information aussi (maladresse / arrogance / a besoin de semer le doute à cause de [x]) » (leak).
  // play: how hiding is played (the silence). say: how the leak is said. exit: the dodge it leads to. attach: can make us care.
  // deep: what they really want (the beat-by-beat tracking).
  const MOTIVES = {
    shame: { side: 'hide', by: 'J', n: 'shame', play: { gaze: 'down', face: 'embarrassed', sil: 1800, look: 'away' }, exit: 'back', attach: true },
    protect: { side: 'hide', by: 'C', n: 'protecting someone', play: { gaze: 'away', face: 'sad', sil: 1600, look: 'away' }, exit: 'back', attach: true },
    strategy: { side: 'hide', by: 'C', n: 'strategy (talking would give the plan away)', play: { gaze: 'holds', face: 'cold', sil: 2000 }, exit: 'back', attach: false },
    fear: { side: 'hide', by: 'C', n: 'fear (of what the other would do)', play: { gaze: 'away', gesture: 'door', face: 'afraid', sil: 1500, look: 'away' }, exit: 'back', attach: false },
    slip: { side: 'leak', by: 'J', n: 'a slip (clumsiness)', say: { timing: 'quick', face: 'neutral' }, after: { sil: 600, gesture: 'realizes', gaze: 'away', face: 'afraid', look: 'away' }, deep: 'nothing: it just slips out' },
    arrogance: { side: 'leak', by: 'J', n: 'arrogance', say: { manner: 'confident', face: 'smile' }, exit: 'turn', deep: 'to show they know more' },
    doubt: { side: 'leak', by: 'J', n: 'sowing doubt', say: { manner: 'playful', gaze: 'down', face: 'neutral', look: 'away' }, deep: 'to make the other feel watched' },
    test: { side: 'leak', by: 'C', n: 'testing (to see if they react)', say: { gaze: 'holds', face: 'neutral' }, deep: 'to see the other’s reaction' },
    need: { side: 'leak', by: 'C', n: 'deep down, wants it known', say: { starts: true, face: 'embarrassed' }, exit: 'cut', deep: 'deep down, for it to come out' },
    tease: { side: 'leak', by: 'C-lu', from: 'Justin, 07/12: « pt une blague/tease du genre "Ingenior hands do wonders eh?" »', n: 'teasing', say: { manner: 'playful', face: 'smile' }, exit: 'turn', deep: 'to play, and see the reaction' },
  };
  // The forms of the bridge line: the same info, said according to the speaker's reason to let it slip. d = what we just saw
  // (« You count fast »), R = the job.
  const FORMS = {
    contrast: {
      doubt: { by: 'C', f: (d, R) => `${d} for ${R.a}.` },
      arrogance: { by: 'C', f: (d, R) => `${d}. They don’t teach you that ${R.at}.` },
      slip: { by: 'C', f: (d, R) => `${d}. Not very ${R.noun} of you.` },
      test: { by: 'C', f: (d, R) => `${d}. You sure you’re ${R.a}?` },
      need: { by: 'C', f: (d, R) => `${d}. You’re not like other ${R.pl}.` },
      tease: { by: 'C', f: (d, R) => `${d}? Who knew ${R.pl} had it in them.` },
    },
    match: {
      doubt: { by: 'C', f: (d, R) => `${d}. Like ${R.at}?` },
      arrogance: { by: 'C-lu', from: 'Justin, 06/12: « I see your good at math. perks to be an accountant I presume. »', f: (d, R) => `${d}. Perks of being ${R.a}, I presume.` },
      slip: { by: 'C', f: (d, R) => `${d}. Typical ${R.noun}.` },
      test: { by: 'C', f: (d, R) => `${d}. You can tell you’re ${R.a}.` },
      need: { by: 'C', f: (d, R) => `${d}. I bet you’re good ${R.at}.` },
      tease: { by: 'C-lu', from: 'Justin, 07/12: « Ingenior hands do wonders eh? »', f: (d, R) => `${up(R.noun)} hands do wonders, eh?` },
    },
  };
  const BRIDGE_N = { contrast: 'against the reputation', match: 'like the reputation', echo: 'finishes Q’s sentence' };

  // ===================================================================== 1. TYPES (the shape of the slots)
  const TYPES = {
    person: { ic: '👤', n: 'a person' },
    witness: { ic: '👁️', n: 'who sees: a person, or 🎥 the audience only', any: ['person', 'public'] },
    info: { ic: 'ℹ️', n: 'an info of the world' },
    event: { ic: '📅', n: 'an event' },
    fact: { ic: '🖼️', n: 'an info or an event', any: ['info', 'event'] },
    activity: { ic: '♟️', n: 'an activity of the place' },
    move: { ic: '🎲', n: 'a move, in the activity' },
    line: { ic: '💬', n: 'a vague line (what it touches: a time, a place, a person)' },
    dodge: { ic: '↩️', n: 'a way to dodge' },
    tone: { ic: '🎭', n: 'a tone (optional)' },
    emotion: { ic: '🌡️', n: 'an emotion' },
    evact: { ic: '👊', n: 'an act done to someone (hits, shoves, threatens, saves)' },
    manner: { ic: '🙂', n: 'a manner: how it comes out (optional; else their personality, then their feeling)' },
    action: { ic: '🎬', n: 'an action the place offers (pulls over, drinks…)' },
    sound: { ic: '🔊', n: 'something heard here (a horn, a glass breaks)' },
  };
  const accepts = (slotType, valType) => slotType === valType || (TYPES[slotType] && (TYPES[slotType].any || []).includes(valType));

  // ===================================================================== 2. THE WORLD and THE STATE
  // The world (lasting): people { id, name, role?, mood, motives: [{ m, on?, because }], captive?, side?, wants?, deep? },
  // infos { id, about, kind, v, that, q?, next?, touches?, role?, detail?: { time|place|person }, known?: [ids], public?, clear?,
  // ask?, shows? }, events { id, who, did, when?, gives, betrays, witnesses?, trace?, says?, raises?, public? } + the catalog (its
  // own first, then the default). The state: what changes, block after block.
  function world(seed) {
    const s = clone(seed || {});
    const W = { people: s.people || [], infos: s.infos || [], events: s.events || [], lines: s.lines || {}, knowsThat0: s.knowsThat || [], doubts0: s.doubts || [], beliefs0: s.beliefs || [] };
    W.places = { ...PLACES, ...(s.places || {}) }; W.acts = { ...ACTS, ...(s.activities || {}) }; W.roles = { ...ROLES, ...(s.roles || {}) }; W.traits = { ...TRAITS, ...(s.traits || {}) };
    W.person = (id) => W.people.find((p) => p.id === id) || { id, name: id, motives: [] };
    W.name = (id) => (id === 'public' ? 'the audience' : W.person(id).name || id);
    W.info = (id) => W.infos.find((i) => i.id === id);
    W.evt = (id) => W.events.find((e) => e.id === id);
    W.source = (who, info) => W.events.find((e) => e.who === who && (e.gives || []).includes(info));
    W.motive = (who, side, on) => (W.person(who).motives || []).find((m) => MOTIVES[m.m] && MOTIVES[m.m].side === side && (!on || !m.on || m.on === on));
    W.place = (k) => W.places[k] || { n: k || '?', acts: [], canLeave: true };
    W.act = (k) => W.acts[k];
    W.role = (k) => W.roles[k] || { a: `a ${k}`, noun: k, pl: `${k}s`, at: 'at work', rep: {} };
    W.trait = (t) => W.traits[t] || [t, `not ${t}`];
    return W;
  }
  const line = (W, k) => (W.lines && W.lines[k]) || LINES[k] || { t: k, touches: [] };
  // ===================================================================== THE BELIEFS (card 21, 12/12): one table
  // Justin (07/12): « all infos they "know" are actually belief… sure - that nico didnt kill marc · suspects - that lily killed
  // marc » · « just probably going to be links to be done, like databases do ». (12/12): « do beliefs apply to audience too? »
  // A row = Holder × Claim: { h, c, v, sure, src, rule? }.
  //   h: a person, or 'public' (the audience: one more holder, the same rules)
  //   c: fact(info | event) · knows(who, info) « Q knows that P knows X » · hides(who, info) « Q senses P hides X » ·
  //      judge(who, quality) « Theo is dangerous » · conviction(value) « the kind get walked on » (card 11)
  //   v: what they believe (true / false) · sure: 0–100 (sure ≥ 80, suspects ≥ 50, doubts below) · src: where it came from
  //   (an event { ev }, a step { scene, i, b }, 'world', 'about them') · rule: the interpretation that made it.
  // Was four lists (knows, knowsThat, doubts, public): they are only views now (views(), for the pages; read-only). 🗄️
  const SURE_B = 80, SUSPECT_MIN = 50, SUSPECTS = 60;   // C
  const fact = (x) => ({ k: 'fact', info: x });
  const ckey = (c) => `${c.k}|${c.who || ''}|${c.info || c.q || c.value || ''}`;
  const rowOf = (S, h, c) => { const k = ckey(c); return (S.beliefs || []).find((r) => r.h === h && ckey(r.c) === k); };
  const holds = (S, h, c, min) => { const r = rowOf(S, h, c); return !!(r && r.v && r.sure >= (min == null ? SURE_B : min)); };
  // add a row, or change it (what they believed before is kept: « was »). Returns what changed, or null.
  function believe(S, h, c, o) {
    const v = !o || o.v !== false, sure = o && o.sure != null ? o.sure : 100, src = (o && o.src) || null, r = rowOf(S, h, c);
    if (!r) { const row = { h, c: { ...c }, v, sure, src: src && typeof src === 'object' ? { ...src } : src, ...(o && o.rule ? { rule: o.rule } : {}) }; S.beliefs.push(row); return { row, new: true }; }
    if (r.v === v && r.sure >= sure) return null;
    const was = { v: r.v, sure: r.sure, src: r.src }; Object.assign(r, { v, sure, src: src && typeof src === 'object' ? { ...src } : src, was }); if (o && o.rule) r.rule = o.rule;
    return { row: r, was };
  }
  const kn = (S, p, x) => holds(S, p, fact(x));                                    // p knows x (sure, true)
  const pub = (S, x) => kn(S, 'public', x);                                         // the audience knows x
  const kThat = (S, q, p, x) => holds(S, q, { k: 'knows', who: p, info: x });      // q knows that p knows x
  const senses = (S, q, p, x) => holds(S, q, { k: 'hides', who: p, info: x }, SUSPECT_MIN);
  const sensesAny = (S, q, p) => (S.beliefs || []).some((r) => r.h === q && r.c.k === 'hides' && r.c.who === p && r.v && r.sure >= SUSPECT_MIN);
  const facts = (S, h) => (S.beliefs || []).filter((r) => r.h === h && r.c.k === 'fact' && r.v && r.sure >= SURE_B).map((r) => r.c.info);
  // the four old lists, read off the table (for the pages, the tests and the prompts)
  function views(S, W) {
    const knows = {}; if (W) for (const p of W.people) knows[p.id] = [];
    const knowsThat = [], doubts = [], pubL = [], judged = [], loops = [];
    for (const r of S.beliefs || []) {
      if (r.c.k === 'fact' && r.v && r.sure >= SURE_B) { if (r.h === 'public') pubL.push(r.c.info); else (knows[r.h] = knows[r.h] || []).push(r.c.info); }
      else if (r.c.k === 'knows' && r.v && r.sure >= SURE_B) knowsThat.push(`${r.h}|${r.c.who}|${r.c.info}`);
      else if (r.c.k === 'hides' && r.v && r.sure >= SUSPECT_MIN) doubts.push(`${r.h}|${r.c.who}|${r.c.info}`);
      else if (r.c.k === 'judge' || r.c.k === 'conviction') judged.push(clone(r));
      else if (r.c.k === 'wonder') loops.push(clone(r.loop));
    }
    return { knows, knowsThat, doubts, public: pubL, judged, loops };
  }
  // ---- THE INTERPRETATION (12/12): a belief is born from an event, through what the holder SAW.
  // Justin (12/12): « A belief is created after an event (interpretation). X sees [Y punching Z]. X = new belief: Y is dangerous.
  // = influence behavior? » An event of the world can carry a typed act: { act, who, to, cause? } (cause: the event it answers).
  // Each rule reads only what the holder knows (not the truth), their traits and what they already believed. The audience is
  // read by the same rules (h = 'public'): R1–R11 stay the audience's rules on the loops; to merge with these = his call.
  const QUALITIES = {   // C: what a person can be judged to be
    dangerous: { n: 'dangerous', not: 'not dangerous (they had a reason)', opp: 'trustworthy' },
    trustworthy: { n: 'someone you can trust', not: 'not someone you can trust', opp: 'dangerous' },
  };
  const EV_ACTS = { hits: 'hits', pushes: 'shoves', threatens: 'threatens', saves: 'saves' };   // C: the typed acts an event can carry
  const PROVOKES = ['hits', 'pushes', 'threatens'];
  const TRUSTS_MIN = 65;   // C: from here a judgment drives what they do (like the « would » gate)
  const INTERPRET = {
    I1: { by: 'C', reads: 'all', n: 'Violence', t: 'P sees Y hit Z → P believes Y is dangerous (70). Unless P also saw Z start it (the cause): then Y had a reason (60). Kind: less sure. Already trusted Y: less sure.',
      acts: ['hits', 'threatens'], q: 'dangerous', sure: 70, provoked: 60 },
    I3: { by: 'C', reads: 'all', n: 'A conviction shaken', t: 'a judgment against a conviction (« people are good » / P is dangerous) → −30; one for it → +10; below 50 → disproved, and the trait it held moves (CONVICTIONS)', acts: [] },
    I2: { by: 'C', reads: 'all', n: 'Rescue', t: 'P sees Y save Z → P believes Y can be trusted (70). Kind: more sure.', acts: ['saves'], q: 'trustworthy', sure: 70 },
  };
  // ---- CONVICTIONS (12/12, the 5th shift « disprove »): a belief about how people are, that holds a trait up (card 11 → 21).
  // C, to validate. A judgment that contradicts it (≥ TRUSTS_MIN) shakes it (−30); one that confirms it, +10. Falls below 50 →
  // disproved: the trait it held moves toward the other pole (major if they were sure of it, else minor), with its history.
  const CONVICTIONS = {
    peopleAreGood: { by: 'C', n: 'people are good, deep down', holds: 'kind', contra: 'dangerous', pro: 'trustworthy' },
    trustNobody: { by: 'C', n: 'you can’t trust anyone', holds: 'direct', contra: 'trustworthy', pro: 'dangerous' },
  };
  function shake(S, W, h, c, v, E, at, eff) {
    if (h === 'public' || c.k !== 'judge' || !v) return;
    for (const r of (S.beliefs || []).filter((x) => x.h === h && x.c.k === 'conviction' && x.v && CONVICTIONS[x.c.value])) {
      const K = CONVICTIONS[r.c.value], d = K.contra === c.q ? -30 : K.pro === c.q ? 10 : 0; if (!d) continue;
      const s0 = r.sure, s1 = Math.max(0, Math.min(100, s0 + d)); if (s1 === s0) continue;
      r.was = { v: r.v, sure: s0 }; r.sure = s1; r.why = [`${W.name(E.who)} ${E.did}`];
      eff.push({ r: 'I3', interp: true, mv: d < 0 ? 'shaken' : 'confirmed', h, t: `${W.name(h)}’s conviction « ${K.n} » is ${d < 0 ? 'shaken' : 'confirmed'} (${s0} → ${s1}): ${W.name(E.who)} ${E.did}` });
      if (s0 >= SUSPECT_MIN && s1 < SUSPECT_MIN) {
        r.v = false; eff.push({ r: 'I3', interp: true, mv: 'disproved', h, t: `disproved: ${W.name(h)} no longer believes « ${K.n} »` });
        const T = ((S.traits || {})[h] || []).find((t) => t.a === K.holds || t.b === K.holds);
        if (T) moveTrait(S, W, h, T.a === K.holds ? T.b : T.a, 'disprove', s0 >= SURE_B ? 'major' : 'minor', { i: at ? at.i : -1, who: E.who, b: 'acts', t: `« ${K.n} » fell: ${W.name(E.who)} ${E.did}` }, eff);
      }
    }
  }
  const saw = (S, W, h, evId) => kn(S, h, evId) || W.infos.some((I) => I.of === evId && kn(S, h, I.id));   // saw it, or was told it
  // what one act says, alone: unprovoked → R.sure; they saw the other start it → false (R.provoked)
  function readOne(S, W, h, E, R) {
    const C0 = E.cause && W.evt(E.cause);
    if (R.provoked && C0 && PROVOKES.includes(C0.act) && C0.who === E.to && saw(S, W, h, C0.id)) return { v: false, sure: R.provoked, why: `saw ${W.name(C0.who)} start it` };
    return { v: true, sure: R.sure, why: null };
  }
  // all the acts of Y the holder saw (12/12: one row per holder × Y × quality, read on all of them, not the last one): one
  // unprovoked act is enough to believe it, each other one +10; all provoked → they had a reason. Then their traits and what
  // they already believed.
  function readEvents(S, W, h, Es, R) {
    const one = Es.map((E) => readOne(S, W, h, E, R)), yes = one.filter((o) => o.v), why = [];
    let v, sure;
    if (yes.length) { v = true; sure = R.sure + 10 * (yes.length - 1); if (yes.length > 1) why.push(`${yes.length} times`); }
    else { v = false; sure = Math.max(...one.map((o) => o.sure)); why.push(...new Set(one.map((o) => o.why).filter(Boolean))); }
    const Y = Es[0].who, T = h !== 'public' && ((S.traits || {})[h] || []).find((x) => x.a === 'kind');
    if (T && T.w > 50 && v) { const d = Math.round((T.w - 50) / 2) * (R.q === 'trustworthy' ? -1 : 1); sure -= d; why.push(`kind ${T.w}%: ${d > 0 ? 'gives the benefit of the doubt' : 'believes in people'}`); }
    const opp = QUALITIES[R.q].opp && rowOf(S, h, { k: 'judge', who: Y, q: QUALITIES[R.q].opp });
    if (opp && opp.v && v) { const d = Math.round(opp.sure / 2); sure -= d; why.push(`already believed ${W.name(Y)} was ${QUALITIES[opp.c.q].n} (${opp.sure})`); }
    return { v, sure: Math.max(5, Math.min(95, sure)), why };
  }
  const claimText = (W, c, v) => (c.k === 'judge' ? `${W.name(c.who)} is ${v ? QUALITIES[c.q].n : QUALITIES[c.q].not}` : c.k === 'fact' ? thatOf(W, c.info).replace(/^that /, '') : ckey(c));
  // after every block (and at the start): each holder reads each event they know. Then what the judgments make them feel.
  function interpret(S, W, at, eff) {
    const holders = ['public', ...W.people.map((p) => p.id)];
    for (const [rid, R] of Object.entries(INTERPRET)) {
      const by = {}; for (const E of W.events.filter((e) => e.act && R.acts.includes(e.act))) (by[E.who] = by[E.who] || []).push(E);
      for (const [Y, all] of Object.entries(by)) for (const h of holders) {
        if (h === Y) continue;   // nobody judges themself by their own act
        const Es = all.filter((E) => saw(S, W, h, E.id)); if (!Es.length) continue;
        const c = { k: 'judge', who: Y, q: R.q }, r0 = rowOf(S, h, c);
        if (r0 && r0.rule && r0.rule !== rid) continue;
        const o = readEvents(S, W, h, Es, R), E = Es[Es.length - 1];
        if (r0 && r0.v === o.v && r0.sure === o.sure) continue;
        const ch = r0 ? (Object.assign(r0, { was: { v: r0.v, sure: r0.sure }, v: o.v, sure: o.sure, why: o.why, src: { ev: E.id, ...(at ? { scene: at.scene, i: at.i } : {}) }, ...(at ? { changed: { scene: at.scene, i: at.i } } : {}) }), { row: r0, was: r0.was }) : believe(S, h, c, { v: o.v, sure: o.sure, src: { ev: E.id, ...(at ? { scene: at.scene, i: at.i } : {}) }, rule: rid });
        if (!r0) ch.row.why = o.why;
        const who = h === 'public' ? 'the audience' : W.name(h), lvl = o.sure >= SURE_B ? 'is sure' : o.sure >= SUSPECT_MIN ? 'believes' : 'wonders if';
        if (r0 && r0.was.v !== o.v) eff.push({ r: rid, interp: true, mv: 'disproved', h, t: `disproved: ${who} no longer believes ${claimText(W, c, r0.was.v)} (${r0.was.sure} → ${o.sure}${o.why.length ? `: ${o.why.join(', ')}` : ''})` });
        else eff.push({ r: rid, interp: true, mv: r0 ? 'changes' : 'believes', h, t: `${who} ${lvl} ${claimText(W, c, o.v)} (${o.sure}${o.why.length ? `: ${o.why.join(', ')}` : ''})` });
        if (!r0 || r0.was.v !== o.v || o.sure > r0.was.sure) shake(S, W, h, c, o.v && o.sure >= TRUSTS_MIN, E, at, eff);
      }
    }
    if (!S.mood || !S.present) return eff;
    // what a judgment makes them feel: afraid of someone they believe dangerous, when that person is here; calm again when not
    S.feared = S.feared || {};
    for (const h of S.present) {
      const z = S.present.find((y) => y !== h && holds(S, h, { k: 'judge', who: y, q: 'dangerous' }, TRUSTS_MIN));
      if (z && !S.feared[h] && ['relaxed', 'neutral', 'calm'].includes(S.mood[h] || 'relaxed')) { S.feared[h] = { z, was: S.mood[h] || 'relaxed' }; S.mood[h] = 'scared'; eff.push({ r: 'I1', interp: true, mv: 'feels', h, t: `${W.name(h)} is scared of ${W.name(z)} (in ${W.name(h)}’s eyes, ${W.name(z)} is dangerous)` }); feel(S, h, `afraid of ${W.name(z)}`, at ? at.i : 0); }
      else if (!z && S.feared[h]) { const F = S.feared[h]; delete S.feared[h]; if (S.mood[h] === 'scared') { S.mood[h] = F.was; eff.push({ r: 'I1', interp: true, mv: 'feels', h, t: `${W.name(h)} isn’t scared of ${W.name(F.z)} anymore` }); } }
    }
    return eff;
  }
  // the irony of a judgment: the audience and someone there hold opposite beliefs on the same claim
  function beliefIrony(S, W) {
    const out = [];
    for (const r of (S.beliefs || []).filter((x) => x.h === 'public' && x.c.k === 'judge' && x.sure >= SUSPECT_MIN)) for (const p of S.present || []) {
      const m = rowOf(S, p, r.c); if (m && m.sure >= SUSPECT_MIN && m.v !== r.v) out.push(`the audience believes ${claimText(W, r.c, r.v)}; ${W.name(p)} believes ${claimText(W, r.c, m.v)}`);
    }
    return out;
  }
  // The start: every row of the table comes from the world (12/12: was four lists).
  function state0(W) {
    const S = { beliefs: [], hist: [], traits: {}, choices: [] };
    const add = (p, x, src) => { if (p) believe(S, p, fact(x), { src }); };
    for (const i of W.infos) { add(i.about, i.id, 'about them'); (i.known || []).forEach((p) => add(p, i.id, 'world')); }
    for (const e of W.events) [e.who, ...(e.witnesses || [])].filter((p) => W.people.some((x) => x.id === p)).forEach((p) => { add(p, e.id, { ev: e.id }); (e.gives || []).forEach((i) => add(p, i, { ev: e.id })); (e.betrays || []).forEach((i) => add(p, i, { ev: e.id })); });
    for (const i of W.infos.filter((x) => x.public)) add('public', i.id, 'world');
    for (const e of W.events.filter((x) => x.public)) add('public', e.id, { ev: e.id });
    for (const e of W.events.filter((x) => x.public)) for (const i of e.betrays || []) add('public', i, { ev: e.id });
    for (const k of W.knowsThat0) { const [q, p, x] = k.split('|'); believe(S, q, { k: 'knows', who: p, info: x }, { src: 'world' }); }
    for (const k of W.doubts0) { const [q, p, x] = k.split('|'); believe(S, q, { k: 'hides', who: p, info: x }, { sure: SUSPECTS, src: 'world' }); }
    for (const b of W.beliefs0) believe(S, b.h, b.c, { v: b.v !== false, sure: b.sure == null ? 100 : b.sure, src: b.src || 'world' });   // convictions, judgments written in the world
    for (const p of W.people) if ((p.traits || []).length) S.traits[p.id] = p.traits.map((T) => ({ a: T.a, b: T.b, w: T.w, history: [...(T.history || [])] }));
    interpret(S, W, null, []);   // what the past events made each one believe
    return S;
  }
  const PERSIST = ['beliefs', 'hist', 'traits', 'choices'];   // 12/12: the loops are rows of the table now
  const nameOf = (W, x) => (W.info(x) ? W.info(x).v : W.evt(x) ? `${W.name(W.evt(x).who)} ${W.evt(x).did}` : x);
  const thatOf = (W, x) => (W.info(x) ? W.info(x).that || `that ${W.info(x).v}` : nameOf(W, x));
  const sayOf = (C) => C.say;
  // the small-talk question of each kind, and what Q says on noticing (the job comes from the world)
  const questionOf = (W, I) => { const k = KINDS[I.kind]; return I.ask ? I.ask : k && k.ask ? k.ask : `(a question about: ${I.v})`; };
  const noticeOf = (W, I) => (I.kind === 'identity' ? `Did I tell you I was ${W.role(I.role).a}?` : 'How do you know that?');
  // what people say first about a job (the traits weighed 2)
  const firsts = (W, Rl) => Object.entries(Rl.rep || {}).filter(([, v]) => Math.abs(v) >= 2).map(([t, v]) => W.trait(t)[v > 0 ? 0 : 1]).join(', ');

  // ===================================================================== 3. THE BRIDGE (computed, not written)
  // bridgeOf(W, { info, act, move | line, P (who speaks: their form), noAlts }) → { ok, kind, force, line, forms, why, alts, plain, weak }
  function bridgeOf(W, x) {
    const I = W.info(x.info), k = I && KINDS[I.kind];
    if (!I) return { ok: false, why: 'no info' };
    if (!k || !k.bridges.length) return { ok: false, why: `an info of kind « ${k ? k.n : I.kind} » doesn’t come out through a detail` };
    if (I.kind === 'identity') {
      const Rl = W.role(I.role), A = W.act(x.act), C = A && A.moves && A.moves[x.move];
      if (!C) return { ok: false, why: `no move « ${x.move} » in ${A ? A.n : x.act}` };
      const d = sayOf(C), plain = `${d} for ${Rl.a}.`;
      const alts = () => (x.noAlts ? [] : Object.keys(A.moves).filter((m) => m !== x.move).map((m) => ({ m, r: bridgeOf(W, { ...x, move: m, noAlts: true }) })).filter((a) => a.r.ok).map((a) => ({ move: a.m, kind: a.r.kind, line: a.r.line })));
      if (!C.trait) return { ok: false, why: `« ${C.say} » shows no trait: nothing is said about ${Rl.pl} on that. « ${plain} » doesn’t hold.`, alts: alts(), plain };
      const [t, s] = C.trait, clear = C.clear == null ? 2 : C.clear, rp = (Rl.rep || {})[t] || 0, TL = W.trait(t), seen = TL[s > 0 ? 0 : 1];
      if (!rp) return { ok: false, why: `« ${C.say} » = ${seen}; nothing is said about ${Rl.pl} on that: it links to nothing.`, alts: alts(), plain };
      const kind = rp * s < 0 ? 'contrast' : 'match', force = Math.min(Math.abs(rp), clear), said = TL[rp > 0 ? 0 : 1];
      if (force < 2) {
        const pq = [];
        if (clear < 2) pq.push(`« ${C.say} » doesn’t clearly show they’re ${seen}${C.ambiguous ? ` (${C.ambiguous})` : ''}`);
        if (Math.abs(rp) < 2) pq.push(`« ${said} » isn’t what people say first about ${Rl.pl} (first: ${firsts(W, Rl) || 'nothing'})`);
        return { ok: false, weak: true, kind, force, why: `weak link: ${pq.join('; ')}. « ${plain} » makes sense, but doesn’t land`, alts: alts(), plain };
      }
      const ml = x.P && W.motive(x.P, 'leak'), mk = ml && FORMS[kind][ml.m] ? ml.m : 'doubt';
      const forms = Object.entries(FORMS[kind]).map(([m, F]) => ({ m, by: F.by, line: F.f(d, Rl) }));
      return { ok: true, kind, force, trait: t, motive: mk, line: FORMS[kind][mk].f(d, Rl), forms,
        why: `« ${C.say} » = ${seen}; people say first about ${Rl.pl}: ${said} → ${BRIDGE_N[kind]}`, ref: `reputation: ${Rl.noun} · ${t}`,
        note: kind === 'match' ? 'Q can take it as a guess (« you look the type »): less tension than the contrast.' : null };
    }
    const asp = x.line && (x.line.touches || []).find((a) => I.detail && I.detail[a]);
    if (!asp) return { ok: false, why: x.line ? `what Q just said (« ${x.line.t} ») touches nothing P knows (${Object.keys(I.detail || {}).join(', ') || '—'})` : 'Q must first say something vague about themselves' };
    return { ok: true, kind: 'echo', aspect: asp, force: 2, line: I.detail[asp], forms: [{ m: '*', line: I.detail[asp] }], why: `Q just mentioned ${asp === 'time' ? 'a time' : asp === 'place' ? 'a place' : 'a person'} without saying it; P gives the exact detail`, ref: `echo: ${asp}` };
  }

  // ===================================================================== 4. THE CONDITIONS (reusable, each with its reason)
  // test(S, W, args…, ctx) → [ok, reason, extra]. A block lists its own; a technique too (what gives the pattern a meaning).
  const CONDS = {
    here: { by: 'C', t: '{0} is here', test: (S, W, p) => (S.present.includes(p) ? [true] : [false, `${W.name(p)} isn’t here (they must arrive first)`]) },
    notHere: { by: 'C', t: '{0} isn’t here yet', test: (S, W, p) => (!S.present.includes(p) ? [true] : [false, `${W.name(p)} is already here`]) },
    canLeave: { by: 'C', t: '{0} can leave', test: (S, W, p) => {
      if (p && W.person(p).captive) return [false, `${W.name(p)} is held: they can’t leave (the guard decides)`];
      const L = W.place(S.place), st = L.states && S.pstate && L.states[S.pstate];
      if (st && st.exit) return [false, st.exit];
      return L.canLeave !== false ? [true] : [false, L.noLeave || 'nobody leaves from here']; } },
    // 07/12: a state can close the place both ways (a moving car: nobody gets in either)
    canEnter: { by: 'C', t: 'someone can come in', test: (S, W) => { const L = W.place(S.place), st = L.states && S.pstate && L.states[S.pstate]; return st && st.exit ? [false, st.exit] : [true]; } },
    // 07/12: an action of the place (places/places.js): the place offers it, in this state, from this seat, to someone here
    actionOk: { by: 'C', t: '{0} can do {1} here', test: (S, W, p, a, to) => {
      const L = W.place(S.place), A = L.actions && L.actions[a];
      if (!A) return [false, `${L.n} doesn’t offer that${L.actions ? ` (here: ${Object.values(L.actions).map((x) => x.n.replace(' {to}', '')).join(', ')})` : ' (no action here)'}`];
      const there = S.present.includes(p);
      if (A.arrives ? there : !there) return [false, A.arrives ? `${W.name(p)} is already here` : `${W.name(p)} isn’t here`];
      if (A.needs && S.pstate !== A.needs) return [false, `« ${A.n.replace(' {to}', '')} » needs the place ${L.states[A.needs].n} (it is ${L.states[S.pstate] ? L.states[S.pstate].n : '?'})`];
      if (A.seat && (S.seats || {})[A.seat] !== p) return [false, `only ${L.seats[A.seat]} can: ${W.name(p)} isn’t ${L.seats[A.seat]}`];
      if (A.to && (!to || !S.present.includes(to))) return [false, `« ${A.n.replace(' {to}', '')} » needs someone here to do it to`];
      return [true]; } },
    soundHere: { by: 'C', t: '{0} can be heard here', test: (S, W, e) => { const L = W.place(S.place); return L.events && L.events[e] ? [true] : [false, `not something heard in ${L.n}`]; } },
    touch: { by: 'C', t: 'people can touch here', test: (S, W) => { const L = W.place(S.place); return L.touch !== false ? [true] : [false, L.noTouch || 'no touching here']; } },
    actHere: { by: 'C', t: '{0} exists in this place', test: (S, W, k) => { const L = W.place(S.place); return L.acts.includes(k) ? [true] : [false, `no ${W.act(k) ? W.act(k).n : k} here (${L.n}: ${L.acts.map((a) => (W.act(a) || { n: a }).n).join(', ') || 'nothing'})`]; } },
    noAct: { by: 'C', t: 'no activity going on', test: (S, W) => (!S.act ? [true] : [false, `${W.act(S.act.k).n} is already going on`]) },
    inAct: { by: 'C', t: '{0} is in the activity', test: (S, W, p) => (S.act && S.act.with.includes(p) ? [true] : [false, S.act ? `${W.name(p)} isn’t in ${W.act(S.act.k).n}` : 'no activity going on (someone must start it)']) },
    actOpen: { by: 'C', t: 'an activity is going on that one can ask to join', test: (S, W) => (S.act && W.act(S.act.k).invite ? [true] : [false, S.act ? `you don’t ask to join ${W.act(S.act.k).n}` : 'no activity going on']) },
    offerTo: { by: 'C', t: 'someone just asked {0} something', test: (S, W, p) => (S.offer && S.offer.to === p ? [true] : [false, `nobody asked ${W.name(p)} anything`]) },
    moveInAct: { by: 'C', t: '{0} belongs to the current activity', test: (S, W, g) => { const A = S.act && W.act(S.act.k);
      return A && A.moves[g] ? [true] : [false, A ? `this move doesn’t exist in ${A.n}${Object.keys(A.moves).length ? '' : ' (this activity has no moves that show a trait)'}` : 'no activity going on']; } },
    knows: { by: 'C', story: true, t: '{0} knows {1} (an event taught it, or it’s about them)', test: (S, W, p, x) => {
      if (kn(S, p, x)) { const e = W.source(p, x); return [true, e ? `${W.name(p)} ${e.did}` : W.info(x) && W.info(x).about === p ? 'it’s about them' : 'they know it']; }
      return [false, `${W.name(p)} doesn’t know ${thatOf(W, x)}: nothing in the world taught it (➕ write a 📅 event: how they know)`]; } },
    notKnows: { by: 'C', t: '{0} doesn’t know {1} yet (otherwise there is nothing to ask)', test: (S, W, p, x) => (kn(S, p, x) ? [false, `${W.name(p)} already knows ${thatOf(W, x)}: they can’t ask about it`] : [true]) },
    about: { by: 'C', t: '{0} is about {1}', test: (S, W, x, q) => (W.info(x) && W.info(x).about === q ? [true] : [false, `${up(nameOf(W, x))}: it isn’t about ${W.name(q)}`]) },
    notYetKnowsThat: { by: 'C', t: '{0} doesn’t know yet that {1} knows {2}', from: 'replaces history rule h2: it is now a fact of the state',
      test: (S, W, q, p, x) => (!kThat(S, q, p, x) ? [true] : [false, `${W.name(q)} already knows that ${W.name(p)} knows: it doesn’t surprise anymore (it happened before)`]) },
    knowsThat: { by: 'C', story: true, t: '{0} knows that {1} knows {2}', test: (S, W, q, p, x) => (kThat(S, q, p, x) ? [true] : [false, `${W.name(q)} doesn’t know that ${W.name(p)} knows ${thatOf(W, x)}: nothing let it show (you don’t ask « how do you know? » about nothing)`]) },
    notSaid: { by: 'C', t: '{0} hasn’t been said in this scene', test: (S, W, x) => (!S.said.includes(x) ? [true] : [false, 'already said in this scene: it isn’t strange anymore']) },
    canSlip: { by: 'C', t: '{0} can come out through a detail (not a secret)', test: (S, W, x) => { const I = W.info(x), k = I && KINDS[I.kind];
      return k && k.bridges.length ? [true] : [false, `an info of kind « ${k ? k.n : '?'} » doesn’t come out through a detail: it takes an event that betrays it`]; } },
    // THE BRIDGE. Carried by any block that passes an info without saying it. The trigger: what [Q] did or said in the 2 blocks
    // just before. Their job → a move against (or like) their reputation, with a STRONG link; habit, link, past → a vague line
    // they finish (the echo).
    bridge: { by: 'J', t: 'just before, {0} did or said something that links to {1} (the 🌉 bridge)', from: 'Justin, 05/12: « Si les pharmaciens ne sont pas réputés pour bien jouer aux dés (s’ils jouent aux dés) alors ça fait du sens. Sinon, non. » · 06/12: « Fais attention aux liens faibles »',
      test: (S, W, q, x, ctx) => {
        const I = W.info(x); if (!I) return [false, 'no info'];
        if (!KINDS[I.kind] || !KINDS[I.kind].bridges.length) return [true, 'not relevant: the condition « canSlip » already says it'];
        const prev = ctx.steps.filter((s) => s.ok && s.i < ctx.i && s.i >= ctx.i - 2 && s.x.who === q && (s.b === 'plays' || s.b === 'says')).pop();
        if (!prev) return [false, `nothing just before: ${W.name(q)} must first do (🎲 a move) or say (💬 a vague line) something that touches it`];
        const P = ctx.x && ctx.x.who;
        if (I.kind === 'identity') {
          if (prev.b !== 'plays') return [false, `« ${(prev.beats.find((j) => j.t) || {}).t || line(W, prev.x.line).t} » says nothing about their job: it takes a 🎲 move that goes against (or with) what people say about ${W.role(I.role).pl}`];
          const p = bridgeOf(W, { info: x, act: S.act.k, move: prev.x.move, P });
          return p.ok ? [true, p.why, { bridge: p, trigger: prev.i }] : [false, p.why + (p.alts && p.alts.length ? ` → what would work: ${p.alts.map((a) => `« ${a.line} »`).join(' · ')}` : ''), { trigger: prev.i, weak: !!p.weak }];
        }
        if (prev.b !== 'says') return [false, `a move doesn’t touch ${I.kind === 'past' ? 'a past' : I.kind === 'link' ? 'a link' : 'a habit'}: ${W.name(q)} must say a 💬 vague line (a time, a place, a person)`];
        const p = bridgeOf(W, { info: x, line: prev.t ? { ...line(W, prev.x.line), t: prev.t } : line(W, prev.x.line) });
        return p.ok ? [true, p.why, { bridge: p, trigger: prev.i }] : [false, p.why, { trigger: prev.i }];
      } },
    dodgeOk: { by: 'C', t: '{0}: possible here', test: (S, W, m) => (m !== 'back' || (S.act && W.act(S.act.k).nudge) ? [true] : [false, 'no activity to go back to: it needs an activity going on (or another way)']) },
    asked: { by: 'C', t: 'a question is waiting for {0}', test: (S, W, p) => (S.question && S.question.to === p ? [true] : [false, `no question is waiting for ${W.name(p)}`]) },
    knowsAnswer: { by: 'C', t: '{0} knows what {1}’s answer would say', test: (S, W, z, p) => {
      const q = S.question; if (!q || q.to !== p) return [false, `no question is waiting for ${W.name(p)}`];
      const k = (q.how ? q.betrays : [q.on]).filter((t) => kn(S, z, t));
      return k.length ? [true, `${W.name(z)} knows ${thatOf(W, k[0])}`] : [false, `${W.name(z)} doesn’t know what ${W.name(p)} is keeping quiet: they can’t answer for them`]; } },
    showable: { by: 'C', t: '{0} can be shown on screen', test: (S, W, x) => {
      const I = W.info(x), E = W.evt(x);
      if (I) return I.kind !== 'secret' ? [true] : [false, 'a secret can’t be seen: show the 📅 event that betrays it'];
      return E && E.trace ? [true, `the trace: ${E.trace}`] : [false, 'this event leaves no trace to show (a flashback? to decide)']; } },
    // 08/12 (his: « refuse »): the person's traits allow it
    would: { by: 'J', t: '{0} would do it (their traits)', from: 'Justin, 08/12: a block the person wouldn’t do is refused in the editor',
      test: (S, W, p, ctx) => { const v = wouldOf(S, W, ctx.b, ctx.x); if (!v) return [true];
        const V = VALUES[v.pole], O = VALUES[v.other], n = W.name(p);
        if (v.k === 'yes') return [true, `${n} is ${V.n} ${v.w}%. ${up(v.cost.why)}, and they do it`, { choice: { pole: v.pole, other: v.other, w: v.w, on: v.cost.on } }];
        if (v.k === 'torn') return [true, `${n} is torn (${V.n} ${v.w}% · ${O.n} ${100 - v.w}%). ${up(v.cost.why)}: they do it, hesitating`, { torn: { pole: v.pole, other: v.other, w: v.w }, choice: { pole: v.pole, other: v.other, w: v.w, on: v.cost.on, torn: true } }];
        return [false, `${n} is ${O.n} ${100 - v.w}%. ${up(v.cost.why)}: that would cost ${v.cost.sacrifices === 'myGoal' ? 'what they want' : `${W.name(v.cost.on)}’s feelings`}. They wouldn’t.`]; } },
    // 12/12 (C): a judgment drives what they do. Confiding (telling a secret about yourself) needs not believing the other dangerous.
    trusts: { by: 'C', t: '{0} would confide in {1}', from: 'Justin, 12/12: « X = new belief: Y is dangerous. = influence behavior? »',
      test: (S, W, q, p, x) => { const I = W.info(x); if (!I || I.about !== q) return [true, 'not a confidence'];
        const r = rowOf(S, q, { k: 'judge', who: p, q: 'dangerous' });
        return r && r.v && r.sure >= TRUSTS_MIN ? [false, `${W.name(q)} believes ${W.name(p)} is dangerous (${r.sure}${r.src && r.src.ev ? `, from what they saw: ${W.name(W.evt(r.src.ev).who)} ${W.evt(r.src.ev).did}` : ''}): they won’t confide in them`] : [true, r ? `${W.name(q)} ${r.v ? `only wonders if ${W.name(p)} is dangerous (${r.sure})` : `believes ${W.name(p)} had a reason`}` : 'nothing against them']; } },
    // 12/12 (A3, his ✓ on « J a peur → il se tait »): asking back takes nerve. Scared or anxious → they don't dare, unless
    // they are direct (≥ SURE): the trait wins over the feeling. C, to validate.
    dares: { by: 'C', t: '{0} dares to ask', from: 'Justin, 12/12 (the plan, item 2): « J a peur → il se tait au lieu de demander « comment tu sais ? » »',
      test: (S, W, p) => { const m = S.mood && S.mood[p]; if (m !== 'scared') return [true];
        const T = ((S.traits || {})[p] || []).find((t) => t.a === 'kind'), d = T ? 100 - T.w : null;
        return d != null && d >= SURE ? [true, `${W.name(p)} is ${m}, but direct ${d}%: they ask anyway`] : [false, `${W.name(p)} is ${m}: they don’t dare ask${d != null ? ` (direct ${d}%)` : ''}`]; } },
    senses: { by: 'C', t: '{0} senses {1} is hiding something', test: (S, W, q, p) => (sensesAny(S, q, p) ? [true] : [false, `${W.name(q)} doesn’t sense ${W.name(p)} is hiding anything: there is nothing to let go`]) },
    otherMood: { by: 'C', t: '{0} doesn’t already feel {1}', test: (S, W, p, e) => (S.mood[p] !== e ? [true] : [false, `${W.name(p)} is already ${e}`]) },
    // technique conditions (the meaning), not block conditions (the possible)
    motive: { by: 'J', t: '{0} has a reason to {1}', test: (S, W, p, side, x) => { const m = W.motive(p, side, x);
      return m ? [true, `${MOTIVES[m.m].n}${because(m.because)}`] : [false, side === 'hide' ? `${W.name(p)} has no reason to hide it: the silence reads as rudeness, and the loop has nothing behind it (nothing to pay off)` : `${W.name(p)} has no reason to let it show: they’d stay quiet, or lie smoothly`]; } },
    notDoubting: { by: 'C', t: '{0} doesn’t already sense that {1} hides {2}', from: 'replaces history rule h3: it is now a fact of the state',
      test: (S, W, q, p, x) => (!senses(S, q, p, x) ? [true] : [false, `${W.name(q)} already senses that ${W.name(p)} is hiding it: not answering a 2nd time is a confession (→ the confrontation)`]) },
  };
  // the label of a condition, its slots filled ({0}, {1}… = its arguments: roles « [P] », or names)
  const condLabel = (id, args) => CONDS[id].t.replace(/\{(\d)\}/g, (m, k) => (args && args[+k] != null ? args[+k] : '…'));

  // ===================================================================== 5. THE BLOCKS (generic, with typed slots)
  // n: the label ({slot}) · slots: { slot: type } · opt: optional slots · lab: the slot's name · pre: [condition, …slots]
  // (@ = the context) · run(S, W, x, ctx) changes the state and returns the beats (what is played: line, silence, narration,
  // close-up).
  const CATS = {
    move: { n: 'Come in, leave', ic: '🚪', c: '#5b8def' }, act: { n: 'The activity (the pretext)', ic: '♟️', c: '#9fb4c8' },
    talk: { n: 'Talk', ic: '💬', c: '#ffd60a' }, quiet: { n: 'Go quiet, dodge', ic: '🤐', c: '#ff7a6b' },
    body: { n: 'The body (look, touch, feel)', ic: '🫱', c: '#e59ad4' }, show: { n: 'Show', ic: '🎥', c: '#7ad7a0' },
  };
  const B1 = (p, o) => ({ w: p, ...o });
  const TONE = { tone: 'tone' };
  // makes (A2, 12/12): what the block makes true, in the conditions' own words: [condition, its slots…] ('*' = whoever the
  // state says: accepts lets in the one who asked). The planner's glue reads these, not a table of fixes. early: placed at
  // the start of the action (who comes, comes first). A condition no block makes (would, bridge, canSlip…) can't be glued.
  // A « story » condition (knows, knowsThat: who knows what) is never glued: making someone tell a secret to fix a block
  // would change the story. That is the author's call (an objective, a technique), not the glue's.
  const BLOCKS = {
    arrives: { cat: 'move', by: 'C', n: '{who} arrives', slots: { who: 'person' }, makes: [['here', 'who']], early: true, pre: [['notHere', 'who'], ['canEnter']],
      run: (S, W, x) => { S.present.push(x.who); return [{ n: `${W.name(x.who)} arrives.` }]; } },
    leaves: { cat: 'move', by: 'C', n: '{who} leaves', slots: { who: 'person' }, makes: [['notHere', 'who']], pre: [['here', 'who'], ['canLeave', 'who']],
      run: (S, W, x) => { S.present = S.present.filter((p) => p !== x.who); S.left.push(x.who); if (S.act) S.act.with = S.act.with.filter((p) => p !== x.who); if (S.question && S.question.to === x.who) S.question = null; return [{ n: `${W.name(x.who)} gets up and leaves.` }]; } },
    starts: { cat: 'act', by: 'C', n: '{who} starts {act}', slots: { who: 'person', act: 'activity' }, makes: [['inAct', 'who'], ['actOpen']], lab: { act: 'the activity' }, pre: [['here', 'who'], ['actHere', 'act'], ['noAct']],
      run: (S, W, x) => { S.act = { k: x.act, with: [x.who] }; return [{ n: W.act(x.act).setup.replace(/\{Q\}/g, W.name(x.who)), gw: x.who }]; } },
    joins: { cat: 'act', by: 'C-lu', n: '{who} asks to join {to}', slots: { who: 'person', to: 'person' }, makes: [['offerTo', 'to']], pre: [['here', 'who'], ['here', 'to'], ['actOpen'], ['inAct', 'to']],
      run: (S, W, x) => { S.offer = { from: x.who, to: x.to }; return [B1(x.who, { t: W.act(S.act.k).invite, gesture: 'sits', face: 'neutral' })]; } },
    accepts: { cat: 'act', by: 'C', n: '{who} accepts', slots: { who: 'person' }, makes: [['inAct', '*']], pre: [['offerTo', 'who']],
      run: (S, W, x) => { S.act.with.push(S.offer.from); S.offer = null; return [B1(x.who, { t: W.act(S.act.k).accept, face: 'neutral' })]; } },
    plays: { cat: 'act', by: 'C', n: '{who} plays: {move}', slots: { who: 'person', move: 'move' }, pre: [['inAct', 'who'], ['moveInAct', 'move']],
      run: (S, W, x) => [{ n: W.act(S.act.k).moves[x.move].see.replace(/\{Q\}/g, W.name(x.who)), gw: x.who }] },
    says: { cat: 'talk', by: 'C', n: '{who} says to {to}: {line}', slots: { who: 'person', to: 'person', line: 'line', ...TONE }, opt: ['tone'], pre: [['here', 'who'], ['here', 'to']],
      run: (S, W, x) => [B1(x.who, { t: line(W, x.line).t, face: 'neutral' })] },
    letsSlip: { cat: 'talk', by: 'J', n: '{who} lets {to} see they know {info}', lab: { info: 'X' }, slots: { who: 'person', to: 'person', info: 'info', ...TONE }, opt: ['tone'], makes: [['knowsThat', 'to', 'who', 'info']],
      from: 'his block [information bizarrement connue de l’autre] (05/12), made generic: any block that passes an info without saying it carries the 🌉 bridge',
      pre: [['here', 'who'], ['here', 'to'], ['knows', 'who', 'info'], ['about', 'info', 'to'], ['canSlip', 'info'], ['notYetKnowsThat', 'to', 'who', 'info'], ['notSaid', 'info'], ['bridge', 'to', 'info', '@'], ['would', 'who', '@']],
      run: (S, W, x, ctx) => {
        const p = ctx.extra.bridge, ml = W.motive(x.who, 'leak'), F = ml ? MOTIVES[ml.m] : null, d = (F && F.say) || { manner: 'dismissive', gaze: 'down', face: 'neutral' };
        believe(S, x.to, { k: 'knows', who: x.who, info: x.info }, { src: S.at }); S.said.push(x.info);
        if (p.kind !== 'echo') learn(S, 'public', x.info);   // the line names the job: the audience hears it
        const out = [B1(x.who, { t: p.line, ...typed(d), face: d.face, look: d.look })];
        if (F && F.after) out.push(B1(x.who, { sil: F.after.sil, ...typed(F.after), face: F.after.face, look: F.after.look }));
        return out; } },
    tells: { cat: 'talk', by: 'C', n: '{who} tells {to}, plainly: {info}', lab: { info: 'X' }, slots: { who: 'person', to: 'person', info: 'info', ...TONE }, makes: [['knows', 'to', 'info'], ['knowsThat', 'to', 'who', 'info']], opt: ['tone'], pre: [['here', 'who'], ['here', 'to'], ['knows', 'who', 'info'], ['trusts', 'who', 'to', 'info']],
      run: (S, W, x) => { const I = W.info(x.info); learn(S, x.to, x.info); S.said.push(x.info); learn(S, 'public', x.info);
        if (I.about !== x.to) believe(S, x.to, { k: 'knows', who: x.who, info: x.info }, { src: S.at });
        return [B1(x.who, { t: I.clear || `(says it: ${I.v})`, face: 'neutral' })]; } },
    asks: { cat: 'talk', by: 'J', n: '{who} asks {to} about {info}', lab: { info: 'X' }, slots: { who: 'person', to: 'person', info: 'info', ...TONE }, makes: [['asked', 'to']], opt: ['tone'], pre: [['here', 'who'], ['here', 'to'], ['notKnows', 'who', 'info'], ['knows', 'to', 'info'], ['would', 'who', '@']],
      run: (S, W, x) => { const I = W.info(x.info), A = S.act && S.act.with.includes(x.who) && W.act(S.act.k), t = questionOf(W, I);
        S.question = { from: x.who, to: x.to, on: x.info, betrays: [x.info], t, names: false };
        return [B1(x.who, { t: (anx(S, x.who) ? '… ' : '') + t, ...(A && A.askHow ? { at: 'activity', look: 'away' } : {}), face: 'neutral' })]; } },
    asksHow: { cat: 'talk', by: 'C-lu', n: '{who} asks {to} how they know {info}', lab: { info: 'X' }, slots: { who: 'person', to: 'person', info: 'info', ...TONE }, makes: [['asked', 'to']], opt: ['tone'], pre: [['here', 'who'], ['here', 'to'], ['knowsThat', 'who', 'to', 'info'], ['dares', 'who'], ['would', 'who', '@']],
      run: (S, W, x) => { const I = W.info(x.info), e = W.source(x.to, x.info), t = noticeOf(W, I);
        S.question = { from: x.who, to: x.to, on: x.info, how: true, betrays: e ? [e.id, ...(e.betrays || [])] : [], t, names: I.kind === 'identity' };
        return [B1(x.who, { sil: anx(S, x.who) ? 1500 : 1200, gesture: 'stops', face: 'doubt' }), B1(x.who, { t: (anx(S, x.who) ? '… ' : '') + t, face: 'suspicious' })]; } },
    answers: { cat: 'talk', by: 'C', n: '{who} answers', slots: { who: 'person', ...TONE }, opt: ['tone'], pre: [['asked', 'who']],
      run: (S, W, x) => { const q = S.question;
        for (const t of q.betrays) { learn(S, q.from, t); learn(S, 'public', t); }
        if (!q.how) { learn(S, q.from, q.on); learn(S, 'public', q.on); }
        const e = q.how && W.evt(q.betrays[0]); S.question = null;
        return [B1(x.who, { t: e ? e.says || `(says it: ${W.name(e.who)} ${e.did})` : (W.info(q.on).clear || `(answers: ${W.info(q.on).v})`), face: 'neutral' })]; } },
    answersFor: { cat: 'talk', by: 'C', n: '{who} answers instead of {instead}', slots: { who: 'person', instead: 'person', ...TONE }, opt: ['tone'], pre: [['here', 'who'], ['knowsAnswer', 'who', 'instead'], ['would', 'who', '@']],
      run: (S, W, x) => { const q = S.question, k = (q.how ? q.betrays : [q.on]).filter((t) => kn(S, x.who, t));
        for (const t of k) { learn(S, q.from, t); learn(S, 'public', t); }
        S.question = null; const I = k.map((t) => W.info(t)).find(Boolean), E = k.map((t) => W.evt(t)).find(Boolean);
        return [B1(x.who, { t: I ? I.clear || `(says it: ${I.v})` : E ? `(says it: ${W.name(E.who)} ${E.did})` : '…', timing: 'cuts', face: 'neutral' }),
          B1(x.instead, { sil: 1300, at: x.who, gaze: 'holds', face: 'cold' })]; } },
    silent: { cat: 'quiet', by: 'C-lu', n: '{who} goes silent', slots: { who: 'person', manner: 'manner' }, opt: ['manner'], lab: { manner: 'how (optional)' }, pre: [['here', 'who']],
      // its variants (07/12): SILENCES, picked by silenceOf (personality, then the feeling, then the reason to hide)
      run: (S, W, x) => { const v = silenceOf(W, S, x.who, x.manner), V = v.k && SILENCES[v.k], why = whyOf(W, v.from);
        if (V) { const look = V.gaze === 'holds' ? undefined : 'away', under = underOf(S, x.who, V.face);
          return [...(V.starts ? [B1(x.who, { t: CUTOFF, face: V.face, under, look, by: 'var' })] : []), B1(x.who, { sil: V.sil, gaze: V.gaze, face: V.face, under, look, by: 'var', var: v.k, manner: v.k, from: v.from, why })]; }
        const J = v.play;
        return [B1(x.who, J ? { sil: J.sil, ...typed(J), face: J.face, look: J.gaze === 'holds' ? undefined : 'away', from: v.from, why } : { sil: 1400, face: 'neutral', from: v.from, why })]; } },
    dodges: { cat: 'quiet', by: 'C-lu', n: '{who} dodges: {dodge}', slots: { who: 'person', dodge: 'dodge', ...TONE }, opt: ['tone'], pre: [['asked', 'who'], ['dodgeOk', 'dodge']],
      run: (S, W, x, ctx) => { const m = dodgeOf(W, x, S), A = S.act && W.act(S.act.k), a = anx(S, x.who), mh = S.question.betrays.map((t) => W.motive(x.who, 'hide', t)).find(Boolean), J = mh ? MOTIVES[mh.m].play : { at: 'activity', face: 'neutral' };
        { const P = poleOf(S, W, x.who, TURN_COST); if (P && m === 'turn') ctx.extra.choice = { pole: P.pole, other: P.other, w: P.w, on: S.question.from }; }
        S.question = null; ctx.dodge = m;
        if (m === 'cut') return [B1(x.who, { t: WORDS.cutStart, starts: true, face: 'embarrassed', gaze: 'away', look: 'away' }), B1(x.who, { sil: 900, gaze: 'away', face: 'embarrassed', look: 'away' }), B1(x.who, { t: WORDS.cutEnd, face: 'sad', gaze: 'down', look: 'away' })];
        if (m === 'turn') return [B1(x.who, { t: WORDS.turn, timing: 'quick', face: 'smile' })];
        if (!A || !A.nudge) return [B1(x.who, { t: (a ? 'Uh… ' : '') + WORDS.elsewhere, face: J.face, gaze: 'away', look: 'away' })];
        return [B1(x.who, { t: (a ? 'Uh… ' : '') + A.nudge, ...(a ? { at: 'activity' } : typed(J)), face: J.face, look: a ? 'away' : J.look })]; } },
    // 08/12 (C): the kind pole needs an ACTION, not only an absence: letting it go (she senses he hides it, and doesn't push)
    dropsIt: { cat: 'quiet', by: 'C', n: '{who} lets it go ({to})', slots: { who: 'person', to: 'person' }, pre: [['here', 'who'], ['here', 'to'], ['senses', 'who', 'to'], ['would', 'who', '@']],
      run: (S, W, x) => { S.question = null; return [B1(x.who, { t: WORDS.dropsIt, face: 'sad', gaze: 'down', volume: 'soft' })]; } },
    // 08/12 (C): a betrayal, as one typed event (his example: « gets severly betrayed for being kind »): a major shift
    betrays: { cat: 'talk', by: 'C', n: '{who} betrays {to}', slots: { who: 'person', to: 'person' }, pre: [],
      run: (S, W, x) => [{ n: `${W.name(x.who)} betrays ${W.name(x.to)}.`, gw: x.who }] },
    looks: { cat: 'body', by: 'C', n: '{who} looks at {to}', slots: { who: 'person', to: 'person' }, pre: [['here', 'who'], ['here', 'to']],
      run: (S, W, x) => [B1(x.who, { sil: 900, at: x.to, gaze: 'holds', face: (EMOTIONS[S.mood[x.who]] || {}).face || 'neutral', to: x.to })] },
    touches: { cat: 'body', by: 'C', n: '{who} touches {to}', slots: { who: 'person', to: 'person' }, pre: [['here', 'who'], ['here', 'to'], ['touch']],
      run: (S, W, x) => [{ n: `${W.name(x.who)} puts a hand on ${W.name(x.to)}’s arm.`, gw: x.who }] },
    feels: { cat: 'body', by: 'C', n: '{who} feels: {emotion}', slots: { who: 'person', emotion: 'emotion' }, pre: [['here', 'who'], ['otherMood', 'who', 'emotion']],
      run: (S, W, x) => { S.mood[x.who] = x.emotion; const E = EMOTIONS[x.emotion] || {}; return [B1(x.who, { sil: 800, how: E.shows || x.emotion, face: E.face || 'neutral', look: E.look, by: 'emo' })]; } },
    // 07/12 (places/places.js): what the place lets the body do. The place gives the pose, the sound, the state it changes.
    does: { cat: 'body', by: 'C', n: '{who} does: {action}', slots: { who: 'person', action: 'action', to: 'person' }, opt: ['to'], pre: [['actionOk', 'who', 'action', 'to']],
      run: (S, W, x) => { const L = W.place(S.place), A = L.actions[x.action];
        if (A.sets) S.pstate = A.sets;
        if (A.arrives) S.present.push(x.who);
        if (A.leaves) { S.present = S.present.filter((p) => p !== x.who); S.left.push(x.who); if (S.act) S.act.with = S.act.with.filter((p) => p !== x.who); if (S.question && S.question.to === x.who) S.question = null; }
        return [B1(x.who, { how: A.n.replace('{to}', x.to ? W.name(x.to) : 'them'), act: x.action, ...(x.to ? { to: x.to } : {}), ...(A.sfx ? { sfx: A.sfx } : {}), ...(A.leaves ? { exit: x.who } : {}), ...(A.arrives ? { enter: x.who } : {}) })]; } },
    // 12/12 (A1, what was missing): an act that happens IN the scene, not a world event's trace. It becomes an event of the
    // world, seen by everyone here and by the audience; its cause = what the other just did to them (typed: the last act of
    // theirs toward this one). The interpretation reads it like any event: who arrived after the shove didn't see it.
    acts: { cat: 'body', by: 'C', n: '{who} {evact} {to}', slots: { who: 'person', evact: 'evact', to: 'person' }, pre: [['here', 'who'], ['here', 'to']],
      run: (S, W, x) => { const id = `ev_${S.scene}_${S.at ? S.at.i : W.events.length}`, verb = EV_ACTS[x.evact] || x.evact;
        const cause = [...W.events].reverse().find((e) => e.who === x.to && e.to === x.who && PROVOKES.includes(e.act));
        const E = { id, who: x.who, to: x.to, act: x.evact, did: `${verb} ${W.name(x.to)}`, cause: cause ? cause.id : undefined, trace: `${W.name(x.who)} ${verb} ${W.name(x.to)}.`, gives: [], betrays: [], scene: S.scene, inScene: true };
        if (!W.evt(id)) W.events.push(E);
        for (const p of [...S.present, 'public']) learn(S, p, id);
        return [{ n: E.trace, gw: x.who }]; } },
    happens: { cat: 'show', by: 'C', n: 'heard: {sound}', slots: { sound: 'sound' }, pre: [['soundHere', 'sound']],
      run: (S, W, x) => [{ sfx: W.place(S.place).events[x.sound] }] },
    sees: { cat: 'show', by: 'C', n: '{who} sees {fact}', lab: { fact: 'what we show' }, slots: { who: 'witness', fact: 'fact' }, makes: [['knows', 'who', 'fact']], pre: [['showable', 'fact']],
      run: (S, W, x) => { const E = W.evt(x.fact), I = W.info(x.fact), add = [x.fact, ...(E ? E.betrays || [] : [])];
        for (const t of add) { learn(S, 'public', t); learn(S, x.who, t); }
        return [E ? { ins: up(E.trace) } : { n: I.shows || `We see: ${I.v}.` }]; } },
  };
  const typed = (d) => { const o = {}; for (const f of TYPED) if (d && d[f] !== undefined) o[f] = d[f]; return o; };
  const learn = (S, p, x) => { if (p) believe(S, p, fact(x), { src: S.at }); };   // the audience too: 'public' is one more holder
  const anx = (S, p) => !!(S.mood && S.mood[p] === 'anxious');
  // emotion and tone change how it's played (not the state): silence length, face, voice
  function moodBeat(S, j) {
    if (!j.w || j.by === 'J' || j.by === 'emo' || j.by === 'var') return j;   // a variant already took the feeling into account
    const E = EMOTIONS[S.mood[j.w]]; if (!E) return j;
    const o = { ...j };
    if (o.sil && E.sil && E.sil !== 1) o.sil = Math.max(300, Math.round((o.sil * E.sil) / 100) * 100);
    if ((!o.face || o.face === 'neutral') && E.face) o.face = E.face;
    if (o.t && E.voice && !o.how) o.feel = S.mood[j.w];
    if (E.look && o.look == null && !o.t) o.look = E.look;
    return o;
  }
  function toneBeats(beats, tone) {
    const T = TONES[tone]; if (!T) return beats;
    const k = beats.findIndex((j) => j.t != null); if (k < 0) return beats;
    const o = [...beats], ty = {}; for (const f of TYPED) if (T[f] !== undefined) ty[f] = T[f]; o[k] = { ...o[k], ...ty, how: undefined, ...(T.face ? { face: T.face } : {}), ...(T.look !== undefined ? { look: T.look || undefined } : {}), tone }; return o;
  }

  // ===================================================================== 6. THE AUDIENCE RULES (read on what changes)
  // Each rule: what it looks at, what it does. None belongs to a technique. A technique can add one (R11 came with the source
  // that raises a question).
  const RULES = {
    R1: { by: 'C', reads: 'audience', n: 'Exposition', t: 'an info enters what the audience knows → they learn it' },
    R2: { by: 'C', reads: 'audience', n: 'Unexplained knowledge', t: 'P lets on they know X, and the audience saw no event that taught it → 🔎 « how does P know X? » opens (or comes back). If the audience saw it: irony (the audience knows how; Q doesn’t)' },
    R3: { by: 'C', reads: 'audience', n: 'The held-back answer', t: 'a question stays unanswered (dodge, leave, the scene cuts) → what the real answer would betray: ❓ opens if the audience doesn’t know it, ⏳ « will it come out? » if they do. Q senses something is hidden' },
    R4: { by: 'C', reads: 'feeling', n: 'Q flinches', t: 'Q learns that P knows something about them → tension rises; Q is unsettled' },
    R5: { by: 'C', reads: 'feeling', n: 'Attachment', t: 'they don’t answer, AND they hide out of shame or to protect someone, AND the audience knows what they hide, AND we see the effort → we care (otherwise, says why not)' },
    R6: { by: 'C', reads: 'audience', n: 'The reveal', t: 'the audience sees the event → 🔎 closes; what it betrays, the audience knows: ❓ closes, and becomes ⏳ if the person it touches doesn’t know' },
    R7: { by: 'C', reads: 'audience', n: 'The person it touches finds out', t: 'the person X touches learns it → ⏳ closes' },
    R8: { by: 'C', reads: 'audience', n: 'Irony', t: 'the audience knows something that touches someone present who doesn’t → tension stays up while they don’t' },
    R9: { by: 'C', reads: 'all', n: 'Witnesses', t: 'someone else is there when something is said → they hear it: they learn it (unless it’s said low). If it touches them, tension rises' },
    R10: { by: 'C', reads: 'feeling', n: 'The stolen answer', t: 'someone answers for the one who was silent → what they hid is said without them: they lose control (a debt between them)' },
    R11: { by: 'C', reads: 'audience', n: 'The answer raises a question', from: 'Justin, 07/12: « "Votre soeur me l’as dit". Puis ça lance la convo sur la soeur et on apprend que Claire frequentai la soeur. »', t: 'how P knew comes out, and it brings in someone new → ❓ opens on what that link hides (who is P to them?)' },
  };
  // 12/12 (the merge): every rule says what it reads and writes · audience: the audience's own interpretations (what they
  // know, what they wonder = the loops, rows of the table) · all: anyone who is there (R9 = who hears; I1–I3 = what an act
  // they saw makes them believe) · feeling: what someone feels (R4, R5, R10). One table, the same rules for Ines and the audience.
  const READS = { audience: '🎥 the audience’s interpretation (rows h = public)', all: '👁️ anyone who saw or heard it', feeling: '🌡️ a feeling' };
  const LOOP_IC = { source: '🔎', secret: '❓', issue: '⏳' };
  function loopQ(W, S, b) {
    if (b.kind === 'source') return pub(S, b.info) ? `How does ${W.name(b.who)} know ${thatOf(W, b.info)}?` : `What does ${W.name(b.who)} know about ${W.name(b.to)}?`;
    const I = W.info(b.info); return b.kind === 'secret' ? I.q || `What is ${W.name(b.who)} hiding?` : I.next || `Will ${W.name(I.touches || b.to)} find out?`;
  }
  // 12/12 (the merge, his go): a loop is a row of the audience in the table, a question they WONDER about: { h: 'public',
  // c: { k: 'wonder', q: kind, who, info }, sure, loop }. Sure = how much they want to know: opens at 20, each sign +10 (up to
  // 45: still a question), answered → 100. S.loops is gone: loopsOf(S) reads the rows (the pages get the same list, a view).
  const WONDER0 = 20, WONDER_SIGN = 10, WONDER_MAX = 45;
  const loopRows = (S) => (S.beliefs || []).filter((r) => r.c.k === 'wonder');
  const loopsOf = (S) => loopRows(S).map((r) => r.loop);
  const rowOfLoop = (S, b) => loopRows(S).find((r) => r.loop.id === b.id);
  function sign(S, b, e) { b.signs.push(e); const r = rowOfLoop(S, b); if (r && !b.closed) r.sure = Math.min(WONDER_MAX, r.sure + WONDER_SIGN); }
  function opens(S, W, kind, o, at, rule, eff) {
    const b0 = loopsOf(S).find((b) => !b.closed && b.kind === kind && b.info === o.info && (kind !== 'source' || b.who === o.who));
    if (b0) { sign(S, b0, { scene: S.scene, at, r: rule }); eff.push({ r: rule, mv: 'relaunch', b: b0.id, t: `${LOOP_IC[kind]} comes back: ${b0.q}` }); return b0; }
    const b = { id: `b${loopRows(S).length + 1}`, kind, ...o, opened: { scene: S.scene, at, r: rule }, signs: [], closed: null };
    b.q = loopQ(W, S, b);
    S.beliefs.push({ h: 'public', c: { k: 'wonder', q: kind, who: o.who, info: o.info }, v: true, sure: WONDER0, src: { scene: S.scene, i: at, r: rule }, rule, loop: b });
    eff.push({ r: rule, mv: 'opens', b: b.id, t: `${LOOP_IC[kind]} opens: ${b.q}` }); return b;
  }
  const closes = (S, b, at, rule, why, eff) => { b.closed = { scene: S.scene, at, r: rule, why }; const r = rowOfLoop(S, b); if (r) r.sure = 100;
    eff.push({ r: rule, mv: 'closes', b: b.id, t: `${LOOP_IC[b.kind]} closes: ${b.q} → ${why}` }); };
  const feel = (S, p, t, at) => { if (!p || p === 'public') return; (S.inner[p] = S.inner[p] || []); if (!S.inner[p].some((x) => x.t === t)) S.inner[p].push({ t, at }); };
  // the held-back answer (R3), and the attachment (R5) that depends on it
  function held(S, W, q, at, ctx, eff) {
    for (const t of q.betrays) {
      if (W.evt(t)) { if (!pub(S, t)) opens(S, W, 'source', { who: q.to, to: q.from, info: q.on, evt: t }, at, 'R3', eff); continue; }
      const I = W.info(t); if (!I) continue;
      if (pub(S, t)) { if (I.next && !kn(S, I.touches || q.from, t)) opens(S, W, 'issue', { who: q.to, to: q.from, info: t }, at, 'R3', eff); }
      else opens(S, W, 'secret', { who: q.to, to: q.from, info: t }, at, 'R3', eff);
      if (!senses(S, q.from, q.to, t)) { believe(S, q.from, { k: 'hides', who: q.to, info: t }, { sure: SUSPECTS, src: S.at }); eff.push({ r: 'R3', t: `${W.name(q.from)} senses ${W.name(q.to)} is hiding something` }); feel(S, q.from, `senses ${W.name(q.to)} is hiding something`, at); }
      // R5: attachment
      const mh = W.motive(q.to, 'hide', t);
      if (mh) {
        const prev = ctx.steps.filter((s) => s.ok && s.x.who === q.to && s.i < at).pop();
        // the silence's own beat (a variant can start with « Uh… I— » first: that is the effort too, like the cut dodge)
        const sb = prev && prev.b === 'silent' ? prev.beats.find((j) => j.sil) : null, started = !!(prev && prev.b === 'silent' && prev.beats.some((j) => j.t));
        const effort = ctx.dodge === 'cut' || started ? 'starts, then stops' : sb && sb.sil >= 1500 && sb.look === 'away' ? sb.how : null;
        const conds = [[!!MOTIVES[mh.m].attach, `hides out of ${MOTIVES[mh.m].n}${MOTIVES[mh.m].attach ? '' : ' (not shame or protecting someone)'}`], [pub(S, t), pub(S, t) ? 'the audience knows what is hidden' : 'the audience doesn’t know what is hidden'], [!!effort, effort ? `we see the effort: ${effort}` : 'we don’t see any effort']];
        const ok = conds.every((c) => c[0]);
        eff.push({ r: 'R5', ok, conds, t: ok ? 'we care: they want to and can’t' : mh.m === 'strategy' ? 'no attachment: hiding out of strategy, eyes on the other → the silence reads as a threat' : `no attachment: ${conds.filter((c) => !c[0]).map((c) => c[1]).join('; ')}` });
      }
    }
  }
  // R9: the witnesses hear what is said (unless it's low)
  function witnesses(S0, S, W, bid, x, ctx, eff) {
    const talk = ['letsSlip', 'tells', 'answers', 'answersFor', 'asks', 'asksHow', 'says'];
    if (!talk.includes(bid)) return;
    const around = S.present.filter((z) => ![x.who, x.to, x.instead].includes(z) && !(bid === 'answers' && S0.question && z === S0.question.from));
    for (const z of around) {
      if (x.tone === 'low') { eff.push({ r: 'R9', t: `${W.name(z)} doesn’t hear: it’s said low` }); continue; }
      const learnt = [];
      const hear = (t) => { if (!kn(S, z, t)) { learn(S, z, t); learnt.push(t); } };
      const tell = (t) => { const I = W.info(t), touch = !!(I && (I.touches === z || I.about === z));
        eff.push({ r: 'R9', t: `${W.name(z)} hears it, and learns ${thatOf(W, t)}${touch ? ` — it touches ${W.name(z)}: tension rises` : ''}`, touch });
        if (touch) feel(S, z, `shaken: ${thatOf(W, t)}`, ctx.i); };
      if (bid === 'letsSlip') {
        const p = ctx.extra.bridge;
        if (p && p.kind !== 'echo') hear(x.info); else if (!kn(S, z, x.info)) eff.push({ r: 'R9', t: `${W.name(z)} hears « ${p ? p.line : '…'} », without understanding` });
        learnt.splice(0).forEach(tell);
        if (kn(S, z, x.info) && !kThat(S, z, x.who, x.info)) { believe(S, z, { k: 'knows', who: x.who, info: x.info }, { src: S.at }); eff.push({ r: 'R9', t: `${W.name(z)} understands that ${W.name(x.who)} knows ${thatOf(W, x.info)}` }); }
      }
      if (bid === 'tells') hear(x.info);
      if ((bid === 'answers' || bid === 'answersFor') && S0.question) { const q = S0.question; (q.how ? q.betrays : [q.on, ...q.betrays]).forEach((t) => hear(t)); }
      learnt.forEach(tell);
    }
  }
  function rules(S0, S, W, bid, x, ctx) {
    const eff = [], at = ctx.i, was = facts(S0, 'public'), fresh = facts(S, 'public').filter((t) => !was.includes(t));
    for (const t of fresh) eff.push({ r: 'R1', t: W.info(t) ? `the audience learns: ${W.info(t).v}` : `the audience sees: ${nameOf(W, t)}` });
    if (bid === 'letsSlip') {
      const e = W.source(x.who, x.info);
      if (e && pub(S, e.id)) eff.push({ r: 'R2', t: `irony: the audience knows how (${W.name(e.who)} ${e.did}); ${W.name(x.to)} doesn’t` });
      else opens(S, W, 'source', { who: x.who, to: x.to, info: x.info, evt: e ? e.id : null }, at, 'R2', eff);
      if (e) for (const r of e.betrays || []) { const b = loopsOf(S).find((y) => !y.closed && y.info === r && y.kind !== 'source'); if (b) { sign(S, b, { scene: S.scene, at, r: 'R2' }); eff.push({ r: 'R2', mv: 'relaunch', b: b.id, t: `${LOOP_IC[b.kind]} comes back: ${b.q}` }); } }
      eff.push({ r: 'R4', t: `${W.name(x.to)} flinches: ${W.name(x.who)} knows ${thatOf(W, x.info)}` });
      // 12/12 (A3): what they hide out of shame or fear is known by the other → they are scared now (a state, it changes what they dare)
      { const mh = W.motive(x.to, 'hide', x.info); if (mh && ['shame', 'fear'].includes(mh.m) && ['relaxed', 'neutral', 'calm', undefined].includes(S.mood[x.to])) { S.mood[x.to] = 'scared'; eff.push({ r: 'R4', t: `${W.name(x.to)} is scared: what they hide out of ${MOTIVES[mh.m].n.split(' ')[0]} is known` }); } }
      feel(S, x.to, `unsettled: ${W.name(x.who)} knows ${thatOf(W, x.info)}`, at);
    }
    if ((bid === 'dodges' || bid === 'leaves') && S0.question && S0.question.to === x.who) held(S, W, S0.question, at, ctx, eff);
    if (bid === 'answers') eff.push({ r: 'R7', t: `${W.name(S0.question.from)} has the answer: the question is closed` });
    if (bid === 'answersFor') { eff.push({ r: 'R10', t: `${W.name(x.who)} answers instead of ${W.name(x.instead)}: what they kept quiet is said without them` }); feel(S, x.instead, `robbed: ${W.name(x.who)} said it for them`, at); }
    witnesses(S0, S, W, bid, x, ctx, eff);
    // R6: what becomes public closes · R11: a source that comes out can bring in a new question
    for (const t of fresh) {
      const E = W.evt(t);
      if (E) {
        for (const b of loopsOf(S).filter((y) => !y.closed && y.kind === 'source' && (y.evt === E.id || (y.who === E.who && (E.gives || []).includes(y.info))))) closes(S, b, at, 'R6', `${W.name(E.who)} ${E.did}`, eff);
        for (const r of E.raises || []) { const I = W.info(r); if (I && !pub(S, r)) opens(S, W, 'secret', { who: I.about, to: x.from || (S0.question && S0.question.from) || null, info: r }, at, 'R11', eff); }
      }
      const I = W.info(t);
      if (I) for (const b of loopsOf(S).filter((y) => !y.closed && y.kind === 'secret' && y.info === t)) {
        closes(S, b, at, 'R6', 'the audience knows', eff);
        const tou = I.touches || b.to; if (I.next && tou && !kn(S, tou, t)) opens(S, W, 'issue', { who: b.who, to: tou, info: t }, at, 'R6', eff);
      }
    }
    // R7: the person it touches finds out
    for (const b of loopsOf(S).filter((y) => !y.closed && y.kind === 'issue')) { const I = W.info(b.info), tou = I.touches || b.to; if (kn(S, tou, b.info)) { closes(S, b, at, 'R7', `${W.name(tou)} knows`, eff); feel(S, tou, `hit: ${thatOf(W, b.info)}`, at); } }
    interpret(S, W, S.at, eff);   // 12/12: what each one makes of the events they now know
    return eff;
  }
  // what the audience holds at each moment: irony (R8), the waiting question, Q who flinched → the tension
  function reading(S, W) {
    const irony = W.infos.filter((I) => pub(S, I.id) && I.touches && S.present.includes(I.touches) && !kn(S, I.touches, I.id)).map((I) => `the audience knows ${I.that || 'that ' + I.v}; ${W.name(I.touches)} doesn’t`);
    const fl = views(S).knowsThat.filter((k) => { const [q, p] = k.split('|'); return S.present.includes(q) && S.present.includes(p) && S.flinched.includes(k); }).length;
    irony.push(...beliefIrony(S, W));
    return { irony, tension: (S.question ? 1 : 0) + irony.length + fl, open: loopsOf(S).filter((b) => !b.closed).map((b) => b.id) };
  }

  // ===================================================================== 7. THE TECHNIQUES (from bank.js) and the history rules
  const TECHS = (BANK && BANK.TECHS) || {};
  const HIST = {
    h1: { by: 'C', t: 'the same technique, by the same person, not two scenes in a row', test: (hist, sc, prevId, tech, r) => !!prevId && hist.some((h) => h.scene === prevId && h.tech === tech && h.P === r.P) },
    h4: { by: 'C', t: 'a reputation (a job + a trait) serves once per story', test: (hist, sc, prevId, tech, r) => !!r.ref && hist.some((h) => h.ref === r.ref && h.scene !== sc) },
  };
  function recognize(W, sc, steps, S0s, hist, prevId, end) {
    const out = [];
    const cond = (c, roles, S) => { const [id, ...a] = c; const r = CONDS[id].test(S, W, ...a.map((k) => roles[k] || k)); return { ok: r[0], t: r[1] || '', c: id }; };
    for (const [id, T] of Object.entries(TECHS)) {
      const find = BANK.FIND && BANK.FIND[id]; if (!find) continue;
      for (const m of find({ W, sc, steps, S0s, end, cond, T })) {
        const hs = (T.history || []).filter((h) => HIST[h].test(hist, sc.id, prevId, id, { P: m.roles.P, ref: m.ref })).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `history ${h}` }));
        out.push({ tech: id, ...m, conds: [...m.conds, ...hs], ok: m.conds.every((c) => c.ok) && !hs.length });
      }
    }
    // the pretext (a track, C): the activity started, joined, gone back to
    const pre = steps.filter((s) => s.ok && (['starts', 'joins', 'accepts'].includes(s.b) || (s.b === 'dodges' && s.dodge === 'back') || s.b === 'plays')).map((s) => s.i);
    if (pre.length && steps.some((s) => s.ok && (s.b === 'joins' || (s.b === 'dodges' && s.dodge === 'back')))) out.push({ tech: 'pretext', at: pre, roles: {}, conds: [], ok: true, track: true });
    return out;
  }

  // ===================================================================== 8. THE SCENE OBJECTIVES (the hat) and THE PEOPLE'S GOALS
  // Scene: { k: 'show' | 'open' | 'tease' | 'reveal', info, loop? }: checked on the loops and the audience, at the end of the scene.
  const OBJECTIVES = {
    show: { by: 'C', n: 'show', t: (W, o) => `the audience learns ${thatOf(W, o.info)}`, test: (S, W, o) => pub(S, o.info) },
    open: { by: 'J', n: 'open', t: (W, o) => `${LOOP_IC[o.loop || 'secret']} open ${o.loop === 'source' ? `« how do they know ${thatOf(W, o.info)}? »` : `a loop on ${thatOf(W, o.info)}`}`,
      test: (S, W, o, sid) => loopsOf(S).some((b) => b.info === o.info && (!o.loop || b.kind === o.loop) && b.opened.scene === sid) },
    tease: { by: 'J', n: 'tease', t: (W, o) => `tease ${thatOf(W, o.info)}`,
      test: (S, W, o, sid) => loopsOf(S).some((b) => b.info === o.info && b.kind !== 'source' && (b.opened.scene === sid || b.signs.some((x) => x.scene === sid))) },
    reveal: { by: 'J', n: 'reveal', t: (W, o) => `reveal ${o.loop === 'source' ? `how they know ${thatOf(W, o.info)}` : thatOf(W, o.info)}`,
      test: (S, W, o, sid) => loopsOf(S).some((b) => b.info === o.info && (!o.loop || b.kind === o.loop) && b.closed && b.closed.scene === sid) || (!o.loop && pub(S, o.info) && S.beliefs.some((r) => r.h !== 'public' && r.c.k === 'fact' && r.c.info === o.info && r.v && r.sure >= SURE_B)) },
  };
  const forObjective = (o) => Object.entries(TECHS).filter(([, T]) => T.useWhen && T.useWhen.story.some((h) => h.goal === o.k && (!h.loop || !o.loop || h.loop === o.loop))).map(([k]) => k);
  // Each person's goal in the scene (Justin, 07/12: « et L'objectif de la personne dans la scène »). Typed, so its status is read
  // on the state at every block: ⏳ open · 🛡 holding (so far so good) · ✓ done · ✗ lost. When a scene gives none, it comes from
  // their reason to hide (keep it from the person it touches), marked « from their motive ».
  const GOALS = {
    learn: { by: 'C', n: 'find out', ic: '🔍', t: (W, g) => `find out ${thatOf(W, g.info)}`, st: (S, W, g, p) => (kn(S, p, g.info) ? 'done' : 'open') },
    source: { by: 'C', n: 'find out how they know', ic: '🔎', t: (W, g) => `find out how ${W.name(g.from)} knows ${thatOf(W, g.info)}`,
      st: (S, W, g, p) => { const e = W.source(g.from, g.info); return e && kn(S, p, e.id) ? 'done' : 'open'; } },
    hide: { by: 'C', n: 'keep it hidden', ic: '🤐', t: (W, g) => `keep ${g.from ? W.name(g.from) : 'everyone'} from learning ${thatOf(W, g.info)}`,
      st: (S, W, g) => (kn(S, g.from || 'public', g.info) ? 'lost' : 'holding') },
    unsettle: { by: 'C', n: 'get under their skin', ic: '🎯', t: (W, g) => `get under ${W.name(g.who)}’s skin`,
      st: (S, W, g, p) => (S.flinched.some((k) => k.startsWith(`${g.who}|${p}|`)) || sensesAny(S, g.who, p) ? 'done' : 'open') },
    avoid: { by: 'C', n: 'stay away', ic: '🚷', t: (W, g) => `stay away from ${W.name(g.who)}`, st: (S, W, g, p) => (!S.present.includes(p) || !S.present.includes(g.who) ? 'holding' : 'open') },
    keep: { by: 'C', n: 'keep it going', ic: '♟️', t: (W, g) => `keep ${W.act(g.act) ? W.act(g.act).n : g.act} going, nobody leaves`,
      st: (S, W, g) => (S.left.length ? 'lost' : S.act && S.act.k === g.act ? 'holding' : 'open') },
  };
  const GOAL_IC = { open: '⏳', holding: '🛡', done: '✓', lost: '✗' };
  // derived: only against someone in the scene who doesn't know it yet (the person it touches first); nobody → no goal
  function goalsOf(W, sc, S) {
    const out = {}, cast = uniq([...(sc.here || []), ...(sc.blocks || []).filter((b) => b.b === 'arrives').map((b) => b.s && b.s.who)].filter(Boolean));
    const unaware = (z, x) => !kn(S, z, x);
    for (const p of cast) {
      const g = (sc.goals || {})[p]; if (g && GOALS[g.k]) { out[p] = { ...g }; continue; }
      for (const mh of (W.person(p).motives || []).filter((m) => MOTIVES[m.m] && MOTIVES[m.m].side === 'hide' && m.on && W.info(m.on))) {
        const I = W.info(mh.on), from = [I.touches, I.about, ...cast].find((z) => z && z !== p && cast.includes(z) && unaware(z, mh.on));
        if (from) { out[p] = { k: 'hide', info: mh.on, from, derived: true }; break; }
      }
      // 12/12: no goal yet, and they believe someone here is dangerous → stay away from them (from the belief)
      if (!out[p]) { const z = cast.find((y) => y !== p && holds(S, p, { k: 'judge', who: y, q: 'dangerous' }, TRUSTS_MIN)); if (z) out[p] = { k: 'avoid', who: z, derived: true, from: 'belief' }; }
    }
    return out;
  }
  // what each one really wants: their reason to hide (and what), against their reason to let it slip
  function deepOf(W, p) {
    const P = W.person(p), L = [];
    if (P.deep) L.push(P.deep);
    for (const m of P.motives || []) { const Mo = MOTIVES[m.m]; if (!Mo) continue;
      if (Mo.side === 'hide') L.push(`keep hidden: ${m.on && W.info(m.on) ? W.info(m.on).v : 'it'} (${Mo.n})`); else L.push(Mo.deep); }
    return L.join(' · against: ') || '—';
  }
  // the beat-by-beat tracking: for each person there, what they do, their goal, what they really want, what they feel
  function trackOf(W, S, S0, st, goals) {
    const out = {}, cast = uniq([...S.present, ...(S0 ? S0.present : []), ...st.beats.map((j) => j.w).filter(Boolean)]).filter((p) => p !== 'public');
    const spoke = st.beats.find((j) => j.t && j.w), low = st.x.tone === 'low';
    for (const p of cast) {
      const mine = st.beats.filter((j) => j.w === p || j.gw === p);
      let does = mine.map((j) => (j.t ? `says « ${j.t} »${j.how ? ` (${j.how})` : ''}` : j.sil ? `silence ${(j.sil / 1000).toFixed(1)} s${j.how ? `, ${j.how}` : ''}` : j.n ? j.n.replace(`${W.name(p)} `, '') : '')).filter(Boolean).join(' · ');
      if (!st.ok && st.x.who === p) does = '✗ (the block doesn’t hold)';
      else if (!does) does = !S.present.includes(p) ? (S0 && S0.present.includes(p) ? 'gone' : 'not here') : spoke && spoke.w !== p ? (low && ![st.x.to, st.x.who].includes(p) ? 'doesn’t hear (low)' : 'listens') : '—';
      const g = goals[p], gs = g ? { t: GOALS[g.k].t(W, g), st: GOALS[g.k].st(S, W, g, p), derived: !!g.derived } : null;
      const inner = (S.inner[p] || []).map((x) => x.t), was = S0 ? (S0.inner[p] || []).map((x) => x.t) : [];
      out[p] = { does, goal: gs, deep: deepOf(W, p), mood: S.mood[p], moodNew: !!(S0 && S0.mood[p] !== S.mood[p]), inner, innerNew: inner.filter((t) => !was.includes(t)) };
    }
    return out;
  }

  // ===================================================================== 9. PLAY: linked scenes, in order, on the same world
  // scenes: [{ id, n, place, here: [already there], moods?: { person: emotion }, objectives: [...], goals?: { person: goal },
  //            blocks: [{ b, s: { slot: value }, t?: a line written by hand, j?: how it's played, written by hand, by? }] }]
  function play(seed, scenes, opts) {
    const W = world(seed); let P = state0(W); const out = []; let live = null;
    scenes.forEach((sc, si) => {
      const mood = {}; for (const p of W.people) mood[p.id] = p.mood || 'relaxed'; Object.assign(mood, sc.moods || {});
      const S = { ...clone(P), scene: sc.id, place: sc.place, act: null, present: [...(sc.here || [])], offer: null, question: null, said: [], flinched: [], mood, inner: {}, left: [] };
      // the place's state (a moving car) and who sits where (places/places.js): what the scene says, else its start and seats in order
      { const L = W.place(sc.place); S.pstate = sc.state || (L.states ? L.start : null); S.seats = SET && SET.PLACES[L.set || sc.place] ? SET.autoSeats(L.set || sc.place, sc) : { ...(sc.seats || {}) }; }
      let startEff = interpret(S, W, null, []);   // 12/12: what their judgments make them feel when the scene opens (a mood the scene sets wins)
      for (const p of Object.keys(sc.moods || {})) { S.mood[p] = sc.moods[p]; startEff = startEff.filter((e) => !(e.mv === 'feels' && e.h === p)); }
      startEff = startEff.map((e) => ({ ...e, t: up(e.t) }));
      const goals = goalsOf(W, sc, S);
      const steps = [], S0s = [];
      (sc.blocks || []).forEach((bl, i) => {
        const B = BLOCKS[bl.b], x = { ...(bl.s || {}) }; S0s[i] = clone(S);
        const base = { i, b: bl.b, x, ok: false, fails: [], beats: [], effects: [], extra: {}, q0: S.question ? clone(S.question) : null, t: bl.t };
        const done = (o) => { const st = { ...base, ...o, S: snap(S, W) }; st.track = trackOf(W, st.S, i > 0 ? steps[i - 1].S : null, st, goals); steps.push(st); };
        if (!B) { done({ fails: [{ c: '?', why: `unknown block: ${bl.b}` }] }); return; }
        const miss = Object.keys(B.slots).filter((k) => !(B.opt || []).includes(k) && (x[k] == null || x[k] === ''));
        if (miss.length) { done({ fails: [{ c: 'slot', why: `to fill: ${miss.map((k) => `${TYPES[B.slots[k]].ic} ${(B.lab && B.lab[k]) || k}`).join(', ')}` }] }); return; }
        const ctx = { i, steps, extra: {}, sc, x, b: bl.b };
        const pre = B.pre.map(([c, ...a]) => { const r = CONDS[c].test(S, W, ...a.map((k) => (k === '@' ? ctx : x[k]))); if (r[2]) Object.assign(ctx.extra, r[2]); return { c, a: a.filter((k) => k !== '@').map((k) => x[k]), ok: r[0], why: r[1] || '' }; });
        const fails = pre.filter((r) => !r.ok);
        if (fails.length) { done({ fails, pre, extra: ctx.extra }); return; }
        S.at = { scene: sc.id, i, b: bl.b }; const S0 = clone(S); let beats = B.run(S, W, x, ctx);
        if (bl.b === 'letsSlip') S.flinched.push(`${x.to}|${x.who}|${x.info}`);
        // torn (08/12, his: « maybe show hesitation too »): a hesitation first, then what they say comes out nervous. To test.
        if (ctx.extra.torn) { const N = SILENCES.nervous;
          beats = [B1(x.who, { sil: 900, gaze: 'away', look: 'away', face: N.face, manner: 'nervous', how: GAZES.away.out, by: 'var', torn: ctx.extra.torn, why: `torn: ${VALUES[ctx.extra.torn.pole].n} ${ctx.extra.torn.w}% · ${VALUES[ctx.extra.torn.other].n} ${100 - ctx.extra.torn.w}%` }),
            ...beats.map((j) => (j.w === x.who && j.t ? { ...j, manner: 'nervous', face: N.face, under: j.face && j.face !== N.face && j.face !== 'neutral' ? j.face : undefined, by: 'var' } : j))]; }
        beats = beats.map((j) => moodBeat(S, j));
        if (x.tone) beats = toneBeats(beats, x.tone);
        if (bl.t) { const by = bl.by || 'J', k = beats.findIndex((j) => j.t != null); if (k >= 0) beats[k] = { ...beats[k], t: bl.t, by }; else if (beats[0] && beats[0].n) beats[0] = { ...beats[0], n: bl.t, by }; else if (beats[0] && beats[0].ins) beats[0] = { ...beats[0], ins: bl.t, by }; }
        if (bl.j) beats[0] = { ...beats[0], ...bl.j, by: bl.by || 'J' };   // how it's played, set by hand (face, silence, gaze)
        if (bl.j && bl.j.gaze && GAZES[bl.j.gaze]) beats[0] = { ...beats[0], how: undefined, look: bl.j.gaze === 'holds' ? undefined : 'away' };   // 08/12: a gaze, not a sentence
        beats = beats.map((j) => ({ ...j, ...(j.n ? { n: up(j.n) } : {}), ...(j.ins ? { ins: up(j.ins) } : {}), ...(j.how == null && j.w ? { how: howOf(j, W, S) || undefined } : {}) }));
        const eff0 = rules(S0, S, W, bl.b, x, ctx);
        const ch = ctx.extra.choice ? { ...ctx.extra.choice, scene: sc.id, i, who: x.who, b: bl.b } : bl.b === 'betrays' ? { scene: sc.id, i, who: x.who, b: 'betrays', on: x.to } : null;
        if (ch) { if (ch.pole) S.choices.push(ch); shiftsAfter(S, W, ch, eff0); }
        const effects = eff0.map((e) => ({ ...e, t: up(e.t) }));
        done({ ok: true, pre, beats, effects, extra: ctx.extra, dodge: ctx.dodge });
      });
      // the live state (for the planner: what is true right after the last block) = before the scene cuts
      if (opts && opts.live && si === scenes.length - 1) live = clone(S);
      // the scene cuts: a waiting question stays unanswered (R3)
      const end = { q: S.question ? clone(S.question) : null, effects: [] };
      if (S.question) { held(S, W, S.question, steps.length, { steps, dodge: 'scene-cut' }, end.effects); end.effects.unshift({ r: 'R3', t: `the scene cuts: « ${S.question.t} » stays unanswered` }); end.effects = end.effects.map((e) => ({ ...e, t: up(e.t) })); S.question = null; }
      shiftsAtEnd(S, W, goals, end.effects); end.effects = end.effects.map((e) => ({ ...e, t: up(e.t) }));
      const techs = recognize(W, sc, steps, S0s, S.hist, si > 0 ? scenes[si - 1].id : null, end);
      for (const t of techs.filter((x) => !x.track)) S.hist.push({ n: S.hist.length + 1, scene: sc.id, tech: t.tech, P: t.roles.P, Q: t.roles.Q, X: t.roles.X, at: t.at, ok: t.ok, ref: t.ref || null, line: t.line || '' });
      const objectives = (sc.objectives || []).map((o) => ({ ...o, ok: !!(OBJECTIVES[o.k] && OBJECTIVES[o.k].test(S, W, o, sc.id)), t: OBJECTIVES[o.k] ? OBJECTIVES[o.k].t(W, o) : o.k, by: forObjective(o) }));
      const fS = snap(S, W), gl = Object.entries(goals).map(([p, g]) => ({ p, ...g, t: GOALS[g.k].t(W, g), st: GOALS[g.k].st(fS, W, g, p) }));
      out.push({ id: sc.id, n: sc.n, place: sc.place, start: startEff, steps, end, techs, objectives, goals: gl, S: fS });
      P = {}; for (const k of PERSIST) P[k] = clone(S[k]);
    });
    return { W, scenes: out, final: { ...P, ...views(P, W) }, ...(live ? { live } : {}) };   // the views: for the pages that show them (read-only)
  }
  function snap(S, W) { const s = clone({ traits: S.traits, present: S.present, act: S.act, question: S.question, beliefs: S.beliefs, ...views(S, W), flinched: S.flinched, mood: S.mood, inner: S.inner, left: S.left }); return { ...s, ...reading(S, W) }; }

  // ===================================================================== 10. WHAT A SLOT ACCEPTS, HERE (for the editor)
  // For a block at position i of a scene: each possible value of the slot, ✓ or ✗ with the reason (the chain is replayed with it).
  // one block on a live state (A2): its conditions, then what it changes. The state only: no audience rules, no beats kept.
  function apply(S, W, b, x, sc) {
    const B = BLOCKS[b]; if (!B) return { ok: false, fails: [{ c: '?', a: [] }] };
    const ctx = { i: 0, steps: [], extra: {}, sc: sc || {}, x, b };
    const fails = B.pre.map(([c, ...a]) => { const r = CONDS[c].test(S, W, ...a.map((k) => (k === '@' ? ctx : x[k]))); return { c, a: a.filter((k) => k !== '@').map((k) => x[k]), ok: r[0], why: r[1] || '' }; }).filter((r) => !r.ok);
    if (fails.length) return { ok: false, fails };
    S.at = { scene: S.scene, i: -1, b }; B.run(S, W, x, ctx); return { ok: true };
  }
  function trySlot(seed, scenes, si, bi, slot, value) {
    const sc2 = clone(scenes); const bl = sc2[si].blocks[bi]; bl.s = { ...(bl.s || {}), [slot]: value };
    const before = play(seed, scenes.slice(0, si + 1)).scenes[si].steps, r = play(seed, sc2.slice(0, si + 1)), st = r.scenes[si].steps[bi];
    const breaks = r.scenes[si].steps.filter((x) => x.i > bi && !x.ok && before[x.i] && before[x.i].ok).map((x) => ({ i: x.i, why: x.fails.map((f) => f.why).join(' · ') }));
    if (st.ok) return { ok: true, why: (st.pre || []).filter((p) => p.why).map((p) => p.why).join(' · '), breaks };
    const f = st.fails.filter((x) => x.c !== 'slot'); return f.length ? { ok: false, why: f.map((x) => x.why).join(' · '), breaks } : { ok: true, why: 'the other slots are still to fill', breaks };
  }

  // ===================================================================== 11. THE ENGINE PROPOSES (the technique planner)
  // d: { place, act, P, Q, Z?: [witnesses there from the start], together?: everyone there at the start, X (info about Q, for
  //      Knows too much), H (what P hides, for Don't answer), techs, move?, line?, dodge?, exit?: 'dodge' | 'leaves' | 'cut',
  //      answersFor?: who answers instead, tone?: { block: tone }, feel?: [{ who, emotion, after: block }], moods?, objectives?, goals? }
  // It builds the chain, has the core play it, and says what's missing if it can't.
  function build(seed, d, before) {
    const W = world(seed), blocks = [], why = [], A = W.act(d.act);
    const wants = (t) => (d.techs || ['knowsTooMuch', 'dontAnswer']).includes(t);
    const Z = d.Z || [], here = [d.Q, ...Z];
    if (A && A.invite && !d.together) blocks.push({ b: 'starts', s: { who: d.Q, act: d.act } }, { b: 'arrives', s: { who: d.P } }, { b: 'joins', s: { who: d.P, to: d.Q } }, { b: 'accepts', s: { who: d.Q } });
    else { here.push(d.P); if (d.act) blocks.push({ b: 'starts', s: { who: d.Q, act: d.act } }); }
    let kt = false;
    if (wants('knowsTooMuch') && d.X) {
      const I = W.info(d.X);
      if (I.kind === 'identity') {
        const gs = Object.keys((A && A.moves) || {}).map((g) => [g, bridgeOf(W, { info: d.X, act: d.act, move: g, P: d.P, noAlts: true })]).filter(([, p]) => p.ok && !(d.refsUsed || []).includes(p.ref)).sort((a, b) => (a[1].kind === 'contrast' ? 0 : 1) - (b[1].kind === 'contrast' ? 0 : 1));
        const g = d.move && d.move !== 'auto' ? d.move : gs[0] && gs[0][0];
        if (!g) why.push(`Knows too much: no move in ${A ? A.n : 'this scene'} links to « ${W.role(I.role).noun} » (it takes a trait people say about them)`);
        else { blocks.push({ b: 'plays', s: { who: d.Q, move: g } }); kt = true; }
      } else if (KINDS[I.kind] && KINDS[I.kind].bridges.length) {
        const L2 = { ...LINES, ...W.lines }, rk = d.line || Object.keys(L2).find((k) => L2[k].touches.some((a) => I.detail && I.detail[a]));
        if (!rk) why.push(`Knows too much: no vague line touches what ${W.name(d.P)} knows (${Object.keys(I.detail || {}).join(', ') || 'no detail'})`);
        else { blocks.push({ b: 'says', s: { who: d.Q, to: d.P, line: rk } }); kt = true; }
      } else why.push(`Knows too much: « ${I.v} » is a secret, it doesn’t come out through a detail`);
      if (kt) blocks.push({ b: 'letsSlip', s: { who: d.P, to: d.Q, info: d.X } }, { b: 'asksHow', s: { who: d.Q, to: d.P, info: d.X } });
    }
    if ((wants('dontAnswer') || wants('answersFor')) && d.H) {
      if (!kt) blocks.push({ b: 'asks', s: { who: d.Q, to: d.P, info: d.H } });
      blocks.push({ b: 'silent', s: { who: d.P } });
      if (d.answersFor) blocks.push({ b: 'answersFor', s: { who: d.answersFor, instead: d.P } });
      else if (d.exit === 'leaves') blocks.push({ b: 'leaves', s: { who: d.P } });
      else if (d.exit !== 'cut') blocks.push({ b: 'dodges', s: { who: d.P, dodge: d.dodge || 'auto' } });
    }
    if (d.tone) for (const bl of blocks) if (d.tone[bl.b]) bl.s.tone = d.tone[bl.b];
    for (const r of d.feel || []) { const k = blocks.findIndex((bl) => bl.b === r.after); blocks.splice(k < 0 ? blocks.length : k + 1, 0, { b: 'feels', s: { who: r.who, emotion: r.emotion } }); }
    const sc = { id: d.id || 'try', n: d.n || W.place(d.place).n, place: d.place, here, moods: d.moods, blocks, objectives: d.objectives || [], goals: d.goals };
    return finish(seed, sc, before, why);
  }
  // play a scene and say what doesn't hold (shared by build and the hand-made chains of the bench)
  function finish(seed, sc, before, why0) {
    const why = [...(why0 || [])], r = play(seed, [...(before || []), sc]), rs = r.scenes[r.scenes.length - 1];
    rs.steps.filter((s) => !s.ok).forEach((s) => why.push(`block ${s.i + 1} (${BLOCKS[s.b] ? BLOCKS[s.b].n.replace(/\{\w+\}/g, '…') : s.b}): ${s.fails.map((f) => f.why).join(' · ')}`));
    rs.techs.filter((t) => !t.track && !t.ok).forEach((t) => why.push(`${TECHS[t.tech].name}: ${t.conds.filter((c) => !c.ok).map((c) => c.t).join(' · ')}`));
    return { ok: !why.length && rs.techs.some((t) => !t.track && t.ok), why, scene: sc, r: rs, W: r.W };
  }

  // ===================================================================== 12. ISOLATE: the technique alone, as text (format B), to test elsewhere
  function isolate(id) {
    const T = TECHS[id], L = [];
    L.push(`TECHNIQUE: ${T.name} (category: ${T.category})`, `ROLES: ${Object.entries(T.roles).map(([k, [ty, n]]) => `${k} = ${n} (${TYPES[ty] ? TYPES[ty].n : ty})`).join(' · ')}.`, '');
    L.push('USE WHEN', ...T.useWhen.story.map((h) => `- Story: you want to ${h.t}.`), ...T.useWhen.person.map((p) => `- Person: ${p.t}.`), '');
    L.push('REQUIRES (all of them; otherwise, don’t use it)');
    T.requires.forEach(([c, ...a], k) => L.push(`${k + 1}. ${up(condLabel(c, a.map((r) => `[${r}]`)))}.`));
    if (T.requires.some((r) => r[0] === 'bridge')) {
      L.push('   THE BRIDGE: what, just before, makes the line logical.',
        '   - If X is their job: Q just made a move that shows a trait, and people say the OPPOSITE about that job (contrast, the strongest) or the SAME (match, weaker).',
        '     The link must be STRONG: the trait is what people say FIRST about that job (★★ below), AND the move shows it clearly (not « stops »: they might be tired). Otherwise it’s a weak link: don’t do it.',
        '     If the move shows no trait (« plays well », « is lucky »), or nothing is said about that job on that trait: no bridge, don’t do it.',
        '   - If X is a habit, a link, a past: Q just said something vague (a time, a place, a person); P gives the exact detail Q didn’t say (the echo).',
        '   - If X is a secret: it doesn’t come out through a detail. Don’t do it.',
        `   Reputations (★★ = what people say first, ★ = too): ${Object.values(ROLES).map((r) => `${r.noun} = ${Object.entries(r.rep).map(([t, s]) => `${TRAITS[t][s > 0 ? 0 : 1]} ${Math.abs(s) >= 2 ? '★★' : '★'}`).join(', ') || 'nothing'}`).join('; ')}.`);
    }
    L.push('', 'STEPS (the blocks, in order)');
    T.steps.forEach((e, k) => L.push(`${k + 1}. ${e.n}${e.optional ? ' (optional)' : ''}${e.key ? ' ← the key block' : ''}`));
    (T.play || []).forEach((t) => L.push(`   ${t}`));
    if (id === 'knowsTooMuch') L.push(...Object.entries(MOTIVES).filter(([, m]) => m.side === 'leak').map(([k, m]) => `   - ${m.n} (${m.say ? howOf({ ...m.say, t: '…' }) : ''}): against « ${FORMS.contrast[k].f('You bet big', ROLES.accountant)} » · like « ${FORMS.match[k].f('You count fast', ROLES.accountant)} »`));
    L.push('   Each one’s emotion changes how it’s played: angry, silences are shorter (×0.6) and the voice sharp; sad, longer (×1.4), looking away; exhausted ×1.5.');
    L.push('', 'EFFECTS (what the audience gets; never written, they happen if the blocks are there)', ...T.effects.map((r) => `- ${RULES[r].n}: ${RULES[r].t}.`), '');
    L.push('DON’T', ...(T.history || []).map((h) => `- ${HIST[h].t}.`), ...(T.dont || []).map((t) => `- ${t}`));
    return L.join('\n');
  }
  // the context of a scene, as text (what is given with the technique, and nothing else)
  function context(seed, d, before, extra) {
    const W = world(seed), S = before && before.length ? play(seed, before).final : state0(W), V = views(S, W), L = [], A = d.act && W.act(d.act);
    if (extra && extra.context) L.push(`WHY HERE, WHY NOW: ${extra.context}`);
    const people = [d.P, d.Q, ...(d.Z || [])].map((id) => { const p = W.person(id), h = (d.moods && d.moods[id]) || p.mood || 'relaxed', ag = extra && extra.agenda && extra.agenda[id];
      return `- ${p.name}${p.role ? ` (${W.role(p.role).noun})` : ''}, ${h}${p.captive ? ', held (can’t leave)' : ''}${p.side ? `, side ${p.side}` : ''}.${ag ? ` Wants here: ${ag}.` : ''} Reasons: ${(p.motives || []).map((m) => `${MOTIVES[m.m].side === 'hide' ? 'to hide' : 'to let it slip'}: ${MOTIVES[m.m].n}${m.on && W.info(m.on) ? ` (about: ${W.info(m.on).v})` : ''}${because(m.because)}`).join('; ') || 'none'}.`; });
    L.push(`PLACE: ${W.place(d.place).n}${A ? ` · activity: ${A.n}` : ''}.`, 'PEOPLE:', ...people, 'WHAT IS TRUE:');
    for (const i of W.infos) L.push(`- ${i.v} (kind: ${i.kind}${i.detail ? `; exact detail: ${Object.values(i.detail).join(' / ')}` : ''}) — who knows: ${Object.keys(V.knows).filter((p) => V.knows[p].includes(i.id)).map((p) => W.name(p)).join(', ') || 'nobody'}; the audience: ${pub(S, i.id) ? 'knows' : 'doesn’t know'}.`);
    for (const e of W.events) L.push(`- Event: ${W.name(e.who)} ${e.did}${e.when ? ` (${e.when})` : ''}${e.trace ? `; trace: ${e.trace}` : ''} — the audience: ${pub(S, e.id) ? 'saw it' : 'didn’t see it'}.`);
    if (V.knowsThat.length) L.push('ALREADY HAPPENED:', ...V.knowsThat.map((k) => { const [q, p, x] = k.split('|'); return `- ${W.name(q)} knows that ${W.name(p)} knows ${thatOf(W, x)}.`; }));
    if (d.objectives && d.objectives.length) L.push('WHAT THE SCENE MUST DO:', ...d.objectives.map((o) => `- ${OBJECTIVES[o.k].t(W, o)}`));
    if (A && Object.keys(A.moves || {}).length) L.push(`POSSIBLE MOVES IN ${A.n.toUpperCase()}: ${Object.values(A.moves).map((c) => `« ${c.say} »${c.trait ? ` (${W.trait(c.trait[0])[c.trait[1] > 0 ? 0 : 1]}${c.clear === 1 ? ', but ambiguous' : ''})` : ' (no trait)'}`).join(', ')}.`);
    return L.join('\n');
  }
  const TASK = 'YOUR TASK: write the scene (8 to 12 beats) using this technique, if it applies here. One beat per line: [who] line or action · (silence in seconds, look, face). Short, natural lines. Then, in 2 lines: which REQUIRES condition holds, and why. If the technique doesn’t apply here, don’t write it: say which condition is missing and what would make it work.';
  function prompt(id, seed, d, before, extra) { return `${isolate(id)}\n\n—— THE SCENE ——\n${context(seed, d, before, extra)}\n\n${TASK}`; }

  const api = { version: 'core · 07/12 (English; was noyau v2)', SILENCES, SILENCE_BY_FEELING, silenceOf, whyOf, GAZES, CUTOFF, WORDS, TIMING, VOLUME, GESTURES, TYPED, SAID_AS, howOf, STAKES, VALUES, COSTS, wouldOf, dodgeOf, SURE, TORN, MINOR, FAR, TYPES, CATS, BLOCKS, CONDS, RULES, TECHS, HIST, OBJECTIVES, GOALS, GOAL_IC, PLACES, ACTS, ROLES, TRAITS, LINES, DODGES, FACES, EMOTIONS, TONES, FORMS, BRIDGE_N,
    KINDS, MOTIVES, LOOP_IC, accepts, line, condLabel, world, state0, SURE_B, SUSPECT_MIN, TRUSTS_MIN, READS, WONDER0, QUALITIES, EV_ACTS, INTERPRET, CONVICTIONS, believe, holds, rowOf, views, claimText, bridgeOf, play, apply, goalsOf, trySlot, build, finish, isolate, context, prompt, TASK, sayOf, thatOf, deepOf };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CORE = api;
})(typeof window !== 'undefined' ? window : globalThis);

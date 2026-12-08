// ---- 📍 The test of each finished place (07/12): ALL that can happen there, in a scene written the way the AI writes it —
// blocks of the core, no pose names, no camera. The place does the rest (places.js: seats, the look rule, the poses, the
// camera, the sounds). Played with real pose sheets (the game's: Justin's car sheet, the pirate's and Justin's counter sheets).
// Justin (07/12): « a test of ALL the things that can happen there + test with pose sheets (tavern = beers for examples) ».
// The same two scenes as the game's Test · voiture and Test · pirate (tests.js), retold in blocks.
(function (root) {
  'use strict';
  // a line said (the core's « says » needs a line of the world: the text is kept in the world's lines)
  function build(people, rows) {
    const lines = {}; let n = 0;
    const blocks = rows.map((r) => {
      if (r[0] === 'says') { const [, who, to, t, j] = r; n += 1; lines[`l${n}`] = { t, touches: [] }; return { b: 'says', s: { who, to, line: `l${n}` }, t, ...(j ? { j } : {}) }; }
      if (r[0] === 'does') { const [, who, action, to] = r; return { b: 'does', s: { who, action, ...(to ? { to } : {}) } }; }
      if (r[0] === 'hears') return { b: 'happens', s: { sound: r[1] } };
      if (r[0] === 'looks') return { b: 'looks', s: { who: r[1], to: r[2] } };
      if (r[0] === 'silent') return { b: 'silent', s: { who: r[1] }, ...(r[2] ? { j: r[2] } : {}) };
      if (r[0] === 'starts') return { b: 'starts', s: { who: r[1], act: r[2] } };
      return null;
    }).filter(Boolean);
    return { world: { people, infos: [], events: [], lines }, blocks };
  }

  // ---------------------------------------------------------------- the car: Justin drives his brother Sam home, 2 a.m.
  const car = build([{ id: 'justin', name: 'Justin', mood: 'relaxed' }, { id: 'sam', name: 'Sam', mood: 'cold' }], [
    ['starts', 'justin', 'driving'],
    ['hears', 'blinker'],
    ['says', 'justin', 'sam', 'You want music?'],
    ['says', 'sam', 'justin', 'No.', { look: 'away' }],                 // out of his window
    ['says', 'justin', 'sam', 'Mom thinks you’re at my place.'],
    ['looks', 'sam', 'justin'],
    ['says', 'sam', 'justin', 'You told her that?'],
    ['says', 'justin', 'sam', 'I didn’t tell her anything.'],
    ['does', 'sam', 'closesUp'],
    ['says', 'sam', 'justin', 'You’re not gonna ask.'],
    ['says', 'justin', 'sam', 'Nope.'],
    ['hears', 'rain'],
    ['does', 'sam', 'headInHands'],
    ['says', 'sam', 'justin', 'I hit him.'],
    ['looks', 'justin', 'sam'],                                          // the one time he turns
    ['says', 'justin', 'sam', 'Your hand?'],
    ['does', 'sam', 'looksOut'],
    ['says', 'sam', 'justin', 'It’s fine.'],
    ['hears', 'siren'],
    ['does', 'justin', 'looksOut'],
    ['does', 'justin', 'pullOver'],
    ['does', 'justin', 'headInHands'],
    ['says', 'sam', 'justin', 'Say something.'],
    ['says', 'justin', 'sam', 'You go home.'],
    ['says', 'justin', 'sam', 'You shower.'],
    ['says', 'justin', 'sam', 'And you were at my place all night.'],
    ['does', 'sam', 'getsOut'],
    ['hears', 'horn'],
    ['does', 'justin', 'closesUp'],
    ['does', 'sam', 'getsIn'],
    ['says', 'sam', 'justin', 'Drive.'],
    ['does', 'justin', 'setOff'],
    ['does', 'justin', 'drive'],
  ]);
  car.scene = { id: 'car', n: 'The car · all it can do', place: 'car', variant: 'city_night', here: ['justin', 'sam'], seats: { driver: 'justin', passenger: 'sam' }, blocks: car.blocks };
  car.sprites = { justin: 'justin', sam: 'justin' };   // Sam = Justin again for now (only Justin has the car sheet), like the game's test

  // ---------------------------------------------------------------- the counter: the pirate and Bones drink; Justin sits down
  // between them (the middle stool looks both ways: toward the pirate, nearer the camera; away, at Bones, further back)
  const bar = build([{ id: 'pirate', name: 'The pirate', mood: 'relaxed' }, { id: 'justin', name: 'Justin', mood: 'relaxed' }, { id: 'bones', name: 'Bones', mood: 'relaxed' }], [
    ['starts', 'pirate', 'drinking'],
    ['hears', 'door'],
    ['does', 'justin', 'sitsDown'],
    ['does', 'justin', 'orders'],
    ['says', 'pirate', 'justin', 'Three years I kept that stool warm.'],
    ['says', 'pirate', 'justin', 'Not for just anyone.', { look: 'away' }],   // to the counter, not to him
    ['says', 'justin', 'pirate', 'You’ve got the wrong person.'],
    ['does', 'pirate', 'laughs'],
    ['says', 'pirate', 'justin', 'They all say that.'],
    ['does', 'pirate', 'slidesMug', 'justin'],
    ['says', 'pirate', 'justin', 'Your mug. Drink.'],
    ['does', 'justin', 'drinks'],
    ['says', 'bones', 'justin', 'He’s telling the truth, kid.', { face: 'smile' }],
    ['hears', 'crowd'],
    ['says', 'pirate', 'justin', 'The captain’s dead.', { face: 'angry' }],
    ['does', 'justin', 'stares'],
    ['silent', 'justin', { sil: 1600, how: 'says nothing' }],
    ['says', 'justin', 'pirate', 'And he left you a ship.', { face: 'angry' }],
    ['says', 'bones', 'pirate', 'Easy.', { face: 'angry' }],
    ['looks', 'pirate', 'justin'],
    ['does', 'justin', 'smiles'],
    ['says', 'pirate', 'justin', 'He left US a ship.', { face: 'smile' }],
    ['does', 'pirate', 'toasts', 'justin'],
    ['does', 'justin', 'toasts', 'pirate'],
    ['does', 'bones', 'toasts', 'justin'],
    ['hears', 'glass'],
    ['does', 'bones', 'slumps'],
    ['hears', 'bell'],
    ['says', 'justin', 'pirate', 'Midnight, on the dock.'],
    ['does', 'justin', 'getsUp'],
  ]);
  bar.scene = { id: 'bar', n: 'The counter · all it can do', place: 'bar', variant: 'tavern_night', here: ['pirate', 'bones'], seats: { s1: 'pirate', s2: 'justin', s3: 'bones' }, blocks: bar.blocks };
  bar.sprites = { pirate: 'pirate', justin: 'justin', bones: 'pirate' };   // Bones = the pirate again for now (his sheets have bar_to_flirt)

  const api = { car, bar };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PLACES_TESTS = api;
})(typeof window !== 'undefined' ? window : globalThis);

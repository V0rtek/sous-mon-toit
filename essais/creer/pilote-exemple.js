// ---- An example for the pilot (06/12; English 07/12), WRITTEN BY CLAUDE (Opus, in the chat), NOT BY THE SYSTEM. It has the exact
// shape of the two answers the model must return (r1: the story and the world; r2: the first 2 scenes in blocks). It serves two
// things: the tests (the conversion to blocks, played by the core) and the « 📄 The example » button (the whole path, no key).
(function (root) {
  const idea = 'On the night of his restaurant’s thirtieth anniversary, the chef’s daughter comes back. The new dishwasher hides who he used to be.';
  const r1 = {
    title: 'Thirty years',
    logline: 'On the night of Marc’s restaurant’s thirtieth anniversary, his daughter Nadia comes back and recognizes the dishwasher: the lawyer of the man who ruined her father.',
    conflict: { a: 'You repair in silence: saying the fault makes the people you love pay for it.', b: 'A repair that hides is a second betrayal.', who_a: 'yanis', who_b: 'nadia' },
    people: [
      { id: 'marc', name: 'Marc', age: 61, look: 'Head chef, tall, round belly, short white beard, stained white chef’s jacket, a towel on the shoulder.', mood: 'elated',
        wants: 'the thirtieth anniversary night to be perfect', hides: 'the restaurant closes at the end of the month',
        motives: [{ m: 'protect', on: 'i_closing', because: 'Nadia just came back: he doesn’t want her back for an ending' }] },
      { id: 'yanis', name: 'Yanis', age: 38, look: 'Slim, black hair pulled back, sharp jaw, a soaked dishwasher’s apron over a white shirt ironed too well.', mood: 'anxious',
        wants: 'to pay Marc back without him knowing where the money comes from', hides: 'he defended the man who ruined Marc',
        motives: [{ m: 'shame', on: 'i_trial', because: 'he won that trial, and Marc lost everything' }, { m: 'need', because: 'deep down, he would like Marc to know, and forgive him' }] },
      { id: 'nadia', name: 'Nadia', age: 33, look: 'Short curly hair, grey city coat, leather bag, no makeup, the look of someone who counts the exits.', mood: 'cold',
        wants: 'to know why this man is here before telling her father', hides: 'she knows who Yanis is',
        motives: [{ m: 'strategy', on: 'i_trial', because: 'if she says it too early, Yanis leaves, and she’ll never know what he wants' }, { m: 'test', because: 'she wants to see if he lies' }] },
    ],
    roles: {},
    traits: {},
    places: {
      kitchen: { n: 'The kitchen, after the rush', acts: ['dishes'], canLeave: true, decor: 'A small, warm restaurant kitchen at night after service: steel counters, steam, a dish pit, a staff locker, string lights for an anniversary.' },
      room: { n: 'The empty dining room, after service', acts: ['cards', 'meal'], canLeave: true, decor: 'An empty bistro dining room at night, chairs up on most tables, one table lit with a candle and a deck of cards, a banner « 30 years ».' },
    },
    activities: {
      dishes: { n: 'the dishes', setup: '{Q} rolls up the sleeves at the sink.', plays: '{Q} washes.', nudge: 'The pans are left.',
        moves: {
          sorts: { say: 'You sort the knives by size', see: '{Q} lines the knives up, from the smallest to the biggest.', trait: 'precision', sign: 1, clear: 2 },
          fast: { say: 'You go fast', see: '{Q} goes through the plates without looking up.', trait: 'patience', sign: -1, clear: 1 },
        } },
    },
    infos: [
      { id: 'i_lawyer', about: 'yanis', kind: 'identity', role: 'lawyer', v: 'Yanis was a lawyer', that: 'that Yanis was a lawyer', shows: 'In Yanis’s locker, under the apron: a lawyer’s robe, folded.' },
      { id: 'i_trial', about: 'yanis', kind: 'secret', v: 'Yanis defended the man who ruined Marc, ten years ago', that: 'that Yanis defended the man who ruined Marc',
        q: 'Why is a former lawyer washing dishes at Marc’s?', next: 'Will Marc find out who Yanis is?', touches: 'marc' },
      { id: 'i_closing', about: 'marc', kind: 'secret', v: 'the restaurant closes at the end of the month', that: 'that the restaurant closes at the end of the month', known: ['yanis'],
        q: 'What is Marc hiding, tonight?', next: 'Will Nadia find out?', touches: 'nadia' },
    ],
    events: [
      { id: 'e_article', who: 'nadia', did: 'kept the article about the trial, with the photo of the defense lawyer', when: 'ten years ago', gives: ['i_lawyer'], betrays: ['i_trial'],
        trace: 'The yellowed newspaper clipping, in Nadia’s wallet: « Restaurant owner loses his case ». In the photo, Yanis, in a robe.' },
    ],
    scenes: [
      { id: 'sc1', n: 'Thirty years', place: 'kitchen', who: ['marc', 'yanis', 'nadia'], summary: 'Marc celebrates the restaurant’s thirty years with his dishwasher. Nadia comes back after ten years; the audience sees the lawyer’s robe in Yanis’s locker.', keeps: 'Who is the dishwasher, really?' },
      { id: 'sc2', n: 'A hand', place: 'room', who: ['marc', 'yanis', 'nadia'], summary: 'After service, Marc gets the cards out. Yanis bluffs too well; Nadia lets him know you can tell he’s a lawyer. He asks how she knows; she doesn’t answer.', keeps: 'How does Nadia know? And what does she want from him?' },
      { id: 'sc3', n: 'The wallet', place: 'room', who: ['nadia'], summary: 'Alone, Nadia rereads the newspaper clipping. The audience understands: Yanis made Marc lose.', keeps: 'Will she tell her father?' },
      { id: 'sc4', n: 'The letter', place: 'kitchen', who: ['yanis', 'marc'], summary: 'Yanis slips an envelope of money into the till. Next to it, Marc finds the bank’s letter: the restaurant closes.', keeps: 'Will Marc take the money without knowing where it comes from?' },
      { id: 'sc5', n: 'What we owe', place: 'room', who: ['nadia', 'yanis'], summary: 'Nadia corners Yanis: she knows everything. He asks her to stay quiet, long enough to save the restaurant.', keeps: 'Is Yanis’s silence a repair or a cowardice?' },
      { id: 'sc6', n: 'The toast', place: 'room', who: ['marc', 'nadia', 'yanis'], summary: 'Marc raises a toast to his dishwasher, « the only one who never lied to me ». Nadia must choose: speak, or drink.', keeps: 'What will Nadia say?' },
    ],
  };
  const r2 = {
    scenes: [
      { id: 'sc1', n: 'Thirty years', place: 'kitchen', here: ['marc', 'yanis'], moods: { marc: 'elated', yanis: 'anxious' },
        objectives: [{ k: 'show', info: 'i_lawyer' }],
        goals: { marc: { k: 'keep', act: 'dishes' } },
        blocks: [
          { b: 'starts', s: { who: 'yanis', act: 'dishes' } },
          { b: 'says', s: { who: 'marc', to: 'yanis' }, t: 'Thirty years, tonight.', touches: ['time'], j: { how: 'raising his glass', face: 'smile' } },
          { b: 'says', s: { who: 'yanis', to: 'marc' }, t: 'Congratulations, chef.', touches: [], j: { how: 'without looking up', face: 'neutral' } },
          { b: 'plays', s: { who: 'yanis', move: 'sorts' } },
          { b: 'arrives', s: { who: 'nadia' } },
          { b: 'says', s: { who: 'marc', to: 'nadia' }, t: 'Nadia?', touches: [], j: { sil: 1400, how: 'puts his glass down', face: 'neutral' } },
          { b: 'says', s: { who: 'nadia', to: 'marc' }, t: 'Happy anniversary, Dad.', touches: [], j: { how: 'without coming closer', face: 'cold' } },
          { b: 'looks', s: { who: 'nadia', to: 'yanis' } },
          { b: 'sees', s: { who: 'public', fact: 'i_lawyer' } },
          { b: 'says', s: { who: 'marc', to: 'nadia' }, t: 'Yanis. My dishwasher.', touches: [] },
          { b: 'says', s: { who: 'marc', to: 'nadia' }, t: 'The best I’ve ever had.', touches: [], j: { how: 'a hand on his shoulder', face: 'smile' } },
          { b: 'says', s: { who: 'yanis', to: 'nadia' }, t: 'Evening.', touches: [], j: { sil: 900, how: 'hands in the water', face: 'embarrassed' } },
          { b: 'feels', s: { who: 'yanis', emotion: 'scared' } },
        ] },
      { id: 'sc2', n: 'A hand', place: 'room', here: ['marc', 'yanis', 'nadia'], moods: { nadia: 'cold', marc: 'elated' },
        objectives: [{ k: 'open', loop: 'source', info: 'i_lawyer' }, { k: 'tease', info: 'i_trial' }],
        goals: { nadia: { k: 'unsettle', who: 'yanis' }, yanis: { k: 'source', info: 'i_lawyer', from: 'nadia' }, marc: { k: 'keep', act: 'cards' } },
        blocks: [
          { b: 'starts', s: { who: 'marc', act: 'cards' } },
          { b: 'joins', s: { who: 'yanis', to: 'marc' } },
          { b: 'accepts', s: { who: 'marc' } },
          { b: 'joins', s: { who: 'nadia', to: 'marc' } },
          { b: 'accepts', s: { who: 'marc' } },
          { b: 'says', s: { who: 'marc', to: 'nadia' }, t: 'Like before.', touches: ['time'], j: { how: 'dealing', face: 'smile' } },
          { b: 'plays', s: { who: 'yanis', move: 'bluff' } },
          { b: 'letsSlip', s: { who: 'nadia', to: 'yanis', info: 'i_lawyer', tone: 'low' } },
          { b: 'asksHow', s: { who: 'yanis', to: 'nadia', info: 'i_lawyer', tone: 'low' } },
          { b: 'silent', s: { who: 'nadia' } },
          { b: 'dodges', s: { who: 'nadia', dodge: 'back' } },
          { b: 'looks', s: { who: 'yanis', to: 'nadia' } },
          { b: 'says', s: { who: 'marc', to: 'yanis' }, t: 'So? You in?', touches: [], j: { how: 'seeing nothing', face: 'smile' } },
        ] },
    ],
  };
  const api = { idea, r1, r2, by: 'Claude (Opus), in the chat: not the system' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE_EXEMPLE = api;
})(typeof window !== 'undefined' ? window : globalThis);

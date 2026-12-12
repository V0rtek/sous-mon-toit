// ---- 🧩 The worlds and scenes of the editor (07/12, English; was noyau-cas.js). All C (my proposal) except Stranger's Pawn
// (the park, J). A world = people, infos (what kind, about whom, who knows), events (how one knows). A story = linked scenes,
// played in order on that world: what a scene opens, the next one receives.
// The blocks come from core.js. s = the slots; t = a line written by hand; j = how it's played, written by hand.
(function (root) {
  // the faces (for the minivid): images of the repo, not the game's story
  const G = {
    husband: { img: 'julian/listen', poses: { cold: 'julian/cold', smirk: 'julian/smirk', talk: 'julian/talk' } },
    j: { img: 'kai/listen', poses: { talk: 'kai/explaining', think: 'kai/thinking', scared: 'kai/surprised' } },
    sophia: { img: 'melissa/listen', poses: { talk: 'melissa/explaining', think: 'melissa/thinking' } },
    ray: { img: 'h_ray/listen', h: 0.74 }, justin: { img: 'justin/listen', poses: { talk: 'justin/explaining', think: 'justin/thinking' } },
    theo: { img: 'leo/listen', poses: { talk: 'leo/explaining', think: 'leo/thinking' } }, sam: { img: 'brooke/thinking', poses: { talk: 'brooke/drunk_talk', smile: 'brooke/drunk_smile' } },
  };
  // for a person added by hand
  const FACES = ['alex/smirk', 'cam/awkward', 'diane/listen', 'ruby/listen', 'dan/stand', 'suit/listen', 'isa_noir/listen', 'justin_b/listen', 'isa_nuit/listen', 'isa_or/listen', 'james/listen', 'melissa/listen', 'leo/listen', 'kai/listen'];

  // The park (Stranger's Pawn). J sees Sophia, the husband's wife, on Tuesdays. The husband knows. J doesn't know he knows.
  // Nobody in the audience knows anything at the start: what the audience knows comes from the scenes.
  const PARK = {
    n: 'The park (Stranger’s Pawn)',
    people: [
      { id: 'husband', name: 'the husband', mood: 'cold', motives: [
        { m: 'strategy', on: 'i_husband_knows', because: 'he wants it to stop without a scene, and to catch J off guard', by: 'C' },
        { m: 'doubt', because: 'he wants J to feel someone knows, without knowing what', by: 'C' } ] },
      { id: 'j', name: 'J', mood: 'relaxed', role: 'pharmacist', motives: [{ m: 'shame', on: 'i_tuesdays', because: 'Sophia is married', by: 'C' }] },
      { id: 'sophia', name: 'Sophia', mood: 'anxious', motives: [] },
    ],
    infos: [
      { id: 'i_pharma', about: 'j', kind: 'identity', role: 'pharmacist', v: 'J is a pharmacist', that: 'that J is a pharmacist', shows: 'Behind the counter, J, in a white coat. The badge: « pharmacist ».', by: 'C' },
      { id: 'i_tuesdays', about: 'j', kind: 'link', v: 'J sees Sophia, the husband’s wife, on Tuesdays', that: 'that J sees Sophia on Tuesdays', known: ['sophia'], detail: { time: 'Tuesday is sacred.' },
        shows: 'Tuesday, after closing. Sophia comes in. J pulls the blind down behind her.', q: 'Who is Sophia, to J?', by: 'C' },
      { id: 'i_husband_knows', about: 'husband', kind: 'secret', v: 'the husband knows, about J and Sophia', that: 'that the husband knows, about J and Sophia', q: 'Does the husband know, about J and Sophia?', next: 'Will J understand that the husband knows?', touches: 'j', by: 'C' },
    ],
    events: [
      { id: 'e_followed', who: 'husband', did: 'followed Sophia one Tuesday, then J to the pharmacy', when: 'three weeks ago', gives: ['i_pharma', 'i_tuesdays'], betrays: ['i_husband_knows'],
        trace: 'a grey car, parked across from the pharmacy, two Tuesdays in a row', by: 'C' },
    ],
  };
  // The 4 linked scenes: section 5 of « En blocs », remade as blocks placed by hand.
  const PARK_SCENES = [
    { id: 'sc1', n: 'The pharmacy, a Tuesday evening', place: 'pharmacy', here: ['j'], objectives: [{ k: 'show', info: 'i_pharma' }, { k: 'show', info: 'i_tuesdays' }],
      blocks: [
        { b: 'starts', s: { who: 'j', act: 'counter' } },
        { b: 'sees', s: { who: 'public', fact: 'i_pharma' } },
        { b: 'arrives', s: { who: 'sophia' } },
        { b: 'sees', s: { who: 'public', fact: 'i_tuesdays' } },
      ] },
    { id: 'sc2', n: 'The park, the chess game', place: 'park', here: ['j'], objectives: [{ k: 'open', loop: 'source', info: 'i_pharma' }, { k: 'tease', info: 'i_husband_knows' }],
      goals: { husband: { k: 'unsettle', who: 'j' }, j: { k: 'source', info: 'i_pharma', from: 'husband' } },
      blocks: [
        { b: 'starts', s: { who: 'j', act: 'chess' } },
        { b: 'arrives', s: { who: 'husband' } },
        { b: 'joins', s: { who: 'husband', to: 'j' } },
        { b: 'accepts', s: { who: 'j' } },
        { b: 'plays', s: { who: 'j', move: 'attack' } },
        { b: 'letsSlip', s: { who: 'husband', to: 'j', info: 'i_pharma' } },
        { b: 'asksHow', s: { who: 'j', to: 'husband', info: 'i_pharma' } },
        { b: 'silent', s: { who: 'husband' } },
        { b: 'dodges', s: { who: 'husband', dodge: 'auto' } },
      ] },
    { id: 'sc3', n: 'Outside the pharmacy, a Tuesday', place: 'street', here: ['j'], objectives: [{ k: 'reveal', loop: 'source', info: 'i_pharma' }],
      blocks: [
        { b: 'starts', s: { who: 'j', act: 'wait' } },
        { b: 'sees', s: { who: 'public', fact: 'e_followed' } },
        { b: 'arrives', s: { who: 'sophia' } },
      ] },
    { id: 'sc4', n: 'The park, the week after', place: 'park', here: ['j'], objectives: [{ k: 'tease', info: 'i_husband_knows' }],
      blocks: [
        { b: 'starts', s: { who: 'j', act: 'chess' } },
        { b: 'arrives', s: { who: 'husband' } },
        { b: 'joins', s: { who: 'husband', to: 'j' } },
        { b: 'accepts', s: { who: 'j' } },
        { b: 'plays', s: { who: 'j', move: 'defend' } },
        { b: 'says', s: { who: 'j', to: 'husband', line: 'week' }, t: 'I can’t come back this week.' },
        { b: 'letsSlip', s: { who: 'husband', to: 'j', info: 'i_tuesdays' } },
        { b: 'silent', s: { who: 'j' }, j: { sil: 2200, how: 'stops moving', face: 'afraid' } },
      ] },
  ];

  // The tavern: Ray was at his brother's trial; Justin testified there, ten years ago. Justin doesn't know Ray.
  const TAVERN = {
    n: 'The tavern (Ray and Justin)',
    people: [
      { id: 'ray', name: 'Ray', mood: 'anxious', motives: [
        { m: 'strategy', on: 'i_ray_brother', because: 'he is planning something; if Justin knows who he is, he leaves', by: 'C' },
        { m: 'slip', because: 'he has thought about it for ten years: it comes out by itself', by: 'C' } ] },
      { id: 'justin', name: 'Justin', mood: 'relaxed', motives: [] },
    ],
    infos: [
      { id: 'i_witness', about: 'justin', kind: 'past', v: 'Justin came here ten years ago (he testified against a man arrested in this tavern)', that: 'that Justin came here ten years ago', detail: { time: 'Ten years.' }, by: 'C' },
      { id: 'i_ray_brother', about: 'ray', kind: 'secret', v: 'Ray is the brother of the man Justin had convicted', that: 'that Ray is the brother of the man Justin had convicted', q: 'Who is Ray, to Justin?', next: 'Will Justin understand who Ray is?', touches: 'justin', by: 'C' },
    ],
    events: [
      { id: 'e_trial', who: 'ray', did: 'was at his brother’s trial, at the back of the room, when Justin testified', when: 'ten years ago', gives: ['i_witness'], betrays: ['i_ray_brother'], witnesses: [],
        trace: 'the trial report in the paper, with a photo of the room', by: 'C' },
    ],
  };
  const TAVERN_SCENES = [
    { id: 't1', n: 'The tavern, the dice', place: 'tavern', here: ['justin'], objectives: [{ k: 'open', loop: 'source', info: 'i_witness' }, { k: 'tease', info: 'i_ray_brother' }],
      blocks: [
        { b: 'starts', s: { who: 'justin', act: 'dice' } },
        { b: 'arrives', s: { who: 'ray' } },
        { b: 'joins', s: { who: 'ray', to: 'justin' } },
        { b: 'accepts', s: { who: 'justin' } },
        { b: 'says', s: { who: 'justin', to: 'ray', line: 'longtime' } },
        { b: 'letsSlip', s: { who: 'ray', to: 'justin', info: 'i_witness' } },
        { b: 'asksHow', s: { who: 'justin', to: 'ray', info: 'i_witness' } },
        { b: 'silent', s: { who: 'ray' } },
        { b: 'dodges', s: { who: 'ray', dodge: 'auto' } },
      ] },
  ];

  // The car: Theo loves Sam, Sam doesn't know. The audience knows.
  const CAR = {
    n: 'The car (Theo and Sam)',
    people: [
      { id: 'theo', name: 'Theo', mood: 'anxious', motives: [
        { m: 'shame', on: 'i_love', because: 'Sam is his best friend; he is afraid of breaking everything', by: 'C' },
        { m: 'need', on: 'i_love', because: 'he can’t stay quiet anymore', by: 'C' } ] },
      { id: 'sam', name: 'Sam', mood: 'relaxed', motives: [] },
    ],
    infos: [{ id: 'i_love', about: 'theo', kind: 'link', v: 'Theo is in love with Sam', that: 'that Theo is in love with Sam', q: 'Who does Theo love?', next: 'Will Theo tell Sam?', touches: 'sam', public: true, by: 'C' }],
    events: [],
  };
  const CAR_SCENES = [
    { id: 'v1', n: 'Sam’s car, at night', place: 'car', here: ['sam', 'theo'], objectives: [{ k: 'tease', info: 'i_love' }],
      blocks: [
        { b: 'starts', s: { who: 'sam', act: 'ride' } },
        { b: 'asks', s: { who: 'sam', to: 'theo', info: 'i_love' } },
        { b: 'silent', s: { who: 'theo' } },
        { b: 'dodges', s: { who: 'theo', dodge: 'auto' } },
      ] },
  ];

  // The fight (12/12, his example: « X sees [Y punching Z]. X = new belief: Y is dangerous. = influence behavior? »). All C.
  // The audience saw Marc shove Theo first; Ines only sees the punch. Same event, two beliefs: the irony is computed.
  const FIGHT = {
    n: 'The fight (beliefs)',
    people: [
      { id: 'ines', name: 'Ines', mood: 'relaxed', motives: [] },
      { id: 'theo', name: 'Theo', mood: 'relaxed', motives: [] },
      { id: 'marc', name: 'Marc', mood: 'angry', motives: [] },
    ],
    infos: [
      { id: 'i_debt', about: 'ines', kind: 'secret', v: 'Ines owes money to the wrong people', that: 'that Ines owes money to the wrong people', clear: 'I owe money. To the wrong people.' },
      { id: 'i_push', about: 'marc', kind: 'past', v: 'Marc shoved Theo first', that: 'that Marc shoved Theo first', of: 'e_push', clear: 'I shoved him first. He just hit back.' },
    ],
    events: [
      { id: 'e_push', who: 'marc', did: 'shoved Theo into the bar', act: 'pushes', to: 'theo', public: true, trace: 'Marc shoves Theo into the bar.', gives: [], betrays: [] },
      { id: 'e_hit', who: 'theo', did: 'punched Marc', act: 'hits', to: 'marc', cause: 'e_push', trace: 'Theo punches Marc. Marc goes down.', gives: [], betrays: [] },
    ],
  };
  const FIGHT_SCENES = [
    { id: 'f1', n: 'She only sees the punch', place: 'tavern', here: ['ines', 'theo', 'marc'], blocks: [
      { b: 'sees', s: { who: 'ines', fact: 'e_hit' } },
      { b: 'tells', s: { who: 'ines', to: 'theo', info: 'i_debt' } },
      { b: 'tells', s: { who: 'marc', to: 'ines', info: 'i_push' } },
      { b: 'tells', s: { who: 'ines', to: 'theo', info: 'i_debt' } },
    ] },
  ];
  const STORIES = [
    { id: 'park', n: 'The park · 4 linked scenes', world: PARK, scenes: PARK_SCENES, see: 'Section 5 of « En blocs », remade by hand: scene 2 opens 🔎 and ❓; scene 3 closes them (the audience sees the car) and ❓ becomes ⏳; scene 4 brings ⏳ back through another bridge (the echo), with irony instead of a question.' },
    { id: 'tavern', n: 'The tavern · Ray', world: TAVERN, scenes: TAVERN_SCENES, see: 'The bridge by echo: Justin says something vague, Ray gives the exact detail (« Ten years. »).' },
    { id: 'fight', n: 'The fight · beliefs', world: FIGHT, scenes: FIGHT_SCENES, see: 'Ines only sees the punch: she believes Theo is dangerous, won’t confide in him, is scared of him. The audience saw Marc start it: the irony. Marc admits it: disproved, and she confides.' },
    { id: 'car', n: 'The car · Theo', world: CAR, scenes: CAR_SCENES, see: 'No move in a ride: no bridge through a reputation. You can’t leave a moving car.' },
  ];
  const api = { G, FACES, STORIES, PARK, PARK_SCENES, TAVERN, TAVERN_SCENES, CAR, CAR_SCENES, FIGHT, FIGHT_SCENES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.CORE_CASES = api;
})(typeof window !== 'undefined' ? window : globalThis);

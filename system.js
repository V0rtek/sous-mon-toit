// ---- 🗺️ THE SYSTEM MAP (07/12). The registry of the system: one card per domain. The page: essais/creer/systeme.html
// (Écrire › 🗺️ System map). The method and the decisions: SYSTEME.md.
//
// Justin, 07/12: « Top = logic part c# like class (box) : below what still runs with texts / in other ways. » · « ur "One
// line" is banger and should be top text for every 33 » · « At the bottom… put an idea box for those that we won't generate
// yet… you put down some ideas like how would do it. »
//
// A card: no (stable number) · id · n · ic · cat · line (the one line, on top) · st ('✓' in the core and tested · '~' partly ·
// '✗' not in the core) · where (the code) · phases (FORGE-ORCHESTRATION.md § 4, A–G, or 'S' = the scene level) · logic (the
// class: what is pure logic; fields marked ✓ core · C my proposal · J his · 🗄️ was in an old engine) · text (what still runs as
// text: where, and what) · links (ids of other cards) · old (🗄️ what the old engines had, file + table) · ideas (the idea box:
// how I would do it, C) · ask (questions for him) · log (his decisions: { when, q }) · uses (what it is for, optional) ·
// merged (the card it went into; the stub keeps its number) · off (why it is set aside).
// Nothing here is validated unless it is in log. Cards are filled one domain per chat (« multiple chats needed »).
(function (root) {
  'use strict';
  const CATS = {
    world: { n: 'World: what is true', ic: '🌍', c: '#5ab0ff' },
    person: { n: 'Inside a person', ic: '🧠', c: '#c58af0' },
    lang: { n: 'The grammar: the other cards are written in it (working name: yours to pick)', ic: '🔤', c: '#7fb0ff' },
    scene: { n: 'The scene', ic: '🎬', c: '#ffd60a' },
    audience: { n: 'The audience', ic: '🎥', c: '#3ecf7a' },
    story: { n: 'The story, the episode', ic: '📖', c: '#ff9f0a' },
    prod: { n: 'Production', ic: '🎨', c: '#e59ad4' },
    make: { n: 'Making it', ic: '⚙️', c: '#9fb4c8' },
  };
  // FORGE-ORCHESTRATION.md § 4 (his text, 19/11; « I like the FORGE-ORCHESTRATION.md phases », 07/12)
  const PHASES = {
    A: { n: 'Understand the ingredients', q: 'who, what, where, what they want' },
    B: { n: 'Establish the truth', q: 'what really happened, who knows what' },
    C: { n: 'The dramatic engine', q: 'which desires can’t coexist, and push' },
    D: { n: 'The destination', q: 'the climax: the choice, its price' },
    E: { n: 'The audience’s journey', q: 'what they know, suspect, wait for' },
    F: { n: 'The story sequence', q: 'which moment causes which' },
    G: { n: 'Acts and episodes', q: 'where each moment falls' },
    S: { n: 'The scene', q: 'what happens right now (level 3)' },
  };

  const D = [
    // ================================================================= WORLD
    { no: 1, id: 'person', n: 'Person', ic: '👤', cat: 'world', st: '~', where: 'core.js world(): people', phases: ['A'],
      line: 'Who they are, what they want, what they hide, and why.',
      logic: `class Person {
  string        Name;          // "Nora"                                   ✓ core
  Emotion       Mood;          // at the start of the scene                ✓ core · minivid (face, silences)
  Role?         Job;           // "pharmacist" → Reputation                ✓ core · the 🌉 bridge
  List<Reason>  Reasons;       // shame (hide), sowing doubt (let slip)… → #9   ✓ core
  bool          Captive;       // held: can't leave                        ✓ core · condition canLeave
  string        Side;          // a or b, when there are two groups        ✓ core (R9)
  Mind          Mind;          // what they have in mind NOW → #17         ~ core (goals only)
  // NOT in the core:
  Wound         Wound;         // → #11
  Voice         Voice;         // → #12
  // their knowledge is NOT here: it is rows of Belief (#21), like a database join
}`,
      text: ['pilote.js FORMAT1: wants, hides, look, age (text the AI writes; the core doesn’t read wants / hides)'],
      links: ['reasons', 'emotion', 'wound', 'voice', 'mind', 'knowledge', 'link', 'reputation'],
      old: ['forge.js PILLARS (who they are on screen: chef, charmer, dangerous…) · FLAWS', 'fils.js TRAITS (dares, violence, grudge…) · GROW · BASCULE (losing what they loved changes them)', 'blocs.js PERSOS'],
      ideas: ['Personality (07/12, his words: « behaviors … are conditional and characters evolution is change of behavior »): 1-2 pillars + a flaw (the old Créer, forge.js:26) fill the leanings, the behaviors, the voice and the faces at once. See #12.', 'Person stays thin: an id that the other tables point to (Belief, Link, Reason, Mind). Like a database row.', 'People evolve between episodes (CLAUDE.md 26/11): a Person has a history of changes (event → what changed: a belief, a wound, a link). Episode n reads the state after episode n−1.'],
      log: [{ when: '07/12', q: '« in 1 Person would be crazy if we constantly had what they have in mind (conflicted between x and y, pure anger (binded by it), tries to find out x without y suspecting that she does…) »' }] },

    { no: 2, id: 'info', n: 'Info', ic: 'ℹ️', cat: 'world', st: '✓', where: 'core.js world(): infos · KINDS', phases: ['A', 'B'],
      line: 'A sentence that is true or false in the world: « Hugo is a pharmacist ».',
      logic: `class Info {
  Person   About;              // Hugo                                     ✓ core
  Kind     Kind;               // identity | habit | link | past | secret  ✓ core · KINDS: through which bridge it can come out
  string   Value;              // "Hugo is a pharmacist"                   ✓ core
  Role?    Job;                // when Kind = identity                     ✓ core
  Detail?  Detail;             // the exact time / place / person ("Ten years.")  ✓ core · the echo
  string   Question, Next;     // the audience's question; the outcome     ✓ core · loops
  bool     Public;             // the audience knows it from the start     ✓ core
  // NOT in the core:
  bool     True;               // false = a rumor, a lie, a wrong theory   C → needed by Belief (#21)
}`,
      text: [],
      links: ['knowledge', 'event', 'person', 'loops'],
      old: ['forge.js INFO_K (secret, mask, past, object) · INFOS', 'fils.js SECRET (the kinds a story hides first)', 'soustexte.js SORTES'],
      ideas: ['Add True (bool): « Nico killed Marc » can be false and still be believed. Today every info is true.'] },

    { no: 3, id: 'event', n: 'Event', ic: '📅', cat: 'world', st: '✓', where: 'core.js world(): events', phases: ['B'],
      line: 'What someone did, who saw it, what it taught them, what trace it left.',
      logic: `class Event {
  Person       Who;            // Nora                                     ✓ core
  string       Did;            // "followed him from the pharmacy"         ✓ core
  string       When;           // "ten years ago"                          ✓ core
  List<Info>   Gives;          // what the one who did it learned          ✓ core · condition knows
  List<Info>   Betrays;        // what it gives away if it is seen         ✓ core · R6
  List<Person> Witnesses;      //                                          ✓ core
  string       Trace;          // "the photo in her pocket": what can be shown  ✓ core · sees
  Line         Says;           // the source given: "Your sister told me." ✓ core · R11
  Info         Raises;         // the new question that source opens       ✓ core · R11
}`,
      text: [],
      links: ['info', 'knowledge', 'object', 'loops'],
      old: ['forge.js EVK (arrives, goes, did it, threatens)', 'orch.js TRACE · SEED (the seeds of a secret, its proof) · the exposure channels (orch.js l.88: search, encounter, tell, third party, misread, consequence, the cover’s trace)', 'fils.js MOMENTS (a moment of the past)'],
      ideas: ['The exposure channels of orch.js become the ways an Event makes a Belief: seen, told, found (a trace), misread (true trace, wrong belief).', 'From #11 (07/12, his yes): a wound is an event before the story (« his mother left on the boat »). It gives a belief (#21) and is the source of behaviors (#12).'] },

    { no: 4, id: 'link', n: 'Link', ic: '🔗', cat: 'world', st: '✗', where: '—', phases: ['A'],
      line: 'What two people are to each other, and what is unsaid between them.',
      logic: '',
      text: ['pilote.js FORMAT1: nothing typed (the AI may write it in wants / hides)'],
      links: ['person', 'knowledge', 'reasons'],
      old: ['forge.js RELS', 'fils.js LINK · LGROUPS (cause, knowing, between people, things) · ENDS (« same blood » ends a romance)', 'blocs.js LIENS'],
      ideas: ['class Link { Person A, B; Kind (family | love | ex | debt | rivals | accomplices…); bool Known (does the audience know it); Info? Secret; }', 'A condition reads it: « protect » as a reason to hide needs a Link to the one protected. Today it needs nothing.'] },

    { no: 5, id: 'place', n: 'Place', ic: '📍', cat: 'world', st: '~', where: 'places/places.js (the finished places: the car, the counter; page Écrire › 📍 Places) · core.js PLACES (the others)', phases: ['A'],
      line: 'Where it happens: why they stay, what is there, who can leave.',
      logic: `class Place {                         // a FUNCTION, not a genre: what it forces
  string            Name;               // "The kitchen" (never the state or the era)   ✓ core (fix: "The car, at night" → state)
  string            Forces;             // why they stay: "they live together"   C · read by the planner (#33)
  List<World>       Covers;             // modern, fantasy, any…: what the image can show   C · the picker refuses a western in the stone tavern
  List<Activity>    Activities;         //                                       ✓ core · condition actHere
  Exit              Exit;               // Free | Costly | Blocked, per role     C · replaces CanLeave (✓ core, one bool)
  bool              CanTouch;           // glass between them                    ✓ core · condition touch
  List<Spot>        Spots;              // at the counter, in the passage        🗄️ blocs.js (pharmacy + street = 1 place, 2 spots)
  List<Entrance>    Entrances;          // the door → outside: who can arrive    🗄️ blocs.js · the knock = the #1 opening event
  List<Thing>       Things;             // the stairs, the till: what a scene can use   🗄️ blocs.js
  Dictionary<Thing, Fact> Ordinary;     // the stairs → someone lives upstairs   🗄️ blocs.js · what the audience assumes
  Dictionary<Spot, List<Gesture>> Idle; // turns a coin, stares at the glass     🗄️ blocs.js
  List<string>      OffScreen;          // the cellar, a noise upstairs          🗄️ orch.js SPOTS
  List<State>       States;             // full | empty | broken · car: parked | moving   C
  List<Plate>       Plates;             // → #31 Images (wide, seated, standing) C · replaces Bg (✓ core, one image)
  // ✓ places.js (07/12), for the FINISHED places (the car, the counter): what the game's Test · voiture / Test · pirate did by hand
  List<Seat>        Seats;              // driver, passenger · s1…s4: who sits where (given, else the activity: driving → driver)   ✓ places
  List<Angle>       Angles;             // each seat on screen + the depth, near → far: THE LOOK RULE (further = « away », nearer = « toward »)   ✓ places
  List<Action>      Actions;            // pulls over, gets out, drinks, toasts: who, when (a state), what it changes, the pose, the sound   ✓ places + core « does »
  List<Sound>       Events;             // rain, a horn, the door: no audio yet = a gray subtitle   ✓ places + core « happens »
  List<Variant>     Variants;           // the same seats, another paint or outside (city at night · country road · highway by day)   ✓ places
  List<PoseSheet>   Sheets;             // the second angle, 6 cells + the references in order: style, layout, the prop (the mug)   ✓ places → #30
}
class State { string Name; bool Night; Exit? Exit; List<Interruption> Events; string Light; }
  // "the fridge door is open" belongs to the state « broken home »
// Exit, resolved in this order: the person's role (prisoner: Blocked; guard: Free) → the state (moving: Blocked) → the place
// Prop → leaves Place, goes to Object (#8): a thing with a history isn't the room's`,
      text: ['pilote.js FORMAT1 places: decor (to draw the background: text for the image model)', 'pilote.js prompts (07/12): « scenes 1 and 2 in a PLAYABLE place, pick its variant », « you never write a pose: does / looks / look away », « pull over first »: text the AI reads', 'Not representable yet: « the darkness hides the world » (why the fire plates need no surroundings): a rule for making the images, not a field'],
      links: ['activity', 'object', 'images', 'planner', 'episode'],
      old: ['blocs.js LIEUX (05/12): entrees, spots, acts (suivi), choses, ordinaire, idle, events, stage', 'orch.js SPOTS (off screen) · PROP (the object a debate turns around)', 'fils.js PLACES (the dock, the gambling den: places named in links)', 'forge.js / act.js DECORS'],
      ideas: ['The next places, one at a time with places/README.md (the checklist): the list of 07/12 (C, ideas only) — a modern home, a ship’s deck, the vessel (windows), open ground, a great stone hall, above the clouds, a fire at a cave’s mouth, a city rooftop, a manor. The counter needs a variant drawn by code to cover a western or today.', 'Order (the other chat, C): Entrances first (arrivals start the openings), then Things and Interruptions.', '« Costly » exit = leaving says something: an audience rule (walking out of a fight) still to write.'],
      log: [{ when: '12/12', q: '12/12: an event can happen IN the scene (block acts: hits, shoves, threatens, saves), typed { act, who, to, cause }; the cause is computed (the last act of the other toward them)' }, { when: '07/12', q: '« place example is sick » (the format; the content is still C)' }, { when: '07/12', q: '« keep place like that » (the other chat’s edits stay)' }, { when: '07/12', q: '« make locations with only what is necessary (only lines, very few rectangles (max 8 per decor)) and make it so AI can play characters in em and actually place em » · « we should stock somewhere the locations fully done and actually useable + a test of ALL the things that can happen there + test with pose sheets » → places/' }, { when: '07/12', q: '« dont redraw car, maybe add variants (2) of the location » → road_night, highway_day (tools/voiture_variantes.py)' }] },

    { no: 6, id: 'activity', n: 'Activity & moves', ic: '♟️', cat: 'world', st: '✓', where: 'core.js ACTS', phases: ['A', 'S'],
      line: 'What people do there (the pretext), and the trait each move shows.',
      logic: `class Activity {
  string   Name;               // "a game of chess"                        ✓ core
  Line     Invite, Accept;     // "A game?" · "Sure."                      ✓ core · blocks joins / accepts
  Line     Setup, Nudge;       // "{Q} sets up the pieces." · "Your move." ✓ core · dodge « back to the activity »
  Dictionary<string, Move> Moves;                                          // ✓ core
}
class Move {
  string   Say;                // "You take risks"                         ✓ core
  string   See;                // "brings the queen out on move three"    ✓ core · what the camera shows
  Trait?   Shows; int Sign;    // risk, +1 · null = shows nothing          ✓ core · the 🌉 bridge
  int      Clear;              // 2 clear · 1 can read otherwise           ✓ core · weak link
}`,
      text: [],
      links: ['place', 'reputation', 'block'],
      old: ['blocs.js ACTS.suivi: what the audience follows (whose turn · the glass that stays full · « where to, exactly? »)', 'soustexte.js ACTIVITES'],
      ideas: ['Bring back « what the audience follows » (suivi): a turn, a glass, an instruction. It gives the silences something to hang on.'] },

    { no: 7, id: 'reputation', n: 'Reputation', ic: '🏷️', cat: 'world', st: '✓', where: 'core.js ROLES · TRAITS (jobs only, today)', phases: ['A'],
      line: 'What people say about a thing (a job today; a family, a place, a person next), trait by trait: it decides which remark lands.',
      uses: ['TODAY, ONE USE, the bridge of « Knows too much »: Hugo counts the change fast; Nora knows he is a pharmacist (an event). « For a pharmacist, you count fast » lands only if counting fast is what people say FIRST about pharmacists (★★). « You know when to stop », for an accountant: refused, weak link. That is the accountant ↔ trait pairing.', 'The pilot’s story prompt lists the jobs and their reputation (JOBS), so the AI picks jobs whose reputation can be played.', 'NEXT (✓ 07/12, not built): any thing has one. « Victor never loses » (a person), « the bar where cops drink » (a place) → what the audience expects, so breaking it is a surprise (#25).'],
      logic: `class Role {
  string   A, Noun, Plural, At;// "a pharmacist", "behind the counter"     ✓ core
  Dictionary<Trait, int> Rep;  // caution +2 (said first), numbers +1, risk −2   ✓ core · bridge: only ±2 holds
}
class Trait { string Seen, Opposite; }   // "takes risks" / "avoids risk"  ✓ core`,
      text: [],
      links: ['activity', 'person'],
      old: ['soustexte.js ROLES · TRAITS'],
      ideas: ['Same class, Rep on any thing: class Reputation { Thing Of; Dictionary<Trait, int> Rep; } (a Role is one Thing among others).', 'A reputation broken on screen (« Victor loses ») = a reversal: it flips what the audience was sure of (#25).'],
      log: [{ when: '07/12', q: '« yes. remind why its there, for what its used (pt qu’il a plusieurs utilités, laquelle que je pense c’est ton association comptable avec trait pas trop en lien) »' }] },

    { no: 8, id: 'object', n: 'Object', ic: '📦', cat: 'world', st: '✗', where: '—', phases: ['A', 'F'],
      line: 'A thing with a history and a charge: who owns it, what it proves.',
      logic: '',
      text: ['Event.Trace is a string today (« the photo in her pocket »): an object as text'],
      links: ['event', 'place', 'threads'],
      old: ['fils.js THINGS (a letter, a ring, a key, a map…)', 'forge.js OBJ (an object’s sheet: 4 cells)', 'orch.js PROP (« a gun on the wall fires: never a new one ») · KEY (the detail only the culprit fits)'],
      ideas: ['class Object { string Name; Person Owner; Event Origin; List<Info> Proves; Place Where; }', 'A trace becomes an Object, so it can be planted (#25), carried, hidden, found.'] },

    // ================================================================= INSIDE A PERSON
    { no: 9, id: 'reasons', n: 'Reasons', ic: '🎯', cat: 'person', st: '✓', where: 'core.js MOTIVES', phases: ['A'],
      line: 'Why they hide (shame, protect…), and why it slips out anyway (arrogance, doubt…).',
      logic: `class Reason {
  Side     Side;               // hide | leak                              ✓ core
  Info?    On;                 // what it is about                         ✓ core
  string   Because;            // "it would ruin them"                     ✓ core
  Play     Play;               // how hiding is played: look down, 1.8 s, embarrassed   ✓ core · minivid
  Say      Say;                // how the leak is said: smiling            ✓ core · the 6 forms of the line
  Dodge    Exit;               // the dodge it leads to                    ✓ core
  bool     Attach;             // can make us care (shame, protect)        ✓ core · R5
}`,
      text: [],
      links: ['person', 'mind', 'technique'],
      old: ['soustexte.js MOTIFS', 'orch.js MOTIVE (why he did it, shown before the deed)'],
      ideas: [] },

    { no: 10, id: 'emotion', n: 'Emotion & tone', ic: '🌡️', cat: 'person', st: '✓', where: 'core.js EMOTIONS · TONES', phases: ['S'],
      line: 'How they feel and how they say it: it changes the silences, the face, the voice.',
      logic: `class Emotion { Face Face; float Silence; string Voice; string Shows; Look Look; }   // angry: ×0.6, sharp   ✓ core
class Tone    { string How; Face Face; Look Look; bool Low; }   // low: the others don't hear (R9)   ✓ core`,
      text: [],
      links: ['mind', 'staging', 'voice'],
      old: ['mise-data.js FACES · GESTS'],
      ideas: ['Mood vs Emotion (07/12, his question; C): mood = the scene’s background (from an event before, no target, slow: Ruby’s grief on a leash) · emotion = a spike caused by a block, aimed at someone, fades back to the mood (pain on the word « Amare »). Today one field does both, and EMOTIONS mixes moods (relaxed, exhausted, anxious) with emotions (angry, scared).', 'From #12 (07/12, C): the emotion gives the intensity (silences ×) and the face family; the voice (Shows) decides whether it shows. Hidden → calm face, the feeling in the inner line. Its « voice » field (sharp) stays the default for someone with no voice shift.', 'Mood today (07/12, checked in the code): the EFFECT is a fixed table (each emotion: silences ×, face, voice, look; core.js EMOTIONS → moodBeat, every beat of that person) · the CAUSE is picked: the AI in the pilot (call 1 per person, call 2 per scene start) or a 🌡️ feels block, never from an event. Fix: an event sets it (Amare died → Ruby sad), and it lives in the Mind (#17).'] },

    { no: 11, id: 'wound', n: 'Wound / belief / need', ic: '🩹', cat: 'person', st: '✗', where: '—', phases: ['A', 'C'], merged: 'voice',
      line: 'Split on 07/12 (his yes): the past event → an Event (#3) · the belief it left (« those who leave don’t come back ») → a belief (#21), the kind a philosophical conflict (#23) is made of · what it makes them do → behaviors in #12, with that event as their source.',
      logic: '', text: [], links: ['voice', 'event', 'knowledge', 'conflict'], old: [], ideas: [],
      log: [{ when: '07/12', q: '« why tf do we have "Wound / belief / need" what r the responsabilities of those... belief is cool ig but the rest... » → the split: « Yes to all that »' }] },
    { no: 12, id: 'voice', n: 'Personality & voice', ic: '🗣️', cat: 'person', st: '~', where: 'core.js silenceOf: Person.behaviors { manner, when, only } (08/12: types only), read by the silent block so far · Person.traits + VALUES + COSTS + the condition « would » (08/12: asks, asksHow) · the 88 conflicts checked: TRAITS-EXAMPLES.md (long version: SYSTEME-12-VOICE.md)', phases: ['A', 'S'],
      line: 'How this person usually reacts to what is in their mind (#17): what they do, and how they say it (the voice, for the AI to write the lines). It changes as they evolve.',
      uses: ['Tone = voice (his, 08/12): a tone is the variant chosen for ONE line, by personality × mind, so the TONES (shy, dry, mocking, soft, threat, in passing) move into the voice; « in a low voice » stays a block option, because it changes who hears (R9). Not moved yet: one thing at a time.', 'A field on Person (Person.Voice), a card for its class, like Reasons (#9).', 'The « voice block » of the AI answer mixes five things: the why → #11 Wound (need), « with Shiv » → #4 Link, « when cornered » → #17 Mind (goal state), « when angry » → #10 Emotion, and only « how it comes out » is the Voice. No « Behavior » card: behavior is the result, played by the staging.', 'First piece in logic (07/12, typed 08/12): Person.behaviors = [{ manner: \'nervous\', when?: { with?, feels?, hides? }, only?: block, source?: event }]: no sentence. The narrowest that holds wins (with > feels > hides > always). Only the silent block reads it so far.', 'Never adds an action or a goal. When several are allowed, it picks (the dodge, the form of a line, the chain the planner prefers). A tic is a beat inside a block (Justin tidies), not a new block.'],
      logic: `// ===== DECIDED 08/12 (his ✓ on 1, 2, 4, 5; « go »). Types only: « we must avoid free text as much as we can, unless
// it's the final output that we see on screen ». Small enums on purpose, to check the logic before the lists.
enum Manner { Confident, Nervous, Threatening, Playful, Dismissive /* his 5 */, Judgmental, Hurt, Contemplative /* C-lu */ }
                                     // ONE manner for every block (« for now yea »): ✓ core SILENCES (silent only so far)
enum Gaze   { Holds, Away, Down }    // ✓ core GAZES · the on-screen words come from it (« holds the eyes »)
enum Stake  { MyGoal, TheirFeelings }   // C · « Truth » removed (his, 08/12): truth is held back FOR another stake
class Variant { Manner M; Gaze Gaze; Face Face; Face? Under; int Ms; bool Starts; }   // ✓ core (Under = the feeling, 08/12)
class Personality {
  List<Trait>    Traits;              // the conflicts inside them                                       C · not built
  List<Behavior> Behaviors;           // the habits                                                      ✓ core (manner)
}
class Value    { Stake Protects; Stake Sacrifices; }   // ✓ his (1): « Be kind even if it means losing progress on my goal »
class Trait    { Value A, B; int Weight /*% A*/; List<Shift> History; }   // one bar, two colors: Kind 78 | Direct 22   ✓ core (traits: { a, b, w }; History not yet)
class Shift    { Event Source; int Delta; Size Size; }  // Minor ±5 · Major (trauma) = to the far end (his, 4)
class Behavior { Manner Manner; Trigger When; Block? Only; Event? Source; }   // « Nervous: when speaking with cute girls »
class Trigger  { Person? With; Emotion? Feels; bool TowardOther; Motive? Hides; }   // cute girls = he feels Drawn toward her
// A block passes 3 gates: CAN (conditions, ✓) · WOULD (Traits ✓ core, condition « would »: a block's Cost (COSTS: asks, asksHow
//   when pressing) → the pole it acts on → ≥ 65 yes · 35–64 torn · < 35 refused, with why; Mind not yet) · HOW (Manner)
// Torn (35–64%): they act, Nervous, + a hesitation (his 3: « maybe show hesitation too »)   ✓ core: 0.9 s, looks away, then the line nervous
//   (📚 Technique bank › 🎭 Traits: 3 examples to mark) · TRAITS-EXAMPLES.md: 12 stakes × whose, 3 kinds (Choice, Belief, Style), 4 kinds of shift (C)
// ===== before 08/12 (C, kept: the surface of the voice)
class Voice {                        // the surface only                                                C
  Delivery     Default;              // pace, length, asks, direct, humor, shows
  Body         Body;                 // base posture, talking gesture → the pose sheet's base and talk cells   C
  List<Habit>  Habits;               // 2-3 · a tic = a beat (when afraid → tidies)
  List<Shift>  Shifts;               // When: a link (#4) · a group · a goal state (#17) · an emotion (#10) · a wound trigger (#11)
  string       Words;                // vocabulary → the AI only                                        📝 text
  List<string> NeverSays;            // → the AI only (no blocking check)                               📝 text
}
class Delivery {                     // each field says who reads it
  float Pace;       // silences ×                                  → minivid                 computable
  Length Length;    // words per bubble                            → prompt
  Asks Asks;        // questions | statements                       → the form of an engine line (« Pharmacists take risks now? »)
  Direct Direct;    // says it | hints | avoids                     → which dodge · which form       PICKS
  Turns Turns;      // interrupts | waits | redirects               → the planner's preference       PICKS
  Humor Humor;      // none | teasing | sarcasm | self-mocking
  Shows Shows;      // shows | hides | leaks the feeling            → the face, or the inner line
}
class Shift { Trigger When; Delivery Talk; Body Body; Prefer Picks; string Why; }   // Picks: weights on the allowed options, never a new one

// THE RESOLVER (shared by #9, #12, #10; one beat, in this order; each layer touches only what it owns):
// 1 block / technique step: WHAT happens · 2 Reason: the default play (shame: looks down, 1.8 s)   ✓ core MOTIVES.play/say
// 3 Voice, active = Default + matching Shifts (narrowest wins; a clash → an inner line): replaces the default where it has
//   an opinion, fills the open choices (dodge, form, length)                                         C
// 4 Emotion: silences ×, the face IF Shows lets it; else calm face + the feeling in the inner line  ✓ core moodBeat (core.js:472)
// 5 explicit: the slot's tone, a hand edit, the AI's j → the last word                            ✓ core`,
      text: ['Today the core has no voice: the lines come from the forms (FORMS), the same for everyone; only the mood (EMOTIONS: « sharp », « low ») and the reason to hide / leak (MOTIVES: play, say, exit) change the manner', 'pilote.js: the people have no voice (FORMAT1); the AI writes the lines (call 2) with none; the pose cells are generic (POSES)'],
      links: ['person', 'reasons', 'emotion', 'wound', 'link', 'mind', 'technique', 'block', 'staging', 'faces', 'ai', 'planner'],
      old: ['fils.js VOICE (by pillar: « short sentences, calm orders, never explains himself ») · FLAWV (the flaw in the voice)', 'fils.js TRAITS / PTRAITS / FTRAITS (what they DO when it counts, weighted by pillar and flaw): the act side', 'forge.js voiceOf (pillar 1 + « sometimes » pillar 2 + flaw; after a loss the voice changes: grief / grudge / flight) · forge.js:1640 sends voice and acts separately', 'blocs.js PERSOS (anxious, shy, calm, confident, arrogant): delay, gaze, WHICH DODGE, a prompt line: talk and act in one object', 'FORGE-CAP.md § 8 (the laws of dialogue) · :226 « the voice comes from the wound »', 'essais/creer/exemple-3-techniques.md:33 Justin: « talks about others before himself; reassures; too many details when he lies » + tic « when afraid, he tidies » · Ruby « how tonight bends her »: charm off, control stays, the grief leaks on one word, « Amare »', 'histoire/_TO ADRESS 🫪🫶 chars dy.md (his notes: « Voices are actually dynamics, can be just with groups / person or everyone »)', 'essais/voix/ai-answer-07-12.md (the AI answer; he liked section 1: default, when…, with…, core mechanism)', 'From #11 Wound (merged 07/12): FORGE-CAP.md § 6 « Blessures » (the event, the belief, under pressure, the trigger, the cure) · orch.js FLAW (fails a first time, then at the worst moment; overcomes it at the climax) · fils.js BASCULE (losing what they loved: the voice changes)'],
      ideas: ['Flaws are behaviors (his, 07/12): a behavior that costs them at the worst moment (old Créer FLAWS: coward, a vice, temper, liar, pride).', 'END TO END (SYSTEME-12-VOICE.md § 8.5): Les piles rebuilt card by card. 0 people (personality, links, mood) → 1 objectives → 2 goals (Mind) → 3 behaviors on (who is here, links, mood) → 4 techniques chosen by objective × fit (« The tell » ✓; Don’t answer ✗: Justin talks; Ruby accuses ✗: she tests) → 5 the chain → 6 each beat in layers (reason → personality/voice → mood → emotion → explicit) → 7 the AI writes only the words → 8 the audience (irony, sure → suspects) → 9 the pose cells as them → 10 evolution (Ruby: + watches his hands).', 'Techniques: a step leaves open choices (which dodge, which form, the silence, who looks); the voice fills them. A technique never names a voice; a voice never names a technique. « Don’t answer »: Michael 2 s, « We’re done. » · Saul « Funny you ask— » / « Did I tell you about the parking? » · Roman « Wow. Big question. Next. »', 'Blocks: no new block. The voice gives the default of the slots that exist (tone, dodge: auto = by the reason, then by the voice). The editor shows « voice now: defensive — Shiv is here ». A block out of voice with no cause before it: warned, with the reason.', 'The pilot, 4 ties (text first): (1) FORMAT1 people get a voice { default, habits, with, when, words, never } · (2) prompt2 gets each voice AND the active one per scene (computed from who is there); where the AI leaves j empty the resolver fills it; engine lines pick their form by the voice · (3) pose cells described as THIS person (Ruby’s angry: still, eyes fixed, the polite smile gone), the base cell = their posture, a tic gets a cell · (4) the minivid reads the resolver.', 'First ✓ / ✗ pair (SYSTEME-12-VOICE.md § 7.6): Les piles, the same « Where were you, around eleven? », asked by Ruby (too many details: « Four, actually. », he wipes the same glass) and by Melissa (« Here. Why, did someone bother you? »). One link changed.'],
      ask: ['📚 Technique bank › 🤐 « goes silent »: mark the block box (keep it a block) and the 2 ways for the images (A: each variant its own cell · B: the closest of the 6).', '« The tell », in one line, or it’s a no: Ruby doesn’t accuse Justin; she says the dead man had the same habit when he lied, and looks at Justin’s hands.'],
      log: [{ when: '12/12', q: '12/12: the 5th shift, disprove, is built: a conviction under the trait falls → toward the other pole (minor; major if one act takes a sure conviction under 50). Bench sh-disprove: kind 75 → 70' }, { when: '10/12', q: '« I validate … “⚖️ The same moment, three people” » (the grid and the shifts) · « for the shifts they are implemented? How implemented is the stuff actually » → PLANNER-IA-PITCH.md § 1: in the core and tested; nobody writes traits yet but the bench (not the pilot, not the editor), kept within one episode only, the planner doesn’t choose by them.' }, { when: '09/12', q: '« do more, give torn/Kind/Direct examples … you do not add new stakes (with the whose) until the main goal of this chat is reached » · « lets adress that ig : a trait\'s history and its shifts (the 4 kinds above), and the free « how » text still on the other blocks (dodges, answers) » → done (see 📦 Traits): no new stake added.' }, { when: '08/12', q: '« we may need to make mind (current mood), personality (behaviors) more logical since in order for techniques to work they gotta match different personalities » · « lets say personality is list of behaviors + their trigger/conditions · Nervous : when speaking with cute girls » · « the bloc for now still has "playful silence: smiles, wait" which doesnt make sense… idéalement cest presque AUCUN texte arbitraire et juste de la logique » · « we must avoid free text as much as we can. unless its the final output that we see on screen » · « PERSONALITY IS OFTEN ABOUT CONFLICTS… multiple small events that shift progressively or/and 1 big event that shifts majorly personality (trauma) » · « Trait: Be kind 78% vs Be direct 22% » · « [Be kind even if it means losing progress on personal goal] [Be direct to move forward on personal goal even tho it means hurting people] philosophy conflicts » · « Event : gets severly betrayed for being kind … shifts to [Be kind 10% vs Be direct 90%] … (also keep list of events that shifted this) »' }, { when: '08/12', q: 'Value = two stakes: « yes » · one Manner for every block: « for now yea » · torn: « if sufficient, maybe show hesitation too » (« What do we actually see? … Maybe we should test it and see ») · trauma: « far end » · the Would gate in the editor: « refuse » · Truth: « often truth is held back for another stake (to not hurt some1 else for example) » · « go »' }, { when: '07/12', q: '« voices should be bringed back » · « dont "voices" also influence action-taking how should we manage that? responsabilities. links, splits? » · « when x character is in the scene with y … (With Shiv: becomes more defensive, eager and emotionally reactive.) then the scene should be made in consequence » · « THe first section of this answer is wow »' }, { when: '07/12', q: '« Voice (#12): its own card, or a field on Person? » · « "🎬 The pilot" is our official generation/product right now. u must tie it with this process » · « les pose sheets… les poses ou émotions que tu vas choisir pendant la scène, comment ça va se deliver ? » · « est-ce que c’est vraiment juste le concept de voix, ou c’est d’autres concepts qui se mélangent ensemble ? … du genre comportement ? pt pas, j’ai des doutes » · « Pense aux responsabilités de chacun, puis de commun. »' }, { when: '07/12', q: '« In Ecrire -> Old -> Creer we had a simple but good way to make characters » · « behaviors (ideally they have a source) are conditional and characters evolution is change of behavior » · « I wanna question the nuance between Emotion and Mood » · « Voice is for the output / way they say things ofc » · « where is the personality of the characters held? Isnt that the behaviors? Under x circonstance try to flee » · « some voices / persobalities / moods are more likely to use some techniques »' }, { when: '07/12', q: '« Then there’s how this person usually react to those (personality, action-wise, text-wise (voice; for the AI to write the dialog)). And it changes through character evolution. » · « ig flaws are actually behaviors/personalities? » · « also tone should probly equal voice?? » · fit per role: « That seems good we should see how it integrate. But I think it is way more about how the technique would be outputted/variants » · « The tell »: « No, too vague for now. Try to pitch me better more specific idea in one line. or its a no » · « I can’t get myself to understand SYSTEME-12-VOICE … too much dune shot. On peux y aller iteratif, moins de chose a la fois. »' }, { when: '07/12', q: '#11 Wound split: « Yes to all that ». A behavior’s source can be a past event (the wound).' }, { when: '07/12', q: 'The silent variants: « GO ». Built: a person carries behaviors { block: silent, variant, when: { with, feels, hides }, from } (core.js silenceOf); 8 examples to mark.' }, { when: '08/12', q: '« tone = voice »' }] },

    // ================================================================= THE SCENE
    { no: 13, id: 'block', n: 'Block', ic: '🧩', cat: 'lang', st: '✓', where: 'core.js BLOCKS · SILENCES + silenceOf (the variants of silent: enums, 08/12) · GAZES', phases: ['S'],
      line: 'One action with holes: « Nora lets Hugo see she knows « Hugo is a pharmacist » ».',
      logic: `class Block {
  string                 Label;    // "{who} lets {to} see they know {info}"   ✓ core
  Dictionary<Slot, Type> Slots;    // who: person · info: info …               ✓ core · the holes
  List<Condition>        Pre;      // when it is possible                      ✓ core
  Run                    Run;      // changes the state, returns the beats (line, silence, close-up)   ✓ core
  Dictionary<string, Variant> Variants;   // HOW it comes out; only silent so far (8)                ✓ core SILENCES
}
class Variant { string Name; string How; int Sil; Face Face; Look Look; string Start; By By; }   // Start: « Uh… I— » (nervous)
// Which variant (silenceOf): 1 the person's behavior that holds (with > feels > hides > always)
//                           2 else a strong feeling (anxious, scared → nervous · angry → threatening · sad → hurt · elated → playful)   C
//                           3 else the old way: the reason to hide plays it (shame: looks down, 1.8 s) · 4 else « says nothing »`,
      text: ['Lines come from the core’s forms; the pilot’s AI fills only the holes'],
      links: ['condition', 'rule', 'technique', 'mind'],
      old: ['blocs.js ACTS (the 12 generic actions)', 'soustexte.js BLOCS'],
      ideas: ['Each domain that brings nouns brings blocks with them: Place → « {who} comes in through {entrance} », « {interruption} happens »; Object → « {who} shows {object} ».', 'Variants (07/12): the variants live on the BLOCK, not on a technique. silent (« goes silent »): confident (holds the eyes) · nervous (starts, stops, « Uh… », looks away) · threatening (doesn’t break eye contact) · playful (smiles, waits) · dismissive (barely acknowledges, moves on) · hurt · judgmental · contemplative. Picked by personality × mind × link. Every technique that uses the block gets them (Don’t answer, Someone answers for them).', 'Built (07/12, after his « GO »): the 8 in core.js SILENCES (5 his, 3 read in the AI answer: C-lu); a variant overrides the feeling’s face and length (moodBeat leaves it). 8 examples, one thing changed each time, on 📚 Technique bank › 🤐 « goes silent » (bench.js SIL_EX), each played; tested in core-tests.', 'His verdict (08/12): « all ur silences examples are good » (pre-marked ✓ on the page). His question « it seems to be part of "dont" answer but then u say its a bloc »: it stays a block (core.js BLOCKS.silent), shown on the page as one box to mark: its hole, when, what it changes (nothing; a waiting question keeps waiting), its variants, who uses it (Don’t answer, Someone answers for them, alone). The variant changes what the audience gets: R5 « we care » needs to see the effort (hurt, nervous ✓; confident, threatening ✗); R5 now reads the silence’s own beat, and « Uh… I— » counts as the effort.'],
      log: [{ when: '07/12', q: 'The silent variants: « GO »' }, { when: '08/12', q: '« all ur silences examples are good, but we’ll need to 1. to see what it does when we go for pose generation 2. define how r u gonna implement it cause it seems to be part of "dont" answer but then u say its a bloc. How would u do it? Show me the bloc u would create or decide to merge into techniques »' }, { when: '07/12', q: '13, 14, 15 = the grammar the other cards are written in: « yes, maybe something more specific the the language » (the name: his)' }] },

    { no: 14, id: 'condition', n: 'Condition', ic: '✅', cat: 'lang', st: '✓', where: 'core.js CONDS', phases: ['S'],
      line: 'What must be true for a block, with the reason when it isn’t.',
      logic: `class Condition {
  string  Label;               // "Nora knows « Hugo is a pharmacist »"    ✓ core
  Test    Test;                // (State, World, args) → [bool, why]       ✓ core
}`,
      text: [],
      links: ['block', 'technique'],
      old: [],
      ideas: ['Every condition gets a ✓ example and a ✗ example (the pairs of the bank), and a test.'] },

    { no: 15, id: 'rule', n: 'Audience rule', ic: '📐', cat: 'lang', st: '✓', where: 'core.js RULES (R1–R11)', phases: ['S', 'E'],
      line: 'What a block does to the audience: a question opens, comes back, closes.',
      logic: `class Rule {
  string  Name;                // "Unexplained knowledge"                  ✓ core
  When    When;                // reads what just changed in the state     ✓ core
  Effect  Effect;              // opens | relaunch | closes a loop, tension ±   ✓ core
}`,
      text: [],
      links: ['loops', 'knowledge'],
      old: ['forge.js LED (engaged, curious, stakes, moving)'],
      ideas: [] },

    { no: 16, id: 'objective', n: 'Scene objective', ic: '🎯', cat: 'scene', st: '✓', where: 'core.js OBJECTIVES', phases: ['F', 'S'],
      line: 'What the story wants from this scene: open a question, tease, reveal.',
      logic: `class Objective {
  Kind    K;                   // show | open | tease | reveal             ✓ core
  Info    Info;  Loop? Loop;   // on what                                  ✓ core
  Test    Met;                 // read on the state after the scene        ✓ core
}`,
      text: ['pilote.js FORMAT1 scenes: summary, keeps (text the AI writes; scenes 3+ stay slides)'],
      links: ['episode', 'technique', 'loops', 'planner'],
      old: ['orch.js JOB (a scene’s jobs: link, info, harder, failed attempt, consequence, belief reversed)'],
      ideas: ['orch.js JOB has kinds the core lacks: a failed attempt, a consequence, a belief reversed.'] },

    { no: 17, id: 'mind', n: 'Mind (goals)', ic: '💭', cat: 'scene', st: '~', where: 'core.js GOALS · track', phases: ['S'],
      line: 'Exactly what is in their head at a moment: what they feel (several emotions) and what they want (several things). Read again after every block.',
      logic: `class Mind {                   // per person, changes block by block
  List<Goal>   Goals;          // find out X · keep X hidden · get under Y's skin · keep it going   ✓ core GOALS
  // A4 (12/12): a goal makes them act. Goal → Move (planner MOVES, C, to validate): find out = ask, twice, then let it go ·
  //   how they know = « how do you know? », once · keep hidden = when asked: silence, then the dodge, then leave if they can ·
  //   get under their skin = let slip something about them · stay away = leave.   ✓ planner Turns
  //   Turn: the one on the spot (a question waiting for them, else who the block aimed at, else who asked the question it closed);
  //   the author proposes, the person disposes (a chain block they refuse → their move instead).   ✓ planner Turns
  // after each block, the snapshot (was #19 Beat tracking):
  string       Does;           // what they do: « counts the change »      ✓ core track
  string       Deep;           // what they really want                    ✓ core track
  Emotion      Mood;           // angry, anxious…: ONE today               ✓ core track
  // his (07/12): several at once → List<Feeling> Feels (each with who it is aimed at: angry at Ruby + afraid of her);
  //   the face = their mix (#30)                                             C
  // 08/12 (C, next): struct Feeling { Emotion Kind; int Strength 1–3; Person? Toward; Event Cause; }
  //                  struct Want    { GoalKind Kind; Info? On; Person? From; int Rank; }   (GoalKind = today's GOALS)
  //   a block outputs typed changes: FeelingChange (Minor +1 | Major replaces) · WantChange · BeliefChange (#21) · TraitShift (#12)
  //   the face shows the variant's face, the feeling UNDER it when they differ   ✓ core (Under, 08/12, the silent block)
  List<string> Inner;          // what crosses their mind                  ✓ core track
  // NOT in the core (C, from his examples):
  Torn?        Torn;           // between Goal a and Goal b: a block serving a costs b
  Emotion?     BoundBy;        // pure anger: the emotion steers, not the goals (acts first, short silences)
  List<Covert> Covert;         // find out X without Y suspecting: after each block, Y must not doubt
}`,
      text: [],
      links: ['person', 'reasons', 'emotion', 'wound', 'block', 'knowledge'],
      old: ['blocs.js INTENTIONS (Agenda)'],
      ideas: ['Covert reuses a condition the core already has (notDoubting): it becomes a goal’s guard.'],
      log: [{ when: '12/12', q: '« A4: les buts font agir » (« passe prochaines étapes ») → planner Turns + MOVES: after each block the one on the spot answers with their goal’s move if it holds; when nothing is left, whoever still has an open goal presses; Judge +1 per person who acted on their goal, +2 per conflict. The car: Sam asks → Theo silent → dodges → Sam asks again → Theo dodges → Sam lets it go; in the park Theo leaves. Every move: « because they want … » (cls mind).' },
        { when: '12/12', q: 'the merge (« passe prochaines étapes »): every rule says what it reads — audience (R1–R3, R6–R8, R11: the audience’s own interpretations, rows h = public) · all (R9 who hears, I1–I3 what an act makes you believe) · feeling (R4, R5, R10). One set of rules, the audience one more holder (READS in core.js)' }, { when: '07/12', q: '« conflicted between x and y, pure anger (binded by it), tries to find out x without y suspecting that she does »' }, { when: '07/12', q: 'merge 17 + 19 + « what they have in mind »: « yes, mind (goals) »' }, { when: '07/12', q: '« Mind is simply exactly what is in the person brain at a moment right (emotions & what they want (they can have multiple things in mind))? I think it should be. » · « that logical and clear is cool »' }] },

    { no: 18, id: 'technique', n: 'Technique', ic: '🪄', cat: 'scene', st: '✓', where: 'techniques-bank.js (3: Knows too much · Don’t answer · Someone answers for them)', phases: ['S'],
      line: 'A technique goal is to deliver a scene objective by being aligned with how characters behave (while being engaging). (his, 08/12)',
      uses: ['What it is made of: a pattern of blocks that does something to the audience. Short: inside one scene’s chain. Long: across scenes, it is a thread (#25).', 'Is it true yet? (08/12, read on the code; techniques-bank.js GOAL, on top of 📚 Technique bank): ~ delivers a scene objective (checked at the end, ✓ / ✗; the techniques that serve it are listed; nothing CHOOSES one: the AI or the hand does) · ✗ aligned with how characters behave (a technique checks facts and reasons to hide, never the personality; only « goes silent » reads it) · ~ engaging (the audience rules: irony, an open question, « we care »; no measure beyond).', 'Short (the 3 in the bank): its steps are blocks (#13) in one chain; its Requires are conditions (#14); its effects are computed by the rules (#15); it serves a scene objective (#16) and the goals in the Minds (#17).', 'Long (2, « the question that comes back », not built): a thread (#25) whose Plant, Return and Pays are each a short pattern, in different scenes.', 'The planner (#33) uses them as shortcuts: an objective → the techniques that serve it → their roles filled from the world.'],
      logic: `class Technique {
  Dictionary<Role, Type> Roles;    // P: person, Q: person, X: info        ✓ bank
  UseWhen       UseWhen;           // story: objectives · person: reasons   ✓ bank
  List<Condition> Requires;        //                                       ✓ bank
  List<Step>    Steps;             // blocks in order, one key block        ✓ bank
  List<Rule>    Effects;           // computed by the rules                 ✓ bank
  List<Pair>    Examples;          // ✓ / ✗, one thing changed, a criterion ✓ bank
}`,
      text: [],
      links: ['block', 'condition', 'rule', 'objective', 'threads'],
      old: ['techniques.js (his, J: TECH_DB, Stranger’s Pawn)', 'soustexte.js TECHS · blocs.js TECHS, ESQUIVES, PAIES'],
      ideas: ['Variants (his, 07/12): a silence is not a technique, it is a block (silent); the technique « Don’t answer » = asked → silent → dodges / leaves. The block says WHAT happens; the person says HOW it comes out (#13). Silence: confident (holds the eyes, no need to fill) · nervous (starts, stops, looks away, « Uh… ») · threatening (doesn’t break eye contact) · playful (smiles, waits for them to get it) · dismissive (barely acknowledges, moves on) · judgmental · hurt · contemplative. Picked by personality × mind (emotion, intention) × link.', 'Built 07/12: silent now has the 8 variants above, picked by the person’s behaviors, then the feeling, then the reason to hide (#13). Before that (core.js:448-452): silent = 4 variants, picked only by the reason to hide (shame: looks down 1.8 s · protect: looks away · strategy: eyes on the other 2 s · fear: glances at the door) · dodges = 3 (back to the game · turns it around · starts, stops) · tones = 7 on talking blocks (shy, dry, mocking, soft, threat, in passing, low), set by hand or the AI · then the emotion stretches the silence and sets the face. Not there: personality, link, intention choosing the variant.'],
      log: [{ when: '08/12', q: '« A technique goal is to deliver a scene objective by being aligned with how characters behave (while being engaging). ^ this is a sentence to put at top of techniques. is it true yet? »' }] },

    { no: 19, id: 'tracking', n: 'Beat tracking', ic: '📈', cat: 'scene', st: '✓', where: 'core.js track', phases: [], merged: 'mind',
      line: 'Merged into #17 Mind (goals) on 07/12: the state after each block is the Mind’s snapshot.',
      logic: '', text: [], links: ['mind'], old: [], ideas: [] },

    // ================================================================= THE AUDIENCE
    { no: 20, id: 'loops', n: 'Loops', ic: '🔎', cat: 'audience', st: '✓', where: 'core.js loops', phases: ['E'],
      line: 'The questions the audience keeps: how does she know? what is he hiding? will she find out?',
      logic: `class Loop {
  Kind    K;                   // 🔎 source | ❓ secret | ⏳ issue          ✓ core
  string  Question;            //                                          ✓ core
  Mark    Opened; List<Mark> Signs; Mark? Closed;   // scene, block, rule   ✓ core
}`,
      text: [],
      links: ['rule', 'knowledge', 'threads'],
      old: ['soustexte.js BOUCLES · FERMETURES', 'orch.js WAIT (the loops the audience waits on)'],
      ideas: ['If the audience is a mind (#21): a loop = a question the audience holds, a Belief with certainty « asks ».'] },

    { no: 21, id: 'knowledge', n: 'Beliefs', ic: '🧩', cat: 'audience', st: '✓', where: 'core.js § THE BELIEFS: S.beliefs (the only store), believe / holds / views; INTERPRET (I1, I2); the condition trusts; the goal avoid', phases: ['B', 'E'],
      line: 'One table, Holder × Claim: who believes what, how sure, from which event (12/12: was four lists). The audience is one more holder, read by the same rules. A belief is born from an event, through what the holder saw.',
      logic: `class Belief {                 // a row of S.beliefs (12/12: the only store; knows / knowsThat / doubts / public are views)
  Person|Audience Holder;      // Ines, or 'public'                                       ✓ core
  Claim      About;            // fact(info|event) · knows(P, X) · hides(P, X) · judge(P, Quality) · conviction   ✓ core
  bool       Value;            // what they believe: true or false                        ✓ core
  int        Sure;             // 0–100: sure ≥ 80 · suspects ≥ 50 · doubts below         ✓ core (C numbers)
  Event|Step Source;           // the event, or the block that taught it                  ✓ core
  Rule       By;               // the interpretation that made it (I1, I2)                ✓ core
  Belief     Was;              // what they believed before (disproved)                   ✓ core
}
class Interpretation {         // INTERPRET: an event they know → a belief                 ✓ core (C)
  Event.act matches;  reads: only what the holder SAW (the cause too?) · their traits · what they already believed
  I1 Violence: sees Y hit Z → judge(Y, dangerous) 70 · saw Z start it → false, 60 · kind → less sure · trusted Y → less sure
  I2 Rescue:   sees Y save Z → judge(Y, trustworthy) 70
}
// what a belief changes:  condition trusts (no confiding in someone you believe dangerous ≥ 65) · goal avoid (from the
// belief) · feeling: scared when they are here, calm again when disproved · irony = the audience's row ≠ a present person's`,
      text: [],
      links: ['info', 'event', 'person', 'loops', 'rule'],
      old: ['🗄️ 12/12: the four lists of the core (knows, knowsThat, doubts, public) → rows of S.beliefs; kept as views (views()) for the pages, the tests and the prompts', 'orch.js the information system (l.88): exposure channels; a belief can be right OR wrong; the audience is a mind', 'orch.js l.1136: the audience, moment by moment: knows, suspects (theories), wonders, believes wrongly', 'orch.js MISREAD (a true trace, read wrong) · GLIMPSE (the audience learns first)'],
      ideas: ['From his question (12/12): a belief is born from an event, through an Interpretation (what the holder SAW, their prior beliefs, their traits). « X sees Y punch Z → Y is dangerous » → conditions (refuses to confide), goals (avoid, protect), emotion (fear), delivery. A Claim can be a fact, knows, a judge (Person × Quality) or a conviction. The audience rules (#15) = the audience’s interpretation rules (merge to ask). Plan: CHANTIERS.md § 3 A1.', 'One table instead of four lists. knows / knowsThat / doubts / public become rows; the conditions read the table.', 'From #11 (07/12, his yes): a conviction is a belief too: « those who leave don’t come back », held « sure », left by a past event. Two people holding opposite convictions = the philosophical conflict (#23).'],
      log: [{ when: '12/12', q: 'the merge: a loop = a row of the audience that WONDERS (c.k = wonder) in S.beliefs; sure = how much they want to know (opens 20, +10 each time it comes back, max 45, answered 100); S.loops gone, a view for the pages; the same loops on every test' }, { when: '12/12', q: '« essai de fix les problèmes que tu m’as dit. Test que ça s’integre bien » → an act IN the scene (block acts: it becomes an event, its cause computed, who came in after the shove didn’t see it); the judgment reads ALL the acts of Y they saw (each one +10); CONVICTIONS (people are good / you can’t trust anyone): shaken −30, confirmed +10, below 50 → disproved → the trait moves (the 5th shift). Integration: every page, every tab, every story, ✓' }, { when: '12/12', q: '« do beliefs apply to audience too? A belief is created after an event (interpretation). X sees [Y punching Z]. X = new belief: Y is dangerous. = influence behavior? How would u integrate belief. Logic clearly, relation with blocs from system map. » → CHANTIERS.md § 3 A1' }, { when: '07/12', q: '« all infos they "know" are actually belief they can doubt that x is true they can be sure to know for sure. sure - that nico didnt kill marc · suspects - that lily killed marc » · « just probably going to be links to be done, like databases do »' }, { when: '07/12', q: '« yes » (beliefs with a certainty; the audience is a mind) · and on « merge Info + Person + Event into Beliefs »: « ✗ wdym person wouldnt exit and become belief???? » → no: Person, Info, Event stay; only the rows « who knows what » move into this table' }] },

    { no: 22, id: 'engagement', n: 'Engagement', ic: '📊', cat: 'audience', st: '~', where: 'core.js tension (0–4) · the measure (mandate C, 12/12): essais/creer/mesure/ (MESURE.md; Écrire › 📏 The measure)', phases: [], off: '« ignore it » (07/12): a view at most, never a score that blocks',
      line: 'Is it understood, is it engaging: measured, not assumed.',
      logic: `int Tension;   // 0–4, moved by the rules (R4, R8, R9)   ✓ core`,
      text: ['essais/creer/mesure/mesure.js SYS_J: an AI judge that counts the incoherences of an episode (10 types, his ✓ / ✗ to come). It only counts: nothing goes back to the writer (CLAUDE.md 30/10). Its number is worth its agreement with his marks.'],
      links: ['rule', 'loops', 'ai'],
      old: ['forge.js LED (engaged in people and links · curiosity · stakes · the story moves)', 'FORGE-ORCHESTRATION-REPONSE.md § 7 (understood · engaging)'],
      ideas: ['Measured from the other cards: open loops, irony, someone we care for at risk. A score per scene, never a validator (CLAUDE.md).'] },

    // ================================================================= THE STORY
    { no: 23, id: 'conflict', n: 'Philosophical conflict', ic: '⚖️', cat: 'story', st: '✗', where: '—', phases: ['C'],
      line: 'Belief against belief, carried by people: « we owe the truth » against « some truths only hurt ».',
      logic: '',
      text: ['pilote.js SYS1 « A philosophical conflict: two beliefs that clash… » + FORMAT1 conflict { a, b, who_a, who_b }: written by the AI, shown in the bible, read by nothing'],
      links: ['wound', 'choices', 'forces', 'episode'],
      old: ['REFERENCE-THEORIE-RECIT.md § 1 (his)', 'FORGE-CAP.md § 6 « Thèmes » (a lie against a truth, the desires that carry them, the objects that show them)'],
      ideas: ['08/12 (C, after his message): class Conflict { Value A, B /* the same Value as a Trait (#12): what it protects, what it sacrifices */; List<Person> CarriersA, CarriersB /* his: « multiple persons can carry, so you got to make a list » */; Person Hero; List<Object> Shows; }. The hero’s Trait on A | B is the arc: its History, episode by episode.', 'A Choice (#26) at the climax = picking A or B at a price. His (08/12) on « an episode objective: move the hero 20 toward B »: « not sure bout that but yea could help us lead to climax which is choice between the 2 ».'],
      log: [{ when: '08/12', q: '« and that is where we link philosophical conflicts » · « For the conflict, multiple persons can carry, so you got to make a list »' }] },

    { no: 24, id: 'episode', n: 'Episode / act', ic: '🎞️', cat: 'story', st: '✗', where: '—', phases: ['G'],
      line: 'The story cut into episodes and acts: what changes in each, the choice it ends on.',
      logic: '',
      text: ['pilote.js: scenes 1–2 in blocks, the rest as slides (text)'],
      links: ['threads', 'choices', 'objective', 'conflict'],
      old: ['orch.js CIRCLE (an act = a story circle, 8 steps)', 'act.js ARC · MAIN (per episode: goal, stakes, the main choice)', 'FORGE-ORCHESTRATION.md phases A–G (his text)', 'histoire/_ 💘Episodes - Pocket Gem.md (the Episode model)'],
      ideas: ['class Episode { List<Scene> Scenes; Choice Main; List<ThreadMove> Moves; }: each scene’s Objectives come from the thread moves of its episode.'] },

    { no: 25, id: 'threads', n: 'Threads, payoffs & reversals', ic: '🧵', cat: 'story', st: '✗', where: '—', phases: ['E', 'F'],
      line: 'Planted here, comes back there, pays later. A reversal = a payoff that flips what the audience was sure of. Long techniques live here.',
      logic: '',
      text: [],
      links: ['technique', 'loops', 'object', 'episode', 'knowledge', 'reputation'],
      old: ['fils.js KIND · FORMS · RAISE (a thread’s steps)', 'forge.js MVD (« a payoff never comes cold »)', 'blocs.js later · conts · PAIES', 'FORGE-CAP.md § 6 « Retournements » (« the threat was a plea »)', 'histoire/_ Banks/Surprises.md (his bank)'],
      ideas: ['class Thread { Kind; List<Mark> Plants; List<Mark> Returns; Mark? Pays; Belief? Flips; }   // Flips set = a reversal (was #28)', 'What must be planted before a reversal: the Belief it flips, held « sure » by the audience, shown at least once.', 'His long technique 2, « the question that comes back »: Plant = a question dodged (dontAnswer); Return = the same question, word for word; Pays = when the answer costs more (a condition on the state: more is at stake).'],
      log: [{ when: '07/12', q: '« The long technique : 2 » (the question that comes back)' }, { when: '07/12', q: 'merge 28 (reversals) into 25: « yes »' }] },

    { no: 26, id: 'choices', n: 'Choices', ic: '🔀', cat: 'story', st: '✗', where: '—', phases: ['D', 'F'],
      line: 'Who decides, between A and B, and what each costs.',
      logic: '',
      text: [],
      links: ['conflict', 'episode', 'forces', 'mind'],
      old: ['orch.js CHOICE_ORDER · BIG · FLAWCH (the choice the flaw pushes to) · ALT · ELSE', 'act.js MAIN', 'Écrire › Choice game architecture (his image)'],
      ideas: ['class Choice { Person Who; Option A, B; Cost CostA, CostB; }: a Mind « torn » (#17) is a choice not made yet.'] },

    { no: 27, id: 'forces', n: 'Forces', ic: '⚔️', cat: 'story', st: '✗', where: '—', phases: ['C'],
      line: 'What pushes against them: a rival, a culprit, a keeper, a clock. Each has a next move.',
      logic: '',
      text: [],
      links: ['conflict', 'choices', 'mind'],
      old: ['orch.js KIND_OF (rival, culprit, keeper, ouster, threat, leaver, inner, figure, clock) · ATTEMPT · HIDE'],
      ideas: ['A Force = a Person (or a clock) whose Mind has a goal against the hero’s; its next move = a block the planner places.'] },

    { no: 28, id: 'reversals', n: 'Reversals & surprises', ic: '🔄', cat: 'story', st: '✗', where: '—', phases: [], merged: 'threads',
      line: 'Merged into #25 Threads on 07/12: a reversal = a thread whose payoff flips a belief the audience held « sure ».',
      logic: '', text: [], links: ['threads'], old: [], ideas: [] },

    // ================================================================= PRODUCTION
    { no: 29, id: 'staging', n: 'Staging', ic: '🎬', cat: 'prod', st: '✓', where: 'essais/creer/minivid.js', phases: ['S'],
      line: 'The chain played: silences, timing, who looks at whom, the face on each beat.',
      logic: `class Clip { List<Beat> Beats; }   // a line, a silence (ms), a narration, a close-up; face and look per beat   ✓ minivid`,
      text: [],
      links: ['emotion', 'images', 'block'],
      old: ['mise.js · mise-data.js (an episode written → what we see; FRAMES, GESTS)'],
      ideas: [] },

    { no: 30, id: 'faces', n: 'Faces & poses', ic: '🙂', cat: 'prod', st: '~', where: 'pilot: one pose sheet per person', phases: [],
      line: 'Each person’s expressions, drawn once, used everywhere.',
      refs: [{ src: 'refs/emotion-mixes.webp', cap: 'His reference (07/12): two primary emotions mixed make a third face (anger + fear = caged animal, joy + sadness = faint hope). From Scott McCloud, Making Comics, p. 85.' }],
      logic: '',
      text: ['pilote.js the pose-sheet prompt (his, 07/12) + the style reference'],
      links: ['images', 'emotion', 'person'],
      old: ['forge.js PILLARS.faces (his 6 expressions, HIS way)', 'mise-data.js FACES · FACE_ALIAS'],
      ideas: ['✓ 08/12 (his: « tu demande les expressions précises comme ça »): a beat with a feeling under its face is its own cell, « smile+embarrassed », asked as the face + what shows under it (pilote.js poseText; McCloud’s names where they exist: « faint hope »…); the minivid takes that cell when the sheet has it, else the main face.', 'class PoseSheet { Person Who; Dictionary<Face, Cell> Cells; }: the minivid asks for a Face; the sheet answers with a cell, or the closest one (FACE_ALIAS did that).', 'From #12 (07/12, C): each cell described as THIS person (Voice.Body + the shift for that emotion): Ruby’s angry = still, eyes fixed, the polite smile gone. The base cell = their posture; a tic gets a cell. Which 6: the faces the scenes use (posesOf), then those their voice lets show.', 'From his reference (07/12, C): a Mind can hold two emotions at once (#17); the face is their mix, as on the page (anger + fear = « caged animal »). A pose-sheet cell can be a mix, and the minivid asks for the mix, or the closest cell.', 'Today (07/12, checked): the pilot plays scenes 1-2, counts the faces each person actually shows (mood, reasons, the AI’s faces), and puts the most used on their sheet (posesOf), up to 6: base, talking, then cold · half smile · doubting · embarrassed/sad · afraid · angry. Generic descriptions, no mixes, scenes 3+ not counted.', 'The silent variants (07/12) feed it already: their faces (embarrassed, cold, smile, sad, doubt) are counted like the others, so a nervous Theo gets his « down » cell, a threatening one his « cold ».', 'Checked (08/12, 📚 Technique bank › 🤐 › 3.): a variant gives only a face; 8 variants → 5 images (confident = dismissive = the base; nervous = hurt; threatening = judgmental); the rest is the turn and a caption. Two ways to mark: A (C) each variant brings its own cell, counted like the faces · B keep the 6 cells, the closest one.', 'His (07/12), for later: link the personality to how the cells are generated, and write each cell as that person (today the same text for everyone: « bad »).'],
      log: [{ when: '07/12', q: 'merge 30 + 31 into Images: « no » (kept apart)' }, { when: '07/12', q: '« put the image in 🎨 Production -> Faces & Poses »' }, { when: '07/12', q: '« itll be possible to have the pose sheets based on the moods we’ll see in the scenes? so the moods are less vague » · « bad : The cell descriptions are the same for everyone, not written as that person. you should also try to link personalities to how you generate the poses but that’s for later »' }] },

    { no: 31, id: 'images', n: 'Backgrounds & plates', ic: '🖼️', cat: 'prod', st: '~', where: 'places/places.js (per angle: bg + fg over the people + the outside in looping layers) · core.js PLACES.bg (one image)', phases: [],
      line: 'The images of a place: the wide shot, the seated plate, the standing plate, the sky behind.',
      logic: `class Plate  { Role Role;          // wide | seated | standing           C (the other chat)
               Angle Angle;        // none | close | full → only matching poses go there
               string Src; Marks Marks; int Edge; bool GreenSky; }
class Layers { List<Sky> Skies; List<Surround> Surrounds; }   // night, red moon · forest, snow   C
class State  { … string CharTint; }   // the tint on the people: fire from below, red alert   C`,
      text: ['pilote.js FORMAT1 places.decor (text for the image model)'],
      links: ['place', 'faces', 'staging'],
      old: ['stock/ (the first backgrounds)', 'tools/cutbg.py'],
      ideas: ['✓ 07/12, the car’s variants drawn by code (tools/voiture_variantes.py): only lines, at most 8 rectangles per strip; the car itself not redrawn, only its paint.'] },

    // ================================================================= MAKING IT
    { no: 32, id: 'ai', n: 'AI in the loop', ic: '🤖', cat: 'make', st: '~', where: 'essais/creer/pilote.js', phases: ['A', 'F'],
      line: 'What the AI fills, from which cards, in which format. Text where logic doesn’t exist yet.',
      logic: '',
      text: ['pilote.js SYS1 + prompt1 (the story) · SYS2 + prompt2 (2 scenes in blocks)', 'essais/creer/mesure/mesure.js SYS_EP + promptEp: the « AI alone » baseline (mandate C): the same bible, 3 whole episodes, each with the earlier ones in its prompt'],
      links: ['planner', 'conflict', 'person', 'place'],
      old: ['plan.js (prompts 1 and 2) · gen.js · orch.js screenplayPrompt'],
      ideas: ['« Spread the prompt » (his words): each card owns its prompt lines (its text part). The prompt = the text parts of the cards the step needs. When a card gets its logic, its text part shrinks.'] },

    { no: 33, id: 'planner', n: 'Planner', ic: '🧭', cat: 'make', st: '~', where: 'planner.js (09/12) · Écrire › 🧩 Scene blocks › 📚 bank › 🧭 The planner · the editor: 🧭 Plan from the objectives · node essais/creer/planner-tests.js (13)', phases: ['F', 'S'],
      line: 'Scene objectives in → a scene in blocks out, with no AI.',
      logic: `class Pick    { techs(Objective) → [Technique + hint]; direct(Objective) → [Block] (show, reveal a source = « sees ») }
class Cast    { all(Technique, Objective, people) → bindings ✓ (each condition held) | ✗ (the condition and why) }   // reads Reasons, Traits, Conditions
class Fill    { trigger(Info, Activity) → plays(move that links to the job, contrast first) | says(a vague line the detail answers) }
class Turns   { run(Scene, chain) → [Block] + moves }   // A4: the people act on their goals (MOVES), the author proposes, the person disposes
class Chain   { of(Technique, binding, wayOut, useElse) → [Block] }   // from the technique's steps (data); the last step's options = other candidates; a step's « else » = the version where the person can't (A3)
class Merge   { join([chains]) → [Block] }   // a step already done by an earlier block (same who, same to) isn't redone: « How do you know? » = Don't answer's question
class Glue    { FIX: Condition → [Block] }   // here → arrives (+ joins, accepts if the pretext invites), right after the pretext · inAct → starts | joins + accepts
class Judge   { score(scene played) = objectives ×10 + techniques found ×3 − blocks refused ×5 − way-out rank ×0.5 }
class Explain { step → { who, does: Block, because: [Link], triggers: [Link] } }   // Link = { cls: a system-map card id, id, … }; words only in toText
plan(seed, { place, act, here, comes, objectives, goals }, before) → { best, all (ranked), refused (with why), missing }`,
      text: [],
      links: ['objective', 'technique', 'place', 'knowledge', 'mind', 'ai'],
      old: ['orch.js phases B–G (the story-level planner, in text)'],
      ideas: ['v0, on the core as it is (C: I think it can run now): give it the objectives and goals of the editor’s 4 scenes and of the bench’s situations, WITHOUT their blocks. For each objective, the techniques that serve it (useWhen.story) → their roles filled from the world where the conditions hold → the gaps filled with plain blocks (starts, arrives, says) → keep the chains where every block passes and every objective is met.', 'The proof: its chains side by side with the hand-made ones, and you ✓ / ✗ them. If it finds them (or better) from the objectives alone, the techniques and the map hold.', 'v1, richer choices: once Beliefs (#21), Mind (#17) and Place (#5) are logic.'],
      log: [{ when: '12/12', q: 'A4 → class Turns { run(scene, chain) → blocks + the goal moves } (opt { turns: true }; the editor’s 🧭 Plan uses it); on the 4 stories turns on = the same plans; Judge.goals (acted, conflict). Fixed on the way: play’s live state was taken after the scene cut (a waiting question already gone).' },
        { when: '12/12', q: '« J a peur → il se tait au lieu de demander « comment tu sais ? » » (A3) → a technique step may have an « else » (Knows too much step 3: else silent, C); Chain makes both versions, the else costs 0.5; the condition dares (scared → no, unless direct ≥ 65 %); R4 makes who learns their shame is known scared. The park sc4 from its objective alone = the hand-made scene (J goes silent). Explain: 🚫 not « asksHow »: J is scared.' },
        { when: '12/12', q: '« Chaque bloc déclare ce qu’il rend vrai. La colle devient générique… La table de réparations écrite à la main disparaît » (A2) → BLOCKS[b].makes (the conditions’ own words), Glue.solve (the blocks that make it, tried on the live state, 3 deep, the shortest), the custom joinsTheGame (typed), story conditions (knows, knowsThat) never glued; FIX 🗄️; the same chains on every test' }, { when: '07/12', q: '« maybe our system isnt compete enough yet then? »' },
        { when: '08/12', q: '« Main goal = Planner functional with pure logical defined responsability classes. From scene objectives you get blocks. Scene from objectives. … something like x does y because z which triggers a, where xyza are class from our system map. »' },
        { when: '09/12', q: 'C: v0 built. On the park (4 scenes), the tavern and the car, from the objectives only: the same chains as by hand for park 2, the tavern, the car; park 1 and 3 shorter (no arrival needed); park 4 asks « how? » where the hand-made one has J go silent. On the bench (45): every objective the hand-made scene reaches, it reaches; it avoids the weak link (t1); the passenger (t4): nothing, with why.' },
        { when: '10/12', q: '« I validate “🧭 The planner: the scene from its objectives” » · the next steps, precise (optional step by the person, goals that make people act, episode → scenes, blocks that declare what they make true): PLANNER-IA-PITCH.md § 4' }] },
  ];

  // ================================================================= 📦 THE PACK (07/12, closing the chat): what is left, one chat each
  // t: the job · why · cards: the cards it touches · first: the first step · his: what waits on him. Order = my proposal (C).
  const NEXT = [
    { t: 'Planner v0: the proof (built 09/12, his ✓ 10/12)', cards: ['planner', 'technique', 'objective', 'mind'],
      why: 'Objectives in → a scene in blocks out, with no AI. If it finds the hand-made scenes (or better), the techniques and the map hold.',
      first: 'On the core as it is: the editor’s 4 scenes and the bench situations, their objectives and goals WITHOUT their blocks → the chains it finds, side by side with the hand-made ones, ✓ / ✗ by you.' , done: 'planner.js (8 classes), its 13 tests, 🧭 in the bank (the 3 stories, each block « because → triggers » in chips) and 🧭 Plan in the editor.', next: 'In order (PLANNER-IA-PITCH.md § 4): blocks declare what they make true → Glue generic (4.5) · an optional step has an « else », chosen by the person (4.1: park 4, J afraid → silent) · goals make people act, conflict measured (4.2) · an episode objective = a Choice → its recipe of scenes (4.3). Before more techniques: the smallest end to end, tastes → episode, and the mass tests (§ 8).' },
    { t: 'The pilot’s prompts, spread on the cards', cards: ['ai', 'conflict', 'person', 'reasons', 'knowledge', 'place', 'activity', 'reputation', 'info', 'event', 'episode', 'block', 'technique', 'objective', 'mind'],
      why: 'Today 2 calls (the story; the 2 scenes in blocks). The catalog and the blocks list are already pulled from the core; the rest (SYS1, FORMAT1, the rules, SYS2, FORMAT2) is hand-written text in pilote.js.',
      first: 'A « prompt » field on each card (its lines + its piece of the JSON format) → pilote.js assembles them in a fixed order → a test: the assembled prompt = today’s, letter for letter. Nothing changes for the AI; then each card’s text is edited on its card.' },
    { t: 'Long technique 2: « the question that comes back »', cards: ['threads', 'technique', 'loops'],
      why: 'Decided 07/12, not built. Plant = a question dodged (Don’t answer) · Return = the same words, later · Pays = when the answer costs more.',
      first: 'class Thread in the core; ✓ / ✗ pairs across the editor’s 4 linked scenes (Return too soon, different words, nothing more at stake).' },
    { t: 'Place → logic', cards: ['place', 'images'],
      why: '« keep place like that » (07/12). Done 07/12 (places/places.js, node places/tests.js): the car and the counter, finished — seats, angles, the look rule, actions with states and sounds, variants, sheets; the core reads them (« does », « heard », exit by state); the pilot, the editor and the bench play in them.',
      first: 'The next place with places/README.md (the checklist), one per chat; then Exit per role and Entrances.' },
    { t: 'Beliefs → one table', cards: ['knowledge', 'person', 'info', 'event'],
      why: 'knows / knowsThat / doubts / public are four lists today. Person, Info, Event stay.',
      first: 'Rows Person × Info × Certainty × Source; the conditions read the table; same results on all tests.' , done: 'A1, 12/12 (CHANTIERS.md § 3): S.beliefs is the only store; the 60 outputs of before (stories, the 45 bench situations, places, plans) are identical; + the interpretation (I1 violence, I2 rescue), trusts, avoid, the fear, the irony of a judgment, disproved; the fight (core-cases.js) and its 9 tests.', next: 'His call: R1–R11 become the audience’s interpretations (loops = audience rows that wonder) · the mislead (a false audience row that flips = a twist) · a conviction under a trait moves the trait when disproved.' },
    { t: 'Mind: torn, bound by, covert', cards: ['mind'],
      why: 'His examples (07/12), C classes, not built.',
      first: '3 ✓ / ✗ examples each, then Covert as a guard on a goal (reuses notDoubting).' },
    { t: 'Traits + the Would gate (08/12, his ✓)', cards: ['voice', 'mind', 'conflict', 'block'],
      why: 'Decided 08/12 (card 12, top of its class): a Trait = two Values (protects / sacrifices) and a weight; a block the person wouldn’t do is refused in the editor; torn (35–64) = Nervous + a hesitation, to test; trauma = to the far end; the events that moved it are kept.',
      first: 'Done 09/12: no free « how » left on any block (manner, gaze, at, timing, volume, gesture, starts, feel → howOf writes the words) · the trait chooses the dodge (kind: back · torn: « It’s… / Forget it. » · direct: « What about you? ») · lets it go (dropsIt), answers for, lets slip ask the trait · shifts: receive / cost (±5) / major (far end, 10) / witness, with history on the trait; disprove not built (needs Beliefs) · 📚 bank: ⚖️ 5 moments × kind / torn / direct, 📈 the 4 shifts. Done 08/12: « goes silent » in enums (Manner, Gaze, Face + Under, length, starts), behaviors typed, the manner slot, chips in the editor · the pilot asks for the mixes on the pose sheets (« smile+embarrassed ») · Trait on Person, VALUES, COSTS (asks / asksHow when pressing), the condition « would » (refused with why), torn = 0.9 s hesitation + a nervous line, 3 examples in 📚 Technique bank › 🎭 Traits · his 88 conflicts checked (TRAITS-EXAMPLES.md). Next: his ✓ / ✗ on the 3 + his 2 questions (12 stakes × whose? one Trait class with a kind?) → Shift with History (the 4 kinds) → the other blocks’ free « how » (dodges, answers) to enums.' },
    { t: 'Personality (behaviors) and voice', cards: ['voice', 'person', 'emotion', 'technique', 'faces', 'ai'], why: 'SYSTEME-12-VOICE.md § 8 (07/12): personality = conditional behaviors with a source (pillars + flaw, like the old Créer); voice = their output; mood vs emotion; techniques chosen by fit; end to end on Les piles.', first: 'One thing at a time. Done (07/12): the 8 variants of the silent block, picked by behaviors × feeling × reason (core.js SILENCES, silenceOf). His ✓ on all 8 (08/12). Now: his ✓ / ✗ on the block box and the images (A or B); then the next block’s variants.', his: 'all 8 good · tone = voice · show the block · what it does in the pose sheets' },
    { t: 'Scene blocks: catch up', cards: ['block', 'condition', 'technique', 'mind', 'knowledge'],
      why: 'The editor predates the map.',
      first: 'Done 07/12: block → its map cards + the techniques built on it; condition → the techniques that require it; technique → the bank; bank → its map cards + ▶ ✓ / ✗ in the editor. Left: Mind and Beliefs in the panel when they are logic; the planner (another chat).' },
    { t: 'Technique bank and Revue: one place', cards: ['technique'],
      why: 'Revue des techniques (05/12) reviewed the older format (steps, SI / SINON rules, 10 examples). The bank (07/12) holds the 3 made techniques, format B, with ✓ / ✗ pairs.',
      first: 'Done 07/12: Revue is in 🗂 Old (« yes »). Left: its ✓ ~ ✗ + 💬 per item comes into the bank.' },
    { t: 'Reputation of anything', cards: ['reputation'], why: '✓ 07/12, not built.', first: 'Rep on a person and a place; one ✓ / ✗ pair each.' },
    { t: 'Still open from before', cards: [],
      why: 'Asked earlier, no answer yet.',
      first: 'R5’s 3 conditions of attachment · a drop that breaks a later block: refuse, or warn (today: warn)? · the rest of the site in English? · may noyau.js and soustexte.js go (superseded, kept)? · the timing and the expressions (26/11) · Stranger’s Pawn’s 6 techniques, ok: false · « Les piles » made by the system from data, from zero (the goal).', his: 'these answers' },
  ];
  // The ✓ / ✗ comparison (his iteration, 07/12), on screen in sous-mon-toit, comes back in three cases:
  // a card moves from text to logic (its examples on its card) · a technique is made, short or long (the bank) · the planner (its chains next to the hand-made ones).
  const COMPARE = ['A card moves from text to logic → its ✓ / ✗ examples on its card (green / red, 👍 / 👎 + your note, 📋 copy), like the bank.', 'A technique is made, short or long → the bank’s pairs.', 'The planner → its chains next to the hand-made ones.'];

  const byId = Object.fromEntries(D.map((d) => [d.id, d]));
  const api = { CATS, PHASES, D, byId, NEXT, COMPARE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SYSTEM = api;
})(typeof window !== 'undefined' ? window : globalThis);

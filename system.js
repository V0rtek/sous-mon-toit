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
// how I would do it, C) · ask (questions for him) · log (his decisions: { when, q }).
// Nothing here is validated unless it is in log. Cards are filled one domain per chat (« multiple chats needed »).
(function (root) {
  'use strict';
  const CATS = {
    world: { n: 'World: what is true', ic: '🌍', c: '#5ab0ff' },
    person: { n: 'Inside a person', ic: '🧠', c: '#c58af0' },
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
      ideas: ['Person stays thin: an id that the other tables point to (Belief, Link, Reason, Mind). Like a database row.', 'People evolve between episodes (CLAUDE.md 26/11): a Person has a history of changes (event → what changed: a belief, a wound, a link). Episode n reads the state after episode n−1.'],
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
      ideas: ['The exposure channels of orch.js become the ways an Event makes a Belief: seen, told, found (a trace), misread (true trace, wrong belief).'] },

    { no: 4, id: 'link', n: 'Link', ic: '🔗', cat: 'world', st: '✗', where: '—', phases: ['A'],
      line: 'What two people are to each other, and what is unsaid between them.',
      logic: '',
      text: ['pilote.js FORMAT1: nothing typed (the AI may write it in wants / hides)'],
      links: ['person', 'knowledge', 'reasons'],
      old: ['forge.js RELS', 'fils.js LINK · LGROUPS (cause, knowing, between people, things) · ENDS (« same blood » ends a romance)', 'blocs.js LIENS'],
      ideas: ['class Link { Person A, B; Kind (family | love | ex | debt | rivals | accomplices…); bool Known (does the audience know it); Info? Secret; }', 'A condition reads it: « protect » as a reason to hide needs a Link to the one protected. Today it needs nothing.'] },

    { no: 5, id: 'place', n: 'Place', ic: '📍', cat: 'world', st: '~', where: 'core.js PLACES (l.135)', phases: ['A'],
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
}
class State { string Name; bool Night; Exit? Exit; List<Interruption> Events; string Light; }
  // "the fridge door is open" belongs to the state « broken home »
// Exit, resolved in this order: the person's role (prisoner: Blocked; guard: Free) → the state (moving: Blocked) → the place
// Prop → leaves Place, goes to Object (#8): a thing with a history isn't the room's`,
      text: ['pilote.js FORMAT1 places: decor (to draw the background: text for the image model)', 'Not representable yet: « the darkness hides the world » (why the fire plates need no surroundings): a rule for making the images, not a field'],
      links: ['activity', 'object', 'images', 'planner', 'episode'],
      old: ['blocs.js LIEUX (05/12): entrees, spots, acts (suivi), choses, ordinaire, idle, events, stage', 'orch.js SPOTS (off screen) · PROP (the object a debate turns around)', 'fils.js PLACES (the dock, the gambling den: places named in links)', 'forge.js / act.js DECORS'],
      ideas: ['Order (the other chat, C): Entrances first (arrivals start the openings), then Things and Interruptions.', '« Costly » exit = leaving says something: an audience rule (walking out of a fight) still to write.'],
      ask: ['The other chat’s edits are in (Forces, Covers, Exit per role, States, Plates). Keep them all?'],
      log: [{ when: '07/12', q: '« place example is sick » (the format; the content is still C)' }] },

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

    { no: 7, id: 'reputation', n: 'Job & reputation', ic: '🏷️', cat: 'world', st: '✓', where: 'core.js ROLES · TRAITS', phases: ['A'],
      line: 'What people say about a job, trait by trait, and how strongly.',
      logic: `class Role {
  string   A, Noun, Plural, At;// "a pharmacist", "behind the counter"     ✓ core
  Dictionary<Trait, int> Rep;  // caution +2 (said first), numbers +1, risk −2   ✓ core · bridge: only ±2 holds
}
class Trait { string Seen, Opposite; }   // "takes risks" / "avoids risk"  ✓ core`,
      text: [],
      links: ['activity', 'person'],
      old: ['soustexte.js ROLES · TRAITS'],
      ideas: ['Twist (C): a reputation is not only for jobs. A family, a place, a person (« Victor never loses ») can have one. Same class, Rep on any thing.'],
      ask: ['Generalize: Reputation of anything (job, family, place, person), not only jobs?'] },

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
      links: ['mind', 'staging'],
      old: ['mise-data.js FACES · GESTS'],
      ideas: [] },

    { no: 11, id: 'wound', n: 'Wound / belief / need', ic: '🩹', cat: 'person', st: '✗', where: '—', phases: ['A', 'C'],
      line: 'The event before, the belief it made, what triggers it, what would heal it.',
      logic: '',
      text: ['pilote.js FORMAT1: nothing (the AI may put it in hides)'],
      links: ['person', 'conflict', 'mind', 'event'],
      old: ['FORGE-CAP.md § 6 « Blessures » (the event, the belief, under pressure, the trigger, the cure)', 'orch.js FLAW (fails a first time, then at the worst moment; overcomes it at the climax)', 'fils.js BASCULE (losing what they loved: the voice changes)'],
      ideas: ['class Wound { Event Before; Belief Made (« those who leave don’t come back »); Behavior UnderPressure; Trigger Trigger; Event Heals; }', 'A Trigger is a condition: when a block matches it (a departure, a ship’s horn), the Mind becomes « bound by » (#17).'] },

    { no: 12, id: 'voice', n: 'Voice', ic: '🗣️', cat: 'person', st: '✗', where: '— (long version: SYSTEME-12-VOICE.md)', phases: ['A', 'S'],
      line: 'How they talk, and what they reach for: by default, « when … » (cornered, hurt, wants something) and « with … » (strangers, Shiv).',
      logic: `class Voice {                        // on the Person; evolves between episodes                       C
  string        Mechanism;           // the one line the rest comes from: « he measures where he stands »  C
  // his 4 sources (Write Good Dialogue § 11), in his order:
  //   1. the want: not stored, read live from the scene goal (#17 Mind)                     ✓ core (GOALS)
  ConflictStyle UnderAttack;         // 2. attacks | jokes | shuts down | concedes to come back | over-explains | leaves   J source · C list
  string        World;               // 3. vocabulary, references → the AI only                    📝 text
  List<string>  NeverSays;           // 4. the words they avoid → the AI only (no blocking check)   📝 text
  Delivery      Default;             // how they talk by default
  List<Habit>   Habits;              // 2-3: interrupts · answers late · answers with a question · over-explains · minimizes  C
  List<Shift>   Shifts;              // 3-5 « when … » + 2 « with … »                                C
  Shift         Contradiction;       // sounds X, feels Y: a shift with a hidden trigger, shown as an inner line      C
}
class Delivery {                     // each field says who reads it
  float Pace;       // silences ×                                    → minivid (like Emotion)       computable
  Length Length;    // words per bubble                              → prompt (2-3 bubbles rule)
  Asks Asks;        // questions | statements                         → prompt · the « turn » dodge
  Turns Turns;      // interrupts | waits | redirects | doesn't answer → a BLOCK                     ACT
  Direct Direct;    // says it | hints | avoids                       → which dodge (DODGES) · which form (FORMS)   ACT
  Humor Humor;      // none | teasing | sarcasm | self-mocking        → the tease reason (#9)
  Shows Shows;      // shows | hides | leaks the feeling              → the face (moodBeat)           computable
}
class Shift {
  Trigger  When;    // everyone | group (strangers, authority, family, below) | link (loves, fears, owes, knows my secret)
                    // | one person (Shiv) | emotion (jealous) | goal state (cornered = 🛡/✗ · has won = ✓)
  Delivery Talk;    // what changes in how they talk
  Leans    Does;    // what changes in what they DO: which dodge, which block, a tic (Justin tidies when afraid)
  string   Why;     // from the Mechanism
}
// Active voice = Default + matching Shifts + mood, recomputed when someone enters / leaves, a mood or a goal changes.
// Shown in the tracking (#19) next to « feels »: « voice: defensive, eager — Shiv is here ».`,
      text: ['Today the core has no voice: the lines come from the forms (FORMS), the same for everyone; only the mood (EMOTIONS: « sharp », « low ») and the reason to hide / leak (MOTIVES: play, say, exit) change the manner', 'pilote.js: the AI writes the words with no voice data'],
      links: ['person', 'reasons', 'emotion', 'wound', 'link', 'mind', 'technique', 'tracking', 'staging'],
      old: ['fils.js VOICE (by pillar: « short sentences, calm orders, never explains himself ») · FLAWV (the flaw in the voice)', 'fils.js TRAITS / PTRAITS / FTRAITS (what they DO when it counts, weighted by pillar and flaw): the act side', 'forge.js voiceOf (pillar 1 + « sometimes » pillar 2 + flaw; after a loss the voice changes: grief / grudge / flight) · forge.js:1640 sends voice and acts separately', 'blocs.js PERSOS (anxious, shy, calm, confident, arrogant): delay, gaze, WHICH DODGE, a prompt line: talk and act in one object', 'FORGE-CAP.md § 8 (the laws of dialogue) · :226 « the voice comes from the wound »', 'essais/creer/exemple-3-techniques.md:33 Justin: « talks about others before himself; reassures; too many details when he lies » + tic « when afraid, he tidies »', 'histoire/_TO ADRESS 🫪🫶 chars dy.md (his notes: « Voices are actually dynamics, can be just with groups / person or everyone »)', 'essais/voix/ai-answer-07-12.md (the AI answer; he liked section 1: default, when…, with…, core mechanism)'],
      ideas: ['A Voice picks among the forms of a line: a person who « answers with a question » turns « You take risks for a pharmacist. » into « Pharmacists take risks now? ».', 'Breaking the voice (D): a block played out of voice needs a cause before it in the chain (an event, a hurt), else refused in the editor with the reason, like a weak link. « The salesman disappears. »', 'Techniques (E1 first): voice = the manner of a step. « Don’t answer », three voices: Michael 2 s silence then « We’re done. »; Saul talks faster and changes the subject; Roman a joke. Plugs into dodgeOf (core.js:470).', 'First ✓/✗ pairs: Les piles, Justin with Melissa vs with Ruby, the same question about the bag (reassures and decides for her / too many details that leak); the tic shows with both.'],
      ask: ['A · talk and act: one object with Talk + Does (A1, my lean: his « with Shiv » changes both), two classes sharing triggers (A2, like fils), or voice only talks and the Wound decides the acts (A3)?', 'B · « with Shiv » lives on the person (B1), on the Link, both sides (B2: « Allan and Nabil both teasy together »), or both (B3)?', 'C · several shifts at once (angry, with Shiv, Logan in the room): the narrowest wins + mood on top (C1), whoever counts most in the room (C2), or they all add up and the clash becomes an inner line (C3)?', 'D · a block out of voice: refused without a cause before it?', 'E · techniques: voice = the manner of a step (E1, my lean), a requires (E2), or what triggers it (E3)? And before or after the reason (dodgeOf)?'],
      log: [{ when: '07/12', q: '« voices should be bringed back » · « dont "voices" also influence action-taking how should we manage that? responsabilities. links, splits? » · « when x character is in the scene with y … (With Shiv: becomes more defensive, eager and emotionally reactive.) then the scene should be made in consequence » · « THe first section of this answer is wow »' }] },

    // ================================================================= THE SCENE
    { no: 13, id: 'block', n: 'Block', ic: '🧩', cat: 'scene', st: '✓', where: 'core.js BLOCKS', phases: ['S'],
      line: 'One action with holes: « Nora lets Hugo see she knows « Hugo is a pharmacist » ».',
      logic: `class Block {
  string                 Label;    // "{who} lets {to} see they know {info}"   ✓ core
  Dictionary<Slot, Type> Slots;    // who: person · info: info …               ✓ core · the holes
  List<Condition>        Pre;      // when it is possible                      ✓ core
  Run                    Run;      // changes the state, returns the beats (line, silence, close-up)   ✓ core
}`,
      text: ['Lines come from the core’s forms; the pilot’s AI fills only the holes'],
      links: ['condition', 'rule', 'technique', 'tracking'],
      old: ['blocs.js ACTS (the 12 generic actions)', 'soustexte.js BLOCS'],
      ideas: ['Each domain that brings nouns brings blocks with them: Place → « {who} comes in through {entrance} », « {interruption} happens »; Object → « {who} shows {object} ».'],
      ask: ['13, 14, 15 are the language every other card is written in, not story domains. Put them in the middle, as « the language »?'] },

    { no: 14, id: 'condition', n: 'Condition', ic: '✅', cat: 'scene', st: '✓', where: 'core.js CONDS', phases: ['S'],
      line: 'What must be true for a block, with the reason when it isn’t.',
      logic: `class Condition {
  string  Label;               // "Nora knows « Hugo is a pharmacist »"    ✓ core
  Test    Test;                // (State, World, args) → [bool, why]       ✓ core
}`,
      text: [],
      links: ['block', 'technique'],
      old: [],
      ideas: ['Every condition gets a ✓ example and a ✗ example (the pairs of the bank), and a test.'] },

    { no: 15, id: 'rule', n: 'Audience rule', ic: '📐', cat: 'scene', st: '✓', where: 'core.js RULES (R1–R11)', phases: ['S', 'E'],
      line: 'What a block does to the audience: a question opens, comes back, closes.',
      logic: `class Rule {
  string  Name;                // "Unexplained knowledge"                  ✓ core
  When    When;                // reads what just changed in the state     ✓ core
  Effect  Effect;              // opens | relaunch | closes a loop, tension ±   ✓ core
}`,
      text: [],
      links: ['loops', 'knowledge', 'engagement'],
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
      line: 'What each one has in mind now: a goal, torn between two, bound by anger, hunting without being seen.',
      logic: `class Mind {                   // changes block by block
  List<Goal>   Goals;          // find out X · keep X hidden · get under Y's skin · keep it going   ✓ core GOALS
  // NOT in the core (C, from his examples):
  Torn?        Torn;           // between Goal a and Goal b: a block serving a costs b
  Emotion?     BoundBy;        // pure anger: the emotion steers, not the goals (acts first, short silences)
  List<Covert> Covert;         // find out X without Y suspecting: after each block, Y must not doubt
}`,
      text: [],
      links: ['person', 'reasons', 'emotion', 'tracking', 'wound'],
      old: ['blocs.js INTENTIONS (Agenda)'],
      ideas: ['Covert reuses a condition the core already has (notDoubting): it becomes a goal’s guard.'],
      ask: ['Merge 17 (goals) + 19 (tracking) + « what they have in mind » into one card, Mind?'],
      log: [{ when: '07/12', q: '« conflicted between x and y, pure anger (binded by it), tries to find out x without y suspecting that she does »' }] },

    { no: 18, id: 'technique', n: 'Technique', ic: '🪄', cat: 'scene', st: '✓', where: 'techniques-bank.js (3)', phases: ['S'],
      line: 'A pattern of blocks on the chain that does something to the audience.',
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
      ideas: [] },

    { no: 19, id: 'tracking', n: 'Beat tracking', ic: '📈', cat: 'scene', st: '✓', where: 'core.js track', phases: ['S'],
      line: 'After each block: what each one does, really wants, feels.',
      logic: `class Track { string Does; Goal Goal; string Deep; Emotion Mood; List<string> Inner; }   // per person, per block   ✓ core`,
      text: [],
      links: ['mind', 'block'],
      old: [],
      ideas: ['If Mind (#17) absorbs it: Track = the Mind’s snapshot after each block.'] },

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

    { no: 21, id: 'knowledge', n: 'Beliefs (knowledge & irony)', ic: '🧩', cat: 'audience', st: '~', where: 'core.js state: knows, knowsThat, doubts, public', phases: ['B', 'E'],
      line: 'Who believes what, how sure, and from where. The audience is one more mind.',
      logic: `class Belief {                 // a row: Person × Info (a database join)
  Person     Who;              // Nora, or the audience
  Info       About;            // "Nico killed Marc"
  Certainty  How;              // sure | suspects | doubts                 C
  bool       Value;            // what they believe: true or false         C
  Event      Source;           // how they came to it                      ~ core (W.source)
}
// sure, false: « Nico didn't kill Marc » · suspects, true: « Lily killed Marc »
// irony = the audience's row ≠ a character's row, on the same Info
// today in the core: knows (= sure, true), knowsThat (« Q knows that P knows X »), doubts (« Q senses P hides X »), public (the audience)`,
      text: [],
      links: ['info', 'event', 'person', 'loops', 'rule'],
      old: ['orch.js the information system (l.88): exposure channels; a belief can be right OR wrong; the audience is a mind', 'orch.js l.1136: the audience, moment by moment: knows, suspects (theories), wonders, believes wrongly', 'orch.js MISREAD (a true trace, read wrong) · GLIMPSE (the audience learns first)'],
      ideas: ['One table instead of four lists. knows / knowsThat / doubts / public become rows; the conditions read the table.'],
      ask: ['Knowledge = beliefs with a certainty (sure / suspects / doubts), and the audience is one more mind: OK?'],
      log: [{ when: '07/12', q: '« all infos they "know" are actually belief they can doubt that x is true they can be sure to know for sure. sure - that nico didnt kill marc · suspects - that lily killed marc » · « just probably going to be links to be done, like databases do »' }] },

    { no: 22, id: 'engagement', n: 'Engagement', ic: '📊', cat: 'audience', st: '~', where: 'core.js tension (0–4)', phases: ['E'],
      line: 'Is it understood, is it engaging: measured, not assumed.',
      logic: `int Tension;   // 0–4, moved by the rules (R4, R8, R9)   ✓ core`,
      text: [],
      links: ['rule', 'loops'],
      old: ['forge.js LED (engaged in people and links · curiosity · stakes · the story moves)', 'FORGE-ORCHESTRATION-REPONSE.md § 7 (understood · engaging)'],
      ideas: ['Measured from the other cards: open loops, irony, someone we care for at risk. A score per scene, never a validator (CLAUDE.md).'] },

    // ================================================================= THE STORY
    { no: 23, id: 'conflict', n: 'Philosophical conflict', ic: '⚖️', cat: 'story', st: '✗', where: '—', phases: ['C'],
      line: 'Belief against belief, carried by people: « we owe the truth » against « some truths only hurt ».',
      logic: '',
      text: ['pilote.js SYS1 « A philosophical conflict: two beliefs that clash… » + FORMAT1 conflict { a, b, who_a, who_b }: written by the AI, shown in the bible, read by nothing'],
      links: ['wound', 'choices', 'forces', 'episode'],
      old: ['REFERENCE-THEORIE-RECIT.md § 1 (his)', 'FORGE-CAP.md § 6 « Thèmes » (a lie against a truth, the desires that carry them, the objects that show them)'],
      ideas: ['class Conflict { Belief A, B; Person CarriesA, CarriesB; List<Object> Shows; }', 'A Choice (#26) at the climax = picking A or B at a price.'] },

    { no: 24, id: 'episode', n: 'Episode / act', ic: '🎞️', cat: 'story', st: '✗', where: '—', phases: ['G'],
      line: 'The story cut into episodes and acts: what changes in each, the choice it ends on.',
      logic: '',
      text: ['pilote.js: scenes 1–2 in blocks, the rest as slides (text)'],
      links: ['threads', 'choices', 'objective', 'conflict'],
      old: ['orch.js CIRCLE (an act = a story circle, 8 steps)', 'act.js ARC · MAIN (per episode: goal, stakes, the main choice)', 'FORGE-ORCHESTRATION.md phases A–G (his text)', 'histoire/_ 💘Episodes - Pocket Gem.md (the Episode model)'],
      ideas: ['class Episode { List<Scene> Scenes; Choice Main; List<ThreadMove> Moves; }: each scene’s Objectives come from the thread moves of its episode.'] },

    { no: 25, id: 'threads', n: 'Threads & payoffs', ic: '🧵', cat: 'story', st: '✗', where: '—', phases: ['F'],
      line: 'Planted here, comes back there, pays later. Long techniques live here.',
      logic: '',
      text: [],
      links: ['technique', 'loops', 'object', 'episode', 'reversals'],
      old: ['fils.js KIND · FORMS · RAISE (a thread’s steps)', 'forge.js MVD (« a payoff never comes cold »)', 'blocs.js later · conts · PAIES'],
      ideas: ['class Thread { Kind; List<Mark> Plants; List<Mark> Returns; Mark? Pays; }', 'His long technique 2, « the question that comes back »: Plant = a question dodged (dontAnswer); Return = the same question, word for word; Pays = when the answer costs more (a condition on the state: more is at stake).'],
      log: [{ when: '07/12', q: '« The long technique : 2 » (the question that comes back)' }] },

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

    { no: 28, id: 'reversals', n: 'Reversals & surprises', ic: '🔄', cat: 'story', st: '✗', where: '—', phases: ['E', 'F'],
      line: 'What must be planted before, when it turns, what it makes us re-read.',
      logic: '',
      text: [],
      links: ['threads', 'knowledge'],
      old: ['FORGE-CAP.md § 6 « Retournements » (« the threat was a plea »)', 'histoire/_ Banks/Surprises.md (his bank)'],
      ideas: ['A reversal = a thread whose payoff flips a Belief the audience held « sure ».'],
      ask: ['Merge 28 into 25 (a reversal = a thread that flips a belief)?'] },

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
      logic: '',
      text: ['pilote.js the pose-sheet prompt (his, 07/12) + the style reference'],
      links: ['images', 'emotion', 'person'],
      old: ['forge.js PILLARS.faces (his 6 expressions, HIS way)', 'mise-data.js FACES · FACE_ALIAS'],
      ideas: ['class PoseSheet { Person Who; Dictionary<Face, Cell> Cells; }: the minivid asks for a Face; the sheet answers with a cell, or the closest one (FACE_ALIAS did that).'],
      ask: ['Merge 30 + 31 into one card, Images (poses, plates, layers)?'] },

    { no: 31, id: 'images', n: 'Backgrounds & plates', ic: '🖼️', cat: 'prod', st: '~', where: 'core.js PLACES.bg (one image)', phases: [],
      line: 'The images of a place: the wide shot, the seated plate, the standing plate, the sky behind.',
      logic: `class Plate  { Role Role;          // wide | seated | standing           C (the other chat)
               Angle Angle;        // none | close | full → only matching poses go there
               string Src; Marks Marks; int Edge; bool GreenSky; }
class Layers { List<Sky> Skies; List<Surround> Surrounds; }   // night, red moon · forest, snow   C
class State  { … string CharTint; }   // the tint on the people: fire from below, red alert   C`,
      text: ['pilote.js FORMAT1 places.decor (text for the image model)'],
      links: ['place', 'faces', 'staging'],
      old: ['stock/ (the first backgrounds)', 'tools/cutbg.py'],
      ideas: [] },

    // ================================================================= MAKING IT
    { no: 32, id: 'ai', n: 'AI in the loop', ic: '🤖', cat: 'make', st: '~', where: 'essais/creer/pilote.js', phases: ['A', 'F'],
      line: 'What the AI fills, from which cards, in which format. Text where logic doesn’t exist yet.',
      logic: '',
      text: ['pilote.js SYS1 + prompt1 (the story) · SYS2 + prompt2 (2 scenes in blocks)'],
      links: ['planner', 'conflict', 'person', 'place'],
      old: ['plan.js (prompts 1 and 2) · gen.js · orch.js screenplayPrompt'],
      ideas: ['« Spread the prompt » (his words): each card owns its prompt lines (its text part). The prompt = the text parts of the cards the step needs. When a card gets its logic, its text part shrinks.'] },

    { no: 33, id: 'planner', n: 'Planner', ic: '🧭', cat: 'make', st: '✗', where: '—', phases: ['F', 'S'],
      line: 'Scene objectives in → a scene in blocks out, with no AI.',
      logic: '',
      text: [],
      links: ['objective', 'technique', 'place', 'knowledge', 'mind', 'ai'],
      old: ['orch.js phases B–G (the story-level planner, in text)'],
      ideas: ['Search: for each objective, the techniques that serve it (useWhen.story) → for each, the people / infos / places where its conditions hold (Beliefs, Reasons, Activities) → keep the chains where every block passes and every objective is met → pick the one that engages most (#22).', 'It needs the cards it chooses from to be logic: Beliefs (#21), Mind (#17), Place (#5).'],
      log: [{ when: '07/12', q: '« maybe our system isnt compete enough yet then? »' }] },
  ];

  const byId = Object.fromEntries(D.map((d) => [d.id, d]));
  const api = { CATS, PHASES, D, byId };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SYSTEM = api;
})(typeof window !== 'undefined' ? window : globalThis);

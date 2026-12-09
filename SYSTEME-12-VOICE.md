# Card 12 — Personality & voice

## Where we are (07/12, in his words). Read only this.

1. **Mind** (#17) = what is in their head right now: what they feel (several emotions) and what they want (several things).
2. **Personality** (#12) = how this person usually reacts to what is in their mind:
   - what they **do**;
   - how they **say** it (the voice, for the AI to write the lines).
   - It changes as they evolve. A flaw is one of these behaviors.
3. **Block** (#13) = one action (« goes silent »). **How** it comes out depends on the person: a confident silence, a nervous « Uh… ». A **technique** (#18) is a pattern of blocks (« Don't answer » = asked → goes silent → dodges); it gets the variants of its blocks.
4. **Wound** (#11) is split (his yes): the past event → an Event · the belief it left → a Belief · what it makes them do → behaviors in Personality, with that event as source.
5. Next, one thing at a time: the variants of the « goes silent » block, picked by personality × mind × link. Then ✓ / ✗ examples.
6. **08/12: types, not text** (« we must avoid free text as much as we can, unless it's the final output that we see on screen »). The classes are at the top of card 12 in `system.js`; his answers are in its log.
   - **Done:** « goes silent » is enums only: manner, gaze, face, the feeling **under** it when the two differ (his emotion-mix reference), length, and whether it starts then stops. A behavior is `{ manner, when, only }`. The manner is also an optional slot of the block (🙂 in the editor; set by hand, it wins). The editor shows chips, not a sentence.
   - **Built (08/12, second pass):** a person has `traits: [{ a: 'kind', b: 'direct', w: 78 }]`. A block that costs something says what it protects and sacrifices (`COSTS`: asking again what they already sense is hidden = my goal over their feelings). The condition `would` refuses it below 35 %, with why, and the editor shows it red. Between 35 and 64 they're torn: a 0.9 s hesitation (looks away), then the line comes out nervous. The 3 examples to mark: 📚 Technique bank › 🎭 Traits. The pose sheets ask for the mixes (« smile+embarrassed »).
   - **Built (09/12):** a trait moves and keeps its history (`traits[].history`: scene, kind, size, from → to, by whom, which block). **Receive** (+5 toward the pole that protected them) · **Cost** (−5; a betrayal = to the far end, 10) · **Witness** (at the end of the scene, if the chooser got what they wanted). The trait also picks the dodge (kind: back to the activity · torn: « It’s… / Forget it. » · direct: « What about you? »), lets it go (`dropsIt`), answers for, lets slip. No free « how » left on any block: `manner, gaze, at, timing, volume, gesture, starts, feel` → `howOf` writes the words (the only free text: what is on screen). Seen in 📚 bank › ⚖️ (5 moments × kind / torn / direct) and 📈 (the 4 shifts).
   - **Not built yet:** **Disprove** (needs Belief traits) · 12 stakes × whose (**not before the planner is done**, his 08/12) · Belief and Style traits. His 88 conflicts and the check: `TRAITS-EXAMPLES.md`.

Everything below is the history of how we got here. You don't need it.

---


The long version of card 12 in `system.js` (Écrire › 🗺️ System map › 🗣️ Voice); the card is the registry, keep both in step. Touches 1 Person, 4 Link, 11 Wound, 17 Mind, 18 Technique. Nothing is coded yet.

His message (07/12, word for word):
> voices should be bringed back. How do our system construct characters?
> how should voice be part of the person's card (want, relationship to conflict, world, words they avoid) and how should they interact with techniques?
> look at system.md. dont "voices" also influence action-taking how should we manage that? responsabilities. links, splits?
> when x character is in the scene with y other character and they have a voice associated with him / or his archetype/personality (With Shiv: becomes more defensive, eager and emotionally reactive.) then the scene should be made in consequence o
> THe first section of this answer is wow : [an AI answer, kept in `essais/voix/ai-answer-07-12.md`, without the image links]

What he liked (section 1 of that answer): each voice block has a **default**, then **"when …"** lines (wants something, cornered, hurt, angry), then **"with …"** lines (strangers, authority, Shiv…), then **one core mechanism** that all the others come from. His own note from before (`histoire/_TO ADRESS 🫪🫶 chars dy.md`): « Voices are actually dynamics, can be just with groups / person or everyone ».

---

## 1. How the system builds a person today

**In the core (`core.js:250`)**, a person is only this:

```csharp
class Person {                       // world.people
  string Id, Name;                   //                                              ✓ core
  Role   Role;                       // the job → what people say about it (ROLES)  ✓ core · the bridge, « Knows too much »
  Emotion Mood;                      // the mood at the start (EMOTIONS)            ✓ core · silences ×, face, « voice: sharp »
  List<Motive> Motives;              // a reason to hide / to let slip (MOTIVES)    ✓ core · the silence, the dodge (core.js:470)
  string Deep, Wants;                // what they really want                       ✓ core · the tracking (deepOf, core.js:661)
  bool Captive; string Side;         //                                             ✓ core
}
```

- There is **no voice, no trait and no link on the person.**
- The core has `TRAITS` (`core.js:31`), but only to say what a move shows and what people say about a job. A person doesn't carry them.
- So today, **how someone talks** = their mood and their reason to hide or leak, and nothing else. Two people with the same mood and the same reason sound the same: they fail the name-swap test (`histoire/📑 Theory/Write Good Dialogue.md` § 11).

**The old engines had more (🗄️):**

| Where | What | Talk or act? |
|---|---|---|
| `fils.js:581` `VOICE` | one voice per pillar: chef = « short sentences, calm orders, never justifies himself » | talk |
| `fils.js:540` `FLAWV` | the flaw in the voice: colère = « sentences rise fast, cuts people off » | talk |
| `fils.js:566-571` `TRAITS` `PTRAITS` `FTRAITS` | what they DO when it counts: dares, acts violently, never forgives, works in secret, backs away (weighted per pillar and flaw) | **act** |
| `forge.js:1574` `voiceOf` | voice = 1st pillar + « sometimes » the 2nd + the flaw; **after a loss the voice changes** (grief / grudge / flight) | talk, changes over time |
| `blocs.js:103` `PERSOS` | anxious / shy / calm / confident / arrogant: the delay before answering, the gaze, **which dodge they pick**, a line for the AI | **both, in one object** |
| `FORGE-CAP.md:226` | « the voice comes from the wound »: Justin counts people, Amare gives short orders, Melissa answers with gestures | both |
| `essais/creer/exemple-3-techniques.md:33` | Justin: « talks about others before himself; reassures; too much detail when he lies » + tic « when afraid, he tidies » | both |

**So yes: voice already drove actions in the old engines.** `PERSOS` picked the dodge, and `PTRAITS` picked what someone does. The forge kept the two apart (`voice` and `acts` are sent separately to the AI, `forge.js:1640`). `blocs.js` kept them in one object.

---

## 2. The class (C: my proposal, to correct)

```csharp
class Voice {                          // on the Person (lasting, evolves between episodes like the rest of the card)
  string        Mechanism;             // the one line every other field comes from         C (from the AI answer he liked)
                                       //   Tom: « he measures where he stands »  ·  Justin (Les piles): « he needs to be needed »
  // his 4 sources (Write Good Dialogue § 11), in his order:
  //   1. the want: NOT stored here. It is the scene goal (GOALS, core.js:635), read live.
  ConflictStyle UnderAttack;           // 2. attacks | jokes | shuts down | concedes to come back | over-explains | leaves      J (source) · C (list)
  string        World;                 // 3. vocabulary, references, precision                → the AI only (not representable in the core)
  List<string>  NeverSays;             // 4. the words they avoid                             → the AI only (in the prompt, not a blocking check: CLAUDE.md 30/10)

  Delivery      Default;               // how they talk by default (§ 3)
  List<Habit>   Habits;                // 2-3: interrupts · answers late · answers with a question · over-explains · minimizes (« It's fine. »)
                                       //      · mirrors the other's words · hears only what suits them             C (from the AI answer)
  List<Shift>   Shifts;                // 3-5 « when … » + 2 « with … » (§ 4)
  Shift         Contradiction;         // how they sound against what they feel: a Shift whose trigger is hidden, the inner line shows it
}
```

### 3. Delivery: what one shift changes, and what reads it

A concept exists only as a field, a condition, a rule or a test (`SYSTEME.md` § 1). So each dimension says who uses it:

| Field | Values | Read by | In the core? |
|---|---|---|---|
| `Pace` | silences × (like `EMOTIONS.sil`) | the minivid | computable now |
| `Length` | words per bubble (short / normal / runs on) | the prompt + the 2-3 bubble rule (CLAUDE.md « Écriture ») | prompt |
| `Asks` | questions / statements | the prompt; `turn` dodge = answers with a question | partly |
| `Turns` | interrupts / waits / redirects / doesn't answer | **a block** (cuts off, answers for, dodges) | **act** |
| `Direct` | says it / hints / avoids | **which dodge** (`DODGES`, core.js:155) and which bridge form (`FORMS`) | **act** |
| `Humor` | none / teasing / sarcasm / self-mocking | the `tease` motive (core.js:209) | partly |
| `Shows` | shows the feeling / hides it / leaks it | the face: the emotion's face or `neutral` (`moodBeat`, core.js:472) | computable now |
| `Words` | vocabulary of the world | the AI only | — |

### 4. Shift: « when … » and « with … »

```csharp
class Shift {
  Trigger When;      // who or what turns it on, from the widest to the narrowest:
                     //   everyone · a group (strangers, authority, family, someone below, someone attractive)
                     //   · a link (loves, fears, owes, admires, resents, knows my secret)  ← domain 4, not in the core
                     //   · one person (Shiv) · an emotion (angry, jealous, ashamed)
                     //   · their goal's state (cornered = 🛡 / ✗ lost · has won = ✓ done; already in GOALS)
  Delivery Talk;     // what changes in how they talk (on top of Default)
  Leans    Does;     // what changes in what they DO: which dodge, which block they reach for, a tic (Justin tidies)
  string   Why;      // in one line, from the Mechanism
}
```

Example, Tom (the line he quoted): `When: person Shiv · Talk: Direct=says it, Shows=leaks, Pace ×0.7 · Does: answers before she finishes (Turns=interrupts), doesn't dodge · Why: she is the one person whose rank he can't read`.

---

## 5. His questions, with variants (he decides)

**A. Voice and action: one object or two?**
- **A1, one profile, two outputs.** A Shift has `Talk` and `Does`. « With Shiv: defensive, eager, reactive » is one sentence, so it stays in one place. The core reads `Does`; the prompt and the minivid read `Talk`. (This is what `blocs.js` PERSOS did.)
- **A2, two classes sharing the triggers.** `Voice` (talk) and `Conduct` (act), each with its own Shifts. The responsibilities are clean, but « with Shiv » is written twice. (This is what fils did: `VOICE` and `PTRAITS`.)
- **A3, voice only talks.** What they do under pressure lives in the Wound (domain 11: « what it makes them do under pressure », FORGE-CAP § 6). The voice reads it.
- My lean (C): **A1**. In his own examples, talk and act change together.

**B. Where does « with Shiv » live?**
- **B1, on the person** (Tom's card: `When: Shiv`). One direction only.
- **B2, on the link** (domain 4). His dynamics are often a pair: « Allan and Nabil are both passionate and teasy together », « Thom acts like he doesn't like Lilas ». One link, both sides.
- **B3, both.** Groups and emotions go on the person; one-person dynamics go on the link.

**C. Several shifts at once** (Tom, angry, with Shiv, in front of Logan):
- **C1**: the narrowest wins (person > link > group > everyone), and the emotion is added on top, like `moodBeat` today.
- **C2**: the person who counts most in the room wins (Logan in the room → Tom with Logan, even when he is talking to Shiv).
- **C3**: they all add up, and a conflict between them becomes an inner line in the tracking (« wants to answer Shiv, watches Logan »).

**D. Breaking the voice.** The AI answer: « his voice doesn't randomly change. Every variation is triggered. » Proposal (C): a block played out of someone's voice needs a cause before it in the chain (an event, a loss, a hurt). Without one, it is refused in the editor with the reason, like a weak link. That is the moment « the salesman disappears ». This applies to the chain of blocks, not to the AI's words (no blocking validator: CLAUDE.md 30/10).

**E. Voice and techniques: three ways** (they can all exist; which one first?)
- **E1, voice = the manner of a step.** « Don't answer » is the same step for everyone, played three ways: Michael, 2 s of silence then « We're done. »; Saul, talks faster and changes the subject; Roman, a joke. Today the dodge comes from the motive (`dodgeOf`, core.js:470): the voice would come before it, or after it?
- **E2, voice = a `requires`.** A technique only fits certain voices: « Knows too much » by teasing needs `Humor=teasing`; a minimalist's one question needs `Length=short, Direct=hints`.
- **E3, voice = what triggers it.** A Shift's `Does` reaches for a technique: Logan « when testing someone: short questions, watches the reaction » → he reaches for a test.
- My lean (C): **E1 first**. It is the smallest, it uses `dodgeOf` and the minivid, and it shows right away.

**F. The scene « made in consequence ».** At the start, and each time someone enters or leaves, a mood changes or a goal changes state, the core computes each person's **active voice** = Default + the Shifts that match + the mood. It shows in the beat-by-beat tracking next to « feels » (« voice: defensive, eager — Shiv is here »). The minivid plays it, the prompt receives it, and the blocks lean with it.

---

## 6. What comes next (after his corrections)

1. He corrects the class (§ 2-4) and picks A, B, C, D and E.
2. Then **✓ / ✗ pairs** (step 4): the same bench situation, the same block chain, with **one field changed**. The first ones (C):
   - « Les piles », Justin with Melissa vs Justin with Ruby: the same question about the bag. With Melissa he reassures and decides for her; with Ruby he gives too many details (and the details leak). His tic (he tidies) shows with both.
   - Don't answer: the same step, three voices (E1).
   - A block out of voice, with and without a cause before it (D).
3. Then code: `Voice` on the person in `core.js`, `voiceOf(W, S, p)` = the active voice, the tracking, the minivid, the prompt. The pairs become tests.

---

## 7. His second message (07/12): responsibilities

Word for word:
> Voice (#12): its own card, or a field on Person?
> how do we make voices work with `Emotion Mood;` · `List<Motive> Motives;` · `string Deep, Wants;` and especially, techniques? and also scene blocs? and also the final dialog geneation. btw "🎬 The pilot" is our official generation/product right now. u must tie it with this process
> À, qu'est-ce que ça influence aussi : les pose sheets qu'on va avoir, les poses ou émotions que tu vas choisir pendant la scène, comment ça va se deliver ? En fait, j'ai vraiment beaucoup de choses à penser. Est-ce que c'est vraiment juste le concept de voix, ou c'est d'autres concepts qui se mélangent ensemble ? Pis, est-ce qu'on devrait créer quelque chose de nouveau, du genre comportement ? pt pas, J'ai des doutes, j'ai des doutes là
> Pense aux responsabilités de chacun, puis de commun. Tous ces concepts-là dont je t'ai parlé se mélangent ensemble de manière organique, et les responsabilités sont bonnes.

**This section replaces A (§ 5) and thins the class in § 2.** All of it is C.

### 7.1 Its own card, or a field on Person? Both, like Reasons.

- The **card** holds the class, its rules and its tests.
- The **Person** holds one voice, as a field (`Person.Voice → #12`). That is already how Reasons (#9) and Wound (#11) work.

### 7.2 Is it only voice? No. The « voice block » mixes five things.

Tom's block (from the AI answer), cut by the question each line answers:

| Tom's line | The question it answers | The card that already owns it |
|---|---|---|
| « He measures where he stands in the hierarchy » (the core mechanism) | **why** he is like that | **#11 Wound / need** (lasting; changes between episodes) |
| « With Shiv: defensive, eager, emotionally reactive » | **who** Shiv is to him | **#4 Link** (one direction: Tom → Shiv) |
| « When he finally has power … » / « when cornered » | **where** his goal stands | **#17 Mind** (goal state: ✓ / 🛡 / ✗) |
| « When feeling threatened » | **what** he feels | **#10 Emotion** |
| « Polite, overexplains, excessive niceties, shorter sentences » | **how** it comes out | **#12 Voice** |

So Voice keeps **only the last row**: how this person sounds and looks, plus the table « this state → this manner ». The other four are inputs it reads, not things it owns.

**No new « Behavior » card.** Behavior is the *result* (what we see on the chain, played by the staging), computed from those five. A Behavior card would copy them, the way Tracking copied Mind before they merged.

### 7.3 Each one's job (one question each)

| Card | Answers | Lives | Decides | Never decides |
|---|---|---|---|---|
| #1 Person | who it is | lasting | nothing: it holds the others | — |
| #11 Wound | why they're like that, and what touches it | lasting, evolves | a **trigger** (a word, a departure, someone) → a state (an emotion, « bound by ») | the words |
| #4 Link | what Y is to X | lasting, changes with events | turns **on** a voice shift while Y is there | the words |
| #9 Reasons | why hide / let slip **this info** | per info | **whether** it is hidden or slips · whether we care (R5) | how it is played (it gives only a default) |
| #17 Mind | what they want **now** | per block | **which goal**, and which blocks serve it | how |
| #10 Emotion | what they feel **now** | per block | **intensity**: silences ×, which family of face | **whether it shows** (Voice decides) |
| #12 Voice | how **this person** does it | lasting + shifts | the **manner** (pace, length, asks, direct, humor, shows) · **which variant** among the allowed ones (the dodge, the form of the line) · the words for the AI · their poses | what happens, which goal, whether they hide |
| #18 Technique | which pattern of blocks does what to the audience | per scene | the steps, their conditions | the manner |
| #29 Staging | the beats | output | turns the manners into silences, faces, looks | — |
| #30 Faces | the drawn cells | per person | which cells, drawn how | — |

**The rule on action** (his « don't voices also influence action-taking? »):
- Voice **never adds** an action or a goal. Mind, Reasons and the conditions say what can happen.
- When several options are allowed, **voice picks**: which dodge (back / turn / cut), which form of the line, which chain the planner prefers for a goal (Michael lets the other talk; Logan asks short questions and watches).
- The one exception is a **tic**: a beat inside a block, not a new block (Justin tidies when he is afraid). It changes nothing in the world, but the audience can read it (« his body betrays him », Les piles, intention 3).

### 7.4 What they share: one resolver, in a fixed order

For each beat, the manner is built in layers, and each layer only touches what it owns:

1. **The block / the technique step**: *what* happens (says, dodges, goes silent).
2. **The reason** (#9): the default way to hide or slip it. Shame = looks down, 1.8 s. *Today: `MOTIVES.play` / `say`.*
3. **The voice** (#12), active = default + the shifts that match now (link to someone here, a group, the goal's state, the emotion):
   - it replaces the default where it has an opinion (Michael doesn't look down);
   - it fills the open choices (the dodge, the form, the line length). *New.*
4. **The emotion** (#10): scales the silences, gives the face, **if the voice lets it show**.
   - If the voice hides it, the face stays calm and the feeling goes into the **inner line** of the tracking.
   - That is the « contradiction » (sounds X, feels Y), and the audience sees it only through irony. *Today: `moodBeat`, core.js:472.*
5. **Explicit** (a tone in the slot, a hand edit, the AI's `j`): the last word.

**Inside 3: when several shifts match.**
- The narrowest wins (one person > a link > a group > everyone).
- The emotion is added on top.
- A clash between two shifts becomes an inner line (« answers Shiv, watches Logan »).
- This replaces C, as a proposal.

**The thinner class** (replaces § 2):

```csharp
class Voice {                          // the surface only: how it sounds and looks
  Delivery     Default;                // pace, length, asks, direct, humor, shows (§ 3)
  Body         Body;                   // base posture, talking gesture: the pose sheet's base and talk cells     C (new)
  List<Habit>  Habits;                 // 2-3 · a tic = a beat (when afraid → tidies)
  List<Shift>  Shifts;                 // When: a link (#4) · a group · a goal state (#17) · an emotion (#10) · a trigger of the wound (#11)
  string       Words; List<string> NeverSays;   // → the AI only
}
class Shift { Trigger When; Delivery Talk; Body Body; Prefer Picks; string Why; }   // Picks: weights on the allowed options, never a new one
// Mechanism and ConflictStyle (§ 2) move to #11 Wound: Need + UnderPressure (FORGE-CAP § 6 already had « what it makes them do under pressure »).
```

### 7.5 Techniques, blocks, the pilot

**Techniques.**
- The contract: a step leaves **open choices** (which dodge, which form, how long the silence, who looks), and the voice fills them.
- A technique never names a voice, and a voice never names a technique.
- « Don't answer », the same step:
  - Michael: 2 s, then « We're done. »
  - Saul: « Funny you ask— » / « Did I tell you about the parking? »
  - Roman: « Wow. Big question. Next. »
- Later, maybe (E2): a technique's « use when » reads the voice (a teaser → « Knows too much » by teasing).

**Scene blocks.**
- No new block. The blocks stay generic.
- The voice gives the default for the slots that exist (`tone`, `dodge`; `auto` = by the reason, then by the voice).
- The editor's right panel shows « voice now: defensive — Shiv is here ».
- A block played out of voice with nothing before it to cause it is **warned**, with the reason (D).

**The pilot (the product).** Four ties, as text first (the card's 📝 part), then logic:

1. **Call 1 (the story).** FORMAT1 people get a `voice`: `{ "default": …, "habits": [2], "with": [{ "who": id or group, "change": … }], "when": [{ "state": …, "change": … }], "words": …, "never": […] }`.
2. **Call 2 (the scenes).** prompt2 gets each person's voice **and the active one for each scene**: the engine computes it from who is there and their links. The AI writes the lines in that voice.
   - Where the AI leaves `j` empty, the resolver fills it from the voice (silence, face, how).
   - The lines the engine writes itself (« lets slip ») pick their form by the voice (`Asks` = questions → « Pharmacists take risks now? »).
3. **The pose sheets.** Each cell is described **as this person**, not generically:
   - Ruby's « angry »: very still, eyes fixed, the polite smile gone. Michael's: the same, quieter.
   - The base cell = their posture.
   - A tic gets a cell (Justin wiping a glass).
   - Which 6 cells: the faces the scenes use (`posesOf` today), then those the voice allows to show (someone who hides needs « cold » more than « scared »).
4. **The delivery.** The minivid reads silence / face / how / look from the resolver (step 5).

### 7.6 One moment, by layer (to mark ✓ / ✗)

Les piles. Justin killed Amare; the audience knows. Reason: strategy (he hides). Emotion: anxious. Voice: talks about others first, reassures, **too many details when he lies**, tic: tidies when afraid, `Shows = hides`.

**A. Ruby asks** (Link: she's the widow, and she's investigating → his overexplaining turns on):
> Ruby: « Where were you, around eleven? »
> Justin *(0.3 s, too fast; calm face; wipes the same glass)*: « At the counter. All night. »
> « Ask Marco. He had his three beers. »
> « Four, actually. »
> *(inner: afraid · the audience sees the glass)*

**B. Melissa asks the same** (Link: he loves her → protective):
> Melissa: « Where were you, around eleven? »
> Justin *(1 s)*: « Here. Why, did someone bother you? »
> « Did you eat? »

The same block chain (asks → answers, the reason hides), and one link changed. In A the details leak; in B he turns it back to her.

---

## 8. His third message (07/12): personality = behaviors · mood vs emotion · end to end

Word for word:
> In Ecrire -> Old -> Creer we had a simple but good way to make characters.
> Btw behaviors (ideally they have a source) are conditional and characters evolution is change of behavior.
> I wanna question the nuance between Emotion and Mood.
> 1. We should undertand how each components work in the system and then decide. Voice is for the output / way they say things ofc.
> 2. I dont get it.
> 3.
> Show me end to end how it would work. Like the scene receive the scene objective, then how do voices and all of the rest makes a good story
> Btw where is the personality of the characters held? Isnt that the behaviors? Under x circonstance try to flee. Cause often the voice is linked with action if the system force an action that is confrontatice with a voice that is the opposite its kinda bad.
> and like some voices / persobalities / moods are more likely to use some techniques you know.

**He is right, and § 7.2 was wrong on one point.** I said « no Behavior card ». But personality is nowhere in the system today, and personality *is* a set of conditional behaviors. That is the card that was missing. Voice is one of its outputs.

### 8.1 What the old Créer did (`forge.js:26`, `fils.js:566`)

One quick choice per person: **1 or 2 pillars + 1 flaw.** From that one choice, five things came out:

| Out | From | Example (le protecteur) |
|---|---|---|
| What they **do** | 7 leanings, 0 to 3: dares, acts violently, never forgives, stands by their people, works in secret, backs away, saving face first (`fils.js:566` TRAITS, PTRAITS, FTRAITS) | loyalty 3, violence 1.5, grudge 0.5 |
| How they **talk** | `fils.js:581` VOICE + `:540` FLAWV | « talks about others before himself, reassures » |
| How they **look** | 6 faces drawn in that pillar's way (`forge.js` PILLARS.faces) | anger: « fierce, stepping forward, one arm out as if shielding someone » |
| Their **entrance** | `sur`: the moment that shows who they are | « takes the blow in place of someone else, without a word » |
| What **others say** | `exp` (a reputation) | « someone says they owe them their life » |

And **evolution = a change of behavior with a source**: losing someone you loved and blaming someone (the « bascule », `fils.js:561`, `forge.js:1574`) changes the leanings (`BASCULE_T`: violence +1.5, grudge +2) **and** the voice (« SINCE ISA'S DEATH: …; before, it was: … »).

That is his point: one source (who they are) feeds what they do, how they talk and how they look. It is simple because the person is filled in two taps, and good because all three outputs agree.

### 8.2 The proposal (C): Personality = behaviors, each with a source

```csharp
class Personality {                    // on the Person · lasting · changes only through an event (a source)
  List<Pillar>  Pillars;               // 1-2, weighted: the quick way to fill everything below (old Créer)   🗄️
  Flaw          Flaw;                  //                                                                    🗄️
  Leanings      Leans;                 // 0-3: dares, violence, grudge, loyalty, ruse, fear, pride: what they tend to DO   🗄️ fils TRAITS
  List<Behavior> Behaviors;            // the conditional part                                               C
}
class Behavior {                       // « under X, they tend to Y »
  Trigger  When;      // always · with someone (a link) · a group · a mood · an emotion · their goal's state · a wound trigger
  Does     Tends;     // weights on actions and techniques: flees, attacks, jokes, over-explains, goes silent, tests, tidies…
  Voice    Says;      // how it comes out in words: THE OUTPUT (« Voice is for the output », his words)
  Look     Shows;     // face and posture → a pose-sheet cell
  Source   From;      // a pillar · the flaw · a wound · an event (« since Amare died »)
  Event?   Since;     // evolution: the event that added or changed it; the behavior before is kept (« before, it was… »)
}
```

So:
- **Personality** answers « under X, what do they tend to do, say, show, and why ».
- **Voice** is the « says » part (plus the default way they talk). It is never the decider.
- **Card**: #12 becomes « Personality », with Voice as its output channel? Or a new card #34 Personality, and #12 stays Voice? (His choice.)

### 8.3 Mood vs Emotion

Three time scales. Today the core has **one** field, `mood`, which does both: its list mixes moods (relaxed, exhausted, anxious) and emotions (angry, scared).

| | Personality | Mood | Emotion |
|---|---|---|---|
| Lasts | episodes | the scene (hours) | a few beats |
| Comes from | pillars, flaw, wound, past events | what happened **before** the scene (an event) | **a block**: what was just said or seen |
| Aimed at someone? | — | no, diffuse | yes: angry **at** someone |
| Changes | rarely, through an event (evolution) | slowly; a strong emotion can tip it | rises on a block, fades back to the mood |
| Does | which behaviors exist | the baseline: pace, face at rest, which emotions come easily | the spike: a face, a silence; it can turn a behavior on (« when angry ») |

Ruby, in Les piles:
- **personality**: a charmer, double meanings, answers with a question, tests people, reads hands;
- **mood**: grief on a leash (Amare died two hours ago): the charm is off, control stays;
- **emotion**: pain, on the word « Amare » (beat 7), one silence, then back to cold.

### 8.4 His « 2. I don't get it », said again

There are two levels, and nothing forces an action against who someone is:
- **The story** decides **what the audience must get**: « Ruby starts to doubt Justin ».
- **The people** decide **how it happens**, from their behaviors. Justin doesn't go silent (he is a talker); he gives too many details, and *that* is what Ruby reads.
- The system **looks for** the techniques and actions where the people fit. If nobody fits, it takes another technique. An action against someone's personality only comes with a **source** right before it (an emotion spike, an event): then it is a beat (« the salesman disappears »), not a mistake.

His « 3. » is blank. It was the order of the layers; it is step 6 below.

### 8.5 End to end, one scene: how the system would make « Les piles » from data

« Les piles » (`essais/creer/exemple-3-techniques.md`) was made by hand. Its column « what filters » (§ 4 there) already used personality to choose the techniques. Here is each step as the system would do it, with the card that does it.

**Step 0 · Before the scene** (World, Person, Personality, Link, Mood)

| | Personality (pillars, flaw → behaviors, each with its source) | Link to the others | Mood at the start (from an event) |
|---|---|---|---|
| **Justin** | protector + ½ charmer · flaw: liar who over-explains · always: talks about others first, reassures (protector) · **when lying about something big: too many details** (flaw) · **when afraid: tidies** (tic, C) · when someone he loves is threatened: acts violently (the murder: the source) | loves Melissa (smothers her) · Ruby: the widow of the man he killed | on guard, calm on top (he killed Amare tonight) |
| **Ruby** | charmer + ½ mysterious · always: double meanings, answers with a question · **tests people: makes them repeat** · reads hands (« you lie with your mouth, never with your hands ») | investigating; she believed his alibi | grief on a leash (since Amare died, 2 h ago): charm off |
| **Melissa** | outsider · proud · when losing: accuses for form, then pays · when lying: it shows on her | done with Justin | on edge (she leaves at dawn) |

**Step 1 · The scene receives its objectives** (Scene objective, #16)
- Show « Melissa is done with something » (tease: she's leaving).
- Show « Ruby is not here to play » (her goal shows through what she does).
- Justin's body betrays him.
- The belief that must change: Ruby, **sure** of his alibi → **suspects** him.
- Place: the tavern, the dice. Here: Justin and Melissa; Ruby arrives.

**Step 2 · Each person's goal** (Mind, #17), derived from the world and the objectives
- Justin: keep the murder hidden from Ruby; keep Melissa at the table.
- Ruby: find out whether his alibi holds, without saying it.
- Melissa: leave without him knowing.

**Step 3 · Which behaviors are on** (Personality × who is here × links × mood)
- Ruby arrives, and Justin is afraid → « tidies » can fire, and « too many details » will fire if he lies to her.
- With Melissa → « decides for her » (« Another one? »).
- Ruby, in grief → the charm behaviors are off, « tests » is on.

**Step 4 · Choosing the techniques: the objective × who fits** (Technique, #18; the planner, #33)

For « Ruby starts to doubt Justin »:

| Candidate | Does the cast fit? | Chosen |
|---|---|---|
| Justin doesn't answer (Don't answer) | ✗ he talks and reassures: silence is against his behaviors, with nothing to cause it | no |
| Ruby accuses him | ✗ she tests, she never says it plainly; and it closes the question too early | no |
| Knows too much (Justin gives a detail only the killer knows) | ~ fits his flaw, but Ruby would have to bring something vague first | no (kept for later) |
| **The tell**: his tic, planted early, read later by someone who reads hands | ✓ Justin: « when afraid: tidies » + « too many details » · Ruby: « tests: makes him repeat » + « reads hands » + double meanings | **yes** |

« The tell » is not in the bank: a technique to make **with him** (I don't make techniques in his place).

So the **fit** is a field on each role of a technique: who tends to play it, and who only plays it with a cause.

**Step 5 · The chain of blocks** (Block, Condition, #13-14), generic, each checked:
1. `starts` dice;
2. `plays` (Justin wins);
3. `says` Melissa (accuses for form; her behavior « when losing »);
4. `says` Justin « Another one? » (decides for her);
5. `leaves` Melissa;
6. **beat: tidies** (the tic, planted, inside his next block);
7. `arrives` Ruby;
8. `joins` / `accepts`;
9. `asks` Ruby → Justin: the alibi;
10. `answers` Justin (a lie, three bubbles);
11. `says` Ruby (the double meaning, about Amare);
12. `leaves` Ruby;
13. beat: he undoes his piles.

**Step 6 · How each beat is played: the layers** (Reason → Personality / Voice → Mood → Emotion → explicit).
Beat 10, `answers` (Justin lies to Ruby):

| Layer | Gives |
|---|---|
| Block | Justin answers Ruby about the alibi; he hides (reason: fear of what she'd do) |
| Reason (#9) | default: eyes on her, 2 s of silence |
| Personality | « lying about something big → too many details »: replaces the silence with 0.3 s (too fast), and 3 bubbles instead of 1 · « afraid → tidies »: a beat with his hands |
| Voice (output) | his way: reassuring, concrete, numbers |
| Mood | on guard under calm: the face at rest stays calm |
| Emotion | fear, aimed at Ruby, caused by her question: the charmer **hides** it → calm face, the fear goes into his inner line |
| Explicit | — |

**Step 7 · The words** (AI, #32: the pilot's call 2). The AI receives the chain, and for each line the active behaviors and the voice. It writes only the words, in 2-3 bubbles:
> « Toute la soirée. » / « Douze chopes. Trois soupes. » / « Le vin du marchand, deux fois. »

**Step 8 · What the audience gets** (Audience rules, Loops, Beliefs: #15, #20, #21)
- Irony: we know he killed Amare, so we read the details as a lie.
- Ruby: **sure → suspects** (the objective ✓).
- A loop opens: « what does Ruby know? »
- The tic, planted at beat 6, is paid at beat 11: « Amare aussi, il comptait tout. » / « Surtout quand il mentait. »

**Step 9 · The images** (Faces, #30): each person's 6 cells, chosen from their personality and the emotions the scene uses, and drawn as them (old Créer: faces per pillar).
- Justin: base (the warm host), talking, **tidying the coins** (the tic gets a cell), calm smile hiding fear, frozen.
- Ruby: still and cold, eyes on his hands, the flash of pain (« Amare »).

**Step 10 · After the scene: evolution** (Personality, Since = this scene)
- Ruby: + « with Justin: watches his hands ».
- Justin: + « with Ruby: holds his hands still ». The source is « he knows she read him ».
- In the next episode the tic is gone, but only with Ruby, and that is a tell too.

### 8.6 What it changes in the pilot

- **Call 1 (the story)**: each person gets 1-2 pillars + a flaw (the old Créer's two taps), and the AI writes 3-5 behaviors from them, each with its source.
- **Call 2 (the scenes)**: it receives the behaviors that are on in each scene (step 3) and the fit of each technique (step 4). It writes the words in the voice (step 7).
- **Pose sheets**: the cells come from the personality (step 9).
- **Between episodes**: events add or change behaviors (step 10).

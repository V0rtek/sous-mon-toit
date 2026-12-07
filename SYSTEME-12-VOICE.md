# Card 12 — Voice (07/12) · status: C, waiting for his corrections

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

# The system map (07/12) — read this first

- **The cards**: `system.js`, one card per domain. It is the only list; this file doesn't copy it.
- **The page**: Écrire › 🗺️ System map (`essais/creer/systeme.html`). 33 squares by category; click one to open its card.

Justin, 07/12:
- « J'ai l'impression qu'au final, on crée des choses et ils sont oubliés. »
- « when u create stuff do it like its a C# class less like its a text hulabaloo from AI »
- « in order to run our system could be partially text/some pure logic. But the goal is to shift more & more toward pure logic. Top = logic part c# like class (box) : below what still runs with texts / in other ways. »
- « u cant make all those 30+ in one shot rn, multiple chats needed. »

## 1. How it runs: logic on top, text below

Every card has the same order:
1. **one line**: what it is;
2. **🟦 logic**: the class, what the code decides;
3. **📝 still runs as text**: what a prompt or the AI does instead, today;
4. **🔗 links**, **🗄️ what the old engines had**, **❓ questions**, **📜 your words**;
5. **💡 idea box**: how it would become logic.

Today: 14 ✓ in the core, 8 ~ partly, 11 ✗ not yet.

A card only moves one way: from text to logic. Nothing gets downgraded: where there is no logic yet, the text keeps running.

The earlier version of this § (no code before validated examples) would have frozen the 11 ✗ cards; you were right. The examples apply when a card moves from text to logic, not to running the system.

## 2. End to end (pure logic)

- **World** = tables:
  - Person;
  - Info: a sentence, true or false;
  - Event: who did what; it gives infos to whoever saw it and leaves a trace;
  - Link, Place;
  - Activity: moves → traits;
  - Reputation: thing → traits;
  - Object.
- **Belief** = person × info × how sure × source event. The audience is one more person.
- **A person** also has Reasons (to hide, to let slip), a Wound, a Voice, and a Mind that changes block by block.
- **Story** = a philosophical conflict (belief A against belief B, carried by people).
  - Forces push; choices cost.
  - Threads: plant → return → pay. A reversal flips a belief.
  - The story is cut into episodes. Each scene gets objectives (open, tease, reveal), and each person there gets a goal (Mind).
- **Scene** = a place + who is there + a chain of Blocks.
  - A block is placed only if its Conditions hold on the world + the current state.
  - The block then changes the state: beliefs, mood, who is here, the question waiting.
  - The Audience rules compute the effects: loops open, come back, close; irony; tension.
  - A Technique = a pattern of blocks on the chain, serving objectives.
  - Tracking = the state after each block.
- **Out**: Staging + Faces + Images turn the chain into silences, faces and plates.
- **In**: the holes are filled three ways:
  - by hand (the editor);
  - by the AI (text, where logic doesn't exist yet);
  - by the Planner (a search: candidates × conditions × objectives).

## 3. How we iterate (your words, 07/12)

> What it is is that you give me examples. I validate them and then maybe tell you why I can say they are wrong, and then maybe tell you why. After I've done maybe three examples or more, I can then tell you, and then you do more examples from what you've learned. You try to keep what I just said, and then we iterate again.

So:
1. I give examples.
2. You mark them ✓ or ✗, and say why when you can.
3. After three or more, I make new ones from what you said, and keep your reasons on the card (📜) as a criterion.
4. Repeat.

The ✓ / ✗ pairs in Technique bank › ✓ / ✗ Examples are this, for techniques.

## 4. Merge, remove, twist (my proposals, C: your answers decide)

1. **#21 Beliefs**: knowledge = rows of person × info × certainty (sure / suspects / doubts) × source.
   - The audience is one more mind, and irony = two rows that disagree on the same info.
   - From your « sure that Nico didn't kill Marc · suspects that Lily killed Marc » and « links… like databases ».
2. **#17 + #19 + « what they have in mind » → Mind**: goals, torn between two, bound by an emotion, covert (hunting without being seen).
   - Tracking = the mind's snapshot after each block.
3. **#28 → #25**: a reversal = a thread whose payoff flips a belief the audience held « sure ».
4. **#13, #14, #15 (block, condition, rule)** are the language every other card is written in, not story domains: put them in the middle.
5. **#7 → Reputation of anything**: a job, a family, a place, a person (« Victor never loses »).
6. **#30 + #31 → Images**: poses, plates, layers, tints.

Nothing to remove. Unsure:
- **#22 Engagement**: a score can turn into a validator, which CLAUDE.md forbids. Keep it as a view only?
- **#12 Voice**: its own card, or a field of Person?
- **#32 AI and #33 Planner**: they are two ways to fill the same holes. Keep them separate?

## 5. « Those become draggable blocks? »

No: only actions are blocks (#13). The other cards are **nouns**: they fill a block's holes (a person, an info, a place, a move), and the conditions read them.

Some cards bring new blocks with them:
- Place → « Hugo comes in through the back door », « the power cuts out »;
- Object → « Nora shows the receipt ».

In the editor, the verbs are on the left and the nouns are the values you drop into the holes.

## 6. Rebase the system on the 33, without breaking it?

Yes, one card per chat:
1. **Done (07/12)**: the registry, `system.js`. Each card points to its code.
2. **Per card**: its table moves out of `core.js` into `domains/<id>.js` (class + data + its conditions + its tests), and `core.js` assembles the files. The tests must stay green at every step: core 41, pilot 15, bench 44 situations.
3. **A card with no logic runs as text.** The card holds its prompt lines, and the AI prompt is assembled from the cards a step needs (« spread the prompt »). When the card gets its logic, its text part shrinks.
4. **The old engines are not touched** (forge, orch, act, fils, blocs v4, sous-texte, noyau): Créer and Créer v2 keep running. What they have is on the cards (🗄️).

Order proposed:
1. Place;
2. Beliefs (#21);
3. Mind (#17);
4. Threads (#25), where the long technique 2 lives;
5. Planner (#33).

« Maybe our system isn't complete enough yet? » Yes. The Planner chooses from Beliefs, Mind and Place, so those three have to be logic first.

## 7. Place (with the other chat's edits, 07/12)

It's in the card (#5). What changed (all C):
- **Name**: never the state (« The car, at night » becomes a state).
- **New fields**:
  - Forces: why they stay;
  - Covers: which eras / worlds the image can show;
  - States: full / empty / broken; parked / moving.
- **Exit** replaces CanLeave: Free | Costly | Blocked, per role. It is resolved role → state → place; « nobody leaves a moving car » is the state.
- **Plates** replace Bg, in #31.
- **Prop** goes to Object (#8).
- **Spots** stay: pharmacy + street = one place with two spots.

Not representable yet: « the darkness hides the world ».

## 8. Decisions (his words, the date)

- 07/12 · long technique: **2**, « the question that comes back »: a question dodged early comes back, word for word, later, when the answer costs more. It lives in #25.
- 07/12 · the iteration: § 3, in his words.
- 07/12 · « l'intention(s) de base » = the characters' intentions AND the story's intention. Both are above each example.
- 07/12 · « I like the FORGE-ORCHESTRATION.md phases »: the phases A–G are on the map, with the cards each phase uses.
- 07/12 · the one line goes on top of every card; the idea box goes at the bottom; the grid has categories and links.
- 07/12 · « place example is sick »: that validates the format; the content stays C.
- 07/12 · logic on top, text below; shift toward logic (§ 1).

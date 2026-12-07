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

Today (07/12, after his answers): 30 cards in use (13 ✓ in the core, 7 ~ partly, 10 ✗ not yet), 2 merged (#19 → #17, #28 → #25), 1 set aside (#22).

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
- **Belief** = a row Person × Info × how sure × source event (a database join: Person, Info, Event stay their own cards). The audience owns rows too.
- **A person** also has Reasons (to hide, to let slip), a Wound, a Voice, and a Mind (goals) read again after every block.
- **Grammar** (#13–15): a Block (a verb with holes) is placed only if its Conditions hold; the Audience rules compute what it does.
- **Story** = a philosophical conflict (belief A against belief B, carried by people).
  - Forces push; choices cost.
  - Threads: plant → return → pay. A payoff that flips a belief = a reversal.
  - The story is cut into episodes. Each scene gets objectives (open, tease, reveal), and each person there gets a goal (Mind).
- **Scene** = a place + who is there + a chain of Blocks.
  - A block is placed only if its Conditions hold on the world + the current state.
  - The block then changes the state: beliefs, mood, who is here, the question waiting.
  - The Audience rules compute the effects: loops open, come back, close; irony.
  - A Technique = a pattern of blocks on the chain, serving objectives. A long one = a thread.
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

## 4. Merge, remove, twist (my proposals; his answers, 07/12, in § 9)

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

## 9. Closing the chat (07/12): his answers, mine, the pack

**His answers** (the map's questions, in order):
1. Place: « keep place like that ».
2. Reputation of anything: yes. « Remind why it's there »: card #7, box 🎯 What it is for. Today it has one use, the bridge of « Knows too much », which is the accountant ↔ trait pairing.
3. Voice A–E: in another chat.
4. #13–15 = the grammar: yes, « maybe something more specific ». Working name « the grammar »; the name is his.
5. #19 into #17: yes, « Mind (goals) ».
6. Beliefs with a certainty, the audience a mind: yes.
7. #28 into #25: yes.
8. #30 + #31: no, kept apart.

Also:
- Engagement (#22): « ignore it ». Set aside.
- « Person would become a belief?? » No. Person, Info and Event stay. Only the rows « who knows what » move into one table, like a join table in a database. Today those rows are `info.known` and the core's knows / knowsThat / doubts / public.

**My answers:**
- **The pilot and the map.**
  - The pilot runs on `core.js`, the ✓ cards (blocks, conditions, rules, techniques play its 2 scenes).
  - It makes 2 calls: the story (SYS1 + prompt1) and the 2 scenes in blocks (SYS2 + prompt2).
  - The catalog and the blocks list are already pulled from the core. The rest is hand-written in `pilote.js`.
- **Spread the prompts on the cards**: a good idea, if the assembled prompt stays the same letter for letter at first (a test), so nothing breaks.
  - Then each card's lines are edited on its card, and shrink when it gets its logic.
  - The risk: pieces read like a list. So a fixed order, and the glue sentences stay in the assembler.
- **The ✓ / ✗ comparison on screen** comes back when:
  - a card moves from text to logic;
  - a technique is made;
  - the planner gives its chains (`COMPARE` in `system.js`).
- **The planner** is the proof. A v0 can run on the core as it is (C).
- **Scene blocks**: yes, a catch-up.
- **Long technique 2**: decided, not built. It is a thread (#25).
- **Techniques in the map**: card #18, box 🎯.
  - Short = a pattern inside one chain (blocks, conditions, effects by the rules, serving objectives and goals).
  - Long = a thread: plant, return and pay are short patterns in different scenes.
  - His 3: Knows too much, Don't answer, Someone answers for them.
- **Bank and Revue**:
  - the Revue (05/12) reviewed the older format;
  - the bank (07/12) is the current one;
  - my proposal: the Revue goes to 🗂 Old (his OK).

**The pack** = `NEXT` in `system.js`: the 📦 box on the map, one chat each. Read it before starting a chat.

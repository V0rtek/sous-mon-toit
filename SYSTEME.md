# The system map (07/12) — read this first

Justin, 07/12:
- « J'ai l'impression qu'au final, on crée des choses et ils sont oubliés. »
- « Like hella fucking clear system working and iterable that covers like everything. »
- « when u create stuff do it like its a C# class less like its a text hulabaloo from AI »
- « Maybe we should work through micro systems… And maybe I should let you build less and put more effort into claryfing? »

This is the only entry point. Each domain of the system gets one **card** (§ 2), and each card has the same fields.
Nothing gets built without a card. Nothing from an old engine gets dropped without a line on its card.

## 1. The method: one domain at a time

1. **You pick** a domain from the list (§ 2).
2. **I show its class** (like § 3), with no code yet:
   - each field, its type, who decided it (J / C), what reads it, and whether it is in the core;
   - what the old engines had for it, with `file:line`.
3. **You correct the class**: keep, drop, rename, add.
4. **I give ✓ / ✗ pairs**: the same situation with ONE field changed, plus the criterion (the condition that refuses it). You mark 👍 or 👎.
   - Already live: Technique bank › ✓ / ✗ Examples.
5. **Then code**: the class goes into `core.js` with its conditions, and the pairs become tests.
6. **The card logs your decision** (your words, the date). Status → validated.

Rules that keep it logical:
- **A concept exists only as one of these**: a field, a condition, an audience rule, or a test. If I can't write it as one, I write « not representable yet ». No paragraph instead.
- **Every condition has a ✓ example and a ✗ example**, and a test that passes on both.
- **C = my proposal.** Only J is final.
- **In the chat**: at most 5 lines, plus where to look.

## 2. The domains (everything, by level)

Status:
- ✓ = in the core, tested
- ~ = partly
- ✗ = not in the core
- 🗄️ = an old engine had it

| # | Domain | One line | Core today | Old engines had (🗄️) |
|---|---|---|---|---|
| | **WORLD: what is true** | | | |
| 1 | Person | who they are, their mood, their job, their reasons | ~ `people` | forge `PILLARS` `FLAWS` · fils `TRAITS` `VOICE` `GROW` · blocs `PERSOS` |
| 2 | Info | something true, and who knows it | ✓ `infos` | forge `INFO_K` · fils `SECRET` · soustexte `SORTES` |
| 3 | Event | what happened, and how someone knows | ✓ `events` | forge `EVK` · orch `TRACE` `SEED` · fils `MOMENTS` |
| 4 | Link | what two people are to each other | ✗ | forge `RELS` · fils `LINK` `ENDS` · blocs `LIENS` |
| 5 | **Place** | where it happens: what's there, who can leave | ~ `PLACES` | blocs `LIEUX` (entrances, spots, things, idle, events) · orch `SPOTS` `PROP` · fils `PLACES` |
| 6 | Activity & moves | what people do there, and the trait each move shows | ✓ `ACTS` | blocs `ACTS.suivi` (what the audience follows: whose turn, the full glass) · soustexte `ACTIVITES` |
| 7 | Job & reputation | what people say about a job, trait by trait | ✓ `ROLES` `TRAITS` | soustexte `ROLES` |
| 8 | Object | a thing with a history and a charge | ✗ | fils `THINGS` · forge `OBJ` · orch `PROP` (« a gun on the wall fires ») |
| | **INSIDE A PERSON** | | | |
| 9 | Reasons | why they hide, why it slips out | ✓ `MOTIVES` | soustexte `MOTIFS` · orch `MOTIVE` |
| 10 | Emotion & tone | how they feel, and how it changes silences and face | ✓ `EMOTIONS` `TONES` | |
| 11 | Wound / belief / need | the event before, the belief it made, what triggers it | ✗ | FORGE-CAP § 6 « Blessures » · orch `FLAW` · fils `BASCULE` |
| 12 | Voice | how they talk, and what they reach for (« with Shiv: … ») · **card: `SYSTEME-12-VOICE.md`** (07/12, waiting for him) | ✗ | fils `VOICE` `FLAWV` `PTRAITS` · forge `voiceOf` · blocs `PERSOS` · FORGE-CAP § 8 (the laws of dialogue) |
| | **THE SCENE** | | | |
| 13 | Block | one action, its holes, its conditions | ✓ `BLOCKS` | blocs `ACTS` (the 12) · soustexte `BLOCS` |
| 14 | Condition | what must be true for a block | ✓ `CONDS` | |
| 15 | Audience rule | what a block does to the audience | ✓ `RULES` R1–R11 | |
| 16 | Scene objective | what the story wants from the scene | ✓ `OBJECTIVES` | orch `JOB` (a scene's jobs) |
| 17 | Person's goal | what each one wants in the scene | ✓ `GOALS` | blocs `INTENTIONS` |
| 18 | Technique | a pattern on the chain of blocks | ✓ `techniques-bank.js` (3) | `techniques.js` (yours, J) · soustexte `TECHS` · blocs `TECHS` `ESQUIVES` |
| 19 | Beat tracking | does / wants / feels, block by block | ✓ `track` | |
| | **THE AUDIENCE** | | | |
| 20 | Loops | the questions the audience keeps | ✓ `loops` | soustexte `BOUCLES` `FERMETURES` · orch `WAIT` |
| 21 | Knowledge & irony | who knows what; what the audience knows that a character doesn't | ✓ `knows` `knowsThat` `public` `irony` | orch `GLIMPSE` |
| 22 | Engagement | is it understood, is it engaging | ~ `tension` 0–4 | forge `LED` (attached, curious, stakes, moving) |
| | **THE STORY / THE EPISODE** | | | |
| 23 | Philosophical conflict | belief against belief | ✗ | REFERENCE-THEORIE § 1 · FORGE-CAP « Thèmes » |
| 24 | Episode / act | the story circle, the main choice | ✗ | orch `CIRCLE` · act.js `ARC` `MAIN` · FORGE-ORCHESTRATION phases A–G |
| 25 | Threads & payoffs | plant → comes back → pays (long techniques) | ✗ | fils `KIND` `FORMS` `RAISE` · forge `MVD` (« a payoff never comes cold ») · blocs `later` `PAIES` |
| 26 | Choices | who decides, A or B, what it costs | ✗ | orch `CHOICE_ORDER` `FLAWCH` `ALT` |
| 27 | Forces | rival, culprit, keeper, clock… what each does next | ✗ | orch `KIND_OF` `ATTEMPT` `HIDE` |
| 28 | Reversals & surprises | what must be planted, when it turns | ✗ | FORGE-CAP « Retournements » · `histoire/_ Banks/Surprises.md` |
| | **PRODUCTION** | | | |
| 29 | Staging | silences, timing, who looks at whom | ✓ `minivid.js` | `mise.js` `mise-data.js` |
| 30 | Faces & poses | the pose sheets, the expressions | ~ pilot | forge `PILLARS.faces` · mise `FACES` |
| 31 | Backgrounds | the images of the places | ✓ `PLACES.bg` | |
| | **MAKING IT** | | | |
| 32 | AI in the loop | what the AI fills, from which data | ~ `pilote.js` | `plan.js` · `gen.js` · orch prompts |
| 33 | Planner | scene objectives → a scene, without AI | ✗ | |

## 3. A worked example: Place, as a class

Each field shows who decided it, what reads it, and whether it is in the core.

```csharp
class Place {                                // a location of the world (core.js PLACES, world.places)
  string        Name;                        // "The tavern"                          C  ✓ core · the scene's title
  Background    Bg;                          // image, framing, filter, or a gradient C  ✓ core · minivid
  List<Activity> Activities;                 // what people do here                   C  ✓ core · condition actHere (refuses « starts chess » in a car)
  bool          CanLeave;  string WhyNot;    // can someone walk out?                 C  ✓ core · condition canLeave (refuses « leaves » in a moving car)
  bool          CanTouch;  string WhyNot;    // glass between them?                   C  ✓ core · condition touch (refuses « touches » in the visiting room)

  // in v4 (blocs.js LIEUX, 05/12), NOT in the core:
  List<Entrance> Entrances;                  // the door → outside, the stairs → upstairs   C  🗄️ who can arrive, and from where
  List<Spot>    Spots;                       // at a table, at the counter: who can be where, doing what   C  🗄️
  List<Thing>   Things;                      // the stairs, the door, the till: what a scene can use        C  🗄️
  Dictionary<Thing, Fact> Ordinary;          // what is normal here (the stairs → someone lives upstairs)   C  🗄️
  Dictionary<Spot, List<Gesture>> Idle;      // what hands do when nobody talks (turns a coin)              C  🗄️
  List<Interruption> Events;                 // the door opens and the cold comes in; a glass breaks        C  🗄️
  Stage         Stage;                       // where each one stands in the played scene                   C  🗄️

  // in orch.js (23/11), NOT in the core:
  List<string>  OffScreen;                   // the cellar, the yard: where things happen, said, never shown   C  🗄️
  Thing         Prop;                        // the object a debate turns around (a candle burning down)       C  🗄️
}
```

Three questions for you (the class isn't final until you answer):
1. What is a Place **for**?
   - My reading (C): it says what can happen here (activities), who can leave or touch (conditions), and what is lying around for a scene to use (things, interruptions).
   - Is anything missing, or wrong?
2. Which 🗄️ fields come back?
   - My suggestion: **Things** and **Interruptions** first. They give the scene objects and events from the place, so not from the AI.
3. Is it the place that knows « nobody leaves a moving car »?
   - Or is it the activity (« driving »)?
   - Today it is the place.

## 4. Order of work (my proposal, C)

1. **Place** (§ 3): small, half done, and it proves the method.
2. **Threads & payoffs** (25). Your long technique 2, « the question that comes back », lives there. The core has nothing for it yet: first its class, then the technique.
3. **Planner** (33), to answer « can I drop the objectives and get a scene without AI? ».

## 5. Decisions (his words, the date)

- 07/12 · long technique: **2**, « the question that comes back »: a question dodged early comes back, word for word, later, when the answer costs more.
- 07/12 · the method: examples as the unit of agreement, ✓ green next to ✗ red, with a criterion. (Technique bank › ✓ / ✗ Examples.)
- 07/12 · « voices should be bringed back »: card 12 written (`SYSTEME-12-VOICE.md`), his questions A–F to answer.
- 07/12 · « l'intention(s) de base » = the characters' intentions AND the story's intention. Both are shown above each example.

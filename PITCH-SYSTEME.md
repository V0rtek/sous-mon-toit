# Pitch — the system part (04/12)

Justin's draft with its holes filled (kept in his voice), then suggestions. Audience: investors and people outside the
industry. Goal: make the sale — show the problem, then strong solutions.

## The text

…through a complex backend using AI, databases and a procedural system. Why?

Because AI can't make movies. It can write a line. It can't tell a story.
It struggles with keeping things consistent, writing dialogue that sounds like real people, hiding what characters really
feel, surprising you, and paying off something it set up earlier. And that's just for the length of one scene.
For a whole episode, it's even worse.

I'm gonna try not to nerd out, so here's what it is, in two parts.

**Moat #1: a database of granular screenwriting techniques that the AI uses.**
AI has read every screenwriting book. It knows the words, not the moves. Ask it for subtext, and you get a character saying
"I'm hiding my feelings."
I tried to make this work without a system, only with prompts. Dozens of them. It just doesn't work.
You really have to break each technique down into sub-techniques. And most of them are causal chains: you plant something in
minute one, you pay it off in minute four, and nobody is allowed to say it out loud in between.
AI can't keep track of:
- who knows what, and who's lying about it;
- what each character wants right now, and what they're hiding;
- how each one feels, and how that shifts line by line;
- what was planted earlier and still has to pay off;
- what the audience suspects, and what it doesn't know yet;

all at the same time, while staying consistent. Which brings the second moat.

**Moat #2: a procedural system that pieces everything together.** I've been building procedural systems since I was 14.
What AI does today, about 50 lines into an episode: it hallucinates, it forgets things, and by the end it doesn't make sense
anymore. So we're building a system that tracks the whole story — every fact, every secret, every promise made to the
audience — and keeps it consistent for 1, 2, 3, 10, 20 episodes.

And that's what I'm building.

So we're two things:
- a simple surface: you watch a show;
- a complex backend: a writers' room that never forgets, building you a plot that keeps you hooked.

## Problems vs our solutions (one slide)

| What AI does on its own | What we do |
|---|---|
| Writes the most predictable next line (that is literally how it works) | A playbook of techniques pushes every scene off the obvious path, with when to use each move and when not to |
| Says feelings out loud ("I'm so angry at you") | Subtext techniques: the audience understands without anyone saying it |
| Forgets and contradicts itself after a while | A story engine tracks every fact, secret and promise, episode after episode |
| Characters act for no reason | Every action has a cause the viewer saw first |
| Writes things the screen can't show | The engine knows what the player can show, and writes for it |

## Suggestions

1. **One analogy everyone gets**: "AI is a brilliant actor with amnesia. We built the director and the script supervisor."
   (On a film set, the script supervisor is the person whose whole job is continuity: that is our procedural system.)
2. **Pre-empt "but Sora / Veo already make videos"**: "Video AI solves the pixels. Nobody solves the story." Investors know
   video generation; say why it is not your competitor before they ask.
3. **Show it, in 20 seconds**: the same moment written by AI alone, then by the system. AI alone: "I'm upset that I lost."
   With the system: "Nah. Nah-nah. You heated your dice." Nobody says he lost, and everyone gets it. (Our demo scene « Les
   piles » has this.)
4. **Make the moat defensible in one sentence**: "Anyone can call the same AI. Nobody else has the playbook: every technique
   broken down from real films by a screenwriter, with when to use it and when not to. It grows every week; a competitor
   starts at zero."
5. **Keep claims defensible**: "about 50 lines in" is your observation: say "in our tests". Better: a measured number (the same
   episode written by AI alone and by the system, contradictions counted). We can produce it for the deck.
6. **Words for non-experts**: "procedural system" → "a story engine, like a game engine but for plots"; "database of
   techniques" → "a playbook".
7. **The order of the section**: the problem (AI can't tell a story) → why (the craft is hidden; consistency is long) → the two
   moats → the proof (the demo) → what the viewer gets.
8. **Your credibility, in one line**: "I've been building procedural systems since I was 14, and for months I've been breaking
   down scenes from real films into these techniques."

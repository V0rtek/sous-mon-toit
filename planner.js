// planner.js — THE PLANNER (card #33 « Planner » of system.js). 09/12.
// Justin, 08/12: « Main goal = Planner functional with pure logical defined responsability classes. From scene objectives you get
// blocks. Scene from objectives. … something like x does y because z which triggers a, where xyza are class from our system map. »
//
// A scene in:  { id, n, place, act?, here: [people there], objectives: [{ k, info, loop? }], goals?, moods? }
// Blocks out:  the chain, played by the core, each block with WHY (typed) and WHAT IT TRIGGERS (typed).
//
// Seven parts, one job each (a class each, in C# terms). None writes a sentence except Explain, at the very end (the final output).
//   Pick      objective  → the techniques that can do it                  (reads: Objective #objective, Technique #technique)
//   Cast      technique  → who plays which role, or why nobody can        (reads: Person #person, Reasons #reasons, Condition #condition)
//   Fill      a slot that isn't a role (the move, the line)               (reads: Activity #activity, Reputation #reputation, Info #info)
//   Chain     technique + cast → its blocks, in order                     (reads: the technique's steps)
//   Merge     several chains → one (a block one already has isn't redone) (reads: Block #block)
//   Glue      a block refused → the block that makes its condition true   (reads: Condition #condition → Block #block)
//   Judge     the scene played → a score (objectives done, techniques found, blocks refused)
//   Explain   each played block → « x does y because z → triggers a »     (writes: typed links, then the words)
(function (root) {
  const C = (typeof require !== 'undefined') ? require('./core.js') : root.CORE;
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uniq = (a) => [...new Set(a)];

  // ============================================================ Pick: objective → techniques
  // An objective that needs no technique: the audience SEES it (show an info; reveal a source = show the event that gave it)
  const DIRECT = {
    show: (W, o) => [{ b: 'sees', s: { who: 'public', fact: o.info } }],
    reveal: (W, o, S) => { if (o.loop !== 'source') return null; const L = (S.loops || []).find((b) => b.info === o.info && b.kind === 'source' && !b.closed);
      const e = L && W.source(L.from || L.who, o.info) || W.events.find((z) => (z.gives || []).includes(o.info)); return e ? [{ b: 'sees', s: { who: 'public', fact: e.id } }] : null; },
  };
  const Pick = {
    direct: (W, o, S) => (DIRECT[o.k] ? DIRECT[o.k](W, o, S) : null),
    // → [{ id, hint }]: the hint says how the technique's X relates to the objective's info (x: 'betrays' = X is an info whose
    //   source event betrays it: Knows too much teases the husband's secret by letting slip what his following gave him)
    techs: (o) => Object.entries(C.TECHS).flatMap(([id, T]) => T.useWhen.story.filter((h) => h.goal === o.k && (!h.loop || !o.loop || h.loop === o.loop)).map((hint) => ({ id, hint }))),
    infos: (W, o, hint) => (hint && hint.x === 'betrays' ? uniq(W.events.filter((e) => (e.betrays || []).includes(o.info)).flatMap((e) => e.gives || [])) : [o.info]),
  };

  // ============================================================ Cast: who plays which role
  // The conditions the chain itself makes true are not checked here (a question waiting, someone in the game, the bridge: Fill).
  const MADE_BY_CHAIN = ['asked', 'knowsAnswer', 'inAct', 'offerTo', 'bridge'];
  const Cast = {
    // every way to give the technique's roles to the people here, the info role = the objective's info
    all(W, S, id, o, here, hint) {
      const T = C.TECHS[id], roles = Object.entries(T.roles), people = roles.filter(([, [ty]]) => ty === 'person').map(([k]) => k), infos = roles.filter(([, [ty]]) => ty === 'info').map(([k]) => k);
      const out = [], refused = [];
      const perm = (left, pool, acc) => { if (!left.length) { out.push({ ...acc }); return; } for (const p of pool) perm(left.slice(1), pool.filter((z) => z !== p), { ...acc, [left[0]]: p }); };
      for (const xi of Pick.infos(W, o, hint)) { const base = {}; for (const k of infos) base[k] = xi; perm(people, here, base); }
      const ok = [];
      for (const R of out) {
        const conds = [...T.useWhen.person.map((p) => ({ c: p.c, from: 'useWhen' })), ...T.requires.filter(([c]) => !MADE_BY_CHAIN.includes(c)).map((c) => ({ c, from: 'requires' }))];
        const res = conds.map(({ c, from }) => { const [cid, ...a] = c; const r = C.CONDS[cid].test(S, W, ...a.map((k) => (R[k] !== undefined ? R[k] : k))); return { c: cid, args: a.map((k) => R[k] || k), from, ok: r[0], why: r[1] || '' }; });
        const fails = res.filter((r) => !r.ok);
        if (fails.length) refused.push({ tech: id, roles: R, fails }); else ok.push({ tech: id, roles: R, holds: res });
      }
      return { ok, refused };
    },
  };

  // ============================================================ Fill: the slots that aren't roles
  const Fill = {
    // Knows too much, the trigger: a move that shows a trait people say about their job (contrast first), else a vague line the info's detail answers
    trigger(W, x, act) {
      const I = W.info(x), A = act && W.act(act);
      if (I && I.kind === 'identity') {
        const gs = Object.keys((A && A.moves) || {}).map((g) => [g, C.bridgeOf(W, { info: x, act, move: g, noAlts: true })]).filter(([, p]) => p.ok)
          .sort((a, b) => (a[1].kind === 'contrast' ? 0 : 1) - (b[1].kind === 'contrast' ? 0 : 1) || (b[1].force || 0) - (a[1].force || 0));
        return gs.length ? { b: 'plays', s: { move: gs[0][0] } } : { refused: { c: 'bridge', why: `no move in ${A ? A.n : 'this scene'} links to what is said about the job` } };
      }
      const L2 = { ...C.LINES, ...(W.lines || {}) }, rk = I && Object.keys(L2).find((k) => (L2[k].touches || []).some((a) => I.detail && I.detail[a]));
      return rk ? { b: 'says', s: { line: rk } } : { refused: { c: 'bridge', why: 'no vague line touches what they know' } };
    },
  };

  // ============================================================ Chain: technique + cast → blocks
  // A step's options: the first that fits is the default; the last step's other options make other candidates (dodges / leaves / the cut).
  const Chain = {
    // useElse (12/12, A3): a step with an « else » (what the person does when they can't do the step) takes it instead.
    hasElse: (id) => C.TECHS[id].steps.some((st) => st.else),
    of(W, id, cast, sc, wayOut, useElse) {
      const T = C.TECHS[id], R = cast.roles, blocks = [], other = (p) => (p === R.P ? R.Q : R.P);
      for (const [n, st0] of T.steps.entries()) {
        const st = useElse && st0.else ? { ...st0, ...st0.else, else: true } : st0;
        const last = n === T.steps.length - 1;
        let opts = st.blocks;
        if (last && wayOut && opts.includes(wayOut)) opts = [wayOut];
        const b0 = opts[0], who = R[st.who];
        if (b0 === '⟂') break;   // the scene cuts here
        const from = { tech: id, step: n, n: st.n, key: !!st.key, roles: R, ...(st.else === true ? { else: true } : {}) };
        if (b0 === 'plays' || b0 === 'says') {
          const f = Fill.trigger(W, R.X, sc.act);
          if (f.refused) return { refused: { tech: id, roles: R, fails: [{ ...f.refused, ok: false }] } };
          blocks.push({ b: f.b, s: { who, ...(f.b === 'says' ? { to: other(who) } : {}), ...f.s }, from }); continue;
        }
        const B = C.BLOCKS[b0], s = {};
        for (const slot of Object.keys(B.slots)) {
          if (st[slot]) s[slot] = R[st[slot]];
          else if (slot === 'who') s.who = who;
          else if (slot === 'to') s.to = other(who);
          else if (slot === 'info') s.info = R.X;
          else if (slot === 'dodge') s.dodge = 'auto';
        }
        blocks.push({ b: b0, s, from });
      }
      return { blocks };
    },
  };

  // ============================================================ Merge: several chains → one
  // A step is already done when an earlier block is one of its options, by the same person, to the same person
  // (Knows too much's « How do you know? » IS Don't answer's question: his 06/12 merge).
  const Merge = {
    join(chains) {
      const out = [];
      for (const ch of chains) for (const bl of ch) {
        if (!bl.from.tech) { out.push(clone(bl)); continue; }
        const st = C.TECHS[bl.from.tech].steps[bl.from.step];
        const done = out.find((y) => st.blocks.includes(y.b) && y.s.who === bl.s.who && (y.s.to || null) === (bl.s.to || null));
        if (done && !bl.from.key) { done.also = [...(done.also || []), bl.from]; continue; }
        out.push(clone(bl));
      }
      return out;
    },
  };

  // ============================================================ Glue: a refused block → the blocks that make its condition true
  // A2 (12/12): generic. Every block declares what it makes true (core.js BLOCKS[b].makes, in the conditions' own words). A
  // condition fails → the blocks that make it (its slots from the condition, the others from what the scene has) → tried on
  // the live state; if their own conditions fail, the same again for those (up to 3 deep). The shortest that works wins.
  // 🗄️ the table FIX (here → arrives…, inAct → joins + accepts or starts), written by hand on 09/12: what it did now comes from
  // the blocks' makes, and « who arrives where an inviting game goes on joins it » is a custom (below), not a fix.
  const CUSTOMS = {   // C: what goes with a block, in a place: typed, said in the why (cls 'activity')
    joinsTheGame: { after: 'arrives', t: 'who arrives where an inviting game goes on asks to join it',
      want: (S, W, x) => (S.act && W.act(S.act.k) && W.act(S.act.k).invite && !S.act.with.includes(x.who) ? ['inAct', [x.who]] : null) },
  };
  const Glue = {
    MAX: 6, DEPTH: 3,
    makers(c) { if (!C.CONDS[c] || C.CONDS[c].story) return [];   // who knows what = the story: never glued
      return Object.entries(C.BLOCKS).flatMap(([b, B]) => (B.makes || []).filter((m) => m[0] === c).map((m) => ({ b, B, m }))); },
    // the slot values to try: the condition's arguments where makes names the slot; the others from the scene (typed)
    options(W, S, sc, mk, args) {
      const x = {}; mk.m.slice(1).forEach((ref, k) => { if (ref !== '*' && args[k] != null) x[ref] = args[k]; });
      const people = uniq([...(S.present || []), ...(sc.here || []), ...(sc.comes || []), ...args.filter((a) => W.people.some((p) => p.id === a))]);
      const dom = { person: people, witness: people, activity: uniq([sc.act, S.act && S.act.k].filter(Boolean)), info: W.infos.map((i) => i.id) };
      let out = [x];
      for (const [slot, ty] of Object.entries(mk.B.slots)) {
        if (x[slot] != null || (mk.B.opt || []).includes(slot)) continue;
        const D = dom[ty]; if (!D || !D.length) return [];
        out = out.flatMap((o) => D.map((v) => ({ ...o, [slot]: v })));
      }
      return out.filter((o) => !(o.who && o.to && o.who === o.to));   // nobody does it to themself
    },
    holds(S, W, c, args) { return C.CONDS[c].test(S, W, ...args)[0]; },
    // every sequence (shortest first) that makes c(args) true from S
    solve(W, S, sc, c, args, depth) {
      const out = [];
      for (const mk of this.makers(c)) for (const x of this.options(W, S, sc, mk, args)) {
        const sim = clone(S), r = C.apply(sim, W, mk.b, x, sc);
        if (r.ok) { if (this.holds(sim, W, c, args)) out.push([{ b: mk.b, s: x }]); continue; }
        if (depth <= 1) continue;
        const f = r.fails.find((z) => this.makers(z.c).length); if (!f || (f.c === c && String(f.a) === String(args))) continue;
        for (const sub of this.solve(W, S, sc, f.c, f.a, depth - 1)) {
          const sim2 = clone(S); if (!sub.every((bl) => C.apply(sim2, W, bl.b, bl.s, sc).ok)) continue;
          if (C.apply(sim2, W, mk.b, x, sc).ok && this.holds(sim2, W, c, args)) out.push([...sub, { b: mk.b, s: x }]);
        }
      }
      return out.sort((a, b) => a.length - b.length);
    },
    // the fix for a refused block: the first failed condition some block makes, then the customs of what was added
    fix(W, S, sc, bad) {
      for (const f of bad.fails) {
        if (!this.makers(f.c).length) continue;
        const seq = this.solve(W, S, sc, f.c, f.a || [], this.DEPTH)[0]; if (!seq) continue;
        const sim = clone(S), out = [];
        for (const bl of seq) {
          C.apply(sim, W, bl.b, bl.s, sc); out.push({ ...bl, from: { glue: f.c, for: bad.b, args: f.a } });
          for (const [id, K] of Object.entries(CUSTOMS)) { if (K.after !== bl.b) continue; const w = K.want(sim, W, bl.s); if (!w) continue;
            const more = this.solve(W, sim, sc, w[0], w[1], this.DEPTH)[0]; if (!more) continue;
            for (const m of more) { C.apply(sim, W, m.b, m.s, sc); out.push({ ...m, from: { glue: w[0], custom: id, act: sim.act && sim.act.k, for: bl.b, args: w[1] } }); } }
        }
        return { early: !!C.BLOCKS[seq[0].b].early, blocks: out, c: f.c };
      }
      return null;
    },
    run(seed, sc, before) {
      let blocks = sc.blocks, r, rs, glued = [];
      for (let k = 0; k <= this.MAX; k++) {
        r = C.play(seed, [...(before || []), { ...sc, blocks }]); rs = r.scenes[r.scenes.length - 1];
        const bad = rs.steps.find((s) => !s.ok); if (!bad) break;
        const live = C.play(seed, [...(before || []), { ...sc, blocks: blocks.slice(0, bad.i) }], { live: true }).live;
        const add = this.fix(r.W, live, sc, bad); if (!add) break;
        // early: right after the pretext (who comes, comes at the start of the action), else just before the refused block
        const first = blocks.findIndex((bl) => !(bl.from && bl.from.pretext)), at = add.early ? Math.min(bad.i, first < 0 ? 0 : first) : bad.i;
        blocks = [...blocks.slice(0, at), ...add.blocks, ...blocks.slice(at)]; glued.push(...add.blocks);
      }
      return { blocks, r, rs, glued };
    },
  };

  // ============================================================ Turns: the people act on their goals (A4, 12/12)
  // The author (the chain) proposes, the people dispose. After each block, the one it puts on the spot (a question waiting for
  // them, else who it was aimed at, else who asked the question it closed) may answer with their goal's move; when the chain is
  // done, someone whose goal is still open may press. A move is placed only if it holds on the live state (its conditions,
  // `would` and `dares` included). The table goal → move is mine (C): to validate.
  const holder = (W, S, p, info) => S.present.find((z) => z !== p && C.views(S, W).knows[z] && C.views(S, W).knows[z].includes(info));
  const MOVES = {
    // find out: ask whoever knows; asked twice and still nothing → let it go (only if they sense something: dropsIt's own rule)
    learn: { by: 'C', opens: true, serves: ['asks', 'dropsIt'], tries: (W, S, g, p, n) => { const z = holder(W, S, p, g.info); if (!z) return [];
      return n < 2 ? [{ b: 'asks', s: { who: p, to: z, info: g.info } }] : [{ b: 'dropsIt', s: { who: p, to: z }, ends: true }]; } },
    // find out how they know: « how do you know that? », once
    source: { by: 'C', opens: true, serves: ['asksHow'], tries: (W, S, g, p, n) => (n < 1 ? [{ b: 'asksHow', s: { who: p, to: g.from, info: g.info } }] : []) },
    // keep it hidden: only when a question waits for them. First silence; right after their silence, the dodge; a second
    // question after a dodge → they leave if they can, else they dodge again
    hide: { by: 'C', serves: ['silent', 'dodges', 'leaves'], tries: (W, S, g, p, n, last) => { if (!S.question || S.question.to !== p) return [];
      if (last && last.b === 'silent' && last.s.who === p) return [{ b: 'dodges', s: { who: p, dodge: 'auto' } }];
      return n >= 2 ? [{ b: 'leaves', s: { who: p } }, { b: 'dodges', s: { who: p, dodge: 'auto' } }] : [{ b: 'silent', s: { who: p } }]; } },
    // get under their skin: let slip something about them they don't know you know
    unsettle: { by: 'C', opens: true, serves: ['letsSlip'], tries: (W, S, g, p, n) => (n < 1 ? W.infos.filter((I) => I.about === g.who).map((I) => ({ b: 'letsSlip', s: { who: p, to: g.who, info: I.id } })) : []) },
    // stay away: leave
    avoid: { by: 'C', opens: true, serves: ['leaves'], tries: (W, S, g, p) => [{ b: 'leaves', s: { who: p }, ends: true }] },
    keep: { by: 'C', serves: [], tries: () => [] },   // keeping the game going = staying in it: no move of its own
  };
  const Turns = {
    MAX: 16,
    run(seed, sc, blocks0, before) {
      const live = (bl) => C.play(seed, [...(before || []), { ...sc, blocks: bl }], { live: true });
      const r0 = live(blocks0), rs0 = r0.scenes[r0.scenes.length - 1], W = r0.W;
      const goals = {}; for (const g of rs0.goals || []) goals[g.p] = g;
      const queue = [...blocks0], out = [], n = {}, moves = [];
      const holdsOn = (S, bl) => { const S2 = clone(S); return C.apply(S2, W, bl.b, bl.s, sc).ok; };
      const over = {};   // who let their goal go (dropsIt, leaves): they stop acting on it
      const move = (S, p, last, why) => { const g = goals[p]; if (!g || !MOVES[g.k] || !S.present.includes(p) || over[p]) return null;
        const st = C.GOALS[g.k].st(S, W, g, p); if (st === 'done' || st === 'lost') return null;
        for (const { ends, ...bl } of MOVES[g.k].tries(W, S, g, p, n[p] || 0, last)) if (holdsOn(S, bl)) return { ...bl, from: { goal: g.k, g: { k: g.k, info: g.info, from: g.from, who: g.who, act: g.act }, who: p, turn: why, n: n[p] || 0, st, ...(ends ? { ends } : {}) } };
        return null; };
      let S = live([]).live, closed = null;
      while (out.length < this.MAX) {
        const last = out[out.length - 1];
        // who is on the spot
        const spot = S.question ? S.question.to : last && last.s.to ? last.s.to : closed;
        let pick = null;
        if (spot && spot !== 'public') { const m = move(S, spot, last, 'reacts');
          const nx = queue[0], same = m && nx && nx.b === m.b && nx.s.who === m.s.who;
          if (m && !same && !(nx && nx.s && nx.s.who === spot && holdsOn(S, nx))) pick = m; }
        if (!pick && queue.length) { // the author proposes, the person disposes: a chain block they refuse → their goal's move instead
          const nx = queue[0], m = nx.s && nx.s.who && !holdsOn(S, nx) ? move(S, nx.s.who, last, 'instead') : null;
          queue.shift(); pick = m ? { ...m, from: { ...m.from, instead: nx.b } } : nx; }
        else if (!pick) { // the chain is done: whoever still has an open goal presses (in the order of the scene)
          for (const p of S.present) { const m = move(S, p, last, 'presses'); if (m && MOVES[goals[p].k].opens) { pick = m; break; } } }
        if (!pick) break;
        // a block that serves someone's goal counts as one of their moves, whoever placed it (the chain or the goal)
        const gw = goals[pick.s && pick.s.who]; if (gw && MOVES[gw.k] && MOVES[gw.k].serves.includes(pick.b)) n[pick.s.who] = (n[pick.s.who] || 0) + 1;
        if (pick.from && pick.from.goal) { moves.push(pick); if (pick.from.ends) over[pick.s.who] = true; }
        const q0 = S.question; out.push(pick); S = live(out).live;
        closed = q0 && !S.question ? q0.from : null;
        if (S.present.length < 2 && !queue.length) break;
      }
      return { blocks: out, moves, goals, served: n };
    },
  };

  // ============================================================ Judge: the scene played → a score
  const Judge = {
    score(rs, wanted, ways, turns) {
      const obj = rs.objectives.filter((o) => o.ok).length, techs = wanted.filter((t) => rs.techs.some((x) => x.tech === t && x.ok)).length;
      const refused = rs.steps.filter((s) => !s.ok).length, g = turns ? this.goals(turns) : { acted: 0, conflict: 0 };
      return { n: obj * 10 + techs * 3 - refused * 5 - (ways || 0) * 0.5 + g.acted + g.conflict * 2, obj, objOf: rs.objectives.length, techs, techsOf: wanted.length, refused, ...(turns ? g : {}) };
    },
    // A4: +1 per person who acted on their goal (any block that serves it); +2 per conflict = two goals on the same info, one to find it out, one to keep it
    //   hidden from that person, both acted on in the scene
    goals(turns) {
      const by = {}; for (const [p, k] of Object.entries(turns.served || {})) if (k) by[p] = true;   // a block that served their goal, placed by the chain or by them
      const G = Object.values(turns.goals), seek = G.filter((g) => ['learn', 'source'].includes(g.k));
      const conflict = seek.filter((a) => G.some((b) => b.k === 'hide' && b.info === a.info && (!b.from || b.from === a.p) && by[a.p] && by[b.p])).length;
      return { acted: Object.keys(by).length, conflict };
    },
  };

  // ============================================================ Explain: « x does y because z → triggers a »
  // Each link is typed: { cls: a system-map card id, id, … }. The words come last (toText), from the types.
  const Explain = {
    step(W, rs, st, bl, prev, start) {
      const because = [], triggers = [], x = st.x, P = W.person(x.who) || {};
      const f = bl.from || {};
      if (f.glue) because.push({ cls: 'condition', id: f.glue, for: f.for, args: f.args });
      if (f.custom) because.push({ cls: 'activity', id: f.act, custom: f.custom });
      if (f.pretext) because.push({ cls: 'activity', id: f.pretext });
      if (f.direct) because.push({ cls: 'objective', id: f.direct, info: f.obj.info, loop: f.obj.loop || null });
      if (f.goal) because.push({ cls: 'mind', id: f.goal, g: f.g, who: f.who, turn: f.turn, st: f.st, ...(f.instead ? { instead: f.instead } : {}) });
      if (st.dodge) because.push({ cls: 'block', id: 'dodge', way: st.dodge });
      if (f.tech) because.push({ cls: 'technique', id: f.tech, step: f.step, n: f.n });
      if (f.else) { const main = C.TECHS[f.tech].steps[f.step], S0 = prev ? prev.S : start;   // the « else »: which condition of the main step refused it
        const why = C.BLOCKS[main.blocks[0]].pre.map(([c, ...a]) => (C.CONDS[c] && c !== 'would' && c !== 'knowsThat' && c !== 'here' ? C.CONDS[c].test(S0, W, ...a.map((r) => ({ who: x.who, to: f.roles.P === x.who ? f.roles.Q : f.roles.P, info: f.roles.X })[r])) : [true])).find((z) => !z[0]);
        because.push({ cls: 'condition', id: main.blocks[0], refused: true, why: why ? why[1] : 'the main step doesn’t hold' }); }
      for (const a of bl.also || []) because.push({ cls: 'technique', id: a.tech, step: a.step, n: a.n });
      if (f.tech) for (const p of C.TECHS[f.tech].useWhen.person) {
        const [c, role, side, xr] = p.c; if (c !== 'motive' || f.roles[role] !== x.who) continue;
        const m = W.motive(x.who, side, xr ? f.roles[xr] : undefined); if (m) because.push({ cls: 'reasons', id: m.m, side, on: m.on || null });
      }
      if (st.extra && st.extra.choice) because.push({ cls: 'voice', id: 'trait', pole: st.extra.choice.pole, w: st.extra.choice.w });
      if (st.extra && st.extra.torn) because.push({ cls: 'voice', id: 'torn', pole: st.extra.torn.pole, w: st.extra.torn.w });
      for (const e of st.effects || []) {
        if (e.r === 'Δ') triggers.push({ cls: 'voice', id: 'shift', who: e.shift && e.shift.who, t: e.t });
        else if (e.interp) triggers.push({ cls: 'knowledge', id: e.r, mv: e.mv, who: e.h, t: e.t });   // 12/12: a belief made, changed or disproved
        else if (e.mv) triggers.push({ cls: 'loops', id: e.r, mv: e.mv, t: e.t });
        else triggers.push({ cls: 'rule', id: e.r, ok: e.ok !== false, t: e.t });
      }
      // one chip per rule: a rule that moved a loop says so; the same rule twice is said once
      for (let k = triggers.length - 1; k >= 0; k--) { const l = triggers[k];
        if ((l.cls === 'rule' && triggers.some((m) => m.cls === 'loops' && m.id === l.id)) || triggers.findIndex((m) => m.cls === l.cls && m.id === l.id && m.mv === l.mv) < k) triggers.splice(k, 1); }
      const was = prev ? prev.S.knows : C.views(start, W).knows, now = st.S.knows;
      for (const p of Object.keys(now)) for (const i of now[p]) if (!(was[p] || []).includes(i) && W.info(i)) triggers.push({ cls: 'knowledge', who: p, info: i });
      for (const p of Object.keys(st.S.mood || {})) { const m0 = prev ? prev.S.mood[p] : start.mood[p]; if (m0 && m0 !== st.S.mood[p]) triggers.push({ cls: 'emotion', who: p, from: m0, to: st.S.mood[p] }); }
      return { i: st.i, who: x.who, does: st.b, ok: st.ok, because, triggers, fails: st.ok ? [] : st.fails.map((z) => ({ cls: 'condition', id: z.c, why: z.why })) };
    },
    all(W, rs, blocks, start) { return rs.steps.map((st, k) => this.step(W, rs, st, blocks[k] || {}, k > 0 ? rs.steps[k - 1] : null, start)); },
    // the words (the final output only)
    link(W, l) {
      const nm = (p) => (p ? W.name(p) : '?');
      if (l.cls === 'technique') return `🧩 ${C.TECHS[l.id].name} · step ${l.step + 1} (${l.n})`;
      if (l.cls === 'condition') return l.refused ? `🚫 not « ${l.id} »: ${l.why}` : `🔒 ${l.for} needs « ${l.id} »`;
      if (l.cls === 'activity') return `♟️ the pretext: ${W.act(l.id) ? W.act(l.id).n : l.id}`;
      if (l.cls === 'objective') return `🎯 ${l.id}${l.loop ? ' ' + l.loop : ''} ${W.info(l.info) ? W.info(l.info).v : l.info}`;
      if (l.cls === 'mind') return `${C.GOALS[l.id].ic} ${l.turn === 'reacts' ? 'on the spot, ' : ''}wants to ${C.GOALS[l.id].t(W, l.g)}${l.instead ? ` (instead of « ${l.instead} », refused)` : ''}`;
      if (l.cls === 'block') return `↪ ${l.way}`;
      if (l.cls === 'reasons') return `💭 ${C.MOTIVES[l.id] ? C.MOTIVES[l.id].n : l.id}${l.on && W.info(l.on) ? ` (${W.info(l.on).v})` : ''}`;
      if (l.cls === 'voice') return l.id === 'shift' ? `⚖️ ${l.t}` : `⚖️ ${l.id === 'torn' ? 'torn' : 'leans'} ${C.VALUES[l.pole] ? C.VALUES[l.pole].n : l.pole} ${l.w}%`;
      if (l.cls === 'loops') return `${l.mv === 'opens' ? '🔓' : '🔐'} ${l.id} ${C.RULES[l.id] ? C.RULES[l.id].n : ''} (${l.mv})`;
      if (l.cls === 'rule') return `📐 ${l.id} ${C.RULES[l.id] ? C.RULES[l.id].n : ''}${l.ok ? '' : ' ✗'}`;
      if (l.cls === 'knowledge') return l.t ? `🧠 ${l.t}` : `🧠 ${nm(l.who)} learns ${W.info(l.info).v}`;
      if (l.cls === 'emotion') return `🌡️ ${nm(l.who)} ${l.from} → ${l.to}`;
      return l.cls;
    },
    toText(W, e) {
      const B = C.BLOCKS[e.does];
      return `${W.name(e.who)} · ${B ? e.does : e.does}${e.ok ? '' : ' ✗'}`
        + (e.because.length ? `  ← ${e.because.map((l) => this.link(W, l)).join(' + ')}` : '')
        + (e.triggers.length ? `  → ${e.triggers.map((l) => this.link(W, l)).join(' · ')}` : '')
        + (e.fails.length ? `  ✗ ${e.fails.map((z) => z.why).join(' · ')}` : '');
    },
  };

  // ============================================================ plan: the scene from its objectives
  // Every technique for every objective × every cast × every way out → merged → glued → played → judged. Best first.
  function startState(seed, sc, before) {
    const r = C.play(seed, [...(before || []), { ...sc, blocks: [] }]), rs = r.scenes[r.scenes.length - 1];
    const S = { ...clone(rs.S), ...clone(r.final), said: [], present: [...(sc.here || [])], question: null };
    for (const k of ['knows', 'knowsThat', 'doubts', 'public', 'judged']) delete S[k];   // views of the table (12/12): the table is the state
    return { W: r.W, S };
  }
  function plan(seed, sc, before, opt) {
    const o2 = opt || {}, { W, S } = startState(seed, sc, before);
    const refused = [], perObj = [];
    for (const o of sc.objectives || []) {
      const cands = [], dir = Pick.direct(W, o, S);
      if (dir) { cands.push({ tech: null, direct: o.k, cast: { roles: {} }, way: null, blocks: dir.map((bl) => ({ ...bl, from: { direct: o.k, obj: o } })), obj: o }); perObj.push(cands); continue; }
      for (const { id, hint } of Pick.techs(o)) {
        const { ok, refused: rf } = Cast.all(W, S, id, o, uniq([...(sc.here || []), ...(sc.comes || [])]), hint); refused.push(...rf.map((x) => ({ ...x, obj: o })));
        for (const cast of ok) {
          const outs = (C.TECHS[id].steps[C.TECHS[id].steps.length - 1].blocks.length > 1 ? C.TECHS[id].steps[C.TECHS[id].steps.length - 1].blocks : [null]);
          for (const w of outs) for (const e of (Chain.hasElse(id) ? [false, true] : [false])) { const ch = Chain.of(W, id, cast, sc, w, e); if (ch.refused) refused.push({ ...ch.refused, obj: o }); else cands.push({ tech: id, cast, way: w, alt: e, blocks: ch.blocks, obj: o }); }
        }
      }
      perObj.push(cands);
    }
    // the combinations (one candidate per objective; an objective with none is left out and says why)
    let combos = [[]];
    for (const cands of perObj) { if (!cands.length) continue; combos = combos.flatMap((c) => cands.map((x) => [...c, x])).slice(0, o2.max || 200); }
    const out = [];
    for (const combo of combos) {
      if (!combo.length && !o2.turns) continue;   // with turns, a scene with goals only still plays
      // a cut ends the scene: only the last chain may cut
      if (combo.slice(0, -1).some((x) => x.way === '⟂')) continue;
      const blocks0 = Merge.join(combo.map((x) => x.blocks));
      const opener = (sc.here || []).find((p) => combo.some((x) => x.cast.roles.Q === p)) || (sc.here || [])[0];
      const setup = sc.act && opener ? [{ b: 'starts', s: { who: opener, act: sc.act }, from: { pretext: sc.act } }] : [];
      let g = Glue.run(seed, { ...sc, blocks: [...setup, ...blocks0] }, before), turns = null;
      if (o2.turns) { turns = Turns.run(seed, sc, g.blocks, before); const r = C.play(seed, [...(before || []), { ...sc, blocks: turns.blocks }]); g = { ...g, blocks: turns.blocks, r, rs: r.scenes[r.scenes.length - 1] }; if (!turns.blocks.length) continue; }
      const wanted = uniq(combo.map((x) => x.tech).filter(Boolean));
      const ways = combo.filter((x) => x.tech).reduce((a, x) => { const L = C.TECHS[x.tech].steps[C.TECHS[x.tech].steps.length - 1].blocks; return a + (x.way ? L.indexOf(x.way) : 0) + (x.alt ? 1 : 0); }, 0);   // the « else » costs like a later way out: the main wins when both hold
      const score = Judge.score(g.rs, wanted, ways, turns);
      out.push({ combo: combo.map((x) => ({ tech: x.tech, roles: x.cast.roles, way: x.way, alt: !!x.alt, obj: x.obj })), ...(turns ? { moves: turns.moves.length } : {}), blocks: g.blocks, glued: g.glued, r: g.rs, W: g.r.W, score, explain: Explain.all(g.r.W, g.rs, g.blocks, S) });
    }
    out.sort((a, b) => b.score.n - a.score.n);
    const missing = (sc.objectives || []).filter((o, k) => !perObj[k].length);
    return { best: out[0] || null, all: out, refused, missing, W };
  }

  const api = { DIRECT, Pick, Cast, Fill, Chain, Merge, CUSTOMS, Glue, MOVES, Turns, Judge, Explain, MADE_BY_CHAIN, plan, startState, version: 'planner · 12/12' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PLANNER = api;
})(typeof window !== 'undefined' ? window : globalThis);

// ---- 🎬 The minivid (06/12; English 07/12): a scene played by the core, on screen. Shared by the editor (blocs-v5), the bench and
// the pilot. Up to 4 people (sides left / right), silences you can see (the bar), the face and the manner written on the person.
// Justin (06/12): « for missing poses ull just put a text over the character telling what he does »: when the pose image is
// missing, we keep their base image (or a silhouette) and the text, in yellow, on them.
// Justin (07/12): « sur la minivid ça montre le bon moment (en pause) »: opt.at = a block index → the clip opens paused on the
// first beat of that block (MINIVID.seek(id, at) does it on a clip already on screen).
//
// MINIVID.clip(rs, sc, W, look, extra) → a clip   (rs = a scene played by CORE.play, sc = its definition, W = the world)
//   look = { img(pid, pose) → url | null, has(pid, pose) → the pose exists?, name(pid), bg(place) → { url?, grad?, pos?, filter? } }
//   extra = { before: [{ title, over }] } (title cards before the scene)
// MINIVID.html(clip, id, { onEnd, at }) → the HTML (scene + timeline + button). One clip plays at a time.
// 07/12, a FINISHED PLACE (places/places.js: the car, the counter): the clip draws the set instead of a row of people — the
// outside going by, the seats, the car door in front of them, the camera cutting from one side of the car to the other — and
// each one's pose comes from the place's look rule. look.sprite(pid, pose) → { url, hk, wk, axf, belt, rk? } (sizes in their
// height k; rk = the row where the body is cut, like the game's half poses; default: the bottom) or null (missing: their closest pose
// of the place, else their full-body picture look.img(pid, '') cut on the place's line, else a silhouette; and what they do in yellow). A sound with no audio: a gray subtitle.
(function (root) {
  'use strict';
  const POSE = { cold: 'cold', smile: 'smirk', doubt: 'think', suspicious: 'think', embarrassed: 'down', sad: 'down', afraid: 'scared', angry: 'angry' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sec = (ms) => (ms / 1000).toFixed(1);
  // how long a beat stays (Justin, 07/12 then 08/12: « I don't have time to read, the text disappears too fast, longer text doesn't get longer »):
  // reading time at ~9 characters a second (while also watching the picture) + a breath before and after, never under 2.4 s, up to 12 s for a long line;
  // a silence never goes under 1.4 s (its manner is written on the person and has to be read). READ scales everything (1 = this pace, 1.3 = slower).
  const READ = 1;
  const rd = (txt, base, min, max) => Math.round(READ * Math.max(min, Math.min(max, base + 110 * String(txt || '').length)));
  const dur = (b) => b.ms || (b.sfx && !b.t && !b.sil && !b.n && !b.how ? 1800 : b.sil ? Math.max(1400, b.sil) : b.ins ? rd(b.ins, 2200, 4200, 11000) : b.title ? 3000 : b.n ? rd(b.n, 1600, 3000, 11000) : rd(b.t, 1400, 2400, 12000));
  const POS = [[50], [24, 76], [17, 50, 83], [11, 34, 66, 89]];
  const STYLE = `
.mv-box{display:flex;flex-direction:column;gap:5px}
.mv-stage{position:relative;aspect-ratio:16/10;overflow:hidden;border-radius:10px;background:#1a1d24;cursor:pointer;user-select:none;container-type:inline-size}
.mv-bg{position:absolute;inset:-2%;background-size:cover;background-position:center}
.mv-world{position:absolute;inset:0;transition:transform .3s}
.mv-spr{position:absolute;bottom:0;height:84%;transform:translateX(-50%);filter:drop-shadow(0 3px 6px rgba(0,0,0,.6))}
.mv-spr.flip{transform:translateX(-50%) scaleX(-1)}
.mv-spr.dim,.mv-sil.dim{filter:brightness(.55) drop-shadow(0 3px 6px rgba(0,0,0,.6))}
.mv-sil{position:absolute;bottom:0;height:78%;aspect-ratio:.42;transform:translateX(-50%)}
.mv-sil svg{width:100%;height:100%;display:block}
.mv-sil b{position:absolute;left:-30%;right:-30%;top:30%;text-align:center;font:700 clamp(9px,2.6cqi,13px)/1.2 -apple-system,sans-serif;color:#dfe5f0}
.mv-b{position:absolute;top:5%;max-width:48%;padding:5px 10px;border-radius:14px;background:#fff;color:#111;font-size:clamp(12px,4.2cqi,20px);line-height:1.25;z-index:3;box-shadow:0 2px 8px rgba(0,0,0,.4)}
.mv-b small{display:block;font:700 clamp(9px,2.5cqi,12px)/1.2 -apple-system,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#7a4fb0}
.mv-b.l small{color:#2f6fb3}
.mv-chip{position:absolute;top:42%;transform:translateX(-50%);max-width:46%;z-index:4;background:rgba(8,10,14,.74);color:#fff;border-radius:7px;padding:3px 7px;font-size:clamp(10px,3.1cqi,15px);border:1px solid rgba(255,255,255,.16);text-align:center}
.mv-chip i{font-style:normal;background:#ffd60a;color:#000;font-weight:800;border-radius:4px;padding:0 4px;margin-right:4px}
.mv-chip.miss{background:rgba(255,214,10,.94);color:#111;font-weight:700;border-color:#000}
.mv-chip.miss i{background:#111;color:#ffd60a}
.mv-sb{position:absolute;left:50%;bottom:7%;transform:translateX(-50%);z-index:4;background:rgba(0,0,0,.72);color:#fff;border-radius:999px;padding:2px 10px;font:700 clamp(10px,3.2cqi,14px) ui-monospace,Menlo,monospace;white-space:nowrap;overflow:hidden}
.mv-sb u{position:absolute;left:0;bottom:0;height:3px;background:#ffd60a;width:0;text-decoration:none}.mv-sb u.go{animation:mvfill linear forwards}
@keyframes mvfill{to{width:100%}}
.mv-nar{position:absolute;left:6%;right:6%;bottom:6%;z-index:4;text-align:center;font-style:italic;font-size:clamp(11px,3.6cqi,17px);color:#f0f0f0;background:rgba(0,0,0,.6);padding:3px 8px;border-radius:6px}
.mv-ins,.mv-tit{position:absolute;inset:0;z-index:5;display:grid;place-items:center;text-align:center;padding:8%;background:radial-gradient(#3a3026,#0b0a09);color:#f5e6c8;font-style:italic;font-size:clamp(13px,5cqi,24px)}
.mv-tit{background:radial-gradient(#22283a,#07080c);color:#eef0f6;font-style:normal;font-weight:700}
.mv-ins small,.mv-tit small{display:block;font:800 clamp(9px,2.6cqi,12px) -apple-system,sans-serif;letter-spacing:.12em;color:#c9a970;font-style:normal;margin-bottom:4px}
.mv-po{position:absolute;right:8px;bottom:8px;z-index:7}
.mv-sfx{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);z-index:6;color:#b9bec8;font:italic clamp(10px,3cqi,15px)/1.2 -apple-system,sans-serif;background:rgba(0,0,0,.55);padding:2px 9px;border-radius:5px;white-space:nowrap}
.mv-cam{position:absolute;inset:0;overflow:hidden}
.mv-set{position:absolute;top:0;height:100%;left:50%;transform-origin:0 0}
.mv-set>*{position:absolute}
.mv-set .lay{left:0;width:100%;overflow:hidden}
.mv-set .lay i{position:absolute;inset:0 auto 0 0;background-repeat:repeat-x;animation:mvride linear infinite}
.mv-set .lay i.rev{animation-direction:reverse}
.mv-set.parked .lay i{animation-play-state:paused}
.mv-set.bump{animation:mvbump .9s ease-in-out infinite}
.mv-set .full{inset:0;width:100%;height:100%}
.mv-set .who{object-fit:fill}
.mv-set .who.flip{transform:scaleX(-1)}
.mv-set .who.dim{filter:brightness(.62)}
.mv-set .sil2{display:flex;align-items:center;justify-content:center;background:#2c3242;border:2px solid #59627a;border-radius:40% 40% 8px 8px;color:#dfe5f0;font:700 clamp(9px,2.4cqi,13px) -apple-system,sans-serif}
@keyframes mvride{to{transform:translateX(var(--to))}}
@keyframes mvbump{50%{margin-top:.12%}}
.mv-po span{width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.92);color:#000;display:grid;place-items:center;font-size:16px;padding-left:3px}
.mv-box.playing .mv-po{display:none}
.mv-tl{display:flex;height:10px;gap:1px;border-radius:3px;overflow:hidden;cursor:pointer}
.mv-tl i{display:block;height:100%;min-width:2px;background:#5a606d}
.mv-tl i.p0{background:#3d7fd6}.mv-tl i.p1{background:#9a5cc9}.mv-tl i.p2{background:#3fae8a}.mv-tl i.p3{background:#d08a3a}.mv-tl i.ins{background:#c9a970}
.mv-tl i.sil{background:repeating-linear-gradient(45deg,#59606c 0 3px,#2c3038 3px 6px)}
.mv-tl i.now{outline:2px solid #fff;outline-offset:-2px}
.mv-bar{display:flex;gap:6px;align-items:center;font-size:12px;color:#8b8f98}
.mv-bar button{background:#2b2f37;border:1px solid #444;border-radius:8px;color:#eef0f3;padding:3px 10px;cursor:pointer;font:inherit}
`;
  function css() { if (typeof document === 'undefined' || document.getElementById('mv-css')) return; const s = document.createElement('style'); s.id = 'mv-css'; s.textContent = STYLE; document.head.appendChild(s); }
  const SIL = '<svg viewBox="0 0 42 100" aria-hidden="true"><circle cx="21" cy="14" r="10" fill="#2c3242" stroke="#59627a" stroke-width="1.2"/><path d="M4 100 L6 44 Q7 30 21 29 Q35 30 36 44 L38 100 Z" fill="#2c3242" stroke="#59627a" stroke-width="1.2"/></svg>';

  const PSET = () => root.PLACES_SET || (typeof require !== 'undefined' ? (() => { try { return require('../../places/places.js'); } catch (e) { return null; } })() : null);
  // ---- the clip
  function clip(rs, sc, W, look, extra) {
    const cast = [], add = (p) => { if (p && p !== 'public' && !cast.includes(p)) cast.push(p); };
    (sc.here || []).forEach(add);
    for (const s of rs.steps) if (s.ok) { if (s.b === 'arrives') add(s.x.who); for (const j of s.beats) add(j.w); }
    const side = (p) => (W.person(p).side || '');
    if (cast.some((p) => side(p))) cast.sort((a, b) => side(a).localeCompare(side(b)));
    const beats = [...((extra && extra.before) || [])];
    for (const s of rs.steps) if (s.ok) s.beats.forEach((j, k) => { const b = { ...j, i: s.i, blk: s.b }; if (b.w && b.to == null && s.x && s.x.to && s.b !== 'does') b.to = s.x.to; if (k === 0 && s.b === 'arrives') b.enter = s.x.who; if (k === 0 && s.b === 'leaves') b.exit = s.x.who; beats.push(b); });
    let acc = 0; const st = beats.map((b) => { const t0 = acc; acc += dur(b); return t0; });
    const C4 = cast.slice(0, 4), place = W.place ? W.place(sc.place) : { n: sc.place };
    const c = { cast: C4, beats, st, total: acc, place, here: sc.here || [], look: look || {}, name: (p) => (look && look.name ? look.name(p) : W.name(p)) };
    // a finished place: its shots (who sits where, who looks where, which side of the car the camera is on)
    const SET = PSET(), pid = place.set || sc.place;
    if (SET && SET.PLACES[pid] && !(extra && extra.noSet)) {
      const P = SET.PLACES[pid], seats = SET.autoSeats(pid, sc), variant = P.variants[sc.variant] ? sc.variant : P.variant0;
      const has = (p, q) => !!(look && look.sprite && look.sprite(p, q));
      c.set = { id: pid, P, seats, variant, shots: SET.stage(pid, { seats, state: sc.state, present: sc.here || [], has }, beats) };
      c.cast = cast.filter((p) => SET.seatOf(seats, p));
    }
    return c;
  }
  function presentAt(c, k) {
    const set = new Set(c.here.filter((p) => c.cast.includes(p)));
    const enter = new Set(c.beats.filter((b) => b.enter).map((b) => b.enter));
    for (const p of c.cast) if (!enter.has(p)) set.add(p);   // those who speak without arriving are there
    for (let j = 0; j <= k; j++) { const b = c.beats[j]; if (b.enter) set.add(b.enter); if (b.exit) set.delete(b.exit); }
    return set;
  }
  function stateAt(c, k) {
    const s = {}; for (const p of c.cast) s[p] = { face: '', under: '', away: false, how: '' };
    for (let j = 0; j <= k; j++) { const b = c.beats[j]; if (!b.w || !s[b.w]) continue; s[b.w] = { face: b.face || '', under: b.under || '', away: !!b.look, how: b.how || '' }; }
    return s;
  }
  // ---- a finished place: the set, drawn in its own pixels (% of its size), the camera on the one who acts
  const pct = (v, of) => `${((v / of) * 100).toFixed(3)}%`;
  function frameSet(c, k, live) {
    const b = c.beats[k] || {}, S = c.set, P = S.P, sh = S.shots[k] || S.shots[S.shots.length - 1], [DW, DH] = P.size;
    const A = P.angles[sh.angle], V = P.variants[S.variant] || {}, flip = A.face === 'l';
    const t = (c.st[k] || 0) / 1000;
    const lay = (L, front) => { const tile = (L.w / DW) * 100, inner = 100 + tile, dirn = (L.speed || 0) * (A.dir || -1);
      const per = Math.abs(L.w / (L.speed || 1)), del = -(t % per);
      return `<div class="lay" style="top:${pct(L.y, DH)};height:${pct(L.h, DH)};z-index:${front ? 3000 : 0};${L.blend ? `mix-blend-mode:${L.blend};` : ''}${L.opacity != null ? `opacity:${L.opacity};` : ''}"><i class="${dirn > 0 ? 'rev' : ''}" style="width:${inner}%;background-image:url('${esc(c.look.asset ? c.look.asset(L.src) : L.src)}');background-size:${((tile / inner) * 100).toFixed(3)}% 100%;--to:-${((tile / inner) * 100).toFixed(3)}%;animation-duration:${per.toFixed(2)}s;animation-delay:${del.toFixed(2)}s"></i></div>`; };
    const out = (V.outside || []).filter((L) => !L.front).map((L) => lay(L)).join(''), front = (V.outside || []).filter((L) => L.front).map((L) => lay(L, true)).join('');
    const asset = (u) => esc(c.look.asset ? c.look.asset(u) : u);
    let people = ''; const where = {};
    for (const p of sh.present) {
      const seat = PSET().seatOf(S.seats, p), sp = A.spots[seat]; if (!sp) continue;
      const [x, feet, K] = sp, want = sh.poses[p];
      let spr = want && c.look.sprite ? c.look.sprite(p, want) : null, miss = !spr;
      if (!spr && c.look.sprite) for (const sheet of P.sheets) for (const q of sheet.poses) if (!spr) spr = c.look.sprite(p, q);
      const dim = sh.cam.who && sh.cam.who !== p ? ' dim' : '';
      if (spr) {
        const w = spr.wk * K, h = spr.hk * K, left = x - (flip ? 1 - spr.axf : spr.axf) * w, top = feet - spr.belt * K - (spr.rk != null ? spr.rk : spr.hk) * K;
        people += `<img class="who${flip ? ' flip' : ''}${dim}" src="${esc(spr.url)}" alt="${esc(c.name(p))}" style="left:${pct(left, DW)};top:${pct(top, DH)};width:${pct(w, DW)};height:${pct(h, DH)};z-index:${Math.round(feet)}">`;
        where[p] = { x, y: top + h * 0.35, top, miss: miss ? want : '' };
      } else if (c.look.img && c.look.img(p, '')) {
        // no pose of this place: their full-body picture, cut on the place's line (the window, the counter), and the action in yellow
        const belt = (P.sheets[0] || {}).belt || 0.5, fc = P.fullCut || 0.4, top = feet - belt * K - fc * K;
        people += `<img class="who${dim}" src="${esc(c.look.img(p, ''))}" alt="${esc(c.name(p))}" style="left:${pct(x, DW)};top:${pct(top, DH)};height:${pct(K, DH)};width:auto;object-fit:contain;transform:translateX(-50%);clip-path:inset(0 0 ${((1 - fc) * 100).toFixed(1)}% 0);z-index:${Math.round(feet)}">`;
        where[p] = { x, y: top + 0.14 * K, top, miss: want || '?' };
      } else {
        const belt = (P.sheets[0] || {}).belt || 0.5, h = 0.32 * K, w = 0.22 * K, top = feet - belt * K - h;
        people += `<div class="sil2${dim}" style="left:${pct(x - w / 2, DW)};top:${pct(top, DH)};width:${pct(w, DW)};height:${pct(h, DH)};z-index:${Math.round(feet)}">${esc(c.name(p))}</div>`;
        where[p] = { x, y: top + h * 0.35, top, miss: want || '?' };
      }
    }
    // the camera: wide, or close on the one who acts (centred on them, never past the edges)
    const SW = DW / DH / 1.6;   // the set's width, in the stage's widths (the stage is 16:10)
    let z = 1, tx = (1 - SW) / 2, ty = 0;
    const who = sh.cam.who && where[sh.cam.who] ? sh.cam.who : null;
    if (who) { z = P.cam.close || 1.8; const f = where[who];
      tx = 0.5 - z * SW * (f.x / DW); ty = 0.5 - z * (f.y / DH);
      tx = Math.min(0, Math.max(1 - z * SW, tx)); ty = Math.min(0, Math.max(1 - z, ty)); }
    const fg = A.fg ? A.fg.replace('{v}', V.fg || '') : '';
    let h = `<div class="mv-cam"><div class="mv-set${sh.moving ? '' : ' parked'}${P.bump && sh.moving ? ' bump' : ''}" style="width:${(SW * 100).toFixed(3)}%;left:${(tx * 100).toFixed(3)}%;top:${(ty * 100).toFixed(3)}%;transform:scale(${z})">${out}<img class="full" src="${asset(A.bg)}" alt="" style="z-index:1">${people}${fg ? `<img class="full" src="${asset(fg)}" alt="" style="z-index:2900">` : ''}${front}</div></div>`;
    // where someone is on the stage (0–100 %), after the camera
    const sx = (p) => (where[p] ? (tx + z * SW * (where[p].x / DW)) * 100 : 50), sy = (p) => (where[p] ? (ty + z * (where[p].top / DH)) * 100 : 30);
    if (b.title) h += `<div class="mv-tit"><div><small>${esc(b.over || 'SCENE')}</small>${esc(b.title)}</div></div>`;
    else if (b.ins) h += `<div class="mv-ins"><div><small>CLOSE-UP</small>${esc(b.ins)}</div></div>`;
    else if (b.n) h += `<div class="mv-nar">${esc(b.n)}</div>`;
    else if (b.t && b.w) { const x = sx(b.w); h += `<div class="mv-b${x <= 50 ? ' l' : ''}" style="${x <= 50 ? `left:${Math.max(2, x - 14)}%` : `right:${Math.max(2, 100 - x - 14)}%`}"><small>${esc(c.name(b.w))}</small>${esc(b.t)}</div>`; }
    if (b.sil) h += `<div class="mv-sb">silence ${sec(b.sil)} s<u class="${live ? 'go' : ''}" style="animation-duration:${dur(b)}ms"></u></div>`;
    const sub = sh.sub || b.sfx;
    if (sub) h += `<div class="mv-sfx">[${esc(sub)}]</div>`;
    const mw = b.w && where[b.w] ? b.w : null;
    if (mw && !b.title && !b.ins && (b.how || where[mw].miss)) {
      const miss = !!where[mw].miss;
      h += `<div class="mv-chip${miss ? ' miss' : ''}" style="left:${Math.min(80, Math.max(20, sx(mw)))}%;top:${Math.min(70, Math.max(30, sy(mw) + 8))}%" title="${miss ? `no image for ${esc(where[mw].miss)}: the text says it` : ''}">${(b.face && b.face !== 'neutral') || b.under ? `<i>${esc(b.face || 'neutral')}${b.under ? ` + ${esc(b.under)}` : ''}</i>` : ''}${esc(b.how || (miss ? where[mw].miss : ''))}</div>`;
    }
    return h;
  }
  function frame(c, k, live) {
    if (c.set) return frameSet(c, k, live);
    const b = c.beats[k] || {}, n = c.cast.length, xs = {}, pres = presentAt(c, k), s = stateAt(c, k), L = c.place || {};
    c.cast.forEach((p, i) => { xs[p] = POS[Math.max(0, n - 1)][i]; });
    const BG = c.look.bg ? c.look.bg(L) : null;
    const bg = BG && BG.url ? `background-image:url('${BG.url}');${BG.pos ? `background-position:${BG.pos};` : ''}${BG.filter ? `filter:${BG.filter};` : 'filter:brightness(.55) saturate(.85);'}` : `background:${(BG && BG.grad) || L.grad || 'linear-gradient(#262b36,#121419)'}`;
    const who = b.w && xs[b.w] != null ? b.w : null;
    const cam = who && n > 1 ? `transform:scale(${n > 2 ? 1.18 : 1.3});transform-origin:${xs[who]}% 18%` : '';
    let spr = '';
    for (const p of c.cast) {
      if (!pres.has(p)) continue;
      const x = xs[p], right = x > 50, face = s[p].face, talk = who === p && b.t;
      const mix = s[p].under ? `${face || 'neutral'}+${s[p].under}` : '', pose = (mix && c.look.has && c.look.has(p, mix) ? mix : '') || POSE[face] || (talk ? 'talk' : ''), url = c.look.img ? c.look.img(p, pose) : null, dim = who && who !== p ? ' dim' : '';
      const flip = right !== s[p].away;
      if (url) spr += `<img class="mv-spr${flip ? ' flip' : ''}${dim}" style="left:${x}%" src="${esc(url)}" alt="${esc(c.name(p))}" onerror="this.style.visibility='hidden'">`;
      else spr += `<div class="mv-sil${dim}" style="left:${x}%">${SIL}<b>${esc(c.name(p))}</b></div>`;
    }
    let h = `<div class="mv-bg" style="${bg}"></div><div class="mv-world" style="${cam}">${spr}</div>`;
    if (b.title) h += `<div class="mv-tit"><div><small>${esc(b.over || 'SCENE')}</small>${esc(b.title)}</div></div>`;
    else if (b.ins) h += `<div class="mv-ins"><div><small>CLOSE-UP</small>${esc(b.ins)}</div></div>`;
    else if (b.n) h += `<div class="mv-nar">${esc(b.n)}</div>`;
    else if (b.t && who) { const x = xs[who]; h += `<div class="mv-b${x <= 50 ? ' l' : ''}" style="${x <= 50 ? `left:${Math.max(2, x - 12)}%` : `right:${Math.max(2, 100 - x - 12)}%`}"><small>${esc(c.name(who))}</small>${esc(b.t)}</div>`; }
    if (b.sil) h += `<div class="mv-sb">silence ${sec(b.sil)} s<u class="${live ? 'go' : ''}" style="animation-duration:${dur(b)}ms"></u></div>`;
    if (who && (b.how || b.under || (b.face && b.face !== 'neutral')) && !b.ins && !b.title) {
      const pose = POSE[b.face], miss = !!pose && !(c.look.has && c.look.has(who, pose));
      h += `<div class="mv-chip${miss ? ' miss' : ''}" style="left:${xs[who]}%" title="${miss ? 'no image for this pose: the text replaces it' : ''}">${(b.face && b.face !== 'neutral') || b.under ? `<i>${esc(b.face || 'neutral')}${b.under ? ` + ${esc(b.under)}` : ''}</i>` : ''}${esc(b.how || '')}</div>`;
    }
    return h;
  }

  // ---- the player (one plays at a time)
  const CLIPS = new Map(); let PLAY = null;
  function html(c, id, opt) {
    css(); CLIPS.set(id, { c, opt: opt || {} });
    if (!c.beats.length) return '<div style="color:#8b8f98;font-size:12px">nothing to play</div>';
    const ci = (b) => (b.sil ? 'sil' : b.ins || b.title ? 'ins' : b.w ? `p${Math.max(0, c.cast.indexOf(b.w))}` : 'n');
    const k0 = beatOf(c, opt && opt.at);
    return `<div class="mv-box" data-mv="${esc(id)}"${k0 ? ` data-at="${c.st[k0]}"` : ''}><div class="mv-stage" role="button" aria-label="play">${frame(c, k0, false)}<div class="mv-po"><span>▶</span></div></div>
      <div class="mv-tl">${c.beats.map((b, k) => `<i class="${ci(b)}${k0 && k === k0 ? ' now' : ''}" data-k="${k}" style="flex:${dur(b)}"></i>`).join('')}</div>
      <div class="mv-bar"><button type="button" class="mv-play">${k0 ? '▶ play from here' : '▶ play'}</button><span class="mv-t">${k0 ? `${sec(c.st[k0])} / ` : ''}${sec(c.total)} s</span></div></div>`;
  }
  // the first beat of a block (its index in the scene), or 0
  function beatOf(c, at) { if (at == null) return 0; const k = c.beats.findIndex((b) => b.i === at); if (k >= 0) return k; const n = c.beats.findIndex((b) => b.i > at); return n >= 0 ? n : 0; }
  const box = (id) => (typeof document !== 'undefined' ? document.querySelector(`.mv-box[data-mv="${String(id).replace(/"/g, '')}"]`) : null);
  function paint(id, k, live) { const el = box(id), e = CLIPS.get(id); if (!el || !e) return; const stg = el.querySelector('.mv-stage'), po = stg.querySelector('.mv-po'); stg.innerHTML = frame(e.c, k, live); stg.appendChild(po); el.querySelectorAll('.mv-tl i').forEach((x) => x.classList.toggle('now', +x.dataset.k === k)); }
  function tick() {
    if (!PLAY) return; const { id } = PLAY, e = CLIPS.get(id), el = box(id); if (!el || !e) { PLAY = null; return; }
    const t = performance.now() - PLAY.t0; if (t >= e.c.total) { stop(true); return; }
    let k = 0; while (k < e.c.beats.length - 1 && e.c.st[k + 1] <= t) k++;
    if (k !== PLAY.k) { PLAY.k = k; paint(id, k, true); }
    el.querySelector('.mv-t').textContent = `${sec(t)} / ${sec(e.c.total)} s`; PLAY.raf = requestAnimationFrame(tick);
  }
  function play(id, from) { if (PLAY) stop(false); const el = box(id); if (!el) return; PLAY = { id, t0: performance.now() - (from || 0), k: -1 }; el.classList.add('playing'); el.querySelector('.mv-play').textContent = '❚❚ pause'; tick(); }
  // show a clip paused on a block (the editor: « le bon moment, en pause »)
  function seek(id, at) { if (PLAY && PLAY.id === id) stop(false); const el = box(id), e = CLIPS.get(id); if (!el || !e) return; const k = beatOf(e.c, at); paint(id, k, false);
    el.dataset.at = String(e.c.st[k]); el.querySelector('.mv-play').textContent = k ? '▶ play from here' : '▶ play'; el.querySelector('.mv-t').textContent = `${sec(e.c.st[k])} / ${sec(e.c.total)} s`; }
  function stop(ended) {
    if (!PLAY) return; cancelAnimationFrame(PLAY.raf); const { id } = PLAY, t = performance.now() - PLAY.t0; PLAY = null;
    const el = box(id), e = CLIPS.get(id); if (!el) return; el.classList.remove('playing'); el.querySelector('.mv-play').textContent = ended ? '↺ replay' : '▶ resume'; el.dataset.at = ended ? '' : String(t);
    if (ended && e && e.opt.onEnd) e.opt.onEnd();
  }
  function bind() {
    if (typeof document === 'undefined' || bind.done) return; bind.done = true;
    document.addEventListener('click', (ev) => {
      const el = ev.target.closest('.mv-box'); if (!el) return; const id = el.dataset.mv, e = CLIPS.get(id); if (!e) return;
      const seg = ev.target.closest('.mv-tl i'); if (seg) { play(id, e.c.st[+seg.dataset.k]); return; }
      if (ev.target.closest('.mv-play') || ev.target.closest('.mv-stage')) { if (PLAY && PLAY.id === id) { stop(false); return; } const at = el.dataset.at; play(id, at ? +at : 0); }
    });
  }
  bind();
  const api = { POSE, clip, html, frame, play, stop, seek, beatOf, dur, playing: () => (PLAY ? PLAY.id : null), STYLE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MINIVID = api;
})(typeof window !== 'undefined' ? window : globalThis);

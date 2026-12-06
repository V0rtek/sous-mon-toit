// ---- 🎬 La minivid (06/12) : une scène jouée par le noyau, à l'écran. Partagée par l'éditeur (blocs-v5), le banc d'essai et le
// pilote. Jusqu'à 4 personnes (les camps à gauche / à droite), des silences qui se voient (la barre), le visage et la manière
// écrits sur la personne. Justin (06/12) : « for missing poses ull just put a text over the character telling what he does » :
// quand l'image de la pose manque, on garde son image de base (ou une silhouette) et le texte, en jaune, sur elle.
//
// MINIVID.clip(rs, sc, W, look) → un clip   (rs = une scène rendue par NOYAU.jouer, sc = sa définition, W = le monde)
//   look = { img(pid, pose) → url | null, has(pid, pose) → la pose existe ?, nom(pid), bg(lieu) → { url?, grad?, pos?, filter? } }
// MINIVID.html(clip, id, { onEnd, auto }) → le HTML (scène + frise + bouton). Un seul clip joue à la fois.
(function (root) {
  'use strict';
  const POSE = { froid: 'cold', sourire: 'smirk', doute: 'think', 'soupçonneux': 'think', 'gêné': 'down', triste: 'down', peur: 'scared', 'colère': 'angry' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const sec = (ms) => (ms / 1000).toFixed(1).replace('.', ',');
  const dur = (b) => b.ms || (b.sil ? b.sil : b.ins ? 2600 : b.titre ? 2200 : b.n ? Math.min(3400, 1500 + 28 * b.n.length) : Math.max(1200, Math.min(4200, 800 + 62 * String(b.t || '').length)));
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

  // ---- le clip
  function clip(rs, sc, W, look, extra) {
    const cast = [], add = (p) => { if (p && p !== 'public' && !cast.includes(p)) cast.push(p); };
    (sc.la || []).forEach(add);
    for (const s of rs.steps) if (s.ok) { if (s.b === 'arrive') add(s.x.qui); for (const j of s.jeu) add(j.w); }
    const camp = (p) => (W.perso(p).camp || '');
    if (cast.some((p) => camp(p))) cast.sort((a, b) => camp(a).localeCompare(camp(b)));
    const beats = [...((extra && extra.avant) || [])];
    for (const s of rs.steps) if (s.ok) s.jeu.forEach((j, k) => { const b = { ...j, i: s.i }; if (k === 0 && s.b === 'arrive') b.enter = s.x.qui; if (k === 0 && s.b === 'part') b.exit = s.x.qui; beats.push(b); });
    let acc = 0; const st = beats.map((b) => { const t0 = acc; acc += dur(b); return t0; });
    const C4 = cast.slice(0, 4), lieu = W.lieu ? W.lieu(sc.lieu) : { n: sc.lieu };
    return { cast: C4, beats, st, total: acc, lieu, la: sc.la || [], look: look || {}, nom: (p) => (look && look.nom ? look.nom(p) : W.nom(p)) };
  }
  function presentAt(c, k) {
    const set = new Set(c.la.filter((p) => c.cast.includes(p)));
    const entrent = new Set(c.beats.filter((b) => b.enter).map((b) => b.enter));
    for (const p of c.cast) if (!entrent.has(p)) set.add(p);   // ceux qui parlent sans arriver sont là
    for (let j = 0; j <= k; j++) { const b = c.beats[j]; if (b.enter) set.add(b.enter); if (b.exit) set.delete(b.exit); }
    return set;
  }
  function stateAt(c, k) {
    const s = {}; for (const p of c.cast) s[p] = { face: '', away: false, how: '' };
    for (let j = 0; j <= k; j++) { const b = c.beats[j]; if (!b.w || !s[b.w]) continue; s[b.w] = { face: b.face || '', away: !!b.look, how: b.how || '' }; }
    return s;
  }
  function frame(c, k, live) {
    const b = c.beats[k] || {}, n = c.cast.length, xs = {}, pres = presentAt(c, k), s = stateAt(c, k), L = c.lieu || {};
    c.cast.forEach((p, i) => { xs[p] = POS[Math.max(0, n - 1)][i]; });
    const BG = c.look.bg ? c.look.bg(L) : null;
    const bg = BG && BG.url ? `background-image:url('${BG.url}');${BG.pos ? `background-position:${BG.pos};` : ''}${BG.filter ? `filter:${BG.filter};` : 'filter:brightness(.55) saturate(.85);'}` : `background:${(BG && BG.grad) || L.grad || 'linear-gradient(#262b36,#121419)'}`;
    const who = b.w && xs[b.w] != null ? b.w : null;
    const cam = who && n > 1 ? `transform:scale(${n > 2 ? 1.18 : 1.3});transform-origin:${xs[who]}% 18%` : '';
    let spr = '';
    for (const p of c.cast) {
      if (!pres.has(p)) continue;
      const x = xs[p], right = x > 50, face = s[p].face, talk = who === p && b.t;
      const pose = POSE[face] || (talk ? 'talk' : ''), url = c.look.img ? c.look.img(p, pose) : null, dim = who && who !== p ? ' dim' : '';
      const flip = right !== s[p].away;
      if (url) spr += `<img class="mv-spr${flip ? ' flip' : ''}${dim}" style="left:${x}%" src="${esc(url)}" alt="${esc(c.nom(p))}" onerror="this.style.visibility='hidden'">`;
      else spr += `<div class="mv-sil${dim}" style="left:${x}%">${SIL}<b>${esc(c.nom(p))}</b></div>`;
    }
    let h = `<div class="mv-bg" style="${bg}"></div><div class="mv-world" style="${cam}">${spr}</div>`;
    if (b.titre) h += `<div class="mv-tit"><div><small>${esc(b.sur || 'SCÈNE')}</small>${esc(b.titre)}</div></div>`;
    else if (b.ins) h += `<div class="mv-ins"><div><small>GROS PLAN</small>${esc(b.ins)}</div></div>`;
    else if (b.n) h += `<div class="mv-nar">${esc(b.n)}</div>`;
    else if (b.t && who) { const x = xs[who]; h += `<div class="mv-b${x <= 50 ? ' l' : ''}" style="${x <= 50 ? `left:${Math.max(2, x - 12)}%` : `right:${Math.max(2, 100 - x - 12)}%`}"><small>${esc(c.nom(who))}</small>${esc(b.t)}</div>`; }
    if (b.sil) h += `<div class="mv-sb">silence ${sec(b.sil)} s<u class="${live ? 'go' : ''}" style="animation-duration:${b.sil}ms"></u></div>`;
    if (who && (b.how || (b.face && b.face !== 'neutre')) && !b.ins && !b.titre) {
      const pose = POSE[b.face], miss = !!pose && !(c.look.has && c.look.has(who, pose));
      h += `<div class="mv-chip${miss ? ' miss' : ''}" style="left:${xs[who]}%" title="${miss ? 'pas d’image pour cette pose : le texte la remplace' : ''}">${b.face && b.face !== 'neutre' ? `<i>${esc(b.face)}</i>` : ''}${esc(b.how || '')}</div>`;
    }
    return h;
  }

  // ---- le lecteur (un seul joue à la fois)
  const CLIPS = new Map(); let PLAY = null;
  function html(c, id, opt) {
    css(); CLIPS.set(id, { c, opt: opt || {} });
    if (!c.beats.length) return '<div style="color:#8b8f98;font-size:12px">rien à jouer</div>';
    const ci = (b) => (b.sil ? 'sil' : b.ins || b.titre ? 'ins' : b.w ? `p${Math.max(0, c.cast.indexOf(b.w))}` : 'n');
    return `<div class="mv-box" data-mv="${esc(id)}"><div class="mv-stage" role="button" aria-label="jouer">${frame(c, 0, false)}<div class="mv-po"><span>▶</span></div></div>
      <div class="mv-tl">${c.beats.map((b, k) => `<i class="${ci(b)}" data-k="${k}" style="flex:${dur(b)}"></i>`).join('')}</div>
      <div class="mv-bar"><button type="button" class="mv-play">▶ jouer</button><span class="mv-t">${sec(c.total)} s</span></div></div>`;
  }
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
  function stop(ended) {
    if (!PLAY) return; cancelAnimationFrame(PLAY.raf); const { id } = PLAY, t = performance.now() - PLAY.t0; PLAY = null;
    const el = box(id), e = CLIPS.get(id); if (!el) return; el.classList.remove('playing'); el.querySelector('.mv-play').textContent = ended ? '↺ rejouer' : '▶ reprendre'; el.dataset.at = ended ? '' : String(t);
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
  const api = { POSE, clip, html, frame, play, stop, dur, playing: () => (PLAY ? PLAY.id : null), STYLE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.MINIVID = api;
})(typeof window !== 'undefined' ? window : globalThis);

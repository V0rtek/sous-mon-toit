// ---- 📍 The finished places' tests (07/12): node places/tests.js
// What is checked: the look rule gives the poses the game's two good tests used by hand (tests.js tvoiture, tpirate); each
// place's test scene passes the core block by block and uses ALL its actions and sounds; what a place refuses, it says why;
// the sheets say which angle and give the mug.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const SET = require('./places.js'), T = require('./scenes.js'), C = require('../core.js');
const MV = require('../essais/creer/minivid.js');

let ok = 0, ko = 0;
const t = (name, cond, more) => { if (cond) { ok++; console.log(`✓ ${name}`); } else { ko++; console.log(`✗ ${name}${more ? `\n   ${more}` : ''}`); } };

// the game's sprites (chars.js + the imported sprite.json), to know who has which pose
const SPR = JSON.parse(fs.readFileSync(path.join(ROOT, 'chars.js'), 'utf8').replace(/^window\.SPRITES\s*=\s*/, '').replace(/;\s*$/, ''));
for (const id of JSON.parse(fs.readFileSync(path.join(ROOT, 'chars/imports.json'), 'utf8'))) SET.mergeImport(SPR, id, JSON.parse(fs.readFileSync(path.join(ROOT, `chars/${id}/sprite.json`), 'utf8')));
const P = SET.PLACES;

// ---------------------------------------------------------------- 1. the look rule = what the two tests did by hand
const car = P.car, bar = P.bar;
const L = (pl, angle, me, target) => SET.poseFor(pl, SET.direction(pl, angle, me, target), 'any');
t('car, angle a (Sam near, Justin far): Sam looks at Justin = car_away (we see the back of his head)', L(car, 'a', 'passenger', 'driver') === 'car_away');
t('car, angle a: Justin looks at Sam = car_to (he turns to the camera)', L(car, 'a', 'driver', 'passenger') === 'car_to');
t('car, angle b (Justin near, Sam far): Sam looks at Justin = car_to · Justin at Sam = car_away', L(car, 'b', 'passenger', 'driver') === 'car_to' && L(car, 'b', 'driver', 'passenger') === 'car_away');
t('car: out of your own window = car_to when you are near, car_away when you are far', L(car, 'a', 'passenger', 'out') === 'car_to' && L(car, 'a', 'driver', 'out') === 'car_away');
t('counter: the nearer one looks at the one behind = bar_back; the one behind talks to the nearer one = bar_to_talk',
  SET.poseFor(bar, SET.direction(bar, 'main', 's1', 's2'), 'talk') === 'bar_back' && SET.poseFor(bar, SET.direction(bar, 'main', 's2', 's1'), 'talk') === 'bar_to_talk');
t('counter: angry toward = bar_to_anger; listening toward, with no bar_to_listen (the pirate) = bar_to_talk',
  SET.poseFor(bar, 'toward', 'angry') === 'bar_to_anger' && SET.poseFor(bar, 'toward', 'listen', (q) => !!SPR.pirate.poses[q]) === 'bar_to_talk');

t('seats: given, else by the activity started (driving → driver, a ride → passenger), else in order',
  SET.autoSeats('car', { here: ['sam', 'theo'], blocks: [{ b: 'starts', s: { who: 'sam', act: 'ride' } }] }).passenger === 'sam'
  && SET.autoSeats('car', { here: ['sam', 'theo'], blocks: [{ b: 'starts', s: { who: 'theo', act: 'driving' } }] }).driver === 'theo'
  && SET.autoSeats('car', { here: ['a', 'b'], seats: { passenger: 'a' }, blocks: [] }).driver === 'b');

// ---------------------------------------------------------------- 2. each place's test: the core plays it, the place stages it
for (const k of ['car', 'bar']) {
  const X = T[k], R = C.play(X.world, [X.scene]), rs = R.scenes[0], Pl = P[k];
  const bad = rs.steps.filter((s) => !s.ok);
  t(`${Pl.n}: the core plays all ${rs.steps.length} blocks of the test`, !bad.length, bad.map((s) => `block ${s.i + 1} ${s.b}: ${s.fails.map((f) => f.why).join(' · ')}`).join('\n   '));
  const usedA = new Set(X.scene.blocks.filter((b) => b.b === 'does').map((b) => b.s.action)), usedE = new Set(X.scene.blocks.filter((b) => b.b === 'happens').map((b) => b.s.sound));
  const missA = Object.keys(Pl.actions).filter((a) => !usedA.has(a)), missE = Object.keys(Pl.events).filter((e) => !usedE.has(e));
  t(`${Pl.n}: the test uses ALL its actions (${Object.keys(Pl.actions).length}) and ALL its sounds (${Object.keys(Pl.events).length})`, !missA.length && !missE.length, `missing: ${[...missA, ...missE].join(', ')}`);
  const look = { name: (p) => R.W.name(p), sprite: (p, q) => SET.gameSprite(SPR, null, '', X.sprites[p], q) };
  const clip = MV.clip(rs, X.scene, R.W, look);
  t(`${Pl.n}: the minivid draws it as a set (${clip.set ? clip.set.shots.length : 0} shots)`, !!clip.set && clip.set.shots.length === clip.beats.length);
  const poses = new Set(); clip.set.shots.forEach((s) => Object.values(s.poses).forEach((q) => q && poses.add(q)));
  const sheetPoses = Pl.sheets.flatMap((s) => s.poses);
  const unused = sheetPoses.filter((q) => !poses.has(q) && Object.values(X.sprites).some((sp) => SPR[sp].poses[q]));
  t(`${Pl.n}: every pose of its sheets that the cast has shows up in the test`, !unused.length, `never shown: ${unused.join(', ')}`);
  const subs = clip.set.shots.filter((s) => s.sub).map((s) => s.sub);
  t(`${Pl.n}: each sound is a gray subtitle (${subs.length})`, subs.length >= usedE.size + Object.values(Pl.actions).filter((a) => a.sfx && usedA.has(Object.keys(Pl.actions).find((x) => Pl.actions[x] === a))).length);
  global[`CLIP_${k}`] = { clip, R };
}

// the car's shots: the pattern of Test · voiture
{
  const { clip } = global.CLIP_car, S = clip.set.shots, B = clip.beats;
  const at = (txt) => B.findIndex((b) => b.t === txt);
  const s1 = S[at('No.')], s2 = S[at('You told her that?')], s3 = S[at('Your hand?')], s4 = S[at('You want music?')];
  t('car: a close-up on Sam is from the driver’s side (b: his face, Justin from behind)', s1.angle === 'b' && s2.angle === 'b');
  t('car: « No. », looking away = out of his window (car_away: he is the far one in b)', s1.poses.sam === 'car_away');
  t('car: « You told her that? », after he looks at Justin = car_to (toward the camera, in b)', s2.poses.sam === 'car_to');
  t('car: Justin, driving, talks with his eyes on the road (car_ahead), from the passenger’s side (a)', s4.angle === 'a' && s4.poses.justin === 'car_ahead');
  t('car: « Your hand? », the one time he turns = car_to (a: Justin far)', s3.angle === 'a' && s3.poses.justin === 'car_to');
  const po = S.findIndex((s) => s.beat.act === 'pullOver'), out = S.findIndex((s) => s.beat.act === 'getsOut'), go = S.findIndex((s) => s.beat.act === 'setOff');
  t('car: it moves, pulls over (the outside stops), Sam gets out (gone from the next shot), gets back in, it drives off',
    S[po - 1].moving && !S[po].moving && S[po].ride === 0 && !S[out + 1].present.includes('sam') && S[go].moving && S[go].ride === 1);
  t('car: getting out shows car_out, with the door as a gray subtitle', S[out].poses.sam === 'car_out' && /door/.test(S[out].sub));
}
// the counter's shots: the pattern of Test · pirate
{
  const { clip } = global.CLIP_bar, S = clip.set.shots, B = clip.beats;
  const at = (txt) => S[B.findIndex((b) => b.t === txt)];
  t('counter: the pirate (nearer) talks to Justin (behind) = bar_back; Justin listens turned to him = bar_to_listen, or bar_to_talk while his own bar_to_listen is the bad import (a man in a suit, standing: left out)',
    at('Three years I kept that stool warm.').poses.pirate === 'bar_back' && ['bar_to_listen', 'bar_to_talk'].includes(at('Three years I kept that stool warm.').poses.justin) && !SPR.justin.half.poses.bar_to_listen === (at('Three years I kept that stool warm.').poses.justin === 'bar_to_talk'));
  t('counter: Justin talks to the pirate = bar_to_talk; angry = bar_to_anger', at('You’ve got the wrong person.').poses.justin === 'bar_to_talk' && at('And he left you a ship.').poses.justin === 'bar_to_anger');
  t('counter: the middle stool looks both ways: Justin listens to Bones (further) = bar_back', at('He’s telling the truth, kid.').poses.justin === 'bar_back' || at('He’s telling the truth, kid.').poses.justin === 'bar_drink');
  t('counter: Bones smiles at Justin with no bar_to_smile in his sheets = bar_to_flirt; « Not for just anyone », to the counter = bar_talk',
    at('He’s telling the truth, kid.').poses.bones === 'bar_to_flirt' && at('Not for just anyone.').poses.pirate === 'bar_talk');
  t('counter: Justin, held by his drink, keeps drinking while Bones talks (a held pose, 3 beats at most)', at('He’s telling the truth, kid.').poses.justin === 'bar_drink');
  const sl = S.find((s) => s.beat.act === 'slidesMug'), to = S.filter((s) => s.beat.act === 'toasts');
  t('counter: sliding the mug and the toasts use their poses, with their sounds', sl.poses.pirate === 'bar_slide' && /scrape/.test(sl.sub) && to.every((s) => s.poses[s.beat.w] === 'bar_toast'));
  t('counter: Justin sits down (arrives) and gets up (leaves) with the stool’s sound', S.find((s) => s.beat.act === 'sitsDown').present.includes('justin') && /stool/.test(S.find((s) => s.beat.act === 'getsUp').sub));
}

// ---------------------------------------------------------------- 3. what a place refuses, and why (the core)
{
  const X = T.car, base = X.scene.blocks.slice(0, 1);
  const run = (extra, sc) => C.play(X.world, [{ ...X.scene, ...(sc || {}), blocks: [...base, ...extra] }]).scenes[0].steps.slice(-1)[0];
  const a = run([{ b: 'does', s: { who: 'sam', action: 'getsOut' } }]);
  t('car, moving: « Sam gets out » is refused, with the reason', !a.ok && /moving/.test(a.fails.map((f) => f.why).join()), a.fails.map((f) => f.why).join());
  const b = run([{ b: 'leaves', s: { who: 'sam' } }]);
  t('car, moving: « Sam leaves » (the plain block) is refused too', !b.ok);
  const c = run([{ b: 'does', s: { who: 'sam', action: 'pullOver' } }]);
  t('car: the passenger can’t pull over (only the driver)', !c.ok && /driver/.test(c.fails.map((f) => f.why).join()), c.fails.map((f) => f.why).join());
  const d = run([{ b: 'does', s: { who: 'justin', action: 'drinks' } }]);
  t('car: « drinks » isn’t an action of the car', !d.ok);
  const e = run([{ b: 'does', s: { who: 'sam', action: 'getsOut' } }], { state: 'parked' });
  t('car, parked: Sam gets out', e.ok);
  const f = C.play(T.bar.world, [{ ...T.bar.scene, blocks: [{ b: 'does', s: { who: 'pirate', action: 'toasts' } }] }]).scenes[0].steps[0];
  t('counter: a toast needs someone to toast', !f.ok, f.fails.map((x) => x.why).join());
}

// ---------------------------------------------------------------- 4. the sheets: the angle said, the references, the mug
{
  const pc = SET.sheetPrompt('car', 'car', { name: 'Nora', age: 30, look: 'short black hair, a grey hoodie' });
  t('car sheet: says it is the second angle, not full body, cut by the window; the layout reference is Justin’s car sheet',
    /second angle/.test(pc) && /NOT full body/.test(pc) && /window/.test(pc) && SET.sheetRefs('car', 'car')[1].src === 'ref/justin_voiture.webp');
  const pb = SET.sheetPrompt('bar', 'bar_other', { name: 'Nora' });
  t('counter sheets: the mug is image 3, the same for everyone', /Image 3 is THE MUG/.test(pb) && SET.sheetRefs('bar', 'bar_other')[2].src === 'ref/chope.webp');
  const files = Object.values(P).flatMap((Pl) => [...Pl.sheets.map((s) => s.ref), ...Pl.props.map((x) => x.src), ...Object.values(Pl.angles).flatMap((A) => [A.bg, ...Object.values(Pl.variants).map((V) => (A.fg ? A.fg.replace('{v}', V.fg) : '')).filter(Boolean)]),
    ...Object.values(Pl.variants).flatMap((V) => V.outside.map((x) => x.src))]);
  const lost = files.filter((f) => !fs.existsSync(path.join(ROOT, f)));
  t(`every image a place names exists (${files.length})`, !lost.length, lost.join(', '));
}

console.log(`\n${ok}/${ok + ko}`);
process.exitCode = ko ? 1 : 0;

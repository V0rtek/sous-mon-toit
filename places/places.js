// ---- 📍 The finished places (07/12): sets you can play in, not pictures. Card #5 (Place) + #31 (Images) of system.js.
// Justin, 07/12: « make locations with only what is necessary (only lines, very few rectangles (max 8 per decor)) and make it
// so AI can play characters in em and actually place em. Test voiture, Test pirate r like the only tests […] that understand
// the patterns well enough (looking at the right places) » · « we should stock somewhere the locations fully done and actually
// useable + a test of ALL the things that can happen there + test with pose sheets (tavern = beers for examples) » ·
// « for sounds associated with actions like leaving car if not there just put em as gray subtitles » · « dont redraw car,
// maybe add variants (2) of the location » · « suggest the good references sheets for generating for example driving /
// drinking at the bar (devrait pas tous avoir des chopes différentes) ».
//
// A place here knows what the two tests knew by hand (tests.js tvoiture, tpirate):
//   - its seats and where each one is on screen, per camera angle ([x, feet, height] in the decor's px, like story.js);
//   - THE LOOK RULE: whom you look at → which pose. A seat further from the camera than you = « away » (we see the back of
//     your head: car_away, bar_back); nearer = « toward » (you turn to the camera: car_to, bar_to_*); « ahead » = the road,
//     the counter. Out of your own window, in a car: near seat → toward, far seat → away;
//   - its actions (pose + what it changes + its sound + its object) and its states (a moving car: nobody gets out);
//   - its pose sheets (which 6 poses, where the body is cut, the angle) and the references to generate them;
//   - its variants (other paint, other outside): what worlds it covers.
// So the AI writes « Sam looks at Justin », « Justin pulls over », « Sam gets out »; stage() gives the seat, the pose, the
// camera angle, the sound. Faces and moods come from another system (#30): here only what the body does in this place.
//
// PLACES_SET.stage(placeId, { variant, seats, state }, beats) → shots   (beats = the core's, see MINIVID.clip)
// Runs in the browser (window.PLACES_SET) and in node (the tests).
(function (root) {
  'use strict';

  // ===================================================================== 1. THE PLACES
  // A layer of the outside going by (a moving car): its picture tiles every w px, y and h in the decor's px, speed in px a second
  // (< 0: toward the left). front: over the people (a lamp's light passing on their faces).
  const RIDE = { far: 140, near: 1200 };
  const CAR_VARIANTS = {
    city_night: { by: 'C', n: 'A city, at night', fg: '', covers: ['today', 'recent past', 'near future', 'crime', 'romance', 'family', 'thriller'],
      outside: [{ src: 'bg/voiture_ville.webp', y: 0, h: 1000, w: 2400, speed: RIDE.far }, { src: 'bg/voiture_lampes.webp', y: 0, h: 1000, w: 1600, speed: RIDE.near },
        { src: 'bg/voiture_lumiere.webp', y: 0, h: 1350, w: 1600, speed: RIDE.near, front: true, blend: 'screen', opacity: 0.3 }] },
    road_night: { by: 'C', n: 'A country road, at night (a red car)', fg: '_road_night', covers: ['today', 'recent past', 'horror', 'road trip', 'zombies', 'thriller'],
      outside: [{ src: 'bg/voiture_road_night_loin.webp', y: 0, h: 1000, w: 2400, speed: RIDE.far }, { src: 'bg/voiture_road_night_pres.webp', y: 0, h: 1000, w: 1600, speed: RIDE.near }] },
    highway_day: { by: 'C', n: 'A highway, by day (a sand-coloured car)', fg: '_highway_day', covers: ['today', 'recent past', 'road trip', 'comedy', 'family', 'desert'],
      outside: [{ src: 'bg/voiture_highway_day_loin.webp', y: 0, h: 1000, w: 2400, speed: RIDE.far }, { src: 'bg/voiture_highway_day_pres.webp', y: 0, h: 1000, w: 1600, speed: RIDE.near }] },
  };

  const PLACES = {
    // ---------------------------------------------------------------- the car (tools/voiture.py, 04/12; the variants 07/12)
    car: {
      id: 'car', by: 'C', n: 'The car', ic: '🚗', done: '07/12',
      forces: 'Two people side by side, the road ahead: they don’t have to look at each other, so looking is a choice. Nobody gets out while it moves.',
      covers: ['today', 'recent past', 'near future'], not: 'before cars; far future (no flying car yet)',
      acts: ['driving', 'ride'],
      seats: { driver: 'the driver', passenger: 'the passenger' }, seatOrder: ['driver', 'passenger'], actSeat: { driving: 'driver', ride: 'passenger' },
      states: { moving: { n: 'moving', exit: 'the car is moving: nobody gets in or out (it has to pull over first)' }, parked: { n: 'parked' } }, start: 'moving',
      size: [2400, 1350], bump: true, fullCut: 0.3,   // fullCut: someone with no car sheet = their full body, cut at the chest (the window)
      // the two shots (tools/voiture.py): a = from the passenger's side, the car goes right; b = from the driver's side (mirrored)
      angles: {
        a: { n: 'from the passenger’s side', bg: 'bg/voiture_a.webp', fg: 'bg/voiture_a_fg{v}.webp', face: 'r', dir: -1, depth: ['passenger', 'driver'], spots: { passenger: [1100, 1489, 1300], driver: [1359, 1396, 1084] } },
        b: { n: 'from the driver’s side', bg: 'bg/voiture_b.webp', fg: 'bg/voiture_b_fg{v}.webp', face: 'l', dir: 1, depth: ['driver', 'passenger'], spots: { driver: [1300, 1489, 1300], passenger: [1041, 1396, 1084] } },
      },
      wide: 'a',
      variants: CAR_VARIANTS, variant0: 'city_night',
      cam: { close: 1.75, two: 1.12 },
      // the look rule's poses, by direction (the car has one pose per direction; talking doesn't change it)
      look: { ahead: { any: 'car_ahead' }, toward: { any: 'car_to' }, away: { any: 'car_away' } },
      out: { near: 'toward', far: 'away' },   // out of your own window: the near seat's window is toward the camera
      talk: { driverAhead: true },             // the driver, while moving, talks with the eyes on the road (unless told to look)
      actions: {
        drive: { by: 'C', n: 'drives, eyes on the road', seat: 'driver', needs: 'moving', look: 'ahead' },
        pullOver: { by: 'C', n: 'pulls over', seat: 'driver', needs: 'moving', sets: 'parked', ride: 0, look: 'ahead', sfx: 'the brakes · the engine idles' },
        setOff: { by: 'C', n: 'drives off again', seat: 'driver', needs: 'parked', sets: 'moving', ride: 1, look: 'ahead', sfx: 'the engine starts' },
        looksOut: { by: 'C', n: 'looks out of the window', look: 'out' },
        headInHands: { by: 'C', n: 'puts the head in the hands', pose: 'car_head' },
        closesUp: { by: 'C', n: 'leans back, arms crossed', pose: 'car_back' },
        getsOut: { by: 'C', n: 'gets out', needs: 'parked', pose: 'car_out', leaves: true, sfx: 'the door opens · it slams shut' },
        getsIn: { by: 'C', n: 'gets in', needs: 'parked', arrives: true, look: 'ahead', sfx: 'a door opens · it shuts' },
      },
      events: { horn: 'a horn, far away', rain: 'rain on the roof', siren: 'a siren goes by', blinker: 'the blinker ticks' },
      props: [],
      sheets: [{ id: 'car', n: 'In the car', poses: ['car_ahead', 'car_to', 'car_back', 'car_head', 'car_away', 'car_out'], belt: 0.43, cellK: 0.338, ref: 'ref/justin_voiture.webp',
        angle: 'the second angle (the semi-angled close), seated in a car, seen from outside through the passenger’s window: turned 20° toward the right, like the reference; the bottom edge of the window cuts the body at the chest, the same height in all 6 cells',
        cells: { car_ahead: 'eyes on the road ahead, both hands low (on the wheel, out of the picture)', car_to: 'the head turned toward us, looking just past the camera (at someone sitting nearer to us)',
          car_back: 'leaning back in the seat, arms crossed, closed', car_head: 'the head in both hands, elbows down, the face hidden', car_away: 'turned away from us: we see the back of the head (looking at someone further from us)',
          car_out: 'leaning forward and toward us, about to get out of the car' } }],
    },

    // ---------------------------------------------------------------- the counter (story.js taverne_bar, 30/10; Test · pirate)
    bar: {
      id: 'bar', by: 'C', n: 'The counter', ic: '🍺', done: '07/12',
      forces: 'Side by side, leaning, the drinks in front of them: the counter gives the hands and the eyes somewhere to go. Anyone can get up and leave.',
      covers: ['fantasy', 'medieval', 'pirates', 'dark fantasy'], not: 'western, today, sci-fi: the painted tavern has stone, blue banners and a castle in the window (a variant drawn by code would cover them)',
      acts: ['drinking'],
      seats: { s1: 'the first stool (nearest)', s2: 'the second stool', s3: 'the third stool', s4: 'the fourth stool (furthest)' }, seatOrder: ['s1', 's2', 's3', 's4'],
      states: { open: { n: 'open' } }, start: 'open',
      size: [1672, 940], bump: false, fullCut: 0.42,   // no counter sheet: the full body, cut at the waist (the counter)
      angles: { main: { n: 'along the counter', bg: 'bg/taverne_bar.webp', fg: '', face: 'r', dir: 0, depth: ['s1', 's2', 's3', 's4'],
        spots: { s1: [822, 1332, 1106], s2: [898, 1212, 945], s3: [967, 1113, 812], s4: [1025, 1035, 707] } } },
      wide: 'main',
      variants: { tavern_night: { by: 'C', n: 'A tavern, at night (painted)', fg: '', covers: ['fantasy', 'medieval', 'pirates', 'dark fantasy'], outside: [] } }, variant0: 'tavern_night',
      cam: { close: 2.0, two: 1.25 },
      // by direction, then by what they're doing or feeling (the first pose the person has wins)
      look: {
        ahead: { talk: ['bar_talk'], listen: ['bar_stare', 'bar_ahead'], smile: ['bar_smile'], laugh: ['bar_laugh'], sad: ['bar_stare', 'bar_ahead'], drunk: ['bar_slump'], angry: ['bar_stare'], tense: ['bar_stare'], any: ['bar_stare', 'bar_ahead', 'bar_talk'] },
        toward: { talk: ['bar_to_talk'], listen: ['bar_to_listen', 'bar_to_talk'], smile: ['bar_to_smile', 'bar_to_flirt'], flirt: ['bar_to_flirt'], angry: ['bar_to_anger'], tense: ['bar_to_tense', 'bar_to_anger'], sad: ['bar_to_listen', 'bar_to_talk'], laugh: ['bar_to_smile', 'bar_to_talk'], any: ['bar_to_talk', 'bar_to_listen'] },
        away: { any: ['bar_back'] },
      },
      out: { near: 'ahead', far: 'ahead' },
      talk: { listenersTurn: true },   // at the counter, who is talked to turns to the one talking (unless busy with an action)
      actions: {
        drinks: { by: 'C', n: 'drinks', pose: 'bar_drink' },
        stares: { by: 'C', n: 'stares into the mug', pose: 'bar_stare' },
        smiles: { by: 'C', n: 'smiles to themselves', pose: 'bar_smile' },
        laughs: { by: 'C', n: 'laughs out loud', pose: 'bar_laugh' },
        slumps: { by: 'C', n: 'slumps on the counter, drunk', pose: 'bar_slump' },
        toasts: { by: 'C', n: 'raises the mug to {to}', to: true, pose: 'bar_toast', sfx: 'mugs clink' },
        slidesMug: { by: 'C', n: 'slides the mug to {to}', to: true, pose: 'bar_slide', sfx: 'wood scrapes' },
        orders: { by: 'C', n: 'orders a drink', look: 'ahead', sfx: 'a full mug lands on the counter' },
        sitsDown: { by: 'C', n: 'sits at the counter', arrives: true, look: 'ahead', sfx: 'a stool scrapes' },
        getsUp: { by: 'C', n: 'gets up and leaves', leaves: true, sfx: 'the stool scrapes · the door' },
      },
      events: { door: 'the door opens (the cold comes in)', glass: 'a glass breaks', bell: 'the closing bell', crowd: 'laughter, at a table behind' },
      props: [{ id: 'chope', n: 'the mug', src: 'ref/chope.webp', why: 'the same mug for everyone: give it as an image with every counter sheet' }],
      sheets: [
        { id: 'bar_ahead', n: 'At the counter · ahead', poses: ['bar_talk', 'bar_drink', 'bar_stare', 'bar_smile', 'bar_laugh', 'bar_slump'], belt: 0.6, cellK: 0.345, ref: 'ref/pirate_comptoir_devant.webp', prop: 'chope',
          angle: 'the second angle (the semi-angled close), leaning on a counter, both forearms on its top, seen from the side and a little from the front, turned toward the right like the reference; the counter’s top cuts the body under the forearms, the same height in all 6 cells',
          cells: { bar_talk: 'talking, looking straight ahead (across the counter), one hand up, the mug on the counter', bar_drink: 'drinking from the mug, the head back', bar_stare: 'staring into the mug, both hands around it',
            bar_smile: 'a small smile to themselves, the mug on the counter', bar_laugh: 'laughing out loud, the head up, the mug on the counter', bar_slump: 'drunk, slumped, the cheek on one hand, the mug on the counter' } },
        { id: 'bar_other', n: 'At the counter · to the other', poses: ['bar_to_talk', 'bar_to_flirt', 'bar_to_anger', 'bar_toast', 'bar_back', 'bar_slide'], belt: 0.6, cellK: 0.345, ref: 'ref/pirate_comptoir_autre.webp', prop: 'chope',
          angle: 'the same angle as the « ahead » sheet: leaning on the counter, cut under the forearms; here they turn to someone sitting nearer to us, just past the camera',
          cells: { bar_to_talk: 'talking to the one nearer to us: the head turned toward us, eye contact, one hand open', bar_to_flirt: 'flirting with them: the head tilted, a half smile, toward us', bar_to_anger: 'angry at them: the jaw tight, toward us',
            bar_toast: 'raising the mug toward us, a toast', bar_back: 'turned away from us: we see the back of the head (looking at someone further from us)', bar_slide: 'sliding the mug on the counter toward us' } },
      ],
    },
  };

  // the activity the counter brings (the core reads it: its moves show traits; C)
  const ACTIVITIES = {
    drinking: { by: 'C', n: 'drinking at the counter', setup: '{Q} leans on the counter, a mug in front of them.', nudge: 'Drink.', plays: '{Q} drinks.', askHow: 'into the mug', moves: {} },
  };

  // ===================================================================== 2. THE SEATS
  // who sits where: what the scene says (seats: { seat: person }), else the seat of the activity they start (driving → the
  // driver), then the others in the order they are there
  function autoSeats(id, sc) {
    const P = PLACES[id]; if (!P) return {};
    const out = {}, given = (sc && sc.seats) || {};
    for (const [s, p] of Object.entries(given)) if (P.seats[s] && p) out[s] = p;
    const taken = new Set(Object.values(out));
    const people = [];
    const add = (p) => { if (p && p !== 'public' && !people.includes(p)) people.push(p); };
    // who starts an activity that has its seat (driving → the driver, a ride → the passenger) sits there
    for (const b of (sc && sc.blocks) || []) { const st = b && b.b === 'starts' && b.s && P.actSeat && P.actSeat[b.s.act];
      if (st && !out[st] && !taken.has(b.s.who)) { out[st] = b.s.who; taken.add(b.s.who); } }
    ((sc && sc.here) || []).forEach(add);
    for (const b of (sc && sc.blocks) || []) if (b && b.s) add(b.s.who);
    for (const p of people) { if (taken.has(p)) continue; const s = P.seatOrder.find((k) => !out[k]); if (!s) break; out[s] = p; taken.add(p); }
    return out;
  }
  const seatOf = (seats, p) => Object.keys(seats).find((s) => seats[s] === p) || null;

  // ===================================================================== 3. THE LOOK RULE
  // where `me` (a seat) looks when looking at `target` (a seat, or 'ahead' / 'out'), in this angle → 'ahead' | 'toward' | 'away'
  function direction(P, angle, me, target) {
    const A = P.angles[angle], d = A.depth;
    if (!target || target === 'ahead') return 'ahead';
    if (target === 'out') { const near = d.indexOf(me) === 0; return P.out[near ? 'near' : 'far']; }
    const a = d.indexOf(me), b = d.indexOf(target);
    if (a < 0 || b < 0 || a === b) return 'ahead';
    return b > a ? 'away' : 'toward';
  }
  // the core's faces → what the pose tables call them
  const MOOD = { neutral: 'listen', smile: 'smile', cold: 'tense', doubt: 'tense', suspicious: 'tense', embarrassed: 'sad', sad: 'sad', afraid: 'tense', angry: 'angry', flirt: 'flirt', laugh: 'laugh', drunk: 'drunk' };
  // a direction + what they do → a pose. has(pose) says whether this person has it (the first one they have wins; else the first)
  function poseFor(P, dir, doing, has) {
    const T = P.look[dir] || {}, L = [].concat(T[doing] || [], T.any || []);
    return L.find((p) => !has || has(p)) || L[0] || null;
  }

  // ===================================================================== 4. STAGING: the core's beats → shots
  // beats: [{ w, t?, sil?, how?, face?, look?, to?, n?, ins?, title?, act?, sfx?, enter?, exit? }] (MINIVID.clip's, in order)
  // opt: { variant, seats, state, has(pid, pose), present: [ids at the start] }
  // A shot: { angle, cam: { size: 'wide' | 'two' | 'close', who }, poses: { pid: pose }, present: [...], moving, sub }
  function stage(id, opt, beats) {
    const P = PLACES[id]; if (!P) return null;
    const o = opt || {}, seats = o.seats || {}, has = o.has || null;
    let state = o.state || P.start, moving = state === 'moving';
    const present = new Set(o.present || Object.values(seats));
    // per person: where they look now (a target seat, 'ahead', 'out'), or a pose an action holds. A held pose (drinks, the head
    // in the hands, looks out) lasts through their own next line or silence (like the game's tests: « I hit him. », head in
    // hands), and while they listen, 3 beats at most. A plain « looks at » holds the same way.
    const dirOf = {}, hold = {};
    for (const p of present) dirOf[p] = { target: 'ahead' };
    const out = [];
    const target = (p) => (p ? seatOf(seats, p) : null);
    const pick = (angle, p) => {
      const me = seatOf(seats, p); if (!me) return null;
      const D = dirOf[p] || { target: 'ahead' };
      if (D.pose) return D.pose;
      return poseFor(P, direction(P, angle, me, D.target), D.doing || 'any', has ? (q) => has(p, q) : null);
    };
    // the angle of a shot on p: the car shows the face of the one further from the camera (shot / reverse shot)
    const angleOn = (p) => { const ks = Object.keys(P.angles); if (ks.length === 1 || !p) return P.wide; const s = seatOf(seats, p); return ks.find((k) => P.angles[k].depth.indexOf(s) === P.angles[k].depth.length - 1) || P.wide; };
    const held = (p) => hold[p] && hold[p].own > 0 && hold[p].life > 0;
    for (const b of beats) {
      let sub = b.sfx || null, ride = null, cam = { size: 'wide', who: null };
      const w = b.w && seatOf(seats, b.w) ? b.w : null;
      if (b.enter) { present.add(b.enter); dirOf[b.enter] = { target: 'ahead' }; }
      if (b.act && w) {   // an action of the place
        const A = P.actions[b.act] || {};
        if (A.sets) { state = A.sets; moving = state === 'moving'; }
        if (A.ride != null) ride = A.ride;
        if (A.arrives) present.add(w);
        if (A.pose) { dirOf[w] = { pose: A.pose }; hold[w] = { own: 1, life: 3 }; }
        else if (A.look) { dirOf[w] = { target: A.look }; hold[w] = A.look === 'out' ? { own: 1, life: 3 } : null; }
        if (A.sfx && !sub) sub = A.sfx;
        cam = A.ride != null || A.arrives || A.leaves ? { size: 'wide', who: null } : { size: 'close', who: w };
      } else if (w && b.to && (b.blk === 'looks' || (b.t == null && !b.sil))) {   // looks at
        dirOf[w] = { target: target(b.to) }; hold[w] = { own: 1, life: 3 }; cam = { size: 'close', who: w };
      } else if (w && (b.t != null || b.sil)) {
        // talking (or a silence): to whom, and how
        const to = b.to && present.has(b.to) ? b.to : null, D = dirOf[w] || {};
        const doing = MOOD[b.face] && b.face !== 'neutral' ? MOOD[b.face] : b.t != null ? 'talk' : 'listen';
        if (b.look === 'away') dirOf[w] = { target: 'out', doing };
        else if (held(w)) dirOf[w] = { ...D, doing };
        else if (P.talk.driverAhead && seatOf(seats, w) === 'driver' && moving && b.look !== 'to') dirOf[w] = { target: 'ahead', doing };
        else if (to) dirOf[w] = { target: target(to), doing };
        else dirOf[w] = { target: D.pose ? 'ahead' : D.target || 'ahead', doing };
        if (hold[w]) hold[w].own -= 1;
        if (to && P.talk.listenersTurn && b.t != null && !held(to)) dirOf[to] = { target: target(w), doing: 'listen' };
        cam = { size: 'close', who: w };
      } else if (b.n || b.ins || b.title) cam = { size: 'wide', who: null };
      const angle = cam.who ? angleOn(cam.who) : P.wide;
      const poses = {}; for (const p of present) poses[p] = pick(angle, p);
      out.push({ angle, cam, poses, present: [...present], moving, state, sub, ride, beat: b });
      if (b.act && w && P.actions[b.act] && P.actions[b.act].leaves) present.delete(w);
      if (b.exit) present.delete(b.exit);
      for (const p of Object.keys(hold)) if (hold[p] && p !== w) hold[p].life -= 1;
    }
    return out;
  }

  // ===================================================================== 5. THE POSE SHEETS: the prompt and its references
  // Justin (07/12): « If its for the second angle it must be said because the image will be made in consequence. »
  // opt.character: image 1 is the person's own full-body sheet (the pilot: made first, it fixes their face and clothes), not
  // the art-style reference (the Places page, with no person)
  function sheetPrompt(placeId, sheetId, person, opt) {
    const P = PLACES[placeId], S = P && P.sheets.find((s) => s.id === sheetId); if (!S) return '';
    const p = person || {}, who = `${p.name || 'the character'}${p.age ? `, ${p.age} years old` : ''}`, ch = !!(opt && opt.character);
    const prop = S.prop && P.props.find((x) => x.id === S.prop);
    const rows = [S.poses.slice(0, 3), S.poses.slice(3)].map((r, i) => `Row ${i + 1}, left to right:\n${r.map((k, j) => `${i * 3 + j + 1}. ${S.cells[k]}`).join('\n')}`).join('\n\n');
    return `${ch ? `Image 1 is THE CHARACTER: ${p.name || 'their'}'s own pose sheet. Keep exactly this person (face, hair, body, clothes, colors) and this art style.` : 'Image 1 is the art-style reference.'} Image 2 is the LAYOUT reference: copy its 6 poses, its framing, its camera angle and where the body is cut, cell by cell. Not the person in it.${prop ? `\nImage 3 is ${prop.n.toUpperCase()}: every ${prop.n.replace(/^the /, '')} in the sheet is exactly this one (its shape, its material, its size in the hand). Nobody gets a different one.` : ''}

The EXACT character is: ${who}, for a 2D story game. ${p.look || ''}

${ch ? 'Create a new pose sheet of THIS EXACT character, the one of image 1. From image 2, copy the layout only.' : 'Create a pose sheet of THIS EXACT character. From image 1, copy the art style only (line, shading, colors, proportions, level of detail). From image 2, copy the layout only.'}

THE ANGLE: ${S.angle}. This is NOT full body.

Format: landscape image, 3:2. An invisible grid of 6 equal cells, 3 columns × 2 rows, exactly the same size. NO lines, NO borders, NO frames between them.

Background: one flat, pure chroma-key green (#00FF00) everywhere, the same green in every cell. No gradient, no shadow, no glow. The character wears nothing green.

In every cell: the same character, the same size, the head at the same height, the body cut by the bottom edge of the cell at the same place. No text, no labels.${prop ? '' : ' No props.'}

${rows}

The face stays natural, like the reference; the mouth is open only where a cell says so.`;
  }
  // the images to give, in order (paths from the repo's root)
  function sheetRefs(placeId, sheetId, opt) {
    const P = PLACES[placeId], S = P && P.sheets.find((s) => s.id === sheetId); if (!S) return [];
    const prop = S.prop && P.props.find((x) => x.id === S.prop);
    return [opt && opt.character ? { src: null, n: 'their full-body sheet (step ①)' } : { src: 'essais/creer/style-reference.webp', n: 'the art style (always the same)' }, { src: S.ref, n: `the layout: ${S.n}` }, ...(prop ? [{ src: prop.src, n: prop.n }] : [])];
  }

  // ===================================================================== 6. FOR THE CORE AND THE AI
  // what the core reads (its PLACES): the activities, the states, the actions
  function forCore(id) {
    const P = PLACES[id];
    return { by: 'C', n: P.n, set: id, acts: P.acts, canLeave: true, ...(P.touch === false ? { touch: false } : {}), states: P.states, start: P.start, seats: P.seats,
      actions: Object.fromEntries(Object.entries(P.actions).map(([k, A]) => [k, { n: A.n, ...(A.seat ? { seat: A.seat } : {}), ...(A.needs ? { needs: A.needs } : {}), ...(A.sets ? { sets: A.sets } : {}),
        ...(A.to ? { to: true } : {}), ...(A.leaves ? { leaves: true } : {}), ...(A.arrives ? { arrives: true } : {}), ...(A.sfx ? { sfx: A.sfx } : {}) }])), events: P.events };
  }
  // the catalog's lines for the AI: what it can play here
  function catalogText(ids) {
    return Object.values(PLACES).filter((P) => !ids || ids.includes(P.id)).map((P) => {
      const v = Object.entries(P.variants).map(([k, V]) => `${k} (${V.n}: ${V.covers.join(', ')})`).join(' · ');
      const a = Object.entries(P.actions).map(([k, A]) => `${k} = ${A.n}${A.seat ? ` (${P.seats[A.seat]} only)` : ''}${A.needs ? ` (when ${P.states[A.needs].n})` : ''}${A.sets ? ` → ${P.states[A.sets].n}` : ''}`).join('; ');
      return `${P.id}: ${P.n} — PLAYABLE (drawn, seats, poses). Why it works: ${P.forces}\n   seats: ${Object.entries(P.seats).map(([k, n]) => `${k} (${n})`).join(', ')} · states: ${Object.keys(P.states).join(' → ')} (starts ${P.start})${Object.values(P.states).some((s) => s.exit) ? ` · ${Object.values(P.states).find((s) => s.exit).exit}` : ''}\n   variants: ${v}\n   actions (block « does », with « to » when it says {to}): ${a}\n   sounds (block « happens »; no audio yet: a gray subtitle): ${Object.entries(P.events).map(([k, e]) => `${k} = ${e}`).join('; ')}`;
    }).join('\n');
  }

  // a pose of the game's sprites (chars.js SPRITES[id], the half poses: [x of the waist, the cut row, belt, unit]) as the
  // minivid's box, in their height k: { hk, wk, axf, belt, rk }
  function spriteBox(sp, pose) {
    const hf = sp && sp.half && sp.half.poses[pose], wh = sp && sp.poses[pose]; if (!hf || !wh) return null;
    const [w, h] = wh, [ax, row, belt, unit] = hf, U = unit || sp.half.unit;
    return { hk: h / U, wk: w / U, axf: ax / w, belt: belt != null ? belt : sp.half.belt, rk: row / U };
  }

  // the imported sheets (chars/imports.json → chars/<id>/sprite.json) merged into the game's SPRITES, like the game does, but
  // a half pose whose waist is outside its own picture (a bad cut: Justin's « accoude » import of 01ca805 is a man in a suit,
  // standing) is left out, so the good pose of chars.js stays. Returns the poses taken (their url: chars/<id>/<pose>.<ext>).
  function mergeImport(SPR, id, d) {
    const sp = SPR[id] = SPR[id] || { refH: 700, poses: {} }, taken = new Set();
    for (const [q, wh] of Object.entries(d.poses || {})) {
      const hf = d.half && d.half.poses && d.half.poses[q];
      if (hf && (hf[0] < 0 || hf[0] > wh[0])) continue;
      sp.poses[q] = wh; taken.add(q);
      if (hf) { sp.half = sp.half || { unit: d.half.unit, belt: d.half.belt, poses: {} }; sp.half.poses[q] = hf; }
    }
    return taken;
  }
  // in a page: load the imports (base = the path to the repo's root) → { id: { ext, v, taken } }
  async function loadImports(base, SPR) {
    const made = {};
    try {
      const ids = await (await fetch(`${base}chars/imports.json`)).json();
      await Promise.all(ids.map(async (id) => { try { const d = await (await fetch(`${base}chars/${id}/sprite.json`)).json(); made[id] = { ext: d.ext || 'png', v: d.v || '', taken: mergeImport(SPR, id, d) }; } catch (e) { /* not there */ } }));
    } catch (e) { /* no imports */ }
    return made;
  }
  // a game face's pose, for the minivid: { url, hk, wk, axf, belt, rk } or null
  function gameSprite(SPR, made, base, sid, pose) {
    const b = spriteBox(SPR[sid], pose); if (!b) return null;
    const m = made && made[sid], u = m && m.taken.has(pose) ? `${base}chars/${sid}/${pose}.${m.ext}${m.v ? `?v=${m.v}` : ''}` : `${base}chars/${sid}/${pose}.webp`;
    return { url: u, ...b };
  }

  const api = { PLACES, ACTIVITIES, spriteBox, mergeImport, loadImports, gameSprite, autoSeats, seatOf, direction, poseFor, stage, sheetPrompt, sheetRefs, forCore, catalogText, MOOD };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PLACES_SET = api;
})(typeof window !== 'undefined' ? window : globalThis);

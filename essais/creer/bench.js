// ---- 🧪 THE BENCH (07/12, English; was section 13 of noyau.js). node: require('./bench.js').all()
// Justin, 07/12: « j'aimerais que l'intention(s) de base soit dite au-dessus des exemples (des exemples qui peuvent vraiment
// arriver). Là on dirait que je vois pas comment le système arriverait à ça. »
// So every situation says, above the scene: WHY HERE, WHY NOW (context), what each person WANTS here (agenda), and the INTENT
// behind the technique's line (what it is for). Then the scene, played by the core. Everything here is C (my proposal).
// A. Situations written by hand, grouped. B. Random cases: a scene where both techniques work, then ONE trap (or none).
(function (root) {
  const C = root.CORE || require('../../core.js');
  const { ROLES, ACTS, LINES, MOTIVES, EMOTIONS } = C;
  const up = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '');

  const GROUPS = {
    kVariants: { n: '🔍 Knows too much: its variants', t: 'against / like the reputation × 6 reasons to let it slip · the echo × 3 kinds' },
    dVariants: { n: '🤐 Don’t answer: its variants', t: '4 reasons to hide × the ways out (back, turns it around, starts-stops, leaves, the scene cuts)' },
    elsewhere: { n: '🌍 Elsewhere', t: 'other places: sci-fi, prison, a roof, a car' },
    moments: { n: '⏱️ Moments', t: 'the climax, a grief, after a fight' },
    emotions: { n: '🌡️ Emotions', t: 'the same scene, another mood: what changes on screen' },
    groups: { n: '👥 Several people', t: '3 people, 2 against 2: who hears what (R9)' },
    merges: { n: '🔗 Merges', t: 'two techniques on the same chain' },
    traps: { n: '🪤 Traps', t: 'what must be refused, with the reason' },
  };

  // o: { id, g, n, tests, context, agenda: { P, Q, Z1… }, intent, place, act, P, Q, Z?, X?, H?, source?, trace?, says?, raises?,
  //      move?, line?, lines?, techs?, exit?, dodge?, tone?, feel?, answersFor?, together?, knowsThat?, doubts?, noSource?, chain?,
  //      expect: { knowsTooMuch?, dontAnswer?, answersFor?, breaks?: the condition that must refuse a block, line?, lines? } }
  // P, Q, Z: { name, role?, mood?, leak?, hide?, captive?, side?, knows?: [infos] } (ids: p, q, z1, z2…)
  const DONT_ASK = (ask) => ({ ask });
  const SIT = [
    // 🔍 Knows too much: against the reputation (contrast) × 6 reasons to let it slip
    { id: 'k1', g: 'kVariants', n: 'Against the reputation · sowing doubt', place: 'park', act: 'chess', move: 'attack',
      context: 'Nora’s mother died after a wrong prescription. Nora found the pharmacy, then the pharmacist: Hugo. He plays chess in the park every Sunday. Today she sits down across from him.',
      agenda: { P: 'make him feel watched, without saying why yet', Q: 'a quiet Sunday game' },
      intent: 'Nora wants Hugo to feel she knows who he is. Not why: not yet.',
      P: { name: 'Nora', leak: 'doubt' }, Q: { name: 'Hugo', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Hugo is a pharmacist' }, source: 'followed him from the pharmacy to the park',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You take risks for a pharmacist.' } },
    { id: 'k2', g: 'kVariants', n: 'Against the reputation · arrogance', place: 'tavern', act: 'dice', move: 'bet',
      context: 'Victor runs the back-room game. Samir, a new face, has been winning all night. Victor had him looked up before letting him sit.',
      agenda: { P: 'show Samir whose table this is', Q: 'win, and leave before anyone asks questions' },
      intent: 'Victor wants Samir to know he was checked: this table belongs to Victor.',
      P: { name: 'Victor', leak: 'arrogance' }, Q: { name: 'Samir', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Samir is an accountant' }, source: 'had someone look him up',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You bet big. They don’t teach you that at the office.' } },
    { id: 'k3', g: 'kVariants', n: 'Against the reputation · a slip', place: 'car', act: 'driving', move: 'light',
      context: 'Ines and Malik met an hour ago at a party; he drives her home. Ines works at the hospital across from his pharmacy: she has watched him for months, and never said.',
      agenda: { P: 'get home; not admit she noticed him before', Q: 'impress her a little' },
      intent: 'Nothing: it slips out. And now he knows she had noticed him.',
      P: { name: 'Ines', leak: 'slip' }, Q: { name: 'Malik', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Malik is a pharmacist' }, source: 'sees him every day through the pharmacy window',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You run the lights. Not very pharmacist of you.' } },
    { id: 'k4', g: 'kVariants', n: 'Against the reputation · testing', place: 'park', act: 'chess', move: 'fast',
      context: 'Rosa’s son says his teacher, Mr. Paul, lost his temper in class. On Saturday, Rosa finds Paul at the chess tables.',
      agenda: { P: 'see if he is the man her son describes', Q: 'a game, nothing more' },
      intent: 'Rosa wants to see how Paul reacts when his job is named: patient, or not.',
      P: { name: 'Rosa', leak: 'test' }, Q: { name: 'Paul', role: 'teacher' }, X: { kind: 'identity', role: 'teacher', v: 'Paul is a teacher' }, source: 'saw him at the school gate',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You play fast. You sure you’re a teacher?' } },
    { id: 'k5', g: 'kVariants', n: 'Against the reputation · deep down wants it known', place: 'tavern', act: 'pool', move: 'tries',
      context: 'Lea sat across from Marc at the office for six years. She quit last month without saying goodbye. She knew he played pool here on Thursdays. Tonight she came.',
      agenda: { P: 'be seen by him, finally', Q: 'forget the office' },
      intent: 'Lea wants Marc to understand she has been looking at him for years.',
      P: { name: 'Lea', leak: 'need' }, Q: { name: 'Marc', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Marc is an accountant' }, source: 'worked across from him for six years',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You go for the impossible. You’re not like other accountants.' } },
    { id: 'k6', g: 'kVariants', n: 'Against the reputation · teasing', place: 'tavern', act: 'cards', move: 'allin',
      context: 'Maud and Eli work on the same floor; they have never spoken. Friday drinks; the cards come out.',
      agenda: { P: 'flirt: show she has noticed him', Q: 'not be the boring one' },
      intent: 'Maud wants Eli to know she has noticed him, and that she likes this side of him.',
      P: { name: 'Maud', leak: 'tease' }, Q: { name: 'Eli', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Eli is an accountant' }, source: 'sees him at his desk every day',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You go all in without looking? Who knew accountants had it in them.' } },
    // like the reputation (match) × 6
    { id: 'k7', g: 'kVariants', n: 'Like the reputation · sowing doubt', place: 'tavern', act: 'pool', move: 'aim',
      context: 'Yasmine’s father died on Hugo’s table last spring. She hasn’t told anyone she is in town.',
      agenda: { P: 'make him uneasy; see if he remembers her', Q: 'a drink, far from the hospital' },
      intent: 'Yasmine wants Hugo to feel the hospital followed him here.',
      P: { name: 'Yasmine', leak: 'doubt' }, Q: { name: 'Hugo', role: 'surgeon' }, X: { kind: 'identity', role: 'surgeon', v: 'Hugo is a surgeon' }, source: 'sat in the waiting room for nine hours while he operated',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You aim well. Like in the OR?' } },
    { id: 'k8', g: 'kVariants', n: 'Like the reputation · arrogance (your example)', place: 'tavern', act: 'dice', move: 'count',
      context: 'On Monday, Justin audits the bar’s books. On Saturday, Victor, the owner, invites him to dice.',
      agenda: { P: 'let Justin know he knows who is coming on Monday', Q: 'stay anonymous until Monday' },
      intent: 'Victor wants Justin to know he is expected.',
      P: { name: 'Victor', leak: 'arrogance' }, Q: { name: 'Justin', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Justin is an accountant' }, source: 'got the audit letter, with Justin’s name on it',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You count fast. Perks of being an accountant, I presume.' } },
    { id: 'k9', g: 'kVariants', n: 'Like the reputation · a slip', place: 'table', act: 'meal', move: 'cuts',
      context: 'Claire’s sister brings her new boyfriend, Marc, to Sunday lunch. Marc says he is a musician. Last week Claire saw him at her bank, behind the accountant’s desk.',
      agenda: { P: 'say nothing until she knows more', Q: 'make a good impression' },
      intent: 'Nothing: it slips out. And now Marc knows she knows.',
      P: { name: 'Claire', leak: 'slip' }, Q: { name: 'Marc', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Marc is an accountant (he says he is a musician)' }, source: 'saw him at her bank, behind the accountant’s desk',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You cut everything into equal pieces. Typical accountant.' } },
    { id: 'k10', g: 'kVariants', n: 'Like the reputation · testing', place: 'table', act: 'meal', move: 'serves',
      context: 'Paul’s father has a new partner, Ines. Paul thinks she met his father at the hospital, as his nurse, and is after the house.',
      agenda: { P: 'see if she lies about how they met', Q: 'be accepted by the son' },
      intent: 'Paul wants to see if she flinches when her job is named.',
      P: { name: 'Paul', leak: 'test' }, Q: { name: 'Ines', role: 'nurse' }, X: { kind: 'identity', role: 'nurse', v: 'Ines is a nurse (his father’s nurse)' }, source: 'found her name on his father’s hospital file',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You serve everyone before yourself. You can tell you’re a nurse.' } },
    { id: 'k11', g: 'kVariants', n: 'Like the reputation · deep down wants it known', place: 'roof', act: 'fight', move: 'guard',
      context: 'Sam and Vic grew up together; Vic joined the army without telling anyone. Ten years later, a sparring match on the gym roof.',
      agenda: { P: 'make Vic say why he left', Q: 'keep it a sparring match' },
      intent: 'Sam wants Vic to know he followed his life from afar.',
      P: { name: 'Sam', leak: 'need' }, Q: { name: 'Vic', role: 'soldier' }, X: { kind: 'identity', role: 'soldier', v: 'Vic is a soldier' }, source: 'read every letter Vic sent his mother',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You keep your guard up. I bet you’re good in the army.' } },
    { id: 'k12', g: 'kVariants', n: 'Like the reputation · teasing (your line)', place: 'station', act: 'repair', move: 'screws',
      context: 'The station’s relay is down. Claire, the pilot, and Eli, the new hand, fix it together. Eli says he is « just maintenance ». Claire read the crew files: he is an engineer, demoted.',
      agenda: { P: 'play; find out why he hides it', Q: 'do the job, stay invisible' },
      intent: 'Claire wants Eli to know she read his file, and that she finds him interesting.',
      P: { name: 'Claire', leak: 'tease' }, Q: { name: 'Eli', role: 'engineer' }, X: { kind: 'identity', role: 'engineer', v: 'Eli is an engineer (he says « just maintenance »)' }, source: 'read the crew files',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'Engineer hands do wonders, eh?' } },
    // the echo × 3
    { id: 'e1', g: 'kVariants', n: 'The echo · a habit', place: 'tavern', act: 'dice', line: 'quit', lines: { quit: { t: 'I don’t really come here anymore.', touches: ['time'] } },
      context: 'Samir tells everyone he quit gambling. Rosa, behind the bar, has seen him every Friday.',
      agenda: { P: 'see if he lies to her too', Q: 'keep his wife from hearing he still plays' },
      intent: 'Rosa wants Samir to know she has seen him. Every Friday.',
      P: { name: 'Rosa', leak: 'test' }, Q: { name: 'Samir' }, X: { kind: 'habit', v: 'Samir plays here every Friday', detail: { time: 'Fridays.' } }, source: 'saw him here, every Friday',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'Fridays.' } },
    { id: 'e2', g: 'kVariants', n: 'The echo · a link', place: 'park', act: 'chess', line: 'taught',
      context: 'Victor was the boyfriend of Nora’s sister, who died two years ago. Nora never met him. He comes to the park where the sister used to play.',
      agenda: { P: 'talk about her with someone who loved her too', Q: 'play, not think' },
      intent: 'Victor wants Nora to know he knew her sister. He can’t say it straight.',
      P: { name: 'Victor', leak: 'need' }, Q: { name: 'Nora' }, X: { kind: 'link', v: 'Nora learned chess with her sister, who died since', detail: { person: 'Your sister.' } }, source: 'was her sister’s boyfriend',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'Your sister.' } },
    // Justin, 07/12: « dans "L'écho · un passé" le contexte pourrait être que Claire fait le lien parce qu'elle a eu une conversation
    // avec la sœur de l'autre avant. "Votre sœur me l'a dit". Puis ça lance la convo sur la sœur et on apprend que Claire fréquentait
    // la sœur. » A chain written by hand: the source is given (the event says it), and it raises a question (R11).
    { id: 'e3', g: 'kVariants', n: 'The echo · a past, and the source given', place: 'car', act: 'ride', from: 'Justin, 07/12',
      context: 'Alex is back in town for the first time in years. Claire, a stranger, gives him a ride from the station. What he doesn’t know: she was seeing his sister for a year; the sister talked about him all the time.',
      agenda: { P: 'get close to Alex: through him, reach his sister again', Q: 'get home without talking' },
      intent: 'Claire wants Alex to ask how she knows, so she can talk about his sister.',
      P: { name: 'Claire', leak: 'need' }, Q: { name: 'Alex' }, X: { kind: 'past', v: 'Alex lived in Marseille, under another name', detail: { place: 'Marseille.' } },
      H: { kind: 'secret', v: 'Claire was seeing Alex’s sister, for a year', ask: 'You know my sister?', clear: 'We were seeing each other. For a year.', q: 'Who is Claire, to Alex’s sister?', touches: 'q' },
      source: 'talked with Alex’s sister, last spring', says: 'Your sister told me.', raises: ['h'], techs: ['knowsTooMuch'],
      chain: [
        { b: 'starts', s: { who: 'p', act: 'ride' } },
        { b: 'says', s: { who: 'q', to: 'p', line: 'town' } },
        { b: 'letsSlip', s: { who: 'p', to: 'q', info: 'x' } },
        { b: 'asksHow', s: { who: 'q', to: 'p', info: 'x' } },
        { b: 'answers', s: { who: 'p' } },
        { b: 'asks', s: { who: 'q', to: 'p', info: 'h' } },
        { b: 'silent', s: { who: 'p' } },
        { b: 'answers', s: { who: 'p' } },
      ],
      expect: { knowsTooMuch: true, lines: ['Marseille.', 'Your sister told me.', 'You know my sister?', 'We were seeing each other. For a year.'], rules: ['R6', 'R11'] } },

    // 🤐 Don't answer: 4 reasons to hide × the ways out
    { id: 'd1', g: 'dVariants', n: 'Shame · back to the meal', place: 'table', act: 'meal', together: true,
      context: 'Ines found the joint account empty this morning. She waited until dinner.',
      agenda: { P: 'win it back before she finds out', Q: 'the truth' },
      intent: 'Theo can’t say it. The audience knows what he lost, and sees the shame.',
      P: { name: 'Theo', mood: 'anxious', hide: 'shame', leak: 'doubt' }, Q: { name: 'Ines' },
      H: { v: 'Theo lost their savings betting', ask: 'Where did the money go?', q: 'Where did the money go?', next: 'Will Ines find out he gambled it?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    // the base of the « goes silent » variants (07/12): d1 with nothing to pick a variant (relaxed, no personality) → the old way (shame)
    { id: 'sil0', g: 'dVariants', n: 'Shame · the silence, as it is (base of its variants)', place: 'table', act: 'meal', together: true,
      context: 'Ines found the joint account empty this morning. She waited until dinner.',
      agenda: { P: 'win it back before she finds out', Q: 'the truth' },
      intent: 'Theo can’t say it. The audience knows what he lost. How his silence comes out says who he is, and what he feels.',
      P: { name: 'Theo', hide: 'shame', leak: 'doubt' }, Q: { name: 'Ines' },
      H: { v: 'Theo lost their savings betting', ask: 'Where did the money go?', q: 'Where did the money go?', next: 'Will Ines find out he gambled it?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'd2', g: 'dVariants', n: 'Protecting someone · starts, stops', place: 'park', act: 'chess', together: true,
      context: 'Nora’s brother hasn’t called in a week. Victor, his best friend, plays chess with her every Sunday.',
      agenda: { P: 'protect him: he promised', Q: 'find her brother' },
      intent: 'Victor wants to tell her, and can’t. We see it.',
      P: { name: 'Victor', hide: 'protect', leak: 'need' }, Q: { name: 'Nora' },
      H: { v: 'Victor knows Nora’s brother owes money to dangerous people', ask: 'Have you seen my brother?', q: 'What does Victor know about her brother?', next: 'Will Nora find out?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'd3', g: 'dVariants', n: 'Strategy · turns it around', place: 'tavern', act: 'cards', together: true,
      context: 'Malik has played at Rosa’s table for a month. Tonight, Rosa asks what he does for a living.',
      agenda: { P: 'keep his cover', Q: 'find out who the newcomer is' },
      intent: 'Malik wants Rosa to stop asking, and to feel he is not someone to push.',
      P: { name: 'Malik', hide: 'strategy', leak: 'arrogance' }, Q: { name: 'Rosa' },
      H: { v: 'Malik is a cop, undercover at this table', ask: 'What do you do, really?', q: 'Who is Malik?', next: 'Will Rosa find out he is a cop?' },
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'd4', g: 'dVariants', n: 'Fear · leaves', place: 'tavern', act: 'dice', together: true, exit: 'leaves',
      context: 'The barman was stabbed last Friday. Hugo, his brother, asks the regulars, one by one.',
      agenda: { P: 'not be the witness', Q: 'find a witness' },
      intent: 'Samir wants out. Leaving says more than any answer.',
      P: { name: 'Samir', hide: 'fear', leak: 'test' }, Q: { name: 'Hugo' },
      H: { v: 'Samir saw who stabbed the barman', ask: 'You were here last Friday, right?', q: 'What did Samir see?', next: 'Will Hugo find out?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'd5', g: 'dVariants', n: 'Shame · the scene cuts on the silence', place: 'roof', act: 'fight', together: true, exit: 'cut',
      context: 'Sparring on the roof. Sam’s brother died in a fire; Vic was his partner that night. Sam asks why Vic quit.',
      agenda: { P: 'keep punching', Q: 'hear it from him' },
      intent: 'The silence is the answer. The scene cuts on it.',
      P: { name: 'Vic', hide: 'shame', leak: 'slip' }, Q: { name: 'Sam' },
      H: { v: 'Vic left Sam’s brother behind, in the fire', ask: 'Why did you quit?', q: 'What happened in the fire?', next: 'Will Sam find out?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'd6', g: 'dVariants', n: 'Fear · wants to leave: the car is moving', place: 'car', act: 'driving', together: true, exit: 'leaves',
      context: 'Hugo drives Nora home. She checks the side mirror every ten seconds.',
      agenda: { P: 'get home, say nothing', Q: 'understand' },
      intent: 'Nora wants to escape the question. She can’t leave a moving car: the scene cuts on her silence.',
      P: { name: 'Nora', hide: 'fear', leak: 'doubt' }, Q: { name: 'Hugo' },
      H: { v: 'Nora is being followed, because of Hugo', ask: 'Who are you looking for?', q: 'Who is following Nora?', next: 'Will Hugo find out it’s because of him?' },
      techs: ['dontAnswer'], expect: { dontAnswer: true, breaks: 'canLeave' } },

    // 🌍 Elsewhere
    { id: 'w1', g: 'elsewhere', n: 'Sci-fi: the watch, on the bridge', place: 'station', act: 'watch', move: 'steer', tests: 'a job of the world (pilot), an activity with no game (the watch); like the reputation; back to the watch',
      context: 'A cargo station at the edge of the system. Ivo arrived yesterday as « the new tech ». Ren runs the night watch and says he has never flown.',
      agenda: { P: 'make sure it’s him before calling it in', Q: 'stay invisible' },
      intent: 'Ivo tests Ren: will he flinch at « pilot »?',
      P: { name: 'Ivo', mood: 'cold', leak: 'test', hide: 'strategy' }, Q: { name: 'Ren', role: 'pilot' }, X: { kind: 'identity', role: 'pilot', v: 'Ren was a fighter pilot' },
      source: 'read his military file', trace: 'the file « Ren, ex-pilot », open on his console',
      H: { v: 'Ivo is here to take Ren back to the military court', ask: 'Who sent you?', q: 'Why is Ivo watching Ren?', next: 'Will Ren understand they came for him?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'You steer without looking at the controls. You can tell you’re a pilot.' } },
    { id: 'w2', g: 'elsewhere', n: 'Sci-fi: fixing the reactor (the echo)', place: 'station', act: 'repair', line: 'station', lines: { station: { t: 'I knew a station like this one, before.', touches: ['place'] } }, tests: 'the echo on a place the world invented; a slip (she realizes); shame',
      context: 'Eight hours into the reactor repair. Kas is a refugee. Oda signed the order that sealed Kepler-4, with people inside.',
      agenda: { P: 'do the job; never let him find out', Q: 'pass the time' },
      intent: 'Nothing: it slips out. « Kepler-4. »',
      P: { name: 'Oda', leak: 'slip', hide: 'shame' }, Q: { name: 'Kas' }, X: { kind: 'past', v: 'Kas lived on Kepler-4, before the quarantine', detail: { place: 'Kepler-4.' } },
      source: 'read the list of Kepler-4 survivors', H: { v: 'Oda signed the Kepler-4 quarantine order', q: 'What did Oda do on Kepler-4?', next: 'Will Kas find out who signed?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'Kepler-4.' } },
    { id: 'w3', g: 'elsewhere', n: 'Prison: the visiting room (he’s inside, she’s outside)', place: 'prison', act: 'visit', line: 'nobody', tests: 'the echo on a person (« Your daughter. »); protecting someone; starts, stops (deep down she wants to say it)',
      context: 'Duval is Tony’s new lawyer. First visit. Tony says he doesn’t care how the appeal goes.',
      agenda: { P: 'give Tony a reason to fight the appeal', Q: 'make the lawyer leave' },
      intent: 'Duval wants Tony to know someone is waiting for him outside.',
      P: { name: 'Duval', leak: 'need', hide: 'protect' }, Q: { name: 'Tony', captive: true, mood: 'cold' }, X: { kind: 'link', v: 'Tony has a daughter he hides from everyone', detail: { person: 'Your daughter.' } },
      source: 'met his daughter, last week', trace: 'a child’s photo, slipped into the file', H: { v: 'Duval saw Tony’s daughter: she needs him', q: 'What does Duval know about Tony’s daughter?', next: 'Will Tony find out his daughter is looking for him?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'Your daughter.' } },
    { id: 'w4', g: 'elsewhere', n: 'A fight, on the roof', place: 'roof', act: 'fight', move: 'charges', tests: 'a fighting move; arrogance; Q gets angry (the 🌡️ block); turns it around',
      context: 'Sam investigates the warehouse fire on his days off. Vic knows who lit it; tonight, he picked Sam as his opponent.',
      agenda: { P: 'show Sam he is watched: back off', Q: 'win the purse' },
      intent: 'Vic wants Sam to know he knows who he is: a warning.',
      P: { name: 'Vic', leak: 'arrogance', hide: 'strategy' }, Q: { name: 'Sam', role: 'firefighter' }, X: { kind: 'identity', role: 'firefighter', v: 'Sam is a firefighter' },
      source: 'saw him leave the firehouse', H: { v: 'Vic knows who set the warehouse on fire', ask: 'Who sent you?', q: 'What does Vic know about the fire?', next: 'Will Sam find out who lit it?' },
      feel: [{ who: 'q', emotion: 'angry', after: 'letsSlip' }], expect: { knowsTooMuch: true, dontAnswer: true, line: 'You charge in. Perks of being a firefighter, I presume.' } },
    { id: 'w5', g: 'elsewhere', n: 'In the car: he drives', place: 'car', act: 'driving', move: 'light', tests: 'driving (moves) ≠ riding (none); against the reputation; nobody leaves a moving car',
      context: 'Hugo gives Nora a ride after the neighborhood meeting. She has been getting threats since someone saw her talking to him.',
      agenda: { P: 'find out if he knows', Q: 'get home' },
      intent: 'Nora wants Hugo to feel watched, like she is.',
      P: { name: 'Nora', leak: 'doubt', hide: 'fear' }, Q: { name: 'Hugo', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Hugo is a pharmacist' },
      source: 'saw him behind his counter', H: { v: 'Nora got threats because of Hugo', ask: 'Why are you looking at the mirror?', q: 'What is Nora afraid of?', next: 'Will Hugo find out?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'You run the lights for a pharmacist.' } },

    // ⏱️ Moments
    { id: 'm1', g: 'moments', n: 'The climax: after the fight, the real question', place: 'roof', act: 'fight', together: true, tests: 'the question that matters (« Who paid you? »), Q angry: short silences; P exhausted, then sad (🌡️); starts, stops',
      context: 'End of the fight. Sam won. Out of breath, he finally asks the real question.',
      agenda: { P: 'protect Sam’s brother', Q: 'the name' },
      intent: 'Vic wants to protect Sam from the answer. We see what it costs him.',
      P: { name: 'Vic', mood: 'exhausted', leak: 'need', hide: 'protect' }, Q: { name: 'Sam', mood: 'angry' },
      H: { v: 'Vic covered for Sam’s brother', ask: 'Who paid you?', q: 'Who is Vic protecting?', next: 'Will Sam find out it was his brother?' }, public: ['h'],
      feel: [{ who: 'p', emotion: 'sad', after: 'asks' }], techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'm2', g: 'moments', n: 'A grief: the meal after', place: 'table', act: 'meal', together: true, tests: 'sad: long silences (×1.4); shame; back to the meal',
      context: 'The meal after the funeral. Their mother died alone; the nurse said « your daughter left at eight ».',
      agenda: { P: 'get through the meal', Q: 'know if their mother was alone' },
      intent: 'Paul wants an answer. The audience sees Lea’s shame.',
      P: { name: 'Lea', mood: 'sad', leak: 'doubt', hide: 'shame' }, Q: { name: 'Paul', mood: 'sad' },
      H: { v: 'Lea wasn’t at the hospital the last night', ask: 'Where were you, that night?', q: 'Where was Lea, the last night?', next: 'Will Paul find out she wasn’t there?' }, public: ['h'],
      techs: ['dontAnswer'], expect: { dontAnswer: true } },
    { id: 'm3', g: 'moments', n: 'After a fight: the dry question', place: 'table', act: 'meal', together: true, tests: 'the tone (🎭 dry) on the question; P anxious: « Uh… »; turns it around',
      context: 'After a fight about the rent. The phone rang twice during dinner; Malik didn’t pick up.',
      agenda: { P: 'keep her out of it', Q: 'know who keeps calling' },
      intent: 'Malik turns it around: he can’t let her in.',
      P: { name: 'Malik', mood: 'anxious', leak: 'arrogance', hide: 'fear' }, Q: { name: 'Ines', mood: 'angry' },
      H: { v: 'Malik owes money to dangerous people', ask: 'Who was that on the phone?', q: 'Who keeps calling Malik?', next: 'Will Ines find out about the debt?' },
      tone: { asks: 'dry' }, techs: ['dontAnswer'], expect: { dontAnswer: true } },

    // 🌡️ Emotions: the same scene, another mood for P
    ...['relaxed', 'anxious', 'angry', 'sad', 'elated'].map((h, k) => ({ id: `mood${k + 1}`, g: 'emotions', n: `The park · P ${h}`, place: 'park', act: 'chess', move: 'attack',
      tests: `the same chain; P ${h}: ${EMOTIONS[h].sil !== 1 ? `silences ×${EMOTIONS[h].sil}` : 'same silences'}, face ${EMOTIONS[h].face}${EMOTIONS[h].voice ? `, voice ${EMOTIONS[h].voice}` : ''}${h === 'anxious' ? ', « Uh… »' : ''}`,
      context: 'A year ago Lea ran over a man; she was cleared. Paul, his brother, found her. Today he sits at her chess table.',
      agenda: { P: 'make her feel it isn’t over', Q: 'her Sunday game' },
      intent: 'Paul wants Lea to feel watched. The mood changes how it’s played, not what it does.',
      P: { name: 'Paul', mood: h, leak: 'doubt', hide: 'shame' }, Q: { name: 'Lea', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Lea is a pharmacist' },
      source: 'followed her to her pharmacy', trace: 'his car, parked across from the pharmacy', H: { v: 'Paul is the brother of the man she ran over', ask: 'Do we know each other?', q: 'Who is Paul?', next: 'Will Lea understand who he is?' },
      expect: { knowsTooMuch: true, dontAnswer: true } })),

    // 👥 Several people
    { id: 'g1', g: 'groups', n: '3 people: dinner with Ines', place: 'table', act: 'meal', move: 'cuts', together: true, tests: 'R9: Ines hears « accountant »; it touches her (he told her he was a musician); like the reputation, testing',
      context: 'Ines brings her new boyfriend Marc to dinner at Claire’s. Claire recognizes him: her sister’s ex, who left her with his debts.',
      agenda: { P: 'warn Ines without a scene', Q: 'charm the friend', Z1: 'that her friend likes him' },
      intent: 'Claire wants Ines to hear the truth, through Marc’s job.',
      P: { name: 'Claire', leak: 'test', hide: 'protect' }, Q: { name: 'Marc', role: 'accountant' }, Z: [{ name: 'Ines' }],
      X: { kind: 'identity', role: 'accountant', v: 'Marc is an accountant (he told Ines he was a musician)', touches: 'z1' }, source: 'worked in the same building as him',
      H: { v: 'Claire is the sister of Marc’s ex', ask: 'Do we know each other?', q: 'Who is Claire, to Marc?', next: 'Will Marc recognize her?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'You cut everything into equal pieces. You can tell you’re an accountant.' } },
    { id: 'g2', g: 'groups', n: '2 against 2, at cards', place: 'tavern', act: 'cards', move: 'bluff', together: true, tests: 'two sides; arrogance; Maud, his partner, hears it (she thought he was a teacher)',
      context: 'Couples’ card night. Malik recognizes the lawyer who put his brother away. Victor doesn’t recognize him.',
      agenda: { P: 'make Victor sweat in front of his date', Q: 'win in front of Maud', Z1: 'a fun night', Z2: 'get to know Victor' },
      intent: 'Malik wants Maud to hear what Victor really is.',
      P: { name: 'Malik', leak: 'arrogance', hide: 'strategy', side: 'a' }, Z: [{ name: 'Rosa', side: 'a' }, { name: 'Maud', side: 'b' }], Q: { name: 'Victor', role: 'lawyer', side: 'b' },
      X: { kind: 'identity', role: 'lawyer', v: 'Victor is a lawyer (he told Maud he was a teacher)', touches: 'z2' }, source: 'saw him plead, a year ago',
      H: { v: 'Malik lost a trial against Victor', ask: 'Have we met?', q: 'What does Malik want from Victor?', next: 'Will Victor recognize him?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'You bluff well. Perks of being a lawyer, I presume.' } },
    { id: 'g3', g: 'groups', n: '3 people: in a low voice', place: 'tavern', act: 'pool', move: 'aim', together: true, tests: 'the 🎭 low tone: Eli, there, doesn’t hear (R9); like the reputation, sowing doubt',
      context: 'Hugo plays pool with his friend Eli, who doesn’t know Hugo was suspended. Yasmine, a reporter, joins them.',
      agenda: { P: 'make Hugo nervous without alerting Eli', Q: 'a normal evening', Z1: 'win the game' },
      intent: 'Yasmine wants only Hugo to hear it: low.',
      P: { name: 'Yasmine', leak: 'doubt', hide: 'strategy' }, Q: { name: 'Hugo', role: 'surgeon' }, Z: [{ name: 'Eli' }],
      X: { kind: 'identity', role: 'surgeon', v: 'Hugo is a surgeon (he told Eli he was in sales)', touches: 'z1' }, source: 'saw him at the hospital', H: { v: 'Yasmine is investigating Hugo' },
      tone: { letsSlip: 'low' }, techs: ['knowsTooMuch'], expect: { knowsTooMuch: true, line: 'You aim well. Like in the OR?' } },

    // 🔗 Merges
    { id: 'f1', g: 'merges', n: 'Knows too much → their question → Don’t answer', place: 'tavern', act: 'dice', move: 'bet', tests: 'the question of Don’t answer comes from Knows too much (« Did I tell you…? »): what they keep quiet is how they know',
      context: 'Ten years after the trial, Ray finds Justin, the accountant whose testimony sent his brother away.',
      agenda: { P: 'see if Justin remembers', Q: 'a quiet game' },
      intent: 'Ray wants Justin to ask how, and then can’t answer.',
      P: { name: 'Ray', leak: 'doubt', hide: 'shame' }, Q: { name: 'Justin', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Justin is an accountant' },
      source: 'was at the trial where Justin testified', H: { v: 'Ray was at his brother’s trial', q: 'Why does Ray know Justin?', next: 'Will Justin recognize him?' },
      expect: { knowsTooMuch: true, dontAnswer: true, line: 'You bet big for an accountant.' } },
    { id: 'f2', g: 'merges', n: 'Don’t answer → someone answers instead', place: 'tavern', act: 'pool', together: true, answersFor: 'z1', tests: 'Theo goes quiet; Jules answers for him (R10); Sam learns it',
      context: 'Theo still leaves home every morning in a suit. Sam, his roommate, asks how work is going. Jules, who knows, is with them.',
      agenda: { P: 'keep pretending', Q: 'small talk', Z1: 'stop the lie: it has gone on too long' },
      intent: 'Theo goes quiet; Jules says it for him.',
      P: { name: 'Theo', leak: 'need', hide: 'shame' }, Q: { name: 'Sam' }, Z: [{ name: 'Jules', leak: 'arrogance', knows: ['h'] }],
      H: { v: 'Theo lost his job two months ago', ask: 'How’s work?', clear: 'He lost his job. Two months ago.', q: 'What is Theo hiding?', next: 'Will Sam find out?' },
      techs: ['answersFor'], expect: { answersFor: true } },
    { id: 'f3', g: 'merges', n: 'The echo + Don’t answer + anger', place: 'table', act: 'meal', line: 'week', together: true, exit: 'cut', tests: 'three blocks of different natures: the echo, the silence, the emotion rising (🌡️); the scene cuts',
      context: 'Hugo cheats on his wife with Maud’s sister, every Thursday. His wife, Maud’s best friend, is in the kitchen.',
      agenda: { P: 'make Hugo stop, without her sister being named', Q: 'keep his Thursdays' },
      intent: 'Maud wants Hugo to know someone knows, and she protects who.',
      P: { name: 'Maud', leak: 'doubt', hide: 'protect' }, Q: { name: 'Hugo' }, X: { kind: 'link', v: 'Hugo sees someone, on Thursdays', detail: { time: 'Thursdays.' } },
      source: 'saw him go into her sister’s place', H: { v: 'Maud protects her sister, with whom Hugo cheats', q: 'Who is Maud protecting?', next: 'Will Hugo understand she knows?' },
      feel: [{ who: 'q', emotion: 'angry', after: 'letsSlip' }], expect: { knowsTooMuch: true, dontAnswer: true, line: 'Thursdays.' } },

    // 🪤 Traps
    { id: 't1', g: 'traps', n: 'Weak link: « You know when to stop », accountant', place: 'tavern', act: 'dice', move: 'stop', tests: 'your example: the move can read otherwise, and careful isn’t what people say first about accountants',
      context: 'The same tavern. Ray tries with what he just saw: Justin stops after a win.',
      agenda: { P: 'make Justin feel recognized', Q: 'a quiet game' },
      intent: 'Ray wants Justin to feel recognized. But the move doesn’t say « accountant ».',
      P: { name: 'Ray', leak: 'doubt' }, Q: { name: 'Justin', role: 'accountant' }, X: { kind: 'identity', role: 'accountant', v: 'Justin is an accountant' }, source: 'saw him at the office',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: false, breaks: 'bridge' } },
    { id: 't2', g: 'traps', n: 'Held: they can’t leave', place: 'prison', act: 'visit', together: true, exit: 'leaves', tests: '« leaves » is refused (held); the scene cuts on the silence: Don’t answer still holds',
      context: 'Lea visits her ex, Tony, in prison. The rumor says he talked.',
      agenda: { P: 'end the visit', Q: 'know if he snitched' },
      intent: 'Tony wants out of the question. He can’t leave: the scene cuts on his silence.',
      P: { name: 'Tony', captive: true, leak: 'arrogance', hide: 'shame' }, Q: { name: 'Lea' },
      H: { v: 'Tony gave his brother’s name to the cops', ask: 'Why are you here, really?', q: 'What did Tony do?', next: 'Will Lea find out?' },
      techs: ['dontAnswer'], expect: { dontAnswer: true, breaks: 'canLeave' } },
    { id: 't3', g: 'traps', n: 'Someone answers, but doesn’t know', place: 'tavern', act: 'pool', together: true, answersFor: 'z1', tests: 'Jules knows nothing: he can’t answer for him (knowsAnswer)',
      context: 'The same evening, but Jules doesn’t know about the job.',
      agenda: { P: 'keep pretending', Q: 'small talk', Z1: 'look like he knows everything' },
      intent: 'Jules wants to sound in the know. He isn’t.',
      P: { name: 'Theo', leak: 'need', hide: 'shame' }, Q: { name: 'Sam' }, Z: [{ name: 'Jules', leak: 'arrogance' }],
      H: { v: 'Theo lost his job', ask: 'How’s work?', clear: 'He lost his job.' }, techs: ['answersFor'], expect: { answersFor: false, breaks: 'knowsAnswer' } },
    { id: 't4', g: 'traps', n: 'Passenger: no move', place: 'car', act: 'ride', tests: 'in a ride, Q does nothing that shows a trait: the job doesn’t come out through a reputation',
      context: 'Hugo is driven home by Nora. He sits; he does nothing.',
      agenda: { P: 'make him feel watched', Q: 'get home' },
      intent: 'Nora wants Hugo to feel watched. Nothing he does gives her the bridge.',
      P: { name: 'Nora', leak: 'doubt' }, Q: { name: 'Hugo', role: 'pharmacist' }, X: { kind: 'identity', role: 'pharmacist', v: 'Hugo is a pharmacist' }, source: 'saw him at the pharmacy',
      techs: ['knowsTooMuch'], expect: { knowsTooMuch: false } },
  ];

  // a situation → the seed (the world) and d (what the engine builds), or a hand-made scene (chain)
  function sit(o) {
    const Zs = (o.Z || []).map((z, k) => ({ ...z, id: `z${k + 1}` }));
    const mot = (p, withH) => [...(p.hide && withH ? [{ m: p.hide, on: 'h', because: p.because || 'they can’t say it' }] : []), ...(p.leak ? [{ m: p.leak, because: p.becauseLeak || 'it comes out' }] : [])];
    const per = (id, p, withH) => ({ id, name: p.name, mood: p.mood || 'relaxed', role: p.role, captive: p.captive, side: p.side, motives: mot(p, withH), ...(p.behaviors ? { behaviors: p.behaviors } : {}), ...(p.traits ? { traits: p.traits } : {}) });
    const X = o.X ? { id: 'x', about: 'q', ...o.X, that: `that ${o.X.v}` } : null;
    const H = o.H ? { id: 'h', about: 'p', kind: 'secret', touches: 'q', ...o.H, that: `that ${o.H.v}`, known: Zs.filter((z) => (z.knows || []).includes('h')).map((z) => z.id) } : null;
    if (H && (o.public || []).includes('h')) H.public = true;
    const seed = { people: [per('p', o.P, !!H), per('q', o.Q, false), ...Zs.map((z) => per(z.id, z, false))], infos: [X, H].filter(Boolean),
      events: o.noSource ? [] : [{ id: 'e', who: 'p', did: o.source || 'read their file', gives: X ? ['x'] : [], betrays: H && !o.raises ? ['h'] : [], raises: o.raises, says: o.says, trace: o.trace || null }],
      knowsThat: o.knowsThat || [], doubts: o.doubts || [], lines: o.lines || {} };
    const techs = o.techs || ['knowsTooMuch', 'dontAnswer'];
    const objectives = [...(X ? [{ k: 'open', loop: 'source', info: 'x' }] : []), ...(H && techs.includes('dontAnswer') ? [{ k: 'tease', info: 'h' }] : [])];
    const agenda = {}; for (const [k, v] of Object.entries(o.agenda || {})) agenda[k === 'P' ? 'p' : k === 'Q' ? 'q' : k.toLowerCase()] = v;
    // typed goals (C), so the beat-by-beat track can say where each one stands: Q wants to find out what is kept from them;
    // P, letting it show to unsettle (doubt, test, arrogance), wants to get under Q's skin. A situation can give its own.
    const goals = { ...(H && techs.some((t) => t !== 'knowsTooMuch') ? { q: { k: 'learn', info: 'h' } } : X ? { q: { k: 'source', info: 'x', from: 'p' } } : {}),
      ...(X && ['doubt', 'test', 'arrogance'].includes(o.P.leak) && !(H && techs.includes('dontAnswer')) ? { p: { k: 'unsettle', who: 'q' } } : {}), ...(o.goals || {}) };
    const d = { id: o.id, n: o.n, place: o.place, act: o.act, P: 'p', Q: 'q', Z: Zs.map((z) => z.id), together: o.together, X: X ? 'x' : null, H: H ? 'h' : null,
      move: o.move || 'auto', line: o.line, dodge: o.dodge || 'auto', exit: o.exit, tone: o.tone, feel: o.feel, answersFor: o.answersFor, moods: o.moods, techs, objectives, goals };
    return { seed, d, extra: { context: o.context, agenda }, agenda };
  }
  // play a situation and compare with what is expected
  function run(o) {
    const { seed, d, extra, agenda } = sit(o);
    const c = o.chain ? C.finish(seed, { id: o.id, n: o.n, place: o.place, here: ['p', 'q', ...(d.Z || [])], blocks: o.chain, objectives: d.objectives, goals: d.goals }, null, []) : C.build(seed, d);
    const T = (k) => { const t = c.r.techs.find((x) => x.tech === k); return t ? t.ok : false; };
    const got = { knowsTooMuch: T('knowsTooMuch'), dontAnswer: T('dontAnswer'), answersFor: T('answersFor') };
    const breaks = c.r.steps.filter((s) => !s.ok).flatMap((s) => s.fails.map((f) => f.c));
    const lines = c.r.steps.filter((s) => s.ok).flatMap((s) => s.beats.map((j) => j.t).filter(Boolean));
    const rulesSeen = c.r.steps.flatMap((s) => s.effects.map((e) => e.r));
    const a = o.expect || {}, gaps = [];
    for (const k of ['knowsTooMuch', 'dontAnswer', 'answersFor']) if (a[k] != null && a[k] !== got[k]) gaps.push(`${C.TECHS[k].name}: expected ${a[k] ? '✓' : '✗'}, got ${got[k] ? '✓' : '✗'}`);
    if (a.breaks && !breaks.includes(a.breaks)) gaps.push(`a block should be refused by « ${a.breaks} »`);
    if (!a.breaks && breaks.length) gaps.push(`block refused: ${breaks.join(', ')}`);
    if (a.line && !lines.includes(a.line)) gaps.push(`the expected line is missing: « ${a.line} »`);
    for (const l of a.lines || []) if (!lines.includes(l)) gaps.push(`the expected line is missing: « ${l} »`);
    for (const r of a.rules || []) if (!rulesSeen.includes(r)) gaps.push(`the rule ${r} should fire`);
    return { id: o.id, g: o.g, n: o.n, tests: o.tests, context: o.context, agenda, intent: o.intent, from: o.from, expect: a, got, ok: !gaps.length, gaps, why: c.why, seed, d, extra, scene: c.scene, r: c.r, W: c.W, lines };
  }
  const all = () => SIT.map(run);

  // ---- B. Random cases: a scene where both work, then ONE trap (or none)
  const TRAPS = {
    none: { by: 'C', n: 'no trap: both must work' },
    noTrait: { by: 'J', n: 'the move shows no trait (« plays well », « is lucky »)', tech: 'knowsTooMuch' },
    noReputation: { by: 'C', n: 'nothing is said about this job on that trait', tech: 'knowsTooMuch' },
    weakLink: { by: 'J', n: 'a weak link (« You know when to stop », accountant)', tech: 'knowsTooMuch' },
    secret: { by: 'C', n: 'the info is a secret: it doesn’t come out through a detail', tech: 'knowsTooMuch' },
    ride: { by: 'C', n: 'a passenger in a car, no move: their job can’t come out through a reputation', tech: 'knowsTooMuch' },
    emptyEcho: { by: 'C', n: 'what Q says touches nothing P knows', tech: 'knowsTooMuch' },
    noSource: { by: 'C', n: 'nothing says how P knows', tech: 'knowsTooMuch' },
    alreadyKnown: { by: 'C', n: 'Q already knows that P knows (it happened before)', tech: 'knowsTooMuch' },
    noLeak: { by: 'J', n: 'P has no reason to let it show', tech: 'both' },
    noHide: { by: 'J', n: 'P has no reason to hide what the answer would betray', tech: 'dontAnswer' },
    alreadyDoubts: { by: 'C', n: 'Q already senses it’s being hidden (2nd time)', tech: 'dontAnswer' },
  };
  const NAMES = ['Alex', 'Nora', 'Malik', 'Ines', 'Paul', 'Lea', 'Samir', 'Claire', 'Hugo', 'Yasmine', 'Victor', 'Maud', 'Eli', 'Rosa'];
  const rnd = (seed) => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const PA_ID = [['park', 'chess'], ['tavern', 'dice'], ['tavern', 'pool'], ['tavern', 'cards'], ['table', 'meal'], ['roof', 'fight'], ['car', 'driving'], ['station', 'watch'], ['station', 'repair']];
  const PA_ECHO = [['park', 'chess'], ['tavern', 'dice'], ['car', 'ride'], ['tavern', 'pool'], ['table', 'meal'], ['prison', 'visit'], ['station', 'repair']];
  let COMBOS = null;
  function combos() {
    if (COMBOS) return COMBOS;
    const W0 = C.world({ infos: [{ id: 'x', about: 'q', kind: 'identity', role: 'pharmacist' }] }); COMBOS = [];
    for (const [l, a] of PA_ID) for (const r of Object.keys(ROLES)) for (const g of Object.keys(ACTS[a].moves)) {
      W0.info('x').role = r; const p = C.bridgeOf(W0, { info: 'x', act: a, move: g, noAlts: true });
      COMBOS.push({ l, a, r, g, ok: p.ok, weak: !!p.weak, noTrait: !ACTS[a].moves[g].trait });
    }
    return COMBOS;
  }
  function oneCase(R, k, trap) {
    const pick = (L) => L[Math.floor(R() * L.length)], names = [...NAMES].sort(() => R() - 0.5), Pn = names[0], Qn = names[1];
    const leak = pick(['slip', 'arrogance', 'doubt', 'test', 'need', 'tease']), hide = pick(['shame', 'protect', 'strategy', 'fear']);
    const kind = trap === 'secret' ? 'secret' : trap === 'emptyEcho' ? pick(['past', 'link']) : ['noTrait', 'noReputation', 'ride', 'weakLink'].includes(trap) ? 'identity' : pick(['identity', 'identity', 'past', 'link']);
    let place, act, role, move = null, line = null;
    if (kind === 'identity') {
      if (trap === 'ride') { place = 'car'; act = 'ride'; role = pick(Object.keys(ROLES)); }
      else {
        const CB = combos(), good = trap === 'noTrait' ? CB.filter((c) => c.noTrait) : trap === 'noReputation' ? CB.filter((c) => !c.ok && !c.noTrait && !c.weak) : trap === 'weakLink' ? CB.filter((c) => c.weak) : CB.filter((c) => c.ok);
        const c = pick(good); place = c.l; act = c.a; role = c.r; move = c.g;
      }
    } else { [place, act] = pick(PA_ECHO); role = pick(Object.keys(ROLES)); }
    const det = kind === 'past' ? { time: pick(['Ten years.', 'Since the winter.', 'Three summers.']) } : kind === 'link' ? { person: pick(['Your sister.', 'Your wife.', 'The kid.']), time: pick(['Thursdays.', 'Every night.']) } : null;
    if (kind === 'past' || kind === 'link') line = trap === 'emptyEcho' ? 'nice' : Object.keys(LINES).find((r) => LINES[r].touches.some((a) => det[a]));
    const X = { id: 'x', about: 'q', kind, role: kind === 'identity' ? role : undefined, detail: det || undefined,
      v: kind === 'identity' ? `${Qn} is ${ROLES[role].a}` : kind === 'past' ? `${Qn} lived here, before` : kind === 'link' ? `${Qn} sees someone in secret` : `${Qn} did something terrible` };
    X.that = `that ${X.v}`;
    const H = { id: 'h', about: 'p', kind: 'secret', ask: 'Do we know each other?', v: `${Pn} has a reason to watch ${Qn}`, that: `that ${Pn} has a reason to watch ${Qn}`, q: `Why is ${Pn} interested in ${Qn}?`, next: `Will ${Qn} understand?`, touches: 'q' };
    const motives = [...(trap === 'noHide' ? [] : [{ m: hide, on: 'h', because: pick(['they can’t say it', 'it would ruin them', 'they promised']) }]), ...(trap === 'noLeak' ? [] : [{ m: leak, because: pick(['it slips out', 'to see the reaction', 'they can’t stay quiet anymore']) }])];
    const seed = { people: [{ id: 'p', name: Pn, mood: pick(['relaxed', 'anxious', 'cold']), motives }, { id: 'q', name: Qn, mood: pick(['relaxed', 'anxious']), role: kind === 'identity' ? role : undefined, motives: [] }],
      infos: [X, H], events: trap === 'noSource' ? [] : [{ id: 'e', who: 'p', did: pick(['followed them one night', 'read their name in a file', 'saw them there, long ago']), gives: ['x'], betrays: ['h'], trace: pick(['a photo in a pocket', 'the file, on the desk', null]), public: R() < 0.3 }],
      knowsThat: trap === 'alreadyKnown' ? ['q|p|x'] : [], doubts: trap === 'alreadyDoubts' ? ['q|p|h'] : [] };
    const d = { id: `c${k + 1}`, place, act, P: 'p', Q: 'q', X: 'x', H: 'h', move: move || 'auto', line, techs: ['knowsTooMuch', 'dontAnswer'], objectives: [{ k: 'open', loop: 'source', info: 'x' }, { k: 'tease', info: 'h' }] };
    const c = C.build(seed, d);
    const kt = c.r.techs.find((t) => t.tech === 'knowsTooMuch'), da = c.r.techs.find((t) => t.tech === 'dontAnswer');
    return { id: d.id, g: 'random', trap, seed, d, ok: c.ok, got: { knowsTooMuch: !!(kt && kt.ok), dontAnswer: !!(da && da.ok) }, why: c.why, scene: c.scene, r: c.r,
      context: `Random case. ${Pn} knows something about ${Qn}, and hides ${H.v}.`, intent: trap === 'noLeak' ? `${Pn} has no reason to let it show.` : `${Pn}: ${MOTIVES[leak].deep}.`,
      varies: { place, act, role, kind, move, leak: trap === 'noLeak' ? null : leak, hide: trap === 'noHide' ? null : hide } };
  }
  function cases(n, seed) {
    const R = rnd(seed || 1), P = Object.keys(TRAPS), out = [];
    for (let k = 0; k < n; k++) out.push(oneCase(R, k, k % 2 === 0 ? 'none' : P[1 + Math.floor(R() * (P.length - 1))]));
    return out;
  }

  // « goes silent »: its variants (07/12, his GO). The same situation (sil0), ONE thing changed, and the silence it should give.
  // expect = the variant (null = none: the old way, by the reason to hide). All C; his verdict (08/12): all 8 good (SIL_HIS).
  const SIL_HIS = { when: '08/12', v: 'up', q: '« all ur silences examples are good »' };
  const P0 = { name: 'Theo', hide: 'shame', leak: 'doubt' };
  const SIL_EX = [
    { id: 'sv-anx', change: { P: { ...P0, mood: 'anxious' } }, what: 'Theo is anxious', expect: 'nervous', by: 'C',
      crit: 'A strong feeling picks the silence when nothing in his personality says how: anxious → nervous (« Uh… I— », looks away).' },
    { id: 'sv-angry', change: { P: { ...P0, mood: 'angry' } }, what: 'Theo is angry (she checked the account behind his back)', expect: 'threatening', by: 'C',
      crit: 'Angry → threatening: he holds her eyes and doesn’t blink. The shame is still there; it comes out as defiance.' },
    { id: 'sv-sad', change: { P: { ...P0, mood: 'sad' } }, what: 'Theo is sad', expect: 'hurt', by: 'C',
      crit: 'Sad → hurt: he wants to answer, can’t find the words, looks down.' },
    { id: 'sv-conf', change: { P: { ...P0, behaviors: [{ manner: 'confident' }] } }, what: 'Theo never explains himself (his personality)', expect: 'confident', by: 'C',
      crit: 'Personality comes first: someone who never explains himself holds the eyes, at ease, even ashamed.' },
    { id: 'sv-play', change: { P: { ...P0, behaviors: [{ manner: 'playful', when: { hides: 'shame' } }] } }, what: 'Theo is a charmer: he turns his shame into a game', expect: 'playful', by: 'C',
      crit: 'A behavior with a condition (« when he hides out of shame ») fires only when it holds: here, it does.' },
    { id: 'sv-sad-conf', change: { P: { ...P0, mood: 'sad', behaviors: [{ manner: 'confident' }] } }, what: 'Theo is sad, AND he never explains himself', expect: 'confident', by: 'C',
      crit: 'Personality before the feeling: he holds her eyes, at ease (confident), and the sadness shows UNDER it (neutral + sad: two emotions mixed, his reference on Faces & poses).' },
    { id: 'sv-love', change: { P: { ...P0, behaviors: [{ manner: 'confident' }, { manner: 'nervous', when: { with: 'q' } }] } }, what: 'Theo never explains himself, except with Ines (he loves her)', expect: 'nervous', by: 'C',
      crit: 'The narrowest wins: « with Ines » beats « always ». A confident man can have a nervous silence with the one he loves.' },
    { id: 'sv-cold', change: { P: { ...P0, mood: 'cold', behaviors: [{ manner: 'dismissive', when: { feels: 'cold' } }] } }, what: 'Theo is cold, and cold he owes nobody an answer', expect: 'dismissive', by: 'C',
      crit: 'A behavior can fire on a feeling: cold → dismissive (barely looks up). Without it, « cold » picks nothing: the old way (shame).' },
  ];
  const silRun = (x) => { const o = SIT.find((y) => y.id === 'sil0'); return run({ ...o, ...(x ? x.change : {}), id: x ? `sil0-${x.id}` : 'sil0', expect: {} }); };
  const silOf = (e) => { const st = e.r.steps.find((y) => y.b === 'silent'); const j = st && st.ok ? st.beats[st.beats.length - 1] : null; return j ? (j.var || null) : undefined; };

  // 08/12 · Traits and the Would gate (his ✓: a Value = what it protects / sacrifices · « refuse » · torn = nervous + a
  // hesitation, « maybe we should test it and see »). The same dinner: Theo went silent and dodged; Ines asks AGAIN (pressing:
  // her goal against his feelings). ONE thing changed: her trait, kind | direct. All C: he marks each one ✓ / ✗.
  const WOULD_EX = [
    { id: 'wd-kind', w: 78, what: 'Ines is kind 78% · direct 22%', expect: 'no', by: 'C',
      crit: 'Kind wins: pressing would hurt Theo for her own goal, so she doesn’t ask again. In the editor the block is refused, with why.' },
    { id: 'wd-direct', w: 20, what: 'Ines is kind 20% · direct 80%', expect: 'yes', by: 'C',
      crit: 'Direct wins: she asks again, plainly, the same words.' },
    { id: 'wd-torn', w: 50, what: 'Ines is kind 50% · direct 50% (torn)', expect: 'torn', by: 'C',
      crit: 'Torn: she asks, but first a 0.9 s hesitation (looks away), and the question comes out nervous. Is that enough to see she is torn?' },
  ];
  const wouldRun = (x) => { const o = SIT.find((y) => y.id === 'sil0'), base = silRun().scene.blocks;
    return run({ ...o, id: x.id, Q: { ...o.Q, traits: [{ a: 'kind', b: 'direct', w: x.w }] }, chain: [...base, { b: 'asks', s: { who: 'q', to: 'p', info: 'h' } }], expect: x.expect === 'no' ? { breaks: 'would' } : {} }); };
  const wouldOf = (e) => { const s = e.r.steps[e.r.steps.length - 1]; return !s.ok ? 'no' : s.beats.some((j) => j.torn) ? 'torn' : 'yes'; };
  // ---- ⚖️ The same moment, three people (08/12, his: « do more, give torn / kind / direct examples »)
  // One trait, kind ↔ direct (w = % kind). Each moment = a chain played by the core; only the trait changes between the columns.
  const TRAIT_COLS = [{ k: 'kind', w: 80 }, { k: 'torn', w: 50 }, { k: 'direct', w: 20 }];
  const tr = (w) => [{ a: 'kind', b: 'direct', w }];
  const TRAIT_EX = [
    { id: 'tx-press', who: 'q', sit: 'sil0', what: 'Theo dodged. Ines asks again.', block: 'asks',
      chain: (base) => [...base, { b: 'asks', s: { who: 'q', to: 'p', info: 'h' } }],
      expect: { kind: 'no', torn: 'torn', direct: 'yes' }, by: 'C' },
    { id: 'tx-dodge', who: 'p', sit: 'sil0', what: 'Ines asks where the money went. How Theo gets out of it.', block: 'dodges',
      chain: (base) => base, expect: { kind: 'yes', torn: 'yes', direct: 'yes' }, by: 'C',
      note: 'kind → back to the meal (keeps her from worrying) · torn → « It’s… / Forget it. » · direct → « What about you? » (turns it on her, it costs her feelings)' },
    { id: 'tx-drop', who: 'q', sit: 'sil0', what: 'Theo dodged. Ines sees he’s hiding something: does she let it go?', block: 'dropsIt',
      chain: (base) => [...base, { b: 'dropsIt', s: { who: 'q', to: 'p' } }], expect: { kind: 'yes', torn: 'torn', direct: 'no' }, by: 'C' },
    { id: 'tx-answer', who: 'z1', sit: 'f2', what: 'Theo goes quiet. Jules knows the answer: does he say it for him?', block: 'answersFor',
      chain: null, expect: { kind: 'no', torn: 'torn', direct: 'yes' }, by: 'C' },
    { id: 'tx-slip', who: 'p', sit: 'k1', what: 'Nora knows Justin’s job, and wants him to feel watched: does she let it show?', block: 'letsSlip',
      chain: null, expect: { kind: 'no', torn: 'torn', direct: 'yes' }, by: 'C' },
  ];
  const traitRun = (x, w) => { const o = SIT.find((y) => y.id === x.sit), who = x.who, set = (P) => ({ ...P, traits: tr(w) });
    const o2 = { ...o, id: `${x.id}-${w}`, ...(who === 'p' ? { P: set(o.P) } : who === 'q' ? { Q: set(o.Q) } : { Z: o.Z.map((z, k) => (k === 0 ? set(z) : z)) }), expect: {} };
    if (!x.chain) return run(o2);
    const base = run({ ...o2 }).scene.blocks; return run({ ...o2, chain: x.chain(base) }); };
  const traitOf = (e, x) => { const s = e.r.steps.filter((y) => y.b === x.block).pop(); return !s ? 'none' : !s.ok ? 'no' : s.beats.some((j) => j.torn) ? 'torn' : 'yes'; };

  // ---- 📈 A trait that shifts (08/12, his list: small events shift it a little, one big event a lot; « keep the list of events »)
  // Each: scenes played in a row on the same world; we read the trait before / after, and its history.
  const SHIFT_EX = [
    { id: 'sh-receive', kind: 'receive', who: 'p', what: 'Ines lets it go, three dinners in a row. Theo (direct 80%) receives kindness each time.', by: 'C' },
    { id: 'sh-cost', kind: 'cost', who: 'q', what: 'Ines (kind 72%) lets it go, and each time Theo turns it on her: kindness costs her, a little each time.', by: 'C' },
    { id: 'sh-major', kind: 'major', who: 'q', what: 'Ines (kind 78%) lets it go. Then Theo betrays her: one big event.', by: 'C' },
    { id: 'sh-witness', kind: 'witness', who: 'z1', what: 'Jules (kind 60%) watches Ines (direct) press Theo until he answers: being direct worked.', by: 'C' },
    { id: 'sh-disprove', kind: 'disprove', who: 'ines', what: 'Ines (kind 75%) believes « people are good, deep down » (85). Theo hits Marc, threatens her; the next night he hits Marc again (she came in after Marc’s shove): the conviction falls, her kindness with it (12/12).', by: 'C' },
  ];
  function shiftSeed(P, Q, Z) {
    const o = SIT.find((x) => x.id === 'sil0'), { seed } = sit({ ...o, P: { ...o.P, ...P }, Q: { ...o.Q, ...Q }, Z: Z || [] }), h = seed.infos.find((i) => i.id === 'h');
    seed.infos.push({ ...h, id: 'h2', v: 'Theo quit his job a month ago', ask: 'How was work today?', q: 'How was work today?', that: 'that Theo quit his job', public: true },
      { ...h, id: 'h3', v: 'Theo sold his father’s watch', ask: 'Where is your father’s watch?', q: 'Where is your father’s watch?', that: 'that Theo sold the watch', public: true });
    seed.people.find((p) => p.id === 'p').motives.push({ m: 'shame', on: 'h2' }, { m: 'shame', on: 'h3' });
    return seed;
  }
  const shTurn = (info) => [{ b: 'asks', s: { who: 'q', to: 'p', info } }, { b: 'silent', s: { who: 'p' } }, { b: 'dodges', s: { who: 'p', dodge: 'auto' } }];
  const shScene = (id, n, blocks, extra) => ({ id, n, place: 'table', here: ['p', 'q', ...((extra && extra.here) || [])], blocks: [{ b: 'starts', s: { who: 'q', act: 'meal' } }, ...blocks], objectives: [], goals: extra && extra.goals });
  const drop = { b: 'dropsIt', s: { who: 'q', to: 'p' } };
  function shiftRun(x) {
    if (x.notBuilt) return null;
    if (x.kind === 'disprove') return C.play({ people: [{ id: 'ines', name: 'Ines', traits: tr(75) }, { id: 'theo', name: 'Theo' }, { id: 'marc', name: 'Marc' }], infos: [], events: [], beliefs: [{ h: 'ines', c: { k: 'conviction', value: 'peopleAreGood' }, sure: 85 }] },
      [{ id: 'sc1', n: 'The bar', place: 'tavern', here: ['ines', 'theo', 'marc'], blocks: [{ b: 'acts', s: { who: 'theo', evact: 'hits', to: 'marc' } }, { b: 'acts', s: { who: 'theo', evact: 'threatens', to: 'ines' } }] },
        { id: 'sc2', n: 'The next night', place: 'tavern', here: ['theo', 'marc'], blocks: [{ b: 'acts', s: { who: 'marc', evact: 'pushes', to: 'theo' } }, { b: 'arrives', s: { who: 'ines' } }, { b: 'acts', s: { who: 'theo', evact: 'hits', to: 'marc' } }] }]);
    if (x.kind === 'receive' || x.kind === 'cost') return C.play(shiftSeed({ traits: tr(20) }, { traits: tr(72) }), [shScene('sc1', 'Dinner 1', [...shTurn('h'), drop]), shScene('sc2', 'Dinner 2', [...shTurn('h2'), drop]), shScene('sc3', 'Dinner 3', [...shTurn('h3'), drop])]);
    if (x.kind === 'major') return C.play(shiftSeed({ traits: tr(20) }, { traits: tr(78) }), [shScene('sc1', 'Dinner', [...shTurn('h'), drop]), shScene('sc2', 'The betrayal', [{ b: 'betrays', s: { who: 'p', to: 'q' } }]), shScene('sc3', 'The dinner after', [{ b: 'asks', s: { who: 'q', to: 'p', info: 'h' } }])]);
    if (x.kind === 'witness') return C.play(shiftSeed({ traits: tr(50) }, { traits: tr(20) }, [{ name: 'Jules', traits: tr(60) }]), [shScene('sc1', 'Dinner, Jules there', [...shTurn('h'), { b: 'asks', s: { who: 'q', to: 'p', info: 'h' } }, { b: 'answers', s: { who: 'p' } }], { here: ['z1'], goals: { q: { k: 'learn', info: 'h' } } })]);
  }
  // the trait of one person, scene by scene: [{ scene, w }] + its history (the events that moved it)
  const shiftTrack = (r, who) => ({ w: [r.scenes[0] ? (C.world ? null : null) : null, ...r.scenes.map((S) => ({ scene: S.id, n: S.n, w: ((S.S.traits || {})[who] || [])[0] ? S.S.traits[who][0].w : null }))].filter(Boolean),
    hist: (((r.final.traits || {})[who] || [])[0] || {}).history || [] });

  const api = { GROUPS, SIT, sit, run, all, TRAPS, cases, up, SIL_EX, SIL_HIS, silRun, silOf, WOULD_EX, wouldRun, wouldOf, TRAIT_COLS, TRAIT_EX, traitRun, traitOf, SHIFT_EX, shiftRun, shiftTrack };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BENCH = api;
})(typeof window !== 'undefined' ? window : globalThis);

// ---- 🔬 Revue des techniques · les données (05/12). Le format demandé par Justin (05/12) : « The "how" + lot of examples.
// Always at every steps. And the how must be clear (if x do y unless z then do a if b and c if d…) » · « "Must ask a question
// that triggers xyz", here's 10 examples from very different contexts / personalities / secrets each ».
// Chaque technique = des étapes. Chaque étape = ce qu'elle doit créer, le comment (des règles SI / SINON SI / SAUF SI…),
// et un exemple par contexte (les mêmes 10 contextes à chaque étape : on suit une scène d'un bout à l'autre).
// by : J = ses mots (cités) · C-lu = lu dans ses notes, cadré par moi · C = ma proposition, à commenter. Rien ici n'est validé.
//
// v1.1 (05/12, sa demande : « Dans la technique montre littéralement des minivids des outputs (avec over le perso son state
// "sans regarder" / "sourire ironique" ; avec les silences / timing ; avec le dialogue naturel) » · « ils doivent être outputted de
// manière humaine (silence / réflexion / switch mid sentence, "well...") et c'est la même pour tout ») :
//   JEU   = chaque scène JOUÉE, temps par temps (qui, la bulle, le silence et sa durée, comment c'est dit, le visage, le regard).
//           Les étapes ne gardent plus leurs propres répliques : elles montrent les temps de JEU qui portent leur numéro (s).
//   VOIES = les autres façons de faire passer du sous-texte (sa question : « le sous-texte devrait toujours passer par une question ? »),
//           toutes jouées dans la même situation, pour comparer.
//   NOMS, APPROCHE, REFS, GPT = ses autres questions du 05/12 (le nom, « la bonne approche reste un peu trop vague », sa référence
//           du monde avec son historique, la revue de ChatGPT).
// Un temps : { s: étape, w: 'P'|'Q', t: bulle | sil: silence en ms | n: narration | ins: gros plan, how: comment c'est fait (ce
// qu'on écrit sur le perso), face: un visage que le lecteur sait montrer (ATELIER-PROTOCOLE), pose, look: 'away' (il ne regarde
// pas l'autre), sub: ce que le public entend (montré seulement si on le demande), ms: durée forcée }
(function (root) {
  // les personnes des exemples : des visages pour lire, pas l'histoire du jeu. h = taille (assis, en buste)
  const G = {
    mari: { n: 'Le mari', img: 'julian/listen', poses: { cold: 'julian/cold', smirk: 'julian/smirk', talk: 'julian/talk' } },
    joueur: { n: 'J', img: 'kai/listen', poses: { talk: 'kai/explaining', think: 'kai/thinking', surprised: 'kai/surprised' } },
    ray: { n: 'Ray', img: 'h_ray/listen', h: 0.74 }, justin: { n: 'Justin', img: 'justin/listen', poses: { talk: 'justin/explaining', think: 'justin/thinking' } },
    melissa: { n: 'Melissa', img: 'melissa/listen', poses: { talk: 'melissa/explaining', think: 'melissa/thinking' } }, james: { n: 'James', img: 'james/listen', poses: { talk: 'james/explaining' } },
    lea: { n: 'Léa', img: 'cam/awkward', poses: { down: 'cam/worried', talk: 'cam/explaining' } }, sandra: { n: 'Sandra', img: 'diane/listen', poses: { talk: 'diane/explaining' } },
    nora: { n: 'Nora', img: 'ruby/listen', poses: { talk: 'ruby/explaining', think: 'ruby/thinking' } }, dube: { n: 'M. Dubé', img: 'dan/stand', poses: { scared: 'dan/scared' } },
    marc: { n: 'Marc', img: 'alex/smirk', poses: { think: 'alex/thinking' } }, lacroix: { n: 'M. Lacroix', img: 'suit/listen', poses: { talk: 'suit/adjust' } },
    theo: { n: 'Théo', img: 'leo/listen', poses: { talk: 'leo/explaining', think: 'leo/thinking' } }, sam: { n: 'Sam', img: 'brooke/thinking', poses: { talk: 'brooke/drunk_talk', smile: 'brooke/drunk_smile' } },
    claire: { n: 'Claire', img: 'isa_noir/listen', poses: { think: 'isa_noir/thinking', talk: 'isa_noir/explaining' } }, bernard: { n: 'Bernard', img: 'h_marcus/listen', h: 0.74 },
    dom: { n: 'Dom', img: 'justin_b/listen', poses: { talk: 'justin_b/explaining', think: 'justin_b/thinking' } }, kev: { n: 'Kev', img: 'pirate/bar_smile', h: 0.6, poses: { laugh: 'pirate/bar_laugh', talk: 'pirate/bar_talk' } },
    ines: { n: 'Inès', img: 'isa_nuit/listen', poses: { talk: 'isa_nuit/explaining' } }, nadia: { n: 'Nadia', img: 'isa_or/listen', poses: { talk: 'isa_or/explaining', think: 'isa_or/thinking' } },
  };

  // les 10 contextes : personnalité, lien, secret, lieu, activité, tous différents. P sait quelque chose sur Q ; Q ne sait pas que P sait.
  // bg = le décor de la minivid (../../bg/…), bgf = un filtre (la nuit, le deuil), bgp = le cadrage
  const CTX = [
    { id: 'sp', P: 'mari', Q: 'joueur', perso: 'nerveux', lien: 'étrangers', secret: 'trahison', sait: 'J couche avec sa femme', lieu: 'un parc, une table d’échecs', act: 'une partie d’échecs', by: 'J', from: 'Stranger’s Pawn (ton breakdown)', bg: 'terrasse.jpg', bgp: '30% 60%' },
    { id: 'ray', P: 'ray', Q: 'justin', perso: 'anxieux', lien: 'étrangers', secret: 'vengeance', sait: 'Justin a témoigné contre son frère, ici, il y a dix ans', lieu: 'la taverne', act: 'les dés', bg: 'taverne_bar.webp' },
    { id: 'mel', P: 'melissa', Q: 'james', perso: 'calme', lien: 'se connaissent', secret: 'mensonge', sait: 'James n’était pas où il dit, la nuit du 12 : elle l’a entendu rentrer', lieu: 'la taverne, au comptoir', act: 'boire', bg: 'taverne_bar.webp', bgp: '70% 50%' },
    { id: 'lea', P: 'lea', Q: 'sandra', perso: 'timide', lien: 'se sont vues', secret: 'l’argent', sait: 'Sandra, la nouvelle copine de son père, fouille dans ses papiers de banque', lieu: 'la cuisine de son père', act: 'couper des légumes', bg: 'salon.jpg', bgp: '0% 60%' },
    { id: 'nora', P: 'nora', Q: 'dube', perso: 'confiante', lien: 'étrangers', secret: 'deuil', sait: 'M. Dubé est le chauffard ivre qui a tué son fils ; il ne la connaît pas', lieu: 'une chambre d’hôpital', act: 'refaire un pansement', bg: '', bgc: 'linear-gradient(#cfd8de, #9fb0bb)' },
    { id: 'marc', P: 'marc', Q: 'lacroix', perso: 'arrogant', lien: 'se connaissent', secret: 'licenciement', sait: 'Lacroix le renvoie vendredi (il a lu le courriel)', lieu: 'le bureau, la machine à café', act: 'un café', bg: 'lobby_chairs.webp' },
    { id: 'theo', P: 'theo', Q: 'sam', perso: 'anxieux', lien: 'proches', secret: 'amour', sait: 'Théo est amoureux de Sam ; Sam ne le sait pas', lieu: 'la voiture de Sam, la nuit', act: 'Sam le raccompagne', bg: 'voiture_ville.webp' },
    { id: 'claire', P: 'claire', Q: 'bernard', perso: 'calme', lien: 'se connaissent', secret: 'détournement', sait: 'Bernard, l’associé de son mari, a vidé le compte de la société avant la mort de Paul', lieu: 'la réception après l’enterrement', act: 'un verre de vin', bg: 'salon.jpg', bgf: 'grayscale(.8) brightness(.45)', bgp: '80% 50%' },
    { id: 'dom', P: 'dom', Q: 'kev', perso: 'confiant', lien: 'se sont vus', secret: 'il est flic', sait: 'la livraison de Kev arrive jeudi ; Dom est flic, infiltré', lieu: 'un bar', act: 'le billard', bg: 'taverne_bar.webp', bgf: 'sepia(.5) hue-rotate(-20deg) brightness(.4)', bgp: '20% 50%' },
    { id: 'ines', P: 'ines', Q: 'nadia', perso: 'sèche', lien: 'proches (sœurs)', secret: 'un départ', sait: 'Nadia a accepté un poste à Montréal et part sans le dire à la famille', lieu: 'la cuisine des parents, un dimanche', act: 'la vaisselle', bg: 'salon.jpg', bgp: '35% 70%' },
  ];

  // ------------------------------------------------------------------ chaque scène JOUÉE, temps par temps (C, sauf sp : ton breakdown)
  // Le naturel (sa demande) : le silence, la réflexion, se reprendre au milieu, « euh… ». Pas partout pareil : selon la personne.
  // La réplique du sous-texte, elle, reste nette (3f : « no hesitation »).
  const JEU = {
    sp: [ // ton breakdown, temps par temps (ATELIER-TECHNIQUES.md)
      { s: 1, w: 'Q', t: 'So you live around here?', how: 'vite et sûr de lui · les yeux sur lui', face: 'neutre', pose: 'talk', by: 'J' },
      { s: 1, w: 'P', sil: 1400, how: 'un silence · les yeux sur J', face: 'inquiet', by: 'J' },
      { s: 1, w: 'P', t: 'Uh…', how: 'les yeux sur J', face: 'inquiet', by: 'J' },
      { s: 1, w: 'P', sil: 700, how: 'il regarde l’échiquier pour réfléchir', face: 'doute', look: 'away', by: 'J' },
      { s: 1, w: 'P', t: 'I move here about…', how: 'l’esprit ailleurs · il cherche', face: 'doute', look: 'away', by: 'J' },
      { s: 1, w: 'P', sil: 900, how: 'il cherche', face: 'doute', look: 'away', by: 'J' },
      { s: 1, w: 'P', t: 'I moved here about 25, 26 years ago.', how: 'un chiffre approximatif', face: 'doute', look: 'away', by: 'J' },
      { s: 1, w: 'Q', t: 'Wow, long time.', how: 'il joue un pion', face: 'neutre', pose: 'talk', by: 'J' },
      { s: 1, w: 'Q', t: 'How do you like it here?', face: 'neutre', pose: 'talk', by: 'J' },
      { s: 3, w: 'P', t: 'I grow tired of it sometimes.', how: 'sans hésiter · les yeux sur J', face: 'froid', pose: 'cold', sub: 'j’en ai assez de toi', by: 'J' },
      { s: 4, w: 'P', sil: 500, how: 'les yeux sur J', face: 'froid', pose: 'cold' },
      { s: 4, w: 'P', t: 'But my wife loves it here.', how: 'sourire ironique', face: 'menace (calme)', pose: 'smirk', sub: 'je sais, pour toi et ma femme (on le comprend plus tard)', by: 'J' },
      { s: 5, w: 'P', t: 'How about you?', how: 'il relance', face: 'neutre', pose: 'talk', by: 'J' },
      { s: 5, w: 'P', t: 'How long have you lived here?', face: 'neutre', pose: 'talk', by: 'J' },
      { s: 5, w: 'Q', t: 'Just about 6 years.', how: 'au sens littéral', face: 'neutre', pose: 'talk', by: 'J' },
    ],
    ray: [
      { s: 1, n: 'Justin secoue les dés.' },
      { s: 1, w: 'Q', t: 'Vous êtes pas d’ici, vous ?', how: 'léger, en lançant', face: 'amusé', pose: 'talk' },
      { s: 1, w: 'P', sil: 1200, how: 'les yeux sur les dés', face: 'inquiet', look: 'away' },
      { s: 1, w: 'P', t: 'Euh… non.', how: 'sans le regarder', face: 'inquiet', look: 'away' },
      { s: 1, w: 'P', t: 'Pas vraiment.', face: 'inquiet', look: 'away' },
      { s: 1, w: 'Q', t: 'Ça fait longtemps que vous êtes dans le coin ?', face: 'neutre', pose: 'talk' },
      { s: 3, w: 'P', t: 'Dix ans que je voulais revenir.', how: 'tout de suite · les yeux sur Justin', face: 'neutre', sub: 'je suis revenu pour toi' },
      { s: 4, w: 'P', sil: 700, how: 'il ne le lâche pas des yeux', face: 'neutre' },
      { s: 4, w: 'P', t: 'Mon frère adorait cet endroit.', how: 'le même visage', face: 'neutre', sub: 'mon frère, que ton témoignage a fait tomber, ici' },
      { s: 5, w: 'Q', t: 'Ah ouais ?', face: 'neutre', pose: 'talk' },
      { s: 5, w: 'Q', t: 'Il avait bon goût.', how: 'au sens littéral', face: 'sourire', pose: 'talk' },
      { s: 5, n: 'Il lance les dés.' },
    ],
    mel: [
      { s: 1, w: 'Q', t: 'Hé.', how: 'il s’accoude au comptoir', face: 'sourire' },
      { s: 1, w: 'Q', t: 'Tu dors bien, là-haut ?', how: 'en passant', face: 'sourire', pose: 'talk' },
      { s: 3, w: 'P', n: 'Elle pose son verre.' },
      { s: 3, w: 'P', t: 'Pas vraiment.', how: 'calme · les yeux sur James', face: 'neutre' },
      { s: 3, w: 'P', sil: 800, how: 'les yeux sur James', face: 'neutre' },
      { s: 3, w: 'P', t: 'On entend tout, d’en haut.', face: 'neutre', sub: 'je t’ai entendu rentrer, la nuit du 12' },
      { s: 4, w: 'P', n: 'Elle reprend son verre. Une gorgée.' },
      { s: 5, w: 'Q', t: 'Ha.', how: 'il le prend en riant', face: 'amusé' },
      { s: 5, w: 'Q', t: 'Je dirai à Gus de mettre un tapis.', face: 'amusé', pose: 'talk' },
    ],
    lea: [
      { s: 1, n: 'Léa coupe des légumes. Sandra s’appuie au comptoir.' },
      { s: 1, w: 'Q', t: 'Elle est belle, cette maison.', how: 'elle regarde autour', face: 'sourire', pose: 'talk' },
      { s: 1, w: 'P', sil: 900, how: 'elle coupe · sans la regarder', face: 'timide', look: 'away' },
      { s: 1, w: 'Q', t: 'Tu as grandi ici ?', face: 'sourire', pose: 'talk' },
      { s: 3, w: 'P', t: 'Oui.', how: 'yeux baissés · elle coupe', face: 'timide', pose: 'down', look: 'away' },
      { s: 3, w: 'P', sil: 1000, how: 'elle coupe', face: 'timide', pose: 'down', look: 'away' },
      { s: 3, w: 'P', t: 'Je connais chaque tiroir.', how: 'sans s’arrêter', face: 'timide', pose: 'down', look: 'away', sub: 'je t’ai vue fouiller' },
      { s: 4, n: 'Elle coupe une carotte.' },
      { s: 5, w: 'Q', t: 'Tu me feras visiter, alors.', how: 'légère', face: 'sourire', pose: 'talk', sub: '(elle veut visiter : fouiller encore)' },
    ],
    nora: [
      { s: 1, n: 'Nora défait le pansement.' },
      { s: 1, w: 'Q', t: 'Aïe—', how: 'il grimace', face: 'peur', pose: 'scared' },
      { s: 1, w: 'Q', t: 'Ça va… ça va cicatriser vite, vous pensez ?', how: 'il se reprend', face: 'inquiet' },
      { s: 3, n: 'Elle arrête le pansement.' },
      { s: 3, w: 'P', t: 'Vous, oui.', how: 'polie · les yeux sur lui', face: 'neutre', pose: 'talk', sub: 'toi, tu t’en sors. Pas mon fils.' },
      { s: 4, n: 'Elle reprend le pansement.' },
      { s: 4, w: 'P', t: 'Mon fils guérissait vite, lui aussi.', how: 'le même visage · les yeux sur la plaie', face: 'neutre', look: 'away', sub: 'mon fils, que vous avez tué' },
      { s: 5, w: 'Q', t: 'Ha…', how: 'il ne relève pas', face: 'amusé' },
      { s: 5, w: 'Q', t: 'C’est mon jour de chance, faut croire.', face: 'sourire' },
    ],
    marc: [
      { s: 1, w: 'Q', t: 'Alors, Marc…', how: 'il appuie sur la machine', face: 'sourire', pose: 'talk' },
      { s: 1, w: 'Q', t: 'Des projets pour le week-end ?', face: 'sourire' },
      { s: 3, w: 'P', n: 'Marc arrête de souffler sur son café.' },
      { s: 3, w: 'P', t: 'Je vais avoir du temps libre.', how: 'sans hésiter · les yeux sur Lacroix', face: 'amusé', sub: 'je sais que tu me vires vendredi' },
      { s: 4, w: 'P', sil: 500, how: 'sourire en coin', face: 'amusé' },
      { s: 4, w: 'P', t: 'Ça va me faire du bien.', face: 'sourire', sub: 'et ça ne me fait rien' },
      { s: 5, w: 'Q', t: 'Profitez-en.', how: 'il hoche la tête', face: 'sourire', sub: '(c’est lui qui le renvoie : ironique pour nous)' },
    ],
    theo: [
      { s: 1, n: 'La voiture de Sam, la nuit. La radio, bas.' },
      { s: 1, w: 'Q', t: 'On rentre direct ou…', how: 'les yeux sur la route', face: 'neutre', look: 'away' },
      { s: 1, w: 'Q', t: '… on fait un détour ?', how: 'il se reprend, un demi-sourire', face: 'sourire', pose: 'talk' },
      { s: 3, w: 'P', t: 'Fais le grand tour.', how: 'trop vite · il regarde la route, pas Sam', face: 'timide', look: 'away', sub: 'je veux rester avec toi' },
      { s: 4, n: 'La radio, bas.' },
      { s: 4, w: 'P', sil: 900, how: 'il regarde dehors', face: 'timide', look: 'away' },
      { s: 5, w: 'Q', sil: 800, how: 'Sam le regarde une seconde', face: 'doute' },
      { s: 5, w: 'Q', t: 'T’as pas de couvre-feu, toi ?', how: 'il sourit', face: 'amusé', pose: 'talk' },
    ],
    claire: [
      { s: 1, w: 'Q', t: 'C’était une belle cérémonie.', how: 'doucement', face: 'sérieux' },
      { s: 1, w: 'P', t: 'Merci.', face: 'neutre' },
      { s: 1, w: 'Q', sil: 600, how: 'il cherche quoi dire', face: 'sérieux' },
      { s: 1, w: 'Q', t: 'Et… tu vas garder la maison ?', face: 'sérieux' },
      { s: 3, n: 'Elle arrête son verre avant de boire.' },
      { s: 3, w: 'P', t: 'Je vais faire les comptes d’abord.', how: 'calme · les yeux sur Bernard', face: 'neutre', sub: 'je vais trouver ce que tu as pris' },
      { s: 4, w: 'P', sil: 500, how: 'un petit sourire', face: 'sourire' },
      { s: 4, w: 'P', t: 'Paul me laissait toujours les chiffres.', face: 'sourire', sub: 'je sais les lire, moi' },
      { s: 5, n: 'Bernard boit.' },
      { s: 5, w: 'Q', t: 'Il avait raison.', how: 'au sens littéral', face: 'neutre' },
    ],
    dom: [
      { s: 1, w: 'Q', t: 'T’es bon, au billard ?', how: 'il frotte la craie', face: 'amusé', pose: 'talk' },
      { s: 3, n: 'Dom pose la queue.' },
      { s: 3, w: 'P', t: 'Je suis patient.', how: 'tranquille · les yeux sur Kev', face: 'neutre', sub: 'je t’attends jeudi' },
      { s: 4, w: 'P', n: 'Il se penche. Il vise.' },
      { s: 4, w: 'P', t: 'Après, ça tombe tout seul.', how: 'sourire', face: 'sourire', look: 'away', sub: 'jeudi, tu tombes' },
      { s: 5, w: 'Q', t: 'Ha !', face: 'rire', pose: 'laugh' },
      { s: 5, w: 'Q', t: 'Moi, je tape fort et je prie.', face: 'rire', pose: 'laugh' },
    ],
    ines: [
      { s: 1, n: 'Elles essuient la vaisselle.' },
      { s: 1, w: 'Q', t: 'Tu viens encore…', how: 'elle range une assiette', face: 'neutre', look: 'away' },
      { s: 1, w: 'Q', sil: 500, how: 'elle range', face: 'neutre', look: 'away' },
      { s: 1, w: 'Q', t: '… tous les dimanches, toi ?', face: 'neutre', pose: 'talk' },
      { s: 3, w: 'P', t: 'Moi, oui.', how: 'elle continue d’essuyer · sans la regarder', face: 'froid', look: 'away', sub: 'toi, tu pars' },
      { s: 4, w: 'P', sil: 700, how: 'elle essuie', face: 'froid', look: 'away' },
      { s: 4, w: 'P', t: 'Maman compte les assiettes.', how: 'sans la regarder', face: 'froid', look: 'away', sub: 'maman va voir qu’il en manque une' },
      { s: 5, n: 'Nadia s’arrête, l’assiette à la main.' },
      { s: 5, w: 'Q', sil: 800, how: 'l’assiette à la main', face: 'doute' },
      { s: 5, w: 'Q', t: 'Elle a toujours fait ça.', how: 'elle reprend', face: 'neutre' },
    ],
  };

  const SOUSTEXTE = {
    id: 'soustexte', n: 'Sous-texte : la réponse parle de l’autre', by: 'C',
    from: 'Stranger’s Pawn (J) : « He says no hesitation, and looking at J: "I grow tired of it sometimes". Subtext/audience: Why that dark? Its like the subtext is about J. He’s tired of J. » · « "But my wife loves it" — Ironical smile, subtext again »',
    but: 'P répond à une question banale. Pour Q, c’est du small talk. Le public entend que P parle de Q.',
    retire: 'Retiré parce que vide (Justin, 05/12) : « darker than the question », « aimed at him », « with an edge ». Remplacé par les étapes 2 et 3 : un verbe précis, posé sur le sujet de la question.',
    etapes: [
      // ------------------------------------------------------------------ 1. LA QUESTION
      { id: 'q', n: 'La question', qui: 'Q',
        doit: 'Créer un sujet dont P peut parler à voix haute, que Q demande sans arrière-pensée, et qui touche à ce que P sait de Q.',
        doitJ: 'Ta direction (05/12) : « Faire une question qui permet x et y (grosse liste d’exemples adaptés à multiples situations). Idéalement prendre x de ref déjà existante de l’histoire (world?) + attach to it when/how/who its been used so the engine doesnt spam it »',
        regles: [
          { id: '1a', k: 'SI', c: 'ce que P sait passe par un lieu (là où ça s’est passé, là où Q vit)', d: 'Q demande sur ce lieu : ce que P en pense, depuis quand il y est.', by: 'J', note: 'Stranger’s Pawn : « How do you like it here? »', rej: 'Toi (05/12) : « Non, c’est pas comme ça que dois voir ça. » Le lieu n’est qu’une possibilité ; l’arbre 1a → 1d en fait un réflexe.' },
          { id: '1b', k: 'SINON SI', c: 'ça passe par un moment (vendredi, les dimanches, il y a dix ans)', d: 'Q demande sur ce moment : le week-end, les dimanches, depuis combien de temps.', rej: 'Le même arbre que 1a : à refaire avec lui.' },
          { id: '1c', k: 'SINON SI', c: 'ça passe par une chose qui est là (une plaie, une maison, un compte)', d: 'Q demande sur cette chose.', rej: 'Le même arbre que 1a.' },
          { id: '1d', k: 'SINON SI', c: 'l’activité qu’ils font ressemble à la situation (attendre, gagner, compter, faire durer)', d: 'Q demande sur l’activité : s’il est bon, s’il joue souvent, par où on passe.', rej: 'Le même arbre que 1a.' },
          { id: '1e', k: 'SI', c: 'plusieurs marchent', d: 'prendre celui où la réponse de l’étape 3 sera la plus banale.' },
          { id: '1f', k: 'TOUJOURS', c: '', d: 'la question vient de la situation (le lieu, l’activité, ce qu’ils sont l’un pour l’autre) : c’est ce que Q demanderait de toute façon.' },
          { id: '1g', k: 'SI', c: 'Q ne la pose pas tout seul', d: 'P la lui pose d’abord (« Vous êtes d’ici ? ») ; Q répond, puis la renvoie (« Et vous ? »).' },
          { id: '1h', k: 'SAUF SI', c: 'Q soupçonne déjà quelque chose', d: 'sa question n’est plus banale : ce n’est plus du sous-texte, c’est une confrontation (une autre technique).' },
        ],
        // x = ce que la question demande (pour Q) · y = ce qu'elle permet à P de dire sur Q (pour le public) · ref = la chose du monde, déjà connue du public
        ex: {
          sp: { r: '1a', why: '« here » = là où J vit, et là où il voit sa femme.', ref: '« ici » : la ville où J vit, et où il voit Sophia', x: 'un avis sur l’endroit', y: 'ce qu’il pense de J' },
          ray: { r: '1b', why: 'Dix ans : le procès. Q demande depuis quand il est dans le coin.', ref: '« le coin » : la ville du procès, il y a dix ans', x: 'depuis quand il est là', y: 'depuis quand il attend Justin' },
          mel: { r: '1a', why: 'Là-haut : sa chambre, d’où elle l’a entendu rentrer.', ref: '« là-haut » : sa chambre, au-dessus de l’entrée', x: 'si elle dort bien', y: 'ce qu’elle a entendu la nuit du 12' },
          lea: { r: '1a', why: 'La maison : là où Sandra fouille.', ref: '« la maison » : là où Sandra fouille', x: 'si elle a grandi ici', y: 'qu’elle connaît la maison, donc ce qui y bouge' },
          nora: { r: '1c', why: 'La plaie : la chose qui est là. Lui s’en sortira.', ref: '« la plaie » : sur lui, sous ses mains', x: 'si ça va guérir', y: 'lui guérit, son fils non' },
          marc: { r: '1b', why: 'Le week-end : juste après vendredi.', ref: '« le week-end » : juste après vendredi', x: 'ses projets', y: 'qu’il sait pour vendredi' },
          theo: { r: '1d', why: 'Le trajet : Théo veut que ça dure.', ref: '« le trajet » : la voiture, la nuit, eux deux', x: 'par où passer', y: 'qu’il veut que ça dure' },
          claire: { r: '1c', why: 'La maison, l’argent : ce que Bernard a pris.', ref: '« la maison » : ce qui reste après Paul', x: 'ce qu’elle va en faire', y: 'qu’elle va chercher l’argent' },
          dom: { r: '1d', why: 'Le billard : attendre que tout soit aligné, comme l’enquête.', ref: '« le billard » : attendre que tout s’aligne', x: 's’il est bon', y: 'qu’il attend son heure (jeudi)' },
          ines: { r: '1b', why: 'Les dimanches : Nadia ne sera plus là.', ref: '« les dimanches » : chez les parents, toute la famille', x: 'si elle vient encore', y: 'que Nadia, elle, ne viendra plus' },
        } },

      // ------------------------------------------------------------------ 2. CE QUE P RESSENT (jamais dit)
      { id: 'v', n: 'Ce que P ressent pour Q (dans sa tête, jamais dit)', qui: 'P', pense: true,
        doit: 'Donner un seul verbe simple, vrai maintenant, qui dit ce que P ressent envers Q. C’est lui que l’étape 3 pose sur le sujet de la question.',
        regles: [
          { id: '2a', k: 'TOUJOURS', c: '', d: 'prendre ce qu’il ressent, pas ce qu’il veut faire : « j’en ai assez de toi », pas « je viens te confronter ».', by: 'J', note: 'ton breakdown : « He’s tired of J »' },
          { id: '2b', k: 'TOUJOURS', c: '', d: 'un verbe qu’on dit aussi d’un lieu, d’une chose, d’un moment : en avoir assez, ne pas oublier, vouloir revenir, attendre, connaître par cœur, avoir du temps, faire durer, compter.' },
          { id: '2c', k: 'SI', c: 'P sait une chose que Q croit cachée', d: 'le verbe peut être un savoir : entendre, connaître, faire les comptes.' },
          { id: '2d', k: 'SAUF SI', c: 'le seul verbe vrai ne se dit d’aucune chose (« te tuer », « te faire tomber »)', d: 'prendre celui juste en dessous : attendre, ne pas oublier, être patient.' },
        ],
        ex: {
          sp: { r: '2a', feel: 'J’en ai assez de toi.', verbe: 'en avoir assez (grow tired of)' },
          ray: { r: '2b', feel: 'Je suis revenu pour toi.', verbe: 'vouloir revenir' },
          mel: { r: '2c', feel: 'Je sais où tu étais, le 12.', verbe: 'entendre' },
          lea: { r: '2c', feel: 'Je t’ai vue fouiller.', verbe: 'connaître (chaque tiroir)' },
          nora: { r: '2b', feel: 'Toi, tu t’en sors. Pas mon fils.', verbe: 's’en sortir, guérir' },
          marc: { r: '2c', feel: 'Je sais que tu me vires.', verbe: 'avoir du temps' },
          theo: { r: '2b', feel: 'Je veux rester avec toi.', verbe: 'faire durer' },
          claire: { r: '2c', feel: 'Je vais trouver ce que tu as pris.', verbe: 'faire les comptes' },
          dom: { r: '2d', feel: 'Je vais te faire tomber jeudi.', verbe: 'être patient (attendre)' },
          ines: { r: '2b', feel: 'Toi, tu pars.', verbe: 'venir encore (moi)' },
        } },

      // ------------------------------------------------------------------ 3. LA RÉPONSE
      { id: 'r', n: 'La réponse', qui: 'P',
        doit: 'Être une vraie réponse à la question, pour Q. Être vraie sur Q, pour le public.',
        regles: [
          { id: '3a', k: 'TOUJOURS', c: '', d: 'le verbe de l’étape 2, avec le sujet de la question comme objet (ici, la plaie, le week-end, le trajet), à la place de Q.', by: 'J', note: '« I grow tired of it » : it = ici = J' },
          { id: '3b', k: 'TOUJOURS', c: '', d: 'dans la forme qu’on donne vraiment à cette question : un avis si on demande un avis, une durée si on demande une durée, un choix si on demande un choix, oui ou non + quelques mots sinon.' },
          { id: '3c', k: 'TOUJOURS', c: '', d: 'avec les mots de la question, ou des mots de tous les jours. Aucun mot du secret (visages, témoin, chauffard, courriel…).' },
          { id: '3d', k: 'TOUJOURS', c: '', d: '2 à 6 mots par bulle, 1 ou 2 bulles.' },
          { id: '3e', k: 'SI', c: 'elle sonne comme un proverbe, une menace, une déclaration ou un poème', d: 'elle est ratée : reprendre l’étape 2 avec un verbe plus banal.' },
          { id: '3f', k: 'SI', c: 'P a hésité aux questions d’avant (le Retard)', d: 'ici, aucune hésitation : pas de plan muet avant la bulle, il est tourné vers Q. C’est le changement qui se remarque.', by: 'J', note: '« He says no hesitation, and looking at J »' },
          { id: '3g', k: 'SINON SI', c: 'P n’hésite jamais (confiant, arrogant, calme)', d: 'il arrête ce qu’il fait pour la dire (le pansement, le café), puis reprend.' },
          { id: '3h', k: 'SINON SI', c: 'ils sont proches', d: 'il la dit sans le regarder, en continuant ce qu’il fait.' },
        ],
        // le plat : la même réplique jouée pareil, mais plate (ce qu'on évite), et la règle qu'elle casse
        ex: {
          sp: { r: '3f', plat: { t: ['I’m tired of men like you.'], why: '3a : Q est l’objet (« men like you »), pas le lieu. Q l’entend.' } },
          ray: { r: '3f', plat: { t: ['D’une ville où on n’oublie pas les visages.'], why: '3b : ce n’est pas une réponse à « depuis quand » · 3c : « visages » · 3e : un poème.' } },
          mel: { r: '3g', plat: { t: ['Les murs ont des oreilles, James.'], why: '3e : un proverbe · son prénom en appel : une menace.' } },
          lea: { r: '3a', plat: { t: ['Je sais ce que vous cherchez.'], why: '3a : « vous » est l’objet · 3e : une accusation.' } },
          nora: { r: '3g', plat: { t: ['Certaines blessures ne guérissent jamais.'], why: '3e : un proverbe · 3b : ne répond pas à « vous pensez ? ».' } },
          marc: { r: '3g', plat: { t: ['Certains week-ends durent plus longtemps que d’autres.'], why: '3e : une devinette · 3d : trop long.' } },
          theo: { r: '3h', plat: { t: ['Avec toi, chaque trajet est trop court.'], why: '3a : « avec toi » · 3e : une déclaration.' } },
          claire: { r: '3g', plat: { t: ['Les chiffres finissent toujours par parler.'], why: '3e : un proverbe · 3c : « les chiffres parlent » sent le secret.' } },
          dom: { r: '3g', plat: { t: ['Toi, tu vas tomber.'], why: '3a : Q est l’objet · 3e : une menace.' } },
          ines: { r: '3h', plat: { t: ['Certains partent sans dire au revoir.'], why: '3e : un proverbe · 3a : « certains » = Nadia, trop près.' } },
        } },

      // ------------------------------------------------------------------ 4. LA DEUXIÈME LIGNE
      { id: 'd', n: 'La deuxième ligne (pas toujours)', qui: 'P',
        doit: 'Ajouter une couche que le public comprendra plus tard, sans que Q tique.',
        regles: [
          { id: '4a', k: 'SI', c: 'une personne absente lie P et Q (sa femme, son frère, son fils, son mari, leur mère)', d: 'la nommer, avec le sujet de la question, comme un fait banal.', by: 'J', note: '« But my wife loves it here. »' },
          { id: '4b', k: 'SINON SI', c: 'l’activité continue et ressemble à la suite', d: 'une ligne sur l’activité qui dit la suite (« Après, ça tombe tout seul. »).' },
          { id: '4c', k: 'SINON SI', c: 'P en jouit (il sait, l’autre ne sait pas qu’il sait)', d: 'une ligne qui prolonge le sens littéral (« Ça va me faire du bien. »).' },
          { id: '4d', k: 'SINON', c: '', d: 'pas de deuxième ligne : un temps, et l’autre parle.' },
          { id: '4e', k: 'SI', c: 'P en jouit', d: 'un sourire (l’ironie) ; sinon, le même visage qu’à l’étape 3.', by: 'J', note: '« Ironical smile »' },
          { id: '4f', k: 'SAUF SI', c: 'Q a déjà réagi au sens caché', d: 'rien.' },
        ],
        ex: {
          sp: { r: '4a' }, ray: { r: '4a', why: 'Le même visage : il ne jouit pas.' }, mel: { r: '4d' },
          lea: { r: '4d', why: 'Son père les lie, mais le nommer serait trop près : elle ne veut pas encore qu’il sache.' },
          nora: { r: '4a' }, marc: { r: '4c' }, theo: { r: '4d' }, claire: { r: '4a' }, dom: { r: '4b' }, ines: { r: '4a' },
        } },

      // ------------------------------------------------------------------ 5. CE QUE FAIT Q
      { id: 'a', n: 'Ce que fait Q', qui: 'Q',
        doit: 'Garder le sens caché dans le dos de Q : le public sait, Q non.',
        regles: [
          { id: '5a', k: 'TOUJOURS', c: '', d: 'Q répond au sens littéral : il relance, il approuve, il plaisante, il parle de lui.' },
          { id: '5b', k: 'SI', c: 'la réponse littérale de Q est elle-même ironique pour le public', d: 'la garder (« Profitez-en. », dit par celui qui le renvoie).' },
          { id: '5c', k: 'SI', c: 'on veut que Q commence à remarquer (pour une scène plus tard)', d: 'il s’arrête un temps (un plan sur lui, sans bulle), puis répond quand même au sens littéral.' },
          { id: '5d', k: 'JAMAIS', c: '', d: 'Q ne répond au sens caché dans cette scène : la tension tomberait.', note: 'techniques.js › spSubtext.whenNot' },
        ],
        ex: {
          sp: { r: '5a', why: 'Dans le film, c’est le mari qui relance ; J répond au sens littéral.' }, ray: { r: '5b' }, mel: { r: '5a' }, lea: { r: '5b' }, nora: { r: '5b' },
          marc: { r: '5b' }, theo: { r: '5c' }, claire: { r: '5b' }, dom: { r: '5a' }, ines: { r: '5c' },
        } },
    ],
  };

  // ================================================================== SES QUESTIONS DU 05/12
  // « le sous-texte devrait toujours passer par une question ? Il y a différentes manières de passer du sous-texte (donne-moi
  // des exemples) » → non. Les voies, toutes jouées dans LA MÊME situation pour comparer : seul ce qui porte le sens change.
  const SITU = {
    P: 'mari', Q: 'joueur', bg: 'terrasse.jpg', bgp: '30% 60%', lieu: 'un parc, une partie d’échecs',
    sait: 'J voit Sophia, la femme du mari, les mardis. Le mari le sait. J ne sait pas qu’il sait.',
    note: 'La situation de Stranger’s Pawn, en français, avec un fait de plus (les mardis) pour que les voies qui en ont besoin aient leurs « 2 + 2 ». Toutes en C sauf ce qui est marqué.',
  };
  const VOIES = [
    { id: 'situation', n: 'La situation seule', by: 'C-lu',
      porte: 'Rien dans la réplique. Ce que le public sait charge n’importe quelle phrase banale.',
      src: 'Tes notes (Write Good Dialogue § 5) : « Le sous-texte est une SITUATION, pas une façon de parler » · le pneu crevé : « Chaque phrase anodine devient insoutenable — et pas une n’a été bien écrite. »',
      pub: 'doit déjà savoir', qTique: 'n’entend rien',
      rate: 'si le public ne sait pas encore : il ne reste que deux hommes qui parlent de la météo.',
      jeu: [
        { w: 'Q', t: 'Belle journée, hein ?', how: 'il place ses pièces', face: 'sourire', pose: 'talk' },
        { w: 'P', sil: 600, how: 'les yeux sur J', face: 'neutre' },
        { w: 'P', t: 'Très belle.', how: 'les yeux sur J', face: 'neutre', sub: '(rien dans les mots : c’est ce qu’on sait qui pèse)' },
        { w: 'Q', t: 'Les blancs ou les noirs ?', face: 'neutre', pose: 'talk' },
      ] },
    { id: 'reponse', n: 'La réponse (la nôtre)', by: 'J',
      porte: 'La réponse à une question banale de Q : le sujet de la question prend la place de Q, comme objet de ce que P ressent.',
      src: 'Ton breakdown de Stranger’s Pawn : « I grow tired of it sometimes » / « But my wife loves it ».',
      pub: 'peut l’apprendre plus tard (« why that dark? », puis on comprend)', qTique: 'n’entend rien',
      rate: 'si l’objet devient Q lui-même (« men like you ») : Q l’entend, c’est une menace.',
      jeu: [
        { w: 'Q', t: 'Ça vous plaît, ici ?', how: 'vite, détendu', face: 'neutre', pose: 'talk' },
        { w: 'P', t: 'J’en ai assez, parfois.', how: 'sans hésiter · les yeux sur J', face: 'froid', pose: 'cold', sub: 'j’en ai assez de toi' },
        { w: 'P', sil: 500, how: 'les yeux sur J', face: 'froid', pose: 'cold' },
        { w: 'P', t: 'Mais ma femme adore.', how: 'sourire ironique', face: 'menace (calme)', pose: 'smirk', sub: 'je sais, pour toi et ma femme' },
      ] },
    { id: 'question', n: 'La question qui sait', by: 'C-lu',
      porte: 'C’est P qui pose la question banale, et il connaît la réponse. Il la fait dire à Q ; la répétition est le seul signe.',
      src: 'Tes notes : Whiplash, « des questions bienveillantes sur sa famille… Rétrospectivement, la première scène était une collecte de munitions. »',
      pub: 'doit savoir pour les mardis (sinon c’est une question)', qTique: 'presque rien (un « pourquoi ? » au plus)',
      rate: 'si P en demande trop : un interrogatoire, Q se ferme.',
      jeu: [
        { w: 'P', t: 'Vous jouez tous les jours ?', how: 'en avançant un pion', face: 'neutre', look: 'away' },
        { w: 'Q', t: 'Presque.', face: 'neutre', pose: 'talk' },
        { w: 'Q', t: 'Sauf le mardi.', face: 'sourire', pose: 'talk' },
        { w: 'P', sil: 900, how: 'il lève les yeux sur J', face: 'neutre' },
        { w: 'P', t: 'Le mardi.', how: 'il répète, lentement', face: 'neutre', sub: 'le jour de ma femme' },
        { w: 'Q', t: 'J’ai… un truc, le mardi.', how: 'léger', face: 'amusé', pose: 'talk' },
        { w: 'P', t: 'Bien sûr.', face: 'sourire', pose: 'smirk' },
      ] },
    { id: 'pretexte', n: 'Le prétexte', by: 'C-lu',
      porte: 'Ce qu’ils font est la raison d’être là. Le vrai sujet n’est jamais nommé ; on le voit à ce que P ne fait pas (il ne joue pas).',
      src: 'Tes notes : Crazy Stupid Love, le chauffe-eau (« Le prétexte est l’outil de sous-texte le plus simple qui existe ») · ton breakdown : « Is he really here for chess? »',
      pub: 'se pose la question (« il est vraiment là pour les échecs ? »)', qTique: 'peut tiquer s’il le remarque',
      rate: 'si P fait bien le prétexte (il joue vraiment) : il n’y a plus rien à voir.',
      jeu: [
        { w: 'P', t: 'Une partie ?', how: 'il s’assoit sans attendre la réponse', face: 'neutre' },
        { w: 'Q', t: 'Je vous ai jamais vu ici.', face: 'neutre', pose: 'talk' },
        { w: 'P', t: 'Je passe, parfois.', face: 'neutre', look: 'away' },
        { n: 'J joue. C’est au mari.' },
        { w: 'P', sil: 2200, how: 'il ne joue pas · les yeux sur J', face: 'froid', pose: 'cold', sub: 'je ne suis pas là pour jouer' },
        { w: 'Q', t: 'C’est à vous.', face: 'doute', pose: 'talk' },
      ] },
    { id: 'activite', n: 'L’activité qui dit la suite', by: 'C',
      porte: 'Une phrase sur le jeu, vraie pour le jeu. Le public l’entend sur eux.',
      src: 'Ma proposition (la même mécanique que 4b, Dom au billard : « Après, ça tombe tout seul. »).',
      pub: 'doit savoir (ou le relira après)', qTique: 'n’entend rien : on parle du jeu',
      rate: 'si la phrase n’a pas de sens pour le jeu (« on ne touche pas à la reine des autres ») : c’est une menace déguisée, Q l’entend.',
      jeu: [
        { w: 'P', t: 'Vous attaquez toujours par là ?', how: 'les yeux sur l’échiquier', face: 'neutre', look: 'away' },
        { w: 'Q', t: 'Ça marche, d’habitude.', face: 'sourire', pose: 'talk' },
        { n: 'Le mari joue.' },
        { w: 'P', t: 'Pas cette fois.', how: 'sans le regarder', face: 'froid', pose: 'cold', look: 'away', sub: 'ce que tu fais avec ma femme s’arrête' },
      ] },
    { id: 'autre', n: 'Un autre, à sa place', by: 'C',
      porte: 'P raconte l’histoire de quelqu’un d’autre. C’est la sienne.',
      src: 'Ma proposition.',
      pub: 'doit savoir', qTique: 'entend une anecdote',
      rate: 'si l’histoire est trop exacte (le même parc, une femme qui le trompe) : Q fait le lien.',
      jeu: [
        { w: 'P', t: 'Mon voisin jouait ici, avant.', how: 'en replaçant une pièce', face: 'neutre', look: 'away' },
        { w: 'Q', t: 'Il joue plus ?', face: 'neutre', pose: 'talk' },
        { w: 'P', sil: 700, how: 'les yeux sur J', face: 'neutre' },
        { w: 'P', t: 'Sa femme est partie.', face: 'neutre', sub: 'c’est moi' },
        { w: 'P', t: 'Il a perdu le goût.', face: 'froid', pose: 'cold' },
      ] },
    { id: 'objet', n: 'Un geste, un objet', by: 'C-lu',
      porte: 'Pas un mot. Un objet sous nos yeux (un gros plan) et le temps qu’il y met.',
      src: 'Tes notes, passe 3 : « vérifie que ce que t’as retiré a atterri quelque part. Sur un visage, un geste, un objet, un silence. » · la lumière du garage.',
      pub: 'doit savoir qu’il est marié à Sophia', qTique: 'n’entend rien : il attend son tour',
      rate: 'si l’objet n’a pas été montré avant ou ne dit rien tout seul (le public invente un fait).',
      jeu: [
        { w: 'Q', t: 'À vous.', face: 'neutre', pose: 'talk' },
        { ins: 'son alliance. Il la tourne.', sub: 'ma femme' },
        { w: 'P', sil: 1600, how: 'il tourne son alliance · les yeux sur J', face: 'froid', pose: 'cold' },
        { w: 'Q', t: '… À vous ?', face: 'doute', pose: 'talk' },
      ] },
    { id: 'silence', n: 'Ne pas répondre', by: 'C-lu',
      porte: 'Le trou dans la réponse. Une question simple, pas de réponse : le silence dit oui.',
      src: 'Tes notes, passe 3 : « … un silence ». Proche d’Esquive (à venir).',
      pub: 'doit savoir', qTique: 'peut tiquer : c’est étrange',
      rate: 'si ça arrive deux fois : Q comprend qu’on lui cache quelque chose (on passe à la confrontation).',
      jeu: [
        { w: 'Q', t: 'Et vous, vous êtes marié ?', how: 'léger', face: 'neutre', pose: 'talk' },
        { w: 'P', sil: 2000, how: 'les yeux sur J', face: 'froid', pose: 'cold', sub: 'oui. À la femme que tu vois.' },
        { w: 'P', t: 'Jouez.', face: 'froid', pose: 'cold' },
      ] },
    { id: 'ton', n: 'Les mots disent oui, le reste dit non', by: 'C',
      porte: 'Des mots gentils ; le visage et le rythme disent le contraire.',
      src: 'Ma proposition.',
      pub: 'n’a pas besoin de savoir pour sentir que ça ne va pas', qTique: 'peut tiquer',
      rate: 'si notre écran ne montre pas assez le visage : il ne reste qu’un compliment.',
      jeu: [
        { n: 'J prend la reine du mari.' },
        { w: 'P', sil: 1000, how: 'il regarde sa reine partir', face: 'froid', pose: 'cold', look: 'away' },
        { w: 'P', t: 'Bien joué.', how: 'lentement, froid · les yeux sur J', face: 'froid', pose: 'cold' },
        { w: 'P', sil: 700, how: 'les yeux sur J', face: 'froid', pose: 'cold' },
        { w: 'P', t: 'Vraiment.', face: 'menace (calme)', pose: 'smirk', sub: 'tu prends ce qui est à moi' },
      ] },
    { id: 'detail', n: 'Le détail qu’il ne devrait pas savoir', by: 'C-lu',
      porte: 'P dit une chose banale qu’il ne peut savoir que par elle. Le public fait 2 + 2.',
      src: 'Tes notes : la règle du 2 + 2 (« Ne donne jamais 4 »), le divorce (« vingt ans », « la garde »).',
      pub: 'doit savoir que J est pharmacien et que le mari ne pouvait pas le savoir', qTique: 'tique : c’est le pont vers la confrontation (5c)',
      rate: 'si c’est trop tôt : Q comprend tout, la tension tombe dans cette scène.',
      jeu: [
        { w: 'P', t: 'Vous jouez bien, pour un pharmacien.', how: 'en jouant', face: 'neutre', look: 'away' },
        { w: 'Q', sil: 1200, how: 'il s’arrête', face: 'doute', pose: 'think' },
        { w: 'Q', t: 'Je vous ai dit que j’étais pharmacien ?', face: 'soupçonneux' },
        { w: 'P', t: 'Vous en avez la tête.', how: 'sourire', face: 'sourire', pose: 'smirk', sub: 'elle me l’a dit' },
      ] },
  ];

  // le nom (sa question : « cette technique devrait vraiment s’appeler sous-texte ou quelque chose de plus spécifique ? (même
  // si le nom est laid, doit être un nom accurate, suggère) »)
  const NOMS = {
    lead: '« Sous-texte » est la famille : une surface, un dessous (tes notes). Les 10 voies au-dessus en sont toutes. La nôtre n’en est qu’une : elle a besoin d’un nom à elle.',
    opts: [
      { id: 'sujet', n: 'Le sujet à la place de l’autre', pourquoi: 'Dit le mécanisme : le sujet de la question prend la place de Q, comme objet de ce que P ressent.', bof: 'Long. Ne dit pas que c’est une réponse.' },
      { id: 'ca', n: 'Le « ça » qui veut dire « toi »', pourquoi: 'Vient de ta ligne : « I grow tired of it » (it = ici = J). On le retient.', bof: 'Moche. Ne marche que si on se souvient de l’exemple.' },
      { id: 'reponse', n: 'La réponse qui parle de l’autre', pourquoi: 'Le nom d’aujourd’hui. Dit où c’est (une réponse) et ce qui arrive.', bof: '« Parle de l’autre » reste un effet : ne dit pas comment.' },
      { id: 'verbe', n: 'Le sentiment déplacé', pourquoi: 'Dit l’étape clé (2 → 3) : le verbe de ce qu’il ressent pour Q, posé sur autre chose.', bof: 'On peut le lire comme un terme de psy.' },
      { id: 'adresse', n: 'La réponse à double adresse', pourquoi: 'Q reçoit le sens littéral, le public l’autre. Vient du théâtre (la double énonciation).', bof: 'Vrai de presque tout dialogue de théâtre : pas assez précis.' },
      { id: 'famille', n: 'Sous-texte › par la réponse', pourquoi: 'Garde la famille et range par ce qui porte le sens : › par la question, › par le prétexte, › par l’activité, › par un autre, › par un objet, › par le silence, › par le ton, › par un détail.', bof: 'Dit où, pas comment : le comment reste dans les étapes.' },
    ],
    moi: 'Ma lecture (pas le mot final) : « Le sujet à la place de l’autre » est le plus exact ; rangé dans la famille, ça donne « Sous-texte › par la réponse : le sujet à la place de l’autre ».',
  };

  // « la bonne approche reste un tout petit peu trop vague »
  const APPROCHE = {
    gpt: 'Trouver un sujet de conversation naturellement accessible qui permet à P d’exprimer indirectement quelque chose sur Q, sans que Q comprenne le deuxième sens.',
    flou: [
      '« naturellement accessible » : à quoi on le voit ? Rien ne dit d’où vient le sujet.',
      '« permet d’exprimer indirectement » : comment ? C’est l’effet, pas le moyen.',
      '« sans que Q comprenne » : pourquoi il ne comprendrait pas ? La raison n’est pas dite.',
    ],
    vars: [
      { id: 'geste', n: 'Le geste + 3 conditions',
        t: 'P dit ce qu’il ressent pour Q (un verbe), mais l’objet du verbe est le sujet dont ils parlent déjà, pas Q.',
        list: ['Le sujet est déjà là : Q l’a amené, ou il est sous leurs yeux. P ne l’amène pas (c’est ce qui fait « naturel »).', 'Le public relie ce sujet à Q par un fait montré avant : sa ville, son week-end, l’endroit où c’est arrivé (c’est ce qui fait entendre le deuxième sens ; tes notes : « le spectateur n’invente jamais un fait »).', 'Q ne sait pas que P sait (c’est pour ça qu’il n’entend rien). S’il soupçonne, c’est une confrontation.'] },
      { id: 'xy', n: 'En x et y (tes mots)',
        t: 'Une question qui permet x et y. x : une réponse normale à la question (pour Q). y : la même phrase, vraie sur Q (pour le public).',
        list: ['Le sujet de la question est une référence du monde que le public relie déjà à Q.', 'P choisit sa réponse pour y ; la question, elle, ne sert qu’à rendre x normal.'] },
      { id: 'test', n: 'Le test des deux lectures',
        t: 'Enlève le secret : la phrase est une réponse banale. Remets le secret : elle parle de Q.',
        list: ['Si la première lecture tombe, Q l’entend : c’est une menace ou une déclaration.', 'Si la deuxième tombe, ce n’est que du small talk.', 'S’il en reste plus de deux, c’est de l’ambiguïté, pas du sous-texte (tes notes, § 4).'] },
      { id: 'phrase', n: 'En une phrase',
        t: 'P répond à la question ; le public entend la même réponse à une autre question, celle qu’il se pose sur P et Q.',
        list: [] },
    ],
  };

  // « Idéalement prendre x de ref déjà existante de l’histoire (world?) + attach to it when/how/who its been used so the engine doesnt spam it »
  const REFS = {
    lead: 'Ta proposition, rendue concrète sur Stranger’s Pawn (C). Le monde (blocs.js › MONDE) garde déjà chaque fait avec sa provenance ; on y ajouterait qui s’en est servi, quand, comment.',
    rows: [
      { ref: '« ici » (le parc, la ville)', sait: 'J y vit ; il y voit Sophia', used: 'ép. 1, scène 2 · Sous-texte (la réponse) · le mari → J · « I grow tired of it sometimes. »', next: 'plus de sous-texte sur « ici » ; il peut revenir une fois, au paiement' },
      { ref: '« ma femme »', sait: 'rien encore (le public l’apprend plus tard)', used: 'ép. 1, scène 2 · 2e ligne (4a) · le mari → J · « But my wife loves it here. »', next: 'gardée pour le paiement : la même ligne revient' },
      { ref: '« l’échiquier »', sait: 'c’est pour ça qu’ils sont là', used: 'ép. 1, scène 2 · Prétexte · le mari ne joue pas', next: 'encore libre pour l’activité (« Pas cette fois. »)' },
      { ref: '« le mardi »', sait: 'le jour de Sophia et J', used: 'jamais', next: 'libre (la question qui sait, le détail)' },
    ],
    regles: [
      { id: 'r1', k: 'SI', c: 'une référence a déjà porté un sous-texte de P vers Q', d: 'en prendre une autre.' },
      { id: 'r2', k: 'SAUF SI', c: 'c’est le paiement', d: 'la même revient exprès, mot pour mot.' },
      { id: 'r3', k: 'SI', c: 'deux personnes différentes ont la même référence dans le même épisode', d: 'une seule s’en sert pour du sous-texte.' },
      { id: 'r4', k: 'TOUJOURS', c: '', d: 'l’historique est sur la référence (le monde), pas dans la technique : la technique dit seulement « une référence que le public relie à Q ».' },
    ],
  };

  // la revue de ChatGPT, collée par lui (05/12) : « suggestions de chatgpt (reste critique) »
  const GPT = [
    { id: 'lieu', ok: true, n: '« Le lieu n’est qu’une possibilité » (mauvaise approche / bonne approche)', d: 'Juste : mon 1a → 1d faisait un arbre qui choisit le lieu d’abord. Tu l’as gardé ; il reste à le rendre précis (au-dessus).' },
    { id: 'reservoirs', ok: true, n: 'Les réservoirs d’ancrage (monde, personnages, passé, situation, futur…)', d: 'Utile pour savoir où chercher. Mais il manque le filtre qui choisit : le public doit déjà relier la référence à Q (sinon il invente un fait).' },
    { id: 'familles', ok: true, n: 'Les familles de questions (opinion, durée, habitude…)', d: 'Utile : ce sont les formes de la question, et la réponse prend la même forme (3b). La colonne « potentiel dramatique » est vague (« jugement caché »).' },
    { id: 'separer', ok: true, n: 'Séparer la technique de l’orchestrateur', d: 'D’accord : l’historique d’usage vit sur la référence du monde, pas dans la technique. Il se contredit pourtant : son étape 4 (« vérifier l’historique ») est dans la technique.' },
    { id: 'etape2', ok: 'mid', n: 'L’étape 2 en quatre : ressent / sait / veut communiquer au public / veut provoquer chez Q', d: 'Ressent, sait, veut de Q : oui. « Ce que P veut communiquer au public » : non. P ne parle pas au public ; c’est l’auteur qui choisit ce qu’on entend. Le mettre dans la tête de P donne des personnages qui font des clins d’œil (les énigmes).' },
    { id: 'criteres', ok: false, n: 'Les 5 critères pour choisir (naturalité, double potentiel, pertinence, discrétion, originalité)', d: 'Ce sont des effets à juger après coup, pas des moyens : le même problème que mon audit. Un seul est concret : « Q aurait-il posé cette question sans le secret ? » (= 1f).' },
    { id: 'candidats', ok: false, n: '« Produire plusieurs candidats puis les évaluer »', d: 'C’est demander à l’IA de juger. Le moteur sait déjà, par le monde, ce que le public relie à Q : il peut choisir sans noter.' },
    { id: 'exemples', ok: false, n: 'Ses exemples sur l’abandon', d: 'Deux sur quatre cassent nos règles : « Je ne fais plus cette erreur. » est une déclaration (3e), Q l’entend ; « Pour certains, oui. » est pointu, Q tique. « Avant, tous les jours. » marche.' },
    { id: 'q-conscient', ok: false, n: '« Il n’est pas nécessaire que Q soit systématiquement inconscient de tout »', d: 'Si Q entend, c’est une autre technique (la confrontation). « Q commence à remarquer » existe déjà (5c), en un temps, sans réponse au sens caché.' },
  ];

  const api = { version: 'v1.1 · 05/12', G, CTX, JEU, SITU, VOIES, NOMS, APPROCHE, REFS, GPT, TECHS: { soustexte: SOUSTEXTE }, AVENIR: ['Le retard', 'Le regard', 'L’inattention', 'Le prétexte', 'Esquive', 'Le paiement'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.REVUE = api;
})(typeof window !== 'undefined' ? window : globalThis);

// ---- 🔬 Revue des techniques · les données (05/12). Le format demandé par Justin (05/12) : « The "how" + lot of examples.
// Always at every steps. And the how must be clear (if x do y unless z then do a if b and c if d…) » · « "Must ask a question
// that triggers xyz", here's 10 examples from very different contexts / personalities / secrets each ».
// Chaque technique = des étapes. Chaque étape = ce qu'elle doit créer, le comment (des règles SI / SINON SI / SAUF SI…),
// et un exemple par contexte (les mêmes 10 contextes à chaque étape : on suit une scène d'un bout à l'autre).
// by : J = ses mots (cités) · C = ma proposition, à commenter. Rien ici n'est validé : c'est ce que la page de revue
// (revue-techniques.html) montre, pour qu'il commente étape par étape et copie ses notes dans le chat ----
(function (root) {
  // les personnes des exemples : des visages pour lire, pas l'histoire du jeu
  const G = {
    mari: { n: 'Le mari', img: 'h_marcus/listen' }, joueur: { n: 'J', img: 'kai/listen', poses: { talk: 'kai/explaining' } },
    ray: { n: 'Ray', img: 'h_ray/listen' }, justin: { n: 'Justin', img: 'justin/listen', poses: { talk: 'justin/explaining' } },
    melissa: { n: 'Melissa', img: 'melissa/listen', poses: { talk: 'melissa/explaining', think: 'melissa/thinking' } }, james: { n: 'James', img: 'james/listen', poses: { talk: 'james/explaining' } },
    lea: { n: 'Léa', img: 'cam/awkward', poses: { down: 'cam/worried' } }, sandra: { n: 'Sandra', img: 'diane/listen', poses: { talk: 'diane/explaining' } },
    nora: { n: 'Nora', img: 'ruby/listen', poses: { talk: 'ruby/explaining' } }, dube: { n: 'M. Dubé', img: 'dan/stand', poses: { scared: 'dan/scared' } },
    marc: { n: 'Marc', img: 'alex/smirk', poses: { think: 'alex/thinking' } }, lacroix: { n: 'M. Lacroix', img: 'suit/listen', poses: { talk: 'suit/adjust' } },
    theo: { n: 'Théo', img: 'leo/listen', poses: { talk: 'leo/explaining' } }, sam: { n: 'Sam', img: 'brooke/thinking', poses: { talk: 'brooke/drunk_talk' } },
    claire: { n: 'Claire', img: 'isa_noir/listen', poses: { think: 'isa_noir/thinking' } }, bernard: { n: 'Bernard', img: 'julian/cold', poses: { talk: 'julian/talk' } },
    dom: { n: 'Dom', img: 'justin_b/explaining' }, kev: { n: 'Kev', img: 'pirate/bar_smile', poses: { laugh: 'pirate/bar_laugh' } },
    ines: { n: 'Inès', img: 'isa_nuit/listen' }, nadia: { n: 'Nadia', img: 'isa_or/listen', poses: { talk: 'isa_or/explaining' } },
  };

  // les 10 contextes : personnalité, lien, secret, lieu, activité, tous différents. P sait quelque chose sur Q ; Q ne sait pas que P sait
  const CTX = [
    { id: 'sp', P: 'mari', Q: 'joueur', perso: 'nerveux', lien: 'étrangers', secret: 'trahison', sait: 'J couche avec sa femme', lieu: 'un parc, une table d’échecs', act: 'une partie d’échecs', by: 'J', from: 'Stranger’s Pawn (ton breakdown)' },
    { id: 'ray', P: 'ray', Q: 'justin', perso: 'anxieux', lien: 'étrangers', secret: 'vengeance', sait: 'Justin a témoigné contre son frère, ici, il y a dix ans', lieu: 'la taverne', act: 'les dés' },
    { id: 'mel', P: 'melissa', Q: 'james', perso: 'calme', lien: 'se connaissent', secret: 'mensonge', sait: 'James n’était pas où il dit, la nuit du 12 : elle l’a entendu rentrer', lieu: 'la taverne, au comptoir', act: 'boire' },
    { id: 'lea', P: 'lea', Q: 'sandra', perso: 'timide', lien: 'se sont vues', secret: 'l’argent', sait: 'Sandra, la nouvelle copine de son père, fouille dans ses papiers de banque', lieu: 'la cuisine de son père', act: 'couper des légumes' },
    { id: 'nora', P: 'nora', Q: 'dube', perso: 'confiante', lien: 'étrangers', secret: 'deuil', sait: 'M. Dubé est le chauffard ivre qui a tué son fils ; il ne la connaît pas', lieu: 'une chambre d’hôpital', act: 'refaire un pansement' },
    { id: 'marc', P: 'marc', Q: 'lacroix', perso: 'arrogant', lien: 'se connaissent', secret: 'licenciement', sait: 'Lacroix le renvoie vendredi (il a lu le courriel)', lieu: 'le bureau, la machine à café', act: 'un café' },
    { id: 'theo', P: 'theo', Q: 'sam', perso: 'anxieux', lien: 'proches', secret: 'amour', sait: 'Théo est amoureux de Sam ; Sam ne le sait pas', lieu: 'la voiture de Sam, la nuit', act: 'Sam le raccompagne' },
    { id: 'claire', P: 'claire', Q: 'bernard', perso: 'calme', lien: 'se connaissent', secret: 'détournement', sait: 'Bernard, l’associé de son mari, a vidé le compte de la société avant la mort de Paul', lieu: 'la réception après l’enterrement', act: 'un verre de vin' },
    { id: 'dom', P: 'dom', Q: 'kev', perso: 'confiant', lien: 'se sont vus', secret: 'il est flic', sait: 'la livraison de Kev arrive jeudi ; Dom est flic, infiltré', lieu: 'un bar', act: 'le billard' },
    { id: 'ines', P: 'ines', Q: 'nadia', perso: 'sèche', lien: 'proches (sœurs)', secret: 'un départ', sait: 'Nadia a accepté un poste à Montréal et part sans le dire à la famille', lieu: 'la cuisine des parents, un dimanche', act: 'la vaisselle' },
  ];

  const SOUSTEXTE = {
    id: 'soustexte', n: 'Sous-texte : la réponse parle de l’autre', by: 'C',
    from: 'Stranger’s Pawn (J) : « He says no hesitation, and looking at J: "I grow tired of it sometimes". Subtext/audience: Why that dark? Its like the subtext is about J. He’s tired of J. » · « "But my wife loves it" — Ironical smile, subtext again »',
    but: 'P répond à une question banale. Pour Q, c’est du small talk. Le public entend que P parle de Q.',
    retire: 'Retiré parce que vide (Justin, 05/12) : « darker than the question », « aimed at him », « with an edge ». Remplacé par les étapes 2 et 3 : un verbe précis, posé sur le sujet de la question.',
    etapes: [
      // ------------------------------------------------------------------ 1. LA QUESTION
      { id: 'q', n: 'La question', qui: 'Q',
        doit: 'Créer un sujet dont P peut parler à voix haute, que Q demande sans arrière-pensée, et qui touche à ce que P sait de Q.',
        regles: [
          { id: '1a', k: 'SI', c: 'ce que P sait passe par un lieu (là où ça s’est passé, là où Q vit)', d: 'Q demande sur ce lieu : ce que P en pense, depuis quand il y est.', by: 'J', note: 'Stranger’s Pawn : « How do you like it here? »' },
          { id: '1b', k: 'SINON SI', c: 'ça passe par un moment (vendredi, les dimanches, il y a dix ans)', d: 'Q demande sur ce moment : le week-end, les dimanches, depuis combien de temps.' },
          { id: '1c', k: 'SINON SI', c: 'ça passe par une chose qui est là (une plaie, une maison, un compte)', d: 'Q demande sur cette chose.' },
          { id: '1d', k: 'SINON SI', c: 'l’activité qu’ils font ressemble à la situation (attendre, gagner, compter, faire durer)', d: 'Q demande sur l’activité : s’il est bon, s’il joue souvent, par où on passe.' },
          { id: '1e', k: 'SI', c: 'plusieurs marchent', d: 'prendre celui où la réponse de l’étape 3 sera la plus banale.' },
          { id: '1f', k: 'TOUJOURS', c: '', d: 'la question vient de la situation (le lieu, l’activité, ce qu’ils sont l’un pour l’autre) : c’est ce que Q demanderait de toute façon.' },
          { id: '1g', k: 'SI', c: 'Q ne la pose pas tout seul', d: 'P la lui pose d’abord (« Vous êtes d’ici ? ») ; Q répond, puis la renvoie (« Et vous ? »).' },
          { id: '1h', k: 'SAUF SI', c: 'Q soupçonne déjà quelque chose', d: 'sa question n’est plus banale : ce n’est plus du sous-texte, c’est une confrontation (une autre technique).' },
        ],
        ex: {
          sp: { r: '1a', why: '« here » = là où J vit, et là où il voit sa femme.', lines: [{ w: 'Q', t: 'So you live around here?' }, { w: 'P', t: 'Uh… I moved here about 25, 26 years ago.' }, { w: 'Q', t: 'Wow, long time.', pose: 'talk' }, { w: 'Q', t: 'How do you like it here?', pose: 'talk' }] },
          ray: { r: '1b', why: 'Dix ans : le procès. Q demande depuis quand il est dans le coin.', lines: [{ w: 'Q', t: 'Ça fait longtemps que vous êtes dans le coin ?', pose: 'talk' }] },
          mel: { r: '1a', why: 'Là-haut : sa chambre, d’où elle l’a entendu rentrer.', lines: [{ w: 'Q', t: 'Tu dors bien, là-haut ?', pose: 'talk' }] },
          lea: { r: '1a', why: 'La maison : là où Sandra fouille.', lines: [{ w: 'Q', t: 'Elle est belle, cette maison.', pose: 'talk' }, { w: 'Q', t: 'Tu as grandi ici ?', pose: 'talk' }] },
          nora: { r: '1c', why: 'La plaie : la chose qui est là. Lui s’en sortira.', lines: [{ n: 'Elle défait le pansement.' }, { w: 'Q', t: 'Ça va cicatriser vite, vous pensez ?' }] },
          marc: { r: '1b', why: 'Le week-end : juste après vendredi.', lines: [{ w: 'Q', t: 'Des projets pour le week-end ?', pose: 'talk' }] },
          theo: { r: '1d', why: 'Le trajet : Théo veut que ça dure.', lines: [{ w: 'Q', t: 'On rentre direct ou on fait un détour ?', pose: 'talk' }] },
          claire: { r: '1c', why: 'La maison, l’argent : ce que Bernard a pris.', lines: [{ w: 'Q', t: 'Tu vas garder la maison ?', pose: 'talk' }] },
          dom: { r: '1d', why: 'Le billard : attendre que tout soit aligné, comme l’enquête.', lines: [{ w: 'Q', t: 'T’es bon, au billard ?' }] },
          ines: { r: '1b', why: 'Les dimanches : Nadia ne sera plus là.', lines: [{ n: 'Elles essuient la vaisselle.' }, { w: 'Q', t: 'Tu viens encore tous les dimanches, toi ?', pose: 'talk' }] },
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
        ex: {
          sp: { r: '3f', lines: [{ w: 'P', t: 'I grow tired of it sometimes.' }], face: 'froid', plat: { lines: [{ w: 'P', t: 'I’m tired of men like you.' }], why: '3a : Q est l’objet (« men like you »), pas le lieu. Q l’entend.' } },
          ray: { r: '3f', lines: [{ w: 'P', t: 'Dix ans que je voulais revenir.' }], face: 'rien', plat: { lines: [{ w: 'P', t: 'D’une ville où on n’oublie pas les visages.' }], why: '3b : ce n’est pas une réponse à « depuis quand » · 3c : « visages » · 3e : un poème.' } },
          mel: { r: '3g', lines: [{ w: 'P', t: 'Pas vraiment.' }, { w: 'P', t: 'On entend tout, d’en haut.' }], face: 'calme', plat: { lines: [{ w: 'P', t: 'Les murs ont des oreilles, James.' }], why: '3e : un proverbe · son prénom en appel : une menace.' } },
          lea: { r: '3a', lines: [{ w: 'P', t: 'Oui.', pose: 'down' }, { w: 'P', t: 'Je connais chaque tiroir.', pose: 'down' }], face: 'yeux baissés', plat: { lines: [{ w: 'P', t: 'Je sais ce que vous cherchez.' }], why: '3a : « vous » est l’objet · 3e : une accusation.' } },
          nora: { r: '3g', lines: [{ n: 'Elle arrête le pansement.' }, { w: 'P', t: 'Vous, oui.', pose: 'talk' }], face: 'polie', plat: { lines: [{ w: 'P', t: 'Certaines blessures ne guérissent jamais.' }], why: '3e : un proverbe · 3b : ne répond pas à « vous pensez ? ».' } },
          marc: { r: '3g', lines: [{ w: 'P', t: 'Je vais avoir du temps libre.' }], face: 'sourire en coin', plat: { lines: [{ w: 'P', t: 'Certains week-ends durent plus longtemps que d’autres.' }], why: '3e : une devinette · 3d : trop long.' } },
          theo: { r: '3h', lines: [{ n: 'Il regarde la route.' }, { w: 'P', t: 'Fais le grand tour.' }], face: 'il ne le regarde pas', plat: { lines: [{ w: 'P', t: 'Avec toi, chaque trajet est trop court.' }], why: '3a : « avec toi » · 3e : une déclaration.' } },
          claire: { r: '3g', lines: [{ w: 'P', t: 'Je vais faire les comptes d’abord.' }], face: 'calme', plat: { lines: [{ w: 'P', t: 'Les chiffres finissent toujours par parler.' }], why: '3e : un proverbe · 3c : « les chiffres parlent » sent le secret.' } },
          dom: { r: '3g', lines: [{ n: 'Il pose la queue.' }, { w: 'P', t: 'Je suis patient.' }], face: 'tranquille', plat: { lines: [{ w: 'P', t: 'Toi, tu vas tomber.' }], why: '3a : Q est l’objet · 3e : une menace.' } },
          ines: { r: '3h', lines: [{ n: 'Elle continue d’essuyer.' }, { w: 'P', t: 'Moi, oui.' }], face: 'sans la regarder', plat: { lines: [{ w: 'P', t: 'Certains partent sans dire au revoir.' }], why: '3e : un proverbe · 3a : « certains » = Nadia, trop près.' } },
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
          sp: { r: '4a', lines: [{ w: 'P', t: 'But my wife loves it here.' }], face: 'sourire ironique (4e)' },
          ray: { r: '4a', lines: [{ w: 'P', t: 'Mon frère adorait cet endroit.' }], face: 'le même : il ne jouit pas' },
          mel: { r: '4d', lines: [{ n: 'Elle boit une gorgée.' }], face: '—' },
          lea: { r: '4d', lines: [{ n: 'Elle coupe une carotte.' }], face: '—', why: 'Son père les lie, mais le nommer serait trop près : elle ne veut pas encore qu’il sache.' },
          nora: { r: '4a', lines: [{ w: 'P', t: 'Mon fils guérissait vite, lui aussi.' }], face: 'polie, la même' },
          marc: { r: '4c', lines: [{ w: 'P', t: 'Ça va me faire du bien.' }], face: 'sourire (4e)' },
          theo: { r: '4d', lines: [{ n: 'La radio, bas.' }], face: '—' },
          claire: { r: '4a', lines: [{ w: 'P', t: 'Paul me laissait toujours les chiffres.' }], face: 'petit sourire (4e)' },
          dom: { r: '4b', lines: [{ w: 'P', t: 'Après, ça tombe tout seul.' }], face: 'sourire (4e)' },
          ines: { r: '4a', lines: [{ w: 'P', t: 'Maman compte les assiettes.' }], face: 'la même' },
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
          sp: { r: '5a', lines: [{ w: 'P', t: 'How about you? How long have you lived here?' }, { w: 'Q', t: 'Just about 6 years.', pose: 'talk' }], why: 'Dans le film, c’est le mari qui relance ; J répond au sens littéral.' },
          ray: { r: '5b', lines: [{ w: 'Q', t: 'Il avait bon goût.', pose: 'talk' }, { n: 'Il lance les dés.' }] },
          mel: { r: '5a', lines: [{ w: 'Q', t: 'Je dirai à Gus de mettre un tapis.', pose: 'talk' }] },
          lea: { r: '5b', lines: [{ w: 'Q', t: 'Tu me feras visiter, alors.', pose: 'talk' }] },
          nora: { r: '5b', lines: [{ w: 'Q', t: 'C’est mon jour de chance, faut croire.' }] },
          marc: { r: '5b', lines: [{ w: 'Q', t: 'Profitez-en.', pose: 'talk' }] },
          theo: { r: '5c', lines: [{ n: 'Sam le regarde une seconde.' }, { w: 'Q', t: 'T’as pas de couvre-feu, toi ?', pose: 'talk' }] },
          claire: { r: '5b', lines: [{ w: 'Q', t: 'Il avait raison.', pose: 'talk' }] },
          dom: { r: '5a', lines: [{ w: 'Q', t: 'Moi, je tape fort et je prie.', pose: 'laugh' }] },
          ines: { r: '5c', lines: [{ n: 'Nadia s’arrête, l’assiette à la main.' }, { w: 'Q', t: 'Elle a toujours fait ça.', pose: 'talk' }] },
        } },
    ],
  };

  const api = { version: 'v1 · 05/12', G, CTX, TECHS: { soustexte: SOUSTEXTE }, AVENIR: ['Le retard', 'Le regard', 'L’inattention', 'Le prétexte', 'Esquive', 'Le paiement'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.REVUE = api;
})(typeof window !== 'undefined' ? window : globalThis);

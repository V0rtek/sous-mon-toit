// ---- Un exemple pour le pilote (06/12), ÉCRIT PAR CLAUDE (Opus, dans le chat), PAS PAR LE SYSTÈME. Il a la forme exacte des deux
// réponses que Haiku doit rendre (r1 : l'histoire et le monde ; r2 : les 2 premières scènes en blocs). Il sert à deux choses :
// les tests (la conversion en blocs, jouée par le noyau) et le bouton « 📄 L'exemple » (voir tout le chemin sans clé).
(function (root) {
  const idee = 'Le soir des trente ans de son restaurant, la fille du chef revient. Le nouveau plongeur cache qui il était.';
  const r1 = {
    titre: 'Trente ans',
    logline: 'Le soir des trente ans du restaurant de Marc, sa fille Nadia revient et reconnaît le plongeur : l’avocat de l’homme qui a ruiné son père.',
    conflit: { a: 'On répare en silence : dire la faute, c’est la faire payer à ceux qu’on aime.', b: 'Une réparation qui se cache est une deuxième trahison.', qui_a: 'yanis', qui_b: 'nadia' },
    persos: [
      { id: 'marc', n: 'Marc', age: 61, apparence: 'Chef cuisinier, grand, ventre rond, barbe blanche courte, veste de cuisine blanche tachée, torchon sur l’épaule.', humeur: 'euphorique',
        veut: 'que la soirée des trente ans soit parfaite', cache: 'le restaurant ferme à la fin du mois',
        motifs: [{ m: 'proteger', sur: 'i_fermeture', parce: 'Nadia vient de revenir : il ne veut pas qu’elle revienne pour une fin' }] },
      { id: 'yanis', n: 'Yanis', age: 38, apparence: 'Mince, cheveux noirs tirés en arrière, mâchoire nette, tablier de plonge trempé sur une chemise blanche trop bien repassée.', humeur: 'anxieux',
        veut: 'rembourser Marc sans qu’il sache d’où vient l’argent', cache: 'il a défendu l’homme qui a ruiné Marc',
        motifs: [{ m: 'honte', sur: 'i_proces', parce: 'il a gagné ce procès, et Marc a tout perdu' }, { m: 'besoin', parce: 'au fond, il voudrait que Marc le sache et le pardonne' }] },
      { id: 'nadia', n: 'Nadia', age: 33, apparence: 'Cheveux bouclés courts, manteau gris de ville, sac en cuir, pas maquillée, le regard de quelqu’un qui compte les sorties.', humeur: 'froid',
        veut: 'savoir pourquoi cet homme est là avant d’en parler à son père', cache: 'elle sait qui est Yanis',
        motifs: [{ m: 'strategie', sur: 'i_proces', parce: 'si elle le dit trop tôt, Yanis part, et elle ne saura jamais ce qu’il veut' }, { m: 'tester', parce: 'elle veut voir s’il ment' }] },
    ],
    roles: {},
    traits: {},
    lieux: {
      cuisine: { n: 'La cuisine, après le coup de feu', activites: ['plonge'], sortir: true, decor: 'A small, warm restaurant kitchen at night after service: steel counters, steam, a dish pit, a staff locker, string lights for an anniversary.' },
      salle: { n: 'La salle vide, après le service', activites: ['cartes', 'repas'], sortir: true, decor: 'An empty bistro dining room at night, chairs up on most tables, one table lit with a candle and a deck of cards, a banner « 30 ans ».' },
    },
    activites: {
      plonge: { n: 'la plonge', installe: '{Q} remonte ses manches devant l’évier.', joue: '{Q} lave.', relance: 'Il reste les casseroles.',
        gestes: {
          trie: { dit: 'Vous rangez les couteaux par taille', tu: 'Tu ranges les couteaux par taille', voit: '{Q} range les couteaux du plus petit au plus grand.', trait: 'precision', signe: 1, net: 2 },
          vite: { dit: 'Vous allez vite', tu: 'Tu vas vite', voit: '{Q} enchaîne les assiettes sans lever la tête.', trait: 'patience', signe: -1, net: 1 },
        } },
    },
    infos: [
      { id: 'i_avocat', sur: 'yanis', sorte: 'identite', role: 'avocat', v: 'Yanis était avocat', que: 'que Yanis était avocat', montre: 'Dans le casier de Yanis, sous le tablier : une robe d’avocat, pliée.' },
      { id: 'i_proces', sur: 'yanis', sorte: 'secret', v: 'Yanis a défendu l’homme qui a ruiné Marc, il y a dix ans', que: 'que Yanis a défendu l’homme qui a ruiné Marc',
        q: 'Pourquoi un ancien avocat fait-il la plonge chez Marc ?', issue: 'Marc va-t-il apprendre qui est Yanis ?', touche: 'marc' },
      { id: 'i_fermeture', sur: 'marc', sorte: 'secret', v: 'le restaurant ferme à la fin du mois', que: 'que le restaurant ferme à la fin du mois', connu: ['yanis'],
        q: 'Que cache Marc, ce soir ?', issue: 'Nadia va-t-elle l’apprendre ?', touche: 'nadia' },
    ],
    evenements: [
      { id: 'e_article', qui: 'nadia', fait: 'a gardé l’article du procès, avec la photo de l’avocat de la défense', quand: 'il y a dix ans', donne: ['i_avocat'], revele: ['i_proces'],
        trace: 'La coupure de journal jaunie, dans le portefeuille de Nadia : « Le restaurateur débouté ». Sur la photo, Yanis, en robe.' },
    ],
    scenes: [
      { id: 'sc1', n: 'Trente ans', lieu: 'cuisine', qui: ['marc', 'yanis', 'nadia'], resume: 'Marc fête les trente ans du restaurant avec son plongeur. Nadia revient après dix ans ; le public voit la robe d’avocat dans le casier de Yanis.', garde: 'Qui est vraiment le plongeur ?' },
      { id: 'sc2', n: 'Une main', lieu: 'salle', qui: ['marc', 'yanis', 'nadia'], resume: 'Après le service, Marc sort les cartes. Yanis bluffe trop bien ; Nadia lui glisse qu’on voit qu’il est avocat. Il demande comment elle sait ; elle ne répond pas.', garde: 'Comment Nadia sait-elle ? Et que veut-elle de lui ?' },
      { id: 'sc3', n: 'Le portefeuille', lieu: 'salle', qui: ['nadia'], resume: 'Seule, Nadia relit la coupure de journal. Le public comprend : Yanis a fait perdre Marc.', garde: 'Va-t-elle le dire à son père ?' },
      { id: 'sc4', n: 'La lettre', lieu: 'cuisine', qui: ['yanis', 'marc'], resume: 'Yanis glisse une enveloppe d’argent dans la caisse. Marc trouve, à côté, la lettre de la banque : le restaurant ferme.', garde: 'Marc va-t-il accepter l’argent sans savoir d’où il vient ?' },
      { id: 'sc5', n: 'Ce qu’on doit', lieu: 'salle', qui: ['nadia', 'yanis'], resume: 'Nadia coince Yanis : elle sait tout. Il lui demande de se taire, le temps de sauver le restaurant.', garde: 'Le silence de Yanis est-il une réparation ou une lâcheté ?' },
      { id: 'sc6', n: 'Le toast', lieu: 'salle', qui: ['marc', 'nadia', 'yanis'], resume: 'Marc porte un toast à son plongeur, « le seul qui ne m’a jamais menti ». Nadia doit choisir : parler ou boire.', garde: 'Que va dire Nadia ?' },
    ],
  };
  const r2 = {
    scenes: [
      { id: 'sc1', n: 'Trente ans', lieu: 'cuisine', tu: false, la: ['marc', 'yanis'], humeurs: { marc: 'euphorique', yanis: 'anxieux' },
        objectifs: [{ k: 'montrer', info: 'i_avocat' }],
        blocs: [
          { b: 'commence', s: { qui: 'yanis', act: 'plonge' } },
          { b: 'dit', s: { qui: 'marc', a: 'yanis' }, t: 'Trente ans, ce soir.', touche: ['temps'], j: { how: 'en levant son verre', face: 'sourire' } },
          { b: 'dit', s: { qui: 'yanis', a: 'marc' }, t: 'Félicitations, chef.', touche: [], j: { how: 'sans lever la tête', face: 'neutre' } },
          { b: 'joue', s: { qui: 'yanis', geste: 'trie' } },
          { b: 'arrive', s: { qui: 'nadia' } },
          { b: 'dit', s: { qui: 'marc', a: 'nadia' }, t: 'Nadia ?', touche: [], j: { sil: 1400, how: 'il pose son verre', face: 'neutre' } },
          { b: 'dit', s: { qui: 'nadia', a: 'marc' }, t: 'Bon anniversaire, papa.', touche: [], j: { how: 'sans s’approcher', face: 'froid' } },
          { b: 'regarde', s: { qui: 'nadia', a: 'yanis' } },
          { b: 'voit', s: { qui: 'public', fait: 'i_avocat' } },
          { b: 'dit', s: { qui: 'marc', a: 'nadia' }, t: 'Yanis. Mon plongeur.', touche: [] },
          { b: 'dit', s: { qui: 'marc', a: 'nadia' }, t: 'Le meilleur que j’aie eu.', touche: [], j: { how: 'une main sur son épaule', face: 'sourire' } },
          { b: 'dit', s: { qui: 'yanis', a: 'nadia' }, t: 'Bonsoir.', touche: [], j: { sil: 900, how: 'les mains dans l’eau', face: 'gêné' } },
          { b: 'ressent', s: { qui: 'yanis', emotion: 'effrayé' } },
        ] },
      { id: 'sc2', n: 'Une main', lieu: 'salle', tu: false, la: ['marc', 'yanis', 'nadia'], humeurs: { nadia: 'froid', marc: 'euphorique' },
        objectifs: [{ k: 'ouvrir', boucle: 'source', info: 'i_avocat' }, { k: 'teaser', info: 'i_proces' }],
        blocs: [
          { b: 'commence', s: { qui: 'marc', act: 'cartes' } },
          { b: 'propose', s: { qui: 'yanis', a: 'marc' } },
          { b: 'accepte', s: { qui: 'marc' } },
          { b: 'propose', s: { qui: 'nadia', a: 'marc' } },
          { b: 'accepte', s: { qui: 'marc' } },
          { b: 'dit', s: { qui: 'marc', a: 'nadia' }, t: 'Comme avant.', touche: ['temps'], j: { how: 'en distribuant', face: 'sourire' } },
          { b: 'joue', s: { qui: 'yanis', geste: 'bluffe' } },
          { b: 'laisseVoir', s: { qui: 'nadia', a: 'yanis', info: 'i_avocat', ton: 'bas' } },
          { b: 'demandeComment', s: { qui: 'yanis', a: 'nadia', info: 'i_avocat', ton: 'bas' } },
          { b: 'setait', s: { qui: 'nadia' } },
          { b: 'esquive', s: { qui: 'nadia', maniere: 'retour' } },
          { b: 'regarde', s: { qui: 'yanis', a: 'nadia' } },
          { b: 'dit', s: { qui: 'marc', a: 'yanis' }, t: 'Alors ? Tu suis ?', touche: [], j: { how: 'sans rien voir', face: 'sourire' } },
        ] },
    ],
  };
  const api = { idee, r1, r2, by: 'Claude (Opus), dans le chat : pas le système' };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE_EXEMPLE = api;
})(typeof window !== 'undefined' ? window : globalThis);

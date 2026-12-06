// ---- 🧩 Les mondes et les scènes de l'éditeur (06/12). Tout est C (ma proposition) sauf Stranger's Pawn (le parc, J).
// Un monde = des personnes, des infos (de quelle sorte, sur qui, qui la sait), des événements (comment on sait). Une histoire =
// des scènes liées, jouées dans l'ordre sur ce monde : ce qu'une scène ouvre, la suivante le reçoit.
// Les blocs viennent de noyau.js. s = les trous ; t = la réplique écrite à la main ; j = le jeu écrit à la main.
(function (root) {
  // les visages (pour la minivid) : des images du dépôt, pas l'histoire du jeu
  const G = {
    mari: { img: 'julian/listen', poses: { cold: 'julian/cold', smirk: 'julian/smirk', talk: 'julian/talk' } },
    joueur: { img: 'kai/listen', poses: { talk: 'kai/explaining', think: 'kai/thinking', scared: 'kai/surprised' } },
    sophia: { img: 'melissa/listen', poses: { talk: 'melissa/explaining', think: 'melissa/thinking' } },
    ray: { img: 'h_ray/listen', h: 0.74 }, justin: { img: 'justin/listen', poses: { talk: 'justin/explaining', think: 'justin/thinking' } },
    theo: { img: 'leo/listen', poses: { talk: 'leo/explaining', think: 'leo/thinking' } }, sam: { img: 'brooke/thinking', poses: { talk: 'brooke/drunk_talk', smile: 'brooke/drunk_smile' } },
  };
  // pour une personne ajoutée à la main
  const VISAGES = ['alex/smirk', 'cam/awkward', 'diane/listen', 'ruby/listen', 'dan/stand', 'suit/listen', 'isa_noir/listen', 'justin_b/listen', 'isa_nuit/listen', 'isa_or/listen', 'james/listen', 'melissa/listen', 'leo/listen', 'kai/listen'];

  // Le parc (Stranger's Pawn). J voit Sophia, la femme du mari, les mardis. Le mari le sait. J ne sait pas qu'il sait.
  // Personne ne sait rien au départ : ce que le public sait vient des scènes.
  const PARC = {
    n: 'Le parc (Stranger’s Pawn)',
    persos: [
      { id: 'mari', n: 'Le mari', humeur: 'froid', motifs: [
        { m: 'strategie', sur: 'i_mari_sait', parce: 'il veut que ça s’arrête sans scène, et le prendre de court', by: 'C' },
        { m: 'doute', parce: 'il veut que J sente qu’on le sait, sans savoir quoi', by: 'C' } ] },
      { id: 'joueur', n: 'J', humeur: 'détendu', role: 'pharmacien', motifs: [{ m: 'honte', sur: 'i_mardis', parce: 'Sophia est mariée', by: 'C' }] },
      { id: 'sophia', n: 'Sophia', humeur: 'anxieux', motifs: [] },
    ],
    infos: [
      { id: 'i_pharma', sur: 'joueur', sorte: 'identite', role: 'pharmacien', v: 'J est pharmacien', que: 'que J est pharmacien', montre: 'Derrière le comptoir, J, en blouse blanche. Le badge : « pharmacien ».', by: 'C' },
      { id: 'i_mardis', sur: 'joueur', sorte: 'lien', v: 'J voit Sophia, la femme du mari, les mardis', que: 'que J voit Sophia les mardis', connu: ['sophia'], detail: { temps: 'Le mardi, c’est sacré.' },
        montre: 'Mardi, après la fermeture. Sophia entre. J baisse le store derrière elle.', q: 'Qui est Sophia, pour J ?', by: 'C' },
      { id: 'i_mari_sait', sur: 'mari', sorte: 'secret', v: 'le mari sait, pour J et Sophia', que: 'que le mari sait, pour J et Sophia', q: 'Le mari sait-il, pour J et Sophia ?', issue: 'J va-t-il comprendre que le mari sait ?', touche: 'joueur', by: 'C' },
    ],
    events: [
      { id: 'e_suivi', qui: 'mari', fait: 'a suivi Sophia un mardi, puis J jusqu’à sa pharmacie', quand: 'il y a trois semaines', donne: ['i_pharma', 'i_mardis'], revele: ['i_mari_sait'],
        trace: 'sa voiture grise, garée en face de la pharmacie, deux mardis de suite', by: 'C' },
    ],
  };
  // Les 4 scènes liées : la section 5 de « En blocs », refaite en blocs posés à la main.
  const PARC_SCENES = [
    { id: 'sc1', n: 'La pharmacie, un mardi soir', lieu: 'pharmacie', la: ['joueur'], objectifs: [{ k: 'montrer', info: 'i_pharma' }, { k: 'montrer', info: 'i_mardis' }],
      blocs: [
        { b: 'commence', s: { qui: 'joueur', act: 'comptoir' } },
        { b: 'voit', s: { qui: 'public', fait: 'i_pharma' } },
        { b: 'arrive', s: { qui: 'sophia' } },
        { b: 'voit', s: { qui: 'public', fait: 'i_mardis' } },
      ] },
    { id: 'sc2', n: 'Le parc, les échecs', lieu: 'parc', la: ['joueur'], objectifs: [{ k: 'ouvrir', boucle: 'source', info: 'i_pharma' }, { k: 'teaser', info: 'i_mari_sait' }],
      blocs: [
        { b: 'commence', s: { qui: 'joueur', act: 'echecs' } },
        { b: 'arrive', s: { qui: 'mari' } },
        { b: 'propose', s: { qui: 'mari', a: 'joueur' } },
        { b: 'accepte', s: { qui: 'joueur' } },
        { b: 'joue', s: { qui: 'joueur', geste: 'attaque' } },
        { b: 'laisseVoir', s: { qui: 'mari', a: 'joueur', info: 'i_pharma' } },
        { b: 'demandeComment', s: { qui: 'joueur', a: 'mari', info: 'i_pharma' } },
        { b: 'setait', s: { qui: 'mari' } },
        { b: 'esquive', s: { qui: 'mari', maniere: 'auto' } },
      ] },
    { id: 'sc3', n: 'Devant la pharmacie, un mardi', lieu: 'rue', la: ['joueur'], objectifs: [{ k: 'reveler', boucle: 'source', info: 'i_pharma' }],
      blocs: [
        { b: 'commence', s: { qui: 'joueur', act: 'attendre' } },
        { b: 'voit', s: { qui: 'public', fait: 'e_suivi' } },
        { b: 'arrive', s: { qui: 'sophia' } },
      ] },
    { id: 'sc4', n: 'Le parc, la semaine d’après', lieu: 'parc', la: ['joueur'], objectifs: [{ k: 'teaser', info: 'i_mari_sait' }],
      blocs: [
        { b: 'commence', s: { qui: 'joueur', act: 'echecs' } },
        { b: 'arrive', s: { qui: 'mari' } },
        { b: 'propose', s: { qui: 'mari', a: 'joueur' } },
        { b: 'accepte', s: { qui: 'joueur' } },
        { b: 'joue', s: { qui: 'joueur', geste: 'defend' } },
        { b: 'dit', s: { qui: 'joueur', a: 'mari', replique: 'semaine' }, t: 'Je pourrai pas revenir, cette semaine.' },
        { b: 'laisseVoir', s: { qui: 'mari', a: 'joueur', info: 'i_mardis' } },
        { b: 'setait', s: { qui: 'joueur' }, j: { sil: 2200, how: 'il ne bouge plus', face: 'peur' } },
      ] },
  ];

  // La taverne : Ray était au procès de son frère ; Justin y a témoigné, il y a dix ans. Justin ne connaît pas Ray.
  const TAVERNE = {
    n: 'La taverne (Ray et Justin)',
    persos: [
      { id: 'ray', n: 'Ray', humeur: 'anxieux', motifs: [
        { m: 'strategie', sur: 'i_ray_frere', parce: 'il prépare quelque chose ; s’il sait qui il est, Justin part', by: 'C' },
        { m: 'maladresse', parce: 'il y pense depuis dix ans : ça sort tout seul', by: 'C' } ] },
      { id: 'justin', n: 'Justin', humeur: 'détendu', motifs: [] },
    ],
    infos: [
      { id: 'i_temoin', sur: 'justin', sorte: 'passe', v: 'Justin est venu ici il y a dix ans (il a témoigné contre un homme arrêté dans cette taverne)', que: 'que Justin est venu ici il y a dix ans', detail: { temps: 'Dix ans.' }, by: 'C' },
      { id: 'i_ray_frere', sur: 'ray', sorte: 'secret', v: 'Ray est le frère de l’homme que Justin a fait condamner', que: 'que Ray est le frère de l’homme que Justin a fait condamner', q: 'Qui est Ray, pour Justin ?', issue: 'Justin va-t-il comprendre qui est Ray ?', touche: 'justin', by: 'C' },
    ],
    events: [
      { id: 'e_proces', qui: 'ray', fait: 'était au procès de son frère, au fond de la salle, quand Justin a témoigné', quand: 'il y a dix ans', donne: ['i_temoin'], revele: ['i_ray_frere'], temoins: [],
        trace: 'le compte rendu du procès dans le journal, avec une photo de la salle', by: 'C' },
    ],
  };
  const TAVERNE_SCENES = [
    { id: 't1', n: 'La taverne, les dés', lieu: 'taverne', la: ['justin'], objectifs: [{ k: 'ouvrir', boucle: 'source', info: 'i_temoin' }, { k: 'teaser', info: 'i_ray_frere' }],
      blocs: [
        { b: 'commence', s: { qui: 'justin', act: 'des' } },
        { b: 'arrive', s: { qui: 'ray' } },
        { b: 'propose', s: { qui: 'ray', a: 'justin' } },
        { b: 'accepte', s: { qui: 'justin' } },
        { b: 'dit', s: { qui: 'justin', a: 'ray', replique: 'longtemps' } },
        { b: 'laisseVoir', s: { qui: 'ray', a: 'justin', info: 'i_temoin' } },
        { b: 'demandeComment', s: { qui: 'justin', a: 'ray', info: 'i_temoin' } },
        { b: 'setait', s: { qui: 'ray' } },
        { b: 'esquive', s: { qui: 'ray', maniere: 'auto' } },
      ] },
  ];

  // La voiture : Théo aime Sam, Sam ne le sait pas. Le public le sait.
  const VOITURE = {
    n: 'La voiture (Théo et Sam)',
    persos: [
      { id: 'theo', n: 'Théo', humeur: 'anxieux', motifs: [
        { m: 'honte', sur: 'i_amour', parce: 'Sam est sa meilleure amie ; il a peur de tout casser', by: 'C' },
        { m: 'besoin', sur: 'i_amour', parce: 'il n’en peut plus de se taire', by: 'C' } ] },
      { id: 'sam', n: 'Sam', humeur: 'détendu', motifs: [] },
    ],
    infos: [{ id: 'i_amour', sur: 'theo', sorte: 'lien', v: 'Théo est amoureux de Sam', que: 'que Théo est amoureux de Sam', q: 'Qui Théo aime-t-il ?', issue: 'Théo va-t-il le lui dire ?', touche: 'sam', public: 'avant', by: 'C' }],
    events: [],
  };
  const VOITURE_SCENES = [
    { id: 'v1', n: 'La voiture de Sam, la nuit', lieu: 'voiture', tu: true, la: ['sam', 'theo'], objectifs: [{ k: 'teaser', info: 'i_amour' }],
      blocs: [
        { b: 'commence', s: { qui: 'sam', act: 'trajet' } },
        { b: 'demande', s: { qui: 'sam', a: 'theo', info: 'i_amour' } },
        { b: 'setait', s: { qui: 'theo' } },
        { b: 'esquive', s: { qui: 'theo', maniere: 'auto' } },
      ] },
  ];

  const HISTOIRES = [
    { id: 'parc', n: 'Le parc · 4 scènes liées', monde: PARC, scenes: PARC_SCENES, voir: 'La section 5 d’« En blocs », refaite à la main : la scène 2 ouvre 🔎 et ❓ ; la scène 3 les ferme (le public voit la voiture) et ❓ devient ⏳ ; la scène 4 relance ⏳ par un autre pont (l’écho), avec de l’ironie au lieu d’une question.' },
    { id: 'taverne', n: 'La taverne · Ray', monde: TAVERNE, scenes: TAVERNE_SCENES, voir: 'Le pont par l’écho : Justin dit une chose vague, Ray donne le détail exact (« Dix ans. »).' },
    { id: 'voiture', n: 'La voiture · Théo', monde: VOITURE, scenes: VOITURE_SCENES, voir: 'Pas de geste dans un trajet : pas de pont par la réputation. On ne peut pas partir d’une voiture qui roule.' },
  ];
  const api = { G, VISAGES, HISTOIRES, PARC, PARC_SCENES, TAVERNE, VOITURE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NOYAU_CAS = api;
})(typeof window !== 'undefined' ? window : globalThis);

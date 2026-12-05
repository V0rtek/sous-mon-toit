// ---- 🎭 Sous-texte en blocs · les cas (05/12). Des mondes et des demandes de scène, pour les tests et pour la page.
// Ce ne sont pas des scènes à imiter : ce sont des contextes où le moteur (soustexte.js) doit choisir, construire, refuser.
// Tout est C (ma proposition) sauf ce qui vient de Stranger's Pawn. Les mots des répliques sortent des types (le pont, la sorte
// de l'info, l'activité) ; seule la phrase vague de Justin (le déclencheur de Ray) est écrite ici.
(function (root) {
  // Le parc : Stranger's Pawn, en français. J voit Sophia, la femme du mari, les mardis. Le mari le sait. J ne sait pas qu'il sait.
  const PARC = {
    persos: [
      { id: 'mari', n: 'Le mari', perso: 'nerveux', motifs: [
        { m: 'strategie', sur: 'i_mari_sait', parce: 'il veut que ça s’arrête sans scène, et le prendre de court', by: 'C' },
        { m: 'doute', parce: 'il veut que J sente qu’on le sait, sans savoir quoi', by: 'C' } ] },
      { id: 'joueur', n: 'J', perso: 'détendu', role: 'pharmacien', motifs: [] },
      { id: 'sophia', n: 'Sophia', motifs: [] },
    ],
    infos: [
      { id: 'i_pharma', sur: 'joueur', sorte: 'identite', role: 'pharmacien', v: 'J est pharmacien', que: 'que J est pharmacien', grave: 0, public: 'sc1', by: 'C', note: 'scène 1 : on voit J à sa pharmacie' },
      { id: 'i_mardis', sur: 'joueur', sorte: 'lien', v: 'J voit Sophia, la femme du mari, les mardis', que: 'que J voit Sophia', grave: 3, public: 'sc1', by: 'C', note: 'scène 1 : un mardi, Sophia entre à la pharmacie après la fermeture' },
      { id: 'i_mari_sait', sur: 'mari', sorte: 'secret', v: 'le mari sait, pour J et Sophia', q: 'Le mari sait-il, pour J et Sophia ?', issue: 'J va-t-il comprendre que le mari sait ?', touche: 'joueur', grave: 3, public: null, by: 'C' },
    ],
    events: [
      { id: 'e_suivi', qui: 'mari', fait: 'a suivi Sophia un mardi, puis J jusqu’à sa pharmacie', quand: 'il y a trois semaines', pourquoi: { m: 'doute', parce: 'Sophia rentrait tard tous les mardis' },
        donne: ['i_pharma', 'i_mardis'], revele: ['i_mari_sait'], temoins: [], trace: 'sa voiture grise, garée en face de la pharmacie, deux mardis de suite', public: null, by: 'C' },
    ],
  };
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const PARC_VU = clone(PARC); PARC_VU.events[0].public = 'sc1b'; PARC_VU.events[0].note = 'scène 1b : on voit le mari, dans sa voiture, suivre Sophia';
  const PARC_SANS = clone(PARC); PARC_SANS.events = []; // le monde ne dit pas comment le mari sait

  // La voiture : Théo aime Sam, Sam ne le sait pas. Le public le sait.
  const VOITURE = {
    persos: [
      { id: 'theo', n: 'Théo', perso: 'anxieux', motifs: [
        { m: 'honte', sur: 'i_amour', parce: 'Sam est sa meilleure amie ; il a peur de tout casser', by: 'C' },
        { m: 'besoin', sur: 'i_amour', parce: 'il n’en peut plus de se taire', by: 'C' } ] },
      { id: 'sam', n: 'Sam', perso: 'détendu', motifs: [] },
    ],
    infos: [{ id: 'i_amour', sur: 'theo', sorte: 'lien', v: 'Théo est amoureux de Sam', q: 'Qui Théo aime-t-il ?', issue: 'Théo va-t-il le lui dire ?', touche: 'sam', grave: 2, public: 'sc0', by: 'C' }],
    events: [],
  };

  // La taverne : Ray était au procès de son frère ; Justin y a témoigné, il y a dix ans. Justin ne connaît pas Ray.
  const TAVERNE = {
    persos: [
      { id: 'ray', n: 'Ray', perso: 'anxieux', motifs: [
        { m: 'strategie', sur: 'i_ray_frere', parce: 'il prépare quelque chose ; s’il sait qui il est, Justin part', by: 'C' },
        { m: 'maladresse', parce: 'il y pense depuis dix ans : ça sort tout seul', by: 'C' } ] },
      { id: 'justin', n: 'Justin', perso: 'détendu', motifs: [] },
    ],
    infos: [
      { id: 'i_temoin', sur: 'justin', sorte: 'passe', v: 'Justin est venu ici il y a dix ans (il a témoigné contre un homme arrêté dans cette taverne)', que: 'que Justin est venu ici il y a dix ans', detail: { temps: 'Dix ans.' }, grave: 1, public: null, by: 'C' },
      { id: 'i_ray_frere', sur: 'ray', sorte: 'secret', v: 'Ray est le frère de l’homme que Justin a fait condamner', q: 'Qui est Ray, pour Justin ?', issue: 'Justin va-t-il comprendre qui est Ray ?', touche: 'justin', grave: 3, public: null, by: 'C' },
    ],
    events: [
      { id: 'e_proces', qui: 'ray', fait: 'était au procès de son frère, au fond de la salle, quand Justin a témoigné', quand: 'il y a dix ans', pourquoi: { m: 'strategie', parce: 'c’était son frère' },
        donne: ['i_temoin'], revele: ['i_ray_frere'], temoins: ['ray', 'la mère de Ray'], trace: 'le compte rendu du procès dans le journal, avec une photo de la salle', public: null, by: 'C' },
    ],
  };

  // les demandes : ce que la scène veut (les intentions), rien d'autre. bg = le décor de la minivid.
  const D = {
    parc: { id: 'sc2', ep: 1, n: 'Le parc', lieu: 'parc', act: 'echecs', P: 'mari', Q: 'joueur', lien: 'vous', comportement: 'attaque', bg: 'terrasse.jpg', bgp: '30% 60%',
      intentions: [{ k: 'ouvrir', boucle: 'source', info: 'i_pharma', pour: 'sc3' }, { k: 'teaser', info: 'i_mari_sait' }] },
    voiture: { id: 'v1', ep: 1, n: 'La voiture de Sam, la nuit', lieu: 'voiture', act: 'trajet', P: 'theo', Q: 'sam', lien: 'tu', bg: 'voiture_ville.webp',
      intentions: [{ k: 'teaser', info: 'i_amour' }] },
    taverne: { id: 't1', ep: 1, n: 'La taverne, les dés', lieu: 'taverne', act: 'des', P: 'ray', Q: 'justin', lien: 'vous', bg: 'taverne_bar.webp',
      replique: { t: 'Ça fait longtemps que j’étais pas venu ici.', touche: ['temps', 'lieu'], by: 'C' },
      intentions: [{ k: 'ouvrir', boucle: 'source', info: 'i_temoin' }, { k: 'teaser', info: 'i_ray_frere' }] },
    revele: { id: 'sc3', ep: 1, n: 'Devant la pharmacie, un mardi', intentions: [{ k: 'reveler', boucle: 'source' }] },
  };
  // les cas montrés sur la page : un monde, une demande, ce qu'on veut voir
  const CAS = [
    { id: 'A', n: 'Le parc · le public n’a pas vu le mari suivre J', monde: PARC, d: D.parc, voir: 'Il en sait trop ouvre 🔎 la source et ❓ « le mari sait-il ? » ; sa question nourrit Ne pas répondre, qui relance ❓.' },
    { id: 'B', n: 'Le parc · le public l’a vu (scène 1b)', monde: PARC_VU, d: { ...D.parc, id: 'sc2' }, voir: 'La même chaîne. Pas de 🔎 : le public sait. ❓ devient ⏳ « J va-t-il comprendre ? » : de la tension par l’ironie, pas de la curiosité.' },
    { id: 'C', n: 'La voiture · Théo, la honte', monde: VOITURE, d: D.voiture, voir: 'Pas d’Il en sait trop (Théo ne sait rien de bizarre sur Sam). La question est ajoutée (une question banale de la sorte « lien »). Attachement ✓ : les 3 conditions.' },
    { id: 'D', n: 'La taverne · Ray, la maladresse', monde: TAVERNE, d: D.taverne, voir: 'L’info est un passé : le pont est l’écho (« Dix ans. »). Exposition ✓. « Euh… » avant la sortie : Ray est anxieux (n5).' },
    { id: 'X', n: 'Le parc · « Vous jouez bien, pour un pharmacien »', monde: PARC, d: { ...D.parc, comportement: 'gagne' }, voir: 'Refus : pas de pont. Et Ne pas répondre tombe aussi : sa question venait d’Il en sait trop.' },
    { id: 'E', n: 'Le parc · le monde ne dit pas comment il sait', monde: PARC_SANS, d: D.parc, voir: 'Le moteur écrit la source qui engage le moins (D), avec ce qu’elle trahirait, et l’ouvre en 🔎.' },
  ];
  const api = { PARC, PARC_VU, PARC_SANS, VOITURE, TAVERNE, D, CAS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.SOUSTEXTE_CAS = api;
})(typeof window !== 'undefined' ? window : globalThis);

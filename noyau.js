// ---- 🧩 LE NOYAU (06/12, v2 le même jour). Justin : « tu me suis trop au mot pour la technique et tu te fies encore à du texte
// plutôt qu'à une structure first principles, purement logique, comme MCreator ou Scratch. Utiliser quand / Requiert / Effets /
// Exécution est bien en ce moment. » · « est-ce que toute info, tout pont, tout déclencheur fonctionne ? Si non, ce sont des
// conditions que des blocs semblables doivent porter et respecter. »
// v2 (06/12) : « Fais attention aux liens faibles : “Vous savez vous arrêter” comme “comptable”. Btw don't always keep it
// simplistic : “I see you're good at math. perks to be an accountant I presume.” » · « Les activités peuvent être manger ensemble
// autour d'une table, combattre, conduire… pas juste les dés / échecs » · le banc : sci-fi, prison, climax, combat, 3 personnes,
// 2 groupes, des émotions, des variantes, des fusions.
//
// Trois choses, rien d'autre :
//   1. L'ÉTAT : qui est là, ce que chacun sait, ce que chacun sait que l'autre sait, la question qui attend, ce que le public sait,
//      les boucles (les questions que le public garde), l'humeur de chacun.
//   2. LES BLOCS : des actions génériques à trous typés. Chacune a des CONDITIONS (quand elle est possible, avec la raison si non)
//      et change l'état. Une condition est un objet réutilisable : le 🌉 pont est porté par tout bloc qui fait passer une info
//      sans la dire.
//   3. LES RÈGLES DU PUBLIC : lues sur ce qui vient de changer dans l'état. Ce sont elles qui ouvrent, relancent et ferment les
//      boucles. Une technique n'écrit aucun effet : ses effets sont ce que les règles produisent quand ses blocs tombent.
// Une technique = un motif sur la chaîne (ses blocs, dans l'ordre, avec des rôles P, Q, X) + les conditions où ce motif a un sens.
// Le noyau la reconnaît dans n'importe quelle chaîne, faite à la main, par le moteur ou par l'IA.
//
// LE CATALOGUE (lieux, activités et leurs gestes, métiers et leurs réputations, traits, phrases) est une valeur par défaut :
// un monde peut en apporter d'autres (seed.lieux, seed.activites, seed.roles, seed.traits, seed.repliques). C'est ainsi qu'une
// histoire générée apporte sa station spatiale, son parloir, ses métiers ; les conditions restent les mêmes.
//
// by : J = Justin · C = ma proposition · C-lu = lu dans ses notes. Rien n'est validé. Les motifs et les sortes d'info viennent de
// soustexte.js. Le même code tourne dans le navigateur (window.NOYAU) et dans node.
(function (root) {
  'use strict';
  const ST = root.SOUSTEXTE || (typeof require !== 'undefined' ? require('./soustexte.js') : null);
  const { MOTIFS, SORTES } = ST;
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const up = (s) => (s ? String(s).charAt(0).toUpperCase() + String(s).slice(1) : '');
  const low = (s) => String(s).replace(/^(Le|La|Les) /, (m) => m.toLowerCase());
  const uniq = (L) => [...new Set(L)];
  const parceQ = (t) => (t ? `, parce ${/^[aeiouéèêh]/i.test(t) ? 'qu’' : 'que '}${t}` : '');

  // ===================================================================== 0. LE CATALOGUE (par défaut ; le monde peut en ajouter)
  // Les traits : [ce qu'on voit, son contraire].
  const TRAITS = {
    risque: ['aime le risque', 'évite le risque'], prudence: ['prudent', 'imprudent'], precision: ['précis', 'approximatif'],
    patience: ['patient', 'pressé'], force: ['fort', 'sans force'], calme: ['calme', 'nerveux'],
    calcul: ['bon en calcul', 'fâché avec les chiffres'], soin: ['attentionné', 'pense à lui d’abord'], discipline: ['discipliné', 'indiscipliné'], ruse: ['rusé', 'franc'],
  };
  // Les réputations, PONDÉRÉES (v2) : 2 = ce qu'on dit d'abord des gens de ce métier · 1 = on le dit aussi, moins · signe – = le
  // contraire. Un pont tient seulement si le lien est fort : le trait est ce qu'on dit d'abord (2) ET le geste le montre clairement
  // (net 2). Sinon : « lien faible », refusé avec la raison (Justin, 06/12 : « Vous savez vous arrêter » comme « comptable »).
  const ROLES = {
    pharmacien: { by: 'C', un: 'un pharmacien', nu: 'pharmacien', lieu: 'à la pharmacie', rep: { prudence: 2, precision: 2, risque: -2, calcul: 1 } },
    comptable: { by: 'C', un: 'un comptable', nu: 'comptable', lieu: 'au bureau', rep: { calcul: 2, precision: 2, risque: -2, prudence: 1 } },
    chirurgien: { by: 'C', un: 'un chirurgien', nu: 'chirurgien', lieu: 'au bloc', rep: { precision: 2, calme: 2, patience: 1 } },
    pompier: { by: 'C', un: 'un pompier', nu: 'pompier', lieu: 'à la caserne', rep: { risque: 2, force: 2, calme: 1, discipline: 1 } },
    prof: { by: 'C', un: 'un prof', nu: 'prof', lieu: 'à l’école', rep: { patience: 2, soin: 1 } },
    avocat: { by: 'C', un: 'un avocat', nu: 'avocat', lieu: 'au tribunal', rep: { ruse: 2 } },
    infirmier: { by: 'C', un: 'un infirmier', nu: 'infirmier', lieu: 'à l’hôpital', rep: { soin: 2, calme: 1, patience: 1 } },
    soldat: { by: 'C', un: 'un soldat', nu: 'soldat', lieu: 'à l’armée', rep: { discipline: 2, force: 1, risque: 1 } },
    pilote: { by: 'C', un: 'un pilote', nu: 'pilote', lieu: 'en vol', rep: { calme: 2, precision: 1, risque: 1 } },
    ingenieur: { by: 'C', un: 'un ingénieur', nu: 'ingénieur', lieu: 'au labo', rep: { calcul: 2, precision: 2 } },
    mecanicien: { by: 'C', un: 'un mécanicien', nu: 'mécanicien', lieu: 'au garage', rep: { precision: 1, force: 1 } },
    policier: { by: 'C', un: 'un policier', nu: 'policier', lieu: 'au poste', rep: { discipline: 2, prudence: 1 } },
  };
  // Les activités (le prétexte) et leurs gestes. Un geste : dit (vous) / tu, ce qu'on voit (n), le trait qu'il montre [trait, signe]
  // ou null (aucun), net = 2 s'il le montre clairement, 1 s'il peut se lire autrement (ambigu : comment).
  const G = (dit, tu, n, trait, net, more) => ({ by: 'C', dit, tu, n, trait, net, ...(more || {}) });
  const ACTS = {
    echecs: { by: 'C', n: 'une partie d’échecs', invite: { vous: 'Une partie ?', tu: 'Une partie ?' }, accepte: { vous: 'Allez.', tu: 'Allez.' }, installe: '{Q} place les pièces.',
      relance: { vous: 'Jouez.', tu: 'Joue.' }, joue: '{Q} joue.',
      comportements: {
        attaque: G('Vous prenez des risques', 'Tu prends des risques', '{Q} sort sa dame au troisième coup.', ['risque', 1], 2),
        defend: G('Vous ne laissez rien passer', 'Tu laisses rien passer', '{Q} protège chaque pièce.', ['prudence', 1], 2),
        reflechit: G('Vous prenez votre temps', 'Tu prends ton temps', '{Q} réfléchit longtemps avant chaque coup.', ['patience', 1], 1, { ambigu: 'on peut aussi y lire qu’il hésite, ou qu’il est perdu' }),
        vite: G('Vous jouez vite', 'Tu joues vite', '{Q} joue sans réfléchir.', ['patience', -1], 2),
        gagne: { by: 'J', dit: 'Vous jouez bien', tu: 'Tu joues bien', n: '{Q} prend un fou.', trait: null, note: 'Justin, 05/12 : « Vous jouez bien, pour un pharmacien » ne tient que si les pharmaciens sont réputés mal jouer. Ils ne le sont pas.' },
      } },
    des: { by: 'C', n: 'une partie de dés', invite: { vous: 'Je peux ?', tu: 'Je peux ?' }, accepte: { vous: 'Asseyez-vous.', tu: 'Assieds-toi.' }, installe: '{Q} pousse le gobelet vers lui.',
      relance: { vous: 'À vous de lancer.', tu: 'À toi.' }, joue: '{Q} lance les dés.',
      comportements: {
        mise: G('Vous misez gros', 'Tu mises gros', '{Q} pousse toutes ses pièces au milieu.', ['risque', 1], 2),
        compte: G('Vous comptez vite', 'Tu comptes vite', '{Q} fait le compte avant que les dés s’arrêtent.', ['calcul', 1], 2),
        arrete: G('Vous savez vous arrêter', 'Tu sais t’arrêter', '{Q} ramasse ses gains et s’arrête.', ['prudence', 1], 1, { ambigu: 'on peut aussi y lire qu’il est fatigué, ou qu’il a assez gagné pour ce soir',
          note: 'Justin, 06/12 : « Fais attention aux liens faibles : “Vous savez vous arrêter” comme “comptable”. »' }),
        chance: G('Vous avez de la chance', 'T’as de la chance', '{Q} fait un double six.', null, 0),
      } },
    billard: { by: 'C', n: 'le billard', invite: { vous: 'Une partie ?', tu: 'Une partie ?' }, accepte: { vous: 'Allez.', tu: 'Allez.' }, installe: '{Q} place les boules.',
      relance: { vous: 'À vous.', tu: 'À toi.' }, joue: '{Q} joue.',
      comportements: {
        vise: G('Vous visez bien', 'Tu vises bien', '{Q} rentre une boule de loin.', ['precision', 1], 2),
        casse: G('Vous cassez fort', 'Tu casses fort', '{Q} casse : les boules claquent.', ['force', 1], 2),
        tente: G('Vous tentez l’impossible', 'Tu tentes l’impossible', '{Q} tente un coup par trois bandes.', ['risque', 1], 2),
      } },
    cartes: { by: 'C', n: 'une partie de cartes', invite: { vous: 'Une main ?', tu: 'Une main ?' }, accepte: { vous: 'Asseyez-vous.', tu: 'Assieds-toi.' }, installe: '{Q} distribue.',
      relance: { vous: 'À vous de parler.', tu: 'À toi de parler.' }, joue: '{Q} joue.',
      comportements: {
        tapis: G('Vous faites tapis sans regarder', 'Tu fais tapis sans regarder', '{Q} pousse tout au milieu sans regarder ses cartes.', ['risque', 1], 2),
        compte: G('Vous comptez les cartes', 'Tu comptes les cartes', '{Q} sait ce qui reste dans le paquet.', ['calcul', 1], 2),
        bluffe: G('Vous bluffez bien', 'Tu bluffes bien', '{Q} relance avec rien, sans ciller.', ['ruse', 1], 2),
        couche: G('Vous vous couchez vite', 'Tu te couches vite', '{Q} se couche au premier tour.', ['prudence', 1], 1, { ambigu: 'on peut aussi y lire qu’il a une mauvaise main' }),
      } },
    repas: { by: 'C', n: 'un repas, autour d’une table', invite: { vous: 'Je peux m’asseoir ?', tu: 'Je peux m’asseoir ?' }, accepte: { vous: 'Asseyez-vous, il en reste.', tu: 'Assieds-toi, il en reste.' },
      installe: '{Q} sert les assiettes.', relance: { vous: 'Mangez, ça va refroidir.', tu: 'Mange, ça va refroidir.' }, joue: '{Q} mange.',
      comportements: {
        sert: G('Vous servez tout le monde avant vous', 'Tu sers tout le monde avant toi', '{Q} remplit chaque assiette avant la sienne.', ['soin', 1], 2),
        coupe: G('Vous coupez tout en morceaux égaux', 'Tu coupes tout en morceaux égaux', '{Q} coupe sa viande en carrés parfaits.', ['precision', 1], 2),
        devore: G('Vous mangez vite', 'Tu manges vite', '{Q} finit son assiette en trois minutes.', ['patience', -1], 1, { ambigu: 'on peut aussi y lire qu’il avait faim' }),
        goute: G('Vous goûtez avant de saler', 'Tu goûtes avant de saler', '{Q} goûte, réfléchit, puis sale un peu.', ['prudence', 1], 1, { ambigu: 'on peut aussi y lire qu’il aime cuisiner' }),
        reprend: G('Vous aimez ça', 'T’aimes ça', '{Q} se ressert une deuxième fois.', null, 0),
      } },
    combat: { by: 'C', n: 'un combat', installe: '{Q} lève les poings.', relance: { vous: 'Battez-vous.', tu: 'Bats-toi.' }, joue: '{Q} frappe.', qHow: 'essoufflé, sans baisser la garde',
      comportements: {
        garde: G('Vous gardez la garde haute', 'Tu gardes ta garde haute', '{Q} ne baisse jamais les mains.', ['discipline', 1], 2),
        foie: G('Vous savez où frapper', 'Tu sais où frapper', '{Q} frappe au foie, une fois, propre.', ['precision', 1], 2),
        fonce: G('Vous foncez', 'Tu fonces', '{Q} fonce tête baissée.', ['risque', 1], 2),
        encaisse: G('Vous encaissez', 'T’encaisses', '{Q} prend un coup sans reculer.', ['force', 1], 1, { ambigu: 'on peut aussi y lire qu’il est sonné' }),
        souffle: G('Vous respirez lentement', 'Tu respires lentement', '{Q} reprend son souffle, calme, entre deux coups.', ['calme', 1], 2),
      } },
    conduite: { by: 'C', n: 'conduire', installe: '{Q} conduit.', relance: { vous: 'Regardez la route.', tu: 'Regarde la route.' }, joue: '{Q} conduit.', qHow: 'léger, les yeux sur la route',
      comportements: {
        feu: G('Vous grillez les feux', 'Tu grilles les feux', '{Q} passe à l’orange bien mûr.', ['risque', 1], 2),
        clignotant: G('Vous mettez votre clignotant dans une rue vide', 'Tu mets ton clignotant dans une rue vide', '{Q} met son clignotant. Il n’y a personne.', ['prudence', 1], 2),
        creneau: G('Vous vous garez du premier coup', 'Tu te gares du premier coup', '{Q} se gare en un seul mouvement.', ['precision', 1], 2),
        vitesse: G('Vous roulez vite', 'Tu roules vite', '{Q} accélère sur la voie rapide.', ['risque', 1], 1, { ambigu: 'on peut aussi y lire qu’il est pressé' }),
      } },
    reparation: { by: 'C', n: 'réparer une machine', installe: '{Q} ouvre le panneau. Des fils, partout.', relance: { vous: 'Passez-moi la clé.', tu: 'Passe-moi la clé.' }, joue: '{Q} répare.',
      comportements: {
        serre: G('Vous serrez chaque vis au quart de tour', 'Tu serres chaque vis au quart de tour', '{Q} serre chaque vis, une par une, au même couple.', ['precision', 1], 2),
        fil: G('Vous touchez les fils sans couper le courant', 'Tu touches les fils sans couper le courant', '{Q} touche le fil sous tension.', ['risque', 1], 2),
        manuel: G('Vous lisez la notice avant', 'Tu lis la notice avant', '{Q} relit la notice avant de toucher quoi que ce soit.', ['prudence', 1], 2),
      } },
    garde: { by: 'C', n: 'le quart, devant les écrans', installe: '{Q} prend le quart. Les écrans clignotent.', relance: { vous: 'Surveillez l’écran.', tu: 'Surveille l’écran.' }, joue: '{Q} surveille.',
      comportements: {
        repere: G('Vous l’avez vu avant l’alarme', 'Tu l’as vu avant l’alarme', '{Q} pointe un écho sur l’écran, une seconde avant l’alarme.', ['precision', 1], 2),
        immobile: G('Vous ne bougez pas', 'Tu bouges pas', '{Q} reste immobile, les yeux sur l’écran, des heures.', ['patience', 1], 2),
        manoeuvre: G('Vous manœuvrez sans regarder les commandes', 'Tu manœuvres sans regarder les commandes', '{Q} corrige la trajectoire à la main, sans regarder.', ['calme', 1], 2),
        salue: G('Vous saluez encore', 'Tu salues encore', '{Q} se lève et salue quand l’officier entre.', ['discipline', 1], 2),
      } },
    parloir: { by: 'C', n: 'le parloir (une vitre entre eux)', installe: '{Q} décroche le combiné. La vitre entre eux.', relance: { vous: 'Il nous reste dix minutes.', tu: 'Il nous reste dix minutes.' }, joue: '{Q} attend.',
      comportements: {
        horloge: G('Vous regardez l’horloge', 'Tu regardes l’horloge', '{Q} regarde l’horloge, encore.', ['patience', -1], 1, { ambigu: 'on peut aussi y lire qu’il a peur que ça finisse' }),
        bas: G('Vous parlez bas', 'Tu parles bas', '{Q} baisse la voix quand le gardien passe.', ['prudence', 1], 2),
        main: G('Vous posez la main sur la vitre', 'Tu poses la main sur la vitre', '{Q} pose la main sur la vitre.', null, 0),
      } },
    trajet: { by: 'C', n: 'un trajet en voiture (passager)', qHow: 'léger, les yeux sur la route', installe: '{Q} conduit. Il fait nuit.', relance: { vous: 'Regardez la route.', tu: 'Regarde la route.' }, joue: '{Q} conduit.', comportements: {} },
    comptoir: { by: 'C', n: 'servir au comptoir', installe: '{Q} range les boîtes derrière le comptoir.', relance: { vous: 'Ce sera tout ?', tu: 'Autre chose ?' }, joue: '{Q} sert.', comportements: {} },
    attendre: { by: 'C', n: 'attendre', installe: '{Q} attend, les mains dans les poches.', relance: { vous: 'Il est en retard.', tu: 'Il est en retard.' }, joue: '{Q} attend.', comportements: {} },
  };
  // Les lieux : les activités qu'ils fournissent, et ce qu'ils permettent (partir, se toucher). bg = une image du dépôt ;
  // grad = un fond dessiné quand il n'y a pas d'image.
  const LIEUX = {
    parc: { by: 'C', n: 'Le parc', bg: 'terrasse.jpg', bgp: '30% 60%', activites: ['echecs'], sortir: true },
    taverne: { by: 'C', n: 'La taverne', bg: 'taverne_bar.webp', activites: ['des', 'billard', 'cartes'], sortir: true },
    voiture: { by: 'C', n: 'La voiture, la nuit', bg: 'voiture_ville.webp', activites: ['trajet', 'conduite'], sortir: false, pasSortir: 'la voiture roule : personne ne part (il faudrait d’abord s’arrêter)' },
    pharmacie: { by: 'C', n: 'La pharmacie', bg: 'galerie.webp', bgf: 'brightness(.55) hue-rotate(140deg)', activites: ['comptoir'], sortir: true },
    rue: { by: 'C', n: 'La rue, devant la pharmacie', bg: 'lobby_wide.webp', bgf: 'brightness(.45) saturate(.6)', activites: ['attendre'], sortir: true },
    table: { by: 'C', n: 'La table, chez eux', bg: 'salon.jpg', activites: ['repas'], sortir: true },
    toit: { by: 'C', n: 'Le toit, la nuit', bg: 'roof_lights.webp', activites: ['combat'], sortir: true },
    station: { by: 'C', n: 'La passerelle de la station', grad: 'radial-gradient(120% 90% at 50% 30%,#26477a,#0a1022 70%)', activites: ['garde', 'reparation'], sortir: true },
    parloir: { by: 'C', n: 'Le parloir de la prison', grad: 'linear-gradient(#59625f,#23292a)', activites: ['parloir'], sortir: true, contact: false, sansContact: 'une vitre entre eux : on ne se touche pas' },
  };
  // les phrases vagues (le déclencheur de l'écho) : ce qu'elles touchent (C)
  const REPLIQUES = {
    longtemps: { by: 'C', t: 'Ça fait longtemps que j’étais pas venu ici.', touche: ['temps', 'lieu'] },
    semaine: { by: 'C', t: 'Je peux pas, cette semaine.', touche: ['temps'] },
    ville: { by: 'C', t: 'J’ai connu une ville comme ça, avant.', touche: ['lieu'] },
    appris: { by: 'C', t: 'Quelqu’un m’a appris ce jeu, il y a longtemps.', touche: ['personne', 'temps'] },
    personne: { by: 'C', t: 'Dehors, j’ai plus personne.', touche: ['personne'] },
    beau: { by: 'C', t: 'Il fait beau, aujourd’hui.', touche: [] },
  };
  const MANIERES = {
    auto: { by: 'C', n: 'selon son motif', t: 'le motif de fuir décide (au fond il veut que ça se sache → il commence, s’arrête · l’arrogance → il renvoie · sinon il revient à l’activité)' },
    retour: { by: 'C-lu', n: 'il revient à l’activité', t: '« Jouez. »' },
    renvoi: { by: 'C', n: 'il renvoie la question', t: '« Et vous ? »' },
    coupe: { by: 'C', n: 'il commence, s’arrête', t: '« C’est… » · silence · « Laisse tomber. »' },
  };
  // Les émotions (v2) : l'humeur de chacun, au début de la scène ou quand elle change (bloc 🌡️ ressent). Elle change le jeu de tout ce
  // qu'il fait : la durée des silences (sil ×), le visage, la voix. Ce n'est pas un effet : ce qu'on voit.
  const EMOTIONS = {
    'détendu': { by: 'C', face: 'neutre', sil: 1, montre: 'il souffle ; les épaules tombent' },
    'anxieux': { by: 'C', face: 'gêné', sil: 1, montre: 'il se frotte les mains', note: '« Euh… » avant ce qu’il dit (dans les blocs)' },
    'froid': { by: 'C', face: 'froid', sil: 1, montre: 'son visage se ferme' },
    'en colère': { by: 'C', face: 'colère', sil: 0.6, voix: 'sec', montre: 'la mâchoire se serre' },
    'triste': { by: 'C', face: 'triste', sil: 1.4, voix: 'bas', montre: 'les yeux brillent ; il détourne la tête', look: 'away' },
    'euphorique': { by: 'C', face: 'sourire', sil: 0.7, voix: 'vite, en riant', montre: 'il rit' },
    'épuisé': { by: 'C', face: 'neutre', sil: 1.5, voix: 'lentement', montre: 'il se frotte les yeux' },
    'effrayé': { by: 'C', face: 'peur', sil: 1.2, voix: 'd’une voix qui tremble', montre: 'il recule d’un pas', look: 'away' },
  };
  // Les tons (v2, repris de la v3 : « Shyly », les manières de faire) : un trou facultatif sur les blocs qui parlent. Il change la
  // manière (comment, visage, regard) ; « à voix basse » change aussi ce que les autres entendent (R9).
  const TONS = {
    timide: { by: 'C-lu', n: 'timidement', from: 'la v3 : « Shyly »', how: 'timidement, sans le regarder', face: 'gêné', look: 'away' },
    sec: { by: 'C', n: 'sèchement', how: 'sec', face: 'froid' },
    moqueur: { by: 'C', n: 'en se moquant', how: 'avec un demi-sourire', face: 'sourire' },
    doux: { by: 'C', n: 'doucement', how: 'doucement', face: 'neutre' },
    menace: { by: 'C', n: 'comme une menace', how: 'les yeux dans les yeux, sans sourire', face: 'froid' },
    passant: { by: 'C', n: 'en passant', how: 'en passant, sans lever les yeux', look: 'away' },
    bas: { by: 'C', n: 'à voix basse', how: 'à voix basse, penché vers lui', effet: 'les autres, là, n’entendent pas (R9)' },
  };
  // Les formes de la réplique du pont (v2) : la même info, dite selon le motif de fuir de celui qui parle. d = ce qu'on vient de
  // voir (« Vous comptez vite »), R = le métier, tu = tutoiement.
  const FORMES = {
    contraste: {
      doute: { by: 'C', f: (d, R) => `${d}, pour ${R.un}.` },
      arrogance: { by: 'C', f: (d, R, tu) => `${d}. On ${tu ? 't’' : 'vous '}apprend pas ça, ${R.lieu}.` },
      maladresse: { by: 'C', f: (d, R) => `${d}. C’est rare, pour ${R.un}.` },
      tester: { by: 'C', f: (d, R, tu) => `${d}. ${tu ? 'T’es' : 'Vous êtes'} sûr d’être ${R.nu} ?` },
      besoin: { by: 'C', f: (d, R, tu) => `${d}. ${tu ? 'T’es' : 'Vous êtes'} pas ${R.un} comme les autres.` },
    },
    accord: {
      doute: { by: 'C', f: (d, R) => `${d}. Comme ${R.lieu} ?` },
      arrogance: { by: 'C-lu', from: 'Justin, 06/12 : « I see your good at math. perks to be an accountant I presume. »', f: (d, R) => `${d}. L’avantage d’être ${R.nu}, j’imagine.` },
      maladresse: { by: 'C', f: (d, R) => `${d}. Normal, pour ${R.un}.` },
      tester: { by: 'C', f: (d, R, tu) => `${d}. Ça se voit, que ${tu ? 't’es' : 'vous êtes'} ${R.nu}.` },
      besoin: { by: 'C', f: (d, R, tu) => `${d}. ${up(R.lieu)}, ${tu ? 'tu dois' : 'vous devez'} être bon.` },
    },
  };
  const PONT_N = { contraste: 'contre sa réputation', accord: 'comme sa réputation', echo: 'il finit la phrase de Q' };

  // ===================================================================== 1. LES TYPES (la forme des trous)
  const TYPES = {
    perso: { ic: '👤', n: 'une personne' },
    temoin: { ic: '👁️', n: 'qui voit : une personne, ou 🎥 le public seul', un: ['perso', 'public'] },
    info: { ic: 'ℹ️', n: 'une info du monde' },
    evenement: { ic: '📅', n: 'un événement' },
    fait: { ic: '🖼️', n: 'une info ou un événement', un: ['info', 'evenement'] },
    activite: { ic: '♟️', n: 'une activité du lieu' },
    geste: { ic: '🎲', n: 'un geste, dans l’activité' },
    replique: { ic: '💬', n: 'une phrase vague (ce qu’elle touche : un temps, un lieu, une personne)' },
    maniere: { ic: '↩️', n: 'une manière d’esquiver' },
    ton: { ic: '🎭', n: 'un ton (facultatif)' },
    emotion: { ic: '🌡️', n: 'une émotion' },
  };
  const accepte = (slotType, valType) => slotType === valType || (TYPES[slotType] && (TYPES[slotType].un || []).includes(valType));

  // ===================================================================== 2. LE MONDE et l'ÉTAT
  // Le monde (persistant) : persos { id, n, role?, humeur, motifs, captif?, camp? }, infos { id, sur, sorte, v, que, q?, issue?,
  // touche?, role?, detail?, connu?: [ids], public?, clair?, qDirect? }, events { id, qui, fait, donne, revele, temoins?, trace?,
  // public? } + le catalogue (le sien d'abord, puis celui par défaut). L'état : ce qui change, bloc après bloc. sait = ce que chacun
  // sait ; saitQue = « Q|P|X » : Q sait que P sait X ; doute = « Q|P|X » : Q sent que P lui cache X ; public = ce que le public
  // sait ; question = celle qui attend ; humeur = l'émotion de chacun.
  const monde = (seed) => {
    const s = seed || {}, W = ST.monde(s);
    W.saitQue = s.saitQue || []; W.doute = s.doute || []; W.repliques = s.repliques || {};
    W.lieux = { ...LIEUX, ...(s.lieux || {}) }; W.acts = { ...ACTS, ...(s.activites || {}) }; W.roles = { ...ROLES, ...(s.roles || {}) }; W.traits = { ...TRAITS, ...(s.traits || {}) };
    W.lieu = (k) => W.lieux[k] || { n: k || '?', activites: [], sortir: true };
    W.act = (k) => W.acts[k];
    W.role = (k) => W.roles[k] || { un: `un ${k}`, nu: k, lieu: 'au travail', rep: {} };
    W.trait = (t) => W.traits[t] || [t, `pas ${t}`];
    return W;
  };
  const rep = (W, k) => (W.repliques && W.repliques[k]) || REPLIQUES[k] || { t: k, touche: [] };
  function etat0(W) {
    const sait = {}; for (const p of W.persos) sait[p.id] = [];
    const add = (p, x) => { if (!sait[p]) sait[p] = []; if (!sait[p].includes(x)) sait[p].push(x); };
    for (const i of W.infos) { add(i.sur, i.id); (i.connu || []).forEach((p) => add(p, i.id)); }
    for (const e of W.events) { [e.qui, ...(e.temoins || [])].filter((p) => W.persos.some((x) => x.id === p)).forEach((p) => { add(p, e.id); (e.donne || []).forEach((i) => add(p, i)); (e.revele || []).forEach((i) => add(p, i)); }); }
    const pub = [...W.infos.filter((i) => i.public).map((i) => i.id), ...W.events.filter((e) => e.public).map((e) => e.id)];
    for (const e of W.events.filter((x) => x.public)) pub.push(...(e.revele || []));
    return { sait, saitQue: [...(W.saitQue || [])], doute: [...(W.doute || [])], public: uniq(pub), boucles: [], hist: [] };
  }
  const PERSISTE = ['sait', 'saitQue', 'doute', 'public', 'boucles', 'hist'];
  const nomI = (W, x) => (W.info(x) ? W.info(x).v : W.evt(x) ? `${W.nom(W.evt(x).qui)} ${W.evt(x).fait}` : x);
  const queI = (W, x) => (W.info(x) ? W.info(x).que || `que ${W.info(x).v}` : nomI(W, x));
  const tuOf = (S) => (S.tu ? 'tu' : 'vous');
  const vt = (v, tu) => (v == null ? '' : typeof v === 'string' ? v : v[tu ? 'tu' : 'vous'] || v.vous || '');
  const ditDe = (C, tu) => (tu && C.tu ? C.tu : C.dit);
  // la question banale de chaque sorte, et ce que Q dit quand il remarque (le métier vient du monde)
  const questionDe = (W, I, tu) => { const so = SORTES[I.sorte]; return I.qDirect ? vt(I.qDirect, tu) : so && so.q ? so.q[tu ? 'tu' : 'vous'] : `(une question sur : ${I.v})`; };
  const remarqueDe = (W, I, tu) => (I.sorte === 'identite' ? (tu ? `Je t’ai dit que j’étais ${W.role(I.role).nu} ?` : `Je vous ai dit que j’étais ${W.role(I.role).nu} ?`) : (tu ? 'Comment tu sais ça ?' : 'Comment vous savez ça ?'));
  // ce qu'on dit d'abord des gens d'un métier (les traits pesés 2)
  const premiers = (W, R) => Object.entries(R.rep || {}).filter(([, v]) => Math.abs(v) >= 2).map(([t, v]) => W.trait(t)[v > 0 ? 0 : 1]).join(', ');

  // ===================================================================== 3. LE PONT (calculé, pas écrit)
  // pontDe(W, { info, act, geste | replique, P (qui parle : sa forme), tu }) → { ok, kind, force, line, formes, why, alts, plat, faible }
  function pontDe(W, x) {
    const I = W.info(x.info), so = I && SORTES[I.sorte];
    if (!I) return { ok: false, why: 'pas d’info' };
    if (!so || !so.ponts.length) return { ok: false, why: `une info de sorte « ${so ? so.n : I.sorte} » ne sort pas par un détail` };
    if (I.sorte === 'identite') {
      const R = W.role(I.role), A = W.act(x.act), C = A && A.comportements && A.comportements[x.geste];
      if (!C) return { ok: false, why: `aucun geste « ${x.geste} » dans ${A ? A.n : x.act}` };
      const tu = !!x.tu, d = ditDe(C, tu), plat = `${d}, pour ${R.un}.`;
      const alts = () => (x.sansAlts ? [] : Object.keys(A.comportements).filter((k) => k !== x.geste).map((k) => ({ k, r: pontDe(W, { ...x, geste: k, sansAlts: true }) })).filter((a) => a.r.ok).map((a) => ({ geste: a.k, kind: a.r.kind, line: a.r.line })));
      if (!C.trait) return { ok: false, why: `« ${C.dit} » ne montre aucun trait : on ne dit rien des ${R.nu}s là-dessus. « ${C.dit}, pour ${R.un} » ne tient pas.`, alts: alts(), plat };
      const [t, s] = C.trait, net = C.net == null ? 2 : C.net, rp = (R.rep || {})[t] || 0, TL = W.trait(t), vu = TL[s > 0 ? 0 : 1];
      if (!rp) return { ok: false, why: `« ${C.dit} » = ${vu} ; on ne dit rien des ${R.nu}s là-dessus : ça ne corrèle avec rien.`, alts: alts(), plat };
      const kind = rp * s < 0 ? 'contraste' : 'accord', force = Math.min(Math.abs(rp), net), dit = TL[rp > 0 ? 0 : 1];
      if (force < 2) {
        const pq = [];
        if (net < 2) pq.push(`« ${C.dit} » ne montre pas clairement qu’il est ${vu}${C.ambigu ? ` (${C.ambigu})` : ''}`);
        if (Math.abs(rp) < 2) pq.push(`« ${dit} » n’est pas ce qu’on dit d’abord des ${R.nu}s (d’abord : ${premiers(W, R) || 'rien'})`);
        return { ok: false, faible: true, kind, force, why: `lien faible : ${pq.join(' ; ')}. « ${plat} » se comprend, mais ne frappe pas`, alts: alts(), plat };
      }
      const mf = x.P && W.motif(x.P, 'fuir'), mk = mf && FORMES[kind][mf.m] ? mf.m : 'doute';
      const formes = Object.entries(FORMES[kind]).map(([m, F]) => ({ m, by: F.by, line: F.f(d, R, tu) }));
      return { ok: true, kind, force, trait: t, motif: mk, line: FORMES[kind][mk].f(d, R, tu), formes,
        why: `« ${C.dit} » = ${vu} ; on dit d’abord des ${R.nu}s : ${dit} → ${PONT_N[kind]}`, ref: `réputation : ${R.nu} · ${t}`,
        note: kind === 'accord' ? 'Q peut le prendre pour une devinette (« vous en avez la tête ») : moins de tension que le contraste.' : null };
    }
    const asp = x.replique && (x.replique.touche || []).find((a) => I.detail && I.detail[a]);
    if (!asp) return { ok: false, why: x.replique ? `ce que Q vient de dire (« ${x.replique.t} ») ne touche à rien de ce que P sait (${Object.keys(I.detail || {}).join(', ') || '—'})` : 'il faut que Q vienne de dire une chose vague sur lui' };
    return { ok: true, kind: 'echo', aspect: asp, force: 2, line: I.detail[asp], formes: [{ m: '*', line: I.detail[asp] }], why: `Q vient de parler ${asp === 'temps' ? 'd’un temps' : asp === 'lieu' ? 'd’un lieu' : 'd’une personne'} sans le dire ; P donne le détail exact`, ref: `écho : ${asp}` };
  }

  // ===================================================================== 4. LES CONDITIONS (réutilisables, chacune avec sa raison)
  // test(S, W, args…, ctx) → [ok, raison, extra]. Un bloc liste les siennes ; une technique aussi (ce qui donne un sens au motif).
  const CONDS = {
    la: { by: 'C', t: '{0} est là', test: (S, W, p) => (S.present.includes(p) ? [true] : [false, `${W.nom(p)} n’est pas là (il faut d’abord qu’il arrive)`]) },
    pasLa: { by: 'C', t: '{0} n’est pas encore là', test: (S, W, p) => (!S.present.includes(p) ? [true] : [false, `${W.nom(p)} est déjà là`]) },
    sortir: { by: 'C', t: '{0} peut partir d’ici', test: (S, W, p) => {
      if (p && W.perso(p).captif) return [false, `${W.nom(p)} est détenu : il ne part pas (c’est le gardien qui décide)`];
      const L = W.lieu(S.lieu); return L.sortir !== false ? [true] : [false, L.pasSortir || 'on ne part pas d’ici']; } },
    contact: { by: 'C', t: 'on peut se toucher, ici', test: (S, W) => { const L = W.lieu(S.lieu); return L.contact !== false ? [true] : [false, L.sansContact || 'on ne se touche pas, ici']; } },
    actIci: { by: 'C', t: '{0} existe dans ce lieu', test: (S, W, k) => { const L = W.lieu(S.lieu); return L.activites.includes(k) ? [true] : [false, `pas de ${W.act(k) ? W.act(k).n : k} ici (${L.n} : ${L.activites.map((a) => (W.act(a) || { n: a }).n).join(', ') || 'rien'})`]; } },
    pasAct: { by: 'C', t: 'aucune activité en cours', test: (S, W) => (!S.act ? [true] : [false, `${W.act(S.act.k).n} est déjà en cours`]) },
    dansAct: { by: 'C', t: '{0} est dans l’activité', test: (S, W, p) => (S.act && S.act.avec.includes(p) ? [true] : [false, S.act ? `${W.nom(p)} n’est pas dans ${W.act(S.act.k).n}` : 'aucune activité en cours (il faut que quelqu’un la commence)']) },
    actOuverte: { by: 'C', t: 'une activité en cours, où l’on peut demander à en être', test: (S, W) => (S.act && W.act(S.act.k).invite ? [true] : [false, S.act ? `on ne demande pas à être d’${W.act(S.act.k).n}` : 'aucune activité en cours']) },
    propA: { by: 'C', t: 'on vient de demander quelque chose à {0}', test: (S, W, p) => (S.propose && S.propose.a === p ? [true] : [false, `personne n’a rien demandé à ${W.nom(p)}`]) },
    gesteAct: { by: 'C', t: '{0} appartient à l’activité en cours', test: (S, W, g) => { const A = S.act && W.act(S.act.k);
      return A && A.comportements[g] ? [true] : [false, A ? `ce geste n’existe pas dans ${A.n}${Object.keys(A.comportements).length ? '' : ' (cette activité n’a pas de gestes qui montrent un trait)'}` : 'aucune activité en cours']; } },
    sait: { by: 'C', t: '{0} sait {1} (un événement le lui a appris, ou c’est sur lui)', test: (S, W, p, x) => {
      if ((S.sait[p] || []).includes(x)) { const e = W.source(p, x); return [true, e ? `${W.nom(p)} ${e.fait}` : W.info(x) && W.info(x).sur === p ? 'c’est sur lui' : 'il le sait']; }
      return [false, `${W.nom(p)} ne sait pas ${queI(W, x)} : rien dans le monde ne le lui a appris (➕ écrire un 📅 événement : comment il le sait)`]; } },
    sur: { by: 'C', t: '{0} est sur {1}', test: (S, W, x, q) => (W.info(x) && W.info(x).sur === q ? [true] : [false, `${up(queI(W, x).replace(/^que /, ''))} : ce n’est pas sur ${W.nom(q)}`]) },
    pasSaitQue: { by: 'C', t: '{0} ne sait pas encore que {1} sait {2}', from: 'remplace la règle d’historique h2 : c’est maintenant un fait de l’état',
      test: (S, W, q, p, x) => (!S.saitQue.includes(`${q}|${p}|${x}`) ? [true] : [false, `${W.nom(q)} sait déjà que ${low(W.nom(p))} le sait : ça ne le surprend plus (c’est arrivé avant)`]) },
    saitQue: { by: 'C', t: '{0} sait que {1} sait {2}', test: (S, W, q, p, x) => (S.saitQue.includes(`${q}|${p}|${x}`) ? [true] : [false, `${W.nom(q)} ne sait pas que ${low(W.nom(p))} sait ${queI(W, x)} : rien ne le lui a laissé voir (on ne demande pas « comment vous savez ? » sur rien)`]) },
    pasDit: { by: 'C', t: '{0} n’a pas été dit dans cette scène', test: (S, W, x) => (!S.dits.includes(x) ? [true] : [false, 'déjà dit dans cette scène : ce n’est plus bizarre']) },
    passe: { by: 'C', t: '{0} peut passer par un détail (pas un secret)', test: (S, W, x) => { const I = W.info(x), so = I && SORTES[I.sorte];
      return so && so.ponts.length ? [true] : [false, `une info de sorte « ${so ? so.n : '?'} » ne passe pas par un détail : il faut un événement qui la trahit`]; } },
    // LE PONT. Porté par tout bloc qui fait passer une info sans la dire. Le déclencheur : ce que [Q] a fait ou dit dans les 2 blocs
    // juste avant. Son métier → un geste contre (ou comme) sa réputation, avec un lien FORT (v2) ; habitude, lien, passé → une
    // phrase vague qu'il complète (l'écho).
    pont: { by: 'J', t: 'juste avant, {0} a fait ou dit quelque chose qui corrèle avec {1} (le 🌉 pont)', from: 'Justin, 05/12 : « Si les pharmaciens ne sont pas réputés pour bien jouer aux dés (s’ils jouent aux dés) alors ça fait du sens. Sinon, non. » · 06/12 : « Fais attention aux liens faibles »',
      test: (S, W, q, x, ctx) => {
        const I = W.info(x); if (!I) return [false, 'pas d’info'];
        if (!SORTES[I.sorte] || !SORTES[I.sorte].ponts.length) return [true, 'sans objet : la condition « passe » le dit déjà'];
        const prev = ctx.steps.filter((s) => s.ok && s.i < ctx.i && s.i >= ctx.i - 2 && s.x.qui === q && (s.b === 'joue' || s.b === 'dit')).pop();
        if (!prev) return [false, `rien juste avant : ${W.nom(q)} doit d’abord faire (🎲 un geste) ou dire (💬 une phrase vague) quelque chose qui y touche`];
        const P = ctx.x && ctx.x.qui;
        if (I.sorte === 'identite') {
          if (prev.b !== 'joue') return [false, `« ${(prev.jeu.find((j) => j.t) || {}).t || rep(W, prev.x.replique).t} » ne dit rien de son métier : il faut un 🎲 geste qui va contre (ou comme) ce qu’on dit des ${W.role(I.role).nu}s`];
          const p = pontDe(W, { info: x, act: S.act.k, geste: prev.x.geste, P, tu: S.tu });
          return p.ok ? [true, p.why, { pont: p, decl: prev.i }] : [false, p.why + (p.alts && p.alts.length ? ` → ce qui marcherait : ${p.alts.map((a) => `« ${a.line} »`).join(' · ')}` : ''), { decl: prev.i, faible: !!p.faible }];
        }
        if (prev.b !== 'dit') return [false, `un geste ne touche pas ${I.sorte === 'passe' ? 'un passé' : I.sorte === 'lien' ? 'un lien' : 'une habitude'} : il faut que ${W.nom(q)} dise une 💬 phrase vague (un temps, un lieu, une personne)`];
        const p = pontDe(W, { info: x, replique: prev.t ? { ...rep(W, prev.x.replique), t: prev.t } : rep(W, prev.x.replique) });
        return p.ok ? [true, p.why, { pont: p, decl: prev.i }] : [false, p.why, { decl: prev.i }];
      } },
    maniereOk: { by: 'C', t: '{0} : possible ici', test: (S, W, m) => (m !== 'retour' || (S.act && W.act(S.act.k).relance) ? [true] : [false, 'aucune activité où revenir : il faut une activité en cours (ou une autre manière)']) },
    question: { by: 'C', t: 'une question attend {0}', test: (S, W, p) => (S.question && S.question.a === p ? [true] : [false, `aucune question n’attend ${W.nom(p)}`]) },
    saitRep: { by: 'C', t: '{0} sait ce que la réponse de {1} dirait', test: (S, W, z, p) => {
      const q = S.question; if (!q || q.a !== p) return [false, `aucune question n’attend ${W.nom(p)}`];
      const k = (q.comment ? q.trahit : [q.sur]).filter((t) => (S.sait[z] || []).includes(t));
      return k.length ? [true, `${W.nom(z)} sait ${queI(W, k[0])}`] : [false, `${W.nom(z)} ne sait pas ce que ${low(W.nom(p))} tait : il ne peut pas répondre à sa place`]; } },
    voyable: { by: 'C', t: '{0} se montre à l’image', test: (S, W, x) => {
      const I = W.info(x), E = W.evt(x);
      if (I) return I.sorte !== 'secret' ? [true] : [false, 'un secret ne se voit pas : montre l’📅 événement qui le trahit'];
      return E && E.trace ? [true, `la trace : ${E.trace}`] : [false, 'cet événement ne laisse pas de trace à montrer (un retour en arrière ? à décider)']; } },
    autreHumeur: { by: 'C', t: '{0} ne ressent pas déjà {1}', test: (S, W, p, e) => (S.humeur[p] !== e ? [true] : [false, `${W.nom(p)} est déjà ${e}`]) },
    // conditions de technique (le sens), pas de bloc (le possible)
    motif: { by: 'J', t: '{0} a un motif de {1}', test: (S, W, p, cote, x) => { const m = W.motif(p, cote, x);
      return m ? [true, `${MOTIFS[m.m].n}${parceQ(m.parce)}`] : [false, cote === 'cacher' ? `${W.nom(p)} n’a aucune raison de cacher ça : son silence se lit comme de l’impolitesse, et la boucle n’a rien derrière (rien à payer)` : `${W.nom(p)} n’a aucune raison de le laisser voir : il se tairait, ou mentirait sans accroc`]; } },
    pasDoute: { by: 'C', t: '{0} ne sent pas déjà que {1} lui cache {2}', from: 'remplace la règle d’historique h3 : c’est maintenant un fait de l’état',
      test: (S, W, q, p, x) => (!S.doute.includes(`${q}|${p}|${x}`) ? [true] : [false, `${W.nom(q)} sent déjà que ${low(W.nom(p))} lui cache ça : ne pas répondre une 2e fois, c’est avouer (→ la confrontation)`]) },
  };
  // le libellé d'une condition, ses trous remplis ({0}, {1}… = ses arguments : des rôles « [P] », ou des noms)
  const condLabel = (id, args) => CONDS[id].t.replace(/\{(\d)\}/g, (m, k) => (args && args[+k] != null ? args[+k] : '…'));

  // ===================================================================== 5. LES BLOCS (génériques, à trous typés)
  // n : le libellé ({trou}) · slots : { trou: type } · opt : les trous facultatifs · lab : le nom du trou · pre : [condition, …trous]
  // (@ = le contexte) · fait(S, W, x, ctx) change l'état et renvoie le jeu (les temps joués : réplique, silence, narration, gros plan).
  const CATS = {
    mouv: { n: 'Entrer, sortir', ic: '🚪', c: '#5b8def' }, act: { n: 'L’activité (le prétexte)', ic: '♟️', c: '#9fb4c8' },
    parole: { n: 'Parler', ic: '💬', c: '#ffd60a' }, silence: { n: 'Se taire, esquiver', ic: '🤐', c: '#ff7a6b' },
    corps: { n: 'Le corps (regarder, toucher, ressentir)', ic: '🫱', c: '#e59ad4' }, voir: { n: 'Montrer', ic: '🎥', c: '#7ad7a0' },
  };
  const J1 = (W, p, o) => ({ w: p, ...o });
  const TON = { ton: 'ton' };
  const BLOCS = {
    arrive: { cat: 'mouv', by: 'C', n: '{qui} arrive', slots: { qui: 'perso' }, pre: [['pasLa', 'qui']],
      fait: (S, W, x) => { S.present.push(x.qui); return [{ n: `${W.nom(x.qui)} arrive.` }]; } },
    part: { cat: 'mouv', by: 'C', n: '{qui} part', slots: { qui: 'perso' }, pre: [['la', 'qui'], ['sortir', 'qui']],
      fait: (S, W, x) => { S.present = S.present.filter((p) => p !== x.qui); if (S.act) S.act.avec = S.act.avec.filter((p) => p !== x.qui); if (S.question && S.question.a === x.qui) S.question = null; return [{ n: `${W.nom(x.qui)} se lève et s’en va.` }]; } },
    commence: { cat: 'act', by: 'C', n: '{qui} commence {act}', slots: { qui: 'perso', act: 'activite' }, lab: { act: 'l’activité' }, pre: [['la', 'qui'], ['actIci', 'act'], ['pasAct']],
      fait: (S, W, x) => { S.act = { k: x.act, avec: [x.qui] }; return [{ n: W.act(x.act).installe.replace(/\{Q\}/g, W.nom(x.qui)) }]; } },
    propose: { cat: 'act', by: 'C-lu', n: '{qui} demande à {a} à en être', slots: { qui: 'perso', a: 'perso' }, pre: [['la', 'qui'], ['la', 'a'], ['actOuverte'], ['dansAct', 'a']],
      fait: (S, W, x) => { S.propose = { de: x.qui, a: x.a }; return [J1(W, x.qui, { t: W.act(S.act.k).invite[tuOf(S)], how: 'il s’assoit sans attendre la réponse', face: 'neutre' })]; } },
    accepte: { cat: 'act', by: 'C', n: '{qui} accepte', slots: { qui: 'perso' }, pre: [['propA', 'qui']],
      fait: (S, W, x) => { S.act.avec.push(S.propose.de); S.propose = null; return [J1(W, x.qui, { t: W.act(S.act.k).accepte[tuOf(S)], face: 'neutre' })]; } },
    joue: { cat: 'act', by: 'C', n: '{qui} joue : {geste}', slots: { qui: 'perso', geste: 'geste' }, pre: [['dansAct', 'qui'], ['gesteAct', 'geste']],
      fait: (S, W, x) => [{ n: W.act(S.act.k).comportements[x.geste].n.replace(/\{Q\}/g, W.nom(x.qui)), gw: x.qui }] },
    dit: { cat: 'parole', by: 'C', n: '{qui} dit à {a} : {replique}', slots: { qui: 'perso', a: 'perso', replique: 'replique', ...TON }, opt: ['ton'], pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => [J1(W, x.qui, { t: rep(W, x.replique).t, how: 'léger', face: 'neutre' })] },
    laisseVoir: { cat: 'parole', by: 'J', n: '{qui} laisse voir à {a} qu’il sait {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info', ...TON }, opt: ['ton'],
      from: 'ton bloc [information bizarrement connue de l’autre] (05/12), rendu générique : tout bloc qui fait passer une info sans la dire porte le 🌉 pont',
      pre: [['la', 'qui'], ['la', 'a'], ['sait', 'qui', 'info'], ['sur', 'info', 'a'], ['passe', 'info'], ['pasSaitQue', 'a', 'qui', 'info'], ['pasDit', 'info'], ['pont', 'a', 'info', '@']],
      fait: (S, W, x, ctx) => {
        const p = ctx.extra.pont, mf = W.motif(x.qui, 'fuir'), F = mf ? MOTIFS[mf.m] : null, d = (F && F.dit) || { how: 'en passant', face: 'neutre' };
        S.saitQue.push(`${x.a}|${x.qui}|${x.info}`); S.dits.push(x.info);
        if (p.kind !== 'echo' && !S.public.includes(x.info)) S.public.push(x.info);   // la réplique nomme le métier : le public l'entend
        const out = [J1(W, x.qui, { t: p.line, how: d.how, face: d.face, look: d.look })];
        if (F && F.apres) out.push(J1(W, x.qui, { sil: F.apres.sil, how: F.apres.how, face: F.apres.face, look: F.apres.look }));
        return out; } },
    revele: { cat: 'parole', by: 'C', n: '{qui} dit à {a}, en clair : {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info', ...TON }, opt: ['ton'], pre: [['la', 'qui'], ['la', 'a'], ['sait', 'qui', 'info']],
      fait: (S, W, x) => { const I = W.info(x.info); learn(S, x.a, x.info); S.dits.push(x.info); if (!S.public.includes(x.info)) S.public.push(x.info);
        if (I.sur !== x.a && !S.saitQue.includes(`${x.a}|${x.qui}|${x.info}`)) S.saitQue.push(`${x.a}|${x.qui}|${x.info}`);
        return [J1(W, x.qui, { t: I.clair || `(il le dit : ${I.v})`, face: 'neutre' })]; } },
    demande: { cat: 'parole', by: 'J', n: '{qui} demande à {a}, sur {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info', ...TON }, opt: ['ton'], pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => { const I = W.info(x.info), A = S.act && W.act(S.act.k), t = questionDe(W, I, S.tu);
        S.question = { de: x.qui, a: x.a, sur: x.info, trahit: [x.info], t, nomme: false };
        return [J1(W, x.qui, { t: (anx(S, x.qui) ? '… ' : '') + t, how: (A && A.qHow) || 'léger', face: 'neutre', look: A && A.qHow ? 'away' : undefined })]; } },
    demandeComment: { cat: 'parole', by: 'C-lu', n: '{qui} demande à {a} comment il sait {info}', lab: { info: 'X' }, slots: { qui: 'perso', a: 'perso', info: 'info', ...TON }, opt: ['ton'], pre: [['la', 'qui'], ['la', 'a'], ['saitQue', 'qui', 'a', 'info']],
      fait: (S, W, x) => { const I = W.info(x.info), e = W.source(x.a, x.info), t = remarqueDe(W, I, S.tu);
        S.question = { de: x.qui, a: x.a, sur: x.info, comment: true, trahit: e ? [e.id, ...(e.revele || [])] : [], t, nomme: I.sorte === 'identite' };
        return [J1(W, x.qui, { sil: anx(S, x.qui) ? 1500 : 1200, how: 'il s’arrête', face: 'doute' }), J1(W, x.qui, { t: (anx(S, x.qui) ? '… ' : '') + t, face: 'soupçonneux' })]; } },
    repond: { cat: 'parole', by: 'C', n: '{qui} répond', slots: { qui: 'perso', ...TON }, opt: ['ton'], pre: [['question', 'qui']],
      fait: (S, W, x) => { const q = S.question, out = [];
        for (const t of q.trahit) { learn(S, q.de, t); if (!S.public.includes(t)) S.public.push(t); }
        if (!q.comment) { learn(S, q.de, q.sur); if (!S.public.includes(q.sur)) S.public.push(q.sur); }
        const e = q.comment && W.evt(q.trahit[0]); S.question = null;
        out.push(J1(W, x.qui, { t: e ? `(il le dit : il ${e.fait})` : (W.info(q.sur).clair || `(il répond : ${W.info(q.sur).v})`), face: 'neutre' })); return out; } },
    repondPour: { cat: 'parole', by: 'C', n: '{qui} répond à la place de {pour}', slots: { qui: 'perso', pour: 'perso', ...TON }, opt: ['ton'], pre: [['la', 'qui'], ['saitRep', 'qui', 'pour']],
      fait: (S, W, x) => { const q = S.question, k = (q.comment ? q.trahit : [q.sur]).filter((t) => (S.sait[x.qui] || []).includes(t));
        for (const t of k) { learn(S, q.de, t); if (!S.public.includes(t)) S.public.push(t); }
        S.question = null; const I = k.map((t) => W.info(t)).find(Boolean), E = k.map((t) => W.evt(t)).find(Boolean);
        return [J1(W, x.qui, { t: I ? I.clair || `(il le dit : ${I.v})` : E ? `(il le dit : ${low(W.nom(E.qui))} ${E.fait})` : '…', how: 'à sa place', face: 'neutre' }),
          J1(W, x.pour, { sil: 1300, how: `il regarde ${low(W.nom(x.qui))}`, face: 'froid' })]; } },
    setait: { cat: 'silence', by: 'C-lu', n: '{qui} se tait', slots: { qui: 'perso' }, pre: [['la', 'qui']],
      fait: (S, W, x) => { const q = S.question && S.question.a === x.qui ? S.question : null, mc = q && q.trahit.map((t) => W.motif(x.qui, 'cacher', t)).find(Boolean), J = mc ? MOTIFS[mc.m].jeu : null;
        return [J1(W, x.qui, J ? { sil: J.sil, how: J.regard, face: J.face, look: J.look } : { sil: 1400, how: 'il ne dit rien', face: 'neutre' })]; } },
    esquive: { cat: 'silence', by: 'C-lu', n: '{qui} esquive : {maniere}', slots: { qui: 'perso', maniere: 'maniere', ...TON }, opt: ['ton'], pre: [['question', 'qui'], ['maniereOk', 'maniere']],
      fait: (S, W, x, ctx) => { const m = maniereDe(W, x), A = S.act && W.act(S.act.k), tu = S.tu, a = anx(S, x.qui), mc = S.question.trahit.map((t) => W.motif(x.qui, 'cacher', t)).find(Boolean), J = mc ? MOTIFS[mc.m].jeu : { regard: 'il regarde le jeu', face: 'neutre' };
        S.question = null; ctx.maniere = m;
        if (m === 'coupe') return [J1(W, x.qui, { t: 'C’est…', how: 'il commence', face: 'gêné', look: 'away' }), J1(W, x.qui, { sil: 900, how: 'il s’arrête', face: 'gêné', look: 'away' }), J1(W, x.qui, { t: tu ? 'Laisse tomber.' : 'Peu importe.', face: 'triste', look: 'away' })];
        if (m === 'renvoi') return [J1(W, x.qui, { t: tu ? 'Et toi ?' : 'Et vous ?', how: 'tout de suite', face: 'sourire' })];
        if (!A || !A.relance) return [J1(W, x.qui, { t: (a ? 'Euh… ' : '') + (tu ? 'On parle d’autre chose.' : 'Parlons d’autre chose.'), face: J.face, look: 'away' })];
        return [J1(W, x.qui, { t: (a ? 'Euh… ' : '') + A.relance[tu ? 'tu' : 'vous'], how: a ? 'il regarde le jeu' : J.regard, face: J.face, look: a ? 'away' : J.look })]; } },
    regarde: { cat: 'corps', by: 'C', n: '{qui} regarde {a}', slots: { qui: 'perso', a: 'perso' }, pre: [['la', 'qui'], ['la', 'a']],
      fait: (S, W, x) => [J1(W, x.qui, { sil: 900, how: `il regarde ${low(W.nom(x.a))}`, face: (EMOTIONS[S.humeur[x.qui]] || {}).face || 'neutre', vers: x.a })] },
    touche: { cat: 'corps', by: 'C', n: '{qui} touche {a}', slots: { qui: 'perso', a: 'perso' }, pre: [['la', 'qui'], ['la', 'a'], ['contact']],
      fait: (S, W, x) => [{ n: `${W.nom(x.qui)} pose la main sur le bras de ${low(W.nom(x.a))}.`, gw: x.qui }] },
    ressent: { cat: 'corps', by: 'C', n: '{qui} ressent : {emotion}', slots: { qui: 'perso', emotion: 'emotion' }, pre: [['la', 'qui'], ['autreHumeur', 'qui', 'emotion']],
      fait: (S, W, x) => { S.humeur[x.qui] = x.emotion; const E = EMOTIONS[x.emotion] || {}; return [J1(W, x.qui, { sil: 800, how: E.montre || x.emotion, face: E.face || 'neutre', look: E.look, by: 'emo' })]; } },
    voit: { cat: 'voir', by: 'C', n: '{qui} voit {fait}', lab: { fait: 'ce qu’on montre' }, slots: { qui: 'temoin', fait: 'fait' }, pre: [['voyable', 'fait']],
      fait: (S, W, x) => { const E = W.evt(x.fait), I = W.info(x.fait), add = [x.fait, ...(E ? E.revele || [] : [])];
        for (const t of add) { if (!S.public.includes(t)) S.public.push(t); if (x.qui !== 'public') learn(S, x.qui, t); }
        return [E ? { ins: up(E.trace) } : { n: I.montre || `On voit : ${I.v}.` }]; } },
  };
  const learn = (S, p, x) => { if (!p || p === 'public') return; (S.sait[p] = S.sait[p] || []); if (!S.sait[p].includes(x)) S.sait[p].push(x); };
  const anx = (S, p) => !!(S.humeur && S.humeur[p] === 'anxieux');
  const maniereDe = (W, x) => { if (x.maniere && x.maniere !== 'auto') return x.maniere; const mf = W.motif(x.qui, 'fuir'); return (mf && MOTIFS[mf.m].sortie) || 'retour'; };
  // l'émotion et le ton changent le jeu (pas l'état) : la durée d'un silence, le visage, la voix
  function humeurJ(S, j) {
    if (!j.w || j.by === 'J' || j.by === 'emo') return j;
    const E = EMOTIONS[S.humeur[j.w]]; if (!E) return j;
    const o = { ...j };
    if (o.sil && E.sil && E.sil !== 1) o.sil = Math.max(300, Math.round((o.sil * E.sil) / 100) * 100);
    if ((!o.face || o.face === 'neutre') && E.face) o.face = E.face;
    if (o.t && E.voix && !o.how) o.how = E.voix;
    if (E.look && o.look == null && !o.t) o.look = E.look;
    return o;
  }
  function tonJ(jeu, ton) {
    const T = TONS[ton]; if (!T) return jeu;
    const k = jeu.findIndex((j) => j.t != null); if (k < 0) return jeu;
    const o = [...jeu]; o[k] = { ...o[k], how: T.how, ...(T.face ? { face: T.face } : {}), ...(T.look !== undefined ? { look: T.look || undefined } : {}), ton }; return o;
  }

  // ===================================================================== 6. LES RÈGLES DU PUBLIC (lues sur ce qui change)
  // Chaque règle : ce qu'elle regarde, ce qu'elle fait. Aucune n'est propre à une technique.
  const REGLES = {
    R1: { by: 'C', n: 'Exposition', t: 'une info entre dans ce que le public sait → il l’apprend' },
    R2: { by: 'C', n: 'Le savoir inexpliqué', t: 'P laisse voir qu’il sait X, et le public n’a vu aucun événement qui le lui a appris → 🔎 « comment P sait-il X ? » s’ouvre (ou se relance). S’il l’a vu : ironie (le public sait comment ; Q non)' },
    R3: { by: 'C', n: 'La réponse retenue', t: 'une question reste sans réponse (il esquive, il part, la scène coupe) → ce que la vraie réponse trahirait : ❓ s’ouvre si le public ne le sait pas, ⏳ « est-ce que ça va sortir ? » s’il le sait. Q sent qu’on lui cache quelque chose' },
    R4: { by: 'C', n: 'Q tique', t: 'Q apprend que P sait quelque chose sur lui → la tension monte' },
    R5: { by: 'C', n: 'L’attachement', t: 'il ne répond pas, ET il cache par honte ou pour protéger quelqu’un, ET le public sait ce qu’il cache, ET on voit l’effort → on s’attache (sinon, dit pourquoi non)' },
    R6: { by: 'C', n: 'La révélation', t: 'le public voit l’événement → 🔎 se ferme ; ce qu’il trahit, le public le sait : ❓ se ferme, et devient ⏳ si la personne touchée ne le sait pas' },
    R7: { by: 'C', n: 'La personne touchée l’apprend', t: 'la personne que X touche l’apprend → ⏳ se ferme' },
    R8: { by: 'C', n: 'L’ironie', t: 'le public sait une chose qui touche quelqu’un qui est là, et qui ne la sait pas → la tension monte tant qu’il ne sait pas' },
    R9: { by: 'C', n: 'Les témoins', t: 'quelqu’un d’autre est là quand une chose se dit → il l’entend : il l’apprend (sauf à voix basse). Si ça le touche, la tension monte' },
    R10: { by: 'C', n: 'La réponse volée', t: 'un autre répond à la place de celui qui se taisait → ce qu’il cachait est dit sans lui : il perd la main (une dette entre eux)' },
  };
  const KIC = { source: '🔎', secret: '❓', issue: '⏳' };
  function boucleQ(W, S, b) {
    if (b.kind === 'source') return S.public.includes(b.info) ? `Comment ${low(W.nom(b.qui))} sait ${queI(W, b.info)} ?` : `Qu’est-ce que ${low(W.nom(b.qui))} sait de ${low(W.nom(b.a))} ?`;
    const I = W.info(b.info); return b.kind === 'secret' ? I.q || `Qu’est-ce que ${low(W.nom(b.qui))} cache ?` : I.issue || `${W.nom(I.touche || b.a)} va-t-il l’apprendre ?`;
  }
  function ouvre(S, W, kind, o, at, regle, eff) {
    const b0 = S.boucles.find((b) => !b.fermee && b.kind === kind && b.info === o.info && (kind !== 'source' || b.qui === o.qui));
    if (b0) { b0.signes.push({ scene: S.scene, at, r: regle }); eff.push({ r: regle, mv: 'relance', b: b0.id, t: `${KIC[kind]} relancée : ${b0.q}` }); return b0; }
    const b = { id: `b${S.boucles.length + 1}`, kind, ...o, ouverte: { scene: S.scene, at, r: regle }, signes: [], fermee: null };
    b.q = boucleQ(W, S, b); S.boucles.push(b); eff.push({ r: regle, mv: 'ouvre', b: b.id, t: `${KIC[kind]} s’ouvre : ${b.q}` }); return b;
  }
  const ferme = (S, b, at, regle, why, eff) => { b.fermee = { scene: S.scene, at, r: regle, why }; eff.push({ r: regle, mv: 'ferme', b: b.id, t: `${KIC[b.kind]} se ferme : ${b.q} → ${why}` }); };
  // la réponse retenue (R3), et l'attachement (R5) qui en dépend
  function retenue(S, W, q, at, ctx, eff) {
    for (const t of q.trahit) {
      if (W.evt(t)) { if (!S.public.includes(t)) ouvre(S, W, 'source', { qui: q.a, a: q.de, info: q.sur, evt: t }, at, 'R3', eff); continue; }
      const I = W.info(t); if (!I) continue;
      if (S.public.includes(t)) { if (I.issue && !(S.sait[I.touche || q.de] || []).includes(t)) ouvre(S, W, 'issue', { qui: q.a, a: q.de, info: t }, at, 'R3', eff); }
      else ouvre(S, W, 'secret', { qui: q.a, a: q.de, info: t }, at, 'R3', eff);
      if (!S.doute.includes(`${q.de}|${q.a}|${t}`)) { S.doute.push(`${q.de}|${q.a}|${t}`); eff.push({ r: 'R3', t: `${W.nom(q.de)} sent que ${low(W.nom(q.a))} lui cache quelque chose` }); }
      // R5 : l'attachement
      const mc = W.motif(q.a, 'cacher', t);
      if (mc) {
        const prev = ctx.steps.filter((s) => s.ok && s.x.qui === q.a && s.i < at).pop();
        const effort = ctx.maniere === 'coupe' ? 'il commence, s’arrête' : prev && prev.b === 'setait' && prev.jeu[0] && prev.jeu[0].sil >= 1500 && prev.jeu[0].look === 'away' ? `il ${prev.jeu[0].how}` : null;
        const conds = [[!!MOTIFS[mc.m].attache, `il cache par ${MOTIFS[mc.m].n}${MOTIFS[mc.m].attache ? '' : ' (pas la honte ni protéger quelqu’un)'}`], [S.public.includes(t), S.public.includes(t) ? 'le public sait ce qu’il cache' : 'le public ne sait pas ce qu’il cache'], [!!effort, effort ? `on voit l’effort : ${effort}` : 'on ne voit pas d’effort']];
        const ok = conds.every((c) => c[0]);
        eff.push({ r: 'R5', ok, conds, t: ok ? 'on s’attache : il veut et ne peut pas' : mc.m === 'strategie' ? 'pas d’attachement : il cache par stratégie, les yeux sur lui → son silence se lit comme une menace' : `pas d’attachement : ${conds.filter((c) => !c[0]).map((c) => c[1]).join(' ; ')}` });
      }
    }
  }
  // R9 : les témoins entendent ce qui se dit (sauf à voix basse)
  function temoins(S0, S, W, bid, x, ctx, eff) {
    const parle = ['laisseVoir', 'revele', 'repond', 'repondPour', 'demande', 'demandeComment', 'dit'];
    if (!parle.includes(bid)) return;
    const autour = S.present.filter((z) => ![x.qui, x.a, x.pour].includes(z) && !(bid === 'repond' && S0.question && z === S0.question.de));
    for (const z of autour) {
      if (x.ton === 'bas') { eff.push({ r: 'R9', t: `${W.nom(z)} n’entend pas : c’est dit à voix basse` }); continue; }
      const appris = [];
      const ent = (t) => { if (!(S.sait[z] || []).includes(t)) { learn(S, z, t); appris.push(t); } };
      const dire = (t) => { const I = W.info(t), touche = !!(I && (I.touche === z || I.sur === z));
        eff.push({ r: 'R9', t: `${W.nom(z)} entend, et apprend ${queI(W, t)}${touche ? ` — ça touche ${W.nom(z)} : la tension monte` : ''}`, touche }); };
      if (bid === 'laisseVoir') {
        const p = ctx.extra.pont;
        if (p && p.kind !== 'echo') ent(x.info); else if (!(S.sait[z] || []).includes(x.info)) eff.push({ r: 'R9', t: `${W.nom(z)} entend « ${p ? p.line : '…'} », sans comprendre` });
        appris.splice(0).forEach(dire);
        if ((S.sait[z] || []).includes(x.info) && !S.saitQue.includes(`${z}|${x.qui}|${x.info}`)) { S.saitQue.push(`${z}|${x.qui}|${x.info}`); eff.push({ r: 'R9', t: `${W.nom(z)} comprend que ${low(W.nom(x.qui))} sait ${queI(W, x.info)}` }); }
      }
      if (bid === 'revele') ent(x.info);
      if ((bid === 'repond' || bid === 'repondPour') && S0.question) { const q = S0.question; (q.comment ? q.trahit : [q.sur, ...q.trahit]).forEach((t) => ent(t)); }
      appris.forEach(dire);
    }
  }
  function regles(S0, S, W, bid, x, ctx) {
    const eff = [], at = ctx.i, neuf = S.public.filter((t) => !S0.public.includes(t));
    for (const t of neuf) eff.push({ r: 'R1', t: W.info(t) ? `le public apprend : ${W.info(t).v}` : `le public voit : ${nomI(W, t)}` });
    if (bid === 'laisseVoir') {
      const e = W.source(x.qui, x.info);
      if (e && S.public.includes(e.id)) eff.push({ r: 'R2', t: `ironie : le public sait comment (${low(W.nom(e.qui))} ${e.fait}) ; ${W.nom(x.a)}, non` });
      else ouvre(S, W, 'source', { qui: x.qui, a: x.a, info: x.info, evt: e ? e.id : null }, at, 'R2', eff);
      if (e) for (const r of e.revele || []) { const b = S.boucles.find((y) => !y.fermee && y.info === r && y.kind !== 'source'); if (b) { b.signes.push({ scene: S.scene, at, r: 'R2' }); eff.push({ r: 'R2', mv: 'relance', b: b.id, t: `${KIC[b.kind]} relancée : ${b.q}` }); } }
      eff.push({ r: 'R4', t: `${W.nom(x.a)} tique : ${low(W.nom(x.qui))} sait ${queI(W, x.info)}` });
    }
    if ((bid === 'esquive' || bid === 'part') && S0.question && S0.question.a === x.qui) retenue(S, W, S0.question, at, ctx, eff);
    if (bid === 'repond') eff.push({ r: 'R7', t: `${W.nom(S0.question.de)} a sa réponse : la question est fermée` });
    if (bid === 'repondPour') eff.push({ r: 'R10', t: `${W.nom(x.qui)} répond à la place de ${low(W.nom(x.pour))} : ce qu’il taisait est dit sans lui` });
    temoins(S0, S, W, bid, x, ctx, eff);
    // R6 : ce qui devient public ferme
    for (const t of neuf) {
      const E = W.evt(t);
      if (E) for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'source' && (y.evt === E.id || (y.qui === E.qui && (E.donne || []).includes(y.info))))) ferme(S, b, at, 'R6', `${low(W.nom(E.qui))} ${E.fait}`, eff);
      const I = W.info(t);
      if (I) for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'secret' && y.info === t)) {
        ferme(S, b, at, 'R6', 'le public le sait', eff);
        const tou = I.touche || b.a; if (I.issue && !(S.sait[tou] || []).includes(t)) ouvre(S, W, 'issue', { qui: b.qui, a: tou, info: t }, at, 'R6', eff);
      }
    }
    // R7 : la personne touchée l'apprend
    for (const b of S.boucles.filter((y) => !y.fermee && y.kind === 'issue')) { const I = W.info(b.info), tou = I.touche || b.a; if ((S.sait[tou] || []).includes(b.info)) ferme(S, b, at, 'R7', `${W.nom(tou)} le sait`, eff); }
    return eff;
  }
  // ce que le public tient à chaque instant : l'ironie (R8), la question qui attend, Q qui tique → la tension
  function lecture(S, W) {
    const ironie = W.infos.filter((I) => S.public.includes(I.id) && I.touche && S.present.includes(I.touche) && !(S.sait[I.touche] || []).includes(I.id)).map((I) => `le public sait ${I.que || 'que ' + I.v} ; ${W.nom(I.touche)}, non`);
    const tique = S.saitQue.filter((k) => { const [q, p] = k.split('|'); return S.present.includes(q) && S.present.includes(p) && S.tiques.includes(k); }).length;
    return { ironie, tension: (S.question ? 1 : 0) + ironie.length + tique, ouvertes: S.boucles.filter((b) => !b.fermee).map((b) => b.id) };
  }

  // ===================================================================== 7. LES TECHNIQUES : un motif sur la chaîne + ce qui lui donne un sens
  // execution : les pas, dans l'ordre. cle = le bloc qui la déclenche (on la cherche à partir de lui). opt = facultatif.
  // quand.perso / sens : les conditions de technique (pas de bloc : sans elles les blocs tombent quand même, mais sans le sens).
  // effets : les règles qu'on s'attend à voir tomber (ce qu'elles font est calculé). histoire : les règles de style qui restent.
  const TECHS = {
    ensaittrop: { n: 'Il en sait trop', nom: 'C', cat: 'soustexte', c: '#ffd60a', ok: false,
      roles: { P: 'celui qui sait', Q: 'l’autre', X: 'l’info sur Q' },
      quand: { histoire: [{ k: 'ouvrir', boucle: 'source', t: 'ouvrir 🔎 « comment P sait-il X ? »', by: 'C' }, { k: 'teaser', t: 'relancer ce que la source trahit (si elle est ouverte)', by: 'C' }],
        perso: [{ c: ['motif', 'P', 'fuir'], t: 'P a une raison de le laisser voir (maladresse, arrogance, semer le doute, tester, au fond il veut que ça se sache)', by: 'J' }] },
      requiert: [['sait', 'P', 'X'], ['sur', 'X', 'Q'], ['passe', 'X'], ['pasSaitQue', 'Q', 'P', 'X'], ['pasDit', 'X'], ['pont', 'Q', 'X']],
      execution: [{ b: ['joue', 'dit'], qui: 'Q', n: 'le déclencheur (ce qu’il fait ou dit)', ref: 'decl' }, { b: ['laisseVoir'], qui: 'P', a: 'Q', info: 'X', cle: true, n: 'il laisse voir qu’il sait' }, { b: ['demandeComment'], qui: 'Q', a: 'P', info: 'X', opt: true, n: 'Q remarque (« Comment vous savez ? »)' }],
      effets: ['R1', 'R2', 'R4', 'R9'], histoire: ['h1', 'h4'] },
    nepasrepondre: { n: 'Ne pas répondre', nom: 'J', cat: 'soustexte', c: '#ff7a6b', ok: false,
      roles: { P: 'celui qui ne répond pas', Q: 'celui qui demande', X: 'ce que la vraie réponse trahirait' },
      quand: { histoire: [{ k: 'teaser', t: 'teaser X', by: 'J' }, { k: 'ouvrir', boucle: 'secret', t: 'ouvrir ❓ sur X', by: 'J' }],
        perso: [{ c: ['motif', 'P', 'cacher', 'X'], t: 'P a une raison de cacher X (honte, protéger quelqu’un, stratégie, peur)', by: 'J' }, { c: ['motif', 'P', 'fuir'], t: 'P a aussi une raison de laisser fuir : sinon il mentirait sans accroc', by: 'J' },
          { c: ['pasDoute', 'Q', 'P', 'X'], t: 'Q ne sent pas déjà qu’on lui cache X', by: 'C-lu' }] },
      requiert: [['question', 'P'], ['sait', 'P', 'X']],
      execution: [{ b: ['demande', 'demandeComment'], qui: 'Q', a: 'P', n: 'la question (une autre technique peut la fournir)' }, { b: ['setait'], qui: 'P', opt: true, n: 'le silence' }, { b: ['esquive', 'part', '⟂'], qui: 'P', cle: true, n: 'la sortie (il esquive, il part, ou la scène coupe)' }],
      effets: ['R3', 'R5'], histoire: ['h1'] },
    unautre: { n: 'Un autre répond à sa place', nom: 'C', cat: 'soustexte', c: '#7ad7a0', ok: false,
      roles: { P: 'celui qui se tait', Z: 'celui qui répond à sa place', Q: 'celui qui demande', X: 'ce que P taisait' },
      quand: { histoire: [{ k: 'reveler', t: 'révéler X sans que P l’avoue', by: 'C' }],
        perso: [{ c: ['motif', 'P', 'cacher', 'X'], t: 'P a une raison de cacher X (sinon on ne lui vole rien)', by: 'C' }, { c: ['motif', 'Z', 'fuir'], t: 'Z a une raison de le dire (arrogance, maladresse, au fond il veut que ça se sache…)', by: 'C' }] },
      requiert: [['question', 'P'], ['saitRep', 'Z', 'P']],
      execution: [{ b: ['demande', 'demandeComment'], qui: 'Q', a: 'P', n: 'la question' }, { b: ['setait'], qui: 'P', opt: true, n: 'le silence' }, { b: ['repondPour'], qui: 'Z', pour: 'P', cle: true, n: 'un autre répond à sa place' }],
      effets: ['R1', 'R7', 'R9', 'R10'], histoire: ['h1'] },
  };
  const HIST = {
    h1: { by: 'C', t: 'la même technique, par la même personne, pas deux scènes de suite', test: (hist, sc, prevId, tech, r) => !!prevId && hist.some((h) => h.scene === prevId && h.tech === tech && h.P === r.P) },
    h4: { by: 'C', t: 'une réputation (un métier + un trait) sert une fois par histoire', test: (hist, sc, prevId, tech, r) => !!r.ref && hist.some((h) => h.ref === r.ref && h.scene !== sc) },
  };
  const ETAT_REMPLACE = { h2: 'pasSaitQue', h3: 'pasDoute' };   // les anciennes règles d'historique devenues des faits de l'état

  function reconnaitre(W, sc, steps, S0s, hist, prevId, fin) {
    const out = [];
    const condRes = (c, roles, S) => { const [id, ...a] = c; const r = CONDS[id].test(S, W, ...a.map((k) => roles[k] || k)); return { ok: r[0], t: r[1] || '', c: id }; };
    // Il en sait trop : à partir de chaque [laisse voir] qui tient
    steps.forEach((s) => {
      if (!s.ok || s.b !== 'laisseVoir') return;
      const T = TECHS.ensaittrop, roles = { P: s.x.qui, Q: s.x.a, X: s.x.info }, S = S0s[s.i];
      const at = [s.extra.decl, s.i], nx = steps.find((y) => y.ok && y.i > s.i && y.i <= s.i + 2 && y.b === 'demandeComment' && y.x.qui === roles.Q && y.x.info === roles.X);
      if (nx) at.push(nx.i);
      const conds = T.quand.perso.map((p) => ({ ...condRes(p.c, roles, S), n: p.t }));
      const ref = s.extra.pont && s.extra.pont.ref, r = { P: roles.P, ref };
      const hs = T.histoire.filter((h) => HIST[h].test(hist, sc.id, prevId, 'ensaittrop', r)).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `historique ${h}` }));
      out.push({ tech: 'ensaittrop', at, roles, conds: [...conds, ...hs], ok: conds.every((c) => c.ok) && !hs.length, ref, pont: s.extra.pont, ligne: s.jeu[0] && s.jeu[0].t });
    });
    // Ne pas répondre : à partir de chaque sortie sur une question qui l'attendait, ou de la scène qui coupe
    const sorties = steps.filter((s) => s.ok && (s.b === 'esquive' || s.b === 'part') && s.q0 && s.q0.a === s.x.qui).map((s) => ({ i: s.i, P: s.x.qui, q: s.q0, b: s.b }));
    if (fin && fin.q) sorties.push({ i: steps.length, P: fin.q.a, q: fin.q, b: '⟂' });
    for (const so of sorties) {
      const T = TECHS.nepasrepondre, qs = steps.filter((y) => y.ok && (y.b === 'demande' || y.b === 'demandeComment') && y.x.qui === so.q.de && y.x.a === so.P && y.i < so.i).pop();
      if (!qs) continue;
      if (so.b === '⟂' && !steps.some((y) => y.ok && y.b === 'setait' && y.x.qui === so.P && y.i > qs.i)) continue;   // la scène coupe sur son silence, pas sur rien
      const infos = so.q.trahit.filter((t) => W.info(t)), X = infos.find((t) => W.motif(so.P, 'cacher', t)) || infos[0] || so.q.sur;
      const roles = { P: so.P, Q: so.q.de, X }, S = S0s[qs.i];
      const at = [qs.i, ...steps.filter((y) => y.ok && y.b === 'setait' && y.x.qui === so.P && y.i > qs.i && y.i < so.i).map((y) => y.i), ...(so.i < steps.length ? [so.i] : [])];
      const conds = [{ ...condRes(['sait', 'P', 'X'], roles, S), n: 'P sait X' }, ...T.quand.perso.map((p) => ({ ...condRes(p.c, roles, S), n: p.t }))];
      const hs = T.histoire.filter((h) => HIST[h].test(hist, sc.id, prevId, 'nepasrepondre', { P: roles.P })).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `historique ${h}` }));
      out.push({ tech: 'nepasrepondre', at, roles, conds: [...conds, ...hs], ok: conds.every((c) => c.ok) && !hs.length, sortie: so.b === '⟂' ? 'la scène coupe' : so.b, question: qs.i, ligne: qs.jeu[qs.jeu.length - 1].t });
    }
    // Un autre répond à sa place : à partir de chaque [répond à la place de] qui tient
    steps.forEach((s) => {
      if (!s.ok || s.b !== 'repondPour' || !s.q0) return;
      const T = TECHS.unautre, q = s.q0, k = q.comment ? q.trahit : [q.sur], X = k.find((t) => W.info(t) && W.motif(s.x.pour, 'cacher', t)) || k.find((t) => W.info(t)) || k[0];
      const roles = { P: s.x.pour, Z: s.x.qui, Q: q.de, X }, S = S0s[s.i];
      const qs = steps.filter((y) => y.ok && (y.b === 'demande' || y.b === 'demandeComment') && y.x.a === roles.P && y.i < s.i).pop();
      const at = [...(qs ? [qs.i] : []), ...steps.filter((y) => y.ok && y.b === 'setait' && y.x.qui === roles.P && qs && y.i > qs.i && y.i < s.i).map((y) => y.i), s.i];
      const conds = T.quand.perso.map((p) => ({ ...condRes(p.c, roles, S), n: p.t }));
      const hs = T.histoire.filter((h) => HIST[h].test(hist, sc.id, prevId, 'unautre', { P: roles.P })).map((h) => ({ ok: false, c: h, t: HIST[h].t, n: `historique ${h}` }));
      out.push({ tech: 'unautre', at, roles, conds: [...conds, ...hs], ok: conds.every((c) => c.ok) && !hs.length, ligne: s.jeu[0] && s.jeu[0].t });
    });
    // le prétexte (une piste, C) : l'activité qu'on commence, qu'on rejoint, où l'on revient
    const pre = steps.filter((s) => s.ok && (['commence', 'propose', 'accepte'].includes(s.b) || (s.b === 'esquive' && s.maniere === 'retour') || s.b === 'joue')).map((s) => s.i);
    if (pre.length && steps.some((s) => s.ok && (s.b === 'propose' || (s.b === 'esquive' && s.maniere === 'retour')))) out.push({ tech: 'pretexte', at: pre, roles: {}, conds: [], ok: true, piste: true });
    return out;
  }

  // ===================================================================== 8. LES OBJECTIFS DE SCÈNE (le chapeau)
  // { k: 'montrer' | 'ouvrir' | 'teaser' | 'reveler', info, boucle? } : vérifiés sur les boucles et le public, à la fin de la scène.
  const OBJECTIFS = {
    montrer: { by: 'C', n: 'montrer', t: (W, o) => `le public apprend ${queI(W, o.info)}`, test: (S, W, o) => S.public.includes(o.info) },
    ouvrir: { by: 'J', n: 'ouvrir', t: (W, o) => `${KIC[o.boucle || 'secret']} ouvrir ${o.boucle === 'source' ? `« comment sait-il ${queI(W, o.info)} ? »` : `une boucle sur ${queI(W, o.info)}`}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && (!o.boucle || b.kind === o.boucle) && b.ouverte.scene === sid) },
    teaser: { by: 'J', n: 'teaser', t: (W, o) => `teaser ${queI(W, o.info)}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && b.kind !== 'source' && (b.ouverte.scene === sid || b.signes.some((x) => x.scene === sid))) },
    reveler: { by: 'J', n: 'révéler', t: (W, o) => `révéler ${o.boucle === 'source' ? `comment on sait ${queI(W, o.info)}` : queI(W, o.info)}`,
      test: (S, W, o, sid) => S.boucles.some((b) => b.info === o.info && (!o.boucle || b.kind === o.boucle) && b.fermee && b.fermee.scene === sid) || (!o.boucle && S.public.includes(o.info) && Object.values(S.sait).some((L) => L.includes(o.info))) },
  };
  const pourObjectif = (o) => Object.entries(TECHS).filter(([, T]) => T.quand && T.quand.histoire.some((h) => h.k === o.k && (!h.boucle || !o.boucle || h.boucle === o.boucle))).map(([k]) => k);

  // ===================================================================== 9. JOUER : des scènes liées, dans l'ordre, sur le même monde
  // scenes : [{ id, n, lieu, tu, la: [persos déjà là], humeurs?: { perso: émotion }, objectifs: [...],
  //            blocs: [{ b, s: { trou: valeur }, t?: réplique écrite à la main, j?: le jeu écrit à la main }] }]
  function jouer(seed, scenes) {
    const W = monde(seed); let P = etat0(W); const out = [];
    scenes.forEach((sc, si) => {
      const humeur = {}; for (const p of W.persos) humeur[p.id] = p.humeur || 'détendu'; Object.assign(humeur, sc.humeurs || {});
      const S = { ...clone(P), scene: sc.id, lieu: sc.lieu, tu: !!sc.tu, act: null, present: [...(sc.la || [])], propose: null, question: null, dits: [], tiques: [], humeur };
      const steps = [], S0s = [];
      (sc.blocs || []).forEach((bl, i) => {
        const B = BLOCS[bl.b], x = { ...(bl.s || {}) }; S0s[i] = clone(S);
        const base = { i, b: bl.b, x, ok: false, fails: [], jeu: [], effets: [], extra: {}, q0: S.question ? clone(S.question) : null, t: bl.t };
        if (!B) { steps.push({ ...base, fails: [{ c: '?', why: `bloc inconnu : ${bl.b}` }], S: snap(S, W) }); return; }
        const miss = Object.keys(B.slots).filter((k) => !(B.opt || []).includes(k) && (x[k] == null || x[k] === ''));
        if (miss.length) { steps.push({ ...base, fails: [{ c: 'trou', why: `à remplir : ${miss.map((k) => `${TYPES[B.slots[k]].ic} ${(B.lab && B.lab[k]) || k}`).join(', ')}` }], S: snap(S, W) }); return; }
        const ctx = { i, steps, extra: {}, sc, x };
        const pre = B.pre.map(([c, ...a]) => { const r = CONDS[c].test(S, W, ...a.map((k) => (k === '@' ? ctx : x[k]))); if (r[2]) Object.assign(ctx.extra, r[2]); return { c, a: a.filter((k) => k !== '@').map((k) => x[k]), ok: r[0], why: r[1] || '' }; });
        const fails = pre.filter((r) => !r.ok);
        if (fails.length) { steps.push({ ...base, fails, pre, extra: ctx.extra, S: snap(S, W) }); return; }
        const S0 = clone(S); let jeu = B.fait(S, W, x, ctx);
        if (bl.b === 'laisseVoir') S.tiques.push(`${x.a}|${x.qui}|${x.info}`);
        jeu = jeu.map((j) => humeurJ(S, j));
        if (x.ton) jeu = tonJ(jeu, x.ton);
        if (bl.t) { const by = bl.by || 'J', k = jeu.findIndex((j) => j.t != null); if (k >= 0) jeu[k] = { ...jeu[k], t: bl.t, by }; else if (jeu[0] && jeu[0].n) jeu[0] = { ...jeu[0], n: bl.t, by }; else if (jeu[0] && jeu[0].ins) jeu[0] = { ...jeu[0], ins: bl.t, by }; }
        if (bl.j) jeu[0] = { ...jeu[0], ...bl.j, by: bl.by || 'J' };   // le jeu écrit à la main (visage, manière, silence)
        const effets = regles(S0, S, W, bl.b, x, ctx);
        steps.push({ ...base, ok: true, pre, jeu, effets, extra: ctx.extra, maniere: ctx.maniere, S: snap(S, W) });
      });
      // la scène coupe : une question qui attend reste sans réponse (R3)
      const fin = { q: S.question ? clone(S.question) : null, effets: [] };
      if (S.question) { retenue(S, W, S.question, steps.length, { steps, maniere: 'coupe-scene' }, fin.effets); fin.effets.unshift({ r: 'R3', t: `la scène coupe : « ${S.question.t} » reste sans réponse` }); S.question = null; }
      const techs = reconnaitre(W, sc, steps, S0s, S.hist, si > 0 ? scenes[si - 1].id : null, fin);
      for (const t of techs.filter((x) => !x.piste)) S.hist.push({ n: S.hist.length + 1, scene: sc.id, tech: t.tech, P: t.roles.P, Q: t.roles.Q, X: t.roles.X, at: t.at, ok: t.ok, ref: t.ref || null, ligne: t.ligne || '' });
      const objectifs = (sc.objectifs || []).map((o) => ({ ...o, ok: !!(OBJECTIFS[o.k] && OBJECTIFS[o.k].test(S, W, o, sc.id)), t: OBJECTIFS[o.k] ? OBJECTIFS[o.k].t(W, o) : o.k, par: pourObjectif(o) }));
      out.push({ id: sc.id, n: sc.n, lieu: sc.lieu, steps, fin, techs, objectifs, S: snap(S, W) });
      P = {}; for (const k of PERSISTE) P[k] = clone(S[k]);
    });
    return { W, scenes: out, final: P };
  }
  function snap(S, W) { const s = clone({ present: S.present, act: S.act, question: S.question, sait: S.sait, saitQue: S.saitQue, doute: S.doute, public: S.public, boucles: S.boucles, tiques: S.tiques, humeur: S.humeur }); return { ...s, ...lecture(S, W) }; }

  // ===================================================================== 10. CE QU'UN TROU ACCEPTE, ICI (pour l'éditeur)
  // Pour un bloc à la position i d'une scène : chaque valeur possible du trou, ✓ ou ✗ avec la raison (on rejoue la chaîne avec elle).
  function essaiTrou(seed, scenes, si, bi, trou, valeur) {
    const sc2 = clone(scenes); const bl = sc2[si].blocs[bi]; bl.s = { ...(bl.s || {}), [trou]: valeur };
    const avant = jouer(seed, scenes.slice(0, si + 1)).scenes[si].steps, r = jouer(seed, sc2.slice(0, si + 1)), st = r.scenes[si].steps[bi];
    const casse = r.scenes[si].steps.filter((x) => x.i > bi && !x.ok && avant[x.i] && avant[x.i].ok).map((x) => ({ i: x.i, why: x.fails.map((f) => f.why).join(' · ') }));
    if (st.ok) return { ok: true, why: (st.pre || []).filter((p) => p.why).map((p) => p.why).join(' · '), casse };
    const f = st.fails.filter((x) => x.c !== 'trou'); return f.length ? { ok: false, why: f.map((x) => x.why).join(' · '), casse } : { ok: true, why: 'les autres trous restent à remplir', casse };
  }

  // ===================================================================== 11. LE MOTEUR PROPOSE (le planificateur des techniques)
  // d : { lieu, act, P, Q, Z?: [témoins là dès le début], ensemble?: tous là au début, tu, X (info sur Q, pour Il en sait trop),
  //       H (ce que P cache, pour Ne pas répondre), techs, geste?, replique?, maniere?, sortie?: 'esquive' | 'part' | 'coupe',
  //       repondPour?: qui répond à sa place, ton?: { bloc: ton }, ressent?: [{ qui, emotion, apres: bloc }], humeurs?, objectifs? }
  // Il construit la chaîne, la fait jouer au noyau, et dit ce qui manque s'il ne peut pas.
  function construire(seed, d, avant) {
    const W = monde(seed), blocs = [], why = [], tu = !!d.tu, A = W.act(d.act);
    const veut = (t) => (d.techs || ['ensaittrop', 'nepasrepondre']).includes(t);
    const Z = d.Z || [], la = [d.Q, ...Z];
    if (A && A.invite && !d.ensemble) blocs.push({ b: 'commence', s: { qui: d.Q, act: d.act } }, { b: 'arrive', s: { qui: d.P } }, { b: 'propose', s: { qui: d.P, a: d.Q } }, { b: 'accepte', s: { qui: d.Q } });
    else { la.push(d.P); if (d.act) blocs.push({ b: 'commence', s: { qui: d.Q, act: d.act } }); }
    let est = false;
    if (veut('ensaittrop') && d.X) {
      const I = W.info(d.X);
      if (I.sorte === 'identite') {
        const gs = Object.keys((A && A.comportements) || {}).map((g) => [g, pontDe(W, { info: d.X, act: d.act, geste: g, P: d.P, tu, sansAlts: true })]).filter(([, p]) => p.ok && !(d.refsUsees || []).includes(p.ref)).sort((a, b) => (a[1].kind === 'contraste' ? 0 : 1) - (b[1].kind === 'contraste' ? 0 : 1));
        const g = d.geste && d.geste !== 'auto' ? d.geste : gs[0] && gs[0][0];
        if (!g) why.push(`Il en sait trop : aucun geste de ${A ? A.n : 'cette scène'} ne corrèle avec « ${W.role(I.role).nu} » (il faut un trait réputé)`);
        else { blocs.push({ b: 'joue', s: { qui: d.Q, geste: g } }); est = true; }
      } else if (SORTES[I.sorte] && SORTES[I.sorte].ponts.length) {
        const R2 = { ...REPLIQUES, ...W.repliques }, rk = d.replique || Object.keys(R2).find((k) => R2[k].touche.some((a) => I.detail && I.detail[a]));
        if (!rk) why.push(`Il en sait trop : aucune phrase vague ne touche ce que ${low(W.nom(d.P))} sait (${Object.keys(I.detail || {}).join(', ') || 'pas de détail'})`);
        else { blocs.push({ b: 'dit', s: { qui: d.Q, a: d.P, replique: rk } }); est = true; }
      } else why.push(`Il en sait trop : « ${I.v} » est un secret, il ne passe pas par un détail`);
      if (est) blocs.push({ b: 'laisseVoir', s: { qui: d.P, a: d.Q, info: d.X } }, { b: 'demandeComment', s: { qui: d.Q, a: d.P, info: d.X } });
    }
    if ((veut('nepasrepondre') || veut('unautre')) && d.H) {
      if (!est) blocs.push({ b: 'demande', s: { qui: d.Q, a: d.P, info: d.H } });
      blocs.push({ b: 'setait', s: { qui: d.P } });
      if (d.repondPour) blocs.push({ b: 'repondPour', s: { qui: d.repondPour, pour: d.P } });
      else if (d.sortie === 'part') blocs.push({ b: 'part', s: { qui: d.P } });
      else if (d.sortie !== 'coupe') blocs.push({ b: 'esquive', s: { qui: d.P, maniere: d.maniere || 'auto' } });
    }
    if (d.ton) for (const bl of blocs) if (d.ton[bl.b]) bl.s.ton = d.ton[bl.b];
    for (const r of d.ressent || []) { const k = blocs.findIndex((bl) => bl.b === r.apres); blocs.splice(k < 0 ? blocs.length : k + 1, 0, { b: 'ressent', s: { qui: r.qui, emotion: r.emotion } }); }
    const sc = { id: d.id || 'essai', n: d.n || W.lieu(d.lieu).n, lieu: d.lieu, tu, la, humeurs: d.humeurs, blocs, objectifs: d.objectifs || [] };
    const r = jouer(seed, [...(avant || []), sc]), rs = r.scenes[r.scenes.length - 1];
    rs.steps.filter((s) => !s.ok).forEach((s) => why.push(`bloc ${s.i + 1} (${BLOCS[s.b].n.replace(/\{\w+\}/g, '…')}) : ${s.fails.map((f) => f.why).join(' · ')}`));
    rs.techs.filter((t) => !t.piste && !t.ok).forEach((t) => why.push(`${TECHS[t.tech].n} : ${t.conds.filter((c) => !c.ok).map((c) => c.t).join(' · ')}`));
    return { ok: !why.length && rs.techs.some((t) => !t.piste && t.ok), why, scene: sc, r: rs, W: r.W };
  }

  // ===================================================================== 12. ISOLER : la technique seule, en texte, pour la tester ailleurs
  function isoler(id) {
    const T = TECHS[id], L = [];
    const rolesTxt = Object.entries(T.roles).map(([k, v]) => `${k} = ${v}`).join(' · ');
    L.push(`TECHNIQUE : ${T.n} (catégorie Sous-texte)`, `Les rôles : ${rolesTxt}.`, '');
    L.push('UTILISER QUAND', ...T.quand.histoire.map((h) => `- Histoire : on veut ${h.t}.`), ...T.quand.perso.map((p) => `- Personnage : ${p.t}.`), '');
    L.push('REQUIERT (toutes ; sinon, ne pas l’utiliser)');
    T.requiert.forEach(([c, ...a], k) => L.push(`${k + 1}. ${up(condLabel(c, a.map((r) => `[${r}]`)))}.`));
    if (T.requiert.some((r) => r[0] === 'pont')) {
      L.push('   LE PONT : ce qui, juste avant, rend la réplique logique.',
        '   - Si X dit son métier : Q vient de faire un geste qui montre un trait, et on dit des gens de ce métier le CONTRAIRE (contraste, le plus fort) ou la MÊME chose (accord, plus faible).',
        '     Le lien doit être FORT : le trait est ce qu’on dit D’ABORD de ce métier (★★ ci-dessous), ET le geste le montre clairement (pas « il s’arrête » : il peut être fatigué). Sinon c’est un lien faible : ne pas le faire.',
        '     Si le geste ne montre aucun trait (« jouer bien », « avoir de la chance »), ou si on ne dit rien de ce métier sur ce trait : pas de pont, ne pas le faire.',
        '   - Si X est une habitude, un lien, un passé : Q vient de dire une chose vague (un temps, un lieu, une personne) ; P donne le détail exact, que Q n’a pas dit (l’écho).',
        '   - Si X est un secret : il ne passe pas par un détail. Ne pas le faire.',
        `   Réputations (★★ = ce qu’on en dit d’abord, ★ = aussi) : ${Object.values(ROLES).map((r) => `${r.nu} = ${Object.entries(r.rep).map(([t, s]) => `${TRAITS[t][s > 0 ? 0 : 1]} ${Math.abs(s) >= 2 ? '★★' : '★'}`).join(', ') || 'rien'}`).join(' ; ')}.`);
    }
    L.push('', 'EXÉCUTION (les blocs, dans l’ordre)');
    T.execution.forEach((e, k) => L.push(`${k + 1}. ${e.n}${e.opt ? ' (facultatif)' : ''}${e.cle ? ' ← le bloc clé' : ''}`));
    if (id === 'ensaittrop') L.push('   La réplique de P : une seule, courte. Sa forme et sa manière viennent de son motif de fuir (exemple : « Vous comptez vite »,', '   un comptable) :',
      ...Object.entries(MOTIFS).filter(([, m]) => m.cote === 'fuir').map(([k, m]) => `   - ${m.n} (${(m.dit && m.dit.how) || ''}) : contraste « ${FORMES.contraste[k].f('Vous misez gros', ROLES.comptable)} » · accord « ${FORMES.accord[k].f('Vous comptez vite', ROLES.comptable)} »`),
      '   Q : un silence (1,2 s ; 1,5 s s’il est anxieux), puis « Comment vous savez ça ? » (si X est son métier : « Je vous ai dit que j’étais [métier] ? »).');
    if (id === 'nepasrepondre') L.push('   Le silence vient tout de suite après la question. Sa durée et son regard viennent du motif de cacher : honte 1,8 s, baisse les yeux · protéger 1,6 s, regarde ailleurs · stratégie 2 s, les yeux sur lui · peur 1,5 s, regarde la porte.',
      '   La sortie : SI au fond il veut que ça se sache → « C’est… » / silence 0,9 s / « Laisse tomber. » ; SINON SI arrogance → « Et vous ? » ; SINON → il revient à l’activité (« Jouez. »), sans un mot sur la question. SI P est anxieux : « Euh… » avant. SI P ne peut pas partir (détenu, voiture qui roule) : pas de départ.');
    if (id === 'unautre') L.push('   Z dit la vérité en clair, à la place de P. Puis P regarde Z, un silence (1,3 s), le visage fermé.');
    L.push('   L’émotion de chacun change le jeu : en colère, les silences sont plus courts (×0,6) et la voix sèche ; triste, plus longs (×1,4), il détourne la tête ; épuisé ×1,5.');
    L.push('', 'EFFETS (ce que le public en tire ; on ne les écrit pas, ils arrivent si les blocs sont là)', ...T.effets.map((r) => `- ${REGLES[r].n} : ${REGLES[r].t}.`), '');
    L.push('NE PAS', ...T.histoire.map((h) => `- ${HIST[h].t}.`), ...(id === 'ensaittrop' ? ['- si Q sait déjà que P le sait (c’est arrivé avant) : ce n’est plus bizarre.', '- un lien faible (le geste peut se lire autrement, ou le trait n’est pas ce qu’on dit d’abord du métier).'] : id === 'nepasrepondre' ? ['- si Q sent déjà qu’on lui cache X : ne pas répondre une 2e fois, c’est avouer (on passe à la confrontation).'] : ['- si Z ne sait pas ce que P tait.']));
    return L.join('\n');
  }
  // le contexte d'une scène, en texte (ce qu'on donne avec la technique, et rien d'autre)
  function contexte(seed, d, avant) {
    const W = monde(seed), S = avant && avant.length ? jouer(seed, avant).final : etat0(W), L = [], A = d.act && W.act(d.act);
    const pers = [d.P, d.Q, ...(d.Z || [])].map((id) => { const p = W.perso(id), h = (d.humeurs && d.humeurs[id]) || p.humeur || 'détendu';
      return `- ${p.n}${p.role ? ` (${W.role(p.role).nu})` : ''}, ${h}${p.captif ? ', détenu (il ne peut pas partir)' : ''}${p.camp ? `, camp ${p.camp}` : ''}. Motifs : ${(p.motifs || []).map((m) => `${MOTIFS[m.m].cote === 'cacher' ? 'cacher' : 'laisser fuir'} : ${MOTIFS[m.m].n}${m.sur && W.info(m.sur) ? ` (sur : ${W.info(m.sur).v})` : ''}${parceQ(m.parce)}`).join(' ; ') || 'aucun'}.`; });
    L.push(`LIEU : ${W.lieu(d.lieu).n}${A ? ` · activité : ${A.n}` : ''} · ils se disent « ${d.tu ? 'tu' : 'vous'} ».`, 'PERSONNES :', ...pers, 'CE QUI EST VRAI :');
    for (const i of W.infos) L.push(`- ${i.v} (sorte : ${i.sorte}${i.detail ? ` ; détail exact : ${Object.values(i.detail).join(' / ')}` : ''}) — le savent : ${Object.keys(S.sait).filter((p) => S.sait[p].includes(i.id)).map((p) => W.nom(p)).join(', ') || 'personne'} ; le public : ${S.public.includes(i.id) ? 'le sait' : 'ne le sait pas'}.`);
    for (const e of W.events) L.push(`- Événement : ${W.nom(e.qui)} ${e.fait}${e.quand ? ` (${e.quand})` : ''}${e.trace ? ` ; trace : ${e.trace}` : ''} — le public : ${S.public.includes(e.id) ? 'l’a vu' : 'ne l’a pas vu'}.`);
    if (S.saitQue.length) L.push('DÉJÀ ARRIVÉ :', ...S.saitQue.map((k) => { const [q, p, x] = k.split('|'); return `- ${W.nom(q)} sait que ${low(W.nom(p))} sait ${queI(W, x)}.`; }));
    if (d.objectifs && d.objectifs.length) L.push('CE QUE LA SCÈNE DOIT FAIRE :', ...d.objectifs.map((o) => `- ${OBJECTIFS[o.k].t(W, o)}`));
    if (A && Object.keys(A.comportements || {}).length) L.push(`GESTES POSSIBLES DANS ${A.n.toUpperCase()} : ${Object.values(A.comportements).map((c) => `« ${c.dit} »${c.trait ? ` (${W.trait(c.trait[0])[c.trait[1] > 0 ? 0 : 1]}${c.net === 1 ? ', mais ambigu' : ''})` : ' (aucun trait)'}`).join(', ')}.`);
    return L.join('\n');
  }
  const CONSIGNE = 'TA TÂCHE : écris la scène (8 à 12 blocs) en utilisant cette technique, si elle s’applique ici. Un bloc par ligne : [qui] réplique ou action · (silence en secondes, regard, visage). Des répliques courtes, naturelles. Puis, en 2 lignes : quelle condition de REQUIERT tient, et pourquoi. Si la technique ne s’applique pas ici, ne l’écris pas : dis quelle condition manque et ce qui la ferait marcher.';
  function prompt(id, seed, d, avant) { return `${isoler(id)}\n\n—— LA SCÈNE ——\n${contexte(seed, d, avant)}\n\n${CONSIGNE}`; }

  // ===================================================================== 13. LE BANC D'ESSAI : beaucoup de cas, pour tester ailleurs
  // A. Au hasard : chaque cas part d'une scène où les deux techniques marchent, puis pose UN piège (ou aucun) : la condition qui
  // manque. B. Les situations (v2) : des cas écrits pour couvrir ce que Justin demande (ailleurs, des moments, des émotions, à
  // plusieurs, les variantes de chaque technique, des fusions, de nouveaux pièges). Chacun dit ce qu'il teste et ce qu'on attend.
  const PIEGES = {
    aucun: { by: 'C', n: 'aucun piège : les deux doivent marcher' },
    sansTrait: { by: 'J', n: 'le geste ne montre aucun trait (« jouer bien », « avoir de la chance »)', tech: 'ensaittrop' },
    sansReputation: { by: 'C', n: 'on ne dit rien de ce métier sur ce trait', tech: 'ensaittrop' },
    lienFaible: { by: 'J', n: 'un lien faible (« Vous savez vous arrêter », comptable)', tech: 'ensaittrop' },
    secret: { by: 'C', n: 'l’info est un secret : elle ne passe pas par un détail', tech: 'ensaittrop' },
    trajet: { by: 'C', n: 'passager en voiture, pas de geste : son métier ne peut pas sortir par la réputation', tech: 'ensaittrop' },
    echoVide: { by: 'C', n: 'la phrase de Q ne touche rien de ce que P sait', tech: 'ensaittrop' },
    sansSource: { by: 'C', n: 'rien ne dit comment P le sait', tech: 'ensaittrop' },
    dejaSu: { by: 'C', n: 'Q sait déjà que P le sait (c’est arrivé avant)', tech: 'ensaittrop' },
    sansFuir: { by: 'J', n: 'P n’a aucune raison de le laisser voir', tech: 'les deux' },
    sansCacher: { by: 'J', n: 'P n’a aucune raison de cacher ce que la réponse trahirait', tech: 'nepasrepondre' },
    dejaDoute: { by: 'C', n: 'Q sent déjà qu’on lui cache ça (2e fois)', tech: 'nepasrepondre' },
  };
  const PRENOMS = ['Alex', 'Nora', 'Malik', 'Inès', 'Paul', 'Léa', 'Samir', 'Claire', 'Hugo', 'Yasmine', 'Victor', 'Maud', 'Éli', 'Rosa'];
  const rnd = (seed) => { let a = (seed >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const LA_ID = [['parc', 'echecs'], ['taverne', 'des'], ['taverne', 'billard'], ['taverne', 'cartes'], ['table', 'repas'], ['toit', 'combat'], ['voiture', 'conduite'], ['station', 'garde'], ['station', 'reparation']];
  const LA_ECHO = [['parc', 'echecs'], ['taverne', 'des'], ['voiture', 'trajet'], ['taverne', 'billard'], ['table', 'repas'], ['parloir', 'parloir'], ['station', 'reparation']];
  let COMBOS = null;
  function combos() {
    if (COMBOS) return COMBOS;
    const W0 = monde({ infos: [{ id: 'x', sur: 'q', sorte: 'identite', role: 'pharmacien' }] }); COMBOS = [];
    for (const [l, a] of LA_ID) for (const r of Object.keys(ROLES)) for (const g of Object.keys(ACTS[a].comportements)) {
      W0.info('x').role = r; const p = pontDe(W0, { info: 'x', act: a, geste: g, sansAlts: true });
      COMBOS.push({ l, a, r, g, ok: p.ok, faible: !!p.faible, sansTrait: !ACTS[a].comportements[g].trait });
    }
    return COMBOS;
  }
  function unCas(R, k, piege) {
    const pick = (L) => L[Math.floor(R() * L.length)], names = [...PRENOMS].sort(() => R() - 0.5), Pn = names[0], Qn = names[1];
    const fuir = pick(['maladresse', 'arrogance', 'doute', 'tester', 'besoin']), cache = pick(['honte', 'proteger', 'strategie', 'peur']);
    // la base : une sorte d'info, un lieu, un déclencheur qui marche
    const sorte = piege === 'secret' ? 'secret' : piege === 'echoVide' ? pick(['passe', 'lien']) : ['sansTrait', 'sansReputation', 'trajet', 'lienFaible'].includes(piege) ? 'identite' : pick(['identite', 'identite', 'passe', 'lien']);
    let lieu, act, role, geste = null, replique = null;
    if (sorte === 'identite') {
      if (piege === 'trajet') { lieu = 'voiture'; act = 'trajet'; role = pick(Object.keys(ROLES)); }
      else {
        const C = combos(), bon = piege === 'sansTrait' ? C.filter((c) => c.sansTrait) : piege === 'sansReputation' ? C.filter((c) => !c.ok && !c.sansTrait && !c.faible) : piege === 'lienFaible' ? C.filter((c) => c.faible) : C.filter((c) => c.ok);
        const c = pick(bon); lieu = c.l; act = c.a; role = c.r; geste = c.g;
      }
    } else { [lieu, act] = pick(LA_ECHO); role = pick(Object.keys(ROLES)); }
    const det = sorte === 'passe' ? { temps: pick(['Dix ans.', 'Depuis l’hiver.', 'Trois étés.']) } : sorte === 'lien' ? { personne: pick(['Votre sœur.', 'Sa femme.', 'Le petit.']), temps: pick(['Le jeudi.', 'Tous les soirs.']) } : null;
    if (sorte === 'passe' || sorte === 'lien') replique = piege === 'echoVide' ? 'beau' : Object.keys(REPLIQUES).find((r) => REPLIQUES[r].touche.some((a) => det[a]));
    const X = { id: 'x', sur: 'q', sorte, role: sorte === 'identite' ? role : undefined, detail: det || undefined,
      v: sorte === 'identite' ? `${Qn} est ${ROLES[role].nu}` : sorte === 'passe' ? `${Qn} a vécu ici, avant` : sorte === 'lien' ? `${Qn} voit quelqu’un en cachette` : `${Qn} a fait quelque chose de grave` };
    X.que = `que ${X.v}`;
    const H = { id: 'h', sur: 'p', sorte: 'secret', qDirect: 'On se connaît ?', v: `${Pn} a une raison de surveiller ${Qn}`, que: `que ${Pn} a une raison de surveiller ${Qn}`, q: `Pourquoi ${Pn} s’intéresse-t-il à ${Qn} ?`, issue: `${Qn} va-t-il comprendre ?`, touche: 'q' };
    const motifs = [...(piege === 'sansCacher' ? [] : [{ m: cache, sur: 'h', parce: pick(['il ne peut pas le dire', 'ça le perdrait', 'il a promis']) }]), ...(piege === 'sansFuir' ? [] : [{ m: fuir, parce: pick(['ça lui échappe', 'il veut voir sa tête', 'il ne supporte plus de se taire']) }])];
    const seed = { persos: [{ id: 'p', n: Pn, humeur: pick(['détendu', 'anxieux', 'froid']), motifs }, { id: 'q', n: Qn, humeur: pick(['détendu', 'anxieux']), role: sorte === 'identite' ? role : undefined, motifs: [] }],
      infos: [X, H], events: piege === 'sansSource' ? [] : [{ id: 'e', qui: 'p', fait: pick(['l’a suivi un soir', 'a lu son nom dans un dossier', 'l’a vu là-bas, il y a longtemps']), donne: ['x'], revele: ['h'], trace: pick(['une photo dans sa poche', 'le dossier, sur son bureau', null]), public: R() < 0.3 ? 'avant' : null }],
      saitQue: piege === 'dejaSu' ? ['q|p|x'] : [], doute: piege === 'dejaDoute' ? ['q|p|h'] : [] };
    const d = { id: `e${k + 1}`, lieu, act, P: 'p', Q: 'q', tu: R() < 0.4, X: 'x', H: 'h', geste: geste || 'auto', replique, techs: ['ensaittrop', 'nepasrepondre'], objectifs: [{ k: 'ouvrir', boucle: 'source', info: 'x' }, { k: 'teaser', info: 'h' }] };
    // le geste : on force celui du piège (le planificateur choisirait sinon un geste qui marche)
    const c = construire(seed, d);
    const est = c.r.techs.find((t) => t.tech === 'ensaittrop'), npr = c.r.techs.find((t) => t.tech === 'nepasrepondre');
    return { id: d.id, g: 'hasard', piege, seed, d, ok: c.ok, attendu: { ensaittrop: !!(est && est.ok), nepasrepondre: !!(npr && npr.ok) }, why: c.why, scene: c.scene, r: c.r,
      varie: { lieu, act, role, sorte, geste, fuir: piege === 'sansFuir' ? null : fuir, cache: piege === 'sansCacher' ? null : cache } };
  }
  function essais(n, graine) {
    const R = rnd(graine || 1), P = Object.keys(PIEGES), out = [];
    for (let k = 0; k < n; k++) out.push(unCas(R, k, k % 2 === 0 ? 'aucun' : P[1 + Math.floor(R() * (P.length - 1))]));
    return out;
  }

  // ---- B. Les situations (v2). o : { id, g, n, teste, lieu, act, P, Q, Z?, X?, H?, source?, trace?, geste?, replique?, repliques?,
  // tu?, techs?, sortie?, maniere?, ton?, ressent?, repondPour?, humeurs?, ensemble?, saitQue?, doute?, sansSource?,
  // attend: { ensaittrop?, nepasrepondre?, unautre?, casse?: condition qui doit refuser un bloc, ligne?: une réplique attendue } }
  // P, Q, Z : { n, role?, humeur?, fuir?, cache?, captif?, camp?, sait?: [infos] } (ids : p, q, z1, z2…)
  const GROUPES = {
    ailleurs: { n: '🌍 Ailleurs', t: 'd’autres lieux : sci-fi, prison, un toit, une voiture, une table' },
    moments: { n: '⏱️ Des moments', t: 'le climax, un deuil, après une dispute' },
    emotions: { n: '🌡️ Des émotions', t: 'la même scène, une autre humeur : ce qui change à l’écran' },
    plusieurs: { n: '👥 À plusieurs', t: '3 personnes, 2 contre 2 : qui entend quoi (R9)' },
    vEst: { n: '🔍 Il en sait trop : ses variantes', t: 'contre / comme sa réputation × 5 motifs de fuir · l’écho × 3 sortes' },
    vNpr: { n: '🤐 Ne pas répondre : ses variantes', t: '4 motifs de cacher × les sorties (revient, renvoie, coupe, part, la scène coupe)' },
    fusions: { n: '🔗 Fusions', t: 'deux techniques sur la même chaîne' },
    pieges: { n: '🪤 Pièges (nouveaux)', t: 'ce qui doit être refusé, avec la raison' },
  };
  const SIT = [
    // 🌍 Ailleurs
    { id: 's-scifi', g: 'ailleurs', n: 'Sci-fi : le quart, sur la passerelle', teste: 'un métier du monde (pilote), une activité sans jeu de table (le quart) ; l’accord ; la sortie revient au quart',
      lieu: 'station', act: 'garde', P: { n: 'Ivo', humeur: 'froid', fuir: 'tester', cache: 'strategie' }, Q: { n: 'Ren', role: 'pilote' },
      X: { sorte: 'identite', role: 'pilote', v: 'Ren était pilote de chasse' }, geste: 'manoeuvre', source: 'a lu son dossier militaire', trace: 'le dossier « Ren, ex-pilote », ouvert sur sa console',
      H: { v: 'Ivo est là pour ramener Ren devant le tribunal militaire', q: 'Pourquoi Ivo surveille-t-il Ren ?', issue: 'Ren va-t-il comprendre qu’on vient le chercher ?' },
      attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Vous manœuvrez sans regarder les commandes. Ça se voit, que vous êtes pilote.' } },
    { id: 's-scifi2', g: 'ailleurs', n: 'Sci-fi : réparer le réacteur (l’écho)', teste: 'l’écho sur un lieu inventé par le monde ; la maladresse (il se rend compte) ; la honte',
      lieu: 'station', act: 'reparation', P: { n: 'Oda', fuir: 'maladresse', cache: 'honte' }, Q: { n: 'Kas' },
      X: { sorte: 'passe', v: 'Kas a vécu sur Kepler-4, avant la quarantaine', detail: { lieu: 'Kepler-4.' } }, repliques: { station: { t: 'J’ai connu une station comme celle-là, avant.', touche: ['lieu'] } }, replique: 'station',
      source: 'a lu la liste des rescapés de Kepler-4', H: { v: 'Oda a signé l’ordre de quarantaine de Kepler-4', q: 'Qu’est-ce qu’Oda a fait à Kepler-4 ?', issue: 'Kas va-t-il apprendre qui a signé ?' },
      attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Kepler-4.' } },
    { id: 's-prison', g: 'ailleurs', n: 'Prison : le parloir (lui dedans, elle dehors)', teste: 'l’écho sur une personne (« Votre fille. ») ; protéger quelqu’un ; la sortie coupe (au fond, elle veut le dire)',
      lieu: 'parloir', act: 'parloir', P: { n: 'Maître Duval', fuir: 'besoin', cache: 'proteger' }, Q: { n: 'Tony', captif: true, humeur: 'froid' },
      X: { sorte: 'lien', v: 'Tony a une fille, qu’il cache à tout le monde', detail: { personne: 'Votre fille.' } }, replique: 'personne',
      source: 'a rencontré sa fille, la semaine dernière', trace: 'une photo d’enfant, glissée dans le dossier', H: { v: 'Duval a vu la fille de Tony : elle a besoin de lui', q: 'Que sait Duval de la fille de Tony ?', issue: 'Tony va-t-il apprendre que sa fille le cherche ?' },
      attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Votre fille.' } },
    { id: 's-combat', g: 'ailleurs', n: 'Un combat, sur le toit', teste: 'un geste de combat ; l’arrogance (« L’avantage d’être pompier ») ; Q se met en colère (le bloc 🌡️) ; la sortie renvoie',
      lieu: 'toit', act: 'combat', tu: true, P: { n: 'Vic', fuir: 'arrogance', cache: 'strategie' }, Q: { n: 'Sam', role: 'pompier' },
      X: { sorte: 'identite', role: 'pompier', v: 'Sam est pompier' }, geste: 'fonce', source: 'l’a vu sortir de la caserne', H: { v: 'Vic sait qui a mis le feu à l’entrepôt', q: 'Que sait Vic de l’incendie ?', issue: 'Sam va-t-il apprendre qui a mis le feu ?' },
      ressent: [{ qui: 'q', emotion: 'en colère', apres: 'laisseVoir' }], attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Tu fonces. L’avantage d’être pompier, j’imagine.' } },
    { id: 's-conduite', g: 'ailleurs', n: 'En voiture : elle conduit', teste: 'conduire (des gestes) ≠ être passager (aucun) ; contre sa réputation ; personne ne part d’une voiture qui roule',
      lieu: 'voiture', act: 'conduite', P: { n: 'Nora', fuir: 'doute', cache: 'peur' }, Q: { n: 'Hugo', role: 'pharmacien' },
      X: { sorte: 'identite', role: 'pharmacien', v: 'Hugo est pharmacien' }, geste: 'feu', source: 'l’a vu derrière son comptoir', H: { v: 'Nora a reçu des menaces à cause de Hugo', q: 'De quoi Nora a-t-elle peur ?', issue: 'Hugo va-t-il l’apprendre ?' },
      attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Vous grillez les feux, pour un pharmacien.' } },
    // ⏱️ Des moments
    { id: 's-climax', g: 'moments', n: 'Le climax : après le combat, la vraie question', teste: 'la question qui compte (« Qui t’as payé ? »), Q en colère : silences courts ; P épuisé, puis triste (🌡️) ; il commence, s’arrête',
      lieu: 'toit', act: 'combat', tu: true, techs: ['nepasrepondre'], P: { n: 'Vic', humeur: 'épuisé', fuir: 'besoin', cache: 'proteger' }, Q: { n: 'Sam', humeur: 'en colère' },
      H: { v: 'Vic a couvert le frère de Sam', qDirect: { tu: 'Qui t’as payé ?', vous: 'Qui vous a payé ?' }, q: 'Qui Vic protège-t-il ?', issue: 'Sam va-t-il apprendre que c’était son frère ?' },
      ressent: [{ qui: 'p', emotion: 'triste', apres: 'demande' }], attend: { nepasrepondre: true } },
    { id: 's-deuil', g: 'moments', n: 'Un deuil : le repas d’après', teste: 'triste : des silences longs (×1,4) ; la honte ; il revient au repas',
      lieu: 'table', act: 'repas', ensemble: true, techs: ['nepasrepondre'], P: { n: 'Léa', humeur: 'triste', fuir: 'doute', cache: 'honte' }, Q: { n: 'Paul', humeur: 'triste' },
      H: { v: 'Léa n’était pas à l’hôpital le dernier soir', qDirect: { vous: 'Vous étiez où, ce soir-là ?', tu: 'T’étais où, ce soir-là ?' }, q: 'Où était Léa, le dernier soir ?', issue: 'Paul va-t-il apprendre qu’elle n’y était pas ?' },
      tu: true, attend: { nepasrepondre: true } },
    { id: 's-dispute', g: 'moments', n: 'Après une dispute : la question sèche', teste: 'le ton (🎭 sec) sur la question ; P anxieux : « Euh… » ; il renvoie la question',
      lieu: 'table', act: 'repas', ensemble: true, tu: true, techs: ['nepasrepondre'], P: { n: 'Malik', humeur: 'anxieux', fuir: 'arrogance', cache: 'peur' }, Q: { n: 'Inès', humeur: 'en colère' },
      H: { v: 'Malik doit de l’argent à des gens dangereux', qDirect: { tu: 'C’était qui, au téléphone ?', vous: 'C’était qui, au téléphone ?' }, q: 'Qui appelle Malik ?', issue: 'Inès va-t-elle apprendre pour la dette ?' },
      ton: { demande: 'sec' }, attend: { nepasrepondre: true } },
    // 🌡️ Des émotions : la même scène (le parc), une autre humeur pour P
    ...['détendu', 'anxieux', 'en colère', 'triste', 'euphorique'].map((h, k) => ({ id: `s-emo${k + 1}`, g: 'emotions', n: `Le parc · P ${h}`, teste: `la même chaîne ; P ${h} : ${EMOTIONS[h].sil !== 1 ? `silences ×${String(EMOTIONS[h].sil).replace('.', ',')}` : 'mêmes silences'}, visage ${EMOTIONS[h].face}${EMOTIONS[h].voix ? `, voix ${EMOTIONS[h].voix}` : ''}${h === 'anxieux' ? ', « Euh… »' : ''}`,
      lieu: 'parc', act: 'echecs', P: { n: 'Paul', humeur: h, fuir: 'doute', cache: 'honte' }, Q: { n: 'Léa', role: 'pharmacien' }, X: { sorte: 'identite', role: 'pharmacien', v: 'Léa est pharmacienne' }, geste: 'attaque',
      source: 'l’a suivie jusqu’à sa pharmacie', trace: 'sa voiture, garée en face de la pharmacie', H: { v: 'Paul est le frère de l’homme qu’elle a renversé', q: 'Qui est Paul ?', issue: 'Léa va-t-elle comprendre qui il est ?' },
      attend: { ensaittrop: true, nepasrepondre: true } })),
    // 👥 À plusieurs
    { id: 's-trois', g: 'plusieurs', n: '3 personnes : le repas avec Inès', teste: 'R9 : Inès entend « comptable » ; ça la touche (il lui a dit qu’il était musicien) ; l’accord par tester',
      lieu: 'table', act: 'repas', ensemble: true, P: { n: 'Claire', fuir: 'tester', cache: 'proteger' }, Q: { n: 'Marc', role: 'comptable' }, Z: [{ n: 'Inès' }],
      X: { sorte: 'identite', role: 'comptable', v: 'Marc est comptable (il a dit à Inès qu’il était musicien)', touche: 'z1' }, geste: 'coupe', source: 'a travaillé dans le même immeuble que lui',
      H: { v: 'Claire est la sœur de l’ex de Marc', q: 'Qui est Claire pour Marc ?', issue: 'Marc va-t-il la reconnaître ?' }, attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Vous coupez tout en morceaux égaux. Ça se voit, que vous êtes comptable.' } },
    { id: 's-groupes', g: 'plusieurs', n: '2 contre 2, aux cartes', teste: 'deux camps ; l’arrogance (« L’avantage d’être avocat ») ; Maud, sa partenaire, entend (elle le croyait prof)',
      lieu: 'taverne', act: 'cartes', ensemble: true, P: { n: 'Malik', fuir: 'arrogance', cache: 'strategie', camp: 'a' }, Z: [{ n: 'Rosa', camp: 'a' }, { n: 'Maud', camp: 'b' }], Q: { n: 'Victor', role: 'avocat', camp: 'b' },
      X: { sorte: 'identite', role: 'avocat', v: 'Victor est avocat (il a dit à Maud qu’il était prof)', touche: 'z2' }, geste: 'bluffe', source: 'l’a vu plaider, il y a un an',
      H: { v: 'Malik a perdu un procès contre Victor', q: 'Que veut Malik à Victor ?', issue: 'Victor va-t-il le reconnaître ?' }, attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Vous bluffez bien. L’avantage d’être avocat, j’imagine.' } },
    { id: 's-basse', g: 'plusieurs', n: '3 personnes : à voix basse', teste: 'le ton 🎭 à voix basse : Éli, là, n’entend pas (R9) ; comme sa réputation, par le doute',
      lieu: 'taverne', act: 'billard', ensemble: true, techs: ['ensaittrop'], P: { n: 'Yasmine', fuir: 'doute', cache: 'strategie' }, Q: { n: 'Hugo', role: 'chirurgien' }, Z: [{ n: 'Éli' }],
      X: { sorte: 'identite', role: 'chirurgien', v: 'Hugo est chirurgien', touche: 'z1' }, geste: 'vise', source: 'l’a vu à l’hôpital', H: { v: 'Yasmine enquête sur Hugo' }, ton: { laisseVoir: 'bas' },
      attend: { ensaittrop: true, ligne: 'Vous visez bien. Comme au bloc ?' } },
    // 🔍 Il en sait trop : ses variantes (5 motifs × contre / comme) + l'écho (3 sortes)
    ...[
      ['contraste', 'doute', 'parc', 'echecs', 'pharmacien', 'attaque', 'Vous prenez des risques, pour un pharmacien.'],
      ['contraste', 'arrogance', 'taverne', 'des', 'comptable', 'mise', 'Vous misez gros. On vous apprend pas ça, au bureau.'],
      ['contraste', 'maladresse', 'voiture', 'conduite', 'pharmacien', 'feu', 'Vous grillez les feux. C’est rare, pour un pharmacien.'],
      ['contraste', 'tester', 'parc', 'echecs', 'prof', 'vite', 'Vous jouez vite. Vous êtes sûr d’être prof ?'],
      ['contraste', 'besoin', 'taverne', 'billard', 'comptable', 'tente', 'Vous tentez l’impossible. Vous êtes pas un comptable comme les autres.'],
      ['accord', 'doute', 'taverne', 'billard', 'chirurgien', 'vise', 'Vous visez bien. Comme au bloc ?'],
      ['accord', 'arrogance', 'taverne', 'des', 'comptable', 'compte', 'Vous comptez vite. L’avantage d’être comptable, j’imagine.'],
      ['accord', 'maladresse', 'station', 'reparation', 'ingenieur', 'serre', 'Vous serrez chaque vis au quart de tour. Normal, pour un ingénieur.'],
      ['accord', 'tester', 'table', 'repas', 'infirmier', 'sert', 'Vous servez tout le monde avant vous. Ça se voit, que vous êtes infirmier.'],
      ['accord', 'besoin', 'toit', 'combat', 'soldat', 'garde', 'Vous gardez la garde haute. À l’armée, vous devez être bon.'],
    ].map(([kind, fuir, lieu, act, role, geste, ligne], k) => ({ id: `s-v${k + 1}`, g: 'vEst', n: `${kind === 'contraste' ? 'Contre' : 'Comme'} sa réputation · ${MOTIFS[fuir].n}`, teste: `${ACTS[act].n} · ${ROLES[role].nu} · « ${ACTS[act].comportements[geste].dit} »${fuir === 'arrogance' && kind === 'accord' ? ' (ton exemple : « perks to be an accountant »)' : ''}`,
      lieu, act, techs: ['ensaittrop'], P: { n: PRENOMS[k % PRENOMS.length], fuir }, Q: { n: PRENOMS[(k + 5) % PRENOMS.length], role }, X: { sorte: 'identite', role, v: `${PRENOMS[(k + 5) % PRENOMS.length]} est ${ROLES[role].nu}` }, geste,
      source: 'l’a vu au travail', H: null, attend: { ensaittrop: true, ligne } })),
    { id: 's-echo1', g: 'vEst', n: 'L’écho · une habitude', teste: 'il finit sa phrase : un temps (« Le vendredi. »)', lieu: 'taverne', act: 'des', techs: ['ensaittrop'], P: { n: 'Rosa', fuir: 'tester' }, Q: { n: 'Samir' },
      X: { sorte: 'habitude', v: 'Samir joue ici tous les vendredis', detail: { temps: 'Le vendredi.' } }, replique: 'semaine', source: 'l’a vu ici, chaque vendredi', H: null, attend: { ensaittrop: true, ligne: 'Le vendredi.' } },
    { id: 's-echo2', g: 'vEst', n: 'L’écho · un lien', teste: 'une personne (« Votre sœur. »)', lieu: 'parc', act: 'echecs', techs: ['ensaittrop'], P: { n: 'Victor', fuir: 'besoin' }, Q: { n: 'Nora' },
      X: { sorte: 'lien', v: 'Nora a appris les échecs avec sa sœur, morte depuis', detail: { personne: 'Votre sœur.' } }, replique: 'appris', source: 'a connu sa sœur', H: null, attend: { ensaittrop: true, ligne: 'Votre sœur.' } },
    { id: 's-echo3', g: 'vEst', n: 'L’écho · un passé', teste: 'un lieu (« Marseille. »)', lieu: 'voiture', act: 'trajet', techs: ['ensaittrop'], P: { n: 'Claire', fuir: 'arrogance' }, Q: { n: 'Alex' },
      X: { sorte: 'passe', v: 'Alex a vécu à Marseille, sous un autre nom', detail: { lieu: 'Marseille.' } }, replique: 'ville', source: 'a vu son ancien nom dans un registre', H: null, attend: { ensaittrop: true, ligne: 'Marseille.' } },
    // 🤐 Ne pas répondre : ses variantes
    ...[
      ['honte', 'doute', 'auto', null, 'table', 'repas', 'il revient au repas'],
      ['proteger', 'besoin', 'auto', null, 'parc', 'echecs', 'il commence, s’arrête'],
      ['strategie', 'arrogance', 'auto', null, 'taverne', 'cartes', 'il renvoie la question'],
      ['peur', 'tester', 'retour', 'part', 'taverne', 'des', 'il part'],
      ['honte', 'maladresse', 'retour', 'coupe', 'toit', 'combat', 'la scène coupe sur son silence'],
      ['peur', 'doute', 'auto', 'part', 'voiture', 'conduite', 'il voudrait partir : la voiture roule'],
    ].map(([cache, fuir, maniere, sortie, lieu, act, sort], k) => ({ id: `s-n${k + 1}`, g: 'vNpr', n: `${up(MOTIFS[cache].n)} · ${sort}`, teste: `le silence de ${MOTIFS[cache].n} (${(MOTIFS[cache].jeu.sil / 1000).toString().replace('.', ',')} s, ${MOTIFS[cache].jeu.regard}) ; la sortie : ${sort}`,
      lieu, act, ensemble: true, techs: ['nepasrepondre'], P: { n: PRENOMS[(k + 3) % PRENOMS.length], fuir, cache, humeur: k === 0 ? 'anxieux' : 'détendu' }, Q: { n: PRENOMS[(k + 9) % PRENOMS.length] },
      H: { v: 'il a menti sur la nuit de l’accident', qDirect: { vous: 'Vous étiez où, ce soir-là ?', tu: 'T’étais où, ce soir-là ?' }, q: 'Où était-il, la nuit de l’accident ?', issue: 'va-t-elle l’apprendre ?' }, maniere, sortie,
      attend: lieu === 'voiture' ? { nepasrepondre: true, casse: 'sortir' } : { nepasrepondre: true } })),
    // 🔗 Fusions
    { id: 's-f1', g: 'fusions', n: 'Il en sait trop → sa question → Ne pas répondre', teste: 'la question de Ne pas répondre vient d’Il en sait trop (« Comment vous savez ? ») : ce qu’il tait, c’est comment il sait',
      lieu: 'taverne', act: 'des', P: { n: 'Ray', fuir: 'doute', cache: 'honte' }, Q: { n: 'Justin', role: 'comptable' }, X: { sorte: 'identite', role: 'comptable', v: 'Justin est comptable' }, geste: 'mise',
      source: 'était au procès où Justin a témoigné', H: { v: 'Ray était au procès de son frère', q: 'Pourquoi Ray connaît-il Justin ?', issue: 'Justin va-t-il le reconnaître ?' }, attend: { ensaittrop: true, nepasrepondre: true } },
    { id: 's-f2', g: 'fusions', n: 'Ne pas répondre → un autre répond à sa place', teste: 'Théo se tait ; Jules répond pour lui (R10) ; Sam l’apprend (R7)',
      lieu: 'taverne', act: 'billard', ensemble: true, techs: ['unautre'], P: { n: 'Théo', fuir: 'besoin', cache: 'honte' }, Q: { n: 'Sam' }, Z: [{ n: 'Jules', fuir: 'arrogance', sait: ['h'] }], repondPour: 'z1', tu: true,
      H: { v: 'Théo a perdu son boulot il y a deux mois', qDirect: { tu: 'Ça va, le boulot ?', vous: 'Ça va, le travail ?' }, clair: 'Il a perdu son boulot. Il y a deux mois.', q: 'Qu’est-ce que Théo cache ?', issue: 'Sam va-t-il l’apprendre ?' },
      attend: { unautre: true } },
    { id: 's-f3', g: 'fusions', n: 'L’écho + Ne pas répondre + la colère', teste: 'trois blocs de natures différentes : l’écho, le silence, l’émotion qui monte (🌡️) ; la scène coupe',
      lieu: 'table', act: 'repas', ensemble: true, tu: true, P: { n: 'Maud', fuir: 'doute', cache: 'proteger' }, Q: { n: 'Hugo' }, X: { sorte: 'lien', v: 'Hugo voit quelqu’un, le jeudi', detail: { temps: 'Le jeudi.' } }, replique: 'semaine',
      source: 'l’a vu entrer chez elle', H: { v: 'Maud protège sa sœur, avec qui Hugo la trompe', q: 'Qui Maud protège-t-elle ?', issue: 'Hugo va-t-il comprendre qu’elle sait ?' },
      ressent: [{ qui: 'q', emotion: 'en colère', apres: 'laisseVoir' }], sortie: 'coupe', attend: { ensaittrop: true, nepasrepondre: true, ligne: 'Le jeudi.' } },
    // 🪤 Pièges (nouveaux)
    { id: 's-p1', g: 'pieges', n: 'Lien faible : « Vous savez vous arrêter », comptable', teste: 'ton exemple : le geste peut se lire autrement, et prudent n’est pas ce qu’on dit d’abord des comptables',
      lieu: 'taverne', act: 'des', techs: ['ensaittrop'], P: { n: 'Ray', fuir: 'doute' }, Q: { n: 'Justin', role: 'comptable' }, X: { sorte: 'identite', role: 'comptable', v: 'Justin est comptable' }, geste: 'arrete', source: 'l’a vu au bureau', H: null,
      attend: { ensaittrop: false, casse: 'pont' } },
    { id: 's-p2', g: 'pieges', n: 'Détenu : il ne peut pas partir', teste: 'la sortie « il part » est refusée (captif) ; la scène coupe sur son silence : Ne pas répondre tient quand même',
      lieu: 'parloir', act: 'parloir', ensemble: true, tu: true, techs: ['nepasrepondre'], P: { n: 'Tony', captif: true, fuir: 'arrogance', cache: 'honte' }, Q: { n: 'Léa' },
      H: { v: 'Tony a donné le nom de son frère aux flics', qDirect: { tu: 'Pourquoi t’es là, vraiment ?', vous: 'Pourquoi vous êtes là, vraiment ?' }, q: 'Qu’a fait Tony ?', issue: 'Léa va-t-elle l’apprendre ?' }, sortie: 'part',
      attend: { nepasrepondre: true, casse: 'sortir' } },
    { id: 's-p3', g: 'pieges', n: 'Un autre répond, mais il ne sait pas', teste: 'Jules ne sait rien : il ne peut pas répondre à sa place (saitRep)',
      lieu: 'taverne', act: 'billard', ensemble: true, techs: ['unautre'], P: { n: 'Théo', fuir: 'besoin', cache: 'honte' }, Q: { n: 'Sam' }, Z: [{ n: 'Jules', fuir: 'arrogance' }], repondPour: 'z1', tu: true,
      H: { v: 'Théo a perdu son boulot', qDirect: { tu: 'Ça va, le boulot ?', vous: 'Ça va, le travail ?' }, clair: 'Il a perdu son boulot.' }, attend: { unautre: false, casse: 'saitRep' } },
    { id: 's-p4', g: 'pieges', n: 'Passager : pas de geste', teste: 'en trajet, il ne fait rien qui montre un trait : son métier ne sort pas par la réputation',
      lieu: 'voiture', act: 'trajet', techs: ['ensaittrop'], P: { n: 'Nora', fuir: 'doute' }, Q: { n: 'Hugo', role: 'pharmacien' }, X: { sorte: 'identite', role: 'pharmacien', v: 'Hugo est pharmacien' }, source: 'l’a vu à la pharmacie', H: null,
      attend: { ensaittrop: false } },
  ];
  function sit(o) {
    const ids = { P: 'p', Q: 'q' }, Zs = (o.Z || []).map((z, k) => ({ ...z, id: `z${k + 1}` }));
    const mot = (p, sur) => [...(p.cache ? [{ m: p.cache, sur: 'h', parce: p.parceC || 'il ne peut pas le dire' }] : []), ...(p.fuir ? [{ m: p.fuir, parce: p.parceF || 'ça lui échappe' }] : [])].filter((m) => sur || m.sur !== 'h');
    const per = (id, p, H) => ({ id, n: p.n, humeur: p.humeur || 'détendu', role: p.role, captif: p.captif, camp: p.camp, motifs: mot(p, H) });
    const X = o.X ? { id: 'x', sur: 'q', ...o.X, que: `que ${o.X.v}` } : null;
    const H = o.H ? { id: 'h', sur: 'p', sorte: 'secret', touche: 'q', ...o.H, que: `que ${o.H.v}`, connu: Zs.filter((z) => (z.sait || []).includes('h')).map((z) => z.id) } : null;
    const seed = { persos: [per('p', o.P, !!H), per('q', o.Q, false), ...Zs.map((z) => per(z.id, z, false))], infos: [X, H].filter(Boolean),
      events: o.sansSource ? [] : [{ id: 'e', qui: 'p', fait: o.source || 'a lu son dossier', donne: X ? ['x'] : [], revele: H ? ['h'] : [], trace: o.trace || null }],
      saitQue: o.saitQue || [], doute: o.doute || [], repliques: o.repliques || {} };
    const d = { id: o.id, n: o.n, lieu: o.lieu, act: o.act, P: ids.P, Q: ids.Q, Z: Zs.map((z) => z.id), ensemble: o.ensemble, tu: !!o.tu, X: X ? 'x' : null, H: H ? 'h' : null,
      geste: o.geste || 'auto', replique: o.replique, maniere: o.maniere || 'auto', sortie: o.sortie, ton: o.ton, ressent: o.ressent, repondPour: o.repondPour, humeurs: o.humeurs,
      techs: o.techs || ['ensaittrop', 'nepasrepondre'], objectifs: [...(X ? [{ k: 'ouvrir', boucle: 'source', info: 'x' }] : []), ...(H && (o.techs || ['nepasrepondre']).includes('nepasrepondre') ? [{ k: 'teaser', info: 'h' }] : [])] };
    return { seed, d };
  }
  // joue une situation et compare au résultat attendu
  function situation(o) {
    const { seed, d } = sit(o), c = construire(seed, d), T = (k) => { const t = c.r.techs.find((x) => x.tech === k); return t ? t.ok : false; };
    const res = { ensaittrop: T('ensaittrop'), nepasrepondre: T('nepasrepondre'), unautre: T('unautre') };
    const casse = c.r.steps.filter((s) => !s.ok).flatMap((s) => s.fails.map((f) => f.c));
    const lignes = c.r.steps.filter((s) => s.ok).flatMap((s) => s.jeu.map((j) => j.t).filter(Boolean));
    const a = o.attend || {}, ecarts = [];
    for (const k of ['ensaittrop', 'nepasrepondre', 'unautre']) if (a[k] != null && a[k] !== res[k]) ecarts.push(`${TECHS[k].n} : attendu ${a[k] ? '✓' : '✗'}, obtenu ${res[k] ? '✓' : '✗'}`);
    if (a.casse && !casse.includes(a.casse)) ecarts.push(`un bloc devait être refusé par « ${a.casse} »`);
    if (!a.casse && casse.length) ecarts.push(`bloc refusé : ${casse.join(', ')}`);
    if (a.ligne && !lignes.includes(a.ligne)) ecarts.push(`la réplique attendue manque : « ${a.ligne} »`);
    return { id: o.id, g: o.g, n: o.n, teste: o.teste, attend: a, res, ok: !ecarts.length, ecarts, why: c.why, seed, d, scene: c.scene, r: c.r, W: c.W, lignes };
  }
  const situations = () => SIT.map(situation);

  const api = { version: 'noyau v2 · 06/12', TYPES, CATS, BLOCS, CONDS, REGLES, TECHS, HIST, ETAT_REMPLACE, OBJECTIFS, LIEUX, ACTS, ROLES, TRAITS, REPLIQUES, MANIERES, EMOTIONS, TONS, FORMES, PONT_N,
    accepte, rep, condLabel, monde, etat0, pontDe, jouer, essaiTrou, construire, isoler, contexte, prompt, essais, PIEGES, CONSIGNE, KIC, GROUPES, SIT, sit, situation, situations, ditDe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.NOYAU = api;
})(typeof window !== 'undefined' ? window : globalThis);

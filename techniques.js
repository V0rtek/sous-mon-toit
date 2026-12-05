// ---- Infos · Techniques: Justin's bank of techniques to make a good story (his notebook, 29/10).
// Not a tree, a web: one technique = one card, which can be the sub-technique of several others.
// A card: name, how (how to apply it), ex ([before, after]: the flat version -> the one that works),
// subs (the ways to do it) and leads ([id, 'SI ...']: the neighbouring techniques it sets off, and when).
// The doors in are the 5 steps of System, each with its techniques ----
const TECH_STAGES = [
  { n: '01', c: '#0a84ff', name: 'Investment + Anticipation', line: '"I want to see what happens."', techs: ['hookSeconds', 'inciting', 'charEngaging', 'pillars', 'introChar', 'relEngaging', 'desire', 'curiosity'] },
  { n: '02', c: '#ff9f0a', name: 'Escalation + Complication', line: '"This is harder than I expected."', techs: ['raiseStakes', 'complication', 'nearSuccess'] },
  { n: '03', c: '#bf5af2', name: 'Revelation + Recontextualization', line: '"Wait. I misunderstood everything."', techs: ['twist', 'nameDrop', 'motifs', 'expandConflict'] },
  { n: '04', c: '#ff453a', name: 'Crisis + Maximum Suspense', line: '"How can this possibly work out?"', techs: ['impossibleChoice', 'clock', 'conflictingDesire', 'apparentDefeat', 'threat', 'sacrifice'] },
  { n: '05', c: '#30d158', name: 'Payoff + Emotional Resolution', line: '"It was worth watching."', techs: ['resolve', 'showConsequences', 'philoConflict'] },
];

const TECH = {
  // ---- 01 · Investment + Anticipation: care about the char ----
  charEngaging: {
    name: 'Create char engagingness',
    how: 'Faire qu’on aime passer du temps avec le perso avant de lui demander quoi que ce soit. On le montre en action avec les autres, on ne le décrit pas.',
    ex: [],
    subs: ['pillars', 'introChar', 'tellStory', 'camaraderie', 'empathy', 'relatable', 'unexpected', 'desire'],
    leads: [['relEngaging', 'SI le perso a déjà quelqu’un dans sa vie'], ['impossibleChoice', 'SI on aime assez le perso pour qu’un choix contre lui fasse mal']],
  },
  relEngaging: {
    name: 'Create relationship engagingness',
    how: 'Faire aimer le lien entre deux persos, pas seulement chacun d’eux : un passé commun, des gestes de soin, ce que l’un perdrait sans l’autre.',
    ex: [['Brooke et Cam sont meilleures amies.', '« I loved that dog. » / « I hated her, she was so loud. » / « You cried so much when it happened. »']],
    subs: ['camaraderie', 'sharedMemory', 'showCare', 'relConsequence'],
    leads: [['stakesRel', 'SI le joueur doit choisir entre cette relation et une autre']],
  },
  desire: {
    name: 'Expose desire',
    how: 'Montrer ce que le perso principal veut, clairement. Un désir clair donne au joueur quelque chose à espérer ou à craindre.',
    ex: [['Cam est triste ces temps-ci.', 'Cam veut J, et elle le dit.']],
    subs: ['directConfession'],
    leads: [['conflictingDesire', 'SI un autre perso veut la même chose (Cam wants J / B wants J)'], ['curiosity', 'SI on ne dit pas encore pourquoi il le veut']],
  },
  curiosity: {
    name: 'Create curiosity',
    how: 'Ouvrir des questions que le joueur veut voir fermées : une boucle ouverte, un perso qui surprend, un antagoniste qui cache quelque chose.',
    ex: [],
    subs: ['whereIsX', 'whoIsX', 'whatIsInX', 'openLoop', 'unexpected', 'antagonist'],
    leads: [['twist', 'SI la réponse change ce qu’on croyait'], ['resolve', 'SI c’est une question centrale : la fermer à la fin']],
  },
  tellStory: {
    name: 'Tell a story',
    how: 'Le perso raconte une histoire à lui. On le connaît par ce qu’il choisit de raconter et comment.',
    ex: [],
    subs: [],
    leads: [['sharedMemory', 'SI l’histoire est vécue avec un autre perso']],
  },
  camaraderie: {
    name: 'Show camaraderie',
    how: 'Montrer deux persos (ou un groupe) bien ensemble : des blagues à eux, un passé, de la complicité.',
    ex: [['« They’re best friends. »', '« I loved that dog. » / « I hated her, she was so loud. » / « You cried so much when it happened. »']],
    subs: ['sharedMemory'],
    leads: [['impossibleChoice', 'SI un côté du choix brise ce lien (Kill Chloe? : les parents)']],
  },
  sharedMemory: {
    name: 'Shared memory',
    how: 'Deux persos se rappellent un moment vécu ensemble, chacun avec sa version. Leur passé devient réel sans flashback.',
    ex: [['Elles se connaissent depuis l’enfance.', 'Notre tante et son chien. « I loved that dog. » / « I hated her, she was so loud. » / « You cried so much when it happened. »']],
    subs: [],
    leads: [['relEngaging', 'SI le souvenir montre ce qu’ils sont l’un pour l’autre']],
  },
  showCare: {
    name: 'Show care',
    how: 'Montrer qu’un perso prend soin d’un autre, concrètement. Ce qu’on a peur de lui enlever devient un enjeu.',
    ex: [['Les parents aiment Chloe.', 'Kill Chloe? Côté parents : on les voit s’occuper d’elle.']],
    subs: [],
    leads: [['impossibleChoice', 'SI le choix menace ce soin']],
  },
  relConsequence: {
    name: 'Show relational consequence',
    how: 'Montrer ce que le choix ferait à une relation, par une confrontation vulnérable : le perso dit ce qu’il perdrait.',
    ex: [['Brooke serait déçue.', '« I don’t think I could survive someone taking Cam away from me. »']],
    subs: ['directConfession'],
    leads: [['stakesRel', 'SI le joueur fait le choix qui touche cette relation']],
  },
  directConfession: {
    name: 'Direct confession / threat',
    how: 'Le perso dit tout haut ce qu’il ressent ou ce qu’il fera. Plus de sous-entendu : l’enjeu est sur la table.',
    ex: [['Brooke est jalouse de Cam et J.', '« I don’t think I could survive someone taking Cam away from me. »']],
    subs: [],
    leads: [['threat', 'SI c’est une menace plutôt qu’un aveu']],
  },
  empathy: {
    name: 'Empathy engagingness',
    how: 'Faire qu’on veuille du bien au perso : il fait gagner les autres, il essaie de s’améliorer.',
    ex: [['Jamie est correct.', 'Keep Jamie? Il fait gagner l’équipe de soccer, et il essaie de faire mieux.']],
    subs: ['communityWin', 'triesGood'],
    leads: [['impossibleChoice', 'SI le garder coûte quelque chose (Keep Jamie? : l’équipe le déteste)']],
  },
  communityWin: {
    name: 'Community win',
    how: 'Le perso fait gagner un groupe, pas seulement lui-même. Le joueur le voit à travers les autres.',
    ex: [['Jamie est bon au soccer.', 'Jamie fait gagner l’équipe de soccer. Alts : tout le village a de quoi manger, la foule lui donne raison.']],
    subs: [],
    leads: [['personalWin', 'SI on veut que la victoire soit aussi la sienne']],
  },
  triesGood: {
    name: 'Tries to do good',
    how: 'Le perso essaie de faire mieux, et ce n’est pas encore réglé : une boucle ouverte, il s’améliore.',
    ex: [['Jamie a changé.', 'Jamie essaie de faire mieux : il s’améliore, et la boucle reste ouverte.']],
    subs: [],
    leads: [['openLoop', 'SI son amélioration reste en suspens']],
  },
  relatable: {
    name: 'Relatable moment',
    how: 'Un moment que le joueur a déjà vécu : le perso se plante devant les autres, un groupe se moque de lui.',
    ex: [],
    subs: [],
    leads: [['empathy', 'SI le perso s’en relève ou essaie']],
  },
  unexpected: {
    name: 'Unexpected',
    how: 'Une info sur le perso qu’on n’attendait pas, qui le rend plus vrai au lieu de le casser.',
    ex: [['Jamie, le joueur de soccer.', 'Jamie, le joueur de soccer, est gay.']],
    subs: [],
    leads: [['twist', 'SI l’info change le sens des scènes d’avant']],
  },
  openLoop: {
    name: 'Open loop',
    how: 'Commencer quelque chose sans le finir tout de suite. Le joueur reste pour savoir comment ça finit.',
    ex: [],
    subs: [],
    leads: [['resolve', 'SI la boucle doit se fermer au payoff']],
  },
  antagonist: {
    name: 'Antagonist',
    how: 'L’antagoniste sert à créer des stakes et de la curiosité : ce qu’il peut faire, et ce qu’il veut vraiment.',
    ex: [],
    subs: [],
    leads: [['raiseStakes', 'SI on montre ce qu’il peut faire'], ['curiosity', 'SI on cache ce qu’il veut']],
  },


  // ---- the first seconds (02/11): the most value in the least time, before anyone decides to leave ----
  hookSeconds: {
    name: 'Les premières secondes',
    how: 'Donner un maximum de valeur dès le début, tout de suite : une envie (le désir), une question (la curiosité), un enjeu qui approche (le stress avant d’entrer en scène), un perso qu’on a envie de suivre. Au moins deux sur quatre dans la 1re minute, sans attendre le contexte.',
    ex: [['« Il était une fois, dans une ville… » (rien à désirer, rien à craindre, rien à savoir)', 'Une femme magnifique entre dans la salle, tout le monde se tait. Le patron : « Où est Marco ? Il devait être là à minuit. » Un autre : « Respire. Dans deux minutes, on entre. »']],
    subs: ['sexDrive', 'whereIsX', 'whoIsX', 'whatIsInX', 'stakesBefore', 'pillars'],
    leads: [['raiseStakes', 'SI l’enjeu doit grandir tout de suite après'], ['introChar', 'SI le premier perso doit être présenté dans la foulée']],
  },
  sexDrive: {
    name: 'Attirance (le désir physique)',
    how: 'Persos beaux et en forme, regards qui durent, répliques qui flirtent avec un double sens, un geste de trop près. Ce que les autres persos remarquent d’eux compte plus que ce qu’on voit : qu’on les regarde. Ça attire le joueur avant qu’il sache pourquoi, et ça donne envie de les revoir.',
    ex: [['Nora est belle. (dit, rien à voir)', 'Nora : « T’as coupé tes cheveux. … Refais plus jamais ça, j’ai failli dire une niaiserie. » Sam, qui n’a pas bougé depuis dix minutes, vient de se lever pour sortir avec elle.']],
    subs: [],
    leads: [['conflictingDesire', 'SI deux persos désirent la même personne'], ['curiosity', 'SI on ne sait pas encore s’il y a un lien']],
  },
  whereIsX: {
    name: 'Où est X ?',
    how: 'Un perso qui devrait être là n’y est pas. Tout le monde le cherche, sa place est vide, son cell sonne dans la poche d’un autre. La question « où ? » dure jusqu’à ce qu’on le revoie, et chaque indice pose la suivante.',
    ex: [['Marco est absent ce soir.', 'Sa chope est encore pleine sur le comptoir. Le patron la regarde, puis la porte. Personne ne dit où il est. Quelqu’un baisse la voix : « Il avait ta clé. »']],
    subs: [],
    leads: [['whoIsX', 'SI on apprend ce qu’il faisait avant de disparaître'], ['threat', 'SI sa disparition est un danger pour les autres']],
  },
  whoIsX: {
    name: 'Qui est X ?',
    how: 'Un perso dit une chose étrange, ou les autres parlent de lui sans qu’on le voie à l’écran. On se fait une idée de lui avant de le rencontrer. Et on annonce qu’on va le rencontrer bientôt (c’est l’élément déclencheur : on attend son arrivée).',
    ex: [['Il y a un nouveau capitaine.', 'Un matelot : « Il paraît qu’il a jamais perdu un duel. » Un autre, très bas : « Il en a jamais fini un. » Le patron : « Il passe ce soir. Ne le regardez pas dans les yeux. »']],
    subs: ['introChar'],
    leads: [['introChar', 'SI son arrivée doit tenir ce qu’on a promis']],
  },
  whatIsInX: {
    name: 'Qu’y a-t-il dans X ?',
    how: 'Un objet, une pièce, une enveloppe, une porte qu’on ne montre pas encore. Quelqu’un sait ce qu’il y a dedans et ne le dit pas. Le joueur veut l’ouvrir.',
    ex: [['Elle a reçu une lettre.', 'Elle la glisse dans sa botte sans la lire. « Pas ici. » Elle regarde la porte du fond, celle qu’on n’ouvre jamais, et quelqu’un tousse en détournant les yeux.']],
    subs: [],
    leads: [['twist', 'SI ce qu’il y a dedans change ce qu’on croyait']],
  },
  stakesBefore: {
    name: 'Le stress avant l’entrée',
    how: 'Montrer l’enjeu avant que ça commence : quelqu’un est sur le point d’entrer en scène, de rentrer chez lui, d’ouvrir une porte, et il est stressé. Le joueur sent le poids avant l’action. Plus on attend, plus ça pèse : on peut ralentir une seconde juste avant.',
    ex: [['Elle va passer le conseil.', 'Elle relit trois fois la même phrase, ses mains tremblent sur le papier. Derrière la porte, quarante voix qui s’arrêtent. Quelqu’un : « C’est ton tour. »']],
    subs: [],
    leads: [['raiseStakes', 'SI un enjeu s’ajoute juste avant d’entrer']],
  },
  // ---- how a character is engaging: his pillar, and the way he is introduced (02/11) ----
  pillars: {
    name: 'Piliers et archétypes d’un perso',
    how: 'Un perso engageant tient sur un pilier, ce pour quoi on veut le suivre. Chaque pilier est un archétype, et on peut en mélanger deux : un pilier principal (visible tout de suite) et un secondaire (qui surprend plus tard), plus une faille qui le rend humain. Chaque archétype a ses propres expressions (la tristesse du chef ne se voit pas : il devient juste sérieux). 1. 👑 Le chef (respect, charisme) : prend le contrôle d’une situation impossible. Markus, Detroit. 2. 💋 Le charmeur (désir) : on le regarde, il le sait. 3. 🔪 Le dangereux (peur) : la salle se tait quand il entre. Le Joker. 4. 🧠 Le génie (compétence) : fait paraître facile ce qui est dur. Le Professeur, Casa de papel. 5. 🤡 Le clown (chaleur) : fait rire, tout le monde l’aime, et ça cache autre chose. Naruto. 6. 🌑 Le mystérieux (mystère) : on ne sait pas ce qu’il veut. Sasuke. 7. 🥊 L’outsider (empathie) : veut quelque chose très fort, tout est contre lui. 8. 🛡️ Le protecteur (loyauté) : paie pour quelqu’un d’autre. Un mélange : le Mentalist = charmeur + génie, charismatique et culotté, mais lâche quand le danger arrive.',
    ex: [['Il est charismatique.', 'Le chef : on le voit coincé devant tout le monde, sans issue, et il retourne la salle sans élever la voix.'], ['Elle est drôle.', 'Le clown + l’outsider : elle fait rire toute la salle, puis on la voit seule dans le couloir, la même blague au bord des lèvres, et elle ne rit pas.'], ['Il est intelligent et drôle.', 'Le Mentalist : il lit un suspect en trois phrases devant tous les flics, sourire en coin ; le suspect sort une arme, il se cache derrière la policière.']],
    subs: ['introChar'],
    leads: [['introChar', 'SI on doit montrer ce pilier dès la première apparition']],
  },
  introChar: {
    name: 'Présenter un perso (3 temps)',
    how: 'Trois temps, dans cet ordre : 1. Créer l’attente : les autres parlent de lui, on voit les effets de son absence. 2. Teaser l’arrivée : on annonce qu’il arrive bientôt, un détail le précède. 3. Une surprise qui prouve son pilier : il fait la chose qu’on n’attendait pas, devant tout le monde. Le but : qu’on l’ait espéré, puis qu’il dépasse ce qu’on espérait.',
    ex: [['Voici Julian, le patron.', '1. Tout le monde baisse la voix : « Il a pas encore vu le contrat. » 2. Sa voiture arrive, une secrétaire en panique : « Dites-lui pas pour la salle. » 3. Il entre, la salle est en feu, il referme le dossier, sourit : « Parfait. Ce qui manque, c’est l’honnêteté. » Il a repris le contrôle sans un geste.']],
    subs: ['setExpect', 'teaseArrival', 'pillarSurprise'],
    leads: [['whoIsX', 'SI le perso n’est pas encore à l’écran'], ['pillars', 'SI on doit choisir sa surprise selon son pilier']],
  },
  setExpect: {
    name: 'Créer l’attente',
    how: 'Les façons de le faire avant qu’il paraisse : les autres parlent de lui (leur peur, leur admiration, leur blague), un objet à lui qu’on voit, ce que son absence a changé, une règle que tout le monde suit à cause de lui. L’attente doit être une promesse précise (« il n’a jamais perdu »), pas un adjectif (« il est fort »).',
    ex: [['« Il est dangereux. » (un adjectif)', 'Le barman, en rangeant les chopes : « Si tu l’entends rire, c’est que quelqu’un est déjà mort. » Il n’a pas levé les yeux.']],
    subs: [],
    leads: [['teaseArrival', 'SI l’attente est posée : on annonce l’arrivée']],
  },
  teaseArrival: {
    name: 'Teaser l’arrivée',
    how: 'Annoncer qu’il arrive, et que ce sera bientôt : une date, une heure, un bruit dans le couloir, quelqu’un qui part en courant pour le prévenir. Ne pas le montrer encore. Le joueur attend, le stress monte (la musique aussi : un cran de plus).',
    ex: [['Julian arrive plus tard.', '« Il sera là dans cinq minutes. » Tout le monde remet sa chemise. Quelqu’un efface une phrase du tableau.']],
    subs: [],
    leads: [['pillarSurprise', 'SI il paraît enfin : la surprise']],
  },
  pillarSurprise: {
    name: 'La surprise de son pilier',
    how: 'Quand il paraît, il prouve son pilier en faisant une chose qu’on n’attendait pas, devant tout le monde. Chef : coincé dans une situation impossible, il reprend le contrôle. Charmeur : il désarme l’hostile d’un mot. Dangereux : il ne fait rien, et la salle plie. Génie : il règle en dix secondes ce qui bloquait tout le monde. Clown : il fait rire pour couvrir la douleur de quelqu’un. Mystérieux : il répond à côté et dit juste. Outsider : il se trompe, et personne n’a envie de le lâcher. Protecteur : il prend le coup à la place d’un autre.',
    ex: [['Julian est un chef respecté.', 'On le voit coincé devant le conseil, sans la majorité, personne de son côté. Il pose son stylo, regarde chacun une seconde de trop, et dit un seul nom. Deux mains se lèvent.']],
    subs: [],
    leads: [['relEngaging', 'SI sa surprise touche quelqu’un de précis']],
  },  // ---- the inciting incident (02/11): what starts the quest, and the conflict that stands in the way ----
  inciting: {
    name: 'L’élément déclencheur',
    how: 'Un événement lance la quête, et la quête a toujours un conflit. Trois déclencheurs : ⚡ quelqu’un qui change tout arrive, 🚪 quelqu’un avec un enjeu attaché débarque sans prévenir, 👻 quelqu’un disparaît. Ils lancent une quête : 😤 chasser l’antagoniste qui flirte avec ta blonde, ❤️ une romance avec le nouveau perso, 🔦 le retrouver. Et il faut un conflit : 😇 tout le monde trouve l’antagoniste génial, 💍 la personne a déjà quelqu’un, 🌲 il faut se perdre dans une forêt dangereuse.',
    ex: [['Un nouveau arrive en ville.', '⚡ Le nouveau capitaine débarque, et dès le premier soir il offre un verre à Ruby. 😤 Justin veut s’en débarrasser. 😇 Mais toute la taverne l’adore : il a payé la tournée à tout le monde.'], ['Melissa est partie.', '👻 Sa chope est encore pleine, personne ne sait où elle est. 🔦 Justin part la chercher. 🌲 La seule piste mène à la forêt où personne ne va la nuit.']],
    subs: ['whoIsX', 'whereIsX', 'introChar'],
    leads: [['introChar', 'SI quelqu’un arrive : le présenter en 3 temps'], ['whereIsX', 'SI quelqu’un disparaît']],
  },


  nameDrop: {
    name: 'Le détail qui retourne tout',
    how: 'Planter tôt un détail (un nom, un objet, un geste) qui désigne quelqu’un, puis le faire resurgir par une question banale dont la réponse est ce détail. Le joueur fait le lien lui-même : une réplique, un silence, et ce qu’il a vu se relit. Les moments complets sont dans Infos › Moments.',
    ex: [['« Le méchant s’appelait Ren. » (dit, expliqué, fermé)', '« Au fait, c’est quoi le nom de ta mère, déjà ? » / « …Ren. » (silence)']],
    subs: [],
    leads: [['resolve', 'SI le lien devient la grande question de la fin'], ['relEngaging', 'SI le détail touche la famille de quelqu’un']],
  },

  // ---- 02 · Escalation + Complication: the situation becomes harder to resolve ----
  raiseStakes: {
    name: 'Raise stakes',
    how: 'Ce qui peut être gagné ou perdu grandit, en gardant l’investissement et l’anticipation hauts.',
    ex: [],
    subs: ['personalWin', 'painfulConsequences', 'antagonist'],
    leads: [['clock', 'SI on ajoute une limite de temps']],
  },
  complication: {
    name: 'Complications (conflict)',
    how: 'La situation devient plus dure à régler : un nouveau conflit se met en travers.',
    ex: [],
    subs: [],
    leads: [['nearSuccess', 'SI la complication arrive juste avant la réussite']],
  },
  nearSuccess: {
    name: 'Near-successes',
    how: 'Le perso touche presque au but, puis ça lui échappe.',
    ex: [],
    subs: [],
    leads: [['apparentDefeat', 'SI ça lui échappe pour de bon (en apparence)']],
  },
  personalWin: {
    name: 'Personal win',
    how: 'Ce que le joueur gagne pour lui : argent, statut, titre (champion, king, leader). Et en face, l’échec : humiliation, perdre, être blessé.',
    ex: [],
    subs: [],
    leads: [['impossibleChoice', 'SI le gain personnel est d’un côté et un perso aimé de l’autre']],
  },
  painfulConsequences: {
    name: 'Show painful consequences',
    how: 'Montrer concrètement ce que ça coûte : maladie, douleur physique, douleur émotionnelle, perdre la maison, travailler sans arrêt.',
    ex: [['Garder Chloe sera difficile.', 'Kill Chloe? Côté Chloe : on voit la maladie, la douleur, la maison perdue, les parents qui travaillent sans arrêt.']],
    subs: [],
    leads: [['impossibleChoice', 'SI l’autre côté du choix est aimé (Show camaraderie, Show care)']],
  },

  // ---- 03 · Revelation + Recontextualization: "wait, I misunderstood everything" ----
  twist: {
    name: 'Betrayals, reveals, twists, hidden motives',
    how: 'Une révélation qui change ce que le joueur croyait sur un perso ou la situation.',
    ex: [],
    subs: ['motifs'],
    leads: [['expandConflict', 'SI la révélation montre que c’est plus gros']],
  },
  motifs: {
    name: 'Motifs',
    how: 'Rendre les scènes d’avant plus intéressantes en rétrospective : le joueur les revoit autrement.',
    ex: [],
    subs: [],
    leads: [],
  },
  expandConflict: {
    name: 'Expand the conflict',
    how: 'Le conflit est plus gros qu’on pensait : d’autres gens, d’autres enjeux y sont mêlés.',
    ex: [['Le vol est une affaire de quartier.', 'Sherlock : « Wait, that is involved?? It’s way bigger than I thought. »']],
    subs: [],
    leads: [['raiseStakes', 'SI le nouveau conflit menace plus de monde']],
  },

  // ---- 04 · Crisis + Maximum Suspense: max stakes, uncertain outcome ----
  impossibleChoice: {
    name: 'Impossible choice',
    how: 'Un problème insoluble avec plusieurs issues possibles. Chaque côté du choix a sa technique pour le rendre attirant (ou douloureux à perdre), pour que le joueur hésite vraiment.',
    ex: [
      ['Choisis : Brooke ou Cam.', 'PICK. Côté 1 : l’amitié avec Brooke. Côté 2 : la romance avec Cam (« Cam invite u over »).'],
      ['Tuer Chloe ou non ?', 'Kill Chloe? Côté parents : Show camaraderie, Show care. Côté Chloe : Show painful consequences.'],
      ['Garder Jamie ou non ?', 'Keep Jamie? Pour : Empathy engagingness, Community win, Tries to do good. Contre : Character positioning (l’équipe le déteste).'],
    ],
    subs: ['stakesRel', 'positioning', 'teaseChoice', 'otherChoice', 'personalWin', 'painfulConsequences'],
    leads: [['sacrifice', 'SI une des issues coûte quelque chose au perso'], ['showConsequences', 'SI le choix est fait : le payoff montre ce qu’il a coûté']],
  },
  stakesRel: {
    name: 'Stakes by relationship + attachment',
    how: 'L’enjeu du choix, c’est une relation et l’attachement du joueur pour le perso.',
    ex: [['Côté 2 : romance avec Cam.', '« Cam invite u over. »']],
    subs: ['relConsequence'],
    leads: [['positioning', 'SI un perso prend position sur le choix']],
  },
  positioning: {
    name: 'Character positioning',
    how: 'Un perso prend position : le joueur sait qu’il va décevoir quelqu’un s’il fait tel choix.',
    ex: [['Personne n’a d’avis.', '« I’m with J on this. »'], ['Jamie est mal aimé.', 'Keep Jamie? L’équipe le déteste.']],
    subs: ['showPosition'],
    leads: [['relConsequence', 'SI le joueur choisit contre ce perso']],
  },
  showPosition: {
    name: 'Show position',
    how: 'Le perso dit de quel côté il est, en une ligne.',
    ex: [['Max hoche la tête.', '« I’m with J on this. »']],
    subs: [],
    leads: [],
  },
  teaseChoice: {
    name: 'Tease choice',
    how: 'Annoncer le choix avant qu’il arrive. Le joueur le voit venir et y pense déjà.',
    ex: [['Le choix arrive sans prévenir.', '« You can’t run forever, on me to pick. »']],
    subs: [],
    leads: [['clock', 'SI on donne un moment précis où il faudra choisir']],
  },
  otherChoice: {
    name: 'Show stakes of other person’s choice',
    how: 'Montrer que le choix d’un autre joueur compte pour soi. Les choix passent par l’histoire.',
    ex: [['Un vote : Cam va avec B ou avec J.', '« Justin told me that… » : le choix de l’autre arrive par un perso, et on sent ce qu’il nous coûte.']],
    subs: [],
    leads: [['positioning', 'SI l’autre joueur a pris position']],
  },
  clock: {
    name: 'Clock ticking',
    how: 'Une limite de temps : il faut régler ça avant qu’il soit trop tard.',
    ex: [],
    subs: [],
    leads: [],
  },
  conflictingDesire: {
    name: 'Conflicting desire / goals',
    how: 'Deux persos veulent la même chose, ou des choses qui ne peuvent pas aller ensemble. Fort.',
    ex: [['Cam est seule.', 'Cam wants J / B wants J.']],
    subs: ['desire'],
    leads: [['impossibleChoice', 'SI c’est le joueur qui décide qui l’obtient'], ['directConfession', 'SI un des deux le dit tout haut']],
  },
  apparentDefeat: {
    name: 'Apparent defeat',
    how: 'Tout semble perdu. Le joueur ne voit plus comment ça peut s’arranger.',
    ex: [],
    subs: [],
    leads: [],
  },
  threat: {
    name: 'Threat',
    how: 'Quelqu’un ou quelque chose menace ce que le joueur aime.',
    ex: [],
    subs: ['directConfession'],
    leads: [],
  },
  sacrifice: {
    name: 'Sacrifice',
    how: 'Pour gagner une chose, il faut en perdre une autre.',
    ex: [],
    subs: [],
    leads: [['showConsequences', 'SI le payoff montre ce qui a été perdu']],
  },

  // ---- 05 · Payoff + Emotional Resolution: "it was worth watching" ----
  resolve: {
    name: 'Resolve central questions',
    how: 'Fermer les questions centrales et les promesses de l’histoire, d’une façon assez surprenante ou intéressante. La résolution passe par les étapes 4-5 ; les conflits secondaires se résolvent à travers 2-3-4-5.',
    ex: [['Tout s’arrange.', 'Nathan s’excuse.']],
    subs: [],
    leads: [['showConsequences', 'SI des choix ont été faits en chemin']],
  },
  showConsequences: {
    name: 'Show consequences',
    how: 'Montrer ce que les choix du joueur ont donné.',
    ex: [],
    subs: ['painfulConsequences'],
    leads: [],
  },
  philoConflict: {
    name: 'Philosophical conflict',
    how: 'Un conflit d’idées, ouvert, tordu ou fermé à la fin.',
    ex: [],
    subs: [],
    leads: [],
  },
};

// ---- Stranger's Pawn (05/12, Justin: « in database AND make sure u understand it right AND know in what specific context to use
// it (the intentions) AND ALLOW VARIANTS … make em good pls. And make it so they can be precisely replicated »).
// From his breakdown (ATELIER-TECHNIQUES.md, word for word in src.quote). ok:false = Claude's reading, waiting for his ✓ / ✗.
// Fields beyond the usual card: why (the intentions: what the audience gets), eng (the engagement it counts for), when / whenNot,
// steps (the recipe, beat by beat: who · does · how it's played · what the audience gets), vars (the variants: by 'J' = his,
// 'C' = Claude's proposal; a variant with its own steps changes the structure), screen (what the player can show), see ----
Object.assign(TECH, {
  spReaction: {
    name: 'Exposition through emotional reactions',
    src: { from: 'Stranger’s Pawn', quote: 'Its not even told that he lost the chess game but we understand. Example of exposition through emotional reactions.' },
    ok: false,
    how: 'Something has just happened and nobody says it. One person’s reaction carries it: the audience works out the event from the reaction, and learns who the person is from how they react.',
    why: ['The audience learns what happened without anyone explaining it.', 'The same beat tells who the person is (denial, ego, pride).', 'The audience does the work: they are in it, not told.'],
    eng: ['emotion'],
    when: ['Opening a scene in the middle of things: the event has just happened (a game lost, bad news, a refusal).', 'A character’s first beat: the first thing we see is how they take something.', 'The event is simple enough to read from a face and 2–3 words, and the place shows the context (the board, the till, the letter).'],
    whenNot: ['The event is complex or new: a reaction can’t carry it, the audience guesses wrong.', 'The way it’s played would make the audience read the opposite of what you want (same words, other meaning: see the variants).', 'The audience already knows the event: it no longer exposes anything, it only shows the person.'],
    steps: [
      { who: '—', does: 'The event happens off screen, or just before. Nobody names it.' },
      { who: 'the one it hits', does: 'Reacts in 2–3 short bubbles that escalate (“Nah.” / “Nah-nah man.” / “You can’t do that.”).', how: 'the face and the rhythm come from the variant', aud: 'what happened, and how they take it' },
      { who: 'the other', does: 'Does not react the same way (still, a smile).', how: 'still, eye contact', aud: 'who is on which side of the event (who won)' },
    ],
    vars: [
      { id: 'denial', n: 'Fast, eyes wide: denial', by: 'J', how: 'eyes a bit wide, talking fast, disbelief', aud: 'in denial, ego hurt: we feel for him' },
      { id: 'sore', n: 'Slow, no disbelief: sore loser', by: 'J', how: 'the same words said slowly, without the disbelief face', aud: 'arrogance, a sore loser: we dislike him', note: 'his note: « the kind of nuance the AI doesn’t always have and should understand »' },
      { id: 'winner', n: 'The winner: a sound and a head shake', by: 'J', how: 'looks at the loser leaving, shakes his head, “tss”, big smile', aud: 'what he thinks (“oh, this guy”), and that he’s happy he won',
        steps: [{ who: 'the winner', does: 'Watches the loser go. “Tss.” Shakes his head, big smile.', how: 'amused', aud: '“oh, this guy” + he’s happy he won' }] },
      { id: 'delayed', n: 'Delayed: a silence, then one word', by: 'C', how: 'the shot holds on the face; then one word, low', aud: 'the news is heavy: shock rather than denial' },
      { id: 'covered', n: 'Covered: the words deny it, a gesture leaks it', by: 'C', how: '“I’m fine.” while the hands keep tidying', aud: 'what he hides is bigger than what he says' },
    ],
    screen: 'Faces: surprised, shocked, doubt. The player can’t change how fast a line is said: fast = bubbles chained with no pause; slow = the shot holds between bubbles. A sound (“tss”) is a bubble.',
    ex: [['« I lost again. »', '« Nah. » / « Nah-nah man. » / « You can’t do that. » (eyes wide, fast)'], ['Melissa: « You won. »', 'Three sixes. Melissa: « No. » / « No no no. » / « You heat your dice. » (Les piles)']],
    subs: [],
    leads: [['spRelatable', 'IF the one who reacted badly must stay likable: his good side right after']],
  },
  spRelatable: {
    name: 'Relatability: human, flawed, multi-faced',
    src: { from: 'Stranger’s Pawn', quote: 'That’s an example of a technique of relatability, this guy is human and have flaws and is multi-faced. All of that shown in the first 5 seconds.' },
    ok: false,
    how: 'Within seconds, a flaw and then a side that contradicts it (a sore loser who holds out his hand). Two faces in a few seconds make a person, not a role.',
    why: ['The character feels like a real person, even a minor one.', 'We forgive the flaw because we saw the good side: sympathy.', 'The same beat can carry information (“enough losing for one day” = he lost many times).'],
    eng: ['attach'],
    when: ['A character’s first seconds, any role, even one who leaves right after.', 'Right after a reaction that made him look bad (the flaw is already there).', 'Before asking the audience to care about him.'],
    whenNot: ['A character whose threat must stay whole for now (an antagonist we must fear first).', 'When the good side would cancel a flaw the story needs (he must still be a sore loser later).'],
    steps: [
      { who: 'him', does: 'Shows the flaw (often through his reaction: denial, pride).', aud: 'a flaw' },
      { who: 'him', does: 'A pause with an effort (grabs his bag, gets up): the silence lets the flaw settle.', how: 'no bubble, the shot holds', aud: 'he’s leaving' },
      { who: 'him', does: 'A fair gesture toward the other (holds out his hand).', how: 'two people in one image', aud: 'he’s fair' },
      { who: 'him', does: 'A self-mocking line that also gives information (“I had enough losing for one day.”).', aud: 'he lost many times, and he can laugh at himself' },
    ],
    vars: [
      { id: 'flawFirst', n: 'Flaw, then the good side', by: 'J', aud: 'we judge him, then we like him' },
      { id: 'goodFirst', n: 'Good side, then a small flaw', by: 'C', aud: 'a nice person gets a petty side: more real, not less liked',
        steps: [{ who: 'him', does: 'Does something kind or fair.', aud: 'he’s good' }, { who: 'him', does: 'A small petty line or gesture right after.', aud: 'he’s human' }] },
      { id: 'selfMock', n: 'Only the self-mocking line', by: 'C', aud: 'faster: one line carries the flaw, the humour and the information',
        steps: [{ who: 'him', does: 'One self-mocking line that admits the flaw and gives a fact.', aud: 'flawed, funny, and we learn something' }] },
    ],
    screen: 'The handshake = two people in one image. Picking up a bag can’t be shown: a narration (“He picks up his bag.”) or a held shot, then he stands.',
    ex: [['He loses and leaves.', 'Silence. He picks up his bag. « Nah. » / He holds out his hand. / « I had enough losing » / « for one day. »'], ['Melissa loses and leaves.', 'She pushes her last coin to him. « Keep it. » / « I’ve lost enough here. » (Les piles: she pays, she’s fair)']],
    subs: [],
    leads: [['charEngaging', 'IF he must come back: we already like him']],
    see: ['relatable'],
  },
  spStill: {
    name: 'Confidence: still, eye contact, proud not cruel',
    src: { from: 'Stranger’s Pawn', quote: 'J is smiling proud but not cruel by the whole time. He is still. And maintain eye contact. = he’s confident.' },
    ok: false,
    how: 'While the other moves, talks fast and reacts, he doesn’t move. He keeps looking at the other, with a smile that’s proud but not cruel. A state held over several beats, not a moment.',
    why: ['He’s confident, he has the upper hand.', 'Proud but not cruel: we can still like him.', 'The contrast makes the other’s agitation louder.'],
    eng: ['tension'],
    when: ['The character has the upper hand in the scene (he won, he knows more).', 'Opposite someone who reacts a lot: the contrast is the point.', 'Over several beats: it wraps the other’s beats.'],
    whenNot: ['When he must look worried: stillness reads as control, the audience won’t see the fear.', 'A cruel smile if we must keep liking him.'],
    steps: [
      { who: 'him', does: 'Doesn’t move through the other’s beats.', how: 'each time the shot comes back to him: same pose, same smile', aud: 'he’s in control' },
      { who: 'him', does: 'Keeps his eyes on the other.', aud: 'he’s not afraid of him' },
    ],
    vars: [
      { id: 'proud', n: 'Proud, not cruel', by: 'J', aud: 'confident and likable' },
      { id: 'cruel', n: 'Cruel smile', by: 'C', aud: 'confident and dangerous: we fear him' },
      { id: 'mask', n: 'Still because he’s afraid (a mask)', by: 'C', aud: 'only if the audience knows his secret: his calm becomes suspense (Justin in Les piles)' },
    ],
    screen: 'The same face (smile, amused) every time the shot comes back; looking at the other = he faces him. No move.',
    ex: [['J: « I won, I’m good at this. »', 'J says nothing. Still. He smiles, not cruel, and looks at him. Then: « Another one? »'], ['—', 'Justin smiles, doesn’t move, looks at Melissa. « Another one? » (Les piles)']],
    subs: [],
    leads: [],
  },
  spAgenda: {
    name: 'Showing that someone may have an agenda',
    src: { from: 'Stranger’s Pawn', quote: 'He slowly sits looking at J whole time. What audience undertands: He has agenda? He knows him? Dude is anxious? Showing that someone may have an agenda is important.' },
    ok: false,
    how: 'Someone arrives with a stated reason (to play). His body doesn’t fit the reason: he sits too slowly, he looks at the person instead of the game, he’s uneasy in his own pretext. The audience starts asking what he really wants.',
    why: ['A question: what does he really want? Does he know him?', 'Tension: the other doesn’t see it (yet).', 'A payoff planted: when the agenda comes out, these beats make sense again.'],
    eng: ['curiosity', 'tension'],
    when: ['A character arrives with a hidden reason that will come out later (the payoff must exist).', 'A calm scene that needs a question under it.', 'Before the agenda is revealed, never after.'],
    whenNot: ['Nothing is behind it: an empty mystery breaks trust.', 'Too many tells at once: it becomes obvious, the question turns into an answer.', 'Someone whose reason really is what he says.'],
    steps: [
      { who: 'him', does: 'States an innocent reason (“May I?”: to play).', aud: 'nothing yet' },
      { who: 'him', does: 'Does it slowly, his eyes on the person the whole time, not on the activity.', how: 'slow, a fixed look', aud: 'why is he looking at him?' },
      { who: 'him', does: 'Is uneasy in his own pretext (“I used to. It’s been a while…”).', how: 'uncomfortable, doesn’t know how to act', aud: 'the reason is a pretext' },
      { who: 'him', does: 'Answers a simple question late, perturbed (“uh…”, then a number).', how: 'his mind is elsewhere', aud: 'something weighs on him' },
    ],
    vars: [
      { id: 'stare', n: 'He looks at the person, not the activity', by: 'J', aud: 'it’s about him' },
      { id: 'pretext', n: 'His pretext doesn’t fit (he doesn’t really play)', by: 'J', aud: 'he came for something else' },
      { id: 'distracted', n: 'Distracted answers (a silence, “uh…”, a late number)', by: 'J', aud: 'his mind is elsewhere' },
      { id: 'tooKnowing', n: 'He knows something he shouldn’t (a name, a habit)', by: 'C', aud: 'he knows him: since when?' },
    ],
    screen: 'Sitting is a move; “looks at him the whole time” = in every shot of him he faces the other; slow = the shot holds before he sits. “Uh…” is a bubble.',
    // a long technique (05/12, « techniques are not only single time and then done »): planted here, it pays when the agenda comes out
    later: {
      how: 'The agenda comes out: said, or shown by an act. The audience replays the tells (the stare, the pretext, the late answers) and each one now reads as part of the plan.',
      steps: [
        { who: '—', does: 'The truth arrives from the side first: the other says a name, shows an object, mentions a place, without knowing.', aud: 'wait… is it him?' },
        { who: 'him', does: 'One gesture or one line confirms it. No explanation.', how: 'the same stillness as before', aud: 'it was him all along' },
        { who: '—', does: '(optional) One tell comes back: the same words, or the same image (the board he never played).', aud: 'the old beat gets its meaning' },
      ],
      must: ['Every tell still makes sense once we know (none that the truth contradicts).', 'Don’t explain the tells: the audience does the math, that’s the pleasure.', 'If it pays in another episode: remind once before (one tell, not all of them).'],
    },
    ex: [['A stranger sits down to play.', '« May I? » / He sits slowly, looking at J the whole time. / « I used to. » / « It’s been a while. »'], ['Ruby comes to play.', '« May I? » / She takes Melissa’s chair. She looks only at him. (Les piles)']],
    subs: ['spInattention', 'spSubtext'],
    leads: [['spSubtext', 'IF he holds a truth about the other: let one answer aim at him']],
  },
  spSubtext: {
    name: 'Subtext: the answer is about the other person',
    src: { from: 'Stranger’s Pawn', quote: 'He says no hesitation, and looking at J: "I grow tired of it sometimes". Subtext/audience: Why that dark? Its like the subtext is about J. He’s tired of J. Cool technique.' },
    ok: false,
    how: 'The other asks something neutral (the town, the game). The answer stays on topic, but it’s darker than the question and it’s aimed at the one who asked. A second line can turn it with irony. The change in delivery (no hesitation, eyes on him) is the tell.',
    why: ['“Why that dark?”: the audience feels something under the words.', 'Tension: the target may or may not get it.', 'When the truth comes out, the line is heard again (a payoff).'],
    eng: ['curiosity', 'tension'],
    when: ['The speaker holds a truth about the listener that he won’t say (yet).', 'After a few hesitant answers: the sudden sure one stands out.', 'A neutral topic that can carry the double meaning (the town = the life here = you).'],
    whenNot: ['No hidden truth, or it never comes out: it’s only a dark line.', 'The target answers as if he understood, too early: the tension drops.', 'Twice in the same scene by the same person: it becomes a trick.'],
    steps: [
      { who: 'the target', does: 'Asks something neutral (“How do you like it here?”).', aud: 'small talk' },
      { who: 'him', does: 'Answers on topic, darker than expected, no hesitation, looking at him (“I grow tired of it sometimes.”).', how: 'a change from his earlier hesitation', aud: 'why that dark? it’s about him' },
      { who: 'him', does: 'A second line, with irony (“But my wife loves it here.”).', how: 'ironic smile', aud: 'another layer: what about his wife?' },
    ],
    vars: [
      { id: 'dark', n: 'Darker than the question', by: 'J', aud: 'something is wrong between them' },
      { id: 'irony', n: 'Turned with irony (“But my wife loves it.”)', by: 'J', aud: 'he knows something; the smile is a threat' },
      { id: 'aboutThird', n: 'About someone absent (the dead, the gone)', by: 'C', aud: 'he talks about someone else and means the one in front of him (Ruby: “Amare counted everything too.” / “Especially when he lied.”)' },
      { id: 'metaphor', n: 'The activity as a metaphor (“It’s kind of like chess… I like to win.” / “You still talking about chess?”)', by: 'C', aud: 'the game stands for the real thing; the audience hears both', note: 'from the scene’s own lines (histoire/🪸 Breakdowns), not from your breakdown' },
      { id: 'warning', n: 'A warning dressed as advice', by: 'C', aud: 'a threat the target can’t answer without admitting' },
    ],
    screen: 'Two bubbles; the face changes between them (cold → threat (calm)); he faces the target. No hesitation = no held shot before the bubble (the hesitant answers before had one).',
    later: {
      how: 'The truth about the target comes out. The old line is heard again and now means the other thing (“my wife loves it here” = I know about you and my wife). It can pay later in the same scene (Ruby: “The till counts itself. Go.” → “I won’t keep it alone.”) or in another episode.',
      steps: [
        { who: 'the target', does: 'Says the fact that unlocks it, without knowing (“Her name is Sophia.” / “She’s married.”).', aud: 'oh no: it’s his wife' },
        { who: 'him', does: 'Doesn’t react big. The same face as on the first line.', how: 'the ironic smile again, or nothing', aud: 'he knew the whole time' },
        { who: '—', does: '(optional) The first line comes back as an echo: the same bubble, or a close-up of his face when he said it.', aud: '“I grow tired of it” = tired of you' },
      ],
      must: ['On first hearing the line works literally (it’s just a dark answer).', 'The reveal gives one fact; it doesn’t explain the line again.', 'If the audience may have forgotten the line (another episode): echo it.'],
    },
    ex: [['« I know about you and my wife. »', '« I grow tired of it sometimes. » / « But my wife loves it here. » (ironic smile)'], ['« I think you’re lying. »', '« Amare counted everything too. » / (she looks at his stacks) / « Especially when he lied. » (Les piles)']],
    subs: [],
    leads: [['twist', 'IF the truth comes out later: the line is heard again']],
  },
  spInattention: {
    name: 'Not focusing on the thing he’s doing',
    src: { from: 'Stranger’s Pawn', quote: 'Its dude time and he hasnt played yet (not focusing thing he’s doing = technique?). Q: Is he really here for chess?' },
    ok: false,
    how: 'An activity with turns is going on (chess, dice, serving). It’s his turn and he doesn’t act: his attention is on the person. The activity becomes, visibly, a pretext.',
    why: ['“Is he really here for chess?”: the question gets sharp.', 'The pressure moves onto the other (being watched).', 'The audience sees where his mind really is.'],
    eng: ['curiosity', 'tension'],
    when: ['An activity with a rhythm is already set up (the audience knows whose turn it is).', 'Someone with an agenda, after a few tells (it caps them).', 'The other notices, or the audience notices for him.'],
    whenNot: ['No activity in the scene: set one up first (the engine has none yet).', 'Too early, before any tell: it reads as distraction, not intent.', 'If he must stay unreadable: this shows his hand.'],
    steps: [
      { who: '—', does: 'An activity with turns is set up earlier (the board placed, the dice thrown).', aud: 'whose turn it is' },
      { who: 'him', does: 'It’s his turn. He doesn’t act. He looks at the other.', how: 'the shot holds, no bubble', aud: 'he’s not here for the game' },
      { who: 'him', does: '(optional) Leaves without having played (“I’ll play tomorrow.”).', aud: 'he’s not done with him' },
    ],
    vars: [
      { id: 'noMove', n: 'Doesn’t play at all', by: 'J', aud: 'the game is a pretext' },
      { id: 'noLook', n: 'Plays without looking at the game', by: 'C', aud: 'his mind is on the person (harder to show on screen)' },
      { id: 'badMove', n: 'Plays a bad move without noticing', by: 'C', aud: 'too troubled to think (only if the audience can read the game)' },
    ],
    screen: 'A held shot on him + a narration (“His turn. He doesn’t play.”); the board or the cup in close-up (an insert).',
    later: {
      how: 'We learn what was on his mind. The turn he didn’t play turns from distraction into a sign: he was never there for the game.',
      steps: [
        { who: '—', does: 'The truth arrives (his agenda).', aud: 'that’s why he didn’t play' },
        { who: 'him', does: '(optional) At that moment, the activity comes back in frame: he finally plays, or pushes the piece away.', how: 'the board in close-up again (an insert)', aud: 'the game was never the game' },
      ],
      must: ['The activity comes back in frame at the reveal, or the link is lost.'],
    },
    ex: [['He’s distracted.', 'His turn. He doesn’t play. He looks at J.'], ['Ruby isn’t really playing.', 'Two sixes, a three. Her turn. She doesn’t throw. She looks at his hands. (Les piles)']],
    subs: [],
    leads: [],
  },
});

// ---- plot or scene (02/11): a plot technique decides WHAT happens across the act (Créer, Acte); a scene technique decides
// HOW a moment is written and played (Plan de scène). Some are both: the plot places them, the scene does them ----
const TECH_LVL = (() => {
  const P = ['antagonist', 'inciting', 'nameDrop', 'complication', 'nearSuccess', 'personalWin', 'twist', 'motifs', 'expandConflict', 'impossibleChoice',
    'stakesRel', 'clock', 'conflictingDesire', 'apparentDefeat', 'sacrifice', 'resolve', 'philoConflict', 'pillars', 'otherChoice'];
  const B = ['desire', 'curiosity', 'openLoop', 'raiseStakes', 'painfulConsequences', 'threat', 'showConsequences', 'introChar', 'positioning', 'charEngaging',
    'relEngaging', 'empathy', 'communityWin', 'triesGood', 'unexpected', 'sexDrive', 'whereIsX', 'whoIsX', 'whatIsInX'];
  const m = {}; for (const id of Object.keys(TECH)) m[id] = P.includes(id) ? 'plot' : B.includes(id) ? 'both' : 'scene'; return m;
})();

// ---- 🗂 the table (26/11, Justin: « a database of techniques, an excel-like viewer, columns with options and colours, e.g.
// opener: only · good · ok · never (blue, green, yellow, red) »). TECH_COLS = the columns (a new one = a line here);
// TECH_DB = his values, one object per technique ({ opener: 'good' }). Only he decides them: the table lets him tap a cell, keeps
// it on this browser, and « 📋 Copier mes choix » gives them to Claude to write here ----
const TECH_COLS = [
  { id: 'opener', n: 'Ouverture', d: 'Bonne pour ouvrir une histoire ou un épisode ?', opts: [['only', 'seulement', '#0a84ff'], ['good', 'bon', '#30d158'], ['ok', 'ok', '#ffd60a'], ['never', 'jamais', '#ff453a']] },
];
const TECH_DB = {};

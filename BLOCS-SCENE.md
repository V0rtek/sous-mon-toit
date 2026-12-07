# Les blocs de scène (04/12)

La proposition de Justin, la maquette (`essais/creer/blocs-maquette.html`), la comparaison avec ce qui existe, ce que fait l'IA
et ce que fait le système. Rien n'est branché au moteur : c'est pour décider la forme.

## Ce que Justin a demandé (gardé tel quel)

> btw la plupart des techniques ne sont pas des techniques en ce moment. Genre elles sont VRAIMENT beaucoup trop vagues. Like
> "Show care", ok? But through what?? Some of them are actions, some of them are concepts/goals. They often are INTO each
> others, you can use categories to orchestrate the scene according to the needs and understand (ull see with the
> choice/positioning/show position below)
>
> Je ne sais pas comment les scenes sont créer en ce moment.
>
> For scenes : J'aimerai qu'il ai un moyen visuel procedure comme mcreator / scratch. (mais pt un peux plus complexe avec des
> liens). Fais moi un parralel non-biaisé entre ce que as et ce que je suggere et fais moi representation visuel example
>
> what I would like on the side of the screen is the stats going up (when u click on where the story is at it tells u the
> current stats). The stats =
> - The output stakes (call it choice or whatever. Show both sides, and the techniques used as of selected place)
>     - Impossible choice (small, over) -> Character positioning (small, over) -> [SHOW POSITIONING] (big)
> - The characters attachments added / the character changes
> - What the audience learned
>
> use multiple colors for categories
>
> techniques should be granular.
>
> Example of a bloc :
> the bloc happens when [category/type of event] happens (can be inbricated after this type of event), like the
> prerequisites ("donc")
> the bloc is done by [character] saying [I am with [x character related to positioning of the choice]] in [x way, WHICH CAN
> ALSO CONTRIBUTE TO ANOTHER TECHNIQUE / OBJECTIVE. EXAMPLE : SAID WITH SHYNESS = ALSO EXPOSES CHARACTER TRAIT = CREATES
> ATTACHEMENT]
> *note : maybe not "I am with", ofc we define specificly and it can
> the bloc triggers / blend well into [category of event / type of events idk, list?]
>
> parfois quand pas de donc ou dans certain cas ya le "mais", parfois pas de prerequisite
>
> 1 truc peux avoir plusieurs responsabilités.
>
> ya toujours le system de open loop et payoff parfois les open loops ou certain truc refere a des choses hors scenes (payoff
> dune scene precedente, open loop pour scenes suivantes) et parfois a un autre bloc dans la scene (open loop et payoff local).
> Donc a chaque extrémité mais un rond passé/futur (plus de détails qd tu clic dessu)
>
> penser aux different type d'imbrications?
>
> parle moi de ce que tu en pense, alternatives? comment tu transforme ça en scène concrète. ce que l'AI fait vs ce que ce
> systeme fait?

## Comment les scènes se font aujourd'hui

1. Le moteur (`orch.js`) fabrique des **moments** : une phrase chacun, tirée de modèles écrits dans le code, pour ~40 sortes de
   moments (veut, découvre, ment, cache la preuve, choisit…). Chacun a sa cause, son acteur, ce qui change, ce que le public
   apprend, les boucles qu'il ouvre ou paie, et un **nom de technique collé par une règle fixe** (chaque alibi reçoit « La
   réponse trop parfaite »).
2. Il les **regroupe en scènes** (le lieu, le moment de la nuit, les gens, le fil) et calcule une fiche (qui porte la scène, qui
   est contre, l'objet, le choix A / B, ce qui change, la question).
3. Épisode 1 : les moments passent dans le format de **Plan de scène** (des rectangles avec un but et une technique) → Haiku écrit
   les répliques → la mise en scène → le lecteur. Les autres épisodes : les diapos, ou le prompt du scénario.
4. « Les piles » ne vient pas de là : je l'ai faite à la main.

## La comparaison (sans parti pris)

| | Aujourd'hui | Les blocs (proposition de Justin) |
|---|---|---|
| L'unité | un **moment** : une phrase d'un modèle, une sorte parmi ~40 codées en dur | un **bloc** : une action granulaire, avec des cases (quand · qui · fait · comment · mène vers) |
| Les techniques | des noms vagues, des concepts et des actions mélangés, collés par une règle fixe ; deux catalogues qui ne se parlent pas | rangées par catégorie et par niveau (le but › la technique › l'action), granulaires |
| Qui la construit | le moteur, en code : invisible pour toi ; ou Plan de scène, à la main | toi ou le moteur, avec une grammaire **visible** |
| Ce qui relie | la cause (presque toujours « le moment d'avant ») + donc / mais / soudain ; les boucles (un état) ; les liens orange de Plan de scène | « quand » (un type d'événement, ou rien), « mène vers » (des types d'événements), donc / mais, les boucles locales (des arcs) et extérieures (les ronds passé / futur) |
| Un geste qui fait deux choses | « carries » dans Plan de scène, `also` dans le moteur | le **comment** qui sert une autre technique (timidement → un trait → de l'attachement) |
| Les stats | elles existent en grande partie (ce que le public sait, se demande, soupçonne ; le poids de chaque désir ; les côtés du choix dans la fiche de scène) mais ne se voient **nulle part** | un panneau à droite, au bloc choisi : l'enjeu (les deux côtés, qui est où, la pression, le chemin des techniques), les attachements et les changements, ce que le public a appris |
| Ce qui est mieux | ça tourne déjà, de bout en bout ; ça garantit la cohérence (qui sait quoi, rien ne reste ouvert) | lisible, à toi, réglable ; les techniques deviennent précises ; on voit pourquoi chaque chose est là |
| Les risques | opaque ; répétitif ; vague (« Show care », mais par quoi ?) | **la bibliothèque est le vrai travail** (beaucoup de blocs à définir) ; un empilement peut devenir mécanique (les blocs disent quoi et pourquoi, l'IA doit encore jouer la scène) ; une pile verticale montre mal ce qui se passe **en même temps** (l'état de chacun) ; construire chaque scène à la main est lent |

Plan de scène (Infos › Plan de scène) fait déjà la moitié de ton idée : un canevas, des boîtes (les scènes), des rectangles (les
temps), des buts en couleur, des liens, un rectangle qui fait aussi une autre technique. Il lui manque la grammaire du bloc, les
techniques granulaires, les stats, les ronds passé / futur.

## Les types d'imbrication

1. **Contenir** : un but contient une technique, qui contient une action (Choix impossible › Positionnement › MONTRER DE QUEL CÔTÉ
   ON EST : le chemin petit › petit › grand).
2. **Enchaîner** : donc, mais, soudain, ou rien (pas de prérequis).
3. **Faire double emploi** : le *comment* d'un bloc sert une autre technique (timidement → un trait → de l'attachement).
4. **Boucler** : une boucle ouverte puis payée, dans la scène (un arc) ou hors de la scène (le rond passé : une graine payée ; le
   rond futur : une question pour plus tard).
5. **Déclencher** : un bloc « mène vers » un type d'événement, et appelle le bloc suivant (le bord du vide → ce qu'on découvre
   derrière → une autre technique).
6. **Varier** : le même bloc joué autrement selon la personne (les variantes de l'atelier).
7. **Revenir** : le même objet ou le même geste d'une scène à l'autre (le tic de Justin, la clé).

## Ce que fait l'IA, ce que fait le système

- **Le système** (visible, à toi, sans hasard) : quels blocs existent ; leurs règles (quand, mène vers, quand ne pas) ; le compte
  (l'enjeu, les côtés, les attachements, ce que le public sait, les boucles) ; la cohérence (pas de paiement sans graine, rien
  que l'écran ne sait pas montrer) ; ne pas répéter.
- **L'IA** : proposer une pile pour une nouvelle histoire, en prenant **dans la bibliothèque** ; remplir les cases avec le
  concret (la clé, « trente ans ») à partir des fiches de personnes ; écrire les répliques et la mise en scène (le jeu).
- **Toi** : la bibliothèque (ce qui existe, quand, quand pas), corriger les piles, juger.

## Comment une pile devient une scène concrète

La pile **est** le journal et le suivi du format « Les piles ». Chaque bloc devient une consigne pour l'auteur : qui, quoi, comment
(le visage, le rythme), ses autres rôles, ce que le public doit apprendre, les boucles. L'auteur écrit 1 à 4 répliques par bloc
dans la voix de la fiche de la personne ; la mise en scène prend le visage et le rythme du « comment » ; le lecteur la joue. Le
panneau de stats sert de vérification : le lecteur à froid doit retrouver ce que le panneau dit.

## Version 2 (04/12, après l'image MCreator)

Sa demande (résumée, ses mots) : un rond passé **en haut** du bloc, un rond futur **en bas**, le bloc lié par ce début / cette
fin ; l'aperçu en anglais ; les personnages = leurs icônes (pas « qui » / « fait ») ; une case où insérer + le texte de la
technique ; chaque bloc a la couleur de son type, et on ne peut pas mettre un personnage dans « quand » ; un menu déroulant
seulement pour les variantes propres à une technique ; définir les types ; plusieurs exemples ; **beaucoup moins de texte**.
Son exemple : *Jaimie tries to do good* — parce que Jaimie a fait du tort à Franck avant ; dans la scène Jaimie le défend (il
faut quelqu'un qui attaque Franck, et une raison de l'attaquer) ; mais Franck le rejette ; parce qu'on veut s'attacher à Jaimie :
à la scène suivante, un choix où il pourrait mourir.

Les types (maquette v2) :
- **But** (enveloppe) ⊃ **Technique** (enveloppe) ⊃ **Action** (pile, s'enchaîne par so / but / suddenly).
- **Valeurs** qu'on glisse dans une case du bon type : 👤 personnage (son icône) · ⚡ événement · 🎭 manière (fait un 2e travail :
  « timidement » → montre un trait) · 📦 objet. Mauvais type = refusé.
- **Menu déroulant** : seulement les variantes d'une technique (rejette *froidement / avec une blague / devant tout le monde*).
- **Ronds** : passé en haut (ce que le bloc paie ou ce dont il a besoin), futur en bas (ce qu'il ouvre).
- **Couleur** = catégorie : enjeu·choix rouge, attachement bleu, info·boucles violet, tension·temps orange, événement vert.

## Sa critique de la v2 (04/12, gardée telle quelle)

> put this somewhere in "Écrire" section btw. Dans le cas de "Make us attached to Jaimie"
>
> Le but wrap le tout mais pk?? C'est le but final de la scène? Comment on gère les autre buts de scène? L'important c'est ce
> que le plot va donné a la scene et comment on le deliver de maniere engageante. Avec les options qu'on as, souvient toi en.
> and ur using a because, the because is a past event? cause blocs are already so -> so chains which is a causal (because)
> chain. "Shows a trait" shouldnt just be floating there, ok it shows a trait, shows engaging trait.
>
> Le but de la barre a droite est de track les objectifs de scenes sont atteint et a quel point engageant.
>
> your blocs are unspecific "puts x on the table" doesnt mean shit, HOW? what is the action
>
> you can go back to more complex stuff if needed (for the blocs especially)
>
> and we should have links (lets say we open a loop and pay it off, a line. btw did u include future and past outta scene
> links??)
>
> I dont wanna break what we had if it was better, what was tracking the previous scene stuff and how
> * characters agenda / desires?
> * characters current emotional state?
> * characters current knowledge?
>
> where are the techniques from "The strangers Pawn"?
>
> I prefer "Prerequisites: should the top of a block snap under the right type ("defends" only fits under an "attacks" block)"
>
> ok so the subaction of "try to do good" is defending : "tries to do good" is both a technique and an action, so the line
> between the two is blurry.
>
> 1. Should A and B be two slots on "Impossible choice for 👤"? : YES
>
> and character positioning is a category and categories shouldnt wrap anything visually now ur also forcing for the
> character positioning to be in a single bloc when it could be spreaded.
>
> are you capable of thinking end to end? Are you capable of stepping back and thinking about all the issues and more
> importanly link that with the whole system? Prompt to story, remember.
>
> QUestioning what we're doing and think about the goal (having an incredibly constantly engaging story that MAKES SENSE on a
> long term basis and lead somewhere without the AI problems that breaks believability and immersion). Open to discussion

Puis : son image, dans Écrire › Choice game architecture (`essais/creer/choice-game-architecture.png`, « Player choices split
in procedural manner » : des procédures MCreator appelées de l'extérieur, reliées par des flèches qui se séparent puis se
rejoignent), et : « make sure to validate (tell me what u plan on doing) / ask questions IF necessary before ».

## De bout en bout (04/12)

Le but (Justin) : engageant tout le temps, du sens sur la durée, mène quelque part, sans les cassures de l'IA.

| # | Étape | Ce qu'elle garantit | Qui | Aujourd'hui |
|---|---|---|---|---|
| 1 | Idée → **bible** : les personnes (fiches complètes qui évoluent), le conflit philosophique, où ça finit | du sens, mène quelque part | IA propose, système garde, Justin corrige | partiel |
| 2 | Bible → **intrigue** : événements et causes, qui apprend quoi quand, boucles, le choix de chaque épisode ; les choix du joueur appellent une branche ou l'autre, les branches se rejoignent, l'état porte la différence (son image) | du sens sur la durée | système (`orch.js`) | sans branches |
| 3 | Intrigue → **scènes + objectifs** (ce que l'intrigue donne à la scène) | chaque scène sert l'histoire | système (`scenesOf`, `cards`) | presque |
| 4 | Objectifs → **blocs** : techniques, actions jouables, l'état de chacun temps par temps | engageant | IA propose depuis la bibliothèque, système compte, Justin corrige | manque (la maquette) |
| 5 | Blocs → **répliques + mise en scène** : l'IA n'écrit que les mots ; la mise en scène se compile du bloc | pas de cassures (l'IA ne décide plus faits, savoir, raisons) | IA + `mise.js` | Haiku écrit librement depuis la fiche |
| 6 | Joué → **la bible se met à jour** (savoir, liens, trauma) | les personnes évoluent | système | manque |

Aujourd'hui on saute de 3 à 5 : c'est là que ça devient plat. Les blocs sont la couche qui manque : un **format** que le système
produit et que Justin corrige, pas un éditeur qu'on remplit à la main pour 100 scènes. Le vrai test : le système construit une pile
depuis les objectifs + la bible, à côté d'une pile faite à la main.

Ce qui suivait les personnes avant : dans « Les piles », un tableau écrit à la main (chaque temps : ce que chacun fait, veut
vraiment, ressent ; ce que le public comprend ; la technique). Le moteur suit qui sait quoi (persos et public), les boucles, la
fiche de scène ; rien ne suit l'émotion ni l'agenda temps par temps. La v2 avait tout perdu.

## Plan v3 (proposé le 04/12 ; ses réponses plus bas)
1. Les objectifs ne contiennent plus rien : en haut de la scène, « ce que l'intrigue donne » (❤ attaché à 👤 + pourquoi ; ⚑ ce qui
   doit arriver ; ◐ ce qui est payé ; ◑ ce qui s'ouvre ; ⚖ choix pour 👤 avec **A et B en cases**).
2. La barre de droite : chaque objectif atteint ou non, et à quel point engageant (★ dit · ★★ montré · ★★★ le public le
   déduit) ; au temps choisi, pour chacun : son agenda, son émotion, ce qu'il sait ; le public : appris / se demande. Une vue
   **Suivi** = le tableau de « Les piles », tiré des blocs.
3. Les actions = ce que l'écran sait montrer, avec l'essentiel de ce qui est dit et comment c'est joué.
4. Plus de « because » : la raison est le bloc du dessus (so) ou un lien passé. Le trait est nommé (fiche) avec pourquoi il
   accroche.
5. Une technique contient ses sous-actions (tries to do good ⊃ defends + but rejected) ; une catégorie n'est qu'une couleur (le
   positionnement peut s'étaler dans la scène).
6. Les prérequis s'emboîtent (defends seulement sous une attaque) ; glisser depuis la palette, mauvais endroit = refusé.
7. Des lignes : ouvrir → payer dans la scène ; vers le passé (haut) et le futur (bas) hors de la scène, jusqu'à des étiquettes.
8. Trois scènes : Jaimie, le bateau de l'aube, **Stranger's Pawn refait en blocs** (ses noms de techniques, ses mots).

## Ses réponses au plan v3 (05/12, gardées telles quelles)

> ^ and in database AND make sur u understand it right AND know in what specific context to use it (the intentions) AND ALLOW
> VARIANTS (dropdown? dropdown can maybe change structures of techniques?). Like make em good pls. And make it so they can be
> precisely replicated.
>
> For your Plan v3 points:
> there's these linking lines buidling stakes cost for choices and events happening later on (like the final uncertain
> output/pick of the scene) and often things that happen has multiple stake on em. Example 1 : "Melissa asks Justin to come:
> 'The boat leaves at dawn.' / 'Come.', an engaging story would show the cost of leaving before (some1 wants him to stay /
> strong bond) through techniques , example 2 with Jaimie which may die in next episode : by creating attachement to him ur
> creating stakes on this future thing happening.
> A scene is about "choice" or "uncertain output".
>
> ur 2 questions :
> 1. no, ignore it
> 2. how engaging is about the curiosity created (open loops or "what will happen" from uncertain outcome), the payoffs given,
> the attachement created, tension, ...maybe other stuff im forgetting, maybe merging some?... the character evolutions shown,
> the emotions idk . Actually for now dont rate it just count the amount of technique for engagingness done.

Puis, pendant la construction :

> btw as u can see techniques are not only single time and then done, especially with stranger pawn that is linked to a
> subtext we understand after. Long term techniques?

## Version 3 (05/12) — Écrire › 🧩 Blocs de scène

- **Une scène tourne autour d'un choix ou d'une issue incertaine** (le bloc ⚖ « 👤 choisit · A … · B … » avec A et B en cases,
  ou ❓ « est-ce que 👤 … ? », ou un choix à venir sur une étiquette d'après). En haut : ce que l'intrigue donne (❤ ⚑ ⇄ 👁 ❓,
  rien n'est emballé dedans) ; les étiquettes d'avant / d'après la scène.
- **Les lignes d'enjeu** (ambre = côté A, rouge = côté B) : d'un temps vers le choix ou vers un événement plus tard ; un temps
  peut en porter plusieurs. Le bateau montre le coût de partir *avant* que Melissa demande (Ruby sert son verre sans qu'il
  demande, « And every night after. ») ; Jaimie : chaque temps qui nous attache tire une ligne vers « la scène suivante, il peut
  mourir ».
- **Les boucles** (violet pointillé) : une question → sa réponse, dans la scène ou hors d'elle.
- **Les techniques de Stranger's Pawn** sont dans la base (Infos › Techniques ; 🟡 ma lecture, à valider), avec : la citation
  de ton breakdown, les intentions, quand / quand pas, la recette temps par temps (qui · fait quoi · comment · ce que le public
  comprend), les variantes (*toi* ou *proposée*). Dans les blocs, le menu de variante **change la structure** (Réaction : déni /
  mauvais perdant / retardée / masquée ; Tries to do good : défend / prend la faute / paie).
- **Les prérequis s'emboîtent** : « defends » seulement sous une attaque (⚔), une réponse sous une question (?). Mauvais endroit
  = refusé avec la raison (rien n'est listé ni bloqué ailleurs).
- **La barre de droite, au temps choisi** : le choix (qui est de quel côté, les enjeux de chaque côté), ta liste Write a Scene
  (want, object, presented, sides, power, raise, made), les objectifs atteints (avec les numéros), **l'engagement = un compte**
  de techniques faites par type (curiosité, payoff, attachement, tension, évolution, émotion ; une boucle payée = un payoff ; pas
  de note), pour chacun : ce qu'il veut (🔒 = le public ne le sait pas), ce qu'il ressent, ce qu'il sait, le trait montré ; le
  public : ce qu'il a appris, ce qu'il se demande. **Suivi** = le tableau de « Les piles », reconstruit depuis les blocs.
- Le type d'engagement de tes anciennes techniques (Show care → attachement…) est **ma supposition** (marqué dans la fiche).

## Les techniques longues (05/12)

Une technique n'est pas finie quand on la joue : elle est **plantée** ici et **paie** plus tard, dans la scène ou dans une autre.
« But my wife loves it here » n'est qu'une réponse sombre ; elle paie quand on apprend que J voit Sophia, sa femme : la phrase
se réentend.

- **Dans la base** : un champ `later` (comment elle paie, la recette du paiement, ce qu'il faut pour que ça paie) sur les trois
  qui plantent : Agenda, Sous-texte, Inattention. Affiché dans la fiche (« Plus tard : elle n'est pas finie quand on la joue »).
  🟡 ma lecture.
- **Dans les blocs** : `conts` dans la scène = une technique plantée (`f` : la technique, un temps, ou une étiquette d'avant) →
  où elle paie (`to` : un temps, ou une étiquette d'après). Ligne dorée pointillée depuis le pied de la technique (« ⟶ pas
  finie : paie à #8 » / « paie après cette scène ») ; ◆ doré là où elle paie.
  - Pawn : Agenda, Sous-texte, Inattention → « J voit Sophia, la femme de Dude 2 ».
  - Bateau : Sous-texte « The till counts itself. Go. » → paie à #8 « I won't keep it alone. » ; le tic de Justin, planté dans
    « Les piles » (avant), paie à #10 (un motif est une technique longue).
  - Jaimie : Tries to do good échoue ce soir → paie le jour où Franck apprend ce qu'il a tenté (mon exemple).
- **Barre de droite** : « Techniques longues » = celles plantées jusqu'ici, et leur état (en cours / paie à #n / payée ✓). Une
  technique longue qui paie dans la scène compte comme un payoff.
- Pas encore : une technique qui se rappelle entre le plant et le paiement (un rappel), et le suivi d'un épisode à l'autre
  (la bible, étape 6).

## Sa critique de la v3 (05/12, gardée telle quelle)

Quatre captures de la v3 : img 1 = « Melissa comes down the stairs with her bag / She has her bag. / without looking at him » ;
img 2 = « Ruby counts *a dry glass* — twice · Open loop / … / Twenty coins short. / slowly » (il avait changé l'objet dans le
trou) ; img 3 = « The shot holds on Jaimie · Empathy engagingness / His hands stay empty. Nobody thanks him. » ; img 4 = l'objectif
« ⇄ Franck and Jaimie stay broken ».

> what in the actual bullshit. Im severly disapointed. You are not being purely logical...
>
> For interactions with the physical environment, I should have the blocks of the actual environement (the bar has an entry
> from top floor (stairs) and from outside). Pick what is possible from this scene (at the bar, if barman = wipe glass). And fr
> stop forcing already made events into blocs structures/how they r made. Opposite pls. Good blocs from techniques. Not from
> appliaction of those techniques.
>
> AND WHAT IM TALKING ABOUT HERE IN THIS MSG IS THE CONCEPTS OF HOW SEE THINGS SO U SHOULD ALSO MAKE OTHER YOUR OWN CONCLUSIONS
> in consequence.
>
> something like img 2 is weird. Like for lot of stuff uve generated if I change what is in the holes it doesnt make any sense
>
> something like : img 1
> should be something like Arrive. And the ai will know from the environment where to make it arrive from OR maybe it should
> know the entrances already
>
> Ok for "Showing that someone may have an agenda" lets say it is a multi blocks technique. And in this technique I want to add
> a block (an ACTION) that starts another technique? U gotta understand techniques are intertwined. So the way u made em dont
> work I think. Maybe separate more the concept of techniques and actions. Like a technique can only be that 3 actions with
> those criterias happen (spaced/spreaded during the scene). maybe complex causal chains (if x do y but if z do a unless b)
> could help here? idk
>
> Lets clarify the responsabilities and goal of this procedural scratch like system, what do u think should be in and out?
> Cause I think it should only be the chain of actions / what happens in the scene. Physically not the details with some
> exceptions
>
> img 3 : action c'est de garder un silence (fait par un personnage) pas d'avoir un shot (ce nest pas notre responsabilité)
>
> also some techniques serves both attachment and curiosity? Arent the blocs multipurpose and if they r why are they one
> colored.
>
> stop creating from given stories, forcing stuff in and think high level this technique is logical and fits most stories /
> environments. Think about from a logical point for each.
>
> img 4 is not a scene goal, more a constraint. What would be is rise the tension between x conflict. BECAUSE YES WE HAVE
> SUBPLOTS AND WE KEEP TRACK OF EM
>
> Tell me how u interpret what ive said. And what u would do in consequence + examples. Lets define what would be a good
> output. Make some rules (not the kind that arent tought off or shortcuts; sometime it may be shits like [if x do y but if z do
> a unless b] or complex shits like that). And lets do it together, you suggest cue, try to orient and I correct

## Ma lecture et ce que je propose (05/12, à corriger par Justin ; pas de code avant)

Le fond : j'ai transcrit des scènes déjà écrites en blocs à trous, au lieu de blocs génériques qui tiennent pour n'importe
quel contenu.

**Ce que je comprends**
1. Le décor fournit les actions possibles : ses entrées (taverne : escalier = l'étage, porte = dehors), ses objets et ce qu'on
   en fait, les gestes du rôle (barman → essuyer un verre).
2. Un bloc garde son sens quel que soit ce qu'on met dans ses trous.
3. Arriver = « Arrive » ; d'où, ça se déduit (où était la personne) ou le lieu le sait.
4. Une technique n'est pas une boîte : c'est un motif (ces actions, avec ces critères, espacées dans la scène). Les techniques
   s'entrecroisent : une action compte pour deux techniques, ou en lance une autre.
5. Le système ne fait que la chaîne de ce qui arrive (qui fait quoi, physiquement), pas les détails, sauf exceptions.
6. Garder le silence est une action d'un personnage ; un plan, c'est le lecteur.
7. Un bloc sert souvent plusieurs buts : une couleur ment.
8. Chaque technique doit être logique et tenir dans la plupart des histoires et des lieux.
9. Un objectif = faire bouger un fil suivi (`fils.js` : veut, obstacle, pèse plus, ouverte, indice…) ; « restent brouillés » =
   une contrainte.

**Mes conclusions**
- Trois choses séparées : les **actions** (vocabulaire petit, générique, typé, avec conditions et effets), les **techniques**
  (des motifs sur la chaîne : quelles actions, ordre, écart, si / sauf si, effet sur le public), le **décor + l'état** (qui est
  où, qui sait quoi, ce qui est possible ici).
- Une action a des conditions et des effets, pas des mots : Répondre exige une question en attente ; Défendre B exige que
  quelqu'un d'autre attaque B ; Partir exige d'être là, après il n'est plus là.
- Les répliques sortent des blocs : le bloc dit l'acte (accuse B de X), l'IA écrit les mots après.
- Ce que l'écran sait montrer borne le vocabulaire (porter un objet n'y est pas : « descend avec son sac » n'est pas jouable).
- Technique longue = setup → rappel → paiement (`REFERENCE-THEORIE-RECIT.md` § 6) : un motif dont les actions sont écartées,
  parfois sur plusieurs scènes.
- Couleur d'un bloc = le type d'action (parler, bouger, objet, silence, événement). Les buts = des pastilles. À l'écran : la
  chaîne au milieu, chaque technique = une piste à côté avec un point sur chaque action qu'elle utilise.

**Dedans / dehors**
- Dedans : qui fait quoi dans l'ordre ; les liens donc / mais ; ce que chacun apprend, ce qui change ; les fils touchés et les
  contraintes ; les techniques (pistes).
- Dehors : les mots (l'IA) ; plans, caméra, timing (lecteur, `mise.js`) ; les visages sauf si une technique en a besoin ; d'où
  on arrive (déduit) ; la description du lieu.
- Exception : un détail entre seulement s'il est une information (le public ou un perso en déduit quelque chose) ou si une
  technique l'exige (Sous-texte exige « sans hésitation » : c'est le signe).

**Un bon output** : pour une demande (fils à bouger, contraintes, décor, qui est là et son état), 8 à 20 actions telles que :
chacune est possible (décor, état, écran) ; chaque objectif est atteint par une action qu'on peut pointer ; aucune contrainte
cassée ; chaque action a une cause (l'action d'avant ou ce que veut celui qui la fait) ; la scène tourne autour d'un choix ou
d'une issue incertaine avec un enjeu de chaque côté ; chaque action sert un objectif ou une technique ; état A → état B ; test
des trous (d'autres personnes / objets du même type → toujours du sens) ; lisible sans les mots.

**Exemples**
```
Arrive(P)
  si P était à l'étage → par l'escalier ; sinon → par la porte
  sauf si P se cache → l'entrée de service (si le lieu en a une)
  après : P est là
```
```
Agenda (un motif, pas une boîte)
exige : P veut quelque chose de Q, caché du public (🔒), et ça sortira plus tard
P donne une raison innocente d'être là
puis 2 à 4 signes, jamais deux de suite, parmi :
  · P regarde Q au lieu de l'activité            ← c'est aussi « Inattention »
  · P répond tard ou à côté à une question simple
  · P ne fait pas ce que sa raison demande
si P sait une vérité sur Q → un signe peut être une réponse sur Q   ← lance « Sous-texte »
mais si Q remarque → les signes s'arrêtent, P doit esquiver (une autre technique)
sauf si l'objectif est de révéler → le dernier signe juste avant la révélation
effet : curiosité (que veut-il ?) + tension
```
Objectif ❌ « Franck et Jaimie restent brouillés » → ✅ 📈 le fil « la dette » (Franck ↔ Jaimie) pèse plus ; contrainte : ce fil
ne se ferme pas ici.

**Questions posées** : (1) le vocabulaire d'actions : ~30 (l'écran + les actes de parole) ou ~12 et on ajoute quand une
technique en a besoin ? (2) le décor : une fiche de lieu (entrées, objets, gestes de rôle), proposée par moi ou faite ensemble ?
(3) les règles : une technique à la fois (je propose le motif, il corrige), en commençant par Agenda, ou d'abord les actions de
base (Arrive, Partir, Se taire, Répondre) ?

## Ses corrections de ma lecture (05/12, gardées telles quelles)

> ta compréhension (section "Ce que je comprends") :
>
> 1. Oui plutot. Pas les objets. Ce que fais selon l'environnement. A une table = peux boire chope. Interactions directes = les
>    actions SI elles ont un meaning / contribue au flow. Sinon bloc de long silence vide (idk maybe il est triste) utiliser dans
>    un cas où il est accoudé au bar devient automatiquement qqchose en lien du genre il regarde sa chope de maniere vide
>    (décision du AI ou décision du systeme jsp. Maybe le system peux just add une petite texte subtile sur le systeme qui dit
>    que cest possible dans le cas et le Ai decide lui meme).
> 2. yes
> 3. Yes. Et ça doit faire du sens (pkoi elle serait en haut, agenda? elle habite la? pas besoin d'aller trop deep mais ça doit
>    faire du sens). ET aussi j'imagine qu'on garde la gestion de l'espace de chaque perso la aussi (rejoint x table)
> 4. yes
> 5. yes. Définir plus clairement?
> 6. Yes y va avoir un layer qui va transformer notre truc procedural en histoire visible.
> 7. yes... donc tu fais quoi?
> 8. YES. Keep that rule.
> 9. yes je pense
>
> tes conclusions sont toutes bonne sauf :
> "Une technique longue suit setup → rappel → paiement (ta référence, § 6). C'est un motif dont les actions sont espacées,
> parfois sur plusieurs scènes." : pas toujours mais par defaut oui (ça peux etre 2 aussi. Ça peux etre plus).
>
> tu dis dehors :
> * les plans, la caméra, le timing (le lecteur, `mise.js`) ;
> * les visages, sauf si une technique en a besoin ;
> * d'où on arrive (c'est déduit).
>
> mais dit toi que pour l'exemple que tu ma donné pour "Strangers pawn" quand tu fais bien certain moments (timing) jaimerai
> quil soit saved et reproduis donc parfois liés des éxécutions concrets de cette technique en **exemple**. Quand tu dis "d'où
> on arrive" je suis pas trop sur ce que tu veux dire? Le before?
>
> je ne comprend pas cet exemple :
> * Exigé par une technique : le Sous-texte exige « sans hésitation », parce que c'est le signe.
>
> pour cet exemple : "Une information : le sac, ça veut dire qu'elle part." comment tu ferai? Tu créerai une pose sheet du
> perso avec le bag? Comment ça apparait dans notre truc procedural ce genre de truc? Dans l'etat du perso jimagine?
>
> Ok je capte ta technique agenda. Qu'est ce qui est arbitraire et peux changer tho? L'ordre des choses peux changer, certain
> truc peuve se passer de manière un peux différente. Btw concretement en actions comment ça se traduit? Tu utilise catégorie
> d'actions? Btw tu pourrai link c memes action a autre technique qui s'entremele? Tu pourrai me faire un exemple (qui respecte
> ce dont lon as parlé ofc)
>
> pr img 4 tu as capté
>
> Ta section "Pour orienter" :
> 1. b
> 2. yea, simple, pas trop de trucs pr le moment
> 3. On peux commencer par agenda. Déja est ce que agenda c'est le plus spécifique qu'on peux avoir? Variantes? On itère mais tu
>    me les montre en visuels aussi pas juste en texte

## Version 4 (05/12) — Écrire › 🧩 Blocs de scène (`essais/creer/blocs-v4.html` ; la v3 reste dans `blocs-maquette.html`)

Trois onglets, tout 🟡 ma proposition :
- **Agenda : la technique**. À gauche la technique : assemblage de signes (S1 le regard, S2 le retard, S3 le prétexte ne tient
  pas = Inattention, S4 la réponse visée = Sous-texte, S5 il en sait trop, proposé) ; fixe / variable ; chaque signe = une
  condition sur une action de base ; les règles si / sauf si ; une exécution gardée (S1 de Stranger's Pawn). À droite la chaîne :
  des actions génériques, la couleur = le type d'action, les pastilles = ce qu'elle sert ; les techniques en **pistes** (●
  utilise, ○ exige, ■ arrête) ; une action peut être sur trois pistes. Cinq variantes qui changent la chaîne (le public ne sait
  pas / le public sait / Q remarque / la cible est une chose / subtil) et deux distributions (Ray → Justin : arrive par la
  porte ; Melissa → James : par l'escalier, elle loue une chambre en haut) = le test des trous.
- **Les 12 actions** : Arrive, Part, Rejoint · Questionne, Répond, Dit, Demande · Regarde, Se tait, Touche · Fait · Événement.
  Chacune : ce qu'elle exige, ce qu'elle change, ce qui est déduit. Les précisions (tard, tout de suite, les yeux sur 👤,
  lentement) seulement quand une technique les exige.
- **La taverne** : la fiche de lieu (entrées, où on peut être, ce qu'on y fait, pistes pour un silence soufflées à l'IA,
  événements).

Ses questions, mes réponses :
- « D'où on arrive » = l'entrée (porte ou escalier), déduite de là où la personne était avant la scène (sa fiche) : le bloc dit
  seulement « Arrive ».
- « Sans hésitation » : d'habitude, comment une réplique est dite appartient au calque visuel. Dans Sous-texte, le signe EST ce
  changement : P hésitait avant (« Uh… 26, 27 years »), puis répond tout de suite, les yeux sur Q. Si le calque visuel le joue
  avec une hésitation, la technique disparaît. Donc la technique écrit « tout de suite » sur l'action (et Agenda fournit le
  retard d'avant : les deux s'entremêlent).
- Le sac : dans l'état de la personne (« part ; un sac fait, visible »). Le calque visuel choisit comment le montrer : une pose
  avec le sac si la fiche en a une (`place.js` pose déjà un objet sur une pose), sinon un gros plan sur le sac à ses pieds.
- Technique longue : par défaut setup → rappel → paiement ; ça peut être 2 temps, ou plus (corrigé).

## Sa réponse sur la v4 (05/12, gardée telle quelle)

> pour "Distribution B : Melissa loue une chambre en haut, elle arrive par l'escalier." sure, ça doit etre connu du systeme et
> etre consistent sur les prochaines scenes, n'invente pas des faits qui créer des inconsistences long terme (prochaine fois que
> revient a la scene), source de vérités (on as deja ça je crois? pas sur). Agenda est bien. Prouve moi que systeme comprend ce
> que fait / doisi faire hors de ce chat tho. Tu sais exactement dans quel cas l'utilisé? A partir de quel but? Input? Comment
> le construire? Plusieurs tests / variantes / comment l'utilser dans d'autre contexte (different mood / secrets / environnement
> / personnages / contexte)? Tester voir si ça s'integre dans le systeme. End to end. Et aussi make sure que les prochains chats
> ne vont pas se tromper et comprendre TOUT ce qu'on c'est dit sur comment proceder pour pas avoir a redire. Et pouvoir créer
> d'autre techniques long terme (btw je pense que je vais essayer dans un autre chat soon den créer) Inattention et sous-texte
> peuve arriver pour plein de raison differente que pour cacher un agenda. Pt que puisquils peuve arriver pour differente
> intentions ça fait que les settings/les techniques change un peu selon. Donc ce sont des techniques a part. Pt que Agenda peux
> etre une intention/categorie/type plus? Qui regroupe des techniques. Pour les éxécutions gardées tu peux mettre des previews
> linked.
> 2. Explique moi les variantes en gros ce qui change entre chaque

## La v4 construite par le système (05/12)

Ce qui était dessiné à la main est maintenant **fait par le système** (`blocs.js`), et la page ne montre plus que ce qu'il produit.
Comment procéder (pour les prochains chats) : **`BLOCS-PROTOCOLE.md`**.

- **La source de vérité** (`MONDE`) : on n'avait que les noms (`story.js`) et la vérité de l'intrigue (`orch.js`), rien sur où
  vivent les gens. Maintenant : des faits avec leur provenance (J Justin · R une demande · D déduit et écrit). « Melissa loue une
  chambre en haut » = J. Ray : rien → déduit « ailleurs » (le moins engageant), écrit, gardé à la scène suivante. Une demande qui
  le contredit sans raison est ignorée ; avec une raison, le fait change et l'ancien reste, barré.
- **Agenda = une intention** (ton idée) qui prend cinq techniques autonomes : le regard, le retard, l'inattention, le sous-texte,
  il en sait trop (+ Esquive, à définir). Chaque technique a des réglages **par intention** (Inattention dans un agenda vise la
  cible ; dans un chagrin, le vide). Chagrin, Amour caché, Inquiétude, Menace sont posées, pas construites.
- **Quand** (`choose`) : à partir du mouvement du fil. Le public ne sait pas : ❓ ouverte, 🌱 semé, 🔎 indice, 👁️ on entrevoit ;
  le public sait : 📈 pèse plus, ⏳ ça approche ; 🔔 rappel = un seul signe déjà planté. Refusé (et dit quoi faire) : rien de caché,
  pas de paiement, la scène de la révélation, un fil qui veut qu'on voie, une cible ordinaire (Melissa et l'escalier).
- **Construire** (`build`) : le prétexte que le lieu offre d'abord, puis 2 à 4 signes jamais collés, dans un ordre logique
  (le regard en s'asseyant, le retard à la première question, le sous-texte après, l'inattention en dernier), chaque action
  vérifiée sur un état simulé, un journal de chaque choix, les faits lus et écrits.
- **13 tests** dans d'autres contextes (humeur, secret, lieu, personnes, public, remarque, cible chose, refus, quatre scènes de
  suite, une technique sous deux intentions, à partir de quel but) : 13/13, dans node et dans la page.
- **De bout en bout** : fil → demande → chaîne → prompt → mots (écrits par moi à partir du prompt seul : pas de clé ici) → pièce
  → jouée dans le vrai lecteur (`index.html?piece=essais/creer/blocs/ray-temoin.json`). `mise.js` sait maintenant tenir un
  temps (`hold`) : c'est le timing des **exécutions gardées**, avec un aperçu lié (▶ ouvre le lecteur juste avant).

## Sa réponse (05/12, gardée telle quelle)

> 1. Yes, et des variantes selon personnalité (si plus confiant, pas de euh), en concret quel moyen pour que ça fonctionne autant
> dans une voiture que dans un cas où ils sont pas etranger, et si ça dependait du secret (Strangers Pawn = le gars arrogant vois
> une fille, cest la femme de l'autre (marié))
> 2. Ça marche ig, si lautre lui offre une chope, quils font du small talk et que lautre ne la bois pas
> 3.
> 4. Fais les 2.
>
> Puis implemente dans notre system de blocs scratch quon avait fait (quitte a le changer dramatiquement). Avec les 12 actions.
> ask questions if needed
>
> Une maniere de copié le prompt pour creer du truc procedural de scene la scene avec dialogue (AI).

> btw "d'une ville d'où on n'oublie pas les visages" remplace ça stp, par qqchose de plus conversationel

> Oh please tell me this is not in : "dit comme on parle, pas une image écrite". I want every infos on how you did the techniques
> cause that is... just vague asf and that's exactly the reason why techniques may suck. Quick untoughtful conclusions. How clear
> and logical are u making the techniques.

## La v5 (05/12) : le moteur lit la chaîne, et l'audit

- **Le moteur est en deux pièces qui doivent être d'accord.** `build` choisit les actions ; `analyse` **lit** n'importe quelle
  chaîne (faite par le moteur ou à la main) et y reconnaît les techniques comme des motifs : ce qui attend qui, à qui c'est le
  tour, la chope offerte encore pleine, ce que P sait. Un test vérifie que le lecteur voit ce que le moteur visait.
- **Les contextes sont des fiches, pas du code** :
  - la personnalité (`PERSOS`) : confiant → pas de « euh » (J) ;
  - le lien (`LIENS`) : étrangers, se sont vus, connaissances, proches. Ça change le prétexte, la question neutre et le regard. Après une scène, le moteur écrit « se sont vus » ;
  - le secret (`SECRETS`) : une trahison passe par l'absente ;
  - le lieu : la voiture est une fiche de plus.
- **La chope de Justin** : Q offre, P dit oui, small talk, la chope reste pleine. C'est la forme « trace » d'Inattention (J).
- **Les 2** :
  - Esquive : 4 variantes ;
  - le paiement : 3 variantes. Il lit les signes plantés et la réplique gardée dans le monde, écrit « Justin sait » et ferme le fil ; ensuite, Agenda refuse.

  Tout est C.
- **21 tests**, 21/21.
- **La réplique** « D'une ville où on n'oublie pas les visages » est remplacée par « Un petit bled. » / « Tout le monde s'y connaît. ». La scène est rejouée et les captures refaites.
- **Sa critique** : la règle vague du prompt est retirée. **`TECHNIQUES-AUDIT.md`** liste chaque décision, d'où elle vient (J, C-lu ou C-inventé), ce que le moteur vérifie, ce que l'IA reçoit mot pour mot, et ce qui est flou ou faux. Trois erreurs contre son breakdown y sont listées :
  - la citation « Uhh… 34 » inventée ;
  - le Retard rendu « évasif » ;
  - l'ironie réservée aux confiants.

  Les deux premières sont corrigées ; la troisième attend sa réponse. On y trouve aussi le cas de la ville, décomposé, et 5 questions.
- **Pas fait, en attente de sa réponse** : l'éditeur Scratch v5 (palette des 12 actions, trous, lecture en direct, 📋 copier le prompt, ⚡ l'IA, ▶ jouer). Le bouton copier transmettrait les consignes floues que l'audit montre.

## Sa réponse à l'audit (05/12, gardée telle quelle)

> Darker then the question doesnt really mean anything. The "how" + lot of examples.
> And btw
>
> Jai lu TECHNIQUES AUDIT. Et tu semble vraiment avoir de la misère a comprendre ce qui cloche. La structure/direction / maniere
> de voir les choses dans ta reponse en tant que tel n'est pas la bonne. "Must ask a question that triggers xyz" here's 10
> examples from very different contexts/personalities/secrets each.
> Pour evaluer techniques jmerai avoir meilleur moyen (visuel concrets des differentes variantes?). Puis sur chacun des steps de
> la technique je peux clic et mettre un comment specifique puis a fin moyen de iterer avec claude (bouton copy pour wue je
> mett3 dabs le chat?)
>
> The "how" + lot of examples. Always at every steps I think is key.
> And the how must be clear (if x do y unless z then do a if b and c if d... Example ofc its not always like that but u get it)
>
> 2. Irrelevant. A question that creates x
> 5. We're gonna see

## Ce que j'en ai fait (05/12) : la revue des techniques

- **Ce qui clochait dans l'audit** : il jugeait les techniques après coup (des critères pour dire qu'une réplique est plate). Ce que Justin demande est l'inverse : **comment la faire**, étape par étape, avec des règles claires (SI / SINON SI / SAUF SI / TOUJOURS) et **beaucoup d'exemples à chaque étape**, dans des contextes très différents.
- **Le Sous-texte réécrit dans ce format** (`essais/creer/revue-techniques-data.js`, tout en C, à commenter) :
  1. la question (ce qu'elle doit créer) ;
  2. ce que P ressent pour Q, en un verbe, jamais dit ;
  3. la réponse : ce verbe, posé sur le sujet de la question ;
  4. la deuxième ligne ;
  5. ce que fait Q.

  Chaque étape a ses règles, et un exemple pour chacun des **10 mêmes contextes** :
  - Stranger's Pawn ;
  - Ray → Justin ;
  - Melissa → James ;
  - une ado timide et la copine de son père ;
  - une infirmière et le chauffard qui a tué son fils ;
  - un employé arrogant et le patron qui le renvoie ;
  - deux amis dans une voiture (amour) ;
  - une veuve et l'associé qui a volé ;
  - un flic infiltré au billard ;
  - deux sœurs, un départ.

  Chaque exemple dit quelle règle il suit. À l'étape 3, le plat (ce qu'on évite) est montré à côté, avec la règle qu'il casse. « Plus sombre que la question » est retiré.
- **La page** `essais/creer/revue-techniques.html`, ouverte par Écrire › 🔬 Revue des techniques. Deux vues :
  - par étape : le comment et les 10 exemples ;
  - par scène : un contexte d'un bout à l'autre.

  Chaque exemple est une case avec les personnages et les bulles. Il peut commenter chaque étape, chaque règle et chaque exemple (💬), et donner un verdict (✓ ~ ✗). **📋 Copier mes notes pour Claude** donne un texte avec le texte exact commenté, à coller dans le chat. Les notes restent dans son navigateur.
- **Ses réponses** :
  - Q2 : « A question that creates x » → l'étape 1 est écrite comme ça (« Doit : créer un sujet… »).
  - Q5 : « We're gonna see ».

## Sa réponse sur la revue du Sous-texte (05/12, gardée telle quelle)

Pendant qu'il lisait le doc « Sous-texte — la réponse parle de l'autre » :

> je dis ça mais attend avant de repondre , repond pas tt suite :
>
> "SI ce que P sait passe par un lieu (là où ça s'est passé, là où Q vit) → Q demande sur ce lieu : ce que P en pense, depuis quand il y est. J"
> Non, c'est pas comme ça que dois voir ça, la technique haut niveau :
>
> * Faire une question qui permet x et y (grosse liste d'exemples adaptés a multiple situation). Idéalement prendre x de ref déja existante de l'histoire (world?) + attach to it when/how/who its been used so the engine doesnt spam it

Puis il a collé une revue de ChatGPT, avec ses remarques dedans (« les --/* sont utilisé pour te montrer quand je parle »). Ses mots à lui :

> -- jai demandé a chatgpt de review ton truc:
>
> --- *pour les exemples de ce bloc, ils sont bon mais rappel qu'ils doive etre outputted de manière humaine (silence / reflexion/switch mid sentence, "well...") et c'est la meme pour tout (souviens toi de ce quon avait dans v3 (says x <shyly> <fast and with eye contact>))
>
> --- suggestions de chatgpt (reste critique) :
>
> ------------ Ma critique de ce output de chatgpt :
> le sous-texte devrait toujours passer par une question? Il ya a différente manière de passer du sous texte (donne moi exemples), cette technique devrait vraiment s'appeler sous texte ou qqchose de plus spécifique? (meme si le nom est laid, doit etre un nom accurate, suggere)
>
> j'aime bien ton "
> La différence est fondamentale :
> - Mauvaise approche : Si l'information passe par un lieu, poser une question sur le lieu.
> - Bonne approche : Trouver un sujet de conversation naturellement accessible qui permet à P d'exprimer indirectement quelque chose sur Q, sans que Q comprenne le deuxième sens." mais reste que la bonne approche reste un tout petit peu trop vague
>
> Dans la technique monte literralement des minivids des output (avec over le perso, son state "sans regarder" / "sourire ironique"; avec les silence / timing; avec le dialogue naturel)

La revue de ChatGPT elle-même, en bref :
- le lieu n'est qu'une possibilité ;
- des réservoirs d'ancrage (monde, personnages, passé, situation, futur…) ;
- 16 familles de questions (opinion, durée, habitude…) ;
- 5 critères pour choisir (naturalité, double potentiel, pertinence, discrétion, originalité) ;
- l'étape 2 en quatre (ressent, sait, veut communiquer au public, veut provoquer chez Q) ;
- Q n'a pas besoin d'être inconscient de tout ;
- séparer la technique de l'orchestrateur.

Il a jugé ses exemples bons, à condition qu'ils soient joués de manière humaine. Ses suggestions, il les a marquées « reste critique ».

## Ce que j'en ai fait (05/12) : la revue v1.1, jouée

Dans `essais/creer/revue-techniques.html` et `-data.js`, tout en C sauf ce qui vient de lui :

- **Les minivids.** Chaque exemple est joué : le décor, la caméra qui coupe sur celui qui parle ou se tait, la bulle, le silence et sa durée, et sur le perso, son visage et ce qu'il fait (« sans hésiter · les yeux sur J »). Le regard se voit : quand il regarde ailleurs, il se détourne. Une barre montre le timing (P, Q, silence, narration, gros plan, les numéros d'étape). On peut cliquer sur la barre ou sur une ligne du texte. Une case à cocher montre ce que le public entend.
- **Une source par scène.** Chaque scène est écrite une fois, temps par temps (`JEU`, avec le numéro d'étape). Les étapes montrent leurs temps, et « toute la scène » joue le reste. Le plat de l'étape 3 est joué pareil, avec la ligne plate.
- **Joué humain.** Stranger's Pawn suit son breakdown temps par temps : un silence les yeux sur J, « Uh… », il regarde l'échiquier, « I move here about… », il cherche, puis la vraie réponse. Les autres scènes ont :
  - des reprises (« Ça va… ça va cicatriser », « On rentre direct ou… / … on fait un détour ? ») ;
  - des « euh » chez les anxieux seulement ;
  - aucune hésitation chez Marc (arrogant) ;
  - la ligne du sous-texte nette (3f).
- **Tes questions (05/12)**, la nouvelle vue par défaut :
  1. **Pas toujours une question.** Dix voies, jouées dans la même situation (le mari sait, pour J et sa femme) : la situation seule, la réponse (la nôtre), la question qui sait, le prétexte, l'activité qui dit la suite, un autre à sa place, un geste ou un objet, ne pas répondre, les mots contre le ton, le détail qu'il ne devrait pas savoir. Chacune dit :
     - ce qui porte le sens ;
     - si le public doit déjà savoir ;
     - si Q tique ;
     - quand ça rate ;
     - sa source. Plusieurs viennent de ses notes (Write Good Dialogue § 5 : le pneu crevé, Whiplash, le chauffe-eau, la passe 3, le 2 + 2).
  2. **Le nom.** « Sous-texte » est la famille ; la nôtre est une voie. Six noms proposés. Ma lecture : « Le sujet à la place de l'autre », rangé en « Sous-texte › par la réponse ».
  3. **La bonne approche, précisée.** Ce qui est vague dans la phrase de ChatGPT, puis quatre formulations :
     - le geste + 3 conditions ;
     - en x et y ;
     - le test des deux lectures ;
     - en une phrase.
  4. **Sa référence du monde, avec son historique**, rendue concrète sur Stranger's Pawn : quelle référence a servi, quand, par qui, comment, et ce que le moteur peut encore en faire. Quatre règles proposées. L'historique vit sur la référence, pas dans la technique.
  5. **ChatGPT, revu de façon critique.** Je garde : le lieu n'est qu'une possibilité, les réservoirs, les familles de questions, séparer la technique et l'orchestrateur. En partie : l'étape 2 en quatre (« ce que P veut communiquer au public » est le travail de l'auteur, pas celui de P). Je ne garde pas :
     - les 5 critères : des effets, pas des moyens ;
     - « plusieurs candidats puis évaluer » ;
     - deux de ses quatre exemples (« Je ne fais plus cette erreur. » est une déclaration ; « Pour certains, oui. » fait tiquer Q) ;
     - « Q n'a pas besoin d'être inconscient » (si Q entend, c'est une confrontation).
- **Les règles 1a à 1d** portent sa note (« Non, c'est pas comme ça… »). Elles sont à refaire une fois qu'il aura répondu sur le nom et la voie.
- **Honnête.** Les sprites ont peu de visages : le mari « inquiet » garde la pose d'écoute, et c'est l'étiquette qui le dit. Les visages générés ne sont pas faits.

## Sa réponse sur « Tes questions » (05/12, gardée telle quelle)

> section "Tes questions" Ok dans 1 ce sont tous des excellents exemple. Et pt des techniques differentes. Pour 2, jaime les techniques différentes. Sous-texte est une catégorie avec plusieurs techniques. Par exemple : "Ne pas répondre" (et ces attributs qui ne sont pas juste du texte mais des trucs qui sintegre dans le systeme. qui seront réutilisé entre scenes) Utiliser quand: * Story wise : On veux Tease x information / ouvrir x open loop a cause que y * Character wise : Le personnage a une raison d'avoir honte ou de ne pas dire la vérité a 100%. * Character wise : Le personnage a une raison de leak cette information aussi (maladresse / arrogance / a besoin de semé le doute a cause de [x]) Requiert (a créer??): - Qu'on lui pose une question sur (pt maintenant le systeme va essayer de trouver moyen d'intégré cette question (peut etre meme provient elle d'une autre techniqu )) Effet : * Peux être utiliser pour de l'exposition * Open loop / Tease d'un potentiel secret ou genre tease [info] * Attachement au personnage par conflit intérieur? mais seulement si x critere est vrai * Augmenter la tension de la scène (engagingness) Execution : * how its done literally (the examples, ) and all of those shouldnt just be fking floating text but it should be connected to a system. The open loop opens x type of information. Like its fucking code or scratch. Logical. j'imagine qu'on choisis les trucs selon les intentions de scène (reveal x info (from an open loop from y scene that happened before?), tease x, open x loop for future y coming next scene) you rely too much on text and not on certain type. I like these blocs [information bizarrement connue de l'autre]. Cause then these blocs or the things they do can easily be reused / linked to other techniques. Exemple de spécificité a mettre dans les techniques (et pkoi je te demande des variantes), dans { Le mari « Vous jouez bien, pour un pharmacien. » en jouant · neutre / J … 1,2 s de silence il s’arrête · doute / J « Je vous ai dit que j’étais pharmacien ? » soupçonneux / Le mari « Vous en avez la tête. » sourire · sourire } l'information doit être lié au contexte, en plus spécifique, l'[information bizarrement connue de l'autre] doit être révélé pour une raison qui corrèle avec []. Si les pharmaciens ne sont pas réputé pour bien joué aux dés (si ils joue au dés) alors ça fais du sens. Sinon, non. ^ THIS IS THE KIND OF THING I MEAN BY SPECIFICITY AND WHERE AI GOES WRONG OFTEN. most techniques miss that right now. et je pense a ça mais le fait que le perso qui dit l'information bizarrement connue connaisse cette info peux etre connu de l'audience dans certain contexte (révélé par x moyen avant) ou non. I'm also really asking myself how the system is going to connect that to the story generation system. Like he knows that info because he did x before, why did he do it, how this loop is going to be closed? Like putting this opens an unclosed loop. qu'est ce qui est arrivé aux techniques qui s'entrecroise et qui sont sur multiple blocs (parfois sous pause?) and like shouldnt the kind of technique that u putted in columns next to action blocs juste be like a suite of blocs [] et oui garde l'historique de exactement ce qui a été utilisé

## Ce que j'en ai fait (05/12) : le Sous-texte en types et en blocs (`soustexte.js`)

Un moteur à part, qui reprend les 12 actions de `blocs.js` (chaque bloc typé pose des actions génériques). Tout en C sauf sa structure et ses mots (J). Page : Écrire › 🔬 Revue des techniques › **🧩 En blocs** (la vue par défaut).

- **Une catégorie.** Les 10 voies sont 10 techniques de la catégorie Sous-texte. Deux sont construites : **Ne pas répondre** (son nom, J) et **Il en sait trop** (la voie « le détail », nom C). Les 8 autres sont posées, avec un nom C.
- **Sa structure, telle quelle** : Utiliser quand (histoire / personnage : cacher, fuir) · Requiert · Effets · Exécution. L'exécution est une **suite de blocs** (« définir … » comme Scratch). Chaque bloc a des **trous typés** : 👤 personne, ℹ️ info, 📅 événement, ❓ boucle, 💭 motif, 🎲 comportement, 🏷️ réputation, 💬 réplique, 🌉 pont.
- **Les effets sont calculés** à chaque scène, avec la raison de chaque ✓ ou ✗ ; ils ne sont pas écrits. Pour l'attachement, je propose 3 conditions, toutes : il cache par honte ou pour protéger · le public sait ce qu'il cache · l'effort se voit. Le mari n'y a pas droit (stratégie : on le craint, effet « menace ») ; Théo oui.
- **Le bloc [information bizarrement connue de l'autre]** (son nom, J) ne s'emboîte qu'avec un **pont** : pourquoi l'info sort maintenant. Le pont se choisit par la **sorte** de l'info :
  - qui il est (son métier) → ce qu'on vient de voir Q faire va contre sa réputation (« Vous prenez des risques, pour un pharmacien. ») ou comme elle (plus faible) ;
  - une habitude, un lien, un passé → l'écho : Q dit une chose vague, P donne le détail exact (« Dix ans. »).
  « Vous jouez bien, pour un pharmacien » est refusé (aucun trait réputé), et le moteur dit ce qui marcherait. Une grille montre chaque métier × chaque comportement. Les réputations sont C.
- **Comment P le sait** est un 📅 événement du monde : qui, quoi, pourquoi (un motif), la trace, ce qu'il trahirait, si le public l'a vu. S'il manque, le moteur écrit le moins engageant (D) et le dit.
- **Les boucles sont typées** :
  - 🔎 la source (« Comment le mari sait-il que J est pharmacien ? ») se ferme par un événement ;
  - ❓ le secret se ferme par une info ;
  - ⏳ l'issue sert quand le public sait déjà.
  Chacune garde qui l'a ouverte, qui l'a relancée et qui la ferme. Les fermetures possibles : une trace, un autre le dit, l'aveu (pas avant la confrontation), le montrer (à décider).
- **Choisi par les intentions de scène** (les siennes) : ouvrir, teaser, révéler. Le moteur cherche ce qu'une technique requiert chez une autre : la question que Ne pas répondre requiert vient d'Il en sait trop (Q remarque). Sinon, il ajoute une question banale de la sorte de l'info. Le journal dit pourquoi chaque technique est prise ou pas.
- **Les techniques s'entrecroisent à nouveau** : la question de J et « Jouez. » sont chacune un bloc de deux techniques. Le prétexte se met en pause (tirets). Les pistes ne sont plus qu'une vue de où les blocs sont tombés.
- **L'historique exact** : la scène, la technique, les blocs, chaque trou rempli (l'info, l'événement, le pont, la réputation, le comportement, les motifs), les mots, les boucles. Il porte quatre règles :
  - h1 : pas deux scènes de suite ;
  - h2 : une info déjà dite à Q ne se redit pas ;
  - h3 : ne pas répondre deux fois sur la même chose (Q comprend) ;
  - h4 : une réputation sert une fois.
- **Six cas joués**, construits par le moteur depuis un monde et des intentions :
  - A : le parc ;
  - B : le parc, le public a vu le mari suivre J ;
  - C : Théo, la honte ;
  - D : Ray, la maladresse ;
  - X : le refus du pharmacien ;
  - E : la source écrite par le moteur.
  Plus une suite dans le même monde : la scène, la même scène refusée, la boucle fermée par une trace, un nouvel essai refusé.
- Tests : `node essais/creer/soustexte-tests.js` (12/12).
- **Ses 3 questions** (sur la page) : le critère d'attachement · les motifs ajoutés · qui donne les réputations (et garder « comme sa réputation » ?).

## Son message du 06/12 (gardé tel quel)

> Tu dis "Une technique = une suite de blocs." tu veux dire blocs de scene
>
> If you try to simulate 4 scenes (scenes receive shits from other scenes). Linked with each others (using techniques) and generated by our main system from a prompt. Like scenes are one of the step but if I remember right before something creates the episodes or like a baseline for the scenes. Do they give scenes objectives? If not then that mean we should change the story system?
>
> Dans "En blocs" dans revue des techniques. L'exemple après 1234 est très fort. Tu peux le recreer
>
> Lets say we only focus the 2 techniques for now.
>
> I would like a really simple "Blocs de scène v4" (made in a way that accomodate) where u can actually make scenes (like in scratch, I drag the stuff look at v3 to see the kind of system of manual dragging I mean) and add the necessary complexity layers for this to work. Actually allow de la personalisation et variété et souvient toi de quoi on a parler avant (locations..., other stuff). Jimagine que doit avoir constraints pour que technique fasse du sens?
>
> Très très bon ce qu'on as mais jai limpression que tu ma trop suivi au mots pour la technique et que tu rely encore sur des plutot que une structure first principles, purement logic comme mcreator ou scratch. Utiliser quand / Requiert / Effets / Éxécution est bien en ce moment.
>
> Je veux faire un baseline pour créer toutes techniques futures. On fait ça ensemble. Isole les.
>
> Je veux massivement les tester ensuite. Genre tu va me spam des exemples (on va tester extérieurement a ce chat pour voir si performe sans contexte de chat, juste avec la technique). Puis refiner les regles / variantes / cas.
>
> Fait moi comprendre ce concept de pont mieux?? En court et exemples court bullet list pour techniques autre / hypothetique
>
> Parfois dans les techniques disont sous 3 dans "information bizarrement connue de l'autre" je vois infos / ponts / declencheurs comme blocs, mais est ce que tout infos, ponts et declencheurs fonctionne?? Si non, alors cest des conditions que dans des blocs similaire doive etre mise et respecter

## Ce que j'en ai fait (06/12) : le noyau et l'éditeur v5

Écrire › 🧩 Blocs de scène ouvre maintenant **`essais/creer/blocs-v5.html`** (v4 reste accessible par le lien en haut à droite).

- **« Une suite de blocs » = des blocs de scène.** Oui. Ce sont les blocs génériques du noyau (arrive, commence, joue, dit, laisse voir, demande, se tait, esquive, voit…), les mêmes pour toutes les techniques.
- **Le noyau, first principles** (`noyau.js`, C sauf les mots de Justin) :
  - **un état** : qui sait quoi, qui sait que l'autre sait, qui doute, ce que le public sait, les boucles, l'historique ; et par scène : qui est là, l'activité, la question qui attend, ce qui a été dit, qui a tiqué ;
  - **des blocs typés** : chacun a des trous typés (👤 personne, ℹ️ info, 📅 événement, 🎲 geste, 💬 phrase, ↩️ manière), des **conditions** (`pre`) et ce qu'il change dans l'état (`fait`) ;
  - **des conditions réutilisables** (`CONDS`) : `sait`, `sur`, `passe`, `pasSaitQue`, `pont`, `question`, `motif`… Un bloc les nomme ; elles ne sont écrites qu'une fois ;
  - **des règles du public** (`REGLES` R1 à R8) : ce que le public apprend, les boucles qui s'ouvrent ou se ferment, l'ironie, la tension, l'attachement. Elles lisent les changements d'état : **une technique n'écrit aucun effet** ;
  - **les techniques = des motifs sur la chaîne** : rôles (P, Q, X), Utiliser quand, Requiert (des conditions nommées), Exécution (des blocs, un bloc clé), Effets (les règles qu'on attend). Le noyau les reconnaît dans n'importe quelle chaîne, faite à la main ou non.
- **h2 et h3 sont devenues des faits de l'état** :
  - h2 (« ne pas redire ») = `pasSaitQue` : Q sait déjà que P sait ;
  - h3 (« ne pas répondre deux fois ») = `pasDoute` : Q doute déjà.
  Il reste deux règles de style : h1 (pas deux scènes de suite), h4 (une réputation sert une fois).
- **L'exemple « après 1234 », refait en 4 scènes liées** (le parc), chacune avec ses objectifs :
  - 1 · la pharmacie : le public voit que J est pharmacien, puis Sophia, les mardis ;
  - 2 · le parc : Il en sait trop + Ne pas répondre → 🔎 « comment le mari sait-il ? » et ❓ « le mari sait-il, pour J et Sophia ? » s'ouvrent ;
  - 3 · devant la pharmacie : le public voit la voiture grise → les deux se ferment ; ❓ devient ⏳ « J va-t-il comprendre que le mari sait ? » ;
  - 4 · le parc, la semaine d'après : l'écho (« Le mardi, c'est sacré. ») → l'ironie remplace 🔎.
  Tous les objectifs sont atteints ; chaque scène reçoit les boucles des scènes d'avant (« ⬅ Elle reçoit »).
- **L'éditeur** : glisser-déposer comme la v3, et au téléphone on touche puis on touche l'endroit. Il a :
  - une palette par catégorie, des trous typés qui s'allument vert ou rouge, un dépôt refusé qui tremble et dit pourquoi, et un avertissement quand un dépôt casse un bloc plus loin ;
  - des lieux (parc, taverne, voiture qui roule, pharmacie, rue) qui donnent les activités possibles ; on ne sort pas d'une voiture qui roule ;
  - des personnes, des infos, des événements et des phrases qu'on ajoute soi-même, et 3 histoires (le parc, la taverne, la voiture) ;
  - les objectifs de chaque scène, ✓ ou ✗ ;
  - à droite : la scène jouée en minivid, l'état après le bloc choisi, les techniques reconnues avec chaque condition, les boucles de toute l'histoire, l'historique et les tests.
- **Les techniques, seules** (📄) : `isoler()` sort chaque technique en texte, sans rien d'autre. Le 📐 gabarit pour toutes les techniques futures :
  - Rôles (C) · Utiliser quand (J) · Requiert (J) · Exécution (J) · Effets (J) · Ne pas (C) ;
  - 3 façons de le remplir : **A** le minimum, **B** avec les rôles (ce qui est fait), **C** B + des variantes. **À lui de choisir.**
- **Le banc d'essai** (🧪) : 12 à 96 cas tirés d'une graine. Un cas sur deux a un piège, une seule condition qui manque : pas de trait, pas de réputation, un secret, un trajet, un écho vide, pas de source, déjà su, pas de raison de fuir, pas de raison de cacher, déjà en doute. Pour chaque cas, on peut copier le prompt (la technique seule + la scène + la consigne). On copie aussi les réponses du noyau pour comparer.
- **Le pont, en court** (❓) : la raison pour laquelle une chose sort maintenant, avec 5 techniques, dont 4 hypothétiques. Puis la réponse à « est-ce que toute info, tout pont, tout déclencheur marche ? » : non, ce sont les conditions du bloc *laisse voir*, des objets du noyau, et tout bloc semblable les porte. La grille métier × geste le montre.
- **Les scènes ont-elles des objectifs ? (`orch.js`)** Oui, mais en texte. Chaque scène a une carte : ce qu'on veut, l'opposition, l'objet, le choix, le changement, la question à l'entrée et à la sortie, l'ironie, les noms des techniques. Ma proposition (C) : changer ce que le système d'histoire **sort**, pas tout le système. Il sortirait des objectifs typés sur les infos du monde (ouvrir 🔎 sur X, teaser Y, révéler Z), que le noyau sait vérifier.
- Tests : `node essais/creer/noyau-tests.js` (21/21).
- **Ses questions** :
  - le gabarit, A, B ou C ?
  - garder Rôles et Ne pas ?
  - les 3 conditions d'attachement (R5) ;
  - quand un dépôt casse un bloc plus loin : refuser, ou seulement avertir (aujourd'hui : avertir) ?

---

## Son message (06/12, après le noyau v1), mot pour mot

> Le banc d'essai test dans different settings/moments (scifi, in a climax, no games like chess or dices, angry? Different emotions? In a fight? Between 2 groups? 3 persons? Different patterns and personality?, lot of variants types u see, contexts (one in prison, one outside) aussi dans bcoup differentes variantes de la technique elle meme + des merges avec dautre techniques). Et donne des outputs du genre les minivids. Les activités faite peuve etre manger ensemble autour dune table, combattre, conduire, plein de differentes choses pas juste les dés / échecs btw. Also de la v3 complexe, suggere moi tu ajouterai quoi back (les tones? "Shyly", ways to do stuff). La gabarit - Les blocs (action générique) : j'imagine que on va créer des blocs supplémentaires Dans la section "Trois façons de remplir le gabarit (à toi de choisir)" : ABC comprend pas les choix. Comment sont utilisés "Les conditions" / "Les règles du public". Fais attention au liens faible : "Vous savez vous arrêter" comme "comptable". Btw dont keep always keep it simplistic think bout more stuff u could do : "I see your good at math. perks to be an accountant I presume." Ok so I want prompt to story. Then to scenes (the 2 first scenes and the rest as slideshow) lets make it. Simple asf screen that shows me (we may already have a baseline for it) 1. Screen to put a prompt 2. If no claude key ask for one 3. It generates (U_) 4. Ask me for the necessary pose sheets ig (ref imgs + prompts) (I can put em or not, for missing poses ull just put a text over the character telling what he does). 5. I can check the 2 scenes view like Blocs de scène -> "L'éditeur" format OR just play it 6. Alternate Tell me if anything is missing on my part in order for this to work? If not make it.

Avec une capture de l'en-tête de la v5 : des flèches sur « 📄 Les techniques, seules », « 🧪 Banc d'essai », « ❓ Le pont, les conditions », marquées « pas encore checké ».

## Ce que j'en ai fait (06/12) : noyau v2, banc en situations, techniques expliquées, le pilote

- **Le noyau v2** (`noyau.js`) :
  - **le catalogue vient du monde** : lieux, activités et leurs gestes, métiers, traits, phrases. Le catalogue par défaut a de nouvelles activités : cartes, repas, combat, conduite, réparation, le quart, le parloir. Un monde (une histoire générée) apporte les siens : la station spatiale, la forge, le moine…
  - **le lien faible est refusé**. Les réputations sont pondérées : ★★ = ce qu'on dit d'abord du métier, ★ = on le dit aussi. Un geste a un `net` : 2 s'il montre clairement le trait, 1 s'il est ambigu. Le lien tient seulement s'il est fort des deux côtés. « Vous savez vous arrêter », pour un comptable, est refusé avec les deux raisons : on peut aussi lire « il est fatigué » ; « prudent » n'est pas ce qu'on dit d'abord des comptables. Le noyau propose ce qui marcherait à la place ;
  - **5 formes de réplique selon le motif de fuir**, contre ou comme la réputation. La sienne est là : « Vous comptez vite. L'avantage d'être comptable, j'imagine. » (arrogance, comme, C-lu) ;
  - **les émotions** (🌡️) changent les silences, le visage et la voix : en colère ×0,6, triste ×1,4, épuisé ×1,5. **Les tons** (🎭) viennent de la v3 : « timidement » (son « Shyly »), sèchement, à voix basse…
  - **les témoins** (R9) apprennent ce qu'ils entendent, sauf à voix basse. **La réponse volée** (R10) : un autre répond à sa place, une 3e technique (C) ;
  - **les détenus** ne partent pas : la scène coupe sur leur silence ;
  - « comment vous savez ? » demande d'abord que Q sache que P sait (`saitQue`).
- **Le banc d'essai v2** : 42 situations par groupe, chacune jouée en minivid. Les groupes : ailleurs (sci-fi, prison, voiture, repas, combat), moments (climax…), émotions, plusieurs (3 personnes, 2 groupes), variantes de chaque technique, fusions, pièges. Le mode hasard est gardé. Pour chaque cas, on copie le prompt (la technique seule + la scène) pour tester hors du chat. `essais/creer/minivid.js` = le lecteur partagé : jusqu'à 4 personnes ; une pose manquante = son texte, en jaune, sur la personne.
- **📄 Les techniques, seules**, ses questions :
  - **comment servent les conditions et les règles** : une démo en direct sur un vrai bloc (le parc, scène 2, « le mari laisse voir »). On voit les conditions testées une à une sur l'état, ce que le bloc joue, ce qu'il change dans l'état, les règles du public qui lisent ce changement, puis la technique au-dessus. 6 boutons changent une chose : J défend, J joue bien, sans le coup, il laisse voir le secret, le mari sans raison… ;
  - **A, B, C** : la même technique (Ne pas répondre) écrite trois fois côte à côte, avec ce que ça change pour le système. Ma recommandation : **B pour toutes**, C seulement quand une variante change ce que le public en tire ;
  - **les blocs** : oui, on en crée. Comment on en fait un, ceux arrivés depuis la v1, 7 candidats (C) avec ce qu'il manque au noyau pour chacun ;
  - **la v3, ce que je ramènerais** : tons et émotions (faits), le suivi temps par temps des Piles (en premier), le choix A/B, l'objectif de la personne, l'engagement, payer les techniques longues.
- **❓ La grille du pont** : 5 activités × 12 métiers, avec la force du lien (✓ contre, ✓ comme, ~ faible, ✗).
- **🎬 Le pilote** (`essais/creer/pilote.html` + `pilote.js`, Écrire › 🎬 Le pilote). Les étapes :
  1. l'idée ;
  2. la clé, si elle manque (`smt-key`, la même partout) ;
  3. Claude écrit, en continu. Haiku 5.5 (`claude-haiku-5-5`) : sa règle « Haiku, rien de plus gros ». Deux appels :
     - l'histoire : le conflit philosophique, les personnes (veut, cache, motifs), le monde en données, 6 à 8 scènes ;
     - les 2 premières scènes, en blocs du noyau.
  4. les visages et les décors, facultatifs :
     - pour chaque personne, les 6 poses que les 2 scènes demandent (★ = utilisée) ;
     - 📋 le prompt de l'image de référence, 📋 le prompt de la planche (le format de `forge.js` : vert, 3 × 2) ;
     - ⬆ la planche, découpée ici (le vert enlevé), ou une pose seule ; ou un visage du jeu ;
     - les décors : 📋 le prompt, ⬆ l'image. Sans image : une silhouette, et ce qu'il fait écrit en jaune sur lui.
  5. voir : ▶ Jouer (la scène 1, puis la 2, puis la suite en diapos) ou 🧩 L'éditeur (blocs-v5, avec son histoire et ses images) ;
  6. on passe de l'un à l'autre ; ce qu'il change dans l'éditeur se joue en revenant à ▶.
  Les ✗ du noyau sont une vue : rien n'est renvoyé à l'IA. Un problème se règle dans le prompt (`SYS1`, `SYS2`, `prompt1`, `prompt2`).
- **📄 L'exemple** (« Trente ans », `pilote-exemple.js`) : écrit par Claude (Opus) dans le chat, **pas par le système**, à la forme exacte des réponses de Haiku. Il sert aux tests et à voir le chemin sans clé.
- **Honnête** : il n'y a pas de clé ici, donc **aucun vrai appel à Haiku n'a été fait**. Le chemin est testé avec des réponses simulées (le même flux continu que l'API) : idée → clé → 2 appels → visages → jouer → éditeur, sur ordinateur et au téléphone.
- Tests : noyau 31/31, pilote 12/12, sous-texte 12/12, blocs 21/21.
- **Ses questions** :
  - A, B ou C (je recommande B) ;
  - les blocs candidats à faire d'abord ;
  - quoi ramener de la v3 en premier (je dirais le suivi temps par temps) ;
  - le pilote écrit en français (le noyau écrit en français) : ou en anglais ?
  - Haiku 5.5 pour le pilote (le reste du jeu est encore sur Haiku 4.5) : on passe tout à 5.5 ?


## 07/12 — His message (word for word) and the major switch to English

With the image of his green base pose sheet (kept as `essais/creer/style-reference.webp`).

```text
B pour le moment

quand je disais "j’imagine que on va créer des blocs supplémentaires" je voulai dire au fur et a mesure qu'on créer des techniques, genre selon ce que les techniques requierts. Je parlais aussi des "Les blocs (actions génériques)", "Les règles du public" et "conditions".

Ton processus en 5 étapes pour la technique est très bien.

Tu as ramener 

* Le suivi temps par temps (ce que chacun fait / veut vraiment / ressent? jaimerai bien quils soit la je pense.
* Les techniques longues (on embarque sur une technique longue après, suggère selon ce qu'on as deja)
* et L’objectif de la personne dans la scène


La on as une organisation très messy et surtout polluée de tout.
Possible de garder purement l'infos de technique faites qqpart? Une banque actually clean?

Dans l'editeur v5, clic sur un event montre strictement ce qui est lié avec ce bloc a droite (la ya trop d'infos). État de chaque perso. Et sur la minivid ça montre le bon moment (en pause). Si boucle ouverte ça le dit, si boucle fermé.

Dans ce cas, dans le banc d'essai, jsp comment te dire que c mauvais mais en vrai j'aimerai que l'intention(s) de base soit dite au dessu des exemples (des exemples qui peuve vraiment arriver). La on dirait que je vois pas comment le systeme arriverait a ça. Et la partie texte devrait par defaut tjrs etre unfolded. Dans ça quel agenda ferai en sorte qu'il dise "Vous serrez chaque vis au quart de tour. Normal, pour un ingénieur.", c'est étrange, pt une blague/tease du genre "Ingenior hands do wonders eh?"...
"(Éli ouvre le panneau. Des fils, partout.)
(Éli serre chaque vis, une par une, au même couple.)
Claire : « Vous serrez chaque vis au quart de tour. Normal, pour un ingénieur. » (vite, sans réfléchir)
(Claire, silence 0,6 s, il se rend compte)
(Éli, silence 1,2 s, il s’arrête)
Éli : « Je vous ai dit que j’étais ingénieur ? »"
Par exemple dans "L’écho · un passé" le contexte pourrait etre que claire fais le lien parce que il as eu une conversation avec la soeur de l'autre avant. "Votre soeur me l'as dit". Puis ça lance la convo sur la soeur et on apprend que Claire frequentai la soeur.

moyen de choisir entre haiku/sonnet/opus possible un ti dropdown par defaut a haiku?
5.5 oui.

Jaimerai un major switch en anglais honnetement. La plupart des choses en anglais.

Conditions et règles du public on sait que les techniques peuve en ajouter right?

for pose sheet you didnt get it, dont gen 2 imgs (pas d'image de reference pour le moment). The first image is the pose sheet. Always give artstyle reference (justin base posesheet with green background I gave u). 

Prompt (unperfect) I putted in  (it worked tho) :
"the given img is an artstyle reference.

The EXACT character is : Marc, 61 years old, for a 2D story game. Chef cuisinier, grand, ventre rond, barbe blanche courte, veste de cuisine blanche tachée, torchon sur l’épaule.

Create a character pose sheet of THIS EXACT character, full body. Image 1 is the reference: it is the character AND the art style. Copy both exactly: face, hair, body, outfit, colors, line, shading. Nothing added, nothing removed.

WHO THEY ARE: Marc. Chef cuisinier, grand, ventre rond, barbe blanche courte, veste de cuisine blanche tachée, torchon sur l’épaule. They want: que la soirée des trente ans soit parfaite.

Format: portrait image, 2:3. An invisible grid of 6 equal cells, 3 columns × 2 rows, exactly the same size. NO lines, NO borders, NO frames between them.

Background: one flat, pure chroma-key green (#00FF00) everywhere, the same green in every cell. No gradient, no shadow, no glow. The character wears nothing green.

In every cell: the same character, full body from head to feet, centered, same size, feet at the same height, with a clear margin of green on all sides. No text, no labels, no props.

Angle, the same in all 6 cells: three-quarter view, turned slightly toward the right, like image 1. Camera at chest height.

Row 1, left to right:
1. neutral, standing, listening
2. talking, mouth open, one hand slightly raised
3. a small one-sided smile, confident

Row 2, left to right:
4. doubtful: eyes narrowed, a hand near the chin
5. cold and closed: arms crossed, flat stare
6. ashamed: eyes down, shoulders in

The face says what they feel; the mouth is open only where a cell says so. Keep it natural, like the reference."
```

**What is done (07/12)** (everything below is in English now):
- **`core.js`**: the core (was `noyau.js` v2), in English. It adds each person's **goal in the scene** (typed: find out, find out how they know, keep it hidden, get under their skin, keep the activity going; ⏳ open · 🛡 holding · ✓ done · ✗ lost, read on the state at every block) and the **beat-by-beat tracking** of « Les piles » on every block (does · really wants · feels · what it does to them inside).
- **`techniques-bank.js`**: the clean bank. Only the 3 techniques that are made (Knows too much, Don't answer, Someone answers for them), format B, each with his words, its status (draft), what it added to the core, where it is tested. Écrire › 📚 Technique bank.
- **Yes, techniques add** blocks, conditions and audience rules as they need them. Example: the source that raises a question (« Your sister told me. ») added the rule **R11**: how P knew comes out, and it brings in someone new → ❓ opens on that link (bench case e3: « You know my sister? » / « We were seeing each other. For a year. »).
- **The tease**: a reason to let it slip, « teasing » (C-lu, his line): « Engineer hands do wonders, eh? » (bench case k12).
- **The editor** (`blocs-v5.html`): click a block → the right panel shows only what is linked to it: the minivid paused on it, its conditions, what it does, the loops it opens / brings back / closes (and what is open at that moment), the techniques it is part of, each person after it (does, goal, really wants, feels, knows; new = green), the audience. Under the stack: 📈 beat by beat.
- **The bench**: each case says first the situation (why here, why now · what each one wants here · the intent behind the technique), then the minivid, then the scene in text, unfolded.
- **The pilot**: model dropdown (Haiku 5.5 by default, Sonnet 5.5, Opus 5.5); one image per person (the pose sheet), his prompt as the base, always with his art-style reference to download and give.
- Tests: core 39/39, pilot 15/15 (and the old ones still pass: noyau 31, sous-texte 12, blocs 21).
- **A mistake, caught**: the bank was first written into `bank.js`, which is the media bank (sounds, guides, prompts). Restored from git before anything was pushed; the technique bank is `techniques-bank.js`.

**Questions for him**: the long technique to build next (my suggestion: « the tell »); may the old engines (`noyau.js`, `soustexte.js` and their cases and tests) be deleted; the rest of the site in English too?

## His message (07/12, later — kept as is)

> It didn’t work: key refused (401) and no option to put the key
>
> dans technique bank il manque juste les exemples (dropdown)
>
> is our system good enough that without AI, I can just drop the scenes objective and it makes me a scene (in blocks, techniques), thinking bout all the criterias and sources of truth?
>
> The long technique : 2
>
> btw for "« j’aimerai que l’intention(s) de base soit dite au dessu des exemples (des exemples qui peuve vraiment arriver) »" I meant intentions des persos ET intention de l'histoire.
>
> Give me organisation ideas so I can actually iterate on the system have it clear. A à Z.
> J'ai l'impression qu'au final, on crée des choses et ils sont oubliés.
> Maybe check our old files : Forge-orchestration.md and the answers file that followed up (revue, long-terme, forge-ecran, forge-cap, atelier-techniques, ATELIER-PROTOCOLE.md)
>
> genre a chaque fois qu'on work sur le system ça oublie qqchose pour en build d'autre. SAUF QUE LA POUR UNE FOIS AVEC EDITEUR on dirait qu'on se rapproche de qqchose d'assez concret et comprenable pour être gardé.
>
> Like hella fucking clear system working and iterable that covers like everything.
>
> Like (small example) How location clearly works. (like when u create stuff do it like its a C# class less like its a text hulabaloo from AI).
> this is an example among another fr there absolutely is other stuff that feels like that (episodes org?)
>
> I remember we had a sick doc with all the concepts to think about from a high level perspective it was so good I dont remember which .md.
>
> For ur questions I just do not know cause we've been building too much, idk if there's interesting stuff from the old engines we're forgetting.
>
> Maybe we should work through micro systems, instead of telling u "remember that" for x domain  only do this?? And maybe I should let you build less and put more effort into claryfing? Also I dont always understand everything ur giving me shits you like to flood the screen with text. And since AI "copies the words of people who said logical things. It may have to mix a bunch of different responses together until it gets something that parses as proper english, but that doesn't mean it reached the conclusion from a direct result of actual logic." how should I manage a system that I want to be logical. My critique to you is always to be more logical...
>
> I'm also thinking about examples like lets take techniques, you give me an example of what you think is a variant of a technique or anything, then I approve or correct it. Then you keep good examples & you especially keep bad examples next to good examples with an explanation (sometime) and maybe add a criteria with it. For me to get it as a human, visually. Green box next to red box with the "(Hugo sets up the pieces.)
> (Nora arrives.)
> Nora: « A game? » (sits down without waiting for an answer)
> Hugo: « Sure. »
> (Hugo brings the queen out on move three.)
> Nora: « You take risks for a pharmacist. » (playing, eyes down)
> (Hugo, silence 1.2 s, stops)
> Hugo: « Did I tell you I was a pharmacist? »" (example) part.

**What is done (07/12, later)**:
- **The pilot's key**: a 🔑 Key button is always in the header. When Claude refuses a key (401), the page goes back to the key screen. It shows the saved key (start and end only), the API's own reason, and where to get a new key. A new key replaces the old one, and the saved key can be forgotten. Tested with a faked 401.
- **The bank's examples**: each technique card ends with a dropdown, **✓ / ✗ Examples**. There are 12 pairs: 7 for Knows too much, 3 for Don't answer, 2 for Someone answers.
  - A pair is a bench situation and the same situation with ONE thing changed: green box (it works) next to red box (it doesn't), each scene in text.
  - Each pair names its criterion and the condition that refuses it. Two of them are checked before the block is placed: the core doesn't even try it.
  - He marks each pair 👍 / 👎 with a note, then 📋 copies his verdicts.
  - The pairs are data in `techniques-bank.js` (`examples`). A core test checks every pair: ✓ works, ✗ doesn't, refused by the named condition.
- **The story's intention**: « What the story wants from this scene » (the scene objectives, ✓ / ✗) is now above every example, next to what each one wants.
- **`SYSTEME.md`**: the entry point.
  - The method: one domain at a time, as a class, ✓ / ✗ pairs before code.
  - The 33 domains, by level, each with its status in the core and what the old engines had.
  - Place written as a C# class, with 3 questions for him.
  - The order proposed: Place → threads & payoffs (the long technique 2) → the planner.
- **His questions, answered**:
  - The high-level doc: probably `FORGE-ORCHESTRATION.md` (§ 1, the 9 responsibilities; § 3, the 3 levels). Or `FORGE-CAP.md` § 1 (the layers, 0 to 6).
  - Objectives alone → a scene without AI: not yet. `build()` needs who, what, where and which technique already filled in. Nothing chooses them from the objectives: that is domain 33, the planner.
- Tests: core 40/40, pilot 15/15, noyau 31, sous-texte 12, blocs 21.

## His answer on the system map (07/12, later — kept as is)

> I like the FORGE-ORCHESTRATION.md phases
>
> "Scene from objectives alone, without AI: not yet. The system needs you to say who, what, where and which technique. Nothing picks those from the objectives yet." well maybe our system isnt compete enough yet then?
>
> SYSTEME.md
> point 1 doesnt seem realistic as of rn. Not sure. Dont u think it would severly downgrade our system, use logic to think end to end. Cause maybe it can be a good idea. What I think is that in order to run our system could be partially text/some pure logic. But the goal is to shift more & more toward pure logic. Top = logic part c# like class (box) : below what still runs with texts / in other ways.
>
> u should know that u cant make all those 30+ in one shot rn, multiple chats needed.
>
> At the bottom, bottom, bottom, put an idea box for those that we won't generate yet (we click on em and some only has the idea box) (or just for those that we haven't finished yet), you put down some ideas like how would do it.
>
> ig for now ull like spread the prompt & then construct it from text u pull from each. Looking at the 33 shits, can you actually rebase our system without breaking it and keeping it functional like it is right now? Can you rebase our system on the basis of almost only using those 33 shits?
>
> Also, before, are there some things in these 33 that you think should be merged, should be removed, or should be twisted in a way? If so, which one? Also, ask me questions about those that you are unsure about, because some of them seem good, and some of them maybe not.
>
> Can you put all of those things that are from point 2 into one small paragraph, using almost only logic, no filler words, and explaining end to end how the system works using those, and making it clear about how they interact with each other's.
>
> point 2. Ok so those become draggable blocs into the scene blocs? And conditions become clear.
> in 1 Person would be crazy (I see uve putted in reasons) if we constantly had what they have in mind (conflicted between x and y, pure anger (binded by it), tries to find out x without y suspecting that she does, more examples...)
> inside a person, all infos they "know" are actually belief they can doubt that x is true they can be sure to know for sure.
> sure - that nico didnt kill marc
> suspects - that lily killed marc
> I see people knowledge seem to be spread between info, person, and event, so just probably going to be links to be done, like databases do.
>
> ur "One line" is banger and should be top text for every 33 shits.
>
> and in x/y/z or blocs [where ther's things in brackets like those] actually put stuff
>
> 3. place example is sick
>
> you think the navigation should be that we have a grid of 33 squares? If u do that make sure to link stuff, put categories
>
> Our iteration format :
>
> * "07/12 · the method: examples as the unit of agreement, ✓ green next to ✗ red, with a criterion. (Technique bank › ✓ / ✗ Examples.)"
> * ^that's what you said. What it is is that you give me examples. I validate them and then maybe tell you why I can say they are wrong, and then maybe tell you why. After I've done maybe three examples or more, I can then tell you, and then you do more examples from what you've learned. You try to keep what I just said, and then we iterate again. I tell you why it's wrong, why it's right, then we iterate.
>
> another chat says that about the places, do what makes sense : [the other chat's edits of the Place class: Name without state, Forces, Covers, Exit per role, States, Plates, Layers, Prop → Object; its answers to the 3 questions. Merged into card #5, see `SYSTEME.md` § 7]

**What is done (07/12, later)**:
- **`system.js`**: the registry, 33 cards. Each card has: one line (on top) · 🟦 the logic (the class, fields marked ✓ core / C / 🗄️) · 📝 what still runs as text · links · 🗄️ the old engines · ❓ · 📜 his words · 💡 the idea box (at the bottom).
- **Écrire › 🗺️ System map** (`essais/creer/systeme.html`):
  - the grid of 33 squares by category; clicking one opens its card, and the linked squares light up;
  - the end-to-end paragraph, with every card as a chip;
  - the questions (merge / twist);
  - the phases A–G of FORGE-ORCHESTRATION.md, with the cards each one uses.
- **The brackets are gone** (bank, editor). Conditions and blocks are filled with real values, e.g. « Hugo doesn't know yet that Nora knows « Hugo is a pharmacist » ». In a technique's card, its roles, requires and steps use its first example's people (Victor, Justin, « Justin is an accountant »).
- **Person / Mind / Beliefs**: his « what they have in mind » and « sure / suspects » are written as classes (C) on cards #17 and #21.
- **Place**: the other chat's edits are merged into card #5 (`SYSTEME.md` § 7).
- **`SYSTEME.md`** rewritten:
  - logic on top, text below; the shift toward logic;
  - the paragraph;
  - his iteration format;
  - merges and twists, with questions;
  - « draggable blocks? » → verbs vs nouns;
  - the rebase: yes, one card per chat, tests green at each step.

## His message (07/12, closing the chat — kept as is)

> I rly like system map. to keep.
>
> 🎬 The pilot (our main system) uses system map things? It is splitted right?
> it uses 2 big prompts? could we spread em between the 33 things and u just pull em into one when needed? or its a bad idea?
>
> in the future in what case will we iterate with the comparation process I tell u bout (I meant visually btw in ss-mon-toit).
>
> would like to close this chat soon. Pack me precious unadressed stuff.
>
> And the planner we talked about for the blocs what do we do with it (if it works its like the proof that techniques and system map work well). Also should u update Scene blocks with some new stuff we made?
> and the long technique we were to adress?
>
> how do techniques (long n short) actually integrate into this?? System map. For now I think I have 3 actually real scene techniques. why do I ahve Techniques bank AND Revue des techniques
>
> in 🟦 Logic (the class), keep the font but make it more undestandable (big holes, no place for the comments, and overlaping text rn)
>
> questions (Questions for you (merge, twist?) — answer in the chat( answwered in order:
>
> 1. keep place like that
> 2. yes. remind why its there, for what its used (pt quia pusieurs utilités, laquelle que je pense cest ton association comptable avec trait pas trop en lien)
> 3. ABCDE for voice, answered in another chat soon
> 4. yes, maybe something more specific the the language
> 5. yes, mind (goals)
> 6. yes
> 7. yes
> 8. no
>
> ✓ or ✗ each:
>
> 1. Merge Info + Person + Event knowledge into one Beliefs card (person × info × how sure × source)? ✗wdym person wouldnt exit and become belief????
> 2. Engagement (#22): keep it only as a view? As a score it could end up blocking, which you've ruled out. ✓ignore it

**What is done (07/12, closing)**:
- **The 🟦 class box** is redrawn:
  - one row per field: the code on its line (same font, the name in bold), the comment under it at full width;
  - one-line classes are opened up;
  - a legend (✓ core / C / 🗄️).
- **His answers are in `system.js`**:
  - #19 Beat tracking is now in #17 Mind (goals); #28 Reversals is now in #25 Threads. The stubs keep their number and point to the new card;
  - #13–15 form their own category, « the grammar » (working name);
  - #22 Engagement is set aside;
  - #7 Reputation and #18 Technique each get a 🎯 What it is for box;
  - #21 Beliefs = a link table; Person, Info and Event stay.
- **The pack**: `NEXT` in `system.js`, shown as the 📦 box on the map, with 11 lines, one chat each, saying what waits on him. Each card also shows its part of the pack.
- **The answers**: `SYSTEME.md` § 9.

## His answer (07/12, end) — kept as is

> remove both tabs
>
> do 1,2 and for the planner im gonna do it in another chat soon

(Before it: « OK to move the Revue into 🗂 Old? → yes » · the bench and the bridge tabs « im not sure are really useful anymore » · « keep ur belief idea on the board ill adress it somewhere else ».)

**Done**:
- Revue des techniques → 🗂 Old.
- The editor's 🧪 bench and ❓ bridge tabs are removed. `bench.js` stays: the bank's pairs use it.
- **Links (`blocs-v5.html`)**:
  1. Editor → map and bank: clicking a block shows 🗺️ its cards (Block, Condition, Audience rule, Mind), which open in a side overlay, plus 📚 the techniques built on it. Each condition shows the techniques that require it, and each technique card goes to its bank page with its examples open.
  2. Bank → map and editor: each technique shows 🗺️ its blocks, conditions and rules, plus ▶ its ✓ example in the editor. Each pair has ▶ ✓ and ▶ ✗ in the editor, so you can play it, move a block and see what breaks. The opened examples stay in the story menu.

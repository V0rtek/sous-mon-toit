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

# Le planner, l'IA, les risques, le pitch (10/12)

Réponse à son message du 10/12 (mot pour mot à la fin). Tout est C (ma lecture), sauf ce qui est cité.

---

## 1. Ce qui est vraiment construit (honnête)

| Quoi | Dans le moteur (`core.js`, `planner.js`) | Testé | Où ça ne va pas encore |
|---|---|---|---|
| **Planner** : objectifs → blocs | ✓ 8 classes, 3 techniques | 13 tests ; 3 histoires faites à la main refaites ; 45 situations du banc | Pas branché sur le pilote (l'IA fait encore les blocs des scènes 1-2). Ne connaît que 3 techniques : tout ce qui n'est pas du sous-texte (une dispute, un aveu, une séduction, une blague) est impossible. |
| **Traits** (gentil ↔ direct) | ✓ sur la personne, 5 blocs le consultent, la sortie d'une esquive aussi | 4 tests + la grille (ton ✓) | Personne n'en écrit à part les exemples du banc : le pilote (l'IA) n'en produit pas, l'éditeur ne permet pas de les modifier, les histoires de l'éditeur n'en ont pas. Un seul trait. Les tailles (±5, 10) sont mes chiffres. |
| **Les changements de trait** | ✓ reçu / coût / majeur / témoin, avec l'historique | ✓ | Gardés d'une scène à l'autre **dans un même épisode** seulement : la fiche vivante d'un épisode à l'autre n'existe pas. « Réfuté » : pas construit. |
| **Le planner et les traits** | ~ | — | Le planner ne s'en sert pas pour choisir : si Ines est gentille à 80 %, son « elle redemande » est refusé, et la version perd des points ; il ne propose pas « elle laisse tomber » à la place. |

---

## 2. Les poses (ton image : « It's… / 0,9 s / Forget it. »)

**Aujourd'hui, le pilote demande, par personne :**
1. **Une planche du corps entier, 6 cases** : la base, en train de parler, puis les 4 visages que ses scènes utilisent le plus. Un mélange compte comme un visage (« sourire + gêne »).
2. **Pour chaque lieu fini où elle joue, la planche du lieu.** La voiture en a une de 6 : `car_ahead` (elle conduit, les yeux sur la route), vers l'autre, de dos, la tête dans les mains, regarde par la fenêtre, sort. La planche ① sert d'image 1.

**Ton bloc en a besoin de moins qu'il n'y paraît :**
- « gêné » et « triste » donnent **la même case** (`down`).
- Le regard n'est pas une case : « détourne le regard » = la même image en miroir ; « regarde par terre » = la légende seule.
- Donc ton bloc = **1 case**, en miroir une fois.

**Ce qui manque :**
- Au-delà de 4 visages, les plus rares retombent sur la base, et c'est la légende qui dit le reste.
- **Dans la voiture, le visage ne change pas l'image** : les poses de la voiture vont par direction, pas par émotion. « Gêné » au volant = la pose du volant et la légende.
- Faire toutes les combinaisons (6 directions × 8 visages = 48 images par personne et par lieu) ne tient pas. Je proposerais une **planche de têtes** par personne (8 visages × 2 directions), qu'on poserait sur les corps du lieu. C'est à tester : le raccord du cou est le risque.

---

## 3. Belief (une croyance) : à quoi ça sert dans le produit final

Aujourd'hui le système sait **ce qui est vrai** et **qui le sait** (avec la source). Il ne sait pas **ce que quelqu'un croit, à tort**. Une croyance = { qui, sur quoi (une personne, une info, une valeur), ce qu'il croit, à quel point il en est sûr, d'où il le tient }.

Ce que ça change à l'écran :
1. **Les erreurs de jugement et l'ironie dramatique.** J agit en croyant que le mari ne sait rien. Le public sait. Chaque réplique de J devient tendue. Aujourd'hui on en a un petit bout (`knowsThat`), sans le faux.
2. **Les retournements qui tiennent.** Un retournement = une croyance qui tombe (« mon frère ne m'aurait jamais menti »). Sans croyance, une surprise n'est qu'une info qui sort. Avec, c'est **quelqu'un qui découvre qu'il avait tort** : la réaction est calculable, le coût aussi.
3. **Le conflit philosophique, c'est une croyance contre une autre** (`REFERENCE-THEORIE-RECIT.md` § 1). Notre trait gentil ↔ direct dit *ce que la personne fait*. La croyance dit *pourquoi* (« si je suis gentil, on me marche dessus »). L'arc d'un personnage = une croyance qui bouge. C'est le changement « réfuté » qui manque.
4. **La cohérence d'un épisode à l'autre.** On ne se confie pas à quelqu'un qu'on croit traître. Une condition lit la croyance, et le bloc est refusé avec la raison.
5. **Le mensonge devient un vrai bloc** : faire croire quelque chose de faux. Et le démasquer, c'est la croyance contre une preuve.

**Ton pitch l'annonce :** la slide des fils (« Context, Truth, Current state, Agenda, Personality, Past, Desires, **Beliefs** »). Aujourd'hui : Truth ✓, Current state ✓, Agenda ~ (les buts existent mais ne font rien agir), Personality ~ (un trait), Desires ~, **Past ✗, Beliefs ✗**.

---

## 4. Les 7 « pas construit », avec le comment (logique, comment ça touche le système)

### 4.1 L'étape optionnelle choisie par la personne
- **Aujourd'hui** : `Chain` prend toutes les étapes optionnelles ; `Judge` ne compte que les objectifs.
- **Comment** : une étape optionnelle a un **« sinon »** dans les données de la technique : `{ blocs: ['asksHow'], optionnel, sinon: ['silent'] }`.
  - Le bloc « demande comment » lit l'état d'esprit avec une condition `ose(qui)` : refusée si la personne a peur, **sauf** si elle est directe ≥ 65 %. Le trait a priorité sur l'émotion.
  - Si c'est refusé, `Chain` prend le « sinon ». Le silence prend sa variante selon l'émotion (on l'a déjà : peur → nerveux).
  - `Judge` donne un point d'**accord** quand l'option suit l'état de la personne.
- **Le test** : parc, scène 4. J a peur → il se tait, comme dans ta version. J est détendu → « Comment tu sais ça ? ».

### 4.2 Les buts des personnes font agir
- **Aujourd'hui** : les buts (apprendre, savoir la source, cacher, déstabiliser, garder le jeu) existent et ont un état à chaque bloc, mais **personne n'agit à cause d'eux**. Le planner ne sert que le public.
- **Comment** : une table **but → coup**. Apprendre → demande · la source → « comment tu sais ? » · cacher → se tait / esquive / part · déstabiliser → laisse entendre · garder le jeu → joue, ramène au jeu.
  - Après la chaîne des techniques, chaque but encore ouvert donne **un coup** à la personne qui le porte. Il passe par le trait (`would`) et par la colle (`Glue`). Il est gardé s'il ne casse pas un objectif déjà atteint.
  - Ça donne le va-et-vient. Chaque bloc devient « x fait y **parce qu'il veut z** → ce qui déclenche a ».
  - **Le conflit devient mesurable** : deux buts opposés (Ines veut apprendre, Theo veut cacher) poussés dans la même scène. `Judge` : +1 par but qui a bougé, +2 s'il y a un conflit.

### 4.3 Un épisode → ses scènes
- **Aujourd'hui** : chaque scène est planifiée à partir d'objectifs écrits à la main.
- **Comment** : l'épisode a **un objectif typé**, le climax = `Choix(personne, valeur A contre valeur B)`. Exemple : Ines, gentille contre directe. On planifie à l'envers, depuis ce que le choix demande pour porter :
  1. le public sait ce qu'il y a de chaque côté (montrer / ouvrir) ;
  2. on a vu la personne **payer une fois pour chaque valeur** (un changement de type « coût » dans chaque sens) ;
  3. un retournement juste avant (révéler).
  - Ça fait **une recette d'épisode** : une liste ordonnée d'objectifs de scène. Le planner y place les infos et les personnes du monde (quel secret, qui le cache), puis planifie chaque scène en sachant ce qui précède (les boucles suivent).
  - `Judge` sur l'épisode : chaque scène fait bouger au moins une boucle ; les boucles ouvertes se ferment, ou restent ouvertes **exprès** pour l'épisode suivant.
- **Le choix du joueur** (l'agentivité de ton pitch) est un bloc « choisit ». Ses deux issues = deux états : le trait penche d'un côté, une info sort ou non. L'épisode suivant est planifié à partir de l'état choisi. **C'est l'embranchement de ta slide** (16 fins) : le procédural garde la cohérence de chaque branche parce que l'état est des données.

### 4.4 Le changement « réfuté » (et les croyances)
- **Comment** : une seule table des croyances (personne × sujet × ce qu'elle croit × à quel point elle en est sûre × la source). Elle remplace les 4 listes d'aujourd'hui (sait, sait que l'autre sait, se doute, le public) : c'est déjà une ligne du 📦.
  - Un bloc ou un événement qui **contredit** une croyance → « réfuté ». La certitude tombe. Si c'était une croyance sous un trait (« les gens gentils se font avoir »), le trait bouge aussi.
  - Les conditions lisent la table (« se confie » demande `croit(qui, l'autre est fiable)`).

### 4.5 La colle qui manque (les conditions sans réparation)
- **Aujourd'hui** : `Glue` ne connaît que 2 réparations (« pas là » → arrive ; « pas dans l'activité » → commence ou rejoint). Si une technique a besoin d'une question et qu'aucune autre ne l'apporte, c'est raté.
- **Comment, et c'est le pas vers la logique pure** : chaque bloc **déclare ce qu'il rend vrai**.
  - `asks` rend vrai `asked(to)`, `letsSlip` rend vrai `knowsThat(to, who, info)`, `pullOver` rend vrai `parked`, `leaves` rend vrai `notHere(who)`.
  - `Glue` devient générique : condition ratée → le bloc qui la rend vraie → ses propres conditions. Ça s'appelle préconditions / effets, comme un planner de jeu vidéo (GOAP).
  - La table `FIX` écrite à la main disparaît, et `Explain` dit « parce que `letsSlip` a besoin de “il est là” ».

### 4.6 La façon de parler de chacun
- **Aujourd'hui** : les mots qui disent comment une réplique sort (« with a grin », « shyly ») sont une seule table, la même pour tout le monde.
- **Comment** : la Voix sur la personne (carte 12) = des **surcharges** de cette table par manière. Pour Tom, nerveux = « trop poli, il s'explique trop ». Plus des règles de forme pour l'IA (phrases courtes, mots qu'il évite). Le planner ne touche pas aux mots ; l'IA les écrit (§ 5). Ce sont les traits de « style » de tes 88 conflits.

### 4.7 Enjeux × à qui
- En attente, comme tu l'as dit, jusqu'à ce que le planner soit fini.

---

## 5. L'IA dans un système de plus en plus procédural

**Le partage** : le procédural décide **ce qui arrive et pourquoi** (la vérité, l'état, qui veut quoi, la cohérence) : là où ton pitch montre que l'IA échoue (le perroquet). L'IA fait **ce qui demande du goût et de la langue**, sans jamais tenir l'état. Elle reçoit une photo de l'état et rend soit des données typées, soit les mots à l'écran.

| Où | L'IA fait | Le système vérifie |
|---|---|---|
| **1. Les goûts → le monde** (le cœur de ton pitch) | Tes tags (« romance, Paris, pas de gore, ce soir : cosy ») → un monde au format typé : des gens (métier, secret, raison de cacher), des lieux, des activités, un conflit philosophique. C'est l'appel 1 du pilote aujourd'hui. | Le planner refuse ce qui ne peut pas se jouer, avec la raison. Pas de validateur qui bloque : on corrige le prompt (ta règle du 30/10). |
| **2. Les mots** | Un bloc typé (qui, à qui, la technique, la manière, la voix, le pont) → la réplique. Court, contraint, un petit modèle suffit. | La réplique ne doit dire que ce que le bloc dit : l'info, oui ; pas une autre. |
| **3. Choisir parmi les versions** | Le planner donne N versions valides. L'IA (ou un score appris sur tes notes) choisit la plus surprenante, ou la plus proche des goûts. | Toutes les versions sont déjà cohérentes : l'IA ne peut pas casser la logique. |
| **4. Élargir le catalogue** (hors ligne) | De nouvelles activités avec leurs coups et le trait que chaque coup montre, des métiers et leur réputation, des lieux, des répliques vagues. | Toi (✓ / ✗), comme pour le banc. |
| **5. Les images** | Les planches de poses, les décors (déjà là). | Le découpage, le fond vert. |
| **6. Le critique** (hors ligne) | Il lit une scène jouée et signale ce qui est plat → une note pour toi → peut-être une nouvelle technique. | Toi. |

---

## 6. Les risques de miser sur le procédural (aujourd'hui)

1. **Le procédural aussi se répète.** Avec 3 techniques, chaque scène = « il en sait trop → comment tu sais ? → silence → esquive ». Le public repère vite un motif. Les jeux procéduraux en meurent (« 10 000 planètes, toutes pareilles »). **Contre** : beaucoup de techniques, l'IA pour les mots, des choix pour le joueur.
2. **Le coût de la couverture.** 3 techniques en ~6 jours de travail avec toi (05/12 → 10/12). Un épisode de 5 minutes en demande peut-être 15 à 30 (dispute, aveu, menace, réconfort, blague, séduction, révélation…), et les conditions se croisent. **Le risque** : ne jamais en avoir assez pour un épisode entier pendant que d'autres livrent du « assez bien » fait par l'IA.
3. **Cohérent ≠ prenant.** Le système optimise ce qu'il sait mesurer (objectifs, boucles). Ce qui rend une scène prenante (des enjeux qu'on ressent, l'humour, le rythme, le jeu, l'image) n'est pas modélisé. On peut construire un moteur logique parfait qui sort des scènes correctes et ennuyeuses. **Rien n'a été validé avec des spectateurs.**
4. **Les goûts ne touchent pas le moteur.** Ton pitch promet « fait pour tes goûts ». Les goûts sont surtout du genre et de la surface (romance, Paris, pas de gore). Le moteur, lui, est un moteur de drame et de sous-texte. **Le pont goûts → monde → techniques n'existe pas.** C'est la promesse de ta slide 1.
5. **Tout tient dans ta tête** (et dans ma lecture). Chaque technique passe par toi : c'est un goulot.
6. **Construire avant de mesurer.** Ton pitch dit « backend complexe, front simple ». Le backend avance, mais la boucle de mesure n'existe pas.

---

## 7. Ton pitch, ce que le produit tient aujourd'hui

| Ta promesse | Aujourd'hui |
|---|---|
| « How Unwritten works » : une base de techniques fines, le procédural pour la cohérence, des chaînes causales (« si x fais y sauf si b »), les planches de poses | **✓ C'est exactement ce qu'on a construit.** Le plus solide de ton pitch. |
| Les fils (contexte, vérité, état, agenda, personnalité, passé, désirs, croyances) | Vérité ✓ · état ✓ · agenda ~ · personnalité ~ · désirs ~ · **passé ✗ · croyances ✗** |
| Cohérent sur plusieurs épisodes | ~ dans un épisode (l'état suit) ; d'un épisode à l'autre : pas encore |
| Fait pour tes goûts (seul ou en groupe) | **✗ rien dans le moteur.** Le plus gros trou, et c'est la promesse d'ouverture. |
| Agentivité (tes choix changent l'histoire) | Last Call : oui, fait à la main. Le moteur : pas de bloc « choix », pas de branches. |
| Multijoueur | Prototype oui (Last Call à deux). Le moteur : non. |
| Prenant | **Pas mesuré.** |
| Format Chapters, image simple | ✓ (le lecteur, les poses, les lieux) |

**Ce qu'on te demandera** : « je mets mes goûts, je reçois un épisode ». Aujourd'hui personne ne peut appuyer sur ce bouton, même avec un résultat moche.

---

## 8. Mon avis : la direction, et tester en masse

**La direction (un squelette procédural, l'IA en surface) est juste et défendable.** C'est ta slide « How » et c'est ce qui manque aux concurrents. **L'ordre des étapes est risqué :** on creuse le moteur (à raison) sans aucune boucle de mesure.

Ce que je ferais :
1. **Le plus petit bout-en-bout, même laid** : 3 tags de goût → un monde (IA) → une recette d'épisode → le planner → les mots (IA) → joué au format Last Call. C'est le squelette du produit ; chaque technique s'y branche ensuite.
2. **Tester en masse, deux sortes** :
   - **Automatique, gratuit, tout de suite** : 1 000 scènes à partir de mondes au hasard. On compte les objectifs atteints, les blocs refusés et **les répétitions** (combien de chaînes différentes ? la même réplique revient-elle ?). Ça mesure la solidité et la monotonie, pas le plaisir.
   - **Humain, à l'aveugle** : la même graine faite trois fois (planner + mots IA / IA seule / ta version à la main). 20 à 30 personnes : « laquelle est cohérente ? », « tu regardes la suivante ? ». Dans le prototype joué : **où les gens décrochent**, et le % qui clique « épisode suivant » (la mesure de Chapters).
   - **La cohérence se prouve le plus vite**, et c'est un chiffre de pitch : l'IA fait 3 incohérences par acte (ta slide), le moteur 0 par construction. Compte-les sur 50 épisodes de chaque côté.
3. **Valider les goûts à part**, sans moteur : une page où on choisit ses goûts et où on reçoit un épisode fait à la main qui y correspond, contre un épisode générique bien fait. Si « fait pour moi » ne bat pas « bien fait », la promesse de la slide 1 est à revoir avant tout le reste.

---

## Son message (10/12, mot pour mot, sans le pitch)

> I validate "🧭 The planner: the scene from its objectives" and "⚖️ The same moment, three people" for the shifts they are implemented? How implemented is the stuff actually.
> im curious, for this img. I see there's multiple poses to be done with this. For now our system will generate/ask for all the necessary poses? and also in the car driving pose?
> 📚 The technique bank section got flooded. Maybe seperate in other sections. But I want a technique bank which is only a dbase of the techniques.
> c quoi le but de belief. Qu'est ce que ça améliore dans le produit final. Regarde ça pour les 7 "Not built yet, and how I'd do it". be more precise on the how (interaction with system, logic)
> OK, puis là, admettons, on utilise de moins en moins l'AI, le planner qui va faire les scenes. Comment, ce serait quoi, l'intégration de l'intelligence artificielle là-dedans ? Puis, c'est quoi les risques que je prends en ce moment-là en basant beaucoup sur le procédural ? By the way, je vais t'envoyer mon pitch, puis tu vas me dire à quel point mon produit match avec . Celui-là, j'ai l'impression que je travaille pour faire de bonnes scènes cohérentes, qui sont aussi engageantes en même temps, mais là, c'est pas été tant validé que ça. Peut-être qu'il me manque certaines choses, ou peut-être que je suis pas dans la bonne direction. Peut-être qu'il faudrait que je teste massivement. Je suis curieux de savoir t'en penses quoi.

Le pitch : l'artifact « Unwritten — Pitch » (claude.ai/artifact/LYuzko5ZFjt3uhxF2tx8yf), lu le 10/12 ; ses notes de présentation sont dans son message.

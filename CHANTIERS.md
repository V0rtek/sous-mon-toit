# Les chantiers en parallèle (12/12)

**Pour un nouveau chat.** Lire dans cet ordre :
1. ce document (ton mandat, et les règles communes du § 2) ;
2. `CLAUDE.md` ;
3. `SYSTEME.md` § 1–3 ;
4. les cartes de ton mandat dans `system.js` ;
5. `PLANNER-IA-PITCH.md`.

Ensuite, ne fais que ton mandat. Ce qui touche un autre mandat se note dans sa section « Pour les autres » (§ 9), sans le faire.

Tout est C (ma lecture), sauf ce qui est cité (J). Son message du 12/12, mot pour mot, est à la fin.

---

## 0. Le cap (J, 12/12)

- **Le produit :** « the focus is to have personalized stuff and that it is consistent for multiple episodes. And engaging. »
- **Pas maintenant :** « For now no agency/multiplayer. » Les choix du joueur et les embranchements attendent.
- **La sortie visée :** « Get whole season of episodes with each one having scenes that would be cool. Coherent like I promise to deliver. Open loops and payoff between episodes, scenes objectives decided en avance. »
- **Sa façon d'exiger :** « Dont go for stupid shortcuts, tell me if some of this stuff needs bigger systems. »
- **Les techniques :** « we'll obviously need a way to iterate and make em way faster. »
- **Tester** (« I really dont test enough… I dont know what to verify or what metric to pursue »), sur ses 4 vérifications :
  1. la cohérence à long terme (la source de vérité) ;
  2. des dialogues réalistes ;
  3. un timing et des poses réalistes ;
  4. l'envie de voir l'épisode suivant.

**L'objectif commun de tous les chats** (C, à lui de valider) :
- *L'épisode 1 d'une saison*, fait à partir de 3 goûts et joué dans le lecteur.
- Derrière lui, le plan typé des 6 épisodes : objectifs de scène, boucles plantées et payées, un registre sans contradiction.
- Il est mesuré sur ses 4 vérifications, et comparé à la même graine faite par l'IA seule.

---

## 1. Ce qui va ensemble, ce qui se sépare

| Mandat | Quoi | Cartes (`system.js`) | Fichiers à lui | Dépend de | Commencer |
|---|---|---|---|---|---|
| **A** · la logique du planner | les croyances, les blocs qui déclarent ce qu'ils rendent vrai, « sinon », les buts font agir | 21, 3, 13, 14, 15, 17, 33 | `core.js`, `planner.js`, `essais/creer/core-tests.js`, `planner-tests.js`, `bench.js` | — | **le chat d'origine** (il a tout le contexte) |
| **B** · la saison | saison → épisodes → objectifs de scène ; boucles entre épisodes ; le registre | 23, 24, 25, 28, 1 | `season.js` (nouveau), `essais/creer/season-tests.js`, sa page | A1 (le format des croyances) | maintenant, au niveau du plan (§ 4) |
| **C** · la mesure | les 4 vérifications en chiffres ; les incohérences, IA seule contre moteur | 22, 32 | `MESURE.md` (nouveau), `essais/creer/mesure/` (nouveau dossier) | rien pour commencer | **maintenant** |
| **D** · les poses et le timing | « Make system have the right poses » | 30, 29, 5 | dans `pilote.js` : `posesOf`, `promptSheet`, `cutSheet` ; `essais/creer/minivid.js` (`POSE`) ; `places/` (les planches) | rien | **maintenant** |
| **E** · les goûts → le monde, et les mots | la personnalisation ; des traits pour tout le monde ; bloc → réplique par l'IA | 32, 1, 12, 23 | dans `pilote.js` : `SYS1`, `SYS2`, `normalize` ; une page des goûts | rien | maintenant |
| **F** · l'atelier des techniques | faire une technique en une séance au lieu de ~2 jours | 18, 13 | `techniques-bank.js`, la page 📚 | **A2** (les conditions en données) | après A2 |

**Pourquoi A reste un seul chat.** Les croyances, le « rend vrai » des blocs, le « sinon » et les buts qui font agir sont **une seule langue** : ce qu'un bloc demande et ce qu'il change. Les faire dans des chats séparés donnerait deux formats.

**Pourquoi B attend A1 pour le registre.** Une boucle entre épisodes, c'est une question que *le public* garde ouverte, et le public a une ligne dans la table des croyances (§ 3). B peut typer la saison tout de suite, mais il lit et écrit les croyances au format de la carte 21. A1 implémente ce même format.

**L'ordre que je propose pour ouvrir les chats :**
1. **C** (on mesure enfin) et **D** (indépendant), tout de suite.
2. Puis **E**.
3. **B** dès que A1 est poussé.
4. **F** après A2.

---

## 2. Règles communes (tous les chats)

- **Git.** On pousse sur `main` (CLAUDE.md). Plusieurs chats poussent en même temps :
  - toujours `git pull --rebase origin main` avant de pousser ;
  - de petits commits ;
  - si un rebase entre en conflit dans un fichier d'un autre mandat, garder **sa** version et refaire ta modification par-dessus.
- **Les fichiers partagés** (`system.js`, `CLAUDE.md`, `essais/creer/blocs-v5.html`, `index.html`) :
  - des modifications courtes, seulement les entrées de tes cartes ;
  - `system.js` reste le seul registre (une carte change → sa carte change).
- **Les tests au vert à chaque pas :**
  ```bash
  node essais/creer/core-tests.js && node essais/creer/planner-tests.js && node places/tests.js && node essais/creer/pilote-tests.js
  ```
  Aujourd'hui : 51 · 13 · 40 · 19.
- **Sa façon d'itérer :**
  - je donne des exemples → il marque ✓ / ✗ (la `vbox` de `blocs-v5.html`) → après 3 ou plus, j'en refais à partir de ce qu'il a dit ;
  - réponses courtes ;
  - pas de texte libre sauf la sortie finale (08/12) ;
  - rien des vieux moteurs ne se jette sans une ligne 🗄️.
- **Pas de validateur qui bloque la génération** (30/10) : un problème de l'IA se règle dans le prompt. La mesure (C) compte ; elle ne renvoie rien à l'IA.
- **À la fin de chaque séance :** mettre à jour « État » dans ta section ci-dessous (2-3 lignes, la date).

---

## 3. Mandat A — la logique du planner (le chat d'origine)

**But (J, 08/12) :** « Planner functional with pure logical defined responsability classes… x does y because z which triggers a. »

**Ce qui existe** (`PLANNER-IA-PITCH.md` § 1) :
- 8 classes ;
- 3 techniques ;
- les 3 histoires faites à la main refaites ;
- les 45 situations du banc.

**L'ordre, et pourquoi celui-là.** Les croyances d'abord : presque tout ce qu'un bloc « rend vrai » est une ligne de croyance (`letsSlip` → Ines sait X ; `hints` → Ines s'en doute). Déclarer les effets sur les 4 listes d'aujourd'hui, puis les refaire, serait un raccourci.

### A1. Les croyances = une table, et l'interprétation

Ses deux questions (12/12) : « do beliefs apply to audience too? » et « X sees [Y punching Z]. X = new belief: Y is dangerous = influence behavior? ». Les réponses : **oui** et **oui**.

**Les classes :**
```
class Claim {        // ce qu'on peut croire
  fact(Info)                     // « Nico a tué Marc » (carte 2)
  knows(Person, Info)            // « Theo sait que J sait » (= knowsThat aujourd'hui)
  judge(Person, Quality)         // « Y est dangereux » : Quality = enum (dangerous, trustworthy, liar, kind, interested…)
  conviction(Value → Outcome)    // « les gentils se font marcher dessus » (carte 11 : ce qu'un passé a laissé)
}
class Belief {       // une ligne : Holder × Claim (carte 21)
  Person|Audience Holder;  Claim About;  bool Value;  int Sure (0–100);  Event Source;  Beat Since;
}
class Interpretation {   // NOUVEAU, à côté des règles du public (carte 15)
  When:   Event matches (act, by, to) AND Holder ∈ Event.seenBy
  Reads:  only what the holder saw · their prior beliefs · their traits
  Makes:  Belief(Holder, Claim, Value, Sure)
}
```

**Ton exemple, en logique :**
- *Événement* (carte 3) : `hits(by: Theo, to: Marc)`, vu par Ines et le public. Juste avant, `pushes(by: Marc, to: Theo)`, vu **seulement par le public**.
- *Interprétation* : Ines n'a pas vu la poussée → `Belief(Ines, judge(Theo, dangerous), true, 70)`.
  - Le public a vu les deux → `Belief(audience, judge(Theo, dangerous), false, 60)`.
  - Deux lignes différentes sur la même affirmation, c'est **l'ironie dramatique**, calculée.
- *Le trait module* :
  - Ines gentille à 80 % → Sure plus bas (« il avait sûrement une raison ») ;
  - une croyance déjà là (`judge(Theo, trustworthy)` à 85) → elle cherche une raison au lieu de juger.
- *Ce que ça change dans son comportement* (le « = influence behavior? ») :
  1. **Conditions** (carte 14) : `confides(Ines → Theo)` est refusé tant que `believes(Ines, judge(Theo, dangerous)) ≥ 65`, avec la raison.
  2. **Buts** (carte 17) : la croyance crée un but. `avoid(Theo)`, ou `protect(Marc)` si Ines tient à Marc (le lien, carte 4).
  3. **Émotion** (carte 10) : peur quand Theo est là.
  4. **Le jeu** : le regard se détourne, la voix baisse quand elle lui parle (les champs typés de la carte 12).
- *Le démenti* : l'événement `admits(Marc, pushed first)` **contredit** la croyance → changement « réfuté ».
  - Sure tombe.
  - Si une conviction tenait dessus, le trait bouge (le 5ᵉ changement, aujourd'hui `notBuilt`).

**Le public est un porteur de croyances comme les autres.**
- Les règles R1–R11 sont **ses** règles d'interprétation.
- Proposition de fusion à lui demander : carte 15 « Audience rule » = `Interpretation` avec `Holder = audience`.
- Un retournement (carte 28) = une croyance du public qui tombe. On peut donc enfin *planifier* une fausse piste : on plante une croyance fausse chez le public, puis on la fait tomber.

**Fini quand :**
- knows / knowsThat / doubts / public sont des lignes ;
- les conditions lisent la table ;
- **les mêmes résultats sur tous les tests** ;
- un test de plus sur ton exemple : Ines refuse de se confier ; l'ironie est comptée ; le démenti fait tomber la croyance.
- 🗄️ les 4 listes.

**Les trous de A1, bouchés (12/12, sa demande : « fix les problèmes… test que ça s'intègre ») :**
- **Un acte pendant la scène** : le bloc `acts` (frappe, pousse, menace, sauve). Il devient un événement, vu par tous ceux qui sont là et par le public. Sa cause se calcule (le dernier acte de l'autre envers lui). Qui arrive après la poussée ne l'a pas vue.
- **Un jugement se lit sur tous les actes vus**, plus seulement le dernier : chaque acte de plus ajoute 10.
- **Les convictions** (`CONVICTIONS`, C) : « les gens sont bons », « on ne peut faire confiance à personne ».
  - Un jugement contraire les ébranle (−30) ; un jugement qui va dans leur sens les confirme (+10).
  - Sous 50, elles tombent, et **le trait bouge** : le 5ᵉ changement, « réfuté ». Le banc a son exemple (`sh-disprove` : gentille 75 → 70).
- **L'intégration :**
  - les 5 suites passent : moteur 64, planner 18, lieux 40, pilote 19, mesure 21 ;
  - chaque page (éditeur aux 5 onglets, chaque histoire, un clic sur chaque bloc, 🧭 ; pilote, lieux, carte, mesure, accueil) s'ouvre sans erreur ;
  - le test a trouvé un bug : 🔗 How it fits lisait `FIX`. C'est corrigé, et l'onglet montre maintenant les `makes`, la coutume et les croyances.
  - Le planner est 2× plus lent (47 ms pour les 3 histoires) : négligeable.

**La fusion R1–R11 (12/12, faite) :**
- **Une boucle = une ligne du public qui se demande quelque chose** (`wonder`), dans `S.beliefs`. Sa certitude dit à quel point le public veut savoir : 20 à l'ouverture, +10 chaque fois que la boucle revient (jusqu'à 45), 100 quand il a la réponse.
- `S.loops` n'existe plus : il reste une vue pour les pages. Les mêmes boucles sur tous les tests.
- **Chaque règle dit ce qu'elle lit :**
  - le public : R1–R3, R6–R8, R11 ;
  - toute personne présente : R9 et I1–I3 ;
  - un sentiment : R4, R5, R10.
- **Pas fait :** le mislead (les objectifs `mislead` / `twist`, le bloc « ment »). Ce sont des techniques : à lui de choisir parmi les 5 voies du § 10.

### A2. Chaque bloc déclare ce qu'il rend vrai → une colle générique

**Ce que ça demande, et c'est un plus gros système.** Aujourd'hui une condition est une **fonction JS** (`CONDS.here.test = (S, W, p) => …`, `core.js:490`). On ne peut pas chercher « quel bloc rend ça vrai » dans du code. Il faut :
1. **Des faits typés**, partagés par les conditions et les effets : `here(who)`, `inAct(who, act)`, `asked(to)`, `parked`, et les lignes `Belief(…)` de A1.
2. Chaque condition devient une **donnée** : `{ fact: 'here', who: '$to' }`. Les cas qui sont vraiment calculés (le coût d'un trait, `would`) restent des fonctions, marquées comme telles.
3. Chaque bloc déclare `makes: [faits]`.
4. **La colle générique** (un planner à rebours, borné) : une condition ratée → les blocs qui la rendent vraie → leurs propres conditions. On limite la profondeur (3), on évite les boucles, et `Judge` choisit.
5. La table `FIX` écrite à la main disparaît (🗄️). `Explain` dit : « `letsSlip` a besoin de “Theo est là” → `arrives(Theo)` ».

**Fini quand :** les 13 tests du planner passent sans `FIX`, et une technique qui a besoin d'une question qu'aucune autre n'apporte trouve `asks` toute seule.

**État A2 :** 12/12, **fait, vérifié.**
- Chaque bloc qu'on peut coller déclare `makes` dans les mots des conditions (`arrives` → `here(who)`, `joins` → `offerTo(to)`, `accepts` → `inAct(*)`, `asks` → `asked(to)`…).
- `Glue.solve` part d'une condition ratée, prend les blocs qui la rendent vraie, et remplit leurs autres cases avec ce que la scène a (des gens, l'activité, les infos). Il les essaie sur l'état vivant (`C.apply`), jusqu'à 3 de profondeur, et garde le plus court.
- `FIX` est parti (🗄️ dans `planner.js`). « Qui arrive là où un jeu invite demande à le rejoindre » est une coutume typée (`CUSTOMS.joinsTheGame`), dite dans le pourquoi.
- **Une règle que j'ai ajoutée (C) :** une condition d'histoire (`knows`, `knowsThat` : qui sait quoi) n'est **jamais** collée. Sinon la colle inventait un aveu (« Theo dit son secret à Sam ») pour réparer un bloc.
- Les mêmes chaînes sur tous les tests (les plans identiques à avant). Les tests du planner passent de 13 à 18.
- **Écart avec le plan :** les conditions restent des fonctions. Il n'a pas fallu les réécrire en données : les blocs déclarent ce qu'ils rendent vrai dans les noms des conditions, et la recherche *essaie* les blocs au lieu de raisonner sur leur code. C'est plus simple et exact, mais plus lent (on rejoue). Ça tient aujourd'hui ; avec 30 techniques, à mesurer.

### A3. Une étape optionnelle a un « sinon », choisi par la personne

- Petit, une fois A2 fait.
- Dans les données d'une technique : `{ blocks: ['asksHow'], optional, else: ['silent'] }`.
- Une condition `dares(who)` lit l'émotion (carte 10) **et** le trait : refusée si la personne a peur, sauf si elle est directe ≥ 65. Le trait passe avant l'émotion.
- `Judge` : +1 quand l'option suit l'état de la personne.
- **Le test** : parc, scène 4. J a peur → il se tait (sa version faite à la main). J est détendu → « Comment tu sais ça ? ».

**État A3 :** 12/12 (nuit), **fait, vérifié.**
- **D'où vient la peur :** R4 met maintenant la personne en `scared` quand elle apprend que l'autre sait ce qu'elle cache par honte ou par peur (son motif). Avant, R4 disait seulement « J flinches ».
- **`dares(who)`** (C) : refusé si la personne a peur, sauf si elle est directe ≥ 65 %. **Écart avec le plan :** « anxious » ne bloque pas (le banc a des gens anxieux qui demandent quand même, nerveusement) ; seule la peur bloque. Posé sur `asksHow`.
- **Le « sinon »** (C, dans `techniques-bank.js`) : l'étape 3 de Knows too much a `else: { blocks: ['silent'], n: 'Q doesn’t dare ask: goes silent' }`. Visible dans 📚 Techniques.
- **Le planner** essaie les deux versions de la technique (la normale, le sinon). Le sinon coûte 0,5 : la normale gagne quand les deux tiennent. Explain dit pourquoi : « 🚫 not « asksHow »: J is scared: they don’t dare ask ».
- **Le test** (planner 22/22) : la scène 4 du parc, donnée par son seul objectif → le mari laisse filer « les mardis » → J a peur → J se tait : **la scène faite à la main**. J direct 80 % → il demande quand même. Sans honte sur les mardis → il demande.
- Sorties avant/après : identiques, sauf ce qui est voulu (J `scared` dans le parc ; le plan de la scène 4 finit par le silence, plus par « comment tu sais ? »). Les pages : ✓.
- **Pas fait :** `Judge` +1 « quand l'option suit l'état » : pas besoin, la normale refusée perd déjà 5.

### A4. Les buts font agir

**Ce que ça demande, et c'est un plus gros système.** Aujourd'hui la scène est **une chaîne** que l'auteur (le planner) écrit pour le public. Faire agir les buts transforme la scène en **petite simulation** : l'auteur et les personnages jouent à tour de rôle. Il faut :
1. **Une table but → coup** : apprendre → demande · la source → « comment tu sais ? » · cacher → se tait / esquive / part · déstabiliser → laisse entendre · garder le jeu → ramène au jeu.
2. **Un tour de parole** : qui agit ensuite (celui qu'on vient de viser, ou celui dont le but est le plus menacé).
3. **Une règle d'autorité** : l'auteur propose, le personnage dispose. Un coup de technique passe par `would` ; s'il est refusé, le « sinon » (A3) ou le coup du but prend la place.
4. **Une fin de scène** : les objectifs sont atteints et plus aucun but ne peut bouger, ou quelqu'un part.
5. **Le conflit mesuré** : deux buts opposés sur la même affirmation (Ines veut apprendre X, Theo veut cacher X), poussés dans la même scène. `Judge` : +1 par but qui bouge, +2 s'il y a un conflit.

**Fini quand :** une scène avec deux buts opposés montre le va-et-vient, et chaque bloc s'écrit « x fait y parce qu'il veut z → ce qui déclenche a », où chaque terme est une carte.

**État A4 :** 12/12 (nuit), **fait, vérifié** (planner 28/28).
- **La table but → coup** (`MOVES` dans `planner.js`, C, à valider par lui) : apprendre = demander, deux fois, puis laisser tomber · la source = « comment tu sais ? », une fois · cacher = quand on lui demande : se taire, puis esquiver, puis partir s'il peut · déstabiliser = laisser filer quelque chose sur l'autre · s'éloigner = partir.
- **Le tour** (`Turns`) : après chaque bloc, celui qui est sur la sellette répond par le coup de son but, s'il tient. C'est celui à qui une question est posée, sinon celui que le bloc visait, sinon celui qui avait posé la question qui vient d'être close. Quand la chaîne est finie, quelqu'un dont le but est encore ouvert relance. Un bloc qui sert un but compte comme un coup, qu'il vienne de la technique ou de la personne : personne ne répète.
- **L'autorité** : un bloc de la technique que la personne refuse est remplacé par son coup (« instead of « asksHow », refused »).
- **La fin** : plus personne n'a de coup, ou il reste moins de 2 personnes. Laisser tomber ou partir clôt le but.
- **Judge** : +1 par personne qui a agi pour son but, +2 par conflit (trouver / cacher, la même info).
- **Le test** : Sam veut savoir, Theo cache (rien d'écrit, ni objectif, ni technique). Dans la voiture qui roule : Sam demande → Theo se tait → esquive → Sam redemande → Theo esquive → Sam laisse tomber. Au parc, Theo part à la 2ᵉ question. Chaque bloc dit « parce qu'il veut … » (carte 17). C'est à voir dans 🧭 Planner › 🗣️, avec une box ✓/✗ pour lui.
- Sur les 4 histoires : avec ou sans les buts, **les mêmes plans** (les techniques font déjà ce que les buts veulent). Le bouton 🧭 Plan de l'éditeur fait jouer les buts.
- **Corrigé en route :** l'état « vivant » de `play` était pris après la fin de scène (la question en attente déjà effacée). Ça faussait aussi la colle.
- **Plat, à voir avec lui :** Sam redemande avec **la même phrase** (« Seeing anyone these days? »), et Theo redit « Forget it. ». Il manque une façon d'insister (un ton, ou une 2ᵉ forme de la question) et une 2ᵉ esquive. C'est un manque de mots, pas de logique : je n'ai rien inventé.
- **Pas fait :** plusieurs buts par personne (un seul aujourd'hui) ; l'émotion qui choisit le coup (la colère → agit avant de parler) ; le pilote ne passe pas encore par `turns`.

**État :** 12/12. **A1 fait, vérifié** (la carte 21 dans `system.js`, ✓) :
- `S.beliefs` est le seul endroit où le moteur range qui croit quoi. Les 4 listes ne sont plus que des vues, pour les pages, les tests et les prompts (🗄️ sur la carte).
- Les 60 sorties d'avant sont **identiques** : les 3 histoires, les 45 situations du banc, les lieux, les plans du planner. Tous les tests passent : 60 · 13 · 40 · 19.
- L'interprétation : I1 (la violence) et I2 (le sauvetage), la condition `trusts`, le but « s'éloigner », la peur, l'ironie d'un jugement, le démenti. Le cas « The fight » (`core-cases.js`, dans l'éditeur) a 9 tests.
- **Pas fait :**
  - la fusion R1–R11 (sa décision, § 10) ;
  - le mislead (§ 10) ;
  - une conviction sous un trait qui fait bouger le trait quand elle tombe ;
  - un événement qui *arrive* dans la scène : aujourd'hui, on montre la trace d'un événement du monde avec `sees`.

---

## 4. Mandat B — la saison (cohérente, des boucles d'un épisode à l'autre)

**Ce qu'il demande :** une saison entière ; chaque épisode a des scènes « cool » ; les objectifs de scène décidés à l'avance ; des boucles ouvertes et payées d'un épisode à l'autre ; aucune incohérence.

**Ce que ça demande. Ce sont plusieurs systèmes, pas un raccourci :**
1. **Le registre** (la source de vérité d'un épisode à l'autre ; « les personnes évoluent », CLAUDE.md 26/11) :
   - le monde, les lignes de croyance (A1), les traits avec leur historique, les boucles ;
   - écrit à la fin de chaque épisode, et l'épisode suivant part de là ;
   - c'est la « fiche vivante » qui n'existe pas encore.
2. **Une boucle longue** (carte 25), typée :
   - `{ question: Claim que le public garde ouverte, kind: mystery | irony | promise | threat, planted: ép·scène, paid: ép·scène }` ;
   - payer = la ligne du public sur cette affirmation devient sûre ;
   - **les règles :** pas de paiement sans graine ; toute graine est payée avant la fin de la saison ou reportée exprès ; chaque épisode finit avec au moins une boucle ouverte forte (l'accroche de l'épisode suivant).
3. **L'arc de la saison** (carte 23) :
   - le conflit philosophique = deux convictions opposées (des lignes `conviction` de A1), portées par deux personnes ;
   - chaque épisode le fait tourner une fois ;
   - le dernier se termine sur `Choice(personne, valeur A contre valeur B)`, **le choix d'un personnage, pas du joueur** (pas d'agentivité pour l'instant).
4. **La recette d'épisode** (carte 24), à rebours depuis son climax. Le climax demande :
   - que le public sache ce qu'il y a de chaque côté ;
   - qu'on ait vu la personne payer une fois pour chaque valeur ;
   - un retournement juste avant (carte 28).

   Ça donne une liste ordonnée d'**objectifs de scène décidés d'avance** (show / open / tease / reveal, et les boucles à planter ou à payer), avec les gens et les infos du monde placés dedans.
5. **Les scènes** : le planner, scène par scène, avec `before` = le registre.
   - **Là où les techniques ne couvrent pas** (aujourd'hui presque partout : il n'y en a que 3), la scène reste une **diapo typée** : son objectif, qui est là, ce qui change dans le registre.
   - C'est un repère honnête, pas du faux : la saison est cohérente au niveau du plan ; jouée, elle ne l'est que là où les techniques existent.

**À ne pas faire :** les choix du joueur, les embranchements, faire « jouer » une scène qu'aucune technique ne couvre en laissant l'IA l'écrire en douce.

**Fini quand :**
- une graine donne une saison de 6 épisodes de 5 à 8 scènes chacun, avec leurs objectifs ;
- chaque boucle est plantée puis payée ;
- le registre compte **0 contradiction** ;
- c'est lisible sur une page (vbox pour ses ✓ / ✗) ;
- les scènes 1 et 2 de l'épisode 1 sont jouées par le planner.

**État :** 12/12. Pas commencé.

---

## 5. Mandat C — la mesure (ce qu'on vérifie, et le chiffre qu'on suit)

**Sa question :** « I dont know what to verify or what metric to pursue. » La réponse : **ses 4 vérifications deviennent 4 chiffres**, et on en suit **un d'abord**.

| # | Vérifier | Le chiffre | Comment | Qui |
|---|---|---|---|---|
| 1 | La cohérence à long terme | **incohérences par épisode** (et par 10 min) | la liste des types ci-dessous ; le moteur : compté automatiquement contre le registre ; l'IA seule : marqué à la main | lui + un juge IA (on compare leur accord) |
| 2 | Des dialogues réalistes | **% de répliques qu'il garde** · % de répliques « on the nose » (le sous-texte dit tout haut) | une vbox par réplique | lui |
| 3 | Le timing et les poses | **% de temps justes** · % de temps sans image (la base à la place) | une vbox par temps + compté automatiquement (D) | lui + auto |
| 4 | L'envie de voir la suite | **% qui cliquent « épisode suivant »** · où l'on décroche | à l'aveugle, **10 personnes ou plus qui ne sont pas lui** | les autres |

**Le chiffre à suivre maintenant : le n° 1.** C'est la promesse du pitch et la raison d'être du moteur.
- La slide dit « 3 incohérences par acte » pour l'IA : **c'est une affirmation, pas une mesure**. Le premier livrable remplace ce chiffre par une vraie base.
- Ensuite le n° 2 : c'est là que la couche IA du moteur (les mots) peut rater.
- Le n° 4 ne se mesure qu'avec d'autres gens et un épisode jouable : plus tard, sans le perdre de vue.

**Les types d'incohérence** (proposés, ses ✓ / ✗ d'abord) :
1. sait avant de l'avoir appris ;
2. oublie ce qu'il a appris ;
3. agit contre son trait sans cause ;
4. quelqu'un d'absent agit ou parle ;
5. une info contredite (le fait change) ;
6. le lieu ou un objet change sans cause ;
7. une boucle plantée jamais payée ;
8. un paiement sans graine ;
9. une émotion qui saute sans événement ;
10. une relation qui change sans cause.

**Le protocole de la comparaison :**
- La même graine : le monde et le plan de saison (pour l'instant le bible du pilote).
- **IA seule** : le modèle écrit 3 épisodes à partir du bible, comme le pilote après la scène 2.
- **Moteur** : ce que B produit ; en attendant, les scènes que le planner joue.
- On compte par épisode, avec la liste des types.
- Une page de revue : chaque épisode en répliques jouées ; il clique une réplique → choisit le type.
- Il faudra une clé API pour le côté IA seule. Soit `request_credential` pour `api.anthropic.com` (à demander, pas à contourner), soit il le lance dans le navigateur avec sa clé.

**Premier livrable :** 5 graines → 5 × 3 épisodes par l'IA seule, comptés. C'est la vraie base, et le chiffre de pitch.

**Le format de revue qu'il demande (12/12, J)** : « Quand generer = moyen de review avec uniquement le script (inclu poses perso et infos actuelles; colonne 1), le output video (colonne 1) et une chart pour mes comments (colonne 2) ». À chaque génération :
- **colonne 1** : le script seul, avec, à chaque temps, la pose de chaque personnage et ce qui est vrai à ce moment (qui sait quoi, qui croit quoi : les vues de `S.beliefs`, A1). Puis la vidéo jouée.
- **colonne 2** : un tableau pour ses commentaires, une ligne par réplique ou par temps. Il y marque ✓ / ✗, laquelle des 4 vérifications est touchée (et le type d'incohérence), et un mot.

**État :** 12/12. Les outils sont faits, et 2 essais ont tourné.
- `MESURE.md` ; la page Écrire › 📏 The measure (`essais/creer/mesure/`) : les 10 types en vbox, l'IA seule (le bible du pilote → 3 épisodes, chaque temps avec un visage et une pause) + le juge, la lecture où il marque (le juge caché tant qu'il n'a pas fini l'épisode), les chiffres avec l'accord juge / lui ; `run.js` (`MESURE_API_KEY`) et `count.js` en node ; 21 tests.
- Les 2 essais (thirty, keeper ; Haiku écrit, Opus juge) : 6 épisodes, le juge trouve 9 incohérences (1,5 par épisode ; keeper ép. 3 : 6). Ce sont les chiffres du juge seul, pas encore une mesure : il faut ses marques.
- Il reste : il lit et marque keeper ép. 3 et thirty ép. 2 (l'accord du juge) ; ses ✓ / ✗ sur les types ; les 3 autres graines.
- Le vieux `essais/creer/mesure.js` est celui de Forge : pas touché.

---

## 6. Mandat D — les poses et le timing (« Make system have the right poses »)

**Aujourd'hui** (`PLANNER-IA-PITCH.md` § 2) :
- une planche de 6 cases par personne : la base, en train de parler, les 4 visages les plus utilisés ;
- les plus rares retombent sur la base ;
- gêné = triste = `down` ;
- `away` = la même image en miroir ;
- **dans la voiture, l'émotion ne change pas l'image** (les poses vont par direction).

**Ce qu'il faut :**
1. Chaque temps donne **un identifiant d'image** = f(lieu, direction de la place, visage ou mélange, regard).
2. Le système liste **toutes** les images différentes dont les scènes ont besoin, pas les 4 premières, et les regroupe en planches de 6.
3. Ce qui n'est pas encore dessiné est **listé comme manquant**. À l'écran, un texte sur le personnage dit ce qu'il fait (J, 06/12). Jamais remplacé en silence.
4. **La voiture** : l'émotion doit changer l'image. Deux voies, à lui montrer en ✓ / ✗ :
   - une planche de têtes par personne (8 visages × 2 directions), posée sur les corps du lieu ; le risque est le raccord du cou ;
   - ou des poses d'émotion par lieu (`car_to_embarrassed`…) ; le risque est le nombre d'images.
5. **Le timing** (sa vérification n° 3) : les pauses viennent du `timing` typé (carte 12). Un rapport temps par temps : la durée, la pose, est-ce juste.

**Fini quand :** sur « Les piles », le parc, la voiture et le comptoir, un rapport temps → image (« on l'a » / « manque ») avec **0 retombée silencieuse**, et ses ✓ sur la voie choisie pour la voiture.

**État :** 12/12. Pas commencé.

---

## 7. Mandat E — les goûts → le monde, et les mots

**Le cœur du pitch** (« personalized »), et le plus gros trou (`PLANNER-IA-PITCH.md` § 6.4).
1. **Les goûts → un monde typé.** Quelques tags (genre, lieu, ton, ce qu'on refuse) → le prompt 1 du pilote donne des gens avec métier, secret et raison de cacher, des lieux, des activités, **un conflit = deux convictions**.
2. **Des traits pour tout le monde** (son « Bad », 12/12) :
   - aujourd'hui, seuls les exemples du banc ont des traits ;
   - à faire : le pilote en donne à chaque personne (typés : gentil ↔ direct, un poids) ;
   - l'éditeur permet de les modifier ;
   - les histoires de l'éditeur reçoivent les leurs.
3. **Les mots** : un bloc typé (qui, à qui, la technique, la manière, la voix) → la réplique.
   - Ne dire que ce que le bloc dit.
   - Les surcharges de voix par personne (`PLANNER-IA-PITCH.md` § 4.6).
   - Coupé en 2 ou 3 bulles (CLAUDE.md, Écriture).
4. **Le test des goûts sans moteur** (§ 8.3 du même fichier) : un épisode fait à la main pour des goûts choisis, contre un épisode générique bien fait. Si « fait pour moi » ne gagne pas, la promesse est à revoir avant le reste.

5. **Brancher le planner dans le pilote** (sa question du 12/12 : « fix ça donc ? qu'est-ce qui empêche ? ») :
   - L'appel 2 demande à l'IA les **objectifs typés** de chaque scène (show / open / tease / reveal + l'info) au lieu des blocs. Le planner en fait les blocs.
   - Là où le planner ne trouve rien, ce qui arrivera souvent avec 3 techniques, on garde les blocs de l'IA, **marqués « écrits par l'IA, pas planifiés »**. C'est honnête, ce n'est pas un validateur.
   - Ce qui empêche, c'est surtout la couverture des techniques. Et après la scène 2, ce sont encore des diapos de l'IA, jusqu'à ce que B donne la recette.

**Fini quand :** 3 goûts → un monde avec des traits, que le planner peut jouer, et les répliques d'une scène écrites par l'IA à partir des blocs (ses ✓ / ✗ par réplique = la vérification n° 2 de C).

**État :** 12/12. Pas commencé.

---

## 8. Mandat F — l'atelier des techniques (plus vite)

- **Aujourd'hui :** une technique prend ~2 jours avec lui (3 entre le 05/12 et le 10/12), en partie parce qu'elle demande du code (des conditions en fonctions).
- **Ce qu'il faut :** une technique = **des données seulement**.
  - Il fait un breakdown.
  - Je propose plusieurs variantes (jamais le mot final : CLAUDE.md 26/11).
  - Le banc les joue tout seul dans 40 contextes.
  - Il marque ✓ / ✗.
  - Ce qu'il garde entre dans la banque.
- **Ça demande A2** : les conditions et les effets en données. Sinon chaque technique demande encore du code. C'est la raison de l'ordre.

**Fini quand :** une nouvelle technique se fait en une séance, sans une ligne de code.

**État :** 12/12. Attend A2.

---

## 9. Pour les autres (chaque chat note ici ce qu'il a trouvé pour un autre mandat)

- (vide)

---

## 10. Ses réponses et ses questions du 12/12

**« Le procédural décide quoi et pourquoi, l'IA fait le goût et la langue, sans jamais tenir l'état » : est-ce vrai aujourd'hui ?**
**Non, pas encore.** Dans le pilote d'aujourd'hui :
- l'IA écrit l'histoire, les scènes, **et** les blocs des scènes 1 et 2 : c'est elle qui décide ce qui arrive ;
- le moteur joue ces blocs, tient l'état pendant qu'il joue, et dit ce qu'il refuse ;
- les scènes 3 à 8 sont des diapos que l'IA a écrites (c'est donc elle qui tient l'histoire) ;
- le planner n'est pas branché.

La phrase devient vraie quand le pilote appelle le planner. C'est la fin de B : la recette décide, et l'IA écrit le monde et les mots (E).

**« Bad » sur la phrase des traits** : je l'ai lu comme « c'est un trou à boucher ». C'est le point 2 de E.

### Ses questions du 12/12 (le 2ᵉ message)

**« Comment tu ferais : les règles du public (R1–R11) deviennent les interprétations du public ? »**

Aujourd'hui, R1–R11 font deux choses mêlées : elles changent ce que le public *sait*, et elles ouvrent ou ferment des *boucles*. La fusion :
1. **Une boucle = une ligne du public qui se demande.** « Comment J sait-il ça ? » = une ligne du public, sûre à moins de 50, sur l'affirmation « J sait X par … ».
   - Elle *s'ouvre* quand la ligne naît dans le doute.
   - Elle *revient* quand un signe la touche.
   - Elle *se ferme* quand la ligne devient sûre (≥ 80).
   - `S.loops` devient une vue de ces lignes, comme les 4 listes en A1.
2. **R1–R11 rangées selon ce qu'elles produisent :**

   | Elles produisent | Les règles | Deviennent |
   |---|---|---|
   | ce que le public sait ou se demande | R1, R2, R3 (côté public), R6, R7, R8, R11 | des interprétations avec `Holder = audience` |
   | ce que **chacun** perçoit | R9 (les témoins) | le canal « qui a vu / entendu » de tout le monde, pas une règle du public |
   | des sentiments | R4 (sursaute), R5 (attachement), R10 (réponse volée), le « sent qu'il cache » de R3 | des règles de sentiments, à côté de la peur de I1 |

3. **Le résultat** : un seul moteur d'interprétation, qui donne des lignes (des croyances) et des sentiments. La même règle sert à Ines et au public. Seul ce que chacun a vu change.
4. **Le coût** : moyen. Comme en A1, toutes les sorties doivent rester identiques. **Mon conseil : le faire avant A2**, parce qu'ensuite un objectif de scène = une ligne du public à atteindre, et la colle générique cherche des lignes, une seule langue. **À lui de dire ✓ / ✗.**

**« Comment tu utiliserais le mislead avec les croyances du public, pour faire des retournements ? Des techniques ? »**

Un retournement, c'est **une ligne du public, sûre et fausse, qui tombe**. Avec la table, ça se calcule et ça se planifie : un objectif `mislead(affirmation)` place la ligne fausse, puis un objectif `twist(affirmation)` la fait tomber.

Des voies, **à lui de choisir et de nommer** (CLAUDE.md : jamais le mot final) :
- **a. La vue partielle.** On montre l'effet sans la cause, puis la cause (« The fight » : le coup, puis la poussée). Le moteur l'a déjà (`cause` + I1).
- **b. Le regard emprunté.** Le public ne voit que ce que voit un personnage, donc il hérite de son interprétation, et de son erreur.
- **c. Le mensonge cru.** Un bloc « ment » écrit une ligne fausse chez celui qui écoute *et* chez le public, quand le public n'a aucune raison d'en douter.
- **d. La fausse piste.** Des signes qui montrent quelqu'un d'autre. Le public suspecte (50–79) la mauvaise personne.
- **e. La relecture.** Un même événement est relu quand on apprend une chose nouvelle : I1 relu par sa cause, généralisé.

**Une règle pour un retournement juste** (une condition qui se vérifie) : avant que la ligne tombe, le public a déjà vu au moins un fait qui la contredisait, mais il ne l'a pas lu ainsi (une ligne du public sûre à moins de 50). Sans ça, c'est un retournement qui triche.

**Ce qu'il faut construire :** le bloc « ment », les objectifs `mislead` et `twist`, et ce test dans `Judge`. C'est après la fusion, parce que le mislead, ce sont des lignes du public.

**« Fix ça donc ? Qu'est-ce qui empêche ? »** (le planner pas branché dans le pilote) : la marche est dans E, point 5. Ce qui empêche :
- la couverture des techniques (3 seulement) ;
- après la scène 2, l'IA tient encore l'histoire en diapos, jusqu'à ce que B donne la recette d'épisode.

**Le format de revue des 4 vérifications** : noté dans C, § 5.

---

## Son message (12/12, mot pour mot)

> Make system have the right poses.
>
> Ok and do beliefs apply to audience too? A belief is created after an event (interpretation).
> X sees [Y punching Z]. X = new belief: Y is dangerous.
> = influence behavior?
>
> How would u integrate belief. Logic clearly, relation with blocs from system map.
>
> Bad : "Mais seuls les exemples du banc ont des traits. Le pilote (l'IA) n'en crée pas, l'éditeur ne permet pas de les modifier, et les histoires de l'éditeur n'en ont aucun."
>
> Get whole season of episodes with each one having scenes that would be cool. Coherent like I promise to deliver. Open loops and payoff between episodes, scenes objectives decider en avance.
>
> Yeah, the focus is to have personalized stuff and that it is consistent for multiple episodes. And engaging.
>
> For now no agency/multiplayer.
>
> For the techniques we'll obvisouly need a way to iterate and make em way faster. Once we have an understandstive system for those we will be set.
>
> Essayons les comparaisons d'incohérences. Oui testons. Our goal could be to generate a full episode? What should it be actually? Lets say I have to check :
> - Long term consistency (dont check if engaging, just if it makes sense long term (source of truth))
> - Realistic dialogs (people dont say weird bullshits)
> - Realistic characters timing / poses choice
> - Engagingness (do you wanna know the next episode)
> "La cohérence est ton chiffre de pitch le plus rapide à prouver : 3 incohérences par acte pour l'IA (ta slide), 0 par construction pour le moteur."
>
> I really dont test enough. I think its because I dont know what to verify or what metric to pursue.
>
> Ok I guess this gotta be done, well and logic as always :
> 1. Chaque bloc déclare ce qu'il rend vrai. […] 2. Une étape optionnelle a un « sinon » […] 3. Les buts font agir. […] 4. Un épisode = un climax typé, Choix(personne, valeur A contre valeur B). […]
> --> ok but how what does that require?
>
> Dont go for stupid shortcuts, tell me if some of this stuff needs bigger systems.
>
> Oui bien compris, est ce vrai live tho? : "Le procédural décide quoi et pourquoi. L'IA fait le goût et la langue, sans jamais tenir l'état."
>
> On commence à avoir beaucoup de choses dans ce chat-là. Tu pourrais me faire un document avc infos necessaire pour un autre chat, genre séparer les responsabilités ? Certains trucs sont liés ici et devraient être faits ensemble, et certains trucs, peut-être que non, qu'on peut déplacer dans un autre chat. Pense sur un certain mandat, mais ton premier mandat, c'est de faire un autre document pour que je continue en parallèle dans un autre chat.

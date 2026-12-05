# Git
Toujours pousser directement sur `main` (demandé par Justin le 29/10). Pas de branche, pas de PR.

# Génération
Pas de validateur qui bloque ou liste des erreurs (demandé par Justin le 30/10) : un problème dans ce que l'IA génère se règle dans le prompt (technique + exemple plat → ce qui marche).

# Orchestration FORGE (traitée le 23/11)
Le texte `FORGE-ORCHESTRATION.md` (gardé tel quel) est traité : réponse ligne par ligne et 6 questions à Justin dans `FORGE-ORCHESTRATION-REPONSE.md`, la revue (problèmes mesurés, causes, exemples de films) dans `FORGE-ORCHESTRATION-REVUE.md`, le code dans `orch.js`, les notes dans `CREER.md` § « L'orchestration ». Ce qui est gardé pour plus tard : `FORGE-LONG-TERME.md` (le tenir à jour). Le 25/11, après son test (« je n'ai pas compris ») : `FORGE-ECRAN.md` (le système de bout en bout, ce qu'une scène demande, ce qui manque pour une vraie série, le plan). **Le cap** (25/11, après « ce scénario c'est de la merde ») : `FORGE-CAP.md` — ce qu'on fabrique (un pilote de 5 min excellent sur papier, puis joué ; le texte pour nous, le visuel pour l'utilisateur), pourquoi ça sort plat (pas de thème, pas de bible, l'IA donne le plus probable), les bases à construire, la boucle des notes de Justin, les lois du dialogue. Le lire avant de reprendre le chantier. Pour la suite de ce chantier : modèle le plus fort, effort le plus haut (demandé par Justin le 19/11).

# Théorie du récit
Quand Justin parle de théorie (structure, scène, personnage, dialogue, continuité) : la référence est `REFERENCE-THEORIE-RECIT.md` (son document, gardé tel quel, donné le 25/11). S'en servir pour répondre et pour construire ; dire quand on s'en écarte et pourquoi.

# Ses notes d'histoire : `histoire/` (26/11)
Venues du vault (Torilyn), une seule copie, gardées telles quelles (format Obsidian : `[[liens]]`, images dans `histoire/media/`).
- `📑 Theory/` : ses notes longues (conflit, arcs, story circle, scène, dialogue, court métrage, logline, framework). `REFERENCE-THEORIE-RECIT.md` reste la référence ; ces notes en sont la version longue, à ouvrir quand elle ne suffit pas.
- `🪸 Breakdowns/` : ses décorticages de films (12 Angry Men, Parasite, Shawshank, Dark Knight, Godfather, Detroit, Barber, Stranger's Pawn, Life is Strange).
- `_ Banks/Surprises.md` (surprises) · `_TO ADRESS 🫪🫶 chars dy.md` (voix et dynamiques ; la chaîne de prompts de Torilyn la lit ici : ne pas la renommer).
- `_ 💘Episodes - Pocket Gem.md`, `… Pocket Gem 2.md`, `_ episode startup.md` : le modèle Episode sur lequel le jeu est bâti.
- `_Techniques.md`, `_Assets.md` : liens vers ses Claude Docs.
Les liens vers `_Equation`, `_FeuilleDeCommande`, `_Depth`, `📊 annexe`… pointent vers l'archive Torilyn, pas dans ce dépôt.
Aussi arrivés du vault : `source/` (images de départ des persos), `stock/` (photos Wikimedia des premiers décors), `tools/` (découpe des planches : `cut.py`, `cutbg.py`, `recolor.py`…, du 24/10 : `manifest.py` réécrit `chars.js`, comparer avant de le lancer), les `.png` d'origine dans `chars/`. `resultats/` = résultats d'onboarding réécrits aux 15 min par le PC : hors git.

# Travailler l'histoire avec Justin (25/11)
Sa méthode : il fait un breakdown (ce qu'il voit dans une vraie scène) → on l'implémente concrètement, dans un système clair et aligné → je teste avec un output réel qu'il peut voir (une scène au format de Last Call, `bar.js` : plans, silences, poses) → il dit si j'ai compris. Poser des questions et suggérer au fur et à mesure ; pas de grosse réponse. Ce qu'il sait devient des **techniques imbriquées** (le format de `techniques.js` : nom, comment, plat → ce qui marche, sous-techniques), pas un corpus de scènes à imiter. **Je ne fais pas les techniques à sa place** (26/11) : il en parle ; je reformule de plusieurs façons et je propose plusieurs variantes, jamais le mot final ; il dit ce qu'il en fait. Ses breakdowns (mot pour mot), les essais et ses réactions : `ATELIER-TECHNIQUES.md` ; seul ce qu'il valide entre dans `techniques.js`. Le processus de chaque tour (lectures, variantes par axe, expansions, questions, RÉCAP), aussi pour les autres chats : `ATELIER-PROTOCOLE.md`. Dire « conflit philosophique » (croyance contre croyance, `REFERENCE-THEORIE-RECIT.md` § 1), pas « thème ». Ce qui est écrit doit tenir dans ce que le lecteur sait montrer.

# Où on en est (26/11) — lire avant de reprendre
- **La sortie de référence** (« notre base pour la suite », Justin) : la scène « Les piles » — `essais/creer/exemple-3-techniques.md` (les personnes complètes, le journal du choix des techniques, le suivi temps par temps de ce que chacun fait / veut vraiment / ressent, le scénario) + `essais/creer/film/exemple-3-techniques-mise.json` (jouée dans le vrai lecteur). Toute nouvelle scène se fait dans ce format.
- **Honnête** : « Les piles » a été faite par Claude (Opus) avec tout le contexte de la conversation. Le système (Haiku, des prompts) ne sait pas encore la faire. Le but : que le système l'atteigne à partir de **données** (fiches de personnes, techniques avec quand / quand pas, fiche de scène avec le suivi), testé **en partant de zéro**, côte à côte avec « Les piles ».
- **Les personnes évoluent** d'un épisode à l'autre (ce qui leur arrive, un trauma) : la fiche est vivante, elle se remplit à chaque épisode.
- **À faire** : le timing et les expressions (souvent liés aux techniques).
- **Les techniques** : Infos › Techniques (ouvre sur le tableau) (`TECH_COLS` = les colonnes, `TECH_DB` = les valeurs de Justin, lui seul les décide).
- **Les blocs de scène** (04/12, sa proposition : construire une scène comme Scratch, des techniques granulaires rangées par catégorie, les stats à droite) : `BLOCS-SCENE.md` (sa demande mot pour mot, comment les scènes se font aujourd'hui, la comparaison, les types d'imbrication, IA contre système) + la maquette `essais/creer/blocs-maquette.html` (Écrire › 🧩 Blocs de scène). Sa critique de la v2, la chaîne de bout en bout, le plan v3, ses réponses (05/12), la v3 et les **techniques longues** (plantées ici, payées plus tard : `later` dans la fiche, `conts` dans les blocs) : fin de `BLOCS-SCENE.md`. **Sa critique de la v3 (05/12, « stop creating from given stories ») et ma lecture à corriger** : fin de `BLOCS-SCENE.md` — actions génériques (conditions + effets, pas de mots), techniques = motifs sur la chaîne (pas des boîtes), le décor fournit les actions, objectif = un fil qui bouge / contrainte = ce qui ne bouge pas. Ses corrections (05/12) et la **v4** (`essais/creer/blocs-v4.html`, ouverte par Écrire › 🧩 Blocs de scène : Agenda en pistes sur une chaîne d'actions génériques, 5 variantes, 2 distributions ; les 12 actions ; la fiche de la taverne) : fin de `BLOCS-SCENE.md`. On avance une technique à la fois, en visuel ; il corrige. Les 6 techniques de Stranger's Pawn sont dans `techniques.js` à sa demande (05/12), `ok: false` = ma lecture à valider, variantes `J` (les siennes) / `C` (proposées). Écrire › Choice game architecture = son image (les choix du joueur découpés en procédures).

# Écriture
Jamais beaucoup de mots d'un coup : une réplique ou une narration longue se coupe en 2-3 bulles (« Okay. » / « I come out. » / « But the gun stays in my holster. ») (demandé par Justin le 09/11).

# Façade
Par défaut le lien montre seulement Full demo (Infos, Plus et leurs écrans cachés). Le cadenas en bas du menu demande le code ; le navigateur s'en souvient. Code : `j` (demandé par Justin le 02/11). Dans `index.html` il n'y a que son hash (`KEY_HASH`) : pour changer le code, recalculer le hash avec `keyHash`. Le repo est public : c'est un mur pour les visiteurs, pas une vraie sécurité.

# Créer (le moteur d'histoire)
Avant de toucher à `forge.js`, aux techniques de `plan.js` ou à la graine dans `act.js` : lire `CREER.md` (les principes de Justin, ce que fait le code, ce qui n'est pas fait).
Avant de toucher à `mise.js` / `mise-data.js` (🎥 un épisode écrit → ce qu'on voit) : la section « Mise en scène » de `CREER.md`.

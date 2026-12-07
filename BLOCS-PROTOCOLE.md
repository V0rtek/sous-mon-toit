# Blocs de scène : comment on procède (06/12, le noyau · 07/12, `core.js` in English)

À lire **avant** de toucher aux blocs de scène, d'ajouter une technique (courte ou longue), une intention ou un lieu.
Ce fichier existe pour que Justin n'ait pas à tout redire à chaque chat. L'historique complet (ses messages mot pour mot,
mes lectures, ses corrections) est dans `BLOCS-SCENE.md` ; ici, il n'y a que ce qui a été décidé et comment travailler.

## 1. Ce qu'on construit

Une couche entre l'intrigue (les fils, `fils.js`) et ce qu'on voit (le lecteur, `mise.js`) : **la chaîne de ce qui arrive
physiquement dans une scène**, construite par le système à partir de données, comme Scratch.

```
le fil doit bouger (❓ ouverte…)  →  choose() : quelle intention, quelle phase (planter, rappeler, payer) ?
   →  build() : la chaîne + le journal + les faits  →  analyse() : LIT la chaîne, reconnaît les techniques (les pistes)
   →  toPrompt() : l'IA écrit les mots  →  remember() : le monde garde la réplique plantée  →  toPiece() : la pièce  →  le lecteur
```
`analyse()` lit aussi une chaîne faite à la main : les techniques sont des motifs sur la chaîne, pas des étiquettes posées sur les blocs.

| Fichier | Rôle |
|---|---|
| **`core.js`** | **The core, in English (07/12; was `noyau.js` v2). This is where we build now.** TYPES, CATS, BLOCKS (generic, typed slots, `pre` + `run`), CONDS, RULES R1–R11, OBJECTIVES (show / open / tease / reveal), GOALS (each person's goal in the scene: learn / source / hide / unsettle / keep → ⏳ open · 🛡 holding · ✓ done · ✗ lost), the beat-by-beat `track` on every step (does · goal · really wants · feels · inner), PLACES / ACTS / ROLES / TRAITS / LINES / DODGES / EMOTIONS / TONES / MOTIVES / FORMS; `play(seed, scenes)`, `trySlot`, `build`, `finish`, `isolate`, `context`, `prompt`. Reads the techniques from `techniques-bank.js`. Browser (`window.CORE`) and node. |
| **`techniques-bank.js`** | **The technique bank (07/12)**: only the techniques that are made, in format B (roles · use when · requires · steps · effects · don't), each with its sources (his words), its status (`draft` until he validates), what it added to the core (`adds`), where it is tested; `FIND` = how the core recognizes it on a chain. `window.TECHBANK`. Shown in Écrire › 📚 Technique bank (`blocs-v5.html?view=bank`). Not to be confused with `bank.js` (the media bank). |
| `essais/creer/core-cases.js` · `bench.js` · `core-tests.js` | The editor's stories (the park in 4 scenes, the tavern, the car) · the bench (44 situations, each with why here / why now, what each one wants, the intent, what is expected; random cases with one trap) · the tests (39): `node essais/creer/core-tests.js`. |
| `blocs.js` | Le moteur : MONDE, LIEUX, LIENS, PERSOS, SECRETS, SOUS, ACTS, TECHS, ESQUIVES, PAIES, INTENTIONS, EXEC, `analyse`, `choose`, `build`, `toPrompt`, `toPiece`, `remember`. Navigateur (`window.BLOCS`) et node. |
| `TECHNIQUES-AUDIT.md` | **Chaque décision des techniques** : d'où elle vient (J, C-lu, C-inventé), ce que le moteur vérifie, ce que l'IA reçoit mot pour mot, ce qui est flou ou faux. Le tenir à jour. |
| `essais/creer/blocs-tests.js` | Les tests (des demandes dans d'autres contextes + ce qu'on attend). `node essais/creer/blocs-tests.js` |
| `essais/creer/blocs-v4.html` | La page (Écrire › 🧩 Blocs de scène). **Elle n'écrit rien à la main** : tout sort de `blocs.js` et des tests. |
| `essais/creer/blocs/` | La scène de bout en bout : la demande, le prompt, les mots, la pièce, les captures. |
| `BLOCS-SCENE.md` | L'historique : ses demandes et critiques mot pour mot, les versions. |
| `noyau.js` | **Superseded by `core.js` (07/12)**; kept until Justin says it can go. Le noyau, first principles (06/12). TYPES, BLOCS (génériques, trous typés, `pre` + `fait`), CONDS (conditions réutilisables, positionnelles), REGLES (R1 à R8, les effets calculés), TECHS (les 2 techniques comme motifs), OBJECTIFS, LIEUX, REPLIQUES, MANIERES ; `jouer(seed, scenes)` (des scènes liées), `essaiTrou` (un dépôt passe-t-il, et que casse-t-il plus loin ?), `construire`, `isoler` (la technique seule, en texte), `prompt`, `essais` + PIEGES (le banc). Navigateur (`window.NOYAU`) et node. Cas : `essais/creer/noyau-cas.js` (le parc en 4 scènes, la taverne, la voiture) · tests : `node essais/creer/noyau-tests.js` (31). **v2 (06/12)** : le catalogue vient du monde (`seed.lieux / activites / roles / traits / repliques`), réputations pondérées (★★ = ce qu'on dit d'abord) et `net` des gestes → le lien faible est refusé ; FORMES (5 motifs × contre / comme) ; EMOTIONS ; TONS ; R9 les témoins, R10 la réponse volée ; Un autre répond (C) ; les détenus ; 42 situations (`SIT`, `GROUPES`) pour le banc. |
| `essais/creer/blocs-v5.html` | **The editor** (Écrire › 🧩 Scene blocks), English on `core.js` (07/12): drag and drop, typed slots, live refusals, places / people / infos / events / lines added by hand, scene objectives, each person's goal, linked scenes. **Click a block → the right panel shows only what is linked to it**: the minivid paused on it, its conditions, what it does, the loops it opens / brings back / closes (and what is open at that moment), the techniques it is part of, each person after it (does, goal, really wants, feels, knows; new = green), the audience. Nothing clicked: the scene played, its techniques, the story's loops, the exact history. Under the stack: 📈 beat by beat. Views: 📚 the bank · 🧪 the bench (the situation above each minivid, the text unfolded) · ❓ the bridge (the grid, the live trace). Storage: `smt-scenes-v6`. |
| `essais/creer/minivid.js` | **La minivid partagée** (06/12) : `MINIVID.clip(rs, sc, W, look)` + `MINIVID.html(clip, id, { onEnd })`. Jusqu'à 4 personnes, les camps à gauche / à droite, les silences qui se voient, le visage et la manière écrits sur la personne ; une pose manquante = son texte en jaune. Servie à l'éditeur, au banc, au pilote. **07/12**: English; `html(clip, id, { at })` opens paused on block `at` (« ▶ play from here »), `seek(id, at)`. |
| **`essais/creer/pilote.html` + `pilote.js`** | **🎬 The pilot** (06/12; English 07/12; Écrire › 🎬 The pilot): idea → key (`smt-key`) → the model he picks (Haiku 5.5 by default, Sonnet 5.5, Opus 5.5: `smt-model`) in 2 calls (the story + the world as data; the first 2 scenes in blocks, with each person's goal) → faces: **one image per person, the pose sheet**, always with his art-style reference (`essais/creer/style-reference.webp`, his green base sheet; his working prompt is the base of `promptSheet`), and backgrounds → ▶ play (scene 1, 2, the rest as slides) or 🧩 the editor (`blocs-v5.html?h=pilot-<id>`). Story: `localStorage['smt-pilot']`; edits in the editor: `smt-scenes-v6` (the pilot plays them). Images: IndexedDB `smt-pilote`. Example (written by Claude, not the system): `pilote-exemple.js` (« Thirty years ») · tests: `node essais/creer/pilote-tests.js` (15). |
| `soustexte.js` | Old (05/12), superseded by `core.js`. **La catégorie Sous-texte en types et en blocs** (05/12) : TYPES, SORTES d'info, BOUCLES, MOTIFS, ROLES / ACTIVITES / PONTS (la spécificité), BLOCS typés, CATEGORIE, TECHS (Ne pas répondre, Il en sait trop), HIST ; `monde`, `pont`, `grille`, `scene`, `fermer`. Navigateur (`window.SOUSTEXTE`) et node. Cas : `essais/creer/soustexte-cas.js` · tests : `node essais/creer/soustexte-tests.js` · page : Écrire › 🔬 Revue des techniques › 🧩 En blocs. |

## 2. Ce que Justin a décidé (ne pas le lui faire redire)

**07/12** (his message word for word at the end of `BLOCS-SCENE.md`):
- **Format B** « pour le moment »: roles · use when · requires · steps · effects · don't.
- **Techniques add what they need**: new blocks, conditions and audience rules come as techniques require them (« au fur et à mesure qu'on crée des techniques, genre selon ce que les techniques requierts »). Each technique says what it added (`adds` in the bank).
- **The 5-step process** to make a technique is approved (`FORMAT.process` in the bank).
- **Brought back**: the beat-by-beat tracking (does / really wants / feels) and each person's goal in the scene. **Next: a long technique**, suggested from what exists.
- **A clean bank**: only the techniques that are made, in `techniques-bank.js`, nothing else.
- **The editor**: a click on a block shows strictly what is linked to it (each person's state, the minivid paused at the right moment, a loop opened or closed).
- **The bench**: the base intent(s) above the examples, examples that can really happen; the text unfolded by default.
- **Models**: a dropdown Haiku / Sonnet / Opus, Haiku by default, all 5.5.
- **English**: « un major switch en anglais… La plupart des choses en anglais ». Done: the core, the bank, the editor, the bench, the pilot. The rest of the site is still French (asked).
- **Pose sheets**: one image, the pose sheet; no reference-image step; always give his art-style reference (the green base sheet).

**Le noyau (06/12)** : « tu relies encore sur des [mots] plutôt qu'une structure first principles, purement logique comme MCreator ou Scratch. Utiliser quand / Requiert / Effets / Exécution est bien en ce moment » · « Je veux faire un baseline pour créer toutes techniques futures. On fait ça ensemble. Isole les. » · « est-ce que tout infos, ponts et déclencheurs fonctionne ?? Si non, alors c'est des conditions que des blocs similaires doivent mettre et respecter ».
- **On se concentre sur 2 techniques** : Il en sait trop, Ne pas répondre.
- **Une technique ne contient pas de phrases** : elle nomme ce qui existe dans le noyau (des blocs, des conditions, des règles du public). Une condition nouvelle = un objet nouveau dans `CONDS`, réutilisable par tout bloc. Un effet nouveau = une règle dans `REGLES`, calculée sur l'état.
- **Ce qui est un fait de l'état n'est pas une règle d'historique** (h2 → `pasSaitQue`, h3 → `pasDoute`).
- **Le gabarit** : Rôles (C) · Utiliser quand · Requiert · Exécution · Effets · Ne pas (C). Trois façons de le remplir (A le minimum, B avec les rôles, C + variantes) : **il choisit** (pas encore fait).
- **Le banc d'essai** : il teste les techniques **hors de ce chat**, avec la technique seule (`isoler` + `contexte` + `CONSIGNE`). Un cas sur deux a un piège (une seule condition manque). On compare à la réponse du noyau, puis on raffine les règles, les variantes et les cas.
- **Les scènes reçoivent des scènes d'avant** (des boucles, l'ironie) ; chaque scène a des **objectifs typés** (montrer, ouvrir, teaser, révéler, sur une info du monde), vérifiés à la fin.


**La méthode**
- **Le format d'une technique** (05/12 : « The "how" + lot of examples. Always at every steps… And the how must be clear (if x do y unless z then do a if b and c if d…) » · « "Must ask a question that triggers xyz" here's 10 examples from very different contexts/personalities/secrets each »). Une technique = des **étapes**. Chaque étape :
  - **doit** : ce qu'elle doit créer (« une question qui crée x »), pas l'effet ressenti ;
  - **comment** : des règles SI / SINON SI / SINON / SAUF SI / TOUJOURS / JAMAIS ;
  - **10 exemples**, les mêmes contextes à chaque étape, très différents (personnalité, lien, secret, lieu, activité). Chacun dit la règle qu'il suit. Le plat est montré à côté quand c'est utile, avec la règle qu'il casse.

  - **Joué** (05/12 : « ils doivent être outputted de manière humaine (silence / réflexion / switch mid sentence, "well...") et c'est la même pour tout » · « monte littéralement des minivids des outputs (avec over le perso son state…; avec les silences / timing; avec le dialogue naturel) »). Chaque exemple est une scène jouée, temps par temps (`JEU` : qui, la bulle, le silence et sa durée, comment c'est fait, le visage de la liste du lecteur, le regard). Le naturel dépend de la personne : un anxieux dit « euh », un arrogant n'hésite pas. La page la joue en minivid.

  On la rédige dans `essais/creer/revue-techniques-data.js`. Justin la revoit dans `essais/creer/revue-techniques.html` (💬 par étape, règle, exemple ; ✓ ~ ✗), puis colle ses notes dans le chat (📋). On itère. Seul ce qu'il valide passe dans `techniques.js` et dans le moteur (`blocs.js`).
- **Pas de consigne vague** (05/12 : « just vague asf… Quick untoughtful conclusions »). Une consigne qui donne un **effet** (« plus sombre », « comme on parle », « évasif ») sans le **moyen** (ce qui est dans la réplique ou le geste, vérifiable en le lisant) est ce qui rend les techniques mauvaises. Avant d'écrire une technique : sa phrase exacte, citée ; ce que j'en tire est marqué C-lu ou C-inventé (`TECHNIQUES-AUDIT.md`). Ne jamais changer une technique pour une raison de code (le Retard était devenu « évasif » pour éviter un nom).
- On avance **une technique à la fois, en visuel**. Je propose, je montre (pas juste du texte), il corrige.
- **Je ne décide pas les techniques à sa place.** Je reformule, je propose des variantes ; le mot final est le sien.
  Tout ce que je propose porte `by: 'C'` ou `ok: false` ; ce qui vient de lui porte `by: 'J'`. Seul ce qu'il valide passe à `ok: true`.
- **Ne pas partir d'une scène donnée** pour la découper en blocs (« stop creating from given stories, forcing stuff in »).
  On part de la technique, pensée logiquement pour la plupart des histoires et des lieux ; une scène est un *test*.

- **Une technique est un objet du système, pas du texte** (05/12 : « all of those shouldnt just be fking floating text but it should be connected to a system… Like its fucking code or scratch. Logical » · « you rely too much on text and not on certain type »). Sa structure (J) : **Utiliser quand** (histoire : l'intention de scène ; personnage : une raison de cacher, une raison de laisser fuir) · **Requiert** (ce qu'il faut sur la chaîne ; le système le cherche chez une autre technique, sinon l'ajoute) · **Effets** (exposition, boucle, attachement seulement si un critère tient, tension : **calculés** à chaque scène, pas écrits) · **Exécution** = **une suite de blocs** (« shouldnt the kind of technique… juste be like a suite of blocs »). Les trous sont **typés** (personne, info, événement, boucle, motif, comportement, réputation, réplique, pont) et se remplissent depuis le monde.
- **Les catégories** (05/12 : « Sous-texte est une catégorie avec plusieurs techniques »). Les 10 voies du sous-texte sont 10 techniques.
- **La spécificité** (05/12, son exemple du pharmacien : « l'[information bizarrement connue de l'autre] doit être révélée pour une raison qui corrèle avec []… THIS IS THE KIND OF THING I MEAN BY SPECIFICITY AND WHERE AI GOES WRONG OFTEN. most techniques miss that right now »). Une info ne sort que par un **pont** vérifiable : ce qui vient d'arriver corrèle avec elle (une réputation, une phrase de Q que P complète). Sinon le bloc ne s'emboîte pas, et le moteur dit ce qui marcherait. À chercher dans chaque technique.
- **Ce qu'un bloc implique dans l'histoire est écrit dans le monde** (05/12 : « he knows that info because he did x before, why did he do it, how this loop is going to be closed? »). Comment il le sait = un événement (qui, quoi, pourquoi, la trace, si le public l'a vu). Ce que ça ouvre = une boucle typée qui demande une sorte d'info et dit ce qui la fermera. Le public peut savoir ou non comment il le sait : ça change les effets (curiosité ou ironie).
- **On choisit par les intentions de scène** (05/12 : « reveal x info (from an open loop from y scene), tease x, open x loop for future y »).
- **L'historique exact** (05/12 : « garde l'historique de exactement ce qui a été utilisé ») : chaque usage, avec chaque trou rempli ; des règles contre le spam (`HIST`, C).

**Les actions**
- 12 actions **génériques**, typées, sans mots : Arrive, Part, Rejoint · Questionne, Répond, Dit, Demande · Regarde, Se tait, Touche · Fait · Événement.
  On en ajoute quand une technique en a besoin, pas avant (sa réponse : « 1 b »).
- Le **test des trous** : on change qui ou quoi remplit un trou, la chaîne doit encore avoir du sens. « Melissa descend l'escalier avec son sac » = **Arrive** ; par où, c'est déduit.
- **Le lieu fournit les actions possibles** (au comptoir : boire ; derrière : essuyer un verre). Une action n'entre que si elle a un sens dans le flux.
- **Un silence est une action d'un personnage** (Se tait). S'il n'attend rien, le lieu souffle à l'IA comment le montrer (fixer sa chope) ; l'IA choisit.
- **Les plans, la caméra, le timing, les visages ne sont pas la chaîne** : c'est le calque visuel (`toPiece`, `mise.js`).
  Exception : une précision (« tard », « tout de suite », « les yeux sur 👤 », « lentement ») entre dans la chaîne seulement quand une technique en dépend.
- **On garde la gestion de l'espace** : chacun a sa place à chaque instant (Rejoint la table).
- Un bloc sert plusieurs buts : **sa couleur = son type d'action** ; ce qu'il sert = des pastilles et des pistes.

**Les techniques**
- Une technique est **un motif sur la chaîne** (quelles actions, dans quel ordre, avec quel écart, si / sauf si), pas une boîte autour de blocs.
  Elle s'affiche **en piste** à côté de la chaîne ; une même action peut être sur plusieurs pistes.
- **Les techniques s'entremêlent** : une action d'une technique peut en lancer une autre.
- Des **règles logiques** (« if x do y but if z do a unless b »), pas des raccourcis. Garder celles qui valent pour la plupart des histoires.
- **Une technique ne dépend pas d'une intention** : Inattention et Sous-texte arrivent pour plein de raisons (cacher un agenda, un chagrin, un amour…). Elles sont autonomes, et **leurs réglages changent avec l'intention** (`TECHS[k].by[intention]` : sur qui elles visent, ce que le public lit).
- **Une intention regroupe des techniques** (son idée, 05/12 : « Agenda peux etre une intention/categorie/type »). Agenda est la première construite.
- **Techniques longues** : plantée ici, payée plus tard. Par défaut setup → rappel → paiement, **mais ça peut être 2 étapes, ou plus**.
- **Les exécutions gardées** : quand un moment est bien fait (timing, visage), on le garde sur la technique + l'intention + l'action qui le porte, et le calque visuel le rejoue. Avec un **aperçu lié** (▶ qui ouvre le vrai lecteur au bon temps). C'est lui qui dit si c'est bien fait.

**Les buts**
- Le but d'une scène = **faire bouger un fil** (un sous-intrigue suivi : `fils.js › MV` : ❓ ouverte, 🌱 semé, 🔎 indice, ⏳ ça approche…). « Rester brouillés » n'est pas un but, c'est une **contrainte** (ce qui ne doit pas bouger).

**La source de vérité**
- Un fait qui doit tenir d'une scène à l'autre (« Melissa loue une chambre en haut ») est **connu du système** (`MONDE`) avec sa provenance.
- **Ne pas inventer de faits qui créent des incohérences plus tard.** Quand un fait manque, prendre la valeur qui engage le moins, et **l'écrire** (provenance `D`) pour que la scène suivante la garde.
- Une entrée doit avoir du sens : à l'étage parce qu'elle y loue une chambre ; dehors parce qu'il n'habite pas ici.

**Une bonne sortie** (les tests le vérifient ; ce n'est pas un filtre sur l'IA, voir CLAUDE.md « Génération »)
1. Chaque action est possible (vérifiée sur l'état : `ACTS[a].check`).
2. Le but est atteint par une action qu'on peut montrer du doigt (`r.goal.at`).
3. Aucune contrainte n'est cassée.
4. Chaque action a une cause (le journal dit pourquoi).
5. Chaque action sert un but ou une technique.
6. La scène passe d'un état A à un état B (`REFERENCE-THEORIE-RECIT.md` § 4).
7. Elle se lit sans les mots.

## 3. Les formats

**Un fait** (`MONDE`, `world()`) : `{ s, k, v, src, note, scene }`. `src` : `J` Justin l'a dit · `R` une demande l'a apporté · `D` déduit par le constructeur et écrit. `put()` garde l'ancien fait, marqué `old`.
Clés aujourd'hui : `habite` (`étage` / `ailleurs`), `lien` (s = les deux ids triés, `a|b` : étrangers, se sont vus, connaissances, proches), `soupçonne`, `planté` (les signes plantés d'un fil), `réplique` (la ligne du sous-texte, pour qu'elle revienne au paiement), `sait`, `fermé` (le fil est payé : Agenda refuse ensuite).

**Un lieu** (`LIEUX`) : `entrees {k: {n, vers}}` · `spots {k: {n, acts}}` · `acts {k: {n, suivi: 'tour'|'trace'|'consigne'|null, installe, joue, offre, boit, trace, demande, consigne, rejoindre, accord, simple, sans, insert}}` · `neutre` (une question neutre ; sinon celle du lien) · `choses` · `ordinaire {chose: [clé, valeur]}` (une chose normale à regarder pour qui a ce fait) · `idle` (pistes de silence) · `events` · `stage` (comment il se pose sur le décor du lecteur ; `null` = pas de décor).

**Une action** (`ACTS`) : `{ n, ty, trous, sig, needs, after, auto?, note?, check(s, x, L), apply(s, x, L, i) }`. Les trous (ce qu'on remplit) : `sujet` (`SUJETS` : pretexte, simple, neutre, consigne, connait, libre) · `ton` (`TONS` : oui, non, vrai, evasif, acote, surQ, demi) · `fait` (`FAITS` : pretexte, surQ, relie, secret, echo, libre) · `quoi` (`QUOI` : offre, deposer, rester, partir, libre) · `op` (installe, joue, boit). Précisions (`MODS`) : tard, tout de suite, les yeux sur Q/P, sans le regarder, lentement.

**Les contextes** (des fiches, chaque valeur avec `by` J ou C) : `PERSOS` (retard, regard, forme du sous-texte, esquive par défaut, ligne pour le prompt) · `LIENS` (prétexte demande/dit, question neutre, ce que « en savoir trop » veut dire, le regard : les yeux ou éviter) · `SECRETS` (vengeance, trahison, butin : la forme du sous-texte) · `SOUS` (sombre, ironie, tiers) · `ESQUIVES` (pretexte, demi, renvoi, part) · `PAIES` (cote, dit, acte).

**Une technique** (`TECHS`) : `{ n, c, ok, from, porte, faut, formes?, by: { intention: { by: 'J'|'C', aim, mods, aud, audSait } }, todo? }`.

**Une intention** (`INTENTIONS`) : `{ n, long, ok, from, aim, but: {fil, moves, rappel, paie}, quandPas, entrees, signes, regles, later }`.

**Une exécution gardée** (`EXEC`) : `{ id, tech, intent, on (l'action), ok, from, what, beats: {move|sit|look|pre|say|after|insert: {face, hold}} }`.

**Une demande** (ce que `build` reçoit, rien d'autre) :
```js
{ id, titre, lieu, P: {id, n, perso}, Q: {id, n}, lien, cible: 'Q' | 'une chose du lieu',
  secret: { veut, surQ, kind }, fil: { id, kind, q, move, paie }, public: 'ne sait pas' | 'sait',
  remarque, esquive, paie: { variante, fait, secret }, activite, signes: 'auto' | 'subtil' | 2..4, avec: ['ensaittrop'],
  fin: 'part' | 'reste', vient, raison, faits: [...], contraintes: [{ k: 'ignore', t }] }
```

**Le résultat** : `{ ok, refus?, choice, phase, steps, lanes, signs, goal, eng, check (+ coherent), journal, read, wrote, planted, via, pre, spot, lien, sousForme, noticed, asked, esquive, coherent, ctx }`.
Une étape : `{ a, who: 'P'|'Q', to, sujet, ton, fait, quoi, act, op, form, what, mods: [[texte, technique]], vise (ce que le constructeur visait), hit: { piste: [marque, libellé] }, tech (ce que le lecteur a reconnu), esq, rep, aud, why, via, bad }`.
`analyse(steps, ctx)` prend des étapes avec `mods: ['texte']` et `ctx = { lieu, cast: {P, Q}, secret, public, fil, lien, cible, phase, startQ }`.
Marques : `●` la technique s'en sert · `○` ce qu'il lui faut · `■` ce qui l'arrête.

## 4. Ajouter une technique (courte)

1. **Sa source** : son breakdown, mot pour mot, dans `ATELIER-TECHNIQUES.md` ou `BLOCS-SCENE.md`. Rien sans source ; ce que je propose est `C`.
2. **Ce qu'elle porte** : sur quelle action générique, avec quelle précision. Si aucune action ne convient, proposer d'en ajouter une (et dire pourquoi).
3. **Ce qu'il lui faut** : dans l'état (une question attend, c'est son tour), dans le monde (un fait), dans le lieu (une activité à tours).
4. **Ses réglages par intention** (`by`) : au moins celle qu'on construit ; les autres posées en `C` si elles sont évidentes.
5. **Ses règles** (si / sauf si) et sa place dans l'ordre de `build` (pourquoi là).
6. **Les tests**, au moins : le cas de base · une autre humeur · un autre lieu · d'autres personnes · le public sait · un refus (quand pas) · deux scènes de suite dans le même monde. Plus ce que la technique change en propre.
7. **La page** la montre d'elle-même (les pistes viennent de `r.lanes`) ; vérifier sur téléphone (390 px, pas de débordement).
8. **De bout en bout** : prompt → mots → pièce → le vrai lecteur. Proposer une exécution gardée avec son aperçu.
9. **Demander à Justin** : variantes, ce qui reste à décider. Mettre à jour `BLOCS-SCENE.md` (ses réponses mot pour mot) et ce fichier.

## 5. Ajouter une technique longue

- Écrire ses **phases** : planter (cette scène) → rappel (souvent un seul signe, déjà planté) → paiement (ça sort ; ce qui a été planté reprend son sens). Deux phases, ou plus, si la technique le veut.
- **Le monde la retient** : à la fin de `build`, écrire ce qui a été planté (`{ s: fil.id, k: 'planté', v }`) ; `remember(r, mots, W)` garde la réplique du sous-texte. Le rappel le lit (`fil.move: 'remind'` → `phase: 'rappel'`) ; le paiement aussi (`answer` / `pay` → `phase: 'paie'` : variantes `PAIES`, la réplique revient mot pour mot, le monde écrit `sait` et `fermé`, et `choose` refuse ensuite).
- Le **but** de chaque phase est un mouvement du fil : planter = `open` / `seed` / `glimpse` / `clue` ; rappel = `remind` ; paiement = `answer` / `pay` / `echo`.
- Ses règles de paiement viennent de la carte (`techniques.js › later.must`) : chaque signe planté doit encore tenir une fois qu'on sait ; ne pas expliquer les signes ; si ça paie dans un autre épisode, rappeler une fois avant.
- Tester sur **plusieurs scènes dans le même monde** (le test « D'une scène à l'autre »).

## 6. Ajouter une intention

Une intention = un but de public (Agenda : « que veut-il vraiment ? »). Écrire `aim`, à partir de quels mouvements de fil (`but.moves`), quand pas, ses entrées, **les techniques qu'elle prend** (des techniques existantes, avec leur réglage `by[intention]`), ses règles, sa phase plus tard. Puis un `build` pour elle (aujourd'hui `build` = Agenda ; la deuxième intention construite dira ce qui se partage).
Posées, pas construites : Chagrin, Amour caché, Inquiétude, Menace (`todo: true`).

## 7. Ajouter un lieu

Une fiche simple (sa réponse : « simple, pas trop de trucs pour le moment ») : entrées et vers où, endroits, activités (à tours ? une trace ?), choses, pistes de silence, événements, et `stage` si le lecteur a ce décor (sinon `null` : la chaîne et les mots, oui ; la pièce, non). Le lecteur n'a aujourd'hui que la taverne : la table `s1`–`s4`, `d1`, l'aparté `a1`/`a2`, la porte à droite ; l'escalier entre par la gauche ; le comptoir devient l'aparté.

## 8. Tester, voir, jouer

```bash
node essais/creer/noyau-tests.js
```
```bash
node essais/creer/pilote-tests.js
```
```bash
node essais/creer/soustexte-tests.js
```
```bash
node essais/creer/blocs-tests.js
```
- **The core: 39 tests (07/12)**, also in the editor (right panel, nothing clicked, at the bottom): `node essais/creer/core-tests.js`. The pilot: 15 (no call to Claude: reading the answers, the conversion to blocks, the play, the models, the pose-sheet prompt). Le noyau (old) : 31.
- `blocs.js` (v4) :
  21 tests (05/12). Ils prouvent que le moteur fait ce qui est écrit, **pas que c'est juste** : les valeurs C sont à valider (`TECHNIQUES-AUDIT.md`).
- La page de la v4 : `essais/creer/blocs-v4.html` (lien « v4 » en haut de l'éditeur). Onglets : Agenda (l'intention + chaque contexte construit) · Les techniques · Le monde · De bout en bout · Tests · Les 12 actions · Les lieux.
- Refaire la scène de bout en bout (`essais/creer/blocs/`) :
```bash
node -e "const B=require('./blocs.js'),T=require('./essais/creer/blocs-tests.js'),fs=require('fs');const r=B.build(T.base,B.world());fs.writeFileSync('essais/creer/blocs/ray-temoin-prompt.txt',B.toPrompt(r));const w=JSON.parse(fs.readFileSync('essais/creer/blocs/ray-temoin-mots.json','utf8'));fs.writeFileSync('essais/creer/blocs/ray-temoin.json',JSON.stringify(B.toPiece(r,w),null,1))"
```
- Jouer : `index.html?piece=essais/creer/blocs/ray-temoin.json` (`&at=n` pour commencer au temps n).
- **Honnête** : il n'y a pas de clé d'IA dans le conteneur. Les mots (`ray-temoin-mots.json`) ont été écrits par Claude à partir du prompt seul, et c'est écrit dedans. Avec une clé : remplacer ce fichier par la réponse de l'IA.

## 9. Ne pas faire

- Ne pas découper une scène existante en blocs (on construit les techniques, une scène sert de test).
- Ne pas inventer de fait sans l'écrire dans le monde, ni contredire un fait sans raison.
- Ne pas décider à la place de Justin : variantes, `C`, `ok: false`.
- Pas de validateur qui bloque ou liste les erreurs de l'IA (CLAUDE.md) : les vérifications de `build` sont celles du constructeur et des tests ; un problème dans ce que l'IA écrit se règle dans le prompt.
- Pas de longues répliques : 1 à 3 bulles courtes.
- Ne pas mettre de plans ou de caméra dans la chaîne.

## 10. Ce qui n'est pas fait (à reprendre)

- **07/12, later — the method changes: `SYSTEME.md` is the entry point** (one card per domain, like a class; one domain at a time; ✓ / ✗ pairs with a criterion before any code). His answers:
  - the long technique: **2, « the question that comes back »** (a question dodged early comes back word for word, later, when the answer costs more). It lives in domain 25 (threads & payoffs), which the core doesn't have yet: its class first (`SYSTEME.md` § 4);
  - delete the old engines? « I just do not know… idk if there's interesting stuff from the old engines we're forgetting » → nothing is deleted; their content is listed per domain in `SYSTEME.md` § 2 (🗄️), decided line by line when we reach the domain;
  - « l'intention(s) de base » = the characters' AND the story's: both are now above every example (bench and bank).
- **07/12, open** (before the later message):
  - ~~the long technique~~ (answered: 2);
  - may `noyau.js`, `noyau-cas.js`, `noyau-tests.js`, `soustexte.js` (+ its cases and tests) be deleted? Asked;
  - the rest of the site in English? Asked;
  - the pilot has never called a model for real (no key here);
  - still waiting from 06/12: R5's 3 conditions of attachment; a drop that breaks a later block: refuse, or warn (today)?

- **Le pilote (06/12)** n'a jamais appelé Haiku pour de vrai (pas de clé ici) : le premier essai de Justin dira si les prompts tiennent. Ce qui sort mal se règle dans `SYS1` / `SYS2` / `prompt1` / `prompt2`, jamais par un renvoi à l'IA ni un plus gros modèle. It writes in English since 07/12. Pas encore : générer les images (la clé ChatGPT `smt-oai` de `forge.js`), les diapos jouées, les scènes 3+ en blocs.
- **Ses questions du 06/12** : answered on 07/12 (B; blocks come with the techniques; the tracking and the person's goal first; English; 5.5 with a dropdown).

- **Le noyau (06/12)** attend ses réponses :
  - le gabarit (A, B ou C : maintenant montrés côte à côte dans 📄) ; garder Rôles et Ne pas ?
  - les 3 conditions d'attachement (R5) ;
  - un dépôt qui casse un bloc plus loin : refuser, ou avertir (aujourd'hui) ?
  Puis :
  - le banc : il teste hors du chat, on raffine ;
  - les autres techniques, dans le gabarit choisi ;
  - `orch.js` sort des objectifs typés (ouvrir 🔎 sur X, teaser Y, révéler Z) au lieu de cartes en texte ;
  - relier `noyau.js` à `soustexte.js` et à `blocs.js` (aujourd'hui trois moteurs ; le noyau prend les activités et les réputations de `soustexte.js`) ;
  - les mots par l'IA (les répliques sortent des types) ;
  - les visages des personnes ajoutées à la main (un sprite existant).
  Toutes les valeurs du noyau sont C, sauf les mots de Justin (le nom de Ne pas répondre, sa structure, le pont).

- **Le Sous-texte en blocs** (`soustexte.js`, 05/12) : deux techniques construites (Ne pas répondre, Il en sait trop), 8 posées. Tout est C, sauf sa structure et ses mots. Ses 3 questions attendent sa réponse :
  - le critère d'attachement ;
  - les motifs que j'ai ajoutés ;
  - qui donne les réputations, et garder « comme sa réputation » ?
  À faire ensuite :
  - les 8 autres techniques dans ce format ;
  - la question qui rapporte (« Maman dit que… »), qui rendrait Ne pas répondre expositive ;
  - la confrontation (h3 y mène) ;
  - relier `soustexte.js` au monde de `blocs.js` (MONDE) et aux fils (`fils.js` : les boucles sont des fils `q`) ;
  - les mots par l'IA : aujourd'hui, les répliques sortent des types, pas d'une IA.
  Pour ajouter une technique : sa source mot pour mot ; sa structure (quand, requiert, effets calculés, suite de blocs) ; ses trous typés ; son pont, s'il fait sortir une info ; ce qu'elle écrit dans le monde (événements, boucles) ; ses règles d'historique ; des cas dans `soustexte-cas.js` et des tests.

- **La revue** (`essais/creer/revue-techniques.html`) : le Sous-texte est en v1.1 (05/12). Les exemples sont joués en minivids. La vue « Tes questions » répond à ses questions : les 10 voies du sous-texte, le nom, l'approche précisée, la référence du monde avec son historique, la revue de ChatGPT. Il faut sa réponse sur le nom et la voie avant de refaire l'étape 1 (1a à 1d portent son « Non »). Ensuite, dans le même format : le retard, le regard, l'inattention, le prétexte, Esquive, le paiement. Une fois validées, elles remplacent les consignes du prompt de `blocs.js` (`toPrompt`) : le comment et les exemples, pas un effet.
- L'audit (`TECHNIQUES-AUDIT.md`) reste l'historique. Justin : « la direction n'est pas la bonne » ; il jugeait après coup au lieu de dire comment faire.
- Esquive et le paiement : construits avec des variantes C ; Justin choisit.
- Ce qui est dans son breakdown et pas dans le moteur : mal à l'aise dans son prétexte (`pretext`, J), les réactions de Q, le débit et le visage qui changent le sens, l'état intérieur qui change.
- L'éditeur Scratch v5 : fait sur le noyau (06/12, `blocs-v5.html`). Il reste ⚡ l'IA (pas de clé).
- Une deuxième intention construite (Chagrin ?) pour voir ce qui se partage dans `build`.
- Le monde n'est pas encore relié à `orch.js` (la vérité de l'intrigue) ni enregistré entre deux sessions de jeu : aujourd'hui, `MONDE` (le canon) est dans `blocs.js`, et les tests travaillent sur une copie.
- Les mots par l'IA (une clé) ; les visages générés (les captures montrent la pose de base).
- Le décor du quai dans le lecteur.

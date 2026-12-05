# Comment les techniques sont faites — l'audit (05/12)

> **Après lecture (Justin, 05/12)** : « tu sembles vraiment avoir de la misère à comprendre ce qui cloche. La structure / direction / manière de voir les choses dans ta réponse n'est pas la bonne. » Cet audit juge les techniques après coup ; ce qu'il faut, c'est **comment les faire** : à chaque étape, un comment clair (SI / SINON SI / SAUF SI…) et beaucoup d'exemples. C'est fait dans `essais/creer/revue-techniques.html` (Écrire › 🔬 Revue des techniques). Ce fichier reste comme historique (les erreurs corrigées, la provenance des décisions).

> Justin, 05/12 : « Oh please tell me this is not in : "dit comme on parle, pas une image écrite". I want every infos on how you did the techniques cause that is... just vague asf and that's exactly the reason why techniques may suck. Quick untoughtful conclusions. How clear and logical are u making the techniques. »

Il y était : c'était la règle 2 du prompt de `blocs.js` v5, pas encore poussée. Je l'ai retirée. Ce fichier montre tout ce que contiennent les techniques du moteur des blocs (`blocs.js`). Pour chaque élément, il dit :
- d'où il vient, avec ta phrase ;
- ce que le moteur vérifie ;
- ce que l'IA reçoit, mot pour mot ;
- ce qui est flou ou faux.

Statuts :
- **J** = tes mots ou ta décision ;
- **C-lu** = ma lecture de tes mots ;
- **C-inventé** = rien dans ton breakdown, je l'ai mis pour remplir une case.

## La réponse courte

1. **Le QUAND est logique et vérifiable ; le COMMENT est flou.** Le moteur sait précisément à quel moment une technique a lieu : qui fait quelle action, ce qui attend, dans quel ordre. Un lecteur de chaîne le vérifie, et 21 tests passent. Mais ce qui se dit ou se voit (les mots, le visage, le temps), l'IA le reçoit comme un **effet à produire** : « darker than the question », « evasive », « the audience must feel… ». Ce n'est pas un **moyen**. Face à un effet, l'IA prend la forme la plus probable de cet effet. C'est exactement ce que `FORGE-CAP.md` avait déjà trouvé (« l'IA donne le plus probable »). La phrase « D'une ville où on n'oublie pas les visages » en est le produit : on demande « sombre et visé », ça donne une image sombre.
2. **Les tests prouvent que le moteur fait ce que j'ai écrit, pas que ce que j'ai écrit est juste.** Exemple : le test « confiant → ironie » passe parce que j'ai décidé que confiant donne l'ironie. Or dans ton breakdown, c'est l'homme anxieux qui fait le sourire ironique.
3. **Les comptes.** En comptant une par une les décisions listées plus bas, on arrive à 48 :
   - 11 sont à toi (J) ;
   - 9 sont mes lectures de tes mots (C-lu) ;
   - 28 sont inventées (C-inventé).

   Les valeurs C sont marquées `by: 'C'` dans le code, mais le moteur s'en sert comme si elles étaient vraies.

## Trois erreurs : ce qui contredisait ton breakdown (corrigé aujourd'hui)

| Erreur | Ton texte | Ce que j'avais fait | Maintenant |
|---|---|---|---|
| La citation du Retard | « Dude has a moment of silence looking at J "uh..." … "I moved here about 25, 26 years ago" » | `from: « Uhh… 34 »` : une citation qui n'existe pas | Ta phrase, mot pour mot |
| La réponse du Retard | Il répond **vrai**, en retard, avec un nombre approximatif | `ton: 'évasif'` (« he answers without answering »). Je l'avais changé pour éviter un conflit de nom avec Esquive. J'ai changé la technique pour une raison de code. | `ton: 'vrai'` + `tard` ; le prompt décrit les 4 temps de ton texte |
| L'ironie | « But my wife loves it » : « Ironical smile », fait par **l'homme anxieux** | L'ironie n'est donnée qu'aux confiants et aux arrogants (C-inventé) | **Pas corrigé** : c'est à toi de dire. Question 3 plus bas |

## Technique par technique

### 👁 Le regard
- **Ta phrase (J)** : « He slowly sits looking at J whole time. What audience understands: He has agenda? He knows him? Dude is anxious? »
- **Ce que le moteur vérifie** : une étape de P, après le prétexte, porte « les yeux sur Q », ou c'est un Regarde vers la cible, et aucun autre signe n'est dans cette étape. Le constructeur le pose sur Rejoint (il s'assoit).
- **Ce que l'IA reçoit** : `his eyes on Justin; SLOWLY → the audience must feel: « pourquoi il le regarde comme ça ? » (never say it)`
- **Le visuel** : il s'assoit et le plan tient 1,8 s, puis son regard tient 2,8 s. Les chiffres sont à moi, ils n'ont pas été mesurés sur le film (C-inventé).
- **Flou ou faux** :
  1. Le moteur compte **n'importe quel** regard comme un signe. Or dans ton breakdown, J aussi « maintain eye contact = he's confident ». Le même regard se lit donc comme de l'assurance. Le regard de l'homme est un signe parce qu'il est **déplacé** : il est lent, il va sur la personne au lieu du jeu, et l'homme est mal à l'aise. Le moteur ne vérifie pas que le regard est déplacé.
  2. « the whole time », c'est continu ; le moteur en fait une seule étape.
  3. « lentement » seulement pour un anxieux : C-inventé.
  4. Entre proches, « il évite son regard » : C-inventé.

### ⏳ Le retard
- **Ta phrase (J)** : « Dude has a moment of silence looking at J "uh...". Then looks at board focusing on question "I move here about..." Takes a moment to recall. Perturbed (thinking about something else). "I moved here about 25, 26 years ago" »
- **Ce que le moteur vérifie** : P répond, avec « tard », à une question de Q.
- **Ce que l'IA reçoit** (corrigé aujourd'hui) : `LATE (from the film): a silence, his eyes on the other; « Euh… »; then he looks at the activity to think; then the true answer, approximate (« I moved here about 25, 26 years ago »)`
- **Le visuel** : un plan muet sur lui avant la bulle, visage doute, 2 s (C-inventé).
- **Flou ou faux** :
  1. **La question.** Dans le film, le retard arrive sur « So you live around here? », une question sur sa vie, avec un nombre à retrouver. Dans le moteur, aux dés, la question est « s'il joue souvent ». Or dans le film, « You play often? » donnait autre chose : « eh I used to... its been a while », avec « a bit uncomfortable, dont know how to act ». Il est mal à l'aise dans son propre prétexte. C'est ta variante J `pretext` dans `techniques.js`, et **le moteur ne l'a pas du tout**.
  2. « confiant → pas de euh » : **J** (05/12). L'étendre à calme et arrogant : C-lu.

### 🗡 Le sous-texte
- **Ta phrase (J)** : « He says no hesitation, and looking at J: "I grow tired of it sometimes". Why that dark? Its like the subtext is about J. He's tired of J. » / « "But my wife loves it" — Ironical smile, subtext again »
- **Ce que le moteur vérifie** : P répond « sur le sujet, mais c'est sur l'autre » à une question de Q ; P sait une vérité sur Q ; la cible est Q. Les formes : sombre, ironie, tiers (par un absent).
- **Ce que l'IA reçoit** : `ANSWERS: on the topic of the question, but it is about Justin — ONE line, on the topic, darker than the question, aimed at him — RIGHT AWAY: no hesitation at all; his eyes on Justin`, plus la règle 4 : `stays literally on the topic of the question (heard alone, it is just small talk with an edge), and it is aimed at the one who asked`.
- **Flou ou faux** :
  1. « darker », « aimed at him », « with an edge » sont des effets. Les **moyens** du film ne sont dans le prompt qu'à moitié :
     - (a) la question porte sur un sujet qu'ils partagent (« here ») ;
     - (b) la réponse est une **opinion ordinaire** sur ce sujet, avec les mots de la question (« it ») ;
     - (c) **un mot pointe vers deux choses** : « it » = ici = toi ;
     - (d) seule, la phrase est innocente ; sa charge vient seulement de ce que P sait.
  2. **La question du moteur est la mauvaise.** Le film demande une **opinion** (« How do you like it here? »). Le moteur demande un **fait** (« d'où il vient »). Une opinion peut porter un sentiment ; un fait ne le peut pas. Il faut alors mettre la charge dans une description. C'est probablement **la cause** de « D'une ville où on n'oublie pas les visages ».
  3. Les formes selon le contexte :
     - trahison → par l'absente : C-lu, d'après Stranger's Pawn ;
     - confiant → ironie : C-inventé, et contraire au film (voir les 3 erreurs) ;
     - vengeance → sombre : C-inventé.

### 🎲 L'inattention
- **Ta phrase (J)** : « Its dude time and he hasnt played yet (not focusing thing he's doing = technique?). Q: Is he really here for chess? »
- **Ce que le moteur vérifie** : P se tait au moment où il devrait faire son prétexte. Trois cas :
  - c'est son tour (dés) : **J** ;
  - la chope que Q lui a offerte reste pleine depuis au moins 2 actions : **J**, 05/12 ;
  - « c'est où ? » attend sa réponse (voiture) : C-inventé.
- **Ce que l'IA reçoit** : `IS SILENT: c'est son tour : il ne joue pas — his eyes on Justin → the audience must feel: « est-il vraiment là pour ça ? »`
- **Le visuel** : le gobelet ou la chope en gros plan pendant 1,8 s, puis un plan sur lui de 3,2 s (C-inventé).
- **Flou ou faux** :
  1. C'est la plus mécanique des techniques, donc la plus claire.
  2. Mais la forme « voiture » est douteuse. Ne pas répondre à « c'est où ? », ce n'est pas « ne pas faire son activité » : ça se lit comme une esquive ou comme quelque chose d'étrange.
  3. Le small talk entre l'offre et la chope pleine se réduit à une seule question, « une banalité (le temps, la soirée) » : C-inventé.

### 🗝 Il en sait trop — C-inventé
Rien dans ton breakdown. Il dit un fait sur l'autre que l'autre ne lui a jamais dit. Ce que reçoit l'IA : `something about Justin he should not know (son nom, une habitude)`. C'est vague.

### ↩ Esquive (ce que P fait quand Q remarque) — C-inventé
Il y a 4 variantes : revenir au prétexte, une demi-vérité, renvoyer la question, partir. Le choix par personnalité est inventé (anxieux → part, calme → demi, timide → prétexte, confiant ou arrogant → renvoi). Ce que reçoit l'IA :
- pour « à côté » : `off the point` (vague) ;
- pour la demi-vérité : un exemple, « Vous ressemblez à quelqu'un. ».

### 💡 Le paiement (quand ça sort)
- **Ta phrase (J)** : « we learn later that J is having relationship with Dude wife and that dude is there to confirm/confront J »
- **L'ordre « de côté »** : l'autre dit un fait sans savoir, P se tait, puis une ligne, puis la réplique revient. Ce sont mes mots dans `techniques.js › later`, `ok: false` : C-lu.
- **Les variantes** « il le dit » et « un geste » : C-inventé.

### L'intention Agenda (les règles qui assemblent tout)

| Règle | Statut |
|---|---|
| Agenda est une intention qui regroupe des techniques | **J** (validé le 05/12) |
| Le prétexte d'abord | C-lu (« May I? » vient en premier dans le film) |
| De 2 à 4 signes | C-inventé |
| Jamais deux signes de suite | C-inventé ; dans le film, s'asseoir lentement et le regard arrivent **ensemble** |
| Inattention en dernier | C-lu (c'est l'ordre du film, généralisé sans raison) |
| Un anxieux donne 4 signes | C-inventé |
| Subtil = le regard et l'inattention | C-inventé |
| Q remarque → les signes s'arrêtent | C-inventé |

### Les réglages selon le contexte

| Réglage | Statut |
|---|---|
| Confiant → pas de « euh » | **J** |
| La chope offerte que l'autre ne boit pas | **J** |
| Il habite en haut, donc regarder l'escalier n'est pas un signe | **J** (« Melissa loue une chambre en haut ») |
| Les autres personnalités (anxieux, timide, calme, arrogant) et leurs formes | C-inventé |
| Les 4 liens et ce qu'ils changent (prétexte, question neutre, regard) | C-inventé |
| Trahison → le sous-texte passe par l'absente | C-lu |
| Vengeance, butin | C-inventé |
| La voiture (se faire déposer, « c'est où ? ») | C-inventé |

### Dans ton breakdown, absent du moteur
- **Mal à l'aise dans son prétexte** : « A bit uncomfortable, dont know how to act, unfamiliar situation ».
- **Les réactions de J** : elles rendent les signes visibles, par contraste. « J interrupts focus, slightly curious look », « J unfocus the board and finally make eye contact ». Dans le moteur, Q ne fait que poser des questions.
- **Le débit et le visage changent le sens** : « this could be interpreted as arrogance if said in a slow way and without the disbelief face ». Le moteur n'a que « tard » et « tout de suite ».
- **L'état intérieur qui change** : « their state changes (offended, then calm down, then show hand) · Everything is said for a reason and is the output of the character inside world ». Le moteur n'a pas d'état intérieur pour P.

## Le cas « D'une ville où on n'oublie pas les visages »

Pourquoi c'est plat, en morceaux vérifiables. Ce sont quatre lectures, à toi de dire lesquelles comptent :

| Lecture (C) | La question à se poser sur la réplique | « D'une ville où on n'oublie pas les visages. » | « I grow tired of it sometimes. » / « But my wife loves it here. » | « Un petit bled. » / « Tout le monde s'y connaît. » |
|---|---|---|---|---|
| **A. Innocente seule** | Un inconnu qui entend seulement cette phrase entend-il du small talk ? | Non : une menace, ou un poème | Oui | Oui |
| **B. Le double sens est dans un mot, pas dans une image** | Un mot ordinaire pointe-t-il vers deux choses ? | Non : le sens est dans l'image | Oui : « it » = ici = toi ; « my wife » | Faible : « tout le monde se connaît » → « je sais qui tu es » |
| **C. Les mots du secret restent dehors** | La phrase évite-t-elle les mots du secret (visages, oublier, témoin, frère) ? | Non : visages, oublier | Oui | Oui |
| **D. Une vraie réponse à cette question** | Est-ce la forme qu'on donne vraiment (un lieu, un nombre, une opinion) ? | Non : une description avec « où » | Oui : une opinion | Oui : un lieu |

Le remplacement que je t'ai proposé (« Un petit bled. » / « Tout le monde s'y connaît. ») passe A, C et D. Il passe mal B, et il n'est pas sombre. Il est conversationnel, mais il ne fait plus le travail du sous-texte. La cause est en amont : la question demandait un fait, pas une opinion (voir Le sous-texte, point 2).

## Ce que je propose pour que chaque technique soit claire (une proposition, à toi de la changer)

Chaque technique aurait les mêmes cases, et aucune ne peut contenir un effet seul :
1. **Ta phrase** et le moment du film.
2. **Le moyen** : ce qui est dans la réplique ou le geste, vérifiable en le lisant, sous forme de questions oui/non comme A à D plus haut. On n'écrit pas « sombre » ; on écrit ce qui rend la phrase sombre.
3. **Plat → marche** : au moins 2 paires, dont une tirée d'un vrai film.
4. **Ce qu'il faut avant** : la question qui l'appelle, c'est-à-dire une opinion et pas un fait.
5. **Quand / quand pas.**
6. **Ce que l'IA reçoit**, mot pour mot. C'est le moyen et les paires, jamais « the audience must feel » seul.
7. **Le statut** : J, C-lu ou C-inventé. Une case C-inventé ne sert pas tant que tu ne l'as pas vue.

Le dernier point change le moteur : aujourd'hui, une valeur C sert quand même. Je peux faire en sorte qu'une valeur C-inventé ne serve que si on la demande explicitement.

## Les questions
1. **Le regard** : est-ce un signe seulement quand il est déplacé (sur la personne alors que le prétexte dit le jeu, lent, quand il est mal à l'aise) ? Ton J de Stranger's Pawn soutient le regard, et ça se lit comme de l'assurance.
2. **La question neutre** : doit-elle demander une opinion sur quelque chose qu'ils partagent (« How do you like it here? »), et pas un fait (« d'où il vient ») ?
3. **L'ironie** : dans le film, c'est l'anxieux qui sourit ironiquement. Qu'est-ce qui la donne : le secret (il sait, il tient l'autre), le moment, la personnalité ?
4. **Les mots** : parmi A, B, C et D, lesquelles deviennent le moyen ? Une autre ?
5. **La suite** : on reprend les cases C-inventé une par une, avec ta méthode du 26/11 (je te donne des exemples, tu dis oui / non / oui si x) ? Ou tu préfères qu'elles ne servent plus tant qu'elles ne sont pas vues ?

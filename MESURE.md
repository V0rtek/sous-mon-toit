# La mesure (mandat C, 12/12)

Le mandat : `CHANTIERS.md` § 5. Tout est C (ma lecture), sauf ce qui est cité (J).

**Sa question (J, 12/12) :** « I really dont test enough. I think its because I dont know what to verify or what metric to pursue. »

**La réponse :** ses 4 vérifications deviennent 4 chiffres. On suit le n° 1 d'abord : **les incohérences par épisode** (et par 10 min).

---

## 1. Où c'est

| Quoi | Où |
|---|---|
| La page | Écrire › 📏 The measure (`essais/creer/mesure/index.html`) |
| Le code (navigateur et node) | `essais/creer/mesure/mesure.js` : les types, les graines, les prompts, le juge, le comptage |
| Lancer sans la page | `MESURE_API_KEY=… node essais/creer/mesure/run.js [graines] [--model …] [--judge …]` |
| Les chiffres | `node essais/creer/mesure/count.js [mesure-marks.json]` |
| Les essais gardés | `essais/creer/mesure/runs/` (un `.json` par essai, et `index.json` que la page lit) |
| Les tests du code | `node essais/creer/mesure/tests.js` (21) |

Le vieux `essais/creer/mesure.js` (la grille de Forge) n'est pas touché.

---

## 2. La page, en 4 onglets

1. **① The types** : les 10 types d'incohérence. Chacun a sa définition, un exemple faux et le même rendu juste (dans le monde de « Thirty years »), qui le compte. Une vbox ✓ / ✗ par type, plus une pour la règle de comptage.
2. **② Make runs** : ta clé (la même que le pilote, gardée dans ce navigateur). On choisit le modèle qui écrit (Haiku 5.5 par défaut, comme le pilote) et le juge (Opus 5.5 par défaut). Les 5 graines sont cochées. ▶ écrit et juge.
3. **③ Read & mark** : un essai, épisode par épisode, temps par temps.
   - Tu cliques un temps qui ne tient pas → tu choisis le type.
   - **Le juge reste caché** jusqu'à « ✓ I read episode N », pour que tes marques ne suivent pas les siennes.
4. **④ Numbers** : par épisode, les trois compteurs (auto · juge · toi), par 10 min, la moyenne, et l'accord du juge avec toi.
   - 📋 Copy for the chat : tes verdicts et tes marques, à coller ici.

---

## 3. Les règles de la mesure (C, à valider : la vbox « How it counts »)

- **Elle compte, elle ne renvoie rien à l'IA** (CLAUDE.md 30/10 : pas de validateur). Le juge ne fait que compter.
- **Trois compteurs, jamais mélangés :**
  - *auto* : le code, seulement ce qui est sûr. Aujourd'hui : quelqu'un parle ou agit alors qu'il n'est pas dans la scène.
  - *juge* : une IA, pour pouvoir compter en masse.
  - *toi* : la vérité.

  Le chiffre du juge ne vaut que son accord avec toi : combien de tes marques il trouve, combien des siennes tu gardes.
- **Une incohérence = un moment** : comptée une fois, au premier temps où elle se voit.
- **Un mensonge que l'histoire sait être un mensonge n'en est pas une.**
- **Une fausse piste n'en est pas une** (12/12, avec A1) : une croyance fausse plantée chez le public, puis qui tombe sur une graine, c'est un retournement voulu. Côté moteur, la table des croyances le dit (planté exprès). Côté IA seule, le juge doit voir la graine ; sinon c'est « seedless ».
- **Chaque temps a un visage et une pause, typés** (12/12) : `face` ∈ les 9 visages du core, `pause` en ms. Les mêmes essais servent donc aussi la vérification n° 3 (le timing et les poses).
- **L'IA seule est une base honnête, pas sabotée :**
  - le même modèle et les mêmes consignes d'histoire que le pilote (`SYS1`) ;
  - le bible et tous les épisodes précédents en entier dans le prompt ;
  - on lui demande de rester cohérente.

  Une base sabotée donnerait un faux chiffre de pitch.
- **La durée** (pour le « par 10 min ») est une estimation C : une bulle = 0,8 s + 0,33 s par mot ; une action 1,6 s ; entrer / sortir 1,2 s. À remplacer par le vrai timing du lecteur (mandat D).

---

## 4. Le protocole

1. **La graine** : une idée.
   - Appel 1 = l'appel 1 du pilote : le bible (le conflit, les gens, le monde, les scènes de l'épisode 1).
   - Le côté moteur partira du même bible.
2. **IA seule** : 3 épisodes écrits en entier (chaque réplique, chaque action), un appel par épisode.
   - Format : scène → qui est là → temps (`say` / `do` / `enters` / `leaves`).
   - Chaque temps reçoit un identifiant `épisode.scène.temps` (« 2.3.5 »).
3. **On compte** :
   - auto, juge, puis toi sur ce que tu as lu ;
   - « dropped » (une boucle plantée, laissée) se juge à la fin des 3 épisodes et se compte sur l'épisode qui l'a plantée.
4. **Le moteur** : la même chose sur ce que B produit. En attendant, sur les scènes que le planner joue.
   - Là, la plupart des types se comptent par le code contre le registre (la colonne « in the engine » de chaque type).

**Les 5 graines** (`SEEDS`) : Thirty years (l'idée de l'exemple du pilote) · The keeper (un phare) · Air readings (une station minière) · The other father (un mariage) · The chess club.

---

## 5. Ce qui n'est pas fait (honnête)

- **Aucun essai n'a tourné.** Il faut une clé Claude, et elle ne peut pas être un secret réseau ici (les hôtes d'Anthropic sont exclus). Deux voies :
  - **(a)** la page, avec ta clé, dans ton navigateur ;
  - **(b)** une variable d'environnement `MESURE_API_KEY` dans les réglages de l'environnement (12/12 : sous le nom `ANTHROPIC_API_KEY`, elle n'arrive dans aucun processus de la session, même le premier ; `run.js` lit les deux). Tous ceux qui utilisent l'environnement et les commandes de ses sessions peuvent la lire. Un nouveau chat la voit.
- **Les prompts n'ont jamais été essayés sur un vrai modèle.** Le premier essai dira si le JSON sort bien.
- **Le chiffre de la slide (« 3 incohérences par acte » pour l'IA) reste une affirmation** tant que tu n'as pas lu et marqué des épisodes.
- **Le côté moteur** : rien à comparer encore. Il attend B (la saison) ou, au moins, le planner branché sur le pilote.
- **Les vérifications 2 à 4** ne sont pas commencées :
  - n° 2 : % de répliques gardées, % « on the nose » ;
  - n° 3 : avec D ;
  - n° 4 : 10 personnes ou plus, à l'aveugle.

---

## 6. La suite

1. Tes ✓ / ✗ sur les 10 types (① The types → 📋 Copy for the chat).
2. ▶ les 5 graines (② Make runs). Tu lis et marques au moins l'épisode 1 de 2 graines.
3. On regarde l'accord du juge avec toi.
   - S'il est bon (il trouve ≥ 70 % de tes marques et tu gardes ≥ 70 % des siennes : C), il compte le reste, et on passe à 50 épisodes.
   - S'il est mauvais, on corrige **son** prompt avec tes raisons (c'est une mesure, pas l'écriture : la règle du 30/10 ne s'y applique pas).
4. Ensuite le n° 2 : une vbox par réplique (garder · on the nose · bizarre).
5. **La revue en 2 colonnes** (sa demande du 12/12, dans l'autre chat : « script (inclu poses perso et infos actuelles ; colonne 1), le output vidéo (colonne 1) et une chart pour mes comments (colonne 2) ») :
   - colonne 1 : le script temps par temps, avec la pose et ce que chacun sait à ce moment, et la vidéo jouée ;
   - colonne 2 : la grille de ses marques et commentaires.

   C'est le format de l'onglet ③ pour les 4 vérifications. « Ce que chacun sait » demande la table des croyances (A1) côté moteur ; côté IA seule, rien ne le tient (c'est justement ce qu'on mesure). « La vidéo » demande de jouer un épisode texte dans le lecteur (D).

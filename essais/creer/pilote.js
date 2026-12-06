// ---- 🎬 Le pilote (06/12) : une idée → l'histoire → les 2 premières scènes en blocs (le noyau les joue) → la suite en diapos.
// Justin (06/12) : « Ok so I want prompt to story. Then to scenes (the 2 first scenes and the rest as slideshow) lets make it.
// Simple asf screen that shows me 1. Screen to put a prompt 2. If no claude key ask for one 3. It generates 4. Ask me for the
// necessary pose sheets ig (ref imgs + prompts) (I can put em or not, for missing poses ull just put a text over the character
// telling what he does). 5. I can check the 2 scenes view like Blocs de scène -> "L'éditeur" format OR just play it 6. Alternate »
//
// Deux appels à Claude (Haiku : sa règle pour sa clé, rien de plus gros ; si l'histoire sort mal, on règle le prompt) :
//   1. l'histoire : le conflit, les personnes (ce qu'elles veulent, cachent, pourquoi), le monde en données (lieux, activités et
//      leurs gestes, métiers et leur réputation, infos, événements), le découpage en scènes ;
//   2. les 2 premières scènes, en blocs du noyau (les mêmes que l'éditeur), avec les répliques courtes.
// Ensuite le noyau joue : ce qu'il refuse, il le dit (✗ et la raison, dans l'éditeur) ; ce n'est pas un validateur : rien n'est
// renvoyé à l'IA (CLAUDE.md, 30/10). Ce qui ne se lit pas dans une réponse est laissé de côté.
// Le même code tourne dans le navigateur (window.PILOTE) et dans node (les tests).
(function (root) {
  'use strict';
  const N = root.NOYAU || (typeof require !== 'undefined' ? require('../../noyau.js') : null);
  const ST = root.SOUSTEXTE || (typeof require !== 'undefined' ? require('../../soustexte.js') : null);
  const MODEL = 'claude-haiku-5-5', VERSION = '2026-10-21';
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const slug = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 24) || 'x';
  const str = (v, n) => (v == null ? '' : String(v).trim().slice(0, n || 400));
  const arr = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]);
  const FACES = ['neutre', 'froid', 'sourire', 'doute', 'soupçonneux', 'gêné', 'triste', 'peur', 'colère'];

  // ===================================================================== 1. LE CATALOGUE, en texte (pour le prompt)
  function catalogue() {
    const W = N.monde({ persos: [], infos: [] }), T = W.traits;
    const tr = (t, s) => (T[t] ? T[t][s > 0 ? 0 : 1] : t);
    const lieux = Object.entries(W.lieux).map(([k, L]) => `${k} : ${L.n} → ${L.activites.join(', ')}${L.sortir === false ? ' (on ne part pas)' : ''}${L.contact === false ? ' (on ne se touche pas)' : ''}`).join('\n');
    const acts = Object.entries(W.acts).map(([k, A]) => `${k} : ${A.n}${A.invite ? ' (on peut demander à en être)' : ''}\n${Object.entries(A.comportements || {}).map(([g, C]) => `   - ${g} « ${C.dit} » = ${C.trait ? tr(C.trait[0], C.trait[1]) + (C.net === 1 ? ' (ambigu)' : '') : 'aucun trait'}`).join('\n') || '   (aucun geste)'}`).join('\n');
    const roles = Object.entries(W.roles).map(([k, R]) => `${k} : ${Object.entries(R.rep || {}).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).map(([t, v]) => `${tr(t, v)} ${Math.abs(v) === 2 ? '★★' : '★'}`).join(', ')}`).join('\n');
    const traits = Object.entries(T).map(([k, [a, b]]) => `${k} (${a} / ${b})`).join(' · ');
    const mc = Object.entries(ST.MOTIFS).filter(([, m]) => m.cote === 'cacher').map(([k, m]) => `${k} (${m.n})`).join(', ');
    const mf = Object.entries(ST.MOTIFS).filter(([, m]) => m.cote === 'fuir').map(([k, m]) => `${k} (${m.n})`).join(', ');
    return `LIEUX (id : nom → ses activités)\n${lieux}\n\nACTIVITÉS et leurs GESTES (id « ce qu’on lui dit » = le trait que le geste montre)\n${acts}\n\nMÉTIERS (ce qu’on dit d’eux : ★★ = ce qu’on dit d’abord, ★ = on le dit aussi)\n${roles}\n\nTRAITS (id (ce qu’on voit / son contraire))\n${traits}\n\nMOTIFS pour cacher : ${mc}\nMOTIFS pour laisser fuir : ${mf}\n\nÉMOTIONS : ${Object.keys(N.EMOTIONS).join(', ')}`;
  }

  // ===================================================================== 2. LES PROMPTS
  const SYS1 = `Tu écris le pilote d’une série jouée dans un jeu : des scènes courtes, des personnages dessinés, des bulles. Tu réponds avec le JSON seul, sans texte autour.

Ce qui fait une bonne histoire ici :
- Un conflit philosophique : deux croyances qui s’opposent (« on doit la vérité à ceux qu’on aime » contre « certaines vérités ne servent qu’à blesser »), portées par des personnes, pas un thème abstrait.
- Chaque personne veut une chose concrète, et en cache une autre, pour une raison (honte, protéger quelqu’un, stratégie, peur).
- Le public en sait parfois plus qu’un personnage (l’ironie) : on lui montre une chose qu’un autre ignore.
- Du spécifique, jamais le plus probable : un métier précis, un geste précis, un lieu précis, un détail exact (« Le mardi, c’est sacré. »). Pas « il est mystérieux ».
- Le sous-texte : on ne dit pas ce qu’on pense. Quelqu’un laisse voir qu’il sait une chose qu’il ne devrait pas savoir ; quelqu’un ne répond pas à une question.

Le monde est fait de données qu’un moteur lit. Prends dans le catalogue ce qui convient ; sinon ajoute tes lieux, activités, métiers, traits, dans le même format.`;

  const FORMAT1 = `{
  "titre": "2 à 4 mots",
  "logline": "une phrase",
  "conflit": { "a": "la croyance de l’un", "b": "la croyance contraire", "qui_a": "id", "qui_b": "id" },
  "persos": [ { "id": "court, minuscules, sans accent", "n": "Prénom", "age": 34, "apparence": "pour dessiner : visage, cheveux, corps, vêtements, couleurs (une phrase)",
      "humeur": "une émotion", "veut": "ce qu’il veut, concret", "cache": "ce qu’il cache",
      "motifs": [ { "m": "un motif pour cacher", "sur": "id de l’info cachée", "parce": "la raison, précise" }, { "m": "un motif pour laisser fuir", "parce": "…" } ],
      "camp": "facultatif : a ou b, s’il y a deux groupes", "captif": false } ],
  "roles": { "id": { "un": "un gardien", "nu": "gardien", "lieu": "à la prison", "rep": { "id de trait": 2 } } },
  "traits": { "id": ["ce qu’on voit", "son contraire"] },
  "lieux": { "id": { "n": "Le nom du lieu", "activites": ["id"], "sortir": true, "contact": true, "decor": "pour dessiner le fond : le lieu, l’heure, la lumière (une phrase)" } },
  "activites": { "id": { "n": "un repas de famille", "installe": "{Q} sert les assiettes.", "joue": "{Q} mange.", "relance": "Mangez.", "invite": "Je peux m’asseoir ? (seulement si on peut demander à en être)", "accepte": "Asseyez-vous.",
      "gestes": { "id": { "dit": "Vous coupez tout en morceaux égaux", "tu": "Tu coupes tout en morceaux égaux", "voit": "{Q} coupe sa viande en carrés parfaits.", "trait": "id de trait", "signe": 1, "net": 2 } } } },
  "infos": [ { "id": "i_…", "sur": "id de la personne", "sorte": "identite | habitude | lien | passe | secret", "v": "Yanis était avocat", "que": "que Yanis était avocat",
      "role": "id du métier (si identite)", "detail": { "temps | lieu | personne": "le détail exact qu’on dirait (habitude, lien, passe)" },
      "connu": ["ids qui le savent déjà"], "montre": "ce que la caméra montrerait pour l’apprendre au public", "q": "la question que le public se pose (secret)", "issue": "la question d’après (secret)", "touche": "id de la personne que ça touche (secret)" } ],
  "evenements": [ { "id": "e_…", "qui": "id", "fait": "a lu l’article sur le procès", "quand": "il y a dix ans", "donne": ["ids d’infos qu’il apprend"], "revele": ["ids de secrets que ça trahit"], "trace": "ce qu’on pourrait voir plus tard qui le prouve", "temoins": [] } ],
  "scenes": [ { "id": "sc1", "n": "titre court", "lieu": "id", "qui": ["ids"], "resume": "2 phrases : ce qui se passe, ce qui change", "garde": "la question que le public garde en sortant" } ]
}`;

  function prompt1(idee) {
    return `L’IDÉE : ${str(idee, 1200) || '(aucune : choisis une histoire, pas la plus probable)'}

LE CATALOGUE (ce que le moteur connaît déjà)
${catalogue()}

CE QUE TU RENDS (ce format exactement ; tout en français)
${FORMAT1}

Les règles du moteur, pour que les 2 premières scènes puissent se jouer :
- 3 à 5 personnes. 6 à 8 scènes : un vrai pilote de 5 minutes. La scène 1 installe (les personnes dans une activité, et le public apprend une chose qu’un autre ignore) ; la scène 2 contient du sous-texte.
- « Il en sait trop » par le métier : Q fait un geste (dans une activité) ; P, qui sait le vrai métier de Q par un événement, le laisse voir. Ça ne tient que si le trait du geste est ce qu’on dit D’ABORD du métier (★★) et que le geste le montre clairement (net 2). Un lien faible est refusé (« Vous savez vous arrêter », pour un comptable : non).
- « Il en sait trop » par l’écho : Q dit une chose vague (un temps, un lieu, une personne) ; P donne le détail exact (le champ detail de l’info).
- Un secret ne sort pas par un détail : il faut un événement qui le trahit (le champ trace).
- Chaque info que quelqu’un « ne devrait pas savoir » a son événement (qui l’a appris, comment).
- Les traits d’un métier nouveau : 2 = ce qu’on dit d’abord, 1 = aussi, −2 = le contraire.`;
  }

  const SYS2 = `Tu écris les 2 premières scènes d’un pilote en BLOCS : des actions génériques qu’un moteur joue (qui est là, qui sait quoi, ce que le public apprend). Tu réponds avec le JSON seul, sans texte autour.

Chaque bloc a des conditions. S’il ne les remplit pas, le moteur le refuse et la scène perd ce moment : respecte l’ordre. Le moteur écrit certaines répliques lui-même (« laisse voir » : la réplique vient du lien entre le geste et le métier) ; les autres, tu les écris (t), courtes : 2 à 10 mots. Une réplique longue se coupe en 2 ou 3 blocs « dit ».
Le sous-texte : on ne dit pas ce qu’on pense. Un silence, un geste, une question sans réponse valent mieux qu’une explication.`;

  function blocsRef() {
    const W = N.monde({ persos: [], infos: [] });
    const lab = (B) => B.n.replace(/\{(\w+)\}/g, (m, s) => `{${s}}`);
    const L = Object.entries(N.BLOCS).map(([k, B]) => {
      const cs = B.pre.map(([c, ...a]) => N.condLabel(c, a.filter((z) => z !== '@').map((z) => `{${z}}`))).join(' ; ');
      return `- ${k} : ${lab(B)} — trous : ${Object.entries(B.slots).map(([s, t]) => `${s}${(B.opt || []).includes(s) ? '?' : ''} (${N.TYPES[t].n})`).join(', ')}${cs ? ` — il faut : ${cs}` : ''}`;
    }).join('\n');
    return `${L}

Les valeurs : ton = ${Object.keys(N.TONS).join(' | ')} · emotion = ${Object.keys(N.EMOTIONS).join(' | ')} · maniere (esquive) = ${Object.keys(N.MANIERES).join(' | ')} (auto = selon son motif) · voit : qui = "public" (la caméra seule) ou une personne ; fait = un id d’info (sa « montre ») ou d’événement (sa « trace »). geste = un id de geste de l’activité en cours (${Object.keys(W.acts).slice(0, 3).join(', ')}… et celles du monde).
Pour « dit » : écris la réplique dans t, et dans touche ce qu’elle effleure sans le dire (["temps"], ["lieu"], ["personne"], ou []) : c’est ce qui permet l’écho.

LES DEUX TECHNIQUES (des chaînes de blocs ; P, Q = des personnes, X = une info)
- Il en sait trop : [Q joue : un geste]  ou  [Q dit : une chose vague]  →  dans les 2 blocs suivants : [P laisse voir à Q qu’il sait X]  →  facultatif : [Q demande à P comment il sait X].
- Ne pas répondre : [Q demande à P, sur X]  ou  [Q demande à P comment il sait X]  →  facultatif : [P se tait]  →  [P esquive]  ou  [P part]  ou  la scène s’arrête là.
- Un autre répond à sa place : une question attend P → [P se tait] → [Z répond à la place de P] (Z doit savoir).`;
  }
  const FORMAT2 = `{
  "scenes": [ { "id": "sc1", "n": "le titre", "lieu": "id", "tu": false, "la": ["ids déjà là au début"], "humeurs": { "id": "émotion au début" },
      "objectifs": [ { "k": "montrer", "info": "id" }, { "k": "ouvrir", "boucle": "source | secret", "info": "id" }, { "k": "teaser", "info": "id" } ],
      "blocs": [ { "b": "commence", "s": { "qui": "id", "act": "id" } },
                 { "b": "dit", "s": { "qui": "id", "a": "id", "ton": "facultatif" }, "t": "la réplique", "touche": [], "j": { "sil": 0, "how": "comment, en 3 à 6 mots", "face": "neutre" } } ] } ]
}`;

  function prompt2(rec) {
    const b = rec.bible, w = rec.seed;
    const monde = { persos: w.persos.map((p) => ({ id: p.id, n: p.n, role: p.role, humeur: p.humeur, veut: p.veut, cache: p.cache, motifs: p.motifs, camp: p.camp, captif: p.captif })),
      infos: w.infos, evenements: w.events, lieux: w.lieux, activites: w.activites, roles: w.roles, traits: w.traits };
    const sc = b.scenes.slice(0, 2).map((s) => `${s.id} · ${s.n} (${s.lieu}) — ${s.resume}${s.garde ? ` Le public garde : ${s.garde}` : ''}`).join('\n');
    return `L’HISTOIRE : ${b.titre} — ${b.logline}
Le conflit : ${b.conflit.a} / ${b.conflit.b}

LE MONDE (ses données ; le catalogue du moteur s’y ajoute)
${JSON.stringify(monde)}

LES 2 SCÈNES À ÉCRIRE
${sc}

LES BLOCS
${blocsRef()}

CE QUE TU RENDS (ce format exactement)
${FORMAT2}

- 10 à 16 blocs par scène. Les personnes qui ne sont pas dans "la" entrent par « arrive ».
- j (facultatif) : le jeu d’une réplique. sil = le silence avant, en ms (0 à 2500) ; face = ${FACES.join(' | ')}.
- La scène 2 contient au moins une des deux techniques, avec les bonnes personnes : P sait X par un événement du monde.
- Les objectifs disent ce que la scène doit faire (le moteur vérifie à la fin).`;
  }

  // ===================================================================== 3. LIRE LES RÉPONSES (souple : ce qui ne tient pas est laissé)
  function lireJSON(t) {
    const s = String(t || ''), a = s.indexOf('{'), b = s.lastIndexOf('}');
    if (a < 0 || b < a) throw new Error('aucun JSON dans la réponse');
    const raw = s.slice(a, b + 1);
    try { return JSON.parse(raw); } catch (e) { /* on essaie plus souple */ }
    try { return JSON.parse(raw.replace(/,\s*([}\]])/g, '$1').replace(/[“”]/g, '"')); } catch (e) { throw new Error(`le JSON ne se lit pas (${e.message})`); }
  }
  const GRADS = ['#2b3a55,#0b0f18', '#4a2f2a,#120b0a', '#24433a,#0a1310', '#3d3352,#0e0b16', '#4b4426,#13110a', '#2f4650,#0a1114'];
  const hashS = (t) => [...String(t)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
  // la réponse 1 → la bible (ce qu'on raconte) + la graine du monde (ce que le noyau lit)
  function normaliser(j) {
    const W0 = N.monde({ persos: [], infos: [] });
    const traits = {}; for (const [k, v] of Object.entries(j.traits || {})) if (Array.isArray(v) && v.length >= 2) traits[slug(k)] = [str(v[0], 60), str(v[1], 60)];
    const okTrait = (t) => !!(W0.traits[t] || traits[t]);
    const roles = {}; for (const [k, R] of Object.entries(j.roles || {})) { if (!R) continue; const rep = {};
      for (const [t, v] of Object.entries(R.rep || {})) if (okTrait(slug(t)) && Math.abs(+v) >= 1) rep[slug(t)] = Math.max(-2, Math.min(2, Math.round(+v)));
      roles[slug(k)] = { by: 'IA', un: str(R.un, 60) || `un ${k}`, nu: str(R.nu, 40) || k, lieu: str(R.lieu, 60) || 'au travail', rep }; }
    const activites = {}; for (const [k, A] of Object.entries(j.activites || {})) { if (!A) continue; const vt = (v) => (v ? (typeof v === 'string' ? { vous: str(v, 80), tu: str(v, 80) } : { vous: str(v.vous, 80), tu: str(v.tu || v.vous, 80) }) : null);
      const comp = {}; for (const [g, C] of Object.entries(A.gestes || A.comportements || {})) { if (!C || !C.dit) continue; const t = slug(C.trait);
        comp[slug(g)] = { by: 'IA', dit: str(C.dit, 90).replace(/[.!]$/, ''), tu: str(C.tu || C.dit, 90).replace(/[.!]$/, ''), n: str(C.voit || C.n, 140) || `{Q} : ${str(C.dit, 60)}.`, trait: C.trait && okTrait(t) ? [t, +C.signe < 0 ? -1 : 1] : null, net: +C.net === 1 ? 1 : 2, ...(C.ambigu ? { ambigu: str(C.ambigu, 120) } : {}) }; }
      activites[slug(k)] = { by: 'IA', n: str(A.n, 60) || k, installe: str(A.installe, 120) || `{Q} commence.`, joue: str(A.joue, 80) || '{Q} continue.', relance: vt(A.relance) || { vous: 'Continuez.', tu: 'Continue.' }, ...(A.invite ? { invite: vt(A.invite), accepte: vt(A.accepte) || { vous: 'D’accord.', tu: 'D’accord.' } } : {}), ...(A.qHow ? { qHow: str(A.qHow, 60) } : {}), comportements: comp }; }
    const okAct = (a) => !!(W0.acts[a] || activites[a]);
    const lieux = {}; for (const [k, L] of Object.entries(j.lieux || {})) { if (!L) continue; const id = slug(k);
      lieux[id] = { by: 'IA', n: str(L.n, 60) || k, activites: arr(L.activites).map(slug).filter(okAct), sortir: L.sortir !== false, ...(L.contact === false ? { contact: false } : {}), decor: str(L.decor, 300), grad: `linear-gradient(${GRADS[hashS(id) % GRADS.length]})` }; }
    const okLieu = (l) => !!(W0.lieux[l] || lieux[l]);
    const persos = arr(j.persos).filter((p) => p && (p.id || p.n)).slice(0, 6).map((p) => ({ id: slug(p.id || p.n), n: str(p.n, 30) || p.id, age: p.age, apparence: str(p.apparence, 400),
      humeur: N.EMOTIONS[p.humeur] ? p.humeur : 'détendu', veut: str(p.veut, 200), cache: str(p.cache, 200), ...(p.camp ? { camp: str(p.camp, 12) } : {}), ...(p.captif ? { captif: true } : {}),
      motifs: arr(p.motifs).filter((m) => m && ST.MOTIFS[m.m]).map((m) => ({ m: m.m, ...(m.sur ? { sur: slug(m.sur) } : {}), parce: str(m.parce, 200), by: 'IA' })) }));
    const ids = new Set(persos.map((p) => p.id)), okP = (p) => ids.has(slug(p));
    const roleOk = (r) => !!(W0.roles[r] || roles[r]);
    const infos = arr(j.infos).filter((i) => i && i.id && okP(i.sur) && ST.SORTES[i.sorte]).map((i) => { const det = {};
      for (const [a, v] of Object.entries(i.detail || {})) if (['temps', 'lieu', 'personne'].includes(a) && v) det[a] = str(v, 120);
      return { id: slug(i.id), sur: slug(i.sur), sorte: i.sorte === 'identite' && !roleOk(slug(i.role)) ? 'passe' : i.sorte, v: str(i.v, 160), que: str(i.que, 160) || `que ${str(i.v, 150)}`,
        ...(i.sorte === 'identite' && roleOk(slug(i.role)) ? { role: slug(i.role) } : {}), ...(Object.keys(det).length ? { detail: det } : {}), connu: arr(i.connu).filter(okP).map(slug),
        ...(i.montre ? { montre: str(i.montre, 200) } : {}), ...(i.q ? { q: str(i.q, 140) } : {}), ...(i.issue ? { issue: str(i.issue, 140) } : {}), ...(i.touche && okP(i.touche) ? { touche: slug(i.touche) } : {}), by: 'IA' }; });
    const iids = new Set(infos.map((i) => i.id)), okI = (x) => iids.has(slug(x));
    const events = arr(j.evenements || j.events).filter((e) => e && e.id && okP(e.qui)).map((e) => ({ id: slug(e.id), qui: slug(e.qui), fait: str(e.fait, 160), quand: str(e.quand, 60),
      donne: arr(e.donne).filter(okI).map(slug), revele: arr(e.revele).filter(okI).map(slug), trace: str(e.trace, 200) || str(e.fait, 160), temoins: arr(e.temoins).filter(okP).map(slug), by: 'IA' }));
    persos.forEach((p) => { p.motifs = p.motifs.filter((m) => !m.sur || iids.has(m.sur)); });
    const scenes = arr(j.scenes).filter(Boolean).slice(0, 10).map((s, k) => ({ id: `sc${k + 1}`, n: str(s.n, 60) || `Scène ${k + 1}`, lieu: okLieu(slug(s.lieu)) ? slug(s.lieu) : Object.keys(lieux)[0] || 'parc',
      qui: arr(s.qui).filter(okP).map(slug), resume: str(s.resume, 400), garde: str(s.garde, 200) }));
    const c = j.conflit || {};
    const bible = { titre: str(j.titre, 60) || 'Le pilote', logline: str(j.logline, 300), conflit: { a: str(c.a, 200), b: str(c.b, 200), qui_a: okP(c.qui_a) ? slug(c.qui_a) : '', qui_b: okP(c.qui_b) ? slug(c.qui_b) : '' }, scenes };
    const seed = { persos, infos, events, lieux, activites, roles, traits, repliques: {} };
    return { bible, seed };
  }
  // la réponse 2 → les scènes en blocs (les répliques « dit » deviennent des phrases du monde, avec ce qu'elles touchent)
  function scenesDe(j, rec) {
    const seed = rec.seed, W = N.monde(seed), ids = new Set(seed.persos.map((p) => p.id));
    const pid = (v) => (v === 'public' ? 'public' : slug(v));
    let nr = Object.keys(seed.repliques || {}).length;
    const out = arr(j.scenes).filter(Boolean).slice(0, 2).map((s, k) => {
      const o = rec.bible.scenes[k] || {}, lieu = W.lieux[slug(s.lieu)] ? slug(s.lieu) : o.lieu || 'parc';
      const blocs = arr(s.blocs).filter((b) => b && N.BLOCS[b.b]).slice(0, 30).map((b) => {
        const B = N.BLOCS[b.b], x = {};
        for (const [k2, t] of Object.entries(B.slots)) { let v = (b.s || {})[k2]; if (v == null || v === '') continue;
          if (t === 'perso' || t === 'temoin') v = pid(v); else if (['info', 'evenement', 'fait', 'activite', 'geste'].includes(t)) v = slug(v); else v = String(v);
          x[k2] = v; }
        if (b.b === 'dit' && !x.replique) { nr += 1; const k3 = `r${nr}`; seed.repliques[k3] = { by: 'IA', t: str(b.t, 160) || '…', touche: arr(b.touche).filter((a) => ['temps', 'lieu', 'personne'].includes(a)) }; x.replique = k3; }
        const bl = { b: b.b, s: x };
        if (b.t && b.b !== 'dit') { bl.t = str(b.t, 160); bl.by = 'IA'; }
        const jj = b.j || {}, jo = {};
        if (+jj.sil > 0) jo.sil = Math.min(4000, Math.round(+jj.sil)); if (jj.how) jo.how = str(jj.how, 60); if (FACES.includes(jj.face)) jo.face = jj.face;
        if (Object.keys(jo).length) { bl.j = jo; bl.by = 'IA'; }
        return bl; });
      const hum = {}; for (const [p, e] of Object.entries(s.humeurs || {})) if (ids.has(slug(p)) && N.EMOTIONS[e]) hum[slug(p)] = e;
      return { id: `sc${k + 1}`, n: str(s.n, 60) || o.n || `Scène ${k + 1}`, lieu, tu: !!s.tu, la: arr(s.la).filter((p) => ids.has(slug(p))).map(slug), ...(Object.keys(hum).length ? { humeurs: hum } : {}),
        objectifs: arr(s.objectifs).filter((x) => x && N.OBJECTIFS[x.k] && x.info).map((x) => ({ k: x.k, info: slug(x.info), ...(x.boucle && ['source', 'secret', 'issue'].includes(x.boucle) ? { boucle: x.boucle } : {}) })), blocs };
    });
    return out;
  }
  // tout ensemble : ce que l'éditeur et le lecteur lisent
  function histoire(rec) { return { monde: rec.seed, scenes: rec.scenes || [] }; }

  // ===================================================================== 4. LES POSES et les décors (les prompts d'image)
  // Les poses de la minivid : '' = de base (il écoute), talk = il parle, et une par visage (MINIVID.POSE).
  const POSES = { '': 'neutral, standing, listening', talk: 'talking, mouth open, one hand slightly raised', cold: 'cold and closed: arms crossed, flat stare', smirk: 'a small one-sided smile, confident',
    think: 'doubtful: eyes narrowed, a hand near the chin', down: 'ashamed: eyes down, shoulders in', scared: 'afraid: a step back, eyes wide', angry: 'angry: jaw tight, leaning forward' };
  const POSE_FR = { '': 'de base (il écoute)', talk: 'il parle', cold: 'froid', smirk: 'un demi-sourire', think: 'il doute', down: 'gêné / triste', scared: 'il a peur', angry: 'en colère' };
  // ce que les 2 scènes demandent, par personne (les plus utilisées d'abord), pour une planche de 6
  function posesDe(rec, R) {
    const POSE = (root.MINIVID && root.MINIVID.POSE) || { froid: 'cold', sourire: 'smirk', doute: 'think', 'soupçonneux': 'think', 'gêné': 'down', triste: 'down', peur: 'scared', 'colère': 'angry' };
    const n = {}; for (const p of rec.seed.persos) n[p.id] = {};
    for (const sc of (R && R.scenes) || []) for (const s of sc.steps) if (s.ok) for (const j of s.jeu) { if (!n[j.w]) continue; const k = POSE[j.face] || (j.t ? 'talk' : ''); n[j.w][k] = (n[j.w][k] || 0) + 1; }
    const out = {}; for (const [p, c] of Object.entries(n)) {
      const used = Object.entries(c).filter(([k]) => k && k !== 'talk').sort((a, b) => b[1] - a[1]).map(([k]) => k);
      const L = ['', 'talk', ...used]; for (const k of ['think', 'cold', 'down', 'smirk', 'scared', 'angry']) if (L.length < 6 && !L.includes(k)) L.push(k);
      out[p] = { planche: L.slice(0, 6), utilisees: Object.keys(c) }; }
    return out;
  }
  function promptRef(p, rec) {
    return `A full-body character design of ${p.n}${p.age ? `, ${p.age} years old` : ''}, for a 2D story game. ${p.apparence || ''}
Style: clean modern illustration, soft cel shading, natural proportions, expressive face. Neutral pose, standing, arms relaxed, three-quarter view turned slightly to the right. Plain light grey background. One character only, nothing else, no text.
(The story: ${rec.bible.logline})`;
  }
  function promptPlanche(p, poses) {
    const cells = poses.map((k) => POSES[k] || k);
    return `Create a character pose sheet of THIS EXACT character, full body. Image 1 is the reference: it is the character AND the art style. Copy both exactly: face, hair, body, outfit, colors, line, shading. Nothing added, nothing removed.

WHO THEY ARE: ${p.n}. ${p.apparence || ''} ${p.veut ? `They want: ${p.veut}.` : ''}

Format: portrait image, 2:3. An invisible grid of 6 equal cells, 3 columns × 2 rows, exactly the same size. NO lines, NO borders, NO frames between them.

Background: one flat, pure chroma-key green (#00FF00) everywhere, the same green in every cell. No gradient, no shadow, no glow. The character wears nothing green.

In every cell: the same character, full body from head to feet, centered, same size, feet at the same height, with a clear margin of green on all sides. No text, no labels, no props.

Angle, the same in all 6 cells: three-quarter view, turned slightly toward the right, like image 1. Camera at chest height.

Row 1, left to right:
1. ${cells[0]}
2. ${cells[1]}
3. ${cells[2]}

Row 2, left to right:
4. ${cells[3]}
5. ${cells[4]}
6. ${cells[5]}

The face says what they feel; the mouth is open only where a cell says so. Keep it natural, like the reference.`;
  }
  function promptDecor(id, L, rec) {
    return `A background for a 2D story game: ${L.decor || L.n}. Wide 16:10, eye level, no people, no text. Room in the lower half for characters standing in front. Clean modern illustration, soft light, a mood that fits: ${rec.bible.logline}`;
  }

  // ===================================================================== 5. CLAUDE (dans le navigateur, avec sa clé ; en continu)
  async function ask(key, system, user, max, onText, signal) {
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal,
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': VERSION, 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: MODEL, max_tokens: max || 16000, stream: true, system, messages: [{ role: 'user', content: user }] }) });
    if (!r.ok) { const d = await r.json().catch(() => ({})); throw new Error(r.status === 401 ? 'clé refusée (401)' : (d.error && d.error.message) || `erreur ${r.status}`); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = '', usage = {};
    for (;;) { const { value, done } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true });
      let k; while ((k = buf.indexOf('\n\n')) >= 0) { const ev = buf.slice(0, k); buf = buf.slice(k + 2);
        const line = ev.split('\n').find((l) => l.startsWith('data:')); if (!line) continue; let d; try { d = JSON.parse(line.slice(5)); } catch (e) { continue; }
        if (d.type === 'content_block_delta' && d.delta && d.delta.type === 'text_delta') { text += d.delta.text; if (onText) onText(text); }
        else if (d.type === 'message_delta') { stop = (d.delta && d.delta.stop_reason) || stop; usage = { ...usage, ...(d.usage || {}) }; }
        else if (d.type === 'message_start' && d.message) usage = { ...usage, ...(d.message.usage || {}) };
        else if (d.type === 'error') throw new Error((d.error && d.error.message) || 'erreur pendant la réponse'); } }
    if (stop === 'refusal') throw new Error('Claude a refusé cette idée');
    if (stop === 'max_tokens') throw new Error('la réponse a été coupée (trop longue)');
    return { text, usage };
  }

  // ===================================================================== 6. LES IMAGES (IndexedDB, dans ce navigateur seulement)
  const IMG = (() => {
    let dbp = null; const db = () => dbp || (dbp = new Promise((ok, ko) => { const r = indexedDB.open('smt-pilote', 1); r.onupgradeneeded = () => r.result.createObjectStore('img'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); }));
    const tx = async (mode, f) => { const d = await db(); return new Promise((ok, ko) => { const t = d.transaction('img', mode), s = t.objectStore('img'), r = f(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }); };
    return { put: (k, v) => tx('readwrite', (s) => s.put(v, k)), del: (k) => tx('readwrite', (s) => s.delete(k)),
      all: async (pre) => { const d = await db(); return new Promise((ok, ko) => { const out = {}, t = d.transaction('img', 'readonly'), c = t.objectStore('img').openCursor();
        c.onsuccess = () => { const cur = c.result; if (!cur) return; if (String(cur.key).startsWith(pre)) out[String(cur.key).slice(pre.length)] = cur.value; cur.continue(); }; t.oncomplete = () => ok(out); t.onerror = () => ko(t.error); }); } };
  })();
  // une image → (fond vert enlevé, recadrée, réduite) en dataURL
  function chargeImg(file) { return new Promise((ok, ko) => { const u = URL.createObjectURL(file), im = new Image(); im.onload = () => { ok(im); URL.revokeObjectURL(u); }; im.onerror = () => ko(new Error('image illisible')); im.src = u; }); }
  function vert(d, i) { const r = d[i], g = d[i + 1], b = d[i + 2]; return g > 140 && g - Math.max(r, b) > 70; }   // le vert de la planche (#00FF00), pas un vêtement vert sombre
  function decoupe(im, sx, sy, sw, sh, maxH, cle) {
    const c = document.createElement('canvas'); c.width = sw; c.height = sh; const x = c.getContext('2d'); x.drawImage(im, sx, sy, sw, sh, 0, 0, sw, sh);
    const D = x.getImageData(0, 0, sw, sh), d = D.data; let x0 = sw, y0 = sh, x1 = -1, y1 = -1;
    const clef = cle == null ? vert(d, 0) && vert(d, (sw - 1) * 4) : cle;
    for (let y = 0; y < sh; y++) for (let k = 0; k < sw; k++) { const i = (y * sw + k) * 4;
      if (clef && vert(d, i)) { d[i + 3] = 0; continue; }
      if (clef) { const r = d[i], g = d[i + 1], b = d[i + 2]; if (g > r && g > b) d[i + 1] = Math.max(r, b); }   // le reflet vert sur les bords
      if (d[i + 3] > 20) { if (k < x0) x0 = k; if (k > x1) x1 = k; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    x.putImageData(D, 0, 0); if (x1 < 0) return null;
    const w = x1 - x0 + 1, h = y1 - y0 + 1, s = Math.min(1, (maxH || 720) / h), o = document.createElement('canvas'); o.width = Math.round(w * s); o.height = Math.round(h * s);
    o.getContext('2d').drawImage(c, x0, y0, w, h, 0, 0, o.width, o.height); return o.toDataURL('image/png');
  }
  async function couperPlanche(file) { const im = await chargeImg(file), w = Math.floor(im.naturalWidth / 3), h = Math.floor(im.naturalHeight / 2), out = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) out.push(decoupe(im, c * w, r * h, w, h, 720)); return out; }
  async function unePose(file) { const im = await chargeImg(file); return decoupe(im, 0, 0, im.naturalWidth, im.naturalHeight, 720); }
  async function unDecor(file) { const im = await chargeImg(file), s = Math.min(1, 1600 / im.naturalWidth), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', 0.86); }

  // les visages du jeu (chars/, window.SPRITES) : une pose de la minivid → la pose la plus proche du personnage
  const PROCHE = { '': ['listen', 'stand', 'idle'], talk: ['talk', 'explaining', 'drunk_talk'], cold: ['cold', 'holding', 'listen'], smirk: ['smirk', 'smile', 'flirty', 'drunk_smile'],
    think: ['thinking', 'think', 'worried'], down: ['down', 'sad', 'worried', 'awkward', 'drunk_sad'], scared: ['surprised', 'scared', 'worried', 'nervous'], angry: ['angry', 'cu_anger'] };
  function spritePose(S, nom, pose) { const P = (S && S[nom] && S[nom].poses) || {}; return (PROCHE[pose] || [pose]).find((k) => P[k]) || null; }

  const api = { MODEL, VERSION, SYS1, SYS2, FACES, POSES, POSE_FR, catalogue, prompt1, prompt2, blocsRef, lireJSON, normaliser, scenesDe, histoire, posesDe, promptRef, promptPlanche, promptDecor,
    ask, IMG, couperPlanche, unePose, unDecor, spritePose, slug };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PILOTE = api;
})(typeof window !== 'undefined' ? window : globalThis);

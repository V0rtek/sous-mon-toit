// ---- 📏 Tests of the measure's code (mandate C): node essais/creer/mesure/tests.js
// The run below is a TEST FIXTURE written by hand to check the counting: it is not a result and is never counted.
const M = require('./mesure.js'), PL = require('../pilote.js');
let ok = 0, ko = 0; const t = (name, c) => { if (c) ok++; else { ko++; console.log('✗', name); } };
const bible = { people: [{ id: 'marc' }, { id: 'yanis' }, { id: 'nadia' }] };
const ep1 = M.normEp({ title: 'T', scenes: [
  { place: 'kitchen', who: ['marc', 'yanis'], beats: [{ who: 'marc', say: 'Thirty years.' }, { who: 'nadia', say: 'He’s lying, Dad.' }, { who: 'nadia', enters: true }, { who: 'nadia', say: 'Hi.' }, { who: 'yanis', leaves: true }, { who: 'yanis', do: 'washes a pan' }, { who: 'waiter', say: 'Table four!' }, null, { foo: 1 }] },
  { place: 'room', who: ['nadia'], beats: [{ do: 'An empty room.' }] }] }, 1);
const run = { id: 'fixture', bible, eps: [ep1, M.normEp({ scenes: [{ place: 'room', who: ['marc'], beats: [{ who: 'marc', say: 'one two three four five' }] }] }, 2)] };
t('ids episode.scene.beat', ep1.scenes[0].beats[0].id === '1.1.1' && ep1.scenes[1].beats[0].id === '1.2.1');
t('junk beats dropped', ep1.scenes[0].beats.length === 7);
const A = M.auto(run);
t('absent: nadia before entering', A.some((f) => f.at === '1.1.2' && f.type === 'absent'));
t('absent: nadia after entering is fine', !A.some((f) => f.at === '1.1.4'));
t('absent: yanis after leaving', A.some((f) => f.at === '1.1.6'));
t('absent: an extra the bible doesn’t know is not counted', !A.some((f) => f.at === '1.1.7'));
t('auto finds exactly 2', A.length === 2);
t('plain drops our ids', !JSON.stringify(M.plain(ep1)).includes('"id"'));
t('a bubble of 5 words ≈ 2.45 s', Math.abs(M.secOf({ say: 'one two three four five' }) - 2.45) < 1e-9);
run.judge = { found: M.readJudge('```json\n{ "found": [ { "at": "1.1.2", "type": "absent", "against": "1.1.1", "why": "x" }, { "at": "1.1.1", "type": "fact", "why": "y" }, { "at": "9.9.9", "type": "fact" }, { "at": "2.1.1", "type": "nonsense" } ] }\n```', run) };
t('judge: unknown beats and types left out', run.judge.found.length === 2);
const his = { '1.1.2': 'absent', '1.1.6': 'absent', '2.1.1': 'early' };
const C1 = M.count(run, his, [1]);
t('count: his only on read episodes', C1[0].his === 2 && C1[1].his === null);
t('count: judge per episode', C1[0].judge === 2 && C1[1].judge === 0);
const G = M.agreement(run, his, [1]);
t('agreement: recall 1/2, precision 1/2', G.both === 1 && G.recall === 0.5 && G.precision === 0.5 && G.sameType === 1);
t('the prompts carry the types and the bible', M.promptJudge(run).includes('1.1.2 nadia: « He’s lying, Dad. »') && M.SYS_J.includes('seedless'));
t('episode prompt: the pilot’s guidance, not the engine’s catalog', M.SYS_EP.includes('philosophical conflict') && !M.SYS_EP.includes('The world is data'));
t('episode 2 sees episode 1', M.promptEp({}, [M.plain(ep1)], 2).includes('THE EPISODES SO FAR') && M.promptEp({}, [], 1).includes('pilot'));
t('5 seeds, 10 types, unique ids', M.SEEDS.length === 5 && M.TYPES.length === 10 && new Set(M.TYPES.map((x) => x.id)).size === 10);
t('the seeds’ first = the pilot example’s idea', M.SEEDS[0].idea === require('../pilote-exemple.js').idea);
const fe = M.normEp({ scenes: [{ who: ['marc'], beats: [{ who: 'marc', say: 'Hm.', face: 'angry', pause: 99999 }, { who: 'marc', say: 'Ok.', face: 'furious', pause: -3 }] }] }, 1).scenes[0].beats;
t('face: only the core’s faces; pause clamped', fe[0].face === 'angry' && fe[0].pause === 5000 && !fe[1].face && !fe[1].pause);
t('a pause counts in the duration', Math.abs(M.secOf({ say: 'Hm.', pause: 1000 }) - 2.13) < 1e-9);
t('the format asks for the faces', M.FORMAT_EP.includes('neutral | cold'));
console.log(`${ok} ✓${ko ? ` · ${ko} ✗` : ''}`); process.exit(ko ? 1 : 0);

// ---- 📏 The « AI alone » side, from the command line (mandate C). The same code as the page (mesure.js).
//   MESURE_API_KEY=… node  (or ANTHROPIC_API_KEY, but the cloud sessions drop that name: none of their processes get it)
//   node essais/creer/mesure/run.js [seed ids…] [--model claude-haiku-5-5] [--judge claude-opus-5-5] [--judge-only]
// Writes essais/creer/mesure/runs/<run id>.json and updates runs/index.json (the page reads them). Nothing is sent back to the AI:
// the judge only counts (CLAUDE.md 30/10). The key: an environment variable only (a Claude key can’t be a network secret).
const fs = require('fs'), path = require('path');
const M = require('./mesure.js'), PL = require('../pilote.js');
const DIR = path.join(__dirname, 'runs');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
const model = opt('--model', PL.MODEL), jmodel = opt('--judge', 'claude-opus-5-5'), judgeOnly = argv.includes('--judge-only');
const ids = argv.filter((a, i) => !a.startsWith('--') && !['--model', '--judge'].includes(argv[i - 1]));
const key = process.env.MESURE_API_KEY || process.env.ANTHROPIC_API_KEY;
if (!key) { console.error('No MESURE_API_KEY: add your Claude key as the environment variable MESURE_API_KEY (the environment’s settings), or run it in the page (📏 Measure) with your key.'); process.exit(1); }
const index = () => { const L = fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && f !== 'index.json').sort(); fs.writeFileSync(path.join(DIR, 'index.json'), JSON.stringify(L, null, 1)); };
const save = (run) => { fs.writeFileSync(path.join(DIR, `${run.id}.json`), JSON.stringify(run, null, 1)); index(); };
(async () => {
  if (judgeOnly) {
    for (const f of fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
      const run = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
      if ((ids.length && !ids.includes(run.seed)) || !run.eps.length) continue;
      console.log(`⚖️  ${run.id}: the judge (${jmodel})…`); run.judge = await M.judge(key, run, jmodel); save(run);
      console.log(`   ${run.judge.found.length} found`);
    }
    return;
  }
  const seeds = ids.length ? M.SEEDS.filter((s) => ids.includes(s.id)) : M.SEEDS;
  await Promise.all(seeds.map(async (seed) => {
    let run;
    try {
      run = await M.generate(key, seed, model, (st, t) => console.log(`${seed.id} · ${t}`));
      save(run);
      console.log(`${seed.id} · ⚖️ the judge (${jmodel})…`); run.judge = await M.judge(key, run, jmodel); save(run);
      console.log(`${seed.id} ✓ ${run.eps.length} episodes · ${run.judge.found.length} found by the judge · ${M.auto(run).length} auto`);
    } catch (e) { console.error(`${seed.id} ✗ ${e.message}`); }
  }));
})();

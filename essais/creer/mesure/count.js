// ---- 📏 The numbers, from the runs (mandate C): node essais/creer/mesure/count.js [marks.json]
// marks.json = what the page exports (📥 his marks: { runId: { marks: { beat: type }, seen: [episodes] } }). Without it, only
// auto and judge. His column is empty until he has read an episode: the judge alone is not « the » number.
const fs = require('fs'), path = require('path'), M = require('./mesure.js');
const DIR = path.join(__dirname, 'runs');
const marks = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : {};
const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith('.json') && f !== 'index.json').sort() : [];
if (!files.length) { console.log('No run yet (essais/creer/mesure/runs/ is empty).'); process.exit(0); }
const f1 = (x) => (x == null ? '—' : x.toFixed(1)), all = { auto: [], judge: [], his: [] };
for (const f of files) {
  const run = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')), h = marks[run.id] || {}, C = M.count(run, h.marks, h.seen);
  console.log(`\n${run.id} (${run.model}; judge: ${run.judge ? run.judge.model : 'not run'})`);
  for (const e of C) {
    console.log(`  ep ${e.n}: ${e.beats} beats ≈ ${e.min.toFixed(1)} min · auto ${e.auto} · judge ${e.judge} · his ${e.his == null ? '—' : e.his}  (per 10 min: ${f1(e.per10.auto)} · ${f1(e.per10.judge)} · ${f1(e.per10.his)})`);
    all.auto.push(e.auto); all.judge.push(e.judge); if (e.his != null) all.his.push(e.his);
  }
  const a = M.agreement(run, h.marks, h.seen);
  if (a.his || a.judge) console.log(`  judge vs him: found ${a.both}/${a.his} of his · kept ${a.both}/${a.judge} of the judge’s · same type ${a.sameType}`);
}
const mean = (L) => (L.length ? (L.reduce((s, x) => s + x, 0) / L.length).toFixed(2) : '—');
console.log(`\nPer episode, mean: auto ${mean(all.auto)} · judge ${mean(all.judge)} · his ${mean(all.his)} (${all.his.length} episodes read by him)`);

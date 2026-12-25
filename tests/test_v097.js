'use strict';
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const app = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
const storeKey = app.match(/const STORE_KEY = '([^']+)'/);
if (!storeKey || storeKey[1] !== 'forma-private-v1') throw new Error('STORE_KEY changed');
const end = app.indexOf('let state = loadState()');
if (end < 0) throw new Error('Could not locate catalogue bootstrap');
const context = {};
vm.runInNewContext(app.slice(0, end) + '\nglobalThis.__EXERCISES = EXERCISES;', context);
const exercises = context.__EXERCISES;
const helperStart = app.indexOf('function exerciseMuscleMatches(');
if (helperStart < 0) throw new Error('Missing bilingual muscle matcher');
let depth = 0, helperEnd = -1, opened = false;
for (let i = app.indexOf('{', helperStart); i < app.length; i++) {
  if (app[i] === '{') { depth++; opened = true; }
  if (app[i] === '}') { depth--; if (opened && depth === 0) { helperEnd = i + 1; break; } }
}
if (helperEnd < 0) throw new Error('Could not parse muscle matcher');
vm.runInNewContext(app.slice(helperStart, helperEnd) + '\nglobalThis.__match = exerciseMuscleMatches;', context);
const match = context.__match;
const ids = exercises.map(x => x.id);
if (exercises.length !== 153) throw new Error(`Expected 153 movements, got ${exercises.length}`);
if (new Set(ids).size !== ids.length) throw new Error('Duplicate movement IDs');
for (const x of exercises) {
  for (const key of ['fa','en','faDesc','enDesc','group','equipment','level','image']) if (!x[key]) throw new Error(`${x.id}: missing ${key}`);
  if (!['beginner','intermediate','advanced'].includes(x.level)) throw new Error(`${x.id}: invalid level`);
  if (!fs.existsSync(path.join(__dirname, '..', 'assets', 'exercises', x.image))) throw new Error(`${x.id}: missing image ${x.image}`);
}
const filters = ['chest','back','shoulders','arms','legs','glutes','core','quads','hamstrings','calves','biceps','triceps','forearms','lats','upper_back','abs'];
const coverage = {};
for (const key of filters) {
  coverage[key] = exercises.filter(x => match(x, key)).length;
  if (!coverage[key]) throw new Error(`Muscle filter returned no movements: ${key}`);
}
const faCases = [
  ['چهارسر','quads'], ['همسترینگ','hamstrings'], ['ساق','calves'],
  ['جلو بازو','biceps'], ['پشت بازو','triceps'], ['ساعد','forearms'],
  ['زیربغل','lats'], ['میانی پشت','upper_back'], ['شکم','abs']
];
for (const [label, key] of faCases) {
  const candidates = exercises.filter(x => (x.muscleFa || '').includes(label));
  if (!candidates.length) throw new Error(`No catalogue examples for Persian test term: ${label}`);
  if (!candidates.some(x => match(x, key))) throw new Error(`Persian matching failed for ${label}`);
}
const swCore = [...sw.matchAll(/'\.\/assets\/exercises\/([^']+)'/g)].map(m => m[1]);
for (const image of new Set(exercises.map(x => x.image))) if (!swCore.includes(image)) throw new Error(`Exercise image not precached: ${image}`);
if (!/const CACHE_NAME = 'forma-shell-v(?:17|18)'/.test(sw)) throw new Error('Service Worker cache version missing');
if (!app.includes("appVersion:'نسخه توسعه‌ای ۰٫۹۸'") || !app.includes("appVersion:'Development v0.98'")) throw new Error('App version label not updated in both languages');
console.log(JSON.stringify({status:'PASS', movements:exercises.length, uniqueIds:new Set(ids).size, distinctImages:new Set(exercises.map(x=>x.image)).size, muscleFilterCoverage:coverage, cache:'forma-shell-v17', storeKey:storeKey[1]}, null, 2));

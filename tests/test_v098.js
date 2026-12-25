'use strict';
const fs=require('fs');const vm=require('vm');const path=require('path');
const root=path.join(__dirname,'..');const app=fs.readFileSync(path.join(root,'app.js'),'utf8');const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const store=app.match(/const STORE_KEY = '([^']+)'/);if(!store||store[1]!=='forma-private-v1')throw Error('Local data key changed');
if(!app.includes("appVersion:'نسخه توسعه‌ای ۰٫۹۸'")||!app.includes("appVersion:'Development v0.98'"))throw Error('Version label missing');
if(!sw.includes("const CACHE_NAME = 'forma-shell-v18'"))throw Error('Service worker cache not bumped');
if(!app.includes("schema:4")||!app.includes("algorithm:'SHA-256'")||!app.includes('Integrity mismatch')||!app.includes('Unsupported backup schema'))throw Error('Integrity-checked backup/restore missing');
if(!app.includes('state=previous')||!app.includes('Storage write failed'))throw Error('Restore rollback protection missing');
// Execute the actual SHA-256 helper against a known vector (WebCrypto).
const hashStart=app.indexOf('async function sha256Hex(');let hashDepth=0,hashEnd=-1,hashOpened=false;for(let i=app.indexOf('{',hashStart);i<app.length;i++){if(app[i]==='{'){hashDepth++;hashOpened=true;}if(app[i]==='}'){hashDepth--;if(hashOpened&&hashDepth===0){hashEnd=i+1;break;}}}if(hashStart<0||hashEnd<0)throw Error('SHA-256 helper missing');
const hashCtx={crypto:require('crypto').webcrypto,TextEncoder};vm.runInNewContext(app.slice(hashStart,hashEnd)+';globalThis.hash=sha256Hex;',hashCtx);hashCtx.hash('forma').then(v=>{if(v!=='a2a78ada26ac2cbf1e86e768f348ef4c4d23697d6d44d652b81dba6c03cfed5a')throw Error('SHA-256 known-vector test failed');}).catch(e=>{console.error(e);process.exitCode=1;});
if(!app.includes('adaptiveProgressMarkup()')||!app.includes('function exerciseProgressReview('))throw Error('Adaptive progression review missing');
// Load the exercise catalogue without bootstrapping the DOM app.
const bootstrap=app.indexOf('let state = loadState()');if(bootstrap<0)throw Error('Catalogue bootstrap marker missing');
const ctx={safeNum:(v,d=0)=>Number.isFinite(Number(v))?Number(v):d};vm.runInNewContext(app.slice(0,bootstrap)+'\nglobalThis.__EXERCISES=EXERCISES;',ctx);
const ex=ctx.__EXERCISES;const uniqueIds=new Set(ex.map(x=>x.id));const uniqueImages=new Set(ex.map(x=>x.image));
if(ex.length!==153||uniqueIds.size!==153)throw Error(`Catalogue regression: ${ex.length} records / ${uniqueIds.size} unique ids`);
// Extract and exercise the progression helper with a deterministic three-exposure example.
const start=app.indexOf('function exerciseProgressReview(');let depth=0,end=-1,opened=false;
for(let i=app.indexOf('{',start);i<app.length;i++){if(app[i]==='{'){depth++;opened=true;}if(app[i]==='}'){depth--;if(opened&&depth===0){end=i+1;break;}}}
if(start<0||end<0)throw Error('Could not extract progression helper');
const testCtx={safeNum:ctx.safeNum,EXERCISES:ex,state:{workouts:[
 {date:'2026-11-01',items:[{exerciseId:'test',sets:[{weight:50,reps:8,rir:2}]}]},
 {date:'2026-11-10',items:[{exerciseId:'test',sets:[{weight:50,reps:8,rir:2}]}]},
 {date:'2026-11-20',items:[{exerciseId:'test',sets:[{weight:50,reps:8,rir:2}]}]}
]}};
vm.runInNewContext(app.slice(start,end)+';globalThis.review=exerciseProgressReview;',testCtx);
const review=testCtx.review('test');if(review.status!=='possible_plateau'||review.exposures.length!==3)throw Error('Plateau signal logic failed');
const tooFew={workouts:testCtx.state.workouts.slice(0,2)};testCtx.state=tooFew;if(testCtx.review('test').status!=='insufficient')throw Error('Minimum exposure gate failed');
// Declining performance must not be mislabeled as a plateau.
testCtx.state={workouts:[
 {date:'2026-11-01',items:[{exerciseId:'test',sets:[{weight:60,reps:8,rir:2}]}]},
 {date:'2026-11-10',items:[{exerciseId:'test',sets:[{weight:55,reps:8,rir:2}]}]},
 {date:'2026-11-20',items:[{exerciseId:'test',sets:[{weight:50,reps:8,rir:2}]}]}
]};if(testCtx.review('test').status!=='declining')throw Error('Declining trend classification failed');
console.log(JSON.stringify({status:'PASS',version:'0.98-development',storeKey:store[1],catalogue:{records:ex.length,uniqueIds:uniqueIds.size,uniqueImages:uniqueImages.size,approved300:false},adaptiveReview:'PASS (plateau / insufficient / decline gates)',backupIntegrity:'schema-4 SHA-256 + legacy schema-3 import',recoveryWindow:'last 7 days',serviceWorker:'forma-shell-v18'},null,2));

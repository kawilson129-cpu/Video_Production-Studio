import fs from 'node:fs';import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const registry=JSON.parse(fs.readFileSync(path.join(root,'reference-library/catalog.json')));
const terms=process.argv.slice(2).join(' ').toLowerCase().split(/\s+/).filter(Boolean);
const scored=registry.map(r=>({...r,score:terms.reduce((v,t)=>v+(JSON.stringify(r).toLowerCase().includes(t)?1:0),0)})).filter(r=>!terms.length||r.score>0).sort((a,b)=>b.score-a.score);
for(const r of scored.slice(0,terms.length?20:45))console.log(JSON.stringify(r));
console.log(`${scored.length} matches / ${registry.length} indexed entries. Read selected files only.`);

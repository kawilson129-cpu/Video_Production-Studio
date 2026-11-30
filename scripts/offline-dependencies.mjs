// Restricted-network bootstrap: plan curl downloads, verify tarballs, seed npm's cache.
// npm itself still resolves and installs packages with lifecycle scripts disabled.
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
import crypto from 'node:crypto';
const npmBin=fs.realpathSync(execFileSync('which',['npm'],{encoding:'utf8'}).trim());
const require=createRequire(npmBin);
const semver=require('semver'),cacache=require('cacache');
const base=path.resolve('.cache/bootstrap');fs.mkdirSync(base,{recursive:true});
const key=n=>encodeURIComponent(n);
const pkg=JSON.parse(fs.readFileSync('package.json'));
const queue=Object.entries({...pkg.dependencies,...pkg.devDependencies});
const missing=new Map(),selected=new Map(),seen=new Set();
const supports=(list,value)=>!list||(!list.includes('!'+value)&&(list.includes(value)||list.includes('any')||list.every(v=>v.startsWith('!'))));
for(let i=0;i<queue.length;i++){
 let [name,range]=queue[i];
 if(range.startsWith('npm:')){const a=range.slice(4),idx=a.lastIndexOf('@');name=idx>0?a.slice(0,idx):a;range=idx>0?a.slice(idx+1):'latest';}
 const pair=name+'@'+range;if(seen.has(pair))continue;seen.add(pair);
 const file=path.join(base,key(name)+'.json');
 if(!fs.existsSync(file)){missing.set(name,file);continue;}
 const meta=JSON.parse(fs.readFileSync(file));if(!meta.versions)throw Error('Bad metadata '+name);
 const version=meta['dist-tags']?.[range]||semver.maxSatisfying(Object.keys(meta.versions),range);
 if(!version)throw Error('No compatible version '+pair);
 const m=meta.versions[version];if(!supports(m.os,process.platform)||!supports(m.cpu,process.arch))continue;
 if(selected.has(name+'@'+version))continue;selected.set(name+'@'+version,m);
 for(const [n,r] of Object.entries({...m.dependencies,...m.optionalDependencies}))queue.push([n,r]);
 for(const [n,r] of Object.entries(m.peerDependencies||{}))if(!m.peerDependenciesMeta?.[n]?.optional)queue.push([n,r]);
}
const config=[];
for(const [n,file]of missing)config.push(`url = "https://registry.npmjs.org/${n.replace('/','%2f')}"\noutput = "${file}"\nheader = "Accept: application/vnd.npm.install-v1+json"`);
if(!missing.size){for(const [id,m]of selected){const file=path.join(base,key(id)+'.tgz');if(!fs.existsSync(file))config.push(`url = "${m.dist.tarball}"\noutput = "${file}"`);}}
fs.writeFileSync(path.join(base,'downloads.curl'),config.join('\nnext\n'));
fs.writeFileSync(path.join(base,'selected.json'),JSON.stringify([...selected.values()]));
console.log(JSON.stringify({selected:selected.size,metadataNeeded:missing.size,downloads:config.length,command:config.length?'curl --silent --show-error --fail --location --parallel --parallel-max 12 --retry 2 --config .cache/bootstrap/downloads.curl':'node scripts/offline-dependencies.mjs seed'}));
if(process.argv[2]==='seed'){
 if(config.length)throw Error('Downloads remain');
 const cache=path.resolve('.cache/npm/_cacache');
 for(const f of fs.readdirSync(base).filter(x=>x.endsWith('.json')&&x!=='selected.json')){
  const n=decodeURIComponent(f.slice(0,-5)),url='https://registry.npmjs.org/'+n.replace('/','%2f');
  await cacache.put(cache,'make-fetch-happen:request-cache:'+url,fs.readFileSync(path.join(base,f)),{metadata:{time:Date.now(),url,reqHeaders:{accept:'application/json'},resHeaders:{'content-type':'application/json','cache-control':'public, max-age=31536000'},options:{compress:true}}});
 }
 for(const [id,m] of selected){
  const bytes=fs.readFileSync(path.join(base,key(id)+'.tgz'));
  const integrity=m.dist.integrity||'sha1-'+Buffer.from(m.dist.shasum,'hex').toString('base64');
  const [alg,digest]=integrity.split('-');if(crypto.createHash(alg).update(bytes).digest('base64')!==digest)throw Error('Integrity mismatch '+id);
  await cacache.put(cache,'make-fetch-happen:request-cache:'+m.dist.tarball,bytes,{integrity,metadata:{time:Date.now(),url:m.dist.tarball,reqHeaders:{},resHeaders:{'content-type':'application/octet-stream'},options:{compress:true}}});
 }
 console.log('Verified and cached '+selected.size+' packages; use npm install --offline --ignore-scripts --cache .cache/npm');
}

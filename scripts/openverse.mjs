// Hosted Openverse audio adapter. No Openverse server stack or account required.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');process.chdir(root);const args=process.argv.slice(2),command=args.shift()||'help';
const option=(n,d)=>{const i=args.indexOf('--'+n);return i<0?d:args[i+1]};const slug=option('session',null);
if(!slug||!/^[a-z0-9][a-z0-9-]*$/.test(slug))throw Error('Pass --session <existing-session-slug>');
const session=path.join(root,'sessions',slug);if(!fs.existsSync(path.join(session,'source.json')))throw Error('Create the session first');
const dir=path.join(session,'audio/openverse');fs.mkdirSync(dir,{recursive:true});
const safe=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||'audio';
function transport(url,out,headers){
 if(args.includes('--plan')){const config=out+'.curl';fs.writeFileSync(config,`location\nfail\nurl = "${url.replaceAll('"','%22')}"\noutput = "${out}"\ndump-header = "${headers}"\n`);console.log(`curl --silent --show-error --config '${path.relative(root,config)}'`);return false;}
 const r=spawnSync('curl',['--silent','--show-error','--fail','--location','--retry','1','--dump-header',headers,'--output',out,url],{encoding:'utf8'});if(r.status)throw Error((r.stderr||'Request failed')+'; on a restricted agent host use --plan and run its curl command via the permitted download tool.');return true;
}
if(command==='search'){
 const query=args[0];if(!query||query.startsWith('--'))throw Error('Usage: node scripts/openverse.mjs search "whoosh" --session <slug> [--license cc0]');
 const license=option('license','cc0');if(!/^(cc0|by|by-sa|all)$/.test(license))throw Error('Choose cc0, by, by-sa or all; review licensing before use');
 const url=new URL('https://api.openverse.org/v1/audio/');url.searchParams.set('q',query);url.searchParams.set('page_size',String(Math.min(20,Math.max(1,Number(option('limit','8'))))));if(license!=='all')url.searchParams.set('license',license);
 const id=safe(query)+'-'+crypto.createHash('sha256').update(url.href).digest('hex').slice(0,8),raw=path.join(dir,id+'-raw.json'),headers=path.join(dir,id+'-headers.txt');
 const from=option('from-file',null);if(from)fs.copyFileSync(path.resolve(from),raw);else if(!transport(url.href,raw,headers))process.exit(0);
 const response=JSON.parse(fs.readFileSync(raw));if(!Array.isArray(response.results))throw Error('Unexpected Openverse response');
 const results=response.results.map(r=>({id:r.id,title:r.title,creator:r.creator,creator_url:r.creator_url,license:r.license,license_version:r.license_version,license_url:r.license_url,publisher_url:r.foreign_landing_url,media_url:r.url,duration_ms:r.duration,filetype:r.filetype,source:r.source,attribution:r.attribution,license_review:'pending original-publisher check'}));
 const out=path.join(dir,'search-'+id+'.json');fs.writeFileSync(out,JSON.stringify({query,endpoint:url.href,retrieved:new Date().toISOString(),count:response.result_count,raw:path.relative(session,raw),rateLimitHeaders:fs.existsSync(headers)?path.relative(session,headers):null,results},null,2));
 for(const r of results)console.log(JSON.stringify({id:r.id,title:r.title,creator:r.creator,license:r.license,seconds:r.duration_ms/1000,publisher:r.publisher_url}));console.log('Saved',path.relative(root,out));
}else if(command==='download'){
 const id=args[0];if(!id||!/^[a-f0-9-]{36}$/i.test(id))throw Error('Pass an Openverse result UUID');
 let record;for(const f of fs.readdirSync(dir).filter(f=>f.startsWith('search-')&&f.endsWith('.json'))){const d=JSON.parse(fs.readFileSync(path.join(dir,f)));const r=d.results.find(r=>r.id===id);if(r){record=r;break;}}
 if(!record)throw Error('ID is not in this session’s search results');const u=new URL(record.media_url);if(u.protocol!=='https:'||u.username||u.password)throw Error('Expected credential-free HTTPS media URL');
 const ext=/^(mp3|wav|flac|ogg|m4a|aiff|webm)$/.test(record.filetype)?record.filetype:'audio';const out=path.join(dir,safe(record.title)+'-'+id.slice(0,8)+'.'+ext),headers=out+'-headers.txt';
 if(!args.includes('--finalize')&&!transport(u.href,out,headers))process.exit(0);if(!fs.existsSync(out))throw Error('Download missing');
 const binary=path.join(root,`node_modules/@remotion/compositor-${process.platform}-${process.arch}`);const probe=spawnSync(path.join(binary,process.platform==='win32'?'ffprobe.exe':'ffprobe'),['-v','error','-show_entries','stream=codec_type,codec_name,sample_rate,channels','-show_entries','format=duration','-of','json',out],{env:{...process.env,DYLD_LIBRARY_PATH:binary},encoding:'utf8'});if(probe.status)throw Error('Downloaded file did not decode as media; inspect headers before use');const media=JSON.parse(probe.stdout);if(!media.streams.some(s=>s.codec_type==='audio'))throw Error('No audio stream');
 const entry={...record,file:path.relative(session,out),sha256:crypto.createHash('sha256').update(fs.readFileSync(out)).digest('hex'),media,modifications:'none at import',license_review:option('review-note',null)||'pending original-publisher check'};
 const manifest=path.join(dir,'assets.json'),all=fs.existsSync(manifest)?JSON.parse(fs.readFileSync(manifest)):[];fs.writeFileSync(manifest,JSON.stringify([...all.filter(r=>r.id!==id),entry],null,2));
 const items=JSON.parse(fs.readFileSync(manifest));fs.writeFileSync(path.join(dir,'ATTRIBUTION.md'),'# Openverse audio attribution\n\n'+items.map(r=>`${r.title} — ${r.creator||'creator unspecified'}. Source: ${r.publisher_url}. License: ${r.license.toUpperCase()} ${r.license_version} (${r.license_url}). Modifications: ${r.modifications}. Review: ${r.license_review}.`).join('\n\n')+'\n');
 const sourceFile=path.join(session,'source.json'),source=JSON.parse(fs.readFileSync(sourceFile));source.asset_manifests=[...new Set([...(source.asset_manifests||[]),path.relative(session,manifest)])];fs.writeFileSync(sourceFile,JSON.stringify(source,null,2));console.log('Downloaded and verified:',path.relative(root,out));
}else throw Error('Commands: search, download. See docs/openverse.md.');

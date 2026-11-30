import fs from 'node:fs';
import path from 'node:path';
import {spawnSync,spawn} from 'node:child_process';
import os from 'node:os';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');process.chdir(root);
const args=process.argv.slice(2),command=args.shift()||'help';
function option(name,fallback){const i=args.indexOf('--'+name);return i<0?fallback:args[i+1];}
const slug=option('session','derexi-graduation-2026');
function sessionPath(s){if(!/^[a-z0-9][a-z0-9-]*$/.test(s))throw Error('Session must be a lowercase slug');return path.join(root,'sessions',s);}
const session=sessionPath(slug);
const env={...process.env,DISABLE_TELEMETRY:'1',DO_NOT_TRACK:'1',npm_config_cache:path.join(root,'.cache/npm'),OPENFILM_HOME:path.join(root,'engines/runtime/openfilm'),OPENFILM_PROJECTS:path.join(root,'sessions'),OPENFILM_SKILLS:path.join(root,'skills')};
const platformPkg=`@remotion/compositor-${os.platform()==='win32'?'win32':os.platform()}-${os.arch()}`;
const binaries=path.join(root,'node_modules',platformPkg);
env.DYLD_LIBRARY_PATH=[binaries,env.DYLD_LIBRARY_PATH].filter(Boolean).join(path.delimiter);
env.PATH=[binaries,path.join(root,'node_modules/.bin'),env.PATH].join(path.delimiter);
export {root,env,binaries};
const cli=path.join(root,'node_modules/@remotion/cli/remotion-cli.js');
const entry=path.join(session,'composition/index.tsx');
const run=(cmd,params,opts={})=>{const r=spawnSync(cmd,params,{cwd:root,env,stdio:'inherit',...opts});if(r.error)throw r.error;process.exitCode=r.status??1;return r;};
const composition=option('composition','DeRexi60');
const remotionCommon=['--public-dir',path.join(session,'public'),'--license-key',option('license-key','free-license')];
if(command==='new'){
 const name=option('name','production'),base=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'production';
 let id=base+'-'+new Date().toISOString().toLowerCase().replace(/[:.]/g,'-');const dest=sessionPath(id);
 const source=option('source',null),brief=option('brief','An original video.'),type=option('type','product-launch'),seconds=Number(option('duration','30')),ratio=option('ratio','16:9');
 const allowed=['product-launch','trailer','demo','explainer','portfolio','social','typography','presentation'];
 if(!allowed.includes(type)||!Number.isFinite(seconds)||seconds<1||seconds>3600)throw Error('Choose a supported type and duration of 1–3600 seconds');
 let location=source,sourceType='standalone';if(source){if(/^https?:\/\//.test(source)){new URL(source);sourceType='url';}else{location=fs.realpathSync(path.resolve(source.replace(/^~(?=\/)/,os.homedir())));sourceType='local-directory';if(!fs.statSync(location).isDirectory())throw Error('Source must be a directory');}}
 for(const d of ['composition','assets','public','previews','renders','qa'])fs.mkdirSync(path.join(dest,d),{recursive:true});
 fs.writeFileSync(path.join(dest,'source.json'),JSON.stringify({type:sourceType,location,read_only:true,assets:[],note:'Source is recorded, never executed or modified. Import only individually reviewed production assets.'},null,2));
 let palette={ink:'#141414',ivory:'#F3EEE4',gold:'#B8945E',muted:'#AAA39A',serif:'Georgia',sans:'Arial',mono:'monospace'};
 const brandName=option('brand',null);if(brandName){if(!/^[a-z0-9][a-z0-9-]*$/.test(brandName))throw Error('Brand must be a lowercase kit slug');const b=JSON.parse(fs.readFileSync(path.join(root,'brand-kits',brandName,'tokens.json')));if(b.primitive&&b.typography)palette={ink:b.primitive.nearBlack,ivory:b.primitive.ivory,gold:b.primitive.champagne,muted:b.primitive.muted,serif:b.typography.display,sans:b.typography.body,mono:b.typography.annotation};}
 const content={title:name,brief,type,duration:seconds,width:ratio==='9:16'?1080:1920,height:ratio==='9:16'?1920:1080,fps:60,brand:option('brand',null),palette,beats:[{title:name,detail:brief},{title:'Your next chapter',detail:'Replace this starter copy with source-verified content.'}]};
 fs.writeFileSync(path.join(dest,'content.json'),JSON.stringify(content,null,2));
 fs.copyFileSync(path.join(root,'templates/remotion-session.tsx'),path.join(dest,'composition/index.tsx'));
 for(const [file,text]of Object.entries({'brief.md':`# ${name}\n\n${brief}\n\nType: ${type}. ${seconds}s, ${ratio}.\n\nVerify facts, assets, audience and sound before production.\n`,'storyboard.md':'# Storyboard\n\nDevelop a continuous visual premise; record time, action, camera, readable hold and source evidence for each beat.\n','Motion.md':'# Motion\n\nLink the selected brand kit. Record typography, palette, motion language, transitions, audio cues and QA acceptance.\n','qa/results.md':'# QA\n\nStarter only. Source verification, visual review and final render acceptance pending.\n'}))fs.writeFileSync(path.join(dest,file),text);
 console.log(`Created sessions/${id}\nPreview: npm run preview -- --session ${id}\nRender: npm run render -- --session ${id} --composition Main`);
}else if(command==='preview'&&args.includes('--native')){
 run(process.execPath,[path.join(root,'scripts/native-render.mjs'),'--session',slug,'--web-preview']);
 console.log('Open the session previews/index.html file in Chrome. The preview runs offline.');
}else if((command==='render'||command==='frames')&&args.includes('--native')){
 run(process.execPath,[path.join(root,'scripts/native-render.mjs'),'--session',slug,'--cut',option('cut','60'),'--fps',option('fps','60'),'--scale',option('scale',args.includes('--preview')?'0.5':'1'),...(command==='frames'?['--frames','--times',option('times','1,4,8,11,15,18,23,25,28,31,36,40,44,47,51,54,57,59')]:[]),...(args.includes('--silent')?['--silent']:[]),...(option('output',null)?['--output',option('output',null)]:[])]);
}else if(command==='preview'){
 if(!fs.existsSync(entry))throw Error('Session composition missing');
 run(process.execPath,[cli,'studio',entry,...remotionCommon,'--port',option('port','3000'),...(args.includes('--no-open')?['--no-open']:[])]);
}else if(command==='render'){
 fs.mkdirSync(path.join(session,args.includes('--preview')?'previews':'renders'),{recursive:true});
 const out=option('output',path.join(session,args.includes('--preview')?'previews':'renders',composition+(args.includes('--preview')?'-preview':'')+'.mp4'));
 run(process.execPath,[cli,'render',entry,composition,out,...remotionCommon,'--codec','h264','--pixel-format','yuv420p','--crf',option('crf',args.includes('--preview')?'26':'18'),'--x264-preset',option('preset','fast'),'--concurrency',option('concurrency','3'),'--scale',option('scale',args.includes('--preview')?'0.5':'1'),...(args.includes('--silent')?['--props','{"silent":true}']:[])]);
}else if(command==='frames'){
 const dir=path.join(session,'qa/frames');fs.mkdirSync(dir,{recursive:true});
 const times=option('times','1,4,8,11,15,18,22,25,28,31,36,40,44,47,51,54,57,59').split(',').map(Number);const fps=Number(option('fps','60'));
 for(const t of times){const r=run(process.execPath,[cli,'still',entry,composition,path.join(dir,`t-${t.toFixed(2)}.png`),'--frame',String(Math.round(t*fps)),...remotionCommon,'--scale',option('scale','1')]);if(r.status)break;}
}else if(command==='doctor'){
 console.log(JSON.stringify({root,node:process.version,platform:os.platform(),arch:os.arch(),sourceIsolation:'external sources read-only by workflow; no source dependencies',packages:['remotion','hyperframes','openfilm'].map(n=>{try{return {name:n,version:JSON.parse(fs.readFileSync(path.join(root,'node_modules',n,'package.json'))).version}}catch{return {name:n,status:'not installed'}}}),ffmpeg:spawnSync(path.join(binaries,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-version'],{env,encoding:'utf8'}).stdout?.split('\n')[0],ffprobe:spawnSync(path.join(binaries,process.platform==='win32'?'ffprobe.exe':'ffprobe'),['-version'],{env,encoding:'utf8'}).stdout?.split('\n')[0]},null,2));
}else if(command==='engine'){
 const which=args[0];if(!['hyperframes','openfilm'].includes(which))throw Error('Engine must be hyperframes or openfilm');
 const bin=which==='hyperframes'?'node_modules/hyperframes/bin/hyperframes.mjs':'node_modules/openfilm/bin/openfilm.mjs';
 run(process.execPath,[path.join(root,bin),...args.slice(1)],{cwd:session});
}else if(command==='media'){
 const tool=args.shift();if(!['ffmpeg','ffprobe'].includes(tool))throw Error('Choose ffmpeg or ffprobe');run(path.join(binaries,tool+(process.platform==='win32'?'.exe':'')),args);
}else console.log('studio new | preview | render | frames | doctor | engine | media\nUse npm run <command> -- --session <slug>. See README.md.');

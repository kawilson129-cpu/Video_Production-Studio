// Use normal Git when available; otherwise maintain allowed studio-local Git metadata.
import fs from 'node:fs';import path from 'node:path';import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..'),remote='https://github.com/kawilson129-cpu/Video_Production-Studio.git';
const command=process.argv[2]||'status';
if(command==='connect'){
 const r=spawnSync('git',['rev-parse','--show-toplevel'],{cwd:root,encoding:'utf8'});
 if(r.status===0&&path.resolve(r.stdout.trim())!==root)throw Error('Studio must be its own repository, outside other repositories.');
 const cached=path.join(root,'.cache/studio-git');
 if(!fs.existsSync(path.join(root,'.git'))&&fs.existsSync(path.join(cached,'HEAD'))){fs.writeFileSync(path.join(root,'.git'),'gitdir: .cache/studio-git\n');}
 else if(!fs.existsSync(path.join(root,'.git'))){const init=spawnSync('git',['init','-b','main'],{cwd:root,stdio:'inherit'});if(init.status)process.exit(init.status);}
 const existing=spawnSync('git',['remote','get-url','origin'],{cwd:root,encoding:'utf8'});
 if(existing.status===0&&existing.stdout.trim()!==remote)throw Error('Existing origin differs; inspect it before changing.');
 if(existing.status!==0)spawnSync('git',['remote','add','origin',remote],{cwd:root,stdio:'inherit'});
 console.log('Connected studio to '+remote);process.exit(0);
}
const prefix=fs.existsSync(path.join(root,'.git'))?[]:['--git-dir=.cache/studio-git','--work-tree=.'];
const r=spawnSync('git',[...prefix,...process.argv.slice(2).length?process.argv.slice(2):['status','--short']],{cwd:root,stdio:'inherit'});if(r.error)throw r.error;process.exitCode=r.status??1;

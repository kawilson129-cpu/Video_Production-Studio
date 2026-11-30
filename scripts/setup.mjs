// Cross-platform setup. Dependencies always belong to this studio.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
process.chdir(root);
const args=process.argv.slice(2);
const run=(exe,argv,extra={})=>{const r=spawnSync(exe,argv,{cwd:root,stdio:'inherit',env:{...process.env,npm_config_cache:path.join(root,'.cache/npm'),PIP_CACHE_DIR:path.join(root,'.cache/pip'),DISABLE_TELEMETRY:'1',DO_NOT_TRACK:'1'},...extra});if(r.error)throw r.error;if(r.status!==0)throw Error(`${exe} failed (${r.status ?? r.signal})`);};
const [major,minor]=process.versions.node.split('.').map(Number);
if(major<22||(major===22&&minor<18))throw Error('Install Node.js >=22.18 first; see docs/NEW-COMPUTER.md.');
if(!['darwin','win32','linux'].includes(process.platform))throw Error('Unsupported operating system');
if(args.includes('--check')){console.log(JSON.stringify({root,node:process.version,platform:process.platform,arch:process.arch,dependencies:fs.existsSync(path.join(root,'node_modules/remotion/package.json')),installedSkills:fs.readdirSync(path.join(root,'skills')).filter(x=>fs.existsSync(path.join(root,'skills',x,'SKILL.md'))).length},null,2));process.exit(0);}
// Invoke npm's JS entry directly, avoiding Windows .cmd quoting and shell injection.
const npm=process.env.npm_execpath||path.join(path.dirname(process.execPath),process.platform==='win32'?'node_modules/npm/bin/npm-cli.js':'../lib/node_modules/npm/bin/npm-cli.js');
if(fs.existsSync(npm))run(process.execPath,[npm,'ci','--ignore-scripts','--legacy-peer-deps']);
else run(process.platform==='win32'?'npm.cmd':'npm',['ci','--ignore-scripts','--legacy-peer-deps'],{shell:process.platform==='win32'});
let py;
if(args.includes('--libraries')||args.includes('--earshot')){
 const candidates=process.platform==='win32'?[['py',['-3.12']],['python',[]]]:[[path.join(root,'engines/runtime/python312/python/bin/python3.12'),[]],['python3.12',[]],['python3',[]]];
 py=candidates.find(([exe,prefix])=>spawnSync(exe,[...prefix,'-c','import sys;sys.exit(0 if sys.version_info[:2]==(3,12) else 1)'],{stdio:'ignore'}).status===0);
 if(!py)throw Error('Install Python 3.12 and rerun with --libraries and/or --earshot. Core npm setup completed.');
 if(args.includes('--libraries'))run(py[0],[...py[1],'scripts/restore-sources.py']);
 if(args.includes('--earshot')){run(py[0],[...py[1],'scripts/restore-sources.py','--only','earshot']);run(py[0],[...py[1],'scripts/setup-earshot.py']);}
 if(args.includes('--libraries'))run(py[0],[...py[1],'scripts/index-library.py']);
}
if(args.includes('--browser'))run(process.execPath,['node_modules/@remotion/cli/remotion-cli.js','browser','ensure']);
run(process.execPath,['scripts/studio.mjs','doctor']);
console.log('Setup complete. Existing skills are tracked in skills/ and routed by AGENTS.md. See docs/NEW-COMPUTER.md.');

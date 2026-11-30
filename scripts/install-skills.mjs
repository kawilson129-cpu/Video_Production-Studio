import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const sources=['remotion/packages/skills/skills','hyperframes/skills','openmotion/skills','openfilm/skills','openfilm/plugins/film/skills','openfilm/plugins/media/skills','openfilm/plugins/canvas/skills','bang-motion','product-launch-motion','elevenlabs-skills','elevenlabs-plugin/skills/mcp','fish-audio-api','earshot/skills'];
fs.mkdirSync(path.join(root,'docs/installation'),{recursive:true});
for(const source of sources){
 const log=execFileSync(process.execPath,[path.join(root,'node_modules/skills/bin/cli.mjs'),'add','./engines/vendor/'+source,'--agent','openclaw','--copy','--yes','--json'],{cwd:root,env:{...process.env,DISABLE_TELEMETRY:'1',DO_NOT_TRACK:'1'},encoding:'utf8'});
 fs.writeFileSync(path.join(root,'docs/installation',source.replaceAll('/','-')+'.log'),log);console.log('Installed via official Skills CLI:',source);
}
// OpenClaw's documented target is skills/. Codex routes these same packages through root AGENTS.md.

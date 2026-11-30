// Explicit allowlisted asset copies only. No source scripts are executed.
import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..'),[slug,...files]=process.argv.slice(2);if(!slug||!files.length||!/^[a-z0-9][a-z0-9-]*$/.test(slug))throw Error('Usage: node scripts/import-assets.mjs <session> <relative-source-file> …');
const session=path.join(root,'sessions',slug),record=path.join(session,'source.json'),source=JSON.parse(fs.readFileSync(record));if(source.type!=='local-directory')throw Error('Fetch/inspect URL sources through authorized read-only access first');
const base=fs.realpathSync(source.location),allowed=new Set(['.png','.jpg','.jpeg','.webp','.svg','.mp4','.mov','.webm','.wav','.mp3','.m4a','.ogg','.ttf','.otf','.woff','.woff2']);
for(const rel of files){const f=fs.realpathSync(path.resolve(base,rel));if(!f.startsWith(base+path.sep)||!allowed.has(path.extname(f).toLowerCase()))throw Error('Asset must be an allowed media file inside the selected source: '+rel);if(!fs.statSync(f).isFile())throw Error('Expected a file');
 const target=path.join(session,'public/assets',rel);if(!target.startsWith(path.join(session,'public/assets')+path.sep))throw Error('Invalid destination');if(fs.existsSync(target))throw Error('Asset already exists; review before replacement: '+rel);fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(f,target);
 source.assets.push({source:rel,copy:path.relative(session,target),sha256:crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex'),review:'Imported at explicit selection. Visual/privacy/license acceptance must be recorded before final render.'});
}
fs.writeFileSync(record,JSON.stringify(source,null,2));console.log('Copied',files.length,'selected assets; source untouched.');

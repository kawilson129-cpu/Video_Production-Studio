// Preserve local brand typography when a browser/font service is unavailable.
import fs from 'node:fs';import path from 'node:path';import * as fontkit from 'fontkit';
const root=path.resolve(import.meta.dirname,'..'),brand=process.argv[2];if(!brand||!/^[a-z0-9][a-z0-9-]*$/.test(brand))throw Error('Usage: node scripts/build-font-outlines.mjs <brand-kit-slug>');
const kit=path.join(root,'brand-kits',brand),tokens=JSON.parse(fs.readFileSync(path.join(kit,'tokens.json'))),out={};
const chars=[...new Set(Array.from({length:224},(_,i)=>String.fromCodePoint(i+32)).concat(['—','–','→','’','“','”','…','✓']))];
for(const family of Object.values(tokens.typography)){
 const slug=family.toLowerCase().replaceAll(' ','-'),file=path.join(kit,'fonts',slug+'-400.ttf');if(!fs.existsSync(file))throw Error('Missing local font '+file+'; provide approved font and license');
 const font=fontkit.openSync(file),glyphs={};for(const c of chars){const g=font.glyphForCodePoint(c.codePointAt(0));glyphs[c]={path:g.path.toSVG(),advance:g.advanceWidth};}out[family]={unitsPerEm:font.unitsPerEm,glyphs};
}
fs.writeFileSync(path.join(kit,'font-paths.json'),JSON.stringify(out));console.log('Built brand-local font outlines. Retain the original fonts’ licenses.');

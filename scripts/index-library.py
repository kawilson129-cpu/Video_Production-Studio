"""Index local instructions, ready code, draft recipes and external creative references separately."""
import pathlib,json,re,hashlib,collections
root=pathlib.Path(__file__).resolve().parents[1];entries=[];skills=[]
def entry(kind,name,p,description='',**extra):entries.append(dict(kind=kind,name=name,path=str(p.relative_to(root)),description=description[:500],**extra))
for p in sorted((root/'skills').glob('*/SKILL.md')):
 s=p.read_text();name=re.search(r'^name:\s*(.*)',s,re.M);name=name.group(1).strip() if name else p.parent.name
 description=re.search(r'description:\s*(.*)',s);desc=description.group(1).strip() if description else ''
 if desc in ['>-','|','>']:desc=s.split('description:',1)[1].split('---',1)[0].strip().replace('\n',' ')
 record={'name':name,'path':str(p.relative_to(root)),'description':desc[:500],'sha256':hashlib.sha256(p.read_bytes()).hexdigest()};skills.append(record);entry('installed-skill',name,p,desc)
for p in (root/'engines/vendor/openmotion/library').rglob('SKILL.md'):
 s=p.read_text();entry('recipe' if 'recipe / draft' in s else 'library-skill',p.parent.name,p,s.split('description:',1)[-1].split('---')[0].strip())
for p in (root/'engines/vendor/openmotion/library/templates/catalog').glob('*/template.json'):
 d=json.loads(p.read_text());e=d.get('entry',{});en=d.get('locales',{}).get('en',{}).get('original',{});o=e.get('original',{});name=en.get('templateName') or o.get('templateName') or p.parent.name
 entry('openmotion-template',name,p,en.get('summary') or o.get('summary',''),readiness=e.get('conversionStatus','unspecified'),source=p.parent.name+'/source',verification=e.get('verification',{}),mediaRights='inspect per template; references do not convey video reuse rights')
for p in (root/'engines/vendor/openmotion').rglob('MOTION_DESIGN.md'):entry('motion-document',p.parent.name,p)
v=root/'engines/vendor/awesome-opus5-5-videos/data/videos.json'
if v.exists():
 for d in json.loads(v.read_text()):entry('creative-reference',d['slug'],v,d.get('prompt','')[:450],category=d.get('category'),tags=d.get('tech_tags',[]),url=d.get('post_url'),rights='inspiration only; no video/audio reuse permission implied')
for p in (root/'engines/vendor/awesome-opus5-5-videos/prompts').glob('*.md'):
 s=p.read_text();entry('prompt-pattern',p.stem,p,s[:450])
for p in (root/'engines/vendor/hyperframes/registry/blocks').glob('*/SKILL.md'):entry('hyperframes-block',p.parent.name,p)
for p in (root/'node_modules/openfilm/library').rglob('saved.json'):entry('openfilm-library-item',str(p.parent.relative_to(root/'node_modules/openfilm/library')),p,'Review item license before copying')
(root/'skills/registry.json').write_text(json.dumps(skills,indent=2));(root/'reference-library/catalog.json').write_text(json.dumps(entries,indent=2,ensure_ascii=False))
counts=dict(collections.Counter(e['kind']for e in entries));(root/'reference-library/index-summary.json').write_text(json.dumps(counts,indent=2));print(json.dumps(counts))

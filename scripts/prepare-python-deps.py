"""Plan verified wheel downloads for the studio's isolated CPython 3.12 macOS arm64 audio runtime.

Only a restricted-network bootstrap helper. Actual installation uses pip's normal offline resolver.
"""
import pathlib,json,collections,hashlib,sys,re
try:
 from packaging.requirements import Requirement
 from packaging.version import Version
 from packaging.specifiers import SpecifierSet
except ImportError:
 from pip._vendor.packaging.requirements import Requirement
 from pip._vendor.packaging.version import Version
 from pip._vendor.packaging.specifiers import SpecifierSet
root=pathlib.Path(__file__).resolve().parents[1];cache=root/'.cache/python-deps';cache.mkdir(parents=True,exist_ok=True);wheels=cache/'wheels';wheels.mkdir(exist_ok=True)
env={'implementation_name':'cpython','implementation_version':'3.12.16','os_name':'posix','platform_machine':'arm64','platform_release':'25.3.0','platform_system':'Darwin','platform_version':'26.0','python_full_version':'3.12.16','platform_python_implementation':'CPython','python_version':'3.12','sys_platform':'darwin','extra':''}
initial=['numpy>=1.26','scipy>=1.11','soundfile>=0.12','soxr>=0.3','numba>=0.58','torch==2.8.0','transformers==4.57.3','librosa>=0.10','matplotlib>=3.8','pillow>=10','mcp>=2','setuptools>=69','wheel','packaging','imageio-ffmpeg>=0.6.0']
queue=[Requirement(s)for s in initial];constraints=collections.defaultdict(list);extras=collections.defaultdict(set);meta={};missing={};seen=set();chosen={};selected=[];issues=[]
def canon(n):return re.sub(r'[-_.]+','-',n).lower()
def wheel_rank(f):
 name=f['filename']
 if not name.endswith('.whl'):return -1
 if f.get('requires_python')and Version('3.12.16')not in SpecifierSet(f['requires_python']):return -1
 py,abi,platform=name[:-4].split('-')[-3:]
 if platform=='any'and any(t in py.split('.')for t in ['py3','py312']):return 10
 if 'macosx_'not in platform or not any(t in platform for t in ['arm64','universal2']):return -1
 for tag in platform.split('.'):
  m=re.match(r'macosx_(\d+)_(\d+)_(arm64|universal2)',tag)
  if m and int(m[1])>26:return -1
 if py=='cp312'and abi in ['cp312','abi3','none']:return 50+(5if 'arm64'in platform else 0)
 if abi=='abi3'and py.startswith('cp3')and int(py[2:])<=312:return 30
 if any(t in py.split('.')for t in ['py3','py312']):return 20
 return -1
for req in queue:
 n=canon(req.name)
 # Dependency markers were evaluated in the parent package's extra context below.
 constraints[n].append(str(req.specifier));extras[n]|=req.extras
 pair=(n,str(req.specifier),tuple(sorted(req.extras)))
 if pair in seen:continue
 seen.add(pair)
 latestfile=cache/(n+'.json')
 if not latestfile.exists():missing[n]=(f'https://pypi.org/pypi/{n}/json',latestfile);continue
 latest=json.loads(latestfile.read_text());all_specs=SpecifierSet(','.join(x for x in constraints[n]if x));latestv=latest.get('info',{}).get('version')
 versions=[]
 for v,files in latest.get('releases',{}).items():
  try:parsed=Version(v)
  except ValueError:continue
  if files and not parsed.is_prerelease and parsed in all_specs:versions.append(parsed)
 versions.sort(reverse=True)
 version=next((str(v)for v in versions if any(wheel_rank(f)>=0 for f in latest['releases'][str(v)])),None)
 if not version:issues.append(n+str(all_specs)+' has no compatible wheel');continue
 f=latestfile if version==latestv else cache/(n+'--'+version+'.json')
 if not f.exists():missing[n+'--'+version]=(f'https://pypi.org/pypi/{n}/{version}/json',f);continue
 m=json.loads(f.read_text());chosen[n]=m
 # All extras are declared in upstream metadata; evaluate them for this target only.
 for s in m['info'].get('requires_dist')or[]:
  r=Requirement(s)
  if not r.marker or any(r.marker.evaluate({**env,'extra':e})for e in ['']+list(extras[n])):queue.append(r)
config=[]
for url,file in missing.values():config.append(f'url = "{url}"\noutput = "{file}"')
if not missing:
 for n,m in chosen.items():
  files=m.get('urls')or m['releases'][m['info']['version']];valid=[f for f in files if wheel_rank(f)>=0];f=max(valid,key=wheel_rank);dest=wheels/f['filename'];selected.append(dict(name=n,version=m['info']['version'],url=f['url'],file=str(dest),sha256=f['digests']['sha256']))
  if not dest.exists():config.append(f'url = "{f["url"]}"\noutput = "{dest}"')
(cache/'downloads.curl').write_text('\nnext\n'.join(config));(cache/'selected.json').write_text(json.dumps(selected,indent=2));(cache/'requirements.txt').write_text('\n'.join(initial)+'\n')
print(json.dumps({'packages':len(chosen),'metadata_needed':len(missing),'downloads':len(config),'issues':issues,'next':'curl --silent --show-error --fail --location --parallel --parallel-max 8 --retry 2 --config .cache/python-deps/downloads.curl'if config else 'Install wheels offline'}))
if issues and not missing:raise SystemExit('Resolve wheel compatibility issues before installing')
if sys.argv[-1:] == ['verify']:
 for r in selected:
  p=pathlib.Path(r['file']);assert hashlib.sha256(p.read_bytes()).hexdigest()==r['sha256'],r['name']
 print('All downloaded wheels match PyPI SHA256')

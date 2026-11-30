"""Restore pinned, read-only reference snapshots. Never execute upstream installers."""
import argparse,hashlib,json,pathlib,shutil,tarfile,urllib.request
ROOT=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser();p.add_argument('--only');p.add_argument('--check',action='store_true');a=p.parse_args()
sources=json.loads((ROOT/'engines/sources.lock.json').read_text())
if a.only:sources=[s for s in sources if s['name']==a.only]
if a.only and not sources:raise SystemExit('Unknown source')
for s in sources:
 dest=ROOT/'engines/vendor'/s['name']
 if dest.exists() and any(dest.iterdir()):
  print('Already present:',s['name'],'(kept; remove this snapshot manually to restore)');continue
 if a.check:print('Would download:',s['name'],s['commit']);continue
 archive=ROOT/'.cache/downloads'/f"{s['name']}-{s['commit']}.tar.gz";archive.parent.mkdir(parents=True,exist_ok=True)
 if not archive.exists():
  print('Downloading',s['name'],flush=True)
  req=urllib.request.Request(f"https://codeload.github.com/{s['repository']}/tar.gz/{s['commit']}",headers={'User-Agent':'Video-Production-Studio'})
  partial=archive.with_suffix('.part')
  with urllib.request.urlopen(req,timeout=120) as src,partial.open('wb') as out:shutil.copyfileobj(src,out)
  partial.replace(archive)
 digest=hashlib.file_digest(archive.open('rb'),'sha256').hexdigest()
 if s.get('archive_sha256') and digest!=s['archive_sha256']:raise SystemExit('Archive hash mismatch: '+s['name'])
 stage=dest.with_name(dest.name+'.restoring');stage.mkdir(parents=True,exist_ok=True)
 expected=None
 if s.get('tree_file'):
  tree=json.loads((ROOT/s['tree_file']).read_text())
  if tree['sha']!=s['commit'] or tree.get('truncated'):raise SystemExit('Invalid recorded source tree: '+s['name'])
  expected={x['path']:x['sha'] for x in tree['tree'] if x['type']=='blob'}
 with tarfile.open(archive,'r:gz') as tf:
  for m in tf:
   parts=pathlib.PurePosixPath(m.name).parts[1:]
   if not parts or '..' in parts or not m.isfile() or m.size>4*1024*1024:continue
   if any(x in {'.git','.agents','.codex','.aws','node_modules','__pycache__'} for x in parts) or any(x.startswith('.env') for x in parts):continue
   out=stage.joinpath(*parts);out.parent.mkdir(parents=True,exist_ok=True)
   with tf.extractfile(m) as src:content=src.read()
   if expected is not None:
    git_sha=hashlib.sha1(b'blob '+str(len(content)).encode()+b'\0'+content).hexdigest()
    if expected.get('/'.join(parts))!=git_sha:raise SystemExit('Source content mismatch: '+s['name']+'/'+ '/'.join(parts))
   out.write_bytes(content)
 (stage/'STUDIO-SNAPSHOT.json').write_text(json.dumps({**s,'download_sha256':digest,'snapshot':'regular files <=4 MiB; no symlinks, secrets/config directories or dotenv files'},indent=2))
 stage.replace(dest);print('Restored',s['name'])

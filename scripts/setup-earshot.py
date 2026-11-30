"""Portable Earshot CPU setup for Python 3.12; no account or paid service."""
import hashlib,json,os,pathlib,shutil,subprocess,sys,urllib.request,venv
ROOT=pathlib.Path(__file__).resolve().parents[1]
if sys.version_info[:2]!=(3,12):raise SystemExit('Use Python 3.12 for the pinned dependency set.')
base=ROOT/'engines/earshot';runtime=base/'.venv';windows=sys.platform=='win32'
if not runtime.exists():venv.EnvBuilder(with_pip=True).create(runtime)
python=runtime/('Scripts/python.exe' if windows else 'bin/python')
env={**os.environ,'PIP_CACHE_DIR':str(ROOT/'.cache/pip')}
def pip(*args):subprocess.run([str(python),'-m','pip',*args],cwd=ROOT,env=env,check=True)
pip('install','--upgrade','pip','setuptools','wheel')
if windows:pip('install','torch==2.8.0','--index-url','https://download.pytorch.org/whl/cpu')
# Constraints record the tested macOS set; platform-specific transitive packages are resolved by pip.
pip('install',str(ROOT/'engines/vendor/earshot')+'[listen,measure,images,mcp]','imageio-ffmpeg==0.8.2','-c',str(base/'requirements.lock'))
pip('check')
binary=base/'bin';binary.mkdir(exist_ok=True)
ffmpeg=subprocess.check_output([str(python),'-c','import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())'],text=True).strip()
target=binary/('ffmpeg.exe' if windows else 'ffmpeg')
if target.is_symlink():target.unlink()
shutil.copy2(ffmpeg,target)
node_platform={'darwin':'darwin','win32':'win32','linux':'linux'}[sys.platform]
node_arch=subprocess.check_output(['node','-p','process.arch'],text=True).strip()
ffprobe=ROOT/f'node_modules/@remotion/compositor-{node_platform}-{node_arch}'/('ffprobe.exe' if windows else 'ffprobe')
if not ffprobe.exists():raise SystemExit('Run core npm setup first; FFprobe is missing.')
target=binary/ffprobe.name
if target.is_symlink():target.unlink()
shutil.copy2(ffprobe,target)
specs=json.loads((base/'models.lock.json').read_text())
for s in specs:
 folder=base/'models'/s['name'];folder.mkdir(parents=True,exist_ok=True)
 for item in s['files']:
  out=folder/item['name']
  if out.exists() and hashlib.file_digest(out.open('rb'),'sha256').hexdigest()==item['sha256']:continue
  url=f"https://huggingface.co/{s['repository']}/resolve/{s['revision']}/{item['name']}"
  print('Downloading local model file:',s['name'],item['name'],flush=True)
  partial=out.with_suffix(out.suffix+'.part')
  with urllib.request.urlopen(url,timeout=180) as src,partial.open('wb') as dst:shutil.copyfileobj(src,dst)
  if hashlib.file_digest(partial.open('rb'),'sha256').hexdigest()!=item['sha256']:raise SystemExit('Model hash mismatch: '+item['name'])
  partial.replace(out)
print('Local Earshot environment and pinned models ready. Run npm run audio:doctor.')

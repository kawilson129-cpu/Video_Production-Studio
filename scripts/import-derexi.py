"""Read-only, allowlisted DeRexi asset import. Source paths never appear in reusable code."""
import argparse, pathlib, shutil, hashlib, json, subprocess
p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('--session',default='derexi-graduation-2026');a=p.parse_args()
studio=pathlib.Path(__file__).resolve().parents[1];source=pathlib.Path(a.source).expanduser().resolve();repo=source.parent
session=studio/'sessions'/a.session
if not source.is_dir() or source==studio or studio in source.parents:raise SystemExit('Expected an external source directory')
manifest=[]
def copy(src,dst,kind):
 dst.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(src,dst)
 manifest.append({'source':str(src.relative_to(repo)),'copy':str(dst.relative_to(session)),'sha256':hashlib.sha256(src.read_bytes()).hexdigest(),'kind':kind,'sensitivity':'inspected; fictional personas or public UI only','permission':'user-authorized production copy; underlying product rights retained by owner'})
for name in ['index.html','style.css','auth.css','app.js','governance.js','pulse.js','support.js']:
 copy(source/'backend/static'/name,session/'assets/source-ui'/name,'authentic source UI; reference only')
copy(source/'README.md',session/'assets/source-ui/PRODUCT-README.md','feature evidence')
screens={
 'assistant.png':'semester_5/DeRexi_Week 10/evidence/screenshots/02-assistant-feedback-fixture.png',
 'messages.png':'semester_5/DeRexi_Week 10/evidence/screenshots/04-employee-messaging-fixture.png',
 'governance.png':'semester_5/DeRexi_Week 10/evidence/screenshots/06-peer-review-fixture.png',
 'dashboard.png':'semester_4/DeRexi_Week 8/evidence/screenshots/10-policy-health-dashboard.png',
 'incident.png':'semester_5/DeRexi_Week 11/evidence/final-integration-20261112/screenshots/01-reviewed-support-request.png',
 'pulse.png':'ai_api_intergration_1/AAI 1 Assignment 1/evidence/20261118-api/screenshots/03-get-pulse.png',
 'library-mobile.png':'semester_5/DeRexi_Week 10/evidence/screenshots/11-mobile-library-fixture.png',
}
for name,rel in screens.items():copy(repo/rel,session/'public/screens'/name,'authentic screenshot; test fixture except historical public Pulse')
copy(repo/'docs/assets/images/derexi-policy-pilot-hero.png',session/'assets/brand-reference.png','owner-supplied branding reference; not used as claim artwork')
for name in ['main.py','ai.py','messaging.py','scoped_dashboard.py','security.py','support.py']:
 f=source/'backend'/name
 if f.exists():manifest.append({'source':str(f.relative_to(repo)),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'kind':'read-only verification; not copied'})
for f in (source/'backend/pulse').glob('*.py'):
 manifest.append({'source':str(f.relative_to(repo)),'sha256':hashlib.sha256(f.read_bytes()).hexdigest(),'kind':'read-only verification; not copied'})
commit=subprocess.check_output(['git','-C',str(repo),'rev-parse','HEAD'],text=True).strip()
(session/'source.json').write_text(json.dumps({'type':'local-directory','location':str(source),'repository':'https://github.com/kawilson129-cpu/Kiona-629','subdirectory':'derexi-policy-pilot','commit':commit,'read_only':True,'capture_mode':'existing isolated workflow screenshots + labeled historical public Pulse capture','assets':manifest},indent=2))
shutil.copytree(studio/'brand-kits/derexi/fonts',session/'public/fonts',dirs_exist_ok=True)
shutil.copy2(studio/'brand-kits/derexi/fonts.css',session/'public/fonts.css')
print('Imported',len(manifest),'allowlisted assets/evidence entries. No source writes.')

"""Compare recorded read-only sources and approved asset copies; never mutates them."""
import pathlib,json,hashlib,argparse
p=argparse.ArgumentParser();p.add_argument('--session',default='derexi-graduation-2026');a=p.parse_args();root=pathlib.Path(__file__).resolve().parents[1];s=root/'sessions'/a.session;d=json.loads((s/'source.json').read_text());source=pathlib.Path(d['location']);repo=source.parent if d.get('subdirectory') else source
results=[]
for asset in d['assets']:
 f=repo/asset['source'];sha=hashlib.sha256(f.read_bytes()).hexdigest()if f.exists()else None
 r={'source':asset['source'],'source_unchanged':sha==asset['sha256']}
 if asset.get('copy'):r['copy_matches']=hashlib.sha256((s/asset['copy']).read_bytes()).hexdigest()==asset['sha256']
 results.append(r)
report={'source_unchanged':all(r['source_unchanged']for r in results),'copies_match':all(r.get('copy_matches',True)for r in results),'checked':len(results),'results':results};(s/'qa/source-integrity.json').write_text(json.dumps(report,indent=2));print(json.dumps({k:v for k,v in report.items()if k!='results'}));raise SystemExit(0 if report['source_unchanged']and report['copies_match']else 1)

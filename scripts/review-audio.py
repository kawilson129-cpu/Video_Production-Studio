"""Earshot model-based listening in sequential windows, with bounded CPU memory."""
import argparse,json,pathlib,time
from earshot.describe import describe
from earshot.audio import probe
p=argparse.ArgumentParser();p.add_argument('path');p.add_argument('--out',required=True);p.add_argument('--window',type=float,default=10);a=p.parse_args();source=pathlib.Path(a.path).resolve();out=pathlib.Path(a.out).resolve();duration=float(probe(str(source)).get('duration')or 0)
if not duration:raise SystemExit('Audio duration unavailable')
report={'source':str(source),'method':'Earshot CLAP + AudioSet on CPU, sequential non-overlapping windows; automated listening, not human listening','duration':duration,'windows':[],'complete':False}
out.parent.mkdir(parents=True,exist_ok=True)
for start in range(0,int(duration+.999),int(a.window)):
 end=min(duration,start+a.window);began=time.monotonic();d=describe(str(source),start=start,end=end,top=5);report['windows'].append({'start':start,'end':end,'analysis':d,'elapsed_s':round(time.monotonic()-began,2)});out.write_text(json.dumps(report,indent=2));print(f'Analyzed {start:.0f}–{end:.0f}s',flush=True)
report['complete']=True;out.write_text(json.dumps(report,indent=2));print('Audio review complete:',out)

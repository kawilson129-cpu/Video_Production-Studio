"""Original CC0 chamber-electronic score and UI cues. No samples or external services."""
import math,wave,array,pathlib,json,sys
root=pathlib.Path(__file__).resolve().parents[1];session=root/'sessions'/(sys.argv[1] if len(sys.argv)>1 else 'derexi-graduation-2026');out=session/'public/audio';out.mkdir(parents=True,exist_ok=True)
rate=48000;length=60;buf=array.array('f',[0])*(rate*length);tau=math.tau
def note(at,duration,freq,gain,kind='pad'):
 start=int(at*rate);n=min(int(duration*rate),len(buf)-start)
 for j in range(n):
  t=j/rate
  if kind=='pad':
   env=min(1,t/.8)*min(1,(duration-t)/1.0);s=(math.sin(tau*freq*t)+.22*math.sin(tau*freq*2.003*t)+.08*math.sin(tau*freq*3*t))*env
  elif kind=='pluck':s=(math.sin(tau*freq*t)+.28*math.sin(tau*freq*2*t))*math.exp(-t*4)*min(1,t/.008)
  elif kind=='bass':s=math.sin(tau*freq*t)*math.exp(-t*2.4)*min(1,t/.014)
  elif kind=='kick':s=math.sin(tau*(44*t+30*(1-math.exp(-t*25))/25))*math.exp(-t*12)*min(1,t/.004)
  else:s=(math.sin(tau*freq*t)+.18*math.sin(tau*freq*2.7*t))*math.exp(-t*9)*min(1,t/.003)
  buf[start+j]+=gain*s
# Dm9 -> Bbmaj7 -> Fmaj9 -> Csus. Open fifths and a final F-major resolution.
chords=[[146.832,174.614,220,261.626,329.628],[116.541,146.832,174.614,220,261.626],[130.813,174.614,220,261.626,329.628],[130.813,174.614,195.998,261.626,293.665]]
for bar in range(15):
 at=bar*4;ch=chords[(bar//2)%4] if bar<14 else chords[2]
 for f in ch:note(at,4.8,f,.024 if at<12 else .033)
 if at>=12:
  for beat in range(8):
   t=at+beat*.5
   if t>=56:continue
   note(t,.9,ch[0]/2,.065,'bass')
   if beat%2==0:note(t,.45,50,.10,'kick')
   note(t,1.0,ch[(beat+bar)%len(ch)]*2,.038 if at<48 else .055,'pluck')
   if at>=24 and beat%2:note(t+.25,.7,ch[(beat+2)%len(ch)]*4,.016,'pluck')
cues=[7,14,20.5,27,30,34.5,39,42.5,46,49.5,56]
for t in cues:
 note(t,2.0,130.813,.07,'pluck');note(t,2.4,523.251,.03,'pluck')
for t in [18.5,23.5,28.9,32.8,37.8,41.5,47.5]:note(t,.16,1046.5,.035,'click')
peak=max(abs(x) for x in buf);gain=.66/max(.66,peak)
def export(cut,clips):
 samples=array.array('h');total=cut*rate;offsets=[];running=0
 for start,d in clips:offsets.append((running,running+d,start));running+=d
 for i in range(total):
  t=i/rate
  seg=next((s for s in offsets if s[0]<=t<s[1]),offsets[-1]);src=seg[2]+t-seg[0];idx=min(len(buf)-1,int(src*rate))
  env=min(1,t/.18)*min(1,(cut-t)/1.25)
  # A short boundary envelope avoids waveform clicks in the editorial cuts.
  if cut!=60:env*=min(1,(t-seg[0])/.012)*min(1,(seg[1]-t)/.012)
  left=buf[idx]*gain*env;right=(buf[idx]*.94+(buf[max(0,idx-523)]*.06))*gain*env
  samples.extend([int(max(-.95,min(.95,left))*32767),int(max(-.95,min(.95,right))*32767)])
 with wave.open(str(out/f'score-{cut}.wav'),'wb')as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(rate);w.writeframes(samples.tobytes())
 print('Created original stereo score:',cut,'seconds')
export(60,[(0,60)]);export(30,[(7,7),(14,6.5),(30,4.5),(39,3.5),(49,4.5),(56,4)]);export(15,[(7,3),(14,4),(49,4),(56,4)])
(session/'audio-manifest.json').write_text(json.dumps({'license':'CC0-1.0','creator':'Original synthesized score created for this studio','samples':'none','bpm':120,'sample_rate':rate,'channels':2,'visual_anchor_seconds':cues,'synthesis':'scripts/create-score.py','note':'Music and cues share the composition timeline. No third-party recording; audio is measured during QA.'},indent=2))

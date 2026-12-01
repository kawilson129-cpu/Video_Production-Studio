"""Original 128 BPM electronic launch score with authored picture accents."""
from array import array
from math import exp, pi, sin
from pathlib import Path
from random import Random
import wave

RATE = 48000
SECONDS = 30
BEAT = 60 / 128
TAU = 2 * pi
rng = Random(204)
left = array('f', [0]) * (SECONDS * RATE)
right = array('f', [0]) * len(left)

def voice(start, duration, gain, pan, shape):
    offset = round(start * RATE)
    for i in range(min(round(duration * RATE), len(left) - offset)):
        t = i / RATE
        sample = gain * min(1, t * 420) * shape(t)
        left[offset+i] += sample * (1-pan)**.5
        right[offset+i] += sample * pan**.5

def hz(note):
    return 440 * 2 ** ((note - 69) / 12)

def pluck(note, decay):
    f = hz(note)
    return lambda t: exp(-t*decay) * (sin(TAU*f*t) + .28*sin(TAU*2*f*t) + .13*sin(TAU*3*f*t))

def kick(t):
    return exp(-t*18) * sin(TAU*(50*t + 2.4*(1-exp(-t*38))))

def hat(t):
    return (rng.random()*2 - 1) * exp(-t*52)

def clap(t):
    return exp(-t*26) * (.8*(rng.random()*2-1) + .2*sin(TAU*183*t))

# D major. Syncopated bass, bright plucks and a four-on-the-floor lift at the product reveal.
chords = [(50, 66, 69, 73), (47, 62, 66, 69), (43, 62, 66, 71), (45, 64, 69, 73)]
for step in range(128):
    t = step * BEAT / 2
    slot = step % 8
    chord = chords[(step // 8) % 4]
    if t < 28.5:
        if step % 2 == 0:
            voice(t, .23, .23 if t > 3.93 else .14, .5, kick)
        else:
            voice(t, .095, .064, .66 if step % 4 == 1 else .34, hat)
        if slot in (2, 6):
            voice(t, .16, .13 if t > 3.93 else .065, .5, clap)
        if slot in (0, 3, 4, 7):
            voice(t+.022, .25, .15, .5, pluck(chord[0]-12, 8))
        if slot in (1, 2, 4, 6, 7):
            note = chord[1 + ((slot + step//8) % 3)] + (12 if slot in (4, 7) else 0)
            voice(t, .41, .095, .29 if slot % 2 else .71, pluck(note, 10))
            voice(t+BEAT*.75, .26, .021, .75 if slot % 2 else .25, pluck(note, 13))

for t in (.85, 3.932, 8.5, 10.1, 16.8, 24.3):
    voice(t, .22, .17, .5, kick)
    voice(t, .16, .11, .5, clap)
    voice(t+.045, .42, .11, .62, pluck(81, 9))
for i, note in enumerate((62, 66, 69, 74, 81)):
    voice(26+i*.07, 2.5, .085, .3+i*.1, pluck(note, 2.1))

peak = max(max(map(abs,left)), max(map(abs,right)))
master = array('h')
for i, (l,r) in enumerate(zip(left,right)):
    fade = min(1,(len(left)-i)/(RATE*.32))
    master.extend((round(l/peak * 26000 * fade),round(r/peak * 26000 * fade)))
with wave.open(str(Path(__file__).resolve().parents[1]/'public/audio/launch-score.wav'),'wb') as out:
    out.setparams((2,2,RATE,0,'NONE','not compressed'))
    out.writeframes(master.tobytes())

"""Original synthesized cue beds for the three DeRexi proof films."""
import array
import math
from pathlib import Path
import wave

RATE = 48000
OUT = Path(__file__).resolve().parents[1] / 'public/audio'
for concept, hits in {'dolly': (.4, 3.3, 5.6), 'ring': (.2, 2, 4.4), 'workflow': (.86, 5.0954, 6.0454), 'approved': (.85, 3.932, 8.5, 10.1, 16.8, 24.3, 26)}.items():
    duration = 30 if concept == 'approved' else 9
    samples = array.array('h')
    for i in range(duration * RATE):
        t = i / RATE
        attack = min(t / .24, (duration - t) / .55, 1)
        bed = sum(math.sin(math.tau * f * t) for f in (55, 82.41, 110.2)) * .048
        accent = 0
        for j, hit in enumerate(hits):
            d = t - hit
            if 0 < d < 1.5:
                accent += .22 * min(1, d * 150) * math.exp(-d * (5 + j)) * math.sin(math.tau * (85 + 35 * j) * d)
                accent += .04 * math.exp(-d * 12) * math.sin(math.tau * (880 + j * 220) * d)
        samples.append(int(32767 * attack * (bed + accent)))
    with wave.open(str(OUT / f'{concept}.wav'), 'wb') as wav:
        wav.setparams((1, 2, RATE, 0, 'NONE', 'not compressed'))
        wav.writeframes(samples.tobytes())

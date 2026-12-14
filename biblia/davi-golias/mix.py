"""Score, foley and voice for Davi e Golias (Gilded Illumination). Writes out/mix.wav (48 kHz stereo, the film's length).
Run from the library root after events.json is exported:  .venv/bin/python films/davi-golias/mix.py
Music: a small medieval band in D dorian (harp, recorder, soft organ, frame drum, solo violin), bells for the gold; the fall resolves
to D major (Picardy third). Foley: wind in the valley, the army's murmur, bronze, sheep, steps, water, pebbles, the sling, the fall.
Voice: Microsoft Edge pt-BR-AntonioNeural (voice/01..11.wav, placed on the film clock from voice/warp.json), compressed, ~10 dB over the music."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '../..')); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from core.audio import sampler as S, sfx as X
from core.audio.sfx import SR, add as _add, limit, noise, bp, lp, hp, env_exp, t_, norm, whoosh, brown, compress

X._rng = np.random.default_rng(11); S.seed(11); R = np.random.default_rng(5)
EV = json.load(open(os.path.join(HERE, 'events.json')))
DUR = float(EV['dur']); N = int(round(DUR * SR)); ev = EV['ev']
at = lambda typ: [e['t'] for e in ev if e['type'] == typ]
one = lambda typ: at(typ)[0]
PAD = SR * 6
WP = json.load(open(os.path.join(HERE, 'voice', 'warp.json'))); SDUR = 62.5
F = lambda s: float(np.interp(s, [k[0] for k in WP['keys']], [k[1] for k in WP['keys']]))   # story clock -> film clock
def add(buf, x, at, gain=1.0, pan=0.0): _add(buf, x, F(at), gain, pan)
mus = np.zeros((N + PAD, 2), np.float32); fx = np.zeros((N + PAD, 2), np.float32); amb = np.zeros((N + PAD, 2), np.float32)
USED = set()
def Sn(inst, note, t, dur, v, pan=0, g=1.0, buf=None, **kw): USED.add(inst); add(mus if buf is None else buf, S.note(inst, note, dur, v, **kw), t, g, pan)
def Hit(inst, var, t, v, pan=0, g=1.0, buf=None): USED.add(inst); add(mus if buf is None else buf, S.hit(inst, var, v), t, g, pan)

# ---------------------------------------------------------------- foley
def wind(d, v=1.0):
    tm = t_(d); return norm(bp(brown(d), 180, 1300) * (.55 + .45 * np.sin(2 * np.pi * .23 * tm + 1) ** 2) * np.minimum(1, tm / 1.2) * np.minimum(1, (d - tm) / 1.2)) * v
def murmur(d, v=1.0):   # an army muttering, far off
    tm = t_(d); x = bp(noise(d), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * 3.1 * tm) * np.sin(2 * np.pi * .7 * tm)); return norm(x * np.minimum(1, tm / .6) * np.minimum(1, (d - tm) / .8)) * v
def bronze(v=1.0, f=420):   # a plate of bronze armour knocked: inharmonic partials
    d = 1.4; tm = t_(d); x = sum(np.sin(2 * np.pi * f * k * tm + k) * np.exp(-tm * (4 + 3 * k)) / k for k in [1, 2.76, 5.4, 8.9]) + bp(noise(d), 2000, 7000) * env_exp(d, .01) * .4
    return norm(x) * v
def mail(d=.5, v=1.0):   # chain mail sliding
    tm = t_(d); x = bp(noise(d), 3000, 9000) * (.5 + .5 * np.abs(np.sin(tm * 90))) * np.sin(np.pi * tm / d); return norm(x) * v
def bleat(v=1.0, f=360):
    d = .7; tm = t_(d); vib = 1 + .06 * np.sin(2 * np.pi * 7 * tm); ph = np.cumsum(2 * np.pi * f * vib * (1 - .15 * tm) / SR)
    x = sum(np.sin(k * ph) / k ** 1.2 for k in range(1, 9)) * np.sin(np.pi * np.minimum(1, tm / d)) ** .8; return norm(bp(x, 300, 3500)) * v
def stepgrass(v=1.0):
    d = .1; return norm(lp(noise(d), 1100) * env_exp(d, .018) + bp(noise(d), 2500, 6000) * env_exp(d, .006) * .3) * v
def water(d, v=1.0):
    tm = t_(d); x = bp(noise(d), 600, 4000) * (.6 + .4 * np.abs(np.sin(2 * np.pi * 1.3 * tm))) + bp(noise(d), 3000, 8000) * .3
    for c in R.uniform(0, d, int(d * 9)): i = int(c * SR); k = np.sin(2 * np.pi * R.uniform(900, 2200) * np.arange(900) / SR) * np.exp(-np.arange(900) / 180); x[i:i + 900] += (k * .8)[:len(x) - i]
    return norm(x * np.minimum(1, tm / .5) * np.minimum(1, (d - tm) / .8)) * v
def pebble(v=1.0):
    d = .12; tm = t_(d); return norm(np.sin(2 * np.pi * 2600 * tm) * env_exp(d, .01) + bp(noise(d), 2000, 7000) * env_exp(d, .004)) * v
def laugh(d, v=1.0):   # a giant's laugh: low voiced bursts, filtered
    tm = t_(d); f = 95 + 10 * np.sin(2 * np.pi * .4 * tm); ph = np.cumsum(2 * np.pi * f / SR)
    x = sum(np.sin(k * ph) / k for k in range(1, 14)) * np.clip(np.sin(2 * np.pi * 4.3 * tm), 0, 1) ** 2 * np.minimum(1, tm / .2) * np.minimum(1, (d - tm) / .6)
    return norm(bp(x + .3 * bp(noise(d), 300, 2000) * np.clip(np.sin(2 * np.pi * 4.3 * tm), 0, 1), 80, 2500)) * v
def brush(d=.25, v=1.0):
    tm = t_(d); return norm(bp(noise(d), 2500, 9000) * np.sin(np.pi * tm / d) ** 1.2 * (.7 + .3 * np.sin(tm * 160))) * v
def shimmer(d=1.2, v=1.0):
    tm = t_(d); return norm(bp(noise(d), 5000, 11000) * np.sin(np.pi * tm / d) ** 2) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)

# ---------------------------------------------------------------- 1 (0-6.2): a far bell; the brush lays the stream; the valley is filled in
Sn('tubular_bells', 'D4', one('bell_far'), 5.0, .4, -.3, .24)
add(fx, brush(1.2), one('brush'), .05, .1); add(fx, shimmer(3.0), one('brush_fill'), .025, 0)
Sn('organ_soft', 'D3', .2, 6.2, .3, 0, .17, attack=1.2); Sn('organ_soft', 'A3', 1.2, 5.2, .28, 0, .12, attack=1.0)
for j, n in enumerate(['D4', 'A4', 'F5', 'E5', 'D5', 'A4', 'C5', 'D5', 'E5', 'A4', 'G4']): Sn('harp', n, 1.4 + j * .44, 2.2, .36, .25 - .05 * j, .28)
add(amb, wind(DUR + 1), 0, .045, -.2)
# ---------------------------------------------------------------- 2 (6.2-9.7): Israel afraid: low drone, a trembling murmur, the harp falters
add(amb, murmur(3.6), one('murmur'), .05, -.3)
Sn('organ_soft', 'D3', 6.2, 3.6, .3, 0, .16, attack=.2); Sn('organ_soft', 'E3', 6.4, 3.4, .22, 0, .08, attack=.4)
for k, n in enumerate(['A3', 'C4', 'A3', 'E4', 'D4', 'A3']): Sn('harp', n, 6.4 + k * .55, 1.2, .3, .3, .22)
# ---------------------------------------------------------------- 3 (9.7-19.1): Golias. the frame drum walks under him in .833 s beats (72 bpm); bronze
BT = 60 / 72
for k, tt in enumerate(np.arange(9.9, 19.1, BT)): Hit('frame_drum', 'large' if k % 2 == 0 else 'large_muted', tt, .5 if k % 2 == 0 else .3, -.05, .3)
for tt in at('metal'): add(fx, bronze(1, 380), tt, .06, .3)
for tt in at('giant_step'): add(fx, X.thump(.9, 48), tt, .14, 0)
Sn('organ_pedal', 'D2', 9.7, 9.4, .3, 0, .07, attack=.6)
for c, s_ in [(['D3', 'A3'], 9.7), (['C3', 'G3'], 13.0), (['A#2', 'F3'], 15.5), (['A2', 'E3'], 17.3)]:
    for n in c: Sn('organ_soft', n, s_, 2.6, .3, 0, .13, attack=.3)
for n, s, l in [('D4', 0, 1), ('F4', 1, .5), ('E4', 1.5, .5), ('D4', 2, 1.5), ('A3', 4, 1), ('C4', 5, 1), ('D4', 6, 2)]: Sn('violin', n, 10.2 + s * BT, l * BT, .45, -.15, .22, attack=.08)
# ---------------------------------------------------------------- 4 (19.1-27.2): the shepherd boy: sheep bleat before we see him (J-cut); harp and recorder on a walking grid
for i, tt in enumerate(at('bleat')): add(fx, bleat(1, [360, 420, 330][i % 3]), tt, .05, -.3 + .2 * i)
for tt in at('step'): add(fx, stepgrass(), tt, .04, -.1)
B0 = 19.2; BB = .42
pat = ['D4', 'A4', 'D5', 'A4', 'C4', 'G4', 'C5', 'G4', 'A#3', 'F4', 'A#4', 'F4', 'A3', 'E4', 'A4', 'E4']
for k, tt in enumerate(np.arange(B0, 27.2, BB)): Sn('harp', pat[k % 16], tt, .8, .32 + .06 * (k % 4 == 0), .28, .22)
for k, tt in enumerate(np.arange(B0, 27.2, BB * 2)): Hit('frame_drum', 'small', tt, .22, .1, .12)
tune = [('D5', 0, .5), ('E5', .5, .25), ('F5', .75, .5), ('G5', 1.25, .25), ('A5', 1.5, 1.0), ('G5', 2.5, .25), ('F5', 2.75, .5), ('E5', 3.25, .25), ('D5', 3.5, 1.4)]
for base in [19.6, 23.4]:
    for n, s, l in tune: Sn('recorder', n, base + s * .84, l * .84, .42, -.2, .22, attack=.04)
for c, s_ in [(['D3', 'A3'], 19.2), (['C3', 'G3'], 21.0), (['A#2', 'F3'], 22.7), (['A2', 'E3'], 24.4), (['D3', 'A3'], 25.9)]:
    for n in c: Sn('organ_soft', n, s_, 1.8, .25, 0, .1, attack=.25)
# ---------------------------------------------------------------- 5 (27.2-32.9): the king's tent (a hand chime for the frame); the armour put on and given back
Sn('hand_chimes', 'D5', 27.2, 2.6, .45, 0, .18)
add(fx, mail(.6), one('armor'), .06, .1); add(fx, mail(.7), one('armor_slide'), .07, .1); add(fx, bronze(.8, 260), one('armor_land'), .05, .1); add(fx, X.thump(.6, 70), one('armor_land'), .06, 0)
for c, s_ in [(['D3', 'F3', 'A3'], 27.2), (['G3', 'A#3', 'D4'], 29.2), (['A3', 'C4', 'E4'], 31.0)]:
    for n in c: Sn('organ_soft', n, s_, 2.0, .26, 0, .1, attack=.3)
for k in range(13): Sn('harp', ['D4', 'F4', 'A4', 'C5', 'A4', 'F4'][k % 6], 27.4 + k * .42, 1.3, .3, .25, .2)
pf = at('push_frame')[0]; add(fx, whoosh(1.2), pf, .05, 0)
for j, n in enumerate(['D4', 'E4', 'F4', 'G4', 'A4', 'C5', 'D5', 'E5', 'F5', 'A5']): Sn('harp', n, pf + .2 + j * .07, 1.6, .38, -.3 + .06 * j, .2)
# ---------------------------------------------------------------- 6 (32.9-38.5): the stream: water, five pebbles (five bells), "a sling"
add(amb, water(5.8), one('water') - .3, .06, .3)
for e in [e for e in ev if e['type'] == 'pebble']:
    add(fx, pebble(), e['t'] + .05, .05, .2); Sn('glockenspiel', ['D6', 'E6', 'F6', 'G6', 'A6'][e['i']], e['t'] + .05, 1.0, .36, .2, .1)
Sn('organ_soft', 'D3', 32.9, 5.6, .26, 0, .12, attack=.4); Sn('organ_soft', 'A3', 33.3, 5.2, .22, 0, .08, attack=.6)
for n, s, l in [('A4', 0, .6), ('D5', .6, .6), ('C5', 1.2, .3), ('A4', 1.5, 1.0), ('G4', 2.6, .5), ('A4', 3.1, 1.6)]: Sn('recorder', n, 33.4 + s, l, .38, -.2, .2, attack=.05)
add(fx, whoosh(.3), one('sling_show'), .03, .1)
# ---------------------------------------------------------------- 7 (38.5-48.3): the giant laughs; the boy answers; one held note before the run
add(fx, laugh(4.2), one('laugh'), .12, .2)
for k, tt in enumerate(np.arange(38.5, 43.6, BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .42 if k % 2 == 0 else .25, 0, .26)
for c, s_ in [(['A2', 'E3', 'A3'], 38.5), (['A#2', 'F3', 'A#3'], 40.2), (['A2', 'E3', 'A3'], 41.9)]:
    for n in c: Sn('organ_soft', n, s_, 1.8, .34, 0, .15, attack=.15)
Sn('organ_pedal', 'A1', 38.5, 5.1, .3, 0, .06, attack=.4)
# the answer: the harp alone, then the violin rises on "em nome do Senhor"
for k in range(9): Sn('harp', ['D4', 'A4', 'D5', 'F5', 'E5', 'D5', 'A4', 'F4', 'A4'][k], 43.7 + k * .36, 1.4, .34, .2, .22)
for n, s, l in [('A4', 0, .6), ('D5', .6, .9), ('E5', 1.5, .5), ('F5', 2.0, 1.2)]: Sn('violin', n, 45.6 + s, l, .5, -.15, .28, attack=.1)
sil = one('silence'); Sn('organ_soft', 'A3', sil, 48.4 - sil, .3, 0, .14, attack=.3)
# ---------------------------------------------------------------- 8 (48.3-51.1): the run, the sling: the drum doubles, a bell on every turn
for tt in at('run'): add(fx, stepgrass(1.2), tt, .06, 0)
for k, tt in enumerate(np.arange(48.5, 51.1, BT / 4)): Hit('frame_drum', 'large' if k % 4 == 0 else 'small', tt, .5 if k % 4 == 0 else .3, 0, .3)
for i, tt in enumerate(at('whirl')): add(fx, whoosh(.32), tt, .07 + .01 * i, .2 * np.sin(i)); Sn('glockenspiel', ['A5', 'C6', 'D6', 'E6', 'F6', 'A6'][min(i, 5)], tt, .6, .3, .3, .08)
for n in ['A2', 'E3', 'A3', 'C#4']: Sn('organ_soft', n, 48.4, 2.7, .3 + .02 * (n == 'C#4'), 0, .12, attack=.8)
add(fx, whoosh(.25), one('release'), .1, .3)
# ---------------------------------------------------------------- 9 (51.1-54.2): the touch: bronze rung like a bell; the gold lights; the fall; near-silence
tc = one('touch')
add(fx, bronze(1.2, 330), tc, .16, 0); Sn('tubular_bells', 'D4', tc, 4.5, .75, 0, .5); Sn('tubular_bells', 'A4', tc + .02, 4.0, .5, .2, .26)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6', 'F#6', 'A6']): Sn('glockenspiel', n, tc + .12 + j * .14, 1.2, .38, -.3 + .12 * j, .12)
Hit('frame_drum', 'large', tc, .7, 0, .4)
fl = one('fall'); add(fx, whoosh(1.3), fl, .07, -.2)
bm = one('boom'); add(fx, X.thump(1.0, 42), bm, .32, 0); add(fx, X.rumble(1.6), bm, .12, 0); Sn('timpani', 'D3', bm, 2.0, .85, 0, .5); add(fx, bronze(.7, 240), bm + .03, .06, -.1)
# ---------------------------------------------------------------- 10 (54.2-62.5): D major; the boy painted in where he was; DAVI gilded
pe = [e for e in ev if e['type'] == 'paint']
for e in pe: Sn('hand_chimes', ['D5', 'F#5', 'A5'][e['i']], e['t'], 2.4, .5, -.3 + .2 * e['i'], .22); add(fx, brush(.5), e['t'] + .2, .02, .1)
add(fx, shimmer(2.6), one('band'), .02, 0)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, 54.3, DUR - 54.3 + 2, .4, -.25 + .12 * j, .24, attack=.8)
Sn('organ_pedal', 'D2', 54.3, DUR - 54.3 + 2, .3, 0, .05, attack=.9)
for k in range(int((SDUR - 54.4) / .3)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], 54.4 + k * .3, 1.2, .34, .25, .2)
for n, s, l in [('F#5', 0, .9), ('E5', .9, .3), ('D5', 1.2, .6), ('A4', 1.8, 1.2), ('B4', 3.0, .6), ('C#5', 3.6, .6), ('D5', 4.2, 2.4)]: Sn('violin', n, 54.6 + s, l, .5, -.15, .3, attack=.08)
add(fx, whoosh(1.0), at('push_frame')[1], .04, 0)
wr = one('write'); gd = one('gild')
for k in range(5): add(fx, brush(.2), wr + .05 + k * .13, .02, -.2)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6']): Sn('glockenspiel', n, gd + j * .08, 1.8, .4, -.15 + .1 * j, .14)
Sn('tubular_bells', 'D4', gd, 4.0, .45, 0, .26); add(fx, shimmer(2.0), one('band2'), .02, 0)
for n, s_, l in [('A4', 0, .75), ('D5', .75, .75), ('E5', 1.5, .5), ('F#5', 2.0, 1.8)]: Sn('recorder', n, 59.4 + s_, l, .4, -.2, .2, attack=.05)
Sn('tubular_bells', 'D3', SDUR - 2.6, 3.0, .35, .3, .16)

# ---------------------------------------------------------------- voice
voice = np.zeros(N + PAD)
for l in WP['lines']:
    x, sr = sf.read(os.path.join(HERE, 'voice', l['id'] + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    x = hp(soxr.resample(x, sr, SR) if sr != SR else x, 80); s = int(l['f'] * SR); voice[s:s + len(x)] += x[:len(voice) - s]
voice = compress(voice, thr=.12, ratio=3.0, att=.003, rel=.12)
act = maximum_filter1d((np.abs(voice) > .01).astype(float), size=int(.25 * SR)); act = uniform_filter1d(act, size=int(.12 * SR))
vr = np.sqrt((voice[act > .5] ** 2).mean()); voice *= .12 / vr

# ---------------------------------------------------------------- mix
mus = S.room(mus, size=.55, mix=.24); fx = S.room(fx, size=.3, mix=.1)
for ch in range(2):
    mid = bp(mus[:, ch], 300, 4000, 2); mus[:, ch] = (mus[:, ch] - .35 * mid * act) * (1 - .2 * act)
    fx[:, ch] *= 1 - .15 * act
mus *= 3.2; fx *= 1.8; amb *= 1.4
mrms = np.sqrt((mus[act > .5] ** 2).mean())
print('voice over music while speaking (dB):', round(20 * np.log10(.12 / mrms), 1))
mix = (mus + fx + amb + np.stack([voice, voice], 1))[:N]
for c_ in range(2): mix[:, c_] = hp(mix[:, c_], 40)
fade = np.clip((DUR - t_(DUR)[:N]) / 1.4, 0, 1) ** 1.3; mix *= fade[:, None]
mix[:int(.003 * SR)] *= np.linspace(0, 1, int(.003 * SR))[:, None]
mix = np.stack([compress(mix[:, 0], thr=.35, ratio=2.2), compress(mix[:, 1], thr=.35, ratio=2.2)], 1)
mix = np.stack([limit(mix[:, 0]), limit(mix[:, 1])], 1).astype(np.float32)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix, SR)
open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(S.credits(sorted(USED))))
print('mix.wav', round(len(mix) / SR, 3), 's  peak', round(float(np.abs(mix).max()), 3), ' instruments:', ', '.join(sorted(USED)))

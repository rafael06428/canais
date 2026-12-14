"""Score, foley and voice for Moisés e o Mar Vermelho (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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
add = _add
TM = json.load(open(os.path.join(HERE, 'voice', 'timing.json'))); Ls = lambda i: TM[i]['s']; Le = lambda i: TM[i]['e']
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


def rumble_hooves(d, v=1.0):   # chariots: galloping hooves and wheels on sand
    tm = t_(d); x = lp(brown(d), 400) * .5
    for c in np.arange(0, d, .09): i = int((c + R.uniform(0, .03)) * SR); k = lp(noise(.06), 900) * env_exp(.06, .012); x[i:i + len(k)] += k[:len(x) - i] * R.uniform(.6, 1)
    return norm(x * np.minimum(1, tm / .4) * np.minimum(1, (d - tm) / .8)) * v
def sea(d, v=1.0):
    tm = t_(d); return norm(lp(brown(d), 900) * (.6 + .4 * np.sin(2 * np.pi * .11 * tm) ** 2) + bp(noise(d), 1500, 6000) * .12 * (.5 + .5 * np.sin(2 * np.pi * .23 * tm))) * v
def roar(d, v=1.0):   # water rising / falling as walls
    tm = t_(d); return norm(lp(brown(d), 700) * np.sin(np.pi * np.minimum(1, tm / d)) ** .7 + bp(noise(d), 800, 5000) * .4 * np.sin(np.pi * tm / d)) * v
def fire(d, v=1.0):
    tm = t_(d); x = lp(noise(d), 700) * .5
    for c in R.uniform(0, d, int(d * 6)): i = int(c * SR); k = np.exp(-np.arange(600) / 60) * R.uniform(.4, 1); x[i:i + 600] += (hp(noise(600 / SR), 2500) * k)[:len(x) - i]
    return norm(x * np.minimum(1, tm / .4) * np.minimum(1, (d - tm) / .5)) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)
BT = 60 / 76
# 1 (L1): chariots: hooves, a war drum, low organ in D aeolian
add(fx, rumble_hooves(Ls(1) + .5), 0, .12, -.2)
for k, tt in enumerate(np.arange(.3, Ls(1), BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .5 if k % 2 == 0 else .3, 0, .3)
Sn('timpani', 'D3', .3, 2.0, .7, 0, .35)
for c, s_ in [(['D3', 'A3'], .3), (['C3', 'G3'], 3.0), (['A#2', 'F3'], 5.4)]:
    for n in c: Sn('organ_soft', n, s_, 2.8, .32, 0, .14, attack=.3)
for n, s, l in [('D4', 0, 1), ('F4', 1, .5), ('E4', 1.5, .5), ('D4', 2, 1.5), ('A3', 4, 1), ('C4', 5, 1), ('D4', 6, 2)]: Sn('violin', n, .8 + s * BT, l * BT, .48, -.15, .22, attack=.08)
# the sea, under everything until the end
add(amb, sea(DUR + 1), 0, .06, .2)
add(amb, wind(DUR + 1), 0, .03, -.2)
# 2-4: fear, the people's murmur; Moses answers on the harp
add(amb, murmur(Ls(3) - Ls(1)), one('murmur'), .06, -.2)
Sn('organ_soft', 'D3', Ls(1), Ls(3) - Ls(1), .28, 0, .14, attack=.3); Sn('organ_soft', 'D#3', Ls(2), Ls(3) - Ls(2), .2, 0, .07, attack=.5)
for k in range(10): Sn('harp', ['D4', 'A4', 'D5', 'F5', 'E5', 'D5', 'A4', 'F4', 'A4', 'D4'][k], Ls(3) + k * .55, 1.4, .34, .2, .22)
for n, s, l in [('A4', 0, .8), ('D5', .8, 1.0), ('E5', 1.8, .6), ('F5', 2.4, 1.6)]: Sn('recorder', n, Ls(3) + 2.2 + s, l, .4, -.2, .2, attack=.05)
# 5: the pillar of fire moves: a whoosh, fire, bells as its gold lights the camp
add(fx, whoosh(1.4), one('pillar'), .06, 0); add(fx, fire(Ls(6) - one('pillar')), one('pillar'), .04, -.1)
for j, n in enumerate(['D5', 'F5', 'A5', 'D6']): Sn('glockenspiel', n, one('pillar') + 1.4 + j * .5, 1.4, .34, -.2 + .1 * j, .1)
Sn('organ_soft', 'F3', Ls(4), Le(4) - Ls(4) + .5, .26, 0, .12, attack=.6); Sn('organ_soft', 'A3', Ls(4) + .4, Le(4) - Ls(4), .22, 0, .08, attack=.6)
# 6: the staff, the east wind
for tt in at('staff'): Sn('hand_chimes', 'A5', tt, 2.4, .45, 0, .16)
add(amb, wind(Ls(6) - one('wind') + 1.5), one('wind'), .12, .3)
Sn('organ_pedal', 'D2', Ls(5), Ls(6) - Ls(5) + 1, .3, 0, .07, attack=.8)
# 7: the waters part: a long roar, the drum walks with the people, D dorian rising
pt = one('part'); add(fx, roar(3.2), pt, .16, 0); Sn('tubular_bells', 'D4', pt + 1.0, 4.5, .6, 0, .32)
for tt in at('step'): add(fx, X.step(.6), tt, .03, .1 * np.sin(tt * 3))
for k, tt in enumerate(np.arange(Ls(6), Le(6) + 1, BT)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .4 if k % 2 == 0 else .25, 0, .22)
for k, tt in enumerate(np.arange(Ls(6), Le(6) + 1, BT / 2)): Sn('harp', ['D4', 'A4', 'D5', 'E5', 'F5', 'E5', 'D5', 'A4'][k % 8], tt, .9, .34, .25, .2)
for n, s, l in [('D5', 0, .5), ('E5', .5, .25), ('F5', .75, .5), ('G5', 1.25, .25), ('A5', 1.5, 1.0), ('G5', 2.5, .25), ('F5', 2.75, .5), ('E5', 3.25, .25), ('D5', 3.5, 1.4)]: Sn('recorder', n, Ls(6) + .4 + s * .9, l * .9, .44, -.2, .22, attack=.04)
# 8: the chase into the sea
add(fx, rumble_hooves(Ls(8) - one('chase')), one('chase'), .12, -.1)
for k, tt in enumerate(np.arange(one('chase'), Ls(8), BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .5 if k % 2 == 0 else .32, 0, .3)
for n in ['A2', 'E3', 'A3']: Sn('organ_soft', n, one('chase'), Ls(8) - one('chase'), .32, 0, .13, attack=.4)
# 9: dawn: a far bell; the hand again; one held note
dw = one('dawn'); Sn('tubular_bells', 'A3', dw, 4.0, .4, .2, .2)
for j, n in enumerate(['A5', 'C#6', 'E6', 'A6']): Sn('glockenspiel', n, dw + .4 + j * .25, 1.4, .3, .3, .09)
Sn('organ_soft', 'A3', dw, one('collapse') - dw + .2, .3, 0, .14, attack=.3)
# 10: the sea comes back: crash, rumble, then the wheel sinks in silence
co = one('collapse'); add(fx, roar(2.0), co, .22, 0); add(fx, X.thump(1.0, 40), co + .7, .3, 0); add(fx, X.rumble(2.0), co + .5, .14, 0); Sn('timpani', 'D3', co + .7, 2.0, .85, 0, .5)
Sn('hand_chimes', 'D5', one('wheel'), 3.0, .35, .2, .12)
# 11: joy: tambourine, harp, D major; the holy card
jy = one('joy')
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, jy, DUR - jy + 2, .4, -.25 + .12 * j, .22, attack=.8)
Sn('organ_pedal', 'D2', jy, DUR - jy + 2, .3, 0, .05, attack=.9)
for k, tt in enumerate(np.arange(jy + .3, DUR - 1, BT / 2)): Hit('tambourine', None, tt, .3 if k % 2 == 0 else .18, .3, .1)
for k in range(int((DUR - jy) / .33)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], jy + k * .33, 1.2, .34, .25, .2)
for n, s, l in [('F#5', 0, .9), ('E5', .9, .3), ('D5', 1.2, .6), ('A4', 1.8, 1.2), ('B4', 3.0, .6), ('C#5', 3.6, .6), ('D5', 4.2, 2.4)]: Sn('violin', n, jy + .3 + s, l, .5, -.15, .28, attack=.08)
add(fx, whoosh(1.0), one('push_frame'), .04, 0)
wr = one('write'); gd = one('gild')
for k in range(5): add(fx, brush(.2), wr + .05 + k * .13, .02, -.2)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6']): Sn('glockenspiel', n, gd + j * .08, 1.8, .4, -.15 + .1 * j, .14)
Sn('tubular_bells', 'D4', gd, 4.0, .45, 0, .26); add(fx, shimmer(2.0), one('band'), .02, 0)
Sn('tubular_bells', 'D3', DUR - 2.6, 3.0, .35, .3, .16)

voice = np.zeros(N + PAD)
for l in TM:
    x, sr = sf.read(os.path.join(HERE, 'voice', l['id'] + '.wav'), dtype='float32')
    if x.ndim > 1: x = x.mean(1)
    x = hp(soxr.resample(x, sr, SR) if sr != SR else x, 80); s = int(l['s'] * SR); voice[s:s + len(x)] += x[:len(voice) - s]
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

"""Score, foley and voice for Daniel na cova dos leões (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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


def lion_roar(d=1.8, v=1.0, f0=95):   # a lion's roar: low voiced growl swelling, rough, with a breathy tail
    tm = t_(d); env = np.sin(np.pi * np.minimum(1, tm / d)) ** .6 * np.exp(-tm * .6); f = f0 * (1 + .25 * np.sin(np.pi * tm / d)) * (1 + .03 * np.sin(2 * np.pi * 23 * tm))
    ph = np.cumsum(2 * np.pi * f / SR); x = sum(np.sin(k * ph + k) / k ** .9 for k in range(1, 24)) * (1 + .5 * bp(noise(d), 20, 60) * 8)
    x = bp(x, 70, 1800) + bp(noise(d), 300, 2500) * .5 * env; return norm(x * env) * v
def growl(d=2.5, v=1.0): return lion_roar(d, v, 70)
def stone_slide(d=1.4, v=1.0):
    tm = t_(d); x = lp(brown(d), 500) * (.6 + .4 * np.abs(np.sin(tm * 37))) + bp(noise(d), 800, 3000) * .3; return norm(x * np.sin(np.pi * tm / d) ** .5) * v
def footstep(v=1.0):
    d = .12; return norm(lp(noise(d), 900) * env_exp(d, .02)) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)
BT = 60 / 72
NIGHT0, DAWN = one('dusk'), one('dawn')
# 1 (L1, the den): darkness, a held low organ, the roar
add(amb, wind(Ls(1) + 1, .8), 0, .04, -.2)
add(fx, lion_roar(2.2), one('roar'), .3, .15); add(fx, growl(3.0), 4.6, .14, -.3)
Sn('organ_pedal', 'D2', 0, Ls(1) + .5, .35, 0, .1, attack=.6); Sn('organ_soft', 'A2', .4, Ls(1), .28, 0, .1, attack=.8)
Sn('timpani', 'D3', one('roar') + .1, 2.4, .6, 0, .3)
for k, tt in enumerate(np.arange(3.2, Ls(1), BT)): Hit('frame_drum', 'large', tt, .35, 0, .22)
# 2-3: the court: harp in D dorian, the princes' frame drum; the seal: a bell
for k in range(int((Ls(3) - Ls(1)) / .42)): Sn('harp', ['D4', 'A4', 'C5', 'D5', 'F5', 'E5', 'D5', 'A4'][k % 8], Ls(1) + k * .42, 1.1, .3, .25, .18)
for n in ['D3', 'A3']: Sn('organ_soft', n, Ls(1), Ls(2) - Ls(1), .26, 0, .1, attack=.5)
for n in ['C3', 'G3']: Sn('organ_soft', n, Ls(2), Ls(3) - Ls(2), .26, 0, .1, attack=.5)
for k, tt in enumerate(np.arange(Ls(1) + .2, Ls(3) - .4, BT)): Hit('frame_drum', 'small' if k % 2 else 'large', tt, .28 if k % 2 else .38, 0, .16)
for tt in at('seal'): Sn('tubular_bells', 'A3', tt, 3.2, .45, 0, .2); Sn('glockenspiel', 'A5', tt + .05, 1.4, .3, .2, .08)
# 4: the window: recorder melody, three chimes for the light crossing three times
for n, s, l in [('D5', 0, .8), ('E5', .8, .4), ('F5', 1.2, .8), ('A5', 2.0, 1.2), ('G5', 3.2, .4), ('F5', 3.6, .4), ('E5', 4.0, .8), ('D5', 4.8, 1.8)]: Sn('recorder', n, Ls(3) + .4 + s, l, .42, -.2, .22, attack=.05)
for n in ['D3', 'F3', 'A3']: Sn('organ_soft', n, Ls(3), Le(3) - Ls(3) + .6, .26, 0, .1, attack=.8)
for j, tt in enumerate(at('light')): Sn('hand_chimes', ['A5', 'D6', 'F6'][j], tt + .4, 2.0, .4, -.2 + .2 * j, .13)
add(fx, X.step(.5), one('kneel') + .5, .05, .1)
# 5: they run: steps, drum faster
for tt in at('step')[:10]: add(fx, footstep(.8), tt, .06, -.1)
for k, tt in enumerate(np.arange(one('run'), Ls(5), BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .4 if k % 2 == 0 else .25, 0, .2)
# 6: sunset: organ descends, violin lament in D aeolian
for n, s_, l in [(['D3', 'A3'], Ls(5), 2.2), (['C3', 'G3'], Ls(5) + 2.2, 2.0), (['A#2', 'F3'], Ls(5) + 4.2, 2.6)]:
    for x_ in n: Sn('organ_soft', x_, s_, l + .3, .3, 0, .12, attack=.4)
for n, s, l in [('A4', 0, 1), ('G4', 1, .5), ('F4', 1.5, .5), ('E4', 2, 1), ('D4', 3, 1.5), ('C4', 4.5, .5), ('D4', 5, 1.5)]: Sn('violin', n, Ls(5) + .3 + s, l, .46, -.15, .22, attack=.08)
add(amb, wind(DUR - NIGHT0 + 1, 1.0), NIGHT0, .05, .2)
# 7: the den: Daniel lands; the lions growl; the king's blessing on the harp
add(fx, X.thump(.6, 60), one('land'), .12, 0); add(fx, growl(2.6), one('growl'), .2, .2); add(fx, growl(2.2), one('growl') + 1.6, .12, -.3)
Sn('organ_pedal', 'D2', Ls(6), Ls(7) - Ls(6), .3, 0, .08, attack=.8)
for k in range(8): Sn('harp', ['D4', 'F4', 'A4', 'D5', 'A4', 'F4', 'A4', 'D5'][k], Ls(6) + 3.4 + k * .45, 1.3, .3, .2, .18)
# 8: the stone, the seal; the long night: one held note
add(fx, stone_slide(1.4), one('stone'), .2, .1); add(fx, X.thump(.8, 50), one('stone') + 1.3, .2, 0)
Sn('organ_soft', 'D3', one('lamp'), DAWN - one('lamp'), .24, 0, .1, attack=1.0); Sn('organ_soft', 'A3', one('lamp') + .5, DAWN - one('lamp') - .8, .18, 0, .06, attack=1.0)
# 9: dawn: a far bell; running steps; the cry
Sn('tubular_bells', 'D4', DAWN, 3.5, .4, .2, .2)
for tt in at('step')[10:]: add(fx, footstep(1.0), tt, .07, 0)
for k, tt in enumerate(np.arange(DAWN, Ls(8) + 2.5, BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .42 if k % 2 == 0 else .26, 0, .2)
Sn('organ_soft', 'A3', Ls(8) + 2.5, Le(8) - Ls(8) - 2.3, .26, 0, .1, attack=.4); Sn('organ_soft', 'E3', Ls(8) + 2.5, Le(8) - Ls(8) - 2.3, .24, 0, .08, attack=.4)
# 10: silence down the shaft; Daniel answers; the angel: bells; the touch: the fullest bar, D major
ag, tc = one('angel'), one('touch')
Sn('organ_pedal', 'D2', one('descend') + .3, Ls(9) - one('descend'), .2, 0, .04, attack=1.0)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6']): Sn('glockenspiel', n, ag + j * .22, 1.6, .34, -.2 + .12 * j, .1)
Sn('tubular_bells', 'D4', tc, 5.0, .6, 0, .32); add(fx, shimmer(2.4), tc, .04, 0)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, tc, Le(9) - tc + 1.2, .36, -.25 + .12 * j, .18, attack=.5)
for k in range(int((Le(9) + 1.2 - tc) / .3)): Sn('harp', ['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5'][k % 8], tc + k * .3, 1.2, .32, .25, .18)
# 11-12: joy, the decree, the holy card
jy = Ls(10)
add(fx, stone_slide(1.0), at('stone')[1], .14, .1)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, jy, DUR - jy + 2, .38, -.25 + .12 * j, .2, attack=.8)
Sn('organ_pedal', 'D2', jy, DUR - jy + 2, .3, 0, .05, attack=.9)
for k, tt in enumerate(np.arange(one('joy'), DUR - 1, BT / 2)): Hit('tambourine', None, tt, .28 if k % 2 == 0 else .16, .3, .09)
for k in range(int((DUR - jy) / .36)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], jy + k * .36, 1.2, .32, .25, .18)
for n, s, l in [('F#5', 0, .9), ('E5', .9, .3), ('D5', 1.2, .6), ('A4', 1.8, 1.2), ('B4', 3.0, .6), ('C#5', 3.6, .6), ('D5', 4.2, 2.4), ('A5', 7.0, 1.2), ('F#5', 8.2, .6), ('D5', 8.8, 3.0)]: Sn('violin', n, jy + .3 + s, l, .48, -.15, .26, attack=.08)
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

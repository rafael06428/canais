"""Score, foley and voice for Noé e o dilúvio (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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


def thunder(d=3.2, v=1.0):
    tm = t_(d); crack = hp(noise(d), 1500) * env_exp(d, .05) * 1.2; rum = lp(brown(d), 260) * np.exp(-tm * 1.1) * (.7 + .3 * np.abs(np.sin(tm * 11)))
    return norm(crack + rum * 1.4) * v
def rainfall(d, v=1.0):
    tm = t_(d); x = bp(noise(d), 1800, 9000) * .7 + lp(noise(d), 900) * .5
    for c in R.uniform(0, d, int(d * 40)): i = int(c * SR); k = hp(noise(.02), 3000) * env_exp(.02, .003); x[i:i + len(k)] += k[:len(x) - i] * R.uniform(.3, 1)
    return norm(x * np.minimum(1, tm / 1.5) * np.minimum(1, (d - tm) / 1.5)) * v
def knock(v=1.0, f=170):   # a mallet on timber
    d = .22; tm = t_(d); return norm(np.sin(2 * np.pi * f * tm) * env_exp(d, .05) + bp(noise(d), 700, 3200) * env_exp(d, .012) * .9) * v
def creak(d=.9, v=1.0):
    tm = t_(d); f = 210 + 90 * np.sin(np.pi * tm / d); ph = np.cumsum(2 * np.pi * f / SR); x = np.sign(np.sin(ph)) * (.5 + .5 * np.abs(np.sin(tm * 63)))
    return norm(bp(x, 300, 2500) * np.sin(np.pi * tm / d)) * v
def trumpet(d=1.1, v=1.0):   # an elephant
    tm = t_(d); f = 420 + 200 * np.sin(np.pi * np.minimum(1, tm / (d * .6))) ; f *= 1 + .02 * np.sin(2 * np.pi * 9 * tm); ph = np.cumsum(2 * np.pi * f / SR)
    x = sum(np.sin(k * ph) / k for k in range(1, 12)) + .4 * bp(noise(d), 800, 3000); return norm(bp(x, 350, 3500) * np.sin(np.pi * tm / d) ** .6) * v
def flaps(d=1.0, v=1.0, rate=7.5):
    x = np.zeros(int(d * SR) + SR)
    for c in np.arange(0, d, 1 / rate): k = brush(.09, 1.0); i = int(c * SR); x[i:i + len(k)] += k[:len(x) - i] * (1 - c / d * .5)
    return norm(x[:int(d * SR)]) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)
BT = 60 / 72
GOD, BUILD, SHUT_, STORM, RISE, CLEAR, SIL, EVE, LEAF, ALT, PR = one('voice_of_god'), one('build'), one('door_shut'), one('storm'), one('flood'), one('clear'), one('silence'), one('evening'), one('leaf'), one('altar_fire'), one('promise')
# 1 (hook): the burning city at night; one man
add(fx, fire(Ls(1) + 1, 1.0), 0, .12, -.4); add(amb, wind(Ls(1) + 2, .8), 0, .045, .2)
Sn('organ_pedal', 'D2', 0, Ls(1) + .3, .35, 0, .1, attack=.4); Sn('organ_soft', 'A2', .2, 2.6, .28, 0, .1, attack=.6)
Sn('timpani', 'D3', .05, 2.4, .5, 0, .26)
for k, tt in enumerate(np.arange(.4, 2.6, BT)): Hit('frame_drum', 'large', tt, .35, 0, .2)
Sn('hand_chimes', 'A5', one('light') + .1, 2.4, .4, .1, .14); Sn('organ_soft', 'D3', one('light'), Ls(1) - one('light') + .4, .28, 0, .1, attack=.6); Sn('organ_soft', 'F3', one('light') + .3, Ls(1) - one('light'), .24, 0, .08, attack=.6)
# 2: God speaks: a bell, a held chord, the light
Sn('tubular_bells', 'D4', GOD, 4.0, .5, 0, .26); add(fx, shimmer(2.6), GOD, .04, 0)
for j, n in enumerate(['D3', 'A3', 'D4', 'F4']): Sn('organ_soft', n, GOD, Ls(2) - GOD, .3, -.2 + .12 * j, .13, attack=.9)
for k in range(10): Sn('harp', ['D4', 'F4', 'A4', 'D5', 'E5', 'D5', 'A4', 'F4', 'A4', 'D5'][k], GOD + 1.0 + k * .45, 1.3, .26, .2, .15)
add(fx, X.step(.5), one('kneel') + .5, .05, 0)
# 3: building: mallets on timber, drum, busy harp
for j, tt in enumerate(at('hammer')): add(fx, knock(R.uniform(.7, 1), [170, 210, 150][j % 3]), tt, .1, [-.4, .1, .4][j % 3])
for k, tt in enumerate(np.arange(BUILD + .3, Ls(3) - .3, BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .36 if k % 2 == 0 else .22, 0, .16)
for k in range(int((Ls(3) - BUILD) / .3)): Sn('harp', ['D4', 'A4', 'C5', 'D5', 'F5', 'E5', 'D5', 'A4'][k % 8], BUILD + k * .3, 1.0, .28, .25, .16)
for n, a, b in [(['D3', 'A3'], Ls(2), Ls(2) + 3.4), (['C3', 'G3'], Ls(2) + 3.4, Ls(3))]:
    for x_ in n: Sn('organ_soft', x_, a, b - a + .3, .26, 0, .1, attack=.4)
Sn('glockenspiel', 'D6', at('gild')[0], 1.6, .3, .1, .08)
# 4: two by two: steps, a bleat, an elephant, a lion; recorder tune
for tt in at('step'): add(fx, footstep(.8), tt, .05, .2)
add(fx, bleat(1, 380), Ls(3) + 4.6, .06, .3); add(fx, bleat(1, 330), Ls(3) + 5.3, .05, .35); add(fx, trumpet(1.1), Ls(3) + 3.4, .06, .4); add(fx, growl(1.4), Ls(3) + 1.8, .08, .3)
for n, s, l in [('D5', 0, .6), ('E5', .6, .3), ('F5', .9, .6), ('G5', 1.5, .3), ('A5', 1.8, .9), ('G5', 2.7, .3), ('F5', 3.0, .6), ('E5', 3.6, .6), ('D5', 4.2, .9), ('C5', 5.1, .3), ('D5', 5.4, 1.6)]: Sn('recorder', n, Ls(3) + .3 + s, l, .4, -.2, .2, attack=.05)
for n in ['D3', 'A3']: Sn('organ_soft', n, Ls(3), Le(3) - Ls(3) + .4, .24, 0, .09, attack=.6)
for k, tt in enumerate(np.arange(Ls(3) + .2, Le(3), BT)): Hit('tambourine', None, tt, .18, .3, .05)
# 5: the Lord shut the door
add(fx, creak(.9), at('door_swing')[0], .1, .2); add(fx, X.thump(.9, 48), SHUT_, .32, 0)
Sn('tubular_bells', 'D3', SHUT_, 4.5, .55, 0, .3); Sn('timpani', 'D2', SHUT_, 3.0, .6, 0, .3); Sn('organ_pedal', 'D2', SHUT_, STORM - SHUT_ + .6, .3, 0, .08, attack=.2)
# 6-7: the storm: thunder, rain, the fountains, the water rising; low organ, violin lament
add(amb, wind(DUR - STORM, 1.0)[:int((CLEAR + 3 - STORM) * SR)], STORM, .07, -.2)
add(amb, rainfall(CLEAR + 1.5 - one('rain'), 1.0), one('rain'), .1, .1)
for tt in at('thunder'): add(fx, thunder(3.4, 1.0), tt, .32, R.uniform(-.4, .4))
add(fx, roar(3.0), one('fountains'), .16, -.2); add(amb, sea(CLEAR + 12 - RISE, 1.0), RISE, .12, 0)
Sn('organ_pedal', 'D2', STORM, CLEAR - STORM, .34, 0, .1, attack=1.2); Sn('organ_soft', 'A2', STORM + 1, CLEAR - STORM - 1, .28, 0, .08, attack=1.2)
for k, tt in enumerate(np.arange(STORM + 1.2, CLEAR - .5, BT)): Hit('frame_drum', 'large', tt, .3 + .1 * (k % 4 == 0), 0, .16)
for tt in at('thunder'): Sn('timpani', 'D2', tt, 2.6, .55, 0, .26)
for n, s, l in [('A4', 0, 1.2), ('G4', 1.2, .6), ('F4', 1.8, .6), ('E4', 2.4, 1.2), ('D4', 3.6, 1.8), ('F4', 5.4, .6), ('E4', 6.0, .6), ('D4', 6.6, 1.2), ('C4', 7.8, .6), ('A3', 8.4, 2.4)]: Sn('violin', n, Ls(5) + 1.0 + s, l, .44, -.15, .2, attack=.1)
for n, s, l in [('D5', 0, 1.2), ('C5', 1.2, .6), ('A4', 1.8, 1.8), ('G4', 3.6, .6), ('F4', 4.2, .6), ('E4', 4.8, 1.2)]: Sn('violin', n, Ls(6) + .3 + s, l, .4, .15, .18, attack=.1)
# 8: God remembered Noah: the wind, the water goes down; light returns: the organ opens; the ark rests: a bell
add(fx, whoosh(2.0), one('wind'), .08, .3); add(amb, wind(6.0, 1.0), one('wind'), .07, .3)
for j, n in enumerate(['D3', 'A3', 'D4', 'E4']): Sn('organ_soft', n, CLEAR + .3, SIL - CLEAR - .2, .3, -.2 + .12 * j, .12, attack=1.0)
for k in range(int((SIL - CLEAR - 1) / .42)): Sn('harp', ['D4', 'E4', 'A4', 'D5', 'E5', 'A4', 'D5', 'E5'][k % 8], CLEAR + 1 + k * .42, 1.2, .26, .2, .14)
add(fx, X.thump(.8, 55), one('rest'), .22, 0); Sn('tubular_bells', 'A3', one('rest'), 3.5, .45, 0, .22)
# 9 (peak): silence; the dove's wings; evening: a recorder alone; the leaf: bells and the full chord in D major
add(fx, flaps(1.2, 1.0), at('flutter')[0], .06, -.2); add(fx, flaps(1.0, .8, 6), at('flutter')[1] - .7, .05, .1)
Sn('organ_soft', 'D3', SIL + .4, EVE - SIL, .2, 0, .06, attack=1.2)
for n, s, l in [('A4', 0, .8), ('D5', .8, .8), ('E5', 1.6, .4), ('F#5', 2.0, 1.2), ('E5', 3.2, .4), ('D5', 3.6, 1.0)]: Sn('recorder', n, EVE + .2 + s, l, .4, -.1, .22, attack=.06)
for n in ['D3', 'A3']: Sn('organ_soft', n, EVE, LEAF - EVE, .24, 0, .08, attack=.8)
Sn('tubular_bells', 'D4', LEAF, 5.0, .6, 0, .32); add(fx, shimmer(2.4), LEAF, .05, 0)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6']): Sn('glockenspiel', n, LEAF + j * .2, 1.8, .36, -.2 + .12 * j, .12)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, LEAF, Ls(9) - LEAF + .5, .34, -.25 + .12 * j, .16, attack=.6)
for k in range(int((Ls(9) - LEAF) / .3)): Sn('harp', ['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5'][k % 8], LEAF + .2 + k * .3, 1.2, .3, .25, .17)
# 10: out of the ark; stones laid; the altar fire
add(fx, creak(.8), at('door_swing')[1], .08, .2)
for k in range(14): add(fx, footstep(.7), at('procession')[1] + k * .34, .045, .3)
add(fx, bleat(1, 360), at('procession')[1] + 3.6, .05, .4)
for k in range(6): add(fx, pebble(.9), one('stones') + k * .27, .07, .2)
add(fx, fire(DUR - ALT, .9), ALT, .08, .3)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4']): Sn('organ_soft', n, Ls(9) - .3, PR - Ls(9) + .5, .3, -.2 + .12 * j, .12, attack=.8)
for k in range(int((PR - Ls(9)) / .36)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], Ls(9) + k * .36, 1.2, .3, .25, .17)
# 11: the promise; the holy card
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, PR, DUR - PR + 2, .38, -.25 + .12 * j, .2, attack=.8)
Sn('organ_pedal', 'D2', PR, DUR - PR + 2, .3, 0, .06, attack=.9)
for k in range(int((DUR - PR) / .36)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], PR + k * .36, 1.2, .32, .25, .18)
for n, s, l in [('F#5', 0, .9), ('E5', .9, .3), ('D5', 1.2, .6), ('A4', 1.8, 1.2), ('B4', 3.0, .6), ('C#5', 3.6, .6), ('D5', 4.2, 2.4), ('A5', 7.0, 1.2), ('F#5', 8.2, .6), ('D5', 8.8, 2.6)]: Sn('violin', n, PR + .3 + s, l, .46, -.15, .24, attack=.08)
add(fx, whoosh(1.0), one('push_frame'), .04, 0)
wr = one('write'); gd = at('gild')[-1]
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

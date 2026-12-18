"""Score, foley and voice for Jonas e o grande peixe (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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

def deepsea(d, v=1.0):   # the deep: a low pressure hum, slow
    tm = t_(d); return norm(lp(brown(d), 170) * (.7 + .3 * np.sin(2 * np.pi * .13 * tm)) + .15 * bp(noise(d), 200, 600) * (.5 + .5 * np.sin(2 * np.pi * .31 * tm))) * v
def bubbles(d, v=1.0, rate=7):
    x = np.zeros(int(d * SR) + SR)
    for c in R.uniform(0, d, int(d * rate)):
        n = int(R.uniform(.03, .08) * SR); f0 = R.uniform(350, 900); tt = np.arange(n) / SR; k = np.sin(2 * np.pi * (f0 * tt + f0 * 4 * tt ** 2)) * np.exp(-tt * 38); i = int(c * SR); x[i:i + n] += k * R.uniform(.3, 1)
    return norm(x[:int(d * SR)]) * v
def heart(v=1.0):   # the heart of the fish
    d = .9; x = np.zeros(int(d * SR))
    for o, a in [(0, 1), (.26, .7)]: i = int(o * SR); n = int(.3 * SR); tt = np.arange(n) / SR; x[i:i + n] += a * np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 16)
    return norm(x) * v
def whale(d=2.2, v=1.0, f0=78):   # the voice of the great fish: a long low call
    tm = t_(d); f = f0 * (1 + .5 * np.sin(np.pi * tm / d) ** 2) * (1 + .012 * np.sin(2 * np.pi * 5 * tm)); ph = np.cumsum(2 * np.pi * f / SR); x = sum(np.sin(k * ph) / k ** 1.3 for k in range(1, 9)); return norm(x * np.sin(np.pi * tm / d) ** .8) * v
def splash(d=1.6, v=1.0):
    tm = t_(d); return norm(lp(noise(d), 500) * env_exp(d, .08) * 1.6 + bp(noise(d), 700, 7000) * np.minimum(1, tm / .03) * np.exp(-tm * 3.2)) * v
def rattle(d, v=1.0):   # stones shaken in a bowl
    x = np.zeros(int(d * SR) + SR)
    for c in np.arange(0, d, .055): k = pebble(1.0); i = int((c + R.uniform(0, .02)) * SR); x[i:i + len(k)] += k * R.uniform(.4, 1)
    return norm(x[:int(d * SR)]) * v
def rip(d=.7, v=1.0):
    tm = t_(d); return norm(bp(noise(d), 900, 7000) * (np.sin(tm * 420) > 0) * np.sin(np.pi * tm / d)) * v
def snore(v=1.0):
    d = 1.3; tm = t_(d); return norm(bp(brown(d), 90, 700) * (1 + .8 * np.sign(np.sin(2 * np.pi * 27 * tm))) * np.sin(np.pi * tm / d) ** 2) * v
def coin(v=1.0):
    d = .5; tm = t_(d); return norm(sum(np.sin(2 * np.pi * f * tm) * np.exp(-tm * q) for f, q in [(3100, 14), (4720, 18), (6900, 24)])) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)
BT = 60 / 76
FLEE, GOD, CITY, TURN, RUN, SAIL, STORM, HIT, CRY, HOLD, SHAKE, LEAP, CAUGHT, SAYS, ABYSS, LIFT, CAST, SPL, CALM, KNE, SINK, EYE, RISE, SNAP, BEL, PRAY, WEED, RAY, SALV, QUIET, SPEAK, RACE, JUMP, LAND, GETUP, GATE, WIDE, CARD = [one(k) for k in ['flee', 'god', 'city', 'turn', 'run', 'sail', 'storm', 'hit', 'cry', 'hold', 'shake', 'leap', 'caught', 'says', 'abyss', 'lift', 'cast', 'splash', 'calm', 'kneel', 'sink', 'eye', 'rise', 'snap', 'belly', 'pray', 'weed', 'ray', 'salvation', 'quiet', 'speak', 'race', 'jump', 'land', 'getup', 'gate', 'wide', 'push_frame']]
# 1 (hook): the deep, the great fish, a man inside
add(amb, deepsea(FLEE + .6, 1.0), 0, .16, 0); add(fx, bubbles(FLEE + .2, 1.0), 0, .05, .2); add(fx, whale(2.4, 1.0), .05, .13, -.2)
for tt in [.1, 1.1, 2.1]: add(fx, heart(1.0), tt, .2, 0)
Sn('tubular_bells', 'D3', .02, 3.6, .5, 0, .26); Sn('organ_pedal', 'D2', 0, FLEE + .2, .32, 0, .1, attack=.1); Sn('organ_soft', 'A2', .1, FLEE, .28, 0, .1, attack=.4); Sn('organ_soft', 'F3', .6, FLEE - .6, .24, .1, .08, attack=.5)
Hit('frame_drum', 'large', .02, .6, 0, .26)
for k, tt in enumerate(np.arange(FLEE, GOD - .4, BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .34 if k % 2 == 0 else .22, 0, .17); add(fx, stepgrass(.8), tt, .05, .1)
for k in range(int((GOD - FLEE - .3) / (BT / 2))): Sn('harp', ['D4', 'F4', 'A4', 'C5', 'A4', 'G4', 'F4', 'E4'][k % 8], FLEE + k * BT / 2, 1.0, .28, .2, .16)
# 2: the word of God: a bell, the held chord; Nineveh; then he turns and runs
Sn('tubular_bells', 'D4', GOD, 4.0, .5, 0, .28); add(fx, shimmer(2.4), GOD + .2, .035, 0)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4']): Sn('organ_soft', n, GOD, TURN - GOD, .32, -.2 + .12 * j, .14, attack=.6)
for k in range(8): Sn('harp', ['D4', 'F#4', 'A4', 'D5', 'F#5', 'D5', 'A4', 'F#4'][k], GOD + .6 + k * .42, 1.3, .26, .2, .15)
for j, n in enumerate(['D5', 'A5']): Sn('glockenspiel', n, CITY + .25 + j * .25, 1.6, .3, .1, .09)
Hit('frame_drum', 'large', TURN, .5, 0, .22)
for k, tt in enumerate(np.arange(RUN, STORM - .6, BT / 2)): Hit('frame_drum', 'large' if k % 4 == 0 else 'small', tt, .36 if k % 4 == 0 else .22, 0, .16); Hit('tambourine', None, tt, .16, .3, .045)
for n, s, l in [('A4', 0, .4), ('D5', .4, .4), ('C5', .8, .2), ('A4', 1.0, .4), ('G4', 1.4, .4), ('A4', 1.8, .8), ('F4', 2.6, .4), ('G4', 3.0, .4), ('A4', 3.4, .8), ('D4', 4.2, 1.4)]: Sn('recorder', n, RUN + .1 + s, l, .38, -.2, .19, attack=.05)
for n, a, b in [(['D3', 'A3'], RUN, RUN + 3), (['C3', 'G3'], RUN + 3, STORM)]:
    for x_ in n: Sn('organ_soft', x_, a, b - a + .2, .24, 0, .09, attack=.4)
for k in range(int((STORM - RUN - .4) / (BT / 2))): Sn('harp', ['D4', 'A4', 'D5', 'C5', 'A4', 'G4', 'F4', 'A4'][k % 8], RUN + k * BT / 2, .9, .26, .25, .14)
for tt in at('step')[:5]: add(fx, stepgrass(1.0), tt, .07, .1)
for tt in at('coin'): add(fx, coin(1.0), tt, .05, .1)
for tt in at('plank'): add(fx, knock(.6, 130), tt, .06, .15)
add(amb, sea(STORM - SAIL + 4, 1.0), SAIL - 2, .075, .1); add(fx, whoosh(1.2), SAIL, .07, 0); add(fx, creak(.8), SAIL + .5, .04, -.2)
# 3-6: the storm: wind, rain, thunder, timber; low organ, violin lament, drum
add(amb, wind(CALM + 1.4 - STORM, 1.0), STORM - .3, .12, -.2); add(amb, sea(CALM + 1.6 - STORM, 1.0), STORM, .16, .1); add(amb, rainfall(CALM + 1.0 - HIT + 1, 1.0), HIT - .6, .085, .1)
for tt in at('thunder'): add(fx, thunder(3.4, 1.0), tt, .3, R.uniform(-.4, .4)); Sn('timpani', 'D2', tt, 2.4, .5, 0, .24)
add(fx, splash(1.5), HIT, .14, -.2); add(fx, splash(1.8), one('wave'), .18, .3); add(fx, rip(.8), one('tear'), .09, 0)
for k in range(7): add(fx, creak(.8, 1.0), HIT + .6 + k * 2.6, .045, [-.3, .3][k % 2])
Sn('tubular_bells', 'D3', STORM, 3.5, .5, 0, .26); Sn('organ_pedal', 'D2', STORM, HOLD - STORM, .34, 0, .1, attack=.8); Sn('organ_soft', 'A2', STORM + .6, HOLD - STORM - .6, .28, 0, .09, attack=1)
for k, tt in enumerate(np.arange(STORM + .8, HOLD - .2, BT)): Hit('frame_drum', 'large', tt, .34 + .12 * (k % 4 == 0), 0, .19)
for n, s, l in [('A4', 0, 1.0), ('G4', 1.0, .5), ('F4', 1.5, .5), ('E4', 2.0, 1.0), ('F4', 3.0, .5), ('D4', 3.5, 1.5), ('A4', 5.4, .8), ('Bb4', 6.2, .4), ('A4', 6.6, .8), ('G4', 7.4, .4), ('F4', 7.8, .4), ('E4', 8.2, 1.2)]: Sn('violin', n, HIT + .2 + s, l, .46, -.15, .21, attack=.08)
for tt in at('throw'): add(fx, whoosh(.5), tt, .05, .2)
for tt in at('plop'): add(fx, splash(.9), tt, .1, .35)
# the hold: everything drops, the sea outside the planks, he sleeps
add(amb, deepsea(SHAKE - HOLD, 1.0), HOLD, .12, 0)
for k in range(2): add(fx, snore(1.0), HOLD + .1 + k * 1.45, .08, 0)
for n, s, l in [('D4', .1, .7), ('F4', .8, .7), ('E4', 1.5, 1.2)]: Sn('recorder', n, HOLD + s, l, .3, -.1, .15, attack=.1)
Sn('organ_soft', 'D3', HOLD, SHAKE - HOLD, .2, 0, .07, attack=.4)
# the lots
add(fx, rattle(LEAP - SHAKE, 1.0), SHAKE, .1, -.1); Sn('organ_soft', 'A2', SHAKE, SAYS - SHAKE, .3, 0, .1, attack=.4); Sn('organ_soft', 'Bb2', SHAKE, SAYS - SHAKE, .22, 0, .07, attack=.4)
for k in range(6): Hit('frame_drum', 'small', LEAP - .9 + k * .15, .15 + .05 * k, 0, .14)
add(fx, shimmer(.9), LEAP, .04, .1); Sn('hand_chimes', 'A5', LEAP + .1, 1.6, .36, .1, .12); Sn('tubular_bells', 'A3', CAUGHT, 3.2, .5, .1, .28); Sn('glockenspiel', 'D6', CAUGHT, 1.6, .36, .1, .11)
for n, s, l in [('D4', 0, 1.2), ('F4', 1.2, .6), ('A4', 1.8, 1.4), ('G4', 3.2, .6), ('F4', 3.8, 1.0)]: Sn('violin', n, SAYS + .1 + s, l, .4, -.1, .18, attack=.12)
for j, n in enumerate(['D3', 'F3', 'A3']): Sn('organ_soft', n, SAYS, SPL - SAYS, .26, -.15 + .15 * j, .1, attack=.8)
add(amb, deepsea(LIFT - ABYSS + .4, 1.0), ABYSS, .18, 0); add(fx, whale(2.0, 1.0, 66), ABYSS + .4, .14, 0)
for k, tt in enumerate(np.arange(LIFT, CAST, BT / 2)): Hit('frame_drum', 'large', tt, .34 + .06 * k, 0, .22)
add(fx, whoosh(1.2), CAST, .1, .2); add(fx, splash(2.0), SPL, .34, .2); add(fx, X.thump(.9, 48), SPL, .24, .1); Sn('timpani', 'D2', SPL, 3.0, .65, 0, .3)
# 7: the calm: one held note and a ring of bells
Sn('tubular_bells', 'D4', CALM + .1, 5.0, .5, 0, .28); add(fx, shimmer(2.2), CALM + .1, .035, 0)
for j, n in enumerate(['D5', 'A5', 'D6']): Sn('hand_chimes', n, CALM + .2 + j * .4, 2.2, .3, -.3 + .3 * j, .11)
Sn('organ_soft', 'D3', CALM + .6, SINK - CALM - .4, .22, 0, .08, attack=1.0); Sn('organ_soft', 'A3', CALM + 1.0, SINK - CALM - .8, .2, .1, .07, attack=1.0)
add(amb, sea(SINK - CALM, .8), CALM, .035, 0)
# 8: he sinks; the eye; the great fish rises; the jaws
add(amb, deepsea(BEL - SINK + .6, 1.0), SINK, .18, 0); add(fx, bubbles(EYE - SINK + 1.6, 1.0, 10), SINK, .07, .1)
Sn('organ_pedal', 'D2', SINK, SNAP - SINK, .34, 0, .1, attack=.8)
for n, s, l in [('A4', 0, .7), ('F4', .7, .7), ('D4', 1.4, 1.0)]: Sn('violin', n, SINK + .2 + s, l, .34, .1, .16, attack=.12)
add(fx, whale(1.6, 1.0, 60), EYE, .16, -.1); Sn('tubular_bells', 'D3', EYE, 3.0, .5, 0, .26)
for k, tt in enumerate(np.linspace(0, 1, 9) ** .7 * (SNAP - RISE - .15) + RISE): Hit('frame_drum', 'large', tt, .3 + .07 * k, 0, .26)
add(fx, roar(SNAP - RISE + .2), RISE, .16, -.1); add(fx, X.thump(1.0, 42), SNAP, .4, 0); add(fx, knock(1.0, 95), SNAP, .16, 0); Sn('timpani', 'D2', SNAP, 2.6, .75, 0, .34)
for j, tt in enumerate(at('sun')): Sn('glockenspiel', ['D5', 'E5', 'F5'][j], tt + .06, 1.4, .34, -.2, .12)
for j, tt in enumerate(at('moon')): Sn('hand_chimes', ['A4', 'B4', 'C5'][j], tt + .02, 1.4, .34, .25, .13)
Sn('organ_soft', 'D3', SNAP + .7, BEL - SNAP - .4, .22, 0, .08, attack=.5)
# 9: the belly: the heart, the prayer; each rib a bell; he is answered
add(amb, deepsea(QUIET - BEL, 1.0), BEL, .13, 0)
for k, tt in enumerate(np.arange(BEL + .1, PRAY, 1.1)): add(fx, heart(1.0), tt, .22, 0)
add(fx, bubbles(PRAY - BEL, .8, 3), BEL, .03, -.2)
Sn('organ_soft', 'D3', BEL, PRAY - BEL + .2, .22, 0, .08, attack=.8); Sn('organ_soft', 'F3', BEL + .6, PRAY - BEL - .4, .18, 0, .06, attack=.8)
for n, s, l in [('D4', 0, .8), ('E4', .8, .4), ('F4', 1.2, 1.0), ('E4', 2.2, .7)]: Sn('recorder', n, BEL + .3 + s, l, .32, -.1, .17, attack=.08)
ribs = sorted(at('rib')); scale = ['D4', 'E4', 'F#4', 'A4', 'B4', 'D5', 'E5', 'F#5', 'A5']
for j, tt in enumerate(ribs): Sn('hand_chimes', scale[j], tt, 2.0, .4, -.4 + .1 * j, .15); Sn('glockenspiel', scale[min(j + 2, 8)], tt + .02, 1.4, .26, .4 - .1 * j, .06)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4']): Sn('organ_soft', n, PRAY + .3, WEED - PRAY, .28, -.2 + .12 * j, .12, attack=.8)
# 10: the weeds (it darkens), then the ray, and the fullest bar: salvation
Sn('organ_soft', 'B2', WEED, RAY - WEED, .28, 0, .1, attack=.4); Sn('organ_soft', 'F#3', WEED, RAY - WEED, .24, 0, .08, attack=.4); add(fx, bubbles(RAY - WEED, 1.0, 8), WEED, .05, .1)
for n, s, l in [('F#4', 0, .9), ('E4', .9, .5), ('D4', 1.4, 1.2)]: Sn('violin', n, WEED + .1 + s, l, .38, -.1, .18, attack=.1)
Sn('tubular_bells', 'A3', RAY + .15, 4.0, .5, 0, .28); add(fx, shimmer(2.6), RAY + .2, .045, 0)
for j, n in enumerate(['G2', 'D3', 'B3', 'D4']): Sn('organ_soft', n, RAY, SALV - RAY + .1, .32, -.2 + .12 * j, .14, attack=.7)
for k in range(int((SALV - RAY) / .24)): Sn('harp', ['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'G5', 'D5', 'B4', 'G4', 'A4', 'C#5'][k % 12], RAY + .2 + k * .24, 1.2, .3, .25, .17)
Sn('tubular_bells', 'D4', SALV + .1, 5.0, .62, 0, .34); Sn('timpani', 'D3', SALV + .1, 3.0, .5, 0, .24)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']): Sn('organ_soft', n, SALV, QUIET + .3 - SALV, .38, -.3 + .12 * j, .18, attack=.3)
for k in range(int((QUIET - SALV) / .24)): Sn('harp', ['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5'][k % 8], SALV + .1 + k * .24, 1.2, .32, .25, .18)
for n, s, l in [('A4', 0, .4), ('D5', .4, .7), ('F#5', 1.1, 1.3)]: Sn('violin', n, SALV + .1 + s, l, .46, -.15, .22, attack=.08)
add(amb, deepsea(JUMP - QUIET, 1.0), QUIET, .13, 0)
# 11: he spoke to the fish: near silence, a bell; the race; out of the sea
Sn('tubular_bells', 'D4', SPEAK + .45, 3.6, .5, 0, .28); add(fx, shimmer(1.2), SPEAK + .35, .035, 0); add(fx, whale(1.5, 1.0, 84), SPEAK + .8, .14, 0); Sn('organ_soft', 'A2', SPEAK, RACE - SPEAK, .24, 0, .08, attack=.5)
for k, tt in enumerate(np.arange(RACE, JUMP - .05, .13)): Hit('frame_drum', 'large', tt, .3 + .06 * k, 0, .24)
add(fx, roar(1.4), RACE, .16, .2); add(fx, splash(2.6), JUMP - .12, .36, .1); add(fx, X.thump(.8, 50), JUMP - .1, .22, 0); Sn('timpani', 'D3', JUMP - .1, 2.4, .6, 0, .28)
add(fx, whoosh(1.1), JUMP + .1, .1, -.2); add(fx, X.thump(.7, 70), LAND, .22, -.1); add(fx, splash(1.6), LAND + .5, .12, .4)
for j, n in enumerate(['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5']): Sn('harp', n, JUMP + .05 + j * .09, 1.6, .36, -.2 + .08 * j, .2)
for j, n in enumerate(['D3', 'A3', 'F#4']): Sn('organ_soft', n, JUMP, GETUP - JUMP, .28, -.1 + .1 * j, .11, attack=.2)
add(amb, sea(DUR - LAND, 1.0), LAND - .6, .055, .4)
# 12: he rose and went; the gate; the whole painting; the holy card
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4']): Sn('organ_soft', n, GETUP, WIDE - GETUP + .2, .3, -.2 + .12 * j, .12, attack=.8)
for k in range(int((WIDE - GETUP) / (BT / 2))): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'E5', 'D5', 'B4', 'A4'][k % 8], GETUP + k * BT / 2, 1.1, .3, .25, .17)
for k, tt in enumerate(np.arange(one('getup') + 1.4, WIDE, BT / 2)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, .32 if k % 2 == 0 else .2, 0, .15)
for tt in at('step')[5:]: add(fx, stepgrass(.9), tt, .06, -.1)
for n, s, l in [('A4', 0, .4), ('D5', .4, .6), ('E5', 1.0, .3), ('F#5', 1.3, 1.2)]: Sn('recorder', n, GETUP + .9 + s, l, .38, -.2, .19, attack=.05)
Sn('glockenspiel', 'A5', GATE + .2, 1.6, .34, -.2, .12); add(fx, creak(.7), GATE, .04, -.3)
for j, n in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4']): Sn('organ_soft', n, WIDE, DUR - WIDE + 2, .38, -.25 + .12 * j, .2, attack=.6)
Sn('organ_pedal', 'D2', WIDE, DUR - WIDE + 2, .3, 0, .06, attack=.9); Sn('tubular_bells', 'D4', WIDE, 4.0, .5, 0, .28)
for k in range(int((DUR - WIDE) / .33)): Sn('harp', ['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'][k % 8], WIDE + k * .33, 1.2, .32, .25, .18)
for n, s, l in [('F#5', 0, .8), ('E5', .8, .3), ('D5', 1.1, .6), ('A4', 1.7, .9), ('B4', 2.6, .5), ('C#5', 3.1, .5), ('D5', 3.6, 2.4)]: Sn('violin', n, WIDE + .2 + s, l, .46, -.15, .24, attack=.08)
add(fx, whoosh(1.0), CARD, .04, 0)
wr = one('write'); gd = at('gild')[-1]
for k in range(5): add(fx, brush(.2), wr + .05 + k * .13, .02, -.2)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6']): Sn('glockenspiel', n, gd + j * .08, 1.8, .4, -.15 + .1 * j, .14)
Sn('tubular_bells', 'D4', gd, 4.0, .45, 0, .26); add(fx, shimmer(1.6), one('band'), .02, 0)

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

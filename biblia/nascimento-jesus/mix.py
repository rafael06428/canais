"""Score, foley and voice for O nascimento de Jesus (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
import os, sys, json
HERE = os.path.dirname(os.path.abspath(__file__)); LIB = os.environ.get('LIB') or os.path.abspath(os.path.join(HERE, '../..')); sys.path.insert(0, LIB)
import numpy as np, soundfile as sf, soxr
from scipy.ndimage import maximum_filter1d, uniform_filter1d
from core.audio import sampler as S, sfx as X
from core.audio.sfx import SR, add as _add, limit, noise, bp, lp, hp, env_exp, t_, norm, whoosh, brown, compress

X._rng = np.random.default_rng(13); S.seed(13); R = np.random.default_rng(5)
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


def fire(d, v=1.0):
    tm = t_(d); x = lp(noise(d), 700) * .5
    for c in R.uniform(0, d, int(d * 6)): i = int(c * SR); k = np.exp(-np.arange(600) / 60) * R.uniform(.4, 1); x[i:i + 600] += (hp(noise(600 / SR), 2500) * k)[:len(x) - i]
    return norm(x * np.minimum(1, tm / .4) * np.minimum(1, (d - tm) / .5)) * v


def footstep(v=1.0):
    d = .12; return norm(lp(noise(d), 900) * env_exp(d, .02)) * v
def knock(v=1.0, f=170):   # a mallet on timber
    d = .22; tm = t_(d); return norm(np.sin(2 * np.pi * f * tm) * env_exp(d, .05) + bp(noise(d), 700, 3200) * env_exp(d, .012) * .9) * v
def creak(d=.9, v=1.0):
    tm = t_(d); f = 210 + 90 * np.sin(np.pi * tm / d); ph = np.cumsum(2 * np.pi * f / SR); x = np.sign(np.sin(ph)) * (.5 + .5 * np.abs(np.sin(tm * 63)))
    return norm(bp(x, 300, 2500) * np.sin(np.pi * tm / d)) * v
def flaps(d=1.0, v=1.0, rate=7.5):
    x = np.zeros(int(d * SR) + SR)
    for c in np.arange(0, d, 1 / rate): k = brush(.09, 1.0); i = int(c * SR); x[i:i + len(k)] += k[:len(x) - i] * (1 - c / d * .5)
    return norm(x[:int(d * SR)]) * v

def coin(v=1.0):
    d = .5; tm = t_(d); return norm(sum(np.sin(2 * np.pi * f * tm) * np.exp(-tm * q) for f, q in [(3100, 14), (4720, 18), (6900, 24)])) * v

room = hp(lp(brown(DUR + 6), 300), 60) * .25
add(amb, norm(room)[:N + PAD], 0, .035, 0)
def crowd_cry(d=1.2, v=1.0):   # several men crying out, no words
    tm = t_(d); out = 0
    for f in [150, 178, 196, 236, 262]:
        g = f * (1 + .25 * np.sin(np.pi * np.minimum(1, tm / d)) + .02 * np.sin(2 * np.pi * R.uniform(5, 8) * tm)); ph = np.cumsum(2 * np.pi * g / SR); out = out + sum(np.sin(k * ph) / k for k in range(1, 12)) * np.clip((tm - R.uniform(0, .15)) / .08, 0, 1)
    x = bp(out, 500, 1200) + .6 * bp(out, 1800, 2900) + .25 * bp(out, 200, 500); return norm(x * np.minimum(1, (d - tm) / .5)) * v
BT = 60 / 76
def organ(notes, a, b, v=.28, g=.11, att=.6):
    for j, n in enumerate(notes): Sn('organ_soft', n, a, b - a, v, -.2 + .4 * j / max(1, len(notes) - 1), g, attack=att)
def harp(notes, a, b, st, v=.28, g=.16):
    for k in range(int((b - a) / st)): Sn('harp', notes[k % len(notes)], a + k * st, 1.2, v, .22, g)
def line(inst, seq, t0, v, pan, g, att=.08):
    for n, s, l in seq: Sn(inst, n, t0 + s, l, v, pan, g, attack=att)


K = {e['type']: e['t'] for e in reversed(ev)}; k = lambda n: K[n]
DOR = ['D4', 'A4', 'D5', 'F5', 'E5', 'C5', 'A4', 'G4']; MAJ = ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'E4', 'A4']; AEO = ['D4', 'F4', 'A4', 'C5', 'Bb4', 'A4', 'F4', 'E4']
def drum(a, b, g=.2, v=.38, st=BT):
    for j, tt in enumerate(np.arange(a, b - .05, st)): Hit('frame_drum', 'large' if j % 2 == 0 else 'small', tt, v * (1 if j % 2 == 0 else .6), 0, g)
def bells(seq, t0, st, g=.13, inst='hand_chimes'):
    for j, n in enumerate(seq): Sn(inst, n, t0 + j * st, 1.8, .34, -.3 + .6 * j / max(1, len(seq) - 1), g)
def steps(a, b, g=.05, rate=1.9, pan=0):
    for c in np.arange(a, b, 1 / rate): add(fx, footstep(1.0) if int(c * rate) % 2 else stepgrass(1.0), c, g * R.uniform(.6, 1), pan)
def grunt(v=1.0):   # a pig: short low voiced snorts with breath
    d = R.uniform(.25, .45); tm = t_(d); f = R.uniform(85, 120) * (1 - .2 * tm / d); ph = np.cumsum(2 * np.pi * f / SR)
    x = sum(np.sin(h * ph + h) / h ** .8 for h in range(1, 16)) * (1 + .6 * np.sign(np.sin(2 * np.pi * 31 * tm))) + 1.2 * bp(noise(d), 300, 1800)
    return norm(bp(x, 90, 2200) * np.sin(np.pi * tm / d) ** .7) * v
def merry(d, v=1.0):   # a feast heard: voices and laughter without words
    tm = t_(d); out = 0
    for f in [140, 175, 210, 260]: g = f * (1 + .15 * np.sin(2 * np.pi * R.uniform(.3, .9) * tm) + .03 * np.sin(2 * np.pi * 6 * tm)); ph = np.cumsum(2 * np.pi * g / SR); out = out + sum(np.sin(h * ph) / h for h in range(1, 10)) * np.clip(np.sin(2 * np.pi * R.uniform(1.5, 3.5) * tm + R.uniform(0, 6)), 0, 1) ** 2
    return norm(bp(out, 300, 2600) * np.minimum(1, tm / .5) * np.minimum(1, (d - tm) / .6)) * v
def tamb(a, b, g=.06, st=BT / 2):
    for j, tt in enumerate(np.arange(a, b, st)): add(fx, coin(1.0), tt, g * (.7 + .3 * (j % 2)), .3); add(fx, shimmer(.18), tt, g * .5, .3)
def dance(a, b, g=1.0):   # a dance tune: recorder over drum and harp, D mixolydian
    drum(a, b, .18 * g, .4, BT / 2); harp(['D4', 'A4', 'D5', 'A4'], a, b, BT / 2, .28, .13 * g); tamb(a, b, .05 * g)
    tune = [('D5', 0, .2), ('E5', .2, .2), ('F#5', .4, .4), ('A5', .8, .4), ('G5', 1.2, .2), ('F#5', 1.4, .2), ('E5', 1.6, .4), ('C5', 2.0, .4), ('D5', 2.4, .8)]
    t = a
    while t < b - .6: line('recorder', [(n, s, l) for n, s, l in tune if t + s < b], t, .42, .2, .15 * g, .04); t += 3.2


def pastorale(a, b, g=1.0):   # the shepherds' tune: recorder over a drone, 6/8, D major
    Sn('organ_soft', 'D3', a, b - a, .22, -.2, .08 * g, attack=.6); Sn('organ_soft', 'A3', a, b - a, .2, .2, .07 * g, attack=.6)
    tune = [('F#5', 0, .45), ('G5', .45, .22), ('F#5', .67, .45), ('E5', 1.12, .22), ('D5', 1.34, .67), ('A4', 2.01, .67), ('B4', 2.68, .45), ('C#5', 3.13, .22), ('D5', 3.35, .9)]
    t = a
    while t < b - .8: line('recorder', [(n, s, l) for n, s, l in tune if t + s < b - .3], t, .38, .15, .13 * g, .05); t += 4.4
def murmur(d, v=1.0):
    tm = t_(d); x = bp(noise(d), 200, 900) * (.6 + .4 * np.sin(2 * np.pi * 3.1 * tm) * np.sin(2 * np.pi * .7 * tm)); return norm(x * np.minimum(1, tm / .6) * np.minimum(1, (d - tm) / .8)) * v
def quill(d=.6, v=1.0):
    tm = t_(d); return norm(bp(noise(d), 3000, 9000) * (.4 + .6 * np.abs(np.sin(tm * 55))) * np.sin(np.pi * tm / d)) * v

# 1 (hook): night in the fields; the glory shines
add(amb, wind(k('caes') + .3, 1.0), 0, .05, .2); add(amb, fire(k('caes') + .2, 1.0), 0, .05, .3)
Sn('organ_soft', 'D3', 0, k('hburst'), .2, 0, .07, attack=1.0); Sn('organ_soft', 'A3', .4, k('hburst') - .4, .18, 0, .06, attack=1.0)
add(fx, bleat(1.0, 380), .7, .025, .5)
HB = k('hburst'); organ(['D3', 'A3', 'D4', 'F#4', 'A4'], HB, k('caes') + .2, .36, .16, .15); Sn('timpani', 'D2', HB, 2.5, .6, 0, .24); Sn('tubular_bells', 'D4', HB + .05, 3.5, .5, 0, .24)
bells(['D5', 'F#5', 'A5', 'D6', 'A5', 'F#5'], HB + .1, .12, .1, 'glockenspiel'); add(fx, shimmer(2.2), HB, .04, 0); harp(['D4', 'F#4', 'A4', 'D5'], HB, k('caes'), BT / 4, .28, .14)
line('violin', [('A5', 0, .8), ('F#5', .8, 1.0)], k('hface') + .2, .4, -.15, .16)
# 2: the decree of Caesar Augustus
C_ = k('caes'); line('horn', [('D4', 0, .3), ('A4', .3, .3), ('D5', .6, .9), ('A4', 1.6, .3), ('D5', 1.9, .8)], C_ + .1, .5, -.3, .16, .04); drum(C_, k('decr'), .18, .42, BT / 2); organ(['D3', 'A3', 'D4'], C_, k('decr'), .26, .1, .3)
D_ = k('decr'); organ(['D3', 'F3', 'A3'], D_, k('hera'), .24, .09, .3)
for c in np.arange(D_ + .1, k('seal') - .1, .22): add(fx, quill(.18), c, .03, 0)
add(fx, X.thump(.3, 90), k('seal') + .05, .1, 0); Sn('timpani', 'A2', k('seal') + .05, 1.5, .5, 0, .18)
HR = k('hera'); line('horn', [('A4', 0, .25), ('D5', .25, .7)], HR, .5, -.3, .14, .04); add(amb, murmur(k('roads') - HR + .3, 1.0), HR, .04, .1); harp(['D4', 'F4', 'A4', 'D5'], HR, k('roads'), BT / 2, .26, .12)
# 3: everyone to his own city; Joseph goes up from Nazareth
RD = k('roads'); steps(RD, k('book'), .05, 2.4, 0); drum(RD, k('maryc'), .14, .36, BT / 2); harp(DOR, RD, k('maryc'), BT / 2, .26, .12); organ(['D3', 'A3'], RD, k('maryc'), .24, .08, .4)
for c in np.arange(k('book') + .1, k('naz') - .1, .3): add(fx, quill(.25), c, .035, .1)
line('recorder', [('D5', 0, .3), ('E5', .3, .3), ('F5', .6, .6), ('A5', 1.2, .6), ('G5', 1.8, .3), ('F5', 2.1, .3), ('E5', 2.4, .9), ('D5', 3.4, .4), ('A4', 3.8, 1.2)], k('naz') + .1, .4, .2, .15, .05)
steps(k('naz'), k('maryc'), .05, 2.0, .1)
# 4: Mary, with child; the long road (a breath)
MC = k('maryc'); line('violin', [('F#5', 0, .9), ('E5', .9, .5), ('D5', 1.4, 1.4)], MC + .1, .38, -.15, .14); organ(['D3', 'A3', 'F#4'], MC, k('gate'), .26, .1, .5)
FR = k('far'); add(amb, wind(k('gate') - FR + 1.0, 1.0), FR, .06, -.2); Sn('hand_chimes', 'A5', FR + .3, 2.2, .3, 0, .1); harp(['D4', 'A4', 'D5', 'A4'], FR, k('gate'), BT, .24, .1)
# 5: Bethlehem; the stable; the birth
G_ = k('gate'); steps(G_, k('stw') + .5, .04, 1.8, .1); organ(['D3', 'A3'], G_, k('birth'), .24, .09, .5); add(amb, murmur(k('stw') - G_, 1.0), G_, .03, .4)
Sn('hand_chimes', 'D5', k('stw') + .4, 2.0, .26, 0, .09)
BI = k('birth'); organ(['D3', 'A3', 'D4', 'F#4'], BI, k('swad'), .28, .11, .6); harp(MAJ, BI, k('swad'), BT / 2, .26, .12)
LT = k('lit'); bells(['A5', 'D6', 'F#6'], LT, .12, .12, 'glockenspiel'); Sn('tubular_bells', 'D4', LT + .05, 3.5, .45, 0, .2); add(fx, shimmer(1.6), LT, .03, 0)
# 6: wrapped and laid in a manger; no room in the inn
SW = k('swad'); for_ = [add(fx, brush(.3), SW + .2 + j * .35, .03, 0) for j in range(3)]; organ(['D3', 'A3', 'D4'], SW, k('innf'), .26, .1, .4); harp(['D4', 'A4', 'D5', 'F#5'], SW, k('innf'), BT / 2, .24, .1)
IN = k('innf'); add(amb, merry(k('stx') - IN + .4, 1.0), IN - .2, .04, .3); add(fx, creak(.8), IN + .05, .03, .3); organ(['D3', 'F3', 'Bb3'], IN, k('stx'), .26, .1, .3); Sn('timpani', 'D2', IN + .4, 1.8, .4, 0, .14)
SX = k('stx'); organ(['D3', 'A3', 'D4'], SX, k('field'), .26, .1, .5); add(amb, wind(k('appear') - SX + .5, 1.0), SX, .05, -.2)
# 7: the shepherds keeping watch by night (the pastorale; then near-silence)
FL = k('field'); add(amb, fire(k('find') - FL, 1.0), FL, .05, .2); pastorale(FL, k('quiet') - .1)
add(fx, bleat(1.0, 380), k('sheepc') + .3, .04, -.3); add(fx, bleat(1.0, 330), k('sheepc') + 1.0, .03, -.5); add(fx, bleat(1.0, 420), k('watch') + .8, .02, .5)
Q_ = k('quiet'); Sn('organ_soft', 'A3', Q_, k('appear') - Q_ + .3, .14, 0, .05, attack=.8)
# 8: the angel; the glory shone round about them (the touch); sore afraid
AP = k('appear'); add(fx, shimmer(k('glory') - AP + .4), AP, .05, 0); organ(['D3', 'A3', 'D4'], AP, k('touch'), .28, .12, 1.4); Sn('hand_chimes', 'D6', AP + .2, 2.5, .3, 0, .1); Sn('hand_chimes', 'A5', AP + .9, 2.5, .3, .2, .1)
T4 = k('touch'); organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], T4, k('fear') + .3, .42, .2, .08); Sn('organ_pedal', 'D2', T4, k('fear') - T4 + .5, .42, 0, .14, attack=.1); Sn('timpani', 'D2', T4, 3.4, .85, 0, .34)
harp(MAJ, T4, k('fear'), BT / 4, .3, .17); bells(['D5', 'F#5', 'A5', 'D6'], T4 + .05, .14, .15, 'tubular_bells'); add(fx, shimmer(2.4), T4, .05, 0)
line('violin', [('D5', 0, .6), ('E5', .6, .3), ('F#5', .9, 1.0), ('A5', 1.9, 1.2)], T4 + .1, .5, -.15, .22)
FE = k('fear'); organ(['D3', 'F3', 'A3'], FE, k('speak'), .3, .12, .2); for_ = [Sn('timpani', 'D2', FE + j * .12, .5, .35, 0, .12) for j in range(12)]
# 9: "fear not ... a Saviour, which is Christ the Lord"
SP = k('speak'); organ(['D3', 'A3', 'D4', 'F#4'], SP, k('point'), .3, .12, .6); harp(MAJ, SP, k('christ'), BT / 2, .26, .13)
Sn('hand_chimes', 'F#5', k('joy') + .1, 2, .3, 0, .1); line('violin', [('A5', 0, .6), ('B5', .6, .3), ('A5', .9, .6), ('F#5', 1.5, 1.0)], k('joy') + .1, .4, -.15, .15)
PT = k('point'); add(fx, whoosh(1.2), PT + .2, .05, -.3); organ(['G2', 'D3', 'B3', 'D4'], PT, k('christ'), .3, .12, .4)
CH = k('christ'); Sn('tubular_bells', 'D4', CH + .3, 4.0, .5, 0, .26); bells(['D5', 'A5', 'D6'], CH + .32, .16, .12, 'glockenspiel'); organ(['D3', 'A3', 'D4', 'F#4'], CH, k('host1'), .32, .13, .3); add(fx, shimmer(1.8), CH + .3, .03, 0)
# 10: the multitude of the heavenly host: "Gloria in excelsis Deo"
H1 = k('host1'); seq = ['D5', 'E5', 'F#5', 'A5', 'B5', 'A5', 'D6', 'F#6', 'E6', 'D6']
for j, n in enumerate(seq): Sn('hand_chimes' if j % 2 else 'glockenspiel', n, H1 + .2 + j * .2, 1.6, .3, -.4 + .08 * j, .09)
organ(['D3', 'A3', 'D4', 'F#4'], H1, k('gloria'), .32, .13, .8); add(fx, flaps(k('gloria') - H1, .9, 5), H1 + .3, .015, 0); harp(MAJ, k('host2'), k('gloria'), BT / 4, .28, .14)
GL = k('gloria'); organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], GL, k('runs'), .44, .2, .2); Sn('organ_pedal', 'D2', GL, k('paz') - GL + 1.5, .44, 0, .15, attack=.2); Sn('timpani', 'D2', GL + .4, 3.0, .8, 0, .3)
bells(['D5', 'F#5', 'A5', 'D6', 'A5', 'D6'], GL + .4, .16, .14, 'tubular_bells'); add(fx, shimmer(2.6), GL + .3, .05, 0)
line('violin', [('A5', 0, .5), ('B5', .5, .25), ('A5', .75, .25), ('G5', 1.0, .25), ('F#5', 1.25, .5), ('E5', 1.75, .5), ('D5', 2.25, 1.4)], GL + .3, .5, -.15, .22)
PZ = k('paz'); add(fx, bleat(1.0, 360), PZ + 1.2, .03, .4)
# 11: the shepherds come with haste and find them
RN = k('runs'); drum(RN, k('door'), .2, .44, BT / 3); for_ = [add(fx, footstep(1.0), c, .06, 0) for c in np.arange(RN, k('door') - .1, .19)]; harp(['D4', 'F#4', 'A4', 'D5'], RN, k('door'), BT / 6, .26, .13)
DR = k('door'); steps(DR, DR + 1.0, .05, 3.0, .2); organ(['D3', 'A3', 'D4'], DR, k('find'), .28, .11, .3); Sn('hand_chimes', 'A5', DR + 1.0, 2, .3, 0, .1)
FN = k('find'); organ(['D3', 'A3', 'D4', 'F#4'], FN, k('maryh'), .3, .12, .4); harp(MAJ, FN, k('maryh'), BT / 2, .26, .12); Sn('tubular_bells', 'D4', FN + 1.0, 3, .4, 0, .18)
# 12: Mary pondered them in her heart
MH = k('maryh'); organ(['D3', 'A3', 'F#4'], MH, k('whole'), .26, .1, .6); line('violin', [('A4', .2, .8), ('D5', 1.0, .6), ('F#5', 1.6, .6), ('E5', 2.2, 1.2)], MH, .4, -.15, .16)
# the whole painting; the holy card
WH = k('whole'); CARD = k('push_frame')
organ(['D3', 'A3', 'D4', 'F#4', 'A4'], WH, DUR + 2, .38, .2, .4); Sn('organ_pedal', 'D2', WH, DUR - WH + 2, .3, 0, .07, attack=.6); Sn('tubular_bells', 'D4', WH, 4.0, .52, 0, .29)
harp(['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'], WH, DUR - .2, .33, .32, .18)
line('recorder', [('F#5', 0, .45), ('G5', .45, .22), ('F#5', .67, .45), ('E5', 1.12, .22), ('D5', 1.34, .67), ('A4', 2.01, .67), ('B4', 2.68, .45), ('C#5', 3.13, .22), ('D5', 3.35, 2.0)], WH + .3, .4, .15, .16, .05)
add(fx, whoosh(1.0), CARD, .04, 0)
wr = one('write'); gd = at('gild')[-1]
for kk in range(5): add(fx, brush(.2), wr + .05 + kk * .13, .02, -.2)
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
    fx[:, ch] *= 1 - .48 * act
mus *= 3.2; fx *= 1.8; amb *= 1.4
mrms = np.sqrt((mus[act > .5] ** 2).mean())
print('voice over music while speaking (dB):', round(20 * np.log10(.12 / mrms), 1))
mix = (mus + fx + amb + np.stack([voice, voice], 1))[:N]
bed = (mus + fx + amb)[:N].mean(1); bb = bp(bed, 300, 4000, 2); vb = bp(voice[:N], 300, 4000, 2)
for l in TM:
    i, j = int(l['s'] * SR), int(l['e'] * SR); r = lambda x: 20 * np.log10(np.sqrt((x[i:j] ** 2).mean()) + 1e-9); print(l['id'], 'voice-bed dB', round(r(vb) - r(bb), 1))
print('bed level per 1 s:', [int(20 * np.log10(np.sqrt((bed[k * SR:(k + 1) * SR] ** 2).mean()) + 1e-9)) for k in range(int(DUR))])
for c_ in range(2): mix[:, c_] = hp(mix[:, c_], 40)
fade = np.clip((DUR - t_(DUR)[:N]) / 1.4, 0, 1) ** 1.3; mix *= fade[:, None]
mix[:int(.003 * SR)] *= np.linspace(0, 1, int(.003 * SR))[:, None]
mix = np.stack([compress(mix[:, 0], thr=.35, ratio=2.2), compress(mix[:, 1], thr=.35, ratio=2.2)], 1)
mix = np.stack([limit(mix[:, 0]), limit(mix[:, 1])], 1).astype(np.float32)
os.makedirs(os.path.join(HERE, 'out'), exist_ok=True)
sf.write(os.path.join(HERE, 'out', 'mix.wav'), mix, SR)
open(os.path.join(HERE, 'out', 'instruments.txt'), 'w').write('\n'.join(S.credits(sorted(USED))))
print('mix.wav', round(len(mix) / SR, 3), 's  peak', round(float(np.abs(mix).max()), 3), ' instruments:', ', '.join(sorted(USED)))

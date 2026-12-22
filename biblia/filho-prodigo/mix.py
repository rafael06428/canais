"""Score, foley and voice for O filho pródigo (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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

# 1 (hook): dusk, far off; the father sees; he runs
add(amb, wind(k('home') + .5, 1.0), 0, .06, .2); organ(['D3', 'A3'], 0, k('run0'), .26, .1, .8); Sn('organ_pedal', 'D2', 0, k('home'), .3, 0, .08, attack=.5)
line('recorder', [('A4', .3, .9), ('C5', 1.2, .5), ('D5', 1.7, 1.6)], 0, .34, -.2, .14, .08)
Sn('hand_chimes', 'A5', k('keyes') + .25, 2.2, .34, 0, .14); add(fx, shimmer(1.0), k('keyes') + .3, .02, 0)
R0 = k('run0'); organ(['D3', 'A3', 'D4', 'F#4'], R0, k('home') + .2, .3, .13, .1); drum(R0, k('home'), .2, .44, BT / 3); harp(MAJ, R0, k('home'), BT / 6, .28, .13)
for c in np.arange(R0, k('home'), .24): add(fx, footstep(1.0), c, .06, 0)
add(fx, brush(.6), R0 + .2, .02, -.3)
# 2: a man had two sons; "give me my share"
H_ = k('home'); harp(DOR, H_, k('asks'), BT / 2, .26, .14); organ(['D3', 'A3', 'F4'], H_, k('asks'), .26, .1, .4); add(amb, wind(k('coins') - H_, 1.0), H_, .03, .3)
add(fx, bleat(1.0, 380), H_ + .8, .03, .5); add(fx, bleat(1.0, 330), H_ + 2.3, .02, .6)
Sn('organ_soft', 'A3', k('asks'), k('sad') - k('asks'), .22, 0, .08, attack=.3); Sn('organ_soft', 'D3', k('asks'), k('sad') - k('asks'), .2, 0, .07, attack=.3)
organ(['D3', 'F3', 'Bb3'], k('sad'), k('coins'), .26, .1, .5); line('violin', [('A4', 0, .8), ('G4', .8, .5), ('F4', 1.3, 1.2)], k('sad') + .2, .4, -.15, .14)
# 3: the goods divided; he gathers all and goes
C_ = k('coins'); organ(['D3', 'A3', 'D4'], C_, k('leave'), .26, .1, .3)
for e in [e for e in ev if e['type'] == 'coin' and e['t'] < k('feast')]: add(fx, coin(1.0), e['t'], .07, .2)
bells(['D6', 'A5', 'F5', 'D5', 'A5'], C_ + .1, .28, .07, 'glockenspiel'); add(fx, shimmer(1.4), C_ + .2, .03, 0)
Sn('tubular_bells', 'D4', k('give') + .6, 3, .4, 0, .2); add(fx, brush(.3), k('give') + .7, .03, 0)
L_ = k('leave'); steps(L_, k('feast') - .2, .05, 2.2, .1); drum(L_, k('feast'), .14, .36, BT / 2); harp(['D4', 'A4', 'D5', 'A4'], L_, k('feast'), BT / 2, .26, .13)
line('recorder', [('D5', 0, .3), ('E5', .3, .3), ('F#5', .6, .6), ('A5', 1.2, .6), ('G5', 1.8, .3), ('F#5', 2.1, .3), ('E5', 2.4, .9), ('D5', 3.4, .4), ('A4', 3.8, 1.2)], k('road'), .4, .2, .15, .05)
# 4: the far country: feasting
F_ = k('feast'); dance(F_ - .3, k('empty') - .2, 1.0); add(amb, merry(k('empty') - F_, 1.0), F_, .05, -.2)
for e in [e for e in ev if e['type'] == 'coin' and k('throw') < e['t'] < k('empty')]: add(fx, coin(1.0), e['t'], .08, R.uniform(-.4, .4))
add(fx, X.thump(.3, 100), k('throw') + .55, .06, 0)
# 5: all spent; a famine; want
E_ = k('empty'); Sn('organ_soft', 'D3', E_, k('famine') - E_, .2, 0, .07, attack=.2)
lc = [e['t'] for e in ev if e['type'] == 'coin' and e.get('last')][0]; add(fx, coin(1.0), lc, .12, .1); add(fx, coin(1.0), lc + .14, .05, .1)
FM = k('famine'); Sn('timpani', 'D2', FM, 3, .6, 0, .26); Sn('organ_pedal', 'D2', FM, k('self') - FM, .34, 0, .1, attack=.5); organ(['D3', 'Eb3', 'A3'], FM, k('sent'), .28, .11, .6)
add(amb, wind(k('memory') - FM + .5, 1.0), FM, .09, -.2)
harp(['D4', 'Eb4', 'F4', 'A4'], k('need'), k('sent'), BT, .24, .1)
# 6: the swine; the carob pods; no one gave him
organ(['D3', 'F3', 'A3'], k('sent'), k('field'), .24, .09, .5)
for c in np.arange(k('field') + .3, k('self') - .3, .7): add(fx, grunt(1.0), c + R.uniform(0, .3), .05 if c < k('trough') or c > k('looks') else .09, R.uniform(-.6, .6))
for c in np.arange(k('trough'), k('looks'), .18): add(fx, stepgrass(1.0), c, .03, .2)
harp(AEO, k('field'), k('none'), BT, .24, .1); line('violin', [('A4', 0, 1.0), ('Bb4', 1.0, .6), ('A4', 1.6, .6), ('F4', 2.2, 1.6)], k('looks') + .3, .36, -.15, .14)
Sn('organ_soft', 'A3', k('none'), k('self') - k('none'), .18, 0, .06, attack=.5); steps(k('none'), k('self') - .2, .03, 1.6, -.5)
# 7: he came to himself (near-silence, then a chime)
S_ = k('self'); Sn('organ_soft', 'D3', S_, k('memory') - S_, .14, 0, .05, attack=1.0); Sn('hand_chimes', 'D5', S_ + 1.0, 2.6, .36, 0, .16); add(fx, shimmer(1.2), S_ + 1.0, .02, 0)
M_ = k('memory'); organ(['D3', 'A3', 'D4', 'F#4'], M_, k('hunger'), .28, .12, .4); harp(MAJ, M_, k('hunger'), BT / 2, .28, .15); add(fx, bleat(1.0, 380), M_ + 1.2, .025, -.5); steps(M_, k('hunger'), .03, 2.0, -.3)
organ(['D3', 'F3', 'A3'], k('hunger'), k('rise'), .26, .1, .3); Sn('timpani', 'D2', k('hunger') + .3, 2.2, .4, 0, .16)
# 8: "I will arise and go to my father"
RS = k('rise'); Sn('timpani', 'A2', RS + .5, 2, .45, 0, .2); organ(['D3', 'A3', 'D4'], RS, k('sky'), .28, .11, .8); line('recorder', [('D5', .3, .6), ('E5', .9, .5), ('F5', 1.4, 1.4)], RS, .36, .2, .14, .08)
SK = k('sky'); organ(['Bb2', 'F3', 'D4'], SK, k('unworthy'), .3, .12, .3); Sn('tubular_bells', 'D4', SK + .2, 3.5, .4, 0, .2)
U_ = k('unworthy'); organ(['D3', 'A3', 'F4'], U_, k('way'), .26, .1, .4); steps(U_, k('way'), .045, 1.6, 0); line('violin', [('F5', 0, .8), ('E5', .8, .5), ('D5', 1.3, 1.6)], U_ + .4, .36, -.15, .14)
# 9: he came; seen from far; the father runs; the embrace (the fullest bar)
W_ = k('way'); add(amb, wind(k('peak') - W_ + 1, 1.0), W_, .07, .2); Sn('organ_soft', 'A3', W_, k('sees') - W_, .16, 0, .06, attack=1.0); steps(W_ + .3, k('sees'), .02, 1.6, .5)
Sn('hand_chimes', 'A5', k('sees') + .3, 2.2, .34, 0, .14); organ(['D3', 'A3'], k('sees'), k('comp'), .24, .09, .5)
Sn('hand_chimes', 'E5', k('far') + .2, 2, .26, .3, .08); steps(k('far'), k('comp'), .03, 1.5, .4)
CP = k('comp'); organ(['G2', 'D3', 'Bb3', 'D4'], CP, k('run'), .3, .12, .4); line('violin', [('D5', 0, .5), ('F5', .5, .5), ('A5', 1.0, 1.4)], CP + .1, .42, -.15, .18)
RU = k('run'); drum(RU, k('peak'), .22, .46, BT / 4); for_ = [add(fx, footstep(1.0), c, .07, 0) for c in np.arange(RU, k('peak') - .1, .19)]
organ(['A2', 'E3', 'A3', 'C#4'], RU, k('peak'), .32, .13, .2); harp(['A3', 'C#4', 'E4', 'A4'], RU, k('peak'), BT / 6, .28, .13); add(fx, whoosh(.7), k('peak') - .1, .05, 0)
T4 = k('touch'); organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], T4, k('serv') + .2, .4, .18, .1); Sn('organ_pedal', 'D2', T4, k('serv') - T4, .4, 0, .13, attack=.1); Sn('timpani', 'D2', T4, 3.4, .8, 0, .34)
harp(MAJ, T4, k('serv'), BT / 4, .3, .17); bells(['D5', 'F#5', 'A5', 'D6'], T4 + .05, .14, .14, 'tubular_bells'); add(fx, shimmer(2.0), T4, .04, 0)
line('violin', [('D5', 0, .6), ('E5', .6, .3), ('F#5', .9, 1.0), ('A5', 1.9, 1.4)], T4 + .1, .5, -.15, .22)
# 10: the robe, the ring, the sandals; let us feast
SV = k('serv'); organ(['D3', 'A3', 'D4', 'F#4'], SV, k('feasth'), .3, .12, .3); drum(SV, k('robe'), .16, .38, BT / 2)
for c in np.arange(SV + .2, k('robe'), .2): add(fx, footstep(1.0), c, .05, -.4)
add(fx, brush(.8), k('robe') + .4, .04, 0); add(fx, shimmer(1.6), k('robe') + .5, .03, 0); harp(MAJ, k('robe'), k('feasth'), BT / 2, .28, .14)
RG = k('ringon'); bells(['A5', 'D6', 'F#6'], RG - .1, .1, .12, 'glockenspiel'); Sn('tubular_bells', 'A4', RG, 3, .45, 0, .22); add(fx, coin(1.0), RG, .06, 0)
add(fx, brush(.25), k('sandal') + .5, .03, 0); add(fx, brush(.25), k('sandal') + .9, .03, 0)
FH = k('feasth'); dance(FH, k('words') + .2, 1.1); line('horn', [('D4', 0, .4), ('A4', .4, .4), ('D5', .8, 1.0)], FH + .05, .48, -.3, .14, .05); add(amb, merry(k('whole') - FH, 1.0), FH, .04, -.2)
WD_ = k('words'); organ(['D3', 'A3', 'D4', 'F#4'], WD_, k('whole'), .3, .13, .3); harp(MAJ, WD_, k('whole'), BT / 2, .26, .12)
# the whole painting; the holy card
WH = k('whole'); CARD = k('push_frame')
organ(['D3', 'A3', 'D4', 'F#4', 'A4'], WH, DUR + 2, .38, .2, .4); Sn('organ_pedal', 'D2', WH, DUR - WH + 2, .3, 0, .07, attack=.6); Sn('tubular_bells', 'D4', WH, 4.0, .52, 0, .29)
harp(['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'], WH, DUR - .2, .33, .32, .18)
line('violin', [('F#5', 0, .8), ('E5', .8, .3), ('D5', 1.1, .6), ('A4', 1.7, .9), ('B4', 2.6, .5), ('C#5', 3.1, .5), ('D5', 3.6, 2.4)], WH + .2, .46, -.15, .24)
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

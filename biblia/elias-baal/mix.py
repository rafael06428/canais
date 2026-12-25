"""Score, foley and voice for Elias e os profetas de Baal (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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

K = {e['type']: e['t'] for e in reversed(ev)}; g_ = lambda k: K[k]
def shofar(d=2.0, v=1.0, f0=220, f1=294, glide=.16):   # a ram's horn: breath, a lip slide up a fourth, a raw, narrow tone
    tm = t_(d); k = np.clip(tm / glide, 0, 1); f = f0 + (f1 - f0) * k ** 2 * (3 - 2 * k); f = f * (1 + .006 * np.sin(2 * np.pi * 5.3 * tm) * np.clip(tm - .4, 0, 1)) * (1 + .03 * np.exp(-tm * 30)); ph = np.cumsum(2 * np.pi * f / SR)
    x = sum(np.sin(h * ph + .7 * h) * a for h, a in zip(range(1, 13), [.7, 1, .95, .8, .6, .5, .34, .25, .17, .12, .08, .05])); x = np.tanh(1.4 * x / 3) + .1 * bp(noise(d), 700, 3200) * (1 + np.sin(ph))
    env = np.clip(tm / .05, 0, 1) * np.clip((d - tm) / .14, 0, 1) * (.8 + .2 * np.clip(tm / d, 0, 1)); return norm(bp(x, 220, 3600) * env) * v
def horns(t0, d, g=.1, n=7, f1=294, sp=.05):
    for k in range(n): add(fx, shofar(d * (1 - .03 * k), 1.0, f1 * .75 * (1 + .006 * (k % 3 - 1)), f1 * (1 + .005 * ((k * 2) % 5 - 2))), t0 + k * sp, g * (.8 + .2 * (k % 2)), -.45 + .15 * k)
def steps(a, b, g=.05, rate=1.9, n=9):   # many feet on a dry path, no voices
    for c in np.arange(a, b, 1 / rate):
        for k in range(n):
            tt = c + R.uniform(0, .13)
            if tt < b: add(fx, footstep(1.0) if k % 2 else stepgrass(1.0), tt, g * R.uniform(.45, 1), R.uniform(-.6, .6))
def drum(a, b, g=.2, v=.38, st=BT):
    for k, tt in enumerate(np.arange(a, b - .05, st)): Hit('frame_drum', 'large' if k % 2 == 0 else 'small', tt, v * (1 if k % 2 == 0 else .6), 0, g)
def bells(seq, t0, st, g=.13, inst='hand_chimes'):
    for j, n in enumerate(seq): Sn(inst, n, t0 + j * st, 1.8, .34, -.3 + .6 * j / max(1, len(seq) - 1), g)
def stones(a, d, n, g=.12):   # blocks of stone striking each other and the ground
    for c in np.sort(R.beta(1.5, 2.2, n) * d):
        f = R.uniform(55, 190); x = knock(1.0, f); add(fx, x, a + c, g * R.uniform(.35, 1), R.uniform(-.8, .8))
        if R.random() < .4: add(fx, pebble(1.0), a + c + .03, g * .25, R.uniform(-.8, .8))
def collapse(a, d=4.2, g=1.0):
    add(fx, X.thump(.9, 48), a, .42 * g, 0); add(fx, thunder(d, 1.0), a, .36 * g, 0); add(fx, stone_slide(d * .7, 1.0), a + .05, .26 * g, -.3); add(fx, stone_slide(d * .6, 1.0), a + .35, .24 * g, .35); add(fx, roar(d * .8, 1.0), a, .2 * g, 0); stones(a + .1, d * .72, int(70 * d / 4.2), .13 * g)
def shout(a, d, g=.12):
    for k in range(5): add(fx, crowd_cry(d, 1.0), a + .03 * k, g * (1 - .1 * k), -.7 + .35 * k)
    add(fx, roar(d, 1.0), a, g * .5, 0)
DOR = ['D4', 'A4', 'D5', 'F5', 'E5', 'C5', 'A4', 'G4']; MAJ = ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'E4', 'A4']; PHR = ['D4', 'Eb4', 'F4', 'A4', 'G4', 'F4', 'Eb4', 'D4']
def blaze(a, b, g=.06, pan=.2): add(amb, fire(b - a, 1.0), a, g, pan); add(amb, roar(b - a, 1.0), a, g * .6, -pan)
def toss(t): add(fx, whoosh(.5), t, .06, .2)
def land(t): add(fx, X.thump(.4, 70), t, .22, 0); add(fx, fire(.8, 1.0), t, .06, 0)
def fanfare(t0, g=1.0):   # the herald's band: horn, flute, harp, drum
    line('horn', [('D4', 0, .4), ('A4', .4, .4), ('D5', .8, .9), ('C5', 1.7, .3), ('A4', 2.0, .8)], t0, .5, -.3, .16 * g, .05)
    line('recorder', [('A5', 0, .2), ('G5', .2, .2), ('A5', .4, .4), ('D6', .8, .6), ('C6', 1.4, .3), ('A5', 1.7, 1.0)], t0, .4, .25, .14 * g, .04)
    harp(['D4', 'A4', 'D5', 'F5'], t0, t0 + 2.6, BT / 4, .3, .14 * g); drum(t0, t0 + 2.6, .2 * g, .4, BT / 2)
k = g_

def cries(a, b, g=.05, every=1.1):   # the prophets of Baal crying out, again and again
    for c in np.arange(a, b - .4, every): add(fx, crowd_cry(min(1.0, b - c), 1.0), c + R.uniform(0, .2), g * R.uniform(.6, 1), R.uniform(-.6, .2))
def dance(a, b, g=.16, v=.4, st=BT / 2):   # their frame drums and stamping feet
    drum(a, b, g, v, st)
    for c in np.arange(a, b, st): add(fx, footstep(1.0), c + .02, .03, R.uniform(-.5, .3))
def pourw(t, g=.09): add(fx, water(1.3, 1.0), t, g, R.uniform(-.3, .3))
def hiss(d=1.6, v=1.0):
    tm = t_(d); return norm(bp(noise(d), 3000, 10000) * np.sin(np.pi * np.minimum(1, tm / d)) ** .7) * v
# 1 (hook): drums, cries round the altar of Baal; then one man alone
dance(0, k('alone'), .2, .42); cries(.1, k('alone') - .1, .05); organ(['D3', 'Eb3', 'A3'], 0, k('alone'), .28, .1, .2); Sn('timpani', 'D2', .05, 2.4, .6, 0, .24)
line('recorder', [('D5', 0, .3), ('Eb5', .3, .3), ('F5', .6, .3), ('Eb5', .9, .3), ('D5', 1.2, .6), ('A4', 1.8, .6)], .4, .4, .3, .12, .04)
Sn('tubular_bells', 'D4', k('alone'), 3.0, .45, 0, .22); add(amb, wind(k('carmel') - k('alone') + 1, 1.0), k('alone'), .06, .2); Sn('violin', 'A4', k('alone') + .1, 2.6, .4, -.1, .16, attack=.3)
Sn('hand_chimes', 'D5', k('elface') + .1, 2, .3, 0, .1)
# 2: Mount Carmel, the people; "how long?"
organ(['D3', 'A3', 'D4'], k('carmel'), k('baalpt'), .28, .11, .5); harp(DOR, k('carmel'), k('waver'), BT / 4, .26, .14); add(amb, murmur(k('silent') - k('carmel'), 1.0), k('carmel'), .03, -.2); add(amb, wind(DUR, 1.0), k('carmel'), .025, -.2)
for j in range(6): Sn('harp', ['D4', 'A4'][j % 2], k('waver') + j * .42, 1.0, .3, (-.5 if j % 2 else .5), .15)
Sn('hand_chimes', 'A5', k('pointup') + .3, 2.2, .32, .1, .12); organ(['F3', 'C4', 'A4'], k('pointup'), k('baalpt'), .26, .1, .3)
# 3: "if Baal"; the people answer nothing (one held note)
organ(['D3', 'Eb3', 'Bb3'], k('baalpt'), k('silent'), .26, .1, .3); Hit('frame_drum', 'large', k('baalpt') + .1, .4, 0, .16)
Sn('organ_soft', 'D3', k('silent'), k('bulls') - k('silent'), .16, 0, .06, attack=.5); add(amb, wind(k('bulls') - k('silent') + .5, 1.0), k('silent'), .05, 0)
# 4: two bulls, the wood, and no fire
organ(['D3', 'A3', 'F4'], k('bulls'), k('answer'), .26, .1, .4); harp(['D4', 'F4', 'A4', 'D5'], k('bulls'), k('nofire'), BT / 2, .26, .14); add(fx, bleat(1.0, 140), k('bulls') + .5, .03, -.2); steps(k('bulls'), k('bulls') + 1.6, .03, 2.0, 2)
Sn('organ_soft', 'A3', k('nofire'), k('answer') - k('nofire'), .18, 0, .07, attack=.3)
# 5: "the god who answers by fire": eyes to heaven
organ(['D3', 'A3', 'D4', 'F#4'], k('answer'), k('morn'), .32, .13, .3); Sn('tubular_bells', 'D4', k('answer') + .3, 3.2, .45, 0, .22); add(fx, shimmer(1.4), k('answer') + .6, .02, 0)
# 6: morning to noon: they cry and dance; no voice, no answer
dance(k('morn'), k('novoice'), .2, .44); cries(k('morn') + .2, k('novoice'), .055, 1.0); organ(['D3', 'Eb3', 'A3'], k('morn'), k('novoice'), .3, .11, .3)
line('recorder', [('D5', 0, .3), ('Eb5', .3, .3), ('F5', .6, .3), ('G5', .9, .3), ('F5', 1.2, .3), ('Eb5', 1.5, .3), ('D5', 1.8, .9)], k('morn') + .3, .4, .3, .13, .04)
line('recorder', [('A5', 0, .3), ('Bb5', .3, .3), ('A5', .6, .3), ('G5', .9, .3), ('F5', 1.2, .6), ('Eb5', 1.8, .3), ('D5', 2.1, 1.0)], k('sunmove') + .1, .4, .3, .13, .04); add(fx, shimmer(1.8), k('sunmove'), .02, 0)
for j in range(3): add(fx, crowd_cry(1.0, 1.0), k('cry') + .05 + j * .3, .08, -.2 + .2 * j)
Sn('organ_soft', 'D3', k('novoice'), k('mock') - k('novoice'), .12, 0, .05, attack=.4); add(amb, wind(k('mock') - k('novoice') + .4, 1.0), k('novoice'), .07, 0)
# 7: Elijah mocks; they cry till evening; nobody answers
harp(['D4', 'F4', 'A4', 'C5'], k('mock'), k('sleep'), BT / 3, .24, .12); dance(k('sleep'), k('tired') + .6, .22, .5, BT / 3); cries(k('sleep'), k('tired') + .3, .06, .8)
organ(['D3', 'Eb3', 'Ab3'], k('frantic'), k('tired'), .3, .12, .1); Sn('timpani', 'D2', k('frantic') + .1, 2, .55, 0, .22)
Sn('organ_soft', 'D3', k('tired'), k('build') - k('tired'), .14, 0, .06, attack=.6); add(amb, wind(k('build') - k('tired') + .5, 1.0), k('tired'), .06, 0)
# 8: twelve stones, each with its bell
organ(['D3', 'A3', 'D4'], k('build'), k('dig'), .28, .11, .5); harp(DOR, k('build'), k('dig'), BT / 2, .24, .13)
for j, tt in enumerate(at('stone')): add(fx, knock(1.0, 90 + 6 * j), tt, .16, -.3 + .05 * j); add(fx, pebble(1.0), tt + .03, .04, 0); Sn('hand_chimes', ['D5', 'E5', 'F#5', 'G5', 'A5', 'B5', 'C#6', 'D6', 'E6', 'F#6', 'A6', 'D7'][j], tt + .02, 1.4, .26, -.3 + .05 * j, .07)
Sn('tubular_bells', 'D4', k('twelve') + .2, 3.4, .45, 0, .22)
# 9: the trench; water once, twice, three times
for j in range(10): add(fx, brush(.28), k('dig') + .3 + j * .2, .05, -.4 + .08 * j)
organ(['D3', 'A3', 'F4'], k('dig'), k('eve'), .26, .1, .4); harp(['D4', 'A4', 'D5', 'E5'], k('pour'), k('eve'), BT / 2, .24, .13)
for j, tt in enumerate(sorted(at('pour'))[-3:]): pourw(tt, .1); Sn('glockenspiel', ['A5', 'D6', 'F#6'][j], tt + .3, 1.2, .3, 0, .07)
# 10: the evening sacrifice; Elijah prays
organ(['D3', 'A3', 'D4', 'F4'], k('eve'), k('still'), .3, .12, .5); Sn('organ_pedal', 'D2', k('eve'), k('still') - k('eve'), .3, 0, .08, attack=.5)
line('violin', [('D5', 0, .9), ('E5', .9, .4), ('F5', 1.3, 1.1), ('E5', 2.4, .6), ('D5', 3.0, 1.6)], k('pray') - .3, .44, -.15, .19)
add(amb, murmur(k('still') - k('people'), 1.0), k('people'), .02, -.2)
# near-silence; the heaven opens
Sn('organ_soft', 'A3', k('still'), k('fall') - k('still'), .14, 0, .05, attack=.6); add(fx, shimmer(1.6), k('heav0'), .04, 0); Sn('hand_chimes', 'A5', k('heav0') + .2, 2.2, .3, 0, .1)
# 11 (peak): the fire falls
add(fx, whoosh(1.2), k('fall0') + .1, .12, 0); add(fx, roar(1.2, 1.0), k('fall0') + .2, .1, 0)
H = k('hit'); add(fx, X.thump(.9, 46), H, .36, 0); add(fx, thunder(3.0, 1.0), H, .18, 0); add(fx, roar(2.6, 1.0), H, .13, 0); Sn('timpani', 'D2', H, 3.4, .9, 0, .3)
blaze(H, k('bow') + 1.0, .06, .2); organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], H, k('water'), .38, .14, .05); Sn('organ_pedal', 'D2', H, k('bow') - H, .42, 0, .13, attack=.05)
bells(['D5', 'F#5', 'A5', 'D6'], H + .05, .14, .15, 'tubular_bells'); harp(MAJ, H, k('bow'), BT / 4, .3, .17)
for j, n in enumerate(['A6', 'F#6', 'E6', 'D6', 'A5', 'F#5', 'E5', 'D5', 'A5', 'D6', 'F#6', 'A6']): Sn('glockenspiel', n, H + .1 + j * .06, 1.1, .3, -.3 + .05 * j, .07)
line('violin', [('D5', 0, .6), ('E5', .6, .3), ('F#5', .9, 1.0), ('A5', 1.9, 1.4), ('G5', 3.3, .5), ('F#5', 3.8, 1.2)], H + .2, .5, -.15, .22)
add(fx, fire(2.2, 1.0), k('consume'), .07, .1); for_ = [add(fx, knock(1.0, 60 + 4 * j), tt, .1, -.3 + .05 * j) for j, tt in enumerate(at('crumble'))]
add(fx, stone_slide(2.0, 1.0), k('stonesb') + .1, .14, 0); add(fx, hiss(2.0, 1.0), k('water') + .1, .07, .2); organ(['G2', 'D3', 'B3', 'D4'], k('water'), k('bow'), .36, .15, .2)
# 12: all fall on their faces: "The Lord, he is God!"
for j in range(30): tt = k('bowt0') + j * 1.6 / 30; add(fx, brush(.25), tt, .02, .7 - 1.4 * j / 30); add(fx, X.thump(.2, 90), tt + .15, .03, .7 - 1.4 * j / 30)
organ(['D3', 'A3', 'D4', 'F#4'], k('bow'), k('lord1'), .34, .15, .3); Sn('timpani', 'D2', k('lord1') + .1, 2.4, .6, 0, .26)
for kk in ['lord1', 'lord2']: shout(k(kk) + .05, 1.3, .028); organ(['G2', 'D3', 'B3', 'D4', 'G4'], k('lord1'), k('lord2'), .36, .16, .2)
organ(['A2', 'E3', 'A3', 'C#4', 'E4'], k('lord2'), k('whole') + .1, .36, .16, .2); Sn('tubular_bells', 'A3', k('lord2') + .3, 3.4, .5, 0, .26)
for j in range(3): Sn('hand_chimes', ['D5', 'F#5', 'A5'][j], k('lord1') + .05 + j * .5, 2, .34, -.3 + .3 * j, .13)
# the whole painting; the holy card
WH = k('whole'); CARD = k('push_frame')
organ(['D3', 'A3', 'D4', 'F#4', 'A4'], WH, DUR + 2, .38, .2, .4); Sn('organ_pedal', 'D2', WH, DUR - WH + 2, .3, 0, .07, attack=.6); Sn('tubular_bells', 'D4', WH, 4.0, .52, 0, .29)
harp(['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'], WH, DUR - .2, .33, .32, .18)
line('violin', [('F#5', 0, .8), ('E5', .8, .3), ('D5', 1.1, .6), ('A4', 1.7, .9), ('B4', 2.6, .5), ('C#5', 3.1, .5), ('D5', 3.6, 1.6)], WH + .2, .46, -.15, .24)
add(fx, whoosh(1.0), CARD, .04, 0); add(amb, fire(DUR - CARD, 1.0), CARD, .04, 0)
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

"""Score, foley and voice for As muralhas de Jericó (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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
DOR = ['D4', 'A4', 'D5', 'F5', 'E5', 'C5', 'A4', 'G4']; MAJ = ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'E4', 'A4']
S0, HK = g_('shout0'), g_('hook')
# 1 (hook): horns and a turning ring of feet; a shout; the wall
horns(.05, 2.2, .055, 5); Sn('organ_pedal', 'D2', 0, S0, .34, 0, .11, attack=.06); organ(['D3', 'A3'], .05, S0, .28, .1, .3); Sn('tubular_bells', 'D4', .04, 3.2, .5, 0, .26)
drum(.05, S0, .22, .42, BT / 2); steps(0, S0, .045, 2.4); bells(['D5', 'E5', 'F5', 'A5', 'C6'], 1.3, .3, .1)
shout(S0 + .06, HK - S0 + 1.0, .085); Sn('timpani', 'D2', S0, 1.6, .55, 0, .26); collapse(HK + .1, 2.6, .85); Sn('timpani', 'D2', HK + .1, 3, .8, 0, .34)
# 2: the city shut up: wind, a watchman, a bolt
SH, WA, BA, WI, AL = g_('shut'), g_('watch'), g_('barred'), g_('window'), g_('alone')
add(amb, wind(AL - SH + 1.2, 1.0), SH - .2, .06, -.3); organ(['D3', 'A3'], SH, AL, .22, .085, .8)
line('recorder', [('A4', 0, .8), ('C5', .8, .4), ('D5', 1.2, 1.0), ('C5', 2.4, .4), ('A4', 2.8, .5), ('G4', 3.3, .4), ('A4', 3.7, 1.4)], SH + .5, .36, -.2, .18, .06); drum(SH + .6, BA, .12, .26)
add(fx, creak(.7), BA - .1, .07, 0); add(fx, knock(1.0, 80), BA + .55, .26, 0); add(fx, X.thump(.5, 60), BA + .55, .16, 0); bells(['A5', 'F5'], WI + .2, .5, .1)
# 3: the word
HV, HA, P1 = g_('heav'), g_('hand'), g_('plan1')
Sn('organ_soft', 'D3', AL, HV - AL + .4, .2, 0, .08, attack=.4); Sn('tubular_bells', 'A3', HV, 4.0, .5, 0, .28); organ(['D3', 'A3', 'D4', 'F#4'], HV, HA + .3, .3, .13, .4); add(fx, shimmer(1.8), HV, .035, 0)
organ(['G2', 'D3', 'B3', 'D4'], HA, HA + 1.3, .3, .13, .3); organ(['A2', 'E3', 'A3', 'C#4'], HA + 1.3, P1 + .1, .28, .12, .3); harp(MAJ, HA, P1, BT / 4, .26, .15); Sn('tubular_bells', 'D4', HA + .75, 4, .46, 0, .26)
# 4: the plan: one ring; armed men, seven horns, the ark
AR, SE, HO, AK, CH, P2 = [g_(k) for k in ['armed', 'seven', 'horn', 'arks', 'cherub', 'plan2']]
organ(['D3', 'A3', 'D4'], P1, AR, .28, .11, .3); harp(DOR, P1, AR, BT / 4, .26, .15); bells(['D5', 'A5', 'D6'], P1 + .4, .6, .12); drum(AR, P2, .2, .4, BT / 2); steps(AR, HO, .05); steps(AK, CH, .05)
Sn('organ_pedal', 'D2', AR, P2 - AR, .32, 0, .1, attack=.2); organ(['D3', 'A3'], AR, AK, .26, .1, .2); horns(SE + .05, 1.5, .042, 7); horns(HO, 1.0, .06, 3, 330); organ(['G2', 'D3', 'B3', 'D4'], AK, P2, .3, .13, .2); bells(['G5', 'B5', 'D6', 'G6'], AK + .1, .16, .12); add(fx, shimmer(1.5), CH, .045, 0); Sn('tubular_bells', 'D4', CH, 3.4, .5, 0, .27)
# 5: seven rings: a scale of seven
TL, OR = g_('tall'), g_('order')
for j, tt in enumerate(at('ring')): Sn('hand_chimes', ['D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'D6'][j], tt, 1.8, .4, -.4 + .13 * j, .16); Sn('glockenspiel', ['D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'D6'][j], tt, 1.3, .3, -.4 + .13 * j, .07); Hit('frame_drum', 'small', tt, .3, 0, .15)
organ(['D3', 'A3', 'D4'], P2, TL, .28, .11, .3); organ(['C3', 'G3', 'C4'], TL, OR, .26, .1, .3); add(amb, wind(OR - TL + .8, 1.0), TL, .06, .2)
# 6: not a word: the band thins to one held note
HU, MO, UN, FE = g_('hush'), g_('mouth'), g_('until'), g_('feet')
add(amb, murmur(HU - OR + .6, 1.0), OR - .1, .04, -.3); Sn('organ_soft', 'D3', OR, FE - OR, .2, 0, .085, attack=.4); Sn('organ_soft', 'A3', OR, HU - OR, .2, 0, .07, attack=.4); add(amb, wind(FE - HU + 1, .8), HU, .04, .3); Sn('hand_chimes', 'A4', MO, 2, .24, .1, .08); Sn('tubular_bells', 'D4', UN + 1.3, 3, .4, 0, .2)
# 7: only feet, and the horns; six days
L1, W2, CA, DA, DE, DW = g_('lap1'), g_('watch2'), g_('camp'), g_('days'), g_('daysend'), g_('dawn')
steps(FE, CA, .07, 1.9, 11); steps(CA, DA, .035); drum(L1, DA, .2, .4); Sn('organ_pedal', 'D2', L1, DE - L1, .3, 0, .1, attack=.4); organ(['D3', 'A3'], L1, DA, .25, .095, .4); horns(L1 + .1, 1.5, .045, 7); line('violin', [('D4', 0, .8), ('F4', .8, .4), ('E4', 1.2, .4), ('D4', 1.6, 1.2), ('A4', 3.0, .5)], W2, .4, -.15, .18); add(fx, fire(DA - CA + .6, 1.0), CA - .1, .04, .3)
for j, tt in enumerate(at('day')): Sn('tubular_bells', ['D4', 'E4', 'F4', 'G4', 'A4'][j], tt, 1.6, .42, 0, .2); Hit('frame_drum', 'large', tt, .5, 0, .24); add(fx, whoosh(.4), tt, .03, 0)
organ(['G2', 'D3', 'B3'], DA, DE, .27, .11, .3); harp(DOR, DA, DE, BT / 4, .26, .14); Sn('organ_soft', 'D3', DE, DW - DE + .3, .2, 0, .08, attack=.2); add(amb, wind(DW - DE + 1, 1.0), DE - .2, .06, 0)
# 8: the seventh day: the sun, faster and faster, then stop
RI, LA, RU, RE, BL = [g_(k) for k in ['rise', 'laps', 'run', 'ready', 'blow']]
organ(['D3', 'A3', 'D4', 'F#4'], DW, RI + .1, .3, .13, .8); Sn('tubular_bells', 'D4', DW + .3, 4, .5, 0, .28); bells(['A5', 'D6', 'F#6'], DW + .5, .3, .1); line('recorder', [('A4', 0, .5), ('D5', .5, .7), ('E5', 1.2, .3), ('F#5', 1.5, 1.2)], DW + .3, .36, -.2, .18)
organ(['A2', 'E3', 'C#4'], RI, LA, .28, .11, .2); add(fx, creak(.6), RI + .3, .05, 0); bells(['A5', 'C#6', 'E6'], RI + .8, .14, .12); harp(MAJ, RI, LA, BT / 2, .28, .15)
for j, tt in enumerate(at('lap')): Sn('tubular_bells', ['D4', 'E4', 'F#4', 'A4', 'B4'][j], tt, 1.6, .46, 0, .21); Hit('frame_drum', 'large', tt, .56, 0, .26)
organ(['D3', 'A3', 'D4'], LA, RE, .3, .12, .2); Sn('organ_pedal', 'D2', LA, RE - LA, .34, 0, .11, attack=.2); drum(LA, RE, .2, .42, BT / 4); steps(LA, RE, .06, 3.0, 11); harp(DOR, LA, RE, BT / 4, .28, .15)
Sn('organ_soft', 'D3', RE, BL - RE + .1, .18, 0, .07, attack=.2); add(fx, mail(.5), RE + .7, .04, 0)
# 9: the long blast; the word
MA, JS, SW, CI, BR, CR = [g_(k) for k in ['macro', 'jsays', 'shoutw', 'city', 'breath', 'cry']]
horns(BL + .1, MA - BL + .1, .075, 7); horns(MA, JS - MA + .1, .085, 7, 330); Sn('organ_pedal', 'D2', BL, JS - BL, .36, 0, .12, attack=.1); Sn('horn', 'D3', BL + .1, JS - BL, .5, -.2, .14, attack=.1); Sn('horn', 'A3', MA, JS - MA, .5, .2, .13, attack=.1); Sn('timpani', 'D2', BL + .1, 2.4, .5, 0, .24)
Sn('organ_soft', 'D3', JS, SW - JS + .2, .2, 0, .07, attack=.2); Sn('timpani', 'D2', SW + .1, 3, .72, 0, .32); Sn('tubular_bells', 'D4', SW + .1, 4, .55, 0, .3)
organ(['G2', 'D3', 'B3', 'D4'], CI, BR + .1, .3, .13, .2); harp(MAJ, CI, BR, BT / 4, .28, .16); line('violin', [('B4', 0, .5), ('D5', .5, .5), ('G5', 1.0, 1.2)], CI + .1, .44, -.15, .2)
# a breath of silence, then the shout, the rings, the wall
FC, RG, CK, FA, GF, F2, ST, CO = [g_(k) for k in ['faces', 'rings', 'crack', 'fall', 'gatef', 'fall2', 'settle', 'cord']]
add(fx, bp(noise(.5), 500, 2500) * np.sin(np.pi * t_(.5) / .5) ** 2, BR + .5, .02, 0)
shout(CR + .12, FC - CR + .7, .11); shout(FC, CK - FC + .3, .12); shout(CK, FA - CK + .9, .085); horns(CR + .15, 2.2, .055, 7, 330)
for k, tt in enumerate(np.arange(CR + .1, FA - .05, BT / 4)): Hit('frame_drum', 'large', tt, .34 + .012 * k, 0, .24)
Sn('timpani', 'D2', CR + .1, 2.6, .8, 0, .34); organ(['D3', 'A3', 'D4', 'F#4', 'A4'], CR + .1, CK, .36, .15, .1); Sn('organ_pedal', 'D2', CR + .1, FA - CR, .4, 0, .13, attack=.05)
for j, n in enumerate(['D6', 'B5', 'A5', 'G5', 'F#5', 'E5', 'D5']): Sn('glockenspiel', n, RG + j * .09, 1.3, .4, .4 - .12 * j, .11)
Sn('tubular_bells', 'D4', RG, 4, .6, 0, .32); add(fx, stone_slide(FA - CK + .3, 1.0), CK, .2, 0); add(fx, rip(.7, 1.0), CK + .1, .07, -.1); stones(CK + .1, FA - CK, 12, .07); organ(['Bb2', 'F3', 'D4'], CK, FA + .1, .32, .13, .1)
collapse(FA + .1, 5.0, 1.1); collapse(F2 - .1, 2.6, .5); add(fx, knock(1.0, 60), GF + .55, .4, 0); Sn('timpani', 'D2', FA + .1, 3.4, .95, 0, .42); Sn('timpani', 'A2', GF + .1, 3, .7, 0, .28);
organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], FA + .1, ST + .2, .4, .17, .05); Sn('organ_pedal', 'D2', FA + .1, CO - FA, .4, 0, .13, attack=.05); line('violin', [('D5', 0, .6), ('E5', .6, .3), ('F#5', .9, 1.0), ('A5', 1.9, 1.6)], FA + .2, .5, -.15, .22)
for tt in [ST + .3, ST + .7, ST + 1.0, ST + 1.6]: add(fx, pebble(1.0), tt, .04, R.uniform(-.5, .5))
# 11: Rahab: the scarlet cord, a soft song
RW, FX, LE, WT = [g_(k) for k in ['rahabw', 'flax', 'led', 'with']]
add(amb, wind(FX - CO + 1, .8), CO - .2, .04, .2); organ(['G2', 'D3', 'B3'], CO, FX, .24, .1, .6); harp(['G3', 'D4', 'G4', 'B4', 'D5', 'B4', 'G4', 'D4'], CO, LE, BT / 2, .27, .16); line('recorder', [('D5', 0, .6), ('B4', .6, .4), ('C5', 1.0, .4), ('D5', 1.4, 1.2), ('G5', 2.8, .8), ('E5', 3.6, .4), ('D5', 4.0, 1.1)], CO + .2, .34, -.2, .18, .06)
organ(['E3', 'B3', 'G4'], FX, LE, .22, .09, .4); Sn('hand_chimes', 'B5', FX + .1, 2, .28, .1, .1); organ(['A2', 'E3', 'C#4'], LE, WT, .26, .1, .3); steps(LE, WT, .03, 1.9, 5)
# 12: the Lord was with Joshua: the fullest bar
CL, FM, WH, CARD = g_('close'), g_('fame'), g_('whole'), g_('push_frame')
organ(['D3', 'A3', 'D4', 'F#4'], WT, FM, .32, .14, .4); Sn('tubular_bells', 'D4', WT + .1, 4.5, .55, 0, .3); harp(MAJ, WT, FM, BT / 2, .3, .17); line('violin', [('A4', 0, .4), ('D5', .4, .6), ('F#5', 1.0, 1.2)], CL - .2, .44, -.15, .21)
organ(['G2', 'D3', 'B3', 'D4', 'G4'], FM, FM + 1.1, .36, .16, .2); organ(['A2', 'E3', 'A3', 'C#4', 'E4'], FM + 1.1, WH + .1, .36, .16, .2); Sn('timpani', 'D3', FM, 2.6, .5, 0, .24); harp(['G3', 'B3', 'D4', 'G4', 'B4', 'D5'], FM, WH, BT / 4, .3, .17); line('violin', [('G5', 0, .7), ('E5', .7, 1.2)], FM + .1, .46, -.15, .22); horns(FM + .1, 1.6, .03, 4)
# the whole painting; the holy card
organ(['D3', 'A3', 'D4', 'F#4', 'A4'], WH, DUR + 2, .38, .2, .4); Sn('organ_pedal', 'D2', WH, DUR - WH + 2, .3, 0, .07, attack=.6); Sn('tubular_bells', 'D4', WH, 4.0, .52, 0, .29)
harp(['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'], WH, DUR - .2, .33, .32, .18)
line('violin', [('F#5', 0, .8), ('E5', .8, .3), ('D5', 1.1, .6), ('A4', 1.7, .9), ('B4', 2.6, .5), ('C#5', 3.1, .5), ('D5', 3.6, 2.4)], WH + .2, .46, -.15, .24)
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

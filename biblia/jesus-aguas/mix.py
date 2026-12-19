"""Score, foley and voice for Jesus anda sobre as águas (Escrituras Iluminadas). Writes out/mix.wav. Run from the library root after events.json."""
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
def crowd_cry(d=1.2, v=1.0):   # several men crying out, no words
    tm = t_(d); out = 0
    for f in [150, 178, 196, 236, 262]:
        g = f * (1 + .25 * np.sin(np.pi * np.minimum(1, tm / d)) + .02 * np.sin(2 * np.pi * R.uniform(5, 8) * tm)); ph = np.cumsum(2 * np.pi * g / SR); out = out + sum(np.sin(k * ph) / k for k in range(1, 12)) * np.clip((tm - R.uniform(0, .15)) / .08, 0, 1)
    x = bp(out, 500, 1200) + .6 * bp(out, 1800, 2900) + .25 * bp(out, 200, 500); return norm(x * np.minimum(1, (d - tm) / .5)) * v
BT = 60 / 76
SHORE, PUSH, CROWD, CLIMB, PRAY, LOOK, STORM, WAVE, ROW, GALE, RISE, TOUCH, LAID, WALK, SAW, GLOW, CRY, STILL, LIGHT, SELF, PSAYS, ASK, DARK, COME, OVER, PFOOT, STAND, GUST, TURN, FEAR, OUT, SINK, CALL, ABYSS, REACH, GRIP, LIFT, FACE, BOTH, BACK, ABOARD, CALM, MIRR, WORSH, SON, WIDE, CARD = [one(k) for k in ['shore', 'push', 'crowd', 'climb', 'pray', 'look', 'storm', 'wave', 'row', 'gale', 'rise', 'touch', 'laid', 'walk', 'saw', 'glow', 'cry', 'still', 'light', 'self', 'psays', 'ask', 'dark', 'come', 'over', 'pfoot', 'stand', 'gust', 'turn', 'fear', 'out', 'sink', 'call', 'abyss', 'reach', 'grip', 'lift', 'face', 'both', 'back', 'aboard', 'calm', 'mirror', 'worship', 'son', 'wide', 'push_frame']]
def organ(notes, a, b, v=.28, g=.11, att=.6):
    for j, n in enumerate(notes): Sn('organ_soft', n, a, b - a, v, -.2 + .4 * j / max(1, len(notes) - 1), g, attack=att)
def harp(notes, a, b, st, v=.28, g=.16):
    for k in range(int((b - a) / st)): Sn('harp', notes[k % len(notes)], a + k * st, 1.2, v, .22, g)
def line(inst, seq, t0, v, pan, g, att=.08):
    for n, s, l in seq: Sn(inst, n, t0 + s, l, v, pan, g, attack=att)
def goldstep(n, tt, g=1.0):   # a step of gold on the water: a chime, a small bell, a drop of water
    Sn('hand_chimes', n, tt, 1.8, .4, 0, .15 * g); Sn('glockenspiel', n, tt + .02, 1.3, .28, .1, .06 * g); add(fx, splash(.5), tt - .02, .035 * g, 0)
def storm(a, b, w=.12, s_=.16): add(amb, wind(b - a + 1.2, 1.0), max(0, a - .4), w, -.2); add(amb, sea(b - a + 1.2, 1.0), max(0, a - .4), s_, .15)
MAJ = ['D4', 'F#4', 'A4', 'D5', 'A4', 'F#4', 'E4', 'A4']
# 1 (hook): storm, and over it a chime for every step on the water
storm(0, SHORE - .6, .13, .17); Sn('organ_pedal', 'D2', 0, SHORE, .34, 0, .11, attack=.08); organ(['D3', 'A3'], .1, SHORE, .28, .1, .5)
Sn('tubular_bells', 'D4', .04, 3.6, .5, 0, .27); Hit('frame_drum', 'large', .02, .6, 0, .24)
for j, tt in enumerate([x for x in at('ring') if x < SHORE]): goldstep(['D5', 'E5', 'F5', 'A5', 'G5', 'A5', 'C5', 'D5'][j % 8], tt + .03)
for k, tt in enumerate(np.arange(2.05, SHORE - .3, BT)): Hit('frame_drum', 'large', tt, .42, 0, .2)
line('violin', [('A4', 0, .8), ('D5', .8, .9), ('C5', 1.7, .5), ('A4', 2.2, 1.0)], 1.9, .42, -.15, .19)
# 2: the evening beach, the crowd, the mountain
add(amb, sea(LOOK - SHORE + 1, .8), SHORE - .4, .05, .3); add(amb, murmur(CLIMB - SHORE + .8, 1.0), SHORE, .045, -.3)
organ(['D3', 'A3', 'D4'], SHORE, CLIMB, .24, .09); harp(['D4', 'A4', 'D5', 'F5', 'E5', 'C5', 'A4', 'G4'], SHORE, PRAY, BT / 2, .26, .15)
line('recorder', [('A4', 0, .4), ('D5', .4, .8), ('C5', 1.2, .4), ('A4', 1.6, .8), ('G4', 2.4, .4), ('A4', 2.8, .8), ('F4', 3.6, .4), ('G4', 4.0, .4), ('A4', 4.4, .9)], SHORE + .3, .36, -.2, .18, .05)
for k, tt in enumerate(np.arange(PUSH, PRAY, BT / 2)): Hit('frame_drum', 'large' if k % 4 == 0 else 'small', tt, .3 if k % 4 == 0 else .18, 0, .13)
for tt in [x for x in at('oar') if x < STORM]: add(fx, creak(.4), tt, .03, .2); add(fx, splash(.7), tt + .2, .06, .25)
for tt in at('step'): add(fx, stepgrass(1.0), tt, .06, -.1)
Sn('tubular_bells', 'A3', PRAY, 4.0, .44, 0, .24); organ(['D3', 'A3', 'D4', 'F#4'], PRAY - .1, STORM + .1, .28, .12, .5); Sn('hand_chimes', 'D6', PRAY + .4, 2, .3, .2, .1)
add(amb, wind(STORM - LOOK + 1, 1.0), LOOK - .2, .07, .4)
# 3: the boat tormented by the waves
storm(STORM, RISE - .3, .14, .18); Sn('organ_pedal', 'D2', STORM, RISE - STORM, .34, 0, .11, attack=.3); organ(['A2', 'F3'], STORM, RISE, .26, .09, .6)
Sn('timpani', 'D2', STORM, 2.4, .55, 0, .26); add(fx, splash(1.7), WAVE, .22, .3); Sn('timpani', 'D2', WAVE, 2.2, .5, 0, .22)
for k, tt in enumerate(np.arange(STORM + BT, RISE - .1, BT)): Hit('frame_drum', 'large', tt, .38 + .1 * (k % 2 == 0), 0, .2)
for tt in [x for x in at('oar') if x > STORM]: add(fx, creak(.5), tt, .055, -.2); add(fx, splash(.6), tt + .22, .07, -.1)
add(fx, flaps(1.2, 1.0, 9), GALE, .06, .1); add(fx, roar(1.3), GALE, .08, .3)
line('violin', [('A4', 0, .8), ('G4', .8, .4), ('F4', 1.2, .4), ('E4', 1.6, .8), ('F4', 2.4, .4), ('D4', 2.8, 1.0), ('A4', 4.0, 1.0)], STORM + .3, .46, -.15, .21)
# 4: the fourth watch: quiet on the mountain; one step: the gold is laid
add(amb, wind(WALK - RISE + .8, .8), RISE - .3, .045, .3); add(amb, sea(WALK - RISE + .6, .8), RISE, .045, .2)
Sn('organ_soft', 'D3', RISE, LAID - RISE, .2, 0, .08, attack=.5); Sn('recorder', 'A4', RISE + .2, .7, .28, -.1, .14, attack=.1); Sn('recorder', 'D5', RISE + .9, .9, .28, -.1, .14, attack=.1)
Sn('tubular_bells', 'D4', LAID, 4.5, .58, 0, .32); goldstep('D5', LAID, 1.6); add(fx, shimmer(1.6), LAID, .045, 0)
for j, n in enumerate(['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5']): Sn('harp', n, LAID + .04 + j * .07, 1.6, .32, -.2 + .08 * j, .17)
storm(WALK, SAW, .1, .13); organ(['D3', 'A3', 'D4', 'F#4'], LAID, SAW, .3, .13, .4); harp(MAJ, WALK, SAW, BT / 2, .28, .16)
for j, tt in enumerate([x for x in at('ring') if x > LAID]): goldstep(['E5', 'F#5', 'A5', 'B5', 'A5'][j % 5], tt)
for k, tt in enumerate(np.arange(WALK, SAW, BT)): Hit('frame_drum', 'large', tt, .34, 0, .17)
line('violin', [('D5', 0, .6), ('E5', .6, .3), ('F#5', .9, 1.0), ('E5', 1.9, 1.0)], WALK + .1, .42, -.15, .2)
# 5: they see him, they cry out
storm(SAW, STILL - .5, .14, .17); organ(['D3', 'F3', 'G#3'], SAW, STILL - .1, .28, .1, .3); Sn('organ_pedal', 'D2', SAW, STILL - SAW, .34, 0, .1, attack=.2)
add(fx, creak(.9), SAW + .2, .05, -.2); add(fx, crowd_cry(1.3), CRY + .05, .075, .1); add(fx, crowd_cry(1.0), CRY + 1.1, .04, .3)
for k, tt in enumerate(np.arange(SAW, STILL - .25, .2)): Hit('frame_drum', 'small' if k % 2 else 'large', tt, .22 + .012 * k, 0, .17)
line('violin', [('A4', 0, .4), ('Bb4', .4, .4), ('A4', .8, .4), ('C5', 1.2, .6), ('D5', 2.0, .4), ('C#5', 2.4, 1.6)], SAW + .2, .44, -.15, .19)
# 6: "Sou eu": the band falls silent; a held note; the light goes out over the water
add(amb, wind(OVER - STILL, .8), STILL - .2, .045, -.2); add(amb, sea(GUST - STILL, .8), STILL, .065, .1)
Sn('organ_soft', 'D3', STILL + .1, SELF - STILL, .22, 0, .08, attack=.8); Sn('tubular_bells', 'D4', LIGHT, 4.5, .5, 0, .27); add(fx, shimmer(2.6), LIGHT, .035, 0)
for j, n in enumerate(['D5', 'A5', 'D6']): Sn('hand_chimes', n, LIGHT + .3 + j * .6, 2.2, .3, -.2 + .25 * j, .11)
organ(['D3', 'A3', 'D4', 'F#4'], SELF - .1, PSAYS + .2, .3, .13, .5); Sn('tubular_bells', 'A3', SELF, 4.0, .48, 0, .26); harp(MAJ, SELF, PSAYS, BT / 2, .26, .14)
# 7: Peter asks; the dark water
organ(['G2', 'D3', 'B3'], PSAYS, ASK + .1, .26, .1, .5); organ(['A2', 'E3', 'A3'], ASK, COME, .26, .1, .4)
line('recorder', [('B4', 0, .5), ('D5', .5, .5), ('C5', 1.0, .4), ('B4', 1.4, .9), ('A4', 2.4, .6), ('E5', 3.0, 1.1)], PSAYS + .2, .34, -.2, .17, .06)
add(amb, deepsea(COME - DARK + .5, 1.0), DARK, .14, 0); Hit('frame_drum', 'large', DARK + .1, .4, 0, .2); Hit('frame_drum', 'large', DARK + .1 + BT, .34, 0, .18)
# 8: near silence, then the word
Sn('organ_soft', 'A2', COME, OVER - COME + .3, .2, 0, .07, attack=.3); vem = Ls(7) + .75
Sn('tubular_bells', 'D4', vem + .35, 4.0, .56, 0, .3); Sn('hand_chimes', 'F#5', vem + .4, 2, .34, .1, .12)
# 9: he goes down; his own steps of gold
storm(OVER, GUST - .4, .05, .07); add(fx, creak(.7), OVER + .2, .05, .2); add(fx, knock(.7, 120), OVER + .9, .06, .2)
Sn('organ_soft', 'D3', OVER, PFOOT - OVER, .22, 0, .08, attack=.5)
for k in range(5): Hit('frame_drum', 'small', PFOOT - 1.0 + k * .2, .12 + .05 * k, 0, .14)
goldstep('D5', PFOOT, 1.7); Sn('tubular_bells', 'A3', PFOOT, 4.0, .54, 0, .29); add(fx, shimmer(1.4), PFOOT, .04, 0)
organ(['D3', 'A3', 'D4', 'F#4'], PFOOT, GUST, .3, .13, .3); harp(MAJ, PFOOT + .1, GUST - .1, BT / 2, .3, .17)
for j, tt in enumerate(at('pring')): goldstep(['E5', 'F#5', 'A5', 'B5', 'D6'][j], tt, 1.15)
line('violin', [('A4', 0, .4), ('D5', .4, .8), ('E5', 1.2, .4), ('F#5', 1.6, 1.6)], STAND + .2, .42, -.15, .2)
# 10: the wind; the great wave; the gold goes dark, note by note
storm(GUST, ABYSS - .7, .19, .2); add(fx, roar(2.8), GUST, .2, .3); add(fx, whoosh(1.4), GUST, .09, .3); add(fx, flaps(1.6, 1.0, 9), GUST, .05, .2)
Sn('organ_pedal', 'D2', GUST, ABYSS - GUST, .36, 0, .12, attack=.3); organ(['D3', 'F3', 'Ab3'], GUST + .4, OUT, .3, .11, .5); Sn('timpani', 'D2', TURN, 2.6, .65, 0, .3)
for k, tt in enumerate(np.linspace(0, 1, 10) ** .75 * (OUT - GUST - .1) + GUST): Hit('frame_drum', 'large', tt, .28 + .05 * k, 0, .22)
for j, tt in enumerate(at('dim')): Sn('glockenspiel', ['D6', 'Bb5', 'A5', 'F5', 'E5', 'D5'][j], tt, .9, .34, .3 - .1 * j, .11); Sn('hand_chimes', ['D5', 'Bb4', 'A4', 'F4', 'E4', 'D4'][j], tt, .8, .3, .3 - .1 * j, .09)
organ(['Bb2', 'F3', 'D4'], OUT, ABYSS + .2, .28, .1, .3); add(fx, splash(1.5), SINK - .05, .2, 0); add(fx, bubbles(ABYSS - SINK + .8, 1.0, 8), SINK, .05, 0)
for k, tt in enumerate(np.arange(SINK, ABYSS - .1, BT / 2)): Hit('frame_drum', 'large', tt, .34 + .03 * k, 0, .21)
line('violin', [('D5', 0, .5), ('C5', .5, .4), ('Bb4', .9, .5), ('A4', 1.4, 1.2)], SINK + .1, .46, -.15, .2)
# 11: under the water: silence; then the hand
add(amb, deepsea(REACH - ABYSS + .5, 1.0), ABYSS - .1, .2, 0); add(fx, heart(1.0), ABYSS + .15, .24, 0)
add(fx, whoosh(.8), REACH - .1, .05, -.2); Sn('organ_soft', 'A2', REACH, GRIP - REACH + .1, .24, 0, .08, attack=.3)
add(fx, X.thump(.5, 80), GRIP, .16, 0); Sn('tubular_bells', 'D4', GRIP, 5.0, .66, 0, .36); Sn('timpani', 'D3', GRIP, 3.0, .5, 0, .25); add(fx, shimmer(2.0), GRIP, .045, 0)
organ(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5'], GRIP, FACE + .2, .36, .16, .15); harp(['D4', 'F#4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5'], GRIP + .05, FACE, .2, .32, .18)
add(fx, splash(1.8), LIFT, .24, .1); line('violin', [('A4', 0, .4), ('D5', .4, .6), ('F#5', 1.0, 1.2)], GRIP + .05, .46, -.15, .21)
storm(LIFT, CALM - .6, .1, .12); organ(['B2', 'F#3', 'D4'], FACE, BOTH + .2, .26, .1, .5); organ(['G2', 'D3', 'B3'], BOTH, BACK + .1, .26, .1, .4); line('recorder', [('F#4', 0, .7), ('E4', .7, .5), ('D4', 1.2, 1.1)], BOTH - .6, .3, -.2, .15, .1)
# 12: into the boat; the wind stops; the stars in the water
organ(['A2', 'E3', 'C#4'], BACK, CALM, .28, .11, .3); harp(['A3', 'E4', 'A4', 'C#5', 'E5', 'C#5', 'A4', 'E4'], BACK, CALM - .1, BT / 2, .28, .16)
for j, tt in enumerate(at('bring')): goldstep(['A5', 'B5', 'C#6'][j], tt)
add(fx, knock(.9, 110), ABOARD + .1, .12, 0); add(fx, creak(.6), ABOARD + .3, .05, -.1); add(amb, murmur(CALM - ABOARD + .4, .7), ABOARD, .035, .1)
Sn('tubular_bells', 'D4', CALM + .1, 6.0, .46, 0, .26); add(amb, sea(DUR - CALM, .6), CALM - .3, .028, .2)
for j, n in enumerate(['D5', 'F#5', 'A5', 'D6', 'E6', 'A5', 'F#6']): Sn('hand_chimes' if j % 2 else 'glockenspiel', n, MIRR - .5 + j * .28, 2.2, .28, -.4 + .13 * j, .09)
Sn('organ_soft', 'D3', CALM + .8, WORSH - CALM - .6, .2, 0, .075, attack=1.0)
# 13: they worship him: the fullest bar
organ(['D3', 'A3', 'D4', 'F#4'], WORSH, SON, .32, .14, .5); line('recorder', [('A4', 0, .5), ('B4', .5, .5), ('D5', 1.0, 1.0)], WORSH + .1, .34, -.2, .17)
Sn('tubular_bells', 'D4', SON, 5.0, .6, 0, .33); Sn('timpani', 'D3', SON, 3.0, .5, 0, .24); organ(['G2', 'D3', 'B3', 'D4', 'G4'], SON, SON + 1.5, .36, .16, .2); organ(['A2', 'E3', 'A3', 'C#4', 'E4'], SON + 1.5, WIDE + .1, .36, .16, .2)
harp(['G3', 'B3', 'D4', 'G4', 'B4', 'D5'], SON, SON + 1.5, .25, .3, .17); harp(['A3', 'C#4', 'E4', 'A4', 'C#5', 'E5'], SON + 1.5, WIDE, .25, .3, .17)
line('violin', [('B4', 0, .5), ('D5', .5, .5), ('G5', 1.0, .6), ('E5', 1.6, 1.3)], SON, .46, -.15, .22)
# the whole painting; the holy card
organ(['D3', 'A3', 'D4', 'F#4', 'A4'], WIDE, DUR + 2, .38, .2, .4); Sn('organ_pedal', 'D2', WIDE, DUR - WIDE + 2, .3, 0, .07, attack=.6); Sn('tubular_bells', 'D4', WIDE, 4.0, .52, 0, .29)
harp(['D4', 'A4', 'D5', 'F#5', 'A5', 'F#5', 'D5', 'A4'], WIDE, DUR - .2, .33, .32, .18)
line('violin', [('F#5', 0, .8), ('E5', .8, .3), ('D5', 1.1, .6), ('A4', 1.7, .9), ('B4', 2.6, .5), ('C#5', 3.1, .5), ('D5', 3.6, 2.4)], WIDE + .2, .46, -.15, .24)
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

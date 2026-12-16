"""Beat for a Reel: 100 bpm trap-lite in A minor + whooshes on scene starts + ducking under the voice. out: music.wav"""
import sys, json, numpy as np, soundfile as sf
D, OUT = sys.argv[1], sys.argv[2]; W = json.load(open(f'{D}/words.json')); TOT = W['total']; SR = 48000; N = int(TOT * SR) + SR
rng = np.random.default_rng(3); out = np.zeros((N, 2), np.float32); BT = 60 / 100
def put(x, t, g=1, pan=0):
    i = int(t * SR); x = x[:max(0, N - i)]; out[i:i + len(x), 0] += x * g * (1 - max(0, pan)); out[i:i + len(x), 1] += x * g * (1 + min(0, pan))
def kick(): t = np.arange(int(.35 * SR)) / SR; f = 50 + 110 * np.exp(-t * 28); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7)
def snare(): t = np.arange(int(.22 * SR)) / SR; n = rng.standard_normal(len(t)); n = n - np.convolve(n, np.ones(6) / 6, 'same'); return (n * .6 + np.sin(2 * np.pi * 190 * t) * .5) * np.exp(-t * 18)
def hat(): t = np.arange(int(.05 * SR)) / SR; n = rng.standard_normal(len(t)); n = n - np.convolve(n, np.ones(3) / 3, 'same'); return n * np.exp(-t * 90) * .5
def sub(f, d): t = np.arange(int(d * SR)) / SR; return np.sin(2 * np.pi * f * t) * np.minimum(1, t / .01) * np.exp(-t * 1.2)
def pluck(f, d=.5): t = np.arange(int(d * SR)) / SR; return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.6 for k in range(1, 6)) * np.exp(-t * 6) * .4
def whoosh(d=.45):
    t = np.arange(int(d * SR)) / SR; n = rng.standard_normal(len(t)); env = np.sin(np.pi * t / d) ** 2
    return np.convolve(n, np.ones(8) / 8, 'same') * env * .5
chords = [[220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7], [164.8, 207.7, 246.9]]
basses = [55, 43.65, 49, 41.2]
t = 0; bar = 0
while t < TOT:
    for b in range(4):
        tb = t + b * BT
        if b in (0, 2) or (b == 3 and bar % 2): put(kick(), tb, .9)
        if b in (1, 3): put(snare(), tb, .45, .05)
        for h in range(2 if bar % 4 != 3 else 4): put(hat(), tb + h * BT / (2 if bar % 4 != 3 else 4), .25, .3)
    put(sub(basses[bar % 4], BT * 4), t, .55)
    for k, f in enumerate(chords[bar % 4]): put(pluck(f * 2), t + k * .02, .18, -.2 + .2 * k); put(pluck(f * 2), t + 2 * BT + k * .02, .12, -.2 + .2 * k)
    t += 4 * BT; bar += 1
starts = [0.0] + [l['s'] - .12 for l in W['lines'][1:]]
for s in starts[1:]: put(whoosh(), s - .3, .5, 0)
# duck under the voice
act = np.zeros(N)
for w in W['words']: act[int(w['s'] * SR):int(w['e'] * SR)] = 1
k = int(.15 * SR); act = np.convolve(act, np.ones(k) / k, 'same'); out *= (1 - .55 * act)[:, None]
out *= .5 / max(1e-6, np.abs(out).max()); fade = np.clip((TOT - np.arange(N) / SR) / .6, 0, 1); out *= fade[:, None]
sf.write(OUT, out[:int(TOT * SR)], SR)

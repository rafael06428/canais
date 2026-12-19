"""Efeitos sintetizados por cena: chuva, corrida na água, arranhar porta, casa quente. uso: sfx.py words.json story.json out.wav"""
import sys, json, numpy as np, soundfile as sf
W = json.load(open(sys.argv[1])); S = json.load(open(sys.argv[2])); SR = 48000
TOT = W['total']; L = W['lines']; N = int(TOT * SR) + SR; out = np.zeros(N); rng = np.random.default_rng(1)
st = [0.0] + [L[i]['s'] - .08 for i in range(1, len(L))]; en = st[1:] + [TOT]
def lp(x, a): 
    y = np.zeros_like(x); acc = 0.0
    for i in range(len(x)): acc += a * (x[i] - acc); y[i] = acc
    return y
noise = rng.standard_normal(N)
# rain: band noise (cheap IIR via cumulative trick)
def band(x, k): 
    c = np.cumsum(x); y = (c[k:] - c[:-k]) / k; return np.concatenate([np.zeros(k), y])
rain = band(noise, 6) - band(noise, 40); rain /= np.abs(rain).max() + 1e-9
for i, sc in enumerate(S['scenes']):
    a, b = int(st[i] * SR), int(en[i] * SR); fx = sc.get('fx')
    seg = np.arange(b - a) / SR; env = np.minimum(1, seg / .3) * np.minimum(1, (len(seg) / SR - seg) / .3)
    if fx in ('rain', 'run', 'door'):
        g = {'rain': .32, 'run': .26, 'door': .18}[fx]; out[a:b] += rain[a:b] * g * env
        # occasional drips
        for t0 in rng.uniform(0, len(seg) / SR, 6):
            n = int(.05 * SR); j = a + int(t0 * SR); tt = np.arange(n) / SR
            out[j:j + n] += np.sin(2 * np.pi * rng.uniform(900, 1600) * tt) * np.exp(-tt * 60) * .12
    if fx == 'run':   # splashy steps
        for t0 in np.arange(0.1, len(seg) / SR, .22):
            n = int(.09 * SR); j = a + int(t0 * SR); tt = np.arange(n) / SR
            out[j:j + n] += band(rng.standard_normal(n), 3) * np.exp(-tt * 35) * .55
    if fx == 'door':  # three soft scratches then a creak near the end of the line
        for t0 in (.6, 1.0, 1.4):
            n = int(.25 * SR); j = a + int(t0 * SR); tt = np.arange(n) / SR
            out[j:j + n] += band(rng.standard_normal(n), 2) * np.sin(np.pi * tt / .25) * .35
    if fx == 'home':  # soft warm room tone + a gentle chime
        out[a:b] += band(noise[a:b], 200) * 2.0 * env * .3
        n = int(1.5 * SR); tt = np.arange(n) / SR; j = a + int(.2 * SR)
        out[j:j + n] += (np.sin(2 * np.pi * 1318 * tt) + .5 * np.sin(2 * np.pi * 1976 * tt)) * np.exp(-tt * 2.5) * .08
out = out[:int(TOT * SR)]; out /= max(1e-9, np.abs(out).max()) * 1.25
sf.write(sys.argv[3], np.stack([out, out], 1), SR)

# Natal 3D v3 "profissional": corte enxuto, vozes separadas da música do Canva, trilha orquestral única, narrador só fora das falas.
import os, sys, json, subprocess
import numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/home/claude/lemo')
from core.audio import sampler as S
from core.audio.sfx import SR, add, norm, bp, lp, noise, brown, t_, limit
S.seed(7); R = np.random.default_rng(3)
W = '/home/claude/natal3d'; os.chdir(W)
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))

# ---------------- montagem (clip, entrada, saída)
EDL = [('c1', 0.0, 5.0), ('c1', 7.5, 13.6), ('c2', 0.0, 5.0), ('cC', 0.0, 13.0), ('cD', 0.0, 13.8), ('cE', 2.8, 13.4), ('c4', 0.0, 15.05)]
HOLD = 2.2
T0 = np.cumsum([0] + [b - a for _, a, b in EDL])          # início de cada trecho na linha do tempo
TOT = T0[-1] + HOLD
def at(k, local): return T0[k] + (local - EDL[k][1])     # tempo do filme para um instante local do clipe do trecho k
print('trechos', [round(x, 2) for x in T0], 'total', round(TOT, 2))

if not os.path.exists('v3_video.mp4') or '--video' in sys.argv:
    f = ''
    for k, (c, a, b) in enumerate(EDL):
        f += f'[{k}:v]trim={a}:{b},setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,fps=30,setsar=1[v{k}];'
    f += ''.join(f'[v{k}]' for k in range(len(EDL))) + f'concat=n={len(EDL)}:v=1:a=0[vc];'
    # acabamento: leve unificação de cor, grão fino, vinheta suave
    f += f'[vc]tpad=stop_mode=clone:stop_duration={HOLD},eq=contrast=1.04:saturation=0.94:gamma=0.98,colorbalance=rs=0.02:bs=-0.02:rh=0.02,noise=alls=5:allf=t,vignette=PI/6[v]'
    sh('ffmpeg -y -v error ' + ' '.join(f'-i canva/{c}.mp4' for c, _, _ in EDL) + f' -filter_complex "{f}" -map "[v]" -an -c:v libx264 -preset veryfast -crf 16 v3_video.mp4')

N = int(TOT * SR) + SR
def rd(p):
    x, sr = sf.read(p, dtype='float32', always_2d=True)
    if sr != SR: x = soxr.resample(x, sr, SR)
    return x
def place(buf, x, t, g=1.0):
    s = int(t * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g

# ---------------- vozes dos personagens (stems do spleeter) e ambiente dos clipes sem fala
vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
for k, (c, a, b) in enumerate(EDL):
    i0, i1 = int(a * SR), int(b * SR)
    if c in ('cC', 'cD', 'cE'):
        v = rd(f'sep/out/{c}/vocals.wav')[i0:i1].copy()
        # tira o resto de música que vaza nos silêncios do stem (portão suave)
        m = np.abs(v).mean(1); env = np.convolve(m, np.ones(2400) / 2400, 'same'); gate = np.clip((env - .004) / .01, 0, 1)
        gate = np.convolve(gate, np.ones(4800) / 4800, 'same'); v *= gate[:, None]
        fade = np.ones(len(v)); n = int(.03 * SR); fade[:n] = np.linspace(0, 1, n); fade[-n:] = np.linspace(1, 0, n); v *= fade[:, None]
        place(vox, v, T0[k], 1.0)
    else:
        x = rd(f'sep/out/{c}/accompaniment.wav')[i0:i1].copy()
        n = int(.25 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]
        place(amb, x, T0[k], .55)

# ---------------- narrador (voz do canal) só onde nenhum personagem fala
NAR = [('01', at(0, .5)), ('02', at(1, 10.1)), ('03', at(2, .35)), ('06', at(6, .3)), ('09', at(6, 6.9))]
nar = np.zeros((N, 2), np.float32)
for i, t in NAR:
    x = rd(f'voice/{i}.wav'); x = np.repeat(x[:, :1], 2, 1); place(nar, x, t, 1.0)

# ---------------- vento e fogo contínuos (ligam as cenas)
def wind(d):
    tm = t_(d); return norm(bp(brown(d), 160, 1100) * (.6 + .4 * np.sin(2 * np.pi * .17 * tm) ** 2))
def fire(d):
    x = lp(noise(d), 600) * .4
    for c in R.uniform(0, d, int(d * 5)):
        i = int(c * SR); k = np.exp(-np.arange(500) / 50) * R.uniform(.3, 1); x[i:i + 500] += (bp(noise(500 / SR), 2500, 7000) * k)[:len(x) - i]
    return norm(x)
wd = wind(at(6, 0)); add(amb, wd * np.minimum(1, t_(len(wd) / SR) / 2), 0, .05)
fr = fire(T0[2]); add(amb, fr, 0, .03, -.3)
fr2 = fire(at(5, 11.5) - T0[5]); add(amb, fr2, T0[5], .025, -.3)
def step(v=1.0):
    d = .11; return norm(lp(noise(d), 900) * np.exp(-t_(d) / .02)) * v
for j, t in enumerate(np.arange(at(5, 11.6), T0[6] - .1, .19)): add(amb, step(), t, .18 * (1 - .15 * (j % 2)), (-.3, .3)[j % 2])

# ---------------- trilha orquestral (Ré maior, amostras VSCO2/VCSL)
mus = np.zeros((N, 2), np.float32)
def n_(inst, p, t, d, v, g=1.0, pan=0, att=0.0, rel=None):
    add(mus, S.note(inst, p, d, v, attack=att, release=rel), t, g, pan)
def pad(t, d, notes, v=.35, g=.55, att=1.2):
    lo = [p for p in notes if S.midi(p) < 55]; hi = [p for p in notes if S.midi(p) >= 55]
    for p in lo: n_('cellos', p, t, d, v, g, -.2, att, 1.5)
    for p in hi: n_('violas' if S.midi(p) < 64 else 'violins', p, t, d, v, g * .8, .2, att, 1.5)
def harp(t, notes, step=.22, v=.45, g=.5):
    for j, p in enumerate(notes): n_('harp', p, t + j * step, 2.5, v, g, -.4 + .8 * j / max(1, len(notes) - 1))
D, G, A, Bm, Em = ['D2', 'A2', 'F#3', 'A3', 'D4'], ['G2', 'D3', 'B3', 'D4', 'G4'], ['A2', 'E3', 'C#4', 'E4', 'A4'], ['B1', 'F#2', 'D3', 'F#3', 'B3'], ['E2', 'B2', 'G3', 'B3', 'E4']
# noite nos campos
pad(0, 7.6, D, .3); harp(.4, ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']); harp(3.9, ['B2', 'F#3', 'B3', 'D4', 'F#4'])
for j, (p, d) in enumerate([('A4', 1.4), ('F#4', .8), ('G4', .8), ('A4', 2.2)]): n_('flute', p, .9 + sum(x for _, x in [('A4', 1.4), ('F#4', .8), ('G4', .8), ('A4', 2.2)][:j]), d, .42, .4, .1)
pad(T0[1], at(2, 0) - T0[1] + .6, Bm, .3)
# a luz aparece
tl = at(1, 10.0)
for j, p in enumerate(['A5', 'D6', 'F#6', 'A6', 'D7']): add(mus, S.note('glockenspiel', p, 1.5, .35), tl + j * .12, .22, .3)
n_('violins', 'F#5', tl, 3.2, .3, .35, .2, 1.5, 1.2); n_('violins', 'A5', tl + .6, 2.8, .3, .3, .3, 1.2, 1.2)
# o anjo desce
ta = T0[2]
add(mus, S.hit('timpani', None, .35), ta - .9, .3); n_('tubular_bells', 'D5', ta + .05, 3, .5, .3)
pad(ta, 5.4, G, .45, .65, 1.0); n_('horn', 'D4', ta + .4, 4.2, .45, .45, 0, .6, 1.2); n_('horn', 'B3', ta + .4, 4.2, .4, .4, 0, .6, 1.2)
# o anjo fala (pp, só sustento)
tc = T0[3]
pad(tc, 6.0, D, .22, .4, 1.6); pad(tc + 6.0, 7.2, A + ['G4'], .24, .42, 1.6)
harp(at(3, 4.75), ['A3', 'D4', 'F#4']); harp(at(3, 6.9), ['C#4', 'E4', 'A4'])
harp(at(3, 11.45), ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'F#5'], .16, .5, .55)
# o sinal (ternura) e o Glória
td = T0[4]
pad(td, 7.6, G, .2, .38, 1.4)
for j, p in enumerate(['G5', 'B5', 'D6']): add(mus, S.note('glockenspiel', p, 1.2, .25), at(4, 2.2) + j * .3, .15, .2)
tg = at(4, 7.6)
add(mus, S.hit('timpani', None, .5), tg - .05, .35)
pad(tg, 6.4, ['D2', 'D3', 'A3', 'F#4', 'A4', 'D5'], .55, .75, .25)
for p in ['D4', 'F#4', 'A4']: n_('horn', p, tg, 4.0, .55, .45, 0, .2, 1.5)
n_('tubular_bells', 'A5', tg, 3, .45, .3, .3); n_('tubular_bells', 'D5', tg + 1.2, 3, .4, .25, -.3)
for j, p in enumerate(['D6', 'F#6', 'A6', 'D7', 'A6', 'F#6']): add(mus, S.note('glockenspiel', p, 1.0, .3), tg + .2 + j * .2, .16, .3)
# os pastores: pizzicato que acelera na corrida
te = T0[5]
for j in range(14):
    t = te + .3 + j * .5
    if t > at(5, 11.6): break
    n_('violins_pizz', ['D4', 'A4', 'F#4', 'A4', 'G4', 'B4', 'E4', 'A4'][j % 8], t, .3, .5, .45, .3)
    if j % 2 == 0: n_('cellos_pizz', ['D3', 'G2', 'A2', 'D3'][(j // 2) % 4], t, .4, .55, .45, -.3)
tr = at(5, 11.5)
for j in range(int((T0[6] - tr) / .25)):
    t = tr + j * .25
    n_('violins_pizz', ['D5', 'A4', 'F#4', 'A4'][j % 4], t, .2, .55, .5, .3)
    if j % 2 == 0: n_('cellos_pizz', ['D3', 'A2'][(j // 2) % 2], t, .3, .6, .5, -.3)
for j, (p, d) in enumerate([('F#5', .25), ('G5', .25), ('A5', .5), ('B5', .25), ('A5', .25), ('F#5', .5), ('D5', 1.0)]):
    n_('flute', p, tr + sum(x for _, x in [('F#5', .25), ('G5', .25), ('A5', .5), ('B5', .25), ('A5', .25), ('F#5', .5), ('D5', 1.0)][:j]), d, .5, .45, .1)
# a manjedoura: canção de ninar
tm0 = T0[6]
pad(tm0, 5.0, G, .25, .45, 1.8); pad(tm0 + 5.0, 5.0, Em + ['A4'], .22, .42, 1.8); pad(tm0 + 10.0, TOT - tm0 - 10.0 + .5, D, .26, .5, 1.6)
mel = [('F#5', 1.0), ('E5', .5), ('D5', 1.5), ('A4', 1.0), ('B4', 1.0), ('A4', 2.0)]
for j, (p, d) in enumerate(mel): add(mus, S.note('glockenspiel', p, d, .3), at(6, 6.3) + sum(x for _, x in mel[:j]), .14, .1)
harp(at(6, 11.0), ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'F#5', 'A5'], .18, .45, .5)
n_('tubular_bells', 'D5', TOT - 4.8, 4, .35, .22)
mus *= np.minimum(1, np.arange(N) / (SR * 1.5))[:, None]
mus[int((TOT - 2.0) * SR):] *= np.linspace(1, 0, N - int((TOT - 2.0) * SR))[:, None]

# ---------------- mixagem: música e ambiente abaixam sob qualquer voz
voice = vox + nar
e = np.convolve(np.abs(voice).mean(1), np.ones(4800) / 4800, 'same'); duck = 1 - .55 * np.clip(e / .02, 0, 1)
duck = np.convolve(duck, np.ones(9600) / 9600, 'same')[:, None]
mix = voice * 1.0 + mus * .55 * duck + amb * (.6 + .4 * duck)
mix = mix[:int(TOT * SR)]
mix = mix / max(1e-6, np.abs(mix).max()) * .9
sf.write('v3_mix.wav', mix.astype(np.float32), SR)
sh('ffmpeg -y -v error -i v3_mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=11:print_format=none -ar 48000 v3_mix_ln.wav')

# ---------------- legendas: branco = narrador, amarelo = personagens (tempos reais das falas)
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', '', '[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Anton,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 'Style: Fala,Anton,62,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 'Style: Title,Anton,110,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,7,3,5,60,60,0,1',
 'Style: Ref,Anton,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,5,2,5,60,60,0,1',
 '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
def chunks(s, e, text, style, n=6):
    ws = text.split(); grp = [ws[j:j + n] for j in range(0, len(ws), n)]; L = sum(len(' '.join(g)) for g in grp); c = s
    for g in grp:
        x = c + (e - s) * len(' '.join(g)) / L
        ass.append(f'Dialogue: 0,{ts(c)},{ts(x)},{style},,0,0,0,,{" ".join(g).upper()}'); c = x
NT = {'01': 'Naquela noite, nos campos de Belém, havia pastores guardando o seu rebanho.', '02': 'E um anjo do Senhor apareceu-lhes.',
      '03': 'A glória do Senhor os cercou de luz. E tiveram grande temor.',
      '06': 'Os pastores foram depressa, e acharam Maria, e José, e o menino deitado na manjedoura.', '09': 'E Maria guardava todas estas coisas, meditando-as no seu coração.'}
for i, t in NAR: chunks(t, t + dur(f'voice/{i}.wav') + .2, NT[i], 'Cap')
FALAS = [(3, 0.05, 1.21, 'Não temais!'), (3, 1.73, 4.71, 'Eis que vos trago boas novas de grande alegria,'), (3, 5.16, 6.89, 'que será para todo o povo.'),
         (3, 7.59, 9.52, 'Hoje vos nasceu um Salvador,'), (3, 9.93, 11.41, 'que é Cristo, o Senhor!'),
         (4, 0.05, 1.96, 'E isto vos será por sinal:'), (4, 2.52, 6.73, 'achareis o menino envolto em panos, deitado numa manjedoura.'),
         (4, 7.76, 11.49, 'Glória a Deus nas alturas, e paz na terra!'),
         (5, 3.66, 5.29, 'Vamos já até Belém!'), (5, 5.83, 7.07, 'Vejamos isso'), (5, 8.11, 10.68, 'que o Senhor nos fez saber!')]
for k, a, b, txt in FALAS: chunks(at(k, a), at(k, b) + .15, txt, 'Fala')
ass.append(f'Dialogue: 1,{ts(TOT - 5.2)},{ts(TOT)},Title,,0,0,0,,{{\\fad(700,300)\\pos(960,150)}}O NASCIMENTO DE JESUS')
ass.append(f'Dialogue: 1,{ts(TOT - 4.9)},{ts(TOT)},Ref,,0,0,0,,{{\\fad(700,300)\\pos(960,250)}}LUCAS 2')
open('cap3.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i v3_video.mp4 -i v3_mix_ln.wav -filter_complex "[0:v]subtitles=cap3.ass:fontsdir=.,fade=t=in:d=0.6,fade=t=out:st={TOT - .9:.2f}:d=0.9[v]" '
   f'-map "[v]" -map 1:a -t {TOT:.2f} -c:v libx264 -pix_fmt yuv420p -profile:v high -preset medium -crf 20 -c:a aac -b:a 192k -movflags +faststart "Natal 3D v3.mp4"')
print('ok', dur('Natal 3D v3.mp4'))

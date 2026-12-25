# Davi e Golias anime: montagem (corte enxuto, vozes separadas, narrador nas lacunas, trilha orquestral única)
import os, sys, subprocess, numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/home/claude/lemo')
from core.audio import sampler as S
from core.audio.sfx import SR, add, norm, bp, lp, noise, brown, t_
S.seed(5); os.chdir('/home/claude/davi_anime')
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
OUT = sys.argv[1] if len(sys.argv) > 1 else 'Davi anime'
# (clip, in, out, crop) crop = fração da largura mantida a partir da esquerda (tira a bandeira moderna do plano 3 do A)
EDL = [('A', 5.0, 9.5, 1.0), ('A', 9.5, 15.05, 0.78), ('B', 0.0, 13.9, 1.0), ('C', 1.2, 15.05, 1.0)]
for extra in sys.argv[2:]:
    c, a, b = extra.split(':'); EDL.append((c, float(a), float(b), 1.0))
SPK = {'B', 'C', 'E', 'F'}
HOLD = float(os.environ.get('HOLD', 1.5))
T0 = np.cumsum([0] + [b - a for _, a, b, _ in EDL]); TOT = T0[-1] + HOLD
at = lambda k, l: T0[k] + (l - EDL[k][1])
f = ''
for k, (c, a, b, cr) in enumerate(EDL):
    crop = f',crop=iw*{cr}:ih*{cr}:0:0' if cr < 1 else ''
    f += f'[{k}:v]trim={a}:{b},setpts=PTS-STARTPTS{crop},scale=1920:1080:flags=lanczos,fps=30,setsar=1[v{k}];'
f += ''.join(f'[v{k}]' for k in range(len(EDL))) + f'concat=n={len(EDL)}:v=1:a=0,tpad=stop_mode=clone:stop_duration={HOLD},eq=contrast=1.03:saturation=0.97,noise=alls=4:allf=t,vignette=PI/6,format=yuv420p[v]'
sh('ffmpeg -y -v error ' + ' '.join(f'-i clips/{c}.mp4' for c, _, _, _ in EDL) + f' -filter_complex "{f}" -map "[v]" -an -c:v libx264 -preset veryfast -crf 16 vid.mp4')
N = int(TOT * SR) + SR
def rd(p):
    x, sr = sf.read(p, dtype='float32', always_2d=True)
    return soxr.resample(x, sr, SR) if sr != SR else x
def place(buf, x, t, g=1.0):
    s = int(t * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g
vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
for k, (c, a, b, _) in enumerate(EDL):
    i0, i1 = int(a * SR), int(b * SR)
    if c in SPK:
        v = rd(f'sep/out/{c}/vocals.wav')[i0:i1].copy()
        m = np.abs(v).mean(1); env = np.convolve(m, np.ones(2400) / 2400, 'same'); gate = np.convolve(np.clip((env - .004) / .01, 0, 1), np.ones(4800) / 4800, 'same'); v *= gate[:, None]
        n = int(.03 * SR); v[:n] *= np.linspace(0, 1, n)[:, None]; v[-n:] *= np.linspace(1, 0, n)[:, None]; place(vox, v, T0[k])
        x = rd(f'sep/out/{c}/accompaniment.wav')[i0:i1].copy(); n = int(.2 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]; place(amb, x, T0[k], .18)
    else:
        x = rd(f'sep/out/{c}/accompaniment.wav')[i0:i1].copy(); n = int(.2 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]; place(amb, x, T0[k], .6)
NAR = [('n1', at(0, 5.2)), ('n2', at(1, 9.9))] + ([('n3', None)] if False else [])
NAR += [tuple(x.split('@')) for x in os.environ.get('NAR', '').split(',') if x]
nar = np.zeros((N, 2), np.float32); NARt = []
for i, t in NAR:
    t = float(t); x = rd(f'voice/{i}.wav'); place(nar, np.repeat(x[:, :1], 2, 1), t); NARt.append((i, t))
# trilha: épica em ré menor (cordas graves, trompas, tímpanos), mais forte no gigante, suspensa nas falas
mus = np.zeros((N, 2), np.float32)
def n_(inst, p, t, d, v, g=1.0, pan=0, att=0.0, rel=None): add(mus, S.note(inst, p, d, v, attack=att, release=rel), t, g, pan)
def pad(t, d, notes, v=.35, g=.55, att=1.0):
    for p in notes: n_('cellos' if S.midi(p) < 55 else ('violas' if S.midi(p) < 64 else 'violins'), p, t, d, v, g * (1 if S.midi(p) < 55 else .8), -.2 if S.midi(p) < 55 else .2, att, 1.5)
Dm, Bb, Gm, A7, F = ['D2', 'A2', 'D3', 'F3', 'A3'], ['A#1', 'F2', 'D3', 'F3', 'A#3'], ['G1', 'D2', 'G2', 'A#2', 'D3', 'G3'], ['A1', 'E2', 'C#3', 'G3', 'A3'], ['F2', 'C3', 'F3', 'A3', 'C4']
prog = [Dm, Bb, Gm, A7]
t = 0.0; j = 0
while t < TOT - 1:
    d = 4.0; pad(t, d + .5, prog[j % 4], .38, .55, .8); t += d; j += 1
for k in range(len(EDL)):
    c = EDL[k][0]
    if c == 'A' and k == 0:
        for q in range(4): add(mus, S.hit('timpani', None, .6), T0[k] + .2 + q * 1.1, .45)
    if c == 'A' and k == 1:
        add(mus, S.hit('timpani', None, .8), T0[k], .55); [n_('horn', p, T0[k] + .1, 4.5, .6, .5, 0, .3, 1.5) for p in ['D3', 'A3', 'D4']]
    if c == 'B':
        n_('contrabass', 'D2', T0[k], 6, .5, .5); add(mus, S.hit('timpani', None, .5), T0[k] + 6.0, .4)
    if c == 'C':
        for q, p in enumerate(['D4', 'F4', 'A4', 'D5', 'A4', 'F4']): n_('harp', p, T0[k] + 6.6 + q * .25, 2, .45, .4, .3)
        [n_('horn', p, at(k, 11.9), 3.5, .5, .4, 0, .5, 1.5) for p in ['F3', 'A3', 'D4']]
    if c == 'E':
        [n_('horn', p, at(k, 12.0), 3, .55, .45, 0, .2, 1) for p in ['A3', 'C#4', 'E4']]; add(mus, S.hit('timpani', None, .6), at(k, 12.0), .45)
    if c == 'F':
        for q in range(int((EDL[k][2] - EDL[k][1]) / .25)):
            n_('violins_spic' if q % 2 else 'violins', ['D5', 'A4', 'F4', 'A4'][q % 4], T0[k] + q * .25, .2, .55, .35, .3)
        add(mus, S.hit('timpani', None, .9), at(k, 9.0), .7); [n_('horn', p, at(k, 9.0), 5, .7, .55, 0, .1, 2) for p in ['D3', 'F#3', 'A3', 'D4']]
mus *= np.minimum(1, np.arange(N) / (SR * 1.0))[:, None]; mus[int((TOT - 2) * SR):] *= np.linspace(1, 0, N - int((TOT - 2) * SR))[:, None]
voice = vox + nar
e = np.convolve(np.abs(voice).mean(1), np.ones(4800) / 4800, 'same'); duck = np.convolve(1 - .55 * np.clip(e / .02, 0, 1), np.ones(9600) / 9600, 'same')[:, None]
mix = (voice + mus * .5 * duck + amb * (.6 + .4 * duck))[:int(TOT * SR)]; mix = mix / max(1e-6, np.abs(mix).max()) * .9
sf.write('mix.wav', mix.astype(np.float32), SR)
sh('ffmpeg -y -v error -i mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 mix_ln.wav')
# legendas
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', '', '[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Anton,62,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 'Style: Fala,Anton,62,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
def chunks(s, e, text, style, n=6):
    ws = text.split(); grp = [ws[j:j + n] for j in range(0, len(ws), n)]; L = sum(len(' '.join(g)) for g in grp); c = s
    for g in grp:
        x = c + (e - s) * len(' '.join(g)) / L; ass.append(f'Dialogue: 0,{ts(c)},{ts(x)},{style},,0,0,0,,{" ".join(g).upper()}'); c = x
NT = {'n1': 'No vale de Elá, Israel e os filisteus estavam frente a frente.', 'n2': 'E do arraial dos filisteus saiu um gigante: Golias, de Gate.',
      'n3': 'Davi escolheu cinco pedras lisas do ribeiro, e, com a funda na mão, foi ao encontro do gigante.', 'n4': 'A pedra cravou-se na testa do filisteu, e ele caiu com o rosto em terra.',
      'n5': 'Assim Davi venceu o gigante, com uma funda e uma pedra. Porque do Senhor é a guerra.'}
for i, t in NARt: chunks(t, t + dur(f'voice/{i}.wav') + .2, NT[i], 'Cap')
FALAS = {'B': [(0.05, 6.35, 'Escolhei entre vós um homem que desça a mim!'), (6.77, 11.29, 'Hoje eu desafio as fileiras de Israel!')],
         'E': [(0.05, 4.32, 'Sou eu algum cão, para vires a mim com paus?'), (5.69, 11.72, 'Tu vens a mim com espada e lança; eu vou a ti em nome do Senhor dos Exércitos!')],
         'C': [(1.6, 4.91, 'Não poderás ir contra ele, pois tu ainda és moço!'), (5.63, 11.9, 'O Senhor, que me livrou do leão e do urso, me livrará deste filisteu!')]}
FALAS.update(eval(os.environ.get('FALAS', '{}')))
for k, (c, a, b, _) in enumerate(EDL):
    for s, e, txt in FALAS.get(c, []):
        if s >= a - .2 and e <= b + .5: chunks(at(k, max(s, a)), at(k, min(e, b)), txt, 'Fala')
TT = os.environ.get('TITLE')
if TT:
    a_, b_ = TT.split('|')
    ass[ass.index('[Events]') - 1:ass.index('[Events]') - 1] = ['Style: Title,Anton,110,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,7,3,5,60,60,0,1', 'Style: Ref,Anton,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,5,2,5,60,60,0,1']
    ass.append(f'Dialogue: 1,{ts(TOT - 4.5)},{ts(TOT)},Title,,0,0,0,,{{\\fad(700,300)\\pos(960,150)}}{a_}')
    ass.append(f'Dialogue: 1,{ts(TOT - 4.2)},{ts(TOT)},Ref,,0,0,0,,{{\\fad(700,300)\\pos(960,250)}}{b_}')
open('cap.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i vid.mp4 -i mix_ln.wav -filter_complex "[0:v]subtitles=cap.ass:fontsdir=/home/claude/natal3d,fade=t=in:d=0.5,fade=t=out:st={TOT-.8:.2f}:d=0.8,format=yuv420p[v]" -map "[v]" -map 1:a -t {TOT:.2f} -c:v libx264 -profile:v high -pix_fmt yuv420p -preset medium -crf 21 -c:a aac -b:a 192k -movflags +faststart "{OUT}.mp4"')
print('ok', round(TOT, 1), [round(x, 1) for x in T0])

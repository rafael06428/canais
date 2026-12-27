# A sarça ardente 3D (Êxodo 3): montagem no modelo de testes/natal3d/montar_pro.py.
# Clipes do Canva (H3 Max, 3d-render) sem música; trilha orquestral única; narrador só nas lacunas; falas com tempos reais.
import os, sys, json, subprocess
import numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/home/claude/lemo')
from core.audio import sampler as S
from core.audio.sfx import SR, add, norm, bp, lp, noise, brown, t_
S.seed(3); R = np.random.default_rng(3)
W = '/home/claude/work/sarca'; os.chdir(W)
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))

# ---------------- montagem (clip, entrada, saída)
EDL = [('c1', 0.0, 13.9), ('c2', 0.0, 12.0), ('c3', 0.0, 7.7), ('c4', 0.0, 3.4), ('c4', 5.9, 13.2),
       ('c5', 0.4, 12.4), ('c6', 0.4, 13.0), ('c7', 1.6, 11.0), ('c8', 0.0, 13.9), ('c9', 0.0, 9.7)]
SPEAK = {'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'c8'}
HOLD = 1.6
T0 = np.cumsum([0] + [b - a for _, a, b in EDL]); TOT = T0[-1] + HOLD
def at(k, local): return T0[k] + (local - EDL[k][1])
print('trechos', [round(x, 2) for x in T0], 'total', round(TOT, 2))

if not os.path.exists('video.mp4') or '--video' in sys.argv:
    f = ''
    for k, (c, a, b) in enumerate(EDL):
        f += f'[{k}:v]trim={a}:{b},setpts=PTS-STARTPTS,scale=1920:1080:flags=lanczos,fps=30,setsar=1[v{k}];'
    f += ''.join(f'[v{k}]' for k in range(len(EDL))) + f'concat=n={len(EDL)}:v=1:a=0[vc];'
    f += f'[vc]tpad=stop_mode=clone:stop_duration={HOLD},eq=contrast=1.04:saturation=0.95:gamma=0.98,colorbalance=rs=0.02:bs=-0.02:rh=0.02,noise=alls=5:allf=t,vignette=PI/6[v]'
    sh('ffmpeg -y -v error ' + ' '.join(f'-i canva/{c}.mp4' for c, _, _ in EDL) + f' -filter_complex "{f}" -map "[v]" -an -c:v libx264 -preset veryfast -crf 16 video.mp4')

N = int(TOT * SR) + SR
def rd(p):
    x, sr = sf.read(p, dtype='float32', always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    return x
def place(buf, x, t, g=1.0):
    s = int(t * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g

# ---------------- som dos clipes (os clipes não têm música): falas + ambiente
for c in sorted({c for c, _, _ in EDL}):
    if not os.path.exists(f'canva/{c}.wav'): sh(f'ffmpeg -y -v error -i canva/{c}.mp4 -vn -ac 2 -ar {SR} canva/{c}.wav')
vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
for k, (c, a, b) in enumerate(EDL):
    x = rd(f'canva/{c}.wav')[int(a * SR):int(b * SR)].copy()
    n = int(.06 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]
    place(vox if c in SPEAK else amb, x, T0[k], 1.0 if c in SPEAK else .7)

N = int(TOT * SR) + SR
def rd(p):
    x, sr = sf.read(p, dtype='float32', always_2d=True)
    if x.shape[1] == 1: x = np.repeat(x, 2, 1)
    if sr != SR: x = soxr.resample(x, sr, SR)
    return x
def place(buf, x, t, g=1.0):
    s = int(t * SR); e = min(len(buf), s + len(x)); buf[s:e] += x[:e - s] * g

# ---------------- som dos clipes (os clipes não têm música): falas + ambiente
for c in sorted({c for c, _, _ in EDL}):
    if not os.path.exists(f'canva/{c}.wav'): sh(f'ffmpeg -y -v error -i canva/{c}.mp4 -vn -ac 2 -ar {SR} canva/{c}.wav')
vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
for k, (c, a, b) in enumerate(EDL):
    x = rd(f'canva/{c}.wav')[int(a * SR):int(b * SR)].copy()
    n = int(.06 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]
    place(vox if c in SPEAK else amb, x, T0[k], 1.0 if c in SPEAK else .7)

# ---------------- narrador só onde nenhum personagem fala
NAR = [('01', at(0, .3)), ('02', at(0, 2.8)), ('03', at(0, 7.5)), ('04', at(0, 11.3)), ('05', at(1, .6)),
       ('06', at(5, 8.5)), ('07', at(7, 2.0)), ('08', at(9, .6)), ('09', at(9, 5.6))]
nar = np.zeros((N, 2), np.float32)
for i, t in NAR: place(nar, rd(f'voice/{i}.wav'), t, 1.0)

# ---------------- ambiente contínuo: vento do deserto, fogo da sarça, ovelhas no início
def wind(d):
    tm = t_(d); return norm(bp(brown(d), 160, 1100) * (.6 + .4 * np.sin(2 * np.pi * .13 * tm) ** 2))
def flame(d):
    x = lp(noise(d), 600) * .35
    for c in R.uniform(0, d, int(d * 4)):
        i = int(c * SR); kk = np.exp(-np.arange(400) / 40) * R.uniform(.2, .8); x[i:i + 400] += (bp(noise(400 / SR), 2500, 7000) * kk)[:len(x) - i]
    return norm(x)
w = wind(TOT); add(amb, w * np.minimum(1, t_(len(w) / SR) / 1.5), 0, .045)
fl = flame(T0[9] - T0[0]); add(amb, fl, 0, .018, .25)

# ---------------- trilha orquestral (Ré menor -> Ré maior, amostras VSCO2/VCSL)
mus = np.zeros((N, 2), np.float32)
def n_(inst, p, t, d, v, g=1.0, pan=0, att=0.0, rel=None): add(mus, S.note(inst, p, d, v, attack=att, release=rel), t, g, pan)
def pad(t, d, notes, v=.35, g=.55, att=1.2):
    for p in notes:
        m = S.midi(p)
        inst = 'contrabass' if m < 40 else 'cellos' if m < 55 else 'violas' if m < 64 else 'violins'
        n_(inst, p, t, d, v, g * (.8 if m >= 55 else 1), -.2 if m < 55 else .2, att, 1.5)
def harp(t, notes, step=.22, v=.45, g=.5):
    for j, p in enumerate(notes): n_('harp', p, t + j * step, 2.5, v, g, -.4 + .8 * j / max(1, len(notes) - 1))
def timp(t, v=.5, g=.35): add(mus, S.hit('timpani', None, v), t, g)
def mel(t, inst, notes, v=.4, g=.38, pan=.1):
    c = t
    for p, d in notes: n_(inst, p, c, d, v, g, pan, .05); c += d
def spark(t, notes, step=.2, g=.14):
    for j, p in enumerate(notes): add(mus, S.note('glockenspiel', p, 1.4, .3), t + j * step, g, .3)
# 1) o fogo que não queima: pedal misterioso, brilho de glockenspiel e harpa
pad(0, 3.0, ['D2', 'A2', 'D3', 'E4', 'A4'], .25, .5, .8); spark(.2, ['A5', 'D6', 'E6', 'A6'], .25)
harp(.4, ['D3', 'A3', 'E4', 'F4', 'A4'], .2, .4, .4)
# 2) o pastor: flauta pastoral sobre Fá maior / Ré menor
pad(2.8, 5.0, ['F2', 'C3', 'A3', 'C4', 'F4'], .25, .45, 1.2); pad(7.6, 4.0, ['D2', 'A2', 'F3', 'A3', 'D4'], .25, .45, 1.0)
mel(3.2, 'flute', [('C5', .6), ('D5', .6), ('F5', 1.2), ('E5', .6), ('D5', .6), ('C5', 1.6), ('A4', .6), ('C5', .6), ('D5', 2.4)], .36, .32)
# 3) ele vê o brilho e se aproxima: cordas sobem
pad(at(0, 11.0), T0[1] - at(0, 11.0) + 4.0, ['Bb1', 'F2', 'D3', 'F3', 'Bb3'], .28, .5, 1.5)
pad(at(1, 3.6), 8.8, ['G1', 'D2', 'Bb2', 'D3', 'G3', 'D4'], .28, .5, 1.5)
n_('violins', 'D5', at(1, 4.2), 7.5, .25, .22, .2, 2.0, 2.0); spark(at(1, .2), ['D6', 'A5', 'F5'], .3, .1)
# 4) "Moisés! Moisés!": tímpano e trompas graves, quase silêncio para a resposta
timp(at(2, 0.05), .55, .38); n_('horn', 'D3', at(2, 0.05), 3.4, .45, .42); n_('horn', 'A3', at(2, 0.05), 3.4, .4, .36)
pad(at(2, 0.1), T0[3] - at(2, .1) + .5, ['D1', 'D2', 'A2'], .25, .5, .6)
# 5) terra santa: harpa quando ele tira as sandálias, Ré maior quando se ajoelha
pad(T0[3], T0[5] - T0[3] + .6, ['D2', 'A2', 'D3', 'F#3', 'A3'], .25, .45, 1.5)
harp(at(4, 7.0), ['D3', 'F#3', 'A3', 'D4', 'F#4', 'A4', 'D5'], .2, .4, .45)
# 6) "Eu sou o Deus de teu pai": trompas solenes; o rosto escondido: Si bemol
for p in ['D3', 'A3', 'D4']: n_('horn', p, T0[5] + .2, 6.0, .38, .38, 0, 1.0, 1.5)
pad(T0[5], 7.6, ['D1', 'D2', 'A2', 'D3', 'F#3'], .28, .5, 1.2)
pad(at(5, 8.0), T0[6] - at(5, 8.0) + .6, ['Bb1', 'F2', 'D3', 'F3', 'Bb3'], .26, .45, 1.2)
# 7) a missão: pulso de pizzicato, cordas crescem
pad(T0[6], T0[7] - T0[6] + .5, ['G1', 'D2', 'Bb2', 'D3', 'G3'], .26, .48, 1.2)
for j in range(int((T0[7] - T0[6]) / .75)): n_('cellos_pizz', ['G2', 'D2'][j % 2], T0[6] + .4 + j * .75, .4, .42, .35, -.2)
pad(at(6, 7.0), T0[7] - at(6, 7.0) + .5, ['D3', 'G3', 'Bb3', 'D4'], .3, .4, 2.0)
timp(at(6, 7.0), .4, .28)
# 8) "Quem sou eu?": só um violino e um pedal
pad(T0[7], T0[8] - T0[7] + .4, ['D2', 'A2'], .2, .42, 1.5); n_('violins', 'F4', T0[7] + .5, 4.0, .22, .2, .2, 1.5, 1.5)
n_('violins', 'E4', T0[7] + 4.4, 5.0, .22, .2, .2, 1.0, 1.5)
# 9) "Eu serei contigo" / "EU SOU O QUE SOU": rufo de tímpano, tutti em Ré maior, sinos
pad(T0[8], 6.2, ['D2', 'A2', 'F#3', 'A3', 'D4'], .3, .5, 1.0)
for j in range(8): timp(at(8, 5.2) + j * .17, .3 + .05 * j, .3)
tn = at(8, 6.6)
timp(tn, .9, .5); n_('tubular_bells', 'D4', tn, 4, .55, .3)
pad(tn, 6.6, ['D1', 'D2', 'A2', 'D3', 'F#3', 'A3', 'D4', 'F#4'], .5, .7, .3)
for p in ['D3', 'F#3', 'A3', 'D4']: n_('horn', p, tn, 6.0, .55, .45, 0, .3, 1.5)
# 10) volta ao Egito ao nascer do sol: tema das trompas, harpa, final em Ré maior
te = T0[9] - .3
pad(te, TOT - te + .5, ['D2', 'A2', 'F#3', 'A3', 'D4', 'F#4'], .4, .6, 1.0)
mel(te + .4, 'horn', [('A3', .8), ('D4', .8), ('F#4', 1.2), ('E4', .6), ('D4', .8), ('A4', 2.4)], .45, .4, 0)
harp(te + 5.6, ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'F#5', 'A5'], .16, .45, .5); n_('tubular_bells', 'A4', te + 5.8, 3.5, .4, .25, .3)
mus *= np.minimum(1, np.arange(N) / (SR * 1.0))[:, None]
mus[int((TOT - 1.6) * SR):] *= np.linspace(1, 0, N - int((TOT - 1.6) * SR))[:, None]

# ---------------- mixagem: música e ambiente abaixam sob qualquer voz
voice = vox + nar
e = np.convolve(np.abs(voice).mean(1), np.ones(4800) / 4800, 'same'); duck = 1 - .55 * np.clip(e / .02, 0, 1)
duck = np.convolve(duck, np.ones(9600) / 9600, 'same')[:, None]
en = np.convolve(np.abs(nar).mean(1), np.ones(4800) / 4800, 'same'); dn = 1 - .5 * np.clip(en / .02, 0, 1)
dn = np.convolve(dn, np.ones(9600) / 9600, 'same')[:, None]
mix = vox * dn + nar * 1.0 + mus * .55 * duck + amb * (.6 + .4 * duck)
mix = mix[:int(TOT * SR)]
mix = mix / max(1e-6, np.abs(mix).max()) * .9
sf.write('mix.wav', mix.astype(np.float32), SR)
sh('ffmpeg -y -hide_banner -nostats -i mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json -f null - 2> ln1.txt')
m = json.loads(open('ln1.txt').read()[open('ln1.txt').read().index('{'):])
sh(f"ffmpeg -y -v error -i mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true -ar 48000 mix_ln.wav")

# ---------------- legendas: branco = narrador, amarelo = personagens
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
L = {l['id']: l['say'] for l in json.load(open('voice/lines.json'))}
for i, t in NAR:
    if i != '09': chunks(t, t + dur(f'voice/{i}.wav') + .2, L[i], 'Cap')
FALAS = [(1, 4.7, 8.8, 'Vou chegar mais perto e ver esta grande visão.'), (1, 9.85, 11.5, 'Por que a sarça não se queima?'),
         (2, 0.1, 3.6, 'Moisés! Moisés!'), (2, 3.9, 7.2, 'Eis-me aqui.'),
         (3, 1.7, 3.1, 'Não te chegues para cá.'), (4, 6.45, 11.9, 'Tira as sandálias dos teus pés, porque o lugar em que tu estás é terra santa.'),
         (5, 0.85, 8.0, 'Eu sou o Deus de teu pai, o Deus de Abraão, o Deus de Isaque e o Deus de Jacó.'),
         (6, 0.75, 5.2, 'Eu vi a aflição do meu povo no Egito e ouvi o seu clamor.'), (6, 6.9, 12.65, 'Vem agora, e eu te enviarei a Faraó, para que tires o meu povo do Egito.'),
         (7, 5.1, 10.25, 'Quem sou eu, para ir a Faraó e tirar do Egito os filhos de Israel?'),
         (8, 0.0, 2.85, 'Certamente eu serei contigo.'), (8, 3.3, 5.9, 'E se me perguntarem o teu nome?'),
         (8, 6.6, 8.0, 'EU SOU O QUE SOU.'), (8, 8.55, 12.8, 'Dirás: EU SOU me enviou a vós.')]
for k, a, b, txt in FALAS: chunks(at(k, a), at(k, b) + .15, txt, 'Fala')
ass.append(f'Dialogue: 1,{ts(TOT - 5.2)},{ts(TOT)},Title,,0,0,0,,{{\\fad(700,300)\\pos(960,150)}}A SARÇA ARDENTE')
ass.append(f'Dialogue: 1,{ts(TOT - 4.9)},{ts(TOT)},Ref,,0,0,0,,{{\\fad(700,300)\\pos(960,250)}}ÊXODO 3')
open('cap.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i video.mp4 -i mix_ln.wav -filter_complex "[0:v]subtitles=cap.ass,fade=t=in:d=0.5,fade=t=out:st={TOT - .9:.2f}:d=0.9[v]" '
   f'-map "[v]" -map 1:a -t {TOT:.2f} -c:v libx264 -pix_fmt yuv420p -profile:v high -preset medium -crf 20 -c:a aac -b:a 192k -movflags +faststart out/video_final.mp4')
print('ok', dur('out/video_final.mp4'))

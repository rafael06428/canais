# Sansão e Dalila 3D (Juízes 16): montagem no modelo de testes/natal3d/montar_pro.py.
# Clipes do Canva (H3 Max, 3d-render) sem música; trilha orquestral única; narrador só nas lacunas; falas com tempos reais.
import os, sys, json, subprocess
import numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/home/claude/lemo')
from core.audio import sampler as S
from core.audio.sfx import SR, add, norm, bp, lp, noise, brown, t_
S.seed(16); R = np.random.default_rng(16)
W = '/home/claude/work/sansao'; os.chdir(W)
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))

# ---------------- montagem (clip, entrada, saída)
EDL = [('c1', 0.0, 12.4), ('c2', 0.0, 9.0), ('c3', 0.3, 12.6), ('c4', 0.0, 13.4),
       ('c5', 0.0, 6.5), ('c5', 8.8, 10.8), ('c5', 12.2, 14.8), ('c6', 0.4, 6.0), ('c6', 9.6, 14.8),
       ('c7', 1.5, 13.2), ('c8', 0.0, 14.5)]
SPEAK = {'c2', 'c3', 'c4', 'c7', 'c8'}
HOLD = 2.0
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

# ---------------- narrador só onde nenhum personagem fala
NAR = [('01', at(0, .4)), ('02', at(0, 3.0)), ('03', at(0, 8.0)), ('14', at(2, .5)), ('04', at(2, 9.0)), ('05', at(2, 10.5)),
       ('06', at(4, .8)), ('07', at(6, 12.8)), ('08', at(7, .8)), ('09', at(8, 11.2)), ('10', at(9, 1.6)), ('12', at(10, 8.2)), ('13', at(10, 12.6))]
nar = np.zeros((N, 2), np.float32)
for i, t in NAR: place(nar, rd(f'voice/{i}.wav'), t, 1.0)

# ---------------- ambiente contínuo: vento no início, lâmpada/noite, moinho, multidão
def wind(d):
    tm = t_(d); return norm(bp(brown(d), 160, 1100) * (.6 + .4 * np.sin(2 * np.pi * .17 * tm) ** 2))
def flame(d):
    x = lp(noise(d), 500) * .3
    for c in R.uniform(0, d, int(d * 3)):
        i = int(c * SR); kk = np.exp(-np.arange(400) / 40) * R.uniform(.2, .8); x[i:i + 400] += (bp(noise(400 / SR), 2500, 7000) * kk)[:len(x) - i]
    return norm(x)
w = wind(T0[1] + 1); add(amb, w * np.minimum(1, t_(len(w) / SR) / 1.5), 0, .05)
fl = flame(T0[7] - T0[1]); add(amb, fl, T0[1], .02, .3)
wn = wind(T0[9] - T0[7]); add(amb, wn, T0[7], .03)
dr = norm(lp(brown(TOT - T0[10]), 120)); add(amb, dr * np.minimum(1, t_(len(dr) / SR) / .5), at(10, 4.0), .12)

# ---------------- trilha orquestral (Ré menor, amostras VSCO2/VCSL)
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
Dm, Bb, F, C, Gm, A, Dmaj = ['D2', 'A2', 'F3', 'A3', 'D4'], ['Bb1', 'F2', 'D3', 'F3', 'Bb3'], ['F2', 'C3', 'A3', 'C4', 'F4'], ['C2', 'G2', 'E3', 'G3', 'C4'], ['G1', 'D2', 'Bb2', 'D3', 'G3'], ['A1', 'E2', 'C#3', 'E3', 'A3'], ['D2', 'A2', 'F#3', 'A3', 'D4']
# 1) o homem mais forte: cordas e trompas, tímpano quando ele ergue o tronco
pad(0, 4.2, Dm, .32, .55, 1.0); pad(4.0, 4.4, Bb, .38, .6, .6); pad(8.2, T0[1] - 8.2 + .5, F, .32, .55, .8)
timp(at(0, 4.6), .6, .4)
for p in ['D3', 'A3']: n_('horn', p, at(0, 4.6), 3.6, .5, .45, 0, .3, 1.2)
for j, (p, d) in enumerate([('A3', .8), ('D4', .8), ('F4', 1.2), ('E4', .6), ('D4', 1.8)]):
    n_('horn', p, 8.4 + sum(x for _, x in [('A3', .8), ('D4', .8), ('F4', 1.2), ('E4', .6), ('D4', 1.8)][:j]), d, .42, .4, .15, .05)
# 2) Dalila: harpa e flauta, sedução com tensão
pad(T0[1], 9.0, ['D2', 'A2', 'F3', 'A3', 'C4'], .22, .45, 1.5)
harp(T0[1] + .2, ['D3', 'F3', 'A3', 'C4', 'E4', 'F4'], .25)
for j, (p, d) in enumerate([('A4', 1.0), ('Bb4', .5), ('A4', .5), ('G4', 1.0), ('F4', 2.0)]):
    n_('flute', p, at(1, 7.9) + sum(x for _, x in [('A4', 1.0), ('Bb4', .5), ('A4', .5), ('G4', 1.0), ('F4', 2.0)][:j]), d, .38, .35, .1)
# 3) as cordas: pulso grave, estalo no rompimento
pad(T0[2], 7.0, ['A1', 'E2', 'A2', 'C3'], .25, .5, .8)
for j in range(10): n_('cellos_pizz', ['A2', 'A2', 'E2', 'A2'][j % 4], T0[2] + .3 + j * .6, .3, .5, .45, -.3)
timp(at(2, 7.6), .75, .45); n_('horn', 'A3', at(2, 7.6), 2.5, .55, .45); n_('horn', 'E4', at(2, 7.6), 2.5, .5, .4)
pad(at(2, 8.0), at(3, 0) - at(2, 8.0) + .5, ['D2', 'A2', 'F3', 'A3', 'D4'], .25, .45, 1.0)
# 4) o segredo: só um pedal baixo, quase nada
pad(T0[3], 13.6, ['D2', 'A2', 'D3'], .2, .4, 2.0); n_('violins', 'A4', T0[3] + 2, 10, .2, .22, .2, 3, 2)
n_('violins', 'Bb4', at(3, 12.8), 3.0, .25, .25, .2, 1.0, 1.5)
# 5) a traição: cordas agudas dissonantes, harpa que desce a cada trança, sino quando a luz apaga
pad(T0[4], T0[7] - T0[4] + .4, ['D2', 'A2', 'D3', 'A4', 'Bb4'], .22, .45, 1.5)
harp(T0[5] + .1, ['A5', 'F5', 'D5', 'A4', 'F4', 'D4', 'A3'], .28, .4, .45)
n_('tubular_bells', 'D4', at(6, .5), 4, .45, .3); timp(at(6, .5), .35, .25)
# 6) o cárcere: pedal grave, pulso lento do moinho; luz no cabelo = esperança
pad(T0[7], T0[8] - T0[7] + 3.0, ['D1', 'D2', 'A2'], .3, .55, 1.2)
for j in range(int((T0[9] - T0[7]) / 1.4)): n_('cellos_pizz', 'D2', T0[7] + .5 + j * 1.4, .5, .4, .35, -.2)
th = at(8, 11.0)
pad(th, T0[9] - th + .6, ['F2', 'C3', 'A3', 'C4', 'F4'], .3, .5, 1.5)
for j, p in enumerate(['F5', 'A5', 'C6', 'F6']): add(mus, S.note('glockenspiel', p, 1.4, .3), th + .3 + j * .25, .16, .3)
# 7) o templo de Dagom: tambor de festa, depois silêncio para a oração
for j in range(int(5.6 / .5)): timp(T0[9] + .2 + j * .5, .25 if j % 2 else .35, .18)
pad(T0[9], 6.0, Gm, .25, .45, 1.0)
tp = at(9, 7.2)
pad(tp, T0[10] - tp + .6, ['D2', 'A2', 'D3', 'F3', 'A3', 'D4'], .3, .5, 1.6)
for p in ['A3', 'D4']: n_('horn', p, tp + 1.0, 4.5, .35, .35, 0, 1.0, 1.5)
# 8) as colunas: tímpanos, tutti, ré maior no fim
tc = at(10, 3.8)
for j in range(6): timp(tc + j * .18, .5 + .08 * j, .35)
timp(at(10, 4.9), .95, .55); n_('tubular_bells', 'D4', at(10, 4.9), 4, .6, .35)
pad(at(10, 4.9), 4.0, ['D1', 'D2', 'A2', 'D3', 'F3', 'A3', 'D4', 'F4'], .6, .8, .1)
for p in ['D3', 'F3', 'A3', 'D4']: n_('horn', p, at(10, 4.9), 3.8, .65, .5, 0, .1, 1.5)
pad(at(10, 8.8), 3.8, ['Bb1', 'F2', 'D3', 'F3', 'Bb3', 'D4'], .45, .65, .4)
te = at(10, 12.4)
pad(te, TOT - te + .5, ['D2', 'A2', 'F#3', 'A3', 'D4', 'F#4'], .4, .6, 1.0)
for p in ['D4', 'F#4', 'A4']: n_('horn', p, te + .2, 4.0, .45, .4, 0, .4, 1.5)
n_('tubular_bells', 'A4', te + .3, 3.5, .4, .25, .3); harp(te + .6, ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'F#5', 'A5'], .16, .45, .5)
mus *= np.minimum(1, np.arange(N) / (SR * 1.2))[:, None]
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
L = {l['id']: l['say'] for l in json.load(open('voice/lines.json'))}; L['14'] = 'Enquanto ele dormia, ela o amarrou com cordas novas.'
for i, t in NAR: chunks(t, t + dur(f'voice/{i}.wav') + .2, L[i], 'Cap')
FALAS = [(1, 0.5, 2.45, 'Declara-me, peço-te,'), (1, 3.3, 4.7, 'em que consiste'), (1, 5.4, 7.85, 'a tua grande força!'),
         (2, 4.4, 7.05, 'Os filisteus vêm sobre ti, Sansão!'),
         (3, 2.9, 4.0, 'Nunca passou navalha'), (3, 5.0, 6.6, 'pela minha cabeça,'), (3, 7.4, 8.5, 'porque sou nazireu de Deus.'),
         (3, 10.0, 10.8, 'Se eu for rapado,'), (3, 11.4, 12.75, 'a minha força se irá.'),
         (9, 7.3, 9.9, 'Senhor Deus, lembra-te de mim!'), (9, 10.1, 12.3, 'Fortalece-me só esta vez!'),
         (10, 0.1, 3.7, 'Morra eu com os filisteus!')]
for k, a, b, txt in FALAS: chunks(at(k, a), at(k, b) + .15, txt, 'Fala')
ass.append(f'Dialogue: 1,{ts(TOT - 4.6)},{ts(TOT)},Title,,0,0,0,,{{\\fad(700,300)\\pos(960,150)}}SANSÃO E DALILA')
ass.append(f'Dialogue: 1,{ts(TOT - 4.3)},{ts(TOT)},Ref,,0,0,0,,{{\\fad(700,300)\\pos(960,250)}}JUÍZES 16')
open('cap.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i video.mp4 -i mix_ln.wav -filter_complex "[0:v]subtitles=cap.ass,fade=t=in:d=0.5,fade=t=out:st={TOT - .9:.2f}:d=0.9[v]" '
   f'-map "[v]" -map 1:a -t {TOT:.2f} -c:v libx264 -pix_fmt yuv420p -profile:v high -preset medium -crf 20 -c:a aac -b:a 192k -movflags +faststart out/video_final.mp4')
print('ok', dur('out/video_final.mp4'))

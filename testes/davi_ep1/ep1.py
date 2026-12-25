# Davi Ep1 "O escolhido" (1 Sm 16): montagem. Corte enxuto, vozes dos personagens separadas (spleeter), narrador só nas lacunas,
# trilha orquestral única (amostras VSCO2/VCSL do Lemo-Opuscar), legenda branca = narrador, amarela = falas.
import os, sys, subprocess, numpy as np, soundfile as sf, soxr
sys.path.insert(0, '/home/claude/lemo')
from core.audio import sampler as S
from core.audio.sfx import SR, add, norm, bp, lp, noise, brown, t_
S.seed(16); os.chdir('/home/claude/davi_ep1')
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
FONTS = '/home/claude/natal3d'

# (arquivo, entrada, saída, opções) opções: pre = congela o 1º quadro N s; post = congela o último N s; slow=(a,b,f) desacelera [a,b) por f; vox = usa voz separada; gate = trechos de voz a apagar
EDL = [
    dict(c='c1', a=0.0, b=13.2, vox=True),
    dict(c='c2', a=0.0, b=11.8, vox=True),
    dict(c='c3', a=0.0, b=15.05, vox=True, pre=2.6),
    dict(c='c4', a=0.0, b=15.05, vox=True),
    dict(c='c5', a=0.0, b=14.2, vox=True),
    dict(c='c6', a=0.0, b=15.05, vox=True, gate=[(0.0, 8.3)]),
    dict(c='c7', a=0.0, b=15.05, vox=False),
    dict(c='c8', a=0.0, b=13.5, vox=True, slow=(0.0, 4.0, 1.45), gate=[(0.0, 4.1)]),
    dict(c='c9c', a=0.0, b=9.6, vox=True),
    dict(c='c9', a=6.6, b=15.05, vox=False, post=4.5),
    dict(c='card', d=5.0),
    dict(c='teaser', d=4.6),
]
def seglen(e):
    if 'd' in e: return e['d']
    L = e['b'] - e['a'] + e.get('pre', 0) + e.get('post', 0)
    if 'slow' in e: a, b, f = e['slow']; L += (b - a) * (f - 1)
    return L
T0 = np.cumsum([0] + [seglen(e) for e in EDL]); TOT = T0[-1]
K = {e['c']: k for k, e in enumerate(EDL)}
def at(c, local):  # tempo do filme para um instante local do clipe c (antes de congelamentos/desaceleração)
    e = EDL[K[c]]; t = T0[K[c]] + e.get('pre', 0) + (local - e.get('a', 0))
    if 'slow' in e:
        a, b, f = e['slow']
        if local > a: t += (min(local, b) - a) * (f - 1)
    return t
print('trechos', [(e['c'], round(T0[k], 1)) for k, e in enumerate(EDL)], 'total', round(TOT, 1))

# ---------------- vídeo
if not os.path.exists('vid.mp4') or '--video' in sys.argv:
    parts = []
    for k, e in enumerate(EDL):
        out = f'seg{k:02d}.mp4'; parts.append(out)
        if e['c'] == 'card':
            sh(f'ffmpeg -y -v error -f lavfi -i color=c=0x14100a:s=1920x1080:r=30:d={e["d"]} -vf "vignette=PI/4,format=yuv420p" -c:v libx264 -crf 16 -preset veryfast {out}'); continue
        if e['c'] == 'teaser':
            src = '/home/claude/davi_anime/clips/A.mp4'
            sh(f'ffmpeg -y -v error -ss 5.0 -t {e["d"]} -i {src} -vf "scale=1920:1080:flags=lanczos,fps=30,setsar=1,format=yuv420p" -an -c:v libx264 -crf 16 -preset veryfast {out}'); continue
        vf = f'trim={e["a"]}:{e["b"]},setpts=PTS-STARTPTS'
        if 'slow' in e:
            a, b, f = e['slow']
            vf = (f'split=2[x][y];[x]trim={a}:{b},setpts=(PTS-STARTPTS)*{f}[p];[y]trim={b}:{e["b"]},setpts=PTS-STARTPTS[q];[p][q]concat=n=2:v=1:a=0')
        vf += ',scale=1920:1080:flags=lanczos,fps=30,setsar=1'
        if e.get('pre'): vf += f',tpad=start_mode=clone:start_duration={e["pre"]}'
        if e.get('post'): vf += f',tpad=stop_mode=clone:stop_duration={e["post"]}'
        sh(f'ffmpeg -y -v error -i clips/{e["c"]}.mp4 -filter_complex "[0:v]{vf},format=yuv420p[v]" -map "[v]" -an -c:v libx264 -crf 16 -preset veryfast {out}')
    open('parts.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
    sh('ffmpeg -y -v error -f concat -safe 0 -i parts.txt -vf "eq=contrast=1.03:saturation=0.97,noise=alls=4:allf=t,vignette=PI/6,format=yuv420p" -c:v libx264 -crf 16 -preset veryfast vid.mp4')

# ---------------- áudio
N = int(TOT * SR) + SR
def rd(p):
    x, sr = sf.read(p, dtype='float32', always_2d=True)
    return soxr.resample(x, sr, SR) if sr != SR else x
def stretch_place(buf, x, e, k, g=1.0):
    # coloca o áudio do clipe respeitando pre (silêncio), slow (a fala fica fora do trecho lento: aqui só desloca)
    t = T0[k] + e.get('pre', 0); i0 = int(e['a'] * SR); i1 = int(e['b'] * SR); x = x[i0:i1].copy()
    if 'slow' in e:
        a, b, f = e['slow']; ia, ib = int((a - e['a']) * SR), int((b - e['a']) * SR)
        mid = x[ia:ib]; mid = soxr.resample(mid, SR, int(SR / f)) if len(mid) else mid  # ambiente esticado (tom um pouco mais grave, só ruído de fundo)
        x = np.concatenate([x[:ia], mid[:int((b - a) * f * SR)], x[ib:]])
    n = int(.15 * SR); x[:n] *= np.linspace(0, 1, n)[:, None]; x[-n:] *= np.linspace(1, 0, n)[:, None]
    s = int(t * SR); E = min(len(buf), s + len(x)); buf[s:E] += x[:E - s] * g
vox = np.zeros((N, 2), np.float32); amb = np.zeros((N, 2), np.float32)
for k, e in enumerate(EDL):
    if e['c'] in ('card', 'teaser'): continue
    c = e['c']
    if e.get('vox') and os.path.exists(f'sep/out/{c}/vocals.wav'):
        v = rd(f'sep/out/{c}/vocals.wav')
        for a, b in e.get('gate', []): v[int(a * SR):int(b * SR)] = 0
        m = np.abs(v).mean(1); env = np.convolve(m, np.ones(2400) / 2400, 'same'); gate = np.convolve(np.clip((env - .004) / .01, 0, 1), np.ones(4800) / 4800, 'same'); v *= gate[:, None]
        stretch_place(vox, v, e, k)
        stretch_place(amb, rd(f'sep/out/{c}/accompaniment.wav'), e, k, .35)
    else:
        stretch_place(amb, rd(f'clips/{c}.mp4') if False else rd(f'sep/out/{c}/accompaniment.wav') if os.path.exists(f'sep/out/{c}/accompaniment.wav') else np.zeros((int(16 * SR), 2), np.float32), e, k, .45)
# teaser: som do pé do gigante
tz = rd('/home/claude/davi_anime/sep/out/A/accompaniment.wav')[int(5.0 * SR):int(9.6 * SR)].copy()
s = int(T0[K['teaser']] * SR); amb[s:s + len(tz)] += tz[:len(amb) - s] * .8

NAR = [('n1', T0[K['c3']] + .15), ('n2', at('c3', 12.55)), ('n3', at('c4', 11.3)), ('n4', at('c6', .3)),
       ('n5', at('c7', .3)), ('n6', at('c7', 11.7)), ('n7', at('c8', .2)), ('n8', at('c9', 6.75)), ('n9', at('c9', 10.6)), ('n10', T0[K['card']] + .4)]
nar = np.zeros((N, 2), np.float32)
for i, t in NAR:
    x = rd(f'voice/{i}.wav'); s = int(t * SR); nar[s:s + len(x)] += np.repeat(x[:, :1], 2, 1)[:len(nar) - s]

# ---------------- trilha
mus = np.zeros((N, 2), np.float32)
def n_(inst, p, t, d, v, g=1.0, pan=0, att=0.0, rel=None): add(mus, S.note(inst, p, d, v, attack=att, release=rel), t, g, pan)
def pad(t, d, notes, v=.3, g=.5, att=1.2):
    for p in notes: n_('cellos' if S.midi(p) < 55 else ('violas' if S.midi(p) < 64 else 'violins'), p, t, d, v, g * (1 if S.midi(p) < 55 else .8), -.2 if S.midi(p) < 55 else .2, att, 1.6)
def harp(t, notes, step=.22, v=.42, g=.45):
    for j, p in enumerate(notes): n_('harp', p, t + j * step, 2.5, v, g, -.4 + .8 * j / max(1, len(notes) - 1))
D, G, A, Bm, Em, F, Dm, Gm = ['D2', 'A2', 'F#3', 'A3'], ['G2', 'D3', 'B3', 'D4'], ['A2', 'E3', 'C#4', 'E4'], ['B1', 'F#2', 'D3', 'F#3'], ['E2', 'B2', 'G3', 'B3'], ['F2', 'C3', 'A3', 'C4'], ['D2', 'A2', 'F3', 'A3'], ['G1', 'D2', 'A#2', 'D3']
def section(t0, t1, prog, v=.28, step=4.0):
    t = t0; j = 0
    while t < t1 - .5: pad(t, min(step, t1 - t) + .6, prog[j % len(prog)], v); t += step; j += 1
section(0, T0[K['c3']], [Bm, G, D, A])                 # Belém: aparência x coração
harp(at('c2', 10.2), ['B2', 'F#3', 'B3', 'D4', 'F#4'])
section(T0[K['c3']], T0[K['c4']], [Dm, Gm, Dm, A], .26)  # o envio e o medo de Saul
section(T0[K['c4']], T0[K['c6']], [D, G, Bm, A])        # Belém e os filhos
harp(at('c5', 12.9), ['A2', 'E3', 'A3', 'C#4', 'E4', 'A4'])
section(T0[K['c6']], T0[K['c8']], [D, G, D, A, G, D], .32)  # Davi chega e é ungido
for j, p in enumerate(['D5', 'F#5', 'A5', 'D6']): add(mus, S.note('glockenspiel', p, 1.6, .3), at('c7', 4.2) + j * .25, .18, .2)
n_('horn', 'D4', at('c7', .5), 6, .45, .4, 0, 1.0, 2.0); n_('horn', 'A3', at('c7', .5), 6, .4, .35, 0, 1.0, 2.0)
section(T0[K['c8']], T0[K['c9']] + at('c9', 9.4) - T0[K['c9']], [Dm, Gm, Dm, A], .24)  # Saul atormentado
mel = [('D5', .5), ('F5', .5), ('E5', .5), ('C5', .5), ('D5', 1.0), ('A4', 1.0), ('C5', .5), ('D5', 1.5)]
tl = at('c9', 9.6)
for rep in range(3):
    tt = tl + rep * 5.5
    for j, (p, d) in enumerate(mel): n_('harp', p, tt + sum(x for _, x in mel[:j]), d + .8, .5, .55, .1)
section(at('c9', 9.4), T0[K['card']] + EDL[K['card']]['d'], [D, G, D], .28)
add(mus, S.hit('timpani', None, .55), T0[K['teaser']] + .05, .45); add(mus, S.hit('timpani', None, .6), T0[K['teaser']] + 2.2, .5)
n_('contrabass', 'D1', T0[K['teaser']], 4.5, .55, .5)
mus *= np.minimum(1, np.arange(N) / (SR * 1.0))[:, None]; mus[int((TOT - 1.5) * SR):] *= np.linspace(1, 0, N - int((TOT - 1.5) * SR))[:, None]
voice = vox + nar
e_ = np.convolve(np.abs(voice).mean(1), np.ones(4800) / 4800, 'same'); duck = np.convolve(1 - .55 * np.clip(e_ / .02, 0, 1), np.ones(9600) / 9600, 'same')[:, None]
mix = (voice + mus * .55 * duck + amb * (.6 + .4 * duck))[:int(TOT * SR)]; mix = mix / max(1e-6, np.abs(mix).max()) * .9
sf.write('mix.wav', mix.astype(np.float32), SR)
sh('ffmpeg -y -v error -i mix.wav -af loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 mix_ln.wav')

# ---------------- legendas
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', '', '[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Anton,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 'Style: Fala,Anton,60,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,2,2,160,160,60,1',
 'Style: Card,Anton,84,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,5,2,5,200,200,0,1',
 'Style: Ref,Anton,52,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,4,2,5,60,60,0,1',
 '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
def chunks(s, e, text, style, n=6):
    ws = text.split(); grp = [ws[j:j + n] for j in range(0, len(ws), n)]; L = sum(len(' '.join(g)) for g in grp); c = s
    for g in grp:
        x = c + (e - s) * len(' '.join(g)) / L; ass.append(f'Dialogue: 0,{ts(c)},{ts(x)},{style},,0,0,0,,{" ".join(g).upper()}'); c = x
import json
NT = {l['id']: l['say'] for l in json.load(open('voice/lines.json'))}
for i, t in NAR:
    if i != 'n10': chunks(t, t + dur(f'voice/{i}.wav') + .2, NT[i], 'Cap')
FALAS = [('c1', .82, 3.89, 'Certamente está perante o Senhor o seu ungido.'),
         ('c1', 5.47, 11.35, 'Não atentes para a sua aparência, nem para a altura da sua estatura, porque o tenho rejeitado.'),
         ('c2', 1.08, 10.04, 'Porque o Senhor não vê como vê o homem, pois o homem vê o que está diante dos olhos, porém o Senhor olha para o coração.'),
         ('c3', .93, 8.57, 'Enche o teu vaso de azeite, e vem; enviar-te-ei a Jessé, o belemita; porque dentre os seus filhos me tenho provido de um rei.'),
         ('c3', 9.29, 12.39, 'Como irei eu? Pois, ouvindo-o Saul, me matará.'),
         ('c4', 2.26, 4.04, 'De paz é a tua vinda?'), ('c4', 4.81, 10.61, 'É de paz; vim sacrificar ao Senhor; santificai-vos, e vinde comigo ao sacrifício.'),
         ('c5', .05, 2.25, 'Nem a este tem escolhido o Senhor.'), ('c5', 2.97, 5.0, 'Tão pouco a este tem escolhido o Senhor.'),
         ('c5', 5.78, 9.37, 'O Senhor não tem escolhido a estes. Acabaram-se os mancebos?'), ('c5', 9.81, 12.97, 'Ainda falta o menor, e eis que apascenta as ovelhas.'),
         ('c6', 8.57, 12.15, 'Levanta-te, e unge-o, porque este mesmo é.'),
         ('c8', 4.21, 8.42, 'Diga pois nosso senhor a seus servos que busquem um homem que saiba tocar harpa.'), ('c8', 8.98, 11.71, 'Buscai-me pois um homem que toque bem, e trazei-mo.'),
         ('c9c', .3, 6.4, 'Eis que tenho visto a um filho de Jessé, o belemita, que sabe tocar; o Senhor é com ele.')]
FALAS = [f for f in FALAS if os.path.exists(f'clips/{f[0]}.mp4')]
for c, a, b, txt in FALAS: chunks(at(c, a), at(c, b) + .1, txt, 'Fala')
tc = T0[K['card']]
ass.append(f'Dialogue: 1,{ts(tc + .2)},{ts(tc + 4.9)},Card,,0,0,0,,{{\\fad(500,400)}}"O HOMEM VÊ O QUE ESTÁ DIANTE DOS OLHOS, PORÉM O SENHOR OLHA PARA O CORAÇÃO."')
ass.append(f'Dialogue: 1,{ts(tc + .6)},{ts(tc + 4.9)},Ref,,0,0,0,,{{\\fad(500,400)\\pos(960,820)}}1 SAMUEL 16:7')
tt = T0[K['teaser']]
ass.append(f'Dialogue: 1,{ts(tt + .4)},{ts(TOT)},Ref,,0,0,0,,{{\\fad(300,300)\\pos(960,140)}}PRÓXIMO EPISÓDIO: O GIGANTE DE GATE')
open('cap.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i vid.mp4 -i mix_ln.wav -filter_complex "[0:v]subtitles=cap.ass:fontsdir={FONTS},fade=t=in:d=0.5,fade=t=out:st={TOT-.8:.2f}:d=0.8,format=yuv420p[v]" -map "[v]" -map 1:a -t {TOT:.2f} -c:v libx264 -profile:v high -pix_fmt yuv420p -preset veryfast -b:v 6M -maxrate 7M -bufsize 12M -c:a aac -b:a 192k -movflags +faststart "Davi Ep1 - O escolhido.mp4"')
print('ok', round(TOT, 1))

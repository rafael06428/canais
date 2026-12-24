# monta o teste Natal 3D (horizontal 1920x1080): clipes 2x + narração + legenda. uso: python natal3d_montar.py
import os, json, subprocess, urllib.request
W = os.environ.get('W', '/kaggle/working'); M = f'{W}/montar'; os.makedirs(M, exist_ok=True)
RAW = 'https://raw.githubusercontent.com/rafael06428/canais/main/testes/natal3d'
st = json.loads(urllib.request.urlopen(f'{RAW}/story.json').read()); N = len(st['scenes'])
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
font = f'{M}/Anton-Regular.ttf'
if not os.path.exists(font): urllib.request.urlretrieve('https://raw.githubusercontent.com/google/fonts/main/ofl/anton/Anton-Regular.ttf', font)
segs, t = [], 0.4   # pequena pausa antes da 1a fala
for i in range(1, N+1):
    mp3, wav = f'{M}/f{i}.mp3', f'{M}/f{i}.wav'
    if not os.path.exists(mp3): urllib.request.urlretrieve(f'{RAW}/voz/f{i}.mp3', mp3)
    # corta silêncio do começo e do fim
    sh(f'ffmpeg -y -v error -i {mp3} -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse" -ar 48000 -ac 1 {wav}')
    d = dur(wav); gap = 2.0 if i == N else 0.85
    segs.append((i, t, d)); t += d + gap
total = t
# áudio: falas posicionadas no tempo
inp = ''.join(f' -i {M}/f{i}.wav' for i, _, _ in segs)
mix = ''.join(f'[{k}]adelay={int(s*1000)}|{int(s*1000)}[a{k}];' for k, (i, s, d) in enumerate(segs))
mix += ''.join(f'[a{k}]' for k in range(len(segs))) + f'amix=inputs={len(segs)}:normalize=0,apad=whole_dur={total:.2f}[v]'
sh(f'ffmpeg -y -v error{inp} -filter_complex "{mix}" -map "[v]" -t {total:.2f} -ar 48000 {M}/voz.wav')
# vídeo: cada clipe esticado até cobrir sua fala (câmera lenta suave com mistura de quadros)
starts = [s for _, s, _ in segs] + [total]
lst = open(f'{M}/lista.txt', 'w')
for k, (i, s, d) in enumerate(segs):
    a = 0 if k == 0 else s; b = starts[k+1]; D = b - a
    clip = f'{W}/out/s{i:02d}.mp4'; cd = dur(clip); f = max(1.0, D / cd)
    sh(f'ffmpeg -y -v error -i {clip} -vf "setpts={f:.4f}*PTS,minterpolate=fps=30:mi_mode=blend,scale=1920:1080:flags=lanczos,format=yuv420p" '
       f'-t {D:.3f} -r 30 -an -c:v libx264 -preset veryfast -crf 18 {M}/c{i:02d}.mp4')
    lst.write(f"file 'c{i:02d}.mp4'\n")
lst.close()
sh(f'ffmpeg -y -v error -f concat -safe 0 -i {M}/lista.txt -c copy {M}/mudo.mp4')
# legenda: frases de até 4 palavras, tempo proporcional às letras
def ts(x): h = int(x//3600); m = int(x%3600//60); s = x%60; return f'{h}:{m:02d}:{s:05.2f}'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1920', 'PlayResY: 1080', '', '[V4+ Styles]',
       'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
       'Style: Cap,Anton,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,2,2,120,120,70,1',
       'Style: Hook,Anton,96,&H0000E1FF,&H0000E1FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,8,3,8,60,60,80,1',
       '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
ass.append(f'Dialogue: 1,{ts(0)},{ts(3.2)},Hook,,0,0,0,,{st.get("hook","")}')
for k, (i, s, d) in enumerate(segs):
    ws = st['scenes'][i-1]['say'].split(); grp = [ws[j:j+4] for j in range(0, len(ws), 4)]
    L = sum(len(' '.join(g)) for g in grp); c = s
    for g in grp:
        txt = ' '.join(g).upper(); e = c + d * len(' '.join(g)) / L
        ass.append(f'Dialogue: 0,{ts(c)},{ts(e if g is not grp[-1] else min(s+d+0.4, starts[k+1]))},Cap,,0,0,0,,{txt}'); c = e
open(f'{M}/cap.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -i {M}/mudo.mp4 -i {M}/voz.wav -filter_complex '
   f'"[0:v]subtitles={M}/cap.ass:fontsdir={M}[v];[1:a]loudnorm=I=-14:TP=-1.2:LRA=11[a]" -map "[v]" -map "[a]" '
   f'-c:v libx264 -preset medium -crf 19 -c:a aac -b:a 192k -movflags +faststart -shortest {W}/natal3d_final.mp4')
print('PRONTO', round(dur(f'{W}/natal3d_final.mp4'), 1), 's', round(os.path.getsize(f'{W}/natal3d_final.mp4')/1e6, 1), 'MB')

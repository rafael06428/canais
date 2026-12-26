# Short vertical 9:16 de Sansão e Dalila (modelo testes/natal3d/cortes.py): trecho do corte das tranças até o templo cair.
import os, subprocess
os.chdir('/home/claude/work/sansao')
def sh(c): subprocess.run(c, shell=True, check=True)
def tsec(s): h, m, x = s.split(':'); return int(h)*3600 + int(m)*60 + float(x)
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ev = [l for l in open('cap.ass').read().split('\n') if l.startswith('Dialogue: ')]
A, B = 47.1, 97.2
D = B - A
HOOK = 'O SEGREDO|DE SANSÃO'
# recorte 608x1080 por trecho (x do canto esquerdo), para manter o rosto no quadro
X = [(0, 2.9, 760), (2.9, 6.5, 900), (6.5, 8.5, 520), (8.5, 11.1, 560), (11.1, 13.7, 950), (13.7, 16.7, 260), (16.7, 21.9, 656), (21.9, D, 656)]
parts = ''.join(f'[s{i}]trim={a}:{b},setpts=PTS-STARTPTS,crop=608:1080:{x}:0[p{i}];' for i, (a, b, x) in enumerate(X))
VF = f'[0:v]split={len(X)}' + ''.join(f'[s{i}]' for i in range(len(X))) + ';' + parts + ''.join(f'[p{i}]' for i in range(len(X))) + f'concat=n={len(X)}:v=1:a=0'
ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', 'WrapStyle: 0', '', '[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Anton,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,2,2,70,70,430,1',
 'Style: Fala,Anton,74,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,2,2,70,70,430,1',
 'Style: Title,Anton,104,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,8,3,5,40,40,0,1',
 'Style: Ref,Anton,70,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,6,2,5,40,40,0,1',
 'Style: Hook,Anton,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,8,3,8,60,60,250,1',
 '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
for l in ev:
    p = l.split(',', 9); s, e = tsec(p[1]), tsec(p[2])
    if e <= A or s >= B: continue
    p[1], p[2] = ts(max(0, s - A)), ts(min(D, e - A))
    if p[3] == 'Title': p[9] = p[9].replace('\\pos(960,150)', '\\pos(540,330)').replace('SANSÃO E DALILA', 'SANSÃO\\NE DALILA')
    if p[3] == 'Ref': p[9] = p[9].replace('\\pos(960,250)', '\\pos(540,520)')
    ass.append(','.join(p))
ass.append(f'Dialogue: 1,{ts(0)},{ts(2.6)},Hook,,0,0,0,,{{\\fad(0,250)}}' + HOOK.replace('|', '\\N'))
open('short.ass', 'w').write('\n'.join(ass) + '\n')
sh(f'ffmpeg -y -v error -ss {A} -t {D:.2f} -i video.mp4 -ss {A} -t {D:.2f} -i mix_ln.wav -filter_complex '
   f'"{VF},scale=1080:1920:flags=lanczos,subtitles=short.ass,fade=t=out:st={D-0.8:.2f}:d=0.8,format=yuv420p[v];[1:a]afade=t=in:d=0.12,afade=t=out:st={D-0.6:.2f}:d=0.6[a]" '
   f'-map "[v]" -map "[a]" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset medium -crf 23 -c:a aac -b:a 192k -movflags +faststart out/vertical.mp4')
print('short', D)

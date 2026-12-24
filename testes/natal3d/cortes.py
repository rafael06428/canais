import re, subprocess
def sh(c): subprocess.run(c, shell=True, check=True)
def tsec(s): h, m, x = s.split(':'); return int(h)*3600 + int(m)*60 + float(x)
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ev = [l for l in open('cap3.ass').read().split('\n') if l.startswith('Dialogue: 0,')]
CUTS = [('corte1', 7.35, 29.1, 'O ANJO APARECEU|AOS PASTORES'), ('corte2', 29.1, 59.4, '')]
VF = {'corte1': '[0:v]crop=608:1080:656:0',
      'corte2': '[0:v]split=3[p][q][r];[p]trim=0:14.5,setpts=PTS-STARTPTS,crop=608:1080:656:0[p1];[q]trim=14.5:18.5,setpts=PTS-STARTPTS,crop=608:1080:230:0[q1];[r]trim=18.5,setpts=PTS-STARTPTS,crop=608:1080:656:0[r1];[p1][q1][r1]concat=n=3:v=1:a=0'}
for name, a, b, hook in CUTS:
    D = b - a
    ass = ['[Script Info]', 'ScriptType: v4.00+', 'PlayResX: 1080', 'PlayResY: 1920', 'WrapStyle: 0', '', '[V4+ Styles]',
     'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
     'Style: Cap,Anton,74,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,2,2,70,70,430,1',
     'Style: Fala,Anton,74,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,6,2,2,70,70,430,1',
     'Style: Hook,Anton,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,8,3,8,60,60,250,1',
     '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
    for l in ev:
        p = l.split(',', 9); s, e = tsec(p[1]), tsec(p[2])
        if e <= a or s >= b: continue
        p[1], p[2] = ts(max(0, s - a)), ts(min(D, e - a)); ass.append(','.join(p))
    if hook: ass.append(f'Dialogue: 1,{ts(0)},{ts(2.6)},Hook,,0,0,0,,{{\\fad(0,250)}}' + hook.replace('|', '\\N'))
    open(f'{name}.ass', 'w').write('\n'.join(ass) + '\n')
    sh(f'ffmpeg -y -v error -ss {a} -t {D:.2f} -i v3_video.mp4 -ss {a} -t {D:.2f} -i v3_mix_ln.wav -filter_complex '
       f'"{VF[name]},scale=1080:1920:flags=lanczos,subtitles={name}.ass:fontsdir=.,format=yuv420p[v];[1:a]afade=t=in:d=0.12,afade=t=out:st={D-0.25:.2f}:d=0.25[a]" '
       f'-map "[v]" -map "[a]" -c:v libx264 -profile:v high -pix_fmt yuv420p -preset medium -crf 21 -c:a aac -b:a 192k -movflags +faststart {name}.mp4')
    print(name, D)

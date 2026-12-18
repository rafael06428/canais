"""Monta o Short de animais: clipes Wan por cena + voz + legenda palavra por palavra (ASS) + trilha. uso: build_a.py <slug>"""
import json, subprocess, sys, os
slug=sys.argv[1]; D=f'/home/claude/testA/{slug}'; W=json.load(open(f'{D}/words.json'))
L=W['lines']; TOT=W['total']; words=W['words']
st=[0.0]+[L[i]['s']-.08 for i in range(1,len(L))]; en=st[1:]+[TOT]
run=lambda *a: subprocess.run(a,check=True)
parts=[]
for i,(a,b) in enumerate(zip(st,en)):
    d=b-a; src=f'/home/claude/testA/clips/v-{slug}-{i}.mp4'; o=f'{D}/p{i}.mp4'
    sp=max(1.0,d/5.0)
    run('ffmpeg','-y','-loglevel','error','-i',src,'-vf',f'setpts={sp:.4f}*PTS,scale=1080:-2,crop=1080:1920,fps=30,eq=saturation=1.08,zoompan=z=\'1+0.0006*on\':x=\'iw/2-(iw/zoom/2)\':y=\'ih/2-(ih/zoom/2)\':d=1:s=1080x1920:fps=30','-t',f'{d:.3f}','-an','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',o)
    parts.append(o)
open(f'{D}/list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
run('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{D}/list.txt','-c','copy',f'{D}/video.mp4')
# captions: grupos de ate 3 palavras, palavra falada em amarelo
def ts(x): h=int(x//3600); m=int(x%3600//60); s=x%60; return f'{h}:{m:02d}:{s:05.2f}'
G=[];cur=[]
for i,w in enumerate(words):
    cur.append(i)
    if len(cur)==3 or w['w'][-1:] in '.,:?!' or (i+1<len(words) and words[i+1]['line']!=w['line']): G.append(cur);cur=[]
if cur:G.append(cur)
ev=[]
for gi,g in enumerate(G):
    gend=words[G[gi+1][0]]['s'] if gi+1<len(G) else TOT
    for k in g:
        a=words[k]['s']; b=words[k+1]['s'] if k+1 in g else gend
        txt=' '.join(('{\\c&H3DE0FF&}'+words[j]['w'].upper()+'{\\c&HFFFFFF&}') if j==k else words[j]['w'].upper() for j in g)
        ev.append(f'Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{txt}')
ass=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Anton,122,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,8,3,2,80,80,540,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n'
open(f'{D}/cap.ass','w').write(ass)
run('python3','/home/claude/testA/tools/music_soft.py',str(TOT),f'{D}/music.wav')
run('ffmpeg','-y','-loglevel','error','-i',f'{D}/video.mp4','-i',f'{D}/voice.wav','-i',f'{D}/music.wav','-filter_complex',
    f"[0:v]ass={D}/cap.ass[v];[1:a]aresample=48000,aformat=channel_layouts=stereo,volume=1.0[vo];[2:a]volume=0.16[mu];[vo][mu]amix=inputs=2:normalize=0,atrim=0:{TOT:.3f},loudnorm=I=-14:TP=-1.2:LRA=11[a]",
    '-map','[v]','-map','[a]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',f'{D}/short.mp4')
print(slug, subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{D}/short.mp4']).decode().strip())

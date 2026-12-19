"""Monta o Short v2. uso: build_v2.py <clipdir> <out.mp4>   (clipes s0.mp4..sN.mp4; usa ../words.json, ../voice.wav, ../sfx.wav, ../story.json)"""
import json, subprocess, sys, os
D = '/home/claude/v2'; CL, OUT = sys.argv[1], sys.argv[2]
W = json.load(open(f'{D}/words.json')); S = json.load(open(f'{D}/story.json'))
L = W['lines']; TOT = W['total']; words = W['words']
st = [0.0] + [L[i]['s'] - .08 for i in range(1, len(L))]; en = st[1:] + [TOT]
run = lambda *a: subprocess.run(a, check=True)
parts = []
for i, (a, b) in enumerate(zip(st, en)):
    d = b - a; src = f'{CL}/s{i}.mp4'; o = f'{CL}/p{i}.mp4'
    dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
    sp = max(1.0, d / dur)
    run('ffmpeg','-y','-loglevel','error','-i',src,'-vf',f'setpts={sp:.4f}*PTS,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,eq=saturation=1.06',
        '-t',f'{d:.3f}','-an','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p',o)
    parts.append(o)
open(f'{CL}/list.txt','w').write(''.join(f"file '{p}'\n" for p in parts))
run('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{CL}/list.txt','-c','copy',f'{CL}/video.mp4')
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
G=[];cur=[]
for i,w in enumerate(words):
    cur.append(i)
    if len(cur)==3 or w['w'][-1:] in '.,:?!' or (i+1<len(words) and words[i+1]['line']!=w['line']): G.append(cur);cur=[]
if cur: G.append(cur)
ev=[f"Dialogue: 1,{ts(0)},{ts(1.9)},Hook,,0,0,0,,{{\\fad(0,250)}}{S['hook']}"]
for gi,g in enumerate(G):
    gend=words[G[gi+1][0]]['s'] if gi+1<len(G) else TOT
    for k in g:
        a=words[k]['s']; b=words[k+1]['s'] if k+1 in g else gend
        txt=' '.join(('{\\c&H3DE0FF&\\fscx108\\fscy108}'+words[j]['w'].upper()+'{\\c&HFFFFFF&\\fscx100\\fscy100}') if j==k else words[j]['w'].upper() for j in g)
        ev.append(f'Dialogue: 0,{ts(a)},{ts(b)},Cap,,0,0,0,,{txt}')
ass=f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Anton,122,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,8,3,2,80,80,540,1
Style: Hook,Anton,160,&H003DE0FF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,1,0,1,9,4,8,70,70,330,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n'
open(f'{CL}/cap.ass','w').write(ass)
if not os.path.exists(f'{D}/music.wav'): run('python3','/home/claude/testA/tools/music_soft.py',str(TOT),f'{D}/music.wav')
run('ffmpeg','-y','-loglevel','error','-i',f'{CL}/video.mp4','-i',f'{D}/voice.wav','-i',f'{D}/music.wav','-i',f'{D}/sfx.wav','-filter_complex',
    f"[0:v]ass={CL}/cap.ass[v];[1:a]aresample=48000,aformat=channel_layouts=stereo[vo];[2:a]volume=0.14[mu];[3:a]volume=0.5[fx];[vo][mu][fx]amix=inputs=3:normalize=0,atrim=0:{TOT:.3f},loudnorm=I=-14:TP=-1.2:LRA=11[a]",
    '-map','[v]','-map','[a]','-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUT)
print(OUT, subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',OUT]).decode().strip())

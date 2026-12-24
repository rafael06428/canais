import subprocess, os
def sh(c): subprocess.run(c, shell=True, check=True)
def dur(f): return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 "{f}"', shell=True))
clips = ['c1','c2','cC','cD','cE','c4']; spk = {'cC','cD','cE'}
D = dur('canva/c1.mp4'); o = [k*D for k in range(len(clips))]; HOLD = 3.5
f = ''
for k, c in enumerate(clips):
    f += f'[{k}:v]scale=1920:1080:flags=lanczos,fps=30,setsar=1[v{k}];[{k}:a]aresample=48000,volume={1.0 if c in spk else 0.32}[a{k}];'
f += ''.join(f'[v{k}][a{k}]' for k in range(len(clips))) + f'concat=n={len(clips)}:v=1:a=1[vc][ac];[vc]tpad=stop_mode=clone:stop_duration={HOLD}[v];[ac]apad=pad_dur={HOLD}[a]'
sh('ffmpeg -y -v error ' + ' '.join(f'-i canva/{c}.mp4' for c in clips) + f' -filter_complex "{f}" -map "[v]" -map "[a]" -c:v libx264 -crf 16 -preset veryfast -c:a pcm_s16le base2.mkv')
T = dur('base2.mkv')
nar = [('01', 1.0, 'Naquela noite, nos campos de Belém, havia pastores guardando o seu rebanho.'),
       ('02', 10.3, 'E um anjo do Senhor apareceu-lhes.'),
       ('03', o[1]+1.5, 'A glória do Senhor os cercou de luz. E tiveram grande temor.'),
       ('08', o[4]+0.6, 'E os pastores disseram uns aos outros:'),
       ('06', o[5]+1.0, 'Os pastores foram depressa, e acharam Maria, e José, e o menino deitado na manjedoura.'),
       ('09', o[5]+9.0, 'E Maria guardava todas estas coisas, meditando-as no seu coração.')]
inp = ''.join(f' -i voice/{i}.wav' for i, _, _ in nar)
mix = ''.join(f'[{k}]adelay={int(s*1000)}|{int(s*1000)}[n{k}];' for k, (i, s, _) in enumerate(nar))
mix += ''.join(f'[n{k}]' for k in range(len(nar))) + f'amix=inputs={len(nar)}:normalize=0,apad=whole_dur={T:.2f}[v]'
sh(f'ffmpeg -y -v error{inp} -filter_complex "{mix}" -map "[v]" -t {T:.2f} -ar 48000 -ac 1 voz2.wav')
# characters' lines (approximate times inside each clip)
chars = [(o[2]+0.2, o[2]+4.8, 'NÃO TEMAIS! EIS QUE VOS TRAGO'), (o[2]+0.2, o[2]+4.8, None),
         (o[2]+5.1, o[2]+8.2, 'QUE SERÁ PARA TODO O POVO.'), (o[2]+8.2, o[2]+11.4, 'HOJE VOS NASCEU UM SALVADOR, QUE É CRISTO, O SENHOR!'),
         (o[3]+0.2, o[3]+5.8, 'E ISTO VOS SERÁ POR SINAL: ACHAREIS O MENINO ENVOLTO EM PANOS, DEITADO NUMA MANJEDOURA.'),
         (o[3]+6.1, o[3]+11.4, 'GLÓRIA A DEUS NAS ALTURAS, E PAZ NA TERRA!'),
         (o[4]+3.7, o[4]+7.4, 'VAMOS JÁ ATÉ BELÉM!'), (o[4]+7.6, o[4]+11.4, 'VEJAMOS ISSO QUE O SENHOR NOS FEZ SABER!')]
chars = [c for c in chars if c[2]]
chars[0] = (o[2]+0.2, o[2]+4.8, 'NÃO TEMAIS! EIS QUE VOS TRAGO BOAS NOVAS DE GRANDE ALEGRIA,')
def ts(x): return f'{int(x//3600)}:{int(x%3600//60):02d}:{x%60:05.2f}'
ass = ['[Script Info]','ScriptType: v4.00+','PlayResX: 1920','PlayResY: 1080','WrapStyle: 0','','[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Anton,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,5,2,2,160,160,60,1',
 'Style: Fala,Anton,66,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,5,2,2,160,160,60,1',
 'Style: Title,Anton,110,&H0000D7FF,&H0000D7FF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,7,3,5,60,60,0,1',
 'Style: Ref,Anton,60,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,2,0,1,5,2,5,60,60,0,1',
 '','[Events]','Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
def chunks(s, e, text, style, n=6):
    ws = text.split(); grp = [ws[j:j+n] for j in range(0, len(ws), n)]; L = sum(len(' '.join(g)) for g in grp); c = s
    for g in grp:
        x = c + (e-s) * len(' '.join(g)) / L
        ass.append(f'Dialogue: 0,{ts(c)},{ts(x + (0.3 if (g is grp[-1] and style=='Cap') else 0))},{style},,0,0,0,,{" ".join(g).upper()}'); c = x
for i, s, txt in nar: chunks(s, s + dur(f'voice/{i}.wav'), txt, 'Cap')
for s, e, txt in chars: chunks(s, e, txt, 'Fala')
ass.append(f'Dialogue: 1,{ts(T-5.5)},{ts(T)},Title,,0,0,0,,{{\\fad(600,300)\\pos(960,150)}}O NASCIMENTO DE JESUS')
ass.append(f'Dialogue: 1,{ts(T-5.2)},{ts(T)},Ref,,0,0,0,,{{\\fad(600,300)\\pos(960,255)}}LUCAS 2')
open('cap2.ass','w').write('\n'.join(ass)+'\n')
# my music only under the narrated clips (start and end), ducked by the narrator
e1 = o[2]; s2 = o[5]
sh(f'ffmpeg -y -v error -i base2.mkv -i voz2.wav -i music.wav -filter_complex '
   f'"[2:a]asplit=2[m1][m2];[m1]atrim=0:{e1:.2f},afade=t=out:st={e1-1.5:.2f}:d=1.5[ma];'
   f'[m2]atrim=30:{30+T-s2:.2f},asetpts=PTS-STARTPTS,afade=t=in:d=2,afade=t=out:st={T-s2-2.5:.2f}:d=2.5,adelay={int(s2*1000)}|{int(s2*1000)}[mb];'
   f'[ma][mb]amix=inputs=2:normalize=0,volume=0.22,apad=whole_dur={T:.2f}[mus];[1:a]asplit=2[vo][sc];[mus][sc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=500[mud];'
   f'[0:a][mud][vo]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.2:LRA=11,aresample=48000[a];[0:v]subtitles=cap2.ass:fontsdir=.,fade=t=out:st={T-0.8:.2f}:d=0.8[v]" '
   f'-map "[v]" -map "[a]" -t {T:.2f} -c:v libx264 -preset medium -crf 21 -c:a aac -b:a 192k -movflags +faststart "Natal 3D v2.mp4"')
print('ok', dur('Natal 3D v2.mp4'))

import json, os, random
D = os.path.dirname(os.path.abspath(__file__))
S = []
CH = 20.6  # JetBrains Mono advance at 34px

def typed(lines, ch=CH):
    """terminal lines that type on (id, html, start, n_chars)"""
    html = ''.join(f'<div class="cl" id="{i}" style="overflow:hidden;white-space:pre;width:0">{h}</div>' for i, h, t, n in lines)
    js = ''.join(f"tl.to('#{i}',{{width:{n*ch+12:.0f},duration:{min(.6, n*.03):.2f},ease:'steps({n})'}},{t});" for i, h, t, n in lines)
    return html, js

# 0 hook (frame 0) - echoed by the last scene so the video loops
hook = ('<div class="stage"><div class="big">ESSA<br>VOZ É<br><span class="lime">IA</span></div>'
        '<div class="tag" id="h{n}tag" style="margin-top:34px;font-size:46px">100% GRÁTIS</div></div>')
S.append({'html': hook.format(n=0), 'js': "tl.fromTo('#h0tag',{scale:1},{scale:1.14,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},5.03);"})

# 1 Edge TTS card with waveform + GRÁTIS stamp
R = random.Random(17)
wave = ''.join(f'<div class="wb" id="wb{k}" style="width:20px;height:220px;border-radius:9px;background:var(--lime)"></div>' for k in range(24))
js = ["tl.from('#et-card',{y:120,opacity:0,duration:.35,ease:'back.out(1.6)'},5.55);"]
for k in range(24):
    t = 5.6
    while t < 10.1:
        js.append(f"tl.to('#wb{k}',{{scaleY:{R.uniform(.12,1):.2f},duration:.12,ease:'sine.inOut'}},{t:.2f});"); t += .14
js.append("tl.to('.wb',{scaleY:.08,duration:.2},10.1);")
js.append("tl.fromTo('#free1',{scale:3,opacity:0,rotation:-12},{scale:1,opacity:1,rotation:-6,duration:.25,ease:'back.out(2)'},7.6);")
js.append("tl.from('#ms1',{y:30,opacity:0,duration:.25,ease:'power2.out'},8.65);")
S.append({'html': '<div class="stage"><div class="card" id="et-card" style="width:740px;text-align:center">'
          '<div class="mid">EDGE <span class="lime">TTS</span></div><div class="mono" id="ms1" style="color:var(--mute);margin:14px 0 20px">vozes neurais · Microsoft</div>'
          f'<div style="display:flex;gap:10px;justify-content:center;align-items:center;height:230px">{wave}</div></div>'
          '<div class="tag" id="free1" style="position:absolute;right:30px;bottom:50px;opacity:0;font-size:50px">GRÁTIS</div></div>',
          'js': '\n'.join(js)})

# 2 one install command + "sem cadastro / sem chave" struck chips
h2, j2 = typed([('cl2a', '<span class="lime">$</span> pip install edge-tts', 12.06, 22)], ch=24.3)
no = ''.join(f'<div class="card nx" style="padding:16px 30px;border-radius:22px;font-family:Archivo Black;font-size:44px;white-space:nowrap;width:640px;margin:8px 0"><span class="pink">✕</span> SEM {w}</div>' for w in ['CADASTRO', 'CHAVE DE API'])
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:34px"><span class="lime">1</span> COMANDO</div>'
          f'<div class="card mono" style="width:740px;font-size:40px">{h2}</div>'
          f'<div style="display:flex;flex-direction:column;align-items:center;margin-top:30px">{no}</div></div>',
          'js': j2 + "tl.from('#sc2 .nx:nth-child(1)',{y:80,opacity:0,duration:.25,ease:'back.out(2)'},14.27);"
                     "tl.from('#sc2 .nx:nth-child(2)',{y:80,opacity:0,duration:.25,ease:'back.out(2)'},14.55);"})

# 3 three Portuguese voices as chips
vz = ''.join(f'<div class="card vz" style="display:flex;justify-content:space-between;align-items:center;width:660px;margin:9px 0;padding:18px 30px"><span style="font-family:Archivo Black;font-size:54px">{w}</span><span class="mono lime">{t}</span></div>'
             for w, t in [('ANTÔNIO', 'masculina'), ('FRANCISCA', 'feminina'), ('THALITA', 'feminina')])
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:24px"><span class="lime">3</span> VOZES PT-BR</div>{vz}</div>',
          'js': ''.join(f"tl.from('#sc3 .vz:nth-child({k+2})',{{x:900,opacity:0,duration:.3,ease:'power3.out'}},{t});" for k, t in enumerate([19.0, 19.78, 20.4]))})

# 4 generate command typed by what is spoken (voice, text, mp3)
h4, j4 = typed([('cl4a', '<span class="lime">$</span> edge-tts \\', 21.8, 12),
                ('cl4b', '  --voice <span class="lime">pt-BR-AntonioNeural</span> \\', 22.63, 31),
                ('cl4c', '  --text <span class="lime">"Olá!"</span> \\', 23.36, 17),
                ('cl4d', '  --write-media <span class="lime">voz.mp3</span>', 24.28, 22)])
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:30px">TEXTO <span class="lime">→</span> MP3</div>'
          f'<div class="card mono" style="width:740px;font-size:34px;min-height:255px">{h4}</div>'
          '<div class="tag" id="mp3" style="margin-top:34px;opacity:0;font-size:46px">✓ VOZ.MP3</div></div>',
          'js': j4 + "tl.fromTo('#mp3',{scale:2.4,opacity:0},{scale:1,opacity:1,duration:.25,ease:'back.out(2)'},25.0);"})

# 5 subtitles: one more option -> SRT file card -> SINCRONIZADO
h5, j5 = typed([('cl5a', '  --write-subtitles <span class="lime">voz.srt</span>', 27.65, 26)])
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:28px">+ <span class="lime">LEGENDA</span></div>'
          f'<div class="card mono" style="width:740px;font-size:34px">{h5}</div>'
          '<div class="card mono" id="srt" style="width:740px;margin-top:22px;font-size:30px;line-height:1.4;border-color:var(--lime)">'
          '<div style="color:var(--mute)">voz.srt</div><div>1</div><div class="lime">00:00:00,150 --&gt; 00:00:02,440</div><div>Essa voz que você tá ouvindo</div></div>'
          '<div class="tag" id="sync" style="margin-top:26px;opacity:0;font-size:44px">JÁ SINCRONIZADO</div></div>',
          'js': j5 + "tl.from('#srt',{y:140,opacity:0,duration:.35,ease:'back.out(1.6)'},29.35);"
                     "tl.fromTo('#sync',{y:60,opacity:0},{y:0,opacity:1,duration:.3,ease:'back.out(2)'},30.7);"})

# 6 no terminal: right-click menu in the browser -> "Ler em voz alta" lit, then LÊ ATÉ PDF
items = ''.join(f'<div class="mi" id="mi{k}" style="padding:16px 26px;border-radius:16px;font-size:44px;font-weight:800{";color:var(--mute)" if k < 2 else ""}">{w}</div>'
                for k, w in enumerate(['Voltar', 'Recarregar', '🔊 Ler em voz alta']))
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:30px">SÓ <span class="lime">OUVIR?</span></div>'
          f'<div class="card" id="menu" style="width:600px;padding:16px">{items}</div>'
          '<div class="tag" id="pdf" style="margin-top:34px;opacity:0;font-size:46px">LÊ ATÉ PDF</div></div>',
          'js': "tl.from('#menu',{scale:.2,opacity:0,transformOrigin:'0% 0%',duration:.3,ease:'back.out(1.8)'},34.36);"
                "tl.to('#mi2',{backgroundColor:'#c6ff3d',color:'#0b0b12',duration:.15},35.2);"
                "tl.fromTo('#mi2',{scale:1},{scale:1.06,duration:.12,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},35.2);"
                "tl.fromTo('#pdf',{scale:2.4,opacity:0},{scale:1,opacity:1,duration:.25,ease:'back.out(2)'},36.85);"})

# 7 loop: same as frame 0
S.append({'html': hook.format(n=7), 'js': "tl.fromTo('#h7tag',{scale:1},{scale:1.14,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},42.99);"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False)
print(len(S), 'scenes')

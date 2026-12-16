import json, os, random
D = os.path.dirname(os.path.abspath(__file__))
S = []
# 0 hook (frame 0) — echoed by the last scene so the video loops
hook = ('<div class="stage"><div class="big">ÁUDIO<br><span class="lime">VIRA</span><br>TEXTO</div>'
        '<div class="tag" id="h{n}tag" style="margin-top:34px;font-size:44px">GRÁTIS · NO SEU PC</div></div>')
S.append({'html': hook.format(n=0), 'js': "tl.fromTo('#h0tag',{scale:1},{scale:1.14,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},2.95);"})

# 1 Whisper card with waveform + CÓDIGO ABERTO stamp
R = random.Random(11)
wave = ''.join(f'<div class="wb" id="wb{k}" style="width:20px;height:220px;border-radius:9px;background:var(--lime)"></div>' for k in range(24))
js = ["tl.from('#wh-card',{y:120,opacity:0,duration:.35,ease:'back.out(1.6)'},STARTS[1]+.05);"]
for k in range(24):
    t = 5.95
    while t < 9.8:
        js.append(f"tl.to('#wb{k}',{{scaleY:{R.uniform(.12,1):.2f},duration:.12,ease:'sine.inOut'}},{t:.2f});"); t += .14
js.append("tl.to('.wb',{scaleY:.08,duration:.2},9.8);")
js.append("tl.fromTo('#oss',{scale:3,opacity:0,rotation:-12},{scale:1,opacity:1,rotation:-6,duration:.25,ease:'back.out(2)'},9.95);")
S.append({'html': '<div class="stage"><div class="card" id="wh-card" style="width:740px;text-align:center">'
          '<div class="mid">WHIS<span class="lime">PER</span></div><div class="mono" style="color:var(--mute);margin:14px 0 20px">OpenAI · áudio → texto</div>'
          f'<div style="display:flex;gap:10px;justify-content:center;align-items:center;height:230px">{wave}</div></div>'
          '<div class="tag" id="oss" style="position:absolute;right:30px;bottom:50px;opacity:0;font-size:50px">CÓDIGO ABERTO</div></div>',
          'js': '\n'.join(js)})

# 2 "terminal?" struck -> Buzz app card + 3 OS chips
os_chips = ''.join(f'<div class="card osc" style="padding:14px 26px;border-radius:20px;font-family:Archivo Black;font-size:38px">{o}</div>' for o in ['WINDOWS', 'MAC', 'LINUX'])
S.append({'html': '<div class="stage"><div style="position:relative;display:inline-block" data-layout-allow-overlap><div class="mid" style="color:var(--mute)" data-layout-allow-occlusion>TERMINAL?</div>'
          '<div id="X2" data-layout-allow-occlusion class="xs" style="position:absolute;left:-14px;right:-14px;top:42%;height:16px;background:var(--pink);border-radius:8px;transform-origin:0 50%"></div></div>'
          '<div class="card" id="buzz" style="width:740px;margin-top:36px;text-align:center"><div style="font-family:Archivo Black;font-size:110px;line-height:1" class="lime">BUZZ</div>'
          '<div class="mono" style="color:var(--mute);margin-top:8px">app grátis · usa o Whisper</div></div>'
          f'<div style="display:flex;gap:16px;margin-top:30px">{os_chips}</div></div>',
          'js': "tl.to('#X2',{scaleX:1,duration:.22,ease:'power3.out'},11.75);"
                "tl.from('#buzz',{y:140,opacity:0,scale:.8,duration:.35,ease:'back.out(1.8)'},13.15);"})
# per-chip timing (Windows / Mac / Linux spoken)
for k, t in enumerate([14.78, 15.45, 15.8]):
    S[-1]['js'] += f"tl.from('#sc2 .osc:nth-child({k+1})',{{y:80,opacity:0,duration:.25,ease:'back.out(2)'}},{t});"

# 3 drop zone: file flies in, language picked, progress bar, stamp
S.append({'html': '<div class="stage">'
          '<div id="drop" style="position:relative;width:740px;height:220px;border:5px dashed var(--line);border-radius:30px;display:flex;align-items:center;justify-content:center">'
                    '<div class="card" id="file" style="position:absolute;left:150px;top:46px;width:440px;padding:22px 28px;font-family:Archivo Black;font-size:44px;border-color:var(--lime)"><span class="lime">▶</span> entrevista.mp4</div></div>'
          '<div class="card mono" id="lang" style="width:740px;margin-top:24px;display:flex;justify-content:space-between"><span style="color:var(--mute)">idioma</span><span class="lime">português ✓</span></div>'
          '<div style="width:740px;margin-top:26px;height:36px;border-radius:18px;background:#24243a;overflow:hidden"><div id="pb3" style="height:100%;width:100%;background:var(--lime);transform-origin:0 50%"></div></div>'
          '<div class="tag" id="local" style="margin-top:28px;opacity:0;font-size:44px">100% NO SEU PC</div></div>',
          'js': "tl.set('#pb3',{scaleX:0},0);tl.from('#file',{x:700,y:-260,rotation:14,duration:.45,ease:'power3.out'},16.5);"
                "tl.to('#drop',{borderColor:'#c6ff3d',duration:.15},16.85);"
                "tl.from('#lang',{x:-800,opacity:0,duration:.3,ease:'power3.out'},17.6);"
                "tl.to('#pb3',{scaleX:1,duration:.8,ease:'power1.inOut'},19.0);"
                "tl.fromTo('#local',{scale:2.4,opacity:0},{scale:1,opacity:1,duration:.25,ease:'back.out(2)'},19.5);"})

# 4 formats: TXT / SRT / VTT tiles + "= LEGENDA" stamp
fm = ''.join(f'<div class="card fm" style="width:225px;height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center{";border-color:var(--lime)" if i else ""}">'
             f'<div style="font-family:Archivo Black;font-size:66px">{f}</div><div class="mono" style="color:var(--mute);font-size:30px;margin-top:6px">{d}</div></div>'
             for i, (f, d) in enumerate([('TXT', 'texto'), ('SRT', 'legenda'), ('VTT', 'legenda')]))
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:34px">SAI <span class="lime">EM</span></div><div style="display:flex;gap:32px">{fm}</div>'
          '<div class="tag" id="leg" style="margin-top:40px;opacity:0;font-size:46px">= LEGENDA PRONTA</div></div>',
          'js': ''.join(f"tl.from('#sc4 .fm:nth-child({k+1})',{{scale:0,duration:.3,ease:'back.out(2)'}},{t});" for k, t in enumerate([21.95, 23.15, 23.82]))
                + "tl.fromTo('#leg',{y:60,opacity:0},{y:0,opacity:1,duration:.3,ease:'back.out(2)'},24.8);"})

# 5 terminal: one command typed line by line
code = [('<span class="lime">$</span> whisper video.mp4 \\', 28.45, 21), ('  --model <span class="lime">turbo</span> \\', 29.85, 17), ('  --language <span class="lime">pt</span>', 30.9, 15)]
cl = ''.join(f'<div class="cl" id="cl{k}" style="overflow:hidden;white-space:pre;width:0">{c}</div>' for k, (c, t, n) in enumerate(code))
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:34px"><span class="lime">1</span> COMANDO</div><div class="card mono" style="width:740px;font-size:38px;min-height:250px">{cl}</div>'
          '</div>',
          'js': ''.join(f"tl.to('#cl{k}',{{width:{n*23+10},duration:.5,ease:'steps({n})'}},{t});" for k, (c, t, n) in enumerate(code))
                + "tl.from('#sc5 .mid',{scale:.5,opacity:0,duration:.3,ease:'back.out(2)'},27.3);"})

# 6 review: chips + before/after with pink strike
S.append({'html': '<div class="stage"><div class="mid">REVISE</div>'
          '<div style="display:flex;gap:16px;margin:26px 0 30px"><div class="card rv" style="padding:12px 24px;font-family:Archivo Black;font-size:38px">NOMES</div><div class="card rv" style="padding:12px 24px;font-family:Archivo Black;font-size:38px">PALAVRAS RARAS</div></div>'
          '<div class="card" id="ba" style="width:740px">'
          '<div style="display:flex;align-items:center;gap:26px"><span class="mono" style="color:var(--mute);width:170px">a IA:</span><span style="position:relative;font-family:Archivo Black;font-size:70px">EXPRESSA<span id="X6" class="xs" style="position:absolute;left:-10px;right:-10px;top:45%;height:14px;background:var(--pink);border-radius:7px;transform-origin:0 50%"></span></span></div>'
          '<div id="fix" style="display:flex;align-items:center;gap:26px;margin-top:14px"><span class="mono" style="color:var(--mute);width:170px">certo:</span><span class="lime" style="font-family:Archivo Black;font-size:70px">ESPRESSO</span></div></div></div>',
          'js': "tl.from('#sc6 .rv:nth-child(1)',{y:60,opacity:0,duration:.25,ease:'back.out(2)'},32.65);"
                "tl.from('#sc6 .rv:nth-child(2)',{y:60,opacity:0,duration:.25,ease:'back.out(2)'},33.1);"
                "tl.from('#ba',{y:120,opacity:0,duration:.35,ease:'back.out(1.6)'},34.1);"
                "tl.to('#X6',{scaleX:1,duration:.22,ease:'power3.out'},35.8);"
                "tl.from('#fix',{x:-700,opacity:0,duration:.3,ease:'power3.out'},36.1);"})

# 7 loop: same as frame 0
S.append({'html': hook.format(n=7), 'js': "tl.fromTo('#h7tag',{scale:1},{scale:1.14,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},40.3);"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False)
print(len(S), 'scenes')

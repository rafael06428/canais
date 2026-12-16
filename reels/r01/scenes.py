import json
S = []
hook = '<div class="stage"><div class="big"><span class="lime">ZERO</span><br>EDITOR<br>DE VÍDEO</div><div id="X{n}" class="xs" style="position:absolute;left:30px;right:30px;top:36%;height:18px;background:var(--pink);border-radius:9px;transform-origin:0 50%"></div></div>'
S.append({'html': hook.format(n=0), 'js': "tl.to('#X0',{scaleX:1,duration:.22,ease:'power3.out'},STARTS[0]+1.35);"})
bars = ''.join(f'<div style="display:flex;gap:12px;margin:14px 0">' + ''.join(f'<div class="tb tb{r}" style="height:70px;width:{int(w*.85)}px;border-radius:12px;background:{c}"></div>' for w, c in row) + '</div>' for r, row in enumerate([[(260,'#5b8cff'),(180,'#ff2e88'),(220,'#5b8cff')],[(320,'#c6ff3d'),(300,'#c6ff3d')],[(140,'#ffb02e'),(240,'#ffb02e'),(200,'#ffb02e')]]))
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:34px">LINHA DO TEMPO</div><div class="card" style="width:740px">{bars}</div><div class="mid pink" id="s1no" style="margin-top:30px;opacity:0">✕ NADA DISSO</div></div>',
  'js': "tl.from('#sc1 .tb',{x:-900,duration:.35,stagger:.06,ease:'power3.out'},STARTS[1]+.1);tl.to('#sc1 .tb',{y:900,rotation:()=>0,duration:.5,stagger:{each:.04,from:'random'},ease:'power2.in'},STARTS[1]+2.0);tl.to('#s1no',{opacity:1,scale:1,duration:.2},STARTS[1]+2.3);"})
wave = ''.join(f'<div class="wb" id="wb{k}" style="width:20px;height:240px;border-radius:9px;background:var(--lime)"></div>' for k in range(24))
js = ["tl.from('#tts-card',{y:120,opacity:0,duration:.35,ease:'back.out(1.6)'},STARTS[2]+.05);"]
import random; R = random.Random(7)
t0, t1 = 6.5, 12.6
for k in range(24):
    t = t0
    while t < t1:
        js.append(f"tl.to('#wb{k}',{{scaleY:{R.uniform(.12,1):.2f},duration:.12,ease:'sine.inOut'}},{t:.2f});"); t += .14
js.append("tl.fromTo('#free',{scale:3,opacity:0,rotation:-12},{scale:1,opacity:1,rotation:-8,duration:.25,ease:'back.out(2)'},STARTS[2]+5.6);")
S.append({'html': f'<div class="stage"><div class="card" id="tts-card" style="width:740px;text-align:center"><div class="mid">EDGE <span class="lime">TTS</span></div><div class="mono" style="color:var(--mute);margin:16px 0 26px">texto → narração</div><div style="display:flex;gap:10px;justify-content:center;align-items:center;height:250px">{wave}</div></div><div class="tag" id="free" style="position:absolute;right:20px;bottom:30px;opacity:0;font-size:56px">GRÁTIS</div></div>', 'js': '\n'.join(js)})
chips = ''.join(f'<div class="card chip" style="display:flex;justify-content:space-between;width:640px;margin:10px 0;padding:20px 30px"><span style="font-family:Archivo Black;font-size:56px">{w}</span><span class="mono lime">{t}</span></div>' for w, t in [('CADA','0.42s'),('PALAVRA','0.71s'),('NO TEMPO','1.05s')])
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:24px">LEGENDA <span class="lime">SINCRONIZADA</span></div>{chips}</div>', 'js': "tl.from('#sc3 .chip',{x:900,opacity:0,duration:.3,stagger:.42,ease:'power3.out'},STARTS[3]+.6);"})
code = ['&lt;h1&gt;ZERO EDITOR&lt;/h1&gt;', 'gsap.to("h1",', '  { scale: 1.2 })']
lines = ''.join(f'<div class="cl" style="overflow:hidden;white-space:pre;width:0">{c}</div>' for c in code)
frames = ''.join(f'<div class="fr" style="width:130px;height:190px;border-radius:16px;border:4px solid var(--lime);background:linear-gradient(160deg,#22223a,#0b0b12);display:flex;align-items:center;justify-content:center;font-family:Archivo Black;font-size:44px">{i+1}</div>' for i in range(4))
S.append({'html': f'<div class="stage"><div class="card mono" id="code" style="width:740px">{lines}</div><div class="mid" style="margin:18px 0 14px">HTML <span class="lime">→</span> VÍDEO</div><div style="display:flex;gap:22px">{frames}</div></div>',
  'js': "tl.to('#sc4 .cl',{width:680,duration:.45,stagger:.45,ease:'steps(18)'},STARTS[4]+.4);tl.from('#sc4 .fr',{y:500,opacity:0,duration:.35,stagger:.18,ease:'back.out(1.8)'},STARTS[4]+3.6);"})
S.append({'html': '<div class="stage"><div class="card mono" style="width:740px"><div><span class="lime">$</span> <span id="cmd" style="display:inline-block;overflow:hidden;white-space:pre;width:0;vertical-align:bottom">ffmpeg -i cenas.mp4 -i voz.wav<br>  reels.mp4</span></div><div style="margin-top:30px;height:36px;border-radius:18px;background:#24243a;overflow:hidden"><div id="pb" style="height:100%;width:100%;background:var(--lime);transform-origin:0 50%"></div></div><div id="ok" class="lime" style="margin-top:26px;font-size:40px;opacity:0">✓ pronto pra postar</div></div></div>',
  'js': "tl.to('#cmd',{width:640,duration:1.0,ease:'steps(30)'},STARTS[5]+.2);tl.to('#pb',{scaleX:1,duration:1.1,ease:'power1.inOut'},STARTS[5]+1.3);tl.to('#ok',{opacity:1,duration:.15},STARTS[5]+1.7);"})
tiles = ''.join(f'<div class="card tile" style="width:350px;height:230px;display:flex;align-items:center;justify-content:center;font-family:Archivo Black;font-size:54px;text-align:center">{t}</div>' for t in ['EDGE TTS','LEGENDAS','HYPER<br>FRAMES','FFMPEG'])
S.append({'html': f'<div class="stage"><div style="display:grid;grid-template-columns:350px 350px;gap:26px">{tiles}</div><div class="tag" id="ia" style="margin-top:36px;font-size:52px;opacity:0">+ IA NO COMANDO</div></div>',
  'js': "tl.from('#sc6 .tile',{scale:0,duration:.3,stagger:.22,ease:'back.out(2)'},STARTS[6]+.2);tl.fromTo('#ia',{y:60,opacity:0},{y:0,opacity:1,duration:.3,ease:'back.out(2)'},STARTS[6]+2.0);"})
S.append({'html': hook.format(n=7), 'js': "tl.to('#X7',{scaleX:1,duration:.22,ease:'power3.out'},STARTS[7]+1.9);tl.to('#X7',{scaleX:0,duration:.2,ease:'power2.in'},%TOT%-.4);"})
json.dump(S, open('r01/scenes.json', 'w'), ensure_ascii=False)

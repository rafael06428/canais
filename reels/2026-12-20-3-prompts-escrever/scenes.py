"""Scenes for '3 prompts que fazem a IA escrever melhor'. Robot, chat and texts are drawn/made up; tool names appear as plain text only."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{D}/words.json')); TOT = W['total']
S = []
def t(line, word, off=0.0, nth=0):
    """start time of a spoken word"""
    return round([w['s'] for w in W['words'] if w['line'] == line and w['w'].lower().strip('.,:') == word][nth] + off, 3)
def st(i): return round(W['lines'][i]['s'] - .12, 3) if i else 0
def stamp(sel, at, rot=0): return f"tl.fromTo('{sel}',{{scale:1.8,opacity:0,rotation:{rot}}},{{scale:1,opacity:1,duration:.25,ease:'back.out(2)',rotation:{rot/2}}},{at});"
def pulse(sel, at, k=1.08): return f"tl.fromTo('{sel}',{{scale:1}},{{scale:{k},duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false}},{at});"
def bar(w, c='#b9b9c8', h=16, extra='', cls='', i=''): return f'<div class="{cls}" {f"id={chr(34)}{i}{chr(34)}" if i else ""} style="position:relative;height:{h}px;width:{w}%;border-radius:{h//2}px;background:{c};{extra}"></div>'
SHEET = 'background:#f5f5f7;color:#0b0b12;border-radius:22px;box-shadow:0 18px 50px rgba(0,0,0,.45);'

# the numbered prompt card: the sentence is revealed word by word as it is spoken, big enough to screenshot
def prompt(n, num, words, size=56):
    sp = ' '.join(f'<span class="pw{n}" id="pw{n}_{k}" style="display:inline-block">{w}</span>' for k, (w, _) in enumerate(words))
    h = (f'<div class="card" id="pc{n}" style="position:relative;width:740px;padding:40px 34px 34px;border-color:var(--lime)"><div class="tag" id="pt{n}" style="position:absolute;left:28px;top:-34px;font-size:42px">PROMPT {num}</div>'
         f'<div style="font-size:{size}px;font-weight:800;line-height:1.22;margin-top:8px">{sp}</div></div>')
    j = f"tl.from('#pc{n}',{{y:140,opacity:0,duration:.32,ease:'back.out(1.5)'}},{st(n)+.04:.3f});" + pulse(f'#pt{n}', round(st(n) + .42, 3), 1.15)
    j += ''.join(f"tl.fromTo('#pw{n}_{k}',{{opacity:0,y:18}},{{opacity:1,y:0,duration:.14,ease:'power2.out'}},{at});" for k, (_, at) in enumerate(words))
    return h, j

# 0 / 8 hook: frame 0 = "CARA DE ROBÔ" + robot holding a cliché text; the last scene returns to this state (loop)
def hook(n):
    robot = (f'<svg width="250" height="315" viewBox="0 0 270 340" style="flex:none;overflow:visible"><g id="rb{n}"><line x1="135" y1="62" x2="135" y2="26" stroke="#8f8fb0" stroke-width="10"/><circle id="an{n}" cx="135" cy="20" r="16" fill="#c6ff3d"/>'
             '<rect x="0" y="130" width="26" height="70" rx="12" fill="#55557a"/><rect x="244" y="130" width="26" height="70" rx="12" fill="#55557a"/><rect x="20" y="62" width="230" height="200" rx="46" fill="#d9d9e6"/><rect x="44" y="100" width="182" height="84" rx="34" fill="#0b0b12"/>'
             f'<g id="ey{n}"><rect x="78" y="122" width="34" height="40" rx="10" fill="#c6ff3d"/><rect x="158" y="122" width="34" height="40" rx="10" fill="#c6ff3d"/></g>'
             '<rect x="80" y="206" width="110" height="32" rx="10" fill="#0b0b12"/>' + ''.join(f'<rect class="mo{n}" x="{88+k*20}" y="212" width="12" height="20" rx="4" fill="#c6ff3d"/>' for k in range(5)) +
             '<rect x="110" y="262" width="50" height="22" fill="#8f8fb0"/><path d="M40 340v-18a38 38 0 0 1 38-38h114a38 38 0 0 1 38 38v18z" fill="#d9d9e6"/></g></svg>')
    cl = ['Em um mundo cada', 'vez mais conectado,', 'é fundamental', 'destacar que…']
    tx = ''.join(f'<div style="position:relative;width:fit-content;white-space:nowrap">{c}<div class="xs ul{n}" style="position:absolute;left:0;right:0;bottom:0;height:7px;border-radius:4px;background:var(--pink);transform-origin:0 50%"></div></div>' for c in cl)
    return (f'<div class="stage"><div class="mid" style="font-size:76px;white-space:nowrap">CARA DE</div><div class="big" id="ro{n}" style="font-size:132px;margin:20px 0 6px"><span class="lime">ROBÔ</span></div>'
            f'<div style="display:flex;gap:26px;align-items:center">{robot}<div id="sh{n}" style="{SHEET}width:440px;padding:30px 28px;font-size:36px;font-weight:700;line-height:1.42">{tx}</div></div>'
            f'<div class="tag" id="cu{n}" style="position:absolute;right:112px;bottom:-30px;opacity:0;font-size:44px;white-space:nowrap">CULPA DO PROMPT</div></div>')
def hookjs(n):
    a = st(n); b = TOT if n else st(1); j = ''
    x = a + .1
    while x < t(n, 'robô') + .3:  # the robot reads the text aloud
        j += f"tl.fromTo('.mo{n}',{{scaleY:1,transformOrigin:'50% 50%'}},{{scaleY:.25,duration:.07,stagger:.02,yoyo:true,repeat:1,immediateRender:false}},{x:.2f});"; x += .26
    j += pulse(f'#ro{n}', t(n, 'robô'), 1.12) + f"tl.to('#rb{n}',{{rotation:-5,transformOrigin:'50% 100%',duration:.18,yoyo:true,repeat:3,ease:'sine.inOut'}},{t(n,'robô')});"
    j += f"tl.to('.ul{n}',{{scaleX:1,duration:.2,stagger:.16,ease:'power2.out'}},{t(n,'cara',-.1)});"
    j += f"tl.to('#ey{n}',{{scaleY:.1,transformOrigin:'50% 50%',duration:.07,yoyo:true,repeat:1}},{t(n,'culpa')});" + stamp(f'#cu{n}', t(n, 'culpa', -.12), -8)
    return j
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 three empty slots + where it works
slot = ''.join(f'<div class="sl card" style="width:226px;height:226px;display:flex;align-items:center;justify-content:center;font-family:Archivo Black;font-size:140px;line-height:1;color:var(--lime);padding:0">{k}</div>' for k in (1, 2, 3))
wh = ''.join(f'<div id="wh{k}" style="font-family:Archivo Black;font-size:44px;border:4px solid var(--lime);border-radius:999px;padding:14px 26px;white-space:nowrap">{x}</div>' for k, x in enumerate(['ChatGPT', 'Claude', 'Gemini']))
S.append({'html': f'<div class="stage"><div class="big" id="tf" style="font-size:124px;white-space:nowrap">3 <span class="lime">FRASES</span></div><div style="display:flex;gap:26px;margin:36px 0 40px">{slot}</div><div style="display:flex;gap:14px">{wh}</div></div>',
          'js': f"tl.from('#sc1 .sl',{{y:260,rotation:14,opacity:0,duration:.35,stagger:.13,ease:'back.out(1.7)'}},{t(1,'frases',-.1)});" + pulse('#tf', t(1, 'mudam')) + ''.join(f"tl.from('#wh{k}',{{scale:0,opacity:0,duration:.25,ease:'back.out(2)'}},{t(1,w,-.05)});" for k, w in enumerate(['chatgpt', 'claude', 'gemini']))})

# 2 prompt 1 + five question marks drop in
h, j = prompt(2, 1, [('Antes', t(2, 'antes')), ('de', t(2, 'de')), ('escrever,', t(2, 'escrever')), ('me', t(2, 'me')), ('faça', t(2, 'faça')), ('5', t(2, 'cinco')), ('perguntas.', t(2, 'perguntas'))], 66)
q = ''.join(f'<div class="qm" style="width:122px;height:122px;border-radius:50%;background:var(--lime);color:var(--ink);font-family:Archivo Black;font-size:80px;line-height:122px;text-align:center">?</div>' for _ in range(5))
S.append({'html': f'<div class="stage">{h}<div style="display:flex;gap:30px;margin-top:46px">{q}</div></div>', 'js': j + f"tl.from('#sc2 .qm',{{y:-320,opacity:0,duration:.38,stagger:.09,ease:'bounce.out'}},{t(2,'cinco',-.05)});"})

# 3 the AI asks, you answer
rows = ''.join(f'<div style="display:flex;justify-content:space-between;align-items:center;width:750px;margin:13px 0"><div id="qa{k}" style="background:#24243a;border-radius:30px 30px 30px 6px;padding:24px 30px;font-size:44px;font-weight:800;white-space:nowrap">{a}</div><div id="an_{k}" style="background:var(--lime);color:var(--ink);border-radius:30px 30px 6px 30px;padding:24px 28px;font-size:40px;font-weight:800;white-space:nowrap">{b}</div></div>' for k, (a, b) in enumerate([('Pra quem é?', 'meus clientes'), ('Qual o objetivo?', 'vender'), ('Qual o tom?', 'simples')]))
S.append({'html': f'<div class="stage"><div style="position:relative;font-family:Archivo Black;font-size:78px;line-height:1;margin-bottom:34px;color:var(--mute)" id="ch">CHUTAR<div id="X3" class="xs" style="position:absolute;left:-16px;right:-16px;top:34px;height:14px;border-radius:7px;background:var(--pink);transform-origin:0 50%"></div></div>{rows}</div>',
          'js': f"tl.to('#X3',{{scaleX:1,duration:.22,ease:'power3.out'}},{t(3,'chutar',.1)});" + ''.join(f"tl.from('#qa{k}',{{x:-700,opacity:0,duration:.28,ease:'back.out(1.4)'}},{a});tl.from('#an_{k}',{{x:500,opacity:0,duration:.25,ease:'back.out(1.6)'}},{b});" for k, (a, b) in enumerate([(t(3, 'pra', -.05), t(3, 'quem', .38)), (t(3, 'qual', -.05), t(3, 'objetivo', .42)), (t(3, 'qual', -.05, 1), t(3, 'tom', .12))]))})

# 4 prompt 2 + two of your own texts land under it
h, j = prompt(4, 2, [('Copie', t(4, 'copie')), ('o', t(4, 'o')), ('estilo', t(4, 'estilo')), ('destes', t(4, 'destes')), ('textos:', t(4, 'textos'))], 66)
def mine(i, rot, l): return f'<div id="{i}" style="{SHEET}width:330px;height:230px;padding:26px;transform:rotate({rot}deg)"><div style="font-family:Archivo Black;font-size:36px;line-height:1;margin-bottom:24px;white-space:nowrap">{l}</div>' + ''.join(bar(w, extra='margin-bottom:18px') for w in (100, 90, 96, 58)) + '</div>'
S.append({'html': f'<div class="stage">{h}<div style="display:flex;gap:40px;margin-top:40px">{mine("m1", -4, "MEU TEXTO 1")}{mine("m2", 4, "MEU TEXTO 2")}</div><div class="tag" id="dv" style="position:absolute;right:20px;bottom:-22px;opacity:0;font-size:42px">DE VERDADE</div></div>',
          'js': j + f"tl.from('#m1',{{x:-600,y:300,rotation:-50,opacity:0,duration:.35,ease:'back.out(1.3)'}},{t(4,'cola',-.05)});tl.from('#m2',{{x:600,y:300,rotation:50,opacity:0,duration:.35,ease:'back.out(1.3)'}},{t(4,'textos',-.1,1)});" + stamp('#dv', t(4, 'verdade'), -6)})

# 5 show beats ask
S.append({'html': '<div class="stage">'
          f'<div class="card" id="sw" style="width:740px;display:flex;align-items:center;gap:26px;border-color:var(--lime);padding:30px 28px"><div style="{SHEET}width:180px;height:180px;padding:22px 20px;flex:none">' + ''.join(bar(w, '#33334a', extra='margin-bottom:20px') for w in (100, 84, 96, 60)) + '</div><div><div class="mono" style="color:var(--mute);font-size:36px">mostrar</div><div style="font-family:Archivo Black;font-size:62px;line-height:1.05">UM<br>EXEMPLO</div></div>'
          '<svg id="ck" width="92" height="92" viewBox="0 0 24 24" style="margin-left:auto;flex:none" fill="none" stroke="#c6ff3d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></div>'
          '<div class="tag" id="vs" style="margin:20px 0;font-size:44px">FUNCIONA MELHOR QUE</div>'
          '<div class="card" id="ak" style="width:740px;padding:30px 34px"><div class="mono" style="color:var(--mute);font-size:36px">só pedir</div><div style="position:relative;width:fit-content;font-size:56px;font-weight:800;white-space:nowrap;margin-top:6px">“seja mais natural”<div id="X5" class="xs" style="position:absolute;left:-10px;right:-10px;top:34px;height:12px;border-radius:6px;background:var(--pink);transform-origin:0 50%"></div></div></div></div>',
          'js': f"tl.from('#sw',{{x:-900,duration:.32,ease:'power3.out'}},{st(5)+.04:.3f});tl.fromTo('#ck',{{scale:0,rotation:-40}},{{scale:1,rotation:0,duration:.3,ease:'back.out(2.5)'}},{t(5,'exemplo',.15)});tl.from('#vs',{{scale:0,opacity:0,duration:.25,ease:'back.out(2)'}},{t(5,'funciona')});"
                f"tl.from('#ak',{{x:900,opacity:0,duration:.3,ease:'power3.out'}},{t(5,'só',-.1)});tl.to('#X5',{{scaleX:1,duration:.3,ease:'power3.out'}},{t(5,'natural',.2)});"})

# 6 prompt 3: the extra lines are struck, then the sheet closes up
h, j = prompt(6, 3, [('Critique', t(6, 'critique')), ('esse', t(6, 'esse')), ('texto', t(6, 'texto')), ('e', t(6, 'e')), ('reescreva,', t(6, 'reescreva')), ('cortando', t(6, 'cortando')), ('o', t(6, 'o')), ('que', t(6, 'que')), ('sobra.', t(6, 'sobra'))], 58)
ln = ''
for k, (w, cut) in enumerate([(96, 0), (88, 1), (100, 1), (92, 0), (74, 1), (80, 0)]):
    ln += f'<div class="{"ct6" if cut else "kp6"}" style="position:relative;height:32px;width:{w}%"><div style="position:absolute;left:0;right:0;top:7px;height:18px;border-radius:9px;background:{"#b9b9c8" if cut else "#33334a"}"></div>' + ('<div class="xs st6" style="position:absolute;left:-10px;right:-10px;top:11px;height:10px;border-radius:5px;background:var(--pink);transform-origin:0 50%"></div>' if cut else '') + '</div>'
S.append({'html': f'<div class="stage" style="justify-content:flex-start;padding-top:36px">{h}<div id="dr" style="{SHEET}flex:none;width:560px;margin-top:28px;padding:22px 34px;overflow:hidden">{ln}</div></div>',
          'js': j + f"tl.to('.st6',{{scaleX:1,duration:.22,stagger:.14,ease:'power2.out'}},{t(6,'critique',.15)});tl.to('.ct6',{{height:0,opacity:0,duration:.3,stagger:.1,ease:'power2.inOut'}},{t(6,'cortando',.1)});tl.to('#dr',{{boxShadow:'0 0 0 8px #c6ff3d',duration:.15}},{t(6,'sobra',.1)});"})

# 7 check facts
ck = ''.join(f'<div class="card" id="fk{k}" style="width:700px;display:flex;justify-content:space-between;align-items:center;margin:7px 0;padding:18px 34px"><span style="font-family:Archivo Black;font-size:58px;line-height:1">{x}</span><svg id="fc{k}" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#c6ff3d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg></div>' for k, x in enumerate(['NOMES', 'DATAS', 'NÚMEROS']))
S.append({'html': f'<div class="stage"><div class="big lime" id="cf" style="font-size:100px;margin-bottom:16px">CONFERE</div>{ck}<div id="iv" class="tag" style="margin-top:22px;background:var(--pink);color:var(--ink);font-size:46px;opacity:0">A IA AINDA INVENTA</div></div>',
          'js': pulse('#cf', t(7, 'confere'), 1.12) + ''.join(f"tl.from('#fk{k}',{{x:{-900 if k%2 else 900},opacity:0,duration:.26,ease:'power3.out'}},{t(7,w,-.1)});tl.fromTo('#fc{k}',{{scale:0}},{{scale:1,duration:.22,ease:'back.out(3)'}},{t(7,w,.22)});" for k, w in enumerate(['nomes', 'datas', 'números'])) + stamp('#iv', t(7, 'porque', .1), -4)})

# 8 loop: "salva as 3" on the sheet, same gag, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8).replace('</div></div>\n', '')[:-len('</div>')] + '<div class="tag" id="sv" style="position:absolute;left:210px;bottom:-30px;font-size:44px;white-space:nowrap;opacity:0">SALVA AS 3</div></div>',
          'js': hookjs(8) + stamp('#sv', t(8, 'salva'), -5) + f"tl.to('#sv',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'com')});tl.to('#cu8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});tl.to('.ul8',{{scaleX:0,duration:.25,ease:'power2.in'}},{e:.3f});"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

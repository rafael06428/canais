"""Scenes for 'Resumir um PDF enorme com IA' (Gemini Notebook, ex-NotebookLM). All UI is drawn, generic; the document is a made-up example."""
import json, os, random
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{D}/words.json')); TOT = W['total']
S = []; R = random.Random(5)
def t(line, word, off=0.0, nth=0):
    """start time of a spoken word"""
    return round([w['s'] for w in W['words'] if w['line'] == line and w['w'].lower().strip('.,:') == word][nth] + off, 3)
def st(i): return round(W['lines'][i]['s'] - .12, 3) if i else 0
STAMP = "{scale:1,opacity:1,duration:.25,ease:'back.out(2)'}"
def stamp(sel, at, rot=0): return f"tl.fromTo('{sel}',{{scale:2.4,opacity:0,rotation:{rot}}},{STAMP[:-1]},rotation:{rot/2}}},{at});"
def pulse(sel, at, k=1.08): return f"tl.fromTo('{sel}',{{scale:1}},{{scale:{k},duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false}},{at});"

def page(i, w, h, n=7, style='', badge=True, hl=()):
    """a white sheet with skeleton text; lines in hl get a lime marker (class xs, scaleX 0)"""
    R2 = random.Random(3); rows = ''
    for k in range(n):
        ww = R2.choice([100, 94, 88, 97, 62]); m = f'<div class="xs {i}hl" style="position:absolute;left:-8px;right:-8px;top:-7px;bottom:-7px;border-radius:8px;background:var(--lime);transform-origin:0 50%"></div>' if k in hl else ''
        rows += f'<div style="position:relative;height:14px;margin-bottom:22px;width:{ww}%">{m}<div style="position:absolute;inset:0;border-radius:7px;background:{"#33334a" if k in hl else "#b9b9c8"}"></div></div>'
    b = '<div style="font-family:Archivo Black;font-size:40px;line-height:1;color:#0b0b12;margin-bottom:26px">PDF</div>' if badge else ''
    return f'<div id="{i}" style="width:{w}px;height:{h}px;border-radius:18px;background:#f5f5f7;padding:30px 28px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.45);{style}">{b}{rows}</div>'

# 0 / 8 hook: frame 0 = "400 páginas, li 0" with the thick document; the last scene returns to this state (loop)
def hook(n):
    pile = ''.join(f'<div style="position:absolute;left:{k*7}px;top:{k*7}px;width:290px;height:380px;border-radius:18px;background:#{c};border:2px solid #8d8da3"></div>' for k, c in [(6, 'a9a9bb'), (5, 'b6b6c6'), (4, 'c3c3d1'), (3, 'cfcfdb'), (2, 'dcdce5'), (1, 'e8e8ef')])
    fly = ''.join(f'<div class="fl{n}" style="position:absolute;left:0;top:0;width:290px;height:380px;border-radius:18px;background:#f5f5f7;border:2px solid #8d8da3;opacity:0"></div>' for _ in range(6))
    return (f'<div class="stage"><div class="mid" style="font-size:88px;white-space:nowrap;margin-bottom:30px">400 <span class="lime">PÁGINAS</span></div>'
            f'<div style="display:flex;gap:54px;align-items:center"><div style="position:relative;width:332px;height:422px;flex:none">{pile}{page(f"pg{n}", 290, 380, 8, "position:absolute;left:0;top:0", hl=(1, 3, 6))}{fly}'
            f'<div id="bm{n}" style="position:absolute;left:-16px;top:0;width:322px;height:12px;border-radius:6px;background:var(--lime);box-shadow:0 0 40px 12px rgba(198,255,61,.65);opacity:0"></div></div>'
            f'<div style="width:300px;text-align:center"><div class="mid" style="font-size:72px">EU LI</div><div id="z{n}" style="font-family:Archivo Black;font-size:270px;line-height:1;margin-top:6px">0</div></div></div>'
            f'<div class="tag" id="ok{n}" style="position:absolute;left:24px;bottom:2px;opacity:0;font-size:52px;white-space:nowrap">A IA LEU</div></div>')
def hookjs(n, s):
    l = 8 if n else 0
    j = ''.join(f"tl.fromTo('#sc{n} .fl{n}:nth-child({8+k})',{{x:0,y:0,rotation:0,opacity:1}},{{x:{R.choice([-1,1])*R.randint(260,420)},y:{-R.randint(180,420)},rotation:{R.randint(-50,50)},opacity:0,duration:.6,ease:'power2.out',immediateRender:false}},{round(s+k*.24,2)});" for k in range(6))
    a = t(l, 'ia')
    return (j + pulse(f'#z{n}', t(l, 'nenhuma'), 1.22) + f"tl.set('#bm{n}',{{opacity:1}},{a});tl.fromTo('#bm{n}',{{y:0}},{{y:370,duration:.85,ease:'power1.inOut',immediateRender:false}},{a});tl.set('#bm{n}',{{opacity:0}},{a+.86:.3f});"
            + f"tl.to('.pg{n}hl',{{scaleX:1,duration:.18,stagger:.2,ease:'power2.out'}},{a+.3:.3f});" + stamp(f'#ok{n}', t(l, 'ia', .4), -8))
S.append({'html': hook(0), 'js': hookjs(0, .5)})

# 1 the name: old name struck, new name in
S.append({'html': '<div class="stage"><div class="mono" id="by" style="color:var(--mute);font-size:38px;margin-bottom:22px">do Google</div>'
          '<div class="big" id="gn" style="font-size:118px">GEMINI<br><span class="lime">NOTEBOOK</span></div>'
          '<div id="old" style="position:relative;margin-top:36px;font-size:46px;font-weight:800;color:var(--mute);white-space:nowrap">antigo NotebookLM<div id="X1" class="xs" style="position:absolute;left:178px;right:-10px;top:30px;height:6px;border-radius:5px;background:var(--pink);transform-origin:0 50%"></div></div>'
          '<div class="tag" id="fr1" style="margin-top:36px;opacity:0;font-size:50px">PLANO GRATUITO</div></div>',
          'js': f"tl.from('#gn',{{y:120,opacity:0,duration:.35,ease:'back.out(1.6)'}},{t(1,'gemini',-.1)});tl.from('#old',{{x:-700,opacity:0,duration:.3,ease:'power3.out'}},{t(1,'antigo',-.05)});"
                f"tl.to('#X1',{{scaleX:1,duration:.25,ease:'power3.out'}},{t(1,'notebooklm',.45)});tl.from('#by',{{opacity:0,y:-40,duration:.25}},{t(1,'do')});" + pulse('#gn', t(1, 'google')) + stamp('#fr1', t(1, 'plano'), -6)})

# 2 browser: type the address, drop the PDF
url = 'notebook.google.com'
S.append({'html': '<div class="stage"><div class="card" id="br" style="position:relative;width:740px;height:500px;padding:0;overflow:hidden">'
          '<div style="display:flex;align-items:center;gap:14px;padding:22px 26px;background:#22223a">' + ''.join('<div style="width:20px;height:20px;border-radius:50%;background:#55557a"></div>' for _ in range(3)) +
          f'<div id="bar" style="flex:1;margin-left:12px;height:72px;border-radius:36px;background:#0b0b12;border:3px solid var(--line);padding:0 28px;display:flex;align-items:center"><div id="url" class="mono" style="font-size:40px;font-weight:700;white-space:pre;overflow:hidden;width:0">{url}</div></div></div>'
          '<div id="dz" style="position:absolute;left:40px;right:40px;top:150px;bottom:36px;border:5px dashed #55557a;border-radius:26px"></div>'
          '<div id="dzt" style="position:absolute;left:0;right:0;top:282px;text-align:center;font-size:44px;font-weight:800;color:var(--mute)">solta o PDF aqui</div>'
          f'<div id="fw" style="position:absolute;left:100px;top:176px">{page("fp", 190, 258, 5)}</div>'
          '<div id="up" style="position:absolute;left:330px;top:214px;width:330px;opacity:0"><div style="font-size:42px;font-weight:800;white-space:nowrap">manual.pdf</div><div style="margin:22px 0;height:34px;border-radius:17px;background:#2c2c48;overflow:hidden"><div id="pb" style="height:100%;background:var(--lime);transform-origin:0 50%"></div></div><div id="up2" class="lime" style="font-family:Archivo Black;font-size:44px;white-space:nowrap;opacity:0">✓ SUBIU</div></div></div></div>',
          'js': f"tl.to('#bar',{{borderColor:'#c6ff3d',duration:.1}},{t(2,'em')});tl.to('#url',{{width:{24.1*len(url)+6:.0f},duration:1.5,ease:'steps({len(url)})'}},{t(2,'notebook')});"
                f"tl.from('#fw',{{x:260,y:40,rotation:20,opacity:0,duration:.35,ease:'power3.out'}},{t(2,'sobe',-.1)});tl.to('#dzt',{{opacity:0,duration:.12}},{t(2,'sobe',-.1)});tl.to('#dz',{{borderColor:'#c6ff3d',duration:.15}},{t(2,'sobe',.15)});"
                f"tl.to('#up',{{opacity:1,duration:.15}},{t(2,'sobe',.12)});tl.to('#pb',{{scaleX:1,duration:.4,ease:'power1.inOut'}},{t(2,'sobe',.16)});tl.to('#up2',{{opacity:1,duration:.12}},{t(2,'sobe',.56)});"})

# 3 the limit: rolling digits 500.000, then "páginas: sem limite"
dg = ''
for k, d in enumerate('500.000'):
    if d == '.': dg += '<div style="height:170px;line-height:170px">.</div>'; continue
    seq = [str((int(d) + j) % 10) for j in range(0, 10)][::-1]  # ends on d
    dg += f'<div style="height:170px;overflow:hidden"><div class="dg" data-layout-ignore>' + ''.join(f'<div style="height:170px;line-height:170px">{c}</div>' for c in seq) + '</div></div>'
S.append({'html': f'<div class="stage"><div class="lime" style="display:flex;font-family:Archivo Black;font-size:164px;letter-spacing:-.02em">{dg}</div>'
          '<div class="mid" id="pw" style="font-size:78px;margin-top:4px">PALAVRAS</div><div class="mono" id="pa" style="font-size:42px;color:var(--mute);margin-top:12px">por arquivo</div>'
          '<div class="card" id="inf" style="margin-top:34px;width:700px;display:flex;justify-content:space-between;align-items:center;border-color:var(--lime)"><span style="font-family:Archivo Black;font-size:50px">PÁGINAS</span><span class="lime" id="sl" style="font-family:Archivo Black;font-size:46px;white-space:nowrap">SEM LIMITE</span></div></div>',
          'js': f"tl.fromTo('.dg',{{y:0}},{{y:-1530,duration:.95,stagger:.09,ease:'power3.out'}},{st(3)+.05:.3f});tl.from('#pw',{{y:50,opacity:0,duration:.2}},{t(3,'palavras',-.05)});tl.from('#pa',{{opacity:0,duration:.2}},{t(3,'por')});"
                f"tl.from('#inf',{{x:900,opacity:0,duration:.3,ease:'power3.out'}},{t(3,'sem',-.1)});" + pulse('#sl', t(3, 'páginas'), 1.1)})

# 4 the summary writes itself, then three asks
bars = ''.join(f'<div class="xs sb" style="height:22px;border-radius:11px;width:{w}%;background:#8f8fb0;margin-top:20px;transform-origin:0 50%"></div>' for w in (100, 92, 64))
asks = ''.join(f'<div class="ask" id="ak{k}" style="width:fit-content;background:var(--lime);color:var(--ink);border-radius:28px 28px 6px 28px;padding:16px 28px;font-size:44px;font-weight:800;margin-top:14px;white-space:nowrap">{x}</div>' for k, x in enumerate(['Quais os prazos?', 'E os valores?', 'Pontos principais?']))
S.append({'html': '<div class="stage"><div class="card" id="rs" style="width:730px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="mid" style="font-size:58px">RESUMO</span><span class="lime" id="au" style="font-family:Archivo Black;font-size:36px;opacity:0">✓ AUTOMÁTICO</span></div>' + bars +
          f'</div><div style="width:730px;display:flex;flex-direction:column;align-items:flex-end;margin-top:14px">{asks}</div></div>',
          'js': f"tl.to('#sc4 .sb',{{scaleX:1,duration:.3,stagger:.24,ease:'power1.out'}},{t(4,'resumo')});tl.to('#au',{{opacity:1,duration:.15}},{t(4,'sozinho')});" + pulse('#au', t(4, 'sozinho', .1)) +
                ''.join(f"tl.from('#ak{k}',{{x:500,opacity:0,duration:.28,ease:'back.out(1.6)'}},{t(4,w,-.06)});" for k, w in enumerate(['prazos', 'valores', 'pontos']))})

# 5 the citation number opens the original passage
S.append({'html': '<div class="stage"><div class="card" id="an" style="width:730px;padding:26px 32px"><div class="mono" style="color:var(--mute);font-size:32px">resposta da IA</div>'
          '<div style="font-size:46px;font-weight:800;line-height:1.3;margin-top:8px">A revisão é a cada 6 meses. <span id="ct" style="display:inline-block;width:62px;height:62px;line-height:62px;border-radius:50%;background:var(--lime);color:var(--ink);text-align:center;font-family:Archivo Black;font-size:38px">1</span></div></div>'
          '<div id="src" style="width:660px;height:290px;margin-top:26px;border-radius:22px;background:#f5f5f7;padding:28px 34px;color:#0b0b12;box-shadow:0 18px 50px rgba(0,0,0,.45)"><div style="height:16px;width:96%;border-radius:8px;background:#b9b9c8"></div><div style="height:16px;width:80%;border-radius:8px;background:#b9b9c8;margin:20px 0 26px"></div>'
          '<div style="position:relative;font-size:38px;font-weight:700;line-height:1.3"><div id="mk" class="xs" style="position:absolute;left:-12px;right:-12px;top:-8px;bottom:-8px;border-radius:12px;background:var(--lime);transform-origin:0 50%"></div><span style="position:relative">“A revisão deve ser feita a cada 6 meses.”</span></div>'
          '<div style="height:16px;width:90%;border-radius:8px;background:#b9b9c8;margin-top:28px"></div></div>'
          '<div class="tag" id="or" style="position:absolute;right:90px;bottom:-18px;opacity:0;font-size:42px">TRECHO ORIGINAL</div></div>',
          'js': f"tl.from('#an',{{y:120,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(5)+.05:.3f});tl.fromTo('#ct',{{scale:0}},{{scale:1,duration:.3,ease:'back.out(3)'}},{t(5,'número',-.1)});tl.fromTo('#ct',{{scale:1}},{{scale:.7,duration:.1,yoyo:true,repeat:1,immediateRender:false}},{t(5,'clicou',-.2)});"
                f"tl.fromTo('#src',{{scale:.2,y:-190,x:190,opacity:0}},{{scale:1,y:0,x:0,opacity:1,duration:.35,ease:'back.out(1.4)'}},{t(5,'clicou',-.04)});tl.to('#mk',{{scaleX:1,duration:.35,ease:'power2.out'}},{t(5,'trecho')});" + stamp('#or', t(5, 'original'), -6).replace('2.4', '1.5')})

# 6 studio: tap "Resumo em Áudio", two hosts talk
host = lambda i, bg: f'<div id="{i}" style="width:150px;height:150px;border-radius:50%;background:{bg};display:flex;align-items:center;justify-content:center;flex:none"><svg width="76" height="76" viewBox="0 0 24 24" fill="none" stroke="#0b0b12" stroke-width="2.4" stroke-linecap="round"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="#0b0b12"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5v3"/></svg></div>'
wave = ''.join(f'<div class="wb" id="w{k}" style="width:16px;height:190px;border-radius:8px;background:var(--lime)"></div>' for k in range(13))
js6 = ''; a, b = t(6, 'vira', -.1), st(7)
for k in range(13):
    x = a
    while x < b - .12: js6 += f"tl.to('#w{k}',{{scaleY:{R.uniform(.15,1):.2f},duration:.12,ease:'sine.inOut'}},{x:.2f});"; x += .14
x = a; n = 0
while x < b - .35: js6 += pulse('#h' + 'ab'[n % 2], round(x, 2), 1.08); x += .42; n += 1
S.append({'html': '<div class="stage"><div class="mono" style="font-size:40px;color:var(--mute);margin-bottom:18px">Estúdio</div><div id="btn" class="card" style="width:640px;text-align:center;font-size:54px;font-weight:800;padding:26px;white-space:nowrap;border-radius:36px">Resumo em Áudio</div>'
          f'<div class="card" id="pod" style="width:730px;margin-top:30px;display:flex;align-items:center;justify-content:space-between;padding:32px 28px">{host("ha","#f5f5f7")}<div style="display:flex;gap:8px;align-items:center;height:190px">{wave}</div>{host("hb","var(--lime)")}</div>'
          '<div class="tag" id="pt" style="margin-top:26px;opacity:0;font-size:46px">EM PORTUGUÊS</div></div>',
          'js': f"tl.to('#btn',{{scale:.92,duration:.1,yoyo:true,repeat:1}},{t(6,'toca',.1)});tl.to('#btn',{{backgroundColor:'#c6ff3d',color:'#0b0b12',borderColor:'#c6ff3d',duration:.12}},{t(6,'toca',.1)});"
                f"tl.from('#pod',{{y:200,opacity:0,duration:.35,ease:'back.out(1.5)'}},{t(6,'áudio',-.1)});" + js6 + stamp('#pt', t(6, 'português'), -5)})

# 7 two warnings
ic = lambda p, c: f'<svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none">{p}</svg>'
def row(i, icon, a, b, cls): return f'<div class="card" id="{i}" style="width:740px;display:flex;align-items:center;gap:30px;margin:13px 0;padding:34px 32px">{icon}<div><div style="font-family:Archivo Black;font-size:50px;line-height:1.05">{a}</div><div id="{i}t" class="{cls}" style="font-family:Archivo Black;font-size:42px;margin-top:10px;white-space:nowrap">{b}</div></div></div>'
S.append({'html': '<div class="stage">' + row('c1', ic('<circle cx="10" cy="10" r="6.5"/><path d="M15 15l6 6"/>', 'var(--lime)'), 'CONFERE<br>O TRECHO', 'IA ERRA', 'lime') +
          row('c2', ic('<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>', '#ff2e88'), 'PDF<br>PROTEGIDO', '✕ NÃO ENTRA', 'pink') + '</div>',
          'js': f"tl.from('#c1',{{y:180,opacity:0,duration:.32,ease:'back.out(1.4)'}},{st(7)+.05:.3f});tl.fromTo('#c1 svg',{{x:0}},{{x:22,duration:.3,yoyo:true,repeat:3,ease:'sine.inOut'}},{t(7,'confere',.2)});tl.fromTo('#c1t',{{opacity:0,y:24}},{{opacity:1,y:0,duration:.2}},{t(7,'erra',-.15)});"
                f"tl.from('#c2',{{x:900,opacity:0,duration:.32,ease:'back.out(1.4)'}},{t(7,'e',-.1)});tl.fromTo('#c2t',{{opacity:0,scale:1.7,transformOrigin:'0% 50%'}},{STAMP},{t(7,'não')});tl.to('#c2',{{borderColor:'#ff2e88',duration:.15}},{t(7,'não')});"})

# 8 loop: same gag, then everything returns to frame 0
e = TOT - .55
S.append({'html': hook(8), 'js': hookjs(8, t(8, 'quatrocentas', -.1)) + f"tl.to('#ok8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});tl.to('.pg8hl',{{scaleX:0,duration:.25,ease:'power2.in'}},{e:.3f});"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False)
print(len(S), 'scenes')

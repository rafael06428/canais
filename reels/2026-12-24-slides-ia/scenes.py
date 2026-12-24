"""Scenes for 'Criar apresentação de slides com IA'. App names appear as plain text only; the screens, slides and texts shown are made up."""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(f'{D}/words.json')); TOT = W['total']
S = []
def t(line, word, off=0.0, nth=0):
    """start time of a spoken word"""
    return round([w['s'] for w in W['words'] if w['line'] == line and w['w'].lower().strip('.,:?!') == word][nth] + off, 3)
def st(i): return round(W['lines'][i]['s'] - .12, 3) if i else 0
def stamp(sel, at, rot=0): return f"tl.fromTo('{sel}',{{scale:1.8,opacity:0,rotation:{rot}}},{{scale:1,opacity:1,duration:.25,ease:'back.out(2)',rotation:{rot/2}}},{at});"
def pulse(sel, at, k=1.08): return f"tl.fromTo('{sel}',{{scale:1}},{{scale:{k},duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false}},{at});"
def lit(sel, at): return f"tl.to('{sel}',{{backgroundColor:'#c6ff3d',borderColor:'#c6ff3d',color:'#0b0b12',duration:.12}},{at});"
CHECK = '<path d="M4 12.5l5.5 5.5L20 6.5"/>'
DOWN = '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>'
SPARK = '<path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="currentColor"/>'
def ico(i, path, c, s=72): return f'<svg id="{i}" width="{s}" height="{s}" viewBox="0 0 24 24" style="flex:none;color:{c}" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
PILL = 'font-family:Archivo Black;border:5px solid var(--lime);border-radius:999px;line-height:1.1;white-space:nowrap;'

def mini(k, w=128, h=80):
    """a tiny made-up slide: title bar + text lines, some with a chart dot"""
    bar = f'<div style="width:{int(w*.55)}px;height:{max(8,h//9)}px;border-radius:4px;background:var(--lime);margin-bottom:{h//10}px"></div>'
    ln = ''.join(f'<div style="width:{int(w*f)}px;height:{max(5,h//16)}px;border-radius:3px;background:#4a4a66;margin-top:{h//14}px"></div>' for f in ([.7, .5] if k % 3 else [.4, .3]))
    dot = f'<div style="position:absolute;right:{w//10}px;bottom:{h//7}px;width:{h//3}px;height:{h//3}px;border-radius:50%;border:{max(3,h//20)}px solid var(--lime)"></div>' if k % 3 == 0 else ''
    return f'<div class="mn" style="position:relative;width:{w}px;height:{h}px;border-radius:10px;background:var(--card);border:3px solid var(--line);padding:{h//8}px {w//12}px;flex:none">{bar}{ln}{dot}</div>'

# 0 / 8 hook: "10 SLIDES / 1 PEDIDO" + a grid of ten mini slides; the last scene returns to frame 0 (loop)
def hook(n, extra=''):
    th = ''.join(f'<div class="th{n}">{mini(k)}</div>' for k in range(10))
    return (f'<div class="stage"><div style="display:flex;align-items:center;gap:30px;margin-bottom:36px">'
            f'<div class="big lime" id="dz{n}" style="font-size:200px;line-height:.85">10</div>'
            f'<div><div class="mid" id="sl{n}x" style="font-size:84px;white-space:nowrap">SLIDES</div>'
            f'<div class="mid" id="pd{n}" style="font-size:50px;white-space:nowrap;margin-top:12px">1 <span class="lime">PEDIDO</span> SÓ</div></div></div>'
            f'<div style="display:grid;grid-template-columns:repeat(5,128px);gap:16px">{th}</div>'
            f'<div class="tag" id="vz{n}" style="position:absolute;left:70px;bottom:-30px;opacity:0;font-size:44px;white-space:nowrap">SEM DESENHAR NADA</div>{extra}</div>')
def hookjs(n):
    return (pulse(f'#dz{n}', t(n, 'dez'), 1.12) + f"tl.fromTo('#sc{n} .th{n}',{{y:0}},{{y:-18,duration:.12,yoyo:true,repeat:1,stagger:.04,ease:'power2.out',immediateRender:false}},{t(n, 'slides')});"
            + pulse(f'#pd{n}', t(n, 'pedido'), 1.1) + stamp(f'#vz{n}', t(n, 'desenhar', -.05), -5))
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 Gamma: the free plan makes up to ten slides per request
S.append({'html': f'<div class="stage"><div id="gm1" style="{PILL}font-size:90px;padding:12px 50px">Gamma</div>'
          '<div class="tag" id="gr1" style="font-size:60px;margin:34px 0;opacity:0;white-space:nowrap">PLANO GRÁTIS</div>'
          '<div class="card" id="cd1" style="width:700px;display:flex;align-items:center;justify-content:center;gap:30px">'
          '<div style="font-family:Archivo Black;font-size:120px;line-height:1"><span style="font-size:52px">ATÉ </span><span class="lime" id="n1">10</span></div>'
          '<div class="mono" style="font-size:38px;line-height:1.3">slides<br>por pedido</div></div></div>',
          'js': f"tl.from('#gm1',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(1)+.04:.3f});" + stamp('#gr1', t(1, 'grátis', -.05), -4)
                + f"tl.from('#cd1',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(1,'cria',-.08)});" + pulse('#n1', t(1, 'dez'), 1.2)})

# 2 create with AI -> Generate -> describe the subject
opts = ''.join(f'<div class="op2" id="op2_{k}" style="font-family:Archivo Black;font-size:38px;padding:12px 24px;border-radius:999px;border:4px solid var(--line);white-space:nowrap">{x}</div>' for k, x in enumerate(['GERAR', 'COLAR', 'IMPORTAR']))
S.append({'html': '<div class="stage"><div id="bt2" style="font-family:Archivo Black;font-size:58px;padding:18px 44px;border-radius:999px;background:var(--lime);color:var(--ink);white-space:nowrap;margin-bottom:34px">+ CRIAR COM IA</div>'
          f'<div class="card" id="cd2" style="width:740px"><div style="display:flex;gap:16px;justify-content:center;margin-bottom:26px">{opts}</div>'
          '<div style="border:3px solid var(--line);border-radius:18px;padding:18px 22px;background:#0f0f1a"><div class="mono" style="color:var(--mute);font-size:28px;margin-bottom:6px">assunto</div>'
          '<div class="mono" id="ty2" style="font-size:32px;overflow:hidden;white-space:nowrap;width:0">Vender mais no Instagram<span class="lime">|</span></div></div></div></div>',
          'js': f"tl.from('#bt2',{{scale:0,duration:.28,ease:'back.out(2)'}},{st(2)+.04:.3f});" + pulse('#bt2', t(2, 'criar'), 1.1)
                + f"tl.from('#cd2',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(2,'ia',-.05)});" + lit('#op2_0', t(2, 'escolhe', .1)) + pulse('#op2_0', t(2, 'escolhe', .1), 1.15)
                + f"tl.to('#ty2',{{width:520,duration:.45,ease:'steps(25)'}},{t(2,'gerar',-.1)});"})

# 3 the secret of the request: who it is for, the goal, how many slides
tips = [('PRA QUEM É', 'quem'), ('O OBJETIVO', 'objetivo'), ('QUANTOS SLIDES', 'quantos')]
ch = ''.join(f'<div class="card tp3" id="tp3_{k}" style="display:flex;align-items:center;gap:22px;width:680px;margin:10px 0;padding:18px 30px">{ico(f"tk3_{k}", CHECK, "#c6ff3d", 56)}'
             f'<span style="font-family:Archivo Black;font-size:44px;white-space:nowrap">{x}</span></div>' for k, (x, _) in enumerate(tips))
S.append({'html': f'<div class="stage"><div class="tag" id="tg3" style="font-size:52px;margin-bottom:26px;white-space:nowrap">O SEGREDO DO PEDIDO</div>{ch}</div>',
          'js': stamp('#tg3', st(3) + .06, -3) + ''.join(f"tl.from('#tp3_{k}',{{x:900,opacity:0,duration:.28,ease:'power3.out'}},{t(3, w, -.25)});" + pulse(f'#tk3_{k}', t(3, w, .1), 1.3) for k, (_, w) in enumerate(tips))})

# 4 review the outline: reorder, delete, add
RH = 72
rows = [('1', 'Abertura'), ('2', 'Preços'), ('3', 'O problema'), ('4', 'A solução')]
rw = ''.join(f'<div class="rw4" id="rw4_{k}" style="position:absolute;left:0;right:0;top:{k*RH}px;height:{RH-10}px;display:flex;align-items:center;gap:20px;font-family:Archivo Black;font-size:40px;white-space:nowrap">'
             f'<span class="mono" style="color:var(--mute);font-size:34px">{n}.</span><span>{x}</span>'
             + (f'<div id="xs4" style="position:absolute;left:44px;width:200px;top:28px;height:9px;border-radius:5px;background:var(--pink);transform-origin:0 50%"></div>' if k == 1 else '') + '</div>' for k, (n, x) in enumerate(rows))
rw += f'<div id="ad4" class="lime" style="position:absolute;left:0;right:0;top:{4*RH}px;height:{RH-10}px;display:flex;align-items:center;gap:20px;font-family:Archivo Black;font-size:40px;white-space:nowrap;opacity:0"><span style="font-size:44px">+</span><span>Próximos passos</span></div>'
S.append({'html': '<div class="stage"><div class="mid" style="font-size:62px;margin-bottom:30px;white-space:nowrap">REVISA O <span class="lime">ROTEIRO</span></div>'
          f'<div class="card" id="cd4" style="width:680px;padding:26px 40px"><div style="position:relative;height:{5*RH-10}px">{rw}</div></div></div>',
          'js': f"tl.from('#cd4',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(4,'revisa',-.1)});"
                f"tl.to('#rw4_1',{{y:{2*RH},duration:.35,ease:'power3.inOut'}},{t(4,'ordem',-.1)});tl.to('#rw4_2',{{y:-{RH},duration:.35,ease:'power3.inOut'}},{t(4,'ordem',-.1)});tl.to('#rw4_3',{{y:-{RH},duration:.35,ease:'power3.inOut'}},{t(4,'ordem',-.1)});"
                f"tl.fromTo('#xs4',{{scaleX:0}},{{scaleX:1,duration:.2,ease:'power3.out',immediateRender:true}},{t(4,'apaga',-.05)});tl.to('#rw4_1',{{opacity:.3,duration:.2}},{t(4,'apaga',.2)});"
                f"tl.fromTo('#ad4',{{x:300,opacity:0}},{{x:0,opacity:1,duration:.28,ease:'back.out(1.8)',immediateRender:false}},{t(4,'acrescenta',-.05)});"})

# 5 already have the text? paste with --- between parts, each part becomes a slide
tx = [('Abertura: quem somos', 0), ('---', 1), ('O problema do cliente', 0), ('---', 1), ('A solução e o preço', 0)]
tl5 = ''.join(f'<div class="{"lime dsh5" if d else ""}" style="white-space:nowrap;{"font-weight:800" if d else ""}">{x}</div>' for x, d in tx)
fr = ''.join(f'<div class="fr5" style="position:relative">{mini(k * 3 + 1, 170, 104)}<div class="lime" style="position:absolute;right:12px;top:8px;font-family:Archivo Black;font-size:34px">{k+1}</div></div>' for k in range(3))
S.append({'html': '<div class="stage"><div class="mid" id="q5" style="font-size:62px;margin-bottom:24px;white-space:nowrap">JÁ TEM O <span class="lime">TEXTO?</span></div>'
          f'<div class="card mono" id="cd5" style="width:680px;font-size:32px;line-height:1.42">{tl5}</div>'
          f'<div style="display:flex;gap:26px;margin-top:26px">{fr}</div></div>',
          'js': f"tl.from('#cd5',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(5,'cola',-.1)});"
                f"tl.fromTo('#sc5 .dsh5',{{scale:1}},{{scale:1.35,duration:.14,yoyo:true,repeat:1,stagger:.1,ease:'power2.out',immediateRender:false,transformOrigin:'0 50%'}},{t(5,'traços',-.05)});"
                f"tl.from('#sc5 .fr5',{{y:300,opacity:0,duration:.3,stagger:.15,ease:'back.out(1.8)'}},{t(5,'vira',-.15)});"})

# 6 change the look with the Theme button, refine any slide with the sparkle icon
pal = [('#f5f5f7', '#0b0b12', '#0b0b12'), ('#161624', '#c6ff3d', '#4a4a66'), ('#2a2a40', '#f5f5f7', '#6a6a88'), ('#0b0b12', '#c6ff3d', '#2a2a40')]
tiles = ''.join(f'<div class="tl6" id="tl6_{k}" style="width:330px;height:150px;border-radius:20px;background:{bg};border:5px solid var(--line);padding:22px 26px">'
                f'<div style="width:170px;height:20px;border-radius:6px;background:{a}"></div><div style="width:240px;height:11px;border-radius:5px;background:{l};margin-top:20px"></div>'
                f'<div style="width:180px;height:11px;border-radius:5px;background:{l};margin-top:12px"></div></div>' for k, (bg, a, l) in enumerate(pal))
S.append({'html': f'<div class="stage"><div id="tm6" style="{PILL}font-size:64px;padding:10px 46px;margin-bottom:30px">Tema</div>'
          f'<div style="display:grid;grid-template-columns:330px 330px;gap:22px">{tiles}</div>'
          f'<div id="sp6" style="position:absolute;left:20px;bottom:-10px;display:flex;align-items:center;gap:14px;opacity:0">{ico("spi6", SPARK, "#c6ff3d", 96)}'
          '<div class="tag" style="font-size:40px;white-space:nowrap">AJUSTA COM IA</div></div></div>',
          'js': f"tl.from('#tm6',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(6)+.04:.3f});tl.from('#sc6 .tl6',{{scale:0,duration:.28,stagger:.1,ease:'back.out(2)'}},{t(6,'visual',-.15)});"
                + pulse('#tm6', t(6, 'tema'), 1.12) + f"tl.to('#tl6_1',{{borderColor:'#c6ff3d',duration:.1}},{t(6,'tema')});" + pulse('#tl6_1', t(6, 'tema', .05), 1.08)
                + stamp('#sp6', t(6, 'ícone', -.05), -3)})

# 7 export to PowerPoint, PDF or Google Slides, even on the free plan
ex = [('POWERPOINT', '.pptx', 'powerpoint'), ('PDF', '.pdf', 'pdf'), ('GOOGLE SLIDES', 'drive', 'google')]
xc = ''.join(f'<div class="card ex7" id="ex7_{k}" style="display:flex;align-items:center;gap:22px;width:680px;margin:10px 0;padding:18px 30px">{ico(f"dw7_{k}", DOWN, "#c6ff3d", 56)}'
             f'<span style="font-family:Archivo Black;font-size:44px;white-space:nowrap">{x}</span><span class="mono" style="margin-left:auto;color:var(--mute);font-size:30px">{m}</span></div>' for k, (x, m, _) in enumerate(ex))
S.append({'html': f'<div class="stage"><div class="mid" style="font-size:64px;margin-bottom:24px;white-space:nowrap"><span class="lime">EXPORTA</span> EM</div>{xc}'
          '<div class="tag" id="gr7" style="margin-top:26px;font-size:46px;opacity:0;white-space:nowrap">ATÉ NO GRÁTIS</div></div>',
          'js': ''.join(f"tl.from('#ex7_{k}',{{x:900,opacity:0,duration:.28,ease:'power3.out'}},{t(7, w, -.2)});" + pulse(f'#dw7_{k}', t(7, w, .1), 1.3) for k, (_, _m, w) in enumerate(ex))
                + stamp('#gr7', t(7, 'grátis', -.08), -4)})

# 8 loop: "salva esse vídeo", same hook, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8, '<div class="tag" id="sv8" style="position:absolute;left:40px;bottom:-30px;font-size:44px;white-space:nowrap;opacity:0;background:var(--white)">SALVA ESSE VÍDEO</div>'),
          'js': hookjs(8) + stamp('#sv8', t(8, 'salva'), -5) + f"tl.to('#sv8',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'dez',-.1)});"
                f"tl.to('#vz8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

"""Scenes for 'Usar IA para responder clientes no WhatsApp'. App names appear as plain text only; chats, menus and products shown are made up."""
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
def up(sel, at): return f"tl.from('{sel}',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{at});"
CHECK = '<path d="M4 12.5l5.5 5.5L20 6.5"/>'
SPARK = '<path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" fill="currentColor"/>'
PHONE = '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10.5 18.5h3"/>'
MOON = '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'
def ico(i, path, c, s=72): return f'<svg id="{i}" width="{s}" height="{s}" viewBox="0 0 24 24" style="flex:none;color:{c}" fill="none" stroke="{c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
PILL = 'font-family:Archivo Black;border:5px solid var(--lime);border-radius:999px;line-height:1.1;white-space:nowrap;'
def bin_(i, txt, fs=32, extra=''):
    """customer bubble (left, dark)"""
    return f'<div id="{i}" style="align-self:flex-start;max-width:520px;background:#2a2a40;border-radius:26px 26px 26px 6px;padding:16px 24px;font-size:{fs}px;font-weight:700;line-height:1.25;{extra}">{txt}</div>'
def bout(i, txt, fs=32, extra=''):
    """business reply bubble (right, lime)"""
    return f'<div id="{i}" style="align-self:flex-end;max-width:540px;background:var(--lime);color:var(--ink);border-radius:26px 26px 6px 26px;padding:16px 24px;font-size:{fs}px;font-weight:800;line-height:1.25;{extra}">{txt}</div>'
def chat(i, inner, w=660, extra=''): return f'<div class="card" id="{i}" style="width:{w}px;display:flex;flex-direction:column;gap:16px;padding:24px 26px;{extra}">{inner}</div>'

# 0 / 8 hook: "RESPONDE SOZINHO" + a 3 a.m. chat already answered; the last scene returns to frame 0 (loop)
def hook(n, extra=''):
    return (f'<div class="stage"><div class="big" style="font-size:98px"><span class="lime" id="rs{n}">RESPONDE</span><br><span id="sz{n}">SOZINHO</span></div>'
            + chat(f'ch{n}', '<div class="mono" style="font-size:28px;color:var(--mute);text-align:center">hoje · 03:12</div>'
                   + bin_(f'q{n}', 'Vocês entregam amanhã?') + bout(f'a{n}', 'Entregamos sim! Já te mando o catálogo.'), 640, 'margin-top:26px')
            + f'<div style="position:relative;margin-top:24px;height:74px;width:600px"><div class="tag" id="md{n}" style="position:absolute;left:0;top:0;opacity:{0 if n else 1};font-size:44px;white-space:nowrap">ATÉ DE MADRUGADA</div>{extra}</div></div>')
def hookjs(n):
    return (pulse(f'#rs{n}', t(n, 'responder'), 1.08) + pulse(f'#a{n}', t(n, 'sozinho'), 1.08) + pulse(f'#sz{n}', t(n, 'sozinho'), 1.1)
            + (stamp(f'#md{n}', t(n, 'sozinho', -.05), 0) if n else pulse(f'#md{n}', t(n, 'madrugada'), 1.1)))
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 WhatsApp Business: free, uses your own number
S.append({'html': f'<div class="stage"><div id="wb1" style="{PILL}font-size:56px;padding:12px 40px">WhatsApp Business</div>'
          '<div class="tag" id="gr1" style="font-size:64px;margin:34px 0;opacity:0;white-space:nowrap">GRÁTIS</div>'
          f'<div class="card" id="cd1" style="width:640px;display:flex;align-items:center;gap:28px">{ico("ph1", PHONE, "#c6ff3d", 110)}'
          '<div><div style="font-family:Archivo Black;font-size:46px;line-height:1.05;white-space:nowrap">O SEU <span class="lime">NÚMERO</span></div>'
          '<div class="mono" style="font-size:30px;color:var(--mute);margin-top:8px">o mesmo de sempre</div></div></div></div>',
          'js': f"tl.from('#wb1',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(1)+.04:.3f});" + pulse('#wb1', t(1, 'business'), 1.08)
                + stamp('#gr1', t(1, 'grátis', -.05), -4) + up('#cd1', t(1, 'business', -.1)) + pulse('#ph1', t(1, 'número'), 1.2)})

# 2 ask the AI for the 10 questions your clients ask most, with short answers
qs = [('Qual o preço?', 'dez'), ('Vocês entregam?', 'perguntas'), ('Que horas abre?', 'clientes')]
qc = ''.join(f'<div class="card q2" id="q2_{k}" style="display:flex;align-items:center;gap:20px;width:640px;margin:8px 0;padding:14px 28px">'
             f'<span class="lime" style="font-family:Archivo Black;font-size:44px">?</span><span style="font-family:Archivo Black;font-size:40px;white-space:nowrap">{x}</span>'
             f'{ico(f"tk2_{k}", CHECK, "#c6ff3d", 48).replace("flex:none", "flex:none;margin-left:auto")}</div>' for k, (x, _) in enumerate(qs))
S.append({'html': '<div class="stage"><div class="card" id="cd2" style="width:700px;margin-bottom:22px">'
          '<div class="mono" style="color:var(--mute);font-size:28px;margin-bottom:8px">você → IA</div>'
          '<div class="mono" style="font-size:32px;line-height:1.38">Liste as <span class="lime">10 perguntas</span> que meus clientes mais fazem, com <span class="lime">respostas curtas</span>.</div></div>'
          f'{qc}</div>',
          'js': up('#cd2', st(2) + .04) + pulse('#cd2', t(2, 'ia'), 1.04)
                + ''.join(f"tl.from('#q2_{k}',{{x:900,opacity:0,duration:.28,ease:'power3.out'}},{t(2, w, -.2)});" + pulse(f'#tk2_{k}', t(2, w, .1), 1.3) for k, (_, w) in enumerate(qs))})

# 3 save each answer in Tools > Quick replies with a shortcut like /preco
rows = [('/preco', 'Nossos preços...'), ('/horario', 'Abrimos de seg...'), ('/entrega', 'Entregamos em...')]
rw = ''.join(f'<div class="rw3" id="rw3_{k}" style="display:flex;align-items:center;gap:24px;padding:10px 0;{"border-top:3px solid var(--line);" if k else ""}">'
             f'<span class="mono lime" id="sc3_{k}" style="font-size:36px;font-weight:800;min-width:210px">{a}</span><span class="mono" style="font-size:30px;color:var(--mute);white-space:nowrap">{b}</span></div>' for k, (a, b) in enumerate(rows))
S.append({'html': f'<div class="stage"><div id="fe3" style="{PILL}font-size:46px;padding:10px 36px">FERRAMENTAS</div>'
          '<div class="lime" style="font-family:Archivo Black;font-size:54px;line-height:1;margin:8px 0">↓</div>'
          f'<div id="rr3" style="{PILL}font-size:46px;padding:10px 36px;margin-bottom:26px">RESPOSTAS RÁPIDAS</div>'
          f'<div class="card" id="cd3" style="width:660px;padding:16px 34px">{rw}</div></div>',
          'js': f"tl.from('#fe3',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{t(3,'ferramentas',-.15)});" + pulse('#fe3', t(3, 'ferramentas', .05), 1.08)
                + f"tl.from('#rr3',{{scale:0,duration:.28,ease:'back.out(2)'}},{t(3,'respostas',-.1)});" + lit('#rr3', t(3, 'rápidas'))
                + f"tl.from('#sc3 .rw3',{{x:900,opacity:0,duration:.28,stagger:.12,ease:'power3.out'}},{t(3,'atalho',-.2)});" + pulse('#sc3_0', t(3, 'preço'), 1.2)})

# 4 in the chat, type "/" and the ready answer shows up
pop = ''.join(f'<div class="op4" id="op4_{k}" style="padding:10px 18px;border-radius:14px;font-size:30px;font-weight:800;white-space:nowrap"><span class="mono" style="font-size:30px;font-weight:800">{a}</span></div>' for k, (a, _) in enumerate(rows))
S.append({'html': '<div class="stage"><div class="mid" style="font-size:62px;margin-bottom:26px;white-space:nowrap">DIGITA <span class="lime">/</span> E PRONTO</div>'
          '<div class="card" id="cd4" style="width:660px;height:420px;position:relative;padding:24px 26px">'
          '<div style="display:flex;flex-direction:column;gap:14px">' + bin_('q4', 'Qual o preço do kit?')
          + bout('a4', 'Está tudo no catálogo!', 30, 'opacity:0') + '</div>'
          f'<div id="pp4" style="position:absolute;left:26px;bottom:100px;background:#0f0f1a;border:3px solid var(--line);border-radius:18px;padding:8px;opacity:0">{pop}</div>'
          '<div style="position:absolute;left:26px;right:26px;bottom:22px;height:68px;border-radius:999px;border:3px solid var(--line);background:#0f0f1a;display:flex;align-items:center;padding:0 28px">'
          '<span class="mono lime" id="sl4" style="font-size:40px;font-weight:800;opacity:0">/</span><span class="mono lime" style="font-size:40px">|</span></div></div></div>',
          'js': up('#cd4', st(4) + .04)
                + f"tl.to('#sl4',{{opacity:1,duration:.05}},{t(4,'digita',-.05)});tl.fromTo('#pp4',{{opacity:0,y:30}},{{opacity:1,y:0,duration:.22,ease:'back.out(1.8)',immediateRender:false}},{t(4,'barra',.1)});"
                + lit('#op4_0', t(4, 'resposta', -.1)) + f"tl.to('#op4_0 span',{{color:'#0b0b12',duration:.1}},{t(4,'resposta',-.1)});" + f"tl.to('#pp4',{{opacity:0,duration:.12}},{t(4,'pronta',-.15)});tl.to('#sl4',{{opacity:0,duration:.05}},{t(4,'pronta',-.15)});"
                + f"tl.fromTo('#a4',{{opacity:0,y:120}},{{opacity:1,y:0,duration:.3,ease:'back.out(1.6)',immediateRender:false}},{t(4,'pronta',-.1)});" + pulse('#a4', t(4, 'aparece'), 1.06)})

# 5 greeting message: paste the hello the AI wrote, for first-time contacts
S.append({'html': '<div class="stage"><div class="mid" style="font-size:60px;line-height:1.05;margin-bottom:28px">MENSAGEM DE<br><span class="lime" id="sd5">SAUDAÇÃO</span></div>'
          + chat('cd5', bin_('q5', 'Oi, boa tarde!') + bout('a5', 'Oi! Que bom que chamou. Já te ajudo!', 30), 660)
          + f'<div id="ia5" style="position:absolute;right:20px;top:120px;display:flex;align-items:center;gap:10px;opacity:0">{ico("sp5", SPARK, "#c6ff3d", 64)}</div>'
          '<div class="tag" id="pc5" style="position:absolute;left:50px;bottom:-30px;opacity:0;font-size:42px;white-space:nowrap">1º CONTATO</div></div>',
          'js': pulse('#sd5', t(5, 'saudação'), 1.1) + up('#cd5', t(5, 'cola', -.1)) + f"tl.from('#a5',{{scale:0,transformOrigin:'100% 100%',duration:.28,ease:'back.out(1.8)'}},{t(5,'oi',-.05)});"
                + stamp('#ia5', t(5, 'ia', -.05), 0) + stamp('#pc5', t(5, 'primeira', -.05), -4)})

# 6 away message: pick "outside business hours"; nobody is left hanging at night
op = ['Sempre enviar', 'Agendamento personalizado', 'Fora do horário de atendimento']
oc = ''.join(f'<div style="display:flex;align-items:center;gap:22px;padding:12px 0"><div class="rd6" id="rd6_{k}" style="width:40px;height:40px;border-radius:50%;border:5px solid var(--line);flex:none"></div>'
             f'<span class="mono" id="ot6_{k}" style="font-size:30px;white-space:nowrap">{x}</span></div>' for k, x in enumerate(op))
S.append({'html': '<div class="stage"><div class="mid" style="font-size:60px;line-height:1.05;margin-bottom:28px">MENSAGEM DE<br><span class="lime">AUSÊNCIA</span></div>'
          f'<div class="card" id="cd6" style="width:680px;padding:20px 32px">{oc}</div>'
          f'<div id="nt6" style="display:flex;align-items:center;gap:18px;margin-top:26px;opacity:0">{ico("mn6", MOON, "#c6ff3d", 70)}'
          '<div class="tag" style="font-size:42px;white-space:nowrap">NINGUÉM NO VÁCUO</div></div></div>',
          'js': up('#cd6', st(6) + .1) + lit('#rd6_2', t(6, 'fora', -.05)) + f"tl.to('#ot6_2',{{color:'#c6ff3d',duration:.1}},{t(6,'fora',-.05)});" + pulse('#rd6_2', t(6, 'horário'), 1.3)
                + stamp('#nt6', t(6, 'ninguém', -.05), -3)})

# 7 if the AI agent shows up in Tools, it answers from the catalogue and you take over when you want
items = ['Bolo de pote', 'Brigadeiro', 'Torta doce', 'Kit festa']
tiles = ''.join(f'<div class="tl7" id="tl7_{k}" style="width:300px;height:92px;border-radius:20px;background:var(--card);border:4px solid var(--line);display:flex;align-items:center;gap:16px;padding:0 20px">'
                f'<div style="width:48px;height:48px;border-radius:12px;background:{["#c6ff3d", "#4a4a66", "#6a6a88", "#2a2a40"][k]};flex:none"></div>'
                f'<span style="font-family:Archivo Black;font-size:30px;white-space:nowrap">{x}</span></div>' for k, x in enumerate(items))
S.append({'html': f'<div class="stage"><div style="display:flex;align-items:center;gap:20px;margin-bottom:10px">{ico("sp7", SPARK, "#c6ff3d", 84)}'
          '<div class="mid" style="font-size:66px;white-space:nowrap">AGENTE DE <span class="lime">IA</span></div></div>'
          '<div class="mono" id="se7" style="font-size:28px;color:var(--mute);margin-bottom:24px">se aparecer em Ferramentas</div>'
          f'<div style="display:grid;grid-template-columns:300px 300px;gap:18px">{tiles}</div>'
          '<div style="width:640px;display:flex;flex-direction:column;margin-top:22px">' + bout('a7', 'O kit festa serve 20 pessoas. Quer reservar?', 30) + '</div>'
          '<div class="tag" id="vc7" style="position:absolute;left:30px;bottom:-84px;opacity:0;font-size:44px;white-space:nowrap;background:var(--white)">VOCÊ ASSUME</div></div>',
          'js': f"tl.from('#sp7',{{scale:0,rotation:-90,duration:.3,ease:'back.out(2)'}},{st(7)+.04:.3f});" + pulse('#sp7', t(7, 'agente'), 1.2)
                + f"tl.from('#sc7 .tl7',{{scale:0,duration:.26,stagger:.08,ease:'back.out(2)'}},{t(7,'ferramentas',-.1)});"
                + f"tl.to('#tl7_3',{{borderColor:'#c6ff3d',duration:.1}},{t(7,'catálogo',-.05)});" + pulse('#tl7_3', t(7, 'catálogo'), 1.08)
                + f"tl.from('#a7',{{scale:0,transformOrigin:'100% 100%',duration:.28,ease:'back.out(1.8)'}},{t(7,'responde',-.05)});"
                + stamp('#vc7', t(7, 'assume', -.05), -4)})

# 8 loop: "salva esse vídeo", same hook, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8, '<div class="tag" id="sv8" style="position:absolute;left:0;top:0;font-size:44px;white-space:nowrap;opacity:0;background:var(--white)">SALVA ESSE VÍDEO</div>'),
          'js': hookjs(8) + stamp('#sv8', t(8, 'salva'), -5) + f"tl.to('#sv8',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'whatsapp',-.1)});"
                ""})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

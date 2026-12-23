"""Scenes for 'Traduzir e dublar um vídeo com IA'. App names appear as plain text only; the face, texts and screens shown are made up."""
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
def lit(sel, at, d=.5): return (f"tl.to('{sel}',{{backgroundColor:'#c6ff3d',color:'#0b0b12',duration:.08}},{at});"
                                 f"tl.to('{sel}',{{backgroundColor:'rgba(198,255,61,0)',color:'#f5f5f7',duration:.1}},{round(at + d, 3)});")
CHECK = '<path d="M4 12.5l5.5 5.5L20 6.5"/>'
XMARK = '<path d="M6 6l12 12M18 6L6 18"/>'
PLAY = '<path d="M8 5v14l11-7z" fill="currentColor"/>'
def ico(i, path, c, s=72): return f'<svg id="{i}" width="{s}" height="{s}" viewBox="0 0 24 24" style="flex:none;color:{c}" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
PILL = 'font-family:Archivo Black;border:5px solid var(--lime);border-radius:999px;line-height:1.1;white-space:nowrap;'
HB = [.35, .7, .5, .9, .4, .8, .6, 1, .45, .75, .55, .95, .4, .7, .5, .85, .35, .65, .9, .5, .75, .4]

def swap(a, b, at):
    """text a slides out up, text b slides in from below"""
    return (f"tl.to('{a}',{{y:-50,opacity:0,duration:.18,ease:'power2.in'}},{at});"
            f"tl.fromTo('{b}',{{y:50,opacity:0}},{{y:0,opacity:1,duration:.22,ease:'back.out(2)',immediateRender:false}},{round(at + .12, 3)});")
def unswap(a, b, at):
    return f"tl.to('{b}',{{opacity:0,duration:.2}},{at});tl.to('{a}',{{y:0,opacity:1,duration:.25,ease:'power2.out'}},{at});"

# 0 / 8 hook: "SEU VÍDEO FALA INGLÊS": a speech card goes PT "OLÁ, GENTE!" -> EN "HELLO, GUYS!"; the last scene returns to frame 0 (loop)
def hook(n, extra=''):
    bars = ''.join(f'<div class="wv{n}" style="width:18px;height:70px;border-radius:9px;background:var(--lime)"></div>' for h in HB)
    card = (f'<div class="card" id="vc{n}" style="width:740px;padding:28px 34px">'
            '<div style="display:flex;align-items:center;gap:26px">'
            f'<div style="{PILL}position:relative;width:118px;height:76px;font-size:44px"><span id="pt{n}" style="position:absolute;left:0;right:0;top:9px;text-align:center">PT</span>'
            f'<span id="en{n}" class="lime" style="position:absolute;left:0;right:0;top:9px;text-align:center;opacity:0">EN</span></div>'
            '<div style="position:relative;height:70px;flex:1;font-family:Archivo Black;font-size:56px;white-space:nowrap">'
            f'<span id="ol{n}" style="position:absolute;left:0;top:2px">OLÁ, GENTE!</span><span id="hi{n}" class="lime" style="position:absolute;left:0;top:2px;opacity:0">HELLO, GUYS!</span></div></div>'
            f'<div style="display:flex;justify-content:space-between;align-items:center;height:80px;margin-top:22px">{bars}</div></div>')
    return (f'<div class="stage"><div class="mid" id="sv{n}x" style="font-size:72px;white-space:nowrap">SEU VÍDEO FALA</div>'
            f'<div class="big lime" id="ig{n}" style="font-size:150px;margin:10px 0 34px;white-space:nowrap">INGLÊS</div>{card}'
            f'<div class="tag" id="vz{n}" style="position:absolute;left:60px;bottom:-34px;opacity:0;font-size:44px;white-space:nowrap">COM A SUA VOZ</div>{extra}</div>')
def hookjs(n):
    a, b = t(n, 'falar'), t(n, 'palavra')
    j = f"tl.set('#sc{n} .wv{n}',{{scaleY:(k)=>{HB}[k]*.6}},0);" + pulse(f'#ig{n}', t(n, 'inglês'), 1.1) + swap(f'#pt{n}', f'#en{n}', t(n, 'inglês', -.05)) + swap(f'#ol{n}', f'#hi{n}', t(n, 'inglês'))
    j += f"tl.fromTo('#sc{n} .wv{n}',{{scaleY:(k)=>{HB}[k]*.6}},{{scaleY:(k)=>Math.min(1,{HB}[(k+7)%22]+.25),duration:.16,ease:'sine.inOut',stagger:{{each:.02,from:'center',yoyo:true,repeat:{int((b - a - .5) / .16) // 2 * 2 + 1}}},immediateRender:false}},{a});"
    return j + stamp(f'#vz{n}', t(n, 'voz', -.05), -5)
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 Instagram does it for free: "Traduzir vozes com a Meta AI"
S.append({'html': f'<div class="stage"><div id="in1" style="{PILL}font-size:84px;padding:12px 46px">Instagram</div>'
          '<div class="tag" id="gr1" style="font-size:64px;margin:34px 0;opacity:0;white-space:nowrap">DE GRAÇA</div>'
          '<div class="card" id="fn1" style="width:740px;display:flex;align-items:center;gap:26px">'
          '<svg width="86" height="86" viewBox="0 0 24 24" style="flex:none" fill="#c6ff3d"><path d="M12 1.5l2.6 7.9 7.9 2.6-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z"/></svg>'
          '<div class="mono" style="font-size:40px;line-height:1.3">Traduzir vozes<br>com a <span class="lime">Meta AI</span></div></div></div>',
          'js': f"tl.from('#in1',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(1)+.04:.3f});" + stamp('#gr1', t(1, 'graça', -.05), -4)
                + f"tl.from('#fn1',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(1,'chama',-.05)});" + pulse('#fn1', t(1, 'meta'), 1.05)})

# 2 before publishing the Reel: switch it on, pick the language
langs = ''.join(f'<div class="lg2" id="lg2_{k}" style="font-family:Archivo Black;font-size:40px;padding:12px 26px;border-radius:999px;border:4px solid var(--line);white-space:nowrap">{x}</div>' for k, x in enumerate(['INGLÊS', 'ESPANHOL']))
S.append({'html': '<div class="stage"><div class="mid" style="font-size:62px;margin-bottom:34px;white-space:nowrap">ANTES DE <span class="lime">PUBLICAR</span></div>'
          '<div class="card" id="cd2" style="width:740px"><div style="display:flex;justify-content:space-between;align-items:center">'
          '<div class="mono" style="font-size:38px;line-height:1.3">Traduzir vozes<br>com a Meta AI</div>'
          '<div id="sw2" style="position:relative;width:150px;height:84px;border-radius:42px;background:#2a2a40;flex:none"><div id="kn2" style="position:absolute;left:8px;top:8px;width:68px;height:68px;border-radius:50%;background:#f5f5f7"></div></div></div>'
          '<div style="height:3px;background:var(--line);margin:24px 0"></div><div class="mono" style="color:var(--mute);font-size:32px;margin-bottom:14px">idioma</div>'
          f'<div style="display:flex;gap:16px">{langs}</div></div></div>',
          'js': f"tl.from('#cd2',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(2,'publicar',-.1)});"
                f"tl.to('#kn2',{{x:66,duration:.22,ease:'back.out(2)'}},{t(2,'liga',-.03)});tl.to('#sw2',{{backgroundColor:'#c6ff3d',duration:.15}},{t(2,'liga',-.03)});" + pulse('#sw2', t(2, 'chave'), 1.12)
                + f"tl.from('#sc2 .lg2',{{y:40,opacity:0,duration:.22,stagger:.08,ease:'back.out(2)'}},{t(2,'escolhe',-.1)});"
                f"tl.to('#lg2_0',{{backgroundColor:'#c6ff3d',borderColor:'#c6ff3d',color:'#0b0b12',duration:.12}},{t(2,'idioma',-.05)});" + pulse('#lg2_0', t(2, 'idioma'), 1.12)})

# 3 lip sync: a drawn face whose mouth moves with the new language
face = ('<svg width="300" height="300" viewBox="0 0 100 100" style="flex:none"><circle cx="50" cy="50" r="46" fill="#161624" stroke="#c6ff3d" stroke-width="4"/>'
        '<circle cx="35" cy="40" r="6" fill="#f5f5f7"/><circle cx="65" cy="40" r="6" fill="#f5f5f7"/>'
        '<ellipse id="mo3" cx="50" cy="68" rx="15" ry="9" fill="#ff2e88" style="transform-origin:50px 68px;transform:scaleY(.25)"/></svg>')
S.append({'html': '<div class="stage"><div class="tag" id="tg3" style="font-size:52px;margin-bottom:34px;white-space:nowrap">SINCRONIA LABIAL</div>'
          f'<div style="display:flex;align-items:center;gap:50px">{face}<div style="display:flex;flex-direction:column;gap:22px">'
          f'<div id="p3a" style="{PILL}border-color:var(--line);font-size:58px;padding:8px 34px;color:var(--mute)">PT</div>'
          '<div class="lime" style="font-family:Archivo Black;font-size:58px;text-align:center">↓</div>'
          f'<div id="p3b" style="{PILL}font-size:58px;padding:8px 34px" class="lime">EN</div></div></div></div>',
          'js': f"tl.from('#sc3 svg',{{scale:0,rotation:-20,duration:.3,ease:'back.out(2)'}},{st(3)+.04:.3f});" + stamp('#tg3', t(3, 'sincronia', -.08), -3)
                + f"tl.from('#p3b',{{x:200,opacity:0,duration:.25,ease:'power3.out'}},{t(3,'boca',-.1)});"
                + f"tl.fromTo('#mo3',{{scaleY:.25}},{{scaleY:1,duration:.13,yoyo:true,repeat:{int((t(3,'língua', .4) - t(3,'acompanha')) / .13) // 2 * 2 + 1},ease:'sine.inOut',immediateRender:false}},{t(3,'acompanha')});"
                + pulse('#p3b', t(3, 'língua'), 1.12)})

# 4 you review first: approve or discard, the original stays untouched
def btn(i, label, path, bg, fg): return (f'<div id="{i}" style="display:flex;align-items:center;gap:12px;padding:14px 22px;border-radius:22px;background:{bg};color:{fg};font-family:Archivo Black;font-size:34px;white-space:nowrap">'
                                         f'{ico(i + "i", path, fg, 40)}{label}</div>')
S.append({'html': '<div class="stage"><div class="mid" style="font-size:56px;margin-bottom:30px;white-space:nowrap">VOCÊ <span class="lime">REVISA</span> ANTES</div>'
          '<div class="card" id="cd4" style="width:740px"><div class="mono" style="font-size:36px;margin-bottom:24px"><span class="lime">●</span> tradução pronta</div>'
          f'<div style="display:flex;gap:18px;justify-content:center">{btn("ap4", "APROVAR", CHECK, "#c6ff3d", "#0b0b12")}{btn("ds4", "DESCARTAR", XMARK, "#ff2e88", "#f5f5f7")}</div></div>'
          '<div class="tag" id="or4" style="margin-top:36px;font-size:46px;opacity:0;background:var(--white);white-space:nowrap">ORIGINAL INTACTO</div></div>',
          'js': f"tl.from('#cd4',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(4,'revisa',-.1)});" + pulse('#ap4', t(4, 'aprova'), 1.15) + pulse('#ds4', t(4, 'descarta'), 1.15)
                + stamp('#or4', t(4, 'original', -.08), -4)})

# 5 to make it good: face the camera, clear voice, low music
tips = [('DE FRENTE PRA CÂMERA', 'frente'), ('VOZ CLARA', 'clara'), ('MÚSICA BAIXINHA', 'baixinha')]
ch = ''.join(f'<div class="card tp5" id="tp5_{k}" style="display:flex;align-items:center;gap:22px;width:700px;margin:10px 0;padding:18px 30px">{ico(f"tk5_{k}", CHECK, "#c6ff3d", 56)}'
             f'<span style="font-family:Archivo Black;font-size:40px;white-space:nowrap">{x}</span></div>' for k, (x, _) in enumerate(tips))
S.append({'html': f'<div class="stage"><div class="tag" id="tg5" style="font-size:52px;margin-bottom:26px;white-space:nowrap">PRA SAIR BOM</div>{ch}</div>',
          'js': stamp('#tg5', st(5) + .06, -3) + ''.join(f"tl.from('#tp5_{k}',{{x:900,opacity:0,duration:.28,ease:'power3.out'}},{t(5, w, -.25)});" + pulse(f'#tk5_{k}', t(5, w, .1), 1.3) for k, (_, w) in enumerate(tips))})

# 6 YouTube auto dubbing: Portuguese -> English and Spanish
def lp(i, x, lime=False): return f'<div id="{i}" class="{"lime" if lime else ""}" style="{PILL}{"" if lime else "border-color:var(--line);"}font-size:38px;padding:8px 22px">{x}</div>'
S.append({'html': f'<div class="stage"><div id="yt6" style="{PILL}font-size:80px;padding:12px 46px">YouTube</div>'
          '<div class="mid" id="da6" style="font-size:50px;margin:30px 0;white-space:nowrap">DUBLAGEM <span class="lime">AUTOMÁTICA</span></div>'
          '<div class="card" style="width:740px;display:flex;align-items:center;justify-content:center;gap:24px">'
          f'{lp("pt6", "PORTUGUÊS")}<div class="lime" style="font-family:Archivo Black;font-size:60px">→</div>'
          f'<div style="display:flex;flex-direction:column;gap:14px">{lp("en6", "INGLÊS", True)}{lp("es6", "ESPANHOL", True)}</div></div></div>',
          'js': f"tl.from('#yt6',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(6)+.04:.3f});tl.from('#da6',{{scale:0,opacity:0,duration:.25,ease:'back.out(2)'}},{t(6,'dublagem',-.08)});"
                f"tl.from('#pt6',{{x:-200,opacity:0,duration:.25,ease:'power3.out'}},{t(6,'português',-.1)});tl.from('#en6',{{x:200,opacity:0,duration:.25,ease:'power3.out'}},{t(6,'inglês',-.1)});"
                f"tl.from('#es6',{{x:200,opacity:0,duration:.25,ease:'power3.out'}},{t(6,'espanhol',-.1)});"})

# 7 Studio > Idiomas: preview, publish or delete
def sb(i, path, label, c): return f'<div id="{i}" style="display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:16px;border:4px solid {c};font-family:Archivo Black;font-size:30px;white-space:nowrap">{ico(i + "i", path, c, 32)}{label}</div>'
S.append({'html': f'<div class="stage"><div id="st7" style="{PILL}font-size:70px;padding:12px 42px;margin-bottom:34px">Studio <span class="lime">›</span> Idiomas</div>'
          '<div class="card" id="cd7" style="width:740px"><div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:22px">'
          '<div style="font-family:Archivo Black;font-size:46px">INGLÊS</div><div class="mono" style="color:var(--mute);font-size:30px">dublado</div></div>'
          f'<div style="display:flex;gap:12px;justify-content:center">{sb("pv7", PLAY, "OUVIR", "#f5f5f7")}{sb("pb7", CHECK, "PUBLICAR", "#c6ff3d")}{sb("dl7", XMARK, "APAGAR", "#ff2e88")}</div></div></div>',
          'js': f"tl.from('#st7',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(7)+.04:.3f});tl.from('#cd7',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(7,'idiomas',-.1)});"
                + pulse('#pv7', t(7, 'ouve'), 1.15) + pulse('#pb7', t(7, 'publica'), 1.15) + pulse('#dl7', t(7, 'apaga'), 1.15)})

# 8 loop: "salva esse vídeo", same hook, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8, '<div class="tag" id="sl8" style="position:absolute;left:30px;bottom:-34px;font-size:44px;white-space:nowrap;opacity:0;background:var(--white)">SALVA ESSE VÍDEO</div>'),
          'js': hookjs(8) + stamp('#sl8', t(8, 'salva'), -5) + f"tl.to('#sl8',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'falar',-.05)});"
                f"tl.to('#vz8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});" + unswap('#pt8', '#en8', t(8, 'sem')) + unswap('#ol8', '#hi8', t(8, 'sem'))})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

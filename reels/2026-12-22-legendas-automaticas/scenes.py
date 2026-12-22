"""Scenes for 'Legendas automáticas em qualquer vídeo'. App names appear as plain text only; captions, names and timings shown are made up."""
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
def ico(i, path, c, s=72): return f'<svg id="{i}" width="{s}" height="{s}" viewBox="0 0 24 24" style="flex:none" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
PILL = 'font-family:Archivo Black;border:5px solid var(--lime);border-radius:999px;line-height:1.1;white-space:nowrap;'

# 0 / 8 hook: "LEGENDAS SOZINHAS" over a video frame whose mini-caption lights word by word; the last scene returns to this state (loop)
MINI = ['LEGENDA', 'NO', 'TEMPO']
def hook(n, extra=''):
    chips = ''.join(f'<span id="m{n}_{k}" style="display:inline-block;padding:6px 14px;border-radius:12px;font-weight:800;font-size:50px">{w}</span>' for k, w in enumerate(MINI))
    vid = (f'<div class="card" id="vf{n}" style="position:relative;width:740px;height:250px;padding:0;overflow:hidden;background:linear-gradient(160deg,#26263c,#101019)">'
           '<svg width="110" height="110" viewBox="0 0 24 24" style="position:absolute;left:315px;top:30px;opacity:.55"><path d="M8 5v14l11-7z" fill="#f5f5f7"/></svg>'
           f'<div style="position:absolute;left:0;right:0;top:150px;display:flex;justify-content:center;gap:6px">{chips}</div>'
           f'<div style="position:absolute;left:0;bottom:0;height:10px;width:100%;background:#2a2a40"><div id="ph{n}" style="height:100%;width:100%;background:var(--lime);transform-origin:0 50%"></div></div></div>')
    return (f'<div class="stage"><div class="mid" id="lg{n}" style="font-size:76px;white-space:nowrap">LEGENDAS</div>'
            f'<div class="big lime" id="sz{n}" style="font-size:116px;margin:8px 0 30px;white-space:nowrap">SOZINHAS</div>{vid}'
            f'<div class="tag" id="zd{n}" style="position:absolute;left:60px;bottom:-30px;opacity:0;font-size:40px;white-space:nowrap">0 PALAVRAS DIGITADAS</div>{extra}</div>')
def hookjs(n):
    j = f"tl.set('#ph{n}',{{scaleX:.08}},0);" + pulse(f'#lg{n}', t(n, 'legendas'), 1.08) + pulse(f'#sz{n}', t(n, 'sozinhas'), 1.1)
    j += ''.join(lit(f'#m{n}_{k}', t(n, w, -.02), .45) for k, w in enumerate(['legendas', 'aparecem' if n else 'apareceram', 'sozinhas']))
    j += f"tl.fromTo('#ph{n}',{{scaleX:.08}},{{scaleX:.95,duration:{round(t(n, 'palavra') - t(n, 'legendas'), 3)},ease:'none',immediateRender:false}},{t(n,'legendas')});"
    return j + stamp(f'#zd{n}', t(n, 'digitar', -.05), -5)
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 CapCut: the free auto-caption allowance drains, then "plano pago"
S.append({'html': f'<div class="stage"><div id="cc" style="{PILL}font-size:84px;padding:12px 46px;margin-bottom:40px">CapCut</div>'
          '<div class="card" id="lm" style="width:740px"><div style="display:flex;justify-content:space-between;align-items:baseline"><div style="font-family:Archivo Black;font-size:46px;white-space:nowrap">LEGENDA AUTOMÁTICA</div></div>'
          '<div class="mono" style="color:var(--mute);margin:10px 0 18px">limite grátis</div>'
          '<div style="height:56px;border-radius:28px;background:#24243a;overflow:hidden"><div id="fb" style="height:100%;width:100%;background:var(--lime);border-radius:28px;transform-origin:0 50%"></div></div></div>'
          '<div class="tag" id="pg" style="margin-top:40px;font-size:52px;background:var(--pink);color:var(--white);opacity:0;white-space:nowrap">DEPOIS: PLANO PAGO</div></div>',
          'js': f"tl.from('#cc',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(1)+.04:.3f});tl.from('#lm',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(1,'agora',-.1)});"
                f"tl.to('#fb',{{scaleX:.04,duration:{round(t(1,'depois') - t(1,'limita'), 3)},ease:'power2.in'}},{t(1,'limita')});tl.to('#fb',{{backgroundColor:'#ff2e88',duration:.2}},{t(1,'grátis')});"
                + pulse('#lm', t(1, 'grátis'), 1.04) + stamp('#pg', t(1, 'depois', -.05), -4)})

# 2 Edits: free video editor from Instagram itself
EDT = ('<svg id="ei" width="200" height="200" viewBox="0 0 100 100" style="flex:none"><rect x="4" y="4" width="92" height="92" rx="24" fill="#161624" stroke="#c6ff3d" stroke-width="6"/>'
       '<rect x="22" y="30" width="56" height="10" rx="5" fill="#f5f5f7"/><rect x="22" y="47" width="40" height="10" rx="5" fill="#c6ff3d"/><rect x="22" y="64" width="50" height="10" rx="5" fill="#f5f5f7"/></svg>')
S.append({'html': f'<div class="stage"><div class="tag" id="sg" style="font-size:52px;margin-bottom:46px;white-space:nowrap">A SAÍDA GRÁTIS</div>'
          f'<div style="display:flex;align-items:center;gap:40px">{EDT}<div style="font-family:Archivo Black;font-size:130px;line-height:1" id="ed">Edits</div></div>'
          '<div class="mono" id="ig" style="font-size:42px;margin-top:36px;text-align:center;white-space:nowrap">editor de vídeo do <span class="lime">Instagram</span></div></div>',
          'js': stamp('#sg', st(2) + .06, -3) + f"tl.from('#ei',{{scale:0,rotation:-30,duration:.3,ease:'back.out(2)'}},{t(2,'edits',-.1)});tl.from('#ed',{{x:400,opacity:0,duration:.3,ease:'power3.out'}},{t(2,'edits',-.05)});"
                f"tl.from('#ig',{{y:60,opacity:0,duration:.25,ease:'power2.out'}},{t(2,'editor',-.05)});" + pulse('#ig', t(2, 'instagram'), 1.06)})

# 3 open the video, tap "Legendas", the AI writes it all in time
CHIPS = [('ABRE O VÍDEO', '00:01'), ('TOCA EM', '00:02'), ('LEGENDAS', '00:03')]
ch = ''.join(f'<div class="card chip" style="display:flex;justify-content:space-between;width:640px;margin:9px 0;padding:16px 30px"><span style="font-family:Archivo Black;font-size:48px;white-space:nowrap">{w}</span><span class="mono lime">{tm}</span></div>' for w, tm in CHIPS)
S.append({'html': '<div class="stage"><div id="cb" style="display:flex;align-items:center;gap:22px;padding:18px 40px;border-radius:26px;background:var(--card);border:4px solid var(--lime);margin-bottom:30px">'
          '<div style="font-family:Archivo Black;font-size:46px;border:5px solid var(--white);border-radius:12px;padding:0 10px;line-height:1.2">CC</div><div style="font-family:Archivo Black;font-size:62px">LEGENDAS</div></div>'
          f'{ch}<div class="mid" id="tc" style="font-size:56px;margin-top:22px;white-space:nowrap">NO TEMPO <span class="lime">CERTO</span></div></div>',
          'js': f"tl.from('#cb',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(3)+.04:.3f});" + pulse('#cb', t(3, 'toca'), 1.1)
                + f"tl.to('#cb',{{backgroundColor:'#c6ff3d',color:'#0b0b12',duration:.1}},{t(3,'legendas')});"
                + ''.join(f"tl.from('#sc3 .chip:nth-of-type({k + 2})',{{x:900,opacity:0,duration:.28,ease:'power3.out'}},{at});" for k, at in enumerate([t(3, 'e', -.05), t(3, 'ia', .35), t(3, 'escreve', -.05)]))
                + f"tl.from('#tc',{{scale:0,opacity:0,duration:.25,ease:'back.out(2)'}},{t(3,'tempo',-.05)});"})

# 4 before generating, turn the music down: clean voice, fewer errors
def fader(i, label, c):
    return (f'<div style="display:flex;flex-direction:column;align-items:center;gap:16px"><div style="position:relative;width:120px;height:230px">'
            f'<div style="position:absolute;left:50px;top:0;width:20px;height:230px;border-radius:10px;background:#24243a"></div>'
            f'<div id="{i}" style="position:absolute;left:0;top:10px;width:120px;height:56px;border-radius:16px;background:{c};box-shadow:0 10px 30px rgba(0,0,0,.5)"></div></div>'
            f'<div style="font-family:Archivo Black;font-size:44px">{label}</div></div>')
S.append({'html': '<div class="stage"><div class="mid" style="font-size:62px;margin-bottom:28px;white-space:nowrap">ANTES DE <span class="lime">GERAR</span></div>'
          f'<div class="card" style="display:flex;gap:120px;padding:26px 80px">{fader("fm", "MÚSICA", "#ff2e88")}{fader("fv", "VOZ", "#c6ff3d")}</div>'
          '<div class="tag" id="me" style="margin-top:24px;font-size:46px;opacity:0;white-space:nowrap">MENOS ERRO</div></div>',
          'js': f"tl.to('#fm',{{y:160,duration:.45,ease:'power3.inOut'}},{t(4,'abaixa',-.05)});" + pulse('#fv', t(4, 'voz'), 1.15) + pulse('#fv', t(4, 'limpa'), 1.15)
                + stamp('#me', t(4, 'erra', -.05), -5)})

# 5 always review: proper names and slang are where the AI slips most
def fix(n, label, pre, bad, good):
    return (f'<div class="card" style="width:740px;margin:12px 0;padding:22px 30px"><div class="mono" style="color:var(--mute);font-size:34px;margin-bottom:6px">{label}</div>'
            f'<div style="display:flex;align-items:center;gap:20px;font-family:Archivo Black;font-size:58px;white-space:nowrap">{pre}'
            f'<span style="position:relative;display:inline-block"><span id="bd{n}" class="pink">{bad}</span><span id="gd{n}" class="lime" style="position:absolute;left:0;top:0;opacity:0">{good}</span>'
            f'<span id="sk{n}" style="position:absolute;left:-6px;right:-6px;top:46%;height:10px;border-radius:5px;background:var(--pink);transform-origin:0 50%"></span></span></div></div>')
def fixjs(n, at_show, at_fix):
    return (f"tl.set('#sk{n}',{{scaleX:0}},0);tl.from('#fx{n}',{{y:120,opacity:0,duration:.3,ease:'back.out(1.5)'}},{at_show});tl.to('#sk{n}',{{scaleX:1,duration:.18,ease:'power3.out'}},{at_fix});"
            f"tl.to('#bd{n}',{{y:-50,opacity:0,duration:.18}},{round(at_fix + .25, 3)});tl.to('#sk{n}',{{opacity:0,duration:.1}},{round(at_fix + .25, 3)});"
            f"tl.fromTo('#gd{n}',{{y:50,opacity:0}},{{y:0,opacity:1,duration:.2,ease:'back.out(2)'}},{round(at_fix + .3, 3)});")
S.append({'html': f'<div class="stage"><div class="tag" id="rv" style="font-size:52px;margin-bottom:26px;white-space:nowrap">REVISA SEMPRE</div>'
          f'<div id="fx0">{fix(0, "nome próprio", "OI,", "JOÃO PERO", "JOÃO PEDRO")}</div><div id="fx1">{fix(1, "gíria", "TÁ", "SUÍÇA", "SUSSA")}</div></div>',
          'js': stamp('#rv', st(5) + .06, -3) + fixjs(0, t(5, 'nome', -.1), t(5, 'onde', -.05)) + fixjs(1, t(5, 'gíria', -.1), t(5, 'mais', -.05))})

# 6 export with the caption burned into the video, post on any network
tiles = ''.join(f'<div class="card tile" style="width:230px;height:120px;padding:0;display:flex;align-items:center;justify-content:center;font-family:Archivo Black;font-size:40px">{x}</div>' for x in ['REELS', 'TIKTOK', 'SHORTS'])
S.append({'html': '<div class="stage"><div class="card mono" style="width:740px"><div><span class="lime">↓</span> exportando vídeo…</div>'
          '<div style="margin-top:24px;height:36px;border-radius:18px;background:#24243a;overflow:hidden"><div id="pb6" style="height:100%;width:100%;background:var(--lime);transform-origin:0 50%"></div></div>'
          '<div id="ok6" style="display:flex;align-items:center;gap:16px;margin-top:24px;font-size:40px;opacity:0">' + ico('ok6i', CHECK, '#c6ff3d', 52) + '<span>legenda <span class="lime">gravada</span> no vídeo</span></div></div>'
          f'<div style="display:flex;gap:25px;margin-top:40px">{tiles}</div></div>',
          'js': f"tl.set('#pb6',{{scaleX:0}},0);tl.to('#pb6',{{scaleX:1,duration:{round(t(6,'vídeo') - t(6,'exporta'), 3)},ease:'power1.inOut'}},{t(6,'exporta')});tl.to('#ok6',{{opacity:1,duration:.15}},{t(6,'gravada')});"
                + pulse('#ok6', t(6, 'gravada', .05), 1.05) + f"tl.from('#sc6 .tile',{{scale:0,duration:.28,stagger:.16,ease:'back.out(2)'}},{t(6,'posta',-.05)});" + pulse('#sc6 .tile', t(6, 'rede'), 1.08)})

# 7 YouTube Studio generates Portuguese captions by itself; you fix them there
SUB = ['00:01  Essas legendas', '00:02  apareceram sozinhas', '00:03  sem eu digitar']
sl = ''.join(f'<div class="sl" style="white-space:pre;font-size:32px">{x}</div>' for x in SUB)
S.append({'html': f'<div class="stage"><div id="ys" style="{PILL}font-size:70px;padding:12px 42px;margin-bottom:34px">YouTube Studio</div>'
          '<div class="card" id="pt" style="width:740px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">'
          '<div><div style="font-family:Archivo Black;font-size:44px">PORTUGUÊS</div><div class="mono" style="color:var(--mute);font-size:30px">(automático)</div></div>'
          f'<div class="tag" id="eb" style="font-size:40px">EDITAR</div></div><div class="mono">{sl}</div></div></div>',
          'js': f"tl.from('#ys',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(7)+.04:.3f});tl.from('#pt',{{y:200,opacity:0,duration:.3,ease:'back.out(1.5)'}},{t(7,'gera',-.1)});"
                + pulse('#pt', t(7, 'português'), 1.04) + f"tl.from('#sc7 .sl',{{x:-60,opacity:0,duration:.2,stagger:.18,ease:'power2.out'}},{t(7,'sozinho',-.1)});"
                + pulse('#eb', t(7, 'corrige'), 1.2)})

# 8 loop: "salva esse vídeo", same hook, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8, '<div class="tag" id="sv" style="position:absolute;left:30px;bottom:-30px;font-size:44px;white-space:nowrap;opacity:0;background:var(--white)">SALVA ESSE VÍDEO</div>'),
          'js': hookjs(8) + stamp('#sv', t(8, 'salva'), -5) + f"tl.to('#sv',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'legendas',-.05)});"
                f"tl.to('#zd8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});tl.to('#ph8',{{scaleX:.08,duration:.3,ease:'power2.inOut'}},{e:.3f});"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

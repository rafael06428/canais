"""Scenes for 'Montar uma planilha completa só pedindo para a IA'. Sheet values, chat and file are made up; tool names appear as plain text only."""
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
def pop(sel, at, d=.25): return f"tl.from('{sel}',{{scale:0,opacity:0,duration:{d},ease:'back.out(2)'}},{at});"
SHEET = 'background:#f5f5f7;color:#0b0b12;border-radius:22px;box-shadow:0 18px 50px rgba(0,0,0,.45);overflow:hidden;'
CHECK = '<path d="M4 12.5l5.5 5.5L20 6.5"/>'
def ico(i, path, c, s=72): return f'<svg id="{i}" width="{s}" height="{s}" viewBox="0 0 24 24" style="flex:none" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'
XMARK = '<path d="M6 6l12 12M18 6L6 18"/>'

# a light spreadsheet: lime header row, made-up expenses, a total row
ROWS = [('02/12', 'Mercado', '320,00'), ('05/12', 'Luz', '148,90'), ('09/12', 'Uber', '36,50')]
def sheet(n, cols=(170, 300, 250), fs=34, rows=ROWS, total='505,40', head=('DATA', 'CATEGORIA', 'VALOR'), vcell=None, tcell=None):
    def cell(w, txt, extra='', i=''):
        return f'<div {f"id={chr(34)}{i}{chr(34)}" if i else ""} style="position:relative;width:{w}px;padding:10px 18px;border-right:2px solid #d4d4e0;white-space:nowrap;{extra}">{txt}</div>'
    hd = ''.join(cell(w, h, 'font-family:Archivo Black;font-size:%dpx;line-height:1.2' % (fs - 6)) for w, h in zip(cols, head))
    out = f'<div style="display:flex;background:#c6ff3d">{hd}</div>'
    for k, r in enumerate(rows):
        out += f'<div class="rw{n}" style="display:flex;border-top:2px solid #d4d4e0;font-size:{fs}px;font-weight:700;line-height:1.2">' + ''.join(
            cell(w, (vcell if (vcell and k == 0 and j == 2) else x), 'text-align:right' if j == 2 else '', f'v{n}_{k}' if j == 2 else '') for j, (w, x) in enumerate(zip(cols, r))) + '</div>'
    out += (f'<div id="tr{n}" style="display:flex;border-top:3px solid #0b0b12;font-size:{fs}px;font-weight:800;line-height:1.2;background:#e9e9f0">' + cell(cols[0] + cols[1], 'TOTAL', 'font-family:Archivo Black') +
            cell(cols[2], tcell or total, 'text-align:right', f'tt{n}') + '</div>')
    return f'<div id="sh{n}" style="{SHEET}flex:none;width:{sum(cols)}px">{out}</div>'

# a downloadable spreadsheet file
def xfile(i, s=1.0):
    g = ''.join(f'<rect x="{34+c*40}" y="{74+r*24}" width="34" height="16" rx="3" fill="{"#c6ff3d" if r == 0 else "#b9b9c8"}"/>' for r in range(3) for c in range(3))
    return (f'<svg id="{i}" width="{int(190*s)}" height="{int(240*s)}" viewBox="0 0 190 240" style="flex:none;overflow:visible"><path d="M22 8h104l56 56v158a12 12 0 0 1-12 12H22a12 12 0 0 1-12-12V20a12 12 0 0 1 12-12z" fill="#f5f5f7"/>'
            f'<path d="M126 8v44a12 12 0 0 0 12 12h44z" fill="#c9c9d6"/>{g}<rect x="0" y="160" width="150" height="54" rx="12" fill="#c6ff3d"/><text x="75" y="198" text-anchor="middle" font-family="Archivo Black" font-size="36" fill="#0b0b12">.XLSX</text></svg>')

# the prompt card: the sentence is revealed word by word as it is spoken, big enough to screenshot
def prompt(n, label, words, size=56):
    sp = ' '.join(f'<span id="pw{n}_{k}" style="display:inline-block">{w}</span>' for k, (w, _) in enumerate(words))
    h = (f'<div class="card" id="pc{n}" style="position:relative;width:740px;padding:44px 34px 34px;border-color:var(--lime)"><div class="tag" id="pt{n}" style="position:absolute;left:28px;top:-34px;font-size:42px">{label}</div>'
         f'<div style="font-size:{size}px;font-weight:800;line-height:1.22">{sp}</div></div>')
    j = f"tl.from('#pc{n}',{{y:140,opacity:0,duration:.32,ease:'back.out(1.5)'}},{st(n)+.04:.3f});" + pulse(f'#pt{n}', round(st(n) + .42, 3), 1.15)
    j += ''.join(f"tl.fromTo('#pw{n}_{k}',{{opacity:0,y:18}},{{opacity:1,y:0,duration:.14,ease:'power2.out'}},{at});" for k, (_, at) in enumerate(words))
    return h, j

# 0 / 8 hook: frame 0 = "PLANILHA PRONTA / 0 FÓRMULAS" over a finished sheet; the last scene returns to this state (loop)
def hook(n, extra=''):
    return (f'<div class="stage"><div class="mid" id="pp{n}" style="font-size:66px;white-space:nowrap">PLANILHA PRONTA</div>'
            f'<div class="big" id="zf{n}" style="font-size:96px;margin:10px 0 22px;white-space:nowrap"><span class="lime">0</span> FÓRMULAS</div>{sheet(n)}'
            f'<div class="tag" id="ia{n}" style="position:absolute;right:120px;bottom:-34px;opacity:0;font-size:44px;white-space:nowrap">FEITA PELA IA</div>{extra}</div>')
def hookjs(n):
    j = pulse(f'#pp{n}', t(n, 'pronta'), 1.08) + f"tl.fromTo('.rw{n}',{{backgroundColor:'rgba(198,255,61,0)'}},{{backgroundColor:'rgba(198,255,61,.45)',duration:.12,stagger:.1,yoyo:true,repeat:1,immediateRender:false}},{t(n,'pronta',.05)});"
    j += pulse(f'#zf{n}', t(n, 'fórmula'), 1.12) + f"tl.fromTo('#tr{n}',{{backgroundColor:'#e9e9f0'}},{{backgroundColor:'#c6ff3d',duration:.15,yoyo:true,repeat:1,immediateRender:false}},{t(n,'digitar')});"
    return j + stamp(f'#ia{n}', t(n, 'única', -.05), -6)
S.append({'html': hook(0), 'js': hookjs(0)})

# 1 Claude, free plan, an Excel file to download
S.append({'html': '<div class="stage"><div id="cl" style="font-family:Archivo Black;font-size:84px;border:5px solid var(--lime);border-radius:999px;padding:12px 46px;line-height:1.1">Claude</div>'
          '<div class="tag" id="gr" style="margin:26px 0 36px;font-size:46px">ATÉ NO PLANO GRÁTIS</div>'
          f'<div style="display:flex;align-items:center;gap:40px">{xfile("xf1")}<div><div class="mono" style="color:var(--mute);font-size:38px">arquivo de</div><div style="font-family:Archivo Black;font-size:84px;line-height:1">EXCEL</div>'
          '<svg id="dl" width="96" height="96" viewBox="0 0 24 24" style="margin-top:14px" fill="none" stroke="#c6ff3d" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M6.5 10l5.5 5.5 5.5-5.5M4 20h16"/></svg></div></div></div>',
          'js': f"tl.from('#cl',{{y:-200,opacity:0,duration:.3,ease:'back.out(1.6)'}},{st(1)+.04:.3f});" + stamp('#gr', t(1, 'plano', -.1), -3) +
                f"tl.from('#xf1',{{y:300,rotation:-25,opacity:0,duration:.35,ease:'back.out(1.5)'}},{t(1,'cria',-.05)});" + pulse('#xf1', t(1, 'excel'), 1.1) +
                f"tl.fromTo('#dl',{{y:-24}},{{y:10,duration:.12,yoyo:true,repeat:1,ease:'power2.inOut',immediateRender:false}},{t(1,'baixar',-.12)});"})

# 2 describe the columns: the header cells drop in as they are named
cols = [('DATA', 128, 'data'), ('CATEGORIA', 222, 'categoria'), ('VALOR', 140, 'valor'), ('TOTAL/MÊS', 250, 'total')]
hd = ''.join(f'<div id="hc{k}" style="width:{w}px;padding:16px 12px;border-right:2px solid #d4d4e0;font-family:Archivo Black;font-size:30px;line-height:1.2;text-align:center;white-space:nowrap;background:#c6ff3d">{c}</div>' for k, (c, w, _) in enumerate(cols))
em = ''.join('<div style="display:flex;border-top:2px solid #d4d4e0">' + ''.join(f'<div style="width:{w}px;height:62px;border-right:2px solid #d4d4e0"></div>' for _, w, _ in cols) + '</div>' for _ in range(4))
S.append({'html': f'<div class="stage"><div class="mid" id="dc" style="font-size:72px;margin-bottom:12px;white-space:nowrap">DESCREVE AS</div><div class="big lime" style="font-size:112px;margin-bottom:40px">COLUNAS</div><div style="{SHEET}width:740px;background:#f5f5f7"><div style="display:flex;background:#e9e9f0">{hd}</div>{em}</div></div>',
          'js': ''.join(f"tl.from('#hc{k}',{{y:-260,opacity:0,duration:.3,ease:'back.out(1.8)'}},{t(2,w,-.08)});" for k, (_, _, w) in enumerate(cols)) + pulse('#hc3', t(2, 'mês'), 1.12)})

# 3 without asking for the file you only get a table pasted in the chat
tb = '<br>'.join(['| data  | categoria | valor |', '|-------|-----------|-------|', '| 02/12 | Mercado   | 320   |', ])
S.append({'html': '<div class="stage"><div class="tag" id="dt" style="font-size:50px;margin-bottom:30px">DETALHE</div>'
          f'<div style="display:flex;align-items:center;gap:30px;margin-bottom:30px"><div style="position:relative">{xfile("xf3")}<div style="position:absolute;left:0;right:0;top:-6px;display:flex;justify-content:center">{ico("xx3", XMARK, "#ff2e88", 150)}</div></div>'
          '<div style="font-family:Archivo Black;font-size:64px;line-height:1.05">SEM<br>PEDIR O<br><span class="pink">ARQUIVO</span></div></div>'
          f'<div id="bb" style="background:#24243a;border-radius:34px 34px 34px 8px;padding:24px 30px;width:740px"><div class="mono" data-layout-ignore style="font-size:31px;line-height:1.35;white-space:pre">{tb}</div></div></div>',
          'js': pulse('#dt', t(3, 'detalhe'), 1.15) + f"tl.from('#xf3',{{scale:0,opacity:0,duration:.3,ease:'back.out(2)'}},{t(3,'pedir',-.1)});tl.fromTo('#xx3',{{scale:0,rotation:-60}},{{scale:1,rotation:0,duration:.25,ease:'back.out(2.5)'}},{t(3,'arquivo',.15)});"
                f"tl.from('#bb',{{x:-900,opacity:0,duration:.32,ease:'power3.out'}},{t(3,'ele',-.05)});" + pulse('#bb', t(3, 'tabela'), 1.04)})

# 4 the prompt that asks for a real file with real formulas
h, j = prompt(4, 'ESCREVE', [('Monte', t(4, 'monte')), ('como', t(4, 'como')), ('arquivo', t(4, 'arquivo')), ('de', t(4, 'de')), ('Excel,', t(4, 'excel')), ('com', t(4, 'com')), ('fórmulas', t(4, 'fórmulas')), ('de', t(4, 'de', 0, 1)), ('verdade.', t(4, 'verdade'))], 56)
S.append({'html': f'<div class="stage">{h}<div style="display:flex;align-items:center;gap:36px;margin-top:30px">{xfile("xf4", .85)}<div id="fx" class="card" style="border-color:var(--lime);padding:22px 30px"><div class="mono" style="font-size:46px;color:var(--lime);white-space:nowrap">=SOMA(C2:C4)</div></div></div></div>',
          'js': j + f"tl.from('#xf4',{{x:-500,rotation:-30,opacity:0,duration:.32,ease:'back.out(1.5)'}},{t(4,'arquivo',-.05)});" + stamp('#fx', t(4, 'fórmulas', -.05), -4) + pulse('#fx', t(4, 'verdade', .05), 1.1)})

# 5 ask for the assumptions it made
h, j = prompt(5, 'E PEDE', [('Liste', t(5, 'liste')), ('as', t(5, 'as')), ('suposições', t(5, 'suposições')), ('que', t(5, 'que')), ('você', t(5, 'você')), ('fez', t(5, 'fez')), ('sobre', t(5, 'sobre')), ('os', t(5, 'os')), ('meus', t(5, 'meus')), ('dados.', t(5, 'dados'))], 54)
asm = ['Valores em reais', 'Uma linha por gasto', 'Mês vem da data']
li = ''.join(f'<div id="as{k}" style="display:flex;align-items:center;gap:20px;width:700px;margin:6px 0;font-size:44px;font-weight:800;white-space:nowrap">{ico(f"ak{k}", CHECK, "#c6ff3d", 56)}{a}</div>' for k, a in enumerate(asm))
S.append({'html': f'<div class="stage">{h}<div style="margin-top:26px">{li}</div></div>',
          'js': j + ''.join(f"tl.from('#as{k}',{{x:-600,opacity:0,duration:.26,ease:'power3.out'}},{at});" for k, at in enumerate([t(5, 'suposições', .1), t(5, 'que', -.05), t(5, 'fez', -.05)]))})

# 6 the test: change one value and the total follows
v = '<span id="va" style="display:inline-block">320,00</span><span id="vb" style="position:absolute;right:18px;top:14px;opacity:0;color:#0b0b12">420,00</span>'
tv = '<span id="ta" style="display:inline-block">505,40</span><span id="tb" style="position:absolute;right:18px;top:14px;opacity:0">605,40</span>'
S.append({'html': f'<div class="stage"><div class="big" id="bx" style="font-size:92px;margin-bottom:8px">BAIXOU<span class="lime">?</span></div><div class="mid" style="font-size:58px;margin-bottom:28px;color:var(--mute);white-space:nowrap">TROCA 1 VALOR</div>{sheet(6, vcell=v, tcell=tv)}</div>',
          'js': pulse('#bx', t(6, 'baixou'), 1.12) + f"tl.from('#sh6',{{y:300,opacity:0,duration:.32,ease:'back.out(1.4)'}},{t(6,'baixou',.3)});"
                f"tl.to('#v6_0',{{backgroundColor:'#c6ff3d',boxShadow:'inset 0 0 0 5px #0b0b12',duration:.12}},{t(6,'troca',-.05)});tl.to('#va',{{y:-40,opacity:0,duration:.16}},{t(6,'valor')});tl.fromTo('#vb',{{y:40,opacity:0}},{{y:0,opacity:1,duration:.18,ease:'back.out(2)'}},{t(6,'valor',.05)});"
                f"tl.to('#tt6',{{backgroundColor:'#c6ff3d',boxShadow:'inset 0 0 0 5px #0b0b12',duration:.12}},{t(6,'total',-.05)});tl.to('#ta',{{y:-40,opacity:0,duration:.16}},{t(6,'mudou')});tl.fromTo('#tb',{{y:40,opacity:0}},{{y:0,opacity:1,duration:.18,ease:'back.out(2)'}},{t(6,'mudou',.05)});" + pulse('#tt6', t(6, 'junto'), 1.1)})

# 7 changed = real formula; didn't = ask to fix
def verdict(i, q, a, path, c):
    return (f'<div class="card" id="{i}" style="width:740px;display:flex;align-items:center;gap:28px;margin:14px 0;padding:30px 34px;border-color:{c}">{ico(i + "i", path, c, 110)}'
            f'<div><div class="mono" style="color:var(--mute);font-size:40px">{q}</div><div style="font-family:Archivo Black;font-size:58px;line-height:1.05;white-space:nowrap">{a}</div></div></div>')
S.append({'html': f'<div class="stage">{verdict("vy", "Mudou?", "FÓRMULA REAL", CHECK, "#c6ff3d")}{verdict("vn", "Não mudou?", "PEDE PRA<br>CORRIGIR", XMARK, "#ff2e88")}</div>',
          'js': f"tl.from('#vy',{{x:-900,opacity:0,duration:.3,ease:'power3.out'}},{st(7)+.04:.3f});tl.fromTo('#vyi',{{scale:0,rotation:-40}},{{scale:1,rotation:0,duration:.3,ease:'back.out(2.5)'}},{t(7,'real',-.1)});"
                f"tl.from('#vn',{{x:900,opacity:0,duration:.3,ease:'power3.out'}},{t(7,'não',-.1)});tl.fromTo('#vni',{{scale:0,rotation:-40}},{{scale:1,rotation:0,duration:.3,ease:'back.out(2.5)'}},{t(7,'pede',-.1)});" + pulse('#vn', t(7, 'corrigir'), 1.05)})

# 8 loop: "salva esse vídeo", same sheet, then everything returns to frame 0
e = TOT - .5
S.append({'html': hook(8, '<div class="tag" id="sv" style="position:absolute;left:60px;bottom:-34px;font-size:44px;white-space:nowrap;opacity:0;background:var(--white)">SALVA ESSE VÍDEO</div>'),
          'js': hookjs(8) + stamp('#sv', t(8, 'salva'), -5) + f"tl.to('#sv',{{scale:0,opacity:0,duration:.15,ease:'power2.in'}},{t(8,'planilha',-.05)});tl.to('#ia8',{{scale:0,opacity:0,duration:.2,ease:'power2.in'}},{e:.3f});"})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False); print(len(S), 'scenes')

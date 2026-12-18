"""Photo: skimage.data.coffee (CC0, Rachel Michetti). cafe-cut.png is a real rembg cutout:
   rembg i -m isnet-general-use -dc coffee.png cut.png   (both upscaled to 1200x800 into proj/assets/img/)"""
import json, os
D = os.path.dirname(os.path.abspath(__file__))
S = []
CH = 20.6  # JetBrains Mono advance at 34px
CHK = 'background:repeating-conic-gradient(#2c2c42 0% 25%,#1a1a2a 0% 50%) 0 0/52px 52px'

def typed(lines, ch=CH):
    html = ''.join(f'<div class="cl" id="{i}" style="overflow:hidden;white-space:pre;width:0">{h}</div>' for i, h, t, n in lines)
    js = ''.join(f"tl.to('#{i}',{{width:{n*ch+12:.0f},duration:{min(.6, n*.03):.2f},ease:'steps({n})'}},{t});" for i, h, t, n in lines)
    return html, js

def photo(i, w, h, bg=CHK, extra='', filt=''):
    """cutout over a checkerboard, with the original photo under the cutout; wipe() removes the original left to right"""
    im = f'position:absolute;left:0;top:0;width:{w}px;height:{h}px;object-fit:cover'
    return (f'<div id="{i}" style="position:relative;width:{w}px;height:{h}px;border-radius:26px;overflow:hidden;flex:none;{bg};{extra}">'
            f'<img id="{i}o" src="assets/img/cafe.jpg" style="{im}"><img id="{i}c" src="assets/img/cafe-cut.png" style="{im};{filt}">'
            f'<div id="{i}l" style="position:absolute;left:0;top:0;width:12px;height:100%;background:var(--lime);box-shadow:0 0 40px 10px rgba(198,255,61,.6);opacity:0"></div></div>')

def wipe(i, w, t, d=.6, back=False):
    a, b = 'inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 100%)'
    if back: a, b = b, a
    x0, x1 = (w - 12, 0) if back else (0, w - 12)
    return (f"tl.fromTo('#{i}o',{{clipPath:'{a}'}},{{clipPath:'{b}',duration:{d},ease:'power1.inOut',immediateRender:false}},{t});"
            f"tl.set('#{i}l',{{opacity:1}},{t});tl.fromTo('#{i}l',{{x:{x0}}},{{x:{x1},duration:{d},ease:'power1.inOut',immediateRender:false}},{t});tl.set('#{i}l',{{opacity:0}},{t+d:.3f});")

STAMP = "{scale:1,opacity:1,duration:.25,ease:'back.out(2)'}"

# 0 hook: frame 0 = original photo; the last scene puts the background back, so the video loops
def hook(n):
    return ('<div class="stage"><div class="mid" style="font-size:88px;white-space:nowrap;margin-bottom:26px">TCHAU, <span class="lime">FUNDO</span></div>'
            + photo(f'h{n}', 636, 424) + f'<div class="tag" id="h{n}tag" style="position:absolute;right:38px;top:140px;opacity:0;font-size:46px">GRÁTIS</div></div>')
S.append({'html': hook(0), 'js': wipe('h0', 636, .62, .7) +
          f"tl.fromTo('#h0tag',{{scale:2.6,opacity:0,rotation:8}},{STAMP},2.72);"
          "tl.fromTo('#h0c',{scale:1},{scale:1.1,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},3.57);"})

# 1 phone: press and hold the object, the menu pops up
menu = ''.join(f'<div id="pm{k}" style="padding:16px 24px;border-radius:18px;font-size:40px;font-weight:800;white-space:nowrap">{w}</div>' for k, w in enumerate(['Copiar', 'Compartilhar']))
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:24px">NO <span class="lime" style="text-transform:none">iPHONE</span></div>'
          '<div id="ph1" style="position:relative;width:520px;height:440px;border:10px solid #3a3a55;border-radius:56px;overflow:hidden;background:#000">'
          '<img id="ph1o" src="assets/img/cafe.jpg" style="position:absolute;left:0;top:90px;width:500px;height:333px;object-fit:cover">'
          '<img id="ph1c" src="assets/img/cafe-cut.png" style="position:absolute;left:0;top:90px;width:500px;height:333px;object-fit:cover;opacity:0;filter:drop-shadow(0 0 5px #fff) drop-shadow(0 0 5px #fff) drop-shadow(0 0 18px #c6ff3d);transform-origin:46% 50%"></div>'
          '<div id="ring" style="position:absolute;left:315px;top:270px;width:120px;height:120px;border-radius:50%;border:10px solid var(--lime);background:rgba(198,255,61,.35);opacity:0"></div>'
          f'<div class="card" id="pmenu" style="position:absolute;left:85px;top:112px;display:flex;gap:8px;padding:10px;opacity:0;width:580px;justify-content:center">{menu}</div></div>',
          'js': "tl.from('#ph1',{y:160,opacity:0,duration:.35,ease:'back.out(1.6)'},5.1);"
                "tl.fromTo('#ring',{scale:2,opacity:0},{scale:1,opacity:1,duration:.25,ease:'power2.out'},6.62);"
                "tl.to('#ring',{scale:.8,duration:.2,yoyo:true,repeat:3,ease:'sine.inOut'},6.9);"
                "tl.to('#ph1o',{opacity:.28,duration:.25},7.38);tl.to('#ph1c',{opacity:1,scale:1.08,duration:.25,ease:'back.out(2)'},7.38);"
                "tl.to('#ring',{opacity:0,duration:.15},7.95);"
                "tl.fromTo('#pmenu',{scale:.4,opacity:0},{scale:1,opacity:1,duration:.25,ease:'back.out(2)'},8.0);"
                "tl.to('#pm0',{backgroundColor:'#c6ff3d',color:'#0b0b12',duration:.1},8.66);tl.to('#pm0',{backgroundColor:'rgba(198,255,61,0)',color:'#f5f5f7',duration:.1},9.1);"
                "tl.to('#pm1',{backgroundColor:'#c6ff3d',color:'#0b0b12',duration:.1},9.17);"})

# 2 which phones
ch = ''.join(f'<div class="card dv" style="width:680px;margin:12px 0;padding:26px 28px;display:flex;justify-content:space-between;align-items:center"><span style="font-family:Archivo Black;font-size:{fs}px;white-space:nowrap">{a}</span><span class="mono lime" style="font-size:34px;white-space:nowrap">{b}</span></div>'
             for a, b, fs in [('iPHONE XS / XR', 'em diante', 44), ('GALAXY NOVOS', 'na Galeria', 44)])
S.append({'html': f'<div class="stage"><div class="mid" style="margin-bottom:30px">FUNCIONA <span class="lime">EM</span></div>{ch}'
          '<div class="tag" id="nat" style="margin-top:28px;opacity:0;font-size:44px">SEM BAIXAR APP</div></div>',
          'js': "tl.from('#sc2 .dv:nth-child(2)',{x:900,opacity:0,duration:.3,ease:'power3.out'},10.3);"
                "tl.from('#sc2 .dv:nth-child(3)',{x:900,opacity:0,duration:.3,ease:'power3.out'},13.15);"
                f"tl.fromTo('#nat',{{scale:2.4,opacity:0}},{STAMP},14.38);"})

# 3 Paint window
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:22px">WINDOWS <span class="lime">11</span></div>'
          '<div class="card" id="win" style="width:640px;padding:0;overflow:hidden;display:flex;flex-direction:column;align-items:center">'
          '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:14px 26px;background:#22223a;font-size:34px;font-weight:800"><span>Paint</span><span style="color:var(--mute)">— ▢ ✕</span></div>'
          '<div id="rb" style="margin:16px 0;padding:14px 26px;border-radius:16px;border:3px solid var(--line);font-size:38px;font-weight:800;white-space:nowrap">Remover tela de fundo</div>'
          + photo('pt', 400, 266, extra='margin-bottom:34px') + '</div>'
          '<div class="tag" id="png3" style="position:absolute;left:150px;bottom:-22px;opacity:0;font-size:44px">✓ SALVA EM PNG</div></div>',
          'js': "tl.from('#win',{y:160,opacity:0,duration:.35,ease:'back.out(1.6)'},16.72);"
                "tl.to('#rb',{backgroundColor:'#c6ff3d',color:'#0b0b12',borderColor:'#c6ff3d',duration:.12},17.95);"
                "tl.fromTo('#rb',{scale:1},{scale:1.08,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},17.95);"
                + wipe('pt', 400, 18.75, .55) + f"tl.fromTo('#png3',{{scale:2.4,opacity:0}},{STAMP},19.4);"})

# 4 JPG vs PNG
def col(i, name, bg, mark, cls, txt):
    return (f'<div id="{i}" style="display:flex;flex-direction:column;align-items:center;width:340px"><div class="mid" style="font-size:72px;margin-bottom:18px">{name}</div>'
            f'<div id="{i}b" style="position:relative;width:340px;height:260px;border-radius:26px;overflow:hidden;{bg}"><img src="assets/img/cafe-cut.png" style="position:absolute;left:-8px;top:14px;width:350px;height:233px"></div>'
            f'<div id="{i}t" class="{cls}" style="font-family:Archivo Black;font-size:40px;margin-top:20px;white-space:nowrap;opacity:0">{mark} {txt}</div></div>')
S.append({'html': '<div class="stage"><div style="display:flex;gap:40px">' + col('jp', 'JPG', CHK, '✕', 'pink', 'BRANCO') + col('pn', 'PNG', CHK, '✓', 'lime', 'SEM FUNDO') + '</div></div>',
          'js': "tl.from('#jp',{x:-500,opacity:0,duration:.35,ease:'back.out(1.5)'},21.45);"
                "tl.set('#jpb',{background:'#ffffff'},23.45);tl.fromTo('#jpb',{scale:1},{scale:1.08,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},23.45);"
                "tl.fromTo('#jpt',{y:30,opacity:0},{y:0,opacity:1,duration:.2},23.72);"
                "tl.from('#pn',{x:600,opacity:0,duration:.35,ease:'back.out(1.5)'},24.95);"
                "tl.fromTo('#pnt',{y:30,opacity:0},{y:0,opacity:1,duration:.2},25.95);"
                "tl.fromTo('#pnb',{scale:1},{scale:1.08,duration:.14,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},26.06);"})

# 5 rembg: one command, a whole folder
h5, j5 = typed([('cl5a', '<span class="lime">$</span> pip install "rembg[cpu,cli]"', 28.5, 30), ('cl5b', '<span class="lime">$</span> rembg p <span class="lime">fotos/ prontas/</span>', 29.75, 25)])
hue = [0, 95, 200, 45, 260, 150]
g = ''.join(photo(f'g{k}', 206, 138, filt=f'filter:hue-rotate({a}deg)') for k, a in enumerate(hue))
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:20px;text-transform:none">rembg</div>'
          f'<div class="card mono" style="width:740px;padding:18px 30px;min-height:136px">{h5}</div>'
          f'<div style="display:grid;grid-template-columns:206px 206px 206px;gap:16px;margin-top:24px">{g}</div>'
          '<div class="tag" id="fr5" style="position:absolute;right:10px;top:8px;opacity:0;font-size:40px">GRÁTIS</div></div>',
          'js': j5 + "tl.from(['#g0','#g1','#g2','#g3','#g4','#g5'],{scale:0,duration:.28,stagger:.07,ease:'back.out(1.8)'},27.2);"
                f"tl.fromTo('#fr5',{{scale:2.4,opacity:0,rotation:8}},{STAMP},29.5);" + ''.join(wipe(f'g{k}', 206, round(30.35 + k * .22, 2), .3) for k in range(6))})

# 6 selling: swap the default model (bria-rmbg: BRIA license, paid for commercial use) for BiRefNet (MIT)
def mod(i, lab, name, cls, txt, bc):
    return (f'<div class="card" id="{i}" style="width:700px;margin:10px 0;padding:20px 30px;border-color:{bc}"><div class="mono" style="font-size:32px;color:var(--mute)">{lab}</div>'
            f'<div class="mono" style="font-size:40px;font-weight:700">{name}</div><div class="{cls}" id="{i}t" style="font-family:Archivo Black;font-size:40px;margin-top:6px">{txt}</div></div>')
S.append({'html': '<div class="stage"><div class="mid" style="margin-bottom:20px">VAI <span class="lime">VENDER?</span></div>'
          + mod('m0', 'modelo padrão', 'bria-rmbg', 'pink', '✕ LICENÇA PAGA', 'var(--line)') + mod('m1', 'troca por', '-m birefnet-general', 'lime', '✓ LICENÇA MIT', 'var(--lime)') + '</div>',
          'js': "tl.from('#m0',{y:120,opacity:0,duration:.3,ease:'back.out(1.6)'},33.2);tl.from('#m1',{y:160,opacity:0,duration:.3,ease:'back.out(1.6)'},34.3);"
                f"tl.fromTo('#m0t',{{scale:1.8,opacity:0,transformOrigin:'0% 50%'}},{STAMP},36.1);tl.to('#m0',{{borderColor:'#ff2e88',duration:.15}},36.1);"
                "tl.fromTo('#m1',{scale:1},{scale:1.05,duration:.15,yoyo:true,repeat:1,ease:'power2.out',immediateRender:false},37.05);"})

# 7 loop: same gag, then the background comes back = frame 0
S.append({'html': hook(7), 'js': wipe('h7', 636, 39.1, .7) + f"tl.fromTo('#h7tag',{{scale:2.6,opacity:0,rotation:8}},{STAMP},41.16);"
          "tl.fromTo('#h7c',{scale:1},{scale:1.1,duration:.3,yoyo:true,repeat:1,ease:'sine.inOut',immediateRender:false},42.0);"
          "tl.to('#h7tag',{scale:0,opacity:0,duration:.2,ease:'power2.in'},44.1);" + wipe('h7', 636, 44.2, .5, back=True)})
json.dump(S, open(f'{D}/scenes.json', 'w'), ensure_ascii=False)
print(len(S), 'scenes')

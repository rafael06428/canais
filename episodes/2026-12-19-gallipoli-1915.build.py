import json, os, sys, math, runpy
# The Last Night at Gallipoli, 19-20 December 1915 (owner/analyst queue, anniversary). Structure: a headcount. 41,000 -> 20,000 -> 10,000 -> 1,500 -> 37 -> 0.
# Sources: C. E. W. Bean, Official History vol. II ch. XXXI "The Final Stage" (AWM); AWM, "Final stage of the evacuation" and "Preliminary stage" (battalion war diaries),
# "Stories from the Gallipoli evacuation", "William Scurry" case study; Anzac Portal (DVA), "Evacuation from Gallipoli 1915"; NZHistory, "The end of the campaign" and "Drip rifle";
# John Monash's letters (AWM transcription); The Strategist (ASPI), "Twelve days at Anzac"; Libraries ACT (Fred Pollack); Wikipedia "William Scurry"; cricket.com.au (Shell Green);
# warhistory.org "December 1915"; The Conversation (soldiers' letters).
def P(role, x, y=640, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"
def mk(role, base):
    return lambda x, y=640, s=1, **kw: P(role, x, y, s, look=lk(base, **kw.pop("look", {})), **kw)
T = lambda text, **kw: I("text", text=text, **kw)
_HERE = os.path.dirname(os.path.abspath(__file__))
MULE = runpy.run_path(os.path.join(_HERE, "2026-12-16-donner-party-1846.build.py"), run_name="lib")["MULE"]

KH = "#8a8a5c"; SL = "#b09a6e"
YOU = mk("doughboy", {"coat": KH, "hat": "slouch", "hatc": SL, "hair": "#6b4a2a", "scarf": "#b8322a"})
MATE = mk("doughboy", {"coat": "#7c7c54", "hat": "slouch", "hatc": "#a08a60", "hair": "#2a2018"})
MATE2 = mk("doughboy", {"coat": "#94906a", "hat": "slouch", "hatc": "#bca878", "hair": "#b8864a", "beard": 1})
SCU = mk("doughboy", {"coat": KH, "hat": "peak", "hatc": KH, "hair": "#2a2018"})
LAW = mk("doughboy", {"coat": "#94906a", "hat": "slouch", "hatc": SL, "hair": "#b8642a"})
POL = mk("doughboy", {"coat": "#7c7c54", "hat": "slouch", "hatc": "#a08a60", "hair": "#c89a4a"})
WHITE = mk("doughboy", {"coat": "#7a7448", "hat": "peak", "hatc": "#7a7448", "sash": "#5a4a2a", "tie": "#5a5230", "hair": "#4a3626"})
KITCH = mk("doughboy", {"coat": "#6f6a40", "hat": "peak", "hatc": "#6f6a40", "sash": "#5a4a2a", "tie": "#5a5230", "hair": "#8a7a6a", "cuffs": "#b8322a", "long": 1})
PAT = mk("doughboy", {"coat": "#7a7448", "hat": "peak", "hatc": "#7a7448", "sash": "#5a4a2a", "hair": "#8a8a8a", "long": 1})
TURK = mk("doughboy", {"coat": "#8a7f62", "hat": "kabalak", "hatc": "#8f8668", "hair": "#1f1a14"})
TURK2 = mk("doughboy", {"coat": "#7a7560", "hat": "kabalak", "hatc": "#7f7a60", "hair": "#2a2018", "beard": 1})
OLD = mk("modern", {"coat": "#5a6a4a", "hair": "#b8b8b0", "glasses": 1, "hat": "brim", "hatc": "#8a7a52"})

def TIN(w=90, h=110, c="#b8bec4", lab=""):
    return (f'<g stroke="#1a1a1a" stroke-width="5"><path d="M{-w/2} {-h} L{-w/2} 0 L{w/2} 0 L{w/2} {-h}Z" fill="{c}"/><ellipse cx="0" cy="0" rx="{w/2}" ry="{w*.11:.0f}" fill="{c}"/><ellipse cx="0" cy="{-h}" rx="{w/2}" ry="{w*.13:.0f}" fill="#4a5058"/>'
            f'<path d="M{-w/2+5} {-h*.7:.0f} L{w/2-5} {-h*.7:.0f} M{-w/2+5} {-h*.3:.0f} L{w/2-5} {-h*.3:.0f}" stroke-width="3" opacity=".5"/>' + (f'<rect x="{-w/2+4}" y="{-h*.68:.0f}" width="{w-8}" height="{h*.36:.0f}" fill="#b8322a" stroke-width="3"/><text x="0" y="{-h*.42:.0f}" text-anchor="middle" font-size="{w*.24:.0f}" font-weight="bold" fill="#f3efe6" stroke="none">{lab}</text>' if lab else '') + '</g>')
STRINGY = '<path d="M-150 10 Q-110 -40 -60 0 T40 0 T130 -10" fill="none" stroke="#1a1a1a" stroke-width="13" stroke-linecap="round"/><path d="M-150 10 Q-110 -40 -60 0 T40 0 T130 -10" fill="none" stroke="#f3e6c0" stroke-width="7" stroke-linecap="round"/>'
TWOTINS = at(TIN(104, 130), -92, 0) + at(TIN(96, 116, "#c9a86a"), 84, 8) + at(STRINGY, 4, 62)
CUP = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-50 -90 L-42 0 L42 0 L50 -90Z" fill="#8a9aa4"/><ellipse cx="0" cy="-90" rx="50" ry="12" fill="#5fb4dc"/><path d="M48 -76 Q92 -66 46 -24" fill="none" stroke-width="9"/></g>'
def CLOCK(h, m):
    a, b = math.radians((h % 12 + m / 60) * 30 - 90), math.radians(m * 6 - 90)
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-18 -160 L18 -160 L14 -128 L-14 -128Z" fill="#c9a54a"/><circle cy="-176" r="20" fill="none" stroke-width="8"/><circle r="130" fill="#c9a54a"/><circle r="108" fill="#f7f3e6"/>'
            + ''.join(f'<path d="M{90*math.cos(i*math.pi/6):.0f} {90*math.sin(i*math.pi/6):.0f} L{102*math.cos(i*math.pi/6):.0f} {102*math.sin(i*math.pi/6):.0f}" stroke-width="7"/>' for i in range(12))
            + f'<path d="M0 0 L{54*math.cos(a):.0f} {54*math.sin(a):.0f}" stroke-width="12" stroke-linecap="round"/><path d="M0 0 L{84*math.cos(b):.0f} {84*math.sin(b):.0f}" stroke-width="8" stroke-linecap="round"/><circle r="9" fill="#1a1a1a"/></g>')
def BOOT(flip=1): return (f'<g transform="scale({flip},1)" stroke="#1a1a1a" stroke-width="5"><path d="M-46 -190 L-50 -30 Q-52 0 -20 0 L120 0 Q140 -34 96 -52 L46 -70 L44 -190Z" fill="#b8a070"/><path d="M-50 -150 L46 -134 M-52 -110 L46 -92 M-52 -64 L60 -58 M20 -70 L30 -2 M76 -58 L84 -2" stroke="#7a6440" stroke-width="11"/><path d="M-46 -190 L44 -190 L46 -214 L-48 -212Z" fill="#5a4632"/></g>')
BOOTS = at(BOOT(), -130, 0) + at(BOOT(), 80, 14)
BAT = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-12" y="-250" width="24" height="90" rx="8" fill="#3a3a3e"/><path d="M-34 -160 L34 -160 L38 20 Q0 44 -38 20Z" fill="#e2c084"/><path d="M0 -156 L0 26" stroke="#b8925a" stroke-width="4"/></g>'
BALL = '<g stroke="#1a1a1a" stroke-width="5"><circle r="34" fill="#b8322a"/><path d="M-22 -26 Q4 0 -20 28 M-12 -31 Q16 0 -10 32" fill="none" stroke="#f3efe6" stroke-width="4"/></g>'
STUMPS = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<rect x="{x-7}" y="-170" width="14" height="170" fill="#e2c084"/>' for x in (-36, 0, 36)) + '<rect x="-44" y="-180" width="88" height="12" rx="5" fill="#c9a06a"/></g>'
CRK = at(STUMPS, -70, 0) + at(BAT, 60, -14) + at(BALL, 150, -40)
def PLATE(x, c="#8a3a2a"): return f'<g transform="translate({x},0)" stroke="#1a1a1a" stroke-width="4"><ellipse rx="62" ry="17" fill="#d8dee2"/><ellipse cy="-6" rx="34" ry="12" fill="{c}"/></g>'
def CROSSES(n=4, c="#efe6cc", gap=150): return ''.join(f'<g transform="translate({(i-(n-1)/2)*gap:.0f},{(i%2)*22})"><path d="M0 0 L0 -150 M-44 -104 L44 -104" stroke="#1a1a1a" stroke-width="25"/><path d="M0 -3 L0 -147 M-41 -104 L41 -104" stroke="{c}" stroke-width="15"/><ellipse cx="0" cy="8" rx="62" ry="14" fill="#8a6a42" stroke="#1a1a1a" stroke-width="4"/></g>' for i in range(n))
SPR = '<g stroke="#1a1a1a" stroke-width="4"><rect x="-64" y="-60" width="128" height="60" fill="#a8763e"/><path d="M-64 -40 L64 -40 M-64 -20 L64 -20" stroke-width="3"/></g>'
def CRATES(): return at(SPR, -70, 0) + at(SPR, 70, 0) + at(SPR, 0, -60)
def BARGE(n=9, c="#3a3f46"):
    cs = ["#8a8a5c", "#7c7c54", "#94906a", "#7a7448"]
    h = ''.join(f'<g transform="translate({-250+i*500/(n-1):.0f},{-66-(i%2)*16})" stroke="#1a1a1a" stroke-width="4"><path d="M-27 70 L-25 34 Q0 22 25 34 L27 70Z" fill="{cs[i%4]}"/><circle r="27" fill="#fff"/><path d="M-44 -8 Q0 -20 46 -8 Q36 2 0 -4 Q-36 2 -44 -8Z" fill="#b09a6e"/><path d="M-22 -11 L-19 -36 Q0 -42 19 -36 L22 -11Z" fill="#b09a6e"/><ellipse cx="-8" cy="5" rx="3" ry="4" fill="#1a1a1a" stroke="none"/><ellipse cx="9" cy="5" rx="3" ry="4" fill="#1a1a1a" stroke="none"/></g>' for i in range(n))
    return h + f'<path d="M-330 -34 L330 -34 L292 40 Q0 56 -292 40Z" fill="{c}" stroke="#1a1a1a" stroke-width="5"/><path d="M-316 -12 L316 -12" stroke="#5a6068" stroke-width="6"/>'
BUNK = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 10 L-260 -60 L260 -60 L260 10Z" fill="#7a5232"/><path d="M-250 -60 Q-100 -130 60 -112 Q220 -116 250 -60Z" fill="#8a8478"/><path d="M-240 -76 Q-90 -110 250 -84" stroke="#c9bca0" stroke-width="7" fill="none"/></g>'
SLEEPER = at(BUNK, 0, 0) + '<g transform="translate(-190,-104)"><circle r="44" fill="#fff" stroke="#1a1a1a" stroke-width="5"/><path d="M-41 -12 Q-38 -48 0 -47 Q38 -48 41 -12 Q22 -30 0 -28 Q-22 -30 -41 -12Z" fill="#c89a4a" stroke="#1a1a1a" stroke-width="4"/><path d="M-19 0 Q-13 6 -7 0 M7 0 Q13 6 19 0" stroke="#1a1a1a" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cy="20" rx="6" ry="5" fill="#1a1a1a"/></g>'
DUGBG = ('<rect x="-60" y="-60" width="1400" height="840" fill="#8a6a44"/>' + ''.join(f'<ellipse cx="{(i*197)%1280}" cy="{130+(i*83)%400}" rx="{14+i%5*5}" ry="{8+i%3*4}" fill="#75583a"/>' for i in range(26))
         + '<g stroke="#1a1a1a" stroke-width="5"><rect x="-60" y="-60" width="1400" height="130" fill="#5a3e26"/><path d="M-60 24 L1340 24" stroke-width="4"/><rect x="70" y="60" width="46" height="560" fill="#6e4a2c"/><rect x="1164" y="60" width="46" height="560" fill="#6e4a2c"/><rect x="430" y="60" width="38" height="540" fill="#6e4a2c"/><rect x="812" y="60" width="38" height="540" fill="#6e4a2c"/><rect x="-60" y="600" width="1400" height="200" fill="#5f4630"/></g>')
DUGOUT = lambda items=(), **kw: V("plain", [R(DUGBG)] + list(items), color="#8a6a44", **kw)
NOTE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-230" y="-140" width="460" height="280" fill="#f3ead0" transform="rotate(-3)"/></g><g font-weight="bold" fill="#2a2a30" text-anchor="middle" transform="rotate(-3)"><text y="-62" font-size="44">YOU DIDN\'T</text><text y="-6" font-size="44">PUSH US OFF.</text><text y="72" font-size="44" fill="#8a2a22">WE JUST LEFT.</text></g><circle cx="4" cy="-134" r="11" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>')
BURST = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-330 60 L-250 -110 L-190 -60 L-150 -250 L-70 -130 L-10 -330 L50 -140 L140 -270 L170 -80 L260 -140 L330 60Z" fill="#6a5038"/><path d="M-230 60 L-170 -50 L-110 -20 L-70 -150 L-10 -70 L40 -190 L80 -50 L160 -90 L220 60Z" fill="#ff9a3a" stroke-width="4"/><path d="M-120 60 L-70 -20 L-10 -80 L60 -10 L120 60Z" fill="#ffd86a" stroke="none"/>' + ''.join(f'<path d="M{x} {y} l22 -10 l14 20 l-24 14Z" fill="#4a3a2a" stroke-width="3"/>' for x, y in [(-300, -180), (-200, -290), (-60, -380), (90, -350), (230, -260), (320, -160), (170, -330)]) + '</g>'
WHITEF = '<rect x="-60" y="-60" width="1400" height="860" fill="#fff6dc"/>'
def MAPG(dots=("ANZAC",), arrow=False):
    pts = {"SUVLA": (620, 246, "end", -20, 2), "ANZAC": (586, 330, "end", -20, 10), "HELLES": (470, 566, "end", -18, 22)}
    lab = lambda x, y, t, a="start", fs=30, c="#f3efe6": f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="8" paint-order="stroke">{t}</text>'
    o = ('<rect width="1280" height="720" fill="#3a7fa8"/><g fill="#d9c99a" stroke="#1a1a1a" stroke-width="5"><path d="M1060 -20 L960 40 L880 70 L800 130 L690 170 L610 214 L632 262 L590 300 L584 350 L540 430 L490 500 L466 560 L500 580 L560 530 L640 450 L690 390 L720 330 L800 270 L900 210 L1000 170 L1100 150 L1300 110 L1300 -20Z"/>'
         '<path d="M1300 200 L1120 230 L980 260 L880 320 L800 380 L760 440 L700 500 L640 560 L560 610 L560 660 L520 740 L1300 740Z" fill="#c9b988"/></g>')
    o += lab(900, 560, "TURKEY", "middle", 44, "#f3efe6") + lab(250, 250, "AEGEAN SEA", "middle", 32, "#d6eef8")
    if arrow: o += '<path d="M300 660 Q470 640 540 590 Q660 500 760 400 Q880 280 1100 200" fill="none" stroke="#e8c14a" stroke-width="11" stroke-dasharray="24 14"/>' + lab(1040, 318, "TO CONSTANTINOPLE", "middle", 30, "#e8c14a")
    for d in dots:
        x, y, a, dx, dy = pts[d]; o += f'<circle cx="{x}" cy="{y}" r="13" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>' + lab(x + dx, y + dy, d, a, 34)
    return o
MEDAL = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-46 -170 L46 -170 L40 -40 L-40 -40Z" fill="#8a1f2a"/><path d="M-14 -170 L14 -170 L12 -40 L-12 -40Z" fill="#1f2c4a" stroke-width="3"/><circle cy="30" r="72" fill="#c9ced4"/><circle cy="30" r="56" fill="none" stroke="#8a929a" stroke-width="5"/><path d="M-30 14 L30 14 M-34 34 L34 34 M-24 54 L24 54" stroke="#6a727a" stroke-width="7"/></g>'
APPLE = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-16 0 L-12 -130 L12 -130 L18 0Z" fill="#7a5232"/><circle cx="0" cy="-200" r="104" fill="#5d8a46"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="15" fill="#c8382a" stroke-width="4"/>' for x, y in [(-56, -220), (-10, -262), (48, -230), (20, -170), (-44, -156), (70, -180)]) + '</g>'
PACKW = '<path d="M0 -40 L0 40 M-30 -22 L30 22 M-30 22 L30 -22" stroke="#f3efe6" stroke-width="8"/>'
MODEL = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-110 0 L-110 -90 L0 -160 L110 -90 L110 0Z" fill="#f3efe6"/><path d="M-124 -84 L0 -166 L124 -84" fill="none" stroke-width="12"/><rect x="-24" y="-60" width="48" height="60" fill="#8a6a44"/><rect x="-86" y="-66" width="40" height="36" fill="#bfe3f2"/><rect x="46" y="-66" width="40" height="36" fill="#bfe3f2"/></g>'
FLOUR = '<path d="M-200 130 Q-60 60 30 80 Q150 96 110 -10 Q80 -80 200 -130" fill="none" stroke="#fbf8f0" stroke-width="26" stroke-dasharray="70 20" stroke-linecap="round"/>'

TR = lambda items=(), **kw: V("trench", items, **lk({"time": "night"}, **kw))
CO = lambda items=(), **kw: V("anzac", items, **lk({"time": "day"}, **kw))
SEAV = lambda items=(), **kw: V("anzacsea", items, **lk({"time": "night"}, **kw))
PLAIN = lambda items=(), c="#2a2f3a", **kw: V("plain", items, color=c, **kw)
DRIP = lambda **kw: I("drip", **lk({"x": 640, "y": 380, "s": .95}, **kw))
def LEFT(n, **kw): return PLAIN([T(n, fs=150, y=330, at=.1), T("MEN LEFT", fs=64, y=440, c="#f3efe6", at=.35)], "#22303a", **lk({"focus": 640}, **kw))

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("December twentieth, 1915. Half past two in the morning. You're in a trench at Gallipoli, and there's almost nobody left.",
   TR([YOU(640, 655, 1.15, face="worry")], badge=["DEC 20, 1915", "2:30 AM"], focus=640))
sc("Two weeks ago, forty-one thousand men held this place. Tonight, the last of them are slipping away in the dark.",
   TR([I("count", **{"to": 41000, "fs": 130, "y": 140, "at": .1, "dur": 1.2}), YOU(820, 655, 1, face="look"), MATE(330, 655, .95, pose="walk", dx=-300, dxDur=8, flip=True), MATE2(560, 655, .95, pose="walk", dx=-300, dxDur=8, flip=True)], focus=700))
sc("The enemy's so close you can hear them digging. If they find out, they can be on your back before you reach the boats.",
   TR([TURK(430, 250, .8, face="look"), TURK2(850, 250, .8, face="look"), YOU(640, 655, 1.1, face="shock")], focus=640, bubble={"text": "CHK... CHK...", "x": 640, "y": 130}))
sc("Remember one thing. Two empty tins, and a piece of string.",
   PLAIN([R(TWOTINS, 640, 440, 1.8)], "#4a3a32", focus=640))
sc("By the end, you'll know how an army vanished in one night, and whether you would've made it to the beach.",
   SEAV([YOU(760, 660, 1.05, face="look")], focus=740))

# ---------------- NOVEMBER ----------------
ch("NOVEMBER 1915  ·  41,000 MEN", "November: 41,000 men")
sc("Go back one month. You're twenty years old, from Melbourne, and you've just landed at Anzac Cove, on the coast of Turkey.",
   CO([YOU(640, 660, 1.15, face="happy"), R(CRATES(), 980, 650, 1)], badge=["NOV 1915", "ANZAC COVE"], focus=660))
sc("The plan was to open the sea road to Constantinople. That was in April. Seven months later, the front line's barely moved.",
   PLAIN([R(MAPG(("ANZAC", "HELLES"), True))], "#3a7fa8", focus=640))
sc("Your whole world is a few steep hills, with the enemy on top, and the sea at your back.",
   CO([TURK(520, 250, .5), TURK2(760, 206, .5), YOU(640, 660, 1.1, face="worry")], focus=640))
sc("There's no safe place here. Shells land on the beach, on the paths, even on the kitchens.",
   CO([MATE(430, 655, 1, pose="cover", face="shock"), YOU(760, 655, 1.05, pose="cover", face="shock"), I("campfire", x=1010, y=650, s=.8)], shakeAt=1.2, focus=640))
sc("And there's never enough water. You get about a pint a day. Remember that, too.",
   PLAIN([R(CUP, 640, 470, 2.2), T("1 PINT A DAY", fs=76, y=150, at="@pint")], "#8a6a42", focus=640))
sc("Along the trench is another new arrival. William Scurry. He's twenty as well, and back home, he builds models for architects.",
   TR([SCU(520, 655, 1.15, face="happy"), R(MODEL, 820, 640, 1), YOU(1080, 655, .9, face="look", flip=True)], time="day", focus=620))

# ---------------- SILENCE ----------------
ch("NOVEMBER 24  ·  THE SILENCE", "November 24: The silence")
sc("November twenty-fourth. A strange order comes down the line. Don't fire. Not one shot. For days.",
   TR([MATE(430, 655, 1.05, face="worry"), YOU(820, 655, 1.1, face="shock")], time="dusk", badge=["NOV 24, 1915", "THE ORDER"], bubble={"text": "DON'T FIRE", "x": 450, "y": 150, "at": "@don't"}, focus=640))
sc("Nobody tells you why. For the first time in seven months, the whole hillside goes quiet.",
   TR([YOU(640, 655, 1.1, face="look")], bubble={"text": ". . .", "x": 640, "y": 180}, focus=640))
sc("Across the way, the Ottoman soldiers are just as confused. After two nights, small patrols creep out to take a look.",
   TR([TURK(470, 640, 1, face="look", pose="walk"), TURK2(760, 640, 1, face="worry", pose="walk")], bubble={"text": "ARE THEY GONE?", "x": 560, "y": 160}, focus=610))
sc("And they find out that the trenches are still full. So they learn a lesson. A quiet Anzac isn't an empty Anzac.",
   TR([MATE(400, 655, 1, face="stern"), YOU(640, 655, 1.05, face="stern"), MATE2(880, 655, 1, face="stern"), T("QUIET = NORMAL", fs=66, y=130, at="@quiet")], focus=640))
sc("That's exactly the idea. It belongs to an Australian staff officer, Brudenell White. He's teaching the enemy to ignore silence.",
   V("office", [WHITE(640, 655, 1.25, face="calm")], time="day", bubble={"text": "LET THEM GET BORED", "x": 640, "y": 160, "at": "@teaching"}, focus=640))
sc("Then the weather attacks both sides. On November twenty-seventh, it snows. A lot of the Australians have never seen snow before.",
   TR([YOU(520, 655, 1.1, face="happy", pose="armsup"), MATE(820, 655, 1.05, face="shock")], snow=True, fx=["snow"], time="grey", badge=["NOV 27, 1915", "THE STORM"], focus=640))
sc("Up the coast, at Suvla, the trenches flood. Then they freeze. Sixteen thousand men are treated for frostbite and exposure.",
   TR([MATE2(480, 690, 1.05, face="sad", shiver=1), MATE(800, 690, 1.05, face="worry", shiver=1), T("16,000 MEN", x=520, fs=70, y=130, at="@sixteen")], flood=.35, fx=["snow"], time="grey", focus=640))
sc("About two hundred and eighty die. And now everyone can see it. Nobody can hold this place through a winter.",
   CO([R(CROSSES(4), 640, 620, 1)], snow=True, fx=["snow"], time="grey", tents=True, focus=640))

# ---------------- SECRET ----------------
ch("DECEMBER 12  ·  THE SECRET", "December 12: The secret")
sc("Lord Kitchener himself has been here to look. He's the face on the recruiting posters. And even he says: get them out.",
   CO([KITCH(640, 660, 1.25, face="stern", pose="point")], badge=["NOV 13, 1915", "THE VISITOR"], bubble={"text": "GET THEM OUT", "x": 560, "y": 150, "at": "@get"}, focus=660))
sc("But how? The beach is in range of Turkish guns. Some generals expect to lose a third of the army, maybe even half.",
   PLAIN([T("EXPECTED LOSSES", fs=56, y=200, at=.2, c="#f3efe6"), T("30% - 50%", fs=130, y=360, at="@third", c="#ff6a5a")], "#22303a", focus=640))
sc("December twelfth. The men are told officially. You're leaving. And if the secret gets out, you may never reach the boats.",
   CO([WHITE(420, 655, 1.05, face="stern"), YOU(760, 655, 1.1, face="shock"), MATE(960, 655, 1, face="shock")], badge=["DEC 12, 1915", "THE SECRET"], bubble={"text": "WE'RE LEAVING", "x": 430, "y": 150, "at": "@leaving"}, focus=700))
sc("Nobody cheers. You look at the little cemeteries. Going home means leaving your friends behind.",
   CO([R(CROSSES(3), 420, 640, 1), YOU(820, 655, 1.15, face="sad", flip=True)], time="dusk", focus=700))
sc("White has one rule. Everything must look perfectly normal. So, all day long, the army pretends to stay.",
   CO([MATE(400, 655, 1, face="happy", pose="wave"), YOU(640, 655, 1.05, face="happy"), MATE2(880, 655, 1, face="calm")], bubble={"text": "ACT NORMAL", "x": 640, "y": 160, "at": "@normal"}, focus=640))
sc("Extra fires get lit in the mornings. Men land on the beach in daylight, sneak off, and then land all over again.",
   SEAV([R(BARGE(7), 420, 610, .85), I("campfire", x=1060, y=660, s=.9)], time="day", ships=2, pier=False, focus=440))
sc("And every night, after dark, the real boats come in. By sunrise, a few thousand more men are gone.",
   SEAV([R(BARGE(9), 800, 600, .9)], blankets=False, badge=["DEC 1915", "EVERY NIGHT"], focus=800))
sc("Mule drivers from India bring the loads down to the pier. One witness doubts anyone could've heard the slightest noise.",
   CO([R(MULE, 420, 655, 1), R(MULE, 700, 655, 1), P("doughboy", 960, 655, 1, face="calm", look={"coat": KH, "hat": "kabalak", "hatc": "#c8b890", "hair": "#1f1a14", "beard": 1})], time="night", trail=False, focus=640))
sc("December seventeenth. Somebody decides to play cricket. On the only flat bit of ground, right under the Turkish guns.",
   CO([R(STUMPS, 420, 655, 1), MATE(560, 655, 1.1, face="happy"), R(BAT, 648, 628, .62), MATE2(960, 655, 1, face="happy", pose="armsup")], tents=False, badge=["DEC 17, 1915", "SHELL GREEN"], focus=560))
sc("The batsman's a major, George Macarthur-Onslow. Shells fly over the players. They keep going for a few minutes, until it gets too hot.",
   CO([WHITE(520, 655, 1.15, face="stern", look={"sash": None}), R(BAT, 616, 626, .68), R(BALL, 800, 420, .9), MATE(980, 655, 1, face="shock", pose="cover")], tents=False, shakeAt="@shells", focus=600))
sc("Then, the disaster. One in the morning, December eighteenth. A pile of stores catches fire by accident, and lights up the whole beach.",
   CO([R(CRATES(), 640, 640, 1.3), I("campfire", x=560, y=620, s=1.7), I("campfire", x=730, y=630, s=1.6), I("campfire", x=645, y=560, s=1.5), YOU(1010, 655, 1, face="shock")], time="night", fx=["embers", "glow"], badge=["DEC 18, 1915", "1:00 AM"], focus=680))
sc("You hold your breath. A few shells come in. But no attack. And that night, ten thousand more men slip away.",
   SEAV([R(BARGE(9), 800, 600, .9), T("-10,000", fs=96, y=150, at="@ten")], focus=800))

# ---------------- MORNING ----------------
ch("DECEMBER 19, MORNING  ·  10,000 LEFT", "December 19, morning: 10,000 left")
sc("Sunday, December nineteenth. The last day. There were forty-one thousand of you. This morning, there are ten.",
   LEFT("10,000", badge=["DEC 19, 1915", "MORNING"]))
sc("Ten thousand men, pretending to be an army. Your orders are to walk around, smoke, and be seen.",
   CO([YOU(420, 655, 1.05, face="happy", pose="walk", dx=120, dxDur=7), MATE(760, 655, 1, face="calm"), MATE2(960, 655, 1, face="happy", pose="wave")], focus=640))
sc("Your friends bury ammunition, smash tins of food, and saw through the wheels of the carts. Nothing useful stays behind.",
   CO([MATE(430, 655, 1.05, face="stern", pose="bucket"), R(CRATES(), 700, 650, .9), MATE2(960, 655, 1.05, face="stern", pose="bucket")], focus=640))
sc("There are two ways off this hill tonight. Early, with the first parties. Or last, with the C party.",
   PLAIN([T("EARLY", x=640, fs=110, y=260, at="@early"), T("OR LAST", x=640, fs=110, y=420, at="@last", c="#ff6a5a")], "#22303a", focus=640))
sc("The C party stays until the end, to cover everyone else. If anything goes wrong, they're the ones who won't get home.",
   TR([MATE(420, 655, 1, face="stern"), SCU(640, 655, 1.05, face="stern"), MATE2(860, 655, 1, face="stern")], time="day", bubble={"text": "THE DIE-HARDS", "x": 640, "y": 160}, focus=640))
sc("And the strange thing is, men argue to be in it. Some were here on the very first day. They want to be the last to leave.",
   TR([MATE2(480, 655, 1.1, face="stern", pose="point"), WHITE(820, 655, 1.1, face="worry")], time="day", bubble={"text": "PICK ME", "x": 470, "y": 160}, focus=640))
sc("Your choice. Go early, and be safe? Or stay, so that the others can go?",
   TR([YOU(640, 655, 1.2, face="worry")], time="day", bubble={"text": "GO EARLY?", "x": 520, "y": 140, "at": "@early"}, bubble2={"text": "STAY?", "x": 780, "y": 270, "at": "@stay", "tail": "right"}, focus=640))
sc("You stay. And Scurry's staying too. He's got something to finish.",
   TR([YOU(460, 655, 1.1, face="calm"), SCU(800, 655, 1.15, face="happy"), R(TIN(54, 64), 880, 600, 1)], time="day", focus=660))

# ---------------- DRIP RIFLE ----------------
ch("AFTERNOON  ·  TWO TINS AND A STRING", "Afternoon: Two tins and a string")
sc("For days, he's been stuck on one problem. How do you fire a rifle after you've already gone?",
   TR([SCU(640, 655, 1.2, face="worry")], time="day", badge=["DEC 1915", "THE INVENTION"], bubble={"text": "HOW?", "x": 640, "y": 160, "at": "@how"}, focus=640))
sc("He takes two old ration tins. One goes up high, full of water. The other hangs from the trigger, empty.",
   PLAIN([DRIP(dripAt=99)], "#8a6a42", focus=640))
sc("Punch a tiny hole in the top one. Drip. Drip. Drip. The bottom tin gets heavier, and heavier.",
   PLAIN([DRIP(dripAt="@hole", dur=9)], "#8a6a42", focus=640))
sc("Until it's heavy enough. And the rifle fires, all by itself.",
   PLAIN([DRIP(fill0=.8, dur=12, at="@fires"), T("BANG!", x=900, fs=90, y=210, at="@fires")], "#8a6a42", focus=700))
sc("But he needs water to test it. He gets one pint a day. He asks for salt water from the beach, and the answer is no.",
   TR([SCU(560, 655, 1.15, face="sad"), R(CUP, 780, 620, 1)], time="day", bubble={"text": "DENIED", "x": 740, "y": 160, "at": "@no"}, focus=640))
sc("So his friend, Bunty Lawrence, hands over his own. A whole quart. Two days of drinking water, for an idea.",
   TR([LAW(480, 655, 1.15, face="happy"), SCU(820, 655, 1.15, face="shock"), R(CUP, 650, 560, .8)], time="day", focus=640))
sc("The smaller the hole, the slower the drip. Done right, a rifle can wait almost half an hour, and then shoot.",
   PLAIN([R(CLOCK(2, 30), 640, 380, 1.5), T("UP TO 30 MIN", fs=64, y=590, at="@half")], "#4a3a32", focus=640))
sc("Other men build their own versions, with candles, and fuses, and falling bricks. All along the line, rifles are learning to lie.",
   TR([DRIP(x=330, y=430, s=.5, dripAt=99), DRIP(x=700, y=430, s=.5, dripAt=99), DRIP(x=1070, y=430, s=.5, dripAt=99)], time="day", focus=700))

# ---------------- DUSK ----------------
ch("DUSK  ·  THE HILL EMPTIES", "Dusk: The hill empties")
sc("Quarter past five. Dusk. The first parties start down to the beach. You shake hands. Nobody says much.",
   TR([YOU(520, 655, 1.1, face="sad"), MATE(760, 655, 1.1, face="sad", flip=True)], time="dusk", blankets=True, badge=["DEC 19, 1915", "5:15 PM"], bubble={"text": "SEE YOU ON LEMNOS", "x": 760, "y": 150}, focus=640))
sc("They've wrapped their boots in sacking and old blankets. There are torn blankets on the trench floor too, like a carpet.",
   TR([R(BOOTS, 660, 640, 1.2)], time="dusk", blankets=True, focus=660))
sc("The paths are marked with lines of flour, salt, and sugar, so men can find the sea in the dark.",
   CO([MATE(820, 655, .95, pose="walk", dx=-160, dxDur=7, flip=True)], time="night", trail=True, focus=680))
sc("Out on the water, ships creep in, and let their anchors down without a rattle.",
   SEAV([], ships=4, focus=640, badge=["DEC 19, 1915", "EVENING"]))
sc("For hours, thousands of men file past you. And the loudest thing you can hear is your own breathing.",
   TR([MATE(200, 655, 1, pose="walk", dx=-300, dxDur=7, flip=True), MATE2(460, 655, 1, pose="walk", dx=-300, dxDur=7, flip=True), LAW(1180, 655, 1, pose="walk", dx=-300, dxDur=7, flip=True), YOU(760, 655, 1.15, face="worry")], blankets=True, focus=760))
sc("By eleven o'clock, fewer than two thousand men are holding the whole of Anzac. Facing them is an army.",
   LEFT("< 2,000", badge=["DEC 19, 1915", "11:00 PM"]))
sc("So you do the work of ten. Fire one shot here. Run twelve yards. Fire one shot there.",
   TR([YOU(340, 655, 1.1, face="stern", pose="run", dx=560, dxDur=5), T("POP!", x=840, fs=80, y=140, at="@there"), T("POP!", x=420, fs=80, y=140, at="@here")], blankets=True, focus=640))
sc("Ten past eleven. A message goes out. The Turks are busy, digging, and putting up wire. Against men who are already at sea.",
   TR([TURK(440, 640, 1.05, face="stern", pose="bucket"), TURK2(820, 640, 1.05, face="calm")], badge=["DEC 19, 1915", "11:10 PM"], focus=640))

# ---------------- DIE-HARDS ----------------
ch("1:30 AM  ·  THE DIE-HARDS", "1:30 AM: The die-hards")
sc("Half past one. There's a full moon, but a thin mist has slid across it. After eight months here, it's a first bit of luck.",
   CO([YOU(640, 655, 1.1, face="look"), R('<ellipse cx="1060" cy="116" rx="150" ry="26" fill="#8a96b0" opacity=".75"/><ellipse cx="980" cy="140" rx="180" ry="20" fill="#8a96b0" opacity=".55"/>')], time="night", badge=["DEC 20, 1915", "1:30 AM"], focus=700))
sc("From both ends, the line peels away. Suvla first, then one hill after another.",
   PLAIN([R(MAPG(("SUVLA", "ANZAC")))], "#3a7fa8", focus=620))
sc("One soldier lays the table in his dugout. Jam, beef, biscuits, cheese. Four places. Dinner for the enemy.",
   DUGOUT([I("table", x=640, y=500, w=620), R(PLATE(-210) + PLATE(-70, "#e2c084") + PLATE(70, "#8a3a2a") + PLATE(210, "#e8c14a"), 640, 490, 1), R(TIN(70, 84, lab="JAM"), 640, 470, 1), I("candle", x=850, y=440, s=1), MATE(220, 655, 1, face="happy")], focus=640))
sc("Another one leaves a note. You didn't push us off, Jacko. We just left.",
   TR([R(NOTE, 640, 380, 1.25)], focus=640))
sc("Up at Lone Pine, there are thirty-seven men. In places, the enemy's trench is five yards away.",
   TR([MATE(420, 655, 1.05, face="worry"), MATE2(860, 655, 1.05, face="worry"), T("37 MEN", fs=110, y=150, at="@thirty-seven")], blankets=True, badge=["DEC 20, 1915", "LONE PINE"], focus=640))
sc("Five yards. That's the length of a car. They can't cough. They can't drop a cup.",
   TR([MATE(640, 655, 1.2, face="shock", pose="cover"), T("5 YARDS", fs=84, y=140, at=.1)], blankets=True, focus=640))
sc("Two forty in the morning. They turn around, and go.",
   TR([MATE(520, 655, 1.05, pose="walk", dx=-460, dxDur=5, flip=True), MATE2(800, 655, 1.05, pose="walk", dx=-460, dxDur=5, flip=True)], blankets=True, badge=["DEC 20, 1915", "2:40 AM"], focus=560))
sc("And it's your turn. Along your trench, men fill the top tins, and punch the holes. Drip. Drip. Drip.",
   TR([DRIP(x=420, y=410, s=.72, dripAt="@holes", dur=14), SCU(900, 655, 1.1, face="stern")], focus=560))
sc("You look back, once. A row of rifles, pointing at the enemy, and nobody behind them.",
   TR([DRIP(x=330, y=430, s=.5, dripAt=0, dur=30), DRIP(x=700, y=430, s=.5, dripAt=0, dur=30), DRIP(x=1070, y=430, s=.5, dripAt=0, dur=30)], blankets=True, focus=700))
sc("Now walk. Don't run. It's more than a mile of dark paths to the beach.",
   CO([YOU(700, 655, 1.1, face="worry", pose="walk", dx=-120, dxDur=6, flip=True)], time="night", trail=True, bubble={"text": "DON'T RUN", "x": 640, "y": 160, "at": "@don't"}, focus=640))
sc("Pop. You freeze. Pop, pop. It's coming from behind you. It's the empty trench, still fighting the war.",
   TR([DRIP(x=400, y=420, s=.72, fill0=1, at=.25), DRIP(x=920, y=420, s=.72, fill0=1, at=2.4), T("POP", x=640, fs=70, y=130, at=.25)], blankets=True, focus=520))
sc("You pass the cemetery. One sergeant said he thought of the men lying there, and would rather have stuck it out.",
   CO([R(CROSSES(4, "#a8a49a"), 560, 630, .9), YOU(1000, 655, 1.05, face="sad", flip=True)], time="night", focus=760))

# ---------------- LAST BOATS ----------------
ch("3:30 AM  ·  THE LAST BOATS", "3:30 AM: The last boats")
sc("Half past three. You're almost at the pier when the whole hill jumps. Engineers have fired the mines under a ridge called the Nek.",
   CO([R(BURST + '<g fill="#7a6048" stroke="#1a1a1a" stroke-width="4">' + "".join(f'<circle cx="{x}" cy="{y}" r="{q}"/>' for x, y, q in [(-330, 60, 50), (330, 60, 50), (-220, 76, 62), (220, 76, 62), (-110, 70, 56), (110, 70, 56), (0, 80, 66)]) + "</g>", 800, 250, .75, from_="@jumps"), YOU(540, 655, 1.1, face="shock")], time="night", shakeAt="@jumps", badge=["DEC 20, 1915", "3:30 AM"], focus=640))
sc("About seventy Turkish soldiers die up there, at the very end. It's the part of this night that's hard to call clever.",
   CO([R(CROSSES(3, "#a8a49a"), 640, 630, 1)], time="night", tents=False, focus=640))
sc("Every rifle on the Turkish side opens up, all along the ridge. At trenches with nobody in them.",
   TR([TURK(440, 640, 1.05, face="shock", pose="point"), TURK2(820, 640, 1.05, face="shock", pose="point"), T("NOBODY THERE", fs=70, y=140, at="@nobody")], shakeAt=.2, focus=640))
sc("You step onto a pier covered in blankets, and into a crowded barge. Your legs won't stop shaking.",
   SEAV([R(BARGE(9), 820, 560, .85), YOU(440, 600, .95, face="worry", shiver=1)], blankets=True, ships=2, focus=680))
sc("But somebody's missing. Fred Pollack, of the Thirteenth Battalion, is still up there. Asleep.",
   DUGOUT([R(SLEEPER, 640, 610, 1.15), T("Z Z Z", x=560, fs=70, y=300, at="@asleep", c="#f3efe6")], badge=["DEC 20, 1915", "PRIVATE POLLACK"], focus=560))
sc("He'd asked his mates to wake him. They checked the wrong dugout. It was empty, so they figured he'd gone.",
   DUGOUT([MATE(480, 655, 1.1, face="look"), MATE2(800, 655, 1.1, face="calm")], bubble={"text": "HE'S GONE AHEAD", "x": 640, "y": 160, "at": "@figured"}, focus=640))
sc("He wakes up, and it's silent. No voices, no boots. He walks through trench after trench. Nobody.",
   TR([POL(640, 655, 1.2, face="shock")], blankets=True, bubble={"text": "HELLO?", "x": 640, "y": 160, "at": "@nobody"}, focus=640))
sc("So he runs. All the way down to North Beach. And there, at the edge of the water, the very last men are climbing into a boat.",
   SEAV([R(BARGE(7), 860, 590, .75), POL(330, 655, 1.1, face="shock", pose="run", dx=170, dxDur=5)], pier=False, bubble={"text": "WAIT!", "x": 480, "y": 230, "at": "@there"}, focus=640))
sc("Four o'clock. Colonel John Paton, the commander of the rearguard, checks his watch. He'll wait ten more minutes, in case there's another Pollack.",
   SEAV([PAT(760, 660, 1.2, face="stern"), R(CLOCK(4, 0), 1010, 250, .8)], ships=2, badge=["DEC 20, 1915", "4:00 AM"], focus=860))
sc("Nobody comes. At ten past four, he steps aboard. Anzac Cove is empty.",
   PLAIN([T("0", fs=230, y=440, at="@empty"), T("MEN LEFT", fs=64, y=540, c="#f3efe6", at="@empty"), R(CLOCK(4, 10), 640, 150, .5)], "#22303a", badge=["DEC 20, 1915", "4:10 AM"], focus=640))

# ---------------- MORNING ----------------
ch("DECEMBER 20, MORNING  ·  NOBODY HOME", "December 20, morning: Nobody home")
sc("Behind you, the tins have run dry. The sun comes up on an empty hill.",
   TR([DRIP(x=640, y=410, s=.8, fill0=1, dripAt=99)], time="dawn", blankets=True, badge=["DEC 20, 1915", "SUNRISE"], focus=640))
sc("It takes a while for the Turks to be sure. Around quarter past seven, they're seen walking into your old trenches.",
   TR([TURK(480, 655, 1.1, face="look", pose="walk", enter="right"), TURK2(800, 655, 1.1, face="shock")], time="dawn", blankets=True, bubble={"text": "WHERE ARE THEY?", "x": 700, "y": 150}, focus=660))
sc("They find tents still standing, food on the tables, and a whole army gone.",
   CO([TURK(480, 655, 1.05, face="shock"), TURK2(780, 655, 1.05, face="shock")], time="dawn", focus=640))
sc("The generals had feared losing half the men. The number wounded at Anzac on that last night? Two.",
   PLAIN([T("FEARED: 50%", fs=64, y=200, at=.2, c="#ff6a5a"), T("2", fs=230, y=430, at="@two"), T("WOUNDED", fs=60, y=520, at="@two", c="#f3efe6")], "#22303a", focus=640))
sc("And the very next night, the weather breaks. If they'd waited one more day, General Birdwood said, three thousand men could've been trapped on the beach.",
   SEAV([], wreckpier=True, storm=3, ships=0, badge=["DEC 21, 1915", "THE NEXT NIGHT"], focus=440))
sc("In January, the last British soldiers leave the southern tip the same way. The campaign's over.",
   PLAIN([R(MAPG(("SUVLA", "ANZAC", "HELLES")))], "#3a7fa8", badge=["JAN 9, 1916", "THE END"], focus=600))
sc("It had cost about forty-four thousand Allied lives, and at least eighty-seven thousand Ottoman ones. The best-planned part of it was leaving.",
   CO([R(CROSSES(5), 640, 630, 1)], time="dusk", tents=False, focus=640))

# ---------------- AFTER ----------------
ch("AFTERWARDS  ·  THE TRIGGER FINGER", "Afterwards: The trigger finger")
sc("So, would you have survived? That last night, almost certainly. Ten thousand men, and two wounded. The danger was every day before it.",
   TR([YOU(640, 655, 1.2, face="happy"), T("YES", fs=130, y=170, at="@certainly")], time="dawn", badge=["1915", "THE ANSWER"], focus=640))
sc("Did the tins save them? Historians still argue. The long silences, the mist, and White's planning did most of the work.",
   V("office", [WHITE(440, 655, 1.15, face="calm"), R(TWOTINS, 860, 560, .9), T("?", x=860, fs=130, y=320, at="@argue")], time="day", focus=640))
sc("But William Scurry got a medal for them, and he was made a sergeant. Then he was sent to France.",
   PLAIN([SCU(470, 665, 1.35, face="happy"), R(MEDAL, 840, 380, 1.5)], "#4a5a4a", badge=["1916", "WILLIAM SCURRY"], focus=640))
sc("In 1916, he was studying a new kind of fuse when it went off. He lost the sight in one eye, and one finger.",
   V("hospital", [SCU(640, 655, 1.3, face="sad", look={"hat": None, "coat": "#8fa3b5"}), R('<path d="M-58 -30 L58 6 L54 24 L-60 -12Z" fill="#f7f3e6" stroke="#1a1a1a" stroke-width="4"/><rect x="2" y="-18" width="32" height="30" rx="6" fill="#f7f3e6" stroke="#1a1a1a" stroke-width="4"/>', 640, 369, 1)], time="day", badge=["1916", "FRANCE"], focus=640))
sc("His right index finger. The man who taught a rifle to fire without a finger had lost his trigger finger.",
   PLAIN([DRIP(fill0=1, dripAt=99, y=400, at="@trigger")], "#8a6a42", focus=640))
sc("He couldn't build models anymore. He tried growing fruit, until his eyesight stopped that too. He died in 1963, at sixty-eight.",
   V("fields", [R(APPLE, 360, 640, 1.1), OLD(640, 655, 1.15, face="calm"), R(APPLE, 950, 640, 1.1)], time="day", badge=["1963", "AUSTRALIA"], focus=640))
sc("And his little machine, two empty tins and a piece of string, is still the most famous trick of Gallipoli.",
   PLAIN([R(TWOTINS, 640, 440, 1.8)], "#4a3a32", focus=640))
sc("Would you have gone early, or stayed until the end? Tell me in the comments. And subscribe, for a new true story every day.",
   TR([YOU(640, 655, 1.2, face="look")], time="dusk", bubble={"text": "GO EARLY?", "x": 500, "y": 150}, bubble2={"text": "STAY?", "x": 790, "y": 280, "at": 2.4, "tail": "right"}, badge=["1915", "YOUR CHOICE"], focus=640))

# ---------- assemble ----------
def fix_from(v):
    for it in v["items"]:
        if "from_" in it: it["from"] = it.pop("from_")
    return v
chapters = []; n = 0
for e in S:
    if e[0] == "CH": chapters.append({"title": e[1], "yt_chapter": e[2], "scenes": []}); continue
    t, v = e; chapters[-1]["scenes"].append({"text": t, "v": fix_from(v)}); n += 1
ALL = [s for c in chapters for s in c["scenes"]]
def find(sub): return next(i for i, s in enumerate(ALL) if sub in s["text"])
def B(text, key=None, fx=None, v=None, offset=None):
    d = {"text": text, "prompt": None}
    if offset is not None: d["offset"] = offset
    if key: d["src"] = find(key)
    if v is not None: d["v"] = fix_from(v)
    if fx is not None: d["fx"] = fx
    return d
FS = "Subscribe: a new true story every day"
TAIL = "\n\nAnimated story based on historical accounts."
SUB = "\n\nSubscribe for a new true story every day."
TAGS = "\n\n#History #Gallipoli #WW1 #Shorts"
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))
D9 = lambda **kw: DRIP(**lk({"x": 640, "y": 345, "s": .62}, **kw))
shorts = [
 {"label": "2 TINS", "footer": FS, "rate": "+6%", "title": "2 Old Tins Kept This Rifle Firing After Every Soldier Had Left #Shorts",
  "description": "Gallipoli, December 1915: William Scurry, 20, hung an empty tin from a rifle's trigger and let water drip into it, so the trench kept shooting after the last men had gone. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("two old tins and some string.", v=PLAIN([R(TWOTINS, 640, 405, 1.08), SO("2 OLD TINS", y=200)], "#4a3a32", focus=640)),
             B("Gallipoli, December 1915. The last soldiers have to leave their trenches without the enemy noticing.", "And every night, after dark", fx=800),
             B("But if the shooting stops, the Turks will know. So William Scurry hangs an empty tin from a rifle's trigger.", v=PLAIN([D9(dripAt=99)], "#8a6a42", focus=640)),
             B("Above it goes another tin, full of water, with a tiny hole. Drip. Drip. Drip.", v=PLAIN([D9(dripAt=1, dur=8)], "#8a6a42", focus=640)),
             B("When the bottom tin's heavy enough, the rifle fires.", v=PLAIN([D9(fill0=.8, dur=12, at=1.9), T("BANG!", fs=54, y=200, at=1.9)], "#8a6a42", focus=640)),
             B("So the last men walked away, and behind them, the empty trench kept shooting.", "Now walk. Don't run", fx=620),
             B("It's one of the most famous tricks of the war. And all it took was", "Remember one thing")]},
 {"label": "5 YARDS", "footer": FS, "rate": "+5%", "title": "You're One of the Last 37 Men in the Trench. The Enemy Is 5 Yards Away #Shorts",
  "description": "Lone Pine, Gallipoli, December 20, 1915, 2:40 AM: the last 37 men slipped out of trenches that were, in places, five yards from the enemy. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("only thirty-seven of you.", v=TR([YOU(640, 655, 1.25, face="shock"), SO("37 MEN", fs=64, y=170)], blankets=True, focus=640)),
             B("Lone Pine, Gallipoli, 1915. It's half past two in the morning. Two weeks ago, forty-one thousand men held these hills.", "For hours, thousands", fx=760),
             B("In places, the enemy's trench is five yards away. That's the length of a car.", "The enemy's so close"),
             B("Your boots are wrapped in blankets. You can't cough. You can't even drop a cup.", "They've wrapped their boots", fx=680),
             B("Do you run for the boats, or walk? You walk. One loud step, and they'll know.", "Now walk. Don't run", fx=620),
             B("Two forty. You turn around, and go. And behind a wall of sandbags, an army still has no idea that there are", "Two forty in the morning")]},
 # standalone inserted here (index 2)
 {"label": "LEFT BEHIND", "footer": FS, "rate": "+6%", "title": "He Overslept, and 10,000 Soldiers Left Gallipoli Without Him #Shorts",
  "description": "December 20, 1915: Private Fred Pollack asked his mates to wake him for the secret evacuation of Anzac Cove. They checked the wrong dugout. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("without him.", v=DUGOUT([R(SLEEPER, 722, 520, .95), T("Z Z Z", fs=54, y=290, at=0, c="#f3efe6"), SO("OVERSLEPT", y=190, fs=44)], focus=640)),
             B("December 1915. The last ten thousand soldiers at Anzac Cove are sneaking away in the middle of the night.", "And every night, after dark", fx=800),
             B("Fred Pollack gets permission to take a nap. He asks his mates to wake him up.", v=DUGOUT([POL(540, 655, 1.1, face="sleep"), MATE(760, 655, 1.1, face="happy")], bubble={"text": "WAKE ME UP", "x": 620, "y": 190, "at": 1.5}, focus=640)),
             B("They check the wrong dugout. It's empty. So they figure he's already on the beach.", "He'd asked his mates", fx=500),
             B("He wakes up. No voices. No footsteps. He walks through trench after trench. Nobody.", "He wakes up, and it's silent"),
             B("So he runs for the sea, and makes it onto one of the last boats.", "So he runs. All the way", fx=520),
             B("A few minutes more, and the whole army would've been gone", "But somebody's missing")]},
 {"label": "CRICKET", "footer": FS, "rate": "+6%", "title": "They Played Cricket Under Shellfire to Hide 36,000 Men Leaving #Shorts",
  "description": "Shell Green, Gallipoli, December 17, 1915: with shells passing overhead, soldiers played cricket so the enemy would think nothing had changed. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a game of cricket.", v=CO([R(CRK, 600, 600, 1.15), SO("CRICKET", y=180, fs=56)], tents=False, focus=640)),
             B("Gallipoli, December 1915. Thirty-six thousand men have to disappear, and the enemy's watching from the hills.", "Your whole world", fx=640),
             B("So the plan has one rule. Everything must look normal.", "White has one rule"),
             B("On December seventeenth, an Australian major picks up a bat, on the only flat ground they've got.", "The batsman's a major", fx=590),
             B("Shells fly right over the players. They keep going for a few minutes, until it gets too dangerous.", "There's no safe place", fx=700),
             B("Three nights later, the army was gone. On the last night at Anzac, two men were wounded.", v=PLAIN([T("36,000 GONE", fs=44, y=290, at=.2), T("2 WOUNDED", fs=50, y=390, at=3.2, c="#f3efe6")], "#22303a", focus=640)),
             B("The enemy had been fooled by silence, by empty tents, and by", "December seventeenth. Somebody")]},
 {"label": "THE NOTE", "footer": FS, "rate": "+6%", "title": "Found in an Empty Trench: Dinner for 4 and a Note From the Enemy #Shorts",
  "description": "Gallipoli, December 1915: before slipping away at night, one soldier laid a table for four, and another left a note for the Turks. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("dinner for four.", v=DUGOUT([I("table", x=640, y=440, w=380), R(PLATE(-190) + PLATE(-64, "#e2c084") + PLATE(64) + PLATE(190, "#e8c14a"), 640, 428, .72), R(TIN(84, 100, lab="JAM"), 640, 410, 1), SO("DINNER FOR 4", y=200, fs=40)], focus=640)),
             B("Gallipoli, 1915. The Australians are leaving in secret. And one soldier lays the table in his dugout.", "One soldier lays the table", fx=330),
             B("Jam, beef, biscuits, cheese. And a friendly message: no booby traps.", "One soldier lays the table", fx=680),
             B("It's not quite true. He's mixed gunpowder into the tobacco.", v=DUGOUT([MATE(640, 655, 1.3, face="happy")], bubble={"text": "HEH HEH", "x": 640, "y": 200, "at": 1.6}, focus=640)),
             B("Another man pins up a note. You didn't push us off, Jacko. We just left.", v=TR([R(NOTE, 640, 390, .78)], focus=640)),
             B("The next morning, Turkish soldiers walked into empty trenches. A whole army had gone, and left them", "It takes a while for the Turks")]},
]

EP = {
 "slug": "gallipoli-1915",
 "title": "The Last Night at Gallipoli, 1915",
 "title_yt": "The Last Night at Gallipoli, 1915: Would You Have Survived?",
 "description": "December 19-20, 1915. Forty-one thousand men once held the hills above Anzac Cove. Tonight there are ten thousand left, then two thousand, then thirty-seven. You're one of the last, with blankets around your boots and the enemy five yards away. This is how an army vanished in one night, with silence, a game of cricket, and two empty tins.\n\n{CHAPTERS}\n\nSources: C. E. W. Bean, Official History of Australia in the War of 1914-1918, vol. II, ch. XXXI \"The Final Stage\"; Australian War Memorial, articles on the preliminary and final stages of the evacuation (battalion war diaries) and the William Scurry case study; Anzac Portal, Department of Veterans' Affairs, \"Evacuation from Gallipoli 1915\"; NZHistory, \"The end of the campaign\" and \"Drip rifle\"; letters of John Monash (AWM); The Strategist, \"Twelve days at Anzac\"; Libraries ACT (Fred Pollack); cricket.com.au (Shell Green, 1915).\n\nHistorians disagree on how much the self-firing rifles mattered; the silences, the weather and Brudenell White's plan did most of the work. Numbers for men present and for casualties vary a little between sources. The main character is fictional; the named people are real. Told with restraint.\n\nAnimated story: visuals and narration are computer-generated, based on historical accounts.\n\n#History #Gallipoli #WW1",
 "tags": ["gallipoli", "anzac cove", "gallipoli evacuation", "drip rifle", "william scurry", "ww1", "world war 1", "ww1 history", "anzac", "lone pine", "great escape", "military history", "1915", "would you survive", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "5 YARDS\nAWAY",
 "thumb_scene": None, "thumb_t": 2, "thumb_dx": 300,
 "title_card": {"after_scene": 5, "lines": ["THE LAST NIGHT AT GALLIPOLI", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("The enemy's so close")
THUMB = TR([TURK(740, 372, 1.25, face="look"), TURK2(1150, 372, 1.25, face="look"), R('<g fill="#cdb98c" stroke="#1a1a1a" stroke-width="4">' + "".join(f'<rect x="{-40+i*112}" y="{250+q*44}" width="116" height="46" rx="18"/>' for q in (0, 1, 2) for i in range(13)) + '</g>'), YOU(945, 760, 1.7, face="shock")], time="dusk")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-19-gallipoli-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk}
        exec(open(STAND).read(), ns)
        shorts.insert(2, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

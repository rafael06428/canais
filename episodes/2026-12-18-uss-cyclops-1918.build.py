import json, os, sys, math
# 24 Hours on the USS Cyclops, 1918. The Navy collier that vanished after Barbados, 4 March 1918 (306 aboard, Navy figure; other counts 309).
# Structure: every port is a door. Whoever steps off lives.
# Sources: NHHC (DANFS "Cyclops"; H-Gram 016-4); Conrad A. Nervig, "The Cyclops Mystery", USNI Proceedings, July 1969; Wikipedia "Conrad A. Nervig" (first Film Editing Oscar); USNI Naval History (Aug 2020,
# Oct 2021); Capt. L. B. Brennan, navyhistory.org (2013); National Archives, The Unwritten Record (2021); HISTORY (Natasha Frost); doughboy.org
# "Sailors of the USS Cyclops"; NUMA (1983 search); Fox News / M. Barrash (2018). Research notes: agent/research/uss-cyclops-1918.md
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

# "you": a young fireman, third class (fictional), dungaree blue
YOU = mk("you18", {})
MATE = mk("bluej", {"coat": "#6f8294", "hair": "#2a2018"})
JACK = mk("bluej", {})
WOR = mk("worley", {"coat": "#1d2f4f", "hat": "peak", "hatc": "#1d2f4f", "long": 1, "cuffs": "#e2bd4e"})   # in uniform
WORN = mk("worley", {"long": 1, "cuffs": "#8a8272"})                                                          # long underwear and derby
NERV = mk("worsley", {"coat": "#22385c", "hatc": "#22385c", "beard": 0, "hair": "#6b4a2a", "cuffs": "#e2bd4e", "long": 1})
FORB = mk("worsley", {"coat": "#22385c", "hatc": "#22385c", "beard": 0, "hair": "#2a2018", "cuffs": "#e2bd4e", "long": 1})
PAGE = mk("worsley", {"coat": "#22385c", "hatc": "#22385c", "beard": 0, "hair": "#b8864a", "cuffs": "#e2bd4e", "long": 1, "glasses": 1})
GOTT = mk("owner", {"coat": "#4a4a52", "hat": "fedora", "hatc": "#d8ccb0"})
CONS = mk("owner", {"coat": "#e0d6bc", "hat": "fedora", "hatc": "#e8dfc8", "tie": "#2a4a6a", "glasses": 0})
BOY = mk("modern", {"coat": "#e8e0c8", "hair": "#b8864a", "tie": "#2f5d8c"})
DOCK = mk("modern", {"coat": "#c8b088", "hair": "#1f1a14", "hat": "brim", "hatc": "#d8c48e"})
MOM = mk("woman18", {})
FDR = mk("owner", {"coat": "#2a2a34", "tie": "#7a1f1f", "hair": "#4a3626", "glasses": 1})
BARR = mk("modern", {"coat": "#3a4a5a", "hair": "#9a9a9a", "glasses": 1})

ORE = ('<g stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round"><path d="M-120 30 L-96 -50 L-30 -92 L60 -78 L118 -18 L98 46 L10 66 L-80 58Z" fill="#2c2b30"/>'
       '<path d="M-96 -50 L-20 -24 L60 -78 M-20 -24 L10 66 M-20 -24 L118 -18" stroke="#55535c" stroke-width="5" fill="none"/><path d="M-70 -40 L-34 -62 M34 -50 L62 -36" stroke="#a8a4b4" stroke-width="6" stroke-linecap="round"/></g>')
COALP = '<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{x-34} {y+18} L{x-20} {y-22} L{x+16} {y-28} L{x+36} {y+6} L{x+10} {y+24}Z" fill="{c}"/>' for x, y, c in [(-90, 0, "#26262a"), (-30, 4, "#33333a"), (34, 0, "#26262a"), (92, 4, "#33333a"), (-60, -40, "#33333a"), (4, -44, "#26262a"), (62, -38, "#2c2c32"), (0, -84, "#33333a")]) + '</g>'
REEL = ('<g stroke="#1a1a1a" stroke-width="5"><circle r="110" fill="#8a929a"/><circle r="16" fill="#2a2a30"/>' + ''.join(f'<circle cx="{62*math.cos(a):.0f}" cy="{62*math.sin(a):.0f}" r="26" fill="#2a2a30"/>' for a in [i*math.pi*2/5 for i in range(5)]) + '<path d="M96 54 Q150 120 240 96" fill="none" stroke-width="30"/><path d="M96 54 Q150 120 240 96" fill="none" stroke="#f3efe6" stroke-width="8" stroke-dasharray="10 10"/></g>')
def HOLD(fill, c="#2c2b30", y=0):   # cross-section of one hold: fill 0-1
    h = 230 * fill
    top = ''.join(f' L{-190 + i * 38} {110 - h - (18 if i % 2 else 0) - 26 * math.sin(i / 10 * math.pi):.0f}' for i in range(11))
    return (f'<g stroke="#1a1a1a" stroke-width="6"><path d="M-210 -140 L-210 80 Q-206 120 -170 124 L170 124 Q206 120 210 80 L210 -140" fill="#8a96a0"/>'
            f'<path d="M-190 110{top} L190 110Z" fill="{c}" stroke-width="4"/><path d="M-230 -140 L-120 -140 M120 -140 L230 -140" stroke-width="12"/></g>')
SHOVEL = '<g stroke="#1a1a1a" stroke-width="5"><path d="M0 0 L0 -170" stroke="#7a4e2d" stroke-width="13"/><path d="M-26 -180 L26 -180" stroke="#7a4e2d" stroke-width="13"/><path d="M-38 0 L38 0 L32 72 Q0 96 -32 72Z" fill="#8a9098"/></g>'
CYL = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-130" y="-230" width="260" height="230" rx="16" fill="#7a828a"/><rect x="-150" y="-264" width="300" height="42" rx="8" fill="#5a626a"/><rect x="-24" y="0" width="48" height="90" fill="#b8bec4"/>'
       '<path d="M-110 -180 L110 -180 M-110 -60 L110 -60" stroke="#5a626a" stroke-width="10"/><path d="M-30 -264 L-6 -212 L-34 -160 L10 -110 L-12 -50 L22 -6" fill="none" stroke="#0e0e10" stroke-width="13"/><path d="M-30 -264 L-6 -212 L-34 -160 L10 -110 L-12 -50 L22 -6" fill="none" stroke="#ff8a2a" stroke-width="4"/></g>')
DERBY = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-130 0 Q0 -34 130 0 Q110 28 0 14 Q-110 28 -130 0Z" fill="#1f1f24"/><path d="M-80 -8 Q-86 -124 0 -126 Q86 -124 80 -8 Q0 -30 -80 -8Z" fill="#2a2a30"/><path d="M-80 -20 Q0 -44 80 -20 L80 -4 Q0 -28 -80 -4Z" fill="#6a5a4a" stroke-width="3"/></g>'
CANE = '<g stroke="#1a1a1a" stroke-width="4"><path d="M0 0 L0 -120 Q0 -150 24 -150 Q44 -148 42 -126" fill="none" stroke="#1a1a1a" stroke-width="15"/><path d="M0 0 L0 -120 Q0 -150 24 -150 Q44 -148 42 -126" fill="none" stroke="#8a5a32" stroke-width="8"/></g>'
SUGAR = '<path d="M820 432 Q840 300 890 210 Q930 150 970 214 Q1010 310 1030 400 Q1090 340 1150 420 L1180 432Z" fill="#5a6a56" stroke="#1a1a1a" stroke-width="5"/><path d="M890 240 Q920 190 950 220" stroke="#7a8a72" stroke-width="7" fill="none"/>'
TRUNK = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-70" y="-74" width="140" height="74" rx="6" fill="#7a5232"/><path d="M-70 -44 L70 -44 M-40 -74 L-40 0 M40 -74 L40 0" stroke="#c9a54a" stroke-width="6"/></g>'
BAG = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-46 0 L-56 -84 Q0 -100 56 -84 L46 0Z" fill="#8a8a6a"/><path d="M-30 -90 L-20 -118 L20 -118 L30 -90" fill="#8a8a6a"/><path d="M-32 -92 L32 -92" stroke="#5a4a2a" stroke-width="8"/></g>'
BARS = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<path d="M{x} -300 L{x} 0" stroke="#1a1a1a" stroke-width="18"/><path d="M{x} -300 L{x} 0" stroke="#7a828a" stroke-width="10"/>' for x in range(-160, 161, 64)) + '<path d="M-190 -300 L190 -300 M-190 0 L190 0" stroke-width="20" stroke="#4a5258"/></g>'
OCT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="' + ' '.join(f'M{a * 40} 40 Q{a * 120} {150 + abs(a) * 10} {a * 130} {20 - abs(a) * 30} Q{a * 136} {-60 - abs(a) * 10} {a * 108} {-70}' for a in (-3, -2, -1, 1, 2, 3)) + '" fill="none" stroke="#1a1a1a" stroke-width="40" stroke-linecap="round"/><path d="' + ' '.join(f'M{a * 40} 40 Q{a * 120} {150 + abs(a) * 10} {a * 130} {20 - abs(a) * 30} Q{a * 136} {-60 - abs(a) * 10} {a * 108} {-70}' for a in (-3, -2, -1, 1, 2, 3)) + '" fill="none" stroke="#8a3a5a" stroke-width="30" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="130" ry="120" fill="#a84a6a"/><circle cx="-44" cy="10" r="24" fill="#fff"/><circle cx="44" cy="10" r="24" fill="#fff"/><circle cx="-40" cy="14" r="10" fill="#1a1a1a"/><circle cx="48" cy="14" r="10" fill="#1a1a1a"/></g>')
BUOY = '<g><circle r="90" fill="none" stroke="#1a1a1a" stroke-width="52"/><circle r="90" fill="none" stroke="#f3efe6" stroke-width="42"/>' + ''.join(f'<path d="M{69*math.cos(a-.28):.0f} {69*math.sin(a-.28):.0f} A69 69 0 0 1 {69*math.cos(a+.28):.0f} {69*math.sin(a+.28):.0f} L{111*math.cos(a+.28):.0f} {111*math.sin(a+.28):.0f} A111 111 0 0 0 {111*math.cos(a-.28):.0f} {111*math.sin(a-.28):.0f}Z" fill="#b8322a"/>' for a in (math.pi/4, 3*math.pi/4, 5*math.pi/4, 7*math.pi/4)) + '</g>'
ENV = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-230" y="-130" width="460" height="260" fill="#e8dcc0"/><rect x="150" y="-112" width="60" height="70" fill="#8a2a2a" stroke-width="3"/><path d="M-200 -90 L-40 -90 M-200 -64 L-80 -64" stroke="#8a7a5a" stroke-width="5"/>'
       '<path d="M-130 10 L60 10 M-130 40 L20 40" stroke="#5a4a3a" stroke-width="6"/><g transform="rotate(-9)"><rect x="-190" y="34" width="330" height="70" fill="none" stroke="#b8322a" stroke-width="7"/><text x="-25" y="84" text-anchor="middle" font-size="42" font-weight="900" fill="#b8322a" stroke="none">SHIP MISSING</text></g></g>')
IBEAM = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-260 -90 L260 -90 L260 -54 L34 -54 L34 54 L260 54 L260 90 L-260 90 L-260 54 L-34 54 L-34 -54 L-260 -54Z" fill="#8a929a"/>'
         + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.6:.0f}" fill="#8a4a22" stroke-width="3"/>' for x, y, r in [(-200, -72, 26), (-110, 70, 34), (6, 4, 26), (90, -74, 30), (190, 72, 28), (-10, -40, 16), (-14, 40, 18)]) + '</g>')
LOADL = '<g><rect x="-250" y="-170" width="500" height="200" fill="#3a3f48" stroke="#1a1a1a" stroke-width="5"/><rect x="-250" y="-20" width="500" height="220" fill="#8a3a2a" stroke="#1a1a1a" stroke-width="5"/><circle cx="0" cy="40" r="62" fill="none" stroke="#f3efe6" stroke-width="12"/><path d="M-110 40 L110 40" stroke="#f3efe6" stroke-width="12"/></g>'
SEAB = lambda y, c="#3a8fbf", o=.82: f'<path d="M-20 {y} q40 -14 80 0 ' + 't80 0 ' * 16 + f'L1320 740 L-20 740Z" fill="{c}" opacity="{o}" stroke="#d6eef8" stroke-width="5"/>'
HULKS = '<g opacity=".9" transform="rotate(-7)"><path d="M-330 -40 L-300 50 L280 50 L330 -70 L250 -60 L240 -40Z" fill="#2a4a5a" stroke="#14303e" stroke-width="6"/>' + ''.join(f'<path d="M{x-20} -40 L{x-8} -170 L{x+8} -170 L{x+20} -40 M{x-15} -80 L{x+12} -120" stroke="#14303e" stroke-width="10" fill="none"/>' for x in (-190, -110, -30, 50, 130)) + '<path d="M-200 -170 L60 -170" stroke="#14303e" stroke-width="11"/></g>'

def MAP(stage=1, tri=False, q=False, search=False, pins=()):
    # Atlantic: US east coast top-left, Caribbean arc, Brazil bottom-right
    pts = {"NORFOLK": (330, 170, "end", -16, 8), "BALTIMORE": (350, 110, "end", -16, 2), "BARBADOS": (640, 372, "start", 20, 10), "BAHIA": (1010, 560, "end", -20, 10), "RIO": (930, 660, "end", -18, 0)}
    o = ('<rect width="1280" height="720" fill="#3a7fa8"/><g fill="#d9c99a" stroke="#1a1a1a" stroke-width="5"><path d="M-20 -20 L520 -20 L440 50 L372 100 L356 150 L344 190 L290 236 L262 280 L270 330 L246 336 L228 284 L150 280 L60 300 L-20 290Z"/>'
         '<path d="M-20 400 L60 430 L150 470 L240 520 L300 480 L420 450 L520 440 L610 450 L700 500 L820 520 L960 520 L1010 560 L980 620 L930 660 L880 740 L-20 740Z"/><path d="M300 372 Q350 348 420 372 L440 386 L330 384Z"/><path d="M460 384 L530 380 L540 400 L464 402Z"/></g>'
         '<g fill="#d9c99a" stroke="#1a1a1a" stroke-width="3">' + ''.join(f'<circle cx="{x}" cy="{y}" r="7"/>' for x, y in [(566, 392), (588, 400), (604, 414), (612, 430)]) + '</g>')
    lab = lambda x, y, t, a="start", fs=26, c="#f3efe6": f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="7" paint-order="stroke">{t}</text>'
    if tri: o += '<path d="M300 320 L610 150 L520 380Z" fill="#b8322a" opacity=".45" stroke="#b8322a" stroke-width="6"/>' + lab(486, 278, "BERMUDA", "middle", 24) + lab(486, 306, "TRIANGLE", "middle", 24)
    if stage == 1: o += '<path d="M346 180 Q640 260 1000 470 Q1060 560 950 660" stroke="#f3efe6" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 2: o += '<path d="M950 660 Q1070 600 1020 556 Q1060 470 900 420 Q760 360 650 370" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 3: o += '<path d="M636 366 Q600 250 480 190 Q420 140 366 120" stroke="#b8322a" stroke-width="8" fill="none" stroke-dasharray="6 14"/>'
    for n_, (x, y, a, dx, dy) in pts.items():
        if n_ == "BALTIMORE" and stage == 1: continue
        if n_ == "NORFOLK" and stage > 1: continue
        o += f'<circle cx="{x}" cy="{y}" r="11" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>' + lab(x + dx, y + dy, n_, a)
    if q: o += lab(560, 240, "?", "middle", 120, "#e8c14a")
    if search: o += ''.join(f'<circle cx="{x}" cy="{y}" r="34" fill="none" stroke="#f3efe6" stroke-width="5"/><path d="M{x+24} {y+24} l24 26" stroke="#f3efe6" stroke-width="8"/>' for x, y in [(600, 280), (500, 200), (420, 150)])
    return o
CYC = lambda x=640, y=470, s=1, **kw: I("collier", x=x, y=y, s=s, **kw)
def SEA(items=(), **kw): return V("sea", items, **lk({"time": "day", "horizon": 430}, **kw))
DECK = lambda items=(), **kw: V("cdeck", items, **lk({"time": "day"}, **kw))
BRIDGE = lambda items=(), **kw: V("cbridge", items, **lk({"time": "night"}, **kw))
FIREROOM = lambda items=(), **kw: V("engine", items, **kw)
RIO = lambda items=(), **kw: V("tropic", [R(SUGAR)] + list(items), **lk({"time": "day"}, **kw))
PLAIN = lambda items=(), c="#1e2a3a", **kw: V("plain", items, color=c, **kw)
def BIG(a, b=None, c="#1e2a3a", fs=120, fs2=60, at2=None, **kw):
    it = [T(a, fs=fs, y=310 if b else 360, at=.2)]
    if b: it.append(T(b, fs=fs2, y=430, c="#e8c14a", at=at2 or .8))
    return PLAIN(it, c, **lk({"focus": 640}, **kw))
NEWS = lambda title, sub, fs=36: I("paper", x=640, y=330, title=title, sub=sub, fs=fs, at=.2, s=1.2)

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("March fourth, 1918. A Navy ship longer than a football field and a half steams out of Barbados, and vanishes.",
   SEA([CYC(560, 480, .95, waterY=500, dx=160, dxDur=8)], badge=["MARCH 4, 1918", "BARBADOS"], focus=640))
sc("Three hundred and six people. No distress call. No lifeboat. Not one floating plank, ever.",
   SEA([I("count", to=306, fs=130, y=260, at=.1, dur=1.2), T("NO TRACE", fs=64, y=380, c="#e8c14a", at="@plank")], time="grey", focus=640))
sc("You're on board. And at every port on this voyage, there's a moment when you could still walk off.",
   DECK([YOU(640, 655, 1.2, face="worry")], focus=640))
sc("Remember one thing. A small black rock, about three times heavier than coal.",
   PLAIN([R(ORE, 640, 380, 2)], "#4a3a32", focus=640))
sc("By the end, you'll know which men got off in time, and whether you'd have been one of them.",
   SEA([CYC(640, 480, .95, waterY=500, lights=True, rock=1)], time="dusk", focus=700))

# ---------------- NORFOLK ----------------
ch("JANUARY 8, 1918  ·  NORFOLK", "January 8: Norfolk")
sc("January eighth. Norfolk, Virginia. America's been at war for nine months, and there's ice in the harbor.",
   V("halifax", [CYC(640, 440, .8, waterY=460)], time="grey", fx=["snow"], snow=True, badge=["JAN 8, 1918", "NORFOLK, VIRGINIA"], focus=640))
sc("You're nineteen. Last year you worked in a textile mill in Tennessee. Now you're a fireman, third class.",
   DECK([YOU(640, 655, 1.15, face="happy")], time="grey", bubble={"text": "FIREMAN?", "x": 640, "y": 190}, focus=640))
sc("On a steamship, a fireman doesn't put fires out. He feeds them. One shovel of coal after another, four hours at a time.",
   FIREROOM([YOU(560, 650, 1.1, face="stern"), R(SHOVEL, 690, 560, 1), R(COALP, 900, 640, .9)], focus=620))
sc("Your ship is the Cyclops. Five hundred and forty-two feet long, with a forest of steel towers for moving coal.",
   SEA([CYC(640, 490, 1.15, waterY=515, name="CYCLOPS"), T("542 FEET", fs=70, y=150, at="@five")], time="grey", focus=700))
sc("She's a collier. A floating coal mine, the newspapers say. Nearly ten thousand tons of it, bound for British warships off Brazil.",
   PLAIN([R(HOLD(.95, "#26262a"), 640, 390, 1.35), T("10,000 TONS", fs=70, y=130, at="@ten")], "#3a6f8a", focus=640))
sc("Her captain is George Worley. Gruff, loud, and already famous for the way he curses his crew.",
   DECK([WOR(520, 655, 1.2, face="stern", pose="point"), MATE(860, 655, .95, face="worry")], time="grey", bubble={"text": "MOVE!", "x": 520, "y": 160}, focus=620))

# ---------------- HEADING SOUTH ----------------
ch("JANUARY 1918  ·  HEADING SOUTH", "January: Heading south")
sc("The first strange thing is a sound. One night, a young officer named Conrad Nervig hears metal grinding on metal.",
   DECK([NERV(640, 655, 1.15, face="look")], time="night", bubble={"text": "CREEEAK", "x": 900, "y": 220, "tail": "left"}, badge=["JANUARY 1918", "THE ATLANTIC"], focus=700))
sc("He looks down the long deck. The middle of the ship is rising and falling. The whole hull is bending with the waves.",
   SEA([CYC(640, 480, 1.1, waterY=520, flex=3.2, lights=True)], time="night", focus=640))
sc("He reports it to the captain. Worley just shrugs. Son, she'll last as long as we do.",
   BRIDGE([WOR(480, 650, 1.15, face="calm"), NERV(800, 650, 1.05, face="shock")], bubble={"text": "SHE'LL LAST", "x": 480, "y": 170, "at": "@son"}, focus=640))
sc("Then, five days out, the captain argues with his second in command, Lieutenant Forbes. He locks him in his own cabin.",
   V("room", [I("door", x=640, y=600, s=1.15, locked=True), WOR(960, 650, 1.05, face="stern", flip=True)], wall="#8a9098", winX=120, time="day", bubble={"text": "UNDER ARREST!", "x": 900, "y": 150}, focus=740))
sc("Remember Forbes. He may be the one man aboard who really knows how to load this ship.",
   PLAIN([FORB(640, 660, 1.3, face="sad"), R(BARS, 640, 620, 1.3)], "#4a5258", focus=640))
sc("And the nights get stranger. In the middle of the watch, the captain climbs up to the bridge to chat.",
   BRIDGE([NERV(800, 650, 1.05, face="shock"), WORN(440, 650, 1.1, face="happy", enter="left")], focus=620))
sc("He's wearing long wool underwear, a derby hat, and carrying a cane. He stays two hours, telling stories. Then he does it again.",
   BRIDGE([WORN(600, 655, 1.35, face="happy"), R(CANE, 690, 650, 1.1)], bubble={"text": "NICE NIGHT!", "x": 640, "y": 130}, focus=630))
sc("Near Brazil, his officers tell him the course is wrong. He overrules them, and misses the harbor by forty-eight miles.",
   BRIDGE([WOR(430, 650, 1.1, face="stern", pose="point"), NERV(860, 650, 1, face="worry"), T("48 MILES OFF", fs=76, y=180, at="@forty-eight")], time="day", focus=640))
sc("Then, down where you work, a cylinder on the right-hand engine blows. From now on, the Cyclops has one working engine.",
   FIREROOM([R(CYL, 640, 520, 1.25), YOU(1010, 650, .95, face="shock"), T("1 ENGINE LEFT", fs=64, y=120, at="@one")], fires=False, focus=660))

# ---------------- RIO ----------------
ch("JANUARY 28  ·  RIO DE JANEIRO", "January 28: Rio de Janeiro")
sc("January twenty-eighth. Rio de Janeiro. Warm rain, green mountains, and the first door out of this story.",
   RIO([CYC(420, 470, .62, waterY=482), YOU(760, 655, 1, face="happy")], badge=["JAN 28, 1918", "RIO DE JANEIRO"], focus=740))
sc("The coal comes out. And in its place, down the chutes, comes the black rock. Manganese ore, to harden steel for the war.",
   PLAIN([R(HOLD(.42), 640, 400, 1.5), R(ORE, 640, 130, .55)], "#3a6f8a", focus=640))
sc("It's so dense that the holds look half empty. But they're not. Look at the scales.",
   PLAIN([R(HOLD(.95, "#26262a"), 350, 360, 1.05), R(HOLD(.4), 930, 360, 1.05), T("COAL", x=350, fs=60, y=170, at=.2), T("ORE", x=930, fs=60, y=170, at=.5, c="#e8c14a"), T("SAME WEIGHT", fs=64, y=580, at="@scales")], "#3a6f8a", focus=640))
sc("Ten thousand eight hundred tons. One estimate says her safe limit was eight thousand.",
   PLAIN([I("count", to=10800, fs=120, y=280, at=.1, dur=1.4, post=" TONS"), T("LIMIT: 8,000", fs=66, y=420, c="#ff6a5a", at="@eight")], focus=640))
sc("She's never carried this cargo before. And the officer who'd know how to spread the weight is still shut in his cabin.",
   DECK([DOCK(380, 655, 1, face="worry"), JACK(640, 655, 1, face="worry"), DOCK(900, 655, 1, face="look")], bubble={"text": "HOW MUCH MORE?", "x": 640, "y": 170}, focus=640))
sc("During the loading, someone turns an engine over without warning. A small boat is dragged into the propeller. A sailor drowns.",
   RIO([I("longboat", x=640, y=570, s=.8, n=0, sail=False), CYC(260, 470, .6, waterY=482)], time="grey", focus=640))
sc("Navy inspectors look at the cracked engine. Their advice? Go home, and fix it there.",
   FIREROOM([R(CYL, 420, 540, 1), WOR(740, 650, 1.05, face="stern"), NERV(980, 650, 1, face="look")], fires=False, bubble={"text": "FIX IT AT HOME", "x": 900, "y": 160}, focus=800))
sc("Now, the door. Nervig gets orders to transfer to another ship. The captain tries to stop it, and fails.",
   RIO([NERV(700, 655, 1.15, face="happy"), R(BAG, 820, 655, .9), CYC(300, 470, .62, waterY=482)], focus=760))
sc("He walks off the Cyclops with his bag in his hand, and feels relieved. It's the best decision of his life, and he doesn't know it yet.",
   RIO([NERV(660, 655, 1.15, face="happy", pose="walk", dx=240, dxDur=7), CYC(280, 470, .6, waterY=482)], time="dusk", focus=800))
sc("Others walk on. The American consul general, Alfred Gottschalk, going home. Sick sailors. Prisoners, headed for jail.",
   RIO([GOTT(470, 655, 1.1, face="happy"), R(TRUNK, 600, 655, .8), JACK(760, 655, 1, face="sad"), JACK(920, 655, 1, face="worry", look={"hat": None, "coat": "#8a8a8a"})], focus=620))
sc("Your choice. You've got a cough, and the Navy has a hospital ashore. Report sick, and stay? Or go home with your friends?",
   RIO([YOU(640, 655, 1.2, face="worry")], bubble={"text": "STAY?", "x": 480, "y": 170, "at": "@stay"}, bubble2={"text": "GO HOME?", "x": 800, "y": 290, "at": "@home", "tail": "right"}, focus=640))
sc("Home is less than a month away. You stay on board.",
   DECK([YOU(540, 655, 1.1, face="happy"), MATE(760, 655, 1.1, face="happy")], time="dusk", focus=650))

# ---------------- BAHIA ----------------
ch("FEBRUARY 20  ·  BAHIA", "February 20: Bahia")
sc("Four days later, the Cyclops stops at Bahia, farther up the coast. And who's in the harbor? Nervig, on his new ship.",
   V("tropic", [CYC(560, 480, .8, waterY=500)], time="day", badge=["FEB 20, 1918", "BAHIA, BRAZIL"], focus=640))
sc("He notices something odd. She's coming from the north. But Rio is to the south. Has the captain got lost again?",
   PLAIN([R(MAP(2)), I("compass", x=1130, y=260, s=.75, dead=True)], "#3a7fa8", focus=1000))
sc("His best friend, the paymaster Carroll Page, comes over to say goodbye. Nervig remembers the words for fifty years.",
   V("tropic", [PAGE(520, 655, 1.15, face="calm"), NERV(800, 655, 1.15, face="happy")], time="dusk", focus=660))
sc("Goodbye, old man. And God bless you. Then Page goes back to the Cyclops.",
   V("tropic", [PAGE(640, 655, 1.15, face="calm", pose="wave")], time="dusk", bubble={"text": "GOD BLESS YOU", "x": 640, "y": 170}, focus=640))
sc("At sunset, you steam out for Baltimore. No more stops. At least, that's the plan.",
   SEA([CYC(560, 480, .95, waterY=506, dx=180, dxDur=7, lights=True)], time="dusk", focus=700))

# ---------------- BARBADOS ----------------
ch("MARCH 3  ·  BARBADOS", "March 3: Barbados")
sc("March third. Land, where there shouldn't be any. The captain has turned in to Barbados, and nobody tells you why.",
   V("strait", [CYC(600, 475, .72, waterY=492), YOU(960, 655, 1, face="look")], time="day", coast=True, badge=["MARCH 3, 1918", "BARBADOS"], focus=760))
sc("Reports say she's riding too low. The sea's already above the load line, the mark painted on her side.",
   PLAIN([R(LOADL, 640, 340, 1.35), R(SEAB(330))], "#bfe3f2", focus=640))
sc("And what does the captain do? He takes on more coal, and more supplies. She sinks a little deeper.",
   SEA([CYC(640, 500, 1.1, waterY=506, name="CYCLOPS"), T("+ MORE COAL", fs=64, y=150, at="@more")], focus=740))
sc("Down below, the ocean's on the other side of a steel plate. You can hear it, higher than your head.",
   FIREROOM([YOU(640, 655, 1.15, face="worry")], bubble={"text": "HEAR THAT?", "x": 640, "y": 180}, focus=640))
sc("The American consul meets the captain, and can't stand him. He hears that people call him the damned Dutchman.",
   DECK([CONS(460, 655, 1.1, face="worry"), WOR(820, 655, 1.15, face="stern")], focus=640))
sc("There's talk of trouble on the way. Men locked up. Even a rumor of an execution. Nobody's ever proved it.",
   PLAIN([R(BARS, 640, 560, 1.4), T("RUMOR", fs=90, y=150, at="@rumor", c="#e8c14a")], "#2a2a30", focus=640))
sc("This is the last door. One night in port. A palm beach, a warm town, and a ship that bends.",
   V("strait", [YOU(640, 655, 1.2, face="worry")], time="dusk", coast=True, bubble={"text": "RUN?", "x": 480, "y": 170, "at": "@last"}, bubble2={"text": "STAY?", "x": 790, "y": 280, "at": "@bends", "tail": "right"}, focus=640))
sc("But it's wartime. Leaving your ship is desertion. You could spend years in a prison cell. And Baltimore's only nine days away.",
   PLAIN([I("count", to=9, fs=180, y=330, at="@nine", dur=.4, post=" DAYS"), T("DESERTION = PRISON", fs=58, y=160, at="@desertion", c="#ff6a5a")], focus=640))

# ---------------- LAST DAY ----------------
ch("MARCH 4  ·  THE LAST KNOWN DAY", "March 4: The last known day")
sc("March fourth. The anchor comes up. The consul's thirteen-year-old son watches from the shore as you go.",
   V("strait", [BOY(900, 655, .85, face="look"), CYC(440, 470, .6, waterY=484, dx=-120, dxDur=8, flip=True)], time="day", coast=True, badge=["MARCH 4, 1918", "BARBADOS"], focus=780))
sc("Six in the evening. You start your watch. A hundred degrees, orange light, coal dust in your teeth.",
   FIREROOM([YOU(520, 650, 1.1, face="stern"), R(SHOVEL, 650, 560, 1), MATE(860, 650, 1.05, face="stern")], badge=["MARCH 4, 1918", "6 PM"], focus=620))
sc("You talk about Baltimore. A bath. A dance. Somebody's mother's cooking.",
   FIREROOM([YOU(520, 650, 1.1, face="happy"), MATE(800, 650, 1.1, face="happy")], bubble={"text": "PIE.", "x": 800, "y": 190}, focus=660))
sc("Ten at night. You climb up for air. The sea's calm, the stars are out, and the deck's so low you could almost touch the water.",
   DECK([YOU(640, 655, 1.15, face="calm")], time="night", badge=["MARCH 4, 1918", "10 PM"], focus=640))
sc("She rolls slowly to one side. She waits there a moment. Then, slowly, she comes back.",
   SEA([CYC(640, 490, 1.05, waterY=512, rock=5, lights=True)], time="night", focus=700))
sc("The last message anyone reported from her is just four words. Weather fair. All well.",
   PLAIN([I("key", x=640, y=600, s=.9, at=.2), T("WEATHER FAIR", fs=84, y=220, at="@weather"), T("ALL WELL", fs=84, y=330, at="@all", c="#e8c14a")], "#2a3a4a", focus=640))
sc("After that, history loses you completely. Nobody knows what happened next. But we know what could have.",
   PLAIN([R(MAP(3, q=True))], "#3a7fa8", badge=["AFTER MARCH 4", "UNKNOWN"], focus=600))

# ---------------- THREE WAYS ----------------
ch("MARCH 5-10  ·  THREE WAYS TO VANISH", "March 5-10: Three ways to vanish")
sc("One. The cargo moves. Wet ore can slide like mud. She leans over, and this time, she doesn't come back.",
   PLAIN([I("xsec", x=640, y=370, s=1.1, roll=78, at="@leans", dur=3.5, drop=70), R(SEAB(400, "#40606f")), T("1", x=200, fs=150, y=240, at=.1)], "#c4c9cb", focus=640))
sc("Two. She snaps. One wave lifts the bow, another lifts the stern, and there's nothing under the middle but air.",
   SEA([CYC(640, 480, 1.05, waterY=540, snap=13, snapAt="@middle"), T("2", x=200, fs=150, y=240, at=.1)], time="grey", storm=1, focus=640))
sc("That was Nervig's theory. He'd seen her bend. He thought she broke in two, so fast that nobody reached the radio.",
   BRIDGE([NERV(640, 655, 1.25, face="sad")], time="day", bubble={"text": "SHE BROKE IN TWO", "x": 640, "y": 170}, focus=640))
sc("Three. A storm. On March tenth, a violent gale tore past the Virginia coast, right on the road to Baltimore.",
   SEA([CYC(640, 470, .95, waterY=530, rock=7), T("3", x=200, fs=150, y=200, at=.1)], time="grey", storm=3, badge=["MARCH 10, 1918", "OFF VIRGINIA"], focus=640))
sc("But other researchers say she couldn't have been that far north yet. And one engine can't hold a heavy ship against big seas.",
   SEA([CYC(640, 480, .95, waterY=530, rock=8, tilt=8)], time="night", storm=3, focus=640))
sc("Whichever it was, think about where you'd be. Four decks down, in the firelight, with one ladder.",
   FIREROOM([YOU(640, 655, 1.15, face="shock")], flood=.25, floodDur=6, focus=640))
sc("Nervig figured it was all over in minutes.",
   V("black", [T("MINUTES", fs=110, y=350, at="@minutes")], focus=640))

# ---------------- BALTIMORE ----------------
ch("MARCH 13  ·  BALTIMORE WAITS", "March 13: Baltimore waits")
sc("March thirteenth. The pier in Baltimore's empty. A day late means nothing. She's only got one engine.",
   V("halifax", [MOM(640, 655, 1.1, face="look")], time="grey", badge=["MARCH 13, 1918", "BALTIMORE"], focus=640))
sc("A week goes by. Two. The Navy calls and calls on the radio, and sends ships back along her route.",
   PLAIN([R(MAP(3, search=True))], "#3a7fa8", badge=["MARCH 1918", "THE SEARCH"], focus=560))
sc("They don't find an oil slick. They don't find a body, a raft, or a single life ring.",
   SEA([I("raw", svg=at(BUOY, 380, 280, 1)), T("0 FOUND", x=820, fs=100, y=310, at="@single")], time="grey", focus=640))
sc("The families don't hear until the middle of April, a month late. One by one, the telegrams go out.",
   V("room", [MOM(440, 650, 1.15, face="shock"), I("paper", x=850, y=340, title="TELEGRAM", sub="U.S. NAVY", fs=36, at=.3, s=1)], wall="#b8a888", time="day", winX=110, badge=["APRIL 1918", "HOME"], focus=600))
sc("One sailor's wife, Dora Davis, opens hers in California. He'd only come aboard in Brazil because he was sick, and needed a hospital.",
   V("room", [MOM(700, 650, 1.2, face="sad", look={"dress": "#3a5a6a", "hair": "#3a2a1c"}), P("child57", 880, 650, .7, face="sad", look={"bonnet": None, "hair": "#6b4a2a", "dress": "#8a6a4a"})], wall="#c8b08a", time="day", winX=200, focus=760))
sc("In May, a letter to a crewman comes back to the sender. Somebody has stamped it: ship missing.",
   PLAIN([R(ENV, 640, 350, 1.45)], "#5a4636", badge=["MAY 17, 1918", "RETURNED"], focus=640))
sc("That summer, a young official named Franklin Roosevelt has to make it final. All hands, lost.",
   V("office", [FDR(640, 655, 1.2, face="sad")], badge=["SUMMER 1918", "WASHINGTON, D.C."], bubble={"text": "ALL HANDS LOST", "x": 640, "y": 170}, focus=640))

# ---------------- THEORIES ----------------
ch("1918-1941  ·  EVERYBODY HAS A THEORY", "1918-1941: Everybody has a theory")
sc("Then the stories start. A magazine suggests a giant octopus pulled her under. Seriously.",
   V("underwater", [R(OCT, 640, 400, 1.15), CYC(640, 130, .6, smoke=False)], badge=["AFTER 1918", "THE THEORIES"], focus=640))
sc("Others blame the captain. Investigators learn that he was born in Germany, under another name: Johann Wichmann.",
   V("office", [WOR(480, 655, 1.15, face="calm"), I("paper", x=880, y=330, title="WICHMANN", sub="BORN IN GERMANY", fs=38, at="@johann", s=.9)], focus=640))
sc("Did he hand her to the enemy? They looked hard. After the war, German records showed nothing. No submarine, no prize, no Cyclops.",
   SEA([I("uboat", x=640, y=470, s=.9, men=0, waterY=490), T("NO RECORD", fs=80, y=180, at="@nothing", c="#e8c14a")], time="grey", focus=640))
sc("Decades later, in 1964, a writer gives these waters a name. The Bermuda Triangle. And the Cyclops becomes its most famous ghost.",
   PLAIN([R(MAP(3, tri=True))], "#3a7fa8", badge=["1964", "A NEW NAME"], focus=500))
sc("But there's a clue that's stranger than any ghost. The Cyclops had sisters, built to almost the same design.",
   SEA([CYC(420, 400, .5, waterY=414), CYC(860, 440, .6, waterY=456), CYC(560, 530, .75, waterY=550)], focus=640))
sc("In late November 1941, the Proteus leaves the Caribbean, loaded with heavy ore. She vanishes. Fifty-eight men.",
   SEA([CYC(640, 480, 1, waterY=504, name="PROTEUS", hullc="#4a3a3a", sink=2.4, sinkAt="@vanishes", sinkDur=1.9)], time="dusk", badge=["NOVEMBER 1941", "THE CARIBBEAN"], focus=720))
sc("About two weeks later, the Nereus takes the same route, with the same kind of cargo. She vanishes too.",
   SEA([CYC(640, 480, 1, waterY=504, name="NEREUS", hullc="#3a4a4a", sink=2.4, sinkAt="@vanishes", sinkDur=1.4)], time="night", badge=["DECEMBER 1941", "THE CARIBBEAN"], focus=720))
sc("Three sister ships, three loads of heavy ore. No wreck, no survivors, from any of them.",
   PLAIN([T("CYCLOPS", fs=84, y=210, at=.1), T("PROTEUS", fs=84, y=330, at=.6), T("NEREUS", fs=84, y=450, at=1.1), T("ALL GONE", fs=60, y=560, at="@survivors", c="#ff6a5a")], focus=640))
sc("An American admiral, George van Deurs, thought he knew why. Years of acid from wet coal had eaten the long steel beams inside.",
   PLAIN([R(IBEAM, 640, 350, 1.5)], "#3a4a5a", focus=640))
sc("He'd seen it on a similar ship. Beams so rotten that the hull moved. Just like Nervig saw that night in January.",
   SEA([CYC(640, 480, 1.1, waterY=520, flex=3.2, lights=True)], time="night", badge=["JANUARY 1918", "THE WARNING"], focus=640))

# ---------------- SEARCH + ANSWER ----------------
ch("1968 TO TODAY  ·  STILL MISSING", "1968 to today: Still missing")
sc("In 1968, a Navy diver named Dean Hawes lands on a strange wreck off Virginia. Huge steel arms, and a bridge up on stilts.",
   V("underwater", [R(HULKS, 640, 520, 1.25), P("diver", 420, 400, .75, face="shock")], badge=["1968", "OFF VIRGINIA"], focus=600))
sc("Bad weather drives him off. Years later he sees a photo of the Cyclops, and thinks: that's it. But nobody's ever found that wreck again.",
   V("office", [P("modern", 480, 655, 1.15, face="shock", look={"coat": "#2a4a6a", "hair": "#5a4030"}), I("paper", x=880, y=330, title="CYCLOPS?", sub="PHOTO", fs=38, at="@photo", s=.9)], bubble={"text": "THAT'S IT!", "x": 480, "y": 170, "at": "@that's"}, focus=640))
sc("She could be there. Or she could be in the Puerto Rico Trench, more than five miles down.",
   V("underwater", [T("5 MILES DOWN", fs=90, y=250, at="@five"), R(HULKS, 640, 560, .6)], focus=640))
sc("So, would you have survived? Not if you were aboard when she left Barbados. Nobody was that lucky, or that strong.",
   BIG("SURVIVORS: 0", "AFTER BARBADOS", fs=100, badge=["1918", "THE ANSWER"]))
sc("The only people who lived are the ones who got off. Nervig in Rio, with his bag and his bad feeling.",
   RIO([NERV(640, 655, 1.2, face="calm"), R(BAG, 760, 655, .9)], focus=670))
sc("He went to Hollywood, and became a film editor. In 1935, he won the very first Oscar ever given for editing.",
   V("museum", [P("gent", 480, 655, 1.2, face="happy", look={"hat": None, "hair": "#6b4a2a"}), R(REEL, 840, 380, 1.5), T("FIRST OSCAR", fs=70, y=130, at="@first", c="#e8c14a")], badge=["1935", "HOLLYWOOD"], focus=640))
sc("His friend Carroll Page never got a 1935. Neither did you. One stepped off, one stepped back on, and that was the whole difference.",
   V("tropic", [PAGE(480, 655, 1.15, face="sad"), NERV(800, 655, 1.15, face="sad")], time="dusk", focus=640))
sc("And that black rock? Marvin Barrash, whose great-uncle shoveled coal on the Cyclops, still keeps a bag of that ore.",
   V("office", [BARR(500, 655, 1.15, face="calm"), R(ORE, 820, 520, 1), I("table", x=820, y=580, w=340)], badge=["TODAY", "STILL SEARCHING"], focus=660))
sc("He's searched for her for years. He says he just wants her to be found.",
   SEA([R(ORE, 640, 300, 1.5)], time="dusk", focus=640))
sc("Would you have walked off in Rio, or stayed with your friends? Tell me in the comments. And subscribe, for a new true story every day.",
   RIO([YOU(640, 655, 1.2, face="look")], bubble={"text": "WALK OFF?", "x": 500, "y": 150}, bubble2={"text": "STAY?", "x": 780, "y": 290, "at": 2.6, "tail": "right"}, badge=["1918", "YOUR CHOICE"], focus=640))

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
TAGS = "\n\n#History #BermudaTriangle #USSCyclops #Shorts"
CYCS = lambda **kw: SEA([CYC(640, 480, .54, waterY=491, **kw)], focus=640)
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))
shorts = [
 # 0 cut: POV "you + exact number"
 {"label": "1 ENGINE", "footer": FS, "rate": "+6%", "title": "You Have 1 Working Engine and 10,800 Tons of Rock in the Bermuda Triangle #Shorts",
  "description": "March 1918: the Navy collier USS Cyclops left Barbados with one working engine and about 10,800 tons of manganese ore. 306 people were never seen again. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("one working engine.", v=FIREROOM([R(CYL, 640, 540, 1.05), SO("1 ENGINE")], fires=False, focus=640)),
             B("March 1918. You shovel coal on the USS Cyclops, one of the biggest ships in the Navy.", "On a steamship, a fireman"),
             B("Her holds are full of manganese ore. It's about three times heavier than coal.", "The coal comes out"),
             B("Ten thousand eight hundred tons. One estimate says her limit was eight thousand.", v=PLAIN([T("10,800 TONS", fs=45, y=290, at=.1), T("LIMIT: 8,000", fs=44, y=380, at=1.6, c="#ff6a5a")], focus=640)),
             B("In Barbados, the sea's already over her load line. And the captain takes on more coal.", "Reports say she's riding too low"),
             B("Do you stay aboard? Everyone who did vanished. Three hundred and six people.", "She rolls slowly", fx=720),
             B("They sailed into what we now call the Bermuda Triangle, with", "Then, down where you work")]},
 # 1 cut: strange object (derby hat)
 {"label": "THE CAPTAIN", "footer": FS, "rate": "+6%", "title": "This Captain Came on Watch in Underwear and a Derby Hat. Then His Ship Vanished #Shorts",
  "description": "January 1918: an officer on the USS Cyclops wrote that Captain George Worley visited the bridge at night in long wool underwear and a derby hat. Two months later the ship vanished with 306 people. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("underwear and a derby hat.", v=BRIDGE([WORN(640, 670, 1.5, face="happy"), SO("NIGHT WATCH", y=140, fs=40)], focus=640)),
             B("January 1918. The dead of night, on the bridge of the USS Cyclops. A young officer's on watch.", "And the nights get stranger", fx=800),
             B("Up the ladder comes Captain George Worley. He's got a cane. He chats for two hours. Then he starts coming back.", "He's wearing long wool underwear"),
             B("He's locked his second in command in a cabin. He's missed a harbor by forty-eight miles.", "Then, five days out", fx=700),
             B("When the officer says the hull is bending, he shrugs. Son, she'll last as long as we do.", "He looks down the long deck"),
             B("Two months later, the ship vanished with three hundred and six people. Her captain was last seen alive", "March fourth. The anchor", fx=440)]},
 # 2 standalone inserted here
 # 3 cut: parallel ships (sisters)
 {"label": "SISTER SHIPS", "footer": FS, "rate": "+5%", "title": "3 Sister Ships Vanished in the Same Waters, 23 Years Apart #Shorts",
  "description": "USS Cyclops vanished in March 1918. In November and December 1941, her sister ships Proteus and Nereus disappeared too, also carrying heavy ore. None of the three has been found. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("three sister ships.", v=SEA([CYC(640, 300, .42, waterY=312), CYC(640, 420, .46, waterY=433), CYC(640, 550, .5, waterY=565), SO("3 SHIPS", y=140)], horizon=250, focus=640)),
             B("March 1918. The Navy ship Cyclops leaves Barbados with a heavy load of ore. She's never seen again.", v=CYCS()),
             B("Twenty-three years later, her sister Proteus leaves the Caribbean, loaded with ore. She vanishes.", "In late November 1941", fx=720),
             B("About two weeks after that, the Nereus takes the same route, with the same kind of cargo. Gone.", "About two weeks later", fx=720),
             B("One admiral blamed the steel. Acid from wet coal had eaten the long beams inside ships like these.", "An American admiral"),
             B("No wreck, and no survivors. The sea has never given back", "In 1968, a Navy diver")]},
 # 4 cut: parallel person (Nervig), choice + Oscar
 {"label": "WALK OFF?", "footer": FS, "rate": "+8%", "title": "He Walked Off a Ship That Vanished, Then Won the First Oscar for Film Editing #Shorts",
  "description": "Rio de Janeiro, 1918: officer Conrad Nervig had seen the hull of the USS Cyclops bend. He transferred to another ship, and the Cyclops vanished with 306 people. In 1935 he won the first Oscar ever given for film editing. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("walked off in Rio.", v=RIO([NERV(590, 660, 1.2, face="look"), R(BAG, 715, 660, .9), SO("WALK OFF?")], focus=640)),
             B("1918. Officer Conrad Nervig is on the USS Cyclops. One night, he watches the whole deck bend with the waves.", "He looks down the long deck"),
             B("He tells the captain. The captain shrugs. Son, she'll last as long as we do.", "He reports it to the captain", fx=560),
             B("In Rio, he gets orders to another ship. The captain tries to stop him. His best friend stays aboard.", "His best friend, the paymaster", fx=540),
             B("Weeks later, the Cyclops vanishes with three hundred and six people.", v=SEA([CYC(640, 480, .54, waterY=491, lights=True, sink=2.4, sinkAt=.9, sinkDur=2)], time="night", focus=640)),
             B("Nervig goes to Hollywood, and wins the very first Oscar for film editing.", v=V("museum", [R(REEL, 600, 430, 1.1), SO("FIRST OSCAR", y=200, at=.8, fs=44)], focus=640)),
             B("All of it, because one day he picked up his bag and", "He walks off the Cyclops", fx=800)]},
 # 5 cut: famous anchor (Bermuda Triangle / FDR) + message
 {"label": "LAST MESSAGE", "footer": FS, "rate": "+5%", "title": "\"Weather Fair, All Well\": Then 306 People Vanished in the Bermuda Triangle #Shorts",
  "description": "March 1918: the last message reported from the USS Cyclops was four words. Then 306 people disappeared without a lifeboat, a life ring or a distress call. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("weather fair, all well.", v=PLAIN([I("key", x=640, y=610, s=.62, at=0), T("WEATHER FAIR", fs=40, y=250, at=0), T("ALL WELL", fs=52, y=330, at=.5, c="#e8c14a")], "#2a3a4a", focus=640)),
             B("March 1918. The Navy ship Cyclops steams away from Barbados. Baltimore's nine days away.", v=CYCS()),
             B("She never gets there. No distress call. No lifeboat. Not even a life ring.", v=SEA([R(BUOY, 640, 400, 1), T("0 FOUND", fs=54, y=200, at=1.6)], time="grey", focus=640)),
             B("A young Navy official has to declare them all lost. His name's Franklin Roosevelt.", v=V("office", [FDR(640, 655, 1.3, face="sad")], focus=640)),
             B("A magazine blamed a giant octopus. Others blamed the Bermuda Triangle. The Navy still says: unknown.", "Then the stories start"),
             B("More than a hundred years later, she's still missing. And her last message was just", "After that, history loses you")]},
]

EP = {
 "slug": "uss-cyclops-1918",
 "title": "24 Hours on the USS Cyclops, 1918",
 "title_yt": "24 Hours on the USS Cyclops, 1918: Would You Have Survived?",
 "description": "March 4, 1918: the US Navy collier USS Cyclops steams out of Barbados with 306 people aboard and disappears. No distress call, no lifeboat, no wreck. You're a young fireman shoveling coal below. Port by port, from icy Norfolk to Rio, Bahia and Barbados, you get one more chance to walk off the ship that became the Bermuda Triangle's most famous mystery. Would you have taken it?\n\n{CHAPTERS}\n\nSources: Naval History and Heritage Command, Dictionary of American Naval Fighting Ships, \"Cyclops\" and H-Gram 016-4; Conrad A. Nervig, \"The Cyclops Mystery\", U.S. Naval Institute Proceedings (July 1969); Naval History magazine (August 2020 and October 2021); Capt. Lawrence B. Brennan, \"The Unanswered Loss of USS Cyclops\", Naval Historical Foundation (2013); National Archives, The Unwritten Record (2021); HISTORY, \"The Bermuda Triangle's Most Famous Mystery: USS Cyclops\" (Natasha Frost); National Underwater and Marine Agency (1983 search); interviews with researcher Marvin Barrash.\n\nNobody knows how the Cyclops was lost. Sources differ on the number aboard (306 according to the Navy, 309 in other counts), on some dates, and on her safe cargo limit. The night scenes with the captain and the bending hull come from Nervig's own memoir, written about fifty years later. The main character is fictional; the named people are real. The last hours aboard are a reconstruction. Told with restraint.\n\nAnimated story: visuals and narration are computer-generated, based on historical accounts.\n\n#History #BermudaTriangle #USSCyclops",
 "tags": ["uss cyclops", "bermuda triangle", "cyclops 1918", "missing ship", "ghost ship", "us navy", "world war 1", "ww1 history", "barbados", "unsolved mystery", "uss proteus", "uss nereus", "shipwreck", "would you survive", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "BERMUDA\nTRIANGLE\n306 GONE",
 "thumb_scene": None, "thumb_t": 8, "thumb_dx": 260,
 "title_card": {"after_scene": 5, "lines": ["24 HOURS ON THE USS CYCLOPS", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("Two. She snaps")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-18-cyclops-standalone.py")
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

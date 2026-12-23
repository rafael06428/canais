import json, os, sys, math, runpy
# The Christmas Truce, Western Front, 24-26 December 1914 (analyst's dated queue item for Wed 2026-12-23).
# Sources: Imperial War Museums, "The Christmas Truce of 1914" and "Voices of the First World War: The Christmas Truce" (Lane, Walkinton, Reid, Stanley, Wilson);
# HISTORY.com, "Christmas Truce of 1914: soldier accounts" (Bairnsfather, Reading, Ferguson, Zehmisch, the barber, 3rd Rifle Brigade); The Long, Long Trail,
# "Legends, myths and realities: the Christmas Truce, 1914"; World History Encyclopedia, "The Christmas Truce"; NPR, "A Century Ago, When The Guns Fell Silent
# On Christmas" (Morley, Rowden, Wakefield); Press and Journal (Rev. John Esslemont Adams); National WWI Museum and Memorial, "Christmas During World War I".
# Research notes: agent/research/christmas-truce-1914.md
_HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(_HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
P, I, V, at, R, lk, mk, T, K = G["P"], G["I"], G["V"], G["at"], G["R"], G["lk"], G["mk"], G["T"], G["K"]
TIN, CROSSES, CLOCK, BOOTS, DUGOUT, PLAIN = G["TIN"], G["CROSSES"], G["CLOCK"], G["BOOTS"], G["DUGOUT"], G["PLAIN"]

KH = "#8a7f52"; KC = "#7d7448"; FG = "#7d8478"; FGC = "#8a8f7e"
YOU = mk("doughboy", {"coat": KH, "hat": "peak", "hatc": KC, "hair": "#6b4a2a", "scarf": "#3a5a8a"})
MATE = mk("doughboy", {"coat": "#857a4c", "hat": "peak", "hatc": "#77703f", "hair": "#2a2018"})
MATE2 = mk("doughboy", {"coat": "#918656", "hat": None, "cap": "knit", "capc": "#7a6a4a", "hair": "#b8864a"})
GER = mk("doughboy", {"coat": FG, "hat": "pickel", "hatc": FGC, "hair": "#c89a4a"})
GER2 = mk("doughboy", {"coat": "#737a6c", "hat": "feld", "hatc": "#6f766a", "hair": "#4a3626", "beard": 1})
ZEH = mk("doughboy", {"coat": FG, "hat": "feld", "hatc": "#6f766a", "hair": "#4a3626", "glasses": 1, "long": 1, "cuffs": "#c9a54a"})
BAIRN = mk("doughboy", {"coat": KH, "hat": "peak", "hatc": KC, "hair": "#3a2a1a", "long": 1, "sash": "#5a4a2a", "tie": "#5a5230"})
ADAMS = mk("doughboy", {"coat": "#2a2c34", "hat": "peak", "hatc": "#2a2c34", "hair": "#8a8a8a", "bands": 1, "long": 1})
POPE = mk("doughboy", {"coat": "#f3efe6", "hat": "beanie", "hatc": "#f3efe6", "hair": "#b8b8b0", "long": 1, "cuffs": "#c9a54a"})
OFF = mk("doughboy", {"coat": "#7a7448", "hat": "peak", "hatc": "#7a7448", "sash": "#5a4a2a", "tie": "#5a5230", "hair": "#8a8a8a", "long": 1})
GOFF = mk("doughboy", {"coat": "#6a7064", "hat": "pickel", "hatc": "#6a7064", "hair": "#8a8a8a", "long": 1, "cuffs": "#c9a54a"})
MUM = mk("modern", {"coat": "#6a4a5a", "hair": "#8a5a3a"})
OLD = mk("modern", {"coat": "#5a6a4a", "hair": "#b8b8b0", "glasses": 1})

# ---------- raw helpers ----------
def FIR(s=1, lit=True):
    o = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-12" y="-40" width="24" height="44" fill="#6b4226"/>'
    o += ''.join(f'<path d="M{-w} {y} L0 {y-h} L{w} {y}Z" fill="#2f6a3a"/>' for w, y, h in ((90, -36, 90), (72, -96, 80), (52, -150, 72)))
    o += '<path d="M0 -236 l9 18 l20 2 l-15 13 l5 20 l-19 -10 l-19 10 l5 -20 l-15 -13 l20 -2Z" fill="#e8c14a" stroke-width="3"/></g>'
    if lit: o += ''.join(f'<g transform="translate({x},{y})"><circle r="16" fill="#ffd86a" opacity=".35"/><rect x="-4" y="-2" width="8" height="14" fill="#f3ecd8" stroke="#1a1a1a" stroke-width="2"/><path d="M0 -2 Q-5 -10 0 -18 Q5 -10 0 -2Z" fill="#ffb02e"/></g>' for x, y in ((-60, -46), (52, -52), (-40, -106), (38, -110), (-22, -160), (24, -162), (0, -76)))
    return at(o, 0, 0, s)
def FIRS(n=5, y=150, x0=120, gap=260, s=.28): return ''.join(at(FIR(), x0 + i * gap + (i % 2) * 40, y, s) for i in range(n))
MARY = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-200" y="-130" width="400" height="260" rx="22" fill="#c9a54a"/><rect x="-176" y="-106" width="352" height="212" rx="14" fill="none" stroke="#8a6a2a" stroke-width="5"/>'
        '<circle cx="0" cy="0" r="72" fill="#d8b85a" stroke="#8a6a2a" stroke-width="6"/><path d="M-30 48 Q-34 20 -14 12 L-12 -2 Q-34 -6 -32 -30 Q-30 -54 -4 -56 Q22 -56 26 -32 L34 -18 L26 -14 Q30 -6 24 -2 Q26 8 14 10 L12 16 Q34 22 34 48Z" fill="#b8923a" stroke="#6a4a1a" stroke-width="4"/><path d="M-32 -30 Q-46 -10 -36 6 Q-26 -4 -22 -20Z" fill="#8a6a2a" stroke="#6a4a1a" stroke-width="3"/><circle cx="-26" cy="-46" r="14" fill="#8a6a2a" stroke="#6a4a1a" stroke-width="3"/>'
        '<path d="M-150 -70 L-120 -40 M150 -70 L120 -40 M-150 70 L-120 40 M150 70 L120 40" stroke="#8a6a2a" stroke-width="7"/></g>'
        '<text x="0" y="-80" text-anchor="middle" font-size="26" font-weight="bold" fill="#5a3a10">CHRISTMAS</text><text x="0" y="100" text-anchor="middle" font-size="30" font-weight="bold" fill="#5a3a10">1914</text>')
CIGAR = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-150 -18 L130 -18 Q160 0 130 18 L-150 18Z" fill="#7a4a2a"/><rect x="40" y="-22" width="46" height="44" fill="#b8322a"/><path d="M48 0 L78 0" stroke="#e8c14a" stroke-width="5"/><ellipse cx="-150" cy="0" rx="8" ry="18" fill="#c9a06a"/></g>'
BUTTON = '<g stroke="#1a1a1a" stroke-width="5"><circle r="46" fill="#c9a54a"/><circle r="32" fill="none" stroke="#8a6a2a" stroke-width="5"/><path d="M-14 -10 L0 -24 L14 -10 L0 18Z" fill="#8a6a2a" stroke-width="3"/></g>'
BALL = ('<g stroke="#1a1a1a" stroke-width="5"><circle r="70" fill="#a8743e"/><path d="M-70 0 Q0 -24 70 0 M-50 -50 Q-10 0 -50 50 M50 -50 Q10 0 50 50" fill="none" stroke="#6a4420" stroke-width="5"/>'
        '<path d="M-10 -70 L10 -70 M-8 -60 L8 -54 M-8 -50 L8 -44" stroke="#3a2410" stroke-width="4"/></g>')
SCISS = '<g stroke="#1a1a1a" stroke-width="6" fill="none"><circle cx="-40" cy="60" r="26"/><circle cx="40" cy="60" r="26"/><path d="M-28 38 L40 -120 M28 38 L-40 -120" stroke="#9aa4ac" stroke-width="16"/><path d="M-28 38 L40 -120 M28 38 L-40 -120" stroke-width="3"/></g>'
STOOL = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-50" y="-70" width="100" height="18" fill="#7a5232"/><path d="M-40 -52 L-50 0 M40 -52 L50 0 M0 -52 L0 0" stroke="#6b4226" stroke-width="12"/></g>'
def LETTER(lines, w=420, h=300, rot=-3, fs=34, c="#2a2a30"):
    o = f'<g transform="rotate({rot})"><g stroke="#1a1a1a" stroke-width="5"><rect x="{-w/2}" y="{-h/2}" width="{w}" height="{h}" fill="#f3ead0"/></g>'
    o += ''.join(f'<path d="M{-w/2+24} {-h/2+50+i*40} L{w/2-24} {-h/2+50+i*40}" stroke="#c9bca0" stroke-width="3"/>' for i in range(int((h - 60) / 40)))
    n = len(lines)
    o += ''.join(f'<text x="0" y="{(i-(n-1)/2)*fs*1.3+fs*.35:.0f}" text-anchor="middle" font-size="{fs}" font-weight="bold" font-style="italic" fill="{c}">{t}</text>' for i, t in enumerate(lines))
    return o + '</g>'
PHOTO = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-260" y="-180" width="520" height="360" fill="#f3efe6"/><rect x="-232" y="-152" width="464" height="270" fill="#a8916a"/></g>'
         '<rect x="-232" y="40" width="464" height="78" fill="#8a7450"/>'
         + ''.join(f'<g transform="translate({x},{y})"><path d="M-20 0 L-18 -56 Q0 -62 18 -56 L20 0Z" fill="{c}" stroke="#3a2a1a" stroke-width="3"/><circle cy="-74" r="18" fill="#e2d2b0" stroke="#3a2a1a" stroke-width="3"/><path d="M-18 -84 Q0 {h} 18 -84 L16 -90 Q0 -98 -16 -90Z" fill="{c}" stroke="#3a2a1a" stroke-width="3"/></g>'
                   for x, y, c, h in ((-170, 80, "#6a5a3a", -100), (-100, 84, "#5a5a50", -104), (-30, 78, "#6a5a3a", -100), (40, 82, "#5a5a50", -104), (110, 80, "#6a5a3a", -100), (180, 84, "#5a5a50", -104))))
NEWS = lambda t1, t2: I("paper", title=t1, sub=t2, at=.1, rot=-3)
def MAPW(dots=("PLOEGSTEERT",)):
    lab = lambda x, y, t, a="start", fs=30, c="#f3efe6": f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="8" paint-order="stroke">{t}</text>'
    o = ('<rect width="1280" height="720" fill="#3a7fa8"/><path d="M300 -20 L320 60 L420 120 L470 170 L520 260 L520 360 L560 460 L620 560 L700 660 L760 740 L1300 740 L1300 -20Z" fill="#cdbb88" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M0 -20 L0 160 L120 140 L200 60 L240 -20Z" fill="#b8c68a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M430 150 Q520 210 560 300 Q600 380 680 430 Q760 470 820 520 Q900 560 980 600 Q1060 640 1120 720" fill="none" stroke="#b8322a" stroke-width="14" stroke-dasharray="26 12"/>')
    o += lab(820, 230, "BELGIUM", "middle", 40) + lab(1000, 600, "FRANCE", "middle", 40) + lab(140, 300, "NORTH SEA", "middle", 30, "#d6eef8") + lab(1150, 450, "GERMAN", "middle", 30, "#ffcf6a") + lab(1150, 490, "ARMY", "middle", 30, "#ffcf6a") + lab(700, 540, "BRITISH", "middle", 26, "#ffcf6a") + lab(700, 572, "& FRENCH", "middle", 26, "#ffcf6a")
    pts = {"PLOEGSTEERT": (560, 330, "end", -22, 10), "YPRES": (520, 240, "end", -22, 10)}
    for d in dots:
        x, y, a, dx, dy = pts[d]; o += f'<circle cx="{x}" cy="{y}" r="13" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4"/>' + lab(x + dx, y + dy, d, a, 32)
    return o
WIRE = lambda x, y, s=1: at('<g stroke="#1a1a1a" stroke-width="6"><path d="M-120 0 L-110 -90 M0 6 L8 -86 M120 0 L112 -92" stroke="#5a4632" stroke-width="12"/></g><path d="M-140 -70 Q-60 -40 0 -66 Q60 -90 140 -62 M-140 -36 Q-60 -12 0 -34 Q60 -56 140 -30" fill="none" stroke="#3a3a3e" stroke-width="5"/>' + ''.join(f'<path d="M{x2} {y2-8} l8 16 M{x2+8} {y2-8} l-8 16" stroke="#3a3a3e" stroke-width="4"/>' for x2, y2 in ((-100, -55), (-30, -52), (40, -74), (110, -66), (-90, -24), (20, -40), (100, -34))), x, y, s)
def NML(time="day", far=True, lights=0, trees=0, frost=True, fog=False, holes=True, wire=True):
    night = time == "night"; dusk = time in ("dusk", "dawn")
    sky = {"night": "#1c2433", "dusk": "#8a6f78", "dawn": "#c8c6c0"}.get(time, "#c3ccd2")
    gnd = "#3e4448" if night else ("#d8dee2" if frost else "#7a6a4a")
    o = f'<rect x="-60" y="-60" width="1400" height="840" fill="{sky}"/>'
    if night: o += ''.join(f'<circle cx="{(i*233)%1280}" cy="{30+(i*97)%200}" r="{2+i%3}" fill="#f3efe6"/>' for i in range(18))
    if far:
        o += f'<path d="M-20 360 L-20 300 Q640 286 1300 302 L1300 360Z" fill="{"#2e3438" if night else "#b8c0c4"}" stroke="#1a1a1a" stroke-width="4"/>'
        o += ''.join(f'<rect x="{-30+i*62+(r%2)*31}" y="{300+r*18}" width="64" height="20" rx="9" fill="{"#5a5a56" if night else "#a8a090"}" stroke="#1a1a1a" stroke-width="2.5"/>' for r in range(2) for i in range(22))
    o += f'<path d="M-20 340 Q640 330 1300 344 L1300 760 L-20 760Z" fill="{gnd}" stroke="#1a1a1a" stroke-width="4"/>'
    if holes: o += ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{rx*.22:.0f}" fill="{"#2e3438" if night else "#b4bcc2" if frost else "#5a4a32"}" stroke="#1a1a1a" stroke-width="3"/>' for x, y, rx in ((180, 420, 70), (1060, 440, 90), (520, 690, 110), (900, 700, 80), (300, 560, 50)))
    if wire: o += WIRE(150, 470, .8) + WIRE(1120, 480, .8)
    o += at('<path d="M0 0 L-6 -120 L-30 -160 M-6 -100 L20 -150" stroke="#3a2e26" stroke-width="14" fill="none" stroke-linecap="round"/>', 960, 400, .8)
    if trees: o += FIRS(trees, 300, 160, 980 / max(trees, 1), .26)
    if lights: o += ''.join(f'<g transform="translate({90+i*(1100/lights):.0f},{298-(i%2)*6})"><circle r="22" fill="#ffd86a" opacity=".35"/><circle r="6" fill="#ffd86a"/></g>' for i in range(lights))
    if fog: o += '<rect x="-60" y="-60" width="1400" height="840" fill="#eef2f4" opacity=".45"/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="420" ry="40" fill="#f4f7f8" opacity=".5"/>' for x, y in ((300, 320), (1000, 360), (640, 460)))
    return o
NM = lambda items=(), time="day", nml=None, **kw: V("plain", [R(NML(time, **(nml or {})))] + list(items), **lk({"color": "#c3ccd2", "time": time}, **kw))
TR = lambda items=(), **kw: V("trench", items, **lk({"time": "night", "snow": True}, **kw))
LIGHTS = lambda n=6, y=168: [I("candle", x=120 + i * (1040 / (n - 1)), y=y, s=.42) for i in range(n)]
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))
HOME = lambda items=(), **kw: V("room", items, **lk({"wall": "#c8b08a", "time": "day", "winX": 110}, **kw))
SNOWFX = {"fx": ["snow"]}

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Christmas Eve, 1914. A frozen trench in Belgium. In a few hours, this war is going to stop, and nobody ordered it to.",
   TR([YOU(640, 655, 1.15, face="worry")], badge=["DEC 24, 1914", "BELGIUM"], focus=640))
sc("Tomorrow morning, you'll climb out of this trench, and walk toward the men who've been trying to kill you.",
   NM([YOU(640, 650, 1.15, face="worry", pose="walk")], "dawn", nml={"fog": True}, focus=640))
sc("And nobody will shoot.",
   NM([YOU(500, 650, 1.1, face="calm"), GER(790, 650, 1.1, face="calm", flip=True), T("NOBODY SHOOTS", fs=70, y=150, at=.2)], "dawn", nml={"fog": True}, focus=640))
sc("Remember one thing. A little brass tin, with a princess on the lid.",
   PLAIN([R(MARY, 640, 380, 1.3)], "#4a3a32", focus=640))
sc("By the end, you'll know what really happened that Christmas, and whether you would've made it through.",
   TR([YOU(640, 655, 1.15, face="look"), *LIGHTS(5)], focus=640))

# ---------------- MUD ----------------
ch("DECEMBER 1914  ·  THE MUD", "December 1914: The mud")
sc("Go back a few days. You're nineteen, from London. You joined up in August, when everyone said it'd all be over by Christmas.",
   HOME([YOU(560, 655, 1.15, face="happy"), MUM(820, 655, 1.05, face="worry")], badge=["AUG 1914", "LONDON"], bubble={"text": "OVER BY CHRISTMAS!", "x": 560, "y": 150, "at": "@over"}, focus=660))
sc("It isn't. Four months later, the war's stuck in two long lines of trenches, from the coast of Belgium all the way to Switzerland.",
   PLAIN([R(MAPW())], "#3a7fa8", badge=["DEC 1914", "WESTERN FRONT"], focus=640))
sc("You're near a village the British call Plugstreet. Its real name is Ploegsteert, and nobody here can say it.",
   PLAIN([R(MAPW(("PLOEGSTEERT", "YPRES")))], "#3a7fa8", bubble={"text": "PLUG-STREET?", "x": 820, "y": 150, "at": "@plugstreet"}, focus=640))
sc("For weeks, it's rained. The trench is a ditch of freezing mud, and some days, the water's up to your knees.",
   TR([MATE(440, 690, 1.05, face="sad", shiver=1), YOU(800, 690, 1.1, face="sad", shiver=1)], snow=False, flood=.35, time="grey", fx=["rain"], focus=640))
sc("Across a strip of ground called no man's land are the Germans. Here, they're a few hundred yards away. In some places, it's thirty.",
   NM([GER(640, 330, .35, face="look"), GER2(900, 330, .35, face="look"), T("30 YARDS", fs=90, y=170, at="@thirty")], "grey", nml={"frost": False}, color="#9aa4aa", focus=640))
sc("Lift your head above the sandbags in daylight, and a sniper might be waiting. So you keep it down.",
   TR([YOU(640, 655, 1.1, face="worry", pose="cover")], snow=False, time="grey", bubble={"text": "HEADS DOWN", "x": 640, "y": 160, "at": "@down"}, focus=640))
sc("Every dawn and every dusk, there's stand-to. Everyone up on the fire step, rifle ready, in case they come at first light.",
   TR([MATE(420, 655, 1.05, face="stern"), YOU(640, 655, 1.1, face="stern"), MATE2(860, 655, 1.05, face="stern")], snow=False, time="dawn", bubble={"text": "STAND TO!", "x": 640, "y": 160, "at": "@stand-to"}, focus=640))
sc("In between, you fill sandbags, pump out water, and try to keep your feet dry. Wet, frozen feet swell up and go numb. They call it trench foot.",
   TR([YOU(560, 655, 1.1, face="sad", pose="bucket"), MATE(860, 655, 1.05, face="sad", pose="bucket")], snow=False, flood=.15, time="grey", focus=640))
sc("Then, on December twenty-third, the weather turns. Snow. Then a hard frost. The mud freezes solid.",
   TR([YOU(640, 655, 1.1, face="look", pose="armsup")], time="grey", badge=["DEC 23, 1914", "FROST"], **SNOWFX, focus=640))
sc("And for the first time in weeks, the ground under your boots is hard. It almost feels like a gift.",
   TR([R(BOOTS, 640, 640, 1.1)], time="grey", **SNOWFX, focus=640))

# ---------------- PARCELS ----------------
ch("DECEMBER 23  ·  THE TIN", "December 23: The tin")
sc("Then the post arrives. Sacks of it. Puddings, socks, scarves, and letters from home.",
   TR([MATE(420, 655, 1.05, face="happy", pose="armsup"), YOU(820, 655, 1.1, face="happy"), R(TIN(110, 70, "#d8c8a0"), 640, 640, 1), R(TIN(90, 60, "#c9a06a"), 700, 600, 1)], time="day", focus=640))
sc("And for every soldier at the front, there's a gift from the King's daughter. Princess Mary. A brass tin, with her face on the lid.",
   PLAIN([R(MARY, 640, 380, 1.3)], "#4a3a32", badge=["DEC 1914", "THE GIFT"], focus=640))
sc("Inside, there's a Christmas card, her photograph, and tobacco and cigarettes. If you don't smoke, you get sweets.",
   PLAIN([R(MARY, 400, 400, .8), R(LETTER(["A HAPPY", "CHRISTMAS"], 300, 200, 4, 40, "#8a2a22"), 860, 330, 1), R(TIN(60, 110, "#f3efe6"), 860, 600, .8)], "#4a3a32", focus=640))
sc("The money for those tins was raised by people back home. In the end, more than two million of them are handed out.",
   PLAIN([T("2,000,000+", fs=130, y=300, at=.3), T("TINS", fs=70, y=420, at=.6, c="#f3efe6")], "#22303a", focus=640))
sc("The Germans are getting gifts too. The Kaiser sends cigars. And from home come thousands of little Christmas trees.",
   NM([GER(460, 650, 1.05, face="happy"), R(FIR(lit=False), 780, 640, 1.2), R(CIGAR, 1040, 560, .5)], "day", nml={"far": False}, focus=640))
sc("Two weeks ago, the Pope asked the governments for a truce at Christmas. The governments said no.",
   V("church", [POPE(640, 655, 1.2, face="worry", pose="pray")], badge=["DEC 7, 1914", "ROME"], bubble={"text": "A CHRISTMAS TRUCE?", "x": 640, "y": 150, "at": "@truce"}, focus=640))
sc("And your officers are nervous. A warning comes down the line. The enemy might attack on Christmas Eve. Stay alert.",
   TR([OFF(460, 655, 1.15, face="stern", pose="point"), YOU(820, 655, 1.1, face="worry")], time="dusk", badge=["DEC 1914", "THE FRONT"], bubble={"text": "STAY ALERT", "x": 470, "y": 150, "at": "@stay"}, focus=640))
sc("But something's already in the air. On December eleventh, a few miles away, British and Saxon soldiers met between the lines, just for a while.",
   NM([MATE(520, 650, 1, face="worry"), GER2(780, 650, 1, face="calm", flip=True)], "grey", nml={"frost": False}, color="#9aa4aa", badge=["DEC 11, 1914", "A FEW MILES AWAY"], focus=640))

# ---------------- CHRISTMAS EVE ----------------
ch("CHRISTMAS EVE  ·  THE LIGHTS", "Christmas Eve: The lights")
sc("December twenty-fourth. By half past four, it's dark. Freezing, clear, and very still.",
   TR([YOU(640, 655, 1.1, face="look")], badge=["DEC 24, 1914", "4:30 PM"], focus=640))
sc("Then, along the German line, lights start to appear. One. Then ten. Then dozens.",
   NM([], "night", nml={"lights": 14}, focus=640))
sc("Your first thought is a trick. Lights to draw your fire, right before an attack.",
   TR([YOU(500, 655, 1.15, face="shock"), MATE(820, 655, 1.05, face="worry"), *LIGHTS(6)], bubble={"text": "A TRICK?", "x": 500, "y": 300, "at": "@trick"}, focus=640))
sc("Your choice. Shoot at the lights? Or wait, and see?",
   TR([YOU(640, 655, 1.2, face="worry"), *LIGHTS(6)], bubble={"text": "SHOOT?", "x": 540, "y": 300, "at": "@shoot"}, bubble2={"text": "WAIT?", "x": 760, "y": 420, "at": "@wait", "tail": "right"}, focus=640))
sc("In one British battalion, they did shoot. Private Clifford Lane remembered the order. Rapid fire.",
   TR([MATE(420, 655, 1.05, face="stern"), MATE2(820, 655, 1.05, face="stern"), *LIGHTS(6), T("BANG BANG", fs=70, x=640, y=120, at="@rapid")], shakeAt="@rapid", focus=640))
sc("And the Germans didn't shoot back. They just kept celebrating.",
   NM([], "night", nml={"lights": 10, "trees": 4}, bubble={"text": ". . .", "x": 640, "y": 160}, focus=640))
sc("Because the lights aren't weapons. They're little Christmas trees, with candles burning on their branches.",
   NM([R(FIR(), 640, 560, 1.4)], "night", nml={"far": False, "wire": False}, focus=640))
sc("Then, from across the frozen field, you hear singing. Slow, and low. Stille Nacht. Silent Night.",
   TR([YOU(640, 655, 1.15, face="look"), *LIGHTS(6)], bubble={"text": "STILLE NACHT...", "x": 640, "y": 300, "at": "@singing"}, focus=640))
sc("Nobody in your trench says a word. Then somebody starts singing back. An English carol.",
   TR([MATE(420, 655, 1.05, face="happy"), YOU(640, 655, 1.1, face="calm"), MATE2(860, 655, 1.05, face="happy"), *LIGHTS(5)], bubble={"text": "♪ ♪ ♪", "x": 440, "y": 300, "at": "@singing"}, focus=640))
sc("When it ends, the Germans clap. And a voice shouts across. A merry Christmas, English! We are not shooting tonight!",
   NM([GER(640, 345, .6, face="happy", pose="armsup")], "night", nml={"lights": 10, "trees": 4}, bubble={"text": "MERRY CHRISTMAS!", "x": 640, "y": 160, "at": "@merry"}, focus=640))
sc("Another soldier remembered a German calling: Tomorrow you no shoot, we no shoot.",
   NM([GER2(640, 345, .6, face="calm", pose="wave")], "night", nml={"lights": 10, "trees": 4}, bubble={"text": "YOU NO SHOOT", "x": 520, "y": 150, "at": "@tomorrow"}, bubble2={"text": "WE NO SHOOT", "x": 780, "y": 250, "at": "@we", "tail": "right"}, focus=640))
sc("Some British soldiers stick candles on their bayonets in reply. Along your stretch of the line, the night goes quiet.",
   TR([YOU(640, 655, 1.1, face="happy"), I("candle", x=380, y=200, s=.8), I("candle", x=900, y=200, s=.8)], focus=640))

# ---------------- MACHINE GUNNER ----------------
ch("CHRISTMAS EVE  ·  THE MACHINE GUNNER", "Christmas Eve: The machine gunner")
sc("A few miles away, a machine gunner named Bruce Bairnsfather is hearing the same songs. He's twenty-seven, and an officer.",
   TR([BAIRN(640, 655, 1.2, face="look"), *LIGHTS(5)], badge=["DEC 24, 1914", "ST. YVON"], focus=640))
sc("In his spare time, he draws cartoons. Little jokes about life in the mud, scribbled in a dugout by candlelight.",
   DUGOUT([BAIRN(480, 655, 1.15, face="happy", pose="write"), I("candle", x=760, y=470, s=1), R(LETTER(["", ""], 260, 190, 6), 760, 330, .9)], focus=620))
sc("Around ten o'clock, he hears the Germans singing and shouting across. His men shout back.",
   TR([BAIRN(460, 655, 1.15, face="happy"), MATE(800, 655, 1.05, face="happy", pose="wave"), *LIGHTS(5)], bubble={"text": "HELLO, FRITZ!", "x": 800, "y": 300, "at": "@shout"}, badge=["DEC 24, 1914", "10:00 PM"], focus=640))
sc("He can't sleep. Nobody can. Everyone's wondering the same thing. What happens when the sun comes up?",
   TR([BAIRN(640, 655, 1.15, face="worry")], time="dawn", bubble={"text": "AND TOMORROW?", "x": 640, "y": 160}, focus=640))

# ---------------- CHRISTMAS MORNING ----------------
ch("CHRISTMAS MORNING  ·  NO MAN'S LAND", "Christmas morning: No man's land")
sc("Christmas morning. A thick fog, and a hard white frost over everything.",
   NM([], "dawn", nml={"fog": True}, badge=["DEC 25, 1914", "MORNING"], focus=640))
sc("Through the mist, you see a German climb onto his parapet. No rifle. Hands out, where you can see them.",
   NM([GER(640, 345, .6, face="calm", pose="armsup")], "dawn", nml={"fog": True}, focus=640))
sc("He starts walking toward you. Slowly. One crunching step at a time.",
   NM([GER(640, 650, 1.1, face="worry", pose="walk")], "dawn", nml={"fog": True, "far": True}, focus=640))
sc("Your choice. Stay down in the trench, with your rifle ready? Or climb out, and meet him?",
   TR([YOU(640, 655, 1.2, face="worry")], time="dawn", bubble={"text": "STAY DOWN?", "x": 520, "y": 150, "at": "@stay"}, bubble2={"text": "CLIMB OUT?", "x": 780, "y": 280, "at": "@climb", "tail": "right"}, focus=640))
sc("You climb out. Your legs are shaking. The frozen grass cracks under your boots.",
   NM([YOU(560, 650, 1.15, face="worry", pose="walk", dx=120, dxDur=6)], "dawn", nml={"fog": True}, focus=640))
sc("And in the middle of no man's land, you shake hands with the enemy.",
   NM([R(FIR(), 960, 470, .6), YOU(530, 650, 1.15, face="happy", pose="point"), GER(760, 650, 1.15, face="happy", pose="point", flip=True)], "dawn", focus=640))
sc("All along the line, hundreds of men are doing the same thing. Officers too. Nobody quite believes it.",
   NM([MATE(240, 650, .85, face="happy"), GER2(400, 650, .85, face="happy", flip=True), MATE2(830, 650, .85, face="happy"), GER(990, 650, .85, face="happy", flip=True), OFF(620, 650, .85, face="shock")], "day", focus=640))
sc("Some of the Germans speak English. One soldier remembered a German with a London accent. He'd worked there before the war.",
   NM([GER2(500, 650, 1.15, face="happy"), YOU(780, 650, 1.1, face="shock", flip=True)], "day", bubble={"text": "ALL RIGHT, MATE?", "x": 500, "y": 170, "at": "@accent"}, focus=640))
sc("Then the swapping starts. Tins of bully beef for German sausage. Cigarettes for cigars.",
   NM([R(TIN(110, 90, "#b8bec4", "BEEF"), 430, 560, 1), R(CIGAR, 850, 520, .7), T("SWAP?", fs=80, y=170, at=.6)], "day", nml={"far": False}, focus=640))
sc("Rifleman J. Reading wrote home: I shook hands with some of them, and they gave us cigarettes and cigars.",
   NM([R(LETTER(["I SHOOK HANDS", "WITH SOME", "OF THEM..."], 460, 300, -3, 40), 640, 400, 1)], "day", nml={"far": False}, focus=640))
sc("Buttons and badges get cut off uniforms as souvenirs. A nineteen-year-old corporal came home with a brass button from a Saxon soldier.",
   PLAIN([R(BUTTON, 640, 360, 2.2)], "#4a3a32", focus=640))
sc("And you? You open Princess Mary's tin, and trade a few cigarettes for a fat German cigar.",
   NM([YOU(500, 650, 1.15, face="happy"), GER(800, 650, 1.1, face="happy", flip=True), R(MARY, 500, 470, .3), R(CIGAR, 790, 470, .45)], "day", focus=640))
sc("Officers trade a plum pudding for German gifts. In one spot, the Germans roll a barrel of beer across to a Welsh regiment.",
   NM([I("barrel", x=560, y=640, s=1.3, label="BIER"), MATE(820, 650, 1.1, face="happy", pose="cheer"), GER(330, 650, 1.05, face="happy")], "day", focus=600))
sc("One British soldier even sets up a barbershop, right there in no man's land. A haircut costs a few cigarettes.",
   NM([R(STOOL, 560, 650, 1), GER2(560, 600, 1, face="happy", pose="sit"), MATE(760, 650, 1.1, face="happy"), R(SCISS, 700, 420, .45)], "day", bubble={"text": "NEXT!", "x": 780, "y": 170, "at": "@barbershop"}, focus=640))
sc("Bairnsfather walks out too. He meets a German officer, and they swap buttons from their coats.",
   NM([BAIRN(520, 650, 1.15, face="happy", pose="point"), GOFF(760, 650, 1.15, face="calm", pose="point", flip=True)], "day", badge=["DEC 25, 1914", "ST. YVON"], focus=640))
sc("He later wrote that it was the kind of day artists paint on Christmas cards.",
   NM([BAIRN(640, 650, 1.2, face="happy")], "day", nml={"far": True, "trees": 3}, **SNOWFX, bubble={"text": "LIKE A CARD", "x": 640, "y": 160, "at": "@cards"}, focus=640))
sc("And that there wasn't an atom of hate on either side that day.",
   NM([BAIRN(500, 650, 1.1, face="happy"), GOFF(780, 650, 1.1, face="happy", flip=True)], "day", bubble={"text": "NOT AN ATOM OF HATE", "x": 640, "y": 160, "at": "@atom"}, focus=640))

# ---------------- BURIALS ----------------
ch("LATE MORNING  ·  THE BURIALS", "Late morning: The burials")
sc("But there's a harder job to do first. For weeks, men killed in attacks have been lying out here, where nobody could reach them.",
   NM([YOU(640, 650, 1.15, face="sad")], "grey", nml={"fog": True}, color="#9aa4aa", focus=640))
sc("Now both sides carry them back, side by side, and dig graves in the frozen ground.",
   NM([MATE(460, 650, 1.05, face="sad", pose="bucket"), GER2(800, 650, 1.05, face="sad", pose="bucket", flip=True)], "grey", focus=640))
sc("A Scottish chaplain, John Esslemont Adams, walks out into no man's land. His own colonel had tried to stop him.",
   NM([ADAMS(640, 650, 1.2, face="calm", pose="walk")], "grey", badge=["DEC 25, 1914", "FLEURBAIX"], focus=640))
sc("He holds a service for both armies. The twenty-third psalm, read in English, and then in German, by a young German student of religion.",
   NM([ADAMS(500, 650, 1.15, face="calm", pose="pray"), GER(780, 650, 1.1, face="sad", pose="pray", flip=True)], "grey", focus=640))
sc("The Lord is my shepherd. Men who were shooting at each other yesterday stand together with their caps off.",
   NM([MATE(360, 650, 1, face="sad", look={"hat": None}), GER2(560, 650, 1, face="sad", look={"hat": None}), YOU(760, 650, 1, face="sad", look={"hat": None}), GER(950, 650, 1, face="sad", look={"hat": None})], "grey", focus=640))
sc("One Scottish private wrote that the chaplain read the burial service over seventeen Germans.",
   NM([R(CROSSES(4), 640, 640, 1), T("17", fs=130, y=180, at="@seventeen")], "grey", focus=640))

# ---------------- FOOTBALL ----------------
ch("AFTERNOON  ·  THE BALL", "Afternoon: The ball")
sc("In the afternoon, somebody produces a football. Nobody's quite sure where it came from.",
   NM([R(BALL, 640, 560, 1.1), T("?", fs=120, y=200, at=.8)], "day", focus=640, badge=["DEC 25, 1914", "AFTERNOON"]))
sc("A German teacher, Lieutenant Kurt Zehmisch, wrote in his diary that the English brought a ball from their trenches, and a lively game began.",
   NM([ZEH(520, 650, 1.2, face="happy", pose="write"), R(BALL, 860, 600, .7)], "day", focus=640))
sc("But a British private, Ernie Williams, remembered the ball coming from the German side, and at least a couple of hundred men chasing it.",
   NM([MATE2(360, 650, .9, face="happy", pose="run"), GER(560, 650, .9, face="happy", pose="run", flip=True), R(BALL, 720, 620, .5), MATE(880, 650, .9, face="happy", pose="run"), GER2(1040, 650, .9, face="happy", pose="run", flip=True)], "day", focus=640))
sc("So which is true? Probably both, in different places. Most historians think there were a few rough kickabouts, not one big match with a score.",
   PLAIN([T("A FEW KICKABOUTS", fs=70, y=280, at=.3), T("NOT ONE BIG MATCH", fs=56, y=400, at="@match", c="#ff6a5a")], "#22303a", focus=640))
sc("No teams. No referee. Just men in heavy boots, sliding on the frost, and laughing.",
   NM([YOU(500, 650, 1.1, face="happy", pose="cheer"), R(BALL, 650, 560, .55), GER(800, 650, 1.1, face="happy", pose="run", flip=True)], "day", focus=640))
sc("Another soldier, John Ferguson, wrote: here we were, laughing and chatting to men whom only a few hours before we were trying to kill.",
   NM([R(LETTER(["HERE WE WERE,", "LAUGHING AND", "CHATTING..."], 460, 300, 3, 40), 640, 400, 1)], "day", nml={"far": False}, focus=640))

# ---------------- DUSK ----------------
ch("CHRISTMAS NIGHT  ·  BACK TO THE TRENCHES", "Christmas night: Back to the trenches")
sc("As the light goes, everyone walks back to their own trench. You turn around once, and wave.",
   NM([YOU(640, 650, 1.1, face="happy", pose="wave", flip=True)], "dusk", color="#8a6f78", badge=["DEC 25, 1914", "DUSK"], focus=640))
sc("In one sector, a German told the British: today we have peace. Tomorrow you fight for your country, I fight for mine. Good luck.",
   NM([GER2(640, 650, 1.2, face="sad", pose="wave")], "dusk", color="#8a6f78", bubble={"text": "GOOD LUCK", "x": 640, "y": 170, "at": "@luck"}, focus=640))
sc("That night, your stretch of the line stays silent. In some places, the truce lasts through Boxing Day. In a few, almost to New Year.",
   TR([YOU(640, 655, 1.1, face="calm", pose="sit"), *LIGHTS(5)], badge=["DEC 26, 1914", "BOXING DAY"], focus=640))
sc("But it wasn't everywhere. Along other parts of the front, the shooting never stopped, and men died on Christmas Day.",
   TR([MATE(640, 655, 1.15, face="stern", pose="cover")], time="grey", shakeAt=1.4, focus=640))
sc("How many joined in? Nobody knows for sure. Estimates go from tens of thousands, to as many as a hundred thousand men.",
   PLAIN([T("30,000?", fs=90, y=260, at=.3), T("100,000?", fs=110, y=410, at="@hundred", c="#ff6a5a")], "#22303a", focus=640))
sc("Then, one by one, it ends. A shot fired into the air. A signal. The war is back on.",
   NM([MATE(640, 650, 1.15, face="sad", pose="armsup"), T("BANG", fs=80, y=150, at="@shot")], "grey", nml={"far": True}, focus=640))
sc("One British soldier, George Ashurst, remembered the order to get back into the trench. Then the artillery opened up again.",
   TR([OFF(440, 655, 1.1, face="stern", pose="point"), YOU(800, 655, 1.1, face="sad")], time="grey", shakeAt="@artillery", bubble={"text": "BACK IN!", "x": 440, "y": 150, "at": "@order"}, focus=640))
sc("The generals are furious. On December twenty-ninth, the German army bans any friendly contact with the enemy. The British threaten court martial.",
   V("office", [GOFF(460, 655, 1.15, face="stern", pose="point"), OFF(820, 655, 1.15, face="stern", flip=True)], time="day", badge=["DEC 29, 1914", "THE ORDERS"], bubble={"text": "NEVER AGAIN", "x": 460, "y": 150, "at": "@bans"}, focus=640))

# ---------------- HOW WE KNOW ----------------
ch("JANUARY 1915  ·  THE LETTERS", "January 1915: The letters")
sc("Back home, nobody knows any of this. Until the soldiers' letters arrive.",
   HOME([MUM(640, 655, 1.2, face="shock"), R(LETTER(["", "", ""], 240, 160, -5), 860, 450, .7)], badge=["JAN 1915", "LONDON"], focus=640))
sc("In early January 1915, the newspapers print them. Our men and the enemy, shaking hands at Christmas.",
   PLAIN([NEWS("TRUCE!", "AT THE FRONT")], "#4a3a32", focus=640))
sc("Some soldiers had cameras. One photo shows British riflemen and German soldiers, standing together in a muddy field.",
   PLAIN([R(PHOTO, 640, 380, 1.4)], "#3a3a3e", badge=["DEC 1914", "PLOEGSTEERT"], focus=640))
sc("For a century, nobody knew the name of the German in that picture. In 2016, he was finally identified. Arno Bohm.",
   PLAIN([R(PHOTO, 640, 380, 1.4), R('<circle r="54" fill="none" stroke="#ff3a2a" stroke-width="10"/>', 640 + 40 * 1.4, 380 - 10 * 1.4, 1, **{"from": "@identified"}), T("ARNO BOHM", fs=60, y=110, at="@arno")], "#3a3a3e", badge=["2016", "IDENTIFIED"], focus=640))
sc("And the next Christmas? There were a few small truces in 1915. Never again on this scale. The war went on for almost four more years.",
   TR([MATE(640, 655, 1.15, face="sad")], time="grey", snow=False, badge=["DEC 1915", "ONE YEAR LATER"], focus=640))
sc("A hundred years later, in 2014, British and German soldiers played football together again, to remember that afternoon.",
   NM([MATE(460, 650, 1.05, face="happy", pose="run", look={"hat": None, "coat": "#b8322a"}), R(BALL, 640, 600, .5), GER(820, 650, 1.05, face="happy", pose="run", flip=True, look={"hat": None, "coat": "#f3efe6"})], "day", nml={"far": False, "wire": False, "frost": False}, badge=["2014", "100 YEARS LATER"], focus=640))

# ---------------- ANSWER ----------------
ch("THE ANSWER", "The answer")
sc("So, would you have survived that Christmas? On the day itself, in a truce sector, almost certainly. It was one of the safest days of the war.",
   NM([YOU(640, 650, 1.2, face="happy"), T("YES", fs=130, y=170, at="@certainly")], "day", badge=["1914", "THE ANSWER"], focus=640))
sc("The danger was everything after. Many of the men who shook hands that morning wouldn't live to see the end of the war.",
   NM([R(CROSSES(5), 640, 640, 1)], "grey", nml={"far": False, "wire": False}, color="#9aa4aa", focus=640))
sc("Bruce Bairnsfather was wounded in 1915. His cartoons of a grumpy old soldier called Old Bill made him one of the most famous artists in Britain.",
   DUGOUT([BAIRN(460, 655, 1.15, face="happy", pose="write"), R(LETTER(["OLD BILL"], 300, 200, 5, 48), 820, 360, 1)], badge=["1915", "OLD BILL"], focus=640))
sc("And Princess Mary's tins? Many still survive, in museums, and in family attics.",
   HOME([OLD(500, 655, 1.15, face="happy"), R(MARY, 800, 440, .55)], badge=["TODAY", None], focus=640))
sc("Like yours. Empty now, except for one German cigar that you never smoked.",
   PLAIN([R(MARY, 640, 340, 1.1), R(CIGAR, 640, 580, .9)], "#4a3a32", focus=640))
sc("Would you have climbed out of the trench, or stayed down? Tell me in the comments. And subscribe, for a new true story every day.",
   TR([YOU(640, 655, 1.2, face="look"), *LIGHTS(5)], time="dusk", bubble={"text": "CLIMB OUT?", "x": 520, "y": 150}, bubble2={"text": "STAY DOWN?", "x": 780, "y": 280, "at": 2.4, "tail": "right"}, badge=["1914", "YOUR CHOICE"], focus=640))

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
TAGS = "\n\n#History #ChristmasTruce #WW1 #Shorts"
shorts = [
 {"label": "THE TREES", "footer": FS, "rate": "+6%", "title": "Little Christmas Trees on the Enemy's Trench Stopped the Shooting #Shorts",
  "description": "Christmas Eve, 1914: lights appeared along the German trenches in Belgium. They weren't weapons. They were small Christmas trees with candles. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a few little Christmas trees.", v=NM([R(FIR(), 640, 560, 1.25), SO("CHRISTMAS TREES", y=170, fs=46)], "night", nml={"far": False, "wire": False}, focus=640)),
             B("Christmas Eve, 1914. You're in a frozen trench in Belgium, and the enemy's a few hundred yards away.", "Christmas Eve, 1914. A frozen trench"),
             B("Then, along the German line, lights start to appear. Dozens of them.", "Then, along the German line"),
             B("It looks like a trick. In one British battalion, the order comes: rapid fire. But the Germans don't shoot back.", "In one British battalion", fx=640),
             B("Because the lights are candles, burning on small Christmas trees. And then you hear them singing.", "Then, from across the frozen field"),
             B("The next morning, enemies shook hands in no man's land. A war had stopped, because of", "And in the middle of no man's land")]},
 {"label": "30 YARDS", "footer": FS, "rate": "+6%", "title": "You're 30 Yards From the Enemy on Christmas Eve. Then They Start Singing #Shorts",
  "description": "Christmas Eve, 1914: in some places the trenches were only 30 yards apart. Then the Germans started singing Silent Night. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("thirty yards away.", v=NM([GER(640, 330, .4, face="look"), SO("30 YARDS", y=170, fs=54)], "night", nml={"lights": 8}, focus=640)),
             B("Christmas Eve, 1914. You're nineteen, in a trench in Belgium, and you keep your head down, because of snipers.", "Lift your head above"),
             B("Then you hear it. Singing, from the German trench. Silent Night.", "Then, from across the frozen field"),
             B("Your choice. Stay silent? Or sing back?", v=TR([YOU(640, 655, 1.2, face="worry")], bubble={"text": "STAY SILENT?", "x": 520, "y": 300, "at": .4}, bubble2={"text": "SING BACK?", "x": 760, "y": 420, "at": 1.4, "tail": "right"}, focus=640)),
             B("Somebody sings back. The Germans clap. Then a voice shouts: Merry Christmas, English! We are not shooting tonight!", "When it ends, the Germans clap"),
             B("The next morning, you walk across no man's land, to shake hands with the men who were only", "And in the middle of no man's land")]},
 # standalone inserted here (index 2)
 {"label": "BARBER", "footer": FS, "rate": "+6%", "title": "A Soldier Gave Enemy Soldiers Haircuts in No Man's Land for Cigarettes #Shorts",
  "description": "Christmas Day, 1914: during the Christmas Truce, one British soldier set up a barbershop between the trenches. A haircut cost a few cigarettes. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a few cigarettes.", v=NM([R(SCISS, 640, 360, .8), SO("BARBER", y=170, fs=54)], "day", nml={"far": False, "wire": False}, focus=640)),
             B("Christmas Day, 1914. Belgium. Between the trenches, there's a strip of frozen mud called no man's land.", "Christmas morning. A thick fog"),
             B("Yesterday, stepping into it meant getting shot. Today, hundreds of enemy soldiers are shaking hands there.", "All along the line, hundreds"),
             B("They swap bully beef for sausage, and buttons for badges.", "Then the swapping starts"),
             B("And one British soldier puts a stool down in the middle of it all, and opens a barbershop.", "One British soldier even sets up"),
             B("Germans line up for a trim. The war's still on. And the price of a haircut is", v=NM([R(STOOL, 500, 650, 1), GER2(500, 600, 1, face="happy", pose="sit"), MATE(680, 650, 1.05, face="happy"), GER(880, 650, .95, face="happy"), R(SCISS, 620, 420, .45)], "day", focus=640))]},
 {"label": "UNARMED", "footer": FS, "rate": "+6%", "title": "An Unarmed Enemy Walks Toward Your Trench on Christmas Morning #Shorts",
  "description": "Christmas morning, 1914: through the fog, a German soldier climbed out of his trench with no rifle and walked toward the British line. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("no rifle in his hands.", v=NM([GER(640, 650, 1.25, face="calm", pose="armsup"), SO("NO RIFLE", y=150, fs=54)], "dawn", nml={"fog": True}, focus=640)),
             B("Christmas morning, 1914. Thick fog, hard frost. A German soldier climbs out of his trench.", "Through the mist, you see a German"),
             B("He walks toward you. Slowly. One crunching step at a time.", "He starts walking toward you"),
             B("Your choice. Stay down, with your rifle ready? Or climb out, and meet him?", "Your choice. Stay down in the trench"),
             B("You climb out. And in the middle of no man's land, you shake his hand.", "And in the middle of no man's land"),
             B("All along the line, hundreds did the same. That Christmas, a war stopped, because one man walked out with", "All along the line, hundreds")]},
 {"label": "THE BALL", "footer": FS, "rate": "+6%", "title": "Two Enemy Armies Played Football on Christmas Day, 1914 #Shorts",
  "description": "The Christmas Truce of 1914: British and German soldiers kicked a football around in no man's land. Here's what the diaries and letters really say. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a football in no man's land.", v=NM([R(BALL, 640, 520, 1.05), SO("FOOTBALL", y=170, fs=56)], "day", nml={"far": False}, focus=640)),
             B("Christmas Day, 1914. British and German soldiers have stopped shooting, and walked out to meet each other.", "All along the line, hundreds"),
             B("A German lieutenant wrote in his diary that the English brought a ball, and a lively game began.", "A German teacher, Lieutenant"),
             B("A British private remembered the ball coming from the German side, and hundreds of men chasing it.", "But a British private, Ernie Williams", fx=640),
             B("Most historians think there were a few rough kickabouts, not a real match. No teams, no score.", "No teams. No referee"),
             B("The next day, the war was back on. But for one afternoon, two armies had", "Then, one by one, it ends")]},
]

EP = {
 "slug": "christmas-truce-1914",
 "title": "Christmas 1914 in the Trenches",
 "title_yt": "Christmas 1914 in the Trenches: Would You Have Survived?",
 "description": "Christmas Eve, 1914. You're nineteen, in a frozen trench in Belgium, a few hundred yards from the enemy. Then lights appear along the German line, and somebody starts singing Silent Night. By morning you'll have to choose: stay down with your rifle ready, or climb out and walk toward the men who've been trying to kill you. This is the true story of the Christmas Truce.\n\n{CHAPTERS}\n\nSources: Imperial War Museums, \"The Christmas Truce of 1914\" and \"Voices of the First World War: The Christmas Truce\"; HISTORY.com, \"Christmas Truce of 1914: soldier accounts\"; The Long, Long Trail, \"Legends, myths and realities: the Christmas Truce, 1914\"; World History Encyclopedia, \"The Christmas Truce\"; NPR, \"A Century Ago, When The Guns Fell Silent On Christmas\"; Press and Journal (Rev. John Esslemont Adams); National WWI Museum and Memorial, \"Christmas During World War I\".\n\nThe truce was patchy: it happened along parts of the British-held line, not everywhere, and fighting went on elsewhere. Historians think there were a few informal football kickabouts, not an organised match. Estimates of how many men took part vary widely. The main character is fictional; the named people are real. Told with restraint.\n\nAnimated story: visuals and narration are computer-generated, based on historical accounts.\n\n#History #ChristmasTruce #WW1",
 "tags": ["christmas truce", "christmas truce 1914", "ww1", "world war 1", "ww1 history", "silent night", "no man's land", "christmas football", "bruce bairnsfather", "princess mary tin", "western front", "1914", "would you survive", "animated history", "christmas history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "WE NO\nSHOOT",
 "thumb_scene": None, "thumb_t": 2, "thumb_dx": 300,
 "title_card": {"after_scene": 5, "lines": ["CHRISTMAS 1914 IN THE TRENCHES", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("And in the middle of no man's land")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-23-christmas-truce-standalone.py")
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

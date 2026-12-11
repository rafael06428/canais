import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"

# "you": a 19-year-old able seaman on HMS Terror (clean-shaven in 1845, bearded by 1848)
YOU = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"beard": 0, "coat": "#24324a", "capc": "#b8322a"}, **kw.pop("look", {})), **kw)
YOUB = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"beard": 1, "coat": "#24324a", "capc": "#b8322a", "hair": "#4a2f1c"}, **kw.pop("look", {})), **kw)
MATE = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"coat": "#3b4a5a", "capc": "#556b2f"}, **kw.pop("look", {})), **kw)
MATE2 = lambda x, y=640, s=1, **kw: P("bulkeley", x, y, s, **kw)
FRANK = lambda x, y=640, s=1, **kw: P("franklin", x, y, s, **kw)
CROZ = lambda x, y=640, s=1, **kw: P("herndon", x, y, s, look=lk({"beard": 0, "hair": "#4a3626"}, **kw.pop("look", {})), **kw)
FITZ = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"beard": 0, "hair": "#2a2018"}, **kw)
GORE = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"coat": "#22385c", "hair": "#8a6a4a"}, **kw)
JANE = lambda x, y=640, s=1, **kw: P("addie", x, y, s, look={"dress": "#2a2a3a"}, **kw)
RAE = lambda x, y=640, s=1, **kw: P("polar", x, y, s, **kw)
DICKENS = lambda x, y=640, s=1, **kw: P("plimsoll", x, y, s, look={"hair": "#6b4a2a"}, **kw)
INUK = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, **kw)
INUK2 = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, look={"coat": "#8a6a44", "hatc": "#e6dcc4"}, **kw)
KOG = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, look={"coat": "#b8322a", "hatc": "#1f1a14"}, **kw)
LOUIE = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, look={"coat": "#556b2f", "hatc": "#3a3a3a", "glasses": 1}, **kw)
ARCH = lambda x, y=640, s=1, **kw: P("scientist", x, y, s, **kw)
DIVER = lambda x, y=640, s=1, **kw: P("diver", x, y, s, **kw)
PROF = lambda x, y=640, s=1, **kw: P("prof", x, y, s, **kw)
WHALER = lambda x, y=640, s=1, **kw: P("cummins", x, y, s, **kw)
HOBSON = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"coat": "#1d2f4f", "hair": "#3a2a1c", "beard": 1}, **kw)

def SHIP(x=640, y=480, s=.8, name="TERROR", **kw):   # Erebus/Terror: 3-masted bomb ship with a funnel (locomotive engine)
    d = {"k": "ship", "x": x, "y": y, "s": s, "funnel": True, "name": name, "waterY": y + 44 * s}; d.update(kw); return d
def ICESHIP(x=640, y=470, s=.8, name="TERROR", **kw):
    d = {"k": "ship", "x": x, "y": y, "s": s, "funnel": True, "name": name, "sails": "furled", "waterY": y + 40 * s}; d.update(kw); return d
SEA_BAND = lambda y=615, h=130, c="#2f6f8f": f'<rect x="-20" y="{y}" width="1320" height="{h}" fill="{c}"/><path d="M-20 {y} Q160 {y - 10} 320 {y} T640 {y} T960 {y} T1300 {y}" stroke="#d6eef8" stroke-width="5" fill="none"/>'
BERG = '<path d="M-160 0 L-120 -120 L-50 -170 L20 -140 L80 -230 L170 0Z" fill="#f4fafc" stroke="#1a1a1a" stroke-width="5"/><path d="M80 -230 L60 -60 L170 0" fill="#cfe3ec" stroke="none"/>'
GRAVES = ('<path d="M-420 60 Q0 20 420 60 L420 90 L-420 90Z" fill="#8a8578" stroke="#1a1a1a" stroke-width="4"/>'
          + ''.join(f'<g transform="translate({x},0)"><path d="M-48 60 L-48 -110 Q0 -150 48 -110 L48 60Z" fill="#e6dcc4" stroke="#1a1a1a" stroke-width="5"/><path d="M-30 -80 L30 -80 M-30 -50 L30 -50 M-30 -20 L20 -20" stroke="#5a4a3a" stroke-width="5"/></g>' for x in (-250, 0, 250)))
CAIRN = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}"/>' for x, y, rx, ry, c in (
          (-70, 0, 60, 34, "#7a7468"), (40, 4, 66, 34, "#8a8578"), (-20, -50, 62, 32, "#6a655c"), (60, -48, 44, 28, "#7a7468"),
          (10, -96, 52, 30, "#8a8578"), (-40, -92, 34, 24, "#6a655c"), (20, -134, 38, 24, "#7a7468"))) + '</g>')
TIN = ('<g stroke="#1a1a1a" stroke-width="4"><rect x="-44" y="-110" width="88" height="110" fill="#b8b8b0"/><ellipse cx="0" cy="-110" rx="44" ry="12" fill="#d8d8d0"/>'
       '<rect x="-44" y="-80" width="88" height="46" fill="#e8dcb8"/><text x="0" y="-62" text-anchor="middle" font-size="14" font-weight="bold" fill="#5a3a22" stroke="none">PRESERVED</text>'
       '<text x="0" y="-42" text-anchor="middle" font-size="14" font-weight="bold" fill="#5a3a22" stroke="none">MEAT</text></g>')
TINS = ''.join(at(TIN, -330 + (i % 7) * 110, 40 - (i // 7) * 120, .95) for i in range(21))
MONKEY = ('<g stroke="#1a1a1a" stroke-width="4"><path d="M40 -20 Q110 -40 90 -110" fill="none" stroke="#6a4a2a" stroke-width="9"/><ellipse cx="0" cy="-30" rx="40" ry="46" fill="#7a5232"/>'
          '<circle cx="0" cy="-100" r="38" fill="#7a5232"/><circle cx="-36" cy="-106" r="14" fill="#c9a07a"/><circle cx="36" cy="-106" r="14" fill="#c9a07a"/>'
          '<ellipse cx="0" cy="-92" rx="26" ry="22" fill="#e0bf98"/><circle cx="-10" cy="-100" r="4" fill="#1a1a1a"/><circle cx="10" cy="-100" r="4" fill="#1a1a1a"/><path d="M-8 -82 Q0 -76 8 -82" fill="none" stroke-width="3"/></g>')
IGLOO = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-130 0 Q-130 -130 0 -130 Q130 -130 130 0Z" fill="#f4fafc"/>'
         '<path d="M-124 -40 L124 -40 M-108 -80 L108 -80 M-70 -112 L70 -112" stroke="#9cb8c8" stroke-width="3"/><path d="M-40 0 Q-40 -50 0 -50 Q40 -50 40 0Z" fill="#2a3440"/></g>')
SLEDGE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-200 20 L200 20 Q230 20 236 0" fill="none" stroke="#5a3a22" stroke-width="10"/>'
          '<path d="M-160 20 L-160 -10 M-60 20 L-60 -10 M40 20 L40 -10 M140 20 L140 -10" stroke="#5a3a22" stroke-width="8"/>'
          '<path d="M-200 -70 Q0 -20 200 -70 L180 -20 Q0 20 -180 -20Z" fill="#7a4e2d"/><path d="M-190 -60 Q0 -16 190 -60" stroke="#c9a06a" stroke-width="4" fill="none"/></g>')
ROPE = lambda x0, y0, x1, y1: f'<path d="M{x0} {y0} Q{(x0 + x1) / 2} {max(y0, y1) + 30} {x1} {y1}" stroke="#c8b89a" stroke-width="5" fill="none"/>'
FORKS = ''.join(f'<g transform="translate({x},0) rotate({r})" stroke="#1a1a1a" stroke-width="3"><rect x="-9" y="-40" width="18" height="150" rx="8" fill="#e6e6ea"/>'
                f'<path d="M-16 -40 L-16 -110 M-5 -40 L-5 -115 M5 -40 L5 -115 M16 -40 L16 -110" stroke="#e6e6ea" stroke-width="7"/><circle cx="0" cy="80" r="12" fill="#c9a54a"/></g>' for x, r in ((-160, -12), (-60, 6), (40, -4), (140, 10)))
BELL = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-26" y="-210" width="52" height="40" fill="#8a6a2a"/><path d="M-110 40 Q-110 -150 0 -175 Q110 -150 110 40 L130 60 L-130 60Z" fill="#c99a3a"/>'
        '<path d="M-118 20 L118 20" stroke="#8a6a2a" stroke-width="8"/><text x="0" y="-40" text-anchor="middle" font-size="44" font-weight="bold" fill="#5a3a12" stroke="none">1845</text>'
        '<path d="M0 -120 L-22 -78 M0 -120 L22 -78 M0 -120 L0 -70" stroke="#5a3a12" stroke-width="7"/><circle cx="0" cy="78" r="18" fill="#8a6a2a"/></g>')
HELI = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-160 -96 L160 -96" stroke-width="7"/><path d="M0 -96 L0 -76" stroke-width="7"/>'
        '<path d="M-90 -76 Q-120 -76 -120 -30 Q-120 10 -60 10 L60 10 Q90 10 90 -30 L90 -76Z" fill="#b8322a"/><path d="M-80 -66 Q-104 -66 -104 -32 L-40 -32 L-40 -66Z" fill="#9cc0d8"/>'
        '<path d="M90 -50 L260 -60 L260 -40 L90 -20Z" fill="#b8322a"/><path d="M250 -90 L270 -30" stroke-width="6"/><path d="M-80 30 L70 30 M-50 10 L-50 30 M40 10 L40 30" stroke-width="6"/></g>')
PINTLE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-90 0 L60 0 L60 -24 L-60 -24 L-60 -90 L-90 -90Z" fill="#8a4a22"/><circle cx="-20" cy="-12" r="6" fill="#5a2a10"/><circle cx="30" cy="-12" r="6" fill="#5a2a10"/></g>')
CAMERA = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-80" y="-60" width="160" height="100" rx="12" fill="#2a2a2e"/><rect x="-50" y="-80" width="50" height="22" fill="#3a3a3e"/>'
          '<circle cx="10" cy="-10" r="34" fill="#5a6a7a"/><circle cx="10" cy="-10" r="18" fill="#9cc0d8"/><rect x="44" y="-50" width="24" height="12" fill="#e8c14a"/></g>')
MASTICE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-12" y="-260" width="24" height="270" fill="#6a4a2a"/><path d="M-60 -200 L60 -200" stroke="#6a4a2a" stroke-width="10"/>'
           '<path d="M-60 10 Q0 -10 60 10" fill="#e9f1f4"/></g>')
WINDOWS = ('<rect width="1280" height="720" fill="#1d4a52"/>' + ''.join(f'<rect x="{x}" y="200" width="150" height="190" fill="#8ab8b8" stroke="#1a1a1a" stroke-width="7"/><path d="M{x + 75} 200 L{x + 75} 390 M{x} 295 L{x + 150} 295" stroke="#1a1a1a" stroke-width="6"/>' for x in (250, 560, 870))
           + '<rect y="390" width="1280" height="40" fill="#3a5a4a"/><rect y="430" width="1280" height="290" fill="#2a3a34"/>'
           + ''.join(f'<ellipse cx="{x}" cy="{560 + (x % 3) * 10}" rx="60" ry="14" fill="#d8d4c4" stroke="#1a1a1a" stroke-width="4"/>' for x in (380, 520, 760, 900)))
SONAR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-330" y="-230" width="660" height="430" rx="20" fill="#2a2a2e"/><rect x="-300" y="-200" width="600" height="340" fill="#5a3a10"/></g>'
         + ''.join(f'<path d="M-300 {-200 + i * 17} L300 {-200 + i * 17}" stroke="#7a5418" stroke-width="5" opacity=".6"/>' for i in range(20))
         + '<path d="M-220 30 L-170 -20 L170 -30 L220 0 L170 30 L-170 40Z" fill="#ffd27a" stroke="#fff4c4" stroke-width="4"/><path d="M-60 -20 L-60 -110 M30 -24 L30 -130 M110 -26 L110 -100" stroke="#ffd27a" stroke-width="8"/><path d="M-200 48 L200 38 L190 80 L-190 90Z" fill="#2a1a08" opacity=".9"/>')
SEAFLOOR = '<path d="M-20 620 Q300 590 640 615 Q960 640 1300 600 L1300 740 L-20 740Z" fill="#4a4a40" stroke="#1a1a1a" stroke-width="5"/>'
WRECK = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-330 0 L330 0 L290 90 L-290 90Z" fill="#3a3a30"/><path d="M-330 0 L-300 -40 L300 -40 L330 0Z" fill="#4a4a3a"/>'
         '<path d="M-120 -40 L-120 -200 M60 -40 L60 -170" stroke="#3a3a30" stroke-width="16"/><path d="M-290 30 L290 30" stroke="#5a5a48" stroke-width="5"/>'
         + ''.join(f'<path d="M{x} -40 Q{x + 10} -90 {x - 6} -140" stroke="#4a7a3a" stroke-width="6" fill="none"/>' for x in (-250, -40, 150, 260)) + '</g>')
NOTE = lambda: I("paper", x=640, y=330, title="ALL WELL", sub="28 MAY 1847", fs=56)
NOTE2 = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-340" y="-230" width="680" height="460" fill="#f3e9c8"/></g>'
         '<text x="0" y="-60" text-anchor="middle" font-size="64" font-weight="bold" fill="#1a1a1a">ALL WELL</text>'
         '<text x="0" y="0" text-anchor="middle" font-size="30" fill="#5a4a3a">28 MAY 1847</text>'
         '<g fill="#8a2a2a" font-size="24" font-weight="bold" text-anchor="middle"><text x="0" y="-170">SHIPS DESERTED 22 APRIL 1848 · 105 MEN</text>'
         '<text x="0" y="110">SIR JOHN FRANKLIN DIED 11 JUNE 1847</text><text x="0" y="180">START TOMORROW FOR BACK\'S FISH RIVER</text></g>')

def MAP(route=0, march=False, dots=()):
    land = "#e9f1f4"
    o = ('<rect width="1280" height="720" fill="#2f4a6a"/><g stroke="#1a1a1a" stroke-width="5" fill="' + land + '">'
         '<path d="M1060 -20 L1300 -20 L1300 520 Q1200 480 1150 380 Q1080 250 1060 -20Z"/>'
         '<path d="M560 -20 L960 -20 Q980 120 900 200 L600 210 Q560 150 560 -20Z"/>'
         '<path d="M880 300 Q1000 260 1050 400 Q1060 560 900 620 Q780 560 800 420Z"/>'
         '<path d="M600 270 L760 260 Q800 360 720 470 L620 460 Q600 380 600 270Z"/>'
         '<path d="M380 260 L540 270 Q560 360 520 420 L400 400 Q360 330 380 260Z"/>'
         '<path d="M380 470 Q460 440 520 480 Q540 540 480 580 Q400 590 370 540Z"/>'
         '<path d="M-20 720 L-20 640 Q200 600 360 640 Q500 620 600 650 Q800 660 900 700 L900 720Z"/>'
         '<path d="M-20 200 L300 220 Q330 400 260 500 L-20 520Z"/></g>'
         '<g font-weight="bold" fill="#f3efe6" font-size="26" stroke="#1a1a1a" stroke-width="6" paint-order="stroke"><text x="1040" y="250" text-anchor="end">BAFFIN BAY</text><text x="660" y="250">BEECHEY I.</text>'
         '<text x="600" y="545">KING WILLIAM I.</text><text x="610" y="700">BACK RIVER</text></g>'
         '<circle cx="640" cy="232" r="9" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/>')
    if route >= 1: o += '<path d="M1180 160 Q1000 220 820 236 Q700 240 640 236" stroke="#b8322a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
    if route >= 2: o += '<path d="M640 236 Q580 260 570 300 Q560 360 470 420 Q440 435 410 440" stroke="#b8322a" stroke-width="7" fill="none" stroke-dasharray="18 12"/><text x="300" y="440" font-size="40" fill="#e8c14a" font-weight="bold">X</text>'
    if march: o += '<path d="M410 448 Q370 500 400 560 Q450 610 560 640" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="10 10"/>'
    for x, y in dots: o += f'<circle cx="{x}" cy="{y}" r="12" fill="#e8c14a" stroke="#1a1a1a" stroke-width="3"/>'
    return o

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Three years from now, a hundred and five men will walk away from two ships frozen in the Arctic ice. Not one of them will come home.",
   V("ice", [ICESHIP(420, 470, .7, name="EREBUS"), ICESHIP(900, 470, .6), I("ridge", x=640, y=580, s=.7, n=10)], time="grey", fx=["snow"], badge=["APRIL 1848", "KING WILLIAM I."], focus=640))
sc("You're nineteen, an able seaman on one of those ships. And it's the most famous disaster in the history of polar exploration.",
   V("deck", [YOU(640, 650, 1.15, face="happy")], time="day", fx=["snow"], focus=640))
sc("Remember one thing. A single sheet of paper, hidden under a pile of stones. It's the only message these men ever left.",
   V("ice", [R(CAIRN, 640, 610, 1.3), I("paper", x=640, y=260, title="?", sub="", fs=80, at=1.2, s=.6)], time="grey", fx=["snow"], focus=640))
sc("Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("ice", [YOU(520, 650, 1.05, face="stern"), ICESHIP(980, 470, .5)], time="dusk", fx=["snow"], focus=640))

# ---------------- DEPARTURE ----------------
ch("MAY 19, 1845  ·  THE THAMES", "May 1845: Departure")
sc("May nineteenth, 1845. Greenhithe, on the River Thames, east of London. A cheering crowd lines the shore.",
   V("harbor", [SHIP(480, 520, .7, name="EREBUS", sails="set"), SHIP(900, 530, .6, sails="set")], time="day", castle=False, badge=["MAY 19, 1845", "GREENHITHE"], focus=640))
sc("Two Royal Navy ships, Erebus and Terror, are leaving to find the Northwest Passage. A sea route over the top of North America, to Asia.",
   V("plain", [R(MAP(), 0, 0, 1), I("raw", svg='<path d="M1180 160 Q900 200 640 236 Q300 280 -20 300" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="18 12"/><text x="40" y="270" font-size="34" font-weight="bold" fill="#e8c14a">TO ASIA?</text>', from_=1.2)], color="#2f4a6a", focus=640))
sc("For three hundred years, explorers have tried to sail through it. Every one of them has failed.",
   V("plain", [I("count", to=300, post=" YEARS", at=.4, dur=1.6, fs=110, y=330), I("text", text="NO ONE MADE IT", fs=54, y=470, c="#e8c14a", at="@failed")], color="#2f4a6a", focus=640))
sc("Your commander is Sir John Franklin. He's fifty-nine, a hero of the Arctic, famous across Britain.",
   V("deck", [FRANK(640, 650, 1.2, face="happy")], time="day", bubble={"text": "SIR JOHN", "x": 640, "y": 200}, focus=640))
sc("You serve on HMS Terror, under Captain Francis Crozier, an Irishman who has spent more years in the ice than almost anyone alive.",
   V("deck", [CROZ(500, 650, 1.1, face="stern"), YOU(800, 650, 1, face="calm")], time="day", bubble={"text": "CAPTAIN CROZIER", "x": 500, "y": 200}, focus=640))
sc("In all, a hundred and twenty-nine men will sail into the ice. It's the best-equipped Arctic expedition Britain has ever sent.",
   V("plain", [I("count", to=129, post=" MEN", at=.5, dur=1.8, fs=120, y=360)], color="#22385c", focus=640))
sc("Each ship has a steam engine, taken from a railway locomotive, to drive a propeller through the ice.",
   V("engine", [YOU(640, 640, 1.05, face="shock")], bubble={"text": "A TRAIN ENGINE?", "x": 640, "y": 190}, focus=640))
sc("Thousands of tins of preserved meat, soup and vegetables. Lemon juice against scurvy. Live cattle, pigs and hens.",
   V("plain", [R(TINS, 640, 520, 1), I("text", text="3 YEARS OF FOOD", fs=64, y=160, at=.8)], color="#3a4a5a", focus=640))
sc("And on board, a Newfoundland dog named Neptune, a cat, and a monkey, a gift from Lady Franklin.",
   V("deck", [I("dog", x=480, y=650, s=.9, c="#2a2420"), R(MONKEY, 800, 640, 1.1)], time="day", bubble={"text": "NEPTUNE", "x": 480, "y": 260}, bubble2={"text": "A MONKEY?!", "x": 820, "y": 300, "at": "@monkey"}, focus=640))
sc("Your first choice. Sign on for three years in the ice, or stay home? Glory waits. You sign.",
   V("harbor", [YOU(640, 650, 1.1, face="worry")], time="day", castle=False, bubble={"text": "SIGN ON?", "x": 420, "y": 200}, bubble2={"text": "STAY HOME?", "x": 860, "y": 230, "at": "@stay", "tail": "right"}, focus=640))

# ---------------- BAFFIN BAY ----------------
ch("JULY 1845  ·  BAFFIN BAY", "July 1845: Last sighting")
sc("July 1845. Baffin Bay, between Greenland and Canada. Icebergs the size of churches drift past the ships.",
   V("sea", [R(BERG, 300, 470, 1.4), SHIP(820, 470, .65, sails="set")], time="day", horizon=440, badge=["JULY 1845", "BAFFIN BAY"], focus=640))
sc("At a Greenland harbour, a few sick men were sent home. They are the luckiest people in this story.",
   V("sea", [I("longboat", x=640, y=560, s=1.1, n=4, sail=False)], time="day", horizon=440, bubble={"text": "LUCKY!", "x": 640, "y": 230}, focus=640))
sc("Late July. Two whaling ships find Erebus and Terror moored to an iceberg, waiting for the ice to clear.",
   V("sea", [R(BERG, 640, 470, 1.5), SHIP(400, 480, .5, name="EREBUS"), SHIP(880, 480, .45), WHALER(1100, 690, .7, face="happy", pose="wave")], time="day", horizon=440, focus=640))
sc("No European will ever see these men alive again.",
   V("plain", [I("text", text="LAST SEEN", fs=110, y=330, at=.4), I("text", text="JULY 1845", fs=56, y=450, c="#e8c14a", at=1.2)], color="#1e1e22", focus=640))

# ---------------- BEECHEY ISLAND ----------------
ch("WINTER 1845  ·  BEECHEY ISLAND", "Winter 1845: Beechey Island")
sc("They don't get far that first year. The ships freeze in for the winter beside a tiny, bare island called Beechey.",
   V("plain", [R(MAP(1), 0, 0, 1)], color="#2f4a6a", badge=["SEPT 1845", "BEECHEY ISLAND"], focus=640))
sc("In October, the sun sets, and doesn't rise again for three months. Total darkness, all day long.",
   V("ice", [ICESHIP(640, 470, .8, lights=True)], time="night", fx=["snow"], badge=["NOV 1845", "THE DARK"], focus=640))
sc("Then, on New Year's Day, 1846, a young stoker from your own ship dies. John Torrington. He was twenty.",
   V("below", [YOU(640, 640, 1.1, face="sad")], fx=["dark"], badge=["JAN 1, 1846", None], focus=640))
sc("Three days later, John Hartnell from Erebus. In April, a Royal Marine, William Braine. Remember those three names.",
   V("plain", [I("text", text="TORRINGTON", fs=64, y=240, at=.3), I("text", text="HARTNELL", fs=64, y=350, at="@Hartnell"), I("text", text="BRAINE", fs=64, y=460, at="@Braine")], color="#2a2a30", focus=640))
sc("They're buried in the frozen gravel of Beechey Island, under three wooden headboards facing the sea.",
   V("ice", [R(GRAVES, 640, 560, 1.1)], time="grey", fx=["snow"], focus=640))
sc("Why did three healthy young men die so fast? You'll hear what scientists found, a hundred and forty years later.",
   V("ice", [YOU(640, 650, 1.05, face="worry")], time="grey", fx=["snow"], bubble={"text": "WHY?", "x": 640, "y": 210}, focus=640))

# ---------------- BESET ----------------
ch("SEPT 12, 1846  ·  BESET", "Sept 1846: Beset in the ice")
sc("Summer 1846. The ice breaks up, and Franklin sails south, through channels no ship has ever entered.",
   V("plain", [R(MAP(2), 0, 0, 1)], color="#2f4a6a", badge=["SUMMER 1846", None], focus=600))
sc("Ahead lies King William Island. Franklin chooses to pass on its west side. It's the wrong side.",
   V("deck", [FRANK(520, 650, 1.1, face="stern", pose="point"), CROZ(820, 650, 1, face="worry")], time="day", bubble={"text": "WEST!", "x": 520, "y": 200}, focus=640))
sc("From the north, a river of old, thick ice grinds down the channel every year, and jams against the island.",
   V("ice", [I("ridge", x=420, y=620, s=.8, n=6, grow=True, growDur=3), I("ridge", x=900, y=630, s=.8, n=5, grow=True, growAt=1, growDur=3)], time="grey", shakeAt=1.5, focus=640))
sc("September twelfth, 1846. The ice closes around both ships, and freezes solid.",
   V("ice", [ICESHIP(420, 470, .7, name="EREBUS"), ICESHIP(900, 470, .6), I("ridge", x=640, y=580, s=.7, n=10, grow=True, growDur=3)], time="grey", fx=["snow"], cam="zoom", zoomAt=.5, cx=640, cy=450, badge=["SEPT 12, 1846", "BESET"], focus=640))
sc("Your next choice. Trust the tins, or hunt? Game is scarce here, and there are a hundred and twenty-nine mouths.",
   V("ice", [YOU(480, 650, 1, face="worry", pose="idle"), R(TIN, 820, 640, 1.2)], time="grey", bubble={"text": "THE TINS?", "x": 820, "y": 300}, focus=640))
sc("You can't know it yet, but the summer melt never comes. Not that year. Not the next.",
   V("ice", [ICESHIP(640, 470, .8)], time="dusk", fx=["snow"], badge=["1847", None], focus=640))

# ---------------- MAY 1847 ----------------
ch("MAY 1847  ·  ALL WELL", "May 1847: All well")
sc("May 1847. Lieutenant Graham Gore leads a party across the ice, to King William Island.",
   V("ice", [GORE(420, 650, 1.05, face="calm", pose="walk"), YOU(700, 650, 1, face="calm", pose="walk")], time="day", badge=["MAY 28, 1847", "KING WILLIAM I."], focus=560))
sc("You're with him. You build a cairn of stones, and leave a note inside, in a metal cylinder.",
   V("ice", [YOU(440, 650, 1.05, face="calm", pose="idle"), R(CAIRN, 800, 610, 1.1)], time="day", fx=["snow"], focus=640))
sc("The note ends with two words. All well.",
   V("plain", [I("paper", x=640, y=330, title="ALL WELL", sub="28 MAY 1847", fs=72)], color="#3a3a42", focus=640))
sc("Two weeks later, on June eleventh, 1847, Sir John Franklin dies on board Erebus. Nobody knows why.",
   V("below", [CROZ(640, 640, 1.1, face="sad")], fx=["dark"], badge=["JUNE 11, 1847", None], focus=640))
sc("Captain Crozier takes command. Your captain is now in charge of a hundred and twenty men, trapped in the ice.",
   V("ice", [CROZ(640, 650, 1.15, face="stern")], time="grey", fx=["snow"], bubble={"text": "I COMMAND.", "x": 640, "y": 200}, focus=640))
sc("Then comes the second winter in the same spot. The tins are running low. The lemon juice is losing its power.",
   V("ice", [ICESHIP(640, 470, .8, lights=True)], time="night", fx=["snow"], badge=["WINTER 1847", None], focus=640))
sc("Men's gums bleed. Old wounds open. Scurvy. And officers are dying faster than anyone would expect.",
   V("below", [YOUB(480, 640, 1, face="sad", pose="sit"), MATE(780, 640, 1, face="sad", pose="sit")], fx=["dark"], focus=640))

# ---------------- ABANDON ----------------
ch("APRIL 22, 1848  ·  ABANDON SHIP", "April 1848: Abandon ship")
sc("April 1848. Nineteen months frozen in. Twenty-four men are dead. The food will be gone this summer.",
   V("plain", [I("count", to=19, post=" MONTHS", at=.3, dur=1.4, fs=100, y=280), I("count", to=24, post=" DEAD", at="@Twenty-four", dur=1.2, fs=80, y=430, c="#e8c14a")], color="#1e1e22", badge=["APRIL 1848", None], focus=640))
sc("Crozier makes a terrible decision. On April twenty-second, the ships are deserted. All hundred and five survivors go onto the ice.",
   V("ice", [CROZ(560, 650, 1.1, face="stern", pose="point"), ICESHIP(980, 470, .55)], time="grey", badge=["APRIL 22, 1848", None], bubble={"text": "ALL OUT.", "x": 560, "y": 210}, focus=640))
sc("Here's your choice. Stay with the ships, your only shelter, and hope they float free. Or walk.",
   V("ice", [YOUB(640, 650, 1.05, face="worry"), ICESHIP(1000, 470, .5)], time="grey", bubble={"text": "STAY?", "x": 380, "y": 230}, bubble2={"text": "WALK?", "x": 900, "y": 200, "at": "@walk", "tail": "right"}, focus=640))
sc("Crozier's plan is to walk south, to the mouth of the Back River on the mainland.",
   V("plain", [R(MAP(2, march=True), 0, 0, 1)], color="#2f4a6a", focus=560))
sc("From there, up a river full of rapids, for hundreds of miles, to a fur-trading post. On foot. Starving.",
   V("plain", [I("text", text="HUNDREDS OF MILES", fs=72, y=300, at=.3), I("text", text="ON FOOT", fs=90, y=430, c="#e8c14a", at="@foot")], color="#2f4a6a", focus=640))
sc("The men load the ship's boats onto heavy wooden sledges, and pull them across the ice with ropes.",
   V("ice", [YOUB(300, 650, 1, face="stern", pose="walk", lean=12), MATE(470, 650, 1, face="stern", pose="walk", lean=12), R(ROPE(520, 560, 700, 590), 0, 0, 1), R(SLEDGE, 880, 600, 1)], time="grey", fx=["snow"], focus=600))
sc("One boat and its sledge will later be weighed at around six hundred kilos. Six men in harness can barely move it.",
   V("ice", [R(SLEDGE, 640, 590, 1.3), I("count", to=600, post=" KG", at=.6, dur=1.5, fs=100, y=220)], time="grey", focus=640))
sc("Three days of hauling bring you to Victory Point, on King William Island. Fifteen miles. That's all.",
   V("ice", [YOUB(640, 650, 1.1, face="sad")], time="dusk", fx=["snow"], badge=["APRIL 25, 1848", "VICTORY POINT"], focus=640))

# ---------------- THE NOTE ----------------
ch("APRIL 25, 1848  ·  THE NOTE", "April 25, 1848: The note")
sc("There, someone opens Gore's cairn, and takes out the note from the year before. All well.",
   V("ice", [R(CAIRN, 520, 610, 1.1), FITZ(820, 650, 1, face="sad", pose="idle")], time="dusk", fx=["snow"], focus=640))
sc("Captain Fitzjames writes around its edges, in the margins. There's no other paper to spare.",
   V("ice", [FITZ(640, 650, 1.1, face="sad", pose="write")], time="dusk", fx=["snow"], bubble={"text": "THE MARGINS", "x": 640, "y": 200}, focus=640))
sc("Ships deserted on April twenty-second. Sir John Franklin died eleventh June 1847. Nine officers and fifteen men dead.",
   V("plain", [R(NOTE2, 640, 360, 1.1)], color="#3a3a42", focus=640))
sc("And the last line. Start on tomorrow, the twenty-sixth, for Back's Fish River. Crozier signs it too.",
   V("plain", [R(NOTE2, 640, 360, 1.25)], color="#3a3a42", focus=640))
sc("Back into the cairn it goes. It's the only written word anyone will ever find from these men.",
   V("ice", [R(CAIRN, 640, 610, 1.3)], time="night", fx=["snow"], focus=640))
sc("So what do you keep? Food? A rifle? Warm socks? Many officers keep their silver forks and spoons, engraved with family crests.",
   V("plain", [R(FORKS, 640, 380, 1.3), I("text", text="WHAT DO YOU KEEP?", fs=54, y=150, at=.4)], color="#2a2a30", focus=640))

# ---------------- THE MARCH ----------------
ch("SUMMER 1848  ·  THE MARCH", "Summer 1848: The march")
sc("April twenty-sixth. The march begins, down the west coast of King William Island.",
   V("ice", [YOUB(380, 650, 1, face="stern", pose="walk", lean=12), MATE(540, 650, 1, face="stern", pose="walk", lean=12), R(ROPE(590, 560, 740, 590), 0, 0, 1), R(SLEDGE, 920, 600, .9)], time="day", fx=["snow"], badge=["APRIL 26, 1848", "THE MARCH"], focus=620))
sc("Men begin to fall behind. Some are too sick to walk, and ride in the boats. That makes the boats heavier.",
   V("ice", [MATE(480, 650, 1, face="sad", pose="kneel"), YOUB(780, 650, 1, face="worry", pose="point")], time="grey", fx=["snow"], focus=620))
sc("And here's a choice historians still argue about. Some men, it seems, turn back toward the ships.",
   V("ice", [YOUB(640, 650, 1.05, face="worry", flip=True), ICESHIP(1000, 470, .45)], time="grey", bubble={"text": "GO BACK?", "x": 640, "y": 210}, focus=640))
sc("Most historians now think a group re-boarded the ships, and that at least one ship drifted, or was sailed, far to the south.",
   V("ice", [ICESHIP(640, 470, .75, name="EREBUS", sails="set")], time="dusk", focus=640))
sc("Meanwhile, the others keep walking. One summer evening, they meet a family of Inuit hunters, camped by the shore.",
   V("ice", [YOUB(380, 650, 1, face="shock"), INUK(780, 650, 1, face="calm"), R(IGLOO, 1060, 620, .8)], time="dusk", badge=["SUMMER 1848", "WASHINGTON BAY"], focus=640))
sc("The Inuit later remembered a tall white man who could speak a little of their language. They called him Aglooka.",
   V("ice", [CROZ(520, 650, 1.1, face="calm", pose="point", look={"beard": 1, "hair": "#5a4a3a"}), INUK(820, 650, 1, face="look")], time="dusk", bubble={"text": "AGLOOKA", "x": 520, "y": 200}, focus=640))
sc("Many think Aglooka was Crozier himself. The hunters share seal meat with the starving sailors.",
   V("ice", [YOUB(480, 650, 1, face="happy", pose="idle"), I("seal", x=800, y=640, s=.9)], time="dusk", focus=640))
sc("Your choice. Stay with the hunters and learn their ways. Or march on with your officers, in your navy uniform.",
   V("ice", [YOUB(640, 650, 1.05, face="worry"), INUK(960, 650, .9, face="calm")], time="dusk", bubble={"text": "STAY?", "x": 380, "y": 230}, bubble2={"text": "MARCH ON?", "x": 760, "y": 180, "at": "@march", "tail": "right"}, focus=640))
sc("The hunters can't feed forty men. After a few days, they move on, and the sailors march south.",
   V("ice", [INUK(380, 650, .95, face="sad", pose="walk", flip=True), YOUB(840, 650, 1, face="sad", pose="walk")], time="dusk", fx=["snow"], focus=640))
sc("From here, the story is told only by the bones, the relics, and the Inuit. Men died where they fell, along that coast.",
   V("ice", [I("text", text="THE COAST", fs=100, y=260, at=.4)], time="night", fx=["snow"], focus=640))
sc("Inuit elders later spoke of a terrible end, near the Back River. The last survivors may have lived until 1850.",
   V("plain", [R(MAP(2, march=True, dots=((400, 500), (420, 570), (520, 630))), 0, 0, 1)], color="#2f4a6a", focus=560))
sc("Not one of the hundred and twenty-nine men ever reached home.",
   V("plain", [I("count", to=129, post=" MEN", at=.3, dur=1.4, fs=110, y=290), I("text", text="0 CAME HOME", fs=80, y=450, c="#e8c14a", at="@home")], color="#1e1e22", focus=640))

# ---------------- LADY JANE ----------------
ch("1848-1854  ·  LADY JANE", "1848-1854: Lady Jane Franklin")
sc("In London, one woman refuses to give up. Lady Jane Franklin, Sir John's wife.",
   V("london", [JANE(640, 650, 1.15, face="stern")], time="grey", badge=["1848", "LONDON"], focus=640))
sc("She writes to the Navy, to newspapers, even to the President of the United States. She spends her own fortune.",
   V("desk", [JANE(520, 650, 1.1, face="stern", pose="write"), I("paper", x=880, y=320, title="FIND THEM", sub="", fs=44, at=.8, s=.8)], focus=640))
sc("The government offers twenty thousand pounds to anyone who helps the lost men. It's one of the biggest searches in history.",
   V("plain", [I("text", text="£20,000", fs=140, y=320, at=.4), I("text", text="REWARD", fs=60, y=450, c="#e8c14a", at="@twenty")], color="#22385c", focus=640))
sc("More than thirty expeditions sail into the Arctic, looking for Franklin. Some of them get trapped too.",
   V("sea", [SHIP(320, 480, .45, name="", sails="set"), SHIP(660, 470, .5, name="", sails="set"), SHIP(1000, 480, .42, name="", sails="set")], time="day", horizon=440, focus=640))
sc("In 1854, a Scottish doctor, John Rae, comes back with news. Rae travels the Arctic like the Inuit. Light, fast, in furs.",
   V("ice", [RAE(640, 650, 1.15, face="calm"), R(IGLOO, 980, 620, .8)], time="day", badge=["1854", None], focus=640))
sc("Inuit hunters have told him about the dying men, and sold him their silver forks and spoons.",
   V("ice", [RAE(460, 650, 1, face="worry"), INUK2(780, 650, 1, face="calm", pose="idle"), R(FORKS, 1040, 560, .4)], time="day", focus=640))
sc("They've also told him that, at the very end, some of the men were driven by hunger to something unthinkable.",
   V("ice", [RAE(640, 650, 1.1, face="sad")], time="grey", fx=["snow"], focus=640))
sc("Britain is outraged, at Rae and at the Inuit. Even Charles Dickens writes that the Inuit must be lying.",
   V("desk", [DICKENS(640, 650, 1.15, face="stern", pose="point")], bubble={"text": "LIES!", "x": 640, "y": 200}, badge=["1854", "LONDON"], focus=640))
sc("The Inuit weren't lying. It would take more than a hundred and fifty years for the world to admit how right they were.",
   V("ice", [INUK2(520, 650, 1.05, face="calm"), INUK(800, 650, 1, face="calm")], time="dusk", fx=["snow"], focus=640))

# ---------------- MAY 1859 ----------------
ch("MAY 1859  ·  THE CAIRN", "May 1859: The note is found")
sc("1859. Lady Franklin buys a small steam yacht, the Fox, and sends it north under Captain Leopold McClintock.",
   V("sea", [SHIP(640, 480, .6, name="FOX", sails="set")], time="day", horizon=440, badge=["1859", "THE FOX"], focus=640))
sc("In May, Lieutenant William Hobson sledges along the coast of King William Island. At Victory Point, he finds a cairn.",
   V("ice", [HOBSON(420, 650, 1.05, face="shock", pose="point"), R(CAIRN, 800, 610, 1.1)], time="day", fx=["snow"], badge=["MAY 1859", "VICTORY POINT"], focus=640))
sc("All well, it says. And around the edges, the story of how it all went wrong. The note you helped leave, eleven years before.",
   V("plain", [R(NOTE2, 640, 360, 1.15)], color="#3a3a42", focus=640))
sc("Further south, the searchers find one of the boats, still on its sledge. Inside are the remains of two men.",
   V("ice", [R(SLEDGE, 640, 600, 1.2)], time="grey", fx=["snow"], focus=640))
sc("And a strange cargo. Silver forks and spoons. Books. Soap. Slippers. Curtain rods. Things only the desperate, or the confused, would drag across the Arctic.",
   V("plain", [R(FORKS, 420, 380, .9), I("text", text="BOOKS", fs=60, y=220, x=900, at="@Books"), I("text", text="SOAP", fs=60, y=330, x=900, at="@Soap"), I("text", text="SLIPPERS", fs=60, y=440, x=900, at="@Slippers")], color="#2a2a30", focus=640))
sc("Strangest of all, the boat was pointing north. Back toward the ships.",
   V("ice", [R(SLEDGE, 640, 600, 1.2), I("text", text="NORTH ↑", fs=90, y=220, c="#e8c14a", at="@north")], time="grey", fx=["snow"], focus=640))

# ---------------- THE SCIENTISTS ----------------
ch("1984  ·  BEECHEY ISLAND", "1984: The scientists")
sc("1984. A Canadian scientist, Owen Beattie, gets permission to open the three graves on Beechey Island.",
   V("ice", [PROF(480, 650, 1.05, face="calm", look={"coat": "#e0662a"}), R(GRAVES, 900, 560, .6)], time="day", badge=["1984", "BEECHEY ISLAND"], focus=640))
sc("Torrington, Hartnell, Braine. The frozen ground has kept them so well that scientists can study them, almost a hundred and forty years later.",
   V("plain", [I("text", text="TORRINGTON", fs=56, y=240, at=.3), I("text", text="HARTNELL", fs=56, y=340, at="@Hartnell"), I("text", text="BRAINE", fs=56, y=440, at="@Braine")], color="#2a2a30", focus=640))
sc("They find very high levels of lead. Maybe from the solder sealing those food tins, or from the ships' water system.",
   V("plain", [R(TIN, 640, 520, 2), I("text", text="LEAD", fs=120, y=200, c="#e8c14a", at="@lead")], color="#3a4a5a", focus=640))
sc("Pneumonia, tuberculosis, scurvy, starvation, and nineteen months in the ice. Historians still argue about what mattered most.",
   V("plain", [I("text", text="COLD", fs=70, y=200, at=.2), I("text", text="SCURVY", fs=70, y=300, at="@scurvy"), I("text", text="HUNGER", fs=70, y=400, at="@starvation"), I("text", text="ICE", fs=70, y=500, c="#e8c14a", at="@ice")], color="#2f4a6a", focus=640))

# ---------------- FOUND ----------------
ch("SEPT 2014  ·  FOUND", "2014-2016: The ships are found")
sc("But the ships themselves were never found. For a hundred and sixty years, searchers looked in the wrong places.",
   V("sea", [I("raw", svg='<circle cx="640" cy="560" r="80" fill="none" stroke="#e8c14a" stroke-width="6" stroke-dasharray="14 10"/>')], time="grey", horizon=430, badge=["1859-2014", "THE SEARCH"], focus=640))
sc("An Inuk historian, Louie Kamookak, spent decades recording what elders remembered about the ships.",
   V("ice", [LOUIE(560, 650, 1.1, face="calm", pose="write"), INUK2(860, 650, .95, face="calm", pose="point")], time="day", badge=["1980s", "GJOA HAVEN"], focus=640))
sc("September first, 2014. A helicopter lands on a tiny island in that area. The pilot spots a rusty piece of iron on the rocks.",
   V("sea", [R(HELI, 420, 300, 1), ARCH(860, 650, 1, face="shock", pose="point"), R(PINTLE, 1040, 640, .8)], time="day", horizon=430, badge=["SEPT 1, 2014", "QUEEN MAUD GULF"], focus=640))
sc("It's part of a lifting frame from a Royal Navy ship, stamped with a government mark. The search team moves its boats there.",
   V("plain", [R(PINTLE, 640, 420, 2.4), I("text", text="ROYAL NAVY", fs=60, y=560, c="#e8c14a", at="@Navy")], color="#3a3a42", focus=640))
sc("The next morning, within minutes, the sonar screen lights up. A ship, sitting upright on the seabed.",
   V("plain", [R(SONAR, 640, 380, 1.1)], color="#1c2a44", badge=["SEPT 2, 2014", None], focus=640))
sc("It's HMS Erebus. Franklin's own ship. On the first dive, divers find her bell, cast in 1845.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(WRECK, 640, 560, 1), DIVER(900, 330, .8, face="shock", pose="row")], fx=["dark"], focus=640))
sc("Two years later, an Inuk hunter, Sammy Kogvik, tells searchers what he once saw from his snowmobile.",
   V("ice", [KOG(640, 650, 1.15, face="calm")], time="day", badge=["SEPT 2016", "GJOA HAVEN"], focus=640))
sc("A tall wooden pole, sticking up out of the sea ice. He took a photo. Then he lost the camera.",
   V("ice", [R(MASTICE, 500, 560, 1.1), R(CAMERA, 900, 560, .9)], time="day", fx=["snow"], bubble={"text": "LOST IT!", "x": 900, "y": 300, "at": "@lost"}, focus=640))
sc("They go to look, in a place called Terror Bay. In just a couple of hours, they find HMS Terror. Your ship.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(WRECK, 640, 560, 1), I("text", text="HMS TERROR", fs=80, y=160, c="#e8c14a", at="@Terror")], badge=["SEPT 3, 2016", "TERROR BAY"], focus=640))
sc("She's almost perfect. Glass still in her windows. Plates on the shelves. As if her crew had just stepped out.",
   V("plain", [R(WINDOWS, 0, 0, 1)], color="#1d4a52", fx=["dark"], focus=640))
sc("Both wrecks were exactly where the Inuit had said, for a hundred and fifty years.",
   V("ice", [LOUIE(480, 650, 1.05, face="happy"), KOG(800, 650, 1.05, face="happy")], time="day", bubble={"text": "WE TOLD YOU", "x": 640, "y": 200}, focus=640))
sc("Today, scientists are still matching bones to living relatives with DNA. Six men have their names back, including Captain Fitzjames.",
   V("museum", [ARCH(640, 660, 1.05, face="happy"), I("count", to=6, post=" NAMES", at=.6, dur=1.2, fs=100, y=220)], badge=["2021-2026", "DNA"], focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "The answer: would you have survived?")
sc("So. Would you have survived the Franklin expedition?",
   V("ice", [YOUB(640, 650, 1.15, face="worry")], time="dusk", fx=["snow"], badge=["1848", "THE ANSWER"], focus=640))
sc("Probably not. All hundred and twenty-nine men died. The only crew who got home were the sick men sent back from Greenland.",
   V("plain", [I("text", text="129 MEN", fs=110, y=280, at=.2), I("text", text="0 CAME HOME", fs=80, y=420, c="#e8c14a", at="@Greenland")], color="#1e1e22", focus=640))
sc("Stay with the ships, and you'd have run out of food. March south pulling silver forks, and the cold would have taken you.",
   V("ice", [YOUB(480, 650, 1, face="sad", lean=12), R(SLEDGE, 840, 600, .8)], time="night", fx=["snow"], focus=640))
sc("Your best chance? The choice almost nobody made. Stay with the Inuit, travel light, and live the way people had lived there for centuries.",
   V("ice", [YOUB(440, 650, 1, face="happy", look={"coat": "#8a6a44", "capc": "#e6dcc4"}), INUK(760, 650, 1, face="happy"), R(IGLOO, 1060, 620, .8)], time="day", focus=640))
sc("John Rae did exactly that, and walked the same coast safely. The Arctic didn't kill everyone. It killed the people who wouldn't learn.",
   V("ice", [RAE(640, 650, 1.15, face="calm", pose="walk")], time="dawn", fx=["snow"], focus=640))
sc("And that sheet of paper under the stones? All well, it says, in the middle. And all around it, the truth, written in the margins.",
   V("plain", [R(NOTE2, 640, 360, 1.15)], color="#3a3a42", focus=640))
sc("Which would you choose? The ships, the march, or the Inuit? Tell me in the comments. And subscribe, for a new true story every day.",
   V("ice", [YOUB(640, 650, 1.1, face="look"), ICESHIP(1040, 470, .4)], time="dusk", fx=["snow"], bubble={"text": "SHIPS?", "x": 380, "y": 160}, bubble2={"text": "MARCH?", "x": 640, "y": 120, "at": 2.2}, badge=["1848", "YOUR CHOICE"], focus=640))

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
shorts = [
 # 0 cut: POV choice ("you" + exact number)
 {"label": "19 MONTHS", "footer": FS, "title": "Your Ship Has Been Frozen in the Ice for 19 Months. Do You Walk? #Shorts",
  "description": "April 1848: Franklin's ships Erebus and Terror have been stuck in the Arctic ice for 19 months. 105 men decide to walk. Would you stay, or go? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Franklin #Shorts" + SUB,
  "blocks": [B("Or do you walk?", "Here's your choice. Stay with the ships"),
             B("1848. Your ship has been frozen in the Arctic ice for nineteen months. Twenty-four men are already dead.", "April 1848. Nineteen months frozen in."),
             B("The food will run out this summer. Your captain orders all hundred and five survivors onto the ice.", "Crozier makes a terrible decision."),
             B("The plan: drag the boats on sledges, hundreds of miles south, toward a river and a fur-trading post.", "The men load the ship's boats"),
             B("Not one of them made it home. Their ship was found in 2016, almost perfect. So, do you stay with the ship?", "She's almost perfect.")]},
 # 1 cut: discovery + strange object
 {"label": "SILVER FORKS", "footer": FS, "title": "Found on a Sledge in the Arctic: A Boat Full of Silver Forks #Shorts",
  "description": "In 1859, searchers for the lost Franklin expedition found a lifeboat on a sledge in the Arctic, full of silver forks, books, soap and slippers. Full story: {LONG_URL}" + TAIL + "\n\n#History #Franklin #Arctic #Shorts" + SUB,
  "blocks": [B("a boat full of silver forks.", v=V("plain", [R(FORKS, 640, 380, .95)], color="#2a2a30", focus=640)),
             B("1859. Searchers are combing the Arctic for a hundred and twenty-nine men who vanished with Sir John Franklin.", "In May, Lieutenant William Hobson sledges", fx=440),
             B("On a frozen beach they find a ship's boat, still on its sledge. Boat and sledge, around six hundred kilos.", "One boat and its sledge will later"),
             B("Inside: books, soap, slippers, curtain rods, and dozens of pieces of silver, engraved with officers' family crests.", "And a strange cargo.", fx=800),
             B("Strangest of all, it was pointing north, back toward the ships they'd abandoned.", "Strangest of all, the boat was pointing north."),
             B("Nobody came home. All they left was", "Not one of the hundred and twenty-nine")]},
 # 2 cut: famous person tied to the story (copies "Sherlock Holmes writer")
 {"label": "DICKENS", "footer": FS, "title": "Charles Dickens Called These Arctic Hunters Liars. They Were Right #Shorts",
  "description": "In 1854, Inuit hunters told explorer John Rae what happened to the lost Franklin expedition. Charles Dickens wrote that they must be lying. 160 years later, the ships turned up exactly where the Inuit said. Full story: {LONG_URL}" + TAIL + "\n\n#History #CharlesDickens #Franklin #Shorts" + SUB,
  "blocks": [B("were telling the truth.", v=V("ice", [INUK2(560, 650, 1.05, face="happy"), INUK(730, 650, 1, face="happy")], time="day", bubble={"text": "WE TOLD YOU", "x": 640, "y": 220}, focus=640)),
             B("1854. Britain is desperate to know what happened to Sir John Franklin's lost Arctic expedition. A hundred and twenty-nine men, vanished.", "In London, one woman refuses to give up."),
             B("A doctor, John Rae, brings back what Inuit hunters told him. The men died starving, on the ice, in a terrible way.", "Inuit hunters have told him", fx=600),
             B("Britain is furious. Charles Dickens himself writes that the Inuit must be lying.", "Britain is outraged, at Rae"),
             B("In 2014 and 2016, both lost ships were found, exactly where the Inuit had said. The hunters Dickens called liars", "Two years later, an Inuk hunter")]},
 # 3 standalone inserted here (cartoon, own visuals)
 # 4 cut: discovery thanks to an ordinary object
 {"label": "LOST CAMERA", "footer": FS, "rate": "+8%", "title": "Found Thanks to a Lost Camera: A Ship Missing for 168 Years #Shorts",
  "description": "HMS Terror vanished in the Arctic in 1848 with Franklin's expedition. In 2016 an Inuk hunter remembered a pole sticking out of the ice he had once photographed, before losing the camera. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #Franklin #Shorts" + SUB,
  "blocks": [B("then he lost the camera.", v=V("ice", [R(MASTICE, 560, 580, 1), R(CAMERA, 760, 600, .75)], time="day", fx=["snow"], bubble={"text": "LOST IT!", "x": 700, "y": 280, "at": "@lost"}, focus=640)),
             B("1848. HMS Terror is abandoned in the Arctic ice. Her whole crew dies trying to walk to safety. The ship vanishes.", "Crozier makes a terrible decision."),
             B("For a hundred and sixty-eight years, search after search fails to find her.", "But the ships themselves were never found."),
             B("Then, in 2016, an Inuk hunter, Sammy Kogvik, remembers something. Years ago, on his snowmobile, he saw a wooden pole sticking out of the sea ice.", "Two years later, an Inuk hunter"),
             B("The searchers go there, and within hours, there she is. Glass still in her windows. And all because a man took a photo, and", "She's almost perfect.")]},
 # 5 cut: "famous anchor" + choice (Northwest Passage / Erebus bell)
 {"label": "THE BELL", "footer": FS, "rate": "+6%", "title": "Divers Found This Ship's Bell 169 Years After Its Crew Vanished #Shorts",
  "description": "In 2014 divers found HMS Erebus, Sir John Franklin's flagship, lost in the Arctic since 1848. On the first dive they recovered her bronze bell, cast in 1845. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #Arctic #Shorts" + SUB,
  "blocks": [B("cast in 1845.", v=V("museum", [R(BELL, 640, 430, 1.3)], focus=640)),
             B("1845. Two Royal Navy ships sail into the Arctic, to find the Northwest Passage. A hundred and twenty-nine men.", "May nineteenth, 1845.", fx=480),
             B("They're trapped by ice for nineteen months. Every man dies. The ships disappear.", "April 1848. Nineteen months frozen in."),
             B("2014. A helicopter pilot spots a rusty piece of iron on a tiny island, stamped with a Royal Navy mark.", "September first, 2014.", fx=560),
             B("The next morning, the sonar finds a ship sitting upright on the seabed. HMS Erebus.", "The next morning, within minutes"),
             B("On the first dive, divers bring up her bronze bell, still marked with the year it was", "It's HMS Erebus.")]},
]

EP = {
 "slug": "franklin-1845",
 "title": "24 Hours With the Franklin Expedition",
 "title_yt": "Trapped With the Franklin Expedition: Would You Have Survived?",
 "description": "1845: 129 men sail with Sir John Franklin on HMS Erebus and HMS Terror to find the Northwest Passage. By 1848 the ships have been frozen in the ice off King William Island for 19 months, and 105 survivors start walking south. Not one comes home. Hour by hour, from the Thames to the ice, the cairn note and the wrecks found in 2014 and 2016: what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Royal Museums Greenwich, \"What happened to the Erebus and Terror crew?\" and the Franklin expedition 1845 pages; Parks Canada, \"Finding HMS Erebus\" and HMS Terror statements (2016); Encyclopaedia Britannica, \"Franklin expedition\"; the Victory Point record (1847-48), transcript via PBS NOVA; Smithsonian Magazine on Inuit oral history and the wrecks; National Geographic (2016) on the discovery of HMS Terror; Millar, Bowman & Battersby, Polar Record, on lead poisoning; University of Waterloo on DNA identifications.\n\nHistorians still debate what killed the crew (lead, scurvy, disease, cold and starvation), whether some men went back to the ships, and how the last survivors died. The main character is fictional; the ships and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #FranklinExpedition",
 "tags": ["franklin expedition", "hms erebus", "hms terror", "northwest passage", "arctic", "1845", "king william island", "shipwreck", "inuit", "survival story", "would you survive", "history", "pov history", "animated history", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "129 MEN\nVANISHED",
 "thumb_scene": None,
 "thumb_t": 2.5, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["TRAPPED WITH THE FRANKLIN EXPEDITION", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("September twelfth, 1846.")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-11-franklin-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "SEA_BAND": SEA_BAND, "at": at, "lk": lk}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

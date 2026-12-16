import json, os, sys, math
# Trapped With the Donner Party, 1846. 180th anniversary of the Forlorn Hope leaving the lake camp (16 Dec 1846).
# Sources: NPS California NHT "Donner and Reed Wagon Train Incident" + "Christmas on the Emigrant Trails"; HISTORY "10 Things You Should
# Know About the Donner Party" (Evan Andrews) and "Donner Party survivors" (Dave Roos); C.F. McGlashan, History of the Donner Party (1880,
# Gutenberg); Patrick Breen's diary; PieceWork "Patty Reed's Doll"; Donner Memorial State Park; Kelly Dixon et al., Alder Creek archaeology.
# Research notes: agent/research/donner-party-1846.md
# ---------- visual helpers ----------
def P(role, x, y=640, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"

def mk(role, base):
    return lambda x, y=640, s=1, **kw: P(role, x, y, s, look=lk(base, **kw.pop("look", {})), **kw)
# "you": a young hired teamster driving a family's wagon (fictional)
YOU = mk("you57", {"coat": "#6a5a3a", "hatc": "#4a3a2a", "beard": 0, "scarf": "#b8322a", "hair": "#5a3a22"})
YOUW = mk("you57", {"coat": "#4a4a3a", "hatc": "#3a2e22", "beard": 1, "scarf": "#b8322a", "hair": "#5a3a22"})  # winter, thin and bearded
REED = mk("easton", {"coat": "#2a2a30", "hair": "#3a2a1c", "beard": 1})
MARG = mk("woman57", {"dress": "#5a3a4a"})
VIRG = lambda x, y=650, s=.8, **kw: P("child57", x, y, s, look={"dress": "#7a5a8a"}, **kw)
PATTY = lambda x, y=650, s=.66, **kw: P("child57", x, y, s, look={"dress": "#2f5d8c"}, **kw)
KID = lambda x, y=650, s=.62, c="#8a5a3a", **kw: P("child57", x, y, s, look={"dress": c}, **kw)
GEORGE = mk("plimsoll", {"coat": "#4a3a2a", "hatc": "#2a2420", "hair": "#cfcfcf"})
TAMSEN = mk("addie", {"dress": "#3a3a52"})
STANTON = mk("miner", {"coat": "#3a4a5a", "hatc": "#2a2a2a", "beard": 0, "hair": "#3a2a1c"})
EDDY = mk("miner", {"coat": "#6a4a2a", "hatc": "#4a3a2a", "beard": 1, "hair": "#4a3626"})
BREEN = mk("johnsen", {"hat": "brim", "hatc": "#3a2a1c", "coat": "#4a4a3a", "hair": "#8a8a8a", "long": 0})
LUIS = mk("kaw", {"fur": 0, "coat": "#8a6a4a"})
SALV = mk("kaw", {"fur": 0, "coat": "#6a7a5a"})
HAST = mk("owner76", {"coat": "#3a2a24", "hair": "#6b4a2a"})
CLYMAN = mk("miner", {"coat": "#7a6a4a", "hatc": "#5a4a32", "beard": 1, "hair": "#9a9a9a"})
SNYDER = mk("miner", {"coat": "#5a4a3a", "hatc": "#3a3a3a", "beard": 0, "hair": "#2a2018"})
STARK = mk("miner", {"coat": "#3a3a2a", "hatc": "#2a2a22", "beard": 1, "hair": "#3a2a1c"})
WOMAN = mk("woman57", {"dress": "#4a5a6a"})
DIXON = mk("langley", {"dress": "#5a6a4a", "hair": "#8a5a3a"})

def OX(c="#8a5a32"):
    return (f'<g stroke="#1a1a1a" stroke-width="5"><path d="M-60 0 L-58 -60 M-30 0 L-30 -60 M40 0 L38 -60 M66 0 L62 -60" stroke-width="14" stroke-linecap="round"/>'
            f'<ellipse cx="0" cy="-92" rx="95" ry="48" fill="{c}"/><path d="M70 -112 L122 -124 L152 -98 L142 -72 L100 -72Z" fill="{c}"/>'
            '<path d="M116 -120 Q108 -152 86 -152" fill="none" stroke="#e8e0c8" stroke-width="9"/><path d="M134 -118 Q152 -148 174 -142" fill="none" stroke="#e8e0c8" stroke-width="9"/>'
            '<circle cx="130" cy="-102" r="4" fill="#1a1a1a"/><path d="M-94 -98 q-24 20 -16 56" fill="none" stroke-width="7"/></g>')
def WHEEL(cx, r):
    sp = ''.join(f'<path d="M{cx} {-r} L{cx + (r - 6) * math.cos(a):.0f} {-r + (r - 6) * math.sin(a):.0f}" stroke-width="4"/>' for a in [i * math.pi / 4 for i in range(8)])
    return f'<circle cx="{cx}" cy="{-r}" r="{r}" fill="none" stroke-width="9"/>{sp}<circle cx="{cx}" cy="{-r}" r="9" fill="#3a2a1c"/>'
def WAGON(snow=False, tongue=True, cover="#f3efe6"):
    o = '<g stroke="#1a1a1a" stroke-width="5">'
    if tongue: o += '<path d="M150 -76 L260 -56" stroke="#5a3a22" stroke-width="11"/>'
    o += (f'<rect x="-160" y="-140" width="310" height="70" fill="#8a5a32"/><path d="M-150 -140 Q-172 -280 -80 -272 L80 -272 Q172 -280 140 -140Z" fill="{cover}"/>'
          '<path d="M-80 -272 L-92 -140 M0 -274 L0 -140 M80 -272 L82 -140" stroke="#c8c0b0" stroke-width="4"/>' + WHEEL(-100, 46) + WHEEL(95, 52))
    if snow: o += '<path d="M-130 -262 Q0 -300 120 -262" stroke="#ffffff" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M-200 6 Q-120 -50 0 -40 Q120 -56 220 6Z" fill="#f4fafc"/>'
    return o + '</g>'
def TEAM(x=640, y=640, s=.8, snow=False, oxen=2):
    its = [R(WAGON(snow), x - 120 * s, y, s)]
    for i in range(oxen): its.append(R(OX("#8a5a32" if i % 2 else "#6a4a2a"), x + 260 * s + i * 210 * s, y, s * .95))
    return its
def CABIN(drift=0, smoke=True, lit=True):
    o = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-190" y="-160" width="380" height="160" fill="#7a5232"/>'
    o += ''.join(f'<path d="M-190 {-160 + i * 27} L190 {-160 + i * 27}" stroke="#5a3a22" stroke-width="4"/>' for i in range(1, 6))
    o += '<rect x="110" y="-260" width="44" height="80" fill="#6a6a70"/>'
    if smoke: o += '<g fill="#9a9aa0" stroke="none" opacity=".7"><circle cx="134" cy="-286" r="16"/><circle cx="150" cy="-316" r="22"/><circle cx="172" cy="-352" r="28"/></g>'
    o += ('<path d="M-215 -150 L0 -240 L215 -150Z" fill="#5a3a22"/><path d="M-212 -154 L0 -244 L212 -154" stroke="#f4fafc" stroke-width="20" fill="none" stroke-linejoin="round"/>'
          f'<rect x="-30" y="-112" width="60" height="112" fill="#3a2a1c"/><rect x="88" y="-112" width="58" height="44" fill="{"#e8c14a" if lit else "#3a2a1c"}"/>')
    if drift:
        h = int(drift * 175)
        o += f'<path d="M-250 10 Q-210 {-h} -110 {-h + 12} Q0 {-h - 12} 110 {-h + 6} Q210 {-h} 250 10Z" fill="#f4fafc"/>'
    return o + '</g>'
def SNOWSHOE():
    o = '<g stroke="#1a1a1a" stroke-width="5">'
    for y in range(-110, 121, 28):
        w = 70 * math.sqrt(max(0, 1 - (y / 150) ** 2)) - 6
        o += f'<path d="M{-w:.0f} {y} L{w:.0f} {y}" stroke="#c8a870" stroke-width="5"/>'
    o += '<path d="M-50 -100 L50 100 M50 -100 L-50 100" stroke="#c8a870" stroke-width="5"/>'
    return o + '<ellipse cx="0" cy="0" rx="70" ry="150" fill="none" stroke="#7a4e2d" stroke-width="14"/><ellipse cx="0" cy="0" rx="70" ry="150" fill="none" stroke="#1a1a1a" stroke-width="3"/></g>'
DOLL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-30 -6 L-38 30 M30 -6 L38 30" stroke="#d8b890" stroke-width="12" stroke-linecap="round"/>'
        '<path d="M-56 0 L-70 -120 L70 -120 L56 0Z" fill="#2f5d8c"/><path d="M-70 -120 L70 -120" stroke="#f3efe6" stroke-width="6"/>'
        '<path d="M-64 -112 L-100 -50 M64 -112 L100 -50" stroke="#d8b890" stroke-width="14" stroke-linecap="round"/>'
        '<circle cx="0" cy="-166" r="46" fill="#e8c8a0"/><path d="M-46 -170 Q-46 -218 0 -218 Q46 -218 46 -170 Q30 -196 0 -196 Q-30 -196 -46 -170Z" fill="#2a2018"/>'
        '<circle cx="-16" cy="-164" r="5" fill="#1a1a1a"/><circle cx="16" cy="-164" r="5" fill="#1a1a1a"/><path d="M-10 -144 Q0 -138 10 -144" fill="none" stroke-width="3"/>'
        '<circle cx="-26" cy="-150" r="7" fill="#e89a8a" stroke="none"/><circle cx="26" cy="-150" r="7" fill="#e89a8a" stroke="none"/></g>')
PLATE = ('<g stroke="#1a1a1a" stroke-width="5"><ellipse cx="0" cy="0" rx="270" ry="92" fill="#d8d2c4"/><ellipse cx="0" cy="0" rx="210" ry="66" fill="#efeae0" stroke-width="3"/>'
         + ''.join(f'<ellipse cx="{-150 + (i % 4) * 16}" cy="{-14 + (i // 4) * 12}" rx="9" ry="6" fill="#e6dcc0" stroke-width="2"/>' for i in range(12))
         + ''.join(f'<ellipse cx="{-60 + (i % 5) * 10}" cy="{20 + (i // 5) * 8}" rx="5" ry="3" fill="#ffffff" stroke-width="1.5"/>' for i in range(15))
         + ''.join(f'<path d="M{70 + i * 26} -30 q14 16 0 32 q8 -16 0 -32Z" fill="#c8862a" stroke-width="2"/>' for i in range(4))
         + '<g transform="translate(150,-6)"><path d="M-26 -10 L10 -10 L26 -26 L-10 -26Z" fill="#f6e2d4"/><rect x="-26" y="-10" width="36" height="36" fill="#f0d0c0"/><path d="M10 -10 L26 -26 L26 10 L10 26Z" fill="#d8b0a0"/></g>'
         + '<path d="M-30 -40 q30 -14 50 6 q-20 10 -50 -6Z" fill="#e8dcc8" stroke-width="2"/></g>')
POT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-90 -120 L90 -120 L70 0 L-70 0Z" fill="#3a3a3e"/><ellipse cx="0" cy="-120" rx="90" ry="20" fill="#5a4a3a"/>'
       '<path d="M-40 -126 Q-24 -210 12 -176 Q34 -154 22 -126" fill="#8a6a44"/><path d="M-40 -160 q-14 -30 4 -60 M40 -150 q14 -30 -4 -60" stroke="#d8d8d8" stroke-width="6" fill="none"/></g>')
SIGN = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-10" y="-320" width="20" height="320" fill="#7a4e2d"/>'
        '<path d="M0 -300 L240 -300 L280 -268 L240 -236 L0 -236Z" fill="#c8a060"/><path d="M0 -210 L-240 -210 L-280 -178 L-240 -146 L0 -146Z" fill="#c8a060"/>'
        '<text x="128" y="-257" text-anchor="middle" font-size="30" font-weight="bold" fill="#1a1a1a" stroke="none">SHORTCUT</text>'
        '<text x="-130" y="-167" text-anchor="middle" font-size="30" font-weight="bold" fill="#1a1a1a" stroke="none">OLD TRAIL</text></g>')
FORT = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{x} 0 L{x} -150 L{x + 15} -172 L{x + 30} -150 L{x + 30} 0Z" fill="{"#8a5a32" if (x // 30) % 2 else "#7a4e2d"}"/>' for x in range(-240, 240, 30))
        + '<rect x="-46" y="-120" width="92" height="120" fill="#3a2a1c"/><path d="M0 -172 L0 -260" stroke-width="5"/><path d="M0 -260 L60 -246 L0 -232Z" fill="#c8102e"/></g>')
HILLS = ('<path d="M-20 490 L150 250 L300 380 L470 190 L640 360 L820 210 L1000 380 L1150 250 L1300 400 L1300 540 L-20 540Z" fill="#7a6a4a" stroke="#1a1a1a" stroke-width="5"/>'
         + ''.join(f'<circle cx="{40 + i * 64}" cy="{500 + (i % 3) * 12}" r="{30 + (i % 4) * 6}" fill="{"#4a6a3a" if i % 2 else "#5a7a42"}" stroke="#1a1a1a" stroke-width="4"/>' for i in range(21)))
SALT = ('<path d="M-20 462 Q300 452 640 460 Q980 468 1300 456 L1300 470 L-20 470Z" fill="#8a8a96" stroke="#1a1a1a" stroke-width="4"/>'
        '<rect x="-20" y="468" width="1320" height="272" fill="#f2efe6" stroke="#1a1a1a" stroke-width="4"/>'
        + ''.join(f'<path d="M{x} {y} l40 -10 l40 12 l-10 30 l-50 6Z" fill="none" stroke="#d8d2c2" stroke-width="3"/>' for x, y in [(60 + i * 150 + (j % 2) * 70, 520 + j * 60) for i in range(9) for j in range(3)]))
RANCH = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-200" y="-130" width="400" height="130" fill="#d8b88a"/><path d="M-220 -130 L220 -130 L200 -160 L-200 -160Z" fill="#8a5a32"/>'
         '<rect x="-30" y="-90" width="60" height="90" fill="#5a3a22"/><rect x="-150" y="-100" width="56" height="44" fill="#3a2a1c"/><rect x="94" y="-100" width="56" height="44" fill="#3a2a1c"/></g>')
MULE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-55 0 L-52 -66 M-28 0 L-28 -66 M38 0 L36 -66 M62 0 L58 -66" stroke-width="11" stroke-linecap="round"/>'
        '<ellipse cx="0" cy="-92" rx="84" ry="42" fill="#7a5a3a"/><path d="M58 -112 L92 -168 L118 -176 L150 -150 L140 -134 L110 -138 L88 -100Z" fill="#7a5a3a"/>'
        '<path d="M96 -170 L84 -214 L104 -176 M108 -174 L112 -218 L118 -178" fill="#7a5a3a"/><circle cx="126" cy="-158" r="4" fill="#1a1a1a"/>'
        '<rect x="-70" y="-160" width="56" height="46" fill="#c8b48a"/><rect x="-4" y="-156" width="56" height="42" fill="#b89a6a"/><path d="M-84 -100 q-26 20 -20 62" stroke-width="7" fill="none"/></g>')
def MULES(x=640, y=640, s=.8, n=3): return [R(MULE, x + i * 210 * s, y, s) for i in range(n)]
MONUMENT = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-80" y="-420" width="160" height="420" fill="#a8a8a0"/><rect x="-100" y="-30" width="200" height="30" fill="#8a8a82"/>'
            '<rect x="-96" y="-440" width="192" height="24" fill="#8a8a82"/>'
            '<g fill="#5a4a3a"><circle cx="-40" cy="-560" r="22"/><path d="M-62 -538 L-18 -538 L-10 -440 L-70 -440Z"/><circle cx="30" cy="-540" r="20"/><path d="M10 -520 L50 -520 L60 -440 L0 -440Z"/>'
            '<circle cx="64" cy="-482" r="13"/><path d="M50 -470 L78 -470 L82 -440 L46 -440Z"/></g></g>')
HEARTH = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<ellipse cx="{120 * math.cos(a):.0f}" cy="{40 * math.sin(a):.0f}" rx="30" ry="18" fill="#7a7268"/>' for a in [i * math.pi / 5 for i in range(10)])
          + '<ellipse cx="0" cy="0" rx="80" ry="24" fill="#3a2a22"/>' + ''.join(f'<path d="M{x} {y} l24 -6" stroke="#e8e0c8" stroke-width="7" stroke-linecap="round"/>' for x, y in ((-40, -4), (6, 8), (20, -10)))
          + '<path d="M180 -10 L260 -70" stroke="#5a3a22" stroke-width="8"/><path d="M160 6 L200 -28 L180 -40 L148 -6Z" fill="#b8b8b0"/></g>')
LETTER = lambda title, sub, fs=36: I("paper", x=640, y=340, title=title, sub=sub, fs=fs, at=.3, s=1.2)
def MAP(stage=0, lake=False):
    pts = {"SPRINGFIELD": (1170, 330), "INDEPENDENCE": (1020, 380), "FORT BRIDGER": (650, 300), "SALT DESERT": (470, 330), "TRUCKEE LAKE": (250, 300), "SUTTER'S FORT": (150, 390)}
    o = ('<rect width="1280" height="720" fill="#d9c99a"/><path d="M0 0 L120 0 Q90 200 120 380 Q80 560 110 720 L0 720Z" fill="#3a6f9a" stroke="#1a1a1a" stroke-width="5"/>'
         '<g fill="#8a7a5a" stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{x - 34} {y} L{x} {y - 56} L{x + 34} {y}Z"/>' for x, y in ((210, 360), (250, 250), (230, 450), (560, 300), (720, 240), (760, 330), (690, 380))) + '</g>'
         '<text x="360" y="560" font-size="26" font-weight="bold" fill="#5a4a2a">SIERRA NEVADA</text>')
    trail = [pts["SPRINGFIELD"], pts["INDEPENDENCE"], (820, 360), pts["FORT BRIDGER"]]
    if stage >= 1: o += '<path d="M' + ' L'.join(f'{x} {y}' for x, y in trail) + '" stroke="#2f5d8c" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 2: o += f'<path d="M650 300 Q560 270 470 330 Q360 380 250 300" stroke="#b8322a" stroke-width="9" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 3: o += '<path d="M250 300 Q210 360 150 390" stroke="#e8c14a" stroke-width="9" fill="none" stroke-dasharray="10 10"/>'
    for name, (x, y) in pts.items():
        if name == "SALT DESERT" and stage < 2: continue
        o += f'<circle cx="{x}" cy="{y}" r="11" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>'
        anchor = "end" if x > 1000 else "start"
        tx = x - 16 if anchor == "end" else x + 16
        o += f'<text x="{tx}" y="{y - 18}" text-anchor="{anchor}" font-size="24" font-weight="bold" fill="#f3efe6" stroke="#1a1a1a" stroke-width="6" paint-order="stroke">{name}</text>'
    if lake: o += '<circle cx="250" cy="300" r="30" fill="none" stroke="#b8322a" stroke-width="7"/>'
    return o

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))
SNOW = dict(time="grey", fx=["snow"])
LAKE = lambda its=(), **kw: V("maine", list(its), **lk({"time": "grey", "fx": ["snow"], "pines": True}, **kw))
ROAD = lambda its=(), **kw: V("maine", list(its), **lk({"time": "grey", "fx": ["snow"], "road": True}, **kw))
CAMP = lambda drift=.5, x=330, **kw: R(CABIN(drift), x, 600, 1, **kw)

# ---------------- INTRO ----------------
ch("", "Intro")
sc("December sixteenth, 1846. Seventeen people tie on homemade snowshoes and walk into the Sierra Nevada, with six days of food.",
   ROAD([STANTON(380, 650, .95, face="stern", pose="walk"), EDDY(640, 650, .95, face="stern", pose="walk"), WOMAN(900, 650, .9, face="worry", pose="walk")], badge=["DEC 16, 1846", "SIERRA NEVADA"], focus=640))
sc("Behind them, about sixty more wait in cabins, half buried in snow, below a mountain pass. That's where you are.",
   LAKE([CAMP(.6, 360), YOUW(820, 650, 1, face="worry")], horizon=360, focus=600))
sc("You're trapped with the Donner Party. About half of you will make it out alive.",
   V("plain", [I("text", text="DONNER PARTY", fs=110, y=300, at=.3), I("text", text="ABOUT HALF SURVIVE", fs=60, y=430, c="#e8c14a", at="@half")], color="#1e2a3a", focus=640))
sc("Remember one thing. A wooden doll, smaller than your hand, hidden in a little girl's dress.",
   V("plain", [R(DOLL, 640, 520, 1.5)], color="#3a2a22", focus=640))
sc("Step by step, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   ROAD([YOUW(640, 650, 1.15, face="calm")], focus=640))

# ---------------- SPRING 1846 ----------------
ch("SPRING 1846  ·  HEADING WEST", "Spring 1846: Heading west")
sc("April 1846. Springfield, Illinois. Two rich families, the Donners and the Reeds, load their wagons for California.",
   V("fields", TEAM(560, 640, .8) + [REED(1100, 650, .9, face="happy")], time="day", badge=["APRIL 1846", "SPRINGFIELD"], focus=640))
sc("You're nineteen, a hired teamster. Your job is to drive a family's oxen two thousand miles across the continent.",
   V("fields", [YOU(500, 650, 1.1, face="happy", pose="point"), R(OX(), 820, 650, .9)], time="day", focus=640))
sc("James Reed builds a wagon so big his daughter Virginia calls it the Pioneer Palace Car. Two floors, bunks, and an iron stove.",
   V("fields", [R(WAGON(cover="#efe6c8"), 520, 640, 1.05), VIRG(900, 650, face="happy")], time="day", bubble={"text": "PALACE CAR!", "x": 900, "y": 300}, focus=640))
sc("George Donner is in his sixties, a wealthy farmer. His wife Tamsen is a teacher. She packs books and paints for a school out west.",
   V("fields", [GEORGE(500, 650, 1.05, face="calm"), TAMSEN(760, 650, 1, face="happy")], time="day", focus=640))
sc("May twelfth. You leave Independence, Missouri. You're one of the last big wagon trains of the year. Already late.",
   V("plain", [R(MAP(1), 0, 0, 1)], color="#d9c99a", badge=["MAY 12, 1846", "INDEPENDENCE"], focus=640))
sc("Day after day across the prairie. Ten, fifteen miles a day, walking beside the oxen in the dust.",
   V("fields", TEAM(520, 640, .75) + [YOU(1080, 650, .9, face="calm", pose="walk")], time="dusk", focus=640))

# ---------------- THE SHORTCUT ----------------
ch("JULY 1846  ·  THE SHORTCUT", "July 1846: The shortcut")
sc("July 1846. Fort Bridger, a little trading post in what's now Wyoming. Here, the trail splits.",
   V("fields", [R(FORT, 640, 600, 1.1), YOU(1060, 650, .9, face="look")], time="day", badge=["JULY 1846", "FORT BRIDGER"], focus=640))
sc("A guidebook writer, Lansford Hastings, has promised a new shortcut. South of the Great Salt Lake, saving hundreds of miles.",
   V("fields", [HAST(480, 650, 1.05, face="happy", pose="point"), I("paper", x=860, y=330, title="EMIGRANTS' GUIDE", sub="L. W. HASTINGS", fs=34, at=.8, s=.8)], time="day", bubble={"text": "SHORTCUT!", "x": 480, "y": 200}, focus=640))
sc("But no wagon train has ever taken it. Hastings himself only crossed it on horseback.",
   V("plain", [I("text", text="0 WAGONS", fs=130, y=320, at=.3), I("text", text="HAD EVER TRIED IT", fs=60, y=440, c="#e8c14a", at="@ever")], color="#2a2a30", focus=640))
sc("Earlier, an old mountain man, James Clyman, warned Reed. Take the regular trail, and never leave it.",
   V("fields", [CLYMAN(460, 650, 1.05, face="stern", pose="point"), REED(800, 650, 1, face="look")], time="dusk", bubble={"text": "TAKE THE TRAIL", "x": 460, "y": 200}, focus=620))
sc("Your choice. The long, proven trail? Or the shortcut that could get you to California weeks sooner?",
   V("fields", [R(SIGN, 640, 640, 1)], time="day", bubble={"text": "SHORTCUT?", "x": 1000, "y": 200, "at": "@shortcut", "tail": "left"}, focus=640))
sc("About twenty wagons take the shortcut. They elect George Donner as captain. From now on, they're the Donner Party.",
   V("fields", TEAM(520, 640, .75) + [GEORGE(1080, 650, .95, face="stern", pose="point")], time="day", badge=["JULY 31, 1846", "HASTINGS CUTOFF"], focus=640))

# ---------------- WASATCH + DESERT ----------------
ch("AUGUST 1846  ·  MOUNTAINS AND SALT", "August 1846: Mountains and salt")
sc("August. In the Wasatch Mountains, there's no road at all. Just canyons choked with trees and brush.",
   V("fields", [R(HILLS)], time="day", badge=["AUGUST 1846", "WASATCH"], focus=640))
sc("You cut your own road, with axes and shovels. Some days, you move a mile and a half.",
   V("fields", [R(HILLS), YOU(420, 650, 1, face="stern", pose="armsup"), SNYDER(700, 650, 1, face="worry", pose="armsup"), I("tree", x=980, y=640, s=.9, fallAt=1.5)], time="day", focus=640))
sc("Hastings isn't there to guide you. He's gone ahead with another wagon train, and left a note on a bush telling you to wait.",
   V("fields", [R(HILLS), I("paper", x=640, y=330, title="WAIT HERE", sub="L. W. HASTINGS", fs=40, at=.6, s=.9)], time="day", focus=640))
sc("A trip Hastings said would take a week takes almost three. And it gets worse.",
   V("plain", [I("count", to=18, post=" DAYS", at=.4, dur=2.5, fs=110, y=340)], color="#2a2a30", focus=640))
sc("Beyond the mountains lies the Great Salt Lake Desert. About eighty miles, with no water and no grass.",
   V("fields", [R(SALT), YOU(640, 650, 1, face="worry")], time="day", badge=["SEPT 1846", "SALT DESERT"], focus=640))
sc("You were told two days. It takes nearly six. The oxen go mad with thirst. Some run off into the night.",
   V("fields", [R(SALT), R(OX("#6a4a2a"), 900, 650, .9)], time="night", bubble={"text": "THE OXEN!", "x": 420, "y": 220}, focus=640))
sc("Reed loses most of his animals. The Pioneer Palace Car is left behind, out on the salt.",
   V("fields", [R(SALT), R(WAGON(tongue=False, cover="#efe6c8"), 640, 640, 1.05), REED(1020, 650, .9, face="sad")], time="dusk", focus=640))
sc("In the end, the shortcut is about a hundred and twenty-five miles longer than the trail. It costs you nearly a month.",
   V("plain", [R(MAP(2), 0, 0, 1), I("text", text="+125 MILES", fs=70, y=150, at="@hundred", c="#b8322a")], color="#d9c99a", focus=640))

# ---------------- OCTOBER ----------------
ch("OCTOBER 1846  ·  BANISHED", "October 1846: Banished")
sc("October fifth, beside the Humboldt River. Two wagons tangle on a steep hill. Tempers are thin.",
   V("fields", TEAM(560, 640, .75), time="dusk", badge=["OCT 5, 1846", "HUMBOLDT RIVER"], focus=640))
sc("A teamster, John Snyder, and James Reed start to fight. Reed pulls a knife. Snyder dies.",
   V("fields", [SNYDER(480, 650, 1, face="shock"), REED(800, 650, 1, face="shock")], time="dusk", shakeAt=1.4, focus=640))
sc("The others want Reed punished. He's banished, sent off alone, without his wife and four children.",
   V("fields", [REED(900, 650, 1, face="sad", pose="walk", flip=True), MARG(420, 650, 1, face="sad"), VIRG(600, 650, face="sad")], time="dusk", focus=640))
sc("Your choice. Stand up for Reed, or keep your head down? You keep driving. You need this job to reach California.",
   V("fields", [YOU(640, 650, 1.1, face="worry")], time="dusk", bubble={"text": "SPEAK UP?", "x": 540, "y": 150}, bubble2={"text": "STAY QUIET?", "x": 760, "y": 290, "at": "@keep", "tail": "right"}, focus=640))
sc("Weeks earlier, a young bachelor named Charles Stanton rode ahead to Sutter's Fort, in California, to bring back food.",
   V("fields", [STANTON(640, 650, 1.1, face="stern", pose="walk")], time="day", badge=["SEPT 1846", "RIDING AHEAD"], focus=640))
sc("He has no family on this train. He's safe in California. He could stay.",
   V("fields", [R(RANCH, 640, 600, 1), STANTON(1020, 650, .95, face="look")], time="day", focus=640))
sc("Instead, he comes back. Seven mules loaded with flour and beef, and two Miwok men, Luis and Salvador, as guides.",
   V("fields", MULES(330, 650, .75, 3) + [LUIS(900, 650, .95, face="calm"), STANTON(1080, 650, .95, face="happy")], time="day", bubble={"text": "FOOD!", "x": 1080, "y": 260}, focus=700))

# ---------------- NOVEMBER ----------------
ch("NOVEMBER 1846  ·  THE PASS", "November 1846: Trapped at the pass")
sc("The end of October. You reach a lake high in the Sierra Nevada, today called Donner Lake. The pass is just above you.",
   LAKE([YOU(640, 650, 1, face="look")], time="grey", fx=[], badge=["OCT 31, 1846", "TRUCKEE LAKE"], focus=640))
sc("But snow is already falling, early. Up at the pass, it's several feet deep.",
   V("andes", [YOU(640, 660, 1, face="worry")], time="grey", fx=["snow"], focus=640))
sc("You try to cross, again and again. The oxen flounder. The wagons sink to their axles.",
   V("andes", [R(WAGON(snow=True), 520, 660, .9), R(OX(), 860, 660, .8)], time="grey", fx=["snow", "wind"], focus=640))
sc("Your choice. Leave the wagons and push over the pass on foot tonight? Or rest, and try in the morning?",
   V("andes", [YOU(640, 660, 1.1, face="worry")], time="grey", fx=["snow"], bubble={"text": "GO NOW?", "x": 540, "y": 150}, bubble2={"text": "WAIT?", "x": 760, "y": 290, "at": "@rest", "tail": "right"}, focus=640))
sc("Exhausted, they rest. That night, a storm buries the pass. It snows for eight days.",
   V("andes", [I("tent", x=640, y=650, s=1.1, c="#c8b89a")], time="night", storm=2, fx=["snow", "wind"], badge=["NOV 4, 1846", "THE STORM"], focus=640))
sc("You're trapped. About sixty people crowd into cabins by the lake, one of them built by earlier travelers.",
   LAKE([CAMP(.3, 330), YOUW(820, 650, 1, face="sad")], focus=600))
sc("Six miles back, at a place called Alder Creek, the Donner families shelter in tents and brush huts. George Donner has hurt his hand fixing a broken axle.",
   ROAD([I("tent", x=420, y=640, s=1, c="#8a7a5a"), GEORGE(780, 650, 1, face="sad"), TAMSEN(980, 650, .95, face="worry")], badge=["NOV 1846", "ALDER CREEK"], focus=700))

# ---------------- DECEMBER ----------------
ch("DECEMBER 1846  ·  HUNGER", "December 1846: Hunger")
sc("The cattle are killed and eaten. Then the dogs. Then the cowhides that cover the cabin roofs.",
   V("room", [YOUW(420, 650, 1, face="sad", pose="sit"), R(POT, 800, 600, 1.1), I("campfire", x=800, y=620, s=1.1)], wall="#6a4a2e", fireplace=False, time="night", badge=["DEC 1846", "TRUCKEE LAKE"], focus=640))
sc("You cut the hides into strips and boil them, until they turn into a kind of glue. It's almost no food at all.",
   V("plain", [R(POT, 640, 560, 1.5), I("campfire", x=640, y=590, s=1.4), I("text", text="BOILED HIDES", fs=64, y=160, at=.8, c="#e8c14a")], color="#2a2a30", focus=640))
sc("In one cabin, an Irish farmer, Patrick Breen, keeps a diary. Most days, it's only the weather. Snow. Wind. Snow.",
   V("room", [BREEN(560, 650, 1.05, face="sad", pose="write"), I("candle", x=860, y=520, s=1.2)], wall="#6a4a2e", time="night", focus=640))
sc("Outside, the snow keeps rising. It reaches the cabin roofs. Some days you climb out through a hole in the snow.",
   LAKE([CAMP(.9, 640)], time="grey", focus=640))
sc("Margaret Reed has four children with her, and no husband. Every day she wonders if James is alive.",
   V("room", [MARG(460, 650, 1.05, face="worry"), VIRG(700, 650, face="sad"), PATTY(860, 650, face="sad")], wall="#6a4a2e", fireplace=True, time="night", focus=640))
sc("The eldest, Virginia, is thirteen. Her little sister Patty is eight.",
   V("room", [VIRG(520, 650, .95, face="calm"), PATTY(780, 650, .8, face="calm")], wall="#6a4a2e", fireplace=True, time="night", focus=640))
sc("They're not unusual. More than half of the people trapped in these mountains are under eighteen. Six are babies.",
   LAKE([CAMP(.8, 330), KID(760, 650, .6), KID(880, 650, .55, c="#6a5a7a"), KID(990, 650, .5, c="#4a6a5a")], focus=640))

# ---------------- FORLORN HOPE ----------------
ch("DEC 16, 1846  ·  THE FORLORN HOPE", "December 16: The Forlorn Hope")
sc("Mid-December. Someone has to go for help. They make snowshoes from ox yokes and strips of rawhide.",
   V("plain", [R(SNOWSHOE(), 520, 380, 1.4), R(SNOWSHOE(), 760, 380, 1.4)], color="#2a2a30", focus=640))
sc("Seventeen volunteer, young men, fathers and mothers. Stanton, who came back for you, goes with them, with Luis and Salvador as guides.",
   ROAD([STANTON(360, 650, .95, face="stern"), LUIS(560, 650, .95, face="calm"), SALV(740, 650, .95, face="calm"), EDDY(920, 650, .95, face="stern")], badge=["DEC 16, 1846", "THE LAKE CAMP"], focus=640))
sc("Your choice. Walk out with them on six days of food? Or stay in the cabins, and wait for a rescue that might never come?",
   ROAD([YOUW(640, 650, 1.1, face="worry")], bubble={"text": "GO?", "x": 540, "y": 150}, bubble2={"text": "STAY?", "x": 760, "y": 290, "at": "@stay", "tail": "right"}, focus=640))
sc("Later, people will call them the Forlorn Hope. Two turn back early. Fifteen keep going.",
   V("plain", [I("text", text="THE FORLORN HOPE", fs=86, y=300, at=.3), I("count", to=15, post=" KEEP GOING", at="@Fifteen", dur=1.5, fs=60, y=430, c="#e8c14a")], color="#1e2a3a", focus=640))
sc("The snow is deep and soft, and the glare off it burns their eyes. Stanton goes snow-blind.",
   ROAD([STANTON(640, 650, 1.1, face="sleep", pose="walk")], time="day", fx=["snow"], focus=640))
sc("One morning, he sits by the fire, smoking his pipe. The others ask if he's coming. Yes, he says. I am coming soon.",
   ROAD([STANTON(560, 650, 1, face="calm", pose="sit"), I("campfire", x=800, y=640, s=1)], time="dawn", fx=["snow"], bubble={"text": "COMING SOON", "x": 560, "y": 260}, focus=640))
sc("He never catches up. Charles Stanton dies alone in the snow, for people who weren't his family.",
   ROAD([I("campfire", x=640, y=640, s=.8, out=1.5)], time="dawn", fx=["snow"], focus=640))
sc("Then a blizzard hits. Lost and starving, several die around a single fire on Christmas Eve.",
   ROAD([I("campfire", x=640, y=640, s=1)], time="night", storm=2, fx=["snow", "wind"], badge=["DEC 24, 1846", "THE STORM"], focus=640))
sc("The survivors do the unthinkable. They live on the bodies of those who've died. It's the part of the story everyone has heard, and it came only at the very end of hope.",
   V("plain", [I("text", text="THE UNTHINKABLE", fs=96, y=340, at=.4, c="#cfe3ec")], color="#141a24", focus=640))
sc("Luis and Salvador, fearing for their lives, slip away. Later, a member of the group, William Foster, finds them too weak to stand, and kills them both.",
   ROAD([LUIS(520, 650, 1, face="worry", pose="walk", flip=True), SALV(760, 650, 1, face="worry", pose="walk", flip=True)], time="grey", fx=["snow"], focus=640))
sc("January 1847. Out of the mountains at last, the survivors stumble into a Miwok village. The villagers feed them acorns.",
   V("fields", [EDDY(500, 650, 1, face="sad", pose="walk"), P("kaw", 820, 650, 1, face="calm", pose="point")], time="day", badge=["JAN 1847", "FOOTHILLS"], focus=640))
sc("William Eddy walks the last miles to a ranch, half carried, leaving bloody footprints. After thirty-three days, seven reach help.",
   V("fields", [R(RANCH, 820, 600, .9), EDDY(400, 650, 1, face="sad", pose="walk"), I("count", to=33, post=" DAYS", at=1, dur=2, fs=64, y=160)], time="dusk", badge=["JAN 17, 1847", "JOHNSON'S RANCH"], focus=640))
sc("Of the five women who kept going, all five survived. Of the ten men, only two.",
   V("plain", [I("text", text="5 OF 5 WOMEN", fs=96, y=300, at=.3, c="#e8c14a"), I("text", text="2 OF 10 MEN", fs=96, y=430, at="@ten")], color="#1e2a3a", focus=640))

# ---------------- CHRISTMAS ----------------
ch("DEC 25, 1846  ·  CHRISTMAS", "December 25: Christmas at the lake")
sc("Back at the lake, it's Christmas Day. In the Reed cabin, Margaret pulls out food she has hidden all winter.",
   V("room", [MARG(520, 650, 1.05, face="calm", pose="point"), PATTY(800, 650, face="shock")], wall="#6a4a2e", fireplace=True, time="night", badge=["DEC 25, 1846", "THE REED CABIN"], focus=640))
sc("A teacup of white beans. Half a cup of rice. Half a cup of dried apples. Some tripe, and a cube of fatty pork, two inches wide.",
   V("plain", [R(PLATE, 640, 420, 1.5)], color="#3a2a22", focus=640))
sc("She tells her children: eat slowly. There's plenty.",
   V("room", [MARG(440, 650, 1, face="happy"), VIRG(680, 650, face="happy"), PATTY(860, 650, face="happy"), I("candle", x=1060, y=520, s=1.1)], wall="#6a4a2e", fireplace=True, time="night", bubble={"text": "EAT SLOWLY", "x": 440, "y": 240}, focus=640))
sc("In the next cabin, Patrick Breen writes in his diary. The prospect is appalling, but hope in God.",
   V("plain", [I("paper", x=640, y=360, title="HOPE IN GOD", sub="P. BREEN, 1846", fs=34, at=.3, s=1.0)], color="#2a2a30", focus=640))

# ---------------- RELIEF ----------------
ch("FEB 1847  ·  THE RESCUE", "February 1847: The rescue")
sc("News from the Forlorn Hope reaches the settlements. Men from Sutter's Fort set out to cross the mountains.",
   V("fields", [STARK(420, 650, 1, face="stern", pose="walk"), EDDY(660, 650, 1, face="stern", pose="point"), R(RANCH, 1000, 600, .7)], time="day", badge=["FEB 1847", "CALIFORNIA"], focus=600))
sc("February eighteenth, 1847. The First Relief reaches the lake. The snow is more than ten feet deep.",
   LAKE([CAMP(.95, 360), STARK(820, 650, 1, face="shock", pose="point")], time="day", fx=[], badge=["FEB 18, 1847", "THE FIRST RELIEF"], focus=600))
sc("Faces come up out of the snow. One woman calls out: are you men from California, or do you come from heaven?",
   LAKE([CAMP(.95, 360), WOMAN(760, 650, 1, face="shock")], time="day", fx=[], bubble={"text": "FROM HEAVEN?", "x": 760, "y": 240}, focus=640))
sc("The rescuers can only carry so much food. They take twenty-three people. Everyone else must wait.",
   V("plain", [I("count", to=23, post=" TAKEN OUT", at=.5, dur=2, fs=90, y=340)], color="#2a2a30", focus=640))
sc("Your choice. Go now, weak and starving, through the snow? Or stay, and wait for the next rescue party?",
   LAKE([YOUW(640, 650, 1.1, face="worry")], bubble={"text": "GO NOW?", "x": 540, "y": 150}, bubble2={"text": "WAIT?", "x": 760, "y": 290, "at": "@stay", "tail": "right"}, focus=640))
sc("Margaret Reed takes all four of her children. But little Patty and her brother Tommy are too weak, and have to be sent back to the cabins.",
   ROAD([MARG(480, 650, 1, face="sad", pose="walk"), PATTY(760, 650, face="sad", flip=True), KID(880, 650, .55, c="#6a5a4a", flip=True)], time="day", focus=640))
sc("Patty tells her mother: if you never see me again, do the best you can.",
   ROAD([PATTY(640, 650, .85, face="calm")], time="day", bubble={"text": "DO THE BEST YOU CAN", "x": 640, "y": 300}, focus=640))
sc("In the snow, Margaret meets the Second Relief coming the other way. At its head is her husband, James Reed.",
   ROAD([MARG(500, 650, 1, face="shock"), REED(800, 650, 1, face="happy", flip=True)], time="day", badge=["FEB 27, 1847", "2ND RELIEF"], focus=640))
sc("March first. Reed reaches the lake cabins. Patty and Tommy are still alive.",
   LAKE([CAMP(.95, 300), REED(700, 650, 1, face="happy"), PATTY(900, 650, face="happy")], time="day", fx=[], badge=["MARCH 1, 1847", "THE LAKE"], focus=700))
sc("At Alder Creek, George Donner is dying. Tamsen could leave with the rescuers. She chooses to stay with her husband.",
   ROAD([I("tent", x=420, y=640, s=1, c="#8a7a5a"), TAMSEN(800, 650, 1.05, face="sad")], badge=["MARCH 1847", "ALDER CREEK"], focus=640))
sc("Neither of them survives. Their young daughters are carried out by the rescuers.",
   ROAD([I("tent", x=640, y=640, s=1, c="#8a7a5a")], time="dusk", fx=["snow"], focus=640))
sc("In the Third Relief, a big man named John Stark refuses to leave anyone behind. He carries two children at a time.",
   ROAD([STARK(640, 650, 1.2, face="stern", pose="walk"), KID(560, 560, .5), KID(730, 560, .5, c="#6a5a7a")], time="day", badge=["MARCH 1847", "3RD RELIEF"], focus=640))

# ---------------- AFTERMATH ----------------
ch("SPRING 1847  ·  WHAT THEY FOUND", "Spring 1847: What they found")
sc("The last survivor is brought out in April. Of about eighty-one people trapped, roughly forty-five survived. Sources differ by one or two.",
   V("plain", [I("text", text="81 TRAPPED", fs=100, y=290, at=.3), I("text", text="45 SURVIVED", fs=100, y=420, c="#e8c14a", at="@roughly")], color="#1e2a3a", badge=["APRIL 1847", "LAST RESCUE"], focus=640))
sc("Almost safe, by a campfire, Patty Reed finally shows her family what she carried all winter. A tiny wooden doll, hidden in her dress.",
   V("room", [PATTY(560, 650, .85, face="happy"), R(DOLL, 760, 500, .4)], wall="#c8b08a", time="day", focus=640))
sc("Her sister Virginia writes to a cousin back home. Never take no cutoffs, and hurry along as fast as you can.",
   V("plain", [I("paper", x=640, y=360, title="MAY 16, 1847", sub="NEVER TAKE NO CUTOFFS", fs=34, at=.3, s=1.3)], color="#2a2a30", focus=640))
sc("Over a century and a half later, archaeologists dig at Alder Creek. They find the Donners' hearth, and burned bones of cattle, horses, deer, and a dog.",
   ROAD([R(HEARTH, 640, 620, 1.2), DIXON(1000, 650, 1, face="look")], time="day", fx=[], badge=["SUMMER 2003", "ALDER CREEK"], focus=640))
sc("They find no human bones there. It's a reminder that most of that winter was simply about hunger.",
   ROAD([R(HEARTH, 640, 620, 1.2)], time="day", fx=[], focus=640))
sc("Today, near the lake, stands the Pioneer Monument. Its stone base is twenty-two feet tall. That's how deep the snow was.",
   ROAD([R(MONUMENT, 900, 640, 1), I("text", text="22 FEET", fs=70, y=180, at="@twenty", c="#e8c14a")], time="day", fx=[], badge=["DONNER LAKE", "TODAY"], focus=640))

# ---------------- ANSWER ----------------
ch("THE ANSWER  ·  WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? The very young and the old suffered most. Older children and teenagers did best.",
   V("plain", [I("text", text="WOULD YOU", fs=110, y=300, at=.2), I("text", text="HAVE SURVIVED?", fs=80, y=420, c="#e8c14a", at="@survived")], color="#1e2a3a", badge=["1846-1847", "THE ANSWER"], focus=640))
sc("Family helped most of all. The Reeds and the Breens didn't lose a single person.",
   V("room", [BREEN(380, 650, 1, face="happy"), MARG(620, 650, 1, face="happy"), REED(860, 650, 1, face="happy")], wall="#c8b08a", time="day", focus=640))
sc("But you're a single young man, a hired hand far from home. Of the fifteen people traveling without family, only two survived.",
   ROAD([YOUW(640, 650, 1.1, face="sad")], bubble={"text": "2 OF 15", "x": 640, "y": 220}, focus=640))
sc("Women lived longer than men, too. Historians think smaller bodies needed less food, and the men did the hardest work.",
   V("plain", [I("text", text="WOMEN", fs=110, y=300, at=.3, c="#e8c14a"), I("text", text="LASTED LONGER", fs=70, y=420, at="@longer")], color="#2a2a30", focus=640))
sc("And that wooden doll? Patty Reed lived until 1923. Her doll is still on display at Sutter's Fort, in Sacramento.",
   V("plain", [R(DOLL, 640, 520, 1.4)], color="#3a2a22", badge=["SACRAMENTO", "TODAY"], focus=640))
sc("Would you take the shortcut? Walk out on snowshoes, or wait for rescue? Tell me in the comments. And subscribe, for a new true story every day.",
   ROAD([YOUW(640, 650, 1.1, face="look")], bubble={"text": "GO?", "x": 540, "y": 150}, bubble2={"text": "STAY?", "x": 760, "y": 290, "at": 2.6, "tail": "right"}, badge=["WINTER 1846", "YOUR CHOICE"], focus=640))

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
TAGS = "\n\n#History #POV #DonnerParty #Shorts"
shorts = [
 # 0 cut: POV "you + exact number" (Forlorn Hope)
 {"label": "6 DAYS", "footer": FS, "rate": "+6%", "title": "You Have 6 Days of Food to Cross the Sierra Nevada in Winter, 1846 #Shorts",
  "description": "December 16, 1846: seventeen members of the trapped Donner Party tie on homemade snowshoes and walk into the Sierra Nevada with six days of food. Would you have gone? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("with six days of food.", v=ROAD([R(SNOWSHOE(), 640, 400, 1.1), I("text", text="6 DAYS", fs=54, y=150, at=0, c="#e8c14a")], focus=640)),
             B("December 1846. You're trapped with the Donner Party, in cabins buried in snow, below a mountain pass.", "Outside, the snow keeps rising"),
             B("The cattle are gone. People are boiling cowhides to eat.", "You cut the hides into strips"),
             B("Seventeen people make snowshoes from ox yokes and rawhide. Would you go with them, or stay and wait?", "Your choice. Walk out with them"),
             B("Only seven reached help, thirty-three days later. All five women who kept going survived. Most of the men didn't.", v=V("plain", [I("text", text="33 DAYS", fs=54, y=300, at=0, c="#e8c14a"), I("text", text="7 MADE IT", fs=44, y=390, at=.6)], color="#1e2a3a", focus=640)),
             B("But on December sixteenth, nobody knew that. They just tied on their snowshoes and walked out,", "December sixteenth, 1846. Seventeen people")]},
 # 1 cut: POV choice / object that decided fate (the shortcut)
 {"label": "SHORTCUT", "footer": FS, "rate": "+4%", "title": "This Shortcut Was 125 Miles Longer and Trapped the Donner Party #Shorts",
  "description": "July 1846: at Fort Bridger the Donner Party chose Lansford Hastings' untested shortcut. It added about 125 miles and nearly a month, and they reached the Sierra Nevada as the snow began. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a shortcut.", v=V("fields", [R(SIGN, 640, 620, .68), I("text", text="SHORTCUT?", fs=50, y=150, at=0, c="#e8c14a")], time="day", focus=640)),
             B("July 1846. Your wagon train has a choice: the old trail, or a new route no wagon has ever taken.", "July 1846. Fort Bridger"),
             B("A guidebook writer promises it'll save hundreds of miles. A mountain man warns you: never leave the trail.", "Earlier, an old mountain man"),
             B("You take it. You cut your own road through mountains. A salt desert takes six days, not two.", v=V("fields", [R(SALT), YOU(640, 650, 1.1, face="worry")], time="day", focus=640)),
             B("The shortcut is about a hundred and twenty-five miles longer. You reach the Sierra Nevada just as the snow begins.", v=V("andes", [R(WAGON(snow=True), 640, 660, .7), I("text", text="+125 MILES", fs=50, y=160, at=0, c="#e8c14a")], time="grey", fx=["snow"], focus=640)),
             B("About half the Donner Party never came home. And it all began with", "You're trapped. About sixty people")]},
 # 2 cut: strange object + discovery (Patty's doll)
 {"label": "THE DOLL", "footer": FS, "rate": "+4%", "title": "Found in an 8-Year-Old's Dress: The Doll That Survived the Donner Party #Shorts",
  "description": "Winter 1846-47: eight-year-old Patty Reed was trapped with the Donner Party in the Sierra Nevada. Only near safety did her family see the tiny wooden doll she had hidden all winter. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("hidden in her dress.", v=V("plain", [R(DOLL, 640, 520, 1.2), I("text", text="HIDDEN", fs=52, y=140, at=0, c="#e8c14a")], color="#3a2a22", focus=640)),
             B("Winter 1846. Patty Reed is eight years old, trapped with the Donner Party in the snow of the Sierra Nevada.", "The eldest, Virginia, is thirteen", fx=780),
             B("When rescuers come, she's too weak to cross the pass and is sent back. She tells her mother: if you never see me again, do the best you can.", "Patty tells her mother"),
             B("Days later, her own father reaches the cabins with the next rescue party. She's alive.", "March first. Reed reaches", fx=800),
             B("Today it's in a museum at Sutter's Fort. A wooden doll, smaller than your hand, that she kept all winter,", "Almost safe, by a campfire")]},
 # 3 standalone inserted here
 # 4 cut: parallel person (Stanton)
 {"label": "7 MULES", "footer": FS, "rate": "+6%", "title": "He Was Safe in California. He Went Back for the Donner Party With 7 Mules #Shorts",
  "description": "Fall 1846: Charles Stanton reached safety at Sutter's Fort, then went back over the Sierra Nevada with seven mules of food and two Miwok guides to save the Donner Party. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("with seven mules.", v=V("fields", MULES(450, 650, .75, 2) + [I("text", text="7 MULES", fs=54, y=150, at=0, c="#e8c14a")], time="day", focus=640)),
             B("Fall 1846. Charles Stanton, a bachelor, rides ahead of the Donner Party to California.", "Weeks earlier, a young bachelor"),
             B("He's safe at Sutter's Fort. He could stay. Instead, he turns around, with food and two Miwok guides.", "Instead, he comes back"),
             B("In December, he joins the snowshoe party walking out for help. The glare off the snow blinds him.", "The snow is deep and soft"),
             B("One morning he sits by the fire and says: I am coming soon. He never catches up.", "One morning, he sits by the fire"),
             B("He died for people who weren't even his family. He had come back for them", "Instead, he comes back")]},
 # 5 cut: famous anchor (Christmas) + exact number
 {"label": "CHRISTMAS", "footer": FS, "rate": "+4%", "title": "Your Christmas Dinner Is a 2-Inch Cube of Pork, Donner Party 1846 #Shorts",
  "description": "Christmas Day 1846: trapped with the Donner Party, Margaret Reed brought out food she had hidden all winter: beans, rice, dried apples, tripe and a two-inch cube of pork. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("two inches wide.", v=V("plain", [R(PLATE, 450, 420, 1.3), I("text", text="2 INCHES", fs=54, y=150, at=0, c="#e8c14a")], color="#3a2a22", focus=640)),
             B("Christmas Day, 1846. You're trapped in a snowed-in cabin with the Donner Party. For weeks, you've eaten boiled cowhide.", "Back at the lake, it's Christmas"),
             B("Then Margaret Reed pulls out food she's hidden all winter. A teacup of white beans. Half a cup of rice. Dried apples.", "A teacup of white beans", fx=520),
             B("She tells her children: eat slowly. Next door, Patrick Breen writes: the prospect is appalling, but hope in God.", "In the next cabin, Patrick Breen writes"),
             B("The Reeds didn't lose a single person that winter. And their Christmas treat was a cube of pork,", "She tells her children: eat slowly")]},
]

EP = {
 "slug": "donner-party-1846",
 "title": "Trapped With the Donner Party, 1846",
 "title_yt": "Trapped With the Donner Party, 1846: Would You Have Survived?",
 "description": "December 16, 1846: seventeen members of the Donner Party tie on homemade snowshoes and walk into the Sierra Nevada with six days of food, while about sixty more wait in cabins buried in snow. You're a young teamster on the wagon train. Step by step, from the untested Hastings shortcut and the salt desert to the storm at the pass, the Forlorn Hope, a hidden Christmas dinner and the rescue parties: what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: National Park Service, California National Historic Trail, \"Donner and Reed Wagon Train Incident\" and \"Christmas on the Emigrant Trails\"; HISTORY, \"10 Things You Should Know About the Donner Party\" (Evan Andrews) and \"Donner Party Survivors\" (Dave Roos); C. F. McGlashan, History of the Donner Party (1880); Patrick Breen's diary (1846-47); PieceWork Magazine, \"Patty Reed's Doll\"; Donner Memorial State Park; Kelly J. Dixon et al., archaeology at the Alder Creek camp.\n\nSources differ on some numbers (between 45 and 48 survivors; 81 or 87 members, depending on the count), and on details of the Forlorn Hope. The main character is fictional; the emigrants and the named people are real. The hardest part of the story is told briefly and without detail. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #DonnerParty",
 "tags": ["donner party", "the donner party", "forlorn hope", "donner lake", "hastings cutoff", "sierra nevada", "oregon trail", "california trail", "patty reed", "1846", "pioneers", "survival story", "would you survive", "history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "DONNER PARTY\n22 FT OF SNOW",
 "thumb_scene": None,
 "thumb_t": 0.05, "thumb_dx": 260,
 "title_card": {"after_scene": 5, "lines": ["TRAPPED WITH THE DONNER PARTY", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("Behind them, about sixty more wait")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-16-donner-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

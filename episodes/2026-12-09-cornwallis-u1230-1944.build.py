import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d

K = "#1a1a1a"
# people
YOU = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"beard": 0, "coat": "#4a3a2e", "capc": "#2a4a6a"}, **kw.pop("look", {})), **kw)   # "you": 19-year-old deckhand from Saint John
MATE = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"coat": "#3b4a5a", "capc": "#8a2a2a"}, **kw.pop("look", {})), **kw)
STOKER = lambda x, y=640, s=1, **kw: P("stoker", x, y, s, **kw)
CAPT = lambda x, y=640, s=1, **kw: P("johnsen", x, y, s, look={"hair": "#9a9a9a", "beard": 0, "coat": "#1d2f4f", "hatc": "#1d2f4f"}, **kw)
GUNNER = lambda x, y=640, s=1, **kw: P("sailor42", x, y, s, **kw)
GIMPEL = lambda x, y=640, s=1, **kw: P("gent2", x, y, s, look=lk({"hat": None, "hair": "#2a2018", "coat": "#4a4a50"}, **kw.pop("look", {})), **kw)
COLE = lambda x, y=640, s=1, **kw: P("gent", x, y, s, look=lk({"hat": None, "hair": "#b89a6a", "coat": "#6a5a48"}, **kw.pop("look", {})), **kw)
HILBIG = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"coat": "#2a2a30", "hatc": "#f3f3ee", "beard": 0}, **kw)
UMAN = lambda x, y=640, s=1, **kw: P("crean", x, y, s, look={"coat": "#3a3f44", "beard": 0}, **kw)
HARV = lambda x, y=640, s=1, **kw: P("hurley", x, y, s, look={"coat": "#8a2a2a", "hatc": "#2a4a6a"}, **kw)
DANA = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, look={"coat": "#5a4636", "hatc": "#5a4636"}, **kw)
MARY = lambda x, y=640, s=1, **kw: P("woman42", x, y, s, look={"dress": "#7a3b4a"}, **kw)
AGENT = lambda x, y=640, s=1, **kw: P("gent", x, y, s, look={"coat": "#2a2a30"}, **kw)
FRIEND = lambda x, y=640, s=1, **kw: P("gent2", x, y, s, look={"coat": "#3a4a3a"}, **kw)
DIVER = lambda x, y=640, s=1, **kw: P("diver", x, y, s, **kw)
DANNY = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#2a4a6a", "hair": "#6b4a2a"}, **kw)

def CORN(x=640, y=480, s=.6, **kw): d = {"k": "ship", "cargo": True, "name": "CORNWALLIS", "hullc": "#2a2c30", "funnelc": "#1e1e22", "band": "#b8322a", "x": x, "y": y, "s": s}; d.update(kw); return d
def UB(x=640, y=500, s=.6, **kw): d = {"k": "uboat", "x": x, "y": y, "s": s}; d.update(kw); return d
def RAFT(x=640, y=600, s=1, **kw): d = {"k": "raft", "x": x, "y": y, "s": s}; d.update(kw); return d
def WAKE(x0, y0, x1, y1, at=.5, dur=2.5, **kw): d = {"k": "wake", "x0": x0, "y0": y0, "x1": x1, "y1": y1, "at": at, "dur": dur}; d.update(kw); return d
def CAR(x=640, y=640, s=.8, **kw): d = {"k": "car", "x": x, "y": y, "s": s, "c": "#2f4a3a"}; d.update(kw); return d
def TRAIN(x=640, y=600, s=.7, **kw): d = {"k": "train", "x": x, "y": y, "s": s}; d.update(kw); return d
def PLANE(x=640, y=220, s=.5, **kw): d = {"k": "plane", "mariner": True, "x": x, "y": y, "s": s}; d.update(kw); return d
def DRAGGER(x=640, y=500, s=.35, **kw): d = {"k": "ship", "cargo": True, "name": "NOTRE DAME", "hullc": "#2f5a44", "funnelc": "#e6dcc4", "band": "#e6dcc4", "x": x, "y": y, "s": s}; d.update(kw); return d

SEA_BAND = lambda y=615, h=130, c="#2f6f8f": f'<rect x="-20" y="{y}" width="1320" height="{h}" fill="{c}"/><path d="M-20 {y} Q160 {y - 10} 320 {y} T640 {y} T960 {y} T1300 {y}" stroke="#d6eef8" stroke-width="5" fill="none"/>'
SUITCASE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-70" y="-90" width="140" height="90" rx="10" fill="#7a4a2a"/><path d="M-30 -90 Q-30 -120 0 -120 Q30 -120 30 -90" fill="none" stroke-width="8"/>'
            '<path d="M-70 -50 L70 -50" stroke="#5a3418" stroke-width="6"/><rect x="-50" y="-58" width="16" height="16" fill="#c9a54a" stroke-width="3"/><rect x="34" y="-58" width="16" height="16" fill="#c9a54a" stroke-width="3"/></g>')
CASH = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<rect x="{-120 + (i % 3) * 82}" y="{-40 - (i // 3) * 34}" width="76" height="32" rx="3" fill="#8fb87a"/><rect x="{-108 + (i % 3) * 82}" y="{-34 - (i // 3) * 34}" width="52" height="20" fill="none" stroke="#3a6a3a" stroke-width="3"/>' for i in range(9)) + '</g>')
def GEMS(n=14, r=90):
    import math
    return ''.join(f'<path d="M{math.cos(i * 2.4) * r * (.3 + (i % 5) * .17):.0f} {math.sin(i * 2.4) * r * .55 * (.3 + (i % 5) * .17):.0f} l-14 -10 l8 -10 l12 0 l8 10 z" fill="#bfe8ff" stroke="#1a1a1a" stroke-width="3"/>' for i in range(n))
SACKS = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{x - 60} {y} Q{x - 64} {y - 60} {x - 40} {y - 70} L{x + 40} {y - 70} Q{x + 64} {y - 60} {x + 60} {y}Z" fill="#e6dcc4"/><text x="{x}" y="{y - 26}" text-anchor="middle" font-size="20" font-weight="bold" fill="#8a6a3a" stroke="none">SUGAR</text>' for x, y in ((-130, 0), (0, 0), (130, 0), (-65, -70), (65, -70))) + '</g>')
BUNKS = ('<rect width="1280" height="720" fill="#7a6a5a"/>' + ''.join(f'<rect x="{x}" y="{y}" width="300" height="70" rx="8" fill="#e6e2d6" stroke="#1a1a1a" stroke-width="5"/><path d="M{x} {y + 70} L{x} {y + 120} M{x + 300} {y + 70} L{x + 300} {y + 120}" stroke="#3a3f44" stroke-width="8"/>' for x in (80, 900) for y in (120, 330))
         + '<circle cx="640" cy="160" r="40" fill="#bfe3f2" stroke="#1a1a1a" stroke-width="8"/><circle cx="640" cy="160" r="28" fill="#1c2a44" stroke="none"/>'
         + '<rect y="600" width="1280" height="120" fill="#5e564c" stroke="#1a1a1a" stroke-width="5"/>')
LIFEJACKET = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-90 -120 L-30 -120 L-20 -60 L20 -60 L30 -120 L90 -120 L100 80 L-100 80Z" fill="#e0662a"/>'
              '<path d="M-96 -20 L96 -20 M-98 30 L98 30" stroke="#f3efe6" stroke-width="10"/></g>')
def PERI(): return ('<path fill-rule="evenodd" d="M-20 -20 L1300 -20 L1300 740 L-20 740Z M640 360 m-300 0 a300 300 0 1 0 600 0 a300 300 0 1 0 -600 0Z" fill="#0a0c10"/>'
                    '<circle cx="640" cy="360" r="300" fill="none" stroke="#1a1a1a" stroke-width="14"/><path d="M340 360 L940 360 M640 60 L640 660" stroke="#1a1a1a" stroke-width="3" opacity=".7"/>'
                    + ''.join(f'<path d="M{x} 352 L{x} 368" stroke="#1a1a1a" stroke-width="3"/>' for x in range(400, 900, 40)))
def MAP(dots=(), route=False, title="GULF OF MAINE"):
    o = ('<rect width="1280" height="720" fill="#3a7fa8"/>'
         '<path d="M-20 -20 L1300 -20 L1300 170 Q1180 220 1120 300 Q1060 340 1000 300 Q930 260 880 300 L860 360 Q800 330 760 380 Q700 400 660 360 Q600 340 560 400 Q500 430 470 470 Q420 520 360 540 Q300 560 260 620 Q220 680 160 740 L-20 740Z" fill="#c8d6b0" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M1300 420 Q1220 430 1160 480 Q1100 520 1060 500 L1080 540 Q1160 560 1300 520Z" fill="#c8d6b0" stroke="#1a1a1a" stroke-width="5"/>'
         f'<text x="760" y="600" text-anchor="middle" font-size="40" font-weight="bold" fill="#e6f2f8" opacity=".8">{title}</text>'
         '<text x="300" y="300" text-anchor="middle" font-size="34" font-weight="bold" fill="#3a4a2a">MAINE</text>'
         '<text x="900" y="170" text-anchor="middle" font-size="28" font-weight="bold" fill="#3a4a2a">NEW BRUNSWICK</text>'
         '<text x="1130" y="470" text-anchor="middle" font-size="24" font-weight="bold" fill="#3a4a2a">NOVA SCOTIA</text>')
    P_ = {"hancock": (690, 372, "HANCOCK POINT"), "rock": (720, 470, "MT. DESERT ROCK"), "rockland": (520, 420, "ROCKLAND"), "stjohn": (1000, 300, "SAINT JOHN")}
    if route: o += '<path d="M900 740 Q820 600 740 490 Q800 420 980 320" stroke="#f3efe6" stroke-width="7" stroke-dasharray="20 14" fill="none"/>'
    for k in dots:
        x, y, name = P_[k]
        o += f'<circle cx="{x}" cy="{y}" r="13" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/><text x="{x + 20}" y="{y - 16}" font-size="26" font-weight="bold" fill="#1a1a1a">{name}</text>'
    return o
SONAR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-330" y="-230" width="660" height="430" rx="20" fill="#2a2a2e"/><rect x="-300" y="-200" width="600" height="340" fill="#5a3a10"/></g>'
         + ''.join(f'<path d="M-300 {-200 + i * 17} L300 {-200 + i * 17}" stroke="#7a5418" stroke-width="5" opacity=".6"/>' for i in range(20))
         + '<path d="M-200 30 L-150 -20 L170 -30 L210 0 L170 30 L-150 40Z" fill="#ffd27a" stroke="#fff4c4" stroke-width="4"/><path d="M-180 48 L190 38 L180 80 L-170 90Z" fill="#2a1a08" opacity=".9"/>')
TIMES_SQ = ('<rect width="1280" height="720" fill="#1c2a44"/>'
            '<g stroke="#1a1a1a" stroke-width="5"><rect x="-10" y="100" width="380" height="500" fill="#5a4a5a"/><rect x="900" y="80" width="390" height="520" fill="#4a5a6a"/><rect x="440" y="40" width="400" height="560" fill="#6a5a4a"/></g>'
            '<rect x="40" y="160" width="280" height="120" fill="#ffd24a" stroke="#1a1a1a" stroke-width="4"/><text x="180" y="236" text-anchor="middle" font-size="46" font-weight="bold" fill="#b8322a">BUY BONDS</text>'
            '<rect x="490" y="100" width="300" height="110" fill="#5ad2ff" stroke="#1a1a1a" stroke-width="4"/><text x="640" y="172" text-anchor="middle" font-size="44" font-weight="bold" fill="#1a1a1a">THEATRE</text>'
            '<rect x="950" y="140" width="290" height="100" fill="#ff5a8a" stroke="#1a1a1a" stroke-width="4"/><text x="1095" y="206" text-anchor="middle" font-size="40" font-weight="bold" fill="#fff">CAFE</text>'
            '<rect y="600" width="1280" height="120" fill="#4a4a50" stroke="#1a1a1a" stroke-width="5"/>')
NEWSSTAND = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-170" y="-200" width="340" height="200" fill="#3a5a3a"/><path d="M-200 -200 L200 -200 L170 -250 L-170 -250Z" fill="#b8322a"/>'
             + ''.join(f'<rect x="{-150 + i * 60}" y="-180" width="50" height="70" fill="#f3efe6" stroke-width="3"/>' for i in range(5)) + '<text x="0" y="-40" text-anchor="middle" font-size="30" font-weight="bold" fill="#f3efe6" stroke="none">NEWS</text></g>')
COURT = ('<rect width="1280" height="720" fill="#8a6a4a"/><rect x="420" y="120" width="440" height="200" fill="#6b4a32" stroke="#1a1a1a" stroke-width="6"/>'
         '<path d="M640 150 L640 300" stroke="#c9a54a" stroke-width="8"/><path d="M560 190 L720 190" stroke="#c9a54a" stroke-width="6"/><path d="M560 190 L530 250 L590 250Z M720 190 L690 250 L750 250Z" fill="#c9a54a" stroke="#1a1a1a" stroke-width="3"/>'
         '<rect x="-20" y="560" width="1320" height="180" fill="#5a3a22" stroke="#1a1a1a" stroke-width="5"/>')
SEAFLOOR = '<path d="M-20 620 Q300 590 640 615 Q960 640 1300 600 L1300 740 L-20 740Z" fill="#4a4a40" stroke="#1a1a1a" stroke-width="5"/>'
FOOTPRINT = ('<g fill="#7a8a9a">' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="26" ry="14"/>' for x, y in ((-160, 60), (-80, 20), (0, 50), (80, 10), (160, 40))) + '</g>')
BLUEPRINT = ('<rect x="-400" y="-200" width="800" height="400" fill="#2a5a9a" stroke="#1a1a1a" stroke-width="6"/>' + ''.join(f'<path d="M-400 {-200 + i * 40} L400 {-200 + i * 40} M{-400 + i * 40} -200 L{-400 + i * 40} 200" stroke="#5a8ac8" stroke-width="2"/>' for i in range(21))
             + '<path d="M-340 -20 L-310 80 Q0 110 300 80 L340 -30 L240 -20 L-250 -20Z" fill="none" stroke="#e6f2f8" stroke-width="5"/><rect x="-60" y="-110" width="150" height="90" fill="none" stroke="#e6f2f8" stroke-width="5"/><rect x="110" y="-200" width="44" height="100" fill="none" stroke="#e6f2f8" stroke-width="5"/>'
             '<text x="0" y="170" text-anchor="middle" font-size="30" font-weight="bold" fill="#e6f2f8">CANADIAN TRANSPORTER  1921</text>')
NET = '<path d="M-20 520 Q640 500 1300 520" stroke="#3a3a3a" stroke-width="5" fill="none"/>' + ''.join(f'<circle cx="{x}" cy="{512 + (x % 3) * 2}" r="9" fill="#e0b021" stroke="#1a1a1a" stroke-width="3"/>' for x in range(20, 1280, 80))
TELEGRAM = lambda txt: f'<rect x="-300" y="-140" width="600" height="280" fill="#f3e9c8" stroke="#1a1a1a" stroke-width="6"/><text x="0" y="-80" text-anchor="middle" font-size="30" font-weight="bold" fill="#5a3a22">WESTERN UNION</text><text x="0" y="10" text-anchor="middle" font-size="40" font-weight="bold" fill="#1a1a1a">{txt}</text>'
HOLD = ('<rect width="1280" height="720" fill="#4a4038"/>' + ''.join(f'<path d="M{x} 0 L{x} 720" stroke="#3a322c" stroke-width="18"/>' for x in (120, 1160))
        + '<path d="M0 90 L1280 90" stroke="#3a322c" stroke-width="20"/><rect y="600" width="1280" height="120" fill="#3a322c"/>')

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Four days from now, a torpedo you will never see will hit your ship, twenty-five miles off the coast of Maine. And the warning is already lying in the snow.",
   V("sea", [CORN(520, 470, .65), WAKE(1240, 640, 700, 520, at=2.0, dur=3.0)], time="grey", horizon=420, badge=["DEC 3, 1944", "GULF OF MAINE"], focus=620))
sc("You're nineteen, a deckhand on a Canadian cargo ship called the Cornwallis. It's November 1944, and you're heading home for Christmas.",
   V("deck", [YOU(640, 650, 1.15, face="happy")], time="day", badge=["NOV 20, 1944", "BARBADOS"], focus=640))
sc("Remember one thing: two lines of footprints in fresh snow, leading up from a beach where nobody should have landed.",
   V("maine", [R(FOOTPRINT, 640, 600, 1.2)], time="night", fx=["snow"], prints=[600, 700, 980, 470], printsAt=.6, badge=["NOV 29, 1944", "HANCOCK POINT"], focus=760))
sc("Hour by hour, you'll face the choices the people on this coast faced. And by the end, you'll know whether you would have survived.",
   V("maine", [UB(560, 500, .55, men=2, waterY=505)], time="night", fx=["snow"], shoreY=600, focus=620))

# ---------------- BARBADOS ----------------
ch("NOV 20  ·  BARBADOS", "November 20: Barbados")
sc("Bridgetown, Barbados. The sun is hot, and the docks smell of sugar. Your ship is taking on a cargo for Canada.",
   V("tropic", [CORN(640, 520, .7), YOU(260, 690, .9, face="happy", pose="walk")], time="day", badge=["NOV 20, 1944", "BRIDGETOWN"], focus=520))
sc("Bags of sugar and barrels of molasses go down into the holds. Thousands of tons of them.",
   V("plain", [R(HOLD), R(SACKS, 520, 560, 1.1), I("barrel", x=900, y=600, s=1.2, label="MOLASSES"), I("barrel", x=1040, y=610, s=1.1)], color="#4a4038", focus=640))
sc("The Cornwallis is a steamer, built in Vancouver in 1921. Four hundred feet long, and old enough to be your father.",
   V("plain", [R(BLUEPRINT, 640, 360, 1)], color="#1c2a44", focus=640))
sc("The older men tell you a strange story about her. Two years ago, in this very harbor, a German submarine torpedoed her.",
   V("deck", [MATE(520, 650, 1.05, face="stern", pose="point"), YOU(780, 650, 1.0, face="shock", flip=True)], time="dusk", bubble={"text": "RIGHT HERE!", "x": 520, "y": 170, "tail": "center"}, focus=640))
sc("Most of the torpedoes hit a steel net across the bay. One slipped through a hole in it, and the Cornwallis sank in shallow water.",
   V("tropic", [R(NET), CORN(640, 520, .55, sink=.5, sinkAt=3.5, sinkDur=2.5), WAKE(80, 640, 600, 560, at=.8, dur=2.4, hit=True)], time="night", badge=["SEPT 1942", "BRIDGETOWN"], focus=600))
sc("They raised her, patched her up, and sent her back to sea. Sailors can't agree if that makes her lucky, or cursed.",
   V("deck", [MATE(470, 650, 1, face="happy"), MATE(800, 650, 1, face="worry", flip=True, look={"coat": "#5a4a3a"})], time="day", bubble={"text": "LUCKY?", "x": 470, "y": 170, "tail": "center"}, bubble2={"text": "CURSED?", "x": 800, "y": 300, "at": 2.4, "tail": "center"}, focus=640))
sc("Here's your first choice. Sign on to the ship that has already been sunk once, or wait in port for another berth home?",
   V("tropic", [CORN(780, 520, .6), YOU(380, 690, 1.05, face="look")], time="day", badge=["NOV 20, 1944", "BRIDGETOWN"], bubble={"text": "SIGN ON?", "x": 540, "y": 150, "tail": "left"}, bubble2={"text": "WAIT?", "x": 750, "y": 300, "at": 2.2, "tail": "left"}, focus=540))
sc("You sign on. There's a war on, berths are hard to find, and you want to be home by Christmas.",
   V("deck", [YOU(560, 650, 1.1, face="happy", pose="wave"), CAPT(840, 650, 1, face="calm", flip=True)], time="day", focus=680))
sc("Forty-eight men will sail on her: the captain, Emerson Robinson, his crew, and seven navy gunners for the guns on deck.",
   V("deck", [CAPT(380, 650, 1, face="stern"), MATE(600, 650, .95), GUNNER(820, 650, .95, flip=True), I("count", to=48, at=.6, dur=1.4, fs=96, y=160, post=" MEN")], time="day", focus=600))
sc("And she'll sail alone. No convoy, no escort. By late 1944, the Allies are winning at sea, and many ships travel by themselves.",
   V("sea", [CORN(640, 470, .55, dx=-120, dxDur=8)], time="day", horizon=420, focus=640))

# ---------------- AT SEA ----------------
ch("NOV 21-28  ·  NORTH", "At sea: Heading north")
sc("For a week, you steam north. Every day the air gets colder, and the blue water turns grey.",
   V("sea", [CORN(640, 470, .55)], time="grey", horizon=420, badge=["NOV 25, 1944", "ATLANTIC"], focus=640))
sc("You trade your cotton shirt for a wool coat. The old hands talk about Christmas, and about the war being nearly over.",
   V("deck", [YOU(480, 650, 1, face="calm"), MATE(780, 650, 1, face="happy", flip=True)], time="grey", bubble={"text": "HOME BY XMAS", "x": 780, "y": 160, "tail": "center"}, focus=620))
sc("At night the ship runs dark. No lights on deck, no lit portholes. A glowing cigarette can be seen for miles.",
   V("sea", [CORN(640, 470, .55, lights=False)], time="night", horizon=420, fx=["dark"], focus=640))
sc("The gunners still watch the water. But nobody has seen a U-boat off this coast in a long time.",
   V("deck", [GUNNER(560, 650, 1.05, face="look", pose="point"), R('<path d="M0 0 L120 -30" stroke="#3a3f44" stroke-width="18"/><rect x="-40" y="-20" width="70" height="60" fill="#5e666c" stroke="#1a1a1a" stroke-width="5"/>', 820, 560, 1.2)], time="grey", focus=640))
sc("What none of you know is that one is already waiting in the Gulf of Maine. And it has brought two passengers.",
   V("underwater", [UB(640, 380, .7, peri=False), R(SEAFLOOR)], fx=["dark"], focus=640))

# ---------------- THE U-BOAT ----------------
ch("SEPT-NOV  ·  U-1230", "The U-boat: U-1230")
sc("Her name is U-1230, a long-range German submarine under Captain Hans Hilbig. She left Norway in the autumn of 1944.",
   V("sea", [UB(640, 500, .75, men=3, waterY=505)], time="grey", horizon=420, badge=["AUTUMN 1944", "NORWAY"], focus=640))
sc("For weeks she crosses the Atlantic mostly underwater, to hide from Allied planes. Inside, it's cramped, damp, and smells of diesel.",
   V("underwater", [UB(500, 380, .7, peri=False, dx=260, dxDur=8)], focus=640))
sc("Aboard are two men in civilian clothes. Their mission has a code name: Elster. The Magpie.",
   V("plain", [GIMPEL(500, 640, 1, face="stern"), COLE(780, 640, 1.05, face="calm", flip=True), I("text", text="MAGPIE", fs=60, y=150, c="#e8c14a", at="@Magpie")], color="#3a3f44", focus=640))
sc("Erich Gimpel is thirty-five, a German radio engineer. He's quiet, careful, and his English has an accent.",
   V("plain", [GIMPEL(640, 640, 1.2, face="stern"), I("radioset", x=920, y=600, s=1)], color="#3a3f44", focus=640))
sc("William Colepaugh is twenty-six, an American from Connecticut. He's a former Navy man who went over to the Germans.",
   V("plain", [COLE(640, 640, 1.2, face="calm")], color="#3a3f44", bubble={"text": "AN AMERICAN", "x": 900, "y": 180, "tail": "left", "at": "@American"}, focus=640))
sc("Their job is to spy on America's war science, and send it home by radio.",
   V("plain", [I("radioset", x=640, y=560, s=1.4), I("text", text="SPIES", fs=64, y=150, c="#ff6a4a", at=.8)], color="#2a2f3a", focus=640))
sc("In their suitcases: sixty thousand dollars in cash, ninety-nine small diamonds, two pistols, a camera, and bottles of secret ink.",
   V("plain", [R(CASH, 460, 420, 1.1), R(GEMS(16, 100), 860, 360, 1.2), I("count", to=60000, pre="$", at=.4, dur=1.4, fs=64, y=600), I("text", text="99 DIAMONDS", fs=44, y=150, c="#bfe8ff", at="@ninety-nine")], color="#26303a", focus=660))
sc("Off Maine, the U-boat lies still on the sea floor for days, waiting for the right night.",
   V("underwater", [UB(640, 560, .7, peri=False), R(SEAFLOOR)], fx=["dark"], badge=["NOV 1944", "OFF MAINE"], focus=640))

# ---------------- HANCOCK POINT ----------------
ch("NOV 29  ·  11 PM  ·  HANCOCK POINT", "November 29, 11 PM: Hancock Point")
sc("Wednesday, November twenty-ninth. A snowstorm is blowing over Frenchman Bay, Maine. It's the night they've been waiting for.",
   V("maine", [UB(520, 490, .5, men=3, waterY=495)], time="night", fx=["snow"], storm=1, badge=["NOV 29, 1944", "FRENCHMAN BAY"], shoreY=600, focus=560))
sc("The submarine creeps into the bay on the surface, so close to shore the crew can see the houses.",
   V("maine", [UB(420, 500, .45, men=4, waterY=505, dx=120, dxDur=7)], time="night", fx=["snow"], shoreY=600, house=1000, focus=560))
sc("Two German sailors row the spies to the beach at Hancock Point in a small rubber boat.",
   V("maine", [RAFT(420, 560, .9, n=4, row=True, dx=160, dxDur=6, hats=False)], time="night", fx=["snow"], shoreY=640, focus=520))
sc("It's about eleven at night. The two spies step onto the rocks in city suits and light coats. No hats. Carrying suitcases.",
   V("maine", [GIMPEL(560, 640, 1, face="worry", pose="idle"), COLE(760, 640, 1.05, face="worry", pose="idle"), R(SUITCASE, 470, 640, .6), R(SUITCASE, 860, 640, .6)], time="night", fx=["snow"], shoreY=620, pines=True, badge=["NOV 29, 1944", "11 PM"], focus=660))
sc("The rubber boat rows back into the dark. Behind them, U-1230 slips away under the water.",
   V("maine", [RAFT(560, 580, .7, n=2, row=True, dx=-200, dxDur=6, hats=False), UB(300, 500, .4, waterY=505, dive=.4, diveAt=2.5, diveDur=4)], time="night", fx=["snow"], shoreY=640, focus=480))
sc("They start walking inland, through the woods, toward the main road. Their shoes are soaked. Their footprints run behind them in the fresh snow.",
   V("maine", [GIMPEL(500, 600, .8, pose="walk", dx=140, dxDur=7), COLE(640, 610, .85, pose="walk", dx=140, dxDur=7)], time="night", fx=["snow"], road=True, prints=[-20, 660, 520, 620], focus=640))

# ---------------- FOOTPRINTS ----------------
ch("11:45 PM  ·  FOOTPRINTS", "11:45 PM: Footprints in the snow")
sc("A car's headlights come around the bend. Mary Forni, twenty-nine, is driving home from a card game.",
   V("maine", [CAR(300, 650, .8, dx=300, dxDur=6), GIMPEL(900, 620, .8, face="shock"), COLE(1030, 620, .85, face="shock")], time="night", fx=["snow"], road=True, badge=["NOV 29, 1944", "NEAR MIDNIGHT"], focus=760))
sc("In her headlights: two men without hats, in thin coats, carrying big suitcases through a snowstorm. At midnight.",
   V("maine", [GIMPEL(540, 640, 1.05, face="worry", pose="idle"), COLE(760, 640, 1.1, face="calm", pose="idle"), R(SUITCASE, 440, 640, .6), R(SUITCASE, 860, 640, .6)], time="night", fx=["snow"], road=True, focus=650))
sc("Here's your second choice. You're driving that car. Do you stop and offer them a ride, or keep going?",
   V("maine", [MARY(640, 680, 1.1, face="worry")], time="night", fx=["snow"], road=True, bubble={"text": "STOP?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "DRIVE ON?", "x": 760, "y": 300, "at": 2.2, "tail": "left"}, focus=640))
sc("Mary drives on. Later she said: it's a wonder I didn't stop and offer them a ride.",
   V("maine", [CAR(500, 650, .8, dx=500, dxDur=4)], time="night", fx=["snow"], road=True, focus=640))
sc("A few minutes later, a seventeen-year-old Boy Scout named Harvard Hodgkins walks home from a dance, and passes the same two men.",
   V("maine", [HARV(400, 640, 1, pose="walk", face="look"), GIMPEL(820, 640, .95, face="stern", flip=True), COLE(970, 640, 1, flip=True)], time="night", fx=["snow"], road=True, focus=640))
sc("Something bothers him. Nobody walks here at night, dressed like that.",
   V("maine", [HARV(640, 660, 1.2, face="worry")], time="night", fx=["snow"], road=True, bubble={"text": "NO HATS?", "x": 900, "y": 180, "tail": "left"}, focus=640))
sc("So he turns around, and follows their footprints back through the snow, all the way down to the shore.",
   V("maine", [HARV(300, 600, .8, pose="walk", dx=260, dxDur=7)], time="night", fx=["snow"], shoreY=640, prints=[1000, 520, 280, 640], focus=600))
sc("There, bobbing in the black water, is a small rubber boat.",
   V("maine", [I("raft", x=560, y=600, s=.8, n=0), HARV(900, 640, 1, face="shock", pose="point", flip=True)], time="night", fx=["snow"], shoreY=640, focus=700))
sc("His father is the local deputy sheriff, Dana Hodgkins. The family reports what Harvard saw. But it takes days to reach the FBI.",
   V("maine", [DANA(500, 650, 1.05, face="stern"), HARV(760, 650, .9, face="worry", flip=True)], time="day", fx=["snow"], road=True, house=640, badge=["DEC 1944", "HANCOCK"], bubble={"text": "FOOTPRINTS!", "x": 760, "y": 170, "tail": "center"}, focus=640))
sc("By then, the spies are long gone. A taxi took them to Bangor. A train took them south, and by the weekend, they're in New York City.",
   V("maine", [CAR(400, 650, .8, dx=400, dxDur=5), TRAIN(1000, 540, .5, dx=200, dxDur=6, lights=True)], time="dawn", road=True, badge=["NOV 30, 1944", "BANGOR"], focus=640))
sc("And U-1230 is still out there, in the Gulf of Maine, looking for a ship.",
   V("plain", [R(MAP(dots=("hancock", "rock")))], color="#3a7fa8", focus=700))

# ---------------- DEC 2 ----------------
ch("DEC 2  ·  NIGHT  ·  ALMOST HOME", "December 2: Almost home")
sc("Saturday, December second. The Cornwallis is in the Gulf of Maine now, steaming north toward New Brunswick.",
   V("plain", [R(MAP(dots=("rock", "stjohn"), route=True))], color="#3a7fa8", badge=["DEC 2, 1944", "GULF OF MAINE"], focus=760))
sc("You can almost smell home. One more day, and you'll see the lights of Saint John.",
   V("deck", [YOU(640, 650, 1.15, face="happy", look={"coat": "#3a3a42"})], time="dusk", focus=640))
sc("Below decks, a young fireman named Willy Quilty is on watch in the boiler room, shoveling coal into the furnaces.",
   V("engine", [STOKER(640, 640, 1.05, pose="row")], focus=640))
sc("Here's your third choice. The bunks are warm and the deck is freezing. Do you sleep in your clothes, with your life jacket next to you, or get properly comfortable for once?",
   V("plain", [R(BUNKS), YOU(400, 640, 1, face="look"), R(LIFEJACKET, 860, 380, .8)], color="#7a6a5a", bubble={"text": "LIFE JACKET?", "x": 400, "y": 140, "tail": "center"}, focus=600))
sc("Sailors who'd been torpedoed before had a rule: sleep dressed, with your boots and your life jacket within reach.",
   V("plain", [R(BUNKS), MATE(640, 640, 1.05, face="stern", pose="point")], color="#7a6a5a", bubble={"text": "SLEEP DRESSED", "x": 640, "y": 140, "tail": "center"}, focus=640))
sc("You lie down in your coat. Somewhere out in the dark, a periscope is watching the sea.",
   V("sea", [I("msub", peri=True, x=640, y=520, s=1.2)], time="night", horizon=420, fx=["dark"], focus=640))

# ---------------- THE TORPEDO ----------------
ch("DEC 3  ·  MORNING  ·  THE TORPEDO", "December 3, morning: The torpedo")
sc("Sunday morning, December third, about ten miles southwest of a lonely lighthouse rock called Mount Desert Rock.",
   V("sea", [CORN(640, 470, .6), I("lighthouse", x=1120, y=440, s=.5)], time="dawn", horizon=420, badge=["DEC 3, 1944", "MORNING"], focus=640))
sc("Through the periscope of U-1230, Captain Hilbig sees a lone freighter. Unescorted. An easy target.",
   V("sea", [CORN(640, 380, .45), R(PERI())], time="dawn", horizon=360, focus=640))
sc("He fires an acoustic torpedo, the kind the Allies call a Gnat. It steers itself toward the sound of a ship's propeller.",
   V("sea", [CORN(400, 470, .55), WAKE(1240, 640, 520, 520, at=.6, dur=4.5), I("text", text="GNAT", fs=56, y=150, c="#e8c14a", at="@Gnat")], time="dawn", horizon=420, focus=760))
sc("Nobody on the Cornwallis sees it coming.",
   V("deck", [YOU(640, 650, 1.1, face="calm", look={"coat": "#3a3a42"})], time="dawn", focus=640))
sc("It hits the front of the ship, next to a cargo hold full of sugar. The whole hull jumps.",
   V("sea", [CORN(640, 470, .65, tilt=6, tiltAt=1, tiltDur=1), WAKE(1240, 620, 760, 520, at=0, dur=1, hit=True)], time="dawn", horizon=420, fx=["shake"], shakeAt=1.0, focus=640))
sc("Water pours in through the hole. The bow starts going down, fast.",
   V("sea", [CORN(640, 470, .65, tilt=12, tiltAt=0, tiltDur=4, sink=.25, sinkAt=0, sinkDur=6)], time="dawn", horizon=420, focus=640))
sc("You're thrown out of your bunk in the dark. Men are shouting in the passageway. The floor is already tilting.",
   V("plain", [R(BUNKS), YOU(640, 640, 1.1, face="shock", pose="armsup")], color="#7a6a5a", fx=["dark", "shake"], focus=640))
sc("Here's your fourth choice. Go back for your coat and life jacket, or run straight up on deck, to the rafts?",
   V("plain", [R(BUNKS), YOU(640, 640, 1.1, face="worry"), R(LIFEJACKET, 300, 380, .6)], color="#7a6a5a", bubble={"text": "LIFE JACKET?", "x": 500, "y": 140, "tail": "right"}, bubble2={"text": "RUN?", "x": 860, "y": 280, "at": 2.0, "tail": "left"}, focus=600))
sc("Every second counts. The Cornwallis is sinking bow first, and she'll be gone in less than ten minutes.",
   V("plain", [I("text", text="10 MINUTES", fs=80, y=420, c="#f3efe6", at=.6), I("text", text="LESS THAN", fs=44, y=230, c="#e8c14a", at=.2)], color="#2a2f3a", focus=640))
sc("Men who were up on deck have the best chance. Men down below, near the engines, have almost none.",
   V("engine", [STOKER(640, 640, 1, face="worry")], flood=.6, flood0=.1, floodDur=4, fx=["dark"], focus=640))
sc("You climb, you grab the rail, and you jump for the water, where a life raft is drifting off the side.",
   V("sea", [CORN(820, 470, .65, tilt=18, sink=.35), I("raft", x=360, y=600, s=.9, n=1, carley=True)], time="dawn", horizon=420, focus=520))
sc("The water is so cold it knocks the breath out of you. In the Gulf of Maine in December, minutes matter.",
   V("sea", [I("raft", x=640, y=600, s=1.2, n=2, carley=True)], time="grey", horizon=420, fx=["snow"], focus=640))
sc("Behind you, the Cornwallis lifts her stern into the air, and slides under.",
   V("sea", [CORN(640, 470, .7, tilt=34, tiltDur=2, sink=1, sinkAt=1.5, sinkDur=5)], time="grey", horizon=420, focus=640))

# ---------------- THE RAFTS ----------------
ch("THE RAFTS", "The rafts")
sc("Then there's just the grey sea, floating wreckage, and the sound of the wind.",
   V("sea", [I("plank", x=400, y=560), I("plank", x=820, y=590), I("barrel", x=620, y=560, s=.6)], time="grey", horizon=420, focus=640))
sc("Five men reach the life rafts. They hold on, soaked and freezing, and wait. Forty-three never come home.",
   V("sea", [I("raft", x=640, y=600, s=1.2, n=5, carley=True), I("count", to=5, at=.6, dur=.8, fs=110, y=170)], time="grey", horizon=420, focus=640))
sc("Willy Quilty, the fireman on watch in the boiler room, is not among them. Neither is Captain Robinson.",
   V("plain", [I("text", text="43", fs=150, y=330, c="#f3efe6", at=.3), I("text", text="LOST", fs=56, y=450, c="#e8c14a", at=.6)], color="#1a1e24", focus=640))
sc("Hours pass. Then, a plane. It sees the rafts, circles, and calls for help.",
   V("sea", [PLANE(300, 200, .45, dx=500, dxDur=6), I("raft", x=640, y=610, s=.9, n=5, carley=True)], time="grey", horizon=420, focus=640))
sc("A Maine fishing boat, the Notre Dame, comes alongside and pulls the five survivors aboard.",
   V("sea", [DRAGGER(560, 490, .4), I("raft", x=880, y=600, s=.9, n=5, carley=True)], time="grey", horizon=420, focus=700))
sc("They're landed at Rockland, Maine. Wrapped in blankets. Alive.",
   V("plain", [R(MAP(dots=("rockland", "rock")))], color="#3a7fa8", badge=["DEC 1944", "ROCKLAND"], focus=600))
sc("And U-1230? She slips away. The Cornwallis will be the only ship she ever sinks.",
   V("underwater", [UB(400, 400, .65, peri=False, dx=-300, dxDur=8)], badge=["DEC 1944", "GULF OF MAINE"], focus=520))

# ---------------- THE SPIES' CHRISTMAS ----------------
ch("DECEMBER  ·  NEW YORK", "The spies in New York")
sc("Meanwhile, in New York, the two spies are living well. Hotels, restaurants, new clothes. All with Germany's money.",
   V("plain", [R(TIMES_SQ), GIMPEL(520, 690, .95, face="calm", look={"hat": "fedora"}), COLE(740, 690, 1, face="happy", look={"hat": "fedora"})], color="#1c2a44", badge=["DEC 1944", "NEW YORK"], focus=640))
sc("But William Colepaugh is not built for this. He drinks, he spends, and he's scared.",
   V("plain", [R(TIMES_SQ), COLE(640, 690, 1.1, face="worry", look={"hat": "fedora"})], color="#1c2a44", focus=640))
sc("On December twenty-first, he walks out on Gimpel, taking most of the money with him.",
   V("plain", [R(TIMES_SQ), COLE(500, 690, 1, pose="run", dx=-400, dxDur=4, look={"hat": "fedora"})], color="#1c2a44", badge=["DEC 21, 1944", "NEW YORK"], focus=520))
sc("A few days later he confesses everything to an old school friend, who helps him go to the FBI. He's in custody the day after Christmas.",
   V("office", [COLE(500, 640, 1, face="sad"), AGENT(780, 640, 1, face="stern", flip=True)], badge=["DEC 26, 1944", "FBI"], focus=640))
sc("Here's your fifth choice. You're Gimpel, alone in New York, and your partner has vanished. Run, or stay and hope?",
   V("plain", [R(TIMES_SQ), GIMPEL(640, 690, 1.15, face="worry")], color="#1c2a44", badge=["DEC 1944", "NEW YORK"], bubble={"text": "RUN?", "x": 500, "y": 300, "tail": "right"}, bubble2={"text": "STAY?", "x": 800, "y": 430, "at": 2.2, "tail": "left"}, focus=640))
sc("He stays. On December thirtieth, FBI agents arrest him at a newsstand in Times Square.",
   V("plain", [R(TIMES_SQ), R(NEWSSTAND, 640, 600, 1), GIMPEL(640, 690, 1, face="shock"), AGENT(420, 690, 1), AGENT(880, 690, 1, flip=True)], color="#1c2a44", badge=["DEC 30, 1944", "TIMES SQUARE"], focus=640))
sc("Both men are tried by a military court and sentenced to death.",
   V("plain", [R(COURT), GIMPEL(500, 640, 1, face="sad"), COLE(780, 640, 1, face="sad", flip=True)], color="#8a6a4a", badge=["1945", "MILITARY COURT"], focus=640))
sc("But President Roosevelt dies in April 1945, and President Truman spares their lives. Years later, both are released.",
   V("plain", [I("paper", title="COMMUTED", sub="1945", at=.4)], color="#2a2f3a", badge=["APRIL 1945", "USA"], focus=640))
sc("U-1230 makes it home to Norway. After the war, she's handed over to the British, and sunk at sea in December 1945.",
   V("sea", [UB(640, 500, .7, waterY=505, dive=1, diveAt=3, diveDur=5, peri=False)], time="grey", horizon=420, badge=["DEC 1945", "ATLANTIC"], focus=640))

# ---------------- FOUND ----------------
ch("2019-2026  ·  FOUND", "Found after 81 years")
sc("For eighty years, the Cornwallis lies somewhere off Maine, and nobody knows exactly where. She's the largest missing wreck in New England.",
   V("underwater", [I("text", text="WHERE?", fs=64, y=200, c="#e8c14a", at=.6), R(SEAFLOOR)], badge=["1944-2019", "GULF OF MAINE"], focus=640))
sc("In 2019, a team of volunteer divers from Portsmouth, New Hampshire, decides to find her. They call themselves the Nomad Exploration Team.",
   V("sea", [DANNY(520, 650, 1, face="calm"), DIVER(780, 650, .95, flip=True)], time="day", horizon=420, badge=["2019", "PORTSMOUTH"], focus=640))
sc("They study the old records and narrow it down to three possible spots. Then they tow a sonar back and forth across more than fifty square miles of sea floor.",
   V("plain", [R(MAP(dots=("rock",), title="")), I("count", to=50, at=1.5, dur=1.2, fs=80, y=640, post=" SQ MILES")], color="#3a7fa8", focus=700))
sc("Twice, their boat passes right over her without anyone noticing. Once within three hundred feet. Once within one hundred.",
   V("sea", [I("boat", x=400, y=560, s=.8, dx=500, dxDur=6), I("text", text="100 FT", fs=56, y=160, c="#e8c14a", at="@hundred")], time="day", horizon=420, focus=640))
sc("Then, on July eleventh, 2026, a long shape appears on the screen.",
   V("plain", [R(SONAR, 640, 380, 1.1)], color="#1c2a44", badge=["JULY 11, 2026", "GULF OF MAINE"], focus=640))
sc("To be sure, divers have to go down almost four hundred feet, into cold, dark water with strong currents. One diver called it the scariest dive he'd ever made.",
   V("underwater", [DIVER(640, 420, 1, face="worry", pose="row"), I("count", to=400, at=.6, dur=1.6, fs=72, y=180, post=" FT")], fx=["dark"], focus=640))
sc("They compare what they see with the ship's old blueprints. It matches. It's the Cornwallis.",
   V("underwater", [CORN(640, 560, .7, smoke=False, tilt=5, hullc="#3a4a4a", funnelc="#3a4040", band="#5a5a4a", name=""), R(SEAFLOOR), DIVER(1000, 300, .6, face="happy")], fx=["dark"], focus=640))
sc("Danny Allan, one of the founders, said: this is a grave. Forty-three souls lost their lives on this wreck.",
   V("plain", [DANNY(640, 640, 1.15, face="sad")], color="#26303a", bubble={"text": "A GRAVE", "x": 900, "y": 180, "tail": "left", "at": "@grave"}, focus=640))
sc("The team won't claim her or take anything from her. In his words, the wreck belongs to everyone, and no one.",
   V("underwater", [CORN(640, 560, .7, smoke=False, tilt=5, hullc="#3a4a4a", funnelc="#3a4040", band="#5a5a4a", name=""), R(SEAFLOOR)], fx=["dark"], focus=640))

# ---------------- THE ANSWER ----------------
ch("WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? On the Cornwallis, out of forty-eight men, five did.",
   V("sea", [I("raft", x=640, y=600, s=1.2, n=5, carley=True), I("count", to=48, at=.4, dur=1, fs=90, y=160), I("text", text="5 SURVIVED", fs=48, y=260, c="#e8c14a", at="@five")], time="grey", horizon=420, badge=["DEC 3, 1944", "THE ANSWER"], focus=640))
sc("The ones who lived were the ones who got off in those first few minutes, and reached a raft before the cold took their strength.",
   V("sea", [I("raft", x=640, y=600, s=1.2, n=3, carley=True)], time="grey", horizon=420, focus=640))
sc("If you slept dressed and ran straight for the deck, you had a chance. If you were down by the engines, you had almost none.",
   V("deck", [YOU(640, 650, 1.15, face="calm", look={"coat": "#3a3a42"}), R(LIFEJACKET, 920, 420, .6)], time="grey", focus=640))
sc("And remember those footprints in the snow? A seventeen-year-old followed them all the way to the truth. But the warning moved slower than the U-boat.",
   V("maine", [HARV(640, 640, 1.1, face="sad")], time="night", fx=["snow"], road=True, prints=[-20, 660, 560, 640], badge=["NOV 29, 1944", "HANCOCK POINT"], focus=640))
sc("Which choice would you have made? Stop for the strangers in the snow, or drive on? Tell me in the comments. And subscribe, for a new true story every day.",
   V("maine", [MARY(640, 680, 1.1, face="look")], time="night", fx=["snow"], road=True, bubble={"text": "STOP?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "DRIVE ON?", "x": 760, "y": 300, "at": 2.6, "tail": "left"}, badge=["NOV 29, 1944", "YOUR CHOICE"], focus=640))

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
 # 0 cut: POV choice (10 minutes)
 {"label": "10 MINUTES", "footer": FS, "rate": "+10%", "title": "You Have 10 Minutes Before Your Ship Sinks Off Maine #Shorts",
  "description": "December 3, 1944: a German U-boat's torpedo hits the Canadian freighter Cornwallis off Maine. She'll sink in less than ten minutes. Go back for your life jacket, or run for the rafts? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #WW2 #Shorts" + SUB,
  "blocks": [B("in less than ten minutes.", "Every second counts."),
             B("1944, off the coast of Maine. You're asleep on a cargo ship, almost home for Christmas.", "You lie down in your coat."),
             B("A German submarine fires a torpedo that steers itself toward the sound of your propeller.", "He fires an acoustic torpedo", fx=820),
             B("It hits the front of the ship. You're thrown out of your bunk, and the floor is tilting.", "You're thrown out of your bunk"),
             B("Go back for your life jacket, or run straight up to the rafts?", "Here's your fourth choice. Go back"),
             B("Five of forty-eight men made it. Because the Cornwallis went down", "Behind you, the Cornwallis lifts")]},
 # 1 cut: POV choice (the strangers in the snow)
 {"label": "STOP?", "footer": FS, "rate": "+10%", "title": "2 Men in Suits, a Snowstorm, Midnight in Maine. They Were Spies #Shorts",
  "description": "November 29, 1944, Hancock Point, Maine: Mary Forni drove past two men with no hats, carrying suitcases through a snowstorm at midnight. They had just landed from a German U-boat. Would you have stopped? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #WW2 #Shorts" + SUB,
  "blocks": [B("offer them a ride.", "Mary drives on."),
             B("Maine, 1944. Midnight, in a snowstorm. You're driving home from a card game.", "A car's headlights come around the bend."),
             B("In your headlights: two men, no hats, thin coats, big suitcases. Walking up from the sea.", "In her headlights"),
             B("Do you stop and offer them a ride, or keep driving?", "Here's your second choice. You're driving"),
             B("They had just rowed ashore from a German submarine. They were spies, with sixty thousand dollars.", "It's about eleven at night."),
             B("The driver, Mary Forni, kept going. She said later: it's a wonder I didn't stop and", "Mary drives on.")]},
 # 2 cut: object/number (torpedoed twice)
 {"label": "SUNK TWICE", "footer": FS, "rate": "+10%", "title": "The Ship That Was Sunk by Torpedoes Twice #Shorts",
  "description": "The Cornwallis was torpedoed and sunk in Barbados in 1942, raised and repaired, then torpedoed and sunk again off Maine in 1944. Her wreck was found in 2026. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #WW2 #Shorts" + SUB,
  "blocks": [B("sunk by torpedoes twice.", v=V("sea", [CORN(640, 470, .6, name="", tilt=10), I("text", text="2X", fs=110, y=170, c="#e8c14a", at=.1)], time="grey", horizon=420, focus=640)),
             B("1942, Barbados. A German submarine fires torpedoes into the harbor. A steel net catches most of them.", "Most of the torpedoes hit a steel net"),
             B("One slips through a hole in the net, and the freighter Cornwallis sinks in shallow water.", "Most of the torpedoes hit a steel net", offset=3.5),
             B("They raise her, patch her up, and send her back to sea.", "They raised her, patched her up"),
             B("Two years later, off Maine, another U-boat finds her. This time she goes down in less than ten minutes.", "Behind you, the Cornwallis lifts"),
             B("Divers found her in 2026, four hundred feet down. One of the very few ships ever", "They compare what they see")]},
 # 3 standalone (cartoon) inserted by the standalones file
 # 4 cut: parallel person (Boy Scout / raft)
 {"label": "FOOTPRINTS", "footer": FS, "rate": "+10%", "title": "Found by a Boy Scout: The Raft 2 Nazi Spies Left in Maine #Shorts",
  "description": "November 29, 1944: 17-year-old Boy Scout Harvard Hodgkins passed two strangers in the snow at Hancock Point, Maine, then followed their footprints to the shore. Full story: {LONG_URL}" + TAIL + "\n\n#History #WW2 #Maine #Shorts" + SUB,
  "blocks": [B("followed the footprints.", v=V("maine", [HARV(640, 650, 1.15, pose="walk", face="look")], time="night", fx=["snow"], shoreY=640, prints=[600, 700, 1100, 520], focus=640)),
             B("Maine, 1944. A seventeen-year-old Boy Scout walks home from a dance, through a snowstorm.", "A few minutes later, a seventeen-year-old", fx=430),
             B("He passes two men with no hats and big suitcases. Nobody walks here at night.", "Something bothers him."),
             B("He follows their tracks in the snow, all the way down to the beach. And there's a rubber boat.", "There, bobbing in the black water", fx=720),
             B("The two men were German spies, just landed from a U-boat. Both were caught within five weeks.", "It's about eleven at night."),
             B("And the first person to find their trail was a kid who", "So he turns around")]},
 # 5 cut: famous anchor + treasure (Times Square)
 {"label": "99 DIAMONDS", "footer": FS, "rate": "+10%", "title": "$60,000 and 99 Diamonds: The Spy Caught in Times Square #Shorts",
  "description": "1944: a German U-boat landed two spies in Maine with $60,000 in cash and 99 diamonds. One of them was arrested at a newsstand in Times Square. Full story: {LONG_URL}" + TAIL + "\n\n#History #WW2 #NewYork #Shorts" + SUB,
  "blocks": [B("at a Times Square newsstand.", "He stays. On December thirtieth"),
             B("1944. A German submarine drops two spies on a beach in Maine, in a snowstorm.", "Two German sailors row the spies", fx=540),
             B("In their suitcases: sixty thousand dollars in cash, and ninety-nine diamonds.", v=V("plain", [R(GEMS(16, 100), 640, 330, 1.2), I("text", text="99 DIAMONDS", fs=40, y=170, c="#bfe8ff", at="@ninety-nine"), I("count", to=60000, pre="$", at=.3, dur=1.4, fs=60, y=630)], color="#26303a", focus=640)),
             B("They take a taxi, then a train, and spend December living well in New York.", "Meanwhile, in New York"),
             B("Then one of them runs off with most of the money, and turns himself in to the FBI.", "A few days later he confesses"),
             B("His partner, the German radio engineer, was arrested days later,", "He stays. On December thirtieth")]},
]
EP = {
 "slug": "cornwallis-u1230-1944",
 "title": "24 Hours With a Nazi U-Boat in Maine, 1944",
 "title_yt": "24 Hours With a Nazi U-Boat in Maine, 1944: Would You Have Survived?",
 "description": "November 29 to December 3, 1944. You're a 19-year-old deckhand on the Canadian freighter Cornwallis, sailing alone from Barbados with sugar and molasses, heading home for Christmas. In the Gulf of Maine, the German submarine U-1230 has just landed two spies at Hancock Point in a snowstorm, and a 17-year-old Boy Scout is following their footprints. On December 3 its torpedo finds your ship. The wreck was finally found 400 feet down in July 2026. Hour by hour, would you have survived?\n\n{CHAPTERS}\n\nSources: Smithsonian Magazine and Boston.com (wreck of the SS Cornwallis found, 2026); NHPR; The Daily Galaxy; uboat.net (Cornwallis, U-1230); For Posterity's Sake (SS Cornwallis); Wikipedia (Operation Elster; U-1230); Bangor Daily News (How a Down East Boy Scout and his neighbor helped foil two Nazi spies); New England Historical Society (William Colepaugh). Where accounts disagree on exact times, the narration says \"about\".\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #WW2 #Maine",
 "tags": ["ss cornwallis", "u-1230", "nazi spies maine", "hancock point", "operation elster", "gulf of maine", "ww2 shipwreck", "u-boat", "shipwreck found", "erich gimpel", "william colepaugh", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "U-BOAT\nIN MAINE",
 "thumb_scene": None,
 "thumb_t": 2.5, "thumb_dx": 280,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS WITH A NAZI U-BOAT", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("The submarine creeps into the bay")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-09-cornwallis-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "SEA_BAND": SEA_BAND}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

import json, os, sys
# 24 Hours on a Spanish Treasure Galleon, 1622 (Nuestra Señora de Atocha). Research: agent/research/atocha-1622.md
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"

# "you": a 17-year-old ship's boy (grumete)
YOU = lambda x, y=640, s=1, **kw: P("you", x, y, s, look=lk({"coat": "#7a3b2a", "capc": "#d8cbb0", "scarf": "#2f5d8c"}, **kw.pop("look", {})), **kw)
MATE = lambda x, y=640, s=1, **kw: P("sailor2", x, y, s, **kw)
MATE2 = lambda x, y=640, s=1, **kw: P("sailor", x, y, s, look={"capc": "#b8322a"}, **kw)
CAPT = lambda x, y=640, s=1, **kw: P("captain28", x, y, s, **kw)
MARQ = lambda x, y=640, s=1, **kw: P("admiral28", x, y, s, look={"coat": "#5a1f2a"}, **kw)
KING = lambda x, y=640, s=1, **kw: P("king28", x, y, s, look={"coat": "#1e1e22", "sash": "#b8322a"}, **kw)
MERCH = lambda x, y=640, s=1, **kw: P("noble28", x, y, s, **kw)
WIFE = lambda x, y=640, s=1, **kw: P("wife28", x, y, s, **kw)
CHILD = lambda x, y=640, s=1, **kw: P("child28", x, y, s, **kw)
PRIEST = lambda x, y=640, s=1, **kw: P("priest28", x, y, s, **kw)
SERV = lambda x, y=640, s=1, **kw: P("kaw", x, y, s, look={"fur": 0, "coat": "#c8b898"}, **kw)
MELIAN = lambda x, y=640, s=1, **kw: P("captain28", x, y, s, look={"coat": "#6a2a22", "hair": "#2a2018"}, **kw)
BANON = lambda x, y=640, s=1, **kw: P("kaw", x, y, s, look={"fur": 0, "coat": "#e6dcc4", "hair": "#1f1a14"}, **kw)
MEL = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#e8e0c8", "hair": "#c8c8c8", "beard": 0}, **kw)
DIRK = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#2f5d8c", "hair": "#8a6a3a"}, **kw)
KANE = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#d8662a", "hair": "#6b4a2a", "beard": 1}, **kw)
LYON = lambda x, y=640, s=1, **kw: P("prof", x, y, s, **kw)
DIVER = lambda x, y=640, s=1, **kw: P("diver", x, y, s, **kw)

def GALLEON(x=640, y=470, s=.9, **kw):
    d = {"k": "ship", "vasa": True, "flags": False, "ports": False, "x": x, "y": y, "s": s, "waterY": y + 48 * s}; d.update(kw); return d
SEA_BAND = lambda y=640, h=110, c="#2f6f8f": f'<rect x="-20" y="{y}" width="1320" height="{h}" fill="{c}"/><path d="M-20 {y} Q160 {y - 10} 320 {y} T640 {y} T960 {y} T1300 {y}" stroke="#d6eef8" stroke-width="5" fill="none"/>'
def BARS(n=9, cols=3):
    o = ''
    for i in range(n):
        r, c = i // cols, i % cols
        o += f'<path d="M{-cols * 37 + c * 74 + r * 36} {-r * 34} l14 -22 l52 0 l14 22 Z" fill="#c8ccd2" stroke="#1a1a1a" stroke-width="3.5"/><path d="M{-cols * 37 + c * 74 + r * 36 + 18} {-r * 34 - 16} l40 0" stroke="#f4f6f8" stroke-width="4"/>'
    return o
BIGPILE = ''.join(at(BARS(9), x, y, s) for x, y, s in ((-260, 40, 1), (0, 0, 1.2), (250, 50, 1), (-120, 70, .9), (130, 80, .9)))
CHEST = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-80" y="-80" width="160" height="90" fill="#7a4e2d"/><path d="M-80 -80 Q0 -130 80 -80Z" fill="#8a5a34"/>'
         '<path d="M-50 -110 L-50 10 M50 -110 L50 10" stroke="#3a3a3a" stroke-width="9"/><rect x="-12" y="-74" width="24" height="26" fill="#d9b44a"/></g>')
EMER = ''.join(f'<g transform="translate({x},{y}) scale({s})"><path d="M-30 0 L-18 -26 L18 -26 L30 0 L18 26 L-18 26Z" fill="#2fa86a" stroke="#1a1a1a" stroke-width="4"/><path d="M-18 -26 L-8 0 L-18 26 M18 -26 L8 0 L18 26 M-30 0 L30 0" stroke="#9ff0c4" stroke-width="3" fill="none"/></g>'
               for x, y, s in ((-90, 0, 1.2), (0, -30, 1.5), (90, 10, 1.1), (40, 50, .8), (-40, 50, .9)))
MAST = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-16 40 L-16 -200 L-6 -230 L4 -205 L12 -240 L16 -200 L16 40Z" fill="#5a3a22"/>'
        '<path d="M-120 -150 L110 -130" stroke="#4a3020" stroke-width="14"/><path d="M-120 -150 L-150 -128 M110 -130 L150 -150" stroke="#4a3020" stroke-width="10"/>'
        '<path d="M-110 -146 Q-60 -60 -20 -40 M100 -132 Q60 -60 20 -40" stroke="#c8b89a" stroke-width="4" fill="none"/></g>')
def MASTMEN(x=640, n=5, storm=False, sc=.85):
    pos = [(-120, 690), (110, 695), (-30, 640), (-210, 705), (200, 710)][:n]
    its = [R(MAST, x, 520, 1.3)]
    for i, (dx, y) in enumerate(pos):
        f = YOU if i == 2 else (SERV if i in (3, 4) else (MATE if i == 0 else MATE2))
        its.append(f(x + dx, y, sc, face="worry" if storm else "sad", pose="cling", flip=dx > 0))
    its.append(R(SEA_BAND(565, 170), 0, 0, 1))
    return its
def MAPFL(route=0, storm=False, x_mark=False, stream=False, search=False):
    o = ('<g stroke="#1a1a1a" stroke-width="5" fill="#d9c99a">'
         '<path d="M720 -20 L1060 -20 Q1080 120 1000 220 Q950 300 900 330 Q860 320 850 250 Q820 150 720 -20Z"/>'
         '<path d="M-20 600 Q200 560 420 580 Q700 560 900 600 Q1100 620 1300 580 L1300 740 L-20 740Z"/></g>'
         + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="9" fill="#d9c99a" stroke="#1a1a1a" stroke-width="3"/>' for x, y, rx in
                   ((870, 360, 22), (830, 382, 20), (780, 400, 24), (725, 414, 22), (670, 424, 20), (615, 430, 18), (560, 434, 22), (500, 440, 16)))
         + '<g fill="#d9c99a" stroke="#1a1a1a" stroke-width="3"><circle cx="420" cy="446" r="12"/><circle cx="398" cy="440" r="9"/><circle cx="440" cy="440" r="8"/></g>'
         '<g font-weight="bold" fill="#f3efe6" font-size="28" stroke="#1a1a1a" stroke-width="6" paint-order="stroke"><text x="800" y="230">FLORIDA</text>'
         '<text x="520" y="690">CUBA</text><text x="530" y="400" font-size="22">FLORIDA KEYS</text><text x="460" y="630" font-size="22">HAVANA</text></g>'
         '<circle cx="520" cy="598" r="10" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/>')
    if stream: o += '<path d="M200 520 Q600 500 900 470 Q1100 420 1180 200 L1200 -20" stroke="#8fd0ff" stroke-width="22" fill="none" opacity=".55"/><path d="M1160 90 L1186 40 L1206 96" stroke="#8fd0ff" stroke-width="8" fill="none"/>'
    if route >= 1: o += '<path d="M520 590 Q560 530 640 500 Q800 470 980 430" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
    if storm: o += '<path d="M560 520 Q500 480 450 460" stroke="#ff8a6a" stroke-width="9" fill="none"/><path d="M462 448 L446 462 L470 470" stroke="#ff8a6a" stroke-width="7" fill="none"/>' + ''.join(f'<path d="M{x} {y} q30 -30 60 0 q-30 30 -60 0" stroke="#f3efe6" stroke-width="5" fill="none" opacity=".7"/>' for x, y in ((640, 470), (720, 500), (580, 520)))
    if x_mark: o += '<text x="402" y="486" font-size="50" font-weight="bold" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4" paint-order="stroke">X</text>'
    if search: o += '<circle cx="770" cy="402" r="60" fill="none" stroke="#e8c14a" stroke-width="6" stroke-dasharray="14 10"/><text x="740" y="330" font-size="60" font-weight="bold" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4" paint-order="stroke">?</text>'
    return '<rect width="1280" height="720" fill="#2f5a7a"/><g transform="translate(0,-130)">' + o + '</g>'
DAUNTLESS = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-240 -10 L240 -10 L210 60 L-220 60Z" fill="#f3efe6"/><path d="M-236 14 L232 14" stroke="#2f5d8c" stroke-width="10"/>'
             '<rect x="-60" y="-90" width="160" height="80" fill="#f3efe6"/><rect x="-40" y="-76" width="40" height="28" fill="#9cc0d8"/><rect x="20" y="-76" width="40" height="28" fill="#9cc0d8"/>'
             '<path d="M-200 -10 L-170 -140 L-140 -10" fill="none" stroke-width="7"/><path d="M-170 -140 L-170 -60" stroke-width="3"/>'
             '<path d="M120 -90 L120 -170" stroke-width="6"/><text x="0" y="45" text-anchor="middle" font-size="26" font-weight="bold" fill="#1a1a1a" stroke="none">DAUNTLESS</text></g>')
SEAFLOOR = '<path d="M-20 620 Q300 590 640 615 Q960 640 1300 600 L1300 740 L-20 740Z" fill="#c9b890" stroke="#1a1a1a" stroke-width="5"/>'
SILVERREEF = (SEAFLOOR + at(BIGPILE, 640, 560, 1.2)
              + ''.join(f'<path d="M{x} 640 q-10 -40 6 -80" stroke="#4a7a3a" stroke-width="6" fill="none"/>' for x in (180, 300, 980, 1100)))
CANNONS = ''.join(f'<g transform="translate({x},{y}) rotate({r})"><rect x="-90" y="-20" width="180" height="40" rx="18" fill="#7a6a3a" stroke="#1a1a1a" stroke-width="5"/><circle cx="-90" cy="0" r="16" fill="#7a6a3a" stroke="#1a1a1a" stroke-width="5"/></g>'
                  for x, y, r in ((-200, 0, -8), (0, 20, 5), (200, -4, 12), (-90, 60, -2), (110, 64, 3)))
COURT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-300 -150 L0 -260 L300 -150Z" fill="#ece5d4"/><rect x="-300" y="-150" width="600" height="30" fill="#ece5d4"/>'
         + ''.join(f'<rect x="{x - 22}" y="-120" width="44" height="240" fill="#f3efe6"/>' for x in (-240, -140, -40, 60, 160, 260)) + '<rect x="-320" y="120" width="640" height="40" fill="#d8d0bc"/></g>')
BAR1 = '<path d="M-70 0 l16 -26 l108 0 l16 26 Z" fill="#c8ccd2" stroke="#1a1a1a" stroke-width="4"/><path d="M-44 -18 l80 0" stroke="#f4f6f8" stroke-width="5"/>'
MULE_LOAD = at(CHEST, 0, 0, .55)
BADGE = lambda a, b=None: [a, b]

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Two days from now, a Spanish treasure galleon will lie at the bottom of the sea, off the Florida Keys, with twenty-four tons of silver inside.",
   V("sea", [GALLEON(640, 470, 1, sails="set", nsails=3)], time="dusk", storm=1, horizon=440, badge=["SEPT 4, 1622", "HAVANA"], focus=640))
sc("Two hundred and sixty-five people are on board. Only five of them will live.",
   V("plain", [I("count", to=265, post=" ON BOARD", at=.3, dur=1.6, fs=96, y=300), I("text", text="5 WILL LIVE", fs=80, y=450, c="#e8c14a", at="@five")], color="#1e2a3a", focus=640))
sc("Remember one thing. A single broken mast, sticking out of the waves. It's the only part of the ship that will stay above water.",
   V("sea", [R(MAST, 640, 520, 1.4), R(SEA_BAND(565, 170), 0, 0, 1)], time="grey", horizon=430, focus=640))
sc("You're seventeen, a ship's boy on board. Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("deck", [YOU(640, 650, 1.15, face="happy")], time="day", focus=640))

# ---------------- PORTOBELO ----------------
ch("AUGUST 1622  ·  THE TREASURE", "August 1622: The treasure")
sc("Summer 1622. Portobelo, on the Caribbean coast of Panama. The air is hot and wet, and the harbor smells of tar.",
   V("tropic", [GALLEON(640, 470, .75)], time="day", badge=["SUMMER 1622", "PORTOBELO"], focus=640))
sc("Your ship is the Nuestra Señora de Atocha. Our Lady of Atocha. A new galleon, built in Havana for the King of Spain.",
   V("tropic", [GALLEON(640, 470, .9), I("text", text="ATOCHA", fs=90, y=140, at=.8)], time="day", focus=640))
sc("She's about thirty-four meters long, with three masts and twenty bronze cannons.",
   V("plain", [R(CANNONS, 640, 470, 1), I("count", to=20, post=" CANNONS", at=.4, dur=1.4, fs=96, y=240)], color="#2f4a6a", focus=640))
sc("Every year, a fleet carries the riches of the Americas home to Spain. This year, there are twenty-eight ships.",
   V("sea", [GALLEON(300, 470, .4), GALLEON(640, 460, .45), GALLEON(980, 470, .4), I("text", text="28 SHIPS", fs=80, y=150, at=.9)], time="day", horizon=440, focus=640))
sc("Silver arrives from the great mines of Peru and Bolivia, carried across Panama. You help bring it on board.",
   V("tropic", [YOU(460, 650, 1, face="calm", pose="walk"), R(CHEST, 600, 600, .7), MATE(780, 650, 1, face="calm", pose="walk")], time="day", focus=620))
sc("Bar after bar. More than a thousand silver ingots, each one weighing about seventy pounds.",
   V("plain", [R(BIGPILE, 640, 480, 1), I("count", to=1038, post=" BARS", at=.4, dur=1.8, fs=96, y=230)], color="#3a3a42", focus=640))
sc("Then chests of silver coins, gold bars, copper, tobacco, and indigo dye.",
   V("below", [R(CHEST, 380, 620, 1), I("gold", x=700, y=600, s=1.1, n=6), R(CHEST, 1000, 620, .9)], focus=640))
sc("And some things that aren't on any list. Gold and emeralds, smuggled on board to avoid the King's tax.",
   V("below", [MERCH(460, 640, 1.1, face="look"), R(EMER, 820, 480, 1.2)], bubble={"text": "SHH!", "x": 460, "y": 200}, focus=640))
sc("In all, about twenty-four tons of silver. Today, it would be worth hundreds of millions of dollars.",
   V("plain", [I("text", text="24 TONS", fs=130, y=300, at=.3), I("text", text="OF SILVER", fs=70, y=430, c="#e8c14a", at="@silver")], color="#2a2a30", focus=640))
sc("The Atocha has a special job. She's the almiranta, the rear guard. She sails at the back of the fleet, to protect it from pirates and enemy ships.",
   V("sea", [GALLEON(380, 480, .65), GALLEON(820, 470, .35), GALLEON(1080, 465, .3)], time="day", horizon=440, focus=520))
sc("Your first choice. Stay ashore in Panama, or sail with the treasure? A ship's boy earns his bread at sea. You sign on.",
   V("tropic", [YOU(640, 650, 1.1, face="worry")], time="day", bubble={"text": "STAY?", "x": 540, "y": 150}, bubble2={"text": "SAIL?", "x": 760, "y": 290, "at": "@sail", "tail": "right"}, focus=640))

# ---------------- HAVANA ----------------
ch("SEPT 4, 1622  ·  HAVANA", "September 4: Leaving Havana")
sc("The fleet sails on to Havana, in Cuba, to meet more ships and load more treasure. And there, it waits.",
   V("tropic", [GALLEON(420, 470, .6), GALLEON(860, 470, .55)], time="day", badge=["AUGUST 1622", "HAVANA"], focus=640))
sc("The treasure was late reaching the coast. Now the whole fleet is six weeks behind schedule.",
   V("plain", [I("count", to=6, post=" WEEKS LATE", at=.4, dur=1.2, fs=96, y=330)], color="#2a2a30", focus=640))
sc("Every sailor knows the danger. Late summer is hurricane season in these waters.",
   V("deck", [YOU(480, 650, 1, face="worry"), MATE(800, 650, 1, face="stern")], time="day", bubble={"text": "HURRICANES!", "x": 800, "y": 200}, focus=640))
sc("The safe choice is to stay in Havana for the winter, and sail for Spain in the spring.",
   V("tropic", [YOU(640, 650, 1.1, face="calm")], time="dusk", bubble={"text": "WAIT?", "x": 640, "y": 200}, focus=640))
sc("But in Madrid, the King needs his silver. Spain is at war, and soldiers must be paid.",
   V("room", [KING(640, 650, 1.15, face="stern", pose="point")], wall="#8a6a4a", time="day", bubble={"text": "MY SILVER!", "x": 640, "y": 190}, badge=["1622", "MADRID"], focus=640))
sc("The fleet's commander, the Marquis of Cadereita, makes the call. On September fourth, 1622, the fleet leaves Havana.",
   V("deck", [MARQ(640, 650, 1.15, face="stern", pose="point")], time="day", bubble={"text": "WE SAIL!", "x": 640, "y": 190}, badge=["SEPT 4, 1622", "HAVANA"], focus=640))
sc("The weather is perfect. Clear skies, a gentle breeze. Twenty-eight ships, sails full, heading north.",
   V("sea", [GALLEON(380, 470, .5, sails="set", nsails=3), GALLEON(760, 465, .4, sails="set", nsails=3), GALLEON(1050, 470, .35, sails="set", nsails=3)], time="day", horizon=440, focus=640))
sc("The plan is to catch the Gulf Stream, a fast ocean current that sweeps past Florida, out into the Atlantic, toward Spain.",
   V("plain", [R(MAPFL(route=1, stream=True), 0, 0, 1)], color="#2f5a7a", focus=700))
sc("On board the Atocha, two hundred and sixty-five people. Sailors, soldiers, priests, merchants, rich families, and enslaved servants.",
   V("deck", [PRIEST(260, 650, .9), MERCH(450, 650, .95), WIFE(640, 650, .95), CHILD(780, 650, .75), SERV(950, 650, .9)], time="day", focus=640))
sc("That night, you sleep below deck, near the cannons, with the treasure locked away beneath your feet.",
   V("below", [YOU(560, 560, 1, face="sleep", pose="sleep"), I("cannon", x=900, y=560, s=.9), I("lantern", x=740, y=300)], time="night", focus=640))
sc("Your choice. Stay below in the stuffy dark, or sleep up on deck in the fresh air? Up top, you'd notice the weather turning first.",
   V("deck", [YOU(640, 650, 1.05, face="look")], time="night", bubble={"text": "BELOW?", "x": 540, "y": 150}, bubble2={"text": "ON DECK?", "x": 760, "y": 290, "at": "@deck", "tail": "right"}, focus=640))

# ---------------- STORM ----------------
ch("SEPT 5  ·  THE HURRICANE", "September 5: The hurricane")
sc("September fifth. By morning, the wind is rising, and it doesn't stop.",
   V("deck", [YOU(640, 650, 1.05, face="worry")], time="grey", storm=1, fx=["wind"], badge=["SEPT 5, 1622", "AT SEA"], focus=640))
sc("The sky goes grey, then dark. The swells grow taller than the ship's rails.",
   V("sea", [GALLEON(640, 470, .8)], time="grey", storm=2, fx=["wind", "rain"], horizon=430, focus=640))
sc("By the afternoon, it's a full hurricane.",
   V("sea", [GALLEON(640, 470, .7, broken=1), I("text", text="HURRICANE", fs=110, y=170, at=.5)], time="night", storm=3, fx=["wind", "rain", "lightning"], horizon=430, focus=640))
sc("The sailors haul in the sails, before the wind can tear them away. You climb with them, soaking wet, fingers numb.",
   V("deck", [YOU(480, 650, 1, face="shock", pose="cling"), MATE(800, 650, 1, face="stern", pose="cling")], time="night", storm=3, fx=["rain", "wind"], focus=640))
sc("The ships of the fleet lose sight of each other in the rain. Every captain is alone now.",
   V("sea", [GALLEON(640, 470, .55, broken=1)], time="night", storm=3, fx=["rain", "lightning"], horizon=430, focus=640))
sc("Down below, the passengers pray. Water pours in through every seam.",
   V("below", [PRIEST(420, 640, 1, face="worry", pose="pray"), WIFE(660, 640, 1, face="worry", pose="pray"), CHILD(830, 640, .75, face="worry")], storm=2, fx=["shake"], focus=640))
sc("You work the pumps for hours. For every bucket you clear, the sea seems to send in two more.",
   V("below", [YOU(520, 640, 1, face="worry", pose="bucket"), MATE2(800, 640, 1, face="worry", pose="bucket")], storm=2, focus=640))
sc("In the darkness, the storm drives the whole fleet north, toward the Florida Keys.",
   V("plain", [R(MAPFL(route=1, storm=True), 0, 0, 1)], color="#2f5a7a", focus=600))
sc("The Keys are a long chain of small islands, surrounded by coral reefs. In this weather, you can't see them at all.",
   V("sea", [I("rocks", x=640, y=560, s=1, n=6)], time="night", storm=3, fx=["rain"], horizon=430, focus=640))
sc("Your choice. Stay below, out of the wind, or go up on deck, where you can see what's coming?",
   V("below", [YOU(640, 640, 1.05, face="worry")], storm=2, bubble={"text": "STAY BELOW?", "x": 540, "y": 150}, bubble2={"text": "GO UP?", "x": 760, "y": 290, "at": "@go", "tail": "right"}, focus=640))
sc("You go up. If something happens, you want to be outside.",
   V("deck", [YOU(640, 650, 1.1, face="stern", pose="cling")], time="night", storm=3, fx=["rain", "wind"], focus=640))

# ---------------- THE REEF ----------------
ch("SEPT 6, DAWN  ·  THE REEF", "September 6: The reef")
sc("September sixth, just before dawn. A lookout screams. White water, dead ahead. Breakers, on a reef.",
   V("sea", [I("rocks", x=640, y=560, s=1.1, n=6)], time="dawn", storm=3, fx=["rain"], horizon=430, bubble={"text": "REEF!", "x": 640, "y": 200}, badge=["SEPT 6, 1622", "DAWN"], focus=640))
sc("There's nothing the helmsman can do. A huge wave lifts the Atocha, and drops her onto the coral.",
   V("sea", [GALLEON(560, 470, .85, broken=1, tilt=-14, tiltAt=1.2, tiltDur=.6), I("rocks", x=800, y=600, s=1, n=4)], time="dawn", storm=3, fx=["rain"], shakeAt=1.6, horizon=430, focus=620))
sc("The hull cracks open. You feel it through your bare feet. A deep, terrible groan.",
   V("deck", [YOU(640, 650, 1.1, face="shock")], time="dawn", storm=3, fx=["rain", "shake"], bubble={"text": "CRACK!", "x": 640, "y": 190}, focus=640))
sc("Water rushes in below. The ship is so heavy with silver that she goes down fast.",
   V("sea", [GALLEON(640, 470, .85, broken=2, tilt=-10, sink=.6, sinkAt=.8, sinkDur=4)], time="dawn", storm=2, fx=["rain"], horizon=430, focus=640))
sc("In minutes, the Atocha settles on the bottom, in about fifty-five feet of water.",
   V("underwater", [GALLEON(640, 520, .8, broken=2, tilt=-6, waterY=None), I("count", to=55, post=" FEET", at=.5, dur=1.2, fs=90, y=160)], focus=640))
sc("But the sea here isn't deep enough to swallow all of her. One stump of a mast still sticks up above the waves.",
   V("sea", [R(MAST, 640, 520, 1.4), R(SEA_BAND(565, 170), 0, 0, 1)], time="dawn", storm=2, fx=["rain"], horizon=430, focus=640))
sc("It's the mizzenmast, the mast at the back of the ship. The thing I asked you to remember.",
   V("sea", [R(MAST, 640, 520, 1.5), R(SEA_BAND(565, 170), 0, 0, 1), I("text", text="THE MIZZENMAST", fs=56, y=150, at=.6)], time="dawn", storm=1, horizon=430, focus=640))
sc("Your choice. Swim for it, toward land you can't see, through breaking waves. Or grab the mast, and hold on.",
   V("sea", [R(MAST, 900, 520, 1.2), YOU(500, 690, .95, face="shock", pose="armsup"), R(SEA_BAND(565, 170), 0, 0, 1)], time="dawn", storm=2, horizon=430, bubble={"text": "SWIM?", "x": 540, "y": 150}, bubble2={"text": "HOLD ON?", "x": 760, "y": 290, "at": "@grab", "tail": "right"}, focus=640))
sc("Most of the people on board never get to choose. They're trapped below, as the ship goes down.",
   V("plain", [I("text", text="TRAPPED BELOW", fs=90, y=340, at=.4)], color="#1e2a3a", focus=640))
sc("Five people reach that mast. Three sailors, and two enslaved men, according to most accounts. Records differ on exactly who they were.",
   V("sea", MASTMEN(640, 5, storm=True), time="dawn", storm=1, horizon=430, focus=640))
sc("Hour after hour, they cling to the wood, as the storm goes on around them.",
   V("sea", MASTMEN(640, 5, storm=True), time="grey", storm=2, fx=["rain", "wind"], horizon=430, focus=640))
sc("The same hurricane sinks the Santa Margarita, the Atocha's sister ship, and others in the fleet. Hundreds of people are lost.",
   V("sea", [GALLEON(400, 470, .5, broken=2, sink=.7, sinkAt=.5, sinkDur=5), GALLEON(900, 470, .45, broken=3, tilt=12, tiltDur=2)], time="grey", storm=3, fx=["rain"], horizon=430, focus=640))

# ---------------- RESCUE ----------------
ch("SEPT 7  ·  THE MAST", "After the storm: the mast")
sc("Then the wind finally drops. The sea goes calm and blue again, as if nothing has happened.",
   V("sea", MASTMEN(640, 5), time="day", horizon=430, focus=640))
sc("A ship of the fleet comes back, searching. Its crew spots the broken mast, and the five people clinging to it.",
   V("sea", [GALLEON(1040, 470, .45)] + MASTMEN(480, 5, sc=.75), time="day", horizon=430, bubble={"text": "THERE!", "x": 1000, "y": 210}, focus=640))
sc("They are the only survivors of the Atocha. Five, out of two hundred and sixty-five.",
   V("plain", [I("count", to=5, at=.3, dur=1, fs=150, y=300), I("text", text="OUT OF 265", fs=70, y=440, c="#e8c14a", at="@out")], color="#1e2a3a", focus=640))
sc("The rescuers try to reach the treasure. But they can't break open the hatches. And fifty-five feet is too deep for divers to work.",
   V("sea", [R(MAST, 640, 520, 1.2), R(SEA_BAND(565, 170), 0, 0, 1), I("longboat", x=860, y=560, s=.9, n=4, sail=False), I("text", text="TOO DEEP", fs=80, y=150, at="@deep")], time="day", horizon=430, focus=700))
sc("They mark the spot, and sail away for help.",
   V("plain", [R(MAPFL(x_mark=True), 0, 0, 1)], color="#2f5a7a", focus=520))
sc("Then, on October fifth, a second hurricane hits the same waters. It rips the wreck apart and scatters it for miles.",
   V("sea", [I("rocks", x=640, y=580, s=.9, n=4)], time="night", storm=3, fx=["rain", "lightning", "wind"], horizon=430, badge=["OCT 5, 1622", None], focus=640))
sc("When the salvagers come back, the mast is gone. The Atocha has vanished.",
   V("sea", [I("text", text="GONE", fs=140, y=300, at=.6)], time="day", horizon=430, focus=640))

# ---------------- THE DIVER ----------------
ch("1626  ·  THE DIVER", "1626: Juan Bañon, the diver")
sc("Spain won't give up on its silver. In 1626, an officer named Francisco Nuñez Melián takes charge of the salvage.",
   V("deck", [MELIAN(640, 650, 1.15, face="stern", pose="point")], time="day", badge=["1626", "FLORIDA KEYS"], focus=640))
sc("His divers are enslaved men. They go down beside a metal diving bell, lowered from a boat, with a pocket of air trapped inside.",
   V("underwater", [I("bell", x=640, y=330, y0=60, dur=3, s=1), BANON(900, 420, .7, face="calm", pose="armsup")], focus=640))
sc("It's exhausting, dangerous work. Many of the divers die. The Spanish account books list their deaths as expenses.",
   V("plain", [I("paper", x=640, y=340, title="EXPENSES", sub="1626", fs=56, at=.4)], color="#2a2a30", focus=640))
sc("Melián makes a promise. The first diver to bring up a silver bar will win his freedom.",
   V("deck", [MELIAN(500, 650, 1.05, face="stern", pose="point"), BANON(820, 650, 1, face="look")], time="day", bubble={"text": "FREEDOM!", "x": 500, "y": 200}, focus=640))
sc("One of the divers is Juan Bañon. He's about forty, an enslaved Black man, sent from New Spain, today's Mexico.",
   V("deck", [BANON(640, 650, 1.15, face="stern")], time="day", bubble={"text": "JUAN BAÑON", "x": 640, "y": 190}, focus=640))
sc("In 1626, Bañon comes up from the bottom holding a silver bar. Not from the Atocha, but from her sister ship, the Santa Margarita.",
   V("sea", [BANON(640, 690, 1, face="happy", pose="armsup"), R(SEA_BAND(570, 170), 0, 0, 1), R(BAR1, 640, 380, 1.4)], time="day", horizon=430, focus=640))
sc("The Crown keeps the promise, slowly. In 1630, four years later, Juan Bañon's freedom is approved.",
   V("plain", [I("paper", x=640, y=340, title="FREE", sub="Juan Bañon · 1630", fs=72, at=.4)], color="#2f4a6a", focus=640))
sc("Melián's men recover silver from the Santa Margarita for years. But the Atocha? Spain searches for sixty years, and never finds her.",
   V("plain", [I("count", to=60, post=" YEARS", at=.3, dur=1.4, fs=100, y=280), I("text", text="NEVER FOUND", fs=70, y=430, c="#e8c14a", at="@never")], color="#1e2a3a", focus=640))
sc("Her silver lies under the sand, forgotten, for more than three centuries.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(BARS(6), 640, 600, 1)], focus=640))

# ---------------- MEL FISHER ----------------
ch("1969  ·  TODAY'S THE DAY", "1969: Today's the day")
sc("1969. Florida. A former chicken farmer from California, now a treasure hunter, sets out to find the Atocha. His name is Mel Fisher.",
   V("tropic", [MEL(640, 650, 1.15, face="happy")], time="day", badge=["1969", "FLORIDA KEYS"], focus=640))
sc("Every morning, he tells his crew the same three words. Today's the day!",
   V("tropic", [MEL(560, 650, 1.1, face="happy", pose="armsup"), DIRK(840, 650, 1, face="happy")], time="dawn", bubble={"text": "TODAY'S THE DAY!", "x": 600, "y": 190}, focus=640))
sc("But for years, the day doesn't come. Most searchers have been looking near the Matecumbe Keys, far to the east.",
   V("plain", [R(MAPFL(search=True), 0, 0, 1)], color="#2f5a7a", focus=700))
sc("Then a historian, Eugene Lyon, goes to Seville, in Spain, to the great archive of Spain's empire.",
   V("desk", [LYON(560, 650, 1.1, face="calm", pose="write"), I("paper", x=900, y=330, title="1626", sub="Archive of the Indies", fs=50, at=.8, s=.8)], badge=["1970", "SEVILLE"], focus=640))
sc("In Melián's old salvage reports, he finds the clue. The wreck lies near a group of islands called the Marquesas Keys.",
   V("plain", [R(MAPFL(x_mark=True), 0, 0, 1), I("text", text="MARQUESAS KEYS", fs=56, y=120, at="@Marquesas", c="#e8c14a")], color="#2f5a7a", focus=520))
sc("Fisher moves his search. In 1973, his divers bring up three silver bars. Their numbers match the Atocha's cargo list.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(BARS(3), 640, 600, 1.1), DIVER(900, 380, .75, face="happy", pose="armsup"), I("text", text="IT MATCHES!", fs=64, y=140, at="@match")], badge=["1973", None], focus=640))
sc("In 1975, his son Dirk finds five bronze cannons, marked as the Atocha's own.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(CANNONS, 640, 600, .9), DIVER(940, 360, .75, face="happy")], badge=["1975", None], focus=640))
sc("A few days later, Dirk's boat capsizes in the night. Dirk, his wife Angel, and diver Rick Gage are lost.",
   V("plain", [I("text", text="DIRK · ANGEL · RICK", fs=64, y=340, at=.4)], color="#1a1a1e", badge=["JULY 20, 1975", None], focus=640))
sc("Your choice, if you're Mel Fisher. Your son is gone. Do you stop? Or do you keep looking?",
   V("tropic", [MEL(640, 650, 1.1, face="sad")], time="dusk", bubble={"text": "STOP?", "x": 540, "y": 150}, bubble2={"text": "KEEP GOING?", "x": 760, "y": 290, "at": "@keep", "tail": "right"}, focus=640))
sc("Fisher keeps going. He fights the state of Florida in court for the right to the treasure. In 1982, the US Supreme Court rules for him.",
   V("plain", [R(COURT, 640, 420, 1), I("text", text="1982", fs=80, y=110, at=.4, c="#e8c14a")], color="#2f4a6a", badge=["1982", "SUPREME COURT"], focus=640))
sc("Year after year, his divers find coins, a gold chain, an anchor. But never the main pile of silver.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), I("coins", x=640, y=560, n=9), DIVER(640, 360, .8, face="worry")], badge=["1975-1985", None], focus=640))

# ---------------- MOTHER LODE ----------------
ch("JULY 20, 1985  ·  THE MOTHER LODE", "July 20, 1985: The mother lode")
sc("July twentieth, 1985. Ten years to the day since Dirk died. About forty miles west of Key West.",
   V("sea", [R(DAUNTLESS, 640, 500, 1.1)], time="day", horizon=440, badge=["JULY 20, 1985", "KEY WEST"], focus=640))
sc("Mel's son Kane is captain of the salvage boat Dauntless. Two of his divers go down, fifty-four feet.",
   V("sea", [KANE(420, 650, 1.05, face="calm"), R(DAUNTLESS, 900, 520, .7)], time="day", horizon=440, focus=600))
sc("On the seabed they see something that looks like a reef. But it isn't coral. It's silver.",
   V("underwater", [R(SILVERREEF, 0, 0, 1), DIVER(400, 340, .7, face="shock"), DIVER(900, 360, .7, face="shock", flip=True)], focus=640))
sc("Kane grabs the radio. Put away the charts. We've found the main pile!",
   V("deck", [KANE(640, 650, 1.15, face="happy", pose="armsup")], time="day", bubble={"text": "THE MAIN PILE!", "x": 640, "y": 190}, focus=640))
sc("Hundreds of silver bars, stacked where they fell, three hundred and sixty-three years before.",
   V("underwater", [R(SILVERREEF, 0, 0, 1), I("count", to=363, post=" YEARS", at=.5, dur=1.6, fs=90, y=170)], focus=640))
sc("In the first two days, divers bring up more than two hundred bars. Seven tons of silver.",
   V("deck", [R(BIGPILE, 640, 530, 1), I("count", to=200, pre="", post="+ BARS", at=.4, dur=1.4, fs=90, y=180)], time="day", focus=640))
sc("Then gold chains, coins, and emeralds from the mines of Colombia. Estimates of the treasure's value reach four hundred million dollars.",
   V("plain", [R(EMER, 640, 520, 1.3), I("text", text="$400 MILLION", fs=110, y=280, at="@four", c="#e8c14a")], color="#1e2a3a", focus=640))
sc("Asked about the cost, Fisher said, notwithstanding the deaths, it was worth it. Not everyone agreed.",
   V("tropic", [MEL(640, 650, 1.1, face="calm")], time="dusk", focus=640))
sc("Much of the treasure is now in a museum in Key West. And the search goes on. The back of the ship, where the richest cargo was likely kept, has never been found.",
   V("museum", [I("gold", x=440, y=500, s=1.3, n=6), R(BARS(6), 860, 520, 1.2)], badge=["TODAY", "KEY WEST"], focus=640))
sc("Divers are still bringing up silver. In 2026, they found another bar.",
   V("underwater", [R(SEAFLOOR, 0, 0, 1), R(BAR1, 640, 600, 1.5), DIVER(880, 380, .75, face="happy"), I("text", text="2026", fs=90, y=150, at=.5, c="#e8c14a")], focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "The answer: would you have survived?")
sc("So. Would you have survived the Atocha?",
   V("deck", [YOU(640, 650, 1.15, face="worry")], time="dusk", badge=["1622", "THE ANSWER"], focus=640))
sc("Probably not. Of two hundred and sixty-five people, only five lived. Fewer than two in every hundred.",
   V("plain", [I("text", text="5 OF 265", fs=130, y=320, at=.3), I("text", text="LIVED", fs=70, y=450, c="#e8c14a", at="@lived")], color="#1e2a3a", focus=640))
sc("If you'd been below deck when she hit the reef, you'd have had almost no chance.",
   V("below", [YOU(640, 640, 1.05, face="shock")], fx=["dark", "shake"], focus=640))
sc("On deck, at least you'd have had a choice. And the five who lived all made the same one. They didn't swim. They held on.",
   V("sea", MASTMEN(640, 5), time="dawn", storm=1, horizon=430, focus=640))
sc("But the best choice of all was made in Havana. Wait for spring. Let the silver be late. A few months of patience, and you'd likely have sailed home.",
   V("tropic", [YOU(640, 650, 1.1, face="happy")], time="day", bubble={"text": "WAIT!", "x": 640, "y": 190}, focus=640))
sc("And that broken mast? It saved five lives. And it was the last anyone saw of the Atocha, for three hundred and sixty-three years.",
   V("sea", [R(MAST, 640, 520, 1.4), R(SEA_BAND(565, 170), 0, 0, 1)], time="dusk", horizon=430, focus=640))
sc("Which would you choose? Sail in September, or wait for spring? Tell me in the comments. And subscribe, for a new true story every day.",
   V("tropic", [YOU(640, 650, 1.1, face="look")], time="dusk", bubble={"text": "SAIL?", "x": 540, "y": 150}, bubble2={"text": "WAIT?", "x": 760, "y": 290, "at": 2.4, "tail": "right"}, badge=["1622", "YOUR CHOICE"], focus=640))

# ---------- assemble ----------
def fix_from(v):
    for it in v["items"]:
        if "from_" in it: it["from"] = it.pop("from_")
        if it.get("waterY", 0) is None: it.pop("waterY")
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
 # 0 cut: POV choice + "you + exact amount of treasure" (copies "10 Tons of Gold")
 {"label": "24 TONS", "footer": FS, "title": "You Have 24 Tons of Silver and a Hurricane Is Coming #Shorts",
  "description": "Havana, September 1622: your Spanish treasure galleon is six weeks late, it's hurricane season, and the King wants his silver. Do you sail, or wait for spring? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("sail, or wait for spring?", "The safe choice is to stay in Havana"),
             B("1622. Havana. You're on a Spanish galleon, the Atocha, loaded with twenty-four tons of silver for the King.", "In all, about twenty-four tons"),
             B("The fleet is six weeks late. And it's hurricane season.", "The treasure was late reaching"),
             B("The commander sails anyway. Two days later, a hurricane throws your ship onto a reef off Florida.", "There's nothing the helmsman can do"),
             B("Of two hundred and sixty-five people, five survive, clinging to one broken mast.", "Five people reach that mast"),
             B("The silver stays lost for three hundred and sixty-three years. So, with a hurricane coming, do you", "Hundreds of silver bars, stacked")]},
 # 1 cut: POV choice (the mast)
 {"label": "THE MAST", "footer": FS, "rate": "+6%", "title": "Your Treasure Ship Hits a Reef at Dawn. Swim, or Hold the Mast? #Shorts",
  "description": "September 6, 1622: the Spanish galleon Atocha hits a reef off the Florida Keys in a hurricane. 265 people on board, one broken mast above the water. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("hold on to the mast?", "Your choice. Swim for it", fx=720),
             B("September sixth, 1622. Before dawn, a hurricane drives your Spanish galleon onto a coral reef off the Florida Keys.", "September sixth, just before dawn"),
             B("She's so heavy with silver that she sinks in minutes. One broken mast still sticks out of the waves.", "But the sea here isn't deep enough"),
             B("Two hundred and sixty-five people were on board. Five reach that mast, and hold on for hours.", "Hour after hour, they cling"),
             B("When the storm ends, a ship of the fleet finds them. The only survivors.", "A ship of the fleet comes back"),
             B("So, when your ship goes down, do you swim, or", "Five people reach that mast")]},
 # 2 cut: object + parallel person
 {"label": "FREEDOM", "footer": FS, "rate": "+4%", "title": "A Silver Bar Bought This Diver His Freedom #Shorts",
  "description": "1626, Florida Keys: Spain promised freedom to the first enslaved diver who brought up a silver bar from its sunken treasure fleet. Juan Bañon did it. Full story: {LONG_URL}" + TAIL + " Source: Mel Fisher Maritime Museum, \"Freedom for Enslaved Diver Juan Bañon\".\n\n#History #Shipwreck #Treasure #Shorts" + SUB,
  "blocks": [B("bought his freedom.", "One of the divers is Juan Bañon"),
             B("1626. Off the Florida Keys, Spain is trying to salvage treasure ships sunk by a hurricane.", "Spain won't give up on its silver"),
             B("The divers are enslaved men, working beside a metal diving bell. Many of them die.", "His divers are enslaved men"),
             B("The officer in charge makes a promise. The first diver to bring up a silver bar wins his freedom.", "Melián makes a promise", fx=640),
             B("Juan Bañon, about forty, dives again and again. Then he comes up holding a silver bar.", "In 1626, Bañon comes up"),
             B("Four years later, the Crown keeps its word. One bar of silver", "The Crown keeps the promise")]},
 # 3 standalone inserted here (cartoon, own visuals)
 # 4 cut: discovery + famous anchor (Key West)
 {"label": "SILVER REEF", "footer": FS, "title": "Found After 363 Years Off Key West: A Reef Made of Silver Bars #Shorts",
  "description": "July 20, 1985: divers looking for the Spanish galleon Atocha, lost in 1622, found a 'reef' 54 feet down, 40 miles west of Key West. It was silver bars. Full story: {LONG_URL}" + TAIL + "\n\n#History #Treasure #KeyWest #Shorts" + SUB,
  "blocks": [B("a reef made of silver.", "On the seabed they see something"),
             B("1622. A Spanish galleon carrying twenty-four tons of silver sinks in a hurricane off the Florida Keys.", "Two days from now"),
             B("Spain searches for sixty years. Nothing.", "Melián's men recover silver"),
             B("July twentieth, 1985. Forty miles west of Key West, two divers go down fifty-four feet.", "Mel's son Kane is captain", fx=520),
             B("Their captain grabs the radio. Put away the charts! Hundreds of silver bars, stacked where they fell.", "Kane grabs the radio"),
             B("Estimates reach four hundred million dollars. After three hundred and sixty-three years, they'd found", "Then gold chains")]},
 # 5 cut: famous phrase + exact number
 {"label": "TODAY'S THE DAY", "footer": FS, "rate": "+6%", "title": "He Said \"Today's the Day\" Every Morning for 16 Years. Then It Was #Shorts",
  "description": "From 1969, treasure hunter Mel Fisher searched the Florida Keys for the Spanish galleon Atocha, lost in 1622, telling his crew \"Today's the day!\" every morning. In 1985 it was. Full story: {LONG_URL}" + TAIL + "\n\n#History #Treasure #MelFisher #Shorts" + SUB,
  "blocks": [B("Today's the day!", "Every morning, he tells his crew"),
             B("1969. A former chicken farmer named Mel Fisher sets out to find a Spanish treasure galleon, lost off Florida in 1622.", "1969. Florida."),
             B("Every morning, he tells his crew the same thing. For years, they find almost nothing.", "Year after year, his divers find"),
             B("In 1975, his son Dirk finds the ship's cannons. Days later, Dirk is lost when his boat capsizes.", "In 1975, his son Dirk"),
             B("Ten years to the day later, his other son radios: a reef of silver bars.", "Kane grabs the radio"),
             B("Sixteen years, every single morning, the same three words.", "Hundreds of silver bars, stacked")]},
]

EP = {
 "slug": "atocha-1622",
 "title": "24 Hours on a Treasure Galleon, 1622",
 "title_yt": "24 Hours on a Spanish Treasure Galleon, 1622: Would You Have Survived?",
 "description": "September 1622: the Spanish galleon Nuestra Señora de Atocha leaves Havana six weeks late, in hurricane season, carrying about 24 tons of silver for the King of Spain. Two days later she is on the bottom off the Florida Keys, and only 5 of the 265 people on board are clinging to her last broken mast. Hour by hour, from the treasure docks of Panama to the reef, the enslaved diver who won his freedom with a silver bar, and Mel Fisher's 16-year search that ended in 1985: what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Mel Fisher's Treasures, \"1622 Galleons\" and \"The Mel Fisher Story\"; Mel Fisher Maritime Museum, \"Freedom for Enslaved Diver Juan Bañon\" and \"Francisco Nuñez Melián, Salvager of the Santa Margarita\"; TIME (1985), \"Sunken Treasure: We Found It! We Found It!\"; MaritimeQuest, \"September 4, 1622: Nuestra Señora de Atocha\"; Wikipedia, \"Nuestra Señora de Atocha\"; 1715 Fleet Society on historian Eugene Lyon.\n\nAccounts differ on who the five survivors were (most say three sailors and two enslaved men) and on the treasure's value. The main character is fictional; the ships and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #Shipwreck",
 "tags": ["atocha", "nuestra senora de atocha", "spanish galleon", "treasure", "shipwreck", "1622", "florida keys", "key west", "mel fisher", "hurricane", "survival story", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "24 TONS\nOF SILVER",
 "thumb_scene": None,
 "thumb_t": 2.2, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON A SPANISH TREASURE GALLEON", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("There's nothing the helmsman can do.")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-13-atocha-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "SEA_BAND": SEA_BAND, "at": at, "lk": lk, "GALLEON": GALLEON}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

import json, os, sys, math
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d

LINEN = {"coat": "#efe9da", "hatc": "#cdb98a", "beard": 0, "scarf": "#2f5d8c", "hair": "#6b4a2a"}
YOU = lambda x, y=640, s=1, **kw: P("you57", x, y, s, look=lk(LINEN, **kw.pop("look", {})), **kw)        # "you": 24-year-old clerk from Batavia, white linen suit
LIND = lambda x, y=640, s=1, **kw: P("johnsen", x, y, s, look={"coat": "#f3f3ee", "hatc": "#1d2f4f", "hair": "#8a7a5a"}, **kw)   # Captain Lindemann, white tropical uniform
CREW = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look=lk({"coat": "#f3f3ee", "capc": "#1d2f4f", "beard": 0}, **kw.pop("look", {})), **kw)
JAV = lambda x, y=640, s=1, **kw: P("kaw", x, y, s, look=lk({"fur": 0, "coat": "#3a5a7a", "hair": "#1f1a14"}, **kw.pop("look", {})), **kw)
JAVW = lambda x, y=640, s=1, **kw: P("kawwoman", x, y, s, look=lk({"fur": 0, "dress": "#8a3a3a"}, **kw.pop("look", {})), **kw)
BEYE = lambda x, y=640, s=1, **kw: P("woman57", x, y, s, look={"dress": "#e9e2d0", "bonnet": "#cdb98a"}, **kw)
BEYEM = lambda x, y=640, s=1, **kw: P("thompson", x, y, s, look={"coat": "#efe9da", "glasses": 0}, **kw)
KID = lambda x, y=640, s=.7, **kw: P("child57", x, y, s, look={"dress": "#e9e2d0", "bonnet": None}, **kw)
WATSON = lambda x, y=640, s=1, **kw: P("herndon", x, y, s, **kw)
WALLIS = lambda x, y=640, s=1, **kw: P("easton", x, y, s, look={"coat": "#1d2f4f", "hat": "peak", "hatc": "#1d2f4f"}, **kw)
VERBEEK = lambda x, y=640, s=1, **kw: P("prof", x, y, s, **kw)

def VOL(x=640, y=440, s=1, **kw): d = {"k": "volcano", "x": x, "y": y, "s": s}; d.update(kw); return d
def LOUDON(x=640, y=480, s=.7, **kw): d = {"k": "ship", "cargo": True, "name": "LOUDON", "hullc": "#2a2a2e", "funnelc": "#1a1a1a", "band": "#e8c14a", "x": x, "y": y, "s": s}; d.update(kw); return d
def BEROUW(x=640, y=480, s=.45, **kw): d = {"k": "ship", "cargo": True, "name": "BEROUW", "hullc": "#5e666c", "funnelc": "#3a3a3a", "x": x, "y": y, "s": s}; d.update(kw); return d
def BAL(x=640, y=470, s=.6, **kw): d = {"k": "ship", "sails": "set", "x": x, "y": y, "s": s}; d.update(kw); return d
def SWELL(at=.5, dur=4, y=440, h=240, **kw): d = {"k": "swell", "at": at, "dur": dur, "y": y, "h": h}; d.update(kw); return d
def SURGE(at=.3, dur=5, y=560, **kw): d = {"k": "surge", "at": at, "dur": dur, "y": y}; d.update(kw); return d

K = "#1a1a1a"
def HUTS(*xs): return [[x, y, s] for x, y, s in xs]
VILLAGE = HUTS((300, 600, 1), (520, 590, .9), (980, 600, 1))
def TOWNF(xmax=2000): return ('<rect y="560" width="1280" height="200" fill="#c8b48a" stroke="#1a1a1a" stroke-width="4"/><g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{c}"/><path d="M{x - 10} {y} L{x + w / 2} {y - 40} L{x + w + 10} {y}Z" fill="#9a4a3a"/>'
        for x, y, w, h, c in ((60, 470, 140, 90, "#e9e2d0"), (240, 480, 120, 80, "#d8c8a0"), (400, 465, 160, 95, "#efe9da"), (860, 475, 130, 85, "#e9e2d0"), (1030, 468, 170, 92, "#d8c8a0")) if x < xmax) + '</g>'
        + '<path d="M600 560 L600 470 L640 440 L680 470 L680 560Z" fill="#efe9da" stroke="#1a1a1a" stroke-width="4"/><rect x="560" y="560" width="160" height="14" fill="#6b4226" stroke="#1a1a1a" stroke-width="3"/>')
TOWN = TOWNF(); TOWNL = TOWNF(700)
LIGHTHOUSE = I("lighthouse", x=1120, y=650, s=.7)
FISH = ''.join(f'<g transform="translate({x},{y}) rotate({r})"><ellipse rx="26" ry="10" fill="#b8c4cc" stroke="#1a1a1a" stroke-width="3"/><path d="M24 0 L42 -12 L42 12Z" fill="#b8c4cc" stroke="#1a1a1a" stroke-width="3"/></g>' for x, y, r in ((300, 640, 10), (520, 662, -14), (760, 648, 20), (980, 668, -6), (1140, 646, 8)))
MUD = '<path d="M-20 560 Q320 540 640 556 Q960 572 1300 548 L1300 740 L-20 740Z" fill="#7a6a4e" stroke="#1a1a1a" stroke-width="5"/>'
PUMICE = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .55:.0f}" fill="#d8d2c4" stroke="#1a1a1a" stroke-width="3"/>' for x, y, r in ((200, 520, 26), (330, 560, 18), (460, 530, 30), (610, 575, 22), (760, 540, 28), (900, 580, 20), (1040, 530, 24), (1160, 570, 30), (260, 610, 22), (560, 640, 26), (840, 630, 30), (1100, 640, 24)))
PUMICE_SEA = '<rect x="-20" y="470" width="1320" height="270" fill="#cfc6b2" opacity=".85"/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .5:.0f}" fill="#e2dccd" stroke="#1a1a1a" stroke-width="3"/>' for x, y, r in ((120, 520, 40), (330, 560, 30), (520, 510, 46), (700, 580, 36), (900, 530, 42), (1120, 570, 38), (220, 650, 44), (620, 670, 50), (1000, 660, 46)))
SHOVEL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M0 0 L0 -170" stroke="#7a5a3a" stroke-width="12"/><path d="M-30 -10 L30 -10 L24 50 Q0 66 -24 50Z" fill="#9aa0a8"/></g>')
ASH_DECK = '<path d="M-20 640 Q200 600 420 625 Q700 590 980 620 Q1150 600 1300 615 L1300 740 L-20 740Z" fill="#8a8480" stroke="#1a1a1a" stroke-width="5"/>'
HOLD = ('<rect width="1280" height="720" fill="#4a3a2a"/>' + ''.join(f'<path d="M{x} 0 L{x} 720" stroke="#3a2a1c" stroke-width="18"/>' for x in range(80, 1280, 220))
        + '<path d="M0 90 L1280 90" stroke="#3a2a1c" stroke-width="26"/><rect y="600" width="1280" height="120" fill="#5a4630" stroke="#1a1a1a" stroke-width="5"/>'
        + ''.join(f'<rect x="{x}" y="{y}" width="110" height="80" fill="#8a6a44" stroke="#1a1a1a" stroke-width="4"/>' for x, y in ((60, 520), (180, 520), (120, 440), (1060, 520), (1120, 440))))
GAUGE_BG = '<rect width="1280" height="720" fill="#5a5048"/><rect x="0" y="560" width="1280" height="160" fill="#3a3430" stroke="#1a1a1a" stroke-width="5"/>' + ''.join(f'<path d="M{x} 560 L{x} 120" stroke="#2a2420" stroke-width="30"/>' for x in (180, 1100))
MAP = ('<rect width="1280" height="720" fill="#2f6f8f"/>'
       '<path d="M-20 -20 L700 -20 Q620 80 560 160 Q480 230 380 260 Q250 300 120 360 L-20 400Z" fill="#c9b88a" stroke="#1a1a1a" stroke-width="5"/>'
       '<path d="M700 360 Q760 330 820 360 Q900 420 1000 440 Q1140 460 1300 470 L1300 740 L640 740 Q660 560 700 360Z" fill="#c9b88a" stroke="#1a1a1a" stroke-width="5"/>'
       '<circle cx="560" cy="420" r="26" fill="#6a5a4e" stroke="#1a1a1a" stroke-width="4"/>'
       '<text x="560" y="480" text-anchor="middle" font-size="28" font-weight="bold" fill="#f3efe6">KRAKATOA</text>'
       '<text x="200" y="120" font-size="36" font-weight="bold" fill="#2a2018">SUMATRA</text><text x="980" y="600" font-size="36" font-weight="bold" fill="#2a2018">JAVA</text>'
       '<circle cx="610" cy="80" r="12" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/><text x="630" y="70" font-size="26" font-weight="bold" fill="#2a2018">TELOK BETONG</text>'
       '<circle cx="770" cy="400" r="12" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/><text x="790" y="390" font-size="26" font-weight="bold" fill="#2a2018">ANJER</text>'
       '<circle cx="820" cy="350" r="10" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/><text x="830" y="330" font-size="24" font-weight="bold" fill="#2a2018">MERAK</text>'
       '<circle cx="420" cy="250" r="10" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/><text x="300" y="225" font-size="24" font-weight="bold" fill="#2a2018">KETIMBANG</text>'
       '<circle cx="1180" cy="440" r="12" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/><text x="1080" y="510" font-size="26" font-weight="bold" fill="#2a2018">BATAVIA</text>')
GLOBE = ('<circle cx="640" cy="360" r="250" fill="#3a7fae" stroke="#1a1a1a" stroke-width="6"/>'
         '<path d="M520 170 Q600 210 580 300 Q540 380 600 460 Q560 540 470 520 Q420 440 450 360 Q430 260 520 170Z M720 200 Q820 220 860 300 Q840 380 760 400 Q700 340 720 200Z M700 470 Q780 450 820 520 Q760 580 690 550Z" fill="#7aa86a" stroke="#1a1a1a" stroke-width="4"/>')
RINGS = ''.join(f'<circle cx="760" cy="430" r="{r}" fill="none" stroke="#fff6c0" stroke-width="6" opacity="{o}"/>' for r, o in ((60, .9), (130, .7), (210, .5), (290, .3)))
JUNGLE = ('<rect width="1280" height="720" fill="#5a8a4a"/>' + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}" stroke="#1a1a1a" stroke-width="4"/>' for x, y, r, c in ((100, 200, 160, "#3e7a3a"), (380, 120, 180, "#4e8a4a"), (700, 160, 170, "#3e7a3a"), (1000, 120, 190, "#4e8a4a"), (1220, 220, 150, "#3e7a3a")))
          + '<path d="M-20 560 Q400 520 800 560 Q1100 580 1300 540 L1300 740 L-20 740Z" fill="#6a5a3a" stroke="#1a1a1a" stroke-width="5"/>'
          + ''.join(f'<path d="M{x} 560 Q{x + 30} 420 {x + 10} 300" stroke="#2e5a2a" stroke-width="12" fill="none"/>' for x in (180, 1080)))
VINES = ''.join(f'<path d="M{x} 300 Q{x + 20} 380 {x - 10} 470" stroke="#3e7a3a" stroke-width="10" fill="none"/><circle cx="{x - 10}" cy="470" r="14" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="3"/>' for x in (420, 520, 640, 760, 860))
MONKEY = ('<g stroke="#1a1a1a" stroke-width="4"><ellipse cx="0" cy="0" rx="30" ry="24" fill="#8a6a44"/><circle cx="0" cy="-36" r="22" fill="#8a6a44"/><ellipse cx="0" cy="-32" rx="13" ry="11" fill="#e6cfa0"/>'
          '<circle cx="-5" cy="-37" r="3" fill="#1a1a1a"/><circle cx="5" cy="-37" r="3" fill="#1a1a1a"/><path d="M28 6 Q70 0 66 -40" stroke="#8a6a44" stroke-width="8" fill="none"/></g>')
FRAME = ('<rect x="340" y="80" width="600" height="520" fill="#2a2018" stroke="#1a1a1a" stroke-width="8"/><rect x="370" y="110" width="540" height="460" fill="#e88a3a"/>'
         '<path d="M370 300 Q500 260 640 320 Q780 380 910 300 L910 570 L370 570Z" fill="#2f5d8c"/><path d="M370 200 Q560 160 910 230" stroke="#d8322a" stroke-width="40" fill="none"/>'
         '<path d="M520 570 L600 330 L640 330" stroke="#6b4a2a" stroke-width="18" fill="none"/><ellipse cx="640" cy="470" rx="40" ry="60" fill="#d8c8a0" stroke="#1a1a1a" stroke-width="4"/>'
         '<ellipse cx="628" cy="460" rx="7" ry="11" fill="#1a1a1a"/><ellipse cx="652" cy="460" rx="7" ry="11" fill="#1a1a1a"/><ellipse cx="640" cy="495" rx="8" ry="14" fill="#1a1a1a"/>')
FIRE_ENGINE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-200" y="-110" width="300" height="90" fill="#b8322a"/><rect x="100" y="-150" width="80" height="130" fill="#b8322a"/><path d="M-160 -150 L80 -150" stroke="#c9a54a" stroke-width="12"/>'
               '<circle cx="-140" cy="0" r="40" fill="#5a3a22"/><circle cx="120" cy="0" r="40" fill="#5a3a22"/><rect x="-60" y="-170" width="40" height="60" fill="#c9a54a"/></g>')
CITY = '<g fill="#3a2a2a" stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{720 - y}"/>' for x, y, w in ((0, 420, 160), (180, 360, 120), (320, 440, 180), (520, 380, 140), (680, 460, 200), (900, 400, 150), (1070, 430, 220))) + '</g>'
TELEGRAPH = ('<rect width="1280" height="720" fill="#c8b28a"/><rect y="560" width="1280" height="160" fill="#6b4226" stroke="#1a1a1a" stroke-width="5"/>'
             '<rect x="840" y="120" width="300" height="220" fill="#9fc3e0" stroke="#1a1a1a" stroke-width="6"/><path d="M990 120 L990 340 M840 230 L1140 230" stroke="#1a1a1a" stroke-width="6"/>')
POLE = lambda x, broken=False: (f'<g stroke="#1a1a1a" stroke-width="5"><path d="M{x} 600 L{x} {420 if not broken else 520}" stroke="#6b4a2a" stroke-width="14"/>' + (f'<path d="M{x - 50} 430 L{x + 50} 430" stroke="#6b4a2a" stroke-width="8"/>' if not broken else f'<path d="M{x} 520 L{x + 90} 580" stroke="#6b4a2a" stroke-width="14"/>') + '</g>')
STAMP = lambda txt, c="#b8322a": f'<g transform="rotate(-8)"><rect x="-210" y="-50" width="420" height="100" fill="none" stroke="{c}" stroke-width="10"/><text x="0" y="22" text-anchor="middle" font-size="60" font-weight="bold" fill="{c}">{txt}</text></g>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Twenty-four hours from now, you'll hear the loudest sound in recorded history. And waves as tall as an eight-story building will sweep the coast around you.",
   V("strait", [VOL(640, 440, .9, plume=3, bolts=True), LOUDON(980, 520, .5)], time="dusk", horizon=440, ashsky=.4, badge=["AUG 26, 1883", "SUNDA STRAIT"], focus=640))
sc("It's August, 1883, in the Dutch East Indies. You're twenty-four, a clerk from Batavia, on a steamship crossing the strait between Java and Sumatra.",
   V("deck", [YOU(640, 650, 1.1, face="calm")], time="day", badge=["AUG 26, 1883", "SUNDA STRAIT"], focus=640))
sc("Remember one order, given by a ship's captain the next morning: turn the bow into the wave. It's the reason some people lived to tell this story.",
   V("strait", [LOUDON(640, 520, .75), I("text", text="INTO THE WAVE", fs=56, y=160, c="#e8c14a", at="@turn")], time="dawn", horizon=440, focus=640))
sc("Hour by hour, you'll face the choices people faced around Krakatoa. And by the end, you'll know whether you would have survived.",
   V("strait", [VOL(640, 440, .9, plume=2)], time="dusk", horizon=440, focus=640))

# ---------------- MAY 1883 ----------------
ch("MAY 1883  ·  THE MOUNTAIN WAKES", "May 1883: The mountain wakes")
sc("Three months earlier, Krakatoa is a green island in the middle of the strait, with three volcanic peaks. It hasn't erupted in two hundred years.",
   V("strait", [VOL(640, 450, 1.1)], time="day", horizon=450, badge=["MAY 1883", "KRAKATOA"], focus=640))
sc("Here it is on the map. Sumatra to the north, Java to the east, and busy shipping lanes all around.",
   V("plain", [R(MAP)], color="#2f6f8f", focus=600))
sc("On May twentieth, it wakes up. The captain of a German warship sees a cloud of ash rising miles into the sky.",
   V("strait", [VOL(760, 450, .7, plume=1, at=0), I("ship", x=300, y=520, s=.45, cargo=True, hullc="#3a3a3a", name="ELISABETH")], time="day", horizon=450, badge=["MAY 20, 1883", None], focus=520))
sc("People in Batavia, more than a hundred kilometers away, hear booms like cannon fire.",
   V("plain", [R(TOWN, 0, 40), JAV(380, 660, .9, face="look"), JAVW(880, 660, .9, face="worry", flip=True), I("text", text="BOOM", fs=64, y=160, c="#b8322a", at=1.0)], color="#bfe3f2", focus=640))
sc("A week later, curious tourists pay for a steamer trip to see it up close. They climb the slopes, through white dust, while the crater roars every few minutes.",
   V("strait", [VOL(640, 470, 1.3, plume=1), I("ship", x=1080, y=560, s=.35, steamer=True)], time="day", horizon=470, bubble={"text": "AMAZING!", "x": 300, "y": 200, "tail": "right"}, focus=640))
sc("Then, for three months, it smokes and rumbles. Ships sail past. Life on the coast goes on.",
   V("strait", [VOL(640, 440, .7, plume=1), BAL(300, 500, .45), I("boat", x=1000, y=600, s=.6)], time="day", horizon=440, coast=True, coastY=640, palms=[60], focus=640))

# ---------------- AUG 26, 1 PM ----------------
ch("AUG 26, 1 PM  ·  THE ROAR", "Aug 26, 1 PM: The roar")
sc("Sunday, August twenty-sixth. That morning you boarded the steamer Loudon in Batavia, bound for the port of Telok Betong, on Sumatra.",
   V("strait", [LOUDON(640, 520, .8)], time="day", horizon=440, badge=["AUG 26, 1883", "BATAVIA"], focus=640))
sc("Her captain is Johan Lindemann. Passengers and cargo crowd her decks.",
   V("deck", [LIND(640, 650, 1.1, face="stern"), CREW(330, 660, .95), YOU(960, 660, .95, flip=True)], time="day", focus=640))
sc("At about one in the afternoon, Krakatoa begins its final eruption. Within an hour, a black cloud is rising more than twenty-five kilometers into the sky.",
   V("strait", [VOL(640, 450, .8, plume=2, at=.5), I("count", to=27, at=2.5, dur=1.2, fs=80, y=590, post=" KM HIGH")], time="day", horizon=450, ashsky=.2, badge=["AUG 26, 1883", "1 PM"], focus=640))
sc("At two, the Loudon stops at Anjer, a busy little port on Java's west coast, with a lighthouse, a hotel and a telegraph office.",
   V("strait", [LOUDON(860, 560, .45), R(TOWNL, 0, 120), LIGHTHOUSE], time="day", horizon=440, coast=True, coastY=600, palms=[40], badge=["AUG 26, 1883", "ANJER, 2 PM"], focus=600))
sc("Here's your first choice. Anjer feels safe. The volcano is fifty kilometers away. Get off and wait it out in town, or stay aboard the Loudon?",
   V("deck", [YOU(640, 650, 1.15, face="look")], time="day", bubble={"text": "GET OFF?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "STAY?", "x": 750, "y": 300, "at": 2.5, "tail": "left"}, focus=640))
sc("You stay aboard. At two forty-five, the Loudon sails on toward Sumatra. Remember Anjer. By tomorrow morning, it will be gone.",
   V("strait", [LOUDON(1000, 560, .45, dx=-300, dxDur=8, flip=True), R(TOWNL, 0, 120), LIGHTHOUSE], time="day", horizon=440, coast=True, coastY=600, palms=[40], focus=600))

# ---------------- AUG 26, 3 PM ----------------
ch("AUG 26, 3 PM  ·  A CRACKLING SKY", "Aug 26, 3 PM: A crackling sky")
sc("Out in the strait, Captain William Watson of the British sailing ship Charles Bal hears it too.",
   V("strait", [BAL(640, 500, .8), VOL(160, 440, .5, plume=2)], time="day", horizon=440, ashsky=.3, badge=["AUG 26, 1883", "3:30 PM"], focus=640))
sc("He writes in his log: a strange sound, as of a mighty, crackling fire.",
   V("plain", [WATSON(380, 660, 1.1, pose="write", face="worry"), I("paper", title="CHARLES BAL - LOG", sub="a mighty, crackling fire", at=.6, rot=-3)], color="#8a6a4a", focus=520))
sc("By five o'clock, the explosions can be heard all across Java.",
   V("plain", [R(TOWN, 0, 40), JAV(640, 660, 1, face="shock", pose="cover"), I("text", text="BOOM", fs=64, y=160, c="#b8322a", at=.6), I("text", text="BOOM", fs=50, y=260, c="#b8322a", at=1.6)], color="#9aa3a8", focus=640))
sc("Ash and small stones start falling on your deck. Warm pumice, light as a sponge, rattles on the planks.",
   V("deck", [YOU(640, 650, 1.1, face="worry", pose="cover"), R(PUMICE, 0, 60)], time="grey", fx=["ash"], focus=640))
sc("At about five thirty, the first waves come. Only a meter or so high. They wash into the coastal villages, then pull back.",
   V("strait", [JAV(640, 660, .9, face="look")], time="grey", horizon=440, coast=True, coastY=620, huts=VILLAGE, storm=1, focus=640))
sc("Fishermen drag their boats higher up the beach. Most people stay in their homes. Nobody knows what's coming.",
   V("strait", [I("boat", x=500, y=640, s=.7), JAV(760, 660, .9, pose="hold"), JAV(320, 660, .9, flip=True, look={"coat": "#7a5a3a"})], time="grey", horizon=440, coast=True, coastY=620, huts=[[1040, 610, .9]], focus=600))
sc("Night falls, but it doesn't get quiet. Lightning flickers inside the ash cloud.",
   V("strait", [VOL(640, 440, .9, plume=3, bolts=True)], time="night", horizon=440, fx=["lightning"], focus=640))
sc("One captain writes that the sky is one second intensely black, the next a blaze of light.",
   V("strait", [VOL(640, 440, .7, plume=3, bolts=True), BAL(1000, 520, .5)], time="night", horizon=440, fx=["lightning"], bubble={"text": "BLACK... LIGHT!", "x": 330, "y": 180, "tail": "right"}, focus=700))

# ---------------- AUG 26, 7 PM ----------------
ch("AUG 26, 7 PM  ·  TELOK BETONG", "Aug 26, 7 PM: Telok Betong")
sc("In the evening, the Loudon reaches Telok Betong, a port town at the head of a bay on Sumatra.",
   V("strait", [LOUDON(900, 560, .5, lights=True), R(TOWNL, 0, 120)], time="night", horizon=440, coast=True, coastY=600, palms=[1200], badge=["AUG 26, 1883", "TELOK BETONG"], focus=700))
sc("But the sea is too rough to land. No boat comes out to meet you. Captain Lindemann drops anchor and waits for morning.",
   V("strait", [LOUDON(640, 540, .75, lights=True)], time="night", horizon=440, storm=1, bubble={"text": "WE WAIT.", "x": 300, "y": 200, "tail": "right"}, focus=640))
sc("Anchored nearby is a small Dutch gunboat, the Berouw. Remember her name. She has about twenty-eight men aboard.",
   V("strait", [BEROUW(640, 540, .7, lights=True), I("count", to=28, at=1.8, dur=1, fs=80, y=170, post=" MEN")], time="night", horizon=440, focus=640))
sc("Here's your second choice. If a boatman could row you ashore tonight, would you go? A bed in town, on solid ground. Or a night on a rolling ship?",
   V("deck", [YOU(640, 650, 1.15, face="look")], time="night", bubble={"text": "TOWN?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "SHIP?", "x": 750, "y": 300, "at": 3.0, "tail": "left"}, focus=640))
sc("You stay on the ship. It rolls all night, and nobody aboard sleeps much.",
   V("plain", [R(HOLD), YOU(640, 640, 1, face="worry", pose="sit"), I("lantern", x=900, y=300, s=1.2)], color="#4a3a2a", focus=640))
sc("Sometime before dawn, a wave picks up the little Berouw and drops her at the mouth of a river. Her crew is still aboard.",
   V("strait", [BEROUW(640, 560, .6, tilt=12, tiltDur=1.5, lights=True), I("wave", at=.2, dur=2.5)], time="night", horizon=440, coast=True, coastY=640, palms=[100, 1180], focus=640))

# ---------------- AUG 27, 5:30 AM ----------------
ch("AUG 27, 5:30 AM  ·  THE FIRST BLAST", "Aug 27, 5:30 AM: The first blast")
sc("Monday, August twenty-seventh. Five thirty in the morning. Krakatoa explodes.",
   V("strait", [VOL(640, 450, 1, plume=3, at=1.5, bolts=True)], time="dawn", horizon=450, ashsky=.3, shakeAt=1.5, fx=["shake"], badge=["AUG 27, 1883", "5:30 AM"], focus=640))
sc("The blast sends a wave racing out across the strait, toward Anjer, and toward Telok Betong.",
   V("plain", [R(MAP), R(RINGS, -200, -10)], color="#2f6f8f", focus=600))
sc("At Anjer, people are just waking up. The water in the harbor suddenly drains away, leaving fish flapping on the mud.",
   V("plain", [R(MUD), R(FISH), JAV(640, 640, 1, face="shock")], color="#c9b6c9", badge=["AUG 27, 1883", "ANJER"], focus=640))
sc("Here's your third choice, if you're on that beach. Walk out and pick up the fish, or run for the hills?",
   V("plain", [R(MUD), R(FISH), YOU(640, 650, 1.1, face="look")], color="#c9b6c9", bubble={"text": "THE FISH?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "THE HILLS?", "x": 750, "y": 300, "at": 2.2, "tail": "left"}, focus=640))
sc("Then the sea comes back.",
   V("strait", [R(TOWN, 0, 120), LIGHTHOUSE, SWELL(.3, 2.5, 440, 300, down=180)], time="dawn", horizon=440, coast=True, coastY=600, palms=[40], focus=640))
sc("Near Merak, a worker in the fields sees what he later calls a great black thing, a long way off, coming towards us.",
   V("strait", [JAV(640, 690, 1.1, face="shock", look={"coat": "#5a6a3a"}), SWELL(1, 6, 440, 120, down=40)], time="dawn", horizon=440, bubble={"text": "A BLACK THING!", "x": 360, "y": 180, "tail": "right"}, badge=["AUG 27, 1883", "MERAK"], focus=640))
sc("Many people who run for higher ground are caught anyway. The waves almost completely destroy Merak.",
   V("strait", [I("wave", at=.8, dur=3)], time="dawn", horizon=440, coast=True, coastY=620, huts=VILLAGE, focus=640))
sc("At eight, Captain Watson's Charles Bal sails past the lighthouse near Anjer, and signals with flags. Nobody answers.",
   V("strait", [BAL(500, 500, .55, dx=200, dxDur=8), I("flag", x=760, y=420, c="#e8c14a"), I("text", text="NO REPLY", fs=56, y=160, c="#fff", at="@answers")], time="grey", horizon=440, ashsky=.4, badge=["AUG 27, 1883", "8 AM"], focus=640))

# ---------------- AUG 27, 7 AM ----------------
ch("AUG 27, 7 AM  ·  THE WAVE", "Aug 27, 7 AM: The wave")
sc("Back at Telok Betong, it's about seven in the morning. From the Loudon's deck, you watch the shore. The sea is pulling away from the town.",
   V("strait", [R(TOWN, 0, 120), YOU(1060, 700, 1, face="worry", flip=True)], time="dawn", horizon=440, coast=True, coastY=600, palms=[100], badge=["AUG 27, 1883", "TELOK BETONG"], focus=640))
sc("Then you see it. A man aboard later writes: a gigantic wave of prodigious height, advancing toward the seashore with considerable speed.",
   V("strait", [SWELL(.5, 7, 440, 260, down=60), YOU(640, 700, 1.1, face="shock")], time="dawn", horizon=440, focus=640))
sc("Your ship is at anchor. Captain Lindemann has seconds to decide: run for open water, or turn and face it?",
   V("deck", [LIND(640, 650, 1.15, face="stern")], time="dawn", bubble={"text": "RUN?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "FACE IT?", "x": 750, "y": 300, "at": 2.6, "tail": "left"}, focus=640))
sc("He turns the bow into the wave. The engines strain, and the Loudon swings around to meet it.",
   V("strait", [LOUDON(640, 540, .8, flip=True, tilt=-6, tiltDur=3), LIND(1040, 700, .8, pose="point", face="stern", flip=True)], time="dawn", horizon=440, storm=1, focus=640))
sc("The wave hits. The bow climbs, higher and higher, until all you can see is sky. Then the ship slides down the other side.",
   V("strait", [SWELL(0, 2, 440, 200, down=80), LOUDON(640, 470, .8, tilt=-22, tiltDur=1.8, heel=10, heelAt=2.5, heelDur=3)], time="dawn", horizon=440, storm=2, focus=640))
sc("You made it. But behind you, the wave keeps going, straight into Telok Betong.",
   V("strait", [R(TOWN, 0, 120), I("wave", at=1.2, dur=3)], time="dawn", horizon=440, coast=True, coastY=600, palms=[100], focus=640))
sc("In a few seconds, the pier, the houses and the market are under water.",
   V("strait", [R(TOWN, 0, 120, until=1.0), SWELL(0, 1.4, 600, 260, down=40)], time="dawn", horizon=440, coast=True, coastY=600, focus=640))
sc("Where a town stood a minute ago, there's only churning sea.",
   V("strait", [YOU(640, 700, 1.1, face="sad")], time="grey", horizon=440, storm=2, focus=640))
sc("And the little gunboat Berouw is gone from the river mouth.",
   V("strait", [I("text", text="BEROUW?", fs=64, y=200, c="#fff", at=.8)], time="grey", horizon=440, coast=True, coastY=640, palms=[100, 1180], storm=1, focus=640))

# ---------------- 10:02 AM ----------------
ch("AUG 27, 10:02 AM  ·  THE LOUDEST SOUND", "10:02 AM: The loudest sound")
sc("There's nothing anyone can do here. Lindemann tries to take the Loudon back out into the strait.",
   V("strait", [LOUDON(500, 540, .6, dx=300, dxDur=8)], time="grey", horizon=440, ashsky=.5, focus=640))
sc("At two minutes past ten, Krakatoa explodes for the third time. It's the biggest explosion of all.",
   V("strait", [VOL(640, 450, 1, plume=3, at=1.2, bolts=True), R('<rect width="1280" height="720" fill="#fffbe8" opacity=".85"/>', from_=1.2, until=1.45)], time="grey", horizon=450, shakeAt=1.2, fx=["shake"], badge=["AUG 27, 1883", "10:02 AM"], focus=640))
sc("It's the loudest sound in recorded history. On a British ship nearby, the Norham Castle, sailors' eardrums burst.",
   V("deck", [CREW(640, 650, 1.15, face="shock", pose="cover", look={"coat": "#2a3440", "capc": "#2a3440"})], time="grey", shakeAt=.4, fx=["shake"], focus=640))
sc("The blast tears the volcano apart. About two thirds of the island collapse into the sea.",
   V("strait", [VOL(640, 450, 1, half=True, plume=2)], time="grey", horizon=450, ashsky=.4, focus=640))
sc("Clouds of scorching gas and ash pour out across the water, riding on steam, faster than a galloping horse.",
   V("strait", [SURGE(.2, 5, 520)], time="grey", horizon=440, ashsky=.5, focus=640))
sc("And the biggest waves of all spread across the strait. On the coasts of Java and Sumatra, some reach more than thirty meters high.",
   V("strait", [SWELL(.5, 4, 440, 320, down=140), I("count", to=30, at=1.5, dur=1.2, fs=80, y=150, pre="+", post=" METERS")], time="grey", horizon=440, focus=640))
sc("Four hours later, on Rodrigues, a small island in the Indian Ocean, four thousand eight hundred kilometers away, police chief James Wallis hears what sounds like the distant roar of heavy guns.",
   V("tropic", [WALLIS(640, 660, 1.1, face="look"), I("text", text="BOOM...", fs=48, y=160, c="#3a3a3a", at="@roar")], time="day", badge=["AUG 27, 1883", "RODRIGUES"], focus=640))
sc("There's no battle. It's Krakatoa. No sound has ever been heard so far away.",
   V("plain", [R(GLOBE), R(RINGS, -120, -70), I("count", to=4800, at=1.0, dur=1.5, fs=52, y=200, post=" KM")], color="#1d2f4f", focus=640))
sc("In Batavia, the needle of a pressure gauge at the gasworks shoots right off the scale.",
   V("plain", [R(GAUGE_BG), I("gauge", x=640, y=340, s=1.5, **{"from": .3, "to": 1})], color="#5a5048", badge=["AUG 27, 1883", "BATAVIA"], focus=640))
sc("Barometers all over the world will record the pressure wave, seven times, over five days, as it circles the planet.",
   V("plain", [R(GLOBE), R(RINGS, -120, -70), I("count", to=7, at=1.5, dur=1, fs=60, y=200, post=" TIMES")], color="#1d2f4f", focus=640))

# ---------------- 10:30 AM ----------------
ch("AUG 27, 10:30 AM  ·  DARKNESS", "10:30 AM: Darkness")
sc("On the Loudon, it's ten thirty in the morning, and it's dark. Lindemann writes: total darkness, just the same as on a very dark night.",
   V("deck", [LIND(520, 650, 1.05, face="worry"), I("lantern", x=860, y=360, s=1.3)], time="night", fx=["ash", "dark"], badge=["AUG 27, 1883", "10:30 AM"], focus=600))
sc("The wind rises to a hurricane. Rain pours down, but it isn't water. It's mud, thick with ash.",
   V("deck", [YOU(640, 650, 1.1, face="shock", pose="cover")], time="night", storm=3, fx=["rain", "wind"], focus=640))
sc("Ash piles up on deck. If it gets deep enough, its weight could make the ship top-heavy, and roll her over.",
   V("deck", [R(ASH_DECK), YOU(640, 650, 1.05, face="worry"), I("text", text="TOO HEAVY", fs=56, y=160, c="#e8c14a", at="@roll")], time="night", fx=["ash"], focus=640))
sc("Here's your fourth choice. The crew needs hands to shovel ash over the side, in the dark, while stones rain down. Grab a shovel, or go below?",
   V("deck", [R(ASH_DECK), YOU(640, 650, 1.15, face="look"), R(SHOVEL, 860, 640, 1.2)], time="night", fx=["ash"], bubble={"text": "SHOVEL?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "GO BELOW?", "x": 750, "y": 300, "at": 3.2, "tail": "left"}, focus=640))
sc("Lindemann sends the passengers down into the hold, low in the ship, to keep her steady. The crew keeps shoveling.",
   V("plain", [R(HOLD), YOU(500, 640, 1, face="worry", pose="sit"), JAVW(760, 640, .95, pose="sit", face="worry"), I("lantern", x=640, y=260, s=1.2)], color="#4a3a2a", focus=640))
sc("Lightning cracks overhead. Nobody knows where the ship is, or what's left of the coast.",
   V("strait", [LOUDON(640, 540, .7, lights=True)], time="night", horizon=440, storm=2, fx=["lightning", "ash"], focus=640))

# ---------------- KETIMBANG ----------------
ch("LATE MORNING  ·  KETIMBANG", "Late morning: Ketimbang")
sc("Across the strait, at Ketimbang on the Sumatra coast, the wife of the local Dutch official, Mrs. Beyerinck, has fled with her family to a hut in the hills.",
   V("fields", [R('<g stroke="#1a1a1a" stroke-width="4"><rect x="820" y="420" width="220" height="140" fill="#b08a5a"/><path d="M800 425 L930 340 L1060 425Z" fill="#8a6a3a"/></g>'), BEYE(480, 640, 1, face="worry"), KID(620, 640), BEYEM(330, 640, 1, face="worry")], time="grey", badge=["AUG 27, 1883", "KETIMBANG"], focus=560))
sc("She thinks the hills are safe from the sea. She's right. But the sea isn't the only danger.",
   V("fields", [BEYE(640, 640, 1.1, face="look")], time="grey", fx=["ash"], focus=640))
sc("Late that morning, a hot cloud of ash rolls across forty kilometers of open water and reaches the shore.",
   V("strait", [SURGE(.3, 5.5, 540, x0=-300, x1=1500)], time="grey", horizon=440, coast=True, coastY=640, palms=[1150], focus=640))
sc("She remembers: suddenly, it became pitch dark. The hot ash pricked like needles.",
   V("plain", [BEYE(640, 640, 1.1, face="shock", pose="cover")], color="#2a2426", fx=["ash"], bubble={"text": "PITCH DARK", "x": 960, "y": 200, "tail": "left"}, focus=640))
sc("She and her husband survive, badly burned. Around Ketimbang, about a thousand people do not.",
   V("plain", [I("count", to=1000, at=.8, dur=1.5, fs=90, y=380)], color="#3a3430", focus=640))

# ---------------- AUG 28 ----------------
ch("AUG 28  ·  THE MORNING AFTER", "Aug 28: The morning after")
sc("The darkness lasts for hours. In some places, the sun won't come back for more than a day.",
   V("strait", [I("lantern", x=640, y=420, s=1.3)], time="night", horizon=440, ashsky=.6, fx=["ash"], focus=640))
sc("When the Loudon finally creeps back out into the strait, the sea is covered with floating pumice, so thick in places it looks like dry land.",
   V("strait", [R(PUMICE_SEA), LOUDON(640, 520, .6)], time="grey", horizon=440, badge=["AUG 28, 1883", "SUNDA STRAIT"], focus=640))
sc("When ships reach Anjer, there is no Anjer. The town, the hotel, the telegraph office, the lighthouse: all gone. Only foundations are left.",
   V("strait", [R('<g fill="#9a9080" stroke="#1a1a1a" stroke-width="4"><rect x="80" y="540" width="140" height="20"/><rect x="260" y="545" width="110" height="18"/><rect x="420" y="538" width="150" height="22"/><rect x="900" y="542" width="160" height="20"/></g>'), I("text", text="ANJER", fs=60, y=180, c="#fff", at=.5)], time="grey", horizon=440, coast=True, coastY=600, palms=[], badge=["AUG 28, 1883", "ANJER"], focus=640))
sc("The telegraph line from Anjer went silent on Monday morning. The news reaches Batavia, and then, by cable, the whole world.",
   V("plain", [R(TELEGRAPH), I("key", x=640, y=520, s=1.2, at=.5), R(STAMP("JAVA DISASTER"), 640, 240, .8, from_=2.5)], color="#c8b28a", focus=640))
sc("Officially, thirty-six thousand, four hundred and seventeen people are dead. Most were killed not by the volcano, but by the sea.",
   V("plain", [I("count", to=36417, at=.5, dur=2.2, fs=90, y=380)], color="#1d2f4f", focus=640))
sc("Some historians think the real number was higher. At least a hundred and sixty-five towns and villages were wiped out.",
   V("plain", [R(MAP), I("count", to=165, at=1.5, dur=1.2, fs=80, y=560, post=" VILLAGES")], color="#2f6f8f", focus=600))

# ---------------- THE BEROUW ----------------
ch("SEPTEMBER  ·  THE BEROUW", "September: The Berouw")
sc("Weeks later, a search party goes looking for the gunboat Berouw.",
   V("plain", [R(JUNGLE), CREW(420, 640, 1, pose="walk"), CREW(640, 640, 1, pose="walk"), JAV(860, 640, 1, pose="walk")], color="#5a8a4a", badge=["SEP 1883", "SUMATRA"], focus=640))
sc("They find her almost three kilometers inland, up a river valley, sitting upright in the jungle, about eighteen meters above the sea.",
   V("plain", [R(JUNGLE), BEROUW(640, 520, .9), I("text", text="3 KM INLAND", fs=56, y=140, c="#fff", at="@inland")], color="#5a8a4a", focus=640))
sc("A wave had carried her there. None of her crew survived.",
   V("plain", [R(JUNGLE), BEROUW(640, 520, .9)], color="#5a8a4a", fx=["sepia"], focus=640))
sc("Her name, Berouw, is a Dutch word. It means remorse.",
   V("plain", [I("text", text="BEROUW", sub="= REMORSE", fs=80, y=360, c="#f3efe6", at=.3)], color="#2a2426", focus=640))
sc("Decades later, her rusting hull was still there, under the vines, full of monkeys.",
   V("plain", [R(JUNGLE), BEROUW(640, 520, .9, hullc="#8a5a3a"), R(VINES), R(MONKEY, 560, 400, .9), R(MONKEY, 760, 420, .8)], color="#5a8a4a", badge=["1939", None], focus=640))

# ---------------- A RED SKY ----------------
ch("AFTERMATH  ·  A RED SKY", "Aftermath: A red sky")
sc("The ash goes higher than any storm cloud, and the winds carry it around the world.",
   V("plain", [R(GLOBE), R('<ellipse cx="640" cy="360" rx="300" ry="60" fill="none" stroke="#7a6a5e" stroke-width="26" opacity=".7"/>')], color="#1d2f4f", badge=["AUG 1883", "WORLDWIDE"], focus=640))
sc("For months, sunsets glow blood red. In New York, people see the sky burning and call out the fire engines.",
   V("plain", [R(CITY), R(FIRE_ENGINE, 640, 660, .9), P("gent", 300, 660, .9, pose="point")], color="#d8322a", badge=["NOV 1883", "NEW YORK"], focus=640))
sc("The next year, the whole planet is a little colder.",
   V("plain", [R(GLOBE), I("text", text="COLDER", fs=60, y=120, c="#9fd0e8", at=.6)], color="#1d2f4f", fx=["snow"], badge=["1884", "WORLDWIDE"], focus=640))
sc("Some researchers think a sunset like this gave Edvard Munch the blood-red sky in his painting, The Scream. Others disagree.",
   V("plain", [R(FRAME)], color="#3a2a2a", badge=["1893", "OSLO"], focus=640))
sc("And in 1927, fishermen see something new rising from the sea where Krakatoa stood. They call it Anak Krakatau: child of Krakatoa.",
   V("strait", [VOL(640, 470, .45, plume=1)], time="day", horizon=470, badge=["DECEMBER 1927", "ANAK KRAKATAU"], focus=640))
sc("It's still erupting today. In 2018, part of it collapsed into the sea, and sent a deadly tsunami onto the same coasts.",
   V("strait", [VOL(640, 470, .6, plume=2), I("wave", at=1.5, dur=2.5)], time="dusk", horizon=470, badge=["DEC 22, 2018", "SUNDA STRAIT"], focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "The answer")
sc("So, would you have survived Krakatoa? More than anything, it depended on where you were when the waves came.",
   V("strait", [VOL(640, 440, .8, plume=3)], time="dusk", horizon=440, ashsky=.3, badge=["AUG 27, 1883", "WHO SURVIVED"], focus=640))
sc("If you got off at Anjer, or slept ashore by the water, your chances were poor.",
   V("strait", [R(TOWN, 0, 120)], time="grey", horizon=440, coast=True, coastY=600, palms=[40], focus=640))
sc("If you lived high in the hills, the sea couldn't reach you. But at Ketimbang, even the hills weren't safe.",
   V("fields", [BEYE(640, 640, 1, face="sad")], time="grey", fx=["ash"], focus=640))
sc("And if you stayed aboard the Loudon, you lived. Everyone aboard survived, because of one order: turn the bow into the wave.",
   V("strait", [LOUDON(640, 500, .8, tilt=-16, tiltDur=2), YOU(1060, 700, .8, face="calm", flip=True)], time="dawn", horizon=440, storm=1, focus=640))
sc("Which choice would you have made? Get off at Anjer, or stay aboard? Tell me in the comments. And subscribe, for a new true story every day.",
   V("deck", [YOU(640, 650, 1.15, face="look")], time="day", bubble={"text": "GET OFF?", "x": 540, "y": 150, "tail": "right"}, bubble2={"text": "STAY?", "x": 750, "y": 300, "at": 2.2, "tail": "left"}, badge=["AUG 26, 1883", "YOUR CHOICE"], focus=640))

# ---------- assemble ----------
def fix_from(v):   # R(..., from_=x) -> "from"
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
 # 0 cut: POV choice (the wave)
 {"label": "1 MINUTE", "footer": FS, "rate": "+10%", "title": "You Have 1 Minute Before a Giant Wave Hits Your Ship #Shorts",
  "description": "Krakatoa, August 27, 1883, 7 AM: a gigantic wave is coming at your anchored steamship. Run for open water, or turn and face it? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Krakatoa #Shorts" + SUB,
  "blocks": [B("into the wave.", "He turns the bow into the wave.", offset=1.0),
             B("1883. You're on a steamship anchored off Sumatra. A volcano called Krakatoa has been exploding all night.", "But the sea is too rough to land."),
             B("At seven in the morning, the sea pulls away from the shore. Then a gigantic wave rises.", "Then you see it. A man aboard"),
             B("Your ship is sideways to it. Run for open water, or turn and face it?", "Captain Lindemann has seconds to decide"),
             B("The bow climbs the wave until all you can see is sky.", "The wave hits. The bow climbs"),
             B("Behind you, the town on shore disappears. Everyone aboard lives, because the captain steered", "But behind you, the wave keeps going")]},
 # 1 standalone (placeholder, replaced below)
 # 2 cut: object (Berouw)
 {"label": "BEROUW", "footer": FS, "rate": "+10%", "title": "A Wave Carried This Warship 3 Kilometers Into the Jungle #Shorts",
  "description": "Krakatoa, 1883: the Dutch gunboat Berouw was anchored in a bay on Sumatra. Weeks later, searchers found her upright in the jungle, 18 meters above the sea. Full story: {LONG_URL}" + TAIL + "\n\n#History #Krakatoa #Shipwreck #Shorts" + SUB,
  "blocks": [B("three kilometers into the jungle.", "They find her almost three kilometers inland"),
             B("1883, Sumatra. A small Dutch gunboat, the Berouw, is anchored in a bay with twenty-eight men aboard.", "Anchored nearby is a small Dutch gunboat"),
             B("Nearby, the volcano Krakatoa is exploding. And it sends huge waves across the sea.", "The blast sends a wave racing"),
             B("A wave lifts the gunboat over the beach, over the trees, and up a river valley.", "Sometime before dawn, a wave picks up"),
             B("Weeks later, searchers find her sitting upright, eighteen meters above the sea. Nobody aboard survived.", "A wave had carried her there."),
             B("Her name means remorse in Dutch. And a wave had carried her", "Her name, Berouw, is a Dutch word.")]},
 # 3 standalone (placeholder)
 # 4 cut: parallel person / number (the sound)
 {"label": "4,800 KM", "footer": FS, "rate": "+10%", "title": "The Loudest Sound in History Was Heard 4,800 km Away #Shorts",
  "description": "August 27, 1883: on Rodrigues, an island in the Indian Ocean, the police chief heard what sounded like distant heavy guns. It was Krakatoa, 4,800 km away. Full story: {LONG_URL}" + TAIL + "\n\n#History #Krakatoa #Science #Shorts" + SUB,
  "blocks": [B("the distant roar of heavy guns.", "Four hours later, on Rodrigues", offset=4.0),
             B("But there's no battle. The sound comes from a volcano called Krakatoa, four thousand eight hundred kilometers away.", "There's no battle. It's Krakatoa."),
             B("At two minutes past ten that morning, Krakatoa blew itself apart.", "At two minutes past ten, Krakatoa explodes"),
             B("Sailors nearby had their eardrums burst. The pressure wave circled the planet for five days.", "It's the loudest sound in recorded history."),
             B("Four hours after the blast, on the island of Rodrigues, police chief James Wallis heard it. He wrote that it sounded like", "Four hours later, on Rodrigues")]},
 # 5 cut: POV choice (ash)
 {"label": "PITCH DARK", "footer": FS, "rate": "+10%", "title": "1 Foot of Ash Can Roll Your Ship Over. You Have a Shovel #Shorts",
  "description": "August 27, 1883, 10:30 AM, near Krakatoa: it's pitch dark, mud is raining down and ash is piling up on your steamship's deck. Grab a shovel, or go below? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Krakatoa #Shorts" + SUB,
  "blocks": [B("and it's pitch dark.", "On the Loudon, it's ten thirty in the morning"),
             B("1883. You're on a steamship near Krakatoa, the volcano that just blew itself apart.", "At two minutes past ten, Krakatoa explodes"),
             B("It's raining mud. Stones are falling. Ash piles up on the deck.", "The wind rises to a hurricane."),
             B("A foot of it could make the ship top-heavy, and roll her over.", "Ash piles up on deck."),
             B("The crew needs hands with shovels, in the dark. Grab a shovel, or go below?", "Here's your fourth choice."),
             B("The captain sends the passengers below to keep her steady. Everyone survives. But for now, it's ten in the morning,", "Lindemann sends the passengers down")]},
]
EP = {
 "slug": "krakatoa-1883",
 "title": "24 Hours at Krakatoa, 1883",
 "title_yt": "24 Hours at Krakatoa, 1883: Would You Have Survived?",
 "description": "August 26 to 28, 1883. You're a 24-year-old clerk on the steamship Loudon, crossing the Sunda Strait between Java and Sumatra, when Krakatoa begins its final eruption. Hour by hour: the stop at Anjer, a night at anchor off Telok Betong, the giant wave at 7 AM, the loudest sound in recorded history at 10:02, and a darkness at noon thick with falling ash. Would you have survived Krakatoa?\n\n{CHAPTERS}\n\nSources: Wikipedia, 1883 eruption of Krakatoa and Gouverneur Generaal Loudon (ship); NOAA NCEI, On this day: the historic Krakatau eruption of 1883; Scientific American, August 27, 1883: Krakatoa (Charles Bal and Loudon logs); Scholastic, Krakatoa eyewitness accounts (Mrs. Beyerinck, Merak); Futility Closet, the Berouw; Mental Floss, 10 facts about Krakatoa's 1883 eruption; History Hit, 10 facts about the eruption of Krakatoa. Where accounts disagree on exact times and numbers, the narration says \"about\".\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #Krakatoa #Volcano",
 "tags": ["krakatoa", "krakatoa 1883", "krakatau", "volcano", "tsunami", "loudest sound in history", "sunda strait", "anak krakatau", "berouw", "volcanic eruption", "would you survive", "history", "pov history", "animated history", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "THE LOUDEST\nSOUND EVER",
 "thumb_scene": 0,
 "thumb_t": 3.0, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS AT KRAKATOA", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-08-krakatoa-standalones.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K}
        exec(open(STAND).read(), ns)
        shorts.insert(1, ns["ST1"]); shorts.insert(3, ns["ST2"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

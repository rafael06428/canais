import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)

K = "#1a1a1a"
YOU = lambda x, y=640, s=1, **kw: P("you15", x, y, s, look={"beard": 0, "capc": "#5a4a3a", "scarf": "#2f5d8c", "coat": "#4a5a6a"}, **kw)   # "you": 19-year-old dockyard worker
LEMEDEC = lambda x, y=640, s=1, **kw: P("johnsen", x, y, s, look={"coat": "#1d2f4f", "hair": "#4a3626"}, **kw)
MACKEY = lambda x, y=640, s=1, **kw: P("shack", x, y, s, look={"coat": "#3a3a42", "hair": "#5a4030"}, **kw)
FROM = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"hair": "#c8b89a"}, **kw)
COLEMAN = lambda x, y=640, s=1, **kw: P("engineer56", x, y, s, look={"glasses": 0, "hair": "#2a2018", "coat": "#3a3a42", "tie": "#2a2a2e"}, **kw)
LOVETT = lambda x, y=640, s=1, **kw: P("prof", x, y, s, look={"glasses": 0, "hair": "#6a6a6a", "coat": "#4a3a2a"}, **kw)
TAR = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, **kw)
def CREW(x, y=640, s=1, look=None, **kw): return P("tar76", x, y, s, look={"capc": "#2f5d8c", "coat": "#3a3a42", **(look or {})}, **kw)
FIRE = lambda x, y=640, s=1, **kw: P("fireman", x, y, s, **kw)
GIRL = lambda x, y=640, s=1, **kw: P("child57", x, y, s, look={"dress": "#7a3b4a", "bonnet": 0, "hair": "#6b3a1e", "bob": 1}, **kw)   # Barbara Orr, 14
WOMAN = lambda x, y=640, s=1, **kw: P("wife76", x, y, s, look={"dress": "#3a5a4a"}, **kw)
SOLDIER = lambda x, y=640, s=1, **kw: P("doughboy", x, y, s, **kw)
DOC = lambda x, y=640, s=1, **kw: P("doctor", x, y, s, **kw)
NURSE = lambda x, y=640, s=1, **kw: P("nurse", x, y, s, **kw)
RATS = lambda x, y=640, s=1, **kw: P("gent", x, y, s, look={"coat": "#2a2a30", "hair": "#6a6a6a"}, **kw)
JUDGE = lambda x, y=640, s=1, **kw: P("bishop", x, y, s, **kw)

def MB(x=640, y=430, s=.7, **kw): d = {"k": "ship", "cargo": True, "x": x, "y": y, "s": s, "name": "MONT-BLANC", "hullc": "#34363a", "band": "#b8322a", "barrels": True}; d.update(kw); return d
def IMO(x=640, y=430, s=.7, **kw): d = {"k": "ship", "cargo": True, "x": x, "y": y, "s": s, "name": "BELGIAN RELIEF", "hullc": "#4a4440", "band": "#e0b021", "funnelc": "#2a2a2e", "flip": True}; d.update(kw); return d
def TUG(x=640, y=470, s=.5, **kw): d = {"k": "ship", "cargo": True, "x": x, "y": y, "s": s, "hullc": "#5a3a22", "band": "#f3efe6", "funnelc": "#b8322a", "smoke": True}; d.update(kw); return d
BLAST = lambda x=640, y=470, s=1, at=.4: I("blast", x=x, y=y, s=s, at=at)

# ---- map of Halifax Harbour (1280x720) ----
def MAP(extra=""):
    return (f'<rect width="1280" height="720" fill="#2f6f8f"/>'
            f'<g stroke="{K}" stroke-width="5" fill="#c9b88a">'
            f'<path d="M-20 740 L-20 260 Q160 250 300 300 Q440 340 540 400 Q600 470 620 560 Q630 650 600 740Z"/>'
            f'<path d="M1300 740 L1300 230 Q1120 220 980 290 Q880 350 820 430 Q780 520 790 620 Q800 680 840 740Z"/>'
            f'<path d="M-20 -20 L-20 170 Q150 190 300 160 Q380 120 420 -20Z"/><path d="M1300 -20 L1300 150 Q1150 170 1000 130 Q920 90 900 -20Z"/></g>'
            f'<text x="130" y="520" font-size="38" font-weight="bold" fill="#2a2018">HALIFAX</text>'
            f'<text x="930" y="560" font-size="38" font-weight="bold" fill="#2a2018">DARTMOUTH</text>'
            f'<text x="520" y="80" font-size="32" font-weight="bold" fill="#f3efe6">BEDFORD BASIN</text>'
            f'<text x="650" y="300" font-size="26" font-weight="bold" fill="#9cc0d8">THE NARROWS</text>'
            f'<text x="640" y="700" font-size="24" font-weight="bold" fill="#9cc0d8">TO THE ATLANTIC</text>'
            + extra)
PIER6 = '<circle cx="560" cy="430" r="14" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/><text x="380" y="420" font-size="26" font-weight="bold" fill="#2a2018">PIER 6</text>'
ROUTES = ('<path d="M640 140 Q680 260 700 400" stroke="#e0b021" stroke-width="9" fill="none" stroke-dasharray="20 12"/><text x="560" y="200" font-size="24" font-weight="bold" fill="#e0b021">IMO</text>'
          '<path d="M740 690 Q730 560 705 420" stroke="#ff6a4a" stroke-width="9" fill="none" stroke-dasharray="20 12"/><text x="760" y="620" font-size="24" font-weight="bold" fill="#ff6a4a">MONT-BLANC</text>')
CRASH = '<circle cx="702" cy="410" r="40" fill="#ffd24a" opacity=".5" stroke="#ff6a4a" stroke-width="6"/>'
RING = '<circle cx="560" cy="430" r="250" fill="#ff6a4a" opacity=".22" stroke="#ff6a4a" stroke-width="6" stroke-dasharray="20 12"/><text x="300" y="150" font-size="28" font-weight="bold" fill="#f3efe6">EVERY BUILDING: DESTROYED OR DAMAGED</text>'
ANCHOR = (f'<g stroke="{K}" stroke-width="6" fill="#4a4a50"><rect x="-14" y="-150" width="28" height="230"/><circle cy="-165" r="22" fill="none" stroke-width="10" stroke="#4a4a50"/>'
          f'<path d="M-110 40 Q0 130 110 40 L130 70 Q0 170 -130 70Z"/><path d="M-60 -110 L60 -110" stroke-width="16" stroke="#4a4a50"/></g>')
FLAG = (f'<g stroke="{K}" stroke-width="5"><path d="M0 0 L0 260" stroke-width="8"/><path d="M0 0 L170 30 L0 70Z" fill="#b8322a"/></g>')
NOFLAG = '<path d="M-110 -30 L120 270 M120 -30 L-110 270" stroke="#ff6a4a" stroke-width="18" stroke-linecap="round"/>'
NETS = '<path d="M-20 520 L1300 520" stroke="#1a1a1a" stroke-width="6" stroke-dasharray="4 10"/>' + ''.join(f'<circle cx="{x}" cy="520" r="12" fill="#e0b021" stroke="#1a1a1a" stroke-width="3"/>' for x in range(60, 1280, 140))
SNOWBANK = '<path d="M-20 640 Q200 600 420 630 Q700 590 960 640 Q1140 610 1300 630 L1300 740 L-20 740Z" fill="#f3f6f8" stroke="#1a1a1a" stroke-width="4"/>'
TREE_BIG = (f'<g stroke="{K}" stroke-width="5"><rect x="-22" y="0" width="44" height="70" fill="#6b4226"/><path d="M0 -330 L120 -150 L60 -150 L170 20 L-170 20 L-60 -150 L-120 -150Z" fill="#2f6a3a"/>'
            f'<path d="M0 -380 l12 30 l32 2 l-25 20 l9 31 l-28 -18 l-28 18 l9 -31 l-25 -20 l32 -2z" fill="#e0b021"/></g>')
for _ in range(1): pass
RUBBLE = ''.join(f'<path d="M{x} 640 L{x + 40} {600 - (i % 3) * 14} L{x + 90} {620 - (i % 2) * 20} L{x + 130} 640Z" fill="#6a5e52" stroke="#1a1a1a" stroke-width="4"/>' for i, x in enumerate(range(-20, 1300, 120)))
BEAMS = '<path d="M200 640 L380 520 M700 640 L860 540 M980 640 L1120 500" stroke="#5a4028" stroke-width="16"/>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Twenty minutes from now, a ship will catch fire in the harbour. And half the city will walk to their windows to watch.",
   V("halifax", [MB(560, 440, .6, fire=1, fireAt=0)], time="day", badge=["DEC 6, 1917", "HALIFAX"], focus=560))
sc("Remember the windows. In this city, on this morning, a pane of glass will decide who lives and who doesn't.",
   V("plain", [I("window", x=640, y=320, s=1.1), I("text", text="REMEMBER THE WINDOWS", fs=48, y=620, c="#fff", at="@Remember")], color="#3a4450", focus=640))
sc("Today, you're in Halifax, Canada, in the middle of the First World War. Tomorrow, this harbour will be famous for the biggest man-made explosion the world had ever seen.",
   V("halifax", [], time="day", focus=640))
sc("Hour by hour, you'll face the choices the people of Halifax faced. And by the end, you'll know whether you would have survived.",
   V("halifax", [YOU(640, 680, 1.15, face="look")], time="dusk", focus=640))

# ---------------- DEC 5 ----------------
ch("DEC 5  ·  THE SHIP WITH NO FLAG", "Dec 5: The ship with no flag")
sc("December fifth, 1917. Halifax is a city of about fifty thousand people, and one of the busiest ports of the war.",
   V("halifax", [TUG(300, 450, .45), MB(960, 430, .5, smoke=True, barrels=False, name="")], time="day", badge=["DEC 5, 1917", "4 PM"], focus=640))
sc("Troop ships, warships, and convoys of supply ships gather here before crossing the Atlantic to Europe.",
   V("sea", [MB(300, 470, .45, name="", barrels=False), MB(700, 450, .4, name="", barrels=False, hullc="#5a5a60"), MB(1050, 480, .5, name="", barrels=False, hullc="#3a4a5a")], time="day", horizon=420, focus=640))
sc("You're nineteen. You live in Richmond, the working neighbourhood on the hill above the docks.",
   V("halifax", [YOU(400, 690, 1.1, face="happy")], time="day", focus=460))
sc("That evening, a French cargo ship arrives at the harbour mouth. Her name is Mont-Blanc.",
   V("sea", [MB(640, 470, .8, barrels=False)], time="dusk", horizon=430, bubble={"text": "MONT-BLANC", "x": 640, "y": 140, "at": "@Mont-Blanc"}, focus=640))
sc("She was loaded in New York. Nearly three thousand tons of explosives: picric acid, TNT and gun cotton.",
   V("plain", [I("count", to=2900, at=.5, dur=2, fs=110, y=300, post=" TONS"), I("text", text="OF EXPLOSIVES", fs=56, y=450, c="#ff6a4a", at="@explosives")], color="#2a2f3a", focus=640))
sc("And on her deck, stacked in barrels, benzol. A fuel that catches fire very easily.",
   V("deck", [I("barrel", x=420, y=600, s=1.1, label="BENZOL"), I("barrel", x=640, y=610, s=1.1, label="BENZOL"), I("barrel", x=860, y=600, s=1.1, label="BENZOL")], time="dusk", focus=640))
sc("Ships like this normally fly a red flag, warning everyone what they carry. Mont-Blanc flies none. Nobody in the city knows what she is.",
   V("plain", [R(FLAG, 560, 180, 1), R(NOFLAG, 600, 180, 1, **{"from": 2.2}), I("text", text="NO WARNING FLAG", fs=52, y=620, c="#fff", at="@none")], color="#3a4450", focus=620))
sc("She's too late to enter tonight. Every evening, steel nets close the harbour against German submarines.",
   V("sea", [I("raw", svg=NETS), MB(860, 450, .5, barrels=False, lights=True)], time="night", horizon=400, focus=760))
sc("So Mont-Blanc drops anchor outside, and waits for morning. Her captain is Aimé Le Médec. Her harbour pilot is Francis Mackey.",
   V("deck", [LEMEDEC(460, 640, 1.05, face="stern"), MACKEY(840, 640, 1.05, face="calm", flip=True)], time="night", bubble={"text": "CAPT. LE MÉDEC", "x": 460, "y": 170, "at": 2.4}, bubble2={"text": "PILOT MACKEY", "x": 840, "y": 170, "at": "@Mackey", "tail": "right"}, focus=640))
sc("Inside the harbour, another ship is stuck too. The Norwegian ship Imo, chartered to carry relief supplies to Belgium.",
   V("sea", [IMO(640, 470, .8)], time="dusk", horizon=430, focus=640))
sc("Her coal arrived late. By the time she was ready, the nets were closed. Her captain, Haakon From, is not a patient man.",
   V("deck", [FROM(640, 640, 1.15, face="stern")], time="night", bubble={"text": "CAPT. FROM", "x": 640, "y": 160, "at": "@From"}, focus=640))

# ---------------- 7:30 AM ----------------
ch("7:30 AM  ·  THE NARROWS", "7:30 AM: The Narrows")
sc("December sixth. A clear, mild morning. At half past seven, the nets open.",
   V("halifax", [], time="dawn", badge=["DEC 6, 1917", "7:30 AM"], focus=640))
sc("The Imo heads out from Bedford Basin, going faster than the harbour's speed limit, toward the open sea.",
   V("halifax", [IMO(250, 430, .55, dx=380, dxDur=6)], time="day", focus=440))
sc("At the same time, Mont-Blanc steams in from the sea, heading up the harbour to join her convoy.",
   V("halifax", [MB(1050, 440, .55, dx=-380, dxDur=6, barrels=False)], time="day", focus=840))
sc("Between them lies the Narrows, the tightest stretch of the harbour, between Halifax and Dartmouth.",
   V("plain", [I("raw", svg=MAP(PIER6 + ROUTES))], focus=680))
sc("You're walking down to work at the dockyard. Children are heading to school. Kitchen stoves are lit in every house.",
   V("halifax", [YOU(360, 690, 1.05, pose="walk", dx=200, dxDur=5), GIRL(900, 690, .8, pose="walk", flip=True)], time="day", focus=640))

# ---------------- 8:40 AM ----------------
ch("8:40 AM  ·  COLLISION", "8:40 AM: Collision")
sc("Just before a quarter to nine, the two ships see each other, coming straight on.",
   V("halifax", [IMO(260, 430, .55, dx=200, dxDur=6), MB(1020, 440, .55, dx=-200, dxDur=6, barrels=False)], time="day", badge=["DEC 6, 1917", "8:40 AM"], focus=640))
sc("They trade whistle signals. One blast, two blasts. Each expects the other to give way. Neither does.",
   V("halifax", [IMO(380, 430, .55), MB(900, 440, .55, barrels=False)], time="day", bubble={"text": "TOOT!", "x": 380, "y": 180, "at": .4}, bubble2={"text": "TOOT! TOOT!", "x": 900, "y": 180, "at": 2.0, "tail": "right"}, focus=640))
sc("At the last moment, both ships turn and cut their engines. It's too late.",
   V("deck", [MACKEY(640, 640, 1.15, face="shock", pose="point")], time="day", bubble={"text": "HARD TO PORT!", "x": 640, "y": 160, "at": .3}, focus=640))
sc("At eight forty-five, the Imo's bow slices into Mont-Blanc's side. Barely walking speed. A scrape, almost.",
   V("halifax", [MB(700, 440, .65), IMO(420, 430, .6, dx=40, dxDur=1.5)], time="day", shakeAt=1.4, badge=["DEC 6, 1917", "8:45 AM"], focus=600))
sc("But on Mont-Blanc's deck, the benzol barrels split open. When the Imo reverses her engines, sparks fly. The fuel catches.",
   V("halifax", [MB(700, 440, .65, fire=.5, fireAt=2.5), IMO(380, 430, .6, dx=-120, dxDur=4)], time="day", fx=["embers"], focus=620))
sc("Within minutes, the front of the ship is wrapped in flames, and a column of black smoke climbs over the harbour.",
   V("halifax", [MB(640, 440, .7, fire=1)], time="day", fx=["embers", "glow"], focus=640))

# ---------------- 8:47 AM ----------------
ch("8:47 AM  ·  ABANDON SHIP", "8:47 AM: Abandon ship")
sc("On board, the captain and the pilot know exactly what's under their feet.",
   V("deck", [LEMEDEC(460, 640, 1.05, face="shock"), MACKEY(840, 640, 1.05, face="shock", flip=True)], time="day", fx=["embers", "glow"], focus=640))
sc("There's no way to flood the holds in time. The captain gives the order. Abandon ship.",
   V("deck", [LEMEDEC(640, 640, 1.15, face="stern", pose="point")], time="day", fx=["embers", "glow"], bubble={"text": "ABANDON SHIP!", "x": 640, "y": 160, "at": "@Abandon"}, focus=640))
sc("Now, imagine you're one of the forty men on that deck. Would you stay and fight the fire, or row for your life?",
   V("deck", [CREW(420, 640, 1, face="worry"), CREW(860, 640, 1, face="shock", flip=True, look={"capc": "#b8322a"})], time="day", fx=["embers", "glow"], bubble={"text": "FIGHT?", "x": 420, "y": 190}, bubble2={"text": "ROW?", "x": 860, "y": 190, "at": 2.6, "tail": "right"}, focus=640))
sc("The crew climbs into two lifeboats and rows as hard as they can, for the Dartmouth shore.",
   V("sea", [I("longboat", x=500, y=560, s=1.0, n=6, dx=300, dxDur=6, sail=False), MB(1100, 420, .5, fire=1)], time="day", horizon=420, focus=640))
sc("They shout at the boats they pass. It's going to explode! But they shout in French, and almost nobody understands.",
   V("sea", [I("longboat", x=640, y=560, s=1.1, n=6, sail=False)], time="day", horizon=420, bubble={"text": "ÇA VA SAUTER!", "x": 640, "y": 220, "at": .5}, focus=640))
sc("Empty and burning, Mont-Blanc drifts across the Narrows, toward the Halifax side. Toward Pier 6, right below Richmond.",
   V("halifax", [MB(900, 440, .6, fire=1, dx=-340, dxDur=7)], time="day", fx=["embers"], focus=640))

# ---------------- 8:50 AM ----------------
ch("8:50 AM  ·  THE SHOW", "8:50 AM: The show")
sc("And now, the city does something very human. It comes to watch.",
   V("halifax", [MB(560, 440, .6, fire=1), YOU(900, 690, 1.0, face="look", flip=True), WOMAN(1080, 690, .9, face="look", flip=True)], time="day", focus=760))
sc("The ship is a spectacle. Barrels of burning benzol shoot into the sky and burst, like fireworks.",
   V("sea", [MB(640, 460, .9, fire=1)], time="day", horizon=420, fx=["embers", "glow"], focus=640))
sc("People line the docks and climb the hill. Hundreds crowd onto a bridge over the railway yards for a better view.",
   V("halifax", [P("gent", 250, 690, .85, face="look"), WOMAN(420, 690, .85, face="look"), P("woman57", 590, 690, .85, face="happy"), P("stoker", 760, 690, .85, face="look"), GIRL(920, 690, .7, face="happy"), P("gent2", 1080, 690, .85, face="look")], time="day", focus=640))
sc("In the houses above, people stop what they're doing and go to their windows. Children press their faces to the glass.",
   V("room", [I("window", x=640, y=290, s=.9, view=at('<circle r="70" fill="#2a2a2e"/><circle cx="-30" cy="-60" r="50" fill="#2a2a2e"/><circle cx="20" cy="-110" r="40" fill="#3a3a3e"/>', 40, 80)), GIRL(640, 690, .9, face="look")], time="day", focus=640))
sc("You're on your way to work, and the best view in town is just up the street. Do you go and watch?",
   V("halifax", [MB(300, 440, .5, fire=1), YOU(800, 690, 1.15, face="worry", flip=True)], time="day", bubble={"text": "GO WATCH?", "x": 800, "y": 190, "at": "@watch", "tail": "right"}, focus=760))
sc("Most people do. Nobody has told them what's aboard. There's no flag. And no warning has reached the city.",
   V("plain", [R(FLAG, 560, 180, 1), R(NOFLAG, 600, 180, 1), I("text", text="NO WARNING", fs=60, y=620, c="#fff", at="@warning")], color="#3a4450", focus=620))

# ---------------- 8:55 AM ----------------
ch("8:55 AM  ·  THE FIREFIGHTERS", "8:55 AM: The firefighters")
sc("The fire alarm rings. Halifax's pride, the Patricia, races down to Pier 6. It's Canada's first motorized fire engine.",
   V("halifax", [I("car", x=300, y=650, s=1.1, dx=500, dxDur=4, c="#b8322a"), FIRE(1000, 690, 1, face="stern")], time="day", focus=640))
sc("Its crew drags out the hoses. The pier itself is starting to burn.",
   V("halifax", [MB(640, 440, .7, fire=1), FIRE(360, 700, 1.1, face="stern", pose="hold"), FIRE(980, 700, 1.05, face="worry", pose="hold", flip=True)], time="day", fx=["embers", "glow"], focus=640))
sc("A tugboat, the Stella Maris, sprays water from close by. Sailors from two warships row over to try to tow the burning ship away from the pier.",
   V("sea", [MB(500, 450, .65, fire=1), TUG(980, 500, .45), I("longboat", x=850, y=580, s=.8, n=5, sail=False)], time="day", horizon=420, fx=["embers"], focus=640))
sc("They're brave, and they have no idea. Some of them are just a few meters from almost three thousand tons of explosives.",
   V("plain", [I("count", to=2900, at=.3, dur=1.6, fs=110, y=300, post=" TONS"), I("text", text="A FEW METERS AWAY", fs=56, y=450, c="#ff6a4a", at="@few")], color="#2a2f3a", focus=640))

# ---------------- 8:58 AM ----------------
ch("8:58 AM  ·  THE DISPATCHER", "8:58 AM: The dispatcher")
sc("Now let's leave the crowd for a moment, and step into the little railway station at Richmond.",
   V("depot", [], time="day", smoke=True, badge=["DEC 6, 1917", "8:58 AM"], focus=640))
sc("Vince Coleman is the train dispatcher here. He's forty-five, with a wife and children at home.",
   V("depot", [COLEMAN(420, 680, 1.15, face="calm"), I("key", x=420, y=700, s=.8)], time="day", smoke=True, bubble={"text": "VINCE COLEMAN", "x": 420, "y": 150, "at": .8}, focus=520))
sc("The station is a few hundred meters from Pier 6. A sailor bursts in: that ship is full of explosives. Get out.",
   V("depot", [TAR(820, 680, 1.1, face="shock", pose="point"), COLEMAN(380, 680, 1.05, face="shock")], time="day", smoke=True, bubble={"text": "GET OUT!", "x": 820, "y": 160, "at": "@Get", "tail": "right"}, focus=600))
sc("Coleman and his chief clerk, William Lovett, start to run.",
   V("halifax", [COLEMAN(500, 690, 1, face="shock", pose="run", dx=-260, dxDur=3), LOVETT(700, 690, 1, face="shock", pose="run", dx=-260, dxDur=3)], time="day", focus=520))
sc("Then Coleman remembers. The overnight passenger train from Saint John is due any minute. About three hundred people on board.",
   V("halifax", [I("train", x=760, y=640, s=.8, n=3, dx=200, dxDur=6), I("count", to=300, at=1.5, dur=1.4, fs=90, y=170, post=" PEOPLE")], time="day", houses=False, focus=520))
sc("You're Coleman. You could keep running. Or you could go back to a building a few hundred meters from a burning bomb.",
   V("halifax", [COLEMAN(640, 690, 1.15, face="worry")], time="day", bubble={"text": "RUN?", "x": 400, "y": 200}, bubble2={"text": "GO BACK?", "x": 900, "y": 200, "at": 2.8, "tail": "right"}, focus=640))
sc("He goes back. He sits down at his telegraph key and taps out a message down the line.",
   V("depot", [COLEMAN(420, 680, 1.15, face="stern", pose="write"), I("key", x=420, y=700, s=.8, at=1.5)], time="day", smoke=True, focus=520))
sc("Hold up the train. Ammunition ship afire in harbour, making for Pier 6, and will explode.",
   V("plain", [I("key", x=640, y=600, s=1.3, at=0), I("text", text="HOLD UP THE TRAIN", fs=62, y=230, c="#e0b021", at="@Hold")], color="#2a2f3a", focus=640))
sc("Guess this will be my last message. Good-bye, boys.",
   V("depot", [COLEMAN(420, 680, 1.15, face="calm"), I("key", x=420, y=700, s=.8, at=0, stop=2.5)], time="day", smoke=True, bubble={"text": "GOOD-BYE, BOYS", "x": 420, "y": 150, "at": "@Good-bye"}, focus=520))

# ---------------- 9:04 AM ----------------
ch("9:04 AM  ·  THE FLASH", "9:04 AM: The flash")
sc("It's four minutes past nine, and thirty-five seconds. Mont-Blanc has been burning for about twenty minutes.",
   V("halifax", [MB(560, 440, .65, fire=1)], time="day", fx=["embers", "glow"], badge=["DEC 6, 1917", "9:04 AM"], focus=560))
sc("Then the fire reaches the cargo.",
   V("halifax", [MB(560, 440, .65, fire=1, until=1.0), BLAST(560, 470, 1.2, at=1.0)], time="day", shakeAt=1.0, focus=560))
sc("Mont-Blanc vanishes. In a fraction of a second, the ship is blown into pieces of hot steel that rain down across both towns.",
   V("halifax", [BLAST(560, 470, 1.2, at=-.8)], time="day", fx=["shake", "embers"], focus=560))
sc("It's the largest explosion people have ever made. A white cloud climbs several kilometers into the sky. It's felt more than two hundred kilometers away.",
   V("sea", [BLAST(640, 470, .9, at=-3)], time="day", horizon=470, focus=640))
sc("Mont-Blanc's anchor shaft, weighing about half a ton, is thrown about four kilometers across the city.",
   V("plain", [R(ANCHOR, 640, 360, 1.2), I("text", text="4 KM", fs=90, y=620, c="#fff", at="@four")], color="#3a4450", focus=640))
sc("The shock wave rolls up the hill. In Richmond, almost every building is knocked flat.",
   V("halifax", [], time="day", ruin=True, fx=["shake"], focus=640))
sc("Every building within about two and a half kilometers is destroyed or badly damaged. More than twelve thousand in all.",
   V("plain", [I("raw", svg=MAP(PIER6 + RING))], focus=560))
sc("And the windows. All over the city, glass blows inward, straight into the faces of the people standing behind it.",
   V("room", [I("window", x=640, y=300, s=1, at=.6)], time="day", fx=["shake"], focus=640))
sc("Hundreds are hurt in the eyes. Dozens lose their sight completely.",
   V("plain", [I("count", to=41, at=.4, dur=1, fs=120, y=320), I("text", text="TOTALLY BLINDED", fs=56, y=470, c="#fff", at=.9)], color="#2a2f3a", focus=640))
sc("Down at the water, the harbour rises up. A wave sweeps over the shore, many meters high, and pulls people and wreckage back with it.",
   V("halifax", [I("wave", dur=6, **{"from": .3})], time="day", ruin=True, houses=False, storm=1, focus=640))
sc("On the Dartmouth side, it floods Turtle Grove, a small Mi'kmaq community on the shore. The community is never rebuilt.",
   V("sea", [I("wave", dur=6, **{"from": .3}), I("tree", x=1060, y=560, s=.8), I("tree", x=180, y=560, s=.7)], time="grey", horizon=460, focus=640))
sc("At the railway station, Vince Coleman was still at his key. William Lovett had stayed to warn people too. Both men died.",
   V("depot", [I("key", x=640, y=640, s=1)], time="day", fx=["sepia"], focus=640))
sc("Of the eight men on the Patricia, one survived: Billy Wells. The tug Stella Maris lost most of its crew.",
   V("plain", [FIRE(640, 660, 1.2, face="sad"), I("text", text="1 OF 8", fs=72, y=200, c="#fff", at="@one")], color="#3a2a2a", focus=640))

# ---------------- 9:10 AM ----------------
ch("9:10 AM  ·  UP FROM THE RUBBLE", "9:10 AM: Up from the rubble")
sc("If you went to watch, you were standing in the open, a few hundred meters from the blast. The air is black with soot and falling ash.",
   V("halifax", [YOU(640, 690, 1.15, face="shock", pose="kneel")], time="grey", ruin=True, fx=["ash"], focus=640))
sc("Ask a girl named Barbara Orr. She's fourteen, and she was on her way to school when the ship blew up.",
   V("halifax", [GIRL(640, 690, 1.0, face="look")], time="day", focus=640))
sc("The blast threw her about half a kilometer through the air. She landed on the slope of Fort Needham hill, alive.",
   V("halifax", [GIRL(300, 690, .9, face="shock", pose="armsup", dx=600, dxDur=2.5)], time="grey", ruin=True, fx=["ash"], focus=640))
sc("Her mother, her father, and five of her brothers and sisters were all killed.",
   V("plain", [GIRL(640, 690, 1.1, face="sad")], color="#3a3a42", fx=["sepia"], focus=640))
sc("All over Richmond, the stoves that heated every kitchen have been knocked over. The wooden houses begin to burn.",
   V("halifax", [], time="grey", ruin=True, fire=True, fx=["embers", "glow"], focus=640))
sc("Soldiers and sailors arrive within minutes, digging people out with their hands.",
   V("halifax", [I("raw", svg=RUBBLE), SOLDIER(400, 690, 1, face="stern", pose="cling"), TAR(820, 690, 1, face="worry", pose="cling", flip=True)], time="grey", ruin=True, fx=["ash"], focus=640))

# ---------------- 10:00 AM ----------------
ch("10:00 AM  ·  THE SECOND EXPLOSION?", "10:00 AM: The second explosion?")
sc("Then a new panic. At the army's Wellington Barracks, a cloud of steam pours out of a damaged magazine.",
   V("halifax", [I("raw", svg='<circle cx="900" cy="400" r="90" fill="#e6e6e8" opacity=".85"/><circle cx="960" cy="320" r="70" fill="#e6e6e8" opacity=".8"/><circle cx="860" cy="300" r="60" fill="#e6e6e8" opacity=".75"/>')], time="grey", ruin=True, badge=["DEC 6, 1917", "10 AM"], focus=760))
sc("Soldiers run through the streets shouting: there's going to be another explosion. Get to open ground!",
   V("halifax", [SOLDIER(640, 690, 1.15, face="shock", pose="point")], time="grey", ruin=True, bubble={"text": "OPEN GROUND!", "x": 640, "y": 170, "at": "@open"}, focus=640))
sc("Your house is a ruin. Someone you love may still be under it. Do you run for the fields, or keep digging?",
   V("halifax", [I("raw", svg=RUBBLE), YOU(640, 690, 1.15, face="worry", pose="cling")], time="grey", ruin=True, bubble={"text": "RUN?", "x": 380, "y": 200}, bubble2={"text": "DIG?", "x": 900, "y": 200, "at": 2.8, "tail": "right"}, focus=640))
sc("Thousands run, many of them bleeding and barely dressed, to parks and hilltops in the cold. For about two hours, the city waits.",
   V("fields", [WOMAN(380, 640, .9, face="worry", pose="run"), YOU(640, 640, 1, face="worry", pose="run"), GIRL(880, 640, .75, face="sad", pose="run")], time="grey", focus=640))
sc("The second explosion never comes. Around noon, people are told it's safe. They walk back into the ruins.",
   V("halifax", [YOU(640, 690, 1.1, face="sad", pose="walk")], time="grey", ruin=True, badge=["DEC 6, 1917", "NOON"], focus=640))
sc("Back on the Dartmouth shore, Mont-Blanc's crew are mostly alive. They had thrown themselves down in the woods. All but one of them survived.",
   V("fields", [CREW(500, 640, 1, face="shock", pose="kneel"), CREW(800, 640, 1, face="sad", pose="kneel", flip=True), I("tree", x=180, y=600, s=.9), I("tree", x=1100, y=600, s=.9)], time="grey", focus=640))

# ---------------- 1:00 PM ----------------
ch("1:00 PM  ·  THE TRAINS", "1:00 PM: The trains")
sc("Coleman's message did get out. Down the line, the railway learned within minutes that Halifax was in trouble.",
   V("plain", [I("key", x=640, y=600, s=1.3), I("text", text="HALIFAX NEEDS HELP", fs=60, y=230, c="#e0b021", at=.4)], color="#2a2f3a", badge=["DEC 6, 1917", "1 PM"], focus=640))
sc("Did he stop the train from Saint John? Historians aren't sure. Some accounts say it was already close, and running late anyway.",
   V("halifax", [I("train", x=640, y=640, s=.8, n=3)], time="grey", houses=False, ruin=True, bubble={"text": "SAVED?", "x": 640, "y": 170, "at": "@sure"}, focus=640))
sc("But by noon, the first relief train had arrived from Truro. Others followed, from all over the province, with doctors and nurses on board.",
   V("fields", [I("train", x=500, y=620, s=.8, n=3, dx=400, dxDur=6, lights=True)], time="grey", focus=640))
sc("One of the first trains out of the city carried the wounded. Hospitals overflow. Camp Hill hospital takes in about fourteen hundred people in one day.",
   V("hospital", [DOC(420, 640, 1.05, face="worry"), NURSE(840, 640, 1, face="stern", flip=True), I("count", to=1400, at=1.2, dur=1.6, fs=90, y=180)], time="day", focus=640))
sc("In Boston, the governor of Massachusetts reads the news and sends a telegram. Massachusetts stands ready to go the limit.",
   V("office", [P("gent2", 640, 640, 1.1, face="stern")], time="day", bubble={"text": "GO THE LIMIT", "x": 640, "y": 160, "at": "@limit"}, badge=["DEC 6, 1917", "BOSTON"], focus=640))
sc("That night, a relief train leaves Boston, led by a banker named Abraham Ratshesky, with doctors, nurses and supplies.",
   V("fields", [I("train", x=400, y=620, s=.8, n=3, dx=400, dxDur=6, lights=True)], time="night", focus=640))

# ---------------- DEC 7 ----------------
ch("DEC 7  ·  THE BLIZZARD", "Dec 7: The blizzard")
sc("And then, as if the city hadn't suffered enough, the weather turns.",
   V("halifax", [], time="grey", ruin=True, snow=True, fx=["snow", "wind"], storm=1, badge=["DEC 7, 1917", "BLIZZARD"], focus=640))
sc("A blizzard. About forty centimeters of snow fall on a city with thousands of broken windows and no roofs.",
   V("halifax", [I("count", to=40, at=.5, dur=1.2, fs=100, y=200, post=" CM")], time="grey", ruin=True, snow=True, fx=["snow", "wind"], storm=2, focus=640))
sc("About twenty-five thousand people have lost their homes, or have no proper shelter. Survivors nail blankets over empty window frames.",
   V("room", [I("window", x=640, y=300, s=1, sky="#9aa3a8"), WOMAN(300, 690, 1.1, face="sad", pose="hold")], time="grey", focus=640))
sc("Rescuers keep digging in the snow. Some people are pulled out alive, days later.",
   V("halifax", [I("raw", svg=SNOWBANK), SOLDIER(420, 690, 1, face="stern", pose="cling"), YOU(860, 690, 1.05, face="worry", pose="cling", flip=True)], time="grey", ruin=True, snow=True, fx=["snow"], focus=640))
sc("The Boston train crawls through the snowdrifts. It reaches Halifax on the morning of December eighth.",
   V("fields", [I("raw", svg=SNOWBANK), I("train", x=640, y=640, s=.8, n=2), RATS(1050, 690, .9, face="stern")], time="grey", fx=["snow", "wind"], storm=1, focus=640))
sc("Its doctors set up a hospital and get to work. Boston will keep sending help for months.",
   V("hospital", [DOC(380, 640, 1, face="calm"), NURSE(640, 640, 1, face="calm"), RATS(900, 640, 1, face="happy", flip=True)], time="day", focus=640))

# ---------------- AFTERMATH ----------------
ch("AFTERMATH  ·  WHO WAS TO BLAME?", "Aftermath: Who was to blame?")
sc("When the count was finished, nearly two thousand people were dead. About nine thousand were injured.",
   V("plain", [I("count", to=2000, at=.3, dur=1.6, fs=120, y=300, pre="~"), I("text", text="LIVES LOST", fs=56, y=450, c="#fff", at=1.0)], color="#2a2f3a", badge=["1918", None], focus=640))
sc("An inquiry blamed Mont-Blanc's captain, her pilot Francis Mackey, and the naval officer in charge of harbour traffic.",
   V("church", [JUDGE(640, 640, 1.15, face="stern"), MACKEY(300, 640, .95, face="sad"), LEMEDEC(980, 640, .95, face="sad", flip=True)], time="day", focus=640))
sc("Mackey was charged with manslaughter. The charges were dropped. Later, Canada's Supreme Court ruled that both ships were equally to blame.",
   V("plain", [I("paper", title="BOTH TO BLAME", sub="SUPREME COURT, 1919", rot=-2)], color="#3a4450", focus=640))
sc("Nobody was ever convicted of a crime. Mackey went back to work as a harbour pilot in Halifax.",
   V("halifax", [MACKEY(640, 690, 1.1, face="sad")], time="day", focus=640))
sc("The north end was rebuilt with a new neighbourhood of fireproof concrete houses, called the Hydrostone.",
   V("halifax", [], time="day", houses=True, badge=["1920s", None], focus=640))
sc("In 1918, Halifax sent Boston a Christmas tree to say thank you. Since 1971, Nova Scotia has sent one every year. Every year, it's lit on Boston Common.",
   V("plain", [R(TREE_BIG, 640, 530, .85), I("text", text="THANK YOU, BOSTON", fs=52, y=110, c="#fff", at="@thank")], color="#1d2f4f", fx=["snow"], badge=["EVERY YEAR", None], focus=640))
sc("And Mont-Blanc's anchor shaft is still there today, near the spot where it came down, kilometers from the harbour.",
   V("fields", [R(ANCHOR, 640, 500, .9)], time="day", badge=["TODAY", None], focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "Would you have survived?")
sc("So, would you have survived? It depends on one choice you made, in the twenty minutes the ship was burning.",
   V("halifax", [MB(560, 440, .6, fire=1)], time="day", fx=["embers"], badge=["DEC 6, 1917", "WHO SURVIVED"], focus=560))
sc("If you went to watch, from the docks, the bridge, or the window, you were in the most dangerous place in Halifax.",
   V("room", [I("window", x=640, y=300, s=1), YOU(330, 690, 1.05, face="look")], time="day", focus=640))
sc("If you kept walking, if you were behind a hill, in a cellar, or just facing away from the glass, your odds were far better.",
   V("halifax", [YOU(640, 690, 1.1, face="calm", pose="walk", flip=True)], time="day", focus=640))
sc("Remember the windows. On the morning of December sixth, the people who looked away were the lucky ones.",
   V("plain", [I("window", x=640, y=320, s=1.1, at=1.6)], color="#3a4450", focus=640))
sc("Which choice would you have made? Go and watch the burning ship, or keep walking? Tell me in the comments. And subscribe, for a new true story every day.",
   V("halifax", [MB(300, 440, .45, fire=1), YOU(760, 690, 1.15, face="look")], time="day", bubble={"text": "WATCH?", "x": 560, "y": 200}, bubble2={"text": "WALK ON?", "x": 980, "y": 200, "at": 2.0, "tail": "right"}, badge=["DEC 6, 1917", "YOUR CHOICE"], focus=700))

# ---------- assemble ----------
chapters = []; n = 0
for e in S:
    if e[0] == "CH": chapters.append({"title": e[1], "yt_chapter": e[2], "scenes": []}); continue
    t, v = e; chapters[-1]["scenes"].append({"text": t, "v": v}); n += 1
ALL = [s for c in chapters for s in c["scenes"]]
def find(sub): return next(i for i, s in enumerate(ALL) if sub in s["text"])
def B(text, key=None, fx=None, v=None, offset=None):
    d = {"text": text, "prompt": None}
    if offset is not None: d["offset"] = offset
    if key: d["src"] = find(key)
    if v is not None: d["v"] = v
    if fx is not None: d["fx"] = fx
    return d

FS = "Subscribe: a new true story every day"
TAIL = "\n\nAnimated story based on historical accounts."
SUB = "\n\nSubscribe for a new true story every day."
shorts = [
 # 0 cut: POV choice (20 minutes, go watch?)
 {"label": "20 MINUTES", "footer": FS, "rate": "+10%", "title": "You Have 20 Minutes Before This Burning Ship Explodes #Shorts",
  "description": "Halifax, December 6, 1917: a ship is burning in the harbour, and the whole city comes to watch. Nobody knows what's aboard. Would you go and look? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #HalifaxExplosion #Shorts" + SUB,
  "blocks": [B("go to the window.", v=V("room", [I("window", x=640, y=300, s=1), GIRL(640, 690, .9, face="look")], time="day", focus=640)),
             B("Halifax, 1917. Two ships bump in the harbour. Barely walking speed. But one of them catches fire.", "Within minutes, the front of the ship", fx=640),
             B("The crew jumps into lifeboats and rows away as fast as they can, shouting something in French.", "They shout at the boats they pass."),
             B("Burning barrels shoot into the sky like fireworks. People line the docks to watch.", "The ship is a spectacle."),
             B("Nobody told them the ship is carrying almost three thousand tons of explosives.", "Most people do. Nobody has told them", fx=620),
             B("Twenty minutes later, it explodes, and the glass blows in on everyone who chose to", "Then the fire reaches the cargo.", fx=560)]},
 # 1 standalone (AI images): the Christmas tree ship -> built separately in /home/claude/ep_x
 # 2 cut: POV choice (Mont-Blanc crew)
 {"label": "ROW?", "footer": FS, "rate": "+10%", "title": "You're on a Ship With 2,900 Tons of Explosives. It's on Fire #Shorts",
  "description": "December 6, 1917: the Mont-Blanc collides in Halifax harbour and her deck catches fire. Her crew knows exactly what's below. Would you stay or row? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #HalifaxExplosion #Shorts" + SUB,
  "blocks": [B("toward the city.", v=V("halifax", [MB(760, 440, .6, fire=1, dx=-160, dxDur=10)], time="day", fx=["embers"], focus=680)),
             B("1917. You're a sailor on the Mont-Blanc. Below your feet: nearly three thousand tons of explosives.", "She was loaded in New York."),
             B("In the harbour of Halifax, another ship hits you. The fuel barrels on deck catch fire.", "But on Mont-Blanc's deck, the benzol barrels", fx=620),
             B("The captain shouts: abandon ship. You row for the far shore, yelling a warning nobody understands.", "They shout at the boats they pass."),
             B("Almost the whole crew survives. Twenty minutes later, almost two thousand people in the city don't.", "Mont-Blanc vanishes.", fx=560),
             B("Because the empty, burning ship you left behind drifted, slowly,", "Within minutes, the front of the ship")]},
 # 3 standalone (cartoon): the Ethie and the dog, 1919 (copies the "whale that sank a ship" animal formula)
 {"label": "THE DOG", "title": "The Dog That Swam a Rope to a Shipwreck #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "December 1919, Newfoundland: the steamer Ethie is driven onto the rocks in a blizzard with 92 people aboard. Survivors said a dog helped bring the rope ashore. Newest full story: {LONG_URL}" + TAIL + " Sources: Memorial University, Maritime History Archive (SS Ethie); Mysteries of Canada, The Wreck of the SS Ethie and the Hero Dog. Historians still debate the dog's role.\n\n#History #Dogs #Shipwreck #Shorts" + SUB,
  "blocks": [B("swam the rope to shore.",
               v=V("sea", [I("raw", svg='<path d="M-20 300 Q640 420 1300 470" stroke="#d8c8a0" stroke-width="8" fill="none"/>'), I("dog", x=640, y=470, s=1.4, c="#1e1e22")], time="grey", storm=2, horizon=300, fx=["snow"], focus=640)),
             B("December 1919, Newfoundland. A blizzard drives the little steamer Ethie onto the rocks. Ninety-two people aboard.",
               v=V("sea", [MB(640, 460, .7, name="ETHIE", barrels=False, tilt=-8, smoke=False), I("rocks", x=640, y=590, n=6)], time="grey", storm=3, horizon=420, fx=["snow"], badge=["DEC 10, 1919", "NEWFOUNDLAND"], focus=640)),
             B("The beach is close, but the waves are far too wild for a boat.",
               v=V("sea", [I("rocks", x=640, y=600, n=7)], time="grey", storm=3, horizon=380, fx=["snow", "spray"], focus=640)),
             B("On shore, a local man named Reuben Decker gets a line tied fast to the land.",
               v=V("beach", [P("tar76", 640, 640, 1.15, face="stern", pose="hold"), I("dog", x=920, y=640, s=.9, c="#1e1e22")], time="grey", fx=["snow"], focus=700)),
             B("One by one, all ninety-two ride a sling along the rope. A baby crosses in a mail bag. Every single one survives.",
               v=V("sea", [I("raw", svg='<path d="M-20 200 L1300 520" stroke="#d8c8a0" stroke-width="7"/><g transform="translate(640,360)"><path d="M0 -40 L0 0" stroke="#1a1a1a" stroke-width="4"/><circle r="26" fill="#f3efe6" stroke="#1a1a1a" stroke-width="4"/></g>'), I("count", to=92, at=2.4, dur=1.4, fs=100, y=600, post=" SAVED")], time="grey", storm=2, horizon=420, fx=["snow"], focus=640)),
             B("Historians still argue about one detail. But the survivors swore that a big black dog",
               v=V("beach", [I("dog", x=640, y=640, s=1.5, c="#1e1e22")], time="grey", fx=["snow"], focus=640))]},
 # 4 cut: object that decided fate (the window)
 {"label": "THE WINDOW", "footer": FS, "rate": "+10%", "title": "Your Window Decided If You Survived the Halifax Explosion #Shorts",
  "description": "Halifax, December 6, 1917: a burning ship drew thousands of people to their windows. Then it exploded. Full story: {LONG_URL}" + TAIL + "\n\n#History #HalifaxExplosion #POV #Shorts" + SUB,
  "blocks": [B("blew in.", v=V("room", [I("window", x=640, y=300, s=1, at=.2)], time="day", focus=640)),
             B("Halifax, 1917. A ship is burning in the harbour, and the smoke is the best show in town.", "Within minutes, the front of the ship", fx=640),
             B("All over the city, people stop what they're doing and walk to their windows.", "In the houses above, people stop"),
             B("Nobody knows the ship is full of explosives. At four minutes past nine, it blows up.", "Then the fire reaches the cargo.", fx=560),
             B("The shock wave smashes the glass straight into the faces of everyone watching. Dozens lose their sight.", "Hundreds are hurt in the eyes."),
             B("The people who looked away were the lucky ones. Everyone at the window was hit when the glass", "Remember the windows. On the morning")]},
 # 5 cut: parallel person (Vince Coleman)
 {"label": "LAST MESSAGE", "footer": FS, "rate": "+10%", "title": "This Telegraph Message Stopped Trains Before a City Exploded #Shorts",
  "description": "December 6, 1917: Halifax train dispatcher Vince Coleman learned a burning ship was full of explosives. He went back to his telegraph key. Full story: {LONG_URL}" + TAIL + "\n\n#History #HalifaxExplosion #Hero #Shorts" + SUB,
  "blocks": [B("Good-bye, boys.", v=V("plain", [I("key", x=640, y=560, s=1.3, at=0)], color="#2a2f3a", focus=640)),
             B("Halifax, 1917. Train dispatcher Vince Coleman learns the burning ship in the harbour is full of explosives.", v=V("depot", [COLEMAN(900, 680, 1.15, face="shock")], time="day", smoke=True, bubble={"text": "EXPLOSIVES!", "x": 900, "y": 170, "at": 1.0}, focus=900)),
             B("He starts to run. Then he remembers a passenger train is due any minute, with about three hundred people.", "Then Coleman remembers.", fx=520),
             B("He goes back to his key. Hold up the train. Ammunition ship afire in harbour, and will explode.", "Hold up the train."),
             B("Minutes later, the ship explodes. Coleman dies at his post. His warning helps bring relief trains racing to the city.", "But by noon, the first relief train"),
             B("His last message ended: guess this will be my last message.", "Guess this will be my last message.", fx=520)]},
]

EP = {
 "slug": "halifax-explosion-1917",
 "title": "24 Hours in the Halifax Explosion, 1917",
 "title_yt": "24 Hours in the Halifax Explosion, 1917: Would You Have Survived?",
 "description": "December 6, 1917, Halifax, Canada. A French cargo ship with nearly 3,000 tons of explosives and no warning flag collides with another ship in the harbour and catches fire. For twenty minutes, half the city comes to watch. Hour by hour, from the collision to the blast, the false alarm, the relief trains and the blizzard, would you have gone to the window, and would you have survived the largest man-made explosion before the atomic age?\n\n{CHAPTERS}\n\nSources: Nova Scotia Museum / Maritime Museum of the Atlantic (Vincent Coleman; the two ships in collision); The Canadian Encyclopedia, Halifax Explosion; U.S. Naval Institute, Naval History magazine, \"Havoc in Halifax\" (2024); Britannica; Parks Canada; Massachusetts Historical Society (the Boston relief train); Nova Scotia Government, Tree for Boston; Historic Places Canada (Mont-Blanc anchor site). Death toll estimates vary from about 1,800 to about 2,000; the narration says \"nearly two thousand\".\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #HalifaxExplosion #Halifax",
 "tags": ["halifax explosion", "1917", "mont-blanc", "halifax", "nova scotia", "vince coleman", "ww1 history", "canadian history", "would you survive", "history", "pov history", "animated history", "true story", "disaster history", "shipwreck"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "THE CITY\nCAME TO WATCH",
 "thumb_scene": find("The ship is a spectacle."),
 "thumb_t": 2.0, "thumb_dx": 330,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS IN THE HALIFAX EXPLOSION", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

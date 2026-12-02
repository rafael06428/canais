import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
YOU = lambda x, y=640, s=1, **kw: P("you15", x, y, s, **kw)
SHACK = lambda x, y=640, s=1, **kw: P("shack", x, y, s, **kw)
WORS = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, **kw)
WILD = lambda x, y=640, s=1, **kw: P("wild", x, y, s, **kw)
HURLEY = lambda x, y=640, s=1, **kw: P("hurley", x, y, s, **kw)
BLACK = lambda x, y=640, s=1, **kw: P("blackb", x, y, s, **kw)
HUSSEY = lambda x, y=640, s=1, **kw: P("hussey", x, y, s, **kw)
MCNISH = lambda x, y=640, s=1, **kw: P("mcnish", x, y, s, **kw)
CREAN = lambda x, y=640, s=1, **kw: P("crean", x, y, s, **kw)
MAN = lambda x, y=640, s=1, **kw: P("polar", x, y, s, **kw)
def END(x=640, y=470, s=.85, **kw):   # the Endurance in the pack ice: barquentine with a funnel, hull sunk into the ice
    d = {"k": "ship", "x": x, "y": y, "s": s, "funnel": True, "waterY": y + 40 * s}; d.update(kw); return d
def SHIP(x=640, y=470, s=1, **kw):
    d = {"k": "ship", "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
BD = lambda d, h=None: [d, h]
# simple map: Antarctic Peninsula, Weddell Sea, Elephant Island, South Georgia
MAP = ('<g stroke="#1a1a1a" stroke-width="5">'
       '<path d="M-20 720 L-20 560 Q200 520 330 430 Q380 360 420 300 Q440 260 470 250 Q470 300 440 360 Q420 450 520 540 Q700 600 900 600 Q1100 590 1300 620 L1300 720Z" fill="#f4f9fb"/>'
       '<circle cx="560" cy="200" r="14" fill="#c9b88a"/><path d="M980 250 Q1040 230 1090 260 Q1050 280 980 250Z" fill="#c9b88a"/></g>'
       '<text x="590" y="190" font-size="30" font-weight="bold" fill="#f3efe6">ELEPHANT I.</text>'
       '<text x="900" y="320" font-size="30" font-weight="bold" fill="#f3efe6">SOUTH GEORGIA</text>'
       '<text x="640" y="470" font-size="40" font-weight="bold" fill="#9cc0d8">WEDDELL SEA</text>')
ROUTE = '<path d="M1030 265 Q1000 330 820 480 Q700 520 660 400 Q600 300 560 215" stroke="#b8322a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
CAIRD = '<path d="M570 200 Q800 170 1000 250" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="16 10"/>'
STATION = ('<g stroke="#1a1a1a" stroke-width="4"><rect x="820" y="470" width="180" height="90" fill="#8a3a2a"/><path d="M810 470 L910 420 L1010 470Z" fill="#5a5a60"/>'
           '<rect x="1020" y="490" width="140" height="70" fill="#a0584a"/><path d="M1012 490 L1090 450 L1168 490Z" fill="#5a5a60"/><rect x="960" y="360" width="26" height="70" fill="#3a3a3e"/></g>')
NIGHTSEA = '<rect y="615" width="1280" height="110" fill="#1f3e5a" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#9cc0d8" stroke-width="5" fill="none"/>'
WATER = I("raw", svg=NIGHTSEA)
LEAD = '<path d="M-20 520 Q300 500 640 530 Q980 560 1300 520 L1300 600 Q980 640 640 610 Q300 580 -20 600Z" fill="#1f3e5a" stroke="#1a1a1a" stroke-width="4"/>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

ch("", "Intro")
sc("Twenty-four hours from now, the ice will crush your ship, more than a thousand miles from anyone who could save you.",
   V("ice", [END(640, 470, .85, tilt=10, tiltDur=3, broken=1), I("ridge", x=640, y=575, s=.75, n=10)], time="grey", fx=["snow"], badge=["OCT 27, 1915", "WEDDELL SEA"], focus=640))
sc("When you step off it, you may keep two pounds of belongings. Less than a kilo. Remember that number. Two pounds.",
   V("plain", [I("text", text="2 POUNDS", fs=130, y=330, at="@two"), I("text", text="REMEMBER THIS", fs=50, y=460, c="#fff", at="@Remember")], color="#2f4a6a", focus=640))
sc("Twenty-eight men are about to begin one of the greatest survival stories ever told. Ice. Darkness. Open boats on the wildest sea on Earth.",
   V("ice", [YOU(640, 650, 1.1, face="worry")], time="grey", fx=["snow"], focus=640))
sc("Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("ice", [YOU(520, 650, 1.05, face="stern"), END(980, 470, .55, broken=1)], time="dusk", fx=["snow"], focus=640))

ch("DEC 1914  ·  SOUTH GEORGIA", "Dec 1914: South Georgia")
sc("December fifth, 1914. A whaling station on South Georgia, a frozen island in the far South Atlantic.",
   V("island", [SHIP(640, 520, .7, funnel=True, sails="set")], time="day", fx=["snow"], mount=True, badge=["DEC 5, 1914", "SOUTH GEORGIA"], focus=640))
sc("You're one of the crew of the Endurance, a strong wooden ship built in Norway for the ice.",
   V("deck", [YOU(640, 640, 1.1, face="calm")], time="day", bubble={"text": "THE ENDURANCE", "x": 640, "y": 210}, focus=640))
sc("Your leader is Sir Ernest Shackleton. His plan? To be the first to cross Antarctica on foot, from one coast to the other, right past the South Pole.",
   V("plain", [I("raw", svg=MAP), SHACK(250, 640, 1.1, face="stern", pose="point")], color="#2f4a6a", focus=560))
sc("You may have heard of his famous newspaper ad. Men wanted. Hazardous journey. Safe return doubtful. Historians have never found it. It's probably a legend.",
   V("desk", [I("paper", x=640, y=340, title="MEN WANTED", sub="safe return doubtful", at=.4, fs=48), I("text", text="A LEGEND?", fs=60, y=600, c="#e8c14a", at="@legend")], focus=640))
sc("On board are sixty-nine sled dogs, a photographer named Frank Hurley, and a young stowaway, who sneaked aboard in Buenos Aires.",
   V("deck", [HURLEY(440, 640, 1, face="happy"), BLACK(700, 640, .95, face="worry"), I("dog", x=960, y=640, s=.7)], time="day", focus=640))
sc("The whalers here have a warning. The ice down south is worse this year than anyone can remember.",
   V("island", [P("sailor2", 520, 650, 1.05, face="stern", pose="point"), SHACK(800, 650, 1.05, face="calm")], time="day", fx=["snow"], bubble={"text": "BAD ICE!", "x": 520, "y": 210}, focus=640))
sc("Do you sail anyway? Shackleton does. The Endurance turns south, toward the Weddell Sea.",
   V("sea", [SHIP(640, 470, .8, funnel=True, sails="set", dx=-120, dxDur=7)], time="day", bubble={"text": "SOUTH!", "x": 640, "y": 160}, focus=640))

ch("JAN 1915  ·  BESET", "Jan 1915: Beset")
sc("Two days later, you meet the first pack ice. For six weeks, the ship pushes and twists through it.",
   V("ice", [END(640, 470, .8, sails="set")], time="day", badge=["DEC 1914", "THE PACK"], focus=640))
sc("January 1915. You're less than a hundred miles from the coast where you planned to land. One more day of open water.",
   V("ice", [YOU(520, 650, 1, face="happy", pose="point"), END(960, 470, .55)], time="day", badge=["JAN 1915", None], bubble={"text": "LAND!", "x": 520, "y": 210}, focus=640))
sc("Then the wind swings. The ice closes around the ship, and freezes solid. The Endurance is stuck.",
   V("ice", [END(640, 470, .85), I("ridge", x=640, y=575, s=.75, n=10, grow=True, growDur=3)], time="grey", fx=["snow"], cam="zoom", zoomAt=.5, cx=640, cy=450, focus=640))
sc("Sailors call it beset. You can't sail. You can't steer. You can only drift, wherever the ice takes you.",
   V("ice", [I("text", text="BESET", fs=130, y=250, at="@beset"), END(640, 500, .6)], time="grey", focus=640))
sc("The crew tries to cut a channel with saws and picks. It's hopeless. The ice is several meters thick.",
   V("ice", [YOU(480, 650, 1, face="stern", pose="hold"), MAN(760, 650, 1, face="worry", pose="hold")], time="grey", focus=620))
sc("So here's your first choice. Panic, or settle in for the winter. Shackleton orders everyone to settle in.",
   V("deck", [SHACK(640, 640, 1.15, face="stern")], time="grey", fx=["snow"], bubble={"text": "WE WAIT.", "x": 640, "y": 210}, focus=640))

ch("WINTER 1915  ·  THE DARK", "Winter 1915: The dark")
sc("In May, the sun sets, and doesn't rise again for months. The Antarctic winter.",
   V("ice", [END(640, 470, .8, lights=True)], time="night", fx=["snow"], badge=["MAY 1915", "WINTER"], focus=640))
sc("The men move into the ship's hold, and turn it into warm cabins. They nickname it the Ritz.",
   V("below", [YOU(440, 640, 1, face="happy"), HURLEY(700, 640, 1, face="happy"), I("lantern", x=960, y=300)], fx=["dark"], bubble={"text": "THE RITZ", "x": 640, "y": 200}, focus=640))
sc("Outside, the dogs live in little ice kennels the men call dogloos.",
   V("ice", [I("dog", x=480, y=650, s=.8), I("dog", x=780, y=650, s=.75, flip=True, c="#6a5a4a")], time="night", fx=["snow"], bubble={"text": "DOGLOOS", "x": 640, "y": 230}, focus=640))
sc("There are football matches on the ice, sled races, and songs. Shackleton knows boredom is as dangerous as the cold.",
   V("ice", [YOU(440, 650, 1, face="happy", pose="run"), MAN(800, 650, 1, face="happy", pose="cheer")], time="dawn", focus=620))
sc("And all the time, the ice is carrying you north, hundreds of miles, away from land.",
   V("plain", [I("raw", svg=MAP), I("raw", svg='<path d="M700 560 Q680 470 640 420" stroke="#b8322a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>')], color="#2f4a6a", focus=640))
sc("Then, in spring, the ice starts to move. Huge plates grind against each other, and pile up into jagged ridges.",
   V("ice", [I("ridge", x=420, y=620, s=.85, n=6, grow=True, growDur=3), I("ridge", x=900, y=630, s=.8, n=5, grow=True, growAt=1, growDur=3)], time="grey", shakeAt=1.5, focus=640))
sc("The men can hear it, day and night. Groaning, booming, like a train crashing in the distance.",
   V("below", [YOU(640, 640, 1.1, face="worry")], fx=["dark"], shakeAt=1, bubble={"text": "BOOM", "x": 900, "y": 200, "at": 1}, focus=640))

ch("OCT 27  ·  4 PM  ·  THE PRESSURE", "Oct 27, 4 PM: The pressure")
sc("October twenty-seventh, 1915. It's a clear, sunny day, and bitterly cold. Minus twenty-two degrees Celsius.",
   V("ice", [END(640, 470, .85, broken=1, tilt=6)], time="day", badge=["OCT 27, 1915", "MORNING"], focus=640))
sc("For three days, the ice has been squeezing the ship. Her timbers crack like gunshots. Water pours in.",
   V("ice", [END(640, 470, .85, broken=1, tilt=8), I("ridge", x=330, y=575, s=.7, n=4), I("ridge", x=950, y=575, s=.7, n=4)], time="day", shakeAt=.6, bubble={"text": "CRACK!", "x": 640, "y": 120, "at": .6}, focus=640))
sc("Men work the pumps in shifts, day and night. But the water rises faster than they can pump.",
   V("below", [YOU(480, 640, 1, face="stern", pose="hold"), MCNISH(780, 640, 1, face="worry", pose="hold"), I("raw", svg='<rect y="640" width="1280" height="80" fill="#2f5468" opacity=".8"/>')], fx=["dark"], focus=640))
sc("The ship's carpenter, Harry McNish, builds a wall in the stern, to hold back the water. It doesn't hold.",
   V("below", [MCNISH(640, 640, 1.1, face="stern", pose="hold")], fx=["dark"], bubble={"text": "HOLD!", "x": 640, "y": 200}, focus=640))
sc("Four in the afternoon. The ice attacks again. The stern is lifted out of the ice. The rudder and sternpost are torn away.",
   V("ice", [END(640, 470, .85, broken=1, tilt=-14, tiltDur=2), I("ridge", x=640, y=580, s=.8, n=10)], time="day", badge=BD("OCT 27, 1915", "4 PM"), shakeAt=.8, focus=640))
sc("Shackleton later wrote that the ice was simply annihilating the ship.",
   V("ice", [SHACK(640, 650, 1.15, face="sad")], time="dusk", focus=640))
sc("So here's your choice. Stay with the ship, the only shelter for a thousand miles. Or step out onto the ice.",
   V("ice", [YOU(640, 650, 1.05, face="worry"), END(980, 470, .5, broken=1, tilt=-12)], time="dusk", bubble={"text": "STAY?", "x": 360, "y": 230}, bubble2={"text": "THE ICE?", "x": 900, "y": 200, "at": "@step", "tail": "right"}, focus=640))

ch("OCT 27  ·  5 PM  ·  ABANDON SHIP", "Oct 27, 5 PM: Abandon ship")
sc("Five in the afternoon. Shackleton gives the order. All hands onto the ice.",
   V("ice", [SHACK(560, 650, 1.1, face="stern", pose="point")], time="dusk", badge=BD("OCT 27, 1915", "5 PM"), bubble={"text": "ALL OUT!", "x": 560, "y": 210}, focus=640))
sc("The fires are put out, so the boiler won't explode. The men lower boats, tents, food and dogs onto the floe.",
   V("ice", [I("boat", x=420, y=630, s=1), I("tent", x=780, y=640, s=.8), I("dog", x=1040, y=650, s=.6)], time="dusk", focus=640))
sc("Then comes the rule. Each man keeps only what he needs to survive, plus two pounds of personal things.",
   V("ice", [SHACK(640, 650, 1.1, face="stern")], time="dusk", bubble={"text": "2 POUNDS.", "x": 640, "y": 210}, focus=640))
sc("Letters. Photos. A diary. A pocket knife. What do you take?",
   V("plain", [YOU(640, 640, 1.1, face="worry", pose="hold")], color="#3a4a5a", bubble={"text": "WHAT DO I KEEP?", "x": 640, "y": 210}, focus=640))
sc("Shackleton shows the way. He takes out a handful of gold coins, and drops them in the snow.",
   V("ice", [SHACK(560, 650, 1.1, face="calm"), I("coins", x=820, y=650, n=6)], time="dusk", focus=660))
sc("He tears a few pages out of a Bible the Queen gave him, and leaves the rest of the book behind.",
   V("ice", [SHACK(640, 650, 1.1, face="sad", pose="hold")], time="dusk", fx=["snow"], focus=640))
sc("But one thing is allowed, even though it weighs much more than two pounds. Leonard Hussey's banjo.",
   V("ice", [HUSSEY(520, 650, 1.05, face="happy"), I("banjo", x=820, y=520, s=.9)], time="dusk", bubble={"text": "THE BANJO?", "x": 520, "y": 210}, focus=640))
sc("A banjo, on a sheet of floating ice? Shackleton insists. He says it's food for the mind. Remember that banjo.",
   V("ice", [I("banjo", x=640, y=420, s=1.4, r=-20), I("text", text="FOOD FOR THE MIND", fs=56, y=640, at="@food")], time="dusk", focus=640))

ch("OCT 27  ·  MIDNIGHT  ·  THE CRACK", "Oct 27, midnight: The crack")
sc("Seven in the evening. The floe you've camped on starts to split. Everything must be dragged to a bigger one.",
   V("ice", [YOU(440, 650, 1, face="shock", pose="hold"), MAN(700, 650, 1, face="worry", pose="hold"), I("crack", y=600, at=.5, w=20)], time="dusk", badge=BD("OCT 27, 1915", "7 PM"), focus=600))
sc("By eight, the tents are up. Thin canvas, on bare ice. No floor. The temperature falls to minus twenty-seven.",
   V("ice", [I("tent", x=420, y=640, s=.9), I("tent", x=760, y=640, s=.9, c="#d8ccb0"), I("text", text="-27°C", fs=90, y=200, c="#fff", at="@temperature")], time="night", fx=["snow"], badge=BD("OCT 27, 1915", "8 PM"), focus=600))
sc("There aren't enough good sleeping bags. Men draw lots for the warm reindeer-fur ones.",
   V("ice", [YOU(480, 650, 1, face="worry"), MAN(760, 650, 1, face="happy", pose="hold")], time="night", fx=["snow"], focus=620))
sc("Shackleton walks from tent to tent. He tells the men that if they keep working, and trust him, they will all get home.",
   V("ice", [SHACK(560, 650, 1.1, face="stern", pose="point"), I("tent", x=860, y=640, s=.9)], time="night", bubble={"text": "WE'LL ALL GET HOME", "x": 560, "y": 200}, focus=640))
sc("Midnight. A crack opens right through the camp. The men scramble to move tents and stores in the dark.",
   V("ice", [I("tent", x=360, y=640, s=.8), I("crack", y=610, at=.3, w=26), YOU(820, 650, 1, face="shock", pose="run")], time="night", badge=BD("OCT 28, 1915", "MIDNIGHT"), shakeAt=.3, focus=640))
sc("Out in the darkness, the ship's last electric light is still burning. Then, near dawn, it goes out.",
   V("ice", [END(640, 470, .7, broken=2, tilt=-14, lights=True)], time="night", fx=["snow"], cam="zoom", zoomAt=.5, cx=640, cy=430, focus=640))
sc("Twenty-four hours ago, you had a ship. Now you live on a sheet of drifting ice.",
   V("ice", [YOU(640, 650, 1.1, face="sad")], time="dawn", fx=["snow"], badge=["OCT 28, 1915", "DAWN"], focus=640))

ch("NOV 21  ·  SHE'S GOING", "Nov 21: She's going")
sc("The men set up a new home on the ice. They call it Ocean Camp.",
   V("ice", [I("tent", x=320, y=640, s=.8), I("tent", x=560, y=640, s=.85, c="#d8ccb0"), I("tent", x=800, y=640, s=.8), I("dog", x=1040, y=650, s=.6)], time="day", badge=["NOV 1915", "OCEAN CAMP"], focus=640))
sc("Frank Hurley goes back into the wreck, strips to the waist, and dives into icy water, to rescue his photographs on glass plates.",
   V("below", [HURLEY(640, 660, 1.1, face="stern", pose="hold"), I("raw", svg='<rect y="560" width="1280" height="160" fill="#2f5468" opacity=".8"/>')], fx=["dark"], focus=640))
sc("He can't carry them all. With Shackleton, he picks about a hundred and twenty. The other four hundred or so are smashed, so he won't be tempted to go back.",
   V("black", [I("count", to=120, at=.3, dur=1.4, fs=140, y=330), I("text", text="PLATES KEPT", fs=60, y=460, c="#fff", at="@picks")], focus=640))
sc("November twenty-first, in the evening. Someone shouts. The Endurance is going down.",
   V("ice", [YOU(480, 650, 1, face="shock", pose="point"), END(940, 470, .55, broken=2, tilt=-16)], time="dusk", badge=["NOV 21, 1915", "EVENING"], focus=640))
sc("Her stern rises. And in a few minutes, she slides under the ice. Shackleton says just three words. She's going, boys.",
   V("ice", [END(640, 470, .8, broken=3, tilt=-20, sink=1, sinkAt=1.2, sinkDur=5)], time="dusk", bubble={"text": "SHE'S GOING, BOYS.", "x": 640, "y": 160, "at": "@three"}, focus=640))
sc("Now there's nothing on the horizon at all. Just ice, in every direction.",
   V("ice", [YOU(640, 650, 1.1, face="sad")], time="dusk", cam="out", focus=640))

ch("THE STOWAWAY", "The stowaway")
sc("Remember the stowaway? His name is Perce Blackborow. He's a young Welsh sailor, about twenty years old.",
   V("deck", [BLACK(640, 640, 1.15, face="worry")], time="day", badge=["1914", "BUENOS AIRES"], bubble={"text": "PERCE", "x": 640, "y": 210}, focus=640))
sc("He was turned down for the crew, so he hid in a locker. Three days out at sea, someone spotted his feet sticking out.",
   V("below", [I("raw", svg='<rect x="520" y="300" width="240" height="340" fill="#6b4a2e" stroke="#1a1a1a" stroke-width="5"/>'), BLACK(640, 640, .95, face="shock")], fx=["dark"], focus=640))
sc("Shackleton roared at him. Then he warned him. On these trips, if food runs out, the stowaway gets eaten first.",
   V("deck", [SHACK(500, 640, 1.15, face="stern", pose="point"), BLACK(800, 640, 1, face="shock")], time="day", bubble={"text": "YOU'RE FIRST!", "x": 500, "y": 200}, focus=640))
sc("It was a joke, mostly. Perce became the ship's steward. Now he's stranded on the ice with everybody else.",
   V("ice", [BLACK(640, 650, 1.1, face="calm")], time="grey", fx=["snow"], focus=640))
sc("His hardest days are still ahead. Keep an eye on him.",
   V("ice", [BLACK(640, 650, 1.1, face="worry")], time="grey", fx=["snow"], cam="in", focus=640))

ch("APRIL 1916  ·  THE BOATS", "April 1916: The boats")
sc("For five more months, the men camp on the drifting ice. Food runs low. They live on seal and penguin meat.",
   V("ice", [I("seal", x=420, y=650), I("penguin", x=760, y=650), I("penguin", x=880, y=650, s=.8, flip=True)], time="grey", badge=["EARLY 1916", "PATIENCE CAMP"], focus=640))
sc("April ninth, 1916. The floe under the camp breaks apart. It's time for the three lifeboats.",
   V("ice", [I("raw", svg=LEAD), I("boat", x=420, y=560, s=1.1), I("boat", x=840, y=575, s=1)], time="grey", badge=["APR 9, 1916", None], focus=640))
sc("Do you stay on the ice, or get in the boats? There's no choice now. Twenty-eight men squeeze into three open boats.",
   V("sea", [I("longboat", x=640, y=560, s=1.2, n=7, sail=False)], storm=1, time="grey", fx=["snow"], focus=640))
sc("For seven days, they row and sail between the floes. The spray freezes on their clothes. Almost nobody sleeps.",
   V("sea", [I("longboat", x=400, y=560, s=.8, n=6, sail=False), I("longboat", x=860, y=580, s=.75, n=6, sail=False)], storm=2, time="night", fx=["snow"], focus=640))
sc("Some men are close to collapse. Perce Blackborow's feet freeze in the wet boat. He can't feel them anymore.",
   V("sea", [BLACK(640, 660, 1.1, face="sad", shiver=1), I("longboat", x=640, y=700, s=1.4, n=0, sail=False)], storm=2, time="night", fx=["snow"], focus=640))
sc("April fifteenth. They land on Elephant Island. It's the first solid ground they've stood on in four hundred and ninety-seven days.",
   V("island", [YOU(640, 650, 1.1, face="happy", pose="cheer")], time="grey", fx=["snow"], badge=["APR 15, 1916", "ELEPHANT ISLAND"], bubble={"text": "LAND!", "x": 640, "y": 210}, focus=640))
sc("But Elephant Island is a rock at the edge of the map. No ship will ever come looking for you here.",
   V("plain", [I("raw", svg=MAP), I("raw", svg='<circle cx="560" cy="200" r="30" fill="none" stroke="#e8c14a" stroke-width="7"/>')], color="#2f4a6a", focus=600))

ch("APRIL 24  ·  THE JAMES CAIRD", "April 24: The James Caird")
sc("So Shackleton decides something insane. He'll take one lifeboat, and sail for help.",
   V("island", [SHACK(640, 650, 1.1, face="stern", pose="point")], time="grey", fx=["snow"], badge=["APR 24, 1916", "ELEPHANT ISLAND"], focus=640))
sc("The goal is South Georgia, the whaling island you left. Eight hundred miles away, across the stormiest ocean on Earth.",
   V("plain", [I("raw", svg=MAP), I("raw", svg=CAIRD), I("text", text="800 MILES", fs=70, y=360, c="#e8c14a", at="@Eight")], color="#2f4a6a", focus=780))
sc("The boat is the James Caird. Under seven meters long. McNish, the carpenter, builds a deck from wood and canvas.",
   V("island", [MCNISH(420, 650, 1, face="stern", pose="hold"), I("longboat", x=850, y=600, s=.85, n=0, name="JAMES CAIRD")], time="grey", fx=["snow"], focus=640))
sc("Here's your choice. Six men go in the boat. Twenty-two stay behind, under the cliffs, to wait.",
   V("island", [YOU(640, 650, 1.05, face="worry")], time="grey", fx=["snow"], bubble={"text": "THE BOAT?", "x": 360, "y": 230}, bubble2={"text": "STAY?", "x": 920, "y": 230, "at": "@stay", "tail": "right"}, focus=640))
sc("Shackleton picks his crew. The navigator Frank Worsley. Tom Crean. McNish. And sailors McCarthy and Vincent.",
   V("island", [WORS(380, 650, 1, face="stern"), SHACK(640, 650, 1.05, face="stern"), CREAN(900, 650, 1, face="calm")], time="grey", focus=640))
sc("For sixteen days, they're soaked, frozen and thrown around. Ice builds up on the boat, so heavy it could flip her. They crawl out and chip it off.",
   V("sea", [I("longboat", x=640, y=560, s=1.2, n=6, name="JAMES CAIRD")], storm=3, time="grey", fx=["snow", "spray"], focus=640))
sc("Worsley has to find a small island using a sextant and the sun. In sixteen days, he gets only a few clear sights of it.",
   V("sea", [WORS(640, 650, 1.1, face="stern", pose="point")], storm=2, time="grey", bubble={"text": "SUN!", "x": 640, "y": 200}, focus=640))
sc("One night, Shackleton sees a line of clear sky behind the boat. Then he realizes. It's not sky. It's the white crest of a gigantic wave.",
   V("sea", [I("longboat", x=640, y=580, s=.9, n=6), I("wave", dur=2.4)], storm=3, time="night", fx=["spray"], shakeAt=2.2, focus=640))
sc("The boat is buried in foam. They bail for their lives. And somehow, she stays afloat.",
   V("sea", [I("longboat", x=640, y=570, s=1.1, n=6, name="JAMES CAIRD")], storm=3, time="night", fx=["spray", "rain"], focus=640))
sc("May tenth. Through the mist, they see the black cliffs of South Georgia. They've made it.",
   V("island", [I("longboat", x=640, y=600, s=.9, n=6)], mount=True, time="grey", fx=["snow"], badge=["MAY 10, 1916", "SOUTH GEORGIA"], focus=640))

ch("MAY 20  ·  7 AM  ·  THE WHISTLE", "May 20, 7 AM: The whistle")
sc("But they've landed on the wrong side of the island. The whaling stations are on the other coast, across mountains no one has ever crossed.",
   V("island", [SHACK(520, 650, 1.05, face="worry"), WORS(780, 650, 1, face="worry")], mount=True, time="grey", fx=["snow"], focus=640))
sc("Shackleton, Worsley and Crean set off on foot. No tent. No sleeping bags. Screws from the boat stuck through their boots for grip.",
   V("island", [SHACK(400, 640, 1, pose="walk", face="stern"), WORS(640, 640, .95, pose="walk", face="stern"), CREAN(880, 640, .95, pose="walk", face="stern")], mount=True, time="day", fx=["snow"], badge=["MAY 19, 1916", "3 AM"], focus=640))
sc("At one point, on a steep slope in the dark, they sit down in a line, hold on to each other, and slide down the mountain.",
   V("plain", [I("raw", svg='<path d="M-20 160 L1300 640 L1300 720 L-20 720Z" fill="#f4f9fb" stroke="#1a1a1a" stroke-width="5"/>'), SHACK(520, 420, .8, pose="sit", face="shock", dx=300, dxDur=3), WORS(420, 384, .8, pose="sit", face="shock", dx=300, dxDur=3)], color="#1c2a44", focus=640))
sc("They walk for thirty-six hours. Then, at seven in the morning, they hear it. A steam whistle, calling the whalers to work.",
   V("island", [SHACK(640, 650, 1.1, face="happy")], time="dawn", badge=BD("MAY 20, 1916", "7 AM"), bubble={"text": "WHISTLE!", "x": 640, "y": 210}, focus=640))
sc("That afternoon, three filthy, bearded men stagger into Stromness whaling station. Children run away from them.",
   V("island", [I("raw", svg=STATION), SHACK(360, 650, 1, face="calm", pose="walk"), WORS(560, 650, .95, face="calm", pose="walk")], time="day", fx=["snow"], focus=600))
sc("The station manager has met Shackleton before. He doesn't recognize him. Then the man says, my name is Shackleton.",
   V("room", [P("sorlle", 460, 640, 1.05, face="shock"), SHACK(780, 640, 1.05, face="calm")], wall="#c8b08a", time="day", bubble={"text": "I'M SHACKLETON.", "x": 780, "y": 200}, focus=640))

ch("ELEPHANT ISLAND  ·  WAITING", "Elephant Island: Waiting")
sc("Back on Elephant Island, twenty-two men are waiting. Frank Wild is in charge.",
   V("island", [WILD(640, 650, 1.1, face="stern")], time="grey", fx=["snow"], badge=["WINTER 1916", "ELEPHANT ISLAND"], focus=640))
sc("They turn the two remaining boats upside down, on low stone walls, and squeeze underneath. It's dark, smoky, and wet.",
   V("island", [I("snug", x=640, y=650, s=1.1, smoke=True)], time="grey", fx=["snow"], focus=640))
sc("In June, inside that hut, the two doctors operate on Perce Blackborow's frozen foot. They remove his toes. He survives.",
   V("below", [BLACK(500, 640, 1.05, face="sad", pose="sit"), MAN(800, 640, 1, face="stern", pose="hold"), I("candle", x=1000, y=560)], fx=["dark"], badge=["JUNE 15, 1916", None], focus=640))
sc("They eat penguins, seals and limpets. And every Saturday night, there's a concert. Hussey plays the banjo.",
   V("island", [HUSSEY(560, 650, 1.05, face="happy"), I("banjo", x=740, y=560, s=.7, r=-40), I("penguin", x=980, y=650)], time="night", fx=["snow"], badge=["WINTER 1916", "CAPE WILD"], focus=680))
sc("Every morning, Wild tells the men to pack their things. The Boss may come today.",
   V("island", [WILD(640, 650, 1.1, face="happy", pose="point")], time="dawn", bubble={"text": "THE BOSS MAY COME TODAY!", "x": 640, "y": 200}, focus=640))
sc("Weeks pass. Then months. Shackleton tries three different ships. Each time, the ice turns them back.",
   V("sea", [SHIP(640, 470, .7, funnel=True), I("ridge", x=640, y=590, s=.7, n=10)], time="grey", fx=["snow"], focus=640))
sc("August thirtieth, 1916. A small Chilean navy tug, the Yelcho, appears through the mist.",
   V("sea", [SHIP(640, 480, .7, masts=2, funnel=True, name="YELCHO")], time="grey", fx=["snow"], badge=["AUG 30, 1916", None], focus=640))
sc("Shackleton shouts from the boat. Is everyone all right? And the answer comes back. All safe. All well.",
   V("island", [I("boat", x=900, y=620, s=1), WILD(480, 650, 1.1, face="happy", pose="wave")], time="grey", bubble={"text": "ALL SAFE! ALL WELL!", "x": 480, "y": 200}, focus=640))

ch("2022  ·  FOUND", "2022: Found")
sc("And the Endurance? For more than a hundred years, she lay somewhere under the ice of the Weddell Sea.",
   V("underwater", [I("text", text="LOST", fs=110, y=300, at=.4)], badge=["1915-2022", None], focus=640))
sc("In March 2022, a search team aboard an icebreaker sent an underwater robot down, three thousand meters.",
   V("underwater", [I("rov", x=640, y=300, s=.9)], badge=["MARCH 2022", "WEDDELL SEA"], focus=640))
sc("There she was. Upright. Her name still across the stern. About four miles from the position Worsley wrote down in 1915.",
   V("underwater", [I("wreck", x=640, y=600, s=1, name="ENDURANCE", lightAt=0)], cam="zoom", zoomAt=1, cx=640, cy=520, focus=640))
sc("The navigator got it almost exactly right, with a sextant, on drifting ice. Today the wreck is protected. Nobody may touch it.",
   V("underwater", [I("wreck", x=640, y=600, s=.9, name="ENDURANCE"), I("text", text="PROTECTED", fs=70, y=180, c="#e8c14a", at="@protected")], focus=640))

ch("THE ANSWER", "The answer")
sc("So, would you have survived?",
   V("ice", [YOU(640, 650, 1.1, face="look")], time="grey", fx=["snow"], badge=["1915", "WEDDELL SEA"], focus=640))
sc("Twenty-eight men sailed into the Weddell Sea. Twenty-eight came home. Not one man died.",
   V("black", [I("count", to=28, at=.4, dur=1.4, fs=170, y=330), I("text", text="ALL CAME HOME", fs=64, y=480, c="#e8c14a", at="@home")], focus=640))
sc("On the other side of Antarctica, a second team was laying supplies for them. Three of those men died.",
   V("ice", [MAN(640, 650, 1, face="sad")], time="grey", fx=["snow", "sepia"], badge=["1915-1917", "ROSS SEA"], focus=640))
sc("Remember the two pounds? The men who lived didn't save their treasures. They saved each other, and their spirits.",
   V("plain", [I("text", text="2 POUNDS", fs=110, y=330, at=.3)], color="#2f4a6a", focus=640))
sc("And Hussey's banjo made it all the way home. Today it's in a museum in London.",
   V("room", [I("banjo", x=640, y=440, s=1.2, r=-15)], wall="#3a4a5a", time="day", badge=["TODAY", "LONDON"], focus=640))
sc("To survive, you'd have needed a strong body, a navigator who didn't miss, and a leader who refused to leave anyone behind.",
   V("ice", [SHACK(500, 650, 1.05, face="stern"), YOU(780, 650, 1, face="stern")], time="dawn", badge=["1915", "WEDDELL SEA"], focus=640))
sc("Which choice would you have made? The boat, or the island? Tell me in the comments. And subscribe, for a new true story every day.",
   V("island", [YOU(640, 650, 1.05, face="look")], time="dusk", fx=["snow"], badge=["1916", "ELEPHANT ISLAND"], bubble={"text": "THE BOAT?", "x": 330, "y": 230}, bubble2={"text": "THE ISLAND?", "x": 960, "y": 280, "at": 2.0, "tail": "right"}, focus=640))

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
PLIM = lambda x, y=640, s=1, **kw: P("plimsoll", x, y, s, **kw)
OWNER = lambda x, y=640, s=1, **kw: P("owner76", x, y, s, **kw)
TAR = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, **kw)
HULL = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-20" y="80" width="1320" height="420" fill="#1e1e22"/><rect x="-20" y="80" width="1320" height="40" fill="#b8322a"/></g>'
        '<rect x="-20" y="500" width="1320" height="240" fill="#2f5468"/><path d="M-20 500 Q160 490 320 500 T640 500 T960 500 T1280 500" stroke="#9cc0d8" stroke-width="6" fill="none"/>')
CARGO = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M170 430 L1110 430 L1060 560 L230 560Z" fill="#1e1e22"/><path d="M215 520 L1075 520 L1060 560 L230 560Z" fill="#b8322a"/>'
         '<rect x="900" y="330" width="130" height="100" fill="#f3efe6"/><rect x="940" y="290" width="50" height="40" fill="#f3efe6"/>'
         + ''.join(f'<rect x="{x}" y="{y}" width="80" height="36" fill="{c}"/>' for x, y, c in [(260,394,"#2f5d8c"),(340,394,"#e0662a"),(420,394,"#556b2f"),(500,394,"#2f5d8c"),(580,394,"#b8322a"),(660,394,"#e0b021"),(740,394,"#556b2f"),(820,394,"#2f5d8c"),(300,358,"#e0662a"),(380,358,"#b8322a"),(460,358,"#2f5d8c"),(540,358,"#556b2f"),(620,358,"#e0662a"),(700,358,"#2f5d8c"),(780,358,"#e0b021")]) +
         '</g><g stroke="#f3efe6" stroke-width="4" fill="none"><circle cx="640" cy="490" r="18"/><path d="M612 490 L668 490"/></g>')
shorts = [
 # 0 cut: "you" + exact number, POV choice (2 pounds)
 {"label": "2 POUNDS", "footer": FS, "title": "Your Ship Is Being Crushed by Ice. You Can Keep 2 Pounds #Shorts",
  "description": "October 27, 1915: the Antarctic ice is crushing Shackleton's ship Endurance. Each man may keep two pounds of belongings. What do you take? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shackleton #Shorts" + SUB,
  "blocks": [B("What do you take?", "Letters. Photos. A diary."),
             B("October 1915. Your ship, the Endurance, is trapped in the Antarctic ice, and the ice is crushing it.", "Four in the afternoon. The ice attacks"),
             B("Five in the afternoon. Shackleton orders everyone out, onto the ice.", "Five in the afternoon. Shackleton"),
             B("You can keep what you need to survive, plus two pounds of personal things. Less than a kilo.", "Then comes the rule."),
             B("Shackleton drops his gold coins in the snow. But he lets one man keep a heavy banjo, as food for the mind.", "Shackleton shows the way.", fx=700),
             B("All twenty-eight men survived. So, before the ice takes your ship,", "Twenty-eight men sailed into")]},
 # 1 standalone (cartoon): copies the revolving-door formula ("Why every X has Y")
 {"label": "THE LINE", "title": "Why Every Ship Has This Strange Circle Painted on Its Side #Shorts", "footer": FS, "standalone": True, "style": "cartoon",
  "description": "The circle with a line through it on every cargo ship is the Plimsoll line, and it exists because of the 'coffin ships' of the 1870s. Newest full story: {LONG_URL}" + TAIL + " Sources: Royal Museums Greenwich; Encyclopaedia Britannica; Wikipedia, \"Samuel Plimsoll\".\n\n#History #Ships #Sea #Shorts" + SUB,
  "blocks": [B("the Plimsoll line.", v=V("plain", [I("raw", svg=HULL), I("plimsoll", x=560, y=330, s=1, at=.2)], color="#1e1e22", focus=600)),
             B("Almost every cargo ship has a circle with a line through it, painted on its side.",
               v=V("sea", [I("raw", svg=CARGO)], time="day", cam="zoom", zoomAt=.8, cx=640, cy=490, focus=640)),
             B("In the 1800s, sailors talked about coffin ships. Owners overloaded old ships, and insured them for more than they were worth.",
               v=V("london", [OWNER(520, 640, 1.05, face="happy"), I("paper", x=760, y=330, s=.8, title="INSURED", sub="£££", at=.6, fs=40)], time="grey", focus=640)),
             B("If the ship sank, the owner got paid. Sailors who refused to board could go to prison.",
               v=V("harbor", [TAR(500, 640, 1, face="shock"), I("text", text="PRISON", fs=90, y=220, c="#e8c14a", at="@prison")], time="grey", castle=False, focus=560)),
             B("So a politician, Samuel Plimsoll, shook his fist in Parliament, and called members villains.",
               v=V("room", [PLIM(640, 640, 1.15, face="stern", pose="point")], wall="#5a3a2a", time="day", badge=["1875", "LONDON"], bubble={"text": "VILLAINS!", "x": 640, "y": 190}, focus=640)),
             B("In 1876, a new law forced British ships to carry a mark. Load her until the water touches it, and no deeper. It's called",
               v=V("plain", [I("raw", svg=HULL), I("plimsoll", x=560, y=330, s=1, at=.3)], color="#1e1e22", badge=["1876", None], focus=600))]},
 # 2 cut: "you" + boat + distance, POV choice
 {"label": "800 MILES", "footer": FS, "title": "You Have a 7-Meter Boat and 800 Miles of the Worst Sea on Earth #Shorts",
  "description": "April 1916: stranded on Elephant Island, Shackleton takes one small lifeboat across the Southern Ocean to get help. Would you get in? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shackleton #Shorts" + SUB,
  "blocks": [B("get in the boat?", "Here's your choice. Six men go in the boat."),
             B("1916. Your ship has been crushed by Antarctic ice. Twenty-eight men are stranded on a rock called Elephant Island.", "April fifteenth. They land on Elephant Island."),
             B("No ship will ever look for you here. So Shackleton will take one lifeboat, eight hundred miles, to get help.", "So Shackleton decides something insane."),
             B("The boat is under seven meters long. Ice builds up on it so fast it could flip.", "For sixteen days, they're soaked"),
             B("One night, a wave so huge Shackleton mistakes it for clear sky buries the boat.", "One night, Shackleton sees a line"),
             B("They made it, and every man was saved. But would you", "May tenth. Through the mist")]},
 # 3 standalone (AI images, style test) -> built separately in /home/claude/ep_x
 # 4 cut: strange object (the banjo)
 {"label": "THE BANJO", "footer": FS, "title": "Shackleton Threw Away His Gold but Saved a Banjo #Shorts",
  "description": "When the ice crushed the Endurance in 1915, each man could keep two pounds of belongings. Shackleton dropped his gold coins in the snow, but saved Leonard Hussey's banjo. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shackleton #Antarctica #Shorts" + SUB,
  "blocks": [B("a banjo.", v=V("ice", [I("banjo", x=640, y=420, s=1.4, r=-20)], time="dusk", focus=640)),
             B("1915. Shackleton's ship is crushed by the Antarctic ice. Twenty-eight men must live on the frozen sea.", "Four in the afternoon. The ice attacks"),
             B("Each man can keep just two pounds of personal things. Shackleton drops his own gold coins in the snow.", "Shackleton shows the way.", fx=700),
             B("But he makes one exception, much heavier than two pounds. Leonard Hussey's banjo. He calls it food for the mind.", "But one thing is allowed", fx=670),
             B("For ten months, on the ice and on a frozen island, Hussey plays it on Saturday nights.", "They eat penguins, seals"),
             B("Every man survived. And today, in a London museum, you can still see the thing Shackleton chose over gold:", "And Hussey's banjo made it")]},
 # 5 cut: parallel person (the stowaway)
 {"label": "THE STOWAWAY", "footer": FS, "title": "The Stowaway Shackleton Said Would Be Eaten First #Shorts",
  "description": "Perce Blackborow stowed away on Shackleton's Endurance in 1914. Then the ship was crushed by the Antarctic ice. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shackleton #Endurance #Shorts" + SUB,
  "blocks": [B("eaten first.", "Shackleton roared at him.", fx=640),
             B("1914. A young Welsh sailor, Perce Blackborow, is turned down for Shackleton's Antarctic expedition. So he hides in a locker.", "He was turned down for the crew"),
             B("He becomes the steward. Then the ice crushes the ship, and he's stranded with everyone else.", "It was a joke, mostly."),
             B("In the open lifeboats, his feet freeze. On Elephant Island, the doctors remove his toes, inside a hut made of two upturned boats.", "In June, inside that hut"),
             B("He survived, and lived the rest of his life in Wales. Not bad, for the stowaway who was supposed to be", "Perce became the ship's steward")]},
]

EP = {
 "slug": "endurance-1915",
 "title": "24 Hours on the Endurance, 1915",
 "title_yt": "24 Hours on the Endurance, 1915: Would You Have Survived?",
 "description": "October 27, 1915. You're one of 28 men on Shackleton's ship Endurance, trapped for nine months in the Antarctic pack ice of the Weddell Sea. Now the ice is crushing her. You may keep two pounds of belongings. Then comes the ice camp, the open boats, Elephant Island and an 800-mile voyage in a lifeboat. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Ernest Shackleton, \"South\" (1919); Royal Geographical Society, Endurance expedition timeline; Explorersweb, \"Loss of the Endurance, October 27, 1915\"; Scott Polar Research Institute, biography of Perce Blackborow; State Library of New South Wales, Frank Hurley collection; National Oceanography Centre and Falklands Maritime Heritage Trust on the 2022 discovery; Royal Museums Greenwich on Hussey's banjo; Wikipedia, \"Imperial Trans-Antarctic Expedition\".\n\nAccounts differ on some details (exact distances, the number of Hurley's glass plates, the wording of quotes). The famous \"Men wanted\" newspaper ad has never been found, and most historians think it is a legend. The main character is fictional; the ship and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #Shackleton",
 "tags": ["shackleton", "endurance", "endurance shipwreck", "antarctica", "1915", "weddell sea", "elephant island", "james caird", "survival story", "would you survive", "history", "pov history", "animated history", "true story", "shipwreck"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "TRAPPED\nIN THE ICE",
 "thumb_scene": find("Four in the afternoon. The ice attacks"),
 "thumb_t": 3.0, "thumb_dx": 340,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON THE ENDURANCE", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
YOU = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, **kw)                       # "you": red knit cap, beard
BRIGGS = lambda x, y=640, s=1, **kw: P("johnsen", x, y, s, look={"hair": "#3a2a1c", "coat": "#1d2f4f"}, **kw)
SARAH = lambda x, y=640, s=1, **kw: P("wife76", x, y, s, **kw)
SOPHIA = lambda x, y=640, s=.62, **kw: P("child57", x, y, s, **kw)
MATE = lambda x, y=640, s=1, **kw: P("cummins", x, y, s, **kw)                    # Albert Richardson, first mate
CREW = lambda x, y=640, s=1, **kw: P("sailor", x, y, s, **kw)
MORE = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, **kw)                    # Capt. David Morehouse
DEVEAU = lambda x, y=640, s=1, **kw: P("bulkeley", x, y, s, **kw)                 # Oliver Deveau
FLOOD = lambda x, y=640, s=1, **kw: P("plimsoll", x, y, s, look={"coat": "#3a2a3a"}, **kw)
DOYLE = lambda x, y=640, s=1, **kw: P("engineer56", x, y, s, look={"glasses": 0, "hair": "#5a3a22", "coat": "#3a4a3a"}, **kw)
PARKER = lambda x, y=640, s=1, **kw: P("owner76", x, y, s, **kw)
def MC(x=640, y=470, s=.85, **kw):   # the Mary Celeste: two-masted brigantine
    d = {"k": "ship", "x": x, "y": y, "s": s, "masts": 2, "waterY": y + 46 * s}; d.update(kw); return d
BD = lambda d, h=None: [d, h]
def SHIP(x=640, y=470, s=1, **kw):
    d = {"k": "ship", "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
ISLE = '<path d="M820 434 Q900 372 980 388 Q1060 360 1150 434Z" fill="#5a7a4a" stroke="#1a1a1a" stroke-width="4"/>'
MAP = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-20 80 L180 90 Q230 200 190 300 Q160 420 210 520 L-20 560Z" fill="#c9b88a"/>'
       '<path d="M1300 120 L1120 140 Q1060 220 1100 300 L1050 360 Q1080 420 1300 440Z" fill="#c9b88a"/>'
       '<circle cx="740" cy="330" r="10" fill="#5a7a4a"/><circle cx="780" cy="350" r="8" fill="#5a7a4a"/><circle cx="800" cy="372" r="11" fill="#5a7a4a"/></g>'
       '<text x="30" y="330" font-size="28" font-weight="bold" fill="#2a2018">NEW YORK</text>'
       '<text x="690" y="300" font-size="28" font-weight="bold" fill="#f3efe6">AZORES</text>'
       '<text x="1050" y="350" font-size="24" font-weight="bold" fill="#2a2018">GIBRALTAR</text>'
       '<text x="380" y="560" font-size="40" font-weight="bold" fill="#9cc0d8">ATLANTIC</text>')
ROUTE = '<path d="M200 300 Q480 260 800 370" stroke="#b8322a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
DRIFT = '<path d="M800 372 Q900 320 980 300" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="14 10"/><circle cx="985" cy="298" r="12" fill="#e8c14a" stroke="#1a1a1a" stroke-width="3"/>'
PUMP = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="560" y="300" width="60" height="300" fill="#6b4226"/><rect x="545" y="285" width="90" height="26" fill="#3a3a3e"/>'
        '<path d="M620 330 L760 270" stroke="#3a3a3e" stroke-width="12"/><circle cx="560" cy="330" r="10" fill="#d9b44a"/></g>')
PUMP_APART = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="560" y="420" width="60" height="180" fill="#6b4226"/>'
              '<rect x="760" y="590" width="200" height="28" fill="#6b4226" transform="rotate(-6 860 600)"/><rect x="420" y="596" width="90" height="24" fill="#3a3a3e"/>'
              '<path d="M980 600 L1120 560" stroke="#3a3a3e" stroke-width="12"/><circle cx="700" cy="612" r="12" fill="#d9b44a"/><circle cx="730" cy="606" r="8" fill="#9a9a9a"/></g>')
ROD = ('<g stroke="#1a1a1a" stroke-width="4"><rect x="300" y="300" width="680" height="22" fill="#8a6a44"/>'
       + ''.join(f'<path d="M{340 + i * 60} 300 L{340 + i * 60} 322" stroke-width="3"/>' for i in range(11)) +
       '<rect x="300" y="300" width="200" height="22" fill="#2f5468" opacity=".8"/></g>')
HOLDWATER = '<rect y="600" width="1280" height="120" fill="#2f5468" opacity=".8"/>'
CABIN = '<rect x="980" y="180" width="160" height="120" fill="#9cc0d8" stroke="#1a1a1a" stroke-width="5"/><path d="M1060 180 L1060 300 M980 240 L1140 240" stroke="#1a1a1a" stroke-width="4"/>'
MELODEON = ('<g stroke="#1a1a1a" stroke-width="4"><rect x="-90" y="-110" width="180" height="110" fill="#5a3418"/><rect x="-80" y="-60" width="160" height="22" fill="#f3efe6"/>'
            + ''.join(f'<rect x="{-76 + i * 20}" y="-60" width="10" height="13" fill="#1a1a1a" stroke-width="1"/>' for i in range(8)) + '</g>')
TOYS = ('<g stroke="#1a1a1a" stroke-width="4"><rect x="-60" y="-50" width="50" height="50" fill="#b8322a"/><text x="-35" y="-14" text-anchor="middle" font-size="30" font-weight="bold" fill="#f3efe6" stroke="none">A</text>'
        '<circle cx="40" cy="-26" r="26" fill="#2f5d8c"/><path d="M14 -26 L66 -26" stroke="#f3efe6"/></g>')
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
CHEST = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-90" y="-80" width="180" height="80" fill="#6b4226"/><path d="M-90 -50 L90 -50" stroke="#3a2a1a"/><rect x="-14" y="-60" width="28" height="24" fill="#d9b44a"/></g>'
SWORD = '<g transform="rotate(-25)" stroke="#1a1a1a" stroke-width="4"><rect x="-6" y="-260" width="12" height="230" fill="#d8d8e0"/><rect x="-40" y="-34" width="80" height="12" fill="#d9b44a"/><rect x="-7" y="-22" width="14" height="50" fill="#5a3418"/></g>'
ROCK = '<path d="M700 470 L860 220 Q900 190 940 230 L1240 470Z" fill="#8a8a7a" stroke="#1a1a1a" stroke-width="5"/>'
SEAROPE = '<path d="M820 520 Q880 600 960 640 Q1040 670 1120 650" stroke="#7a5a3a" stroke-width="8" fill="none"/>'
NIGHTSEA = '<rect y="615" width="1280" height="110" fill="#1f3e5a" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#9cc0d8" stroke-width="5" fill="none"/>'
WATER = I("raw", svg=NIGHTSEA)
FLAME = ('<g opacity=".85"><path d="M100 600 Q300 420 520 560 Q700 380 900 560 Q1050 430 1200 600Z" fill="#5aa0e8"/>'
         '<path d="M180 600 Q340 500 520 590 Q700 470 880 590 Q1020 510 1120 600Z" fill="#cfe6ff"/></g>')

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

ch("", "Intro")
sc("Twenty-four hours from now, this ship will be sailing across the Atlantic with no one on board. Not one living soul.",
   V("sea", [MC(640, 470, .9, sails="set", dx=-80, dxDur=8)], time="grey", storm=1, badge=["NOV 25, 1872", "ATLANTIC"], focus=640))
sc("Her cargo will be untouched. There will be food for six months. Clothes still folded in the sea chests.",
   V("below", [I("raw", svg=at(CHEST, 440, 640, 1.1)), I("barrel", x=760, y=640, s=.9), I("barrel", x=900, y=640, s=.9), I("text", text="NOBODY", fs=110, y=260, at="@Clothes")], focus=640))
sc("And hanging over the side, a thick rope, trailing in the water. Remember that rope.",
   V("sea", [MC(520, 470, .9, sails="set"), I("raw", svg=SEAROPE), I("text", text="REMEMBER THE ROPE", fs=56, y=200, c="#fff", at="@Remember")], time="grey", focus=760))
sc("You're one of the ten people aboard. Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("deck", [YOU(640, 640, 1.1, face="worry")], time="grey", storm=1, focus=640))

ch("NOV 7  ·  NEW YORK", "Nov 7: New York")
sc("November seventh, 1872. New York. Your ship is the Mary Celeste, a small two-masted merchant ship called a brigantine.",
   V("harbor", [MC(640, 500, .8, sails="set", name="MARY CELESTE")], time="day", castle=False, badge=["NOV 7, 1872", "NEW YORK"], focus=640))
sc("In the hold, one thousand seven hundred and one barrels of alcohol, bound for Genoa, in Italy.",
   V("below", [I("barrel", x=300, y=650, s=.8), I("barrel", x=420, y=650, s=.8), I("barrel", x=860, y=650, s=.8), I("barrel", x=980, y=650, s=.8), I("count", to=1701, at=.3, dur=2, fs=130, y=300), I("text", text="BARRELS", fs=56, y=420, c="#fff", at="@barrels")], focus=640))
sc("Your captain is Benjamin Briggs, thirty-seven years old. A careful, religious man who doesn't even drink.",
   V("deck", [BRIGGS(640, 640, 1.15, face="calm")], time="day", bubble={"text": "CAPT. BRIGGS", "x": 640, "y": 200}, focus=640))
sc("And he's not traveling alone. His wife Sarah is on board, with their two-year-old daughter, Sophia.",
   V("deck", [BRIGGS(420, 640, 1.05, face="happy"), SARAH(680, 640, 1, face="happy"), SOPHIA(860, 640)], time="day", focus=640))
sc("They leave their seven-year-old son, Arthur, at home in Massachusetts, so he can go to school.",
   V("room", [SARAH(520, 640, 1, face="sad"), P("child57", 760, 640, .75, look={"dress": "#2f5d8c", "bonnet": None}, face="sad")], wall="#8a6a4a", time="day", badge=["1872", "MASSACHUSETTS"], focus=640))
sc("The crew is seven men. The first mate, Albert Richardson, is a steady, experienced sailor. Four of the deckhands are German.",
   V("deck", [MATE(380, 640, 1, face="stern"), CREW(640, 640, 1, face="calm"), YOU(900, 640, 1, face="calm")], time="day", badge=["NOV 7, 1872", "NEW YORK"], focus=640))
sc("Sailors whisper about this ship. She was launched in Nova Scotia as the Amazon. Her first captain fell ill on her first trip, and died.",
   V("plain", [I("paper", x=640, y=360, title="THE AMAZON", sub="Nova Scotia, 1861", at=.3, fs=44), I("text", text="UNLUCKY?", fs=80, y=640, c="#e8c14a", at="@died")], color="#2f4a6a", focus=640))
sc("Nearby is another ship, the Dei Gratia. Her captain, David Morehouse, may have known Briggs. Some accounts say they had dinner together, before the voyage.",
   V("saloon", [BRIGGS(440, 640, 1.05, face="happy"), MORE(820, 640, 1.05, face="happy"), I("table", x=630, y=500, w=260)], focus=640))
sc("So here's your first choice. A ship some call unlucky, a dangerous cargo, and the North Atlantic in winter. Do you sign on? You do. Briggs has a fine reputation.",
   V("harbor", [YOU(640, 650, 1.1, face="worry")], time="grey", castle=False, bubble={"text": "SIGN ON?", "x": 640, "y": 200}, focus=640))

ch("NOV 1872  ·  THE CROSSING", "Nov 1872: The crossing")
sc("The Mary Celeste leaves New York, and turns east, into the open Atlantic.",
   V("plain", [I("raw", svg=MAP), I("raw", svg=ROUTE)], color="#2f4a6a", badge=["NOV 1872", "ATLANTIC"], focus=480))
sc("The weather is rough. For days, strong winds and heavy seas. The decks are never dry.",
   V("sea", [MC(640, 470, .85, sails="set")], storm=2, time="grey", fx=["rain"], focus=640))
sc("Down in the captain's cabin, Sarah has brought a small organ called a melodeon, and her sewing things.",
   V("room", [SARAH(460, 640, 1.05, face="happy"), I("raw", svg=at(MELODEON, 800, 600, 1.2)), I("raw", svg=CABIN)], wall="#7a5a3a", time="day", focus=640))
sc("Sophia plays on the cabin floor while the ship rolls. It's a strange home for a little girl.",
   V("room", [SOPHIA(560, 640, .7, face="happy"), I("raw", svg=at(TOYS, 760, 640, 1.2))], wall="#7a5a3a", time="day", shakeAt=1, focus=640))
sc("In the hold, the barrels creak and groan. Alcohol is dangerous. If a barrel leaks, fumes can build up below deck.",
   V("below", [I("barrel", x=380, y=650, s=.9), I("barrel", x=520, y=650, s=.9), I("barrel", x=780, y=650, s=.9), I("raw", svg='<g opacity=".35"><circle cx="640" cy="420" r="160" fill="#9ad07a"/><circle cx="460" cy="360" r="110" fill="#9ad07a"/><circle cx="840" cy="380" r="120" fill="#9ad07a"/></g>')], bubble={"text": "FUMES?", "x": 640, "y": 200, "at": "@fumes"}, focus=640))
sc("Every day, a sailor drops a sounding rod down a pipe, into the bottom of the ship. The wet mark shows how much water is in the hold.",
   V("plain", [I("raw", svg=ROD), YOU(640, 700, .9, face="stern", pose="hold")], color="#5a3d26", focus=640))
sc("Every wooden ship leaks a little. The pumps keep her dry. As long as the pumps work, you're safe.",
   V("deck", [I("raw", svg=PUMP), YOU(380, 640, 1, face="calm", pose="hold")], time="grey", focus=560))

ch("NOV 24  ·  THE AZORES", "Nov 24: The Azores")
sc("November twenty-fourth. After seventeen days at sea, you reach the Azores, a group of islands in the middle of the Atlantic.",
   V("sea", [I("raw", svg=ISLE), MC(500, 480, .75, sails="set")], time="day", badge=["NOV 24, 1872", "THE AZORES"], focus=640))
sc("But something's wrong. Captain Briggs expected to see land days ago.",
   V("deck", [BRIGGS(640, 640, 1.1, face="worry")], time="grey", bubble={"text": "LAND? ALREADY?", "x": 640, "y": 200}, focus=640))
sc("Many researchers now think his chronometer, the clock used to work out a ship's position, was wrong. By more than a hundred miles.",
   V("plain", [I("count", to=120, at=.3, dur=1.6, fs=140, y=320, post=" MILES"), I("text", text="OFF COURSE", fs=60, y=460, c="#fff", at="@wrong")], color="#2f4a6a", focus=640))
sc("The weather turns again. Briggs changes course, to the north of Santa Maria, the nearest island. Maybe looking for shelter.",
   V("sea", [I("raw", svg=ISLE), MC(560, 480, .75, sails="set", dx=120, dxDur=6)], storm=2, time="grey", focus=640))
sc("That night, the little ship is battered by wind and waves.",
   V("sea", [MC(640, 470, .85, sails="set")], storm=3, time="night", fx=["rain", "spray"], badge=BD("NOV 24, 1872", "NIGHT"), focus=640))

ch("NOV 25  ·  8 AM  ·  THE LAST ENTRY", "Nov 25, 8 AM: The last entry")
sc("November twenty-fifth. Eight in the morning. The mate chalks a line on the log slate. The island of Santa Maria is six miles away.",
   V("plain", [I("paper", x=640, y=340, title="8 AM", sub="island 6 miles away", at=.3, fs=60)], color="#2b2f36", badge=BD("NOV 25, 1872", "8 AM"), focus=640))
sc("It is the last thing anyone on this ship will ever write.",
   V("black", [I("text", text="THE LAST ENTRY", fs=90, y=360, at=.3)], focus=640))
sc("What happens next, no one knows for sure. But the clues left on board tell a story.",
   V("deck", [YOU(640, 640, 1.1, face="look")], time="grey", storm=1, focus=640))
sc("One of the two pumps has been taken apart. Someone was trying to fix it. Fast.",
   V("deck", [I("raw", svg=PUMP_APART), MATE(300, 640, 1, face="worry", pose="hold")], time="grey", storm=1, bubble={"text": "FIX IT!", "x": 300, "y": 220}, focus=640))
sc("Maybe it was clogged. On an earlier voyage, this ship had carried coal. Coal dust can choke a pump.",
   V("plain", [I("raw", svg=PUMP), I("raw", svg='<g fill="#1e1e22">' + ''.join(f'<circle cx="{560 + (i * 37) % 70}" cy="{330 + (i * 53) % 260}" r="{6 + i % 4}"/>' for i in range(24)) + '</g>'), I("text", text="CLOGGED?", fs=80, y=200, c="#e8c14a", at="@clogged")], color="#5a3d26", focus=600))
sc("Without the pump, you can't tell how fast water is coming in. Maybe the sounding rod comes up wet, far too high.",
   V("plain", [I("raw", svg=ROD.replace('width="200" height="22" fill="#2f5468"', 'width="560" height="22" fill="#2f5468"')), YOU(640, 700, .9, face="shock", pose="hold")], color="#5a3d26", focus=640))
sc("Or maybe it's the alcohol. Some think fumes from leaking barrels went off in a sudden flash, and blew the hatches open.",
   V("below", [I("barrel", x=420, y=650, s=.9), I("barrel", x=840, y=650, s=.9), I("raw", svg=FLAME, **{"from": 1.0})], shakeAt=1.2, bubble={"text": "WHOOMPH!", "x": 640, "y": 200, "at": "@flash"}, focus=640))
sc("Either way, the captain has to decide, right now. Is the Mary Celeste sinking?",
   V("deck", [BRIGGS(640, 640, 1.15, face="worry")], time="grey", storm=2, bubble={"text": "SINKING?", "x": 640, "y": 200}, focus=640))
sc("Here's your choice. Stay on the ship, in a storm, with a cargo that might explode. Or get into the lifeboat, and row for the island.",
   V("deck", [YOU(640, 640, 1.1, face="worry")], time="grey", storm=2, bubble={"text": "STAY?", "x": 360, "y": 230}, bubble2={"text": "THE BOAT?", "x": 920, "y": 220, "at": "@lifeboat", "tail": "right"}, focus=640))

ch("NOV 25  ·  ABANDON SHIP", "Nov 25: Abandon ship")
sc("Briggs gives the order. Abandon ship.",
   V("deck", [BRIGGS(560, 640, 1.15, face="stern", pose="point")], time="grey", storm=2, badge=["NOV 25, 1872", "MORNING"], bubble={"text": "ABANDON SHIP!", "x": 560, "y": 200}, focus=600))
sc("There's only one lifeboat, a small open boat called a yawl. It sits on top of the main hatch.",
   V("deck", [I("boat", x=640, y=520, s=1.3), I("text", text="ONE BOAT", fs=80, y=230, c="#e8c14a", at="@one")], time="grey", storm=1, focus=640))
sc("The crew drags it to the side, and lowers it into the rough sea.",
   V("sea", [MC(500, 470, .85, sails="set"), I("boat", x=860, y=560, s=.9)], storm=2, time="grey", focus=680))
sc("Briggs grabs only what a captain needs to navigate. The chronometer. The sextant. The ship's papers.",
   V("room", [BRIGGS(520, 640, 1.1, face="stern", pose="hold"), I("raw", svg='<g stroke="#1a1a1a" stroke-width="4"><rect x="740" y="420" width="110" height="90" fill="#6b4226"/><circle cx="795" cy="465" r="30" fill="#f3efe6"/><path d="M900 520 L960 400 L1020 520Z" fill="#d9b44a"/></g>')], wall="#7a5a3a", time="grey", focus=680))
sc("Everything else stays behind. The sailors' clothes. Sarah's melodeon. Sophia's toys.",
   V("room", [I("raw", svg=at(CHEST, 300, 640, 1)), I("raw", svg=at(MELODEON, 640, 600, 1.2)), I("raw", svg=at(TOYS, 940, 640, 1.2))], wall="#7a5a3a", time="grey", focus=640))
sc("Sarah and little Sophia are lowered down. Ten people squeeze into one small boat.",
   V("sea", [I("longboat", x=640, y=580, s=1.1, n=8, sail=False), I("count", to=10, at=.5, dur=1, fs=120, y=220, post=" PEOPLE")], storm=2, time="grey", focus=640))
sc("Now, the rope. Some historians think Briggs tied the boat to the ship with a long line, so they could climb back on if she didn't sink.",
   V("sea", [MC(380, 470, .8, sails="set"), I("rope", x1=560, y1=480, x2=900, y2=560), I("longboat", x=980, y=570, s=.8, n=6, sail=False)], storm=1, time="grey", focus=700))
sc("A smart plan. The ship becomes a safety net. As long as the rope holds.",
   V("sea", [MC(380, 470, .8, sails="set"), I("rope", x1=560, y1=480, x2=900, y2=560), I("longboat", x=980, y=570, s=.8, n=6, sail=False)], storm=1, time="grey", bubble={"text": "HOLD ON!", "x": 980, "y": 260, "tail": "right"}, focus=700))
sc("But her sails are still partly set. The wind fills them. And the Mary Celeste starts to move.",
   V("sea", [MC(380, 470, .8, sails="set", dx=-140, dxDur=5), I("longboat", x=980, y=570, s=.8, n=6, sail=False)], storm=2, time="grey", fx=["wind"], focus=640))
sc("If the rope snapped, the boat was left behind, in the open Atlantic, while the ship sailed away on her own.",
   V("sea", [MC(380, 470, .8, sails="set", dx=-200, dxDur=6), I("rope", x1=560, y1=480, x2=900, y2=560, snapAt=1.6), I("longboat", x=980, y=570, s=.8, n=6, sail=False)], storm=2, time="grey", shakeAt=1.6, focus=640))
sc("The ten people in that boat were never seen again.",
   V("black", [I("text", text="NEVER SEEN AGAIN", fs=76, y=360, at=.4)], focus=640))

ch("DEC 4  ·  THE DEI GRATIA", "Dec 4: The Dei Gratia")
sc("Nine days later. December fourth, 1872. The Dei Gratia is sailing the same route, east of the Azores.",
   V("sea", [SHIP(640, 470, .8, masts=2, sails="set", name="DEI GRATIA")], time="day", badge=["DEC 4, 1872", "EAST OF THE AZORES"], focus=640))
sc("Captain Morehouse spots a sail on the horizon. A ship, moving strangely. Zigzagging, as if no one is steering.",
   V("sea", [MORE(380, 650, 1.05, face="worry", pose="point"), MC(920, 460, .45, sails="set", heel=8, heelDur=3)], time="day", focus=640))
sc("He watches her for a long time. No signals. Nobody at the wheel. Nobody on deck.",
   V("sea", [MC(640, 470, .8, sails="set")], time="day", cam="zoom", zoomAt=.4, cx=640, cy=420, bubble={"text": "HELLO?", "x": 640, "y": 140}, focus=640))
sc("Then he reads her name. The Mary Celeste. She left New York about a week before him.",
   V("sea", [MC(640, 470, 1, sails="set", name="MARY CELESTE")], time="day", cam="zoom", zoomAt=.4, cx=640, cy=500, focus=640))
sc("If you were on the Dei Gratia, would you go aboard? There could be disease, or mutineers, or something worse.",
   V("deck", [YOU(640, 640, 1.1, face="worry")], time="day", bubble={"text": "GO ABOARD?", "x": 640, "y": 200}, focus=640))
sc("First mate Oliver Deveau and a sailor, John Wright, row across, and climb aboard.",
   V("sea", [I("boat", x=500, y=580, s=1), DEVEAU(500, 560, .8, face="stern", pose="row"), MC(960, 470, .6, sails="set")], time="day", focus=640))
sc("Nobody. Not a single person. Anywhere.",
   V("deck", [DEVEAU(640, 640, 1.15, face="shock")], time="day", bubble={"text": "ANYONE?", "x": 640, "y": 200}, focus=640))
sc("There's water in the hold, about three and a half feet. A lot, but not nearly enough to sink her.",
   V("below", [I("raw", svg=HOLDWATER), DEVEAU(640, 660, 1, face="worry"), I("text", text="3.5 FEET", fs=90, y=230, c="#e8c14a", at="@three")], focus=640))
sc("The cargo is fine. The barrels are still in place. There's food and fresh water for six months.",
   V("below", [I("barrel", x=380, y=650, s=.9), I("barrel", x=520, y=650, s=.9), I("barrel", x=780, y=650, s=.9), I("barrel", x=920, y=650, s=.9), I("text", text="6 MONTHS OF FOOD", fs=64, y=240, c="#fff", at="@food")], focus=640))
sc("In the cabin, things are wet and scattered. There's a sword under the captain's bed. But no signs of a fight.",
   V("room", [I("raw", svg=at(SWORD, 640, 620, 1)), I("raw", svg=CABIN)], wall="#7a5a3a", time="day", focus=640))
sc("The lifeboat is gone. So are the chronometer, the sextant and the ship's register.",
   V("deck", [DEVEAU(400, 640, 1.05, face="stern", pose="point"), I("text", text="NO BOAT", fs=90, y=260, c="#e8c14a", at="@lifeboat")], time="day", focus=560))
sc("Deveau later told the court that the ship was perfectly seaworthy.",
   V("room", [DEVEAU(640, 640, 1.1, face="stern")], wall="#c8b08a", time="day", bubble={"text": "SHE WAS FINE.", "x": 640, "y": 200}, focus=640))
sc("Morehouse decides to split his small crew, and sail both ships to Gibraltar, hundreds of miles away. There could be a big salvage reward.",
   V("plain", [I("raw", svg=MAP), I("raw", svg='<path d="M985 300 Q1040 330 1080 340" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="14 10"/>')], color="#2f4a6a", focus=900))
sc("Three men sail the Mary Celeste through more storms. About a week later, they reach Gibraltar.",
   V("sea", [I("raw", svg=ROCK), MC(500, 480, .8, sails="set")], time="day", badge=["DEC 13, 1872", "GIBRALTAR"], focus=640))

ch("GIBRALTAR  ·  THE COURT", "Gibraltar: The court")
sc("In Gibraltar, the attorney general, Frederick Solly-Flood, has a very different idea.",
   V("room", [FLOOD(640, 640, 1.15, face="stern")], wall="#5a3a2a", time="day", badge=["1873", "GIBRALTAR"], focus=640))
sc("He suspects the crew got drunk on the alcohol, murdered the captain and his family, and escaped.",
   V("room", [FLOOD(560, 640, 1.1, face="stern", pose="point")], wall="#5a3a2a", time="day", bubble={"text": "MUTINY!", "x": 560, "y": 200}, focus=600))
sc("He points to stains on the sword, and marks on the ship's rail. Blood, he says.",
   V("room", [I("raw", svg=at(SWORD, 640, 620, 1)), I("text", text="BLOOD?", fs=100, y=220, c="#b8322a", at="@Blood")], wall="#5a3a2a", time="day", focus=640))
sc("But tests found no blood. And the alcohol was industrial. Nobody could have got drunk on it.",
   V("room", [FLOOD(640, 640, 1.1, face="shock")], wall="#5a3a2a", time="day", bubble={"text": "NO BLOOD.", "x": 640, "y": 200}, focus=640))
sc("He even suspected the rescuers. The court found no crime, but the Dei Gratia's crew got only a sixth of the ship's value.",
   V("room", [MORE(420, 640, 1.05, face="sad"), DEVEAU(700, 640, 1, face="sad"), I("text", text="1/6", fs=120, y=230, c="#e8c14a", at="@sixth")], wall="#5a3a2a", time="day", focus=560))
sc("The Mary Celeste sailed on to Genoa with a new crew, carrying the same cargo, and no answers.",
   V("sea", [MC(640, 470, .85, sails="set", dx=120, dxDur=6)], time="day", badge=["1873", None], focus=640))

ch("1884  ·  THE YOUNG DOCTOR", "1884: The young doctor")
sc("Now meet a young doctor in England. His name is Arthur Conan Doyle.",
   V("desk", [DOYLE(640, 640, 1.15, face="calm")], badge=["1884", "ENGLAND"], bubble={"text": "DR. DOYLE", "x": 640, "y": 200}, focus=640))
sc("He has already worked as a ship's doctor, on an Arctic whaler, and on a steamer to West Africa. He loves the sea. And a good mystery.",
   V("sea", [DOYLE(400, 650, 1.05, face="happy"), SHIP(900, 470, .55, masts=2, funnel=True)], time="day", focus=600))
sc("In 1884, a magazine publishes his story, told by a man who says he's the only survivor. Doyle calls the ship the Marie Celeste.",
   V("desk", [I("paper", x=640, y=360, title="MARIE CELESTE", sub="the survivor's statement", at=.4, fs=40), I("text", text="MARIE?", fs=70, y=640, c="#e8c14a", at="@Marie")], focus=640))
sc("It's pure fiction. But many readers believe it, and the newspapers argue about it.",
   V("london", [P("gent2", 480, 640, 1, face="shock", look={"hat": "top"}), P("woman57", 760, 640, 1, face="shock")], time="day", bubble={"text": "IS IT TRUE?", "x": 480, "y": 200}, focus=620))
sc("A few years later, Doyle invents a detective you might know. Sherlock Holmes.",
   V("plain", [I("text", text="SHERLOCK HOLMES", fs=80, y=360, at="@Sherlock")], color="#2a2a30", badge=["1887", None], focus=640))
sc("And thanks to his story, people still get the ship's name wrong, even today.",
   V("desk", [DOYLE(640, 640, 1.1, face="happy")], bubble={"text": "MARIE CELESTE", "x": 640, "y": 200}, focus=640))

ch("1885  ·  THE LAST VOYAGE", "1885: The last voyage")
sc("And the ship herself? After 1872, sailors called her cursed. She changed owners again and again.",
   V("harbor", [MC(640, 500, .8)], time="grey", castle=False, badge=["1873-1884", None], bubble={"text": "CURSED!", "x": 640, "y": 160}, focus=640))
sc("January 1885. Her new captain, Gilman Parker, sails her toward Haiti, with a cargo insured for thirty thousand dollars.",
   V("tropic", [PARKER(640, 640, 1.1, face="happy")], time="day", badge=["JAN 1885", "HAITI"], focus=640))
sc("On a clear day, he steers her straight onto a coral reef.",
   V("tropic", [MC(640, 470, .8, tilt=-10, tiltDur=1.5), I("rocks", x=640, y=560, n=6)], time="day", shakeAt=1.4, focus=640))
sc("It was insurance fraud. The cargo was mostly junk. Parker was put on trial, and died a poor man a few months later.",
   V("room", [PARKER(640, 640, 1.1, face="sad"), I("text", text="FRAUD", fs=110, y=220, c="#b8322a", at="@fraud")], wall="#5a3a2a", time="day", focus=640))
sc("In 2001, the novelist Clive Cussler said he had found her wreck on that reef. But tests showed some of the wood came from trees still growing years after she was lost.",
   V("underwater", [I("wreck", x=640, y=600, s=.9, name="?")], badge=["2001", "HAITI"], focus=640))

ch("TODAY  ·  THE THEORIES", "Today: The theories")
sc("So what really happened? For more than a hundred and fifty years, people have guessed.",
   V("plain", [I("text", text="WHAT HAPPENED?", fs=80, y=360, at=.3)], color="#2f4a6a", badge=["TODAY", None], focus=640))
sc("Sea monsters. Pirates. Even aliens. But pirates would have taken the cargo. And there was no sign of a fight.",
   V("sea", [MC(640, 470, .8, sails="set")], time="dusk", bubble={"text": "PIRATES?", "x": 360, "y": 200}, bubble2={"text": "MONSTERS?", "x": 940, "y": 220, "at": "@monsters", "tail": "right"}, focus=640))
sc("In 2006, a chemist at University College London, Andrea Sella, built a model of the hold, and set off a fumes explosion inside it.",
   V("office", [P("prof", 640, 640, 1.1, face="calm")], badge=["2006", "LONDON"], focus=640))
sc("It made a frightening wave of flame. But it left no burn marks at all. Scary enough to make anyone run.",
   V("below", [I("raw", svg=FLAME), I("barrel", x=420, y=650, s=.9), I("barrel", x=840, y=650, s=.9)], shakeAt=.6, focus=640))
sc("Other researchers point to the wrong clock, the storm, and the broken pump. A worried captain, close to land, who thought his ship was going down.",
   V("deck", [BRIGGS(640, 640, 1.1, face="worry")], time="grey", storm=2, badge=["NOV 25, 1872", "THE AZORES"], focus=640))
sc("An oceanographer checked the winds and currents. The empty ship could have sailed herself all the way to where she was found.",
   V("plain", [I("raw", svg=MAP), I("raw", svg=DRIFT)], color="#2f4a6a", badge=["TODAY", None], focus=880))
sc("Most historians agree on this much. The people left on purpose, in a hurry. And something went wrong in that little boat.",
   V("sea", [I("longboat", x=640, y=580, s=1, n=8, sail=False)], storm=2, time="grey", fx=["rain"], focus=640))

ch("THE ANSWER", "The answer")
sc("So, would you have survived?",
   V("deck", [YOU(640, 640, 1.1, face="look")], time="grey", badge=["1872", "ATLANTIC"], focus=640))
sc("If you had stayed on board, you would almost certainly have lived. The Mary Celeste sailed on by herself, for hundreds of miles.",
   V("sea", [MC(640, 470, .85, sails="set", dx=-100, dxDur=7)], time="day", focus=640))
sc("Everyone who got into the boat disappeared. Ten people. Including a two-year-old girl.",
   V("black", [I("count", to=10, at=.4, dur=1, fs=170, y=330), I("text", text="NEVER FOUND", fs=64, y=480, c="#e8c14a", at="@disappeared")], focus=640))
sc("Remember the rope? If it really was tied to that boat, one rope was all that connected them to safety.",
   V("sea", [MC(440, 470, .85, sails="set"), I("raw", svg=SEAROPE)], time="grey", cam="zoom", zoomAt=.6, cx=900, cy=600, focus=760))
sc("Back in Massachusetts, Arthur Briggs grew up without his parents or his little sister. He never found out what happened to them.",
   V("room", [P("child57", 640, 640, .8, look={"dress": "#2f5d8c", "bonnet": None}, face="sad")], wall="#8a6a4a", time="dusk", fx=["sepia"], focus=640))
sc("To survive, you'd have needed to stay with a ship that looked like she was sinking. Would you have trusted her?",
   V("deck", [YOU(640, 640, 1.1, face="stern")], time="grey", storm=2, focus=640))
sc("Which choice would you have made? The ship, or the boat? Tell me in the comments. And subscribe, for a new true story every day.",
   V("deck", [YOU(640, 640, 1.05, face="look")], time="dusk", bubble={"text": "THE SHIP?", "x": 330, "y": 230}, bubble2={"text": "THE BOAT?", "x": 960, "y": 230, "at": 2.0, "tail": "right"}, focus=640))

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
# Flannan Isles (standalone cartoon Short)
FROCK = ('<path d="M180 640 Q240 420 420 380 Q560 300 760 340 Q960 360 1100 470 Q1180 560 1180 640Z" fill="#5a5a52" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M300 420 Q500 330 760 350 Q900 360 1000 420" stroke="#6f8a4a" stroke-width="22" fill="none"/>')
KEEP1 = lambda x, y=640, s=1, **kw: P("sailor2", x, y, s, look={"coat": "#1f2c4a"}, **kw)
KEEP2 = lambda x, y=640, s=1, **kw: P("bulkeley", x, y, s, look={"coat": "#1f2c4a"}, **kw)
KEEP3 = lambda x, y=640, s=1, **kw: P("mcnish", x, y, s, look={"coat": "#1f2c4a"}, **kw)
MOORE = lambda x, y=640, s=1, **kw: P("blackb", x, y, s, look={"coat": "#1f2c4a"}, **kw)
RAIL = ('<g stroke="#1a1a1a" stroke-width="8" fill="none"><path d="M200 470 L1080 470"/>' + ''.join(f'<path d="M{240 + i * 110} 470 L{240 + i * 110} 560"/>' for i in range(8)) + '</g>')
RAIL_BENT = ('<g stroke="#1a1a1a" stroke-width="8" fill="none"><path d="M200 470 Q420 470 520 520 Q640 600 760 500 Q900 440 1080 470"/>'
             + ''.join(f'<path d="M{240 + i * 110} {470 + (60 if 3 <= i <= 5 else 0)} L{240 + i * 110 + (40 if 3 <= i <= 5 else 0)} 560"/>' for i in range(8)) + '</g>')
COATS = ('<g stroke="#1a1a1a" stroke-width="4"><path d="M700 260 L920 260" stroke-width="8"/>' +
         '<path d="M730 262 L712 460 L800 460 L782 262Z" fill="#e0b021"/>' +
         '<circle cx="840" cy="262" r="8" fill="#1a1a1a"/><circle cx="890" cy="262" r="8" fill="#1a1a1a"/></g>')
CLOCK = '<g stroke="#1a1a1a" stroke-width="5"><circle cx="0" cy="0" r="80" fill="#f3efe6"/><path d="M0 0 L0 -55 M0 0 L38 18" stroke-width="7"/><circle r="7" fill="#1a1a1a"/></g>'
shorts = [
 # 0 cut: POV "you must choose" (one boat for ten)
 {"label": "1 BOAT", "footer": FS, "rate": "+10%", "title": "You Have 1 Lifeboat for 10 People and Your Ship Isn't Sinking #Shorts",
  "description": "November 25, 1872: the crew of the Mary Celeste leave their ship in one small boat near the Azores. Nine days later the ship is found sailing on her own. Would you get in? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #MaryCeleste #Shorts" + SUB,
  "blocks": [B("do you get in the boat?", "Here's your choice. Stay on the ship"),
             B("November 1872. You're on the Mary Celeste, in the middle of the Atlantic, with ten people and a hold full of alcohol.", "In the hold, one thousand seven hundred"),
             B("One pump is broken. Water is coming in, and you can't tell how much.", "One of the two pumps"),
             B("There's one small lifeboat, and an island six miles away. The captain orders everyone off.", "There's only one lifeboat"),
             B("Nine days later, the ship is found sailing along just fine. Food for six months. Nobody aboard.", "Nobody. Not a single person."),
             B("The people in that boat were never seen again. Your ship isn't sinking. But it looks like it is. So,", "The ten people in that boat")]},
 # 1 standalone (AI images, style test): Mayday -> built separately in /home/claude/ep_x
 # 2 cut: object that decided fate (copies the ticket formula)
 {"label": "THE PUMP", "footer": FS, "rate": "+10%", "title": "A Broken Pump Decided If You Survived the Mary Celeste #Shorts",
  "description": "The Mary Celeste was found in 1872 sailing with nobody aboard. One of her two pumps had been taken apart. Many researchers think that pump is where the mystery began. Full story: {LONG_URL}" + TAIL + "\n\n#History #MaryCeleste #Mystery #Shorts" + SUB,
  "blocks": [B("a broken pump.", "One of the two pumps", fx=640),
             B("1872. The Mary Celeste is found drifting in the Atlantic. Food for six months. Not a single person aboard.", "He watches her for a long time."),
             B("But one of her two pumps has been taken apart.", "Maybe it was clogged."),
             B("Coal dust can clog a pump. And without a pump, you can't tell how fast your ship is filling with water.", "Without the pump, you can't tell"),
             B("Close to land, in a storm, the captain thinks she's sinking. Ten people climb into one small boat.", "Sarah and little Sophia are lowered"),
             B("They were never seen again. The ship sailed on by herself. The most famous ghost ship might have started with", "If you had stayed on board")]},
 # 3 standalone (cartoon): Flannan Isles, copies the "Found ..." formula
 {"label": "THE LIGHTHOUSE", "title": "Found on a Remote Island: A Lighthouse With No Keepers #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "December 26, 1900: the relief ship reaches the Flannan Isles lighthouse off Scotland and finds all three keepers gone. Newest full story: {LONG_URL}" + TAIL + " Sources: National Records of Scotland; Northern Lighthouse Board records; Royal Museums Greenwich.\n\n#History #Mystery #Scotland #Shorts" + SUB,
  "blocks": [B("the lighthouse was empty.",
               v=V("sea", [I("raw", svg=FROCK), I("lighthouse", x=760, y=420, s=.8)], time="grey", storm=1, focus=760)),
             B("December 1900. A tiny rock island off Scotland. Three men keep its lighthouse burning.",
               v=V("sea", [I("raw", svg=FROCK), I("lighthouse", x=760, y=420, s=.8), KEEP1(650, 670, .55, face="calm"), KEEP2(760, 680, .55, face="calm"), KEEP3(870, 670, .55, face="calm")], time="dusk", badge=["DEC 1900", "FLANNAN ISLES"], focus=760)),
             B("On the twenty-sixth, the supply ship arrives. No flag. Nobody waiting at the landing.",
               v=V("sea", [SHIP(640, 480, .75, masts=2, funnel=True, name="HESPERUS")], time="grey", storm=1, badge=["DEC 26, 1900", None], bubble={"text": "HELLO?", "x": 640, "y": 160}, focus=640)),
             B("Keeper Joseph Moore runs up. The lamp is clean and ready. The kitchen is tidy. Two of the coats are gone.",
               v=V("room", [MOORE(610, 640, 1.05, face="shock"), I("raw", svg=COATS)], wall="#c8b08a", time="grey", focus=740)),
             B("At the west landing, iron railings are twisted. A life buoy was torn away, a hundred and ten feet above the sea.",
               v=V("sea", [I("raw", svg=RAIL_BENT), I("text", text="110 FEET", fs=70, y=230, c="#e8c14a", at="@hundred")], time="grey", storm=2, fx=["spray"], focus=640)),
             B("Most think a giant wave swept them away. They were never found. And when Moore climbed up to the light,",
               v=V("sea", [I("wave", dur=2.6), I("raw", svg=FROCK), I("lighthouse", x=760, y=420, s=.8)], time="grey", storm=3, focus=760))]},
 # 4 cut: POV discovery
 {"label": "NOBODY", "footer": FS, "rate": "+10%", "title": "You Find a Ship With Food for 6 Months and Nobody Aboard #Shorts",
  "description": "December 4, 1872: sailors from the Dei Gratia board the Mary Celeste in the middle of the Atlantic. Everything is there except the people. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #MaryCeleste #Shorts" + SUB,
  "blocks": [B("nobody. Not a single person.", "Nobody. Not a single person."),
             B("December 1872. You're a sailor on the Dei Gratia, in the middle of the Atlantic. A ship is zigzagging, as if no one is steering.", "Captain Morehouse spots a sail", fx=440),
             B("It's the Mary Celeste. She left New York a week before you.", "Then he reads her name."),
             B("You row across. The cargo is untouched. Food and water for six months. Clothes still in the sea chests.", "The cargo is fine."),
             B("But the lifeboat is gone. So are the captain's sextant and his clock.", "The lifeboat is gone.", fx=500),
             B("Ten people sailed on her. None of them was ever found. You climb aboard, and there's", "First mate Oliver Deveau")]},
 # 5 cut: parallel person (Conan Doyle)
 {"label": "THE WRITER", "footer": FS, "rate": "+8%", "title": "The Sherlock Holmes Writer Who Invented a Ghost Ship Survivor #Shorts",
  "description": "In 1884 a young doctor named Arthur Conan Doyle published a story about the Mary Celeste, told by a survivor who never existed. Full story: {LONG_URL}" + TAIL + "\n\n#History #ConanDoyle #MaryCeleste #Shorts" + SUB,
  "blocks": [B("invented a survivor.", "In 1884, a magazine publishes his story"),
             B("1872. The ship Mary Celeste is found drifting in the Atlantic. Ten people gone. Nobody knows why.", "Nobody. Not a single person."),
             B("Twelve years later, a young English doctor who loves the sea writes a story about it, told by the only survivor.", "He has already worked as a ship's doctor", fx=460),
             B("It's pure fiction. He even gets the name wrong: Marie Celeste. But many readers believe it.", "It's pure fiction."),
             B("A few years later, that doctor creates Sherlock Holmes.", "A few years later, Doyle invents"),
             B("People still say Marie Celeste today, and still argue about what happened. Because in 1884, Arthur Conan Doyle", "And thanks to his story")]},
]

EP = {
 "slug": "mary-celeste-1872",
 "title": "24 Hours on the Mary Celeste, 1872",
 "title_yt": "24 Hours on the Mary Celeste, 1872: Would You Have Survived?",
 "description": "November 25, 1872. You're one of ten people on the Mary Celeste, a small ship carrying 1,701 barrels of alcohol across a stormy Atlantic. A pump is broken, the island of Santa Maria is six miles away, and the captain must decide: is she sinking? Nine days later, the ship is found sailing on her own, with food for six months and nobody aboard. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Royal Museums Greenwich, \"The mystery of the Mary Celeste\"; Smithsonian Magazine, \"Abandoned Ship: The Mary Celeste\" (on Anne MacGregor's research and Phil Richardson's drift study); HISTORY, \"What Happened to the Mary Celeste?\"; UCL News (2006), Andrea Sella's alcohol-vapour experiment; The Historical Association, \"The Mary Celeste: the history of a mystery\"; maryceleste.net (Gibraltar salvage court evidence); NUMA, \"The Curse of the Mary Celeste\".\n\nNobody knows for certain what happened. The rope tied to the lifeboat, the faulty chronometer, the clogged pump and the alcohol fumes are theories, and historians still disagree. Accounts also differ on some details (the date of the sighting is given as December 4 or 5, and distances vary). The main character is fictional; the ship and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #MaryCeleste",
 "tags": ["mary celeste", "ghost ship", "mary celeste mystery", "1872", "dei gratia", "unsolved mystery", "shipwreck", "azores", "conan doyle", "would you survive", "history", "pov history", "animated history", "true story", "sea mystery"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "NOBODY\nON BOARD",
 "thumb_scene": find("He watches her for a long time."),
 "thumb_t": 2.0, "thumb_dx": 340,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON THE MARY CELESTE", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

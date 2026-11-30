import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
YOU = lambda x, y=630, s=1, **kw: P("you57", x, y, s, **kw)
HERN = lambda x, y=630, s=1, **kw: P("herndon", x, y, s, **kw)
ANSEL = lambda x, y=630, s=1, **kw: P("easton", x, y, s, **kw)
ADDIE = lambda x, y=630, s=1, **kw: P("addie", x, y, s, **kw)
JOHN = lambda x, y=630, s=1, **kw: P("johnsen", x, y, s, **kw)
TOM = lambda x, y=630, s=1, **kw: P("thompson", x, y, s, **kw)
def SHIP(x=640, y=470, s=1, **kw):
    d = {"k": "ship", "steamer": True, "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
def MARINE(x=640, y=470, s=.7, **kw):
    d = {"k": "ship", "masts": 2, "sails": "set", "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
NIGHTSEA = '<rect y="615" width="1280" height="110" fill="#1f3e5a" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#9cc0d8" stroke-width="5" fill="none"/>'
DAYSEA = '<rect y="615" width="1280" height="110" fill="#3f6f8a" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>'
WATER = lambda night=True: I("raw", svg=NIGHTSEA if night else DAYSEA)
BD = lambda d, h=None: [d, h]

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

ch("", "Intro")
sc("Thirty hours from now, this ship will be at the bottom of the Atlantic Ocean. And she's carrying tons of California gold.",
   V("sea", [SHIP(640, 470, 1.05)], time="day", storm=1, badge=["SEPT 11, 1857", None], focus=640))
sc("Some of that gold is yours. It's sewn into a belt, tied around your waist. Remember that belt.",
   V("saloon", [YOU(640, 650, 1.15, face="look"), I("text", text="REMEMBER THE BELT", fs=56, y=130, at="@remember")], cam="zoom", zoomAt=.4, cx=640, cy=520, focus=640))
sc("More than five hundred and seventy people are on board. Fewer than one in three will see land again.",
   V("black", [I("count", to=578, at=.4, dur=1.8, fs=150, y=360), I("text", text="ON BOARD", fs=56, y=480, c="#fff", at="@board")], focus=640))
sc("Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("deck", [YOU(640, 640, 1.1, face="worry")], storm=1, time="grey", focus=640))

ch("SEPTEMBER 3  ·  ASPINWALL", "Sept 3: Leaving Panama")
sc("September third, 1857. Aspinwall, on the Caribbean coast of Panama. The air is hot and wet, and smells of coal smoke.",
   V("tropic", [SHIP(760, 470, .8)], time="day", badge=["SEPT 3, 1857", "ASPINWALL, PANAMA"], focus=640))
sc("You spent four years digging in the California gold fields. Now you're going home to the East, with everything you've earned.",
   V("tropic", [YOU(560, 660, 1.1, face="happy"), P("miner", 780, 660, 1, face="happy")], time="day", bubble={"text": "GOING HOME!", "x": 560, "y": 220}, focus=600))
sc("You came by steamer down the Pacific from San Francisco, then crossed Panama by train, through the jungle.",
   V("tropic", [I("raw", svg='<g stroke="#1a1a1a" stroke-width="5"><rect x="380" y="470" width="220" height="110" fill="#3a3a40"/><rect x="520" y="410" width="80" height="70" fill="#5a3a2a"/><path d="M400 470 L400 420 L440 420 L450 470Z" fill="#2a2a2e"/><path d="M380 580 L340 600 L380 600Z" fill="#b8322a"/><rect x="620" y="480" width="260" height="100" fill="#8a5a34"/><rect x="900" y="480" width="260" height="100" fill="#8a5a34"/>' + ''.join(f'<circle cx="{x}" cy="600" r="24" fill="#2a2a2e"/>' for x in (420, 560, 680, 820, 960, 1100)) + '</g><g fill="#5a5a60" opacity=".6"><circle cx="420" cy="380" r="26"/><circle cx="380" cy="330" r="34"/><circle cx="330" cy="270" r="44"/></g>')], time="day", cam="right", focus=640))
sc("Now, the last leg. The steamship Central America will take you to Havana, then up the coast to New York.",
   V("plain", [I("paper", x=640, y=360, title="NEW YORK", sub="via Havana  ·  Central America", at=.4, fs=64)], color="#2f4a6a", focus=640))
sc("She's a side-wheeler, almost eighty-five meters long, with two huge paddle wheels turned by coal-fired steam engines.",
   V("sea", [SHIP(640, 470, 1.15)], time="day", cam="out", focus=640))
sc("In her hold, in boxes and bags, are thousands of gold coins and bars, fresh from the San Francisco Mint. Most historians put it at ten to fifteen tons.",
   V("below", [I("gold", x=640, y=560, s=1.3, n=9), I("text", text="10-15 TONS OF GOLD", fs=60, y=150, at="@historians")], fx=["dark"], focus=640))
sc("It's meant for the banks of New York, and those banks badly need it.",
   V("bank", [P("gent", 640, 660, 1, face="worry")], time="day", focus=640))
sc("And the passengers carry their own gold too. In trunks, in pockets, in belts like yours.",
   V("saloon", [YOU(460, 650, 1.05, face="calm"), P("miner", 700, 650, 1, face="happy"), I("gold", x=980, y=600, s=.6, n=3)], sway=2, focus=640))
sc("Your captain is William Lewis Herndon, a forty-three-year-old navy officer. Years ago, he explored the Amazon River.",
   V("deck", [HERN(640, 640, 1.15, face="calm")], time="day", bubble={"text": "WELCOME ABOARD", "x": 640, "y": 220}, focus=640))

ch("SEPTEMBER 8  ·  HAVANA", "Sept 8: Havana")
sc("Five days later, after a stop in Havana, the ship turns north into the open Atlantic.",
   V("sea", [SHIP(640, 470, 1, dx=-120, dxDur=6)], time="day", badge=["SEPT 8, 1857", "HAVANA"], focus=640))
sc("That evening, at the captain's table, sit a young couple on their honeymoon. Ansel Easton, and his new wife, Addie.",
   V("saloon", [ANSEL(470, 650, 1.05, face="happy"), ADDIE(720, 650, 1, face="happy")], time="night", sway=2, focus=600))
sc("They married in San Francisco a few weeks ago. Now they're sailing east to meet his family.",
   V("saloon", [ANSEL(540, 650, 1.05, face="happy"), ADDIE(740, 650, 1, face="happy")], time="night", sway=2, bubble={"text": "JUST MARRIED", "x": 640, "y": 200, "tail": "center"}, focus=640))
sc("According to one account, Captain Herndon tells the table that if his ship ever goes down, he won't survive her. He'll go down with her.",
   V("saloon", [HERN(640, 650, 1.1, face="stern")], time="night", sway=2, bubble={"text": "I GO WITH HER", "x": 640, "y": 210}, focus=640))
sc("Everyone laughs. It's a fine evening, and the sea is calm.",
   V("saloon", [ANSEL(380, 650, 1, face="happy"), ADDIE(560, 650, .95, face="happy"), YOU(860, 650, 1, face="happy")], time="night", sway=2, focus=640))

ch("SEPTEMBER 9  ·  THE STORM", "Sept 9: The storm")
sc("Wednesday, September ninth. Somewhere off the coast of the Carolinas, the wind starts to rise.",
   V("sea", [SHIP(640, 470, 1)], storm=1, time="grey", fx=["wind"], badge=["SEPT 9, 1857", None], focus=640))
sc("Nobody on board knows it, but a hurricane is coming up from the south, straight across your path.",
   V("plain", [I("raw", svg='<g stroke="#fff" stroke-width="16" fill="none" opacity=".85"><path d="M640 360 m-120 0 a120 120 0 1 1 120 120"/><path d="M640 360 m-60 0 a60 60 0 1 1 60 60"/></g>'), I("text", text="HURRICANE", fs=90, y=170, at="@hurricane")], color="#3a4a5a", cam="zoom", focus=640))
sc("Today, it would be called a Category Two. Winds of more than a hundred and sixty kilometers an hour.",
   V("sea", [SHIP(640, 470, 1), I("count", to=160, post=" KM/H", at="@hundred", dur=1.6, fs=90, y=170)], storm=2, time="grey", focus=640))
sc("By Thursday, the waves are as tall as houses. The ship rolls so far that people are thrown out of their bunks.",
   V("deck", [YOU(560, 640, 1.05, pose="cling", face="shock"), P("miner", 820, 640, 1, pose="cling", face="worry")], storm=3, time="grey", fx=["rain"], badge=BD("SEPT 10, 1857"), focus=640))
sc("Down in the saloon, chairs and plates slide from wall to wall. Most passengers are seasick, and terrified.",
   V("saloon", [ADDIE(460, 650, 1, face="worry", pose="cling"), P("woman57", 760, 650, 1, face="shock"), I("debris", n=6, y=380, h=160)], sway=18, shakeAt=.5, focus=640))
sc("Do you stay in your cabin, holding on? Or go up on deck, where at least you can see what's coming?",
   V("saloon", [YOU(640, 650, 1.05, face="worry")], sway=14, bubble={"text": "STAY?", "x": 360, "y": 230}, bubble2={"text": "GO UP?", "x": 920, "y": 230, "at": "@deck", "tail": "right"}, focus=640))
sc("You stay below, and try to sleep. Your belt is still tied around your waist.",
   V("below", [YOU(640, 640, 1, face="worry", pose="sit")], storm=2, fx=["dark"], focus=640))

ch("FRIDAY 11 AM  ·  THE LEAK", "Friday 11 AM: The leak")
sc("Friday morning, September eleventh. Around eleven o'clock, word spreads through the ship. She's leaking.",
   V("deck", [YOU(520, 640, 1.05, face="shock"), P("stoker", 800, 640, 1, face="worry", pose="point")], storm=3, time="grey", fx=["rain"], badge=BD("SEPT 11, 1857", "11 AM"), bubble={"text": "WE'RE LEAKING!", "x": 820, "y": 220}, focus=640))
sc("Nobody is sure where the water comes in. Many historians think it was a seal around one of the paddle wheel shafts that gave way.",
   V("engine", [P("stoker", 640, 640, 1.05, face="worry")], flood0=.12, focus=640))
sc("The ship's own pumps can't keep up. In the engine room, the water is creeping toward the boilers.",
   V("engine", [P("stoker", 460, 640, 1, face="shock"), P("stoker", 820, 640, 1, face="worry", flip=True)], flood=.2, flood0=.12, floodDur=5, focus=640))
sc("If the water reaches the fires, the engines die. And without the engines, the paddles stop, and the ship is helpless.",
   V("engine", [I("text", text="NO FIRE = NO ENGINE", fs=64, y=160, at="@engines")], flood0=.3, focus=640))
sc("The stokers keep shoveling coal, up to their knees in hot, black water.",
   V("engine", [P("stoker", 440, 640, 1, pose="row", face="stern"), P("stoker", 840, 640, 1, pose="row", face="stern", flip=True)], flood0=.32, fx=["glow"], focus=640))

ch("FRIDAY 2 PM  ·  THE FIRES GO OUT", "Friday 2 PM: The fires go out")
sc("Early in the afternoon, it happens. The water reaches the fires, and with a hiss, they go out.",
   V("engine", [P("stoker", 640, 640, 1, face="shock")], fires=False, flood0=.4, badge=BD("SEPT 11, 1857", "2 PM"), fx=["dark"], focus=640))
sc("The great paddle wheels stop turning. Now the ship just drifts, sideways to the waves, at the mercy of the hurricane.",
   V("sea", [SHIP(640, 470, 1, stopped=True, smoke=False, tilt=6, tiltDur=2)], storm=3, time="grey", fx=["rain"], focus=640))
sc("Captain Herndon gives an order. Every man on board, passengers included, will bail.",
   V("deck", [HERN(640, 640, 1.15, face="stern", pose="point")], storm=3, time="grey", fx=["rain"], bubble={"text": "EVERY MAN BAILS!", "x": 640, "y": 210}, focus=640))
sc("They form lines from the deep hold up to the deck. Buckets, barrels, pots from the kitchen, passed from hand to hand.",
   V("below", [P("miner", 300, 640, .95, pose="bucket", face="stern"), YOU(560, 640, .95, pose="bucket", face="stern"), P("stoker", 820, 640, .95, pose="bucket", face="stern"), P("sailor2", 1060, 640, .95, pose="bucket", face="worry")], storm=2, focus=640))
sc("Ansel Easton takes off his coat, kisses Addie, and goes below to join a line.",
   V("saloon", [ANSEL(540, 650, 1.05, face="stern"), ADDIE(760, 650, 1, face="sad")], sway=14, bubble={"text": "I'LL BE BACK", "x": 540, "y": 210}, focus=640))
sc("Do you join the line? You've got blisters, and your arms are shaking. Or do you rest, and let others do it?",
   V("below", [YOU(640, 640, 1.05, pose="bucket", face="worry")], storm=2, bubble={"text": "KEEP GOING?", "x": 640, "y": 210}, focus=640))
sc("You keep going. Hour after hour. All afternoon, and all through the night.",
   V("below", [YOU(500, 640, 1, pose="bucket", face="stern"), P("miner", 780, 640, 1, pose="bucket", face="sad")], storm=2, fx=["dark"], focus=640))
sc("Some passengers later said the bailing almost worked. For a while, the water stopped rising.",
   V("engine", [P("miner", 420, 640, 1, pose="bucket", face="stern"), YOU(760, 640, 1, pose="bucket", face="look")], fires=False, flood0=.42, fx=["dark"], bubble={"text": "IT'S WORKING!", "x": 760, "y": 210}, focus=640))
sc("The women help too. They make coffee and carry it down to the exhausted men in the lines.",
   V("below", [ADDIE(460, 640, .95, face="worry", pose="hold"), YOU(760, 640, 1, pose="bucket", face="sad")], storm=2, focus=640))
sc("At the stern, the flag is flown upside down. The signal every sailor knows. A ship in distress.",
   V("sea", [SHIP(640, 470, 1.15, stopped=True, smoke=False, flagDown=True)], storm=2, time="grey", fx=["rain"], cam="zoom", zoomAt=.5, cx=860, cy=380, focus=860))

ch("SATURDAY  ·  THE BRIG MARINE", "Saturday: The brig Marine")
sc("Saturday, September twelfth. In the afternoon, the wind eases a little. And then, someone shouts. A sail!",
   V("deck", [YOU(560, 640, 1.05, face="shock", pose="point"), P("miner", 820, 640, 1, face="happy", pose="armsup")], storm=1, time="grey", badge=BD("SEPT 12, 1857", "AFTERNOON"), bubble={"text": "A SAIL!", "x": 820, "y": 210, "at": "@sail"}, focus=640))
sc("It's a small sailing ship from Boston, the brig Marine. She's been battered by the same storm, but she comes close.",
   V("sea", [MARINE(900, 460, .6, broken=1), SHIP(360, 480, .8, stopped=True, smoke=False, flagDown=True)], storm=1, time="grey", focus=640))
sc("The Central America has only three boats left. Captain Herndon decides who goes first. Women and children.",
   V("deck", [HERN(640, 640, 1.15, face="stern", pose="point"), I("text", text="3 BOATS", fs=100, y=200, at="@three")], storm=1, time="grey", focus=640))
sc("Addie Easton refuses to leave her husband. Ansel promises her he'll be on the next boat.",
   V("deck", [ADDIE(520, 640, 1, face="sad"), ANSEL(760, 640, 1.05, face="stern")], storm=1, time="grey", bubble={"text": "NEXT BOAT!", "x": 760, "y": 210}, focus=640))
sc("The boats are lowered into huge waves. Mothers and children are passed down, some of them in slings and baskets.",
   V("sea", [{"k": "boat", "x": 560, "y": 560, "s": 1.2}, P("woman57", 500, 560, .6, face="worry"), P("child57", 600, 560, .45, face="shock"), P("sailor", 680, 560, .6, pose="row")], storm=2, time="grey", focus=600))
sc("It takes hours, rowing back and forth. Around a hundred people reach the Marine, almost all of them women and children.",
   V("sea", [MARINE(880, 460, .6, broken=1), {"k": "boat", "x": 520, "y": 560, "s": 1, "dx": 200, "dxDur": 6}, I("count", to=100, pre="~", at=1, dur=1.8, fs=90, y=170)], storm=1, time="dusk", focus=700))
sc("But the boats are damaged, the crews are exhausted, and the ships drift further apart. The next boat never comes.",
   V("sea", [SHIP(400, 480, .8, stopped=True, smoke=False, flagDown=True), MARINE(1050, 450, .4, broken=1)], storm=2, time="dusk", fx=["rain"], focus=640))
sc("You watch the Marine get smaller and smaller. Your gold is still around your waist.",
   V("deck", [YOU(640, 640, 1.1, face="sad")], storm=2, time="dusk", fx=["rain"], focus=640))

ch("SATURDAY 8 PM  ·  THE LAST WAVE", "Saturday 8 PM: The last wave")
sc("Evening falls. The water in the hold is rising faster now. The bailers can't keep up anymore.",
   V("engine", [YOU(640, 640, 1, pose="bucket", face="shock")], fires=False, flood=.25, flood0=.5, floodDur=6, fx=["dark"], badge=BD("SEPT 12, 1857", "7 PM"), focus=640))
sc("Captain Herndon puts on his full uniform. Rockets are fired into the dark, hoping someone, anyone, will see.",
   V("sea", [SHIP(640, 480, 1, stopped=True, smoke=False, tilt=8, tiltDur=3), I("raw", svg='<g fill="#ffb02e"><circle cx="760" cy="120" r="10"/><circle cx="800" cy="140" r="6"/><circle cx="720" cy="150" r="6"/></g>')], storm=2, time="night", focus=640))
sc("Life preservers are handed out. They're cork vests, tied around the chest.",
   V("deck", [YOU(560, 640, 1.05, face="worry", look={"scarf": "#d8b878", "sash": "#d8b878"}), P("sailor", 820, 640, 1, face="stern", pose="hold")], storm=2, time="night", focus=640))
sc("And now, the choice. Your gold belt weighs as much as a small child. In the water, it could drag you under.",
   V("black", [I("gold", x=640, y=500, s=1.2, n=6), I("text", text="KEEP IT?", fs=96, y=180, c="#fff", at="@choice")], focus=640))
sc("All around you, men are cutting their belts loose. Some pour years of gold dust onto the deck, or throw it into the sea.",
   V("deck", [P("miner", 420, 640, 1, face="sad", pose="armsup"), YOU(720, 640, 1.05, face="shock"), I("gold", x=980, y=660, s=.5, n=3)], storm=2, time="night", focus=640))
sc("Do you keep the gold you spent four years digging? Or do you let it go?",
   V("deck", [YOU(640, 640, 1.1, face="worry")], storm=2, time="night", bubble={"text": "KEEP IT?", "x": 360, "y": 230}, bubble2={"text": "LET IT GO?", "x": 920, "y": 230, "at": "@go", "tail": "right"}, focus=640))
sc("You unbuckle the belt. It hits the deck with a thud. Four years, gone.",
   V("deck", [YOU(560, 640, 1.05, face="sad"), I("gold", x=820, y=660, s=.6, n=3)], storm=2, time="night", shakeAt="@thud", focus=640))
sc("Around eight o'clock, a huge wave crashes over the ship. She shudders. And then, she starts to go down, stern first.",
   V("sea", [SHIP(640, 470, 1.05, stopped=True, smoke=False, tilt=-14, tiltDur=2, sink=1.4, sinkAt=1.5, sinkDur=5), I("wave", at=.2, dur=1.6)], storm=3, time="night", badge=BD("SEPT 12, 1857", "8 PM"), focus=640))
sc("The last time anyone sees Captain Herndon, he's standing by the wheelhouse, cap in his hand, head bowed.",
   V("deck", [HERN(640, 640, 1.15, face="sad", look={"hat": "none"})], storm=2, time="night", fx=["rain"], focus=640))
sc("The suction pulls hundreds of people under. When you come up, gasping, the ship is gone.",
   V("sea", [I("debris", n=10, y=440, h=120), YOU(640, 770, 1.05, pose="cling", face="shock"), WATER()], storm=2, time="night", focus=640))

ch("THE NIGHT  ·  IN THE WATER", "The night in the water")
sc("It's dark. The sea is warm, but the waves are still huge. Around you, hundreds of voices are calling out in the night.",
   V("sea", [P("miner", 360, 770, .9, pose="cling", face="worry"), YOU(640, 770, 1, pose="cling", face="worry"), P("stoker", 940, 770, .9, pose="cling", face="shock"), WATER()], storm=2, time="night", focus=640))
sc("You grab a piece of the broken deck. Planks, doors and crates are your only hope now.",
   V("sea", [I("plank", x=640, y=612, w=360), YOU(640, 770, 1, pose="cling", face="stern"), WATER()], storm=2, time="night", focus=640))
sc("Hold on to the wreckage with strangers, or swim off alone toward a light you think you saw?",
   V("sea", [I("plank", x=520, y=612, w=320), YOU(520, 770, 1, pose="cling", face="worry"), P("miner", 700, 770, .9, pose="cling", face="sad"), WATER()], storm=1, time="night", bubble={"text": "STAY?", "x": 360, "y": 260}, bubble2={"text": "SWIM?", "x": 940, "y": 260, "at": "@swim", "tail": "right"}, focus=640))
sc("Meanwhile, a few miles away, a Norwegian ship is sailing through the night. The bark Ellen, carrying wood from Central America to Europe.",
   V("sea", [MARINE(640, 460, .75, masts=3)], storm=1, time="night", focus=640))
sc("Her captain, Anders Johnsen, later said that a seabird circled his ship and flew at his face, again and again.",
   V("deck", [JOHN(560, 640, 1.1, face="shock", pose="cover"), I("pigeon", x=820, y=260, fly=True, dx=-200, dur=3, c="#f3efe6", hc="#f3efe6", wc="#d8d8d8")], storm=1, time="night", focus=640))
sc("He took it as a sign, and changed course. Whether it was luck, or the bird, nobody can say.",
   V("sea", [MARINE(640, 460, .75, masts=3, dx=-120, dxDur=6), I("pigeon", x=900, y=160, fly=True, s=.6, c="#f3efe6", hc="#f3efe6", wc="#d8d8d8", dx=-300, dur=6)], storm=1, time="night", focus=640))
sc("Around one in the morning, his crew hears voices in the water. Dozens of them.",
   V("deck", [JOHN(640, 640, 1.1, face="shock")], storm=1, time="night", bubble={"text": "HELP! OVER HERE!", "x": 640, "y": 200, "tail": "center"}, badge=BD("SEPT 13, 1857", "1 AM"), focus=640))
sc("Johnsen sails right into the field of wreckage, and his men throw ropes and buoys to anyone they can reach.",
   V("sea", [MARINE(780, 450, .7, masts=3), YOU(380, 770, 1, pose="armsup", face="shock"), P("miner", 560, 770, .9, pose="armsup", face="worry"), WATER()], storm=1, time="night", focus=600))
sc("One of the men they pull out of the sea is Ansel Easton.",
   V("deck", [ANSEL(640, 640, 1.05, face="sad", shiver=True), JOHN(880, 640, 1, face="calm")], time="night", bubble={"text": "ADDIE...", "x": 640, "y": 210}, focus=700))
sc("They search until late the next morning. In all, about fifty men are saved by the Ellen.",
   V("sea", [MARINE(640, 460, .8, masts=3), I("count", to=50, pre="~", post=" SAVED", at=.5, dur=1.5, fs=90, y=170)], time="dawn", badge=BD("SEPT 13, 1857", "MORNING"), focus=640))
sc("More than a week later, another ship finds three more survivors, adrift hundreds of kilometers away.",
   V("sea", [{"k": "boat", "x": 640, "y": 560, "s": 1.1}, P("sailor2", 560, 560, .6, face="sad", shiver=True), P("miner", 640, 560, .6, face="sad"), P("stoker", 720, 560, .6, face="sad")], time="day", badge=BD("SEPT 21, 1857"), focus=640))

ch("AFTERMATH  ·  THE PANIC", "Aftermath: the Panic of 1857")
sc("About a week after the sinking, in Norfolk, Virginia, Addie Easton gets news she barely dared hope for. Ansel is alive.",
   V("room", [ADDIE(500, 640, 1, face="happy", pose="cheer"), ANSEL(760, 640, 1.05, face="happy")], wall="#b8a080", time="day", badge=["SEPT 1857", "NORFOLK, VIRGINIA"], focus=640))
sc("She later wrote that great joy is too deep for words.",
   V("room", [ADDIE(540, 640, 1, face="happy"), ANSEL(740, 640, 1.05, face="happy")], wall="#b8a080", time="day", fx=["sepia"], focus=640))
sc("But about four hundred and twenty-five people were lost. Captain Herndon was among them.",
   V("black", [I("count", to=425, at=.3, dur=1.8, fs=150, y=380)], focus=640))
sc("And the gold was gone too. In New York, banks were already shaky. Now, the money they were waiting for lay at the bottom of the sea.",
   V("bank", [P("gent", 420, 660, 1, face="shock"), P("gent2", 660, 660, 1, face="worry"), P("woman57", 900, 660, .95, face="worry")], time="grey", badge=["OCT 1857", "NEW YORK"], focus=640))
sc("Historians count the loss as one of the sparks of the Panic of 1857, one of America's first worldwide financial crises.",
   V("desk", [I("paper", x=640, y=360, title="PANIC!", sub="Banks suspend payments, 1857", at=.4, fs=90)], focus=640))
sc("Captain Herndon was honored as a hero. Two years later, his daughter married a man who would become president of the United States, Chester Arthur.",
   V("room", [HERN(640, 640, 1.1, face="calm")], wall="#a89070", fx=["sepia"], badge=["1859", None], focus=640))
sc("And for more than a hundred and thirty years, the ship of gold lay somewhere in the deep, dark Atlantic. Nobody knew exactly where.",
   V("underwater", [I("text", text="WHERE?", fs=110, y=300, at="@where")], fx=["night"], badge=["1857 - 1987", None], focus=640))

ch("1988  ·  THE SHIP OF GOLD", "1988: The ship of gold")
sc("In the 1980s, an engineer from Ohio named Tommy Thompson decided to find her.",
   V("office", [TOM(640, 660, 1.1, face="look")], badge=["1985", None], focus=640))
sc("He used a kind of math called Bayesian search theory. It combines old eyewitness reports, winds and currents into a map of probabilities.",
   V("desk", [TOM(420, 660, 1, face="calm", pose="point"), I("raw", svg='<g><rect x="620" y="150" width="480" height="320" fill="#f3efe6" stroke="#1a1a1a" stroke-width="5"/>' + ''.join(f'<rect x="{640 + (i % 8) * 56}" y="{170 + (i // 8) * 56}" width="50" height="50" fill="#b8322a" opacity="{[.1,.3,.6,.9,.5,.2,.1,.05][(i % 8 + i // 8) % 8]}"/>' for i in range(40)) + '</g>')], focus=640))
sc("In 1986, his team scanned an area of about fourteen hundred square miles of seabed with sonar, about a hundred and sixty miles off the Carolinas.",
   V("sea", [{"k": "boat", "x": 640, "y": 540, "s": 1.4}, I("text", text="1,400 SQ MILES", fs=72, y=170, at="@fourteen")], time="day", badge=["1986", None], focus=640))
sc("Then, in 1988, a remote-controlled robot went down more than two kilometers, into total darkness.",
   V("underwater", [I("rov", x=640, y=260, dx=0, s=1)], fx=["night"], badge=["1988", None], focus=640))
sc("Its lights found a paddle wheel. Then a field of something glowing on the seabed. Gold. Coins and bars, scattered like bricks.",
   V("underwater", [I("rov", x=900, y=240, s=.8), I("wreck", x=560, y=600, s=1, lightAt=.3), I("gold", x=400, y=660, s=.8, n=6)], fx=["night"], focus=640))
sc("One bar, nicknamed the Eureka bar, weighs more than thirty-five kilos. Years later, it was sold for eight million dollars.",
   V("museum", [I("gold", x=640, y=520, s=1.6, n=1), I("count", to=8, pre="$", post=" MILLION", at="@eight", dur=1.2, fs=80, y=170)], badge=["TODAY", None], focus=640))
sc("But the sea gave back more than gold. Daguerreotype portraits. A cup marked To my mother. A pair of work pants that may be the oldest jeans ever found.",
   V("museum", [P("scientist", 460, 660, 1, face="happy", pose="point"), I("paper", x=860, y=360, title="TO MY MOTHER", sub="cup, 1857", at=.5, fs=44)], focus=640))
sc("And a steamer trunk belonging to Ansel and Addie Easton, with their clothes still inside.",
   V("museum", [I("raw", svg='<g><rect x="470" y="380" width="340" height="200" rx="14" fill="#6b4a2e" stroke="#1a1a1a" stroke-width="5"/><path d="M470 440 L810 440" stroke="#1a1a1a" stroke-width="5"/><rect x="620" y="420" width="40" height="40" fill="#d9b44a" stroke="#1a1a1a" stroke-width="3"/></g>'), I("text", text="THE EASTONS' TRUNK", fs=56, y=200, at="@trunk")], focus=640))
sc("The find also brought years of lawsuits over who owned the gold, and Thompson himself ended up in prison. But that's another story.",
   V("office", [TOM(640, 660, 1.05, face="worry")], fx=["sepia"], focus=640))

ch("THE ANSWER  ·  WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? Out of about five hundred and seventy-eight people, around a hundred and fifty-three lived.",
   V("black", [I("count", to=153, at=.3, dur=1.8, fs=150, y=330), I("text", text="OUT OF 578", fs=60, y=480, c="#fff", at="@hundred")], badge=["SEPT 1857", None], focus=640))
sc("If you were a woman or a child, your chances were good. Almost all of them reached the Marine.",
   V("deck", [ADDIE(560, 640, 1, face="calm"), P("child57", 760, 640, .65, face="calm")], storm=1, time="dusk", focus=640))
sc("If you were a man, it came down to the last hours. Your strength, a piece of floating wreckage, and a ship that happened to sail by in the night.",
   V("sea", [I("plank", x=640, y=612, w=360), YOU(640, 770, 1, pose="cling", face="stern"), WATER()], time="night", storm=1, focus=640))
sc("Remember the gold belt? Survivors said many men who kept their gold went straight down. The ones who let it go had a better chance.",
   V("black", [I("gold", x=640, y=500, s=1.1, n=6), I("text", text="LET IT GO", fs=90, y=200, c="#ffd21f", at="@go")], focus=640))
sc("Which choice would you have made? Keep your gold, or let it go? Tell me in the comments. And subscribe, for a new true story every day.",
   V("deck", [YOU(640, 640, 1.05, face="look")], time="night", storm=1, bubble={"text": "KEEP IT?", "x": 330, "y": 230}, bubble2={"text": "LET IT GO?", "x": 960, "y": 280, "at": 2.0, "tail": "right"}, focus=640))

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
 # 0 cut: "you" + exact number, POV choice (the belt)
 {"label": "30 HOURS", "footer": FS, "title": "You Have 30 Hours on a Ship Carrying 10 Tons of Gold #Shorts",
  "description": "September 1857: the steamship Central America sails into a hurricane with tons of California gold. You're carrying some of it. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("that belt could drown you.", "You unbuckle the belt", fx=690),
             B("1857. You're sailing home from the California Gold Rush, with four years of gold sewn into a belt.", "You spent four years digging"),
             B("A hurricane hits. The ship springs a leak, and the engines die.", "The great paddle wheels stop"),
             B("For a day and a night, every man bails with buckets.", "They form lines from the deep hold"),
             B("Now she's sinking. Your belt weighs as much as a small child.", "And now, the choice"),
             B("Around you, men throw their gold into the sea. Do you keep yours? Because in the water,", "Do you keep the gold you spent")]},
 # 1 standalone (cartoon): discovery formula -> Richard III
 {"label": "FOUND UNDER A CAR PARK", "title": "Found Under a Parking Lot: A Lost King of England #Shorts", "footer": FS, "standalone": True, "style": "cartoon",
  "description": "In 2012, archaeologists dug up a city car park in Leicester and found King Richard III, missing for 527 years. Newest full story: {LONG_URL}" + TAIL + " Sources: University of Leicester; Scientific American; AFP via Phys.org.\n\n#History #RichardIII #Archaeology #Shorts" + SUB,
  "blocks": [B("were parking right on top of a king.", v=V("carpark", [P("richard", 640, 560, .9, face="calm")], time="day", badge=["2012", "LEICESTER"], focus=640)),
             B("1485. King Richard the Third is killed in battle at Bosworth.",
               v=V("fields", [P("richard", 640, 640, 1.1, face="stern", pose="point")], time="dusk", fx=["sepia"], badge=["1485", "BOSWORTH"], focus=640)),
             B("He's buried in a Leicester friary. Later, it's torn down, and the grave is lost.",
               v=V("church", [I("text", text="LOST", fs=120, y=300, at="@lost")], fx=["sepia"], focus=640)),
             B("In 2012, writer Philippa Langley is sure he's under a city car park.",
               v=V("carpark", [P("langley", 640, 660, 1.1, face="look", pose="point")], R=False, time="day", badge=["2012", None], focus=640)),
             B("On day one of the dig, they find a skeleton with a curved spine and ten wounds.",
               v=V("carpark", [P("digger", 420, 640, 1, face="shock"), I("text", text="10 WOUNDS", fs=90, y=160, at="@ten")], R=False, dig=True, time="day", focus=520)),
             B("DNA from a relative of his sister proves it.",
               v=V("museum", [P("prof", 640, 660, 1.05, face="happy", pose="point"), I("text", text="DNA MATCH", fs=100, y=200, at="@dna")], focus=640)),
             B("Right above him, a parking space had a painted R. It meant Reserved. For years, drivers",
               v=V("carpark", [I("text", text="R = RESERVED", fs=80, y=120, at="@reserved")], time="day", cam="zoom", zoomAt=.3, cx=640, cy=520, focus=640))]},
 # 2 cut: "you" + exact number (the boats)
 {"label": "3 BOATS", "footer": FS, "title": "3 Boats for 578 People on a Sinking Ship #Shorts",
  "description": "September 12, 1857: the SS Central America is sinking in a hurricane, and a small brig comes to help. Who gets the boats? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("only three boats.", "The Central America has only three boats left"),
             B("1857. The steamship Central America is sinking in a hurricane, with nearly six hundred people aboard.", "The great paddle wheels stop"),
             B("A small brig, the Marine, comes alongside. The captain decides: women and children first.", "It's a small sailing ship", fx=880),
             B("Addie Easton won't leave her husband. He promises he'll take the next boat.", "Addie Easton refuses"),
             B("Around a hundred people make it across. But the ships drift apart, and the next boat never comes.", "It takes hours, rowing"),
             B("That night, the ship sinks. Ansel is pulled from the sea hours later. Nearly six hundred people, and", "One of the men they pull")]},
 # 3 standalone (AI style test) -> built separately in /home/claude/ep_simon
 # 4 cut: animal doing something
 {"label": "THE BIRD", "footer": FS, "title": "The Bird That Turned a Ship Toward 50 Drowning Men #Shorts",
  "description": "September 1857: hundreds are in the water after the SS Central America sinks. A Norwegian captain said a seabird changed his course. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #Shorts" + SUB,
  "blocks": [B("flew straight at his face.", "Her captain, Anders Johnsen"),
             B("September 1857. The steamship Central America sinks in a hurricane, off the Carolinas.", "Around eight o'clock, a huge wave"),
             B("Hundreds of people are in the water, at night, clinging to wreckage.", "It's dark. The sea is warm"),
             B("Miles away, Captain Anders Johnsen of the bark Ellen is sailing on.", "Meanwhile, a few miles away"),
             B("He later said a bird made him change course. Around one in the morning, his crew heard voices.", "Around one in the morning"),
             B("They pulled about fifty men out of the sea. All because a seabird circled his ship, and", "They search until late")]},
 # 5 cut: discovery + parallel person (Thompson)
 {"label": "FOUND 2 KM DOWN", "footer": FS, "title": "Found 2 Kilometers Deep: A Ship Full of Gold Rush Gold #Shorts",
  "description": "In 1988, Tommy Thompson's team found the SS Central America, lost in 1857 with tons of California gold. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #Gold #Shorts" + SUB,
  "blocks": [B("gold, scattered like bricks.", "Its lights found a paddle wheel", fx=470),
             B("In 1857, the steamship Central America sank in a hurricane with ten to fifteen tons of California gold.", "In her hold, in boxes and bags"),
             B("For a hundred and thirty years, nobody knew where.", "And for more than a hundred and thirty years"),
             B("Then an Ohio engineer, Tommy Thompson, used probability math to map where she should be.", "He used a kind of math", fx=600),
             B("In 1988, his robot went down more than two kilometers.", "Then, in 1988"),
             B("One gold bar later sold for eight million dollars. And on the seabed, his lights found", "One bar, nicknamed")]},
]

EP = {
 "slug": "central-america-1857",
 "title": "24 Hours on the Ship of Gold, 1857",
 "title_yt": "24 Hours on the Ship of Gold, 1857: Would You Have Survived?",
 "description": "September 1857. You're sailing home from the California Gold Rush on the steamship SS Central America, with four years of gold in a belt around your waist. In the hold: ten to fifteen tons more. Then a hurricane hits, the ship springs a leak, and the engines die. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Wikipedia, \"SS Central America\"; National Geographic (2025), \"How one shipwreck and a cargo of lost gold sparked a U.S. financial panic\"; Smithsonian National Postal Museum, \"Sinking of the Central America and its rebirth\"; Popular Science (2026), \"The mysterious golden shipwreck that led to decades of lawsuits\"; 1857 newspaper reports and survivor statements reprinted by GenealogyBank.\n\nSources disagree on several details: the number of people on board (about 560 to 600; most give 578), the dead (425 or more), how much gold was aboard (10 to 15 tons) and its value, and the exact times. Captain Johnsen's story about the bird is his own account. The main character is fictional; the ship, the storm, the events and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #Shipwreck",
 "tags": ["ss central america", "ship of gold", "shipwreck", "1857", "gold rush", "hurricane", "panic of 1857", "tommy thompson", "would you survive", "history", "pov history", "animated history", "sunken treasure", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "SINKING WITH\n10 TONS OF GOLD",
 "thumb_scene": find("Around eight o'clock, a huge wave"),
 "thumb_t": 3.5, "thumb_dx": 360,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON THE SHIP OF GOLD", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

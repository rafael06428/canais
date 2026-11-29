import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
YOU = lambda x, y=630, s=1, **kw: P("you", x, y, s, **kw)
KARIN = lambda x, y=630, s=1, **kw: P("wife28", x, y, s, **kw)
CAPT = lambda x, y=630, s=1, **kw: P("captain28", x, y, s, **kw)
KING = lambda x, y=630, s=1, **kw: P("king28", x, y, s, **kw)
ADM = lambda x, y=630, s=1, **kw: P("admiral28", x, y, s, **kw)
FRANZ = lambda x, y=630, s=1, **kw: P("engineer56", x, y, s, **kw)
def VASA(x=640, y=470, s=1, **kw):
    d = {"k": "ship", "vasa": True, "x": x, "y": y, "s": s, "waterY": y + 48 * s}; d.update(kw); return d
BD = lambda h: ["AUG 10, 1628", h]

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

ch("", "Intro")
sc("In about twenty minutes from now, the most powerful warship in the world will sail out of Stockholm harbor. And you are on board.",
   V("harbor", [VASA(640, 470, 1.15, sails="set", nsails=4)], time="day", badge=["AUG 10, 1628", None], focus=640))
sc("Before you go below, look at the side of the ship. Two rows of little square doors, for the cannons. Remember them.",
   V("harbor", [VASA(640, 470, 1.3), I("text", text="REMEMBER THESE DOORS", fs=58, y=140, at="@remember")], cam="zoom", zoomAt=.6, cx=600, cy=480, focus=600))
sc("Today, they'll be open. And she will sail less than a mile.",
   V("harbor", [VASA(640, 470, 1.2, sails="set", nsails=4), I("text", text="LESS THAN A MILE", fs=80, y=170, at="@less")], fx=["wind"], focus=640))
sc("By sunset, about thirty of the people on board will be dead.",
   V("black", [I("count", to=30, at=.6, dur=1.8, fs=160, y=380)], focus=640))
sc("Hour by hour, you'll face the choices her crew faced. And by the end, you'll know whether you would have survived.",
   V("harbor", [YOU(560, 660, 1.1, face="look"), KARIN(760, 660, 1.05, face="happy")], quay=True, time="day", cam="in", focus=640))

ch("1625  ·  THE KING'S SHIP", "1625: The king's ship")
sc("Three years earlier. Sweden is at war, and its young king, Gustav the Second Adolf, wants a navy to rule the Baltic Sea.",
   V("harbor", [KING(640, 660, 1.15, face="stern", pose="point")], quay=True, time="day", badge=["1625", None], focus=640))
sc("He orders new warships. The biggest of them will be named Vasa, after his own royal family.",
   V("plain", [I("paper", x=640, y=360, title="VASA", sub="By order of the King, 1625", at=.4, fs=60)], color="#2f4a6a", focus=640))
sc("Her builder is a Dutch master shipwright in Stockholm, Henrik Hybertsson. His workers cut the oak from about a thousand trees.",
   V("harbor", [P("wright28", 460, 660, 1.05, face="calm", pose="point"), I("count", to=1000, post=" OAKS", at=1.5, dur=2, fs=80, y=230)], yard=True, time="day", focus=520))
sc("But the king keeps changing his mind. He wants more guns. Bigger guns. And a second full gun deck, something very few ships have.",
   V("room", [KING(520, 640, 1.1, face="stern", pose="point"), P("wright28", 820, 640, 1, face="worry")], wall="#a89070", bubble={"text": "MORE GUNS!", "x": 520, "y": 200}, focus=640))
sc("In 1627, in the middle of the work, Hybertsson dies. Others have to finish a ship that nobody really planned to carry so much.",
   V("harbor", [P("wright28", 640, 660, 1.05, face="sad")], yard=True, time="dusk", fx=["sepia"], focus=640))
sc("And nobody in Europe yet knows how to calculate whether a ship like this will stay upright. That mathematics is still more than a century away.",
   V("desk", [I("text", text="WILL SHE FLOAT?", fs=70, y=230, at=.6), I("text", text="NOBODY CAN SAY", fs=56, y=360, c="#fff", at="@mathematics")], focus=640))
sc("Still, she's beautiful. Seven hundred carved figures, painted bright red, blue and gold.",
   V("harbor", [VASA(640, 480, 1.25), I("text", text="700 CARVINGS", fs=80, y=150, at="@seven")], time="day", cam="out", focus=640))
sc("At the front, a huge golden lion leaps toward the enemy. People call the king himself the Lion of the North.",
   V("harbor", [VASA(900, 480, 1.6)], time="day", cam="zoom", zoomAt=.4, cx=520, cy=420, bubble={"text": "THE LION!", "x": 360, "y": 200, "at": "@lion"}, focus=520))
sc("Sixty-four cannons, most of them bronze. From one side alone, they can fire about a quarter of a ton of iron at once.",
   V("below", [I("cannon", x=380, y=560, s=1.1), I("cannon", x=900, y=560, s=1.1), I("count", to=64, post=" GUNS", at=.3, dur=1.6, fs=100, y=230)], focus=640))

ch("JULY 1628  ·  THE TEST", "July 1628: The test")
sc("Summer, 1628. The ship is almost ready, tied up at the quay below the royal castle.",
   V("harbor", [VASA(560, 470, 1.05)], quay=True, time="day", badge=["JULY 1628", None], focus=600))
sc("You're nineteen, a sailor from the islands, hired for the new ship. Good pay, and a hammock on the lower gun deck.",
   V("harbor", [YOU(640, 660, 1.15, face="happy")], quay=True, time="day", bubble={"text": "GOOD PAY!", "x": 640, "y": 230}, focus=640))
sc("One day, Captain Söfring Hansson tries a simple test. Thirty men run together from one side of the deck to the other.",
   V("deck", [P("sailor", 200, 640, .85, pose="run", dx=700, dxDur=4), P("sailor2", 330, 640, .85, pose="run", dx=700, dxDur=4), YOU(460, 640, .85, pose="run", dx=700, dxDur=4), I("text", text="30 MEN", fs=100, y=200, at="@thirty")], time="day", focus=640))
sc("And back again. And again. The ship begins to roll.",
   V("harbor", [VASA(640, 470, 1.1, heel=9, heelAt=.2, heelDur=2.2)], quay=True, time="day", focus=640))
sc("After the third run, she's rolling so hard that the test is stopped, for fear she'll tip over. Admiral Klas Fleming saw it with his own eyes.",
   V("deck", [ADM(520, 640, 1.05, face="shock"), CAPT(780, 640, 1.0, face="worry")], storm=1, time="day", bubble={"text": "STOP!", "x": 520, "y": 230}, focus=640))
sc("So what happens next? Almost nothing. The king is far away in Prussia, fighting a war against Poland, and he wants his ship at sea.",
   V("fields", [KING(640, 640, 1.1, face="stern", pose="point")], time="dusk", bubble={"text": "SAIL!", "x": 660, "y": 200}, focus=640))
sc("Nobody wants to be the man who tells the king that his great ship is a mistake.",
   V("deck", [ADM(520, 640, 1.05, face="worry"), CAPT(780, 640, 1.0, face="worry", flip=True)], time="day", bubble={"text": "WHO TELLS HIM?", "x": 640, "y": 200, "tail": "center"}, focus=640))
sc("Down in the hold, about a hundred and twenty tons of stone ballast is far too little to balance all that weight up top.",
   V("below", [I("count", to=120, post=" TONS", at=.6, dur=2, fs=100, y=240)], focus=640))
sc("Would you say something? You're a nineteen-year-old deckhand. Or do you keep quiet, and keep your pay?",
   V("below", [YOU(640, 640, 1.1, face="worry")], bubble={"text": "SAY SOMETHING?", "x": 640, "y": 210}, focus=640))
sc("You keep quiet. Like everyone else.",
   V("below", [YOU(640, 640, 1.1, face="sad")], focus=640))

ch("SUNDAY MORNING  ·  AUGUST 10", "Sunday morning: August 10")
sc("Sunday, August tenth, 1628. A warm summer day, with a light breeze from the south.",
   V("harbor", [VASA(560, 470, 1.05)], quay=True, time="day", badge=BD("MORNING"), focus=600))
sc("This morning, many of the crew go to church, and take communion before the voyage.",
   V("church", [P("priest28", 640, 600, 1.05, face="calm"), YOU(400, 640, .95, pose="pray"), P("sailor", 880, 640, .95, pose="pray")], focus=640))
sc("Karin, your wife, has come with you. Today, the sailors' families are allowed to sail on the first short stretch.",
   V("harbor", [YOU(540, 660, 1.1, face="happy"), KARIN(760, 660, 1.05, face="happy")], quay=True, time="day", focus=640))
sc("The ship is heading out to an anchorage in the archipelago. The guests will go ashore at Vaxholm, along the way.",
   V("plain", [I("paper", x=640, y=360, title="NEXT STOP: VAXHOLM", sub="Guests go ashore here", at=.4, fs=40)], color="#2f4a6a", focus=640))
sc("So about a hundred and fifty people are on board. Sailors, officers, women, and children.",
   V("harbor", [VASA(640, 470, 1.05), I("count", to=150, at=.4, dur=2, fs=110, y=200)], time="day", focus=640))
sc("Three hundred soldiers are supposed to join her later. They're not on board yet. For them, that delay is a stroke of luck.",
   V("fields", [P("soldier42", 420, 640, .9, look={"coat": "#5a5a3a", "hat": "brim", "hatc": "#3a3a2a"}), P("soldier42", 640, 640, .9, look={"coat": "#5a5a3a", "hat": "brim", "hatc": "#3a3a2a"}, seed=3), P("soldier42", 860, 640, .9, look={"coat": "#5a5a3a", "hat": "brim", "hatc": "#3a3a2a"}, seed=5), I("text", text="300 SOLDIERS", fs=80, y=170, at=.4)], time="day", focus=640))
sc("Karin asks you: is this ship safe? You've heard the gossip about the test. Do you tell her to stay ashore?",
   V("harbor", [KARIN(540, 660, 1.1, face="worry"), YOU(760, 660, 1.1, face="look")], quay=True, time="day", bubble={"text": "IS IT SAFE?", "x": 520, "y": 230}, focus=640))
sc("She's so excited. And it's only a short trip, a few hours. You let her come.",
   V("harbor", [YOU(420, 660, 1.0, pose="walk", dx=220, dxDur=5), KARIN(260, 660, .95, pose="walk", dx=220, dxDur=5, face="happy")], quay=True, time="day", focus=520))

ch("AFTERNOON  ·  CASTING OFF", "Afternoon: Casting off")
sc("In the afternoon, crowds gather along the shore. Stockholm wants to see the king's great ship.",
   V("harbor", [VASA(700, 460, .9), P("noble28", 240, 680, .85, face="happy"), P("wife28", 380, 680, .8, pose="cheer", face="happy"), P("child28", 500, 690, .6, pose="cheer", face="happy"), P("wright28", 1100, 680, .85, face="happy")], quay=True, time="day", badge=BD("AFTERNOON"), focus=640))
sc("The wind is blowing from the wrong way. So the crew has to pull the ship along the quay, using anchors and ropes.",
   V("deck", [P("sailor", 400, 640, .95, pose="row"), YOU(640, 640, 1, pose="row", face="stern"), P("sailor2", 880, 640, .95, pose="row")], time="day", focus=640))
sc("You haul until your hands burn. Slowly, she moves out into open water.",
   V("harbor", [VASA(560, 470, 1, dx=180, dxDur=7)], time="day", focus=640))
sc("Then the last rope is cast off. The sailors climb the rigging and set four of her ten sails.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4), I("text", text="4 OF 10 SAILS", fs=70, y=140, at="@four")], time="day", focus=640))
sc("A salute is fired from her cannons. The crowd on the shore cheers.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4), I("text", text="BOOM!", fs=130, y=200, at="@salute")], time="day", shakeAt="@salute", smoke=.1, smokeAt="@salute", smokeDur=1.5, focus=640))
sc("For the salute, the gunports on both decks are open. And nobody closes them.",
   V("harbor", [VASA(700, 470, 1.4, sails="set", nsails=4)], time="day", cam="zoom", zoomAt=.5, cx=640, cy=480, bubble={"text": "STILL OPEN", "x": 640, "y": 190, "at": "@nobody"}, focus=640))
sc("You're down on the lower gun deck, next to your cannon. Through the open port, the water is close. Very close.",
   V("below", [I("cannon", x=900, y=560, s=1.1), YOU(520, 640, 1.05, face="worry")], bubble={"text": "SO CLOSE...", "x": 960, "y": 300, "tail": "right"}, focus=700))

ch("THE FIRST GUST", "The first gust")
sc("The ship glides along under the high cliffs of Södermalm. Here, the cliffs block most of the wind.",
   V("harbor", [VASA(640, 470, 1, sails="set", nsails=4, dx=120, dxDur=8)], castle=False, time="day", focus=640))
sc("Then a small gust catches the sails. The whole ship leans over.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4, heel=14, heelAt="@gust", heelDur=3)], castle=False, time="day", fx=["wind"], focus=640))
sc("Below decks, cannons strain at their ropes. People grab whatever they can.",
   V("below", [I("cannon", x=900, y=560, s=1.1), YOU(520, 640, 1.05, face="shock", pose="cling")], storm=2, shakeAt=.3, focus=700))
sc("Slowly, she rights herself. On the shore, people laugh with relief.",
   V("harbor", [VASA(700, 460, .9, sails="set", nsails=4), P("noble28", 300, 680, .85, face="happy"), P("wife28", 440, 680, .8, face="happy", pose="cheer")], quay=True, time="day", focus=600))
sc("But you felt it. She didn't want to come back.",
   V("below", [YOU(640, 640, 1.15, face="worry")], cam="in", focus=640))
sc("Now you face a choice. Stay at your post by the open gunport, as ordered? Or quietly head for the ladder up to the open deck?",
   V("below", [I("cannon", x=320, y=560, s=1), YOU(640, 640, 1.05, face="look"), I("raw", svg='<g stroke="#1a1a1a" stroke-width="5"><path d="M1000 600 L1080 120 M1100 600 L1180 120" /><path d="M1012 530 L1112 530 M1024 460 L1124 460 M1036 390 L1136 390 M1048 320 L1148 320 M1060 250 L1160 250 M1072 180 L1172 180"/></g>')], bubble={"text": "STAY?", "x": 360, "y": 260}, bubble2={"text": "OR GO UP?", "x": 1000, "y": 200, "at": "@ladder", "tail": "right"}, focus=700))
sc("Leaving your post without orders could get you punished.",
   V("deck", [CAPT(640, 640, 1.1, face="stern", pose="point")], time="day", bubble={"text": "STAY AT YOUR GUNS!", "x": 660, "y": 190}, focus=640))
sc("You tell yourself it's nothing. But you move a few steps closer to the ladder.",
   V("below", [YOU(520, 640, 1.0, pose="walk", dx=300, dxDur=5, face="worry"), I("raw", svg='<g stroke="#1a1a1a" stroke-width="5"><path d="M1000 600 L1080 120 M1100 600 L1180 120" /><path d="M1012 530 L1112 530 M1024 460 L1124 460 M1036 390 L1136 390 M1048 320 L1148 320 M1060 250 L1160 250 M1072 180 L1172 180"/></g>')], focus=800))

ch("TEGELVIKEN  ·  THE SECOND GUST", "Tegelviken: The second gust")
sc("The ship passes the cliffs and comes out into open water, near a place called Tegelviken.",
   V("harbor", [VASA(640, 470, 1, sails="set", nsails=4, dx=100, dxDur=7)], castle=False, time="day", badge=BD("TEGELVIKEN"), focus=640))
sc("Here the wind is stronger. A much bigger gust slams into the sails.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4, heel=10, heelAt=.2, heelDur=1.2)], castle=False, time="day", fx=["wind"], shakeAt="@slams", focus=640))
sc("This time, Vasa leans over, and keeps on leaning.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4, tilt=24, tiltAt=.3, tiltDur=3)], castle=False, time="day", fx=["wind"], focus=640))
sc("The lower gunports dip under the surface. And through every open port, the sea pours in.",
   V("harbor", [VASA(700, 470, 1.4, sails="set", nsails=4, tilt=24, tiltDur=.01, flood=True, floodAt="@pours")], castle=False, time="day", cam="zoom", zoomAt=.3, cx=600, cy=470, focus=600))
sc("On your deck, the water bursts through the ports in thick jets. Cannons break loose. Barrels and chests slide across the floor.",
   V("below", [I("cannon", x=900, y=560, s=1.1, rot=-12), YOU(480, 640, 1.05, face="shock", pose="cling"), I("debris", n=8, y=420, h=200)], storm=3, shakeAt=.2, smoke=.1, focus=640))
sc("In the half dark, everyone scrambles for the narrow ladders.",
   V("below", [P("sailor", 360, 640, .95, pose="run"), P("sailor2", 560, 640, .95, pose="run"), YOU(760, 640, 1, pose="run", face="worry"), I("raw", svg='<g stroke="#1a1a1a" stroke-width="5"><path d="M1000 600 L1080 120 M1100 600 L1180 120" /><path d="M1012 530 L1112 530 M1024 460 L1124 460 M1036 390 L1136 390 M1048 320 L1148 320 M1060 250 L1160 250 M1072 180 L1172 180"/></g>')], storm=3, focus=760))
sc("Ahead of you, a woman is struggling up the ladder with a small child. Do you push past them, or lift the child up first?",
   V("below", [P("wife28", 1060, 560, .85, pose="armsup", face="shock", look={"dress": "#5a6a3a"}), P("child28", 960, 640, .6, face="shock"), YOU(700, 640, 1, face="worry")], storm=3, bubble={"text": "HELP!", "x": 1000, "y": 200, "tail": "right"}, focus=860))
sc("You lift the child. Hands from above pull you all up through the hatch.",
   V("deck", [YOU(560, 640, 1.05, pose="armsup", face="stern"), P("child28", 560, 380, .6, face="worry"), P("sailor", 840, 640, 1, pose="armsup")], storm=2, time="day", focus=640))
sc("Up on deck, the world is sideways. The sails are almost touching the water.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4, tilt=34, tiltDur=.01)], castle=False, time="day", fx=["wind"], focus=640))
sc("You find Karin, clinging to the rail. There's no time to think. Together, you jump.",
   V("deck", [KARIN(520, 640, 1, pose="cling", face="shock"), YOU(760, 640, 1.05, face="stern", pose="point")], storm=3, time="day", bubble={"text": "JUMP!", "x": 780, "y": 200}, focus=640))
sc("And within minutes, the most powerful warship in the world goes down, flags still flying, in thirty-two meters of water.",
   V("harbor", [VASA(640, 470, 1.05, sails="set", nsails=4, tilt=40, tiltDur=.01, sink=1.3, sinkAt=.4, sinkDur=5), I("count", to=32, post=" M", at="@thirty-two", dur=1.5, fs=90, y=170)], castle=False, time="day", focus=640))
sc("She has sailed about thirteen hundred meters. Less than a mile. From casting off to sinking, perhaps twenty minutes.",
   V("black", [I("text", text="1,300 METERS", fs=100, y=300, at=.4), I("text", text="ABOUT 20 MINUTES", fs=64, y=450, c="#fff", at="@perhaps")], focus=640))

ch("IN THE WATER", "In the water")
sc("The water is cold, even in August. Around you, people are shouting, swimming, holding on to barrels and planks.",
   V("harbor", [I("debris", n=8, y=440, h=120), YOU(560, 770, 1, pose="cling", face="shock"), KARIN(760, 770, .95, pose="cling", face="shock"), I("raw", svg='<rect y="615" width="1280" height="110" fill="#3a8fbf" opacity=".95"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>')], castle=False, time="day", focus=640))
sc("Small boats from the shore are already rowing out toward you.",
   V("harbor", [{"k": "boat", "x": 900, "y": 520, "s": 1, "dx": -300, "dxDur": 6}], castle=False, time="day", focus=640))
sc("The nearest land is the island of Beckholmen, about a hundred and twenty meters away. Do you swim for it, or hold on and wait for a boat?",
   V("harbor", [YOU(560, 770, 1.05, pose="cling", face="look"), I("raw", svg='<rect y="615" width="1280" height="110" fill="#3a8fbf" opacity=".95"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>'), I("text", text="120 M TO SHORE", fs=72, y=170, at="@hundred")], castle=False, time="day", bubble={"text": "SWIM? OR WAIT?", "x": 760, "y": 300}, focus=600))
sc("Karin can't swim. In 1628, many people can't. You hold her up, and you wait.",
   V("harbor", [YOU(560, 770, 1.05, pose="cling", face="stern"), KARIN(720, 770, 1, pose="cling", face="worry"), I("raw", svg='<rect y="615" width="1280" height="110" fill="#3a8fbf" opacity=".95"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>')], castle=False, time="day", focus=640))
sc("A boat pulls you both out of the water. You're shaking, but you're alive.",
   V("harbor", [{"k": "boat", "x": 640, "y": 540, "s": 1.2}, YOU(560, 600, .8, face="sad", shiver=1), KARIN(720, 600, .75, face="sad", shiver=1)], castle=False, time="day", focus=640))
sc("Many others are not so lucky. Some are trapped below decks. Others are pulled down with the ship.",
   V("black", [I("text", text="TRAPPED BELOW", fs=90, y=380, c="#fff", at=.5)], focus=640))
sc("Most historians think about thirty people died that afternoon. Some accounts say it was closer to fifty.",
   V("black", [I("count", to=30, at=.3, dur=1.5, fs=150, y=330), I("text", text="OR UP TO 50?", fs=60, y=480, c="#fff", at="@fifty")], focus=640))

ch("THE CAPTAIN", "The captain")
sc("Captain Söfring Hansson was dragged under by the sinking ship. He barely made it back to the surface.",
   V("harbor", [CAPT(640, 780, 1.1, pose="cling", face="shock"), I("raw", svg='<rect y="615" width="1280" height="110" fill="#3a8fbf" opacity=".95"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>')], castle=False, time="day", focus=640))
sc("That same day, he's arrested.",
   V("room", [CAPT(520, 640, 1.05, face="sad"), P("noble28", 800, 640, 1.05, face="stern", pose="point")], wall="#8a7a6a", badge=["1628", "THE INQUIRY"], bubble={"text": "ARRESTED", "x": 800, "y": 200, "tail": "right"}, focus=640))
sc("When the news reaches the king in Prussia, he is furious. He wants the guilty found and punished.",
   V("fields", [KING(640, 640, 1.15, face="stern"), I("paper", x=980, y=340, s=.8, title="FIND THE GUILTY", sub="", at=1.2, fs=30)], time="grey", focus=760))
sc("In front of a court of inquiry, Hansson swears that the guns were tied down, and that nobody on board was drunk.",
   V("church", [CAPT(640, 640, 1.1, face="worry", pose="armsup")], bubble={"text": "NOBODY WAS DRUNK!", "x": 640, "y": 190}, focus=640))
sc("It was just a small gust of wind, he says. A mere breeze.",
   V("church", [CAPT(640, 640, 1.1, face="sad")], bubble={"text": "A MERE BREEZE.", "x": 640, "y": 190}, focus=640))
sc("Then the questions turn to the ship herself. Why was she so unstable? Who approved her shape?",
   V("room", [P("noble28", 460, 640, 1, face="stern"), P("noble28", 820, 640, 1, face="stern", flip=True, look={"hair": "#5a4030"})], wall="#8a7a6a", bubble={"text": "WHO IS TO BLAME?", "x": 640, "y": 190, "tail": "center"}, focus=640))
sc("The builder was dead. And the king himself had approved her measurements.",
   V("fields", [KING(640, 640, 1.15, face="worry")], time="grey", fx=["sepia"], bubble={"text": "THE KING?", "x": 640, "y": 190, "at": "@king"}, focus=640))
sc("In the end, by most accounts, nobody was ever punished.",
   V("plain", [I("paper", x=640, y=360, title="NO ONE PUNISHED", sub="Inquiry, 1628", at=.4, fs=44)], color="#3a3a4a", focus=640))

ch("1664  ·  THE DIVING BELL", "1664: The diving bell")
sc("Just days after the sinking, an English engineer tries to raise her. He pulls her upright on the seabed, but he can't lift her.",
   V("underwater", [I("wreck", x=640, y=600, s=1, lightAt=0)], badge=["1628", None], focus=640))
sc("Decades later, in the 1660s, two men try something new. Hans Albrecht von Treileben and Andreas Peckell use a diving bell.",
   V("underwater", [I("bell", x=640, y=260, y0=-200, dur=3, s=1)], badge=["1664", None], focus=640))
sc("A diver stands on a platform under a heavy metal bell. The air trapped inside lets him breathe, thirty meters down, in the dark and the cold.",
   V("underwater", [I("bell", x=640, y=230, s=1.05), P("diver", 640, 400, .5, face="worry"), I("text", text="30 METERS DOWN", fs=64, y=600, c="#fff", at="@thirty")], focus=640))
sc("An Italian priest watched one dive. After about fifteen minutes, the diver came up shivering with cold.",
   V("harbor", [P("priest28", 460, 660, 1, face="look", look={"coat": "#5a2a2a"}), P("diver", 780, 660, 1, face="sad", shiver=1)], castle=False, time="grey", bubble={"text": "SO COLD!", "x": 820, "y": 220, "tail": "right"}, focus=640))
sc("Working like this, with hooks and tongs, they bring up more than fifty of Vasa's bronze cannons.",
   V("harbor", [I("cannon", x=640, y=560, s=1.2, rot=-8), I("count", to=50, pre="", post="+", at=.6, dur=1.8, fs=120, y=220)], castle=False, time="grey", focus=640))
sc("After that, the wreck sinks deeper into the mud, and into legend.",
   V("underwater", [I("wreck", x=640, y=640, s=.9), I("text", text="LOST", fs=120, y=300, at=.8)], fx=["night"], focus=640))

ch("1956  ·  BLACK OAK", "1956: Black oak")
sc("Almost three hundred years later, an engineer named Anders Franzén becomes obsessed with old Swedish shipwrecks.",
   V("desk", [FRANZ(560, 640, 1.05, face="look"), I("paper", x=880, y=340, s=.8, title="VASA, 1628", sub="Lost in Stockholm harbor", at=1.0, fs=30)], badge=["1956", None], focus=640))
sc("He knows a secret about the Baltic Sea. Its water isn't salty enough for shipworms, the little creatures that eat wooden wrecks almost everywhere else.",
   V("underwater", [I("text", text="NO SHIPWORMS", fs=90, y=280, at="@shipworms")], focus=640))
sc("So the oak of Vasa could still be down there, almost whole.",
   V("underwater", [I("wreck", x=640, y=600, s=1.05, lightAt=.5)], focus=640))
sc("For years, he drags the harbor with a homemade metal tube that punches into the seabed. He pulls up old stoves, bicycles, dead cats.",
   V("harbor", [{"k": "boat", "x": 640, "y": 540, "s": 1.1}, FRANZ(640, 600, .8, face="sad"), I("text", text="STOVES. BIKES. CATS.", fs=56, y=160, at="@stoves")], castle=False, time="grey", focus=640))
sc("Then, in August 1956, near Beckholmen, the tube comes up with a plug of black oak.",
   V("harbor", [FRANZ(560, 660, 1.1, face="shock", pose="point"), I("text", text="BLACK OAK!", fs=100, y=200, at="@black")], quay=True, castle=False, time="day", badge=["AUG 1956", None], focus=600))
sc("A navy diver, Per Edvin Fälting, goes down to look. In the dark, he feels his way along a huge wooden wall.",
   V("underwater", [I("wreck", x=780, y=600, s=1.1), P("diver", 380, 640, .9, pose="walk", dx=120, dxDur=5)], fx=["night"], focus=560))
sc("Over the telephone line, he reports a gunport. Then another. Then a second row. It must be the Vasa.",
   V("underwater", [I("wreck", x=780, y=600, s=1.1, name="VASA", lightAt="@second"), P("diver", 480, 640, .9, face="shock", pose="point")], bubble={"text": "TWO ROWS!", "x": 420, "y": 230}, focus=600))

ch("1961  ·  THE RAISING", "1961: The raising")
sc("Raising her takes years. Navy divers dig six tunnels under the hull with water jets, in total darkness.",
   V("underwater", [I("wreck", x=640, y=600, s=1), P("diver", 300, 640, .8, pose="cling"), I("text", text="6 TUNNELS", fs=90, y=230, at="@six")], fx=["night"], badge=["1957-1961", None], focus=640))
sc("Steel cables go through the tunnels, up to two lifting pontoons on the surface.",
   V("harbor", [I("pontoon", x=360, y=500, name="ODEN"), I("pontoon", x=920, y=500, name="FRIGG")], castle=False, time="day", focus=640))
sc("Step by step, eighteen times, they lift her and move her into shallower water.",
   V("harbor", [I("pontoon", x=360, y=500, name="ODEN"), I("pontoon", x=920, y=500, name="FRIGG"), I("count", to=18, post=" LIFTS", at=.5, dur=2, fs=100, y=200)], castle=False, time="day", focus=640))
sc("On the morning of April twenty-fourth, 1961, after three hundred and thirty-three years, Vasa breaks the surface. It's shown live on television.",
   V("harbor", [VASA(640, 600, 1.05, broken=3, flags=False, sink=-.6, sinkAt=.3, sinkDur=5, waterY=500), P("tv61", 1100, 680, .8, face="shock", pose="point")], castle=False, time="day", badge=["APR 24, 1961", None], focus=640))
sc("Inside, they find tens of thousands of objects. Coins, clothes, tools, barrels of food. And six sails, still folded in their locker.",
   V("museum", [I("text", text="COINS", fs=60, y=180, at="@coins"), I("text", text="CLOTHES", fs=60, y=270, at="@clothes"), I("text", text="6 SAILS", fs=80, y=400, c="#ffd21f", at="@six")], focus=640))
sc("They also find the remains of at least fifteen people who never got out.",
   V("black", [I("count", to=15, pre="", post="+", at=.4, dur=1.5, fs=140, y=380)], focus=640))
sc("Scientists still study them. In 2023, DNA showed that one skeleton, long thought to be a man, was actually a woman.",
   V("museum", [P("scientist", 640, 660, 1.05, face="shock"), I("text", text="DNA", fs=110, y=220, at="@dna")], focus=640))
sc("For seventeen years, the hull is sprayed with a waxy chemical, to stop the old wood from cracking as it dries.",
   V("museum", [VASA(640, 460, 1, broken=3, flags=False, waterY=1000), I("count", to=17, post=" YEARS", at="@seventeen", dur=1.5, fs=80, y=150)], fx=["rain"], focus=640))
sc("Today, Vasa stands in her own museum in Stockholm. More than a million people a year come to see her. Almost all of her is original.",
   V("museum", [VASA(640, 450, 1.2, flags=False, waterY=1000), P("modern", 300, 690, .75, face="happy", pose="point"), P("woman42", 1000, 690, .7, face="happy")], badge=["TODAY", None], cam="out", focus=640))

ch("THE ANSWER  ·  WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? Of the roughly hundred and fifty people on board, most did.",
   V("black", [I("count", to=150, at=.3, dur=1.8, fs=130, y=330), I("text", text="MOST SURVIVED", fs=60, y=480, c="#fff", at="@most")], badge=BD(None), focus=640))
sc("Most of the remains were found inside the hull, below decks. The people up top, or close to a ladder, had the best chance.",
   V("deck", [YOU(560, 640, 1.05, face="calm"), KARIN(780, 640, 1, face="calm")], time="day", focus=640))
sc("If you stayed at your cannon on the lower gun deck, your chances were far worse.",
   V("below", [I("cannon", x=900, y=560, s=1.1), YOU(520, 640, 1.05, face="sad")], fx=["dark"], focus=640))
sc("If you moved toward the ladder after that first gust, and helped that child up, you probably made it out.",
   V("harbor", [{"k": "boat", "x": 640, "y": 540, "s": 1.2}, YOU(560, 600, .8, face="calm"), P("child28", 720, 600, .55, face="happy")], castle=False, time="dusk", focus=640))
sc("Remember those little square doors? Many historians think that if they'd been closed, she might not have sunk that day. But top-heavy as she was, she would never have been safe.",
   V("harbor", [VASA(640, 470, 1.25), I("text", text="OPEN PORTS", fs=80, y=170, at="@closed")], time="dusk", cam="in", focus=600))
sc("Which choice would you have made? Stay at your post, or head for the ladder? Tell me in the comments. And subscribe, for a new true story every day.",
   V("below", [YOU(640, 640, 1.05, face="look")], bubble={"text": "STAY?", "x": 330, "y": 230}, bubble2={"text": "THE LADDER?", "x": 960, "y": 280, "at": 2.0, "tail": "right"}, focus=640))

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

FOOT = "Subscribe: a new true story every day"
TAIL = "\n\nAnimated story based on historical accounts."
SUB = "\n\nSubscribe for a new true story every day."
FS = "Subscribe: a new true story every day"
shorts = [
 # 0 cut: POV, "you" + exact number
 {"label": "20 MINUTES", "footer": FS, "title": "You Have 20 Minutes on the Most Powerful Warship in the World #Shorts",
  "description": "Stockholm, August 10, 1628: the king's giant new warship Vasa sets sail, with every gunport open. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Vasa #Shorts" + SUB,
  "blocks": [B("and she has only twenty minutes left.", "Then the last rope is cast off"),
             B("Stockholm, 1628. The Vasa is the king's giant new warship, with sixty-four cannons and two gun decks.", "Still, she's beautiful"),
             B("Weeks ago, thirty men ran across her deck, and she almost tipped over. Nobody told the king.", "One day, Captain"),
             B("Today, every gunport is open. A gust hits. She leans, and the sea pours in.", "The lower gunports dip"),
             B("You're on the lower deck. Stay at your cannon, or run for the ladder?", "On your deck, the water bursts"),
             B("About thirty people won't make it. But right now, the crowd on shore is cheering their beautiful ship,", "In the afternoon, crowds gather")]},
 # 1 standalone: the animal formula (AI-image style test) -> built separately in /home/claude/ep_bear
 # 2 cut: POV choice
 {"label": "STAY OR GO?", "footer": FS, "title": "One Gust of Wind. Do You Leave Your Cannon? #Shorts",
  "description": "1628, the lower gun deck of the Swedish warship Vasa: the ship leans once and comes back. What do you do? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Vasa #Shorts" + SUB,
  "blocks": [B("or run for the ladder?", "You tell yourself it's nothing"),
             B("Stockholm, 1628. You're a sailor on the lower gun deck of the brand-new warship Vasa.", "You're down on the lower gun deck"),
             B("A small gust hits. The whole ship leans over, then slowly comes back.", "Then a small gust"),
             B("Leaving your post could get you punished. Through the open gunport, the water is very close.", "Now you face a choice", fx=700),
             B("Minutes later, a bigger gust. She leans, and keeps on leaning. The sea pours in.", "This time, Vasa leans"),
             B("Most of the dead were found below decks. So, after that first gust, do you stay at your cannon,", "But you felt it")]},
 # 3 standalone: the "found" formula (cartoon)
 {"label": "FOUND BY DIVERS", "title": "Found by Sponge Divers: A 2,000-Year-Old Machine With Gears #Shorts", "footer": FS, "standalone": True, "style": "cartoon",
  "description": "In 1900, Greek sponge divers found a 2,000-year-old shipwreck off Antikythera. Inside a lump of bronze: gears. Newest full story: {LONG_URL}" + TAIL + " Sources: Wikipedia (Antikythera wreck), History.com, Woods Hole Oceanographic Institution.\n\n#History #Antikythera #Archaeology #Shorts" + SUB,
  "blocks": [B("full of tiny bronze gears.", v=V("museum", [I("gears", x=640, y=380, s=1.3, spin=.6)], badge=["1902", None], focus=640)),
             B("Easter, 1900. Greek sponge divers shelter from a storm near the island of Antikythera.",
               v=V("sea", [{"k": "boat", "x": 640, "y": 500, "s": 1.2}], storm=2, time="grey", fx=["rain", "wind"], badge=["EASTER 1900", None], focus=640)),
             B("A diver goes down forty-five meters and comes back terrified, talking about bodies.",
               v=V("underwater", [P("diver", 640, 640, 1, face="shock", pose="cover"), I("text", text="BODIES?!", fs=90, y=200, at="@bodies")], fx=["night"], focus=640)),
             B("They're statues, from a shipwreck two thousand years old.",
               v=V("underwater", [I("wreck", x=640, y=620, s=.9, lightAt=.3), I("text", text="STATUES", fs=90, y=200, at="@statues")], focus=640)),
             B("In 1902, someone spots a gear wheel inside a lump of corroded bronze.",
               v=V("museum", [P("scientist", 460, 660, 1, face="shock", look={"coat": "#3a3a42", "hat": "none"}), I("gears", x=860, y=380, s=.7, spin=0, c="#5a6a4a")], badge=["MAY 1902", None], focus=640)),
             B("Scans show it predicted eclipses, Moon phases, even the Olympic Games.",
               v=V("black", [I("gears", x=640, y=420, s=1, spin=1), I("text", text="ECLIPSES", fs=64, y=130, c="#fff", at="@eclipses"), I("text", text="OLYMPICS", fs=64, y=640, c="#ffd21f", at="@olympic")], focus=640)),
             B("It's often called the world's first computer. And it was just a corroded lump,",
               v=V("museum", [I("gears", x=640, y=380, s=1.1, spin=.3, c="#5a6a4a"), I("text", text="THE FIRST COMPUTER?", fs=60, y=120, at="@computer")], focus=640))]},
 # 4 cut: strange object
 {"label": "THESE LITTLE DOORS", "footer": FS, "title": "These Little Doors Sank the Most Powerful Ship in the World #Shorts",
  "description": "Stockholm, 1628: the warship Vasa sank on her maiden voyage, after less than a mile. Full story: {LONG_URL}" + TAIL + "\n\n#History #Vasa #Shipwreck #Shorts" + SUB,
  "blocks": [B("these little square doors.", "Before you go below"),
             B("In 1628, Sweden launched the Vasa. Seven hundred carvings, sixty-four cannons, and two full gun decks.", "Still, she's beautiful"),
             B("She was far too top-heavy, but the king wanted her at sea.", "So what happens next"),
             B("On her first voyage, every gunport was open for the salute.", "For the salute, the gunports"),
             B("A gust tipped her, the ports dipped under, and the sea rushed in. She sank in minutes, in front of the crowd.", "The lower gunports dip"),
             B("She sailed less than a mile. And what let the water in were", "And within minutes, the most powerful")]},
 # 5 cut: discovery + parallel person (Franzén)
 {"label": "BLACK OAK", "footer": FS, "title": "Found With a Homemade Tube: A Warship Lost for 333 Years #Shorts",
  "description": "In 1956, Anders Franzén found the Swedish warship Vasa, sunk in 1628, with a homemade coring tube. Full story: {LONG_URL}" + TAIL + "\n\n#History #Vasa #Shipwreck #Shorts" + SUB,
  "blocks": [B("a plug of black oak.", "Then, in August 1956"),
             B("In 1628, the warship Vasa sank in Stockholm harbor after sailing less than a mile.", "And within minutes, the most powerful"),
             B("Three hundred years later, an engineer named Anders Franzén had a hunch. The Baltic has no shipworms. The wood could still be there.", "He knows a secret"),
             B("For years he dragged a homemade metal tube along the seabed. Old stoves. Bicycles. Dead cats.", "For years, he drags"),
             B("A diver went down and felt two rows of gunports. In 1961, they lifted her out, almost whole.", "Over the telephone line"),
             B("And it all started in August 1956, when his tube came up with", "Almost three hundred years later")]},
]

EP = {
 "slug": "vasa-1628",
 "title": "24 Hours on the Vasa, 1628",
 "title_yt": "24 Hours on the Vasa, 1628: Would You Have Survived?",
 "description": "August 10, 1628. You're a 19-year-old sailor on the Vasa, the most powerful warship in the world, about to leave Stockholm on her maiden voyage with every gunport open. Weeks ago, 30 men ran across her deck and she almost tipped over. Nobody told the king. She will sail less than a mile. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Vasa Museum (vasamuseet.se: The Disaster, The Search for Vasa, The Salvage, First Salvage Efforts, research on the skeletons); Encyclopaedia Britannica, \"Vasa\"; The Irish Times (2023), \"The Vasa was one of the most powerful ships in the world for about 20 minutes\"; Mental Floss, \"The Vasa: the quest to save the world's most famous shipwreck\"; US Naval Institute Proceedings (1969), \"The Two Voyages of the Wasa\"; All That's Interesting.\n\nSources disagree on some details: the number of people on board (about 150 to 200) and the dead (about 30, some say up to 50), the exact number of guns, whether anyone was punished after the inquiry, and how many skeletons were found. The main character and his wife are fictional; the ship, the places, the events and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #Vasa",
 "tags": ["vasa", "vasa ship", "vasa museum", "shipwreck", "1628", "stockholm", "sweden history", "warship", "maiden voyage", "would you survive", "history", "pov history", "animated history", "gustav adolf", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "SANK IN\n20 MINUTES",
 "thumb_scene": find("This time, Vasa leans"),
 "thumb_t": 3.0, "thumb_dx": 360,
 "title_card": {"after_scene": 5, "lines": ["24 HOURS ON THE VASA, 1628", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

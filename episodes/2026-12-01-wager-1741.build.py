import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
YOU = lambda x, y=630, s=1, **kw: P("you", x, y, s, **kw)
CHEAP = lambda x, y=630, s=1, **kw: P("cheap", x, y, s, **kw)
BYRON = lambda x, y=630, s=1, **kw: P("byron", x, y, s, **kw)
BULK = lambda x, y=630, s=1, **kw: P("bulkeley", x, y, s, **kw)
CUMM = lambda x, y=630, s=1, **kw: P("cummins", x, y, s, **kw)
KING = lambda x, y=630, s=1, **kw: P("king41", x, y, s, **kw)
BAYNES = lambda x, y=630, s=1, **kw: P("baynes", x, y, s, **kw)
TAR = lambda x, y=630, s=1, **kw: P("tar41", x, y, s, **kw)
def SHIP(x=640, y=470, s=1, **kw):
    d = {"k": "ship", "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
NIGHTSEA = '<rect y="615" width="1280" height="110" fill="#1f3e5a" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#9cc0d8" stroke-width="5" fill="none"/>'
GREYSEA = '<rect y="615" width="1280" height="110" fill="#4a6270" opacity=".96"/><path d="M0 617 Q160 607 320 617 T640 617 T960 617 T1280 617" stroke="#d6eef8" stroke-width="5" fill="none"/>'
WATER = lambda night=True: I("raw", svg=NIGHTSEA if night else GREYSEA)
BD = lambda d, h=None: [d, h]
MAP = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M520 60 Q600 160 590 260 Q580 380 620 470 Q650 560 700 640 L760 700 L700 700 Q600 600 560 500 Q520 380 540 260 Q545 160 500 70Z" fill="#c9b88a"/>'
       '<path d="M760 60 Q900 120 980 200 Q1060 300 1000 420 Q930 520 820 600 L760 700" fill="none"/></g>'
       '<circle cx="548" cy="470" r="14" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>')

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

ch("", "Intro")
sc("Twenty-four hours from now, your ship will be smashed on the rocks, at the very end of the world.",
   V("wagersea", [I("rocks", x=640, y=640, s=1.3, n=7), SHIP(640, 470, .8, broken=1, tilt=8, tiltDur=2)], storm=2, time="stormnight", fx=["rain"], badge=["MAY 13, 1741", None], focus=640))
sc("And somewhere below your feet, there's a locked room full of brandy and wine. Remember that room.",
   V("below", [I("barrel", x=480, y=600, s=1.1, label="BRANDY"), I("barrel", x=640, y=600, s=1.1), I("barrel", x=800, y=600, s=1.1, label="WINE"), I("text", text="REMEMBER THIS ROOM", fs=56, y=130, at="@remember")], fx=["dark"], cam="zoom", zoomAt=.4, cx=640, cy=500, focus=640))
sc("What happens after the wreck will become one of the strangest survival stories ever told. Starvation. Mutiny. Murder. And two groups who come home with two different stories.",
   V("island", [YOU(640, 650, 1.1, face="worry")], storm=1, wreck=True, fx=["rain"], focus=640))
sc("Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("deck", [YOU(640, 640, 1.1, face="stern")], storm=2, time="grey", focus=640))

ch("1740  ·  THE SQUADRON", "1740: The squadron")
sc("September eighteenth, 1740. Six British warships sail from Spithead, on the south coast of England.",
   V("sea", [SHIP(400, 470, .6, sails="set"), SHIP(760, 450, .5, sails="set"), SHIP(1060, 480, .55, sails="set")], time="day", badge=["SEPT 18, 1740", "SPITHEAD"], focus=640))
sc("Britain is at war with Spain. Their commander, George Anson, has orders to sail around South America and raid Spain's Pacific empire.",
   V("plain", [I("raw", svg=MAP), P("admiral", 300, 640, 1.1, face="stern", pose="point")], color="#2f4a6a", focus=560))
sc("You're a young seaman on the smallest of the warships, the Wager. She used to be a merchant ship, built to carry spices and cloth from India.",
   V("deck", [YOU(640, 640, 1.1, face="calm")], time="day", bubble={"text": "THE WAGER", "x": 640, "y": 210}, focus=640))
sc("Now her hold is crammed with the squadron's supplies. Spare guns. Shot. Barrels of food. And spirits for the crew.",
   V("below", [I("barrel", x=360, y=600), I("barrel", x=480, y=600), I("cannon", x=800, y=600, s=1), I("barrel", x=1060, y=600)], focus=640))
sc("She also carries soldiers. Many are old, sick men called invalids. Some can barely walk.",
   V("below", [P("marine41", 460, 640, 1, face="sad"), P("townsman", 760, 640, .95, face="worry", look={"wig": "#d8d0c0", "hat": "none"})], focus=620))
sc("Your captain is Dandy Kidd. And your first big test is waiting at the bottom of the world. Cape Horn.",
   V("deck", [P("officer", 640, 640, 1.15, face="stern")], time="day", focus=640))

ch("MARCH 1741  ·  CAPE HORN", "March 1741: Cape Horn")
sc("March, 1741. The Wager rounds Cape Horn, in the cold southern autumn.",
   V("sea", [SHIP(640, 470, .9, broken=1)], storm=3, time="grey", fx=["snow"], badge=["MARCH 1741", "CAPE HORN"], focus=640))
sc("For weeks, the wind and waves never stop. Sails rip. Ropes freeze. Men fall from the rigging.",
   V("deck", [YOU(520, 640, 1.05, pose="cling", face="shock"), TAR(820, 640, 1, pose="cling", face="worry")], storm=3, time="grey", fx=["snow"], focus=640))
sc("And a worse enemy is already on board. Scurvy. There's no fresh fruit or vegetables, and bodies start falling apart.",
   V("below", [I("text", text="SCURVY", fs=110, y=200, at="@scurvy", c="#e8c14a")], fx=["dark"], focus=640))
sc("Gums swell. Teeth come loose. Old wounds, healed years ago, open up again.",
   V("below", [TAR(640, 640, 1.1, face="sad", pose="sit")], fx=["dark"], focus=640))
sc("Across the squadron, hundreds of men die. They're buried at sea, one after another.",
   V("sea", [SHIP(640, 470, .9, broken=1)], time="grey", storm=1, fx=["sepia"], focus=640))
sc("Captain Kidd is dead too. He fell ill before the Horn. His replacement is Lieutenant David Cheap.",
   V("deck", [CHEAP(640, 640, 1.15, face="stern", look={"sling": 0})], time="grey", storm=1, bubble={"text": "I COMMAND NOW", "x": 640, "y": 210}, focus=640))
sc("Cheap is brave, stubborn, and proud. He's never commanded a ship this size before.",
   V("deck", [CHEAP(560, 640, 1.1, face="stern", look={"sling": 0}), YOU(840, 640, 1, face="worry")], time="grey", focus=680))
sc("Then, in the storms, the Wager loses sight of the other ships. Now you're alone.",
   V("sea", [SHIP(640, 470, .8, broken=1)], storm=2, time="grey", fx=["rain"], cam="out", focus=640))
sc("Cheap's orders say to meet the squadron at an island off the coast of Chile. He's determined to get there.",
   V("plain", [I("raw", svg=MAP), CHEAP(300, 640, 1.05, face="stern", pose="point", look={"sling": 0})], color="#2f4a6a", focus=560))

ch("MAY 13  ·  9 AM  ·  LAND?", "May 13, 9 AM: Land?")
sc("May thirteenth, 1741. Nine in the morning. You're running north, along a coast nobody on board has seen.",
   V("deck", [YOU(640, 640, 1.05, face="look")], storm=2, time="grey", fx=["rain"], badge=["MAY 13, 1741", "9 AM"], focus=640))
sc("The carpenter, John Cummins, stares through the rain. He thinks he sees land to the west.",
   V("deck", [CUMM(560, 640, 1.1, face="worry", pose="point")], storm=2, time="grey", fx=["rain"], bubble={"text": "LAND?", "x": 600, "y": 210}, focus=640))
sc("Land to the west means you're inside a giant bay. A trap, with rocks on every side.",
   V("wagersea", [I("rocks", x=320, y=640, n=4), I("rocks", x=1000, y=650, n=4)], storm=2, time="grey", fx=["rain"], focus=640))
sc("But the officer of the watch, Lieutenant Baynes, sees nothing. He doesn't report it to the captain.",
   V("deck", [BAYNES(640, 640, 1.1, face="calm")], storm=2, time="grey", fx=["rain"], bubble={"text": "NOTHING THERE", "x": 640, "y": 210}, focus=640))
sc("Two in the afternoon. Now everybody can see it. Mountains, close, to the west and northwest.",
   V("wagersea", [YOU(640, 650, 1, face="shock", pose="point")], storm=2, time="grey", badge=BD("MAY 13, 1741", "2 PM"), focus=640))
sc("All hands are called on deck. But scurvy has left only a few men strong enough to haul the sails.",
   V("deck", [YOU(440, 640, 1, face="stern", pose="cling"), TAR(700, 640, .95, face="sad"), P("marine41", 940, 640, .95, face="sad")], storm=2, time="grey", fx=["rain"], bubble={"text": "ALL HANDS!", "x": 440, "y": 210}, focus=640))
sc("Captain Cheap rushes forward. On the wet ladder, he slips and falls. His shoulder is dislocated.",
   V("deck", [CHEAP(640, 640, 1.1, face="shock", lean=-25)], storm=2, time="grey", fx=["rain"], shakeAt=.8, focus=640))
sc("He's carried below, in terrible pain. Now the ship has no captain on deck.",
   V("below", [CHEAP(640, 640, 1.1, face="sad", pose="sit")], fx=["dark"], focus=640))
sc("Do you go up into the rigging, in the dark and the freezing rain, to fight the sails? Or do you stay below, with the sick?",
   V("deck", [YOU(640, 640, 1.05, face="worry")], storm=2, time="dusk", bubble={"text": "GO UP?", "x": 360, "y": 230}, bubble2={"text": "STAY BELOW?", "x": 920, "y": 230, "at": "@stay", "tail": "right"}, focus=640))
sc("You climb. All night, the crew tries to claw the ship away from the shore.",
   V("deck", [YOU(560, 640, 1, pose="cling", face="stern"), TAR(820, 640, 1, pose="cling", face="stern")], storm=3, time="stormnight", fx=["rain"], focus=640))

ch("MAY 14  ·  4:30 AM  ·  THE ROCKS", "May 14, 4:30 AM: The rocks")
sc("May fourteenth. Four thirty in the morning. It's still pitch dark.",
   V("black", [I("text", text="4:30 AM", fs=130, y=360, c="#fff", at=.3)], badge=["MAY 14, 1741", "4:30 AM"], focus=640))
sc("Then, a shudder runs through the whole ship. She's struck a rock.",
   V("deck", [YOU(640, 640, 1.05, face="shock", pose="cling")], storm=3, time="stormnight", fx=["rain", "shake"], focus=640))
sc("She hits again, and again. The tiller snaps. Now nobody can steer.",
   V("wagersea", [I("rocks", x=640, y=650, s=1.2, n=6), SHIP(640, 470, .8, broken=1, tilt=10, tiltDur=1)], storm=3, time="stormnight", fx=["rain"], shakeAt=.4, focus=640))
sc("Water pours into the hold. Some of the sick men are too weak to leave their hammocks. They never come up.",
   V("below", [I("raw", svg='<rect y="600" width="1280" height="120" fill="#2f5468" opacity=".85"/>')], storm=2, fx=["dark"], focus=640))
sc("Waves sweep the deck. Men cling to anything they can find.",
   V("deck", [YOU(480, 640, 1, pose="cling", face="shock"), TAR(760, 640, 1, pose="cling", face="shock"), I("wave", dur=1.6)], storm=3, time="stormnight", fx=["rain"], focus=640))
sc("As the sky gets lighter, the ship strikes one last time, and sticks fast between the rocks.",
   V("wagersea", [I("rocks", x=640, y=650, s=1.2, n=6), SHIP(640, 480, .8, broken=2, tilt=14)], storm=2, time="dawn", fx=["rain"], shakeAt=1, focus=640))
sc("She's not sinking yet. She's stuck, within sight of an island of black rock and dark, dripping forest.",
   V("island", [], storm=1, wreck=True, wreckX=900, time="dawn", fx=["rain"], cam="out", focus=700))
sc("This is the coast of Patagonia, in southern Chile. Winter is coming. And on this coast, it rains on most days of the year.",
   V("plain", [I("raw", svg=MAP), I("text", text="WAGER ISLAND", fs=56, y=120, at="@Patagonia")], color="#2f4a6a", focus=560))

ch("MAY 14  ·  MORNING  ·  THE BRANDY", "May 14, morning: The brandy")
sc("The officers start getting the boats over the side. The sick go first.",
   V("wagersea", [I("boat", x=520, y=600), I("rocks", x=1060, y=650, n=3)], storm=1, time="dawn", fx=["rain"], focus=600))
sc("But some of the crew have other plans. They break into the locked room. The brandy and the wine.",
   V("below", [KING(520, 640, 1.05, face="happy"), TAR(780, 640, 1, face="happy"), I("barrel", x=1050, y=600, label="BRANDY")], fx=["dark"], bubble={"text": "IT'S OURS!", "x": 520, "y": 200}, focus=640))
sc("They smash open the officers' chests. They put on the officers' fine coats, with gold lace, and swagger around the deck.",
   V("deck", [KING(640, 640, 1.15, face="happy", pose="armsup")], storm=1, time="dawn", fx=["rain"], focus=640))
sc("Among them, by several accounts, is the boatswain, John King. He's supposed to keep order. Instead, he's drinking.",
   V("deck", [KING(640, 640, 1.15, face="happy")], storm=1, time="dawn", bubble={"text": "THE BOSUN?!", "x": 640, "y": 210}, focus=640))
sc("They're having the party of their lives. And some of them refuse to leave the ship at all.",
   V("deck", [KING(520, 640, 1.05, face="stern", pose="point"), TAR(800, 640, 1, face="happy")], storm=1, time="dawn", bubble={"text": "WE STAY!", "x": 800, "y": 210}, focus=640))
sc("So here's your choice. The brandy is right there. It's warm, and you're freezing and terrified.",
   V("below", [YOU(520, 640, 1.05, face="worry"), I("barrel", x=820, y=600, s=1.2, label="BRANDY")], fx=["dark"], bubble={"text": "ONE DRINK?", "x": 520, "y": 210}, focus=640))
sc("Or the boat. A small, open boat, heading for a freezing, empty shore.",
   V("wagersea", [I("boat", x=640, y=600, s=1.2)], storm=1, time="dawn", fx=["rain"], bubble={"text": "THE BOAT?", "x": 640, "y": 230}, focus=640))
sc("You take the boat. Rowing through the cold spray, you watch the Wager shrink behind you.",
   V("island", [YOU(640, 760, .9, pose="row", face="stern"), I("boat", x=640, y=640, s=1.3)], storm=1, wreck=True, wreckX=1060, time="dawn", fx=["rain"], focus=640))

ch("MAY 14  ·  AFTERNOON  ·  ASHORE", "May 14, afternoon: Ashore")
sc("You stagger onto a beach of slippery rocks. Behind it, the forest is so thick you can barely push into it.",
   V("island", [YOU(640, 650, 1.05, face="worry", pose="walk")], storm=1, fx=["rain"], badge=BD("MAY 14, 1741", "AFTERNOON"), focus=640))
sc("Over the next day or two, about a hundred and forty men make it ashore. Soaked, starving, and sick.",
   V("black", [I("count", to=140, pre="ABOUT ", at=.4, dur=1.6, fs=130, y=360), I("text", text="ASHORE", fs=60, y=480, c="#fff", at="@ashore")], focus=640))
sc("Captain Cheap is brought ashore too, his arm strapped to his chest. He's still in command. Or so he thinks.",
   V("island", [CHEAP(640, 650, 1.1, face="stern")], storm=1, fx=["rain"], focus=640))
sc("It rains. It keeps raining. The wind cuts straight through your wet clothes.",
   V("island", [YOU(500, 650, 1, face="sad", shiver=1), TAR(760, 650, .95, face="sad", shiver=1)], storm=2, fx=["rain"], focus=640))
sc("For shelter, the men drag sails and spars up from the beach and build crude tents.",
   V("island", [YOU(560, 650, 1, face="stern", pose="hold"), CUMM(800, 650, 1, face="stern")], hut=True, hutX=1040, storm=1, fx=["rain"], focus=760))
sc("Food? Almost nothing. Whatever floats ashore from the wreck, and shellfish scraped off the rocks.",
   V("island", [I("shells", x=640, y=650, n=8), YOU(640, 640, 1, face="worry", pose="kneel")], storm=1, fx=["rain"], focus=640))
sc("And one green plant that grows along the shore. Wild celery. Nobody knows it yet, but it's what slowly starts curing their scurvy.",
   V("island", [I("celery", x=480, y=650, s=1.2), YOU(760, 650, 1, face="look", pose="point")], storm=1, focus=620))
sc("That first night, you lie in a wet tent, listening to the surf. Out on the wreck, the men who stayed aboard are still drinking.",
   V("island", [I("campfire", x=640, y=640)], hut=True, hutX=1000, time="night", storm=1, wreck=True, wreckX=380, focus=640))

ch("MAY 15  ·  THE SHIP BREAKS", "May 15: The ship breaks")
sc("According to Byron, some of them even fire one of the ship's guns toward the shore.",
   V("wagersea", [I("rocks", x=640, y=650, s=1.1, n=6), SHIP(640, 480, .8, broken=2, tilt=14, lights=True)], storm=1, time="night", fx=["rain"], shakeAt=1.5, bubble={"text": "BOOM", "x": 900, "y": 200, "at": 1.5}, focus=640))
sc("The next day, Friday, the wind rises again. The Wager breaks in the middle.",
   V("wagersea", [I("rocks", x=640, y=650, s=1.2, n=6), SHIP(640, 480, .8, broken=3, tilt=14, sink=.3, sinkAt=.8)], storm=3, time="grey", fx=["rain"], badge=["MAY 15, 1741", None], shakeAt=1, focus=640))
sc("Many of the drunken men are still below decks. Most of them drown. Only a few are pulled out alive.",
   V("black", [I("text", text="MOST OF THEM DROWNED", fs=60, y=360, c="#fff", at=.4)], focus=640))
sc("Some come ashore still wearing stolen lace and gold buttons. Cheap is furious.",
   V("island", [KING(500, 650, 1.05, face="worry"), CHEAP(800, 650, 1.1, face="stern")], storm=1, fx=["rain"], bubble={"text": "THIEVES!", "x": 800, "y": 210}, focus=640))
sc("Twenty-four hours ago, you were on a warship. Now you're a castaway on an island with no name.",
   V("island", [YOU(640, 650, 1.1, face="sad")], storm=1, wreck=True, wreckX=1040, time="dusk", focus=640))

ch("JUNE 1741  ·  ISLAND OF MISERY", "June 1741: Island of misery")
sc("The weeks pass. The men name the hill above the camp Mount Misery.",
   V("island", [I("text", text="MOUNT MISERY", fs=60, y=100, at="@Misery")], mount=True, storm=1, fx=["rain"], badge=["JUNE 1741", "WAGER ISLAND"], focus=420))
sc("Food is everything now. Stealing it becomes the worst crime on the island.",
   V("island", [TAR(560, 650, 1, face="worry", pose="hold"), YOU(820, 650, 1, face="shock")], storm=1, fx=["rain"], focus=680))
sc("One of the young officers, seventeen-year-old midshipman John Byron, has a dog that follows him everywhere.",
   V("island", [BYRON(560, 650, 1.05, face="happy"), I("dog", x=780, y=640, s=.9)], storm=1, focus=660))
sc("One day, starving men take the dog. Byron later admits that, weeks after, hunger drove him to eat what was left.",
   V("island", [BYRON(640, 650, 1.05, face="sad")], storm=1, fx=["rain"], time="dusk", focus=640))
sc("Then, one morning, canoes appear. Local people, who have lived in these cold channels for thousands of years.",
   V("island", [I("canoe", x=760, y=545, s=.9, dx=180, dxDur=6), P("kaw", 760, 530, .5, face="calm", dx=180, dxDur=6)], storm=0, time="grey", focus=860))
sc("They're the Kawésqar, or Chono, as the castaways call them. They travel by canoe, and even keep a small fire burning inside it.",
   V("island", [I("canoe", x=900, y=548, s=1.1), P("kaw", 830, 534, .52, face="calm"), P("kawwoman", 980, 534, .52, face="calm")], time="grey", cam="zoom", zoomAt=.4, cx=900, cy=480, focus=900))
sc("They trade mussels and shellfish for cloth and other goods. For a while, they help the starving strangers survive.",
   V("island", [P("kaw", 520, 650, 1, face="calm"), YOU(780, 650, 1, face="happy")], time="grey", bubble={"text": "FOOD!", "x": 780, "y": 210}, focus=640))
sc("But some of the castaways treat them badly. And one day, the canoes simply leave.",
   V("island", [I("canoe", x=1000, y=545, s=.8, dx=400, dxDur=6), P("kaw", 1000, 532, .45, face="calm", dx=400, dxDur=6)], time="grey", storm=1, focus=1000))
sc("June tenth. Someone fires a gun near the camp. Cheap thinks it's the start of a mutiny.",
   V("island", [CHEAP(640, 650, 1.1, face="shock")], storm=1, time="grey", badge=["JUNE 10, 1741", None], bubble={"text": "MUTINY?!", "x": 640, "y": 210}, focus=640))
sc("He storms out and confronts a young midshipman, Henry Cozens, who had been arguing with the officers.",
   V("island", [CHEAP(520, 650, 1.1, face="stern", pose="point"), P("byron", 800, 650, 1, face="worry", look={"coat": "#3a5a7a"})], storm=1, time="grey", focus=640))
sc("Cheap draws his pistol and shoots Cozens in the face, at point-blank range.",
   V("black", [I("text", text="BANG", fs=150, y=360, c="#e8c14a", at=.3)], shakeAt=.3, focus=640))
sc("Cozens lives about two weeks, and dies. From that day, many of the men hate their captain.",
   V("island", [YOU(500, 650, 1, face="sad"), TAR(760, 650, 1, face="stern")], storm=1, time="dusk", focus=640))

ch("OCTOBER 13  ·  THE SPLIT", "Oct 13: The split")
sc("Meanwhile, the gunner, John Bulkeley, has a plan. He's been keeping a careful journal of everything that happens.",
   V("island", [BULK(640, 650, 1.1, face="stern", pose="write")], storm=1, time="grey", badge=["AUTUMN 1741", "WAGER ISLAND"], focus=640))
sc("The carpenter, Cummins, has been cutting the ship's longboat in half, and building it longer, so it can carry dozens of men.",
   V("island", [CUMM(400, 650, 1, face="stern", pose="hold"), I("longboat", x=820, y=620, s=1, n=0, sail=False)], storm=1, time="grey", focus=640))
sc("Bulkeley wants to sail south, back through the Strait of Magellan, and then up the Atlantic, to Brazil.",
   V("plain", [I("raw", svg=MAP), BULK(300, 640, 1.05, face="stern", pose="point")], color="#2f4a6a", focus=560))
sc("Cheap wants to go north, toward the Spanish, to find the squadron and carry out his orders.",
   V("island", [CHEAP(640, 650, 1.1, face="stern", pose="point")], storm=1, time="grey", bubble={"text": "NORTH!", "x": 640, "y": 210}, focus=640))
sc("Most of the men side with Bulkeley. They arrest the captain, and decide to leave him behind.",
   V("island", [BULK(440, 650, 1.05, face="stern"), CUMM(640, 650, 1, face="stern"), CHEAP(900, 650, 1.05, face="stern")], storm=1, time="grey", bubble={"text": "WE GO SOUTH", "x": 440, "y": 210}, focus=640))
sc("October thirteenth, at noon, the lengthened boat sets sail. They call her the Speedwell. With two smaller boats, eighty-one men leave.",
   V("sea", [I("longboat", x=640, y=560, s=1.1, name="SPEEDWELL")], storm=1, time="grey", badge=["OCT 13, 1741", "NOON"], focus=640))
sc("Here's your choice. The Speedwell, with most of the crew, and a voyage of thousands of miles in an open boat.",
   V("sea", [YOU(640, 650, 1, face="worry"), I("longboat", x=880, y=520, s=.7, name="SPEEDWELL")], storm=1, time="grey", bubble={"text": "THE BOAT?", "x": 560, "y": 220}, focus=640))
sc("Or the captain. Twenty men, a smashed-up barge, and the most dangerous coast you've ever seen.",
   V("island", [YOU(500, 650, 1, face="worry"), CHEAP(780, 650, 1.05, face="stern")], storm=1, time="grey", bubble={"text": "THE CAPTAIN?", "x": 500, "y": 220}, focus=640))

ch("THE SPEEDWELL  ·  2,000 MILES", "The Speedwell: 2,000 miles")
sc("If you board the Speedwell, you're packed in like cargo. No room to lie down. Freezing spray all day.",
   V("sea", [I("longboat", x=640, y=560, s=1.4, name="SPEEDWELL")], storm=2, time="grey", fx=["rain"], badge=["1741-1742", "THE VOYAGE"], focus=640))
sc("They pass through the Strait of Magellan. Men die of hunger and cold along the way.",
   V("sea", [I("longboat", x=640, y=560, s=1, name="SPEEDWELL", dx=-200, dxDur=7)], storm=1, time="dusk", fx=["sepia"], focus=640))
sc("Some men ask to be put ashore. Later, on the coast of Argentina, eight are left behind on a beach.",
   V("sands", [P("marine41", 420, 640, .9, face="sad"), TAR(640, 640, .9, face="sad"), I("longboat", x=980, y=500, s=.6, dx=200, dxDur=6)], time="day", focus=640))
sc("January twenty-eighth, 1742. After three and a half months, the Speedwell reaches Rio Grande, in Brazil.",
   V("tropic", [I("longboat", x=640, y=560, s=1, name="SPEEDWELL")], time="day", badge=["JAN 28, 1742", "BRAZIL"], focus=640))
sc("Of the eighty-one who left, about thirty are still alive. One of the greatest small-boat voyages in history.",
   V("black", [I("count", to=30, pre="ABOUT ", at=.4, dur=1.4, fs=130, y=360), I("text", text="STILL ALIVE", fs=60, y=480, c="#fff", at="@alive")], focus=640))

ch("BYRON  ·  THE CAPTAIN'S MEN", "Byron: The captain's men")
sc("And John Byron? At first, he left with Bulkeley. Then he changed his mind.",
   V("island", [BYRON(640, 650, 1.1, face="worry")], storm=1, time="grey", badge=["OCT 1741", "WAGER ISLAND"], bubble={"text": "GO BACK?", "x": 640, "y": 210}, focus=640))
sc("He and a few others turned their boat around, and rowed back to the island, to stay with their captain.",
   V("sea", [I("boat", x=640, y=600, s=1.2), BYRON(640, 600, .7, face="stern", pose="row")], storm=1, time="grey", focus=640))
sc("Cheap's group tries to row north. The sea beats them back. Four marines are left ashore, and never seen again.",
   V("wagersea", [I("boat", x=640, y=560, s=1.2, flip=True), I("rocks", x=1050, y=640, n=3)], storm=2, time="grey", fx=["rain"], badge=["LATE 1741", None], focus=640))
sc("At last, a Chono guide, Martín Olleta, agrees to lead them north by canoe, in exchange for their boat.",
   V("island", [P("kaw", 520, 650, 1.05, face="calm", pose="point"), CHEAP(800, 650, 1.05, face="stern")], time="grey", badge=["1742", None], bubble={"text": "THIS WAY", "x": 520, "y": 210}, focus=640))
sc("The journey takes months. Man after man dies of hunger. Byron later described himself as close to death.",
   V("island", [BYRON(560, 650, 1, face="sad", pose="walk"), CHEAP(820, 650, 1, face="sad", pose="walk")], storm=1, fx=["rain"], focus=680))
sc("In the end, only four of them reach the Spanish island of Chiloé. Cheap, Byron, and two other officers.",
   V("black", [I("count", to=4, at=.4, dur=1, fs=170, y=360), I("text", text="REACH CHILOÉ", fs=60, y=490, c="#fff", at="@Chiloé")], focus=640))
sc("They're prisoners of the Spanish for years. Byron won't see England again until he's in his twenties.",
   V("room", [BYRON(500, 640, 1, face="sad"), P("spanish", 800, 640, 1.05, face="stern")], wall="#d8c8a8", time="day", badge=["1742", "CHILOÉ"], focus=640))

ch("1746  ·  TWO STORIES", "1746: Two stories")
sc("When Bulkeley's men get home, they tell their story first. The captain, they say, was a tyrant and a murderer.",
   V("london", [BULK(640, 640, 1.1, face="stern", pose="point")], time="grey", badge=["1743", "ENGLAND"], bubble={"text": "HE WAS A TYRANT!", "x": 640, "y": 210}, focus=640))
sc("Then Cheap and Byron come back, years later. They call Bulkeley's men mutineers. And mutiny means the gallows.",
   V("london", [CHEAP(500, 640, 1.1, face="stern"), BYRON(760, 640, 1, face="stern")], time="grey", badge=["YEARS LATER", None], bubble={"text": "MUTINEERS!", "x": 500, "y": 210}, focus=640))
sc("April fifteenth, 1746. A court-martial in Portsmouth. Everybody waits for the hangings.",
   V("room", [P("admiral", 640, 640, 1.15, face="stern")], wall="#c8b08a", time="day", badge=["APR 15, 1746", "PORTSMOUTH"], focus=640))
sc("But the court only asks about one thing. The loss of the ship. And everyone is acquitted. Only Lieutenant Baynes is scolded, for that land he never reported.",
   V("room", [BAYNES(640, 640, 1.1, face="sad")], wall="#c8b08a", time="day", bubble={"text": "ACQUITTED", "x": 640, "y": 210}, focus=640))
sc("There's no mutiny trial at all. One argument went like this. The moment the ship was wrecked, the men's pay stopped. So were they still under navy rules at all?",
   V("plain", [I("paper", x=640, y=360, title="NO SHIP = NO PAY", sub="no pay = no navy rules?", at=.4, fs=40)], color="#3a3a42", focus=640))
sc("The navy soon closed that loophole. A new law said crews of wrecked ships stayed under naval discipline.",
   V("plain", [I("paper", x=640, y=360, title="LOOPHOLE CLOSED", sub="1747", at=.4, fs=44)], color="#2f4a6a", focus=640))
sc("Byron went on to become an admiral. In 1768, he published his own account of the wreck.",
   V("desk", [BYRON(640, 640, 1.1, face="calm", pose="write", look={"hat": "none", "wig": "#e9e4da"})], badge=["1768", "LONDON"], focus=640))
sc("Decades later, his grandson, the poet Lord Byron, used it for a shipwreck in his famous poem, Don Juan.",
   V("desk", [I("paper", x=640, y=330, title="DON JUAN", sub="Lord Byron", at=.4, fs=64)], badge=["1819", None], focus=640))
sc("And the Wager herself? In 2006, an expedition found timbers on the island that match her age. Today, after a huge earthquake in 1962 lifted the coast, part of the wreck lies on dry land.",
   V("island", [P("scientist", 520, 650, 1, face="happy", pose="point"), I("raw", svg='<g stroke="#1a1a1a" stroke-width="5"><path d="M720 640 L1160 620 L1140 660 L740 676Z" fill="#6b4a2e"/>' + ''.join(f'<path d="M{x} 640 L{x + 10} 560" stroke="#6b4a2e" stroke-width="14"/>' for x in (780, 860, 940, 1020, 1100)) + '</g>')], time="day", badge=["2006", "WAGER ISLAND"], focus=640))

ch("THE ANSWER", "The answer")
sc("So, would you have survived?",
   V("island", [YOU(640, 650, 1.1, face="look")], storm=1, wreck=True, wreckX=1040, time="grey", badge=["1741", "WAGER ISLAND"], focus=640))
sc("About a hundred and forty men reached that beach. Only a few dozen ever saw England again.",
   V("black", [I("text", text="ONLY A FEW DOZEN", fs=80, y=320, c="#fff", at=.4), I("text", text="CAME HOME", fs=60, y=430, c="#e8c14a", at="@England")], focus=640))
sc("Remember the room full of brandy? Most of the men who broke into it, and stayed aboard, drowned when the ship broke apart.",
   V("below", [I("barrel", x=520, y=600, s=1.2, label="BRANDY"), I("barrel", x=760, y=600, s=1.2, label="WINE")], fx=["dark"], focus=640))
sc("If you made it ashore, your chances depended on three things. A strong body. A group that stuck together. And a boat.",
   V("island", [YOU(500, 650, 1, face="stern"), CUMM(760, 650, 1, face="stern")], storm=1, time="grey", bubble={"text": "STICK TOGETHER", "x": 640, "y": 210, "tail": "center"}, focus=640))
sc("And you'd have needed luck, and people who knew those cold channels far better than any navy did.",
   V("island", [I("canoe", x=880, y=548, s=1), P("kaw", 880, 534, .5, face="calm")], time="dusk", focus=880))
sc("Which choice would you have made? The Speedwell, or the captain? Tell me in the comments. And subscribe, for a new true story every day.",
   V("island", [YOU(640, 650, 1.05, face="look")], storm=1, time="dusk", bubble={"text": "SPEEDWELL?", "x": 330, "y": 230}, bubble2={"text": "THE CAPTAIN?", "x": 960, "y": 280, "at": 2.0, "tail": "right"}, focus=640))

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
POLAR = lambda x, y=630, s=1, **kw: P("polar", x, y, s, **kw)
shorts = [
 # 0 cut: "you" + exact number, POV choice (the split)
 {"label": "1 BOAT, 81 MEN", "footer": FS, "title": "You Have 1 Boat for 81 Men at the End of the World #Shorts",
  "description": "1741: the British warship Wager is wrecked off Patagonia. Months later, the castaways split. Would you get in the boat? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("Do you get in the boat?", "Here's your choice. The Speedwell"),
             B("1741. Your warship, the Wager, is wrecked on an island off Chile.", "As the sky gets lighter"),
             B("Five months of rain, hunger, and a captain who shot one of his own men.", "June tenth. Someone fires"),
             B("The carpenter has rebuilt the longboat, longer. Eighty-one men plan to sail it two thousand miles, to Brazil.", "The carpenter, Cummins, has been cutting", fx=470),
             B("Or you stay with the captain, and twenty men, on the most dangerous coast on Earth.", "Or the captain. Twenty men"),
             B("Of the eighty-one, about thirty make it. Of the captain's men, only four. So,", "Of the eighty-one who left")]},
 # 1 standalone (AI style test) -> built separately in /home/claude/ep_pig
 # 2 cut: object decided fate (the brandy)
 {"label": "THE BRANDY", "footer": FS, "title": "A Room Full of Brandy Decided Who Drowned on This Shipwreck #Shorts",
  "description": "May 14, 1741: HMS Wager is stuck on the rocks off Patagonia. Some of the crew break into the spirit room and refuse to leave. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("stayed with the brandy.", "Remember the room full of brandy?"),
             B("May 1741. The British warship Wager smashes into rocks off Patagonia, at the end of the world, and gets stuck.", "As the sky gets lighter"),
             B("The officers start sending the men ashore in the boats, the sick men first.", "The officers start getting the boats"),
             B("But some sailors break into the locked spirit room, and put on the officers' gold-laced coats.", "They smash open the officers' chests"),
             B("They refuse to leave the ship. The next day, the wind rises, and the Wager breaks in two.", "The next day, Friday"),
             B("Most of them drowned. Because when the boats left, they", "Many of the drunken men are still below")]},
 # 3 standalone (cartoon): discovery formula -> HMS Terror
 {"label": "FOUND IN THE ARCTIC", "title": "Found in the Arctic After 168 Years: A Ship With Its Plates Still Stacked #Shorts", "footer": FS, "standalone": True, "style": "cartoon",
  "description": "In 2016, an Inuk hunter's memory of a mast sticking out of the sea ice led searchers to HMS Terror, lost on the Franklin expedition. Newest full story: {LONG_URL}" + TAIL + " Sources: National Geographic; The Guardian; Parks Canada.\n\n#History #Arctic #Shipwreck #Shorts" + SUB,
  "blocks": [B("plates still on the shelves.", v=V("underwater", [I("wreck", x=640, y=580, s=.55, name="TERROR"), I("rov", x=780, y=250, s=.45)], badge=["2016", "TERROR BAY"], focus=650)),
             B("1845. Two British ships, Erebus and Terror, sail into the Arctic with a hundred and twenty-nine men.",
               v=V("ice", [SHIP(640, 440, .8, sails="set", waterY=None)], time="grey", fx=["snow"], badge=["1845", "THE ARCTIC"], focus=640)),
             B("The ice traps them. In 1848, the crews abandon the ships. None of them ever come home.",
               v=V("ice", [POLAR(520, 640, 1, face="sad", pose="walk"), POLAR(760, 640, .95, face="sad", pose="walk")], time="grey", fx=["snow"], focus=640)),
             B("Years ago, an Inuk hunter, Sammy Kogvik, saw a piece of wood, like a mast, sticking out of the sea ice.",
               v=V("ice", [P("inuk", 520, 640, 1.05, face="shock", pose="point"), I("raw", svg='<path d="M860 600 L872 420 L888 420 L880 600Z" fill="#5a3a22" stroke="#1a1a1a" stroke-width="4"/>')], time="grey", focus=660)),
             B("In 2016, he told a search team. They sailed to the bay.",
               v=V("sea", [SHIP(640, 470, .7, masts=2)], time="day", badge=["SEPT 2016", None], focus=640)),
             B("Twenty-four meters down sat Terror. Upright, hatches closed. Inside, a robot found a desk, wine bottles, and",
               v=V("underwater", [I("wreck", x=640, y=580, s=.55, name="TERROR")], cam="zoom", zoomAt=.3, cx=640, cy=520, focus=640))]},
 # 4 cut: strange object/number (the paycheck)
 {"label": "NO PAY", "footer": FS, "title": "Your Paycheck Decided If You Were Hanged for Mutiny #Shorts",
  "description": "1741: after the wreck of HMS Wager, most of the crew left their captain behind. Back in England, the word was mutiny. So why was nobody tried for it? Full story: {LONG_URL}" + TAIL + "\n\n#History #Navy #Shipwreck #Shorts" + SUB,
  "blocks": [B("no ship, no pay.", "There's no mutiny trial at all"),
             B("1741. The British warship Wager is wrecked on a frozen island off Chile.", "She's not sinking yet"),
             B("Months later, most of the crew arrest their captain, and sail away without him.", "Most of the men side with Bulkeley", fx=560),
             B("In the navy, mutiny means the gallows. So back in England, everyone waits for the hangings.", "April fifteenth, 1746"),
             B("But nobody is tried for mutiny. One argument: when the ship was wrecked, the men's pay stopped. So were they still sailors at all?", "There's no mutiny trial at all"),
             B("The navy closed that loophole soon after. It all came down to", "The navy soon closed that loophole")]},
 # 5 cut: parallel person (Byron)
 {"label": "BYRON, 17", "footer": FS, "title": "You're 17 and Shipwrecked at the End of the World #Shorts",
  "description": "John Byron was a 17-year-old midshipman when HMS Wager was wrecked off Patagonia in 1741. His story later inspired his grandson, the poet Lord Byron. Full story: {LONG_URL}" + TAIL + "\n\n#History #Shipwreck #Byron #Shorts" + SUB,
  "blocks": [B("survived the end of the world.", "They're prisoners of the Spanish", fx=520),
             B("1741. John Byron is seventeen when his warship, the Wager, is wrecked off Patagonia.", "One of the young officers, seventeen-year-old"),
             B("Starving castaways take his dog. Later, so hungry, he eats what's left of it.", "One day, starving men take the dog"),
             B("Most of the crew sail away. Byron starts with them, then turns back, to stay with his captain.", "He and a few others turned"),
             B("Months of hunger. Only four of them reach the Spanish, as prisoners.", "In the end, only four"),
             B("Years later, he got home. His grandson, the poet Lord Byron, used his story in a famous poem. Because at seventeen, his grandfather had", "Decades later, his grandson")]},
]

EP = {
 "slug": "wager-1741",
 "title": "24 Hours on the Wager, 1741",
 "title_yt": "24 Hours on the Wager Shipwreck, 1741: Would You Have Survived?",
 "description": "May 1741. You're a young seaman on HMS Wager, part of Commodore Anson's squadron, sailing up the coast of Patagonia after a brutal passage around Cape Horn. Scurvy has crippled the crew, the captain is injured, and there's land where there shouldn't be. Then, at 4:30 in the morning, the rocks. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Wikipedia, \"HMS Wager (1739)\", \"Wager Mutiny\", \"George Anson's voyage around the world\", \"John Byron\", \"John Bulkeley\"; The Conversation (2023) on David Grann's \"The Wager\"; CBS News 60 Minutes (2023); Damn Interesting, \"Dead Reckoning\"; World Archaeology and Divernet on the 2006-2007 wreck expeditions; the published narratives of John Bulkeley and John Cummins (1743) and John Byron (1768).\n\nSources disagree on several details: the size of the crew (120 to 250, depending on whether marines and invalids are counted), how many reached shore (about 140 to 145), dates of the boat voyages, and how many men finally came home. The main character is fictional; the ship, the wreck and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #Shipwreck",
 "tags": ["hms wager", "the wager", "wager mutiny", "shipwreck", "1741", "anson", "john byron", "patagonia", "castaways", "would you survive", "history", "pov history", "animated history", "true story", "david grann"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "SHIPWRECKED AT\nWORLD'S END",
 "thumb_scene": find("As the sky gets lighter, the ship strikes"),
 "thumb_t": 3.0, "thumb_dx": 340,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON THE WAGER", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

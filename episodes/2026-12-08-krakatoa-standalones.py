# Standalone Shorts for 2026-12-08 (exec'd by 2026-12-08-krakatoa-1883.build.py; V, P, I, R, B, FS, TAIL, SUB come from it)
def VOLC(x=640, y=440, s=1, **kw): d = {"k": "volcano", "x": x, "y": y, "s": s, "rock": True}; d.update(kw); return d
MARY = lambda x, y=640, s=1, **kw: P("woman57", x, y, s, look={"dress": "#2a2a3a", "bonnet": None, "hair": "#7a4a2a"}, **kw)
BYRON = lambda x, y=640, s=1, **kw: P("easton", x, y, s, look={"hat": None, "hair": "#2a1e14", "coat": "#3a2a3a"}, **kw)
PERCY = lambda x, y=640, s=1, **kw: P("prof", x, y, s, look={"hair": "#8a5a3a", "glasses": 0, "coat": "#5a4a3a"}, **kw)
BOOK = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-150" y="-200" width="300" height="400" rx="10" fill="#6b2a2a"/><rect x="-130" y="-180" width="260" height="360" fill="none" stroke="#c9a54a" stroke-width="4"/></g>'
        '<text x="0" y="-60" text-anchor="middle" font-size="34" font-weight="bold" fill="#e8c14a">FRANKEN-</text><text x="0" y="-20" text-anchor="middle" font-size="34" font-weight="bold" fill="#e8c14a">STEIN</text>'
        '<text x="0" y="60" text-anchor="middle" font-size="24" fill="#e8c14a">1818</text>')
CANDLE_TABLE = [I("table", x=640, y=540, w=200), I("candle", x=640, y=525, s=1)]
TRAWLER = lambda x=640, y=520, s=.45, **kw: dict({"k": "ship", "cargo": True, "hullc": "#2a4a6a", "funnelc": "#b8322a", "name": "ISLEIFUR II", "x": x, "y": y, "s": s, "lights": True}, **kw)
COOK = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look={"coat": "#f3f3ee", "capc": "#2a4a6a", "beard": 0}, **kw)

ST1 = {"label": "FRANKENSTEIN", "title": "The Frankenstein Writer Who Was Trapped Indoors by a Volcano #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "copied_formula": "The Sherlock Holmes Writer Who Invented a Ghost Ship Survivor (861)",
  "description": "1815: Mount Tambora erupts in Indonesia. 1816: Europe gets a year without a summer, and an 18-year-old named Mary is stuck indoors on Lake Geneva with Lord Byron. That's how Frankenstein was born. Newest full story: {LONG_URL}" + TAIL + " Sources: National Geographic, How a Teenage Girl Became the Mother of Horror; Mental Floss, How a Chilling Summer Gave Birth to Frankenstein.\n\n#History #Frankenstein #Volcano #Shorts" + SUB,
  "blocks": [B("a volcano on the other side of the world.", v=V("strait", [VOLC(640, 450, 1, plume=3, bolts=True)], time="dusk", horizon=450, ashsky=.3, focus=640)),
             B("1815, Indonesia. Mount Tambora explodes, and throws a giant cloud of ash and sulfur into the sky.",
               v=V("strait", [VOLC(640, 450, .9, plume=3, at=.4, bolts=True)], time="grey", horizon=450, ashsky=.4, badge=["APRIL 1815", "TAMBORA"], fx=["shake"], shakeAt=.4, focus=640)),
             B("The next year, Europe gets a summer with no sun. Frost, storms, and rain, for weeks.",
               v=V("fields", [I("tree", x=900, y=600, s=1)], time="grey", storm=2, fx=["rain", "wind"], badge=["SUMMER 1816", "EUROPE"], focus=640)),
             B("At a house on Lake Geneva, eighteen-year-old Mary is stuck indoors with Lord Byron.",
               v=V("room", CANDLE_TABLE + [MARY(545, 640, .9, face="calm"), BYRON(745, 640, .9, face="calm", flip=True)], time="night", storm=2, badge=["JUNE 1816", "LAKE GENEVA"], focus=640)),
             B("Byron says: let's each write a ghost story. Mary can't sleep. Then she has a waking nightmare.",
               v=V("room", CANDLE_TABLE + [BYRON(745, 640, .9, face="happy", pose="point", flip=True), MARY(545, 640, .9, face="worry")], time="night", storm=2, fx=["lightning"], bubble={"text": "GHOST STORIES!", "x": 640, "y": 170, "tail": "center"}, focus=640)),
             B("It becomes Frankenstein. The most famous monster story ever was born because of",
               v=V("plain", [R(BOOK, 640, 360, 1)], color="#2a2426", focus=640))]}

ST2 = {"label": "SURTSEY", "title": "Found by Fishermen: An Island That Wasn't There Yesterday #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "copied_formula": "Found Melting Out of a Glacier: A Plane Lost for 51 Years (447) / Found With a Homemade Tube (722)",
  "description": "November 14, 1963, off Iceland: the cook on the fishing boat Isleifur II saw black smoke rising from the sea. The captain thought a boat was on fire. It was a volcano building a brand-new island: Surtsey. Newest full story: {LONG_URL}" + TAIL + " Sources: EarthSky, Surtsey and the birth of new islands; Wikipedia, Surtsey; NASA Earth Observatory, The infant island of Surtsey.\n\n#History #Iceland #Volcano #Shorts" + SUB,
  "blocks": [B("an island that wasn't there yesterday.", v=V("sea", [VOLC(640, 500, .6, plume=2)], time="grey", horizon=470, focus=640)),
             B("1963, off Iceland. Early one morning, a fishing boat's cook sees black smoke rising from the sea.",
               v=V("deck", [COOK(640, 650, 1.1, face="shock", pose="point"), R('<g>' + ''.join(f'<circle cx="{980 + i * 8}" cy="{300 - i * 40}" r="{30 + i * 8}" fill="#3a3638" stroke="#1a1a1a" stroke-width="3"/>' for i in range(6)) + '</g>')],
                 time="dawn", badge=["NOV 14, 1963", "ICELAND"], focus=700)),
             B("The captain thinks another boat is on fire, and turns to help.",
               v=V("sea", [TRAWLER(400, 520, .5, dx=200, dxDur=6)], time="dawn", horizon=470, bubble={"text": "A FIRE?", "x": 900, "y": 200, "tail": "left"}, focus=560)),
             B("But there's no boat. A volcano is erupting under the sea, blasting out ash and steam.",
               v=V("sea", [VOLC(640, 520, .35, plume=3, bolts=True), TRAWLER(1080, 560, .3)], time="grey", horizon=470, focus=640)),
             B("Within days, a new island rises out of the waves. It keeps erupting for three and a half years.",
               v=V("sea", [VOLC(640, 500, .7, plume=2), I("text", text="NEW ISLAND", fs=40, y=150, c="#e8c14a", at=1.0)], time="day", horizon=470, focus=640)),
             B("They name it Surtsey, after a fire giant. Today, only scientists may land there, to watch life arrive on",
               v=V("sea", [VOLC(640, 500, .7), I("pigeon", x=420, y=300, c="#f3f3ee", hc="#f3f3ee", wc="#d8d8d8")], time="day", horizon=470, badge=["TODAY", "SURTSEY"], focus=640))]}

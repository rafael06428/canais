# Standalone Short for 2026-12-14 (cartoon). Exec'd by 2026-12-14-south-pole-1911.build.py (V, P, I, R, B, FS, TAIL, SUB, at, lk, HUT in scope).
# Story: in 2017 Antarctic Heritage Trust conservators, cataloguing ~1,500 objects in the Cape Adare huts (built 1899 by Carsten
# Borchgrevink's expedition, used in 1911 by Scott's Northern Party), found a Huntley & Palmers fruitcake in a deteriorating tin,
# wrapped in paper; it "looked and smelled edible" (Lizzie Meek). Believed brought on Scott's Terra Nova expedition (1910).
# Sources: NPR (14 Aug 2017); Smithsonian Magazine; National Geographic.
CONS = lambda x, y=640, s=1, **kw: P("langley", x, y, s, look={"dress": "#d8662a", "hair": "#6b4a2a"}, **kw)
CONS2 = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#2f5d8c", "hair": "#3a2a1c", "beard": 1}, **kw)
NOR99 = lambda x, y=640, s=1, **kw: P("polar", x, y, s, **kw)
NORTH = lambda x, y=640, s=1, **kw: P("polar", x, y, s, look={"coat": "#2f4a6a", "hatc": "#e8e0c8"}, **kw)
CAKE = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-200" y="-150" width="400" height="190" rx="10" fill="#8a6a4a"/>'
        '<path d="M-200 -110 L200 -110" stroke="#6a4a2a" stroke-width="5"/>'
        '<rect x="-150" y="-250" width="300" height="130" rx="12" fill="#7a4a24"/>'
        + ''.join(f'<circle cx="{x}" cy="{y}" r="11" fill="{c}" stroke-width="3"/>' for x, y, c in
                  ((-110, -220, "#b8322a"), (-60, -170, "#e8c14a"), (-10, -215, "#3a2010"), (40, -165, "#b8322a"), (90, -215, "#e8c14a"), (120, -160, "#3a2010"), (-120, -150, "#3a2010")))
        + '<path d="M-170 -260 L-150 -120 M170 -260 L150 -120" stroke="#e8e0c8" stroke-width="14"/>'
        '<path d="M-200 -150 Q-160 -100 -120 -140 Q-60 -90 0 -140 Q60 -95 120 -140 Q160 -100 200 -150" fill="none" stroke="#5a3a1a" stroke-width="7"/></g>')
PENG = lambda x, y=650, s=.7, **kw: I("penguin", x=x, y=y, s=s, **kw)
ST1 = {"label": "FRUITCAKE", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+11%",
 "title": "Found in Antarctica After 106 Years: Captain Scott's Fruitcake #Shorts",
 "description": "2017, Cape Adare, Antarctica: conservators cataloguing about 1,500 objects in two huts from 1899 found a fruitcake in a rusty tin, probably brought by Captain Scott's 1910 expedition. It looked and smelled almost edible. Newest full story: {LONG_URL}" + TAIL + " Sources: Antarctic Heritage Trust via NPR (Aug 2017); Smithsonian Magazine; National Geographic.\n\n#History #Antarctica #CaptainScott #Shorts" + SUB,
 "blocks": [B("almost edible.",
              v=V("plain", [R(CAKE, 640, 470, .75), I("text", text="106 YEARS OLD", fs=48, y=150, at=0, c="#e8c14a")], color="#2a2a30", focus=640)),
            B("2017. Cape Adare, Antarctica. Conservators are working inside two wooden huts, among the first buildings on the continent.",
              v=V("ice", [R(HUT, 420, 610, .8), R(HUT, 860, 620, .6), PENG(1100, 660, .6), PENG(1180, 660, .55)], time="day", badge=["2017", "CAPE ADARE"], focus=640)),
            B("A Norwegian expedition built them in 1899. In 1911, men from Captain Scott's expedition lived here too.",
              v=V("ice", [NOR99(545, 650, .9, face="happy"), NORTH(745, 650, .9, face="calm", flip=True)], time="day", badge=["1899 / 1911", "CAPE ADARE"], focus=600)),
            B("The team catalogues nearly fifteen hundred objects. Then they open one more rusty tin.",
              v=V("room", [CONS(540, 650, 1, face="look"), I("count", to=1500, post=" OBJECTS", at=.3, dur=1.6, fs=48, y=170), CONS2(760, 650, 1, face="calm")], wall="#7a5a3a", time="day", focus=640)),
            B("Inside, wrapped in paper, a fruitcake. Probably from Scott's expedition, in 1910.",
              v=V("room", [CONS(560, 650, .9, face="shock"), R(CAKE, 750, 560, .4)], wall="#7a5a3a", time="day", bubble={"text": "A FRUITCAKE?!", "x": 640, "y": 200}, focus=640)),
            B("The tin was falling apart. But after more than a century in the cold, the cake still looked, and smelled,",
              v=V("room", [CONS(640, 650, 1.1, face="happy", pose="point")], wall="#7a5a3a", time="day", focus=640))]}

# Standalone Short for 2026-12-13 (cartoon). Exec'd by 2026-12-13-atocha-1622.build.py (V, P, I, R, B, FS, TAIL, SUB, lk in scope).
# Story: Benjamin Franklin, deputy postmaster in London (1768), asks why the Falmouth mail packets take ~2 weeks longer to New York
# than merchant ships to Rhode Island. His cousin Timothy Folger, a Nantucket whaling captain, explains the Gulf Stream; whalers had told
# the packet captains, who were "too wise to be counselled by simple American fishermen". Franklin and Folger's chart printed ~1769.
# Sources: Franklin, "Maritime Observations" (1785) via P. Richardson (WHOI, 1980); Smithsonian Magazine; Library of Congress Maps blog.
BEN = lambda x, y=640, s=1, **kw: P("townsman", x, y, s, look=lk({"hat": None, "wig": "#d8d0c0", "hair": "#d8d0c0", "glasses": 1, "coat": "#6a5a44"}, **kw.pop("look", {})), **kw)
FOLGER = lambda x, y=640, s=1, **kw: P("cummins", x, y, s, look={"coat": "#3b4a5a"}, **kw)
PACKET = lambda x, y=480, s=.6, **kw: dict({"k": "ship", "x": x, "y": y, "s": s, "sails": "set", "waterY": y + 44 * s}, **kw)
GSMAP = ('<rect width="1280" height="720" fill="#2f5a7a"/><g stroke="#1a1a1a" stroke-width="5" fill="#d9c99a">'
         '<path d="M-20 -20 L360 -20 Q380 120 320 220 Q260 300 300 380 Q240 480 160 560 L-20 600Z"/>'
         '<path d="M1300 -20 L1050 -20 Q1000 160 1080 260 Q1020 400 1100 520 Q1200 640 1300 640Z"/></g>'
         '<path d="M150 620 Q260 470 330 320 Q520 180 800 160 Q960 150 1060 120" stroke="#8fd0ff" stroke-width="40" fill="none" opacity=".6"/>'
         '<path d="M1000 100 L1060 120 L1010 160" stroke="#8fd0ff" stroke-width="10" fill="none"/>'
         '<g font-weight="bold" fill="#f3efe6" font-size="26" stroke="#1a1a1a" stroke-width="6" paint-order="stroke"><text x="40" y="200">AMERICA</text><text x="1080" y="320">EUROPE</text></g>')
ST1 = {"label": "GULF STREAM", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+8%",
 "title": "Ben Franklin Asked Why the Mail Ships Were 2 Weeks Late. A Whaler Knew #Shorts",
 "description": "1768: Benjamin Franklin, running the colonies' mail from London, wanted to know why British mail ships took about two weeks longer to cross the Atlantic. A Nantucket whaling captain, his cousin Timothy Folger, knew why: the Gulf Stream. Newest full story: {LONG_URL}" + TAIL + " Sources: Franklin, \"Maritime Observations\" (1785); Philip Richardson, WHOI (1980); Smithsonian Magazine; Library of Congress.\n\n#History #BenjaminFranklin #Ocean #Shorts" + SUB,
 "blocks": [B("a whaler knew why.",
              v=V("deck", [FOLGER(640, 650, 1.15, face="happy", pose="point")], time="day", bubble={"text": "THE GULF STREAM", "x": 640, "y": 190}, badge=["1768", "NANTUCKET"], focus=640)),
            B("1768. Benjamin Franklin runs the American colonies' mail service, from London. Something puzzles him.",
              v=V("desk", [BEN(640, 650, 1.15, face="worry", pose="write")], badge=["1768", "LONDON"], bubble={"text": "WHY SO SLOW?", "x": 640, "y": 190}, focus=640)),
            B("British mail ships take about two weeks longer to reach New York than American merchant ships take to Rhode Island.",
              v=V("sea", [PACKET(420, 480, .55), PACKET(900, 480, .45, masts=2), I("text", text="2 WEEKS", fs=80, y=140, at=.8), I("text", text="SLOWER", fs=56, y=230, c="#fff", at=1.1)], time="day", horizon=440, focus=640)),
            B("His cousin Timothy Folger, a Nantucket whaling captain, explains. A powerful current is running against them.",
              v=V("room", [BEN(545, 650, .9, face="look"), FOLGER(745, 650, .9, face="calm", pose="point", flip=True)], wall="#8a6a4a", time="day", bubble={"text": "A RIVER IN THE SEA", "x": 680, "y": 200}, focus=640)),
            B("Whalers had even warned the mail captains. In Franklin's words, they were too wise to listen to simple American fishermen.",
              v=V("sea", [PACKET(820, 480, .6), I("longboat", x=380, y=580, s=1, n=4, sail=False)], time="day", horizon=440, bubble={"text": "TOO WISE!", "x": 820, "y": 200}, focus=640)),
            B("So Franklin printed one of the first charts of the Gulf Stream. Britain's finest captains never figured it out, but",
              v=V("plain", [R(GSMAP, 0, 0, 1), I("text", text="GULF STREAM", fs=64, y=420, at=1, c="#e8c14a")], color="#2f5a7a", focus=640))]}

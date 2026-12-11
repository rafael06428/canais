# Standalone Short for 2026-12-11 (cartoon). Exec'd by 2026-12-11-franklin-1845.build.py (V, P, I, R, B, FS, TAIL, SUB, lk in scope).
# Story: the clipper Hornet burns in the Pacific (May 1866); 15 survivors reach Hawaii after 43 days in an open boat;
# Mark Twain, laid up in Honolulu, is carried to them on a stretcher (Anson Burlingame's idea), writes all night: his first big scoop.
# Sources: Mark Twain, "My Debut as a Literary Person" (1899); Honolulu Magazine, "The Harrowing Journey of the Hornet..."; Wikipedia, "Hornet (clipper)".
TWAIN = lambda x, y=640, s=1, **kw: P("gent2", x, y, s, look=lk({"hat": None, "hair": "#8a4a2a", "coat": "#5a4636"}, **kw.pop("look", {})), **kw)
BURL = lambda x, y=640, s=1, **kw: P("easton", x, y, s, **kw)
CAPT = lambda x, y=640, s=1, **kw: P("johnsen", x, y, s, **kw)
HORNET = lambda x=640, y=480, s=.75, **kw: dict({"k": "ship", "x": x, "y": y, "s": s, "sails": "set", "name": "HORNET", "waterY": y + 44 * s}, **kw)
FIRE = lambda x, y=445: [I("campfire", x=x - 70, y=y + 5, s=.7), I("campfire", x=x + 40, y=y, s=.9), I("campfire", x=x + 120, y=y + 8, s=.6)]
ST1 = {"label": "TWAIN", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+12%",
 "title": "Mark Twain Got His First Big Scoop From 15 Starving Sailors #Shorts",
 "description": "May 1866: the clipper ship Hornet burns in the Pacific. After 43 days in an open boat, 15 survivors reach Hawaii, where a young reporter who can't walk is carried to them on a stretcher. Newest full story: {LONG_URL}" + TAIL + " Sources: Mark Twain, \"My Debut as a Literary Person\"; Honolulu Magazine; Wikipedia, \"Hornet (clipper)\".\n\n#History #MarkTwain #Shipwreck #Shorts" + SUB,
 "blocks": [B("gave Mark Twain his first big scoop.",
              v=V("room", [TWAIN(640, 650, 1.15, face="happy", pose="write"), I("candle", x=930, y=520)], wall="#5a3a2a", time="night", bubble={"text": "SCOOP!", "x": 640, "y": 190}, badge=["JUNE 1866", "HONOLULU"], focus=640)),
            B("1866. The clipper ship Hornet catches fire in the Pacific. A sailor carried an open flame near the varnish.",
              v=V("sea", [HORNET(640, 480, .75)] + FIRE(640), time="night", horizon=440, fx=["embers", "glow"], badge=["MAY 3, 1866", "PACIFIC"], focus=640)),
            B("Thirty-one men escape in three small boats, with ten days of food.",
              v=V("sea", [I("longboat", x=640, y=560, s=1.2, n=7, sail=True), I("text", text="10 DAYS", fs=84, y=150, at=1.4), I("text", text="OF FOOD", fs=50, y=230, c="#fff", at=1.8)], time="day", horizon=440, focus=640)),
            B("Forty-three days later, one boat reaches Hawaii. Fifteen men alive, after eating their own boots.",
              v=V("tropic", [I("longboat", x=640, y=600, s=1.1, n=7, sail=True), I("count", to=43, post=" DAYS", at=.4, dur=1.4, fs=90, y=170)], time="day", badge=["JUNE 15, 1866", "HAWAII"], focus=640)),
            B("A young reporter in Honolulu can't walk. So a diplomat has him carried to the sailors on a stretcher.",
              v=V("room", [I("bed", x=560, y=620, s=.8), TWAIN(560, 590, .8, face="worry", pose="sleep"), BURL(770, 650, 1, face="happy", pose="point", flip=True)], wall="#6a5a48", time="day", bubble={"text": "CARRY HIM!", "x": 700, "y": 210}, focus=640)),
            B("He writes all night. His story beats every rival. His name? Mark Twain. Those fifteen starving sailors",
              v=V("plain", [I("text", text="MARK TWAIN", fs=110, y=330, at="@Twain"), I("text", text="WROTE ALL NIGHT", fs=54, y=460, c="#e8c14a", at=.4)], color="#2a2a30", focus=640))]}

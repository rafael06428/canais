# Standalone Short for 2026-12-09 (exec'd by 2026-12-09-cornwallis-u1230-1944.build.py; V, P, I, R, B, FS, TAIL, SUB, K, SEA_BAND come from it)
JULIA = lambda x, y=640, s=1.15, **kw: P("woman42", x, y, s, look={"dress": "#3d5a7a", "hair": "#8a5a3a"}, **kw)
BOSS = lambda x, y=640, s=1, **kw: P("owner", x, y, s, look={"hair": "#8a8a8a"}, **kw)
FIN = lambda x, y: f'<path d="M{x - 50} {y} Q{x - 10} {y - 40} {x + 10} {y - 110} Q{x + 30} {y - 40} {x + 60} {y}Z" fill="#5e666c" stroke="#1a1a1a" stroke-width="5"/>'
BEAKERS = ''.join(f'<g stroke="#1a1a1a" stroke-width="5"><path d="M{x - 40} 380 L{x - 40} 500 Q{x - 40} 540 {x} 540 Q{x + 40} 540 {x + 40} 500 L{x + 40} 380" fill="#e6f2f8"/><path d="M{x - 38} 460 L{x + 38} 460 L{x + 38} 500 Q{x + 38} 536 {x} 536 Q{x - 38} 536 {x - 38} 500Z" fill="{c}" stroke="none"/></g>' for x, c in ((420, "#3a9a8a"), (560, "#1a1a1a"), (700, "#c8a040"), (840, "#5a8ac8")))
CAKE = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-150" y="-110" width="300" height="220" rx="16" fill="#c9c2b0"/><ellipse cx="0" cy="0" rx="100" ry="60" fill="#2a2a2e"/>'
        '<path d="M-150 -60 L150 -60 M-150 60 L150 60 M-90 -110 L-90 110 M90 -110 L90 110" stroke="#8a8478" stroke-width="3"/></g>')
LAB = '<rect width="1280" height="720" fill="#d8e2e6"/><rect y="540" width="1280" height="180" fill="#8a6a4a" stroke="#1a1a1a" stroke-width="5"/>'
ST1 = {"label": "JULIA CHILD", "title": "Julia Child Worked on a Secret WWII Recipe for Sharks #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "copied_formula": "The Sherlock Holmes Writer Who Invented a Ghost Ship Survivor (862): famous person secretly tied to a sea story",
  "description": "Before she was America's TV chef, Julia Child worked for the OSS, the wartime spy agency, on a project to keep sharks away from airmen downed at sea. The recipe: copper acetate and black dye. Newest full story: {LONG_URL}" + TAIL + " Sources: CIA.gov, Julia Child and the OSS Recipe for Shark Repellent; The National WWII Museum, Julia Child Helped Develop Shark Repellent during World War II.\n\n#History #JuliaChild #WW2 #Shorts" + SUB,
  "blocks": [B("for sharks.", v=V("sea", [R(FIN(780, 640)), I("raft", x=560, y=600, s=.8, n=2, hats=False)], time="day", horizon=420, focus=640)),
             B("1943. A very tall young woman named Julia works for the OSS, America's wartime spy agency.",
               v=V("office", [JULIA(640, 650, 1.2, face="happy")], badge=["1943", "WASHINGTON"], focus=640)),
             B("Her boss runs a strange project. Airmen shot down at sea are drifting in rafts, among sharks.",
               v=V("sea", [R(FIN(520, 660)), R(FIN(800, 640)), I("raft", x=640, y=600, s=.75, n=3, carley=True)], time="day", horizon=420, focus=640)),
             B("They test over a hundred substances. The winner: copper acetate and black dye, pressed into a cake.",
               v=V("plain", [R(LAB), R(BEAKERS), I("count", to=100, pre="", post="+ TESTED", at=.5, dur=1.2, fs=44, y=170)], color="#d8e2e6", focus=640)),
             B("It smells like a dead shark, and sharks avoid their dead. The Navy calls it Shark Chaser.",
               v=V("plain", [R(CAKE, 640, 380, 1.2), I("text", text="SHARK CHASER", fs=50, y=620, c="#e8c14a", at="@Chaser")], color="#2f6f8f", focus=640)),
             B("It barely worked, but the Navy used it for decades. Before she was a TV chef, Julia Child worked on a recipe",
               v=V("kitchen", [JULIA(640, 650, 1.2, face="happy", pose="armsup")], badge=["LATER", "JULIA CHILD"], focus=640))]}

# Standalone Short for 2026-12-19: a first printing of the Declaration of Independence found behind a $4 flea-market painting (Adamstown, Pennsylvania, 1989).
# Sources: The Philadelphia Inquirer, April 3, 1991 (reprinted 2009); Snopes, "Declaration of Independence"; CSMonitor / CBS News, June-July 2000 (Norman Lear, $8.14 M).
# Formula: analyst rule 3 (2026-12-13), discovery ("Found behind [cheap thing]: [famous thing]").
FRAME = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-190" y="-150" width="380" height="300" fill="#a8763e"/><rect x="-170" y="-130" width="340" height="260" fill="none" stroke="#e2bd4e" stroke-width="7"/><rect x="-146" y="-106" width="292" height="212" fill="#8aa8a0"/>'
         '<path d="M-146 40 Q-70 -20 0 30 Q80 -30 146 20 L146 106 L-146 106Z" fill="#6f7a4a" stroke-width="4"/><path d="M40 30 l0 -50 l34 -24 l34 24 l0 50Z" fill="#b8a080" stroke-width="4"/><path d="M-100 -60 L-70 -10 L-84 20" fill="none" stroke="#f3efe6" stroke-width="5"/></g>')
TAGP = '<g transform="rotate(12)" stroke="#1a1a1a" stroke-width="5"><path d="M-70 -44 L60 -44 L96 0 L60 44 L-70 44Z" fill="#ffd21f"/><circle cx="66" cy="0" r="9" fill="#fff"/><text x="-10" y="24" text-anchor="middle" font-size="66" font-weight="900" fill="#1a1a1a" stroke="none">$4</text></g>'
DECL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-150 -220 L150 -220 L150 220 L-150 220Z" fill="#f0e2bc"/><path d="M-150 -72 L150 -72 M-150 74 L150 74 M0 -220 L0 220" stroke="#c9b484" stroke-width="4"/></g><g font-weight="bold" fill="#2a2018" text-anchor="middle"><text y="-176" font-size="22">IN CONGRESS,</text><text y="-146" font-size="24">JULY 4, 1776</text><text y="-106" font-size="26">A DECLARATION</text></g>'
        + ''.join(f'<path d="M-122 {y} L{122 - (y * 7) % 34} {y}" stroke="#6a5a40" stroke-width="5"/>' for y in range(-78, 196, 20)))
FOLD = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-80 -56 L80 -62 L84 52 L-76 58Z" fill="#f0e2bc"/><path d="M-78 -4 L82 -8 M2 -58 L4 54" stroke="#c9b484" stroke-width="4"/></g>'
BROKEN = '<g stroke="#1a1a1a" stroke-width="6" fill="#a8763e"><rect x="-190" y="60" width="300" height="32" transform="rotate(-9)"/><rect x="60" y="-90" width="32" height="240" transform="rotate(16)"/><rect x="-176" y="-120" width="32" height="200" transform="rotate(-14)"/></g>'
STALL = ('<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<path d="M{-330+i*110} -250 L{-220+i*110} -250 L{-210+i*110} -180 Q{-265+i*110} -150 {-340+i*110} -180Z" fill="{"#b8322a" if i % 2 else "#f3efe6"}"/>' for i in range(6)) + '<path d="M-310 -180 L-310 60 M310 -180 L310 60" stroke-width="14"/><rect x="-330" y="-10" width="660" height="80" fill="#8a6a44"/></g>')
BUYER = mk("modern", {"coat": "#3a5a7a", "hair": "#5a4030", "glasses": 1})
SELL = mk("modern", {"coat": "#8a5a3a", "hair": "#8a8a8a", "hat": "brim", "hatc": "#c8b088", "beard": 1})
ST1 = {"label": "$4 FRAME", "footer": FS, "rate": "+9%", "style": "cartoon",
  "title": "Found Behind a $4 Painting: A First Printing of the Declaration of Independence #Shorts",
  "description": "Adamstown, Pennsylvania, 1989: a man bought a torn painting for $4 because he liked the frame. Behind it was one of the first printed copies of the Declaration of Independence. Newest long video: {LONG_URL}\n\nAnimated story based on historical accounts. Sources: The Philadelphia Inquirer (April 3, 1991); Snopes; The Christian Science Monitor (July 3, 2000).\n\n#History #DeclarationOfIndependence #America #Shorts" + SUB,
  "blocks": [
   B("a four-dollar painting.", v=PLAIN([R(FRAME, 640, 400, .98), R(TAGP, 730, 560, .9)], "#3a4a5a", focus=640)),
   B("1989, Pennsylvania. A man at a flea market buys a torn old painting. He only wants the frame.",
     v=V("fields", [R(STALL, 640, 560, 1), R(FRAME, 690, 490, .42), BUYER(560, 665, 1.15, face="happy"), ], time="day", bubble={"text": "NICE FRAME", "x": 600, "y": 200, "at": 2.6}, focus=640)),
   B("At home, the frame comes apart in his hands. Behind the painting, there's a folded piece of paper.",
     v=V("room", [R(BROKEN, 640, 430, .85), R(FOLD, 640, 420, 1.1, from_=2.6)], wall="#c8b08a", time="day", winX=110, focus=640)),
   B("He opens it. In Congress, July 4, 1776. It's the Declaration of Independence.",
     v=PLAIN([R(DECL, 640, 400, 1.05)], "#2a3a4a", focus=640)),
   B("And it's real. One of the first copies ever printed. Only about two dozen were known.",
     v=V("room", [BUYER(640, 660, 1.35, face="shock")], wall="#c8b08a", time="day", winX=110, bubble={"text": "IT'S REAL?!", "x": 640, "y": 190, "at": .6}, focus=640)),
   B("In 1991, it sold for two point four million dollars. Nine years later, for eight million.",
     v=PLAIN([T("$2.4 MILLION", fs=44, y=290, at=1), T("$8.1 MILLION", fs=48, y=400, at=3.6, c="#7ad08a")], "#22303a", focus=640)),
   B("One of the rarest papers in America had been hiding behind", v=PLAIN([R(FRAME, 640, 400, .98)], "#3a4a5a", focus=640))]}

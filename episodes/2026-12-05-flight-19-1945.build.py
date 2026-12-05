import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)

YOU = lambda x, y=640, s=1, **kw: P("you45", x, y, s, **kw)              # "you": young radioman-gunner, tan flight suit
TAYLOR = lambda x, y=640, s=1, **kw: P("taylor", x, y, s, **kw)
POWERS = lambda x, y=640, s=1, **kw: P("marine45", x, y, s, **kw)
COX = lambda x, y=640, s=1, **kw: P("flyer45", x, y, s, look={"coat": "#3a4a5a"}, **kw)
KOSNAR = lambda x, y=640, s=1, **kw: P("marine45", x, y, s, look={"hat": "garrison", "hatc": "#6b6a3e", "hair": "#2a2018"}, **kw)
OFFICER = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, **kw)
OPER = lambda x, y=640, s=1, **kw: P("radio45", x, y, s, **kw)
OPER2 = lambda x, y=640, s=1, **kw: P("radio45b", x, y, s, **kw)
JEFFREY = lambda x, y=640, s=1, **kw: P("flyer45", x, y, s, look={"coat": "#2a3440", "hatc": "#3a2a1a"}, **kw)
CREW = lambda x, y=640, s=1, **kw: P("flyer45", x, y, s, **kw)
MOM = lambda x, y=640, s=1, **kw: P("mom45", x, y, s, **kw)
def AV(x=640, y=300, s=.8, **kw): d = {"k": "plane", "x": x, "y": y, "s": s}; d.update(kw); return d
def FORM(x=640, y=260, s=.36, n=5, **kw):   # a loose formation of Avengers
    pos = [(0, 0), (-150, 50), (150, 46), (-300, 100), (300, 96)][:n]
    return [AV(x + a * s / .36, y + b * s / .36, s, **kw) for a, b in pos]
def MARINER(x=640, y=280, s=.75, **kw): d = {"k": "plane", "mariner": True, "x": x, "y": y, "s": s}; d.update(kw); return d

K = "#1a1a1a"
# ---- map of Florida and the Bahamas (1280x720) ----
def MAP(route="", extra=""):
    return (f'<rect width="1280" height="720" fill="#2f6f8f"/>'
            f'<g stroke="{K}" stroke-width="5" fill="#c9b88a">'
            f'<path d="M-20 -20 L330 -20 Q350 120 340 260 Q345 380 330 470 Q300 540 250 520 Q170 430 140 330 Q100 200 -20 160Z"/>'
            f'<path d="M240 560 Q200 600 150 625 Q100 645 40 650" fill="none" stroke-width="9" stroke-dasharray="14 10"/>'
            f'<path d="M500 290 Q580 270 660 280 Q600 305 500 305Z"/><path d="M680 250 Q720 290 712 380 Q690 330 680 250Z"/>'
            f'<ellipse cx="440" cy="470" rx="10" ry="16"/><path d="M560 500 Q620 480 650 540 Q640 620 580 610 Q550 560 560 500Z"/><ellipse cx="700" cy="500" rx="18" ry="9"/></g>'
            f'<text x="120" y="300" font-size="34" font-weight="bold" fill="#2a2018">FLORIDA</text>'
            f'<text x="60" y="690" font-size="26" font-weight="bold" fill="#f3efe6">FLORIDA KEYS</text>'
            f'<text x="770" y="420" font-size="32" font-weight="bold" fill="#f3efe6">BAHAMAS</text>'
            f'<text x="900" y="300" font-size="40" font-weight="bold" fill="#9cc0d8">ATLANTIC</text>'
            f'<circle cx="330" cy="420" r="12" fill="#b8322a" stroke="{K}" stroke-width="4"/><text x="200" y="408" font-size="22" font-weight="bold" fill="#2a2018">FT. LAUDERDALE</text>'
            + route + extra)
def LEG(d, c="#e8c14a"): return f'<path d="{d}" stroke="{c}" stroke-width="9" fill="none" stroke-dasharray="20 12"/>'
LEG1 = LEG("M340 420 L480 430") + '<circle cx="480" cy="430" r="14" fill="#f3efe6" stroke="#1a1a1a" stroke-width="4"/><text x="430" y="400" font-size="20" font-weight="bold" fill="#f3efe6">HENS AND CHICKENS</text>'
LEG2 = LEG("M480 430 L660 430")
LEG3 = LEG("M660 430 L660 235")
LEG4 = LEG("M660 235 L345 410")
TRI = LEG1 + LEG2 + LEG3 + LEG4
KEYS_GUESS = '<circle cx="160" cy="625" r="70" fill="none" stroke="#e8c14a" stroke-width="8"/><text x="120" y="540" font-size="30" font-weight="bold" fill="#e8c14a">TAYLOR: HERE?</text><path d="M160 555 L200 380" stroke="#e8c14a" stroke-width="8" stroke-dasharray="16 10"/><path d="M200 380 l-22 26 M200 380 l14 30" stroke="#e8c14a" stroke-width="8"/>'
BAHAMA_GUESS = '<circle cx="620" cy="300" r="80" fill="none" stroke="#ff6a4a" stroke-width="8"/><text x="560" y="200" font-size="30" font-weight="bold" fill="#ff6a4a">MORE LIKELY</text><path d="M540 310 L370 400" stroke="#ff6a4a" stroke-width="8" stroke-dasharray="16 10"/><path d="M370 400 l30 4 M370 400 l14 -26" stroke="#ff6a4a" stroke-width="8"/>'
FIX = '<circle cx="640" cy="150" r="90" fill="#ff6a4a" opacity=".35" stroke="#ff6a4a" stroke-width="6"/><text x="560" y="60" font-size="30" font-weight="bold" fill="#f3efe6">5:50 PM FIX</text><text x="640" y="162" text-anchor="middle" font-size="44" font-weight="bold" fill="#fff">?</text>'
SUN = f'<g><circle r="150" fill="#ffd27a" opacity=".35"/><circle r="95" fill="#ffd24a" stroke="{K}" stroke-width="6"/>' + ''.join(f'<path d="M{int(120 * __import__("math").cos(i * .785))} {int(120 * __import__("math").sin(i * .785))} L{int(170 * __import__("math").cos(i * .785))} {int(170 * __import__("math").sin(i * .785))}" stroke="#ffd24a" stroke-width="14" stroke-linecap="round"/>' for i in range(8)) + '</g>'
REEF = '<path d="M300 520 Q420 500 560 515 Q700 500 820 525 Q700 545 540 540 Q400 548 300 520Z" fill="#7fd0c8" opacity=".8" stroke="#1a1a1a" stroke-width="3"/>'
SPLASH = lambda x, y: f'<g transform="translate({x},{y})" stroke="#f3f8fb" stroke-width="10" fill="none" stroke-linecap="round"><path d="M-40 0 q-10 -60 0 -110"/><path d="M0 0 q0 -90 0 -150"/><path d="M40 0 q10 -60 0 -110"/></g>'
ISLES = lambda y=470: ''.join(f'<path d="M{x - w} {y} Q{x} {y - 26} {x + w} {y}Z" fill="#c9b88a" stroke="#1a1a1a" stroke-width="4"/><path d="M{x - w // 2} {y - 6} Q{x} {y - 28} {x + w // 2} {y - 8}" fill="#4e8a4a"/>' for x, w in [(160, 90), (420, 60), (700, 120), (1040, 80)])
TANKER = lambda x=900, y=560, s=1, lights=True: (f'<g transform="translate({x},{y}) scale({s})" stroke="{K}" stroke-width="5"><path d="M-260 -30 L260 -30 L230 30 L-240 30Z" fill="#3a3a3e"/><rect x="140" y="-90" width="80" height="60" fill="#e6dcc4"/><rect x="-220" y="-70" width="60" height="40" fill="#e6dcc4"/><rect x="160" y="-130" width="26" height="40" fill="#2a2a2a"/>'
                                                 + (f'<path d="M180 -80 L-120 -260 L40 -280Z" fill="#fff6c0" opacity=".25" stroke="none"/>' if lights else '') + '</g>')
FLAME_SKY = '<circle cx="380" cy="300" r="120" fill="url(#glow)" opacity=".9"/><circle cx="380" cy="300" r="40" fill="#ffd24a"/>'
FIRE_SEA = '<ellipse cx="380" cy="600" rx="160" ry="22" fill="url(#glow)"/>'
DESERT = ('<rect width="1280" height="720" fill="#f0d9a8"/><path d="M-20 430 L1300 430 L1300 720 L-20 720Z" fill="#d9b884" stroke="#1a1a1a" stroke-width="5"/>'
          '<path d="M-20 430 Q300 330 600 400 Q900 300 1300 380 L1300 440 L-20 440Z" fill="#c99a62" stroke="#1a1a1a" stroke-width="5"/>')
SEABED = '<path d="M-20 640 Q300 600 640 630 Q960 660 1300 620 L1300 740 L-20 740Z" fill="#6a6a5a" stroke="#1a1a1a" stroke-width="5"/>'
MORSE = (f'<g stroke="{K}" stroke-width="5"><rect x="-150" y="-20" width="300" height="40" rx="6" fill="#6b4226"/><path d="M-90 -20 L80 -60" stroke-width="14" stroke-linecap="round"/>'
         f'<circle cx="80" cy="-62" r="22" fill="#2a2a2a"/><circle cx="-100" cy="-22" r="12" fill="#c9a54a"/></g>')
GLACIER_PARTS = (f'<g stroke="{K}" stroke-width="4"><ellipse cx="520" cy="610" rx="70" ry="30" fill="#4a4f56"/><path d="M700 640 L780 590 L840 610 L760 650Z" fill="#9aa0a8"/>'
                 f'<circle cx="900" cy="630" r="26" fill="#3a3f46"/><path d="M420 650 L470 620 L490 640Z" fill="#9aa0a8"/></g>')
DOTS = '<text x="640" y="300" text-anchor="middle" font-size="90" font-weight="bold" fill="#e8c14a" letter-spacing="8">- - -  · · ·</text>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Five hours from now, a tired voice on your radio will say: all planes, close up tight. And then the radio will go quiet.",
   V("cockpit", [], time="night", storm=2, fx=["rain"], badge=["DEC 5, 1945", "OFF FLORIDA"], bubble={"text": "CLOSE UP TIGHT", "x": 640, "y": 170, "at": "@close"}, focus=640))
sc("Today, you'll be one of fourteen young men in five Navy bombers. By tomorrow, your flight will be the most famous training flight ever flown.",
   V("sea", FORM(640, 250, .4), time="day", horizon=470, focus=640))
sc("Remember one thing: the sun. Late this afternoon, it will be the only compass you can trust.",
   V("plain", [R(SUN, 640, 300, 1.1), I("text", text="REMEMBER THE SUN", fs=52, y=600, c="#fff", at="@Remember")], color="#2a2f3a", focus=640))
sc("Hour by hour, you'll face the choices the men of Flight 19 faced. And by the end, you'll know whether you would have survived.",
   V("sea", FORM(640, 260, .34), time="dusk", horizon=480, focus=640))

# ---------------- 1:15 PM ----------------
ch("1:15 PM  ·  THE BRIEFING", "1:15 PM: The briefing")
sc("December fifth, 1945. Naval Air Station Fort Lauderdale, Florida. The war ended three months ago, but the training never stops.",
   V("airfield", [AV(840, 545, .55, gear=True, num="FT-28")], time="day", badge=["DEC 5, 1945", "1:15 PM"], focus=700))
sc("You're nineteen, a radioman and gunner. Your seat is inside a TBM Avenger, the biggest single-engine bomber of the war.",
   V("airfield", [AV(820, 540, .85, gear=True, num="FT-36"), YOU(300, 640, 1.05, face="happy")], time="day", focus=520))
sc("This afternoon's job has a dull name: Navigation Problem Number One. It's a triangle, drawn over the open sea.",
   V("plain", [I("raw", svg=MAP(TRI))], focus=500))
sc("Fly east to a reef called Hens and Chickens Shoals. Drop practice bombs. Then keep going east, out over the Bahamas.",
   V("plain", [I("raw", svg=MAP(LEG1 + LEG2))], focus=540))
sc("Turn north, over Grand Bahama Island. Then one last leg, about a hundred and twenty miles, straight home.",
   V("plain", [I("raw", svg=MAP(TRI))], focus=500))
sc("About three hours in the air. The briefing says the flying weather is fine, but the sea out there is rough.",
   V("radio", [OFFICER(640, 640, 1.1, face="calm", pose="point")], focus=640))
sc("Your flight leader walks in late. Lieutenant Charles Taylor, a combat pilot from the Pacific with about two thousand five hundred hours in the air.",
   V("radio", [TAYLOR(640, 640, 1.15, face="calm", enter="right")], bubble={"text": "LT. TAYLOR", "x": 640, "y": 160, "at": 1.4}, focus=640))
sc("For most of this year he flew out of Miami, over the Florida Keys. Today is his first time leading this route from here.",
   V("plain", [I("raw", svg=MAP('<circle cx="160" cy="625" r="70" fill="none" stroke="#e8c14a" stroke-width="8"/>'))], focus=360))
sc("And then, witnesses say, he asks to be excused. I just don't want to take this one out.",
   V("radio", [TAYLOR(460, 640, 1.05, face="worry"), OFFICER(860, 640, 1, face="look", flip=True)], bubble={"text": "NOT THIS ONE", "x": 460, "y": 170, "at": "@just"}, focus=640))
sc("There's no other instructor available. The request is turned down.",
   V("radio", [TAYLOR(460, 640, 1.05, face="sad"), OFFICER(860, 640, 1, face="stern", flip=True)], bubble={"text": "NO.", "x": 860, "y": 180, "tail": "right"}, focus=640))
sc("Now it's your turn. A Marine corporal named Allan Kosnar has already flown all the hours he needs this month.",
   V("airfield", [KOSNAR(560, 640, 1.1, face="calm"), YOU(840, 640, 1, face="look", flip=True)], time="day", focus=680))
sc("He asks to sit this one out, and he's allowed to. Do you stay on the ground with him, or climb into your plane?",
   V("airfield", [KOSNAR(380, 640, 1, face="calm"), YOU(900, 640, 1.05, face="worry", flip=True)], time="day", bubble={"text": "STAY?", "x": 380, "y": 200}, bubble2={"text": "FLY?", "x": 900, "y": 200, "at": 2.2, "tail": "right"}, focus=640))
sc("Years later, Kosnar said there was no dark feeling, no warning. I just decided I didn't want to fly that day.",
   V("plain", [KOSNAR(640, 640, 1.2, face="calm")], color="#5a6a5a", fx=["sepia"], focus=640))

# ---------------- 2:10 PM ----------------
ch("2:10 PM  ·  TAKEOFF", "2:10 PM: Takeoff")
sc("Let's say you fly. At ten past two, five Avengers roar down the runway. Fourteen men in all.",
   V("airfield", [AV(200, 450, .6, num="FT-28", dx=900, dxDur=5, dy=-260, bank=-8), I("count", to=14, at=.6, dur=1.2, fs=110, y=200, post=" MEN")], time="day", badge=["DEC 5, 1945", "2:10 PM"], focus=640))
sc("One plane flies a man short. Kosnar's seat is empty.",
   V("sea", [AV(640, 300, .9, num="FT-81")], time="day", horizon=520, bubble={"text": "1 SEAT EMPTY", "x": 640, "y": 140, "at": "@empty"}, focus=640))
sc("You squeeze into your cramped seat in the belly of the plane. Through a small window, the beaches of Florida slide away behind you.",
   V("plain", [YOU(640, 760, 1.6, face="happy"), I("raw", svg='<rect x="140" y="160" width="220" height="150" rx="30" fill="#bfe3f2" stroke="#1a1a1a" stroke-width="8"/><path d="M140 270 Q250 240 360 270 L360 310 L140 310Z" fill="#3a8fbf"/>')], color="#4a5248", focus=520))
sc("Something is odd. The clocks are missing from the instrument panels, in all five planes. Everyone will have to use his own watch.",
   V("cockpit", [I("raw", svg='<circle cx="640" cy="590" r="58" fill="#0b0b0b" stroke="#1a1a1a" stroke-width="6"/><circle cx="640" cy="590" r="40" fill="#2a2a2a"/>')], time="day", bubble={"text": "NO CLOCK?", "x": 640, "y": 470, "at": "@clocks"}, focus=640))
sc("The tanks hold enough fuel for about five and a half hours. Plenty, for a trip of three.",
   V("plain", [I("fuel", x=640, y=330, s=1.4, **{"from": 1.0, "to": 1.0})], color="#2a2f3a", focus=640))
sc("Every plane has a radio and a life raft. Below you, the water turns from green to deep blue.",
   V("sea", FORM(640, 240, .38), time="day", horizon=420, focus=640))

# ---------------- 2:30 PM ----------------
ch("2:30 PM  ·  THE SHOALS", "2:30 PM: Hens and Chickens Shoals")
sc("About twenty minutes out, you reach Hens and Chickens Shoals, a reef just under the surface.",
   V("sea", [I("raw", svg=REEF), AV(640, 230, .55)], time="day", horizon=400, badge=["DEC 5, 1945", "2:30 PM"], focus=640))
sc("One by one, the planes dive and drop small practice bombs. White splashes burst on the water.",
   V("sea", [I("raw", svg=REEF), AV(300, 200, .55, dx=700, dxDur=4, dy=80, bank=12), R(SPLASH(560, 525), 0, 0, 1, **{"from": 1.6}), R(SPLASH(720, 520), 0, 0, 1, **{"from": 2.4})], time="day", horizon=400, focus=640))
sc("Around three o'clock, one pilot asks permission to drop his last bomb. Permission granted. Everyone's in a good mood.",
   V("cockpit", [], time="day", bubble={"text": "LAST BOMB?", "x": 460, "y": 180}, bubble2={"text": "GO AHEAD!", "x": 840, "y": 180, "at": 2.6, "tail": "right"}, focus=640))
sc("The formation heads east again, then turns north. Islands drift below. Then more water. Then more islands. They all look alike.",
   V("sea", FORM(640, 200, .3) + [I("raw", svg=ISLES(480))], time="day", horizon=440, focus=640))

# ---------------- 3:40 PM ----------------
ch("3:40 PM  ·  LOST", "3:40 PM: Lost")
sc("Twenty minutes to four. Back near Fort Lauderdale, a flight instructor named Robert Cox is in the air with his radio on.",
   V("sea", [AV(640, 300, .85, num="FT-74", c="#4a6a8a")], time="day", horizon=520, badge=["DEC 5, 1945", "3:40 PM"], focus=640))
sc("He hears a voice asking for a compass reading. Then the answer: I don't know where we are.",
   V("radio", [OPER(640, 640, 1.1, face="shock")], bubble={"text": "WHERE ARE WE?", "x": 640, "y": 170, "at": "@know"}, focus=640))
sc("We must have got lost after that last turn. The voice belongs to Captain Edward Powers, a Marine pilot in your flight.",
   V("cockpit", [POWERS(640, 720, 1.7, face="worry")], time="day", isles=[[300, 70], [900, 90]], bubble={"text": "LOST?", "x": 900, "y": 160, "tail": "right"}, focus=640))
sc("Cox calls the flight. Lieutenant Taylor answers. Both my compasses are out.",
   V("plain", [I("compass", x=640, y=330, s=1.5, dead=True), I("text", text="BOTH COMPASSES OUT", fs=48, y=600, c="#ff6a4a", at="@compasses")], color="#2a2f3a", focus=640))
sc("I'm sure I'm in the Keys, but I don't know how far down.",
   V("cockpit", [TAYLOR(640, 720, 1.7, face="worry")], time="day", isles=[[260, 80], [520, 50], [1000, 100]], bubble={"text": "THE KEYS?", "x": 960, "y": 160, "tail": "right"}, focus=640))
sc("Look at the islands below. Taylor sees the Florida Keys, the islands he knows. If he's right, home is to the north.",
   V("plain", [I("raw", svg=MAP("", KEYS_GUESS))], focus=300))
sc("But most historians think you're over the Bahamas, far to the east. And if that's true, home is to the west.",
   V("plain", [I("raw", svg=MAP("", BAHAMA_GUESS))], focus=560))
sc("Same islands. Two answers. Only one of them leads home.",
   V("sea", [I("raw", svg=ISLES(470)), I("text", text="NORTH OR WEST?", fs=72, y=220, c="#fff", at=.3)], time="day", horizon=430, focus=640))

# ---------------- 3:45 PM ----------------
ch("3:45 PM  ·  THE VOICE ON THE RADIO", "3:45 PM: The voice on the radio")
sc("Now let's leave your plane for a moment, and follow Robert Cox.",
   V("sea", [AV(640, 320, 1.0, num="FT-74", c="#4a6a8a")], time="day", horizon=540, badge=["DEC 5, 1945", "3:45 PM"], focus=640))
sc("He tells Taylor to put the sun on his left wing, and fly north, up the coast.",
   V("plain", [COX(500, 660, 1.25, face="stern", pose="point"), R(SUN, 1040, 200, .55)], color="#3a5a7a", bubble={"text": "SUN ON LEFT WING", "x": 520, "y": 150, "at": "@sun"}, focus=640))
sc("Cox offers to fly south and meet them. Taylor's answer is short. Don't come after me.",
   V("cockpit", [TAYLOR(640, 720, 1.7, face="stern")], time="day", bubble={"text": "DON'T COME!", "x": 640, "y": 150, "at": "@Don't"}, focus=640))
sc("Cox keeps calling anyway. But the voices from the flight keep getting fainter, until he can barely hear them.",
   V("plain", [COX(640, 660, 1.25, face="worry")], color="#3a5a7a", bubble={"text": "...TAYLOR?", "x": 640, "y": 170, "at": 1.5}, focus=640))
sc("On the ground, radio stations from Florida to the Bahamas start listening too. Everyone is trying to work out where you are.",
   V("radio", [OPER(330, 640, 1, face="look"), OPER2(950, 640, 1, face="worry", flip=True), I("radioset", x=640, y=560, s=.9)], focus=640))

# ---------------- 4:45 PM ----------------
ch("4:45 PM  ·  NORTH, EAST, WEST", "4:45 PM: North, east, west")
sc("Back in your plane. The ground asks Taylor to switch to the rescue frequency, where the stations could hear you better.",
   V("radio", [OFFICER(640, 640, 1.1, face="worry", pose="point")], badge=["DEC 5, 1945", "4:45 PM"], bubble={"text": "SWITCH CHANNEL!", "x": 640, "y": 160}, focus=640))
sc("He refuses. I cannot switch frequencies. I must keep my planes intact.",
   V("cockpit", [TAYLOR(640, 720, 1.7, face="stern")], time="day", storm=1, bubble={"text": "I CAN'T", "x": 640, "y": 150, "at": "@cannot"}, focus=640))
sc("He orders a turn to the northeast, for forty-five minutes. A few minutes later, he turns east instead.",
   V("plain", [I("compass", x=640, y=340, s=1.5, a=30), I("text", text="NORTHEAST... EAST", fs=50, y=610, c="#fff", at="@east")], color="#2a2f3a", focus=640))
sc("Over the radio, you hear one of the students lose patience.",
   V("plain", [YOU(640, 760, 1.6, face="worry")], color="#4a5248", focus=640))
sc("If we would just fly west, we would get home.",
   V("cockpit", [POWERS(640, 720, 1.7, face="stern")], time="day", storm=1, bubble={"text": "FLY WEST!", "x": 640, "y": 150, "at": "@west"}, focus=640))
sc("Here's your choice. The students are trained pilots. Some are Marine officers. Any of them could break away and fly west alone.",
   V("sea", FORM(640, 240, .38), time="day", storm=1, horizon=460, focus=640))
sc("But leaving your leader is something you just don't do. Do you follow him, or point your plane at the sun?",
   V("sea", [AV(420, 280, .6)], time="dusk", horizon=470, bubble={"text": "FOLLOW?", "x": 360, "y": 140}, bubble2={"text": "THE SUN?", "x": 1000, "y": 250, "at": 2.4, "tail": "center"}, focus=640))
sc("Every plane stays in formation.",
   V("sea", FORM(640, 250, .36), time="dusk", horizon=480, focus=640))

# ---------------- 5:15 PM ----------------
ch("5:15 PM  ·  SUNSET", "5:15 PM: Sunset")
sc("Quarter past five. Taylor finally turns. We will fly two-seven-zero until we hit the beach or run out of gas.",
   V("cockpit", [TAYLOR(640, 720, 1.7, face="stern")], time="dusk", bubble={"text": "WEST: 270", "x": 640, "y": 150, "at": "@two-seven-zero"}, badge=["DEC 5, 1945", "5:15 PM"], focus=640))
sc("West. Toward the sun, sinking right in front of you. For a few minutes, everything feels right.",
   V("sea", FORM(560, 260, .34), time="dusk", horizon=470, focus=600))
sc("But the weather is turning. Clouds roll in, rain hits the canopy, and the wind blows hard enough to whip the sea white.",
   V("sea", FORM(640, 250, .34), time="dusk", storm=2, horizon=470, fx=["rain"], focus=640))
sc("At about five thirty, the sun goes down. The one compass that always worked has just disappeared.",
   V("sea", [AV(640, 280, .7, lights=True), I("text", text="NO MORE SUN", fs=72, y=200, c="#fff", at="@down")], time="night", storm=1, horizon=480, focus=640))
sc("Under you, the sea is a black field of foam.",
   V("sea", [AV(640, 220, .45, lights=True)], time="night", storm=3, horizon=360, focus=640))

# ---------------- 6:04 PM ----------------
ch("6:04 PM  ·  TURN AROUND", "6:04 PM: Turn around")
sc("Ten minutes to six. Radio stations on the ground finally fix your rough position: north of the Bahamas, and well east of Florida.",
   V("plain", [I("raw", svg=MAP("", FIX))], badge=["DEC 5, 1945", "5:50 PM"], focus=620))
sc("If you keep flying west, you might just make the coast.",
   V("plain", [I("raw", svg=MAP(LEG("M640 150 L345 400")))], focus=500))
sc("But that position never reaches your plane.",
   V("radio", [OPER(640, 640, 1.1, face="sad")], fx=["night"], focus=640))
sc("At four minutes past six, Taylor changes his mind again. We didn't go far enough east. We may as well turn around and go east again.",
   V("cockpit", [TAYLOR(640, 720, 1.7, face="worry")], time="night", storm=1, bubble={"text": "GO EAST AGAIN", "x": 640, "y": 150, "at": "@turn"}, badge=["DEC 5, 1945", "6:04 PM"], focus=640))
sc("The Navy's investigation would later point to this turn. Back out to sea, into the dark, with the tanks almost empty.",
   V("plain", [I("fuel", x=640, y=330, s=1.4, **{"from": .35, "to": .15}, at=.5, dur=4)], color="#1d2124", focus=640))
sc("The formation turns east.",
   V("sea", FORM(640, 230, .32, lights=True), time="night", storm=2, horizon=430, fx=["rain"], focus=640))

# ---------------- 7:04 PM ----------------
ch("7:04 PM  ·  CLOSE UP TIGHT", "7:04 PM: Close up tight")
sc("It's fully dark now. No lights below. No horizon. Just rain on the glass, and the drone of your engine.",
   V("cockpit", [], time="night", storm=2, fx=["rain"], badge=["DEC 5, 1945", "7:04 PM"], focus=640))
sc("Then Taylor's voice, faint and broken. All planes close up tight. We'll have to ditch unless landfall.",
   V("plain", [YOU(640, 760, 1.6, face="shock")], color="#1d2124", bubble={"text": "CLOSE UP TIGHT", "x": 640, "y": 160, "at": "@close"}, focus=640))
sc("When the first plane drops below ten gallons, we all go down together.",
   V("plain", [I("fuel", x=640, y=330, s=1.4, **{"from": .12, "to": .04}, dur=4), I("text", text="10 GALLONS", fs=60, y=610, c="#ff6a4a", at="@ten")], color="#1d2124", focus=640))
sc("Five planes, wingtip to wingtip, somewhere over a black and angry sea.",
   V("sea", FORM(640, 260, .36, lights=True), time="night", storm=3, horizon=450, fx=["rain"], focus=640))
sc("Around seven o'clock, a radio tower in Florida catches one last faint call. Just letters. F, T. F, T.",
   V("radio", [OPER2(640, 640, 1.1, face="worry")], fx=["night"], bubble={"text": "FT... FT...", "x": 640, "y": 170, "at": "@letters"}, focus=640))
sc("Then nothing.",
   V("black", [], focus=640))
sc("Landing a heavy bomber on the sea, at night, in waves like these, is close to impossible to survive. Exactly what happened next, nobody knows.",
   V("sea", [AV(640, 300, .6, flip=True, lights=True, sink=1, sinkAt=1.5, sinkDur=4)], time="night", storm=3, horizon=480, focus=640))

# ---------------- 7:27 PM ----------------
ch("7:27 PM  ·  TRAINING 49", "7:27 PM: Training 49")
sc("Meanwhile, the rescue is finally moving. At Banana River, up the coast, two big flying boats take off to search for you.",
   V("sea", [MARINER(640, 260, .75, lights=True)], time="night", horizon=500, badge=["DEC 5, 1945", "7:27 PM"], focus=640))
sc("One of them, call sign Training 49, carries thirteen men under Lieutenant Walter Jeffrey.",
   V("plain", [JEFFREY(640, 650, 1.15, face="stern"), I("count", to=13, at=.4, dur=1.2, fs=110, y=190, post=" MEN")], color="#2a3a4a", focus=640))
sc("Crews call this kind of plane the flying gas tank, because fuel fumes can build up inside it.",
   V("sea", [MARINER(640, 300, .85, lights=True), I("text", text="THE FLYING GAS TANK", fs=54, y=600, c="#ffb02e", at="@flying")], time="night", horizon=520, focus=640))
sc("At seven thirty, Training 49 sends a routine radio call. It's never heard from again.",
   V("radio", [OPER(640, 640, 1.1, face="look"), I("radioset", x=1000, y=560, s=.7)], fx=["night"], bubble={"text": "...49?", "x": 640, "y": 170, "at": "@never"}, focus=640))
sc("About twenty minutes later, sailors on the tanker Gaines Mills see a burst of flame in the sky, then fire on the water.",
   V("sea", [I("raw", svg=FLAME_SKY, until=2.5), I("raw", svg=FIRE_SEA, **{"from": 2.0}), R(TANKER(0, 0, .8, False), 940, 560)], time="night", horizon=500, fx=["glow"], focus=640))
sc("A Navy ship's radar loses an aircraft at the same spot. The tanker searches with its lights. There are no survivors.",
   V("sea", [R(TANKER(0, 0, 1, True), 760, 560)], time="night", storm=1, horizon=500, focus=640))
sc("Thirteen more men, lost while trying to find you.",
   V("plain", [I("count", to=13, at=.3, dur=1.2, fs=150, y=330), I("text", text="LOST SEARCHING", fs=56, y=480, c="#fff", at=.8)], color="#2a2f3a", focus=640))

# ---------------- DEC 6 ----------------
ch("DEC 6  ·  THE SEARCH", "Dec 6: The search")
sc("At first light, one of the biggest searches in history begins. Hundreds of boats and planes.",
   V("sea", FORM(640, 200, .26) + [AV(200, 120, .22), AV(1080, 140, .22, flip=True)], time="dawn", horizon=470, badge=["DEC 6, 1945", "DAWN"], focus=640))
sc("For five days they sweep the ocean, the beaches and the swamps, an area of hundreds of thousands of square miles.",
   V("plain", [I("raw", svg=MAP('<rect x="300" y="40" width="760" height="560" fill="#ffd24a" opacity=".22" stroke="#e8c14a" stroke-width="6" stroke-dasharray="20 12"/>'))], focus=640))
sc("They find old wrecks and floating junk. But not one piece of Flight 19. Not a single life raft.",
   V("sea", [I("debris", n=8, y=520, h=120), I("text", text="NOTHING", fs=90, y=220, c="#fff", at="@not")], time="grey", horizon=420, focus=640))
sc("As one Navy officer later put it: they just vanished.",
   V("radio", [OFFICER(640, 640, 1.1, face="sad")], bubble={"text": "VANISHED.", "x": 640, "y": 170, "at": "@vanished"}, focus=640))

# ---------------- THE LEGEND ----------------
ch("THE LEGEND", "The Bermuda Triangle legend")
sc("A Navy board blames Taylor's confusion. His mother won't accept it. There are no planes, no bodies, no proof, she says.",
   V("room", [MOM(640, 640, 1.15, face="stern")], time="day", badge=["1946", None], focus=640))
sc("She fights. In the end, the Navy changes the official cause of the loss to: causes or reasons unknown.",
   V("plain", [I("paper", title="CAUSE: UNKNOWN", sub="U.S. NAVY", rot=-2)], color="#2a2f3a", focus=640))
sc("Unknown is all a storyteller needs. In 1964, a magazine article gives this stretch of ocean a new name: the Deadly Bermuda Triangle.",
   V("plain", [I("text", text="BERMUDA TRIANGLE", sub="\"THE DEADLY ...\"  1964", fs=74, y=330, c="#e8c14a", at=.3)], color="#3a2a4a", badge=["1964", None], focus=640))
sc("Books turn Flight 19 into a supernatural mystery. In a famous 1977 movie, the lost planes turn up in a desert, good as new.",
   V("plain", [I("raw", svg=DESERT), AV(420, 560, .5, gear=True), AV(860, 570, .55, gear=True, flip=True)], badge=["1977", None], focus=640))
sc("In 1991, a search team does find five Avengers on the seabed off Florida. For a moment, it looks like the mystery is solved.",
   V("underwater", [I("raw", svg=SEABED), AV(380, 600, .45, bank=6, c="#3a4a52"), AV(880, 610, .5, bank=-8, c="#3a4a52"), P("diver", 640, 470, .7, pose="point", face="look")], badge=["1991", None], focus=640))
sc("But the numbers on the planes don't match. They're other training planes, lost in other years.",
   V("underwater", [I("raw", svg=SEABED), AV(640, 560, .8, bank=6, c="#3a4a52", num="??"), I("text", text="WRONG PLANES", fs=72, y=200, c="#fff", at="@don't")], focus=640))
sc("Most historians see nothing supernatural here. The government says this patch of ocean isn't more dangerous than any other busy sea.",
   V("sea", [I("raw", svg=ISLES(470))], time="day", horizon=430, badge=["TODAY", None], focus=640))
sc("The likeliest answer is simple: five lost planes, out of fuel, in a storm. Probably north of the Bahamas, east of Florida.",
   V("plain", [I("raw", svg=MAP("", '<circle cx="640" cy="150" r="70" fill="#ff6a4a" opacity=".35" stroke="#ff6a4a" stroke-width="6"/>'))], focus=620))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "Would you have survived?")
sc("So, would you have survived? If you climbed into one of those Avengers, almost certainly not. None of the fourteen men came back.",
   V("plain", [I("count", to=0, at=.3, dur=.6, fs=150, y=320, post=" / 14"), I("text", text="FLIGHT 19", fs=60, y=470, c="#fff", at=.6)], color="#2f4f78", badge=["DEC 5, 1945", "WHO SURVIVED"], focus=640))
sc("Neither did the thirteen men of Training 49. Twenty-seven men in all, and not one of them was ever found.",
   V("plain", [I("count", to=27, at=.3, dur=1.4, fs=150, y=320), I("text", text="NEVER FOUND", fs=60, y=470, c="#fff", at=.8)], color="#3a2a3a", focus=640))
sc("If you made Allan Kosnar's choice, you lived. He just didn't feel like flying that day.",
   V("airfield", [KOSNAR(640, 640, 1.15, face="calm")], time="dusk", focus=640))
sc("And the sun? For more than an hour, it hung in the western sky, pointing home. The Navy's board wrote that if the flight had followed the directions it was given, it would have made it back.",
   V("sea", [AV(560, 250, .55)], time="dusk", horizon=470, focus=640))
sc("Which choice would you have made? Stay with your leader, or fly toward the sun? Tell me in the comments. And subscribe, for a new true story every day.",
   V("cockpit", [YOU(640, 720, 1.7, face="look")], time="dusk", bubble={"text": "THE LEADER?", "x": 330, "y": 160}, bubble2={"text": "THE SUN?", "x": 960, "y": 160, "at": 2.0, "tail": "right"}, badge=["DEC 5, 1945", "YOUR CHOICE"], focus=640))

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
 # 0 cut: POV choice (Kosnar)
 {"label": "SKIP IT?", "footer": FS, "rate": "+10%", "title": "You Can Skip One Training Flight. Everyone on It Vanishes #Shorts",
  "description": "December 5, 1945: Marine corporal Allan Kosnar asked to skip a routine training flight. It was Flight 19. Would you have flown? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Flight19 #Shorts" + SUB,
  "blocks": [B("never came back.", v=V("sea", FORM(640, 250, .4), time="dusk", horizon=470, focus=640)),
             B("December 1945, Florida. You're a Marine, and you've already flown all the hours you need this month.", "A Marine corporal named Allan Kosnar", fx=560),
             B("This afternoon there's one more training flight. Five Navy bombers, out over the ocean and back.", "Let's say you fly. At ten past two"),
             B("Even the flight leader asked to be excused. He was told no.", "There's no other instructor available.", fx=560),
             B("You ask too, and you're allowed to stay on the ground. That's exactly what Allan Kosnar did.", "He asks to sit this one out", fx=420),
             B("It was Flight 19. All five planes vanished. Kosnar stayed home. The fourteen men who flew that afternoon", "Five planes, wingtip to wingtip")]},
 # 1 standalone (AI images, style test): the orange black box -> built separately in /home/claude/ep_x
 # 2 cut: POV choice (east or west)
 {"label": "EAST OR WEST?", "footer": FS, "rate": "+10%", "title": "You Have 1 Hour of Fuel and Your Leader Says Fly East #Shorts",
  "description": "December 5, 1945: Flight 19 is lost off Florida, the sun is setting, and the leader turns east again. Would you break formation? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Flight19 #BermudaTriangle #Shorts" + SUB,
  "blocks": [B("toward the sun.", "But leaving your leader is something you just don't do.", fx=880),
             B("1945. You're in one of five Navy bombers, lost off Florida. Your leader's compasses are broken.", "Cox calls the flight. Lieutenant Taylor answers."),
             B("He thinks the islands below are the Florida Keys. Most of the pilots think they're the Bahamas.", "Look at the islands below.", fx=300),
             B("On the radio, a voice snaps: if we would just fly west, we would get home.", "If we would just fly west"),
             B("The sun is going down. The fuel is running low. Your leader says: turn east again.", "At four minutes past six"),
             B("That was Flight 19. Every plane followed him, and none came back. Would you break formation, and fly west,", "Every plane stays in formation.")]},
 # 3 standalone (cartoon): Star Dust 1947, copies the "Found With a Homemade Tube" discovery formula
 {"label": "STENDEC", "title": "Found Melting Out of a Glacier: A Plane Lost for 51 Years #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "1947: the airliner Star Dust vanished over the Andes after sending one strange Morse word, STENDEC. In 1998, climbers found its engines in a glacier. Newest full story: {LONG_URL}" + TAIL + " Sources: Argentine Air Force investigation (2000); NOVA/PBS, Vanished (2001); Wikipedia, 1947 BSAA Avro Lancastrian Star Dust accident.\n\n#History #Mystery #Andes #Shorts" + SUB,
  "blocks": [B("one strange word: STENDEC.",
               v=V("plain", [R(MORSE, 640, 470, 1.4), I("text", text="STENDEC", fs=72, y=250, c="#e8c14a", at=.2)], color="#2a2f3a", focus=640)),
             B("1947. An airliner called Star Dust is crossing the Andes to Santiago. Eleven people on board.",
               v=V("andes", [AV(640, 250, .7, liner=True, name="STAR DUST")], time="day", badge=["AUG 2, 1947", "THE ANDES"], focus=640)),
             B("Minutes before landing, the radio operator taps out a Morse message ending in a word nobody understands.",
               v=V("plain", [P("airman47", 640, 700, 1.5, face="calm", look={"phones": 1}), R(MORSE, 640, 660, .9)], color="#3a4450", focus=640)),
             B("Then the plane vanishes. For half a century, nobody finds a thing.",
               v=V("andes", [I("text", text="VANISHED", fs=70, y=200, c="#fff", at=.3)], time="grey", fx=["snow"], focus=640)),
             B("In 1998, climbers on Mount Tupungato find engine parts sticking out of the ice.",
               v=V("andes", [I("raw", svg=GLACIER_PARTS), P("climber", 470, 650, .9, face="shock", pose="point")], time="day", badge=["1998", "MT. TUPUNGATO"], focus=560)),
             B("A hidden high wind had slowed the plane. The crew thought they'd cleared the mountains. They hadn't.",
               v=V("andes", [AV(500, 240, .6, liner=True, dx=200, dxDur=5, dy=60)], time="grey", fx=["snow", "wind"], focus=600)),
             B("Nobody knows what the operator meant when he sent",
               v=V("andes", [I("raw", svg=GLACIER_PARTS), I("count", to=51, at=.3, dur=1.2, fs=110, y=200, post=" YEARS")], time="day", focus=640))]},
 # 4 cut: object/number (2 compasses)
 {"label": "2 COMPASSES", "footer": FS, "rate": "+10%", "title": "2 Broken Compasses Made 5 Navy Bombers Vanish #Shorts",
  "description": "Flight 19, December 5, 1945: the leader's compasses failed and he was sure he was over the Florida Keys. Full story: {LONG_URL}" + TAIL + "\n\n#History #Flight19 #BermudaTriangle #Shorts" + SUB,
  "blocks": [B("his compasses stopped working.", v=V("plain", [I("compass", x=640, y=330, s=1.5, dead=True)], color="#2a2f3a", focus=640)),
             B("Florida, 1945. Five Navy bombers take off on a three-hour training flight over the ocean.", "Let's say you fly. At ten past two"),
             B("Halfway through, the leader radios: both my compasses are out. I'm sure I'm in the Keys.", "I'm sure I'm in the Keys"),
             B("Most historians think he was over the Bahamas, far to the east.", "But most historians think you're over the Bahamas", fx=560),
             B("He leads them back and forth until night falls and the fuel runs out. None of the fourteen men is ever found.", "Five planes, wingtip to wingtip"),
             B("That was Flight 19, the start of the Bermuda Triangle legend. It all began the moment", "Unknown is all a storyteller needs.")]},
 # 5 cut: parallel (Training 49)
 {"label": "TRAINING 49", "footer": FS, "rate": "+10%", "title": "The Rescue Plane That Vanished Looking for Flight 19 #Shorts",
  "description": "December 5, 1945: a flying boat with 13 men took off to search for the lost Flight 19. Twenty minutes later, a tanker saw flames. Full story: {LONG_URL}" + TAIL + "\n\n#History #Flight19 #Mystery #Shorts" + SUB,
  "blocks": [B("it vanished too.", v=V("sea", [MARINER(640, 300, .55, lights=True)], time="night", horizon=520, focus=640)),
             B("December 1945. Five Navy bombers called Flight 19 are lost somewhere off Florida, in the dark.", "Five planes, wingtip to wingtip"),
             B("A big flying boat takes off to find them. Thirteen men. Call sign: Training 49.", "One of them, call sign Training 49"),
             B("Crews call this plane the flying gas tank, because fuel fumes can build up inside.", "Meanwhile, the rescue is finally moving."),
             B("About twenty minutes after takeoff, a tanker sees a burst of flame in the sky. A ship's radar loses the plane.", "About twenty minutes later, sailors on the tanker"),
             B("No survivors were ever found. The plane sent to rescue Flight 19 flew for twenty minutes, and then", "A Navy ship's radar loses")]},
]

EP = {
 "slug": "flight-19-1945",
 "title": "24 Hours on Flight 19, 1945",
 "title_yt": "24 Hours on Flight 19, 1945: Would You Have Survived?",
 "description": "December 5, 1945, Fort Lauderdale. You're a 19-year-old radioman on a routine Navy training flight: five TBM Avengers, fourteen men, three hours over the sea. Then the leader's compasses fail, he's sure he's over the Florida Keys, and the sun starts to set. Hour by hour, through the real radio calls, would you have followed your leader, and would you have survived the flight that started the Bermuda Triangle legend?\n\n{CHAPTERS}\n\nSources: Naval History and Heritage Command, H-Gram 057-4 (Flight 19 and Training 49); National Archives, Prologue blog (the official record of Flight 19); Smithsonian Magazine (2025); HistoryNet; History.com; NAS Jacksonville Board of Investigation report (1946); NOAA on the Bermuda Triangle. Where accounts disagree on exact times, the narration says \"about\".\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #Flight19 #BermudaTriangle",
 "tags": ["flight 19", "bermuda triangle", "1945", "tbm avenger", "navy history", "lost squadron", "training 49", "pbm mariner", "fort lauderdale", "would you survive", "history", "pov history", "animated history", "true story", "aviation mystery"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "LOST OVER\nTHE SEA",
 "thumb_scene": find("Five planes, wingtip to wingtip"),
 "thumb_t": 2.0, "thumb_dx": 260,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON FLIGHT 19", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)

YOU = lambda x, y=640, s=1, **kw: P("you", x, y, s, **kw)                     # "you": blue jacket, red knit cap
BLIGH = lambda x, y=640, s=1, **kw: P("byron", x, y, s, look={"hair": "#3a2a1c", "coat": "#1d2f4f"}, **kw)
BLIGH_SHIRT = lambda x, y=640, s=1, **kw: P("byron", x, y, s, look={"hair": "#3a2a1c", "coat": "#f3efe6", "hat": None, "cuffs": "#f3efe6"}, **kw)
CHRIS = lambda x, y=640, s=1, **kw: P("byron", x, y, s, look={"hat": None, "hair": "#2a2018", "coat": "#2f5d6f", "cuffs": "#f3efe6"}, **kw)
TAR = lambda x, y=640, s=1, **kw: P("tar41", x, y, s, **kw)
TAR2 = lambda x, y=640, s=1, **kw: P("sailor", x, y, s, **kw)
TAR3 = lambda x, y=640, s=1, **kw: P("bulkeley", x, y, s, **kw)
NORTON = lambda x, y=640, s=1, **kw: P("cummins", x, y, s, **kw)
PURCELL = lambda x, y=640, s=1, **kw: P("mcnish", x, y, s, look={"hair": "#5a4030"}, **kw)
TAHI = lambda x, y=640, s=1, **kw: P("kaw", x, y, s, look={"fur": 0, "coat": "#d9c49a"}, **kw)
TAHI2 = lambda x, y=640, s=1, **kw: P("kaw", x, y, s, look={"fur": 0, "coat": "#c8a070", "hair": "#2a2018"}, **kw)
MAUA = lambda x, y=640, s=1, **kw: P("kawwoman", x, y, s, look={"fur": 0, "dress": "#c85a3a"}, **kw)
TWOMAN = lambda x, y=640, s=1, **kw: P("kawwoman", x, y, s, look={"fur": 0, "dress": "#d9c49a"}, **kw)
KID = lambda x, y=640, s=.62, **kw: P("child28", x, y, s, look={"dress": "#d9c49a", "bonnet": None, "hair": "#1f1a14"}, **kw)
EDWARDS = lambda x, y=640, s=1, **kw: P("officer", x, y, s, **kw)
FOLGER = lambda x, y=640, s=1, **kw: P("owner76", x, y, s, look={"coat": "#2a3440"}, **kw)
ADAMS = lambda x, y=640, s=1, **kw: P("mcnish", x, y, s, look={"hair": "#d8d0c0", "coat": "#8a6a44", "cap": None}, **kw)
MARDEN = lambda x, y=640, s=1, **kw: P("diver", x, y, s, **kw)
def BOUNTY(x=640, y=470, s=.9, **kw):
    d = {"k": "ship", "x": x, "y": y, "s": s, "waterY": y + 46 * s}; d.update(kw); return d
def LAUNCH(x=640, y=560, s=1, **kw):
    d = {"k": "longboat", "x": x, "y": y, "s": s, "n": 8, "sail": True}; d.update(kw); return d

K = "#1a1a1a"
BULLET = (f'<g stroke="{K}" stroke-width="5"><circle r="70" fill="#7d8088"/><circle cx="-22" cy="-24" r="20" fill="#b9bcc4" stroke="none"/>'
          f'<path d="M-50 30 Q0 60 50 30" stroke="#5a5d64" stroke-width="6" fill="none"/></g>')
SCALES = (f'<g stroke="{K}" stroke-width="5"><path d="M0 -230 L0 -170" /><rect x="-230" y="-176" width="460" height="14" fill="#7a4e2d"/>'
          f'<path d="M-200 -162 L-250 -40 M-200 -162 L-150 -40 M200 -162 L150 -20 M200 -162 L250 -20" stroke-width="3"/>'
          f'<path d="M-270 -40 Q-200 40 -130 -40Z" fill="#6b4226"/><path d="M130 -20 Q200 60 270 -20Z" fill="#6b4226"/>'
          f'<circle cx="-200" cy="-48" r="22" fill="#7d8088"/><circle cx="-206" cy="-54" r="6" fill="#b9bcc4" stroke="none"/>'
          f'<rect x="170" y="-52" width="60" height="30" rx="8" fill="#d9b884"/></g>')
CUP = f'<g stroke="{K}" stroke-width="5"><path d="M-50 -120 L50 -120 L36 0 L-36 0Z" fill="#c9a66b"/><path d="M-46 -90 L46 -90" stroke="#8a6a44"/></g>'
def POTS(n=7, x0=180, y=640, gap=150):
    o = ''
    for i in range(n):
        x = x0 + i * gap
        o += (f'<g transform="translate({x},{y})" stroke="{K}" stroke-width="4"><path d="M-40 -60 L40 -60 L30 0 L-30 0Z" fill="#a0583a"/>'
              f'<path d="M0 -60 L0 -150" stroke="#4a6a2a" stroke-width="8"/>'
              f'<path d="M0 -120 Q-70 -150 -60 -190 Q-10 -170 0 -120Z M0 -130 Q70 -170 60 -210 Q10 -180 0 -130Z M0 -150 Q-30 -220 10 -240 Q20 -200 0 -150Z" fill="#5f9a3a"/>'
              f'<circle cx="{18 if i % 2 else -22}" cy="-100" r="18" fill="#a8c84a"/></g>')
    return o
FRUIT = f'<g stroke="{K}" stroke-width="5"><circle r="90" fill="#a8c84a"/>' + ''.join(f'<circle cx="{a}" cy="{b}" r="6" fill="#7a9a2a" stroke="none"/>' for a, b in [(-40, -30), (0, -50), (40, -20), (-30, 20), (20, 30), (50, 40), (-60, 50), (0, 0)]) + '<path d="M0 -90 L10 -130" stroke-width="8"/></g>'
COCOS = ''.join(f'<circle cx="{x}" cy="{y}" r="34" fill="#6b4a2a" stroke="{K}" stroke-width="4"/>' for x, y in [(-80, 0), (-10, 0), (60, 0), (-45, -50), (25, -50), (-10, -98)])
PALM = (f'<g stroke="{K}" stroke-width="4"><path d="M0 0 Q20 -150 -10 -300" stroke="#7a5a3a" stroke-width="18" fill="none"/>'
        + ''.join(f'<path d="M-10 -300 q{a} {b} {a * 1.6} {b + 70}" stroke="#4e8a4a" stroke-width="14" fill="none" stroke-linecap="round"/>' for a, b in [(-90, -30), (-50, -60), (40, -60), (90, -30), (0, -80)]) + '</g>')
VOLCANO = (f'<path d="M760 405 L930 200 Q960 180 990 200 L1180 405Z" fill="#5a5048" stroke="{K}" stroke-width="5"/>'
           f'<path d="M940 200 q-20 -40 10 -70 q30 -30 0 -70" stroke="#9a9aa0" stroke-width="16" fill="none" opacity=".7"/>')
PITC = (f'<path d="M280 445 L340 260 Q420 190 520 220 Q600 160 700 200 Q820 170 900 250 L980 445Z" fill="#4e7a3e" stroke="{K}" stroke-width="5"/>'
        f'<path d="M300 445 L350 330 Q500 300 640 320 Q800 300 960 445Z" fill="#7a6a58" stroke="{K}" stroke-width="4"/>')
FORT = (f'<g stroke="{K}" stroke-width="5"><rect x="760" y="300" width="300" height="110" fill="#efe6d2"/><rect x="740" y="270" width="60" height="140" fill="#e6dcc4"/>'
        f'<rect x="1020" y="270" width="60" height="140" fill="#e6dcc4"/><path d="M900 300 L900 200" stroke-width="4"/>'
        f'<rect x="900" y="200" width="70" height="16" fill="#b8322a" stroke-width="2"/><rect x="900" y="216" width="70" height="16" fill="#f3efe6" stroke-width="2"/><rect x="900" y="232" width="70" height="16" fill="#2f5d9c" stroke-width="2"/></g>')
CHRONO = (f'<g stroke="{K}" stroke-width="5"><rect x="-120" y="-120" width="240" height="240" fill="#7a4e2d"/><circle r="90" fill="#d9b44a"/><circle r="72" fill="#f6f1e4"/>'
          + ''.join(f'<path d="M{60 * __import__("math").cos(i * 0.5236):.0f} {60 * __import__("math").sin(i * 0.5236):.0f} L{70 * __import__("math").cos(i * 0.5236):.0f} {70 * __import__("math").sin(i * 0.5236):.0f}" stroke-width="4"/>' for i in range(12))
          + '<path d="M0 0 L0 -50 M0 0 L34 14" stroke-width="7"/></g>')
COMPASS = (f'<g stroke="{K}" stroke-width="5"><circle r="100" fill="#6b4226"/><circle r="80" fill="#f6f1e4"/><path d="M0 -70 L16 0 L0 70 L-16 0Z" fill="#b8322a"/>'
           f'<path d="M0 70 L16 0 L-16 0Z" fill="#1d2f4f"/><circle r="8" fill="#d9b44a"/></g>')
CELL = (f'<g stroke="{K}" stroke-width="5"><rect x="380" y="330" width="520" height="290" fill="#7a4e2d"/>'
        f'<rect x="560" y="380" width="160" height="80" fill="#1a1a1a"/>' + ''.join(f'<path d="M{580 + i * 30} 380 L{580 + i * 30} 460" stroke="#9a9a9a" stroke-width="6"/>' for i in range(5)) +
        '<path d="M380 400 L900 400 M380 520 L900 520" stroke="#5a3418" stroke-width="4"/></g>')
RAFT = (f'<g stroke="{K}" stroke-width="4">' + ''.join(f'<rect x="{-150 + i * 60}" y="-20" width="56" height="30" fill="#a0784a"/>' for i in range(5)) +
        '<rect x="-160" y="-34" width="320" height="14" fill="#7a5a3a"/></g>')
ARMS = (f'<g stroke="{K}" stroke-width="5"><rect x="-130" y="-90" width="260" height="90" fill="#5a3418"/><path d="M-130 -60 L130 -60" stroke="#3a2210"/>'
        + ''.join(f'<path d="M{-90 + i * 45} -90 L{-70 + i * 45} -230" stroke="#3a2a1a" stroke-width="9"/><path d="M{-70 + i * 45} -230 L{-66 + i * 45} -260" stroke="#c8c8d0" stroke-width="4"/>' for i in range(5)) + '</g>')
def MAPP(route="", extra=""):
    return (f'<rect width="1280" height="720" fill="#2f6f8f"/>'
            f'<g stroke="{K}" stroke-width="5"><path d="M-20 300 Q60 240 150 270 Q260 250 300 330 Q330 420 260 470 Q160 520 60 480 L-20 470Z" fill="#c9b88a"/>'
            f'<path d="M80 120 L220 110 L260 160 L120 180Z" fill="#c9b88a"/>'
            f'<circle cx="520" cy="300" r="12" fill="#c9b88a"/><circle cx="600" cy="340" r="12" fill="#c9b88a"/><circle cx="1060" cy="360" r="14" fill="#c9b88a"/><circle cx="1200" cy="460" r="8" fill="#c9b88a"/></g>'
            f'<text x="60" y="400" font-size="34" font-weight="bold" fill="#2a2018">AUSTRALIA</text>'
            f'<text x="90" y="100" font-size="28" font-weight="bold" fill="#f3efe6">TIMOR</text>'
            f'<text x="470" y="270" font-size="28" font-weight="bold" fill="#f3efe6">FIJI</text>'
            f'<text x="560" y="390" font-size="28" font-weight="bold" fill="#f3efe6">TOFUA</text>'
            f'<text x="980" y="330" font-size="28" font-weight="bold" fill="#f3efe6">TAHITI</text>'
            f'<text x="1080" y="510" font-size="26" font-weight="bold" fill="#f3efe6">PITCAIRN</text>'
            f'<text x="700" y="620" font-size="44" font-weight="bold" fill="#9cc0d8">PACIFIC OCEAN</text>' + route + extra)
LAUNCH_ROUTE = f'<path d="M600 350 Q480 260 380 300 Q300 330 270 280 Q240 170 170 150" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
CHRIS_ROUTE = f'<path d="M1060 360 Q900 420 860 480 Q1000 540 1200 460" stroke="#b8322a" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
WORLD = (f'<rect width="1280" height="720" fill="#2f6f8f"/><g stroke="{K}" stroke-width="5" fill="#c9b88a">'
         f'<path d="M560 80 L700 90 L720 200 L640 260 L700 420 L640 520 L590 400 L540 260Z"/>'
         f'<path d="M180 140 L360 150 L380 280 L320 360 L330 520 L280 640 L240 520 L210 380 L160 260Z"/>'
         f'<path d="M980 470 Q1060 430 1140 470 Q1160 540 1060 560 Q990 540 980 470Z"/></g>'
         f'<text x="560" y="60" font-size="30" font-weight="bold" fill="#f3efe6">ENGLAND</text>'
         f'<text x="210" y="690" font-size="30" font-weight="bold" fill="#f3efe6">CAPE HORN</text>'
         f'<text x="1110" y="400" font-size="30" font-weight="bold" fill="#f3efe6">TAHITI</text>')
HORN_TRY = f'<path d="M600 110 Q420 300 290 620" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="18 12"/><path d="M270 650 l40 -30 M270 650 l-10 -40" stroke="#b8322a" stroke-width="12"/>'
EAST = f'<path d="M600 110 Q700 450 680 560 Q900 640 1060 500 Q1100 450 1140 430" stroke="#b8322a" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
NIGHTSEA = '<rect y="615" width="1280" height="110" fill="#1f3e5a" opacity=".96"/>'
SWATER = I("raw", svg='<rect y="600" width="1280" height="130" fill="#2f6f8f" opacity=".95"/><path d="M0 604 Q160 594 320 604 T640 604 T960 604 T1280 604" stroke="#d6eef8" stroke-width="5" fill="none"/>')
BAY_FIRE = lambda x: [I("campfire", x=x - 90, y=440, s=1.3), I("campfire", x=x + 40, y=430, s=1.6), I("campfire", x=x + 150, y=445, s=1.2)]
# scroll Short pieces
CLIFF = (f'<rect width="1280" height="720" fill="#e7c990"/><path d="M-20 720 L-20 120 Q200 60 420 140 Q640 90 860 150 Q1080 100 1300 160 L1300 720Z" fill="#c99a62" stroke="{K}" stroke-width="5"/>'
         f'<path d="M-20 420 Q300 380 640 420 Q960 460 1300 420" stroke="#a87a4a" stroke-width="6" fill="none"/>'
         f'<ellipse cx="760" cy="300" rx="54" ry="36" fill="#2a1a10" stroke="{K}" stroke-width="5"/>'
         f'<path d="M-20 600 L1300 600 L1300 720 L-20 720Z" fill="#d9b884" stroke="{K}" stroke-width="5"/>')
DESERT = (f'<rect width="1280" height="720" fill="#f0d9a8"/><path d="M-20 430 L1300 430 L1300 720 L-20 720Z" fill="#d9b884" stroke="{K}" stroke-width="5"/>'
          f'<path d="M-20 430 Q300 330 600 400 Q900 300 1300 380 L1300 440 L-20 440Z" fill="#c99a62" stroke="{K}" stroke-width="5"/>'
          f'<path d="M900 440 L1300 440 L1300 480 L860 480Z" fill="#6aa0b8" stroke="{K}" stroke-width="4"/><text x="1040" y="472" font-size="22" font-weight="bold" fill="#f3efe6">DEAD SEA</text>')
GOAT = (f'<g stroke="{K}" stroke-width="4"><path d="M-40 -50 L-40 0 M-20 -50 L-20 0 M30 -50 L30 0 M45 -50 L45 0" stroke-width="7"/>'
        f'<ellipse cx="0" cy="-64" rx="58" ry="26" fill="#3a2a22"/><circle cx="62" cy="-96" r="22" fill="#3a2a22"/>'
        f'<path d="M56 -116 q-10 -26 -30 -26 M70 -116 q0 -26 -14 -34" stroke-width="5" fill="none"/><path d="M76 -80 L80 -64" stroke-width="5"/><path d="M-58 -70 q-14 -10 -8 -22" fill="none"/></g>')
STONE = f'<circle r="18" fill="#9a8a74" stroke="{K}" stroke-width="4"/>'
JAR = (f'<g stroke="{K}" stroke-width="5"><path d="M-50 -10 Q-70 -120 -40 -200 L40 -200 Q70 -120 50 -10Z" fill="#c88a5a"/>'
       f'<rect x="-46" y="-226" width="92" height="28" rx="10" fill="#a86a3a"/></g>')
CAVE_IN = f'<rect width="1280" height="720" fill="#3a2a20"/><path d="M-20 720 L-20 0 L1300 0 L1300 720Z" fill="#4a3628"/><path d="M-20 640 Q640 600 1300 640 L1300 720 L-20 720Z" fill="#6a5038" stroke="{K}" stroke-width="5"/><circle cx="640" cy="60" r="260" fill="#f0d9a8" opacity=".12"/>'
SCROLL = (f'<g stroke="{K}" stroke-width="5"><rect x="-300" y="-120" width="600" height="240" fill="#e8d5a8"/>'
          f'<rect x="-340" y="-140" width="50" height="280" rx="20" fill="#b08a5a"/><rect x="290" y="-140" width="50" height="280" rx="20" fill="#b08a5a"/>'
          + ''.join(f'<path d="M{-260 + c * 180} {-90 + r * 26} L{-110 + c * 180} {-90 + r * 26}" stroke="#5a4030" stroke-width="5" stroke-dasharray="14 8"/>' for c in range(3) for r in range(7)) + '</g>')
SHEP = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, look={"coat": "#7a5a3a", "hatc": "#f3efe6"}, **kw)
SHEP2 = lambda x, y=640, s=1, **kw: P("inuk", x, y, s, look={"coat": "#5a6a4a", "hatc": "#e8d8b8"}, **kw)

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Twenty-four hours from now, you'll be woken up by shouting, and by the sound of muskets on the deck above your head.",
   V("below", [YOU(640, 640, 1.15, face="shock")], time="night", fx=["dark"], badge=["APR 28, 1789", "SOUTH PACIFIC"], bubble={"text": "WHAT'S THAT?", "x": 640, "y": 170, "at": 2.0}, focus=640))
sc("By sunrise, you'll have to choose a side in the most famous mutiny in history. And you'll have about one minute to decide.",
   V("deck", [BLIGH_SHIRT(380, 640, 1, face="shock"), CHRIS(860, 640, 1, face="stern", pose="point", flip=True), I("text", text="1 MINUTE", fs=96, y=180, c="#e8c14a", at="@minute")], time="dawn", focus=640))
sc("Remember one small thing: a lead pistol bullet. One day, it will decide how much you're allowed to eat.",
   V("plain", [R(BULLET, 640, 360, 1.6), I("text", text="REMEMBER THE BULLET", fs=50, y=600, c="#fff", at="@Remember")], color="#2a2f3a", focus=640))
sc("Hour by hour, you'll face the choices the men of the Bounty faced. And by the end, you'll know whether you would have survived.",
   V("sea", [BOUNTY(640, 470, .95, sails="set")], time="dusk", focus=640))

# ---------------- 1787 ----------------
ch("DEC 1787  ·  ENGLAND", "Dec 1787: England")
sc("December 1787. You're an ordinary sailor on His Majesty's Armed Vessel Bounty, about to leave England for the far side of the world.",
   V("harbor", [BOUNTY(640, 500, .8, sails="set", name="BOUNTY")], castle=False, time="grey", badge=["DEC 23, 1787", "ENGLAND"], focus=640))
sc("She's a small ship, only about ninety feet long. Forty-six men will live and work on her for well over a year.",
   V("below", [TAR(330, 640, .9, face="calm"), YOU(640, 640, .9, face="calm"), TAR2(940, 640, .9, face="calm"), I("count", to=46, at=.3, dur=1.6, fs=130, y=230, post=" MEN")], focus=640))
sc("Her mission is strange. Sail to Tahiti, dig up hundreds of breadfruit plants, and carry them alive to the Caribbean.",
   V("plain", [R(FRUIT, 640, 330, 1.5), I("text", text="BREADFRUIT", fs=72, y=590, c="#fff", at="@breadfruit")], color="#3d6a4a", focus=640))
sc("The British plan to grow them on plantations there, as cheap food for enslaved workers.",
   V("plain", [I("raw", svg=POTS(6, 240, 600, 160))], color="#6a8a5a", time="day", focus=640))
sc("Your commander is Lieutenant William Bligh, thirty-three years old. As a young man, he sailed with Captain James Cook.",
   V("deck", [BLIGH(640, 640, 1.15, face="stern")], time="day", bubble={"text": "LT. BLIGH", "x": 640, "y": 180}, focus=640))
sc("He's a brilliant navigator. But he has a sharp tongue, he's the only commissioned officer on board, and there are no marines to protect him.",
   V("deck", [BLIGH(420, 640, 1.05, face="stern", pose="point"), YOU(860, 640, 1, face="worry", flip=True)], time="day", focus=640))
sc("His friend Fletcher Christian, twenty-three, is the master's mate. The men like him. During the voyage, Bligh promotes him.",
   V("deck", [CHRIS(640, 640, 1.15, face="happy")], time="day", bubble={"text": "FLETCHER CHRISTIAN", "x": 640, "y": 180}, focus=640))

# ---------------- CAPE HORN ----------------
ch("MARCH 1788  ·  CAPE HORN", "Mar 1788: Cape Horn")
sc("First, Bligh tries to sail around Cape Horn, at the bottom of South America.",
   V("plain", [I("raw", svg=WORLD + HORN_TRY)], badge=["MARCH 1788", "CAPE HORN"], focus=380))
sc("For about a month, the wind and the waves throw you back. There's ice on the ropes, and water pours in below.",
   V("sea", [BOUNTY(640, 470, .9, sails="furled", tilt=-6)], time="grey", storm=3, fx=["snow", "spray"], focus=640))
sc("Finally, Bligh gives up and turns the ship around. You'll go the long way, east, across half the world.",
   V("plain", [I("raw", svg=WORLD + EAST)], focus=820))
sc("When you finally reach Tahiti, it's late October 1788, ten months after leaving home.",
   V("sea", [I("raw", svg='<path d="M700 432 Q860 300 1000 330 Q1120 290 1300 380 L1300 432Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="5"/>'), BOUNTY(420, 480, .75, sails="set", dx=120, dxDur=8)], time="day", badge=["OCT 26, 1788", "TAHITI"], focus=560))

# ---------------- TAHITI ----------------
ch("OCT 1788  ·  TAHITI", "Oct 1788: Tahiti")
sc("After ten months at sea, Tahiti feels like paradise. Warm water, fresh fruit, and people who welcome you.",
   V("sands", [R(PALM, 160, 640), R(PALM, 1120, 650, .9), YOU(520, 640, 1, face="happy"), TAHI(760, 640, 1, face="happy", flip=True, pose="wave")], time="day", focus=640))
sc("The breadfruit plants aren't ready to travel yet. So you'll stay here for five months.",
   V("sands", [R(PALM, 160, 640), I("raw", svg=POTS(4, 470, 640, 150)), I("text", text="5 MONTHS", fs=96, y=200, c="#fff", at="@five")], time="day", focus=640))
sc("Many sailors get tattoos. Many fall in love. Fletcher Christian is often seen with a young Tahitian woman, Mauatua.",
   V("sands", [R(PALM, 1100, 650), CHRIS(520, 640, 1.05, face="happy"), MAUA(740, 640, 1, face="happy", flip=True)], time="dusk", focus=640))
sc("The crew pots one thousand and fifteen breadfruit plants. Bligh's own great cabin becomes a greenhouse.",
   V("room", [I("raw", svg=POTS(7, 170, 640, 157)), I("count", to=1015, at=.3, dur=2, fs=120, y=170)], wall="#8a6a4a", time="day", focus=640))
sc("But Bligh's temper is getting worse. He shouts at his officers and insults them in front of the men.",
   V("deck", [BLIGH(420, 640, 1.05, face="shock", pose="point"), CHRIS(800, 640, 1, face="sad", flip=True)], time="day", bubble={"text": "YOU SCOUNDREL!", "x": 360, "y": 170, "at": .8}, focus=600))
sc("Three men try to desert. They're caught, brought back, and flogged.",
   V("deck", [TAR(400, 640, 1, face="sad"), TAR3(640, 640, 1, face="sad"), TAR2(880, 640, 1, face="sad")], time="grey", focus=640))
sc("On April fourth, 1789, the Bounty finally sails. Some of the men watch the island disappear and don't say a word.",
   V("deck", [YOU(640, 640, 1.1, face="sad"), I("raw", svg='<path d="M900 440 Q1000 380 1100 400 Q1200 380 1300 440Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="4"/>')], time="dusk", badge=["APR 4, 1789", "LEAVING TAHITI"], focus=700))

# ---------------- COCONUTS ----------------
ch("APRIL 27  ·  THE COCONUTS", "Apr 27: The coconuts")
sc("Three weeks later, near the island of Tofua, Bligh walks past his pile of coconuts on deck and decides some are missing.",
   V("deck", [R(COCOS, 360, 630, 1.1), BLIGH(760, 640, 1.05, face="stern", flip=True)], time="day", badge=["APR 27, 1789", "NEAR TOFUA"], bubble={"text": "WHERE ARE THEY?", "x": 760, "y": 170, "at": "@missing"}, focus=560))
sc("He calls his officers thieves. And he accuses Fletcher Christian directly, in front of everyone.",
   V("deck", [BLIGH(420, 640, 1.1, face="shock", pose="point"), CHRIS(820, 640, 1.05, face="shock", flip=True)], time="day", bubble={"text": "THIEF!", "x": 400, "y": 170, "at": "@thieves"}, focus=620))
sc("Then he cuts everyone's ration of yams until the coconuts are found.",
   V("below", [TAR(420, 640, 1, face="sad"), YOU(700, 640, 1, face="worry"), I("text", text="RATIONS CUT", fs=72, y=200, c="#e8c14a", at="@cuts")], focus=560))
sc("Christian is humiliated. That night, people see him crying. He starts building a small raft from planks, to escape on his own.",
   V("deck", [CHRIS(520, 640, 1.05, face="sad"), R(RAFT, 860, 620, 1)], time="night", fx=["dark"], focus=640))
sc("Here's your first choice. You've heard the whispers below deck. Do you warn the captain? Or do you keep your head down?",
   V("below", [YOU(640, 640, 1.1, face="look")], time="night", bubble={"text": "WARN HIM?", "x": 340, "y": 220}, bubble2={"text": "STAY QUIET?", "x": 940, "y": 220, "at": 2.2, "tail": "right"}, focus=640))
sc("Christian never uses his raft. Some say a friend tells him that night that the men are ready for anything.",
   V("deck", [CHRIS(540, 640, 1.05, face="look"), TAR3(780, 640, 1, face="stern", flip=True)], time="night", fx=["dark"], bubble={"text": "THE MEN ARE READY", "x": 780, "y": 170, "at": "@ready", "tail": "right"}, focus=640))

# ---------------- MUTINY ----------------
ch("APRIL 28  ·  DAWN  ·  MUTINY", "Apr 28, dawn: Mutiny")
sc("April twenty-eighth, 1789, just before sunrise. You wake up to boots on the ladder and men shouting.",
   V("below", [YOU(640, 640, 1.1, face="shock")], time="dawn", badge=["APR 28, 1789", "DAWN"], fx=["shake"], shakeAt=1.0, focus=640))
sc("Christian and a group of sailors have taken muskets from the arms chest. They burst into Bligh's cabin.",
   V("below", [R(ARMS, 330, 640, 1.1), CHRIS(640, 640, 1.05, face="stern", pose="point"), TAR(900, 640, 1, face="stern")], time="dawn", focus=640))
sc("They drag him up on deck in his nightshirt, with his hands tied behind his back.",
   V("deck", [BLIGH_SHIRT(520, 640, 1.1, face="shock", lean=-6), TAR(800, 640, 1, face="stern", flip=True)], time="dawn", focus=640))
sc("Bligh shouts for help. Christian, a cutlass in his hand, tells him to be quiet.",
   V("deck", [BLIGH_SHIRT(420, 640, 1.05, face="shock"), CHRIS(800, 640, 1.05, face="stern", pose="point", flip=True)], time="dawn", bubble={"text": "HELP!", "x": 420, "y": 170, "at": .3}, bubble2={"text": "QUIET!", "x": 800, "y": 170, "at": "@Christian", "tail": "right"}, focus=600))
sc("Bligh asks him why. And Christian answers: I am in hell. I am in hell.",
   V("deck", [CHRIS(640, 640, 1.2, face="sad")], time="dawn", bubble={"text": "I AM IN HELL", "x": 640, "y": 160, "at": "@hell"}, focus=640))
sc("All around you, men are cheering. Huzzah for Otaheite! That's what they called Tahiti.",
   V("deck", [TAR(360, 640, 1, face="happy", pose="cheer"), TAR2(640, 640, 1, face="happy", pose="cheer"), TAR3(920, 640, 1, face="happy", pose="cheer")], time="dawn", bubble={"text": "HUZZAH!", "x": 640, "y": 170, "at": .4}, focus=640))
sc("Here's your choice, and you have about a minute. Join the mutineers and sail back to paradise? Or go with Bligh?",
   V("deck", [YOU(640, 640, 1.15, face="look")], time="dawn", bubble={"text": "PARADISE?", "x": 330, "y": 220}, bubble2={"text": "BLIGH?", "x": 960, "y": 220, "at": "@Bligh", "tail": "right"}, focus=640))
sc("Because the mutineers are lowering the ship's launch, a boat about seven meters long. That's where Bligh is going.",
   V("sea", [BOUNTY(380, 470, .8), LAUNCH(860, 590, .9, sail=False, n=3), I("text", text="7 METERS", fs=80, y=170, c="#fff", at="@seven")], time="dawn", focus=760))
sc("Eighteen men climb in with him. The boat sits so low that the sea is just a hand's width below the edge.",
   V("sea", [LAUNCH(640, 590, 1.25, sail=False, n=8), I("count", to=19, at=.3, dur=1.2, fs=86, y=180, post=" MEN")], time="dawn", storm=1, focus=640))
sc("More men want to go, but there's no room. Bligh calls up to them: Never fear, lads. I'll do you justice if I reach England.",
   V("deck", [TAR3(460, 640, 1, face="sad"), TAR2(760, 640, 1, face="sad")], time="dawn", bubble={"text": "NEVER FEAR, LADS", "x": 640, "y": 170, "at": "@Never"}, focus=620))
sc("They're given some bread, a little water, rum and wine, a compass, and a quadrant. No charts. And no muskets.",
   V("plain", [I("barrel", x=330, y=600, s=1.6), R(COMPASS, 640, 420, 1.4), R(CUP, 960, 600, 1.7), I("text", text="NO CHARTS", fs=80, y=170, c="#e8c14a", at="@charts")], color="#3a4a5a", focus=640))
sc("Then they cut the rope. The Bounty sails away, and from her deck you hear it again: Huzzah for Otaheite!",
   V("sea", [BOUNTY(380, 470, .8, sails="set", dx=-260, dxDur=6), LAUNCH(880, 590, 1, sail=False, n=8)], time="day", bubble={"text": "HUZZAH!", "x": 330, "y": 150, "at": "@Huzzah"}, focus=800))

# ---------------- TOFUA ----------------
ch("MAY 2  ·  TOFUA", "May 2: Tofua")
sc("Let's say you chose the boat. Nineteen men, in the middle of the Pacific Ocean, with food for about five days.",
   V("sea", [LAUNCH(640, 580, 1.2, n=8)], time="day", badge=["APR 28, 1789", "THE LAUNCH"], focus=640))
sc("Bligh steers for Tofua, a volcanic island about thirty miles away, to look for water and fruit.",
   V("sea", [I("raw", svg=VOLCANO), LAUNCH(480, 590, .9, n=8, dx=120, dxDur=8)], time="day", badge=["MAY 1789", "TOFUA"], focus=640))
sc("On the beach, islanders come to trade. At first it's friendly. Then the crowd grows, and the mood changes.",
   V("sands", [I("raw", svg=VOLCANO), BLIGH(420, 640, 1, face="worry"), TAHI(720, 640, 1, face="stern", flip=True), TAHI2(900, 640, 1, face="stern", flip=True)], time="dusk", focus=640))
sc("On May second, as you push off, stones start flying. Quartermaster John Norton runs back to free the boat's rope.",
   V("sands", [I("raw", svg=VOLCANO), NORTON(640, 640, 1.05, face="shock", pose="run", dx=-200, dxDur=3)], time="dusk", badge=["MAY 2, 1789", "TOFUA"], focus=560))
sc("He doesn't make it back. The rest of you row for your lives.",
   V("sea", [I("raw", svg=VOLCANO), LAUNCH(640, 590, 1.1, sail=False, n=8, dx=-200, dxDur=5)], time="dusk", fx=["dark"], focus=560))
sc("Now Bligh makes a frightening decision. No more islands. You'll sail all the way to Timor, a Dutch port more than three thousand miles away.",
   V("plain", [I("raw", svg=MAPP(LAUNCH_ROUTE))], focus=420))
sc("Here's your choice. Do you trust him? He's the man who called everyone thieves. He's also the only one who can get you there.",
   V("sea", [YOU(640, 640, 1.15, face="worry"), LAUNCH(640, 580, 2.4, sail=False, n=0)], time="day", storm=1, bubble={"text": "TRUST HIM?", "x": 640, "y": 170}, focus=640))

# ---------------- THE BULLET ----------------
ch("MAY 1789  ·  THE BULLET", "May: The bullet")
sc("So Bligh makes a scale out of two coconut shells. And for a weight, he uses a single lead pistol bullet.",
   V("plain", [R(SCALES, 640, 520, 1.2)], color="#3a4a5a", badge=["MAY 1789", "AT SEA"], focus=640))
sc("Your bread ration is exactly what that bullet weighs. One twenty-fifth of a pound. A few mouthfuls.",
   V("plain", [R(BULLET, 640, 330, 1.2), I("text", text="1/25 POUND", fs=90, y=590, c="#e8c14a", at="@twenty")], color="#2a2f3a", focus=640))
sc("With it, a small cup of water. A few times a day. That's all.",
   V("plain", [R(CUP, 640, 520, 1.6)], color="#3a4a5a", focus=640))
sc("When someone catches a seabird, one man turns his back. Another points at a piece and asks: who shall have this?",
   V("sea", [LAUNCH(640, 600, 1.2, sail=True, n=8), I("pigeon", x=900, y=200, c="#f3efe6", hc="#f3efe6", wc="#d8d8d8"), I("text", text="WHO SHALL HAVE THIS?", fs=52, y=140, c="#fff", at="@who")], time="day", focus=640))
sc("It rains for days. You're soaked and freezing, even in the tropics, bailing water out of the boat day and night.",
   V("sea", [YOU(520, 640, 1.05, face="worry", pose="bucket", shiver=True), TAR(800, 640, 1, face="sad", pose="bucket", flip=True), LAUNCH(660, 580, 2.4, sail=False, n=0)], time="grey", storm=2, fx=["rain"], focus=640))
sc("Near Fiji, two big canoes come after you. You row as hard as you can, and finally, they turn back.",
   V("sea", [LAUNCH(860, 590, 1, sail=False, n=8, dx=160, dxDur=6), I("canoe", x=280, y=600, s=.9, fire=False, dx=60, dxDur=6)], time="day", badge=["MAY 1789", "FIJI"], focus=640))
sc("Bligh writes in his notebook every day. He's charting islands no European has ever mapped.",
   V("plain", [I("paper", title="BLIGH'S LOG", sub="MAY 1789", rot=-3)], color="#3a4a5a", focus=640))
sc("After four weeks, you reach the Great Barrier Reef, off Australia. Inside the reef, the water is calm at last.",
   V("sea", [I("rocks", x=640, y=520, n=6), LAUNCH(640, 610, 1, n=8)], time="day", badge=["MAY 28, 1789", "GREAT BARRIER REEF"], focus=640))
sc("You land on a small island and eat oysters off the rocks. Bligh names it Restoration Island.",
   V("sands", [YOU(520, 640, 1.05, face="happy", pose="kneel"), I("shells", x=760, y=640, n=6)], time="day", bubble={"text": "OYSTERS!", "x": 520, "y": 200, "at": "@oysters"}, focus=640))
sc("But tempers snap. The carpenter argues with Bligh, and Bligh grabs a cutlass and dares him to fight.",
   V("sands", [BLIGH(420, 640, 1.05, face="shock", pose="point"), PURCELL(800, 640, 1, face="stern", flip=True)], time="day", bubble={"text": "DEFEND YOURSELF!", "x": 400, "y": 170, "at": "@cutlass"}, focus=600))
sc("And there's still more than a thousand miles of open sea to go.",
   V("sea", [LAUNCH(640, 590, .9, n=8)], time="dusk", storm=1, focus=640))
sc("June fourteenth, 1789. You see a fort, and a town. It's Coupang, on the island of Timor.",
   V("sea", [I("raw", svg='<path d="M640 432 Q800 300 1000 300 Q1160 290 1300 380 L1300 432Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="5"/>' + FORT), LAUNCH(420, 590, .9, n=8, dx=100, dxDur=8)], time="day", badge=["JUN 14, 1789", "TIMOR"], focus=640))
sc("Forty-seven days after the mutiny, and about three thousand six hundred nautical miles. Every man who left Tofua is still alive.",
   V("plain", [I("count", to=3618, at=.3, dur=2.2, fs=140, y=320), I("text", text="NAUTICAL MILES", fs=56, y=460, c="#fff", at=1.2)], color="#2f6f8f", focus=640))
sc("Some of you can barely stand. The people in the town stare at you as if you were ghosts.",
   V("sands", [YOU(520, 640, 1.05, face="sad", lean=8), BLIGH(780, 640, 1, face="sad", lean=-6), I("raw", svg=FORT)], time="day", focus=640))

# ---------------- CHRISTIAN ----------------
ch("MEANWHILE  ·  FLETCHER CHRISTIAN", "Meanwhile: Fletcher Christian")
sc("Meanwhile, Fletcher Christian has a ship, twenty-four other men, and a problem. The Royal Navy will come looking.",
   V("deck", [CHRIS(640, 640, 1.15, face="worry")], time="day", badge=["1789", "THE BOUNTY"], focus=640))
sc("He tries to settle on another island, Tubuai. It goes badly, and after a few months he gives up.",
   V("sea", [I("raw", svg='<path d="M500 432 Q640 360 780 432Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="5"/>'), BOUNTY(900, 480, .7, sails="set")], time="grey", badge=["1789", "TUBUAI"], focus=760))
sc("Back on Tahiti, sixteen men decide to stay. Christian knows Tahiti is the first place the navy will look.",
   V("sands", [R(PALM, 160, 640), TAR(420, 640, 1, face="happy"), TAR2(640, 640, 1, face="happy"), CHRIS(920, 640, 1.05, face="worry", flip=True)], time="day", badge=["SEP 1789", "TAHITI"], focus=640))
sc("So he sails off with eight other mutineers, six Tahitian men, and about a dozen women, Mauatua among them.",
   V("deck", [CHRIS(380, 640, 1, face="stern"), MAUA(600, 640, .95, face="worry"), TAHI(820, 640, 1, face="worry"), TWOMAN(1020, 640, .95, face="sad")], time="dusk", focus=640))
sc("Historians think some of the Tahitians were taken against their will.",
   V("deck", [TWOMAN(560, 640, 1.05, face="sad"), TAHI2(780, 640, 1, face="sad")], time="dusk", fx=["dark"], focus=640))
sc("For months they search the ocean. Then Christian finds a tiny island that's marked in the wrong place on the charts: Pitcairn.",
   V("plain", [I("raw", svg=MAPP(CHRIS_ROUTE))], badge=["JAN 15, 1790", "PITCAIRN"], focus=1000))
sc("Steep cliffs, no harbor, and nobody living there. A perfect place to hide.",
   V("sea", [I("raw", svg=PITC), BOUNTY(1080, 490, .5, sails="set")], time="day", storm=1, focus=640))
sc("They unload everything they can. And on January twenty-third, 1790, the Bounty is set on fire in the bay.",
   V("sea", [I("raw", svg=PITC), BOUNTY(760, 480, .8)] + BAY_FIRE(760), time="dusk", fx=["embers", "glow"], badge=["JAN 23, 1790", "PITCAIRN"], focus=760))
sc("Now there's no way to leave. And no ship's masts for anyone to spot from the sea.",
   V("sea", [I("raw", svg=PITC), BOUNTY(760, 480, .8, sink=1, sinkAt=.5, sinkDur=4), I("text", text="NO WAY BACK", fs=80, y=170, c="#fff", at=1.5)], time="night", fx=["embers"], focus=760))

# ---------------- PANDORA ----------------
ch("1791  ·  PANDORA", "1791: Pandora")
sc("Back on Tahiti, the men who stayed are living with Tahitian families. Some of them have children.",
   V("sands", [R(PALM, 1120, 650), TAR(420, 640, 1, face="happy"), TWOMAN(640, 640, .95, face="happy"), KID(820, 640)], time="day", badge=["1790", "TAHITI"], focus=640))
sc("But Bligh made it home to England. And in March 1791, a warship sails into the bay: HMS Pandora.",
   V("sea", [I("raw", svg='<path d="M-20 432 Q200 300 420 360 L520 432Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="5"/>'), BOUNTY(760, 470, .9, sails="set", name="PANDORA")], time="day", badge=["MAR 1791", "TAHITI"], focus=760))
sc("The fourteen men still alive on Tahiti are caught and locked in a small cell built on deck. The crew calls it Pandora's Box.",
   V("deck", [I("raw", svg=CELL), EDWARDS(1060, 640, 1, face="stern", flip=True), I("text", text="PANDORA'S BOX", fs=60, y=200, c="#fff", at="@Box")], time="day", focus=760))
sc("In August, Pandora hits the Great Barrier Reef and sinks. Four of the prisoners, still in chains, don't get out.",
   V("sea", [I("rocks", x=300, y=640, n=3), BOUNTY(700, 470, .85, tilt=14, tiltAt=.5, tiltDur=2, sink=1, sinkAt=2, sinkDur=4, name="PANDORA")], time="night", storm=2, badge=["AUG 1791", "GREAT BARRIER REEF"], focus=640))
sc("Back in England, ten of them face a court-martial. Three are hanged. The others go free.",
   V("room", [EDWARDS(400, 640, 1, face="stern"), P("admiral", 640, 640, 1.05, face="stern"), P("baynes", 880, 640, 1, face="stern")], wall="#6a5a4a", time="day", badge=["1792", "PORTSMOUTH"], focus=640))

# ---------------- 1808 ----------------
ch("1808  ·  THE ISLAND", "1808: The island")
sc("And then, for eighteen years, nobody knows what happened to Fletcher Christian.",
   V("plain", [I("count", to=18, at=.3, dur=1.4, fs=150, y=330, post=" YEARS")], color="#2a2f3a", badge=["1790 – 1808", "PITCAIRN"], focus=640))
sc("February 1808. An American seal-hunting ship, the Topaz, stops at Pitcairn. Her crew think the island is empty.",
   V("sea", [I("raw", svg=PITC), BOUNTY(1060, 490, .55, sails="set", flip=True)], time="day", badge=["FEB 1808", "PITCAIRN"], focus=760))
sc("Then a canoe paddles out to meet them. And the young men in it speak English.",
   V("sea", [I("raw", svg=PITC), I("canoe", x=560, y=600, s=.9, fire=False, dx=120, dxDur=6), TAHI(520, 600, .55, face="happy"), TAHI2(620, 600, .55, face="happy")], time="day", bubble={"text": "HELLO!", "x": 580, "y": 300, "at": "@English"}, focus=640))
sc("Captain Mayhew Folger goes ashore. He finds women, children, and only one man from the Bounty: John Adams.",
   V("island", [FOLGER(420, 640, 1.05, face="shock"), ADAMS(760, 640, 1.05, face="calm", flip=True), KID(960, 640)], time="day", bubble={"text": "JOHN ADAMS", "x": 760, "y": 170, "at": "@Adams"}, focus=640))
sc("All the others are dead. Within a few years of landing, most of them died violently, Fletcher Christian among them.",
   V("island", [ADAMS(640, 640, 1.15, face="sad")], time="dusk", fx=["dark"], focus=640))
sc("Adams gives Folger two things from the Bounty: her compass, and her ship's clock, a marine chronometer.",
   V("plain", [R(COMPASS, 400, 380, 1.1), R(CHRONO, 860, 380, 1.1)], color="#3a4a5a", focus=640))
sc("Adams became the leader of the little community and lived until 1829. His descendants, and Christian's, still live on Pitcairn today.",
   V("island", [ADAMS(400, 640, 1, face="happy"), TWOMAN(620, 640, .95, face="happy"), KID(800, 640), KID(920, 640, .55)], time="day", focus=640))

# ---------------- HOW WE KNOW ----------------
ch("1957  ·  HOW WE KNOW", "1957: How we know")
sc("In 1957, a National Geographic diver, Luis Marden, searched Bounty Bay and found what was left of the ship.",
   V("underwater", [MARDEN(640, 640, 1.05)], badge=["1957", "BOUNTY BAY"], focus=640))
sc("Nails, fittings, and an anchor. The Bounty's rudder had already been pulled up in 1933. Today it's in the Fiji Museum.",
   V("underwater", [MARDEN(420, 640, .95), I("raw", svg=f'<g stroke="{K}" stroke-width="6"><path d="M820 300 L820 620 M720 400 L920 400" stroke-width="18"/><path d="M700 560 Q820 660 940 560" stroke-width="18" fill="none"/></g>')], focus=640))
sc("And in a museum in Greenwich, London, there's a small lead bullet, with words engraved on it.",
   V("museum", [R(BULLET, 640, 380, 1.1)], badge=["TODAY", "GREENWICH"], focus=640))
sc("This bullet, one twenty-fifth of a pound, was the allowance of bread which supported eighteen men for forty-eight days.",
   V("plain", [I("paper", title="1/25 OF A POUND", sub="18 MEN · 48 DAYS", rot=2)], color="#2a2f3a", focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "Would you have survived?")
sc("So, would you have survived? Of the nineteen men in the boat, twelve made it back to England. Others died of fever on the way home.",
   V("plain", [I("count", to=12, at=.3, dur=1.2, fs=150, y=320, post=" / 19"), I("text", text="THE BOAT", fs=60, y=470, c="#fff", at=.6)], color="#2f6f8f", badge=["1789 – 1808", "WHO SURVIVED"], focus=640))
sc("Of the sixteen who stayed on Tahiti, only seven walked free. Two died on the island, four drowned, and three were hanged.",
   V("plain", [I("count", to=7, at=.3, dur=1.2, fs=150, y=320, post=" / 16"), I("text", text="TAHITI", fs=60, y=470, c="#fff", at=.6)], color="#3d6a4a", focus=640))
sc("And of the nine who went to Pitcairn, only one was still alive eighteen years later.",
   V("plain", [I("count", to=1, at=.3, dur=.8, fs=150, y=320, post=" / 9"), I("text", text="PITCAIRN", fs=60, y=470, c="#fff", at=.6)], color="#6a3a3a", focus=640))
sc("The boat that looked like a death sentence was your best chance. The man you didn't trust got you home.",
   V("sea", [LAUNCH(640, 590, 1.2, n=8)], time="dawn", focus=640))
sc("Historians still argue about Bligh. Many point out he flogged fewer men than most captains of his time. But his words cut deep.",
   V("deck", [BLIGH(640, 640, 1.15, face="stern")], time="day", focus=640))
sc("He went back for the breadfruit, and this time he delivered it to the Caribbean. He ended his career as a vice admiral.",
   V("sands", [R(PALM, 160, 640), BLIGH(640, 640, 1.05, face="happy"), I("raw", svg=POTS(2, 860, 640, 150))], time="day", badge=["1793", "THE CARIBBEAN"], focus=640))
sc("Which choice would you have made? Paradise with Christian, or the boat with Bligh? Tell me in the comments. And subscribe, for a new true story every day.",
   V("deck", [YOU(640, 640, 1.1, face="look")], time="dusk", badge=["APR 28, 1789", "YOUR CHOICE"], bubble={"text": "PARADISE?", "x": 330, "y": 220}, bubble2={"text": "THE BOAT?", "x": 960, "y": 220, "at": 2.0, "tail": "right"}, focus=640))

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
 # 0 cut: POV choice (mutiny morning)
 {"label": "1 MINUTE", "footer": FS, "rate": "+10%", "title": "You Have 1 Minute to Choose a Side in the Bounty Mutiny #Shorts",
  "description": "April 28, 1789: Fletcher Christian takes the Bounty. Captain Bligh is going over the side in a 7-meter boat. Which side are you on? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Bounty #Shorts" + SUB,
  "blocks": [B("or do you get in the boat?", "Because the mutineers are lowering", fx=840),
             B("April 1789. You wake up on HMS Bounty, in the middle of the Pacific. Men with muskets are running on deck.", "Christian and a group of sailors"),
             B("They've tied up Captain Bligh in his nightshirt. The leader is his own friend, Fletcher Christian.", "They drag him up on deck", fx=580),
             B("The mutineers are going back to Tahiti. Warm beaches, fruit, freedom.", "All around you, men are cheering"),
             B("Bligh is going into a small open boat, with food for five days, thousands of miles from any safe port.", "Let's say you chose the boat."),
             B("You have about one minute. Do you stay on the ship and sail back to paradise,", "Here's your choice, and you have about a minute")]},
 # 1 standalone (cartoon): Dead Sea Scrolls, copies the "Found With a Homemade Tube" formula
 {"label": "THE GOAT", "title": "Found by a Shepherd Chasing a Goat: 2,000-Year-Old Scrolls #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "1947: a young Bedouin shepherd looking for a stray goat near the Dead Sea threw a stone into a cave. That's how the Dead Sea Scrolls were found. Newest full story: {LONG_URL}" + TAIL + " Sources: Israel Antiquities Authority, Leon Levy Dead Sea Scrolls Digital Library; Biblical Archaeology Society.\n\n#History #Archaeology #DeadSeaScrolls #Shorts" + SUB,
  "blocks": [B("the sound of breaking pottery.",
               v=V("plain", [I("raw", svg=CLIFF), R(STONE, 760, 300, 1.2)], focus=760)),
             B("1947, near the Dead Sea. A young Bedouin shepherd is looking for a goat that wandered off.",
               v=V("plain", [I("raw", svg=DESERT), SHEP(540, 640, 1.0, face="worry"), R(GOAT, 700, 640, .85)], badge=["1947", "QUMRAN"], focus=620)),
             B("He spots a small hole high in the cliff. Too high to climb, so he throws a stone inside.",
               v=V("plain", [I("raw", svg=CLIFF), SHEP(560, 640, 1, face="look", pose="point")], focus=660)),
             B("Later, he and his cousins squeeze in. Tall clay jars. Inside, old rolls wrapped in cloth.",
               v=V("plain", [I("raw", svg=CAVE_IN), R(JAR, 420, 640, 1.1), R(JAR, 640, 640, 1.2), R(JAR, 860, 640, 1.05), SHEP2(1080, 640, .9, face="shock", flip=True)], focus=640)),
             B("One is the whole Book of Isaiah, about a thousand years older than any copy known before.",
               v=V("plain", [R(SCROLL, 640, 330, 1.2), I("text", text="1,000 YEARS OLDER", fs=56, y=590, c="#e8c14a", at="@thousand")], color="#3a2a20", focus=640)),
             B("Eleven caves, hundreds of scrolls: the Dead Sea Scrolls. All because, after that stone went in, he heard",
               v=V("plain", [I("raw", svg=CLIFF), SHEP(560, 640, 1, face="shock")], focus=660))]},
 # 2 cut: object that decided fate (the bullet)
 {"label": "THE BULLET", "footer": FS, "rate": "+10%", "title": "This Bullet Fed 18 Men for 48 Days #Shorts",
  "description": "After the mutiny on the Bounty in 1789, Captain Bligh weighed every bread ration in his open boat against one pistol bullet. Full story: {LONG_URL}" + TAIL + "\n\n#History #Bounty #Survival #Shorts" + SUB,
  "blocks": [B("a single pistol bullet.", v=V("plain", [R(BULLET, 640, 300, 1.3), R('<path d="M-130 0 Q0 120 130 0Z" fill="#6b4226" stroke="#1a1a1a" stroke-width="5"/>', 640, 430, 1.2)], color="#3a4a5a", focus=640)),
             B("1789. After the mutiny on the Bounty, Captain Bligh and eighteen men are adrift in a small boat in the Pacific.", "Let's say you chose the boat."),
             B("The nearest safe port is three thousand six hundred miles away. The food won't last.", "Now Bligh makes a frightening decision."),
             B("So every man's bread is weighed, a few times a day. One twenty-fifth of a pound each.", v=V("plain", [R(SCALES, 640, 560, .7), I("text", text="1/25 LB", fs=70, y=220, c="#e8c14a", at="@twenty")], color="#3a4a5a", focus=640)),
             B("They reach Timor after forty-seven days. Nobody in that boat starves.", "June fourteenth, 1789."),
             B("That bullet is now in a museum in London. Every bite they ate for seven weeks was weighed against", "And in a museum in Greenwich")]},
 # 3 standalone (AI images, style test): Old Tom the killer whale -> built separately in /home/claude/ep_x
 # 4 cut: POV (stayed on Tahiti)
 {"label": "TAHITI", "footer": FS, "rate": "+10%", "title": "You Hid on Tahiti After the Bounty Mutiny. Then a Warship Came #Shorts",
  "description": "After the Bounty mutiny, 16 men stayed on Tahiti. Two years later, HMS Pandora sailed in. Would you have stayed? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Bounty #Shorts" + SUB,
  "blocks": [B("a warship sailed in.", v=V("sea", [I("raw", svg='<path d="M-20 432 Q200 300 420 360 L520 432Z" fill="#4e8a4a" stroke="#1a1a1a" stroke-width="5"/>'), BOUNTY(640, 480, .55, sails="set", name="PANDORA")], time="day", focus=640)),
             B("1789. After the mutiny on the Bounty, you decide to stay on Tahiti. No captain. Warm sea. A new family.", "Back on Tahiti, the men who stayed"),
             B("Fletcher Christian warns you: this is the first place the Royal Navy will look. Then he sails off to hide.", "Back on Tahiti, sixteen men decide to stay."),
             B("You and thirteen others are locked in a cell on deck. The crew calls it Pandora's Box.", "The fourteen men still alive on Tahiti"),
             B("The ship hits a reef. Four prisoners drown in their chains. Three more are hanged in England.", "In August, Pandora hits"),
             B("Christian was right. You had two good years in paradise. And then, one morning,", "After ten months at sea, Tahiti")]},
 # 5 cut: discovery / parallel person (Pitcairn)
 {"label": "1 LEFT", "footer": FS, "rate": "+10%", "title": "Found After 18 Years: An Island With 1 Mutineer Left #Shorts",
  "description": "In 1808 an American ship stopped at Pitcairn Island and solved the mystery of the Bounty mutineers. Full story: {LONG_URL}" + TAIL + "\n\n#History #Bounty #Mystery #Shorts" + SUB,
  "blocks": [B("only one was left.", "Captain Mayhew Folger goes ashore.", fx=760),
             B("1790. Fletcher Christian and the Bounty mutineers vanish. The Royal Navy can't find them anywhere.", "For months they search the ocean."),
             B("Eighteen years later, an American ship stops at a tiny island its crew think is empty. Pitcairn.", "February 1808. An American seal-hunting ship"),
             B("A canoe paddles out. The young men in it speak English.", "Then a canoe paddles out"),
             B("Ashore: women, children, and the Bounty's compass and clock. Her burned wreck lies in the bay.", "Adams gives Folger two things", fx=860),
             B("Of the nine mutineers who landed there, eighteen years before,", "All the others are dead.")]},
]

EP = {
 "slug": "bounty-1789",
 "title": "24 Hours on the Bounty, 1789",
 "title_yt": "24 Hours on the Bounty, 1789: Would You Have Survived?",
 "description": "April 28, 1789, just before sunrise. You're a sailor on HMS Bounty when Fletcher Christian takes the ship. Captain Bligh is going over the side into a 7-meter boat, and you have about a minute to choose: paradise on Tahiti with the mutineers, or 3,600 nautical miles of open ocean with the captain nobody trusts. Hour by hour, what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: William Bligh, A Narrative of the Mutiny on Board His Majesty's Ship Bounty (1790); Royal Museums Greenwich (Bligh's bullet, coconut cup and horn beaker; Bounty chronometer K2); Pitcairn Islands Study Center, Pacific Union College; Queensland Museum (HMS Pandora); National Geographic (Luis Marden, 1957); Mayhew Folger's 1808 report to the Admiralty. Where accounts disagree, the narration says so.\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #Bounty #MutinyOnTheBounty",
 "tags": ["mutiny on the bounty", "hms bounty", "captain bligh", "fletcher christian", "pitcairn island", "1789", "tahiti", "bligh open boat voyage", "shipwreck", "would you survive", "history", "pov history", "animated history", "true story", "sea survival"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "MUTINY!\nPICK A SIDE",
 "thumb_scene": find("They drag him up on deck"),
 "thumb_t": 1.0, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS ON THE BOUNTY", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

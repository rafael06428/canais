import json, os, sys
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)

DUNG = {"coat": "#6f8fb5"}                      # blue dungaree shirt
WHITE = {"coat": "#f3f3ee"}
def lk(base, **kw): d = dict(base); d.update(kw); return d
YOU = lambda x, y=640, s=1, **kw: P("you42", x, y, s, look=lk(DUNG, **kw.pop("look", {})), **kw)       # "you": 19-year-old seaman, USS Oklahoma
YOUW = lambda x, y=640, s=1, **kw: P("you42", x, y, s, look=lk(WHITE, scarf2="#1a1a1a"), **kw)     # on liberty, in whites
SAILOR = lambda x, y=640, s=1, **kw: P("sailor42", x, y, s, look=lk(DUNG, **kw.pop("look", {})), **kw)
SAILORW = lambda x, y=640, s=1, **kw: P("sailor42", x, y, s, look=lk(WHITE, **kw.pop("look", {})), **kw)
MILLER = lambda x, y=640, s=1, **kw: P("sailor42", x, y, s, look={"coat": "#f3f3ee", "hair": "#1f1a14"}, **kw)
OUTER = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, look={"coat": "#8a3a5a", "hat": None}, **kw)   # Outerbridge in a kimono over pajamas
ELLIOTT = lambda x, y=640, s=1, **kw: P("soldier42", x, y, s, look={"hair": "#6b4a2a"}, **kw)
LOCKARD = lambda x, y=640, s=1, **kw: P("soldier42", x, y, s, look={"hair": "#2a2018"}, **kw)
TYLER = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, look={"hatc": "#6b6a3e", "coat": "#a89a6e"}, **kw)
DECASTRO = lambda x, y=640, s=1, **kw: P("digger", x, y, s, look={"coat": "#5a6a7a", "hatc": "#e8c14a", "hair": "#1f1a14"}, **kw)
BULGO = lambda x, y=640, s=1, **kw: P("digger", x, y, s, look={"coat": "#7a6a4a", "hatc": "#f3efe6"}, **kw)
YOUNG = lambda x, y=640, s=1, **kw: P("sailor42", x, y, s, look={"coat": "#6f8fb5", "hair": "#3a2a1c"}, **kw)
OFFICER = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, **kw)
NURSE = lambda x, y=640, s=1, **kw: P("nurse", x, y, s, **kw)
BENNION = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, look={"hair": "#8a8a8a"}, **kw)
GI = lambda x, y=640, s=1, **kw: P("soldier42", x, y, s, **kw)

def BB(x=640, y=470, s=.8, **kw): d = {"k": "bship", "x": x, "y": y, "s": s}; d.update(kw); return d
def BBF(x=640, y=520, s=1, **kw): d = {"k": "bbfront", "x": x, "y": y, "s": s}; d.update(kw); return d
def KATE(x=640, y=300, s=.5, **kw): d = {"k": "plane", "jp": True, "torp": True, "x": x, "y": y, "s": s}; d.update(kw); return d
def ZERO(x=640, y=250, s=.4, **kw): d = {"k": "plane", "jp": True, "x": x, "y": y, "s": s}; d.update(kw); return d
def B17(x=640, y=250, s=.6, **kw): d = {"k": "plane", "liner": True, "c": "#b8bcc2", "x": x, "y": y, "s": s}; d.update(kw); return d
def WAKE(x0, y0, x1, y1, at=.5, dur=2.5, **kw): d = {"k": "wake", "x0": x0, "y0": y0, "x1": x1, "y1": y1, "at": at, "dur": dur}; d.update(kw); return d
def HULL(x=640, y=520, s=1, **kw): d = {"k": "hull", "x": x, "y": y, "s": s}; d.update(kw); return d
def MSUB(x=640, y=520, s=.6, **kw): d = {"k": "msub", "x": x, "y": y, "s": s}; d.update(kw); return d
def OIL(x=640, y=560, w=600, **kw): d = {"k": "oilfire", "x": x, "y": y, "w": w}; d.update(kw); return d
def SCOPE(x=640, y=330, s=1, **kw): d = {"k": "scope", "x": x, "y": y, "s": s}; d.update(kw); return d
def ROW(y=470, s=.55, fire=None, smoke=False):   # Battleship Row: a line of battleships beside Ford Island
    xs = [180, 640, 1100]
    return [BB(x, y, s, fire=(1 if fire and i in fire else 0), fireAt=.2, smoke=smoke and i == 1) for i, x in enumerate(xs)]

K = "#1a1a1a"
SEA_BAND = lambda y=615, h=130, c="#2f6f8f": f'<rect x="-20" y="{y}" width="1320" height="{h}" fill="{c}"/><path d="M-20 {y} Q160 {y - 10} 320 {y} T640 {y} T960 {y} T1300 {y}" stroke="#d6eef8" stroke-width="5" fill="none"/>'
OILY = lambda y=615: SEA_BAND(y, 140, "#26353a")
NEON = lambda x, y, txt, c="#ff5a8a": f'<text x="{x}" y="{y}" text-anchor="middle" font-size="40" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="2">{txt}</text>'
HOTEL_ST = ('<rect width="1280" height="720" fill="#1c2a44"/>'
            '<g stroke="#1a1a1a" stroke-width="5"><rect x="-10" y="180" width="330" height="420" fill="#8a5a3a"/><rect x="320" y="240" width="300" height="360" fill="#c8a46a"/>'
            '<rect x="620" y="200" width="340" height="400" fill="#7a6a8a"/><rect x="960" y="260" width="330" height="340" fill="#a05a4a"/></g>'
            + ''.join(f'<rect x="{x}" y="{y}" width="50" height="60" fill="#ffd27a" stroke="#1a1a1a" stroke-width="3"/>' for x in (40, 160, 370, 500, 680, 820, 1010, 1150) for y in (260, 360))
            + NEON(160, 230, "TATTOO") + NEON(470, 290, "BAR", "#7dff8a") + NEON(790, 250, "PHOTOS", "#ffd24a") + NEON(1120, 310, "CAFE", "#5ad2ff")
            + '<rect y="600" width="1280" height="120" fill="#4a4a50" stroke="#1a1a1a" stroke-width="5"/>')
def BUNKS(): return ('<rect width="1280" height="720" fill="#8a9096"/>' + ''.join(f'<rect x="{x}" y="{y}" width="300" height="70" rx="8" fill="#e6e2d6" stroke="#1a1a1a" stroke-width="5"/><path d="M{x} {y + 70} L{x} {y + 120} M{x + 300} {y + 70} L{x + 300} {y + 120}" stroke="#3a3f44" stroke-width="8"/>' for x in (80, 900) for y in (120, 330))
                     + '<path d="M0 60 L1280 60 M0 90 L1280 90" stroke="#5e666c" stroke-width="16"/><circle cx="640" cy="160" r="26" fill="#ffe8a0" stroke="#1a1a1a" stroke-width="4"/>'
                     + '<rect y="600" width="1280" height="120" fill="#5e666c" stroke="#1a1a1a" stroke-width="5"/>')
HATCH = lambda open_=True: (f'<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-90" width="240" height="180" rx="30" fill="{"#1a1a1a" if open_ else "#8a9096"}"/>'
                            + ('<path d="M120 -90 L260 -170 L260 10 L120 90Z" fill="#8a9096"/><circle cx="210" cy="-60" r="16" fill="#5e666c"/>' if open_ else '<circle cx="0" cy="0" r="20" fill="#5e666c"/>') + '</g>')
CARRIER = lambda x=640, y=500, s=1: (f'<g transform="translate({x},{y}) scale({s})" stroke="#1a1a1a" stroke-width="5"><path d="M-330 -20 L-300 40 L300 40 L340 -20Z" fill="#5a5e5a"/>'
                                     f'<rect x="-360" y="-44" width="720" height="26" fill="#9a8a6a"/><rect x="140" y="-110" width="50" height="66" fill="#5a5e5a"/><rect x="200" y="-90" width="22" height="46" fill="#3a3a3a"/>'
                                     + ''.join(f'<path d="M{px - 28} -48 L{px + 28} -48 L{px} -62Z" fill="#a9ae95"/>' for px in (-280, -200, -120, -40, 40)) + '</g>')
RADAR_TRUCK = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-160" y="-110" width="220" height="110" fill="#6b6a3e"/><rect x="60" y="-80" width="100" height="80" fill="#6b6a3e"/><rect x="80" y="-70" width="50" height="30" fill="#bfe3f2"/>'
               '<circle cx="-110" cy="10" r="28" fill="#2a2a2a"/><circle cx="110" cy="10" r="28" fill="#2a2a2a"/>'
               '<path d="M-60 -110 L-60 -190" stroke-width="8"/><rect x="-170" y="-300" width="220" height="110" fill="none" stroke="#3a3a3a" stroke-width="6"/>'
               + ''.join(f'<path d="M{-160 + i * 30} -300 L{-160 + i * 30} -190" stroke="#3a3a3a" stroke-width="4"/>' for i in range(8))
               + ''.join(f'<path d="M-170 {-290 + j * 26} L50 {-290 + j * 26}" stroke="#3a3a3a" stroke-width="3"/>' for j in range(5)) + '</g>')
PHONE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-70" y="-20" width="140" height="70" rx="10" fill="#2a2a2e"/><path d="M-60 -30 Q0 -70 60 -30" stroke-width="22" stroke-linecap="round" fill="none"/>'
         '<path d="M-60 -30 Q0 -70 60 -30" stroke="#2a2a2e" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="0" cy="15" r="22" fill="#e6dcc4"/></g>')
MIC = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-40" y="-120" width="80" height="120" rx="30" fill="#b8bcc2"/>' + ''.join(f'<path d="M-30 {-100 + i * 18} L30 {-100 + i * 18}" stroke-width="3"/>' for i in range(5))
       + '<path d="M0 0 L0 120 M-60 120 L60 120" stroke-width="10"/><text x="0" y="-140" text-anchor="middle" font-size="30" font-weight="bold" fill="#e8c14a" stroke="none">KGMB</text></g>')
NOTES = ''.join(f'<text x="{x}" y="{y}" font-size="54" fill="#e8c14a">♪</text>' for x, y in ((420, 200), (860, 160), (980, 300), (300, 320)))
WRENCH = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-140 0 L100 0" stroke-width="30" stroke-linecap="round"/><path d="M-140 0 L100 0" stroke="#9aa0a8" stroke-width="20" stroke-linecap="round"/>'
          '<path d="M100 -40 Q160 -40 160 0 Q160 40 100 40 L120 14 L150 14 L150 -14 L120 -14Z" fill="#9aa0a8"/></g>')
DARK_ROOM = ('<rect width="1280" height="720" fill="#1d2228"/><path d="M0 520 L1280 520 L1280 720 L0 720Z" fill="#26353a"/>'
             '<path d="M0 520 Q320 510 640 522 T1280 518" stroke="#4a6a7a" stroke-width="5" fill="none"/>'
             + ''.join(f'<rect x="{x}" y="{y}" width="90" height="70" fill="#4a3a2a" stroke="#1a1a1a" stroke-width="4"/>' for x, y in ((80, 80), (190, 80), (1000, 90), (1110, 90), (90, 170))))
SKYLIGHT = '<circle cx="640" cy="0" r="220" fill="#fff4c4" opacity=".55"/><ellipse cx="640" cy="20" rx="90" ry="40" fill="#fffbe8" stroke="#1a1a1a" stroke-width="5"/>'
MEMORIAL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-300 0 L-260 -90 Q0 -40 260 -90 L300 0Z" fill="#f3f3ee"/>'
            + ''.join(f'<rect x="{x}" y="-70" width="18" height="40" fill="#9aa0a8" stroke-width="2"/>' for x in range(-220, 230, 40))
            + '<path d="M300 -10 L300 -150" stroke-width="5"/><g transform="translate(300,-150)">' + ''.join(f'<rect x="0" y="{i * 7}" width="60" height="7" fill="{"#f3efe6" if i % 2 else "#b8322a"}" stroke="none"/>' for i in range(6)) + '<rect x="0" y="0" width="26" height="20" fill="#2f4a8c" stroke="none"/></g></g>')
OIL_DROPS = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .35:.0f}" fill="none" stroke="#c87ad8" stroke-width="4" opacity=".8"/><ellipse cx="{x}" cy="{y}" rx="{r * .6:.0f}" ry="{r * .2:.0f}" fill="none" stroke="#7ad8c8" stroke-width="3" opacity=".8"/>' for x, y, r in ((420, 560, 70), (700, 610, 90), (960, 570, 60), (560, 660, 50)))
SEAFLOOR = '<path d="M-20 620 Q300 590 640 615 Q960 640 1300 600 L1300 740 L-20 740Z" fill="#4a4a40" stroke="#1a1a1a" stroke-width="5"/>'
SUB_LIGHT = '<path d="M1000 120 L600 520 L900 560Z" fill="#fff6c0" opacity=".18"/><g stroke="#1a1a1a" stroke-width="5"><ellipse cx="1060" cy="110" rx="110" ry="60" fill="#f3f3ee"/><circle cx="1000" cy="120" r="24" fill="#9fd0e8"/></g>'
DNA = ''.join(f'<circle cx="{640 + 90 * __import__("math").sin(i * .5)}" cy="{120 + i * 18}" r="9" fill="#5ad2ff"/><circle cx="{640 - 90 * __import__("math").sin(i * .5)}" cy="{120 + i * 18}" r="9" fill="#ff8a5a"/>' for i in range(24))
FLAG_US = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<rect x="0" y="{i * 20}" width="300" height="20" fill="{"#f3efe6" if i % 2 else "#b8322a"}" stroke="none"/>' for i in range(9))
           + '<rect x="0" y="0" width="130" height="100" fill="#2f4a8c" stroke="none"/><rect x="0" y="0" width="300" height="180" fill="none"/></g>')
MEDAL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-40 -160 L40 -160 L30 -60 L-30 -60Z" fill="#2f4a8c"/><path d="M-10 -160 L10 -160 L8 -60 L-8 -60Z" fill="#f3efe6" stroke="none"/>'
         '<path d="M0 -60 L22 -10 L76 -10 L32 22 L48 76 L0 44 L-48 76 L-32 22 L-76 -10 L-22 -10Z" fill="#c9a54a"/><circle r="20" fill="#e8c14a"/></g>')

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Fourteen hours from now, on a quiet Sunday morning, the sky above your battleship will fill with planes. And three warnings that could have saved you will go nowhere.",
   V("pearl", [ZERO(300, 170, .3), ZERO(560, 120, .26), ZERO(860, 190, .3), KATE(1080, 260, .34)] + ROW(500, .5), time="day", badge=["DEC 7, 1941", "PEARL HARBOR"], focus=640))
sc("You're nineteen, a sailor on the battleship Oklahoma, at Pearl Harbor, Hawaii. It's Saturday night, December sixth, 1941. America is not at war.",
   V("pearl", [BB(640, 500, .75, name="OKLAHOMA", lights=True), YOUW(300, 690, .9, face="happy")], time="night", badge=["DEC 6, 1941", "PEARL HARBOR"], focus=520))
sc("Remember one sound: a wrench, tapping on steel. By Monday morning, it will be the most important sound in this harbor.",
   V("plain", [R(WRENCH, 640, 330, 1.4), I("text", text="TAP  TAP  TAP", fs=64, y=560, c="#e8c14a", at="@tapping")], color="#2a2f3a", focus=640))
sc("Hour by hour, you'll face the choices the men at Pearl Harbor faced. And by the end, you'll know whether you would have survived.",
   V("pearl", ROW(500, .5), time="dawn", focus=640))

# ---------------- SATURDAY NIGHT ----------------
ch("SATURDAY, 8 PM  ·  LIBERTY", "Saturday night: Liberty")
sc("Honolulu is warm and loud. Sailors in white uniforms crowd Hotel Street: tattoo parlors, bars, and a line for everything.",
   V("plain", [R(HOTEL_ST), YOUW(560, 690, .95, face="happy", pose="walk"), SAILORW(760, 690, .9, face="happy"), SAILORW(380, 700, .85, flip=True)], color="#1c2a44", badge=["DEC 6, 1941", "HONOLULU"], focus=600))
sc("This weekend, the fleet's battleships are in port. Seven of them are tied up in a neat line beside Ford Island.",
   V("pearl", ROW(500, .5) + [I("count", to=7, at=.5, dur=1.2, fs=96, y=160, post=" BATTLESHIPS")], time="dusk", ford=True, fordY=40, focus=640))
sc("Sailors call it Battleship Row. Your ship, the Oklahoma, is moored on the outside, next to the Maryland.",
   V("pearl", [BB(560, 440, .6, name="MARYLAND"), BB(700, 540, .72, name="OKLAHOMA")], time="dusk", ford=True, fordY=36, bubble={"text": "THE OUTSIDE", "x": 1000, "y": 520, "tail": "left", "at": "@outside"}, focus=700))
sc("Here's your first choice. Your liberty runs out at midnight. Stay ashore and risk being late, or catch the boat back to the ship?",
   V("plain", [R(HOTEL_ST), YOUW(640, 690, 1.05, face="look")], color="#1c2a44", bubble={"text": "STAY?", "x": 380, "y": 200, "tail": "right"}, bubble2={"text": "GO BACK?", "x": 900, "y": 200, "at": 2.0, "tail": "left"}, focus=640))
sc("You go back. Most young sailors have to. Thousands of men sleep aboard their ships tonight.",
   V("pearl", [I("boat", x=640, y=580, s=.8), BB(900, 470, .5, lights=True)], time="night", focus=640))
sc("Some historians think one detail will cost the Oklahoma dearly: with an inspection planned for Monday, many hatches below decks have been left open.",
   V("plain", [R(HATCH(True), 520, 340, 1.1), I("text", text="OPEN", fs=64, y=620, c="#e8c14a", at="@open")], color="#5e666c", focus=600))
sc("You climb into your bunk. And somewhere north of you, in the dark, six Japanese aircraft carriers are steaming south.",
   V("plain", [R(BUNKS()), YOU(230, 360, .7, face="sleep", pose="sleep")], color="#8a9096", fx=["dark"], focus=400))

# ---------------- 3:42 AM ----------------
ch("3:42 AM  ·  A PERISCOPE", "3:42 AM: A periscope")
sc("Three forty-two in the morning. Outside the harbor, a minesweeper spots something odd: a periscope, where no submarine should be.",
   V("sea", [MSUB(640, 560, 1, peri=True), I("ship", x=1060, y=470, s=.35, cargo=True, hullc="#5e666c", lights=True)], time="night", horizon=470, badge=["DEC 7, 1941", "3:42 AM"], focus=640))
sc("She signals the destroyer Ward. The Ward searches for about an hour, and finds nothing.",
   V("sea", [I("ship", x=640, y=480, s=.6, cargo=True, hullc="#6a7278", name="WARD", lights=True)], time="night", horizon=470, focus=640))
sc("Her captain, Lieutenant William Outerbridge, is on his very first patrol in command. He goes back to his bunk.",
   V("plain", [R(BUNKS()), OUTER(820, 660, 1.05, face="sleep")], color="#8a9096", fx=["dark"], focus=820))
sc("At the harbor mouth, the gate in the anti-submarine net is opened so ships can come and go. It will stay open for hours.",
   V("sea", [R('<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<circle cx="{x}" cy="520" r="14" fill="#e8c14a"/>' for x in range(60, 560, 70)) + ''.join(f'<circle cx="{x}" cy="520" r="14" fill="#e8c14a"/>' for x in range(800, 1280, 70)) + '</g>'),
             I("text", text="GATE OPEN", fs=56, y=200, c="#fff", at="@opened")], time="night", horizon=440, focus=640))
sc("Two hundred miles to the north, Japanese aircrews are climbing into their planes.",
   V("sea", [R(CARRIER(640, 520, 1.1))], time="dawn", horizon=470, focus=640))
sc("At about ten past six, the first fighter roars off the carrier Akagi. More than one hundred eighty planes follow.",
   V("sea", [R(CARRIER(820, 540, .9)), ZERO(420, 240, .36, dx=-200, dxDur=6), ZERO(700, 160, .3), KATE(260, 330, .32), I("count", to=183, at=1.5, dur=1.6, fs=80, y=570, post=" PLANES")], time="dawn", horizon=480, badge=["DEC 7, 1941", "6:10 AM"], focus=560))

# ---------------- 6:37 AM ----------------
ch("6:37 AM  ·  THE FIRST SHOT", "6:37 AM: The first shot")
sc("Six thirty. A supply ship heading into the harbor reports a small conning tower in the water behind it.",
   V("sea", [I("ship", x=880, y=470, s=.5, cargo=True, hullc="#5e666c"), MSUB(360, 560, .7, waterY=530)], time="dawn", horizon=470, badge=["DEC 7, 1941", "6:30 AM"], focus=500))
sc("This time Outerbridge reaches the bridge in a hurry, still wearing a kimono over his pajamas. The Ward charges.",
   V("deck", [OUTER(640, 650, 1.1, face="stern", pose="point")], time="dawn", bubble={"text": "GO!", "x": 920, "y": 200, "at": "@charges", "tail": "left"}, focus=640))
sc("At six thirty-seven, the Ward opens fire. Her second shot hits the base of the conning tower. Then come the depth charges.",
   V("sea", [I("ship", x=1000, y=480, s=.5, cargo=True, hullc="#6a7278", name="WARD"), MSUB(360, 560, .7, waterY=530), R('<circle cx="360" cy="500" r="80" fill="url(#glow)"/>', from_=0)], time="dawn", horizon=470, fx=["shake"], shakeAt=1.0, focus=600))
sc("It's a midget submarine, one of five sent to slip into Pearl Harbor. The first American shot of the Pacific war has just been fired.",
   V("plain", [MSUB(640, 380, .9), I("count", to=5, at=1.0, dur=.8, fs=80, y=580, post=" MIDGET SUBS")], color="#2f6f8f", focus=640))
sc("Outerbridge radios headquarters: we have attacked, fired upon, and dropped depth charges upon a submarine.",
   V("plain", [OUTER(500, 690, 1.2, face="stern"), I("radioset", x=880, y=620, s=1.2)], color="#3a4450", focus=640))
sc("At headquarters, officers want the report confirmed first. False submarine sightings are common. No alarm is sounded.",
   V("office", [OFFICER(520, 660, 1, face="look"), OFFICER(780, 660, 1, face="calm", flip=True)], bubble={"text": "CONFIRM IT", "x": 640, "y": 220}, focus=640))
sc("On the Oklahoma, you're still asleep. Nobody tells you a thing.",
   V("plain", [R(BUNKS()), YOU(230, 360, .7, face="sleep", pose="sleep")], color="#8a9096", focus=400))

# ---------------- 7:02 AM ----------------
ch("7:02 AM  ·  THE BIG BLIP", "7:02 AM: The big blip")
sc("On a hilltop at the northern tip of Oahu, two Army privates, George Elliott and Joseph Lockard, are running a brand-new radar set.",
   V("pearl", [R(RADAR_TRUCK, 620, 640, 1), ELLIOTT(900, 660, .9), LOCKARD(1040, 660, .9, flip=True)], time="dawn", shore=True, shoreY=620, badge=["DEC 7, 1941", "OPANA RADAR"], focus=760))
sc("Their shift ends at seven, but the breakfast truck is late, so they keep the set running for practice.",
   V("plain", [SCOPE(640, 300, .8), ELLIOTT(400, 700, 1, face="calm", pose="sit"), I("text", text="7:00 AM", fs=52, y=620, c="#fff")], color="#3a3f34", focus=640))
sc("At seven-oh-two, a shape appears on the screen, bigger than anything they've ever seen. A hundred and thirty miles north, and coming closer.",
   V("plain", [SCOPE(640, 300, 1, at="@shape"), LOCKARD(1040, 720, 1, face="shock")], color="#3a3f34", badge=["DEC 7, 1941", "7:02 AM"], focus=640))
sc("Elliott calls the information center. A young lieutenant, Kermit Tyler, on only his second day there, takes the call.",
   V("office", [TYLER(700, 660, 1, face="calm"), R(PHONE, 940, 600, 1)], focus=760))
sc("Tyler knows a flight of American B-17 bombers is due from California this morning. He tells them, in so many words, not to worry about it.",
   V("sea", [B17(640, 260, .5), B17(380, 340, .4)], time="day", horizon=470, bubble={"text": "DON'T WORRY", "x": 640, "y": 520, "at": "@worry"}, focus=640))
sc("There's even music in the air. A Honolulu radio station is playing all night to guide those bombers in. The Japanese planes tune in too.",
   V("plain", [R(MIC, 640, 470, 1.1), R(NOTES), ZERO(1050, 150, .25, flip=True)], color="#2a2f3a", focus=640))
sc("The blip keeps coming, then fades into the clutter near the island. The truck arrives. Elliott and Lockard go to breakfast.",
   V("pearl", [I("car", x=640, y=640, s=1, c="#6b6a3e"), ELLIOTT(300, 660, .9, pose="walk")], time="day", shore=True, shoreY=620, focus=520))

# ---------------- 7:55 AM ----------------
ch("7:55 AM  ·  THIS IS NOT DRILL", "7:55 AM: This is not drill")
sc("Seven fifty. On the Oklahoma, it's a lazy Sunday. Some men eat breakfast. Some dress for church.",
   V("deck", [YOU(480, 650, 1, face="calm"), SAILOR(700, 650, .95, face="happy"), SAILORW(900, 650, .95, pose="hold")], time="day", badge=["DEC 7, 1941", "7:50 AM"], focus=640))
sc("You hear airplanes. Lots of them. Someone at the rail says it must be an Army drill. On a Sunday.",
   V("pearl", [ZERO(380, 140, .26), ZERO(620, 100, .22), ZERO(860, 150, .26), YOU(1000, 720, 1.2, face="look", pose="point")], time="day", ford=True, fordY=60, bubble={"text": "A DRILL?", "x": 760, "y": 360, "tail": "right", "at": "@drill"}, focus=820))
sc("Then a plane with red circles on its wings dives on Ford Island. A hangar disappears in smoke.",
   V("pearl", [ZERO(500, 150, .5, bank=20, dx=300, dy=60, dxDur=3)], time="day", ford=True, fordY=60, smoke=[300], fx=["shake"], shakeAt=1.8, focus=480))
sc("At seven fifty-eight, a radio message goes out to the whole fleet: Air raid, Pearl Harbor. This is not drill.",
   V("plain", [I("radioset", x=640, y=640, s=1.3), I("text", text="THIS IS NOT DRILL", fs=60, y=240, c="#ff6a4a", at="@not")], color="#2a2f3a", badge=["DEC 7, 1941", "7:58 AM"], focus=640))
sc("On the battleship Nevada, it's eight. The band plays the national anthem for morning colors, while planes roar over the deck. They finish the song. Then they run.",
   V("deck", [R(FLAG_US, 830, 90, .8), SAILORW(380, 650, .9, pose="hold"), SAILORW(560, 650, .9, pose="hold"), ZERO(700, 200, .3, dx=-500, dxDur=2.5)], time="day", focus=600))
sc("The alarm sounds. General quarters! Every man to his battle station. Yours is deep below, passing shells up to a gun turret.",
   V("deck", [YOU(640, 650, 1.1, face="shock", pose="run"), SAILOR(380, 650, .95, pose="run"), SAILOR(900, 650, .95, pose="run", flip=True)], time="day", bubble={"text": "GENERAL QUARTERS!", "x": 640, "y": 170}, focus=640))
sc("Here's your choice. Run down the ladders into the ship, as you've been trained? Or stay up on deck, where you can see what's coming?",
   V("deck", [YOU(640, 650, 1.15, face="look")], time="day", bubble={"text": "GO BELOW?", "x": 360, "y": 200, "tail": "right"}, bubble2={"text": "STAY UP?", "x": 920, "y": 200, "at": 2.2, "tail": "left"}, badge=["DEC 7, 1941", "YOUR CHOICE"], focus=640))
sc("Torpedo planes come in low, just above the water, one after another, straight at the outside row.",
   V("pearl", [KATE(260, 420, .42, dx=500, dxDur=6), KATE(-80, 380, .36, dx=600, dxDur=6), BB(1100, 520, .5)], time="day", focus=520))
sc("Their torpedoes have been fitted with wooden fins, so they won't sink into the mud of this shallow harbor.",
   V("plain", [R('<g stroke="#1a1a1a" stroke-width="6"><path d="M-300 -30 L260 -30 Q330 0 260 30 L-300 30Z" fill="#3a3a3a"/><path d="M-300 -30 L-380 -70 L-380 70 L-300 30Z" fill="#c9a06a"/><path d="M-340 -50 L-340 50" stroke="#7a5a3a" stroke-width="5"/></g>', 640, 330, 1.2),
                 I("text", text="WOODEN FINS", fs=56, y=560, c="#e8c14a", at="@wooden")], color="#2f6f8f", focus=520))
sc("Watch the water. White trails, racing toward you.",
   V("pearl", [BB(640, 470, .7, name="OKLAHOMA"), WAKE(100, 700, 520, 500, at=.3, dur=2.4), WAKE(-60, 660, 380, 500, at=1.1, dur=2.4)], time="day", horizon=300, focus=500))
sc("The first torpedo hits the Oklahoma. The whole ship jumps. Then another. Then another. Most accounts say as many as nine.",
   V("pearl", [BBF(640, 520, 1, hits=[.3, 1.8, 2.8, 3.8], waterY=520), I("count", to=9, at=4.2, dur=1, fs=80, y=590, post=" TORPEDOES")], time="day", fx=["shake"], shakeAt=.3, badge=["DEC 7, 1941", "7:57 AM"], focus=640))
sc("She starts to lean, fast. Lockers fall, men lose their footing. The deck becomes a wall.",
   V("pearl", [BBF(640, 520, 1, roll=-35, rollAt=0, rollDur=5, waterY=520, men=True), ZERO(1040, 130, .34, bank=-8)], time="day", smoke=[1180], focus=640))
sc("If you went below, the lights are going out, and the water is pouring in. Men climb toward any opening they can find.",
   V("plain", [R(DARK_ROOM), YOU(560, 640, 1, face="shock", pose="armsup"), SAILOR(780, 640, .95, face="worry", pose="armsup")], color="#1d2228", fx=["dark"], focus=640))
sc("If you stayed on deck, you're clinging to the rail as the ship rolls. The order comes: abandon ship.",
   V("pearl", [BBF(640, 520, 1, roll=-60, rollAt=-2, rollDur=6, waterY=520, men=True)], time="day", bubble={"text": "ABANDON SHIP!", "x": 980, "y": 200, "at": "@abandon", "tail": "left"}, focus=640))
sc("Men slide down the side, or jump. Some climb across to the Maryland and start passing ammunition to her guns.",
   V("pearl", [BB(400, 470, .55, name="MARYLAND"), YOU(860, 720, 1.1, face="shock", pose="run"), SAILOR(1060, 720, 1, pose="run")], time="day", smoke=[200], focus=760))
sc("About twelve minutes after the first torpedo, the Oklahoma rolls over completely. Only her bottom shows above the water.",
   V("pearl", [BBF(640, 520, 1, roll=-150, rollAt=-1, rollDur=5, waterY=520)], time="day", smoke=[200, 1050], badge=["DEC 7, 1941", "8:08 AM"], focus=640))
sc("Hundreds of men are still inside.",
   V("pearl", [HULL(640, 540, 1)], time="grey", smoke=[1100], focus=640))

# ---------------- 8:06 AM ----------------
ch("8:06 AM  ·  ARIZONA", "8:06 AM: Arizona")
sc("You're in the water now, thick with oil. You swim toward Ford Island, a few hundred feet away.",
   V("pearl", [YOU(640, 700, 1.1, face="worry"), R(OILY(615))], time="day", ford=True, fordY=60, smoke=[300, 1000], focus=640))
sc("Behind you, a bomb dropped from high above punches through the deck of the Arizona, near her ammunition.",
   V("pearl", [BB(640, 490, .75, name="ARIZONA"), ZERO(640, 80, .22), R('<path d="M640 120 L640 380" stroke="#1a1a1a" stroke-width="6" stroke-dasharray="14 12"/>')], time="day", focus=640))
sc("At about six minutes past eight, the Arizona explodes. A fireball rises hundreds of feet. Men on ships nearby are knocked off their feet.",
   V("pearl", [BB(640, 490, .75, fire=1, fireAt=.6, fireX=200), I("blast", x=760, y=480, s=.6, at=.5)], time="day", fx=["shake"], shakeAt=.5, badge=["DEC 7, 1941", "8:06 AM"], focus=640))
sc("The Arizona sinks in minutes. One thousand one hundred seventy-seven of her men are killed: nearly half of all the Americans who die this day.",
   V("pearl", [BB(640, 500, .75, fire=1, fireX=200, sink=.35, sinkAt=.3, sinkDur=6, waterY=520), I("count", to=1177, at=2.0, dur=2, fs=90, y=160)], time="grey", glow=True, focus=640))
sc("Burning oil spreads across the water toward you. Your choice: swim on the surface and risk the flames, or dive under them?",
   V("pearl", [OIL(420, 590, 700, at=0), YOU(980, 700, 1.1, face="shock"), R(OILY(630))], time="grey", bubble={"text": "DIVE?", "x": 900, "y": 230, "at": "@dive", "tail": "right"}, focus=760))
sc("Some survivors said the trick was this: swim under, then come up splashing hard to push the fire away before each breath.",
   V("pearl", [OIL(640, 590, 900), R(SEA_BAND(600, 140, "#1f4a5f")), YOU(640, 740, 1.1, face="worry", pose="armsup")], time="grey", focus=640))
sc("Your hands hit the sand of Ford Island. You're alive. You're covered in black oil. And you have no idea what to do next.",
   V("pearl", [YOU(640, 680, 1.15, face="sad", pose="kneel", look={"coat": "#3a3a3a"})], time="grey", shore=True, shoreY=600, smoke=[250, 900], focus=640))

# ---------------- DORIS MILLER ----------------
ch("8:10 AM  ·  DORIS MILLER", "8:10 AM: Doris Miller")
sc("Next to the Oklahoma, on the West Virginia, a twenty-two-year-old mess attendant named Doris Miller is collecting laundry when the alarm goes off.",
   V("below", [MILLER(640, 640, 1.1, face="calm", pose="hold")], badge=["DEC 7, 1941", "USS WEST VIRGINIA"], focus=640))
sc("In this Navy, Black sailors can serve almost only as cooks and stewards. Miller is also the ship's heavyweight boxing champion.",
   V("plain", [MILLER(640, 680, 1.25, face="happy", pose="cheer")], color="#3a4450", bubble={"text": "CHAMP", "x": 900, "y": 230, "at": "@boxing", "tail": "left"}, focus=640))
sc("His battle station, a magazine below decks, has been wrecked by a torpedo. So he goes up on deck, and starts carrying wounded men to safety.",
   V("deck", [MILLER(560, 650, 1.05, face="stern", pose="walk"), SAILOR(760, 650, .95, face="sad", pose="cling")], time="day", fx=["smoke"], focus=640))
sc("He's sent to the bridge to help the captain, Mervyn Bennion, who has been badly wounded and is still giving orders.",
   V("deck", [BENNION(520, 650, 1, face="stern", pose="sit"), MILLER(780, 650, 1.05, face="worry")], time="day", bubble={"text": "KEEP FIRING", "x": 420, "y": 230, "tail": "right"}, focus=640))
sc("Then Miller takes over a machine gun he has never been trained to use, and fires at the planes until it runs out of ammunition.",
   V("deck", [MILLER(560, 650, 1.1, face="stern", pose="hold"), R('<g stroke="#1a1a1a" stroke-width="6"><path d="M0 0 L220 -120" stroke-width="18" stroke-linecap="round"/><rect x="-30" y="-20" width="60" height="50" fill="#3a3f44"/><path d="M0 30 L0 140"/></g>', 640, 470, 1), ZERO(1050, 150, .3, dx=-300, dxDur=3)],
             time="day", fx=["shake"], shakeAt=1.0, focus=700))
sc("Later he'll say: it wasn't hard. I just pulled the trigger and she worked fine.",
   V("plain", [MILLER(640, 690, 1.3, face="calm")], color="#2f4a8c", bubble={"text": "IT WASN'T HARD", "x": 640, "y": 170}, focus=640))
sc("In May 1942, Admiral Chester Nimitz pins the Navy Cross on his chest, the first Black American to receive it.",
   V("plain", [R(MEDAL, 640, 380, 1.5), I("text", text="NAVY CROSS", fs=58, y=620, c="#e8c14a", at="@Cross")], color="#1d2f4f", badge=["MAY 27, 1942", "USS ENTERPRISE"], focus=640))
sc("Two years later, Miller is lost at sea when his ship is sunk. He was twenty-four. Today a Navy aircraft carrier is being built in his name.",
   V("sea", [R(CARRIER(640, 520, 1.2)), I("text", text="USS DORIS MILLER", fs=50, y=200, c="#fff", at="@carrier")], time="dusk", horizon=480, focus=640))

# ---------------- 8:54 AM ----------------
ch("8:54 AM  ·  THE SECOND WAVE", "8:54 AM: The second wave")
sc("Eight fifty-four. Just when it seems to be over, a second wave arrives. About one hundred seventy more planes.",
   V("pearl", [ZERO(260, 130, .26), ZERO(520, 90, .22), ZERO(800, 140, .26), ZERO(1060, 100, .22), I("count", to=170, at=1, dur=1.5, fs=80, y=580, post=" MORE")], time="grey", smoke=[200, 640, 1080], badge=["DEC 7, 1941", "8:54 AM"], focus=640))
sc("And then, something amazing: one battleship is moving. The Nevada is steaming down the channel, past the burning Arizona.",
   V("pearl", [BB(300, 500, .62, name="NEVADA", dx=600, dxDur=9, smoke=True)], time="grey", smoke=[150, 1100], focus=640))
sc("The Japanese dive bombers go after her. If she sinks in the narrow channel, she could block the whole harbor for months.",
   V("pearl", [BB(700, 500, .62, name="NEVADA", fire=1, fireAt=2.5, fireX=-120), ZERO(500, 100, .3, bank=30, dx=150, dy=120, dxDur=2.5)], time="grey", focus=640))
sc("Bomb after bomb hits her. Her officers make a hard choice: run her aground on purpose, at Hospital Point, out of the channel.",
   V("pearl", [BB(640, 520, .62, name="NEVADA", fire=1, fireX=-120, tilt=-4, tiltAt=1, tiltDur=3), R('<path d="M-20 600 Q400 560 1300 590 L1300 740 L-20 740Z" fill="#b9b08a" stroke="#1a1a1a" stroke-width="5"/>')], time="grey", badge=["DEC 7, 1941", "9:10 AM"], focus=640))
sc("On Ford Island, someone hands you a job: pull men out of the water. Your choice: stay under cover, or wade back out into the oil?",
   V("pearl", [YOU(640, 690, 1.1, face="look", look={"coat": "#3a3a3a"}), OFFICER(380, 690, 1, pose="point")], time="grey", shore=True, shoreY=620, smoke=[900], bubble={"text": "COVER?", "x": 880, "y": 200, "tail": "left"}, bubble2={"text": "THE WATER?", "x": 1080, "y": 340, "at": 2.4, "tail": "left"}, focus=760))
sc("You wade in. Everyone does. Sailors, Marines, nurses, civilians from the Navy Yard. Nobody waits for orders.",
   V("pearl", [YOU(500, 720, 1.05, face="stern", pose="armsup", look={"coat": "#3a3a3a"}), NURSE(880, 690, 1, face="worry"), SAILOR(1080, 720, .95, pose="cling"), R(OILY(640))], time="grey", shore=True, shoreY=600, smoke=[300], focus=640))
sc("Then, a little before ten, the sky goes quiet. The planes are gone. The attack is over in less than two hours.",
   V("pearl", [HULL(380, 540, .6), BB(980, 500, .5, fire=1, fireX=0)], time="grey", smoke=[380, 980], badge=["DEC 7, 1941", "10 AM"], focus=640))

# ---------------- THE TAPPING ----------------
ch("AFTERNOON  ·  THE TAPPING", "Afternoon: The tapping")
sc("Twenty American ships and more than three hundred planes are sunk, wrecked or damaged.",
   V("pearl", [I("count", to=20, at=.6, dur=1, fs=80, y=230, post=" SHIPS"), I("count", to=347, at=2.2, dur=1.4, fs=80, y=330, post=" PLANES"), HULL(640, 560, .7)], time="grey", smoke=[200, 1080], focus=640))
sc("And then, someone standing on the Oklahoma's upturned hull hears it. Tapping. From inside.",
   V("pearl", [HULL(640, 560, 1, tap="@Tapping"), SAILOR(520, 470, .55, face="shock"), SAILOR(760, 470, .55, face="look", flip=True)], time="grey", focus=640))
sc("Men are alive in there, in pockets of trapped air, upside down, in the dark. They're banging on the steel with wrenches.",
   V("plain", [R(DARK_ROOM), YOUNG(640, 640, 1.05, face="worry", pose="armsup"), R(WRENCH, 800, 140, .5)], color="#1d2228", fx=["dark"], focus=640))
sc("A civilian worker from the Navy Yard, Julio DeCastro, hears it too. He's a Hawaii-born caulker. He says: we'll get 'em out.",
   V("pearl", [HULL(640, 600, .9), DECASTRO(560, 520, .75, face="stern")], time="grey", bubble={"text": "WE'LL GET 'EM OUT", "x": 820, "y": 220, "at": "@out", "tail": "left"}, badge=["DEC 7, 1941", "USS OKLAHOMA"], focus=600))
sc("He gathers a team and air-powered tools. Using the ship's plans, they choose where to cut. Torches fill the spaces with smoke, so they switch to air hammers.",
   V("pearl", [HULL(640, 600, .9, holes=[-120]), DECASTRO(500, 520, .7, pose="kneel"), BULGO(700, 520, .7, pose="hold")], time="grey", focus=600))
sc("It's slow. Every hole lets trapped air escape, and the water inside rises. One mistake, and they could drown the very men they're trying to save.",
   V("plain", [R(DARK_ROOM), YOUNG(640, 640, 1, face="shock"), I("gauge", x=1000, y=380, s=.9, **{"from": .7, "to": .2})], color="#1d2228", fx=["dark"], focus=640))
sc("Night falls. Nervous gunners fire at shadows all over the harbor. The rescuers lie flat against the hull, and keep going.",
   V("pearl", [HULL(640, 600, .9, holes=[-120, 80]), DECASTRO(560, 530, .7, face="stern", pose="kneel")], time="night", fx=["shake"], shakeAt=1.5, focus=600))

# ---------------- MONDAY ----------------
ch("MONDAY  ·  THE LUCKY BAG", "Monday: The Lucky Bag")
sc("Inside, in a storage room called the Lucky Bag, a nineteen-year-old sailor named Stephen Bower Young is trapped with ten other men.",
   V("plain", [R(DARK_ROOM), YOUNG(520, 640, 1, face="worry", pose="sit"), SAILOR(760, 640, .9, face="sad", pose="sit"), I("count", to=11, at=2.5, dur=.8, fs=80, y=330, post=" MEN")], color="#1d2228", badge=["DEC 8, 1941", "THE LUCKY BAG"], focus=640))
sc("The air is getting thin. The water is rising. They tap out S, O, S with a wrench, over and over, not knowing if anyone hears.",
   V("plain", [R(DARK_ROOM), YOUNG(640, 640, 1.05, face="stern", pose="armsup"), I("text", text="· · ·  – – –  · · ·", fs=60, y=300, c="#e8c14a", at="@S")], color="#1d2228", fx=["dark"], focus=640))
sc("Monday morning. A worker named Joe Bulgo breaks through into the compartment next door, then cuts through the last wall.",
   V("plain", [R(DARK_ROOM), R(SKYLIGHT, from_=0), BULGO(640, 400, .8, face="stern", pose="hold"), YOUNG(640, 680, 1, face="shock")], color="#1d2228", focus=640))
sc("Light. Fresh air. Hands reaching in. Young and the others climb out into the daylight.",
   V("pearl", [HULL(640, 600, .9, holes=[0]), YOUNG(640, 520, .7, face="happy", pose="armsup"), DECASTRO(480, 520, .7, face="happy")], time="day", focus=640))
sc("In all, the rescuers pull thirty-two men out of the Oklahoma alive.",
   V("pearl", [HULL(640, 600, .9, holes=[-120, 0, 80]), I("count", to=32, at=.5, dur=1.2, fs=110, y=220, post=" ALIVE")], time="day", focus=640))
sc("That day, President Roosevelt calls December seventh a date which will live in infamy. America goes to war.",
   V("plain", [I("radioset", x=420, y=620, s=1.2), I("paper", title="U.S. DECLARES WAR", sub="Dec. 8, 1941", at=1.5, rot=3)], color="#3a4450", badge=["DEC 8, 1941", "WASHINGTON"], focus=640))
sc("Across the island, a Japanese officer, Kazuo Sakamaki, washes ashore from his stranded midget sub. He becomes America's first prisoner of the war.",
   V("pearl", [MSUB(560, 600, .6), GI(940, 680, 1, face="stern")], time="day", shore=True, shoreY=610, badge=["DEC 8, 1941", "BELLOWS BEACH"], focus=700))

# ---------------- HOW WE KNOW ----------------
ch("HOW WE KNOW", "How we know")
sc("For sixty years, the Ward's report was hard to prove. Then, in 2002, a research submarine found the midget sub, eleven hundred feet down.",
   V("underwater", [R(SEAFLOOR), MSUB(560, 580, .7, rust=True), R(SUB_LIGHT)], badge=["2002", "1,100 FEET DOWN"], focus=600))
sc("There was a shell hole right at the base of its conning tower, exactly where the Ward's gunners said they hit it.",
   V("underwater", [R(SEAFLOOR), MSUB(640, 480, 1.3, rust=True, hole=True)], focus=600))
sc("The Arizona still lies where she sank, with most of her crew aboard. Every day, up to nine quarts of oil rise to the surface. People call them black tears.",
   V("pearl", [R(MEMORIAL, 640, 520, 1), R(OIL_DROPS)], time="day", badge=["TODAY", "USS ARIZONA"], focus=640))
sc("And the Oklahoma's unknown dead? Starting in 2015, scientists used DNA to give names back to hundreds of them.",
   V("plain", [R(DNA), I("count", to=338, at=1.5, dur=1.5, fs=80, y=600, post=" NAMES")], color="#1d2f4f", badge=["2015-2021", "DNA"], focus=640))

# ---------------- THE ANSWER ----------------
ch("THE ANSWER", "The answer")
sc("So, would you have survived? It depended on where you were at five to eight, on a Sunday morning.",
   V("pearl", ROW(500, .5), time="day", badge=["DEC 7, 1941", "WHO SURVIVED"], focus=640))
sc("If you stayed ashore on Saturday night, you almost certainly did. If you were on deck and got off the ship, your odds were good: most of the Oklahoma's crew got out.",
   V("pearl", [YOU(640, 680, 1.1, face="calm")], time="day", shore=True, shoreY=620, focus=640))
sc("If you went below on the Oklahoma, the odds were far worse. And on the Arizona, they were worst of all.",
   V("plain", [R(HATCH(True), 640, 340, 1.1)], color="#5e666c", fx=["dark"], focus=640))
sc("But some men below decks did survive, because of one sound: a wrench tapping on steel, and a civilian who said: we'll get 'em out.",
   V("pearl", [HULL(640, 600, 1, tap=0), DECASTRO(560, 520, .7, face="calm")], time="dusk", focus=640))
sc("Which choice would you have made? Run below to your battle station, or stay on deck? Tell me in the comments. And subscribe, for a new true story every day.",
   V("deck", [YOU(640, 650, 1.15, face="look")], time="day", bubble={"text": "GO BELOW?", "x": 360, "y": 200, "tail": "right"}, bubble2={"text": "STAY UP?", "x": 920, "y": 200, "at": 2.0, "tail": "left"}, badge=["DEC 7, 1941", "YOUR CHOICE"], focus=640))

# ---------- assemble ----------
def fix_from(v):   # R(..., from_=x) -> "from"
    for it in v["items"]:
        if "from_" in it: it["from"] = it.pop("from_")
    return v
chapters = []; n = 0
for e in S:
    if e[0] == "CH": chapters.append({"title": e[1], "yt_chapter": e[2], "scenes": []}); continue
    t, v = e; chapters[-1]["scenes"].append({"text": t, "v": fix_from(v)}); n += 1
ALL = [s for c in chapters for s in c["scenes"]]
def find(sub): return next(i for i, s in enumerate(ALL) if sub in s["text"])
def B(text, key=None, fx=None, v=None, offset=None):
    d = {"text": text, "prompt": None}
    if offset is not None: d["offset"] = offset
    if key: d["src"] = find(key)
    if v is not None: d["v"] = fix_from(v)
    if fx is not None: d["fx"] = fx
    return d

FS = "Subscribe: a new true story every day"
TAIL = "\n\nAnimated story based on historical accounts."
SUB = "\n\nSubscribe for a new true story every day."
EXIT_DOOR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-150" y="-260" width="300" height="420" fill="#b8322a"/><rect x="-170" y="-280" width="340" height="460" fill="none" stroke-width="10"/>'
             '<rect x="-130" y="-20" width="260" height="34" rx="14" fill="#c9ccd2"/><rect x="-60" y="-250" width="120" height="44" fill="#2e8a4a"/></g><text x="0" y="-218" text-anchor="middle" font-size="30" font-weight="bold" fill="#fff">EXIT</text>')
BOLT_DOOR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-150" y="-260" width="300" height="420" fill="#6b4226"/><path d="M-150 -260 L-90 -240 L-90 180 L-150 160Z" fill="#1a1a1a"/>'
             '<rect x="40" y="-40" width="90" height="26" fill="#9aa0a8"/><rect x="100" y="-56" width="30" height="58" fill="#5e666c"/></g>')
TOYS = ''.join(f'<g transform="translate({x},{y})" stroke="#1a1a1a" stroke-width="4"><rect x="-26" y="-26" width="52" height="52" fill="{c}"/><path d="M-26 0 L26 0 M0 -26 L0 26" stroke="#e8c14a" stroke-width="6"/></g>' for x, y, c in ((380, 420, "#b8322a"), (520, 380, "#2f5d9c"), (660, 430, "#2e8a4a"), (800, 390, "#8a3a8a")))
STAGE = ('<rect width="1280" height="720" fill="#3a2230"/><path d="M0 0 L240 0 Q200 300 260 720 L0 720Z M1280 0 L1040 0 Q1080 300 1020 720 L1280 720Z" fill="#8a1f2a" stroke="#1a1a1a" stroke-width="5"/>'
         '<rect y="560" width="1280" height="160" fill="#6b4226" stroke="#1a1a1a" stroke-width="5"/>')
STAIRS = ('<rect width="1280" height="720" fill="#c8b28a"/>' + ''.join(f'<rect x="{-40 + i * 110}" y="{120 + i * 70}" width="{1400 - i * 110}" height="70" fill="#8a6a44" stroke="#1a1a1a" stroke-width="4"/>' for i in range(9)))
THEATRE = ('<rect width="1280" height="720" fill="#2a1a1a"/><path d="M200 720 L200 260 Q640 120 1080 260 L1080 720Z" fill="#6a2a2a" stroke="#1a1a1a" stroke-width="6"/>'
           '<rect x="380" y="330" width="520" height="300" fill="#1a1010" stroke="#1a1a1a" stroke-width="6"/><text x="640" y="250" text-anchor="middle" font-size="44" font-weight="bold" fill="#e8c14a">IROQUOIS</text>')
LATCH = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-150" y="-260" width="300" height="420" fill="#6b4226"/><rect x="60" y="-60" width="60" height="90" fill="#c9a54a"/><circle cx="90" cy="-20" r="16" fill="#5e666c"/>'
         '<path d="M60 -10 L20 -10" stroke-width="10"/></g><text x="0" y="230" text-anchor="middle" font-size="64" font-weight="bold" fill="#ff6a4a">?</text>')
PUSH_ARROWS = ''.join(f'<path d="M{x} 360 L{x + 120} 360" stroke="#e8c14a" stroke-width="16" stroke-linecap="round"/><path d="M{x + 120} 360 l-30 -26 M{x + 120} 360 l-30 26" stroke="#e8c14a" stroke-width="16" stroke-linecap="round"/>' for x in (120, 260))
BRONZE = lambda x=640, y=560, s=1, lie=False: (f'<g transform="translate({x},{y}) scale({s}) rotate({-80 if lie else 0})" stroke="#1a1a1a" stroke-width="6">'
                                              '<path d="M-14 0 L-20 -200 M14 0 L22 -200" stroke="#5a4a2a" stroke-width="34" stroke-linecap="round"/><path d="M-14 0 L-20 -200 M14 0 L22 -200" stroke="#7a6232" stroke-width="22" stroke-linecap="round"/>'
                                              '<path d="M-60 -200 L60 -200 L50 -360 L-50 -360Z" fill="#7a6232"/><path d="M-50 -350 L-110 -240 M50 -350 L100 -460" stroke="#7a6232" stroke-width="26" stroke-linecap="round"/>'
                                              '<circle cx="0" cy="-410" r="50" fill="#7a6232"/><path d="M-50 -420 Q0 -470 50 -420" fill="#4a3a1a"/><path d="M-30 -400 Q0 -370 30 -400" stroke="#4a3a1a" stroke-width="16" fill="none"/></g>')
SAND = '<path d="M-20 600 Q300 570 640 590 Q960 610 1300 580 L1300 740 L-20 740Z" fill="#d8c48e" stroke="#1a1a1a" stroke-width="5"/>'
ARM_IN_SAND = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-80 0 Q-40 -60 20 -70" stroke="#5a4a2a" stroke-width="44" stroke-linecap="round" fill="none"/><path d="M-80 0 Q-40 -60 20 -70" stroke="#7a6232" stroke-width="32" stroke-linecap="round" fill="none"/>'
               '<circle cx="34" cy="-72" r="20" fill="#7a6232"/></g>')
MUSEUM = '<rect width="1280" height="720" fill="#e6dcc4"/><rect y="600" width="1280" height="120" fill="#b8a678" stroke="#1a1a1a" stroke-width="5"/>'
MAP_IT = ('<rect width="1280" height="720" fill="#2f6f8f"/><path d="M380 40 Q520 120 600 260 Q700 380 820 470 Q900 560 880 640 L940 700 Q1000 640 980 560 Q900 420 760 300 Q640 180 520 40Z" fill="#c9b88a" stroke="#1a1a1a" stroke-width="5"/>'
          '<circle cx="935" cy="600" r="14" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/><text x="700" y="560" font-size="30" font-weight="bold" fill="#f3efe6">RIACE</text><text x="440" y="200" font-size="36" font-weight="bold" fill="#2a2018">ITALY</text>')
shorts = [
 # 0 cut: POV choice (12 minutes)
 {"label": "12 MINUTES", "footer": FS, "rate": "+10%", "title": "You Have 12 Minutes Before Your Battleship Turns Upside Down #Shorts",
  "description": "Pearl Harbor, December 7, 1941: torpedoes hit the USS Oklahoma, and in about twelve minutes she rolls over. Do you go below to your battle station, or stay on deck? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #PearlHarbor #Shorts" + SUB,
  "blocks": [B("rolls over completely.", "About twelve minutes after the first torpedo"),
             B("Pearl Harbor, 1941. You're nineteen, on the battleship Oklahoma. Then planes with red circles fill the sky.", "Then a plane with red circles"),
             B("The alarm sounds. Your battle station is deep below. Do you go down, or stay on deck?", v=V("deck", [YOU(640, 650, 1.15, face="look")], time="day", bubble={"text": "GO BELOW?", "x": 560, "y": 150, "tail": "right"}, bubble2={"text": "STAY UP?", "x": 730, "y": 290, "at": 1.8, "tail": "left"}, focus=640)),
             B("Torpedoes hit. As many as nine. The ship leans so fast the deck becomes a wall.", "The first torpedo hits the Oklahoma."),
             B("The men who stayed on deck could jump. Hundreds below were trapped.", "If you stayed on deck"),
             B("Would you go below? You've got twelve minutes before your ship", "Here's your choice. Run down", offset=1.0)]},
 # 1 standalone (cartoon): push bar, copies "Why Every Revolving Door Has a Normal Door Next to It" (1,044)
 {"label": "PUSH BAR", "title": "Why Every Emergency Exit Has a Push Bar #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "1883, Sunderland: a bolted door at the bottom of a staircase. 1903, Chicago: theatre exits nobody could open. That's why every emergency exit now opens outward with a push bar. Newest full story: {LONG_URL}" + TAIL + " Sources: Wikipedia, Victoria Hall disaster; Wikipedia, Crash bar; Smithsonian Magazine, 183 Children Died in a Stampede for Toys in 1883; Sunderland City Council heritage.\n\n#History #Safety #Shorts" + SUB,
  "blocks": [B("a bar you just push.", v=V("plain", [R(EXIT_DOOR, 640, 400, 1.1), R(PUSH_ARROWS)], color="#3a4450", focus=640)),
             B("1883, England. A children's show ends, and hundreds of kids rush downstairs for free toys.",
               v=V("plain", [R(STAGE), R(TOYS), P("modern", 640, 600, 1, look={"coat": "#3a2a5a"}, pose="armsup")], color="#3a2230", badge=["JUNE 16, 1883", "SUNDERLAND"], focus=640)),
             B("At the bottom, the door opens inward, and it's bolted. Only one child fits through at a time.",
               v=V("plain", [R(BOLT_DOOR, 640, 420, 1.1), I("text", text="BOLTED", fs=56, y=640, c="#ff6a4a", at=1.2)], color="#c8b28a", focus=640)),
             B("Britain starts demanding doors that open outward. Then, in 1903, a Chicago theatre fire kills six hundred people, many at exits nobody could open.",
               v=V("plain", [R(THEATRE), I("count", to=602, at=3.2, dur=1.2, fs=80, y=560)], color="#2a1a1a", badge=["DEC 30, 1903", "CHICAGO"], focus=640)),
             B("So inventors build a latch that pops open when a crowd pushes on it.",
               v=V("plain", [R(EXIT_DOOR, 640, 400, 1.1), I("text", text="PUSH", fs=60, y=560, c="#e8c14a", at=1.0)], color="#3a4450", focus=640)),
             B("That's why every emergency exit opens outward, with",
               v=V("plain", [R(EXIT_DOOR, 640, 400, 1.1), I("text", text="OUTWARD", fs=60, y=120, c="#e8c14a", at=.4)], color="#3a4450", focus=640))]},
 # 2 cut: object/number (radar 53 minutes)
 {"label": "53 MINUTES", "footer": FS, "rate": "+10%", "title": "A Radar Saw Pearl Harbor Coming 53 Minutes Early #Shorts",
  "description": "December 7, 1941, 7:02 AM: two Army privates at the Opana radar site saw the biggest blip of their lives, coming at Oahu. Full story: {LONG_URL}" + TAIL + "\n\n#History #PearlHarbor #Radar #Shorts" + SUB,
  "blocks": [B("to worry about it.", "At seven-oh-two, a shape appears", offset=2.0),
             B("Hawaii, 1941. Seven in the morning. Two Army privates are practicing on a brand-new radar set.", "On a hilltop at the northern tip of Oahu"),
             B("At seven-oh-two, the biggest blip they've ever seen appears. Over a hundred thirty miles out, and closing.", "At seven-oh-two, a shape appears"),
             B("They phone it in. The officer on duty knows American bombers are due from California.", "Elliott calls the information center."),
             B("Fifty-three minutes later, Japanese planes are over Pearl Harbor.", "Then a plane with red circles"),
             B("The blip was the attack. The radar had seen it coming, and the privates were told not", "Tyler knows a flight of American B-17")]},
 # 3 standalone (cartoon): Riace bronzes, copies "Found With a Homemade Tube: A Warship Lost for 333 Years" (722)
 {"label": "RIACE", "title": "Found by a Snorkeler: 2 Bronze Warriors Lost for 2,500 Years #Shorts", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%",
  "description": "August 1972, Riace, Italy: a holidaymaker snorkeling off the beach saw a dark shoulder sticking out of the sand. It was a bronze warrior, and there was a second one. Newest full story: {LONG_URL}" + TAIL + " Sources: Wikipedia, Riace bronzes; World History Encyclopedia, Riace Bronzes; Atlas Obscura, Riace Bronzes.\n\n#History #Archaeology #Italy #Shorts" + SUB,
  "blocks": [B("two bronze warriors, lost for 2,500 years.",
               v=V("plain", [R(MUSEUM), R(BRONZE(555, 620, .8)), R(BRONZE(745, 620, .8))], color="#e6dcc4", focus=650)),
             B("1972, southern Italy. A man from Rome is snorkeling off the beach at Riace.",
               v=V("sea", [P("diver", 640, 620, 1, pose="row")], time="day", horizon=380, badge=["AUG 16, 1972", "RIACE, ITALY"], focus=640)),
             B("A few meters down, a dark shoulder sticks out of the sand. He's afraid it's a body.",
               v=V("underwater", [R(SAND), R(ARM_IN_SAND, 640, 590, 1.4), P("diver", 790, 330, .7, face="shock")], focus=700)),
             B("He touches it. It's metal. Nearby, a knee and a toe. There's a second one.",
               v=V("underwater", [R(SAND), R(ARM_IN_SAND, 480, 590, 1.1), R(ARM_IN_SAND, 820, 600, .9), I("count", to=2, at=1.8, dur=.6, fs=100, y=200)], focus=640)),
             B("Raised with air bags, they're two warriors, almost two meters tall, cast around 450 BC.",
               v=V("underwater", [R(BRONZE(640, 720, .7)), R('<g stroke="#1a1a1a" stroke-width="5"><ellipse cx="640" cy="190" rx="60" ry="80" fill="#e8c14a"/><path d="M640 270 L640 370" stroke-width="6"/></g>')], focus=640)),
             B("Nobody knows which ship lost them. He feared he'd found a body. Instead, he'd found",
               v=V("plain", [R(MAP_IT)], color="#2f6f8f", focus=760))]},
 # 4 cut: parallel person / discovery (the tapping, 32 men)
 {"label": "32 ALIVE", "footer": FS, "rate": "+10%", "title": "Found Alive Inside an Upside-Down Battleship: 32 Men #Shorts",
  "description": "Pearl Harbor, December 1941: the USS Oklahoma capsized with hundreds of men inside. Then someone heard tapping. Civilian worker Julio DeCastro said: we'll get 'em out. Full story: {LONG_URL}" + TAIL + "\n\n#History #PearlHarbor #Rescue #Shorts" + SUB,
  "blocks": [B("tapping on the steel.", "And then, someone standing on the Oklahoma's upturned hull"),
             B("Pearl Harbor, 1941. Torpedoes roll the battleship Oklahoma upside down. Hundreds of men are trapped inside.", "About twelve minutes after the first torpedo"),
             B("A civilian from the Navy Yard, Julio DeCastro, hears the tapping. He says: we'll get 'em out.", "A civilian worker from the Navy Yard"),
             B("Every hole they cut lets air escape and the water rise. They work all night.", "Night falls. Nervous gunners"),
             B("Inside, eleven sailors in a storeroom tap out S, O, S with a wrench.", "The air is getting thin."),
             B("In all, thirty-two men come out alive. It all started when someone heard", "In all, the rescuers pull thirty-two")]},
 # 5 cut: POV (burning oil)
 {"label": "UNDER THE FIRE", "footer": FS, "rate": "+10%", "title": "You Must Swim Under Burning Oil to Survive Pearl Harbor #Shorts",
  "description": "December 7, 1941: you've jumped from your ship into the harbor, and burning oil is spreading toward you. Swim on the surface, or dive under the flames? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #PearlHarbor #Shorts" + SUB,
  "blocks": [B("to push the fire away.", "Some survivors said the trick was this"),
             B("Pearl Harbor, 1941. Your battleship has just rolled over. You're in the water, thick with oil.", "You're in the water now, thick with oil."),
             B("Behind you, the Arizona explodes. A fireball rises hundreds of feet into the air.", "At about six minutes past eight"),
             B("Now the oil on the water is burning, and the flames are coming your way.", "Burning oil spreads across the water", fx=820),
             B("Swim on the surface, or dive under the fire? You can't see where it ends.", "Burning oil spreads across the water", fx=900, offset=2.0),
             B("Survivors said: swim under, and each time you come up for air, splash hard", "Some survivors said the trick was this")]},
]
EP = {
 "slug": "pearl-harbor-1941",
 "title": "24 Hours at Pearl Harbor, 1941",
 "title_yt": "24 Hours at Pearl Harbor, 1941: Would You Have Survived?",
 "description": "December 6 to 8, 1941. You're a 19-year-old sailor on the battleship USS Oklahoma, moored on the outside of Battleship Row. A destroyer fires at a midget submarine at 6:37 AM, a radar sees a giant blip at 7:02, and nobody sounds the alarm. At 7:55 the planes come. Hour by hour, from Saturday night liberty to the tapping inside an upside-down hull, would you have survived Pearl Harbor? Made for the 85th anniversary.\n\n{CHAPTERS}\n\nSources: National Park Service, Pearl Harbor National Memorial (Remembering Pearl Harbor: Minute by Minute; Opana Mobile Radar Site; USS Oklahoma; USS Oklahoma casualties identified); The National WWII Museum (Pearl Harbor fact sheet; The Three Missed Tactical Warnings); Naval History and Heritage Command (Doris Miller biography); Smithsonian Magazine (Julio DeCastro and the Oklahoma rescue); NOAA, Japanese midget submarines at Pearl Harbor; Axios (USS Arizona oil). Where accounts disagree on exact times, the narration says \"about\".\n\nAnimated story based on historical accounts. Narration is AI-generated.\n\n#History #POV #PearlHarbor #WW2",
 "tags": ["pearl harbor", "december 7 1941", "uss oklahoma", "uss arizona", "doris miller", "battleship row", "ww2 history", "85th anniversary", "uss ward", "opana radar", "would you survive", "history", "pov history", "animated history", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "12 MINUTES\nTO GET OUT",
 "thumb_scene": find("She starts to lean, fast."),
 "thumb_t": 4.0, "thumb_dx": 260,
 "title_card": {"after_scene": 4, "lines": ["24 HOURS AT PEARL HARBOR", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
os.makedirs(out, exist_ok=True)
json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
words = sum(len(s["text"].split()) for s in ALL)
print("scenes", n, "words", words)
for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

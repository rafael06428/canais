import json, os, sys, runpy
# 133 Days Alone on a Raft, 1942-43 (Poon Lim). Analyst 2026-12-27 rule 1 ("one person against nature, who lives"; next undated pick: Poon Lim).
# Sources: Wikipedia "Poon Lim" and "SS Benlomond (1922)" (U-172, 23 Nov 1942, 0°30'N 38°45'W, sank in about two minutes, 53 aboard, sole survivor;
# raft supplies, flashlight-spring hook, nail hook, gulls, shark, canvas rain catcher, planes and marker buoy, Brazilian fishermen 5 April 1943, Belém,
# British Empire Medal, US Navy rejected him for flat feet, Senator Magnuson, citizenship 1952, died 1991); Guinness World Records "Longest time adrift at
# sea - alone" (133 days, torpedoed 11:45 a.m., picked up off Salinópolis, walked ashore); Ellesmere Guardian 17 Dec 1943 "Adrift for 130 days"
# (bent-nail hook, flashlight spring, "The food lasted for 55 days"); Today I Found Out "The Man on the Raft" (after Ruthanne Lum McCunn, "Sole Survivor":
# rope tied to his wrist, swims twice a day, seaweed nest for gulls, passing freighter, "I hope no one will ever have to break that record").
# Standalone (Times Square ball): Times Square Alliance "History of New Year's Eve & the Times Square Ball"; Smithsonian Magazine (2024) on the first ball drop.
_HERE = os.path.dirname(os.path.abspath(__file__))
KT = runpy.run_path(os.path.join(_HERE, "2026-12-21-kon-tiki-1947.build.py"), run_name="lib")
P, I, V, at, R, lk, mk, T, K = KT["P"], KT["I"], KT["V"], KT["at"], KT["R"], KT["lk"], KT["mk"], KT["T"], KT["K"]
SEA, PLAIN, SO, FLYF, FINS, CAN, BOOK = KT["SEA"], KT["PLAIN"], KT["SO"], KT["FLYF"], KT["FINS"], KT["CAN"], KT["BOOK"]
GP = runpy.run_path(os.path.join(_HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
MEDAL = GP["MEDAL"]
TAG = lambda a, b=None: [a, b]

# ---------- people ----------
POON = mk("waiter", {"hair": "#1f1a14"})                                   # Poon Lim, second steward, white jacket
PR = mk("modern", {"coat": "#e8e0cc", "hair": "#1f1a14"})                  # Poon Lim on the raft (shirt)
PRT = mk("modern", {"coat": "#b8a878", "hair": "#1f1a14"})                 # later: hessian-sack clothes
MAUL = mk("johnsen", {"hair": "#8a7a6a"})
CREW = mk("tar41", {"capc": "#2a3440", "hair": "#3a2a1c"})
CREW2 = mk("stoker", {})
FISH1 = mk("kaw", {"fur": 0, "coat": "#e8dcc0", "hat": "brim", "hatc": "#d8c898"})
FISH2 = mk("kaw", {"fur": 0, "coat": "#5a8aa0", "hair": "#1f1a14"})
FISH3 = mk("kaw", {"fur": 0, "coat": "#c8623a", "hat": "brim", "hatc": "#e8d8a8"})
DOC = mk("doctor", {})
OLD = mk("modern", {"coat": "#3a4a6a", "hair": "#9a9a9a", "glasses": 1})
READER = mk("modern", {"coat": "#3a5a7a", "hair": "#5a4030"})

# ---------- raw helpers ----------
SEAC = {"day": "#3a8fbf", "dusk": "#4d7fa0", "night": "#1b3352", "storm": "#40606f", "stormnight": "#14263a", "dawn": "#5a7f95", "grey": "#59707c"}
def seac(time="day", storm=0): return SEAC["stormnight" if time == "night" else "storm"] if storm >= 2 else SEAC.get(time, "#3a8fbf")
WAVY = "M-2400 46 " + " ".join("q40 -12 80 0" for _ in range(60))
def BAND(y, time="day", storm=0): return R(f'<path d="{WAVY} L2400 400 L-2400 400Z" fill="{seac(time, storm)}"/><path d="{WAVY}" stroke="#d6eef8" stroke-width="4" fill="none" opacity=".6"/>', 640, y - 46)
STRIPS = ''.join(f'<path d="M{x} -205 l-10 44 l20 0Z" fill="#c87a5a" stroke="#1a1a1a" stroke-width="3"/>' for x in (-150, -122, -94, 94, 122, 150))
def RAFTSVG(canopy=True, water="#3a8fbf", tilt=0, dry=False):
    o = f'<g transform="rotate({tilt})" stroke="#1a1a1a" stroke-width="5">'
    if canopy:
        o += ''.join(f'<path d="M{x} 0 L{x} -235" stroke="#7a5232" stroke-width="10"/>' for x in (-160, 160))
        o += '<path d="M-190 -238 L190 -238 L165 -205 L-165 -205Z" fill="#cdbb8a"/><path d="M-120 -236 L-110 -207 M0 -236 L0 -207 M120 -236 L110 -207" stroke="#a8966a" stroke-width="4"/>'
    o += ''.join(f'<ellipse cx="{x}" cy="34" rx="58" ry="26" fill="#5a6a72"/>' for x in (-110, 110))
    o += '<rect x="-190" y="-8" width="380" height="36" fill="#b8925a"/>' + ''.join(f'<path d="M{x} -6 L{x} 26" stroke="#8a6a3a" stroke-width="4"/>' for x in range(-150, 190, 40))
    o += '<path d="M-200 -10 L200 -10" stroke="#d8b47a" stroke-width="8"/>'
    if dry and canopy: o += STRIPS
    o += '</g>'
    if water: o += f'<path d="{WAVY} L2400 400 L-2400 400Z" fill="{water}"/><path d="{WAVY}" stroke="#d6eef8" stroke-width="4" fill="none" opacity=".6"/>'
    return o
WATER = {"day": "#3a7fa8", "dusk": "#2f5a7a", "night": "#16324a", "grey": "#4a6a7a", "dawn": "#3a6a8a"}
def RAFT(x=640, y=560, s=1, who=None, pose="sit", face="calm", canopy=True, time="day", tilt=0, until=None, look=None, storm=0, dry=False, **pk):
    items = []
    if who is not None:
        items.append(who(x, y - (56 if pose == "sleep" else 6) * s, .78 * s, face=face, pose=pose, **pk))
    r = R(RAFTSVG(canopy, seac(time, storm), 0, dry), x, y, s)
    items.append(r)
    return items
def RSEA(who=None, x=640, y=560, s=1, pose="sit", face="calm", canopy=True, extra=(), front=(), time="day", tilt=0, dry=False, **kw):
    return SEA(list(extra) + RAFT(x, y, s, who, pose, face, canopy, time, 0, storm=kw.get("storm", 0), dry=dry) + list(front), time=time, **kw)
def RR(x, y, s, time="day", canopy=True, storm=0, water=True): return R(RAFTSVG(canopy, seac(time, storm) if water else None), x, y, s)
def SWIM(x, y=640, s=.8, face="worry", pose="armsup", time="day", storm=0, coat="#f3efe6"):
    return [P("modern", x, y + 120 * s, s, face=face, pose=pose, look={"coat": coat, "hair": "#1f1a14"}), BAND(y - 40 * s, time, storm)]

def MAPA(stage=0, label=True):
    lab = lambda x, y, t, fs=28, c="#f3efe6": f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="7" paint-order="stroke">{t}</text>'
    o = ('<rect width="1280" height="720" fill="#2f6a92"/>'
         '<path d="M-20 250 L60 255 L140 280 L220 300 L290 330 L330 360 L380 372 L430 400 L470 440 L500 480 L520 540 L500 600 L470 660 L440 740 L-20 740Z" fill="#7ab06a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M1300 160 L1190 180 L1110 220 L1080 280 L1100 340 L1150 380 L1170 440 L1180 520 L1210 620 L1240 740 L1300 740Z" fill="#c9b07a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M-20 330 L1300 330" stroke="#9fd4ef" stroke-width="3" stroke-dasharray="14 10"/>'
         + lab(640, 120, "ATLANTIC OCEAN", 36, "#9fd4ef") + lab(200, 520, "BRAZIL", 32) + lab(1190, 300, "AFRICA", 28) + lab(980, 318, "EQUATOR", 20, "#9fd4ef"))
    o += '<circle cx="330" cy="352" r="10" fill="#e8c14a" stroke="#1a1a1a" stroke-width="3"/>' + lab(300, 402, "BELÉM", 22)
    if stage >= 1:
        o += '<g stroke="#b8322a" stroke-width="10" stroke-linecap="round"><path d="M770 290 L800 320 M800 290 L770 320"/></g>' + lab(790, 270, "NOV 23, 1942", 22, "#e8c14a")
    if stage >= 2:
        o += '<path d="M770 310 Q640 250 520 300 Q420 340 360 340" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="18 12"/><circle cx="360" cy="340" r="12" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4"/>'
        o += lab(560, 250, "750 MILES", 26, "#e8c14a")
    return o
TORCH = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-150" y="-40" width="230" height="80" rx="14" fill="#6a7a6a"/><path d="M80 -52 L150 -70 L150 70 L80 52Z" fill="#8a9a8a"/>'
         '<ellipse cx="150" cy="0" rx="16" ry="70" fill="#f3e9a8"/><rect x="-40" y="-52" width="36" height="16" rx="4" fill="#b8322a"/></g>')
SPRING = '<g stroke="#c8ccd2" stroke-width="8" fill="none">' + ''.join(f'<path d="M{-120 + i * 24} 40 Q{-108 + i * 24} -50 {-96 + i * 24} 40"/>' for i in range(10)) + '</g><g stroke="#1a1a1a" stroke-width="2" fill="none" opacity=".5">' + ''.join(f'<path d="M{-120 + i * 24} 40 Q{-108 + i * 24} -50 {-96 + i * 24} 40"/>' for i in range(10)) + '</g>'
HOOK = '<path d="M0 -150 L0 40 Q0 100 -50 100 Q-100 100 -100 50 L-80 30" stroke="#c8ccd2" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0 -150 L0 40 Q0 100 -50 100 Q-100 100 -100 50 L-80 30" stroke="#1a1a1a" stroke-width="3" fill="none" opacity=".6"/><path d="M0 -150 Q60 -260 20 -360" stroke="#c8b890" stroke-width="6" fill="none"/>'
NAIL = '<g stroke="#1a1a1a" stroke-width="4"><rect x="-150" y="-10" width="280" height="20" fill="#8a8e94"/><rect x="-170" y="-30" width="24" height="60" rx="4" fill="#9a9ea4"/><path d="M130 -10 L170 0 L130 10Z" fill="#8a8e94"/></g>'
PLANKS = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<rect x="-400" y="{-150 + i * 75}" width="800" height="75" fill="{["#b8925a", "#a88450", "#c09a62", "#b08a56"][i % 4]}"/>' for i in range(4)) + '</g>'
BISC = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-100" width="240" height="160" rx="10" fill="#c8b06a"/><rect x="-120" y="-120" width="240" height="30" rx="8" fill="#b89a50"/>'
        '<text y="-10" text-anchor="middle" font-size="30" font-weight="bold" fill="#3a2a1c" stroke="none">BISCUITS</text></g>')
CHOC = '<g stroke="#1a1a1a" stroke-width="4"><rect x="-80" y="-34" width="160" height="68" fill="#6a3a22"/>' + ''.join(f'<path d="M{x} -34 L{x} 34" stroke="#4a2414"/>' for x in (-40, 0, 40)) + '<path d="M-80 0 L80 0" stroke="#4a2414"/></g>'
FLARE = '<g stroke="#1a1a1a" stroke-width="4"><rect x="-16" y="-90" width="32" height="140" rx="6" fill="#c8382a"/><rect x="-16" y="-90" width="32" height="22" fill="#e8c14a"/></g>'
SUPPLIES = at(CAN("WATER"), -300, 60, 1) + at(BISC, -60, 40, .9) + at(CHOC, 170, 10, .9) + at(FLARE, 330, 20, 1) + at(TORCH, 100, -130, .7)
GULLRAW = ('<g stroke="#1a1a1a" stroke-width="4"><ellipse cx="0" cy="0" rx="60" ry="26" fill="#f3efe6"/><circle cx="52" cy="-22" r="20" fill="#f3efe6"/><path d="M70 -24 L100 -18 L70 -14Z" fill="#e8c14a"/>'
           '<circle cx="58" cy="-26" r="4" fill="#1a1a1a"/><path d="M-30 -10 Q0 -60 40 -14Z" fill="#c8ccd2"/><path d="M-60 0 L-96 -10 L-90 14Z" fill="#c8ccd2"/></g>')
NEST = '<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{-90 + i * 20} 0 Q{-80 + i * 20} -30 {-60 + i * 20} -6" stroke="#6a7a2a" stroke-width="8" fill="none"/>' for i in range(9)) + '<ellipse cx="0" cy="10" rx="110" ry="22" fill="#7a8a3a"/></g>'
DRYLINE = '<path d="M-260 -10 Q0 30 260 -10" stroke="#c8b890" stroke-width="5" fill="none"/>' + ''.join(f'<path d="M{x} {6 + abs(x) * -.06 + 10} l-12 40 l24 0Z" fill="#c87a5a" stroke="#1a1a1a" stroke-width="3"/>' for x in (-180, -100, -20, 60, 140, 200))
SHARK = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 0 Q-120 -60 120 -40 Q220 -30 260 0 Q220 30 120 34 Q-120 50 -260 0Z" fill="#6a7a8a"/><path d="M-60 -50 Q-20 -130 40 -44Z" fill="#6a7a8a"/>'
         '<path d="M-250 0 L-330 -60 L-300 0 L-330 50Z" fill="#6a7a8a"/><path d="M40 30 Q60 70 100 70 Q80 40 90 28Z" fill="#5a6a7a"/><path d="M-200 20 Q0 40 200 18" stroke="#c8ccd2" stroke-width="6" fill="none"/>'
         '<circle cx="190" cy="-10" r="7" fill="#1a1a1a"/><path d="M150 -20 L150 10 M135 -20 L135 10 M120 -18 L120 10" stroke-width="3"/></g>')
CANVAS = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-170 -40 Q0 60 170 -40 L150 40 Q0 120 -150 40Z" fill="#cdbb8a"/><ellipse cx="0" cy="30" rx="110" ry="26" fill="#7ab0d8"/></g>'
DROPS = ''.join(f'<path d="M{x} {y} q-8 16 0 22 q8 -6 0 -22Z" fill="#9fd4ef" stroke="#1a1a1a" stroke-width="2"/>' for x, y in ((-260, -300), (-120, -380), (20, -280), (180, -360), (300, -300), (-200, -180), (100, -200), (240, -160)))
BUOY = '<g stroke="#1a1a1a" stroke-width="4"><path d="M-30 0 L30 0 L20 -60 L-20 -60Z" fill="#e8c14a"/><path d="M0 -60 L0 -110" stroke-width="5"/><path d="M0 -110 L40 -96 L0 -84Z" fill="#c8382a"/></g>'
def FBOAT(n=3, sail=True):
    o = '<g stroke="#1a1a1a" stroke-width="5">'
    if sail: o += '<path d="M-10 -10 L-10 -330" stroke="#6b4a2a" stroke-width="9"/><path d="M-4 -320 Q140 -170 170 -30 L-4 -30Z" fill="#e8dcc0"/><path d="M-16 -300 Q-120 -170 -140 -40 L-16 -40Z" fill="#d8c8a0"/>'
    for i in range(n):
        px = -120 + i * 110
        o += f'<g transform="translate({px},-20)"><path d="M-22 0 Q-20 -54 0 -56 Q20 -54 22 0Z" fill="{["#e8dcc0", "#5a8aa0", "#c8623a"][i % 3]}" stroke-width="3"/><circle cy="-74" r="20" fill="#c08a5a" stroke-width="3"/><path d="M-26 -84 L26 -84 L16 -100 L-16 -100Z" fill="#d8c898" stroke-width="3"/></g>'
    o += '<path d="M-220 -20 L220 -20 Q250 -24 260 -50 L240 20 Q0 34 -210 20 Q-240 0 -220 -20Z" fill="#6a8a5a"/><path d="M-200 -2 L230 -2" stroke="#e8dcc0" stroke-width="6"/></g>'
    return o
MANUAL = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-160" width="240" height="320" fill="#2f4a3a"/><rect x="-100" y="-140" width="200" height="280" fill="none" stroke="#e8c14a" stroke-width="4"/>'
          '<text y="-70" text-anchor="middle" font-size="32" font-weight="bold" fill="#e8c14a" stroke="none">SURVIVAL</text><text y="-30" text-anchor="middle" font-size="32" font-weight="bold" fill="#e8c14a" stroke="none">AT SEA</text>'
          '<path d="M-60 40 L60 40 M-60 70 L60 70 M-60 100 L40 100" stroke="#e8e0c8" stroke-width="5"/></g>')
SOLE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-160" width="240" height="320" fill="#8a2a22"/><rect x="-100" y="-140" width="200" height="280" fill="none" stroke="#e8c14a" stroke-width="4"/>'
        '<text y="-50" text-anchor="middle" font-size="34" font-weight="bold" fill="#e8c14a" stroke="none">SOLE</text><text y="-10" text-anchor="middle" font-size="34" font-weight="bold" fill="#e8c14a" stroke="none">SURVIVOR</text></g>')
FEET = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<path d="M{x} 0 Q{x - 10} -120 {x + 20} -150 Q{x + 60} -150 {x + 60} -100 Q{x + 66} -20 {x + 60} 0 Z" fill="#e0b088"/>' for x in (-90, 30)) + '</g>'
STAMP = ('<g transform="rotate(-8)" stroke="#b8322a" stroke-width="7" fill="none"><rect x="-200" y="-60" width="400" height="120" rx="12"/>'
         '<text y="20" text-anchor="middle" font-size="54" font-weight="bold" fill="#b8322a" stroke="none">REJECTED</text></g>')
WATCH = GP.get("WATCH") or ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-40" y="-150" width="80" height="300" rx="10" fill="#6a4a2a"/><circle r="80" fill="#e8c14a"/><circle r="64" fill="#f3efe6"/><path d="M0 0 L0 -44 M0 0 L30 10" stroke-width="6"/></g>')
SUNS = lambda: I("raw", svg='<circle cx="1040" cy="150" r="60" fill="#ffe08a" stroke="#1a1a1a" stroke-width="5"/>')

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ================= INTRO =================
ch("", "Intro")
sc("A hundred and thirty-three days from now, three fishermen off the coast of Brazil will find a man on a tiny wooden raft. Alone.",
   RSEA(PR, x=640, s=1, face="sad", pose="sit", time="dawn", badge=TAG("APRIL 5, 1943", "OFF BRAZIL"), focus=640))
sc("He's been drifting since November. His ship is gone. Everyone he sailed with is gone.",
   SEA([I("ship", x=640, y=470, s=.55, cargo=True, hullc="#4a5258", name="BENLOMOND")], time="grey", storm=1, focus=640))
sc("Remember one thing. A flashlight spring. It'll matter more than anything else on that raft.",
   PLAIN([R(TORCH, 640, 300, 1.2), R(SPRING, 640, 520, 1.1, **{"from": 1.2})], "#2a3440", focus=640))
sc("Now imagine you're him. Every choice he faced, you'll face. And by the end, you'll know whether you would have survived.",
   RSEA(PR, x=640, s=1.25, face="look", pose="sit", focus=640))

# ================= 1942 THE STEWARD =================
ch("1942  ·  THE STEWARD", "1942: The steward")
sc("Your name is Poon Lim. You're twenty-four, from Hainan, an island in the south of China.",
   PLAIN([POON(640, 660, 1.25, face="calm"), T("POON LIM", fs=60, y=150, at=.6, c="#e8c14a")], "#3a4a5a", badge=TAG("1942", "AGE 24"), focus=640))
sc("Your family sent you to Hong Kong as a teenager, to learn a trade at sea.",
   V("harbor", [POON(640, 650, 1.05, face="happy", pose="walk")], castle=False, time="day", badge=TAG("1936", "HONG KONG"), focus=640))
sc("Now you're a steward on a British cargo ship, the Benlomond. You serve the meals, carry the tea, and make the officers' beds.",
   V("saloon", [POON(640, 650, 1.1, face="calm", pose="idle")], time="day", badge=TAG("NOVEMBER 1942", "SS BENLOMOND"), focus=640))
sc("There's a war on. German submarines hunt ships all over the Atlantic.",
   SEA([I("uboat", x=640, y=520, s=.8, peri=True, waterY=540)], time="grey", focus=640))
sc("Most ships cross in convoys, guarded by warships. The Benlomond sails alone.",
   SEA([I("ship", x=640, y=480, s=.55, cargo=True, hullc="#4a5258", name="BENLOMOND")], time="day", focus=640))
sc("She left Cape Town in early November. She's heading west, across the South Atlantic, toward South America, and then New York.",
   PLAIN([R(MAPA(0), 0, 0, 1)], "#2f6a92", focus=640))
sc("There are fifty-three men on board. Captain John Maul, his officers, the crew, and eight gunners.",
   V("cdeck", [MAUL(420, 650, 1.05, face="stern"), CREW(640, 650, 1.05, face="calm"), POON(860, 650, 1.05, face="calm")], time="day", focus=640))
sc("And one thing about you matters more than it should. You're not a strong swimmer.",
   PLAIN([POON(640, 660, 1.2, face="worry"), T("CAN'T REALLY SWIM", fs=50, y=150, at="@swimmer", c="#e8c14a")], "#2a3440", focus=640))
sc("Your first choice. The life jacket in your cabin is bulky and hot. Do you keep it close, or leave it on the hook?",
   V("below", [POON(640, 650, 1.15, face="worry")], time="day", bubble={"text": "KEEP IT?", "x": 520, "y": 160}, bubble2={"text": "LEAVE IT?", "x": 780, "y": 290, "at": "@leave", "tail": "right"}, focus=640))

# ================= NOV 23 · TWO MINUTES =================
ch("NOV 23, 1942  ·  TWO MINUTES", "Nov 23, 1942: Two minutes")
sc("November twenty-third, 1942. Late morning, by your own account, somewhere north of the equator.",
   SEA([I("ship", x=640, y=480, s=.55, cargo=True, hullc="#4a5258", name="BENLOMOND")], time="day", badge=TAG("NOV 23, 1942", "LATE MORNING"), focus=640))
sc("A submarine, U-one-seventy-two, has been watching. It fires two torpedoes.",
   SEA([I("uboat", x=360, y=540, s=.5, peri=True, waterY=555), I("wake", x0=420, y0=570, x1=1000, y1=520, at=1, dur=3)], time="day", focus=640))
sc("The explosions throw you off your feet. The ship's boilers burst.",
   V("below", [POON(640, 650, 1.1, face="shock", pose="armsup")], time="day", fx=["shake"], shakeAt=.2, focus=640))
sc("You grab your life jacket, and run for the deck.",
   V("cdeck", [POON(640, 650, 1.15, face="shock", pose="run")], time="day", storm=1, fx=["smoke"], focus=640))
sc("The Benlomond is going down. Fast. In about two minutes, she's gone.",
   SEA([I("ship", x=640, y=480, s=.55, cargo=True, hullc="#4a5258", name="BENLOMOND", sink=1, sinkAt=.5, fire=1, fireAt=0)], time="day", storm=1, focus=640))
sc("You're in the water. The sea is warm. The life jacket holds you up.",
   SEA([I("debris", x=640, y=560)] + SWIM(640, 600, .9, face="shock", storm=1), time="day", storm=1, focus=640))
sc("Then the submarine surfaces. Its crew looks at the men in the water. And it sails away.",
   SEA([I("uboat", x=760, y=520, s=.7, men=3, dx=400, dxDur=8, waterY=540)], time="day", focus=640))
sc("Captain Maul, and fifty-one other men, are never seen again. You will be the only survivor.",
   PLAIN([I("count", to=1, post=" OF 53", at=.3, dur=.8, fs=110, y=320), T("SURVIVED", fs=60, y=450, at="@survivor", c="#e8c14a")], "#1e2a3a", focus=640))
sc("For two hours, you paddle and float. Then, on top of a wave, you see it. A raft.",
   SEA([RR(1000, 520, .5, canopy=False)] + SWIM(420, 600, .8), time="day", focus=720))
sc("Eight feet square. Wooden boards, lashed on top of floats. You haul yourself up onto it.",
   RSEA(PR, x=640, s=1.1, face="worry", pose="cling", canopy=False, focus=640))

# ================= DAY 1 · THE RAFT =================
ch("DAY 1  ·  THE RAFT", "Day 1: The raft")
sc("Under the boards there's a locker. You open it, and count what you have.",
   PLAIN([R(PLANKS, 640, 420, 1), PR(640, 640, 1.1, face="look", pose="kneel")], "#22303a", badge=TAG("NOV 23, 1942", "DAY 1"), focus=640))
sc("About ten gallons of water. Tins of hard biscuits. Some chocolate, some sugar, a bottle of lime juice.",
   PLAIN([R(SUPPLIES, 640, 420, 1)], "#2a3440", focus=640))
sc("A few flares, two smoke pots, and a flashlight.",
   PLAIN([R(FLARE, 470, 420, 1.3), R(FLARE, 560, 420, 1.3), R(TORCH, 820, 380, .9)], "#2a3440", focus=640))
sc("Rescue will come soon, you think. Ships pass this way. Maybe a week.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", canopy=False, bubble={"text": "A WEEK?", "x": 640, "y": 170, "at": 1.4}, focus=640))
sc("Your choice. Do you eat and drink as much as you need now, while you're strong? Or ration it, like rescue might never come?",
   RSEA(PR, x=640, s=1.2, face="worry", pose="sit", canopy=False, bubble={"text": "DRINK NOW?", "x": 520, "y": 160}, bubble2={"text": "RATION?", "x": 780, "y": 290, "at": "@ration", "tail": "right"}, focus=640))
sc("You ration it. A few swallows of water in the morning, a few at night. Two biscuits a day.",
   PLAIN([R(CAN("WATER"), 480, 520, 1.1), R(BISC, 820, 480, .8), T("A FEW SWALLOWS", fs=46, y=140, at=.4, c="#e8c14a")], "#2a3440", focus=640))
sc("You tie a canvas sheet to the corner poles, so there's shade from the sun.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", time="day", extra=[SUNS()], focus=640))
sc("The sun is the real enemy. Your skin burns and your lips crack. In the hottest hours, you lie still under the canvas, and wait.",
   RSEA(PR, x=640, s=1.15, face="sad", pose="sleep", time="day", extra=[SUNS()], focus=640))
sc("And you tie a rope from your wrist to the raft. If a wave throws you off in your sleep, you won't lose it.",
   RSEA(PR, x=640, s=1.2, face="sleep", pose="sleep", time="night", front=[R('<path d="M-60 -40 Q0 20 80 0" stroke="#c8b890" stroke-width="6" fill="none"/>', 640, 545, 1)], focus=640))
sc("To keep your body strong, you swim around the raft twice a day. But always with one eye out for fins.",
   SEA([RR(820, 560, .8), R(FINS((-60,)), 140, 600, .6)] + SWIM(400, 600, .7, face="look", pose="row", coat="#e8e0cc"), time="day", focus=520))

# ================= DECEMBER · SHIPS THAT PASS =================
ch("DECEMBER  ·  SHIPS THAT PASS", "December: Ships that pass")
sc("A week goes by. Then two. Then a month. No rescue.",
   PLAIN([I("count", to=30, post=" DAYS", at=.3, dur=1.6, fs=110, y=330)], "#1e2a3a", badge=TAG("DECEMBER 1942", "DAY 30"), focus=640))
sc("One day, smoke on the horizon. A freighter. It's coming closer.",
   SEA([I("ship", x=1000, y=470, s=.3, cargo=True, hullc="#5e666c"), RR(420, 570, .7)], time="day", focus=640))
sc("You wave your shirt. You light a flare. The men on deck see you.",
   RSEA(PR, x=520, s=1, face="happy", pose="wave", extra=[I("ship", x=1050, y=470, s=.3, cargo=True, hullc="#5e666c")], bubble={"text": "HERE!", "x": 520, "y": 170, "at": .6}, focus=640))
sc("And the ship turns away. Poon Lim later said he believed it was because he was Chinese.",
   SEA([I("ship", x=1000, y=470, s=.3, cargo=True, hullc="#5e666c", dx=300, dxDur=6), RR(420, 570, .7, time="dusk")], time="dusk", focus=640))
sc("Others think the crew feared a trap. U-boats sometimes used bait. Either way, it's gone.",
   PLAIN([T("A TRAP?", fs=80, y=330, at=.3, c="#e8c14a")], "#22303a", focus=640))
sc("Christmas comes, and goes. You spend it alone, on eight feet of wood, in the middle of the ocean.",
   RSEA(PR, x=640, s=1.15, face="sad", pose="sit", time="night", badge=TAG("DEC 25, 1942", "DAY 33"), focus=640))
sc("The food is running out. The water too. You'll have to find more, or die out here.",
   PLAIN([R(CAN("WATER"), 640, 540, 1.3), T("ALMOST EMPTY", fs=56, y=150, at=.8, c="#e8c14a")], "#2a3440", focus=640))

# ================= JANUARY · THE SPRING =================
ch("JANUARY  ·  THE SPRING", "January: The spring")
sc("Fish swim in the shade under the raft. Dozens of them. But you have no hook.",
   V("underwater", [R(RAFTSVG(False, None), 640, 150, 1)] + [R(f'<g transform="translate({x},{y})"><path d="M-30 0 Q0 -20 30 0 Q0 20 -30 0Z M-30 0 L-46 -12 L-46 12Z" fill="#8ab0c8" stroke="#1a1a1a" stroke-width="3"/></g>') for x, y in ((420, 330), (560, 380), (700, 340), (840, 400), (500, 450), (760, 470))], focus=640))
sc("Then you look at the flashlight. Inside it, there's a spring.",
   PLAIN([R(TORCH, 640, 320, 1.3), T("THE SPRING", fs=56, y=560, at="@spring", c="#e8c14a")], "#2a3440", badge=TAG("JANUARY 1943", "DAY 50"), focus=640))
sc("You take it apart. You straighten the wire, and bend it, slowly, into a hook.",
   PLAIN([R(SPRING, 640, 300, 1.2, until=2.6), R(HOOK, 640, 400, 1.1, **{"from": 2.6})], "#2a3440", focus=640))
sc("For a line, you unravel the rope from the raft, strand by strand. For bait, you chew a little biscuit into paste.",
   RSEA(PR, x=640, s=1.2, face="look", pose="idle", focus=640))
sc("You drop it over the side. And you wait.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", front=[R('<path d="M0 0 L60 110" stroke="#c8b890" stroke-width="4"/>', 700, 520, 1)], focus=640))
sc("A tug. You pull up a small fish. Your first fresh food in weeks.",
   RSEA(PR, x=640, s=1.2, face="happy", pose="cheer", bubble={"text": "A FISH!", "x": 640, "y": 170, "at": .6}, focus=640))
sc("The spring hook is weak. So you work a nail loose from the boards, and bend it into a stronger one.",
   PLAIN([R(NAIL, 640, 330, 1.3), T("A NAIL", fs=60, y=540, at="@nail", c="#e8c14a")], "#2a3440", focus=640))
sc("You cut a knife from the lid of a food tin. You slice the fish, and hang the strips on a line to dry in the sun.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", dry=True, focus=640))
sc("By mid-January, the biscuits are gone. About fifty-five days of food, stretched as far as it would go.",
   PLAIN([R(BISC, 640, 400, 1.1), T("EMPTY", fs=70, y=150, at=1.2, c="#e8c14a")], "#2a3440", focus=640))
sc("Your choice. Sea water is all around you. The thirst is unbearable. Do you take one small sip?",
   RSEA(PR, x=640, s=1.2, face="worry", pose="sit", time="day", bubble={"text": "ONE SIP?", "x": 520, "y": 160}, bubble2={"text": "NEVER?", "x": 780, "y": 290, "at": "@sip", "tail": "right"}, focus=640))
sc("You don't. Salt water only makes the thirst worse. Instead, you wait for the sky.",
   PLAIN([T("NEVER", fs=90, y=320, at=.3, c="#e8c14a"), T("SALT WATER", fs=50, y=430, at=.9)], "#22303a", focus=640))
sc("When rain comes, you spread the canvas cover of your life jacket, and catch every drop.",
   PLAIN([R(CANVAS, 640, 470, 1.4), R(DROPS, 640, 470, 1)], "#4a5a6a", fx=["rain"], focus=640))

# ================= FEBRUARY · THE BIRDS =================
ch("FEBRUARY  ·  THE BIRDS", "February: The birds")
sc("The fish strips drying on your line attract something new. Seabirds.",
   RSEA(PR, x=640, s=1, face="look", pose="sit", dry=True, extra=[I("pigeon", x=200, y=200, fly=True, dx=500, dur=6, c="#f3efe6", hc="#f3efe6", wc="#e8e4da", s=.7)], badge=TAG("FEBRUARY 1943", "DAY 75"), focus=640))
sc("You build a nest out of seaweed, put a little rotting fish in it, and lie very still.",
   PLAIN([R(NEST, 640, 470, 1.4), T("A TRAP", fs=56, y=150, at=1.2, c="#e8c14a")], "#2a4a5a", focus=640))
sc("A gull lands. And you grab it.",
   RSEA(PR, x=640, s=1.2, face="shock", pose="armsup", extra=[I("pigeon", x=760, y=420, s=.8, c="#f3efe6", hc="#f3efe6", wc="#e8e4da", until=1.2)], focus=640))
sc("You dry the meat in the sun, salted with sea water. Like jerky. Nothing on the raft goes to waste.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", dry=True, focus=640))
sc("One day, a plane. American. It circles low over the raft. They've seen you.",
   SEA([I("plane", x=300, y=220, s=.6, mariner=True, dx=600, dxDur=8), RR(640, 580, .7)], time="day", badge=TAG("1943", "U.S. NAVY PATROL"), focus=640))
sc("It drops a marker buoy in the water near you. You wave until your arms ache.",
   RSEA(PR, x=520, s=1, face="happy", pose="wave", front=[R(BUOY, 900, 590, 1)], bubble={"text": "THEY SAW ME!", "x": 520, "y": 170, "at": .8}, focus=640))
sc("Then a storm rolls in. For hours, the wind and waves push you far from the buoy.",
   RSEA(PR, x=640, s=1, face="worry", pose="cling", time="grey", storm=3, fx=["rain"], focus=640))
sc("Waves break over the boards. You hold the rope with both hands, and hope the lashings hold.",
   RSEA(PR, x=640, s=1.1, face="worry", pose="cling", time="grey", storm=3, fx=["rain", "spray"], focus=640))
sc("When it's over, the sea is empty. Whoever came looking, found only water.",
   SEA([R(BUOY, 640, 600, .8)], time="dusk", focus=640))
sc("You're not the only one out here. Three weeks before your ship went down, another U-boat sank the Dutch ship Zaandam, off Brazil.",
   SEA([I("ship", x=640, y=480, s=.5, cargo=True, hullc="#3a4a3a", name="ZAANDAM")], time="grey", badge=TAG("NOV 2, 1942", "OFF BRAZIL"), focus=640))
sc("Five men end up on one of its rafts. Among them, a young American navy gunner named Basil Izzi.",
   SEA([I("raft", x=640, y=600, s=.9, n=5, carley=True)], time="day", focus=640))
sc("They catch fish and birds and rain, just like you. Two of the five don't make it.",
   PLAIN([I("count", to=3, post=" OF 5", at=.3, dur=.8, fs=110, y=330)], "#1e2a3a", focus=640))
sc("On January twenty-fourth, 1943, after eighty-three days, a U.S. Navy patrol boat finds the last three. Izzi weighs about eighty-five pounds.",
   SEA([I("ship", x=860, y=480, s=.4, cargo=True, hullc="#6a7278"), I("raft", x=380, y=600, s=.7, n=3, carley=True)], time="day", badge=TAG("JAN 24, 1943", "DAY 83"), focus=640))
sc("Eighty-three days. That was the record. And somewhere out there, you're still drifting.",
   RSEA(PR, x=640, s=1.1, face="sad", pose="sit", time="dusk", focus=640))
sc("Later, you see another raft in the distance, with four or five men on it. You can't reach them. You never learn who they were.",
   SEA([I("raft", x=1000, y=520, s=.35, n=4, carley=True), R(RAFTSVG(True), 420, 610, .7)], time="day", focus=700))

# ================= MARCH · THE SHARK =================
ch("MARCH  ·  THE SHARK", "March: The shark")
sc("The blood from your fish draws sharks. They circle the raft. Sometimes they bump it from below.",
   SEA([RR(640, 560, .9), R(FINS((-420, 360, 520)), 640, 610, .9)], time="day", shakeAt=2, badge=TAG("MARCH 1943", "DAY 100"), focus=640))
sc("You stop swimming. And then you have an idea. A shark is a lot of food.",
   RSEA(PR, x=640, s=1.2, face="stern", pose="sit", bubble={"text": "FOOD.", "x": 640, "y": 170, "at": "@idea"}, focus=640))
sc("Your choice. Leave the sharks alone and hope they lose interest? Or try to catch one, on a raft eight feet wide?",
   RSEA(PR, x=640, s=1.2, face="worry", pose="sit", bubble={"text": "LEAVE IT?", "x": 520, "y": 160}, bubble2={"text": "CATCH IT?", "x": 780, "y": 290, "at": "@catch", "tail": "right"}, focus=640))
sc("You bait the nail hook with what's left of a bird. You wrap the line around your hands, with the life jacket cover for padding.",
   PLAIN([R(HOOK, 640, 380, 1.1), T("BAITED", fs=56, y=150, at=1.4, c="#e8c14a")], "#2a3440", focus=640))
sc("A small shark takes it. It nearly pulls you into the sea.",
   SEA([PR(480, 555, .62, face="shock", pose="cling"), RR(480, 560, .8, storm=1), R(SHARK, 900, 640, .7)], time="day", storm=1, shakeAt=.6, focus=700))
sc("You haul it onto the boards. It fights, snapping and thrashing. You hit it with the half-filled water jug until it stops.",
   RSEA(PR, x=560, s=1.1, face="stern", pose="armsup", front=[R(SHARK, 720, 545, .3)], shakeAt=1, focus=680))
sc("You've caught a shark. A steward who couldn't really swim, on a raft in the middle of the Atlantic.",
   PLAIN([R(SHARK, 640, 380, 1.3), T("SHARK: 0", fs=50, y=150, at=1.2, c="#e8c14a"), T("POON LIM: 1", fs=50, y=600, at=2.2, c="#7ad08a")], "#2a6a8f", focus=640))
sc("You drink the liquid from its liver, and dry the fins in the sun. It's food for days.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", dry=True, focus=640))
sc("By now, your clothes are rags. You make a kind of skirt from an old sack.",
   RSEA(PRT, x=640, s=1.2, face="calm", pose="sit", focus=640))

# ================= APRIL · DAY 133 =================
ch("APRIL 5, 1943  ·  DAY 133", "April 5, 1943: Day 133")
sc("Something is changing. The water under the raft turns lighter, greener. There are more birds every day.",
   SEA([R(RAFTSVG(True, "#4a9a8a"), 640, 560, .9), I("pigeon", x=200, y=180, fly=True, dx=600, dur=7, c="#f3efe6", hc="#f3efe6", wc="#e8e4da", s=.6), I("pigeon", x=400, y=120, fly=True, dx=500, dur=7, c="#f3efe6", hc="#f3efe6", wc="#e8e4da", s=.5)], time="day", badge=TAG("APRIL 1943", "DAY 130"), focus=640))
sc("Without knowing it, you've drifted seven hundred and fifty miles west, to the mouth of the Amazon. Its fresh water pours far out to sea.",
   PLAIN([R(MAPA(2), 0, 0, 1)], "#2f6a92", focus=640))
sc("April fifth, 1943. A sail, on the horizon. A small fishing boat.",
   SEA([R(FBOAT(3), 1000, 560, .45), R(RAFTSVG(True), 420, 610, .7)], time="day", badge=TAG("APRIL 5, 1943", "DAY 133"), focus=700))
sc("Your last choice. You're weak and burned by the sun. Do you wave, and risk another boat turning away? Or save your strength?",
   RSEA(PRT, x=640, s=1.2, face="worry", pose="sit", bubble={"text": "WAVE?", "x": 520, "y": 160}, bubble2={"text": "WAIT?", "x": 780, "y": 290, "at": "@save", "tail": "right"}, focus=640))
sc("You wave. And this time, the boat comes closer.",
   RSEA(PRT, x=420, s=1, face="happy", pose="wave", front=[R(FBOAT(3), 960, 580, .6)], focus=680))
sc("Three Brazilian fishermen. You don't speak their language. They don't speak yours. It doesn't matter.",
   V("tropic", [FISH1(380, 650, 1, face="shock"), FISH2(640, 650, 1, face="happy"), FISH3(900, 650, 1, face="happy")], time="day", focus=640))
sc("They pull you aboard, about ten miles off the coast. You've lost about twenty pounds. But you're alive.",
   SEA([R(FBOAT(3), 640, 600, 1), PRT(640, 560, .55, face="happy", pose="sit")], time="day", bubble={"text": "ALIVE", "x": 640, "y": 170, "at": 1.8}, focus=640))
sc("Three days later, you reach the city of Belém. According to Guinness, you walk ashore.",
   V("tropic", [PRT(640, 660, 1.15, face="happy", pose="walk")], time="day", badge=TAG("APRIL 1943", "BELÉM, BRAZIL"), focus=640))
sc("Doctors in Belém can hardly believe it. A man who drifted alone for a hundred and thirty-three days, and can still stand.",
   V("hospital", [DOC(440, 650, 1, face="shock"), PRT(820, 650, 1, face="happy")], time="day", focus=640))

# ================= AFTER · HOW WE KNOW =================
ch("AFTER  ·  HOW WE KNOW", "After: How we know")
sc("Britain's King George the Sixth awards you the British Empire Medal. The ship's owners give you a gold watch.",
   PLAIN([R(MEDAL, 520, 470, 1.3), R(WATCH, 860, 420, .9)], "#2a2a3a", badge=TAG("1943", "THE MEDAL"), focus=640))
sc("The citation praises your exceptional courage, fortitude and resource.",
   PLAIN([T("COURAGE", fs=64, y=260, at=.4, c="#e8c14a"), T("FORTITUDE", fs=64, y=360, at=1.4), T("RESOURCE", fs=64, y=460, at=2.4, c="#7ad08a")], "#22303a", focus=640))
sc("Your tricks, the hooks, the rain catcher, the rationing, are said to have been written into British naval survival training.",
   PLAIN([R(MANUAL, 640, 380, 1.1)], "#2a3440", focus=640))
sc("When someone tells you that you hold a world record, you answer: I hope no one will ever have to break that record.",
   PLAIN([POON(640, 660, 1.2, face="calm")], "#3a4a5a", bubble={"text": "I HOPE NO ONE...", "x": 640, "y": 180, "at": 2}, focus=640))
sc("After the war, you want to live in America. But the quota for Chinese immigrants is full.",
   PLAIN([T("QUOTA FULL", fs=80, y=330, at=.4, c="#e8c14a")], "#22303a", badge=TAG("1940s", "NEW YORK"), focus=640))
sc("You even try to join the U.S. Navy. They turn you down. The reason? Flat feet.",
   PLAIN([R(FEET, 640, 560, 1.3), R(STAMP, 640, 240, 1, **{"from": 2.4})], "#2a3440", focus=640))
sc("A senator from Washington state, Warren Magnuson, takes up your case. In 1952, you become an American citizen.",
   V("office", [POON(640, 650, 1.15, face="happy")], time="day", badge=TAG("1952", "U.S. CITIZEN"), focus=640))
sc("You go back to sea, for decades, and retire as a chief steward. You marry, and raise four children in New York.",
   V("harbor", [POON(640, 650, 1.1, face="happy")], castle=False, time="dusk", focus=640))
sc("Poon Lim died in Brooklyn in 1991. His story is told in the book Sole Survivor, from his own account.",
   PLAIN([R(SOLE, 640, 380, 1.1), T("1918 - 1991", fs=44, y=600, at=1.2)], "#2a2a30", badge=TAG("1991", "BROOKLYN"), focus=640))
sc("Others have drifted longer since, in boats, or in pairs. But Guinness still lists his hundred and thirty-three days as the longest survival alone on a raft.",
   PLAIN([I("count", to=133, post=" DAYS", at=.3, dur=1.6, fs=110, y=330), T("ALONE ON A RAFT", fs=50, y=450, at="@alone", c="#e8c14a")], "#1e2a3a", focus=640))

# ================= WOULD YOU HAVE SURVIVED =================
ch("WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? Of fifty-three men on the Benlomond, only one did.",
   PLAIN([I("count", to=1, post=" OF 53", at=.3, dur=.8, fs=110, y=330)], "#1e2a3a", badge=TAG("1942-1943", "133 DAYS"), focus=640))
sc("He kept his life jacket. He rationed from day one. He never drank the sea. And he swam to stay strong, even when nobody was coming.",
   RSEA(PR, x=640, s=1.1, face="calm", pose="sit", time="dusk", focus=640))
sc("But the thing that turned it around was tiny. A flashlight spring, bent into a hook.",
   PLAIN([R(TORCH, 640, 300, 1.2), R(SPRING, 640, 520, 1.1, **{"from": 1.2})], "#2a3440", focus=640))
sc("Would you have rationed from day one, or waited for a rescue that never came? Tell me in the comments. And subscribe, for a new true story every day.",
   RSEA(PRT, x=640, s=1.2, face="look", pose="sit", time="dusk", bubble={"text": "RATION?", "x": 520, "y": 150}, bubble2={"text": "WAIT?", "x": 780, "y": 280, "at": 2.4, "tail": "right"}, badge=TAG("1943", "YOUR CHOICE"), focus=640))

# ---------- assemble ----------
def fix_from(v):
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
TAGS = "\n\n#History #PoonLim #Shorts"

shorts = [
 # 0 cut: POV choice (rationing)
 {"label": "RATION", "footer": FS, "rate": "+8%", "title": "You Have 10 Gallons of Water and No Idea When Rescue Comes #Shorts",
  "description": "November 23, 1942: your ship is torpedoed and you're the only survivor, alone on an 8-foot raft with about 10 gallons of water. Drink now, or ration? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("for a hundred and thirty-three days.", v=PLAIN([R(CAN("WATER"), 640, 470, 1.15), SO("10 GALLONS", y=170, fs=46)], "#2a3440", focus=640)),
             B("1942. Your ship is torpedoed in the Atlantic. Fifty-three men on board. You're the only one who makes it.", "Captain Maul, and fifty-one"),
             B("You find a tiny wooden raft. About ten gallons of water. Some biscuits. Rescue will come in a week, you think.", "About ten gallons of water"),
             B("Do you drink what you need, while you're strong? Or ration it, like nobody is coming?", "Your choice. Do you eat and drink"),
             B("Poon Lim rationed. A few swallows a day. Full story on the channel. He'd need that water", "You ration it. A few swallows")]},
 # 1 cut: object that decided fate (analyst rule: famous anchor/object; owner pattern: object decided fate)
 {"label": "SPRING", "footer": FS, "rate": "+2%", "title": "A Flashlight Spring Kept This Man Alive for 133 Days at Sea #Shorts",
  "description": "Alone on a raft after his ship was torpedoed in 1942, steward Poon Lim turned the spring of his flashlight into a fish hook. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a flashlight spring.", v=PLAIN([R(SPRING, 640, 430, 1.05), SO("THE SPRING", y=170, fs=46)], "#2a3440", focus=640)),
             B("1943. Poon Lim has been alone on a raft for fifty days. Fish swim under it. But he has no hook.", "Fish swim in the shade"),
             B("So he takes apart his flashlight, straightens the spring, and bends it into a hook.", "You take it apart"),
             B("The line is rope from the raft, unravelled strand by strand. The bait is chewed biscuit. And he catches a fish.", "A tug. You pull up"),
             B("He survived a hundred and thirty-three days. Full story on the channel. And it started with", "But the thing that turned it around")]},
 # 2 cut: animal
 {"label": "SHARK", "footer": FS, "rate": "+0%", "title": "A Shark Kept Bumping His Raft, So He Caught It on a Bent Nail #Shorts",
  "description": "1943, mid-Atlantic: sharks circled steward Poon Lim's 8-foot raft. So he baited a hook made from a nail and pulled one aboard. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("on a bent nail.", v=PLAIN([R(SHARK, 640, 430, .95), SO("A SHARK", y=170, fs=48)], "#2a6a8f", focus=640)),
             B("1943. Sharks are circling a tiny wooden raft in the middle of the Atlantic. On it, one man, alone for a hundred days.", "The blood from your fish draws sharks"),
             B("He's a ship's steward who can barely swim. And he has an idea. A shark is a lot of food.", "You stop swimming"),
             B("He baits a hook made from a nail. A shark bites, and nearly pulls him in.", "A small shark takes it", fx=700),
             B("He hauls it onto the boards, and it feeds him for days. Full story on the channel. He caught that shark", "You've caught a shark")]},
 # 3 standalone inserted here
 # 4 cut: POV choice (the plane and the storm)
 {"label": "THE PLANE", "footer": FS, "rate": "+8%", "title": "A Navy Plane Found His Raft. Then a Storm Hid Him Again #Shorts",
  "description": "1943: a U.S. Navy patrol plane spotted castaway Poon Lim and dropped a marker buoy. Then a storm pushed his raft away from it. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("and dropped a buoy.", v=SEA([R(BUOY, 640, 560, 1.4), SO("SPOTTED", y=170, fs=50)], time="day", focus=640)),
             B("1943. Your ship was torpedoed in November. You're the only survivor, alone on an eight-foot raft, for months. Then, a plane. American. It circles low.", "One day, a plane"),
             B("They've seen you. They drop a marker buoy in the water near you. You wave until your arms ache.", "It drops a marker buoy"),
             B("Then a storm rolls in. For hours, the wind and the waves push your raft far away from the buoy.", "Then a storm rolls in"),
             B("When it's over, the sea is empty. Full story on the channel. The plane had seen him,", "When it's over, the sea is empty")]},
 # 5 cut: famous anchor (the King, the US Navy) + absurd fact
 {"label": "FLAT FEET", "footer": FS, "rate": "+8%", "title": "The King Gave Him a Medal. The US Navy Rejected Him for Flat Feet #Shorts",
  "description": "Poon Lim survived 133 days alone on a raft after his ship was torpedoed in 1942. King George VI awarded him the British Empire Medal. The US Navy turned him down: flat feet. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("flat feet.", v=PLAIN([R(FEET, 640, 520, 1.1), SO("FLAT FEET", y=170, fs=48)], "#2a3440", focus=640)),
             B("1942. A U-boat sinks a British cargo ship. Fifty-three men on board. Only one survives: Poon Lim, a steward who can barely swim.", "Captain Maul, and fifty-one"),
             B("He drifts alone on a raft for a hundred and thirty-three days, a world record.", "Others have drifted longer"),
             B("King George the Sixth awards him the British Empire Medal.", "Britain's King George", fx=560),
             B("His tricks, a hook made from a flashlight spring, a rain catcher, are said to end up in survival training.", "Your tricks, the hooks"),
             B("Then he tries to join the U.S. Navy. Full story on the channel. They turn him down for", "You even try to join")]},
]

EP = {
 "slug": "poon-lim-1942",
 "title": "133 Days Alone on a Raft, 1942",
 "title_yt": "133 Days Alone on a Raft, 1942: Would You Have Survived?",
 "description": "November 23, 1942: a U-boat sinks the British cargo ship Benlomond in two minutes. Of 53 men, one survives: Poon Lim, a 24-year-old steward who can barely swim, alone on an 8-foot wooden raft in the middle of the Atlantic. Day by day for 133 days: rationing ten gallons of water, a ship that turns away, a fish hook made from a flashlight spring, a navy plane that loses him in a storm, and a shark pulled aboard with a bent nail. What would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Guinness World Records, \"Longest time adrift at sea - alone\"; Ellesmere Guardian, \"Adrift for 130 Days\" (17 December 1943, Papers Past); Ruthanne Lum McCunn, Sole Survivor (as summarized by Today I Found Out, \"The Man on the Raft\"); Wikipedia, \"Poon Lim\" and \"SS Benlomond (1922)\" (after uboat.net and wrecksite).\n\nAccounts differ on some details (the exact hour of the sinking, 131 or 133 days, his time in hospital); where they do, this video follows Guinness or says so. The claim that his techniques went into naval survival manuals is widely repeated but hard to verify. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #PoonLim #Survival",
 "tags": ["poon lim", "133 days", "raft", "lost at sea", "survival story", "sea survival", "ss benlomond", "ww2", "u-boat", "castaway", "atlantic ocean", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "133 DAYS\nALONE ON\nA RAFT",
 "thumb_scene": None, "thumb_t": 2.2, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["133 DAYS ALONE ON A RAFT", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("The blood from your fish")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-28-poon-lim-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk, "SEA": SEA}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

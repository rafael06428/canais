import json, os, sys, math, runpy, random
# Juliane Koepcke, sole survivor of LANSA Flight 508 (24 December 1971), 11 days alone in the Peruvian rainforest (analyst's dated queue item for Thu 2026-12-24, 55th anniversary).
# Sources: Wikipedia "LANSA Flight 508" (Electra OB-R-941, 92 aboard, lightning, breakup ~12:45, investigation, LANSA permit revoked) and "Juliane Koepcke";
# The Irish Times / The Guardian (Sally Williams interview: "Now it's all over", "I hadn't left the plane; the plane had left me", the sweets, the stream, gasoline and maggots);
# VICE, "The Woman Who Fell to Earth" (second-to-last row, window, watch at 9 a.m., broccoli, seats with three passengers, the hut, boat and fuel, water spirit, Herzog);
# ExplorersWeb, "Her Plane Disintegrated in Mid-Air..." (sweets ran out after four days, hoatzins, mid-current, poison frog, sunburn); HowStuffWorks, "How Juliane Koepcke
# Survived the Crash of LANSA Flight 508" (fuel trick seen from her father, Spanish, canoe, father at hospital); El Peruano, "Koepcke, guardiana amazónica" (Panguana, keep calm);
# rarehistoricalphotos (father's advice, search abandoned, mother found 12 Jan 1972). Standalone: Smithsonian National Air and Space Museum "Why NORAD tracks Santa",
# Chicago Sun-Times "How NORAD's Santa Tracker started with one Air Force colonel in 1955".
_HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(_HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
P, I, V, at, R, lk, mk, T, K = G["P"], G["I"], G["V"], G["at"], G["R"], G["lk"], G["mk"], G["T"], G["K"]
CLOCK, PLAIN = G["CLOCK"], G["PLAIN"]

JL = {"dress": "#5fa8d8", "hair": "#d8b064", "glasses": 1}
JUL = mk("langley", JL)                                   # Juliane with glasses (before the fall)
JUN = mk("langley", lk(JL, glasses=0))                    # Juliane after the fall
OLDJ = mk("langley", {"dress": "#5a7a4a", "hair": "#d8d0c0", "glasses": 1})   # Dr. Juliane Diller today
MUM = mk("mom45", {"dress": "#6a4a5a", "hair": "#6b4a2a"})
DAD = mk("scientist", {"coat": "#7a6a4a", "hat": None, "hair": "#8a7a6a"})
PAS = mk("modern", {"coat": "#5a6a8a", "hair": "#2a2018"})
PAS2 = mk("date", {"dress": "#b8622a", "hair": "#2a2018"})
W1 = mk("kaw", {"fur": 0, "coat": "#c9a06a", "hat": "brim", "hatc": "#e8d8a8"})
W2 = mk("kaw", {"fur": 0, "coat": "#8a9a6a", "hair": "#1f1a14"})
W3 = mk("kaw", {"fur": 0, "coat": "#b8624a", "hat": "brim", "hatc": "#d8c898"})
HERZ = mk("modern", {"coat": "#3a3a3e", "hair": "#5a4030"})
CREW = mk("airman47", {"coat": "#2a3a5a", "hatc": "#2a3a5a"})

# ---------- raw helpers ----------
def rot(svg, a): return f'<g transform="rotate({a})">{svg}</g>'
PAL = {"day": ("#1f3d28", "#2b5a36", "#3f7a44", "#5a9a4e", "#4a3a26"),
       "dusk": ("#1a2e22", "#24452c", "#335f38", "#4a7a42", "#3a2e20"),
       "grey": ("#22382c", "#2d4c38", "#3d6644", "#52804c", "#40342a"),
       "night": ("#0c1612", "#13221a", "#1b3022", "#26402c", "#1f1a14")}
def JUNGLE(time="day", water=None, seed=1, trunks=True):
    c0, c1, c2, c3, gr = PAL[time]
    rnd = random.Random(seed)
    s = f'<rect x="-20" y="-20" width="1320" height="760" fill="{c0}"/>'
    s += ''.join(f'<circle cx="{rnd.randint(-40, 1320)}" cy="{rnd.randint(-60, 240)}" r="{rnd.randint(70, 150)}" fill="{c1}"/>' for _ in range(16))
    if time == "day": s += '<path d="M300 -20 L380 -20 L620 640 L460 640Z M820 -20 L870 -20 L1010 640 L900 640Z" fill="#e8f0c0" opacity=".12"/>'
    if water == "river":
        s += f'<rect x="-20" y="360" width="1320" height="400" fill="#7a6a46"/>'
        s += ''.join(f'<circle cx="{x}" cy="{rnd.randint(340, 370)}" r="{rnd.randint(50, 90)}" fill="{c2}" stroke="{K}" stroke-width="4"/>' for x in range(-40, 1360, 90))
        s += f'<rect x="-20" y="390" width="1320" height="370" fill="#6f7656" stroke="{K}" stroke-width="5"/>'
        s += ''.join(f'<path d="M{rnd.randint(0, 1200)} {y} q40 -10 80 0" stroke="#c8d0b0" stroke-width="5" fill="none" opacity=".7"/>' for y in range(420, 720, 22) for _ in range(2))
        xs = [60, 1220] if trunks else []
    else:
        xs = [70, 300, 560, 830, 1060, 1230] if trunks else []
    for x in xs:
        w = rnd.randint(46, 80)
        s += f'<path d="M{x - w / 2} -20 L{x - w / 2 - 8} 650 L{x + w / 2 + 8} 650 L{x + w / 2} -20Z" fill="#5a4030" stroke="{K}" stroke-width="5"/><path d="M{x - 6} 40 L{x - 10} 600" stroke="#3a2a1e" stroke-width="5" opacity=".6"/>'
        s += f'<path d="M{x + w / 2 + 8} 650 q30 -10 50 14 M{x - w / 2 - 8} 650 q-30 -10 -50 14" stroke="{K}" stroke-width="5" fill="#5a4030"/>'
    for i in range(7):
        x = rnd.randint(0, 1280)
        s += f'<path d="M{x} -20 Q{x + rnd.randint(-80, 80)} {rnd.randint(120, 260)} {x + rnd.randint(-40, 40)} {rnd.randint(300, 460)}" stroke="#3a6a2e" stroke-width="8" fill="none" stroke-linecap="round"/>'
    if water == "creek":
        s += f'<path d="M-20 590 L1300 590 L1300 740 L-20 740Z" fill="{gr}"/><path d="M-20 640 Q400 600 700 640 T1300 630 L1300 740 L-20 740Z" fill="#6f8a7a" stroke="{K}" stroke-width="5"/>'
        s += ''.join(f'<path d="M{rnd.randint(0, 1200)} {y} q40 -8 80 0" stroke="#d8eee8" stroke-width="4" fill="none" opacity=".7"/>' for y in range(660, 720, 18))
    elif water is None:
        s += f'<path d="M-20 600 L1300 600 L1300 740 L-20 740Z" fill="{gr}" stroke="{K}" stroke-width="5"/>'
        s += ''.join(f'<ellipse cx="{rnd.randint(0, 1280)}" cy="{rnd.randint(615, 715)}" rx="{rnd.randint(14, 26)}" ry="7" fill="{rnd.choice([c3, "#8a6a32", "#6a5226"])}" opacity=".85"/>' for _ in range(40))
    for x, fl in ((40, 1), (1240, -1)):
        s += f'<g transform="translate({x},720) scale({fl},1)">' + ''.join(f'<path d="M0 0 Q{40 + i * 30} {-120 - i * 20} {120 + i * 40} {-60 - i * 30}" stroke="{c3}" stroke-width="22" fill="none" stroke-linecap="round"/>' for i in range(3)) + '</g>'
    return s
def CANOPY(river=True, seed=3, plane=False):
    rnd = random.Random(seed)
    s = '<rect x="-20" y="-20" width="1320" height="760" fill="#24502e"/>'
    if river: s += '<path d="M-40 520 Q300 380 600 470 T1320 300" stroke="#1a1a1a" stroke-width="78" fill="none"/><path d="M-40 520 Q300 380 600 470 T1320 300" stroke="#8a7a52" stroke-width="66" fill="none"/>'
    cols = ["#2f6b3a", "#3f8a4a", "#4f9a4e", "#2a5e34", "#5aa858"]
    for _ in range(150):
        x, y, r = rnd.randint(-40, 1320), rnd.randint(-40, 760), rnd.randint(34, 70)
        if river and abs(y - (520 - (x + 40) * 0.17 + 40 * math.sin(x / 200))) < 60: continue
        s += f'<g transform="translate({x},{y})"><circle r="{r}" fill="{rnd.choice(cols)}" stroke="#1a1a1a" stroke-width="4"/><circle cx="{-r * .3:.0f}" cy="{-r * .3:.0f}" r="{r * .45:.0f}" fill="#ffffff" opacity=".12"/></g>'
    return s
SEAT = lambda x, empty=True: (f'<g transform="translate({x},0)" stroke="#1a1a1a" stroke-width="5"><rect x="-72" y="-250" width="144" height="200" rx="22" fill="#3a5a9a"/>'
                             f'<rect x="-60" y="-244" width="120" height="44" rx="10" fill="#f3efe6"/><rect x="-80" y="-60" width="160" height="56" rx="16" fill="#34508a"/>'
                             + ('<path d="M-46 -40 Q-30 20 -10 30 M46 -40 Q30 20 10 30" stroke="#8a8a8a" stroke-width="6" fill="none"/>' if empty else '') + '</g>')
def SEATROW(empty=(False, True, True)):
    s = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 -4 L260 -4 L260 16 L-260 16Z" fill="#9aa0a8"/><path d="M-220 16 L-230 80 M220 16 L230 80 M0 16 L0 80" stroke="#9aa0a8" stroke-width="14"/></g>'
    s += ''.join(SEAT(x, e) for x, e in zip((-170, 0, 170), empty))
    s += '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<rect x="{x - 12}" y="-110" width="24" height="70" rx="8" fill="#9aa0a8"/>' for x in (-255, -85, 85, 255)) + '</g>'
    return s
MINIJ = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-40 -40 L40 -40 L50 60 L-50 60Z" fill="#5fa8d8"/><path d="M-20 60 L-24 120 M20 60 L24 120" stroke-width="8"/>'
         '<circle cy="-90" r="50" fill="#fff"/><path d="M-52 -86 Q-50 -146 0 -144 Q50 -146 52 -86 Q30 -116 0 -112 Q-30 -116 -52 -86Z" fill="#d8b064"/>'
         '<circle cx="-16" cy="-86" r="5" fill="#1a1a1a" stroke="none"/><circle cx="16" cy="-86" r="5" fill="#1a1a1a" stroke="none"/><path d="M-10 -62 Q0 -70 10 -62" fill="none" stroke-width="4"/></g>')
def FALLROW(a=0, girl=True): return rot(SEATROW() + (at(MINIJ, -170, -90, .9) if girl else '') + '<path d="M-200 -60 L-140 -60" stroke="#8a8a8a" stroke-width="8"/>', a)
CLOUDS = lambda c="#5a646e": ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" opacity=".9"/>' for x, y, rx, ry in ((150, 120, 220, 80), (560, 80, 260, 90), (1040, 140, 260, 90), (300, 620, 300, 90), (980, 640, 320, 100)))
def CABIN(storm=False, gifts=True, fallen=False):
    sky = "#3d4652" if storm else "#bfe3f2"
    s = f'<rect x="-20" y="-20" width="1320" height="760" fill="#e6e0d2"/><rect x="-20" y="-20" width="1320" height="170" fill="#cfc8b8" stroke="{K}" stroke-width="5"/><path d="M-20 150 L1300 150" stroke="#a8a090" stroke-width="10"/>'
    for x in (220, 640, 1060):
        s += f'<rect x="{x - 70}" y="210" width="140" height="170" rx="56" fill="#b8b2a4" stroke="{K}" stroke-width="5"/><rect x="{x - 54}" y="226" width="108" height="138" rx="46" fill="{sky}" stroke="{K}" stroke-width="4"/>'
        if not storm: s += f'<path d="M{x - 40} 330 Q{x} 300 {x + 44} 320 L{x + 44} 352 Q{x} 362 {x - 40} 352Z" fill="#4e8a4a"/>'
    if gifts and not fallen:
        for i, (x, c, w) in enumerate(((120, "#b8322a", 90), (260, "#2f7a4a", 70), (520, "#c9a54a", 100), (700, "#b8322a", 80), (930, "#2f5d8c", 90), (1120, "#2f7a4a", 100))):
            s += f'<g stroke="{K}" stroke-width="4"><rect x="{x - w / 2}" y="{150 - 70}" width="{w}" height="70" fill="{c}"/><path d="M{x} 80 L{x} 150 M{x - w / 2} 115 L{x + w / 2} 115" stroke="#f3e6a0" stroke-width="8"/></g>'
    if fallen:
        for x, y, c, a in ((300, 640, "#b8322a", 20), (760, 660, "#2f7a4a", -14), (1000, 630, "#c9a54a", 32)):
            s += f'<g transform="translate({x},{y}) rotate({a})" stroke="{K}" stroke-width="4"><rect x="-45" y="-35" width="90" height="70" fill="{c}"/><path d="M0 -35 L0 35 M-45 0 L45 0" stroke="#f3e6a0" stroke-width="8"/></g>'
    s += f'<rect x="-20" y="650" width="1320" height="90" fill="#6a6470" stroke="{K}" stroke-width="5"/>'
    return s
SIDESEAT = lambda x: f'<g transform="translate({x},0)" stroke="#1a1a1a" stroke-width="5"><path d="M30 -330 Q60 -330 60 -300 L50 -60 L-90 -60 L-90 -10 L60 -10 L70 -60 Z" fill="#3a5a9a"/><rect x="-20" y="-340" width="70" height="60" rx="12" fill="#f3efe6"/></g>'
CAB = lambda items=(), storm=False, gifts=True, fallen=False, **kw: V("plain", [R(CABIN(storm, gifts, fallen))] + list(items), **lk({"color": "#e6e0d2"}, **kw))
WINDOW = ('<g stroke="#1a1a1a" stroke-width="8"><rect x="-260" y="-300" width="520" height="600" rx="220" fill="#b8b2a4"/><rect x="-220" y="-260" width="440" height="520" rx="190" fill="#3d4652"/>'
          '<path d="M-80 -200 L-20 -60 L-70 -50 L10 120" stroke="#fff6c0" stroke-width="12" fill="none"/></g>')
SANDAL = ('<g transform="rotate(-90)" stroke="#1a1a1a" stroke-width="6"><path d="M-170 0 Q-170 -70 -80 -66 Q20 -60 90 -76 Q190 -90 190 0 Q190 90 90 76 Q20 60 -80 66 Q-170 70 -170 0Z" fill="#c9a06a"/>'
          '<path d="M-150 0 Q-150 -52 -80 -48 Q20 -44 90 -58 Q170 -70 170 0 Q170 70 90 58 Q20 44 -80 48 Q-150 52 -150 0Z" fill="#f3efe6"/>'
          '<path d="M120 0 L20 -60 M120 0 L20 60" stroke="#1a1a1a" stroke-width="30" stroke-linecap="round"/><path d="M120 0 L20 -60 M120 0 L20 60" stroke="#f7f7f2" stroke-width="18" stroke-linecap="round"/><circle cx="122" cy="0" r="12" fill="#f7f7f2"/></g>')
def CANDYF(full=True):
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-110 -150 L110 -150 L130 110 L-130 110Z" fill="#e8dcc0"/><path d="M-110 -150 L-90 -180 L90 -180 L110 -150" fill="#d8ccb0"/>'
            + (''.join(f'<g transform="translate({x},{y})"><ellipse rx="30" ry="22" fill="{c}"/><path d="M-30 0 L-54 -16 L-54 16Z M30 0 L54 -16 L54 16Z" fill="{c}" stroke-width="4"/></g>' for x, y, c in ((-50, -186, "#b8322a"), (40, -200, "#e8c14a"), (10, -150, "#3a8a4a"))) if full else '')
            + '<path d="M-60 -60 Q0 -90 60 -60" fill="none" stroke-width="5"/></g>')
CANDY = CANDYF()
GLASSES = '<g stroke="#1a1a1a" stroke-width="10" fill="#bfe3f2" fill-opacity=".5"><circle cx="-80" r="62"/><circle cx="80" r="62"/><path d="M-18 -6 Q0 -22 18 -6 M-142 -10 L-200 -30 M142 -10 L200 -30" fill="none"/></g>'
WATCH = at(CLOCK(9, 0), 0, 0, 1) + '<rect x="-60" y="140" width="120" height="160" fill="#6a4a2a" stroke="#1a1a1a" stroke-width="6"/><rect x="-60" y="-300" width="120" height="150" fill="#6a4a2a" stroke="#1a1a1a" stroke-width="6"/>'
FROG = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-110 40 Q-150 70 -170 40 M110 40 Q150 70 170 40 M-60 50 L-90 100 M60 50 L90 100" stroke-width="22" stroke-linecap="round" fill="none"/>'
        '<path d="M-110 40 Q-150 70 -170 40 M110 40 Q150 70 170 40 M-60 50 L-90 100 M60 50 L90 100" stroke="#2f7ad8" stroke-width="12" stroke-linecap="round" fill="none"/>'
        '<ellipse rx="120" ry="80" fill="#2f7ad8"/><circle cx="-60" cy="-60" r="34" fill="#2f7ad8"/><circle cx="60" cy="-60" r="34" fill="#2f7ad8"/><circle cx="-60" cy="-64" r="16" fill="#1a1a1a"/><circle cx="60" cy="-64" r="16" fill="#1a1a1a"/>'
        + ''.join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#1a1a1a" stroke="none"/>' for x, y, r in ((-30, 0, 14), (40, 20, 12), (0, 40, 9), (-70, 30, 10), (80, -10, 9))) + '</g>')
HOATZIN = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M20 120 L10 200 M-20 120 L-30 200" stroke-width="7"/><path d="M-120 60 Q-60 -40 40 -20 Q110 0 90 80 Q60 130 -20 130 Q-110 130 -120 60Z" fill="#7a5a3a"/>'
           '<path d="M-120 60 L-230 120 L-200 140 L-110 100Z" fill="#5a3e28"/><path d="M-60 40 Q0 10 60 40" stroke="#e8d8b0" stroke-width="8" fill="none"/><path d="M-20 128 Q30 140 70 110" stroke="#b8622a" stroke-width="16" fill="none"/>'
           '<circle cx="80" cy="-60" r="46" fill="#5fa8d8"/><circle cx="92" cy="-66" r="12" fill="#b8322a"/><circle cx="92" cy="-66" r="5" fill="#1a1a1a"/><path d="M124 -56 L156 -48 L124 -40Z" fill="#3a3a3e"/>'
           + ''.join(f'<path d="M{60 + i * 12} -100 L{40 + i * 22} -170" stroke="#b8622a" stroke-width="8"/>' for i in range(5)) + '</g>')
RAY = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M0 -130 Q150 -110 180 0 Q150 110 0 130 Q-150 110 -180 0 Q-150 -110 0 -130Z" fill="#8a7a5a"/><path d="M0 130 L-10 330" stroke-width="10"/>'
       + ''.join(f'<circle cx="{x}" cy="{y}" r="14" fill="#c9b07a" stroke="none"/>' for x, y in ((-60, -40), (40, -60), (70, 30), (-30, 50), (0, -10), (-100, 10), (110, -10))) + '</g>')
SNAKE = '<g><path d="M-220 30 Q-150 -30 -80 20 T60 10 T180 -10" stroke="#1a1a1a" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-220 30 Q-150 -30 -80 20 T60 10 T180 -10" stroke="#5a7a2a" stroke-width="22" fill="none" stroke-linecap="round" stroke-dasharray="26 14"/><circle cx="196" cy="-14" r="24" fill="#5a7a2a" stroke="#1a1a1a" stroke-width="5"/><circle cx="204" cy="-20" r="5" fill="#1a1a1a"/><path d="M218 -10 L246 -4 L238 2 M246 -4 L240 -14" stroke="#b8322a" stroke-width="4" fill="none"/></g>'
LEAVES = lambda: ''.join(f'<ellipse cx="{x}" cy="{y}" rx="44" ry="16" fill="{c}" stroke="#1a1a1a" stroke-width="3" transform="rotate({a} {x} {y})"/>' for x, y, c, a in ((-200, 40, "#8a6a32", 20), (-90, 60, "#6a5226", -30), (40, 50, "#9a7a3a", 10), (150, 70, "#7a5a2a", -15), (240, 40, "#8a6a32", 35), (-140, 90, "#9a7a3a", 0), (100, 100, "#6a5226", 25)))
CAIMAN = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-160 0 Q-60 -30 120 -10 L200 -6 Q210 4 200 10 L120 12 Q-60 20 -160 0Z" fill="#4a5a2a"/><circle cx="20" cy="-22" r="16" fill="#4a5a2a"/><circle cx="20" cy="-24" r="6" fill="#e8c14a"/><path d="M-160 0 L-300 6" stroke="#4a5a2a" stroke-width="14"/></g>'
BOAT = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-260 -30 L260 -40 Q240 30 160 40 L-200 40 Q-250 20 -260 -30Z" fill="#8a5a32"/><path d="M-240 -18 L250 -28" stroke="#6a4226" stroke-width="8"/>'
        '<rect x="-310" y="-110" width="60" height="70" rx="10" fill="#3a3a3e"/><path d="M-280 -40 L-290 40" stroke-width="12"/><path d="M-306 40 L-276 40" stroke-width="8"/></g>')
HUT = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-220 0 L-220 -170 M220 0 L220 -170 M-120 0 L-120 -170 M120 0 L120 -170" stroke="#6a4a2a" stroke-width="16"/><rect x="-240" y="-60" width="480" height="20" fill="#8a6a42"/>'
       '<path d="M-280 -150 L0 -300 L280 -150Z" fill="#c9a85a"/>' + ''.join(f'<path d="M{x} -150 L{x * .3:.0f} -290" stroke="#9a7a3a" stroke-width="4"/>' for x in range(-250, 260, 50)) + '</g>')
CAN = '<g stroke="#1a1a1a" stroke-width="6"><rect x="-90" y="-130" width="180" height="230" rx="14" fill="#b8322a"/><path d="M-60 -130 L-60 -170 L20 -170 L20 -130 M40 -130 L70 -170 L90 -150 L70 -130" fill="#b8322a"/><path d="M-60 -90 L60 60 M60 -90 L-60 60" stroke="#8a2a20" stroke-width="10"/></g>'
POUR = '<path d="M0 0 Q-20 60 -10 140" stroke="#e8d070" stroke-width="12" fill="none" opacity=".85"/>'
def STATION():
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-260 0 L-260 -80 M260 0 L260 -80 M0 0 L0 -80" stroke="#5a4030" stroke-width="18"/><rect x="-300" y="-250" width="600" height="180" fill="#b8925a"/>'
            '<rect x="-220" y="-210" width="100" height="80" fill="#3a3020"/><rect x="100" y="-210" width="100" height="80" fill="#3a3020"/><rect x="-40" y="-200" width="80" height="130" fill="#6a4a2a"/>'
            '<path d="M-340 -240 L0 -380 L340 -240Z" fill="#c9a85a"/>' + ''.join(f'<path d="M{x} -240 L{x * .25:.0f} -370" stroke="#9a7a3a" stroke-width="4"/>' for x in range(-320, 330, 60)) + '</g>')
DIPLOMA = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-34" width="240" height="68" rx="30" fill="#f3efe6"/><ellipse cx="-120" cy="0" rx="20" ry="34" fill="#e8dcc0"/><path d="M-10 -34 L-10 34 M10 -34 L10 34" stroke="#b8322a" stroke-width="10"/></g>'
def MAPPE(stage=1):
    s = '<rect x="-20" y="-20" width="1320" height="760" fill="#3a7fa8"/>'
    s += '<path d="M180 -20 L420 180 L470 300 L560 460 L700 640 L760 740 L1300 740 L1300 -20Z" fill="#7aa85a" stroke="#1a1a1a" stroke-width="6"/>'
    s += '<path d="M330 40 L520 240 L600 400 L740 600" stroke="#9a8a7a" stroke-width="70" fill="none" stroke-linecap="round" opacity=".8"/>'
    s += '<path d="M640 40 L700 260 L760 520 L800 740 M900 -20 L960 300 L1100 560" stroke="#4a8ac0" stroke-width="10" fill="none"/>'
    pts = {"LIMA": (470, 430), "PUCALLPA": (830, 230), "PANGUANA": (870, 380)}
    for n, (x, y) in pts.items():
        s += f'<circle cx="{x}" cy="{y}" r="14" fill="#b8322a" stroke="#1a1a1a" stroke-width="5"/><text x="{x + 24}" y="{y + 10}" font-size="34" font-weight="bold" fill="#fff" stroke="#1a1a1a" stroke-width="6" paint-order="stroke">{n}</text>'
    s += '<text x="260" y="560" font-size="40" font-weight="bold" fill="#dfeef8" opacity=".8">PACIFIC</text><text x="560" y="140" font-size="36" font-weight="bold" fill="#1a1a1a" opacity=".55">ANDES</text>'
    if stage >= 1: s += '<path d="M470 430 Q600 260 830 230" stroke="#fff" stroke-width="8" stroke-dasharray="20 14" fill="none"/>'
    if stage >= 2: s += '<g transform="translate(790,300)" stroke="#1a1a1a" stroke-width="6"><path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#e8c14a" stroke-width="16"/></g><text x="700" y="360" font-size="30" font-weight="bold" fill="#e8c14a" stroke="#1a1a1a" stroke-width="6" paint-order="stroke">CRASH</text>'
    return s
def DOWNSTREAM():
    s = '<rect x="-20" y="-20" width="1320" height="760" fill="#2b5a36"/>'
    s += '<path d="M120 80 Q200 200 300 260 Q480 360 600 380 Q820 420 1000 520 Q1120 590 1300 600" stroke="#1a1a1a" stroke-width="20" fill="none"/>'
    s += '<path d="M120 80 Q200 200 300 260" stroke="#8ab8c8" stroke-width="8" fill="none"/><path d="M300 260 Q480 360 600 380" stroke="#8ab8c8" stroke-width="22" fill="none"/><path d="M600 380 Q820 420 1000 520 Q1120 590 1300 600" stroke="#8a7a52" stroke-width="60" fill="none"/>'
    s += at(HUT, 1090, 470, .5)
    for x, y, t in ((180, 70, "CREEK"), (430, 290, "STREAM"), (800, 360, "RIVER"), (1050, 220, "PEOPLE")):
        s += f'<text x="{x}" y="{y}" font-size="40" font-weight="bold" fill="#e8c14a" stroke="#1a1a1a" stroke-width="7" paint-order="stroke">{t}</text>'
    return s
def NEWS(t1, t2): return I("paper", title=t1, sub=t2, at=.1, rot=-3)
CAMERA = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-140" y="-70" width="240" height="140" rx="14" fill="#3a3a3e"/><circle cx="-60" cy="-120" r="56" fill="#3a3a3e"/><circle cx="40" cy="-120" r="56" fill="#3a3a3e"/>'
          '<path d="M100 -30 L200 -70 L200 70 L100 30Z" fill="#5a5a62"/><circle cx="-60" cy="-120" r="14" fill="#9aa0a8"/><circle cx="40" cy="-120" r="14" fill="#9aa0a8"/><path d="M-20 70 L-80 240 M-20 70 L40 240 M-20 70 L-20 240" stroke-width="10"/></g>')
FEATHER = '<g stroke="#1a1a1a" stroke-width="5"><path d="M0 200 Q-20 0 30 -200 Q100 -40 0 200Z" fill="#5fa8d8"/><path d="M0 200 Q10 0 30 -200" fill="none"/></g>'

WF = lambda y=560: R(f'<rect x="-20" y="{y}" width="1320" height="{740 - y}" fill="#6f7656" opacity=".92"/>' + ''.join(f'<path d="M{x} {y + 6 + (x // 130 % 3) * 40} q40 -10 80 0" stroke="#c8d0b0" stroke-width="5" fill="none"/>' for x in range(20, 1280, 130)) + f'<path d="M-20 {y} L1300 {y}" stroke="#c8d0b0" stroke-width="4"/>')
# ---------- scene shortcuts ----------
JG = lambda items=(), time="day", water=None, seed=1, **kw: V("plain", [R(JUNGLE(time, water, seed))] + list(items), **lk({"color": "#2b5a36"}, **kw))
SKY = lambda items=(), c="#3d4652", **kw: V("plain", [R(CLOUDS())] + list(items), **lk({"color": c}, **kw))
TOP = lambda items=(), river=True, **kw: V("plain", [R(CANOPY(river))] + list(items), **lk({"color": "#24502e"}, **kw))
OBJ = lambda svg, s=1.1, c="#24402e", y=380, **kw: PLAIN([R(svg, 640, y, s)], c, **kw)
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))
ROOMV = lambda items=(), **kw: V("room", items, **lk({"wall": "#d8c8a8", "time": "day", "winX": 1090}, **kw))
ELEC = lambda **kw: I("plane", **lk({"liner": True, "x": 640, "y": 330, "s": 1.5, "name": "LANSA"}, **kw))
FIRE = '<g>' + ''.join(f'<path d="M{x} 0 Q{x - 20} -50 {x} -90 Q{x + 24} -50 {x + 4} 0Z" fill="{c}" stroke="#1a1a1a" stroke-width="3"/>' for x, c in ((-30, "#e8662a"), (0, "#f3a03a"), (30, "#e8662a"), (12, "#f6d55a"))) + '</g>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Christmas Eve, 1971. You're seventeen, in a window seat, on a plane flying over the Amazon rainforest.",
   CAB([R(SIDESEAT(560), 0, 650), JUL(560, 640, 1.2, pose="sit", face="calm"), R(SIDESEAT(800), 0, 650), MUM(800, 640, 1.2, pose="sit", face="calm")], badge=["DEC 24, 1971", "OVER PERU"], focus=640))
sc("In about half an hour, this plane will be gone. And you'll be falling, two miles, still strapped to your seat.",
   SKY([R(FALLROW(18), 640, 420, 1.0), T("2 MILES", fs=80, y=150, at="@falling")], fx=["rain"], cam="zoom", focus=640))
sc("Ninety-two people are on board. Only one of them will ever walk out of this jungle.",
   TOP([I("count", to=92, post=" ON BOARD", at=.2, dur=1.4, y=260), T("1 WALKS OUT", fs=70, y=470, at="@one", c="#e8c14a")], focus=640))
sc("Remember one thing. A single white sandal.",
   OBJ(SANDAL, 1.6, "#2b4a30", focus=640))
sc("By the end, you'll know how she made it out of here, and whether you would have.",
   JG([JUN(640, 680, 1.0, face="look", pose="walk")], "day", "creek", 4, focus=640))

# ---------------- LIMA ----------------
ch("DECEMBER 1971  ·  LIMA", "Lima: Before the flight")
sc("Your name is Juliane Koepcke. You were born in Lima, Peru. Your parents are German scientists.",
   ROOMV([DAD(380, 640, 1.1, face="happy"), JUL(640, 640, 1.1, face="happy"), MUM(900, 640, 1.1, face="happy")], badge=["1971", "LIMA, PERU"], focus=640))
sc("Your mother, Maria, is a famous bird expert. Your father, Hans-Wilhelm, studies the animals of the rainforest.",
   JG([MUM(420, 640, 1.1, face="happy", pose="point"), R(HOATZIN, 640, 300, .7), DAD(880, 640, 1.1, face="happy", flip=True)], "day", None, 2, focus=640))
sc("Three years ago, they built a research station, deep in the jungle. They called it Panguana.",
   JG([R(STATION(), 640, 600, .95), SO("PANGUANA", y=120, fs=60)], "day", None, 5, badge=["1968", "PANGUANA"], focus=640))
sc("You lived there for a year and a half. No school, no TV. Just the forest, and everything it could teach you.",
   JG([JUL(560, 650, 1.1, face="happy", pose="armsup"), R(FROG, 820, 600, .35)], "day", None, 6, focus=640))
sc("You learned to tell birds apart by their calls, which plants have thorns, and which animals to leave alone.",
   JG([JUL(640, 650, 1.1, face="look", pose="point"), R(HOATZIN, 980, 300, .45)], "day", None, 3, focus=640))
sc("Your father taught you the rules. Never panic. Watch where you step. And if you're ever lost, find water.",
   JG([DAD(480, 650, 1.1, face="stern", pose="point"), JUL(780, 650, 1.0, face="look", flip=True)], "day", "creek", 7, bubble={"text": "FIND WATER", "x": 480, "y": 160, "at": "@water"}, focus=640))
sc("Remember that last one. It's going to matter.",
   JG([SO("FIND WATER", y=200, fs=70)], "day", "creek", 8, focus=640))
sc("Then you went back to Lima to finish school. And yesterday, December twenty-third, you graduated.",
   ROOMV([JUL(560, 640, 1.1, face="happy", pose="armsup"), R(DIPLOMA, 560, 300, .8), MUM(820, 640, 1.1, face="happy")], badge=["DEC 23, 1971", "LIMA"], focus=640))
sc("Today, you and your mother are flying to Pucallpa, a jungle town, to spend Christmas at Panguana with your father.",
   PLAIN([R(MAPPE(1))], "#3a7fa8", badge=["DEC 24, 1971", "LIMA"], focus=700))
sc("It's Christmas Eve, and most flights are full. The seats you get are on LANSA, Flight five-oh-eight.",
   V("airfield", [ELEC(x=760, y=470, s=1.2, gear=True), JUL(300, 650, 1.0, face="calm"), MUM(470, 650, 1.0, face="calm")], time="day", label="LIMA", bubble={"text": "FLIGHT 508", "x": 380, "y": 170, "at": "@five-oh-eight"}, focus=560))
sc("LANSA has already lost two planes in crashes in the last five years. But it's Christmas, and you want to get home.",
   V("airfield", [ELEC(x=760, y=470, s=1.2, gear=True), T("2 CRASHES", fs=64, y=160, at="@two")], time="day", label="LIMA", focus=640))
sc("The plane is a Lockheed Electra, a big four-engine propeller plane. Ninety-two people climb aboard.",
   V("airfield", [ELEC(x=700, y=440, s=1.4, gear=True), PAS(420, 660, .8, pose="walk"), PAS2(540, 660, .8, pose="walk"), CREW(980, 660, .85)], time="day", label="LIMA", focus=640))

# ---------------- TAKEOFF ----------------
ch("NOON  ·  FLIGHT 508", "Noon: Flight 508")
sc("Just before noon, Flight five-oh-eight takes off from Lima. It should be a flight of about an hour.",
   V("sea", [ELEC(x=400, y=300, dx=460, dxDur=6, dy=-80, bank=-8)], time="day", badge=["DEC 24, 1971", "NOON"], focus=640))
sc("You're in the second-to-last row, by the window. Your mother sits next to you. Two seats, picked by chance.",
   CAB([R(SIDESEAT(560), 0, 650), JUL(560, 640, 1.2, pose="sit", face="happy"), R(SIDESEAT(800), 0, 650), MUM(800, 640, 1.2, pose="sit", face="happy")], focus=640))
sc("The cabin is full of Christmas. Wrapped presents in the overhead racks. People flying home to their families.",
   CAB([R(SIDESEAT(300), 0, 650), PAS(300, 640, 1.1, pose="sit", face="happy"), R(SIDESEAT(640), 0, 650), PAS2(640, 640, 1.1, pose="sit", face="happy"), R(SIDESEAT(980), 0, 650), JUL(980, 640, 1.1, pose="sit", face="happy")], focus=640))
sc("Below you, the Andes, then the rainforest. A green ocean that goes on, all the way to Brazil.",
   TOP([ELEC(x=640, y=330, s=.6, dx=200, dxDur=8)], focus=640))
sc("About twenty-five minutes in, the sky outside goes dark.",
   CAB([R(SIDESEAT(560), 0, 650), JUL(560, 640, 1.2, pose="sit", face="worry"), R(SIDESEAT(800), 0, 650), MUM(800, 640, 1.2, pose="sit", face="worry")], storm=True, badge=["DEC 24, 1971", "STORM"], focus=640))
sc("Investigators will later say the crew chose to fly straight into a huge thunderstorm, instead of going around it.",
   SKY([ELEC(x=360, y=360, s=1.0, dx=300, dxDur=6), T("INTO THE STORM", fs=56, y=150, at="@straight")], c="#2a323c", fx=["rain", "lightning"], storm=2, focus=640))
sc("The plane starts to shake. Bags and presents fall out of the racks. People cry out.",
   CAB([R(SIDESEAT(300), 0, 650), PAS(300, 640, 1.1, pose="sit", face="shock"), R(SIDESEAT(640), 0, 650), PAS2(640, 640, 1.1, pose="sit", face="shock"), R(SIDESEAT(980), 0, 650), JUL(980, 640, 1.1, pose="sit", face="shock")], storm=True, gifts=False, fallen=True, fx=["shake"], focus=640))
sc("Through the window, you see lightning, again and again. The clouds glow white.",
   PLAIN([R(WINDOW, 640, 380, 1.0)], "#b8b2a4", fx=["lightning"], focus=640))
sc("Your mother holds on to the armrest. She says, quietly, I don't like this.",
   CAB([R(SIDESEAT(560), 0, 650), JUL(560, 640, 1.2, pose="sit", face="worry"), R(SIDESEAT(800), 0, 650), MUM(800, 640, 1.2, pose="sit", face="worry")], storm=True, bubble={"text": "I DON'T LIKE THIS", "x": 800, "y": 150, "at": "@quietly", "tail": "right"}, focus=680))

# ---------------- LIGHTNING ----------------
ch("12:45 PM  ·  LIGHTNING", "12:45 PM: Lightning")
sc("Then you see it. A bright light, on the right wing. Lightning has hit the plane, and the wing is on fire.",
   SKY([ELEC(x=640, y=360, s=1.6), R(FIRE, 690, 370, 1.3, from_="@lightning")], c="#2a323c", fx=["rain", "lightning"], storm=2, badge=["DEC 24, 1971", "12:45 PM"], focus=640))
sc("Your mother says, very calmly, Now it's all over.",
   CAB([R(SIDESEAT(560), 0, 650), JUL(560, 640, 1.2, pose="sit", face="shock"), R(SIDESEAT(800), 0, 650), MUM(800, 640, 1.2, pose="sit", face="sad")], storm=True, bubble={"text": "NOW IT'S ALL OVER", "x": 800, "y": 150, "at": "@now", "tail": "right"}, focus=680))
sc("The plane tips nose-down. The engines scream. And then, the roar just stops.",
   SKY([ELEC(x=640, y=300, s=1.4, bank=28, dy=200, dxDur=4)], c="#2a323c", fx=["rain", "lightning", "shake"], storm=2, focus=640))
sc("The next thing you know, you're outside. Wind. Rain. Silence. The seat next to you is empty.",
   SKY([R(FALLROW(-8), 640, 440, 1.1)], c="#5a646e", fx=["rain"], focus=640))
sc("You'll say it later like this. I didn't leave the plane. The plane left me.",
   SKY([R(FALLROW(30), 640, 460, .9)], c="#5a646e", fx=["rain"], bubble={"text": "THE PLANE LEFT ME", "x": 640, "y": 140, "at": "@plane"}, focus=640))
sc("You're still strapped into your row of three seats. And it's spinning, as you fall.",
   SKY([R(FALLROW(150), 640, 360, .8)], c="#7a848e", fx=["rain"], cam="zoom", focus=640))
sc("Below you, the forest looks like broccoli. Endless green heads, rushing closer.",
   TOP([R(FALLROW(200), 640, 360, .45)], river=False, cam="zoom", bubble={"text": "BROCCOLI", "x": 420, "y": 160, "at": "@broccoli"}, focus=640))
sc("Then, everything goes black.",
   V("black", [], focus=640))

# ---------------- ALONE ----------------
ch("DECEMBER 25  ·  ALONE", "December 25: Alone")
sc("Christmas morning. You open your eyes. Your watch says nine o'clock.",
   OBJ(WATCH, .9, "#24402e", y=360, badge=["DEC 25, 1971", "9 AM"], focus=640))
sc("You're lying under your row of seats, on the floor of the jungle. You're alive.",
   JG([R(rot(SEATROW(), 12), 720, 520, .8), JUN(520, 540, 1.1, pose="sleep", face="worry")], "day", None, 9, focus=640))
sc("You can't see well. One eye is swollen shut, and your glasses are gone. And you're very nearsighted.",
   JG([JUN(640, 700, 1.5, face="worry"), R(GLASSES, 1010, 520, .45)], "day", None, 10, focus=640))
sc("Your collarbone is broken. There's a deep cut on your arm, and another on your leg. You have a concussion.",
   JG([JUN(640, 680, 1.3, face="sad"), T("BROKEN COLLARBONE", fs=50, y=140, at="@broken")], "day", None, 10, focus=640))
sc("You're wearing a short summer dress, and one sandal. The other one is gone.",
   JG([R(SANDAL, 640, 440, .85), SO("ONE SANDAL", y=150)], "day", None, 11, focus=640))
sc("And your mother isn't here.",
   JG([R(rot(SEATROW(), 12), 640, 560, .8)], "day", None, 9, focus=640))
sc("You call for her. Again, and again. Only the forest answers.",
   JG([JUN(640, 680, 1.1, face="sad", pose="armsup")], "day", None, 12, bubble={"text": "MAMA!", "x": 640, "y": 170, "at": "@call"}, focus=640))
sc("Strangely, you're not afraid. This is the same forest you grew up in. You know its sounds.",
   JG([JUN(640, 680, 1.1, face="calm")], "day", None, 12, focus=640))
sc("You spend a day searching. You find a little bag of sweets from the plane. It's all the food you'll have.",
   JG([JUN(460, 680, 1.1, face="look"), R(CANDY, 840, 470, .9)], "day", None, 13, focus=640))
sc("Overhead, you hear planes and helicopters. Peru is searching for Flight five-oh-eight.",
   JG([JUN(640, 680, 1.1, face="look", pose="wave")], "day", None, 14, bubble={"text": "HERE!", "x": 640, "y": 170, "at": "@helicopters"}, focus=640))
sc("But from up there, the jungle is a solid green roof. Nobody can see you down here.",
   TOP([ELEC(x=400, y=180, s=.5, dx=500, dxDur=7, c="#d8dce0", name="")], focus=640))

# ---------------- CHOICE ----------------
ch("YOUR CHOICE  ·  WAIT OR WALK", "Your choice: Wait or walk")
sc("So here's your choice. Stay by the seats, and wait to be found?",
   JG([R(rot(SEATROW(), 12), 420, 560, .6), JUN(760, 680, 1.1, face="worry")], "day", None, 9, bubble={"text": "WAIT HERE?", "x": 640, "y": 160, "at": "@stay"}, focus=640))
sc("Or walk away, alone and hurt, into the rainforest?",
   JG([JUN(640, 680, 1.1, face="worry", pose="walk")], "day", None, 15, bubble={"text": "WALK AWAY?", "x": 640, "y": 160, "at": "@walk"}, focus=640))
sc("Then you hear it. A trickle. Water.",
   JG([JUN(460, 650, 1.0, face="look")], "day", "creek", 16, bubble={"text": "WATER!", "x": 820, "y": 180, "at": "@water"}, focus=640))
sc("Your father's rule. Follow the water downstream. Little streams become bigger streams, then rivers. And rivers are where people live.",
   PLAIN([R(DOWNSTREAM())], "#2b5a36", focus=640))
sc("You leave the seats behind, and follow the water.",
   JG([JUN(640, 690, 1.0, face="stern", pose="walk", dx=160, dxDur=6)], "day", "creek", 17, badge=["DEC 26, 1971", "DAY 2"], focus=640))

# ---------------- STREAM ----------------
ch("DAYS 2-4  ·  THE STREAM", "Days 2-4: The stream")
sc("The jungle is too thick to walk through. So you walk in the stream itself.",
   JG([JUN(640, 700, 1.0, face="stern", pose="walk")], "grey", "creek", 18, focus=640))
sc("You've only got one sandal. So you use it to poke the ground in front of you.",
   JG([R(LEAVES(), 640, 520, 1.2), R(rot(SANDAL, -30), 640, 400, .6)], "day", None, 19, focus=640))
sc("Snakes hide in the dead leaves. Your father taught you, always look before you step.",
   JG([R(LEAVES(), 640, 540, 1.2), R(SNAKE, 640, 520, .9)], "day", None, 20, focus=640))
sc("At night, you sit against a tree in the dark, while insects bite every bit of skin they can find.",
   JG([JUN(640, 690, 1.0, face="sad", pose="sit")], "night", None, 20, focus=640))
sc("On the fourth day, you find another row of seats from the plane, driven deep into the ground. Three passengers are still in them.",
   JG([R(rot(SEATROW(), 180), 640, 520, .7), JUN(1000, 680, 1.0, face="sad", flip=True)], "grey", None, 21, badge=["DEC 28, 1971", "DAY 4"], focus=760))
sc("You don't look for long. None of them is your mother.",
   JG([JUN(640, 680, 1.1, face="sad", pose="cover")], "grey", None, 22, focus=640))
sc("That same day, the sweets run out.",
   JG([R(CANDYF(False), 640, 470, .9), SO("NO FOOD", y=150)], "grey", None, 23, focus=640))
sc("Then you hear a sound you know. A strange, croaking call. Hoatzins.",
   JG([R(HOATZIN, 640, 380, 1.1)], "day", None, 24, bubble={"text": "CROAK!", "x": 940, "y": 160, "at": "@croaking"}, focus=640))
sc("Your mother taught you, hoatzins nest near big, open water.",
   JG([MUM(460, 650, 1.0, face="happy", pose="point"), R(HOATZIN, 860, 330, .6)], "day", None, 25, focus=640))
sc("You follow the birds. And the stream opens onto a wide, brown river.",
   JG([JUN(300, 690, .9, face="happy")], "day", "river", 26, focus=500))

# ---------------- RIVER ----------------
ch("DAYS 5-9  ·  THE RIVER", "Days 5-9: The river")
sc("The banks are walls of thorns and roots. The easiest road down this river is the river.",
   JG([JUN(640, 560, .8, face="look")], "grey", "river", 27, badge=["DEC 29, 1971", "DAY 5"], focus=640))
sc("Your choice. Fight through the plants on the bank? Or get into the water?",
   JG([JUN(640, 600, .9, face="worry"), WF(540)], "grey", "river", 27, bubble={"text": "THE BANK?", "x": 480, "y": 170, "at": "@fight"}, bubble2={"text": "THE WATER?", "x": 820, "y": 300, "at": "@water", "tail": "right"}, focus=640))
sc("You get in. You float down the middle, with the current. Caimans rest on the banks, and they rarely attack people.",
   JG([R(CAIMAN, 1020, 470, 1.0), JUN(560, 620, .9, face="stern", pose="armsup"), WF(540)], "day", "river", 28, focus=640))
sc("In the shallows, you shuffle your feet. Stingrays hide in the sand. A shuffle warns them, so they swim away.",
   PLAIN([R(RAY, 640, 300, .9), SO("SHUFFLE", y=120, fs=56, at="@shuffle")], "#8a7650", focus=640))
sc("Every day, it rains. Every night, you shiver, in a thin, wet dress, with nothing to cover you.",
   JG([JUN(640, 690, 1.0, face="sad", pose="sit", shiver=1)], "night", None, 29, fx=["rain"], focus=640))
sc("The sun burns your back so badly, the skin peels away.",
   JG([JUN(640, 620, .9, face="sad"), WF(540)], "day", "river", 30, focus=640))
sc("And the cut on your arm is getting worse. Flies have laid eggs in it. Tiny maggots are living in the wound.",
   JG([JUN(640, 690, 1.3, face="worry")], "grey", None, 31, bubble={"text": "MY ARM...", "x": 640, "y": 170, "at": "@arm"}, focus=640))
sc("You find a little frog, bright as a jewel. You're starving. But you know it could be poisonous, so you leave it.",
   JG([R(FROG, 640, 450, .8)], "day", None, 32, bubble={"text": "POISON?", "x": 900, "y": 180, "at": "@poisonous"}, focus=640))
sc("You keep telling yourself your father's rule. Don't panic. Find water. Follow it.",
   JG([JUN(640, 620, .9, face="stern"), WF(540)], "grey", "river", 30, bubble={"text": "DON'T PANIC", "x": 640, "y": 170, "at": "@panic"}, focus=640))
sc("The search planes fly over less and less. Then, they stop.",
   TOP([ELEC(x=360, y=170, s=.4, dx=500, dxDur=3.5, c="#d8dce0", name="", until=3.4)], focus=640))
sc("You're alone, and every day, you're weaker. But you keep going downstream.",
   JG([JUN(560, 630, .85, face="sad", dx=120, dxDur=8), WF(550)], "dusk", "river", 33, badge=["JAN 1, 1972", "DAY 9"], focus=640))

# ---------------- FATHER ----------------
ch("MEANWHILE  ·  THE SEARCH", "Meanwhile: The search")
sc("Far away, in Pucallpa, your father is waiting. The plane never landed.",
   V("airfield", [DAD(640, 650, 1.2, face="worry")], time="grey", label="PUCALLPA", badge=["DEC 1971", "PUCALLPA"], focus=640))
sc("Day after day, the search finds nothing. Many people are sure that nobody could have survived.",
   PLAIN([NEWS("FLIGHT 508", "NO SURVIVORS?"), DAD(1000, 650, 1.0, face="sad")], "#4a3a32", focus=760))
sc("Another man will never forget this flight. A young German filmmaker, Werner Herzog.",
   JG([HERZ(640, 650, 1.2, face="look")], "day", None, 34, focus=640))
sc("He was scouting the jungle for a movie, and he was supposed to be on Flight five-oh-eight. His plans changed at the last minute.",
   V("airfield", [ELEC(x=820, y=470, s=1.0, gear=True), HERZ(380, 650, 1.1, face="shock")], time="day", label="LIMA", bubble={"text": "PLANS CHANGED", "x": 380, "y": 170, "at": "@plans"}, focus=560))
sc("Twenty-seven years later, he'll come back to this jungle, to make a film about you.",
   JG([R(CAMERA, 420, 480, .8), OLDJ(820, 650, 1.1, face="calm")], "day", None, 35, badge=["1998", "WINGS OF HOPE"], focus=640))

# ---------------- BOAT ----------------
ch("DAY 10  ·  THE BOAT", "Day 10: The boat")
sc("On the tenth day, you can barely stand. Then you see something on the riverbank. A boat.",
   JG([R(BOAT, 760, 520, .7), JUN(300, 600, .85, face="shock")], "day", "river", 36, badge=["JAN 2, 1972", "DAY 10"], focus=600))
sc("At first, you think you're dreaming. You touch it. It's real.",
   JG([R(BOAT, 760, 560, .9), JUN(400, 620, 1.0, face="happy", pose="point")], "day", "river", 36, focus=640))
sc("A path leads up from the water, to a little hut with a palm-leaf roof. Nobody's there.",
   JG([R(HUT, 640, 620, 1.1)], "dusk", None, 37, focus=640))
sc("Inside, there's an outboard motor, and a can of fuel.",
   JG([R(HUT, 640, 620, 1.1), R(CAN, 760, 600, .5)], "dusk", None, 37, focus=700))
sc("Once, you saw your father treat a pet's wound with fuel. So you pour some on your arm.",
   JG([JUN(560, 680, 1.2, face="worry"), R(CAN, 700, 360, .45), R(POUR, 660, 400, 1)], "dusk", None, 38, focus=640))
sc("It burns. Badly. But the maggots crawl out, and you pick out as many as you can.",
   JG([JUN(640, 680, 1.3, face="shock")], "dusk", None, 38, bubble={"text": "IT BURNS!", "x": 640, "y": 160, "at": "@burns"}, focus=640))
sc("Now, the biggest choice of all. Take the boat, and go down the river on your own?",
   JG([R(BOAT, 760, 560, .9), JUN(420, 620, 1.0, face="worry")], "dusk", "river", 36, bubble={"text": "TAKE THE BOAT?", "x": 640, "y": 160, "at": "@take"}, focus=640))
sc("Or wait here, for whoever owns it?",
   JG([R(HUT, 640, 620, 1.1), JUN(640, 680, .9, face="worry")], "dusk", None, 37, bubble={"text": "WAIT?", "x": 640, "y": 140, "at": "@wait"}, focus=640))
sc("You don't take it. It isn't yours, and you're too weak to handle it anyway. You lie down in the hut, and wait.",
   JG([R(HUT, 640, 590, 1.1), JUN(640, 520, 1.0, pose="sleep", face="sleep")], "night", None, 37, focus=640))

sc("For the first time in ten days, you sleep under a roof.",
   JG([R(HUT, 640, 620, 1.1)], "night", None, 37, focus=640))
# ---------------- VOICES ----------------
ch("DAY 11  ·  VOICES", "Day 11: Voices")
sc("The next afternoon, you hear voices. Men's voices, speaking Spanish.",
   JG([R(HUT, 640, 590, 1.1), JUN(640, 520, 1.0, pose="sleep", face="look")], "day", None, 37, bubble={"text": "VOICES!", "x": 900, "y": 160, "at": "@voices"}, badge=["JAN 3, 1972", "DAY 11"], focus=640))
sc("Three forest workers walk out of the trees, and stop. In their hut, there's a pale, blond girl, covered in bites.",
   JG([W1(360, 650, 1.0, face="shock"), W2(560, 650, 1.0, face="shock"), W3(760, 650, 1.0, face="shock"), JUN(1040, 650, 1.0, face="worry", flip=True)], "day", None, 39, focus=700))
sc("For a moment, they think you might be a water spirit, from the old stories.",
   JG([W1(420, 650, 1.1, face="shock"), W2(660, 650, 1.1, face="shock")], "day", None, 39, bubble={"text": "A SPIRIT?", "x": 540, "y": 160, "at": "@spirit"}, focus=540))
sc("You tell them, in Spanish, that you were on the LANSA plane.",
   JG([W2(460, 650, 1.0, face="look"), JUN(780, 650, 1.0, face="calm", flip=True)], "day", None, 39, bubble={"text": "LANSA...", "x": 780, "y": 170, "at": "@LANSA", "tail": "right"}, focus=640))
sc("They clean your wounds, and give you food. The next day, they take you down the river in a canoe, for about eleven hours.",
   JG([W1(500, 590, .7, face="calm"), JUN(640, 590, .7, face="calm"), W3(780, 590, .7, face="calm"), R(BOAT, 640, 560, .9)], "day", "river", 40, focus=640))
sc("A small plane flies you to Pucallpa. And there, at last, your father is waiting.",
   V("hospital", [JUN(520, 650, 1.0, face="happy"), DAD(800, 650, 1.1, face="happy", flip=True)], badge=["JAN 1972", "PUCALLPA"], focus=640))

# ---------------- AFTER ----------------
ch("AFTERWARD  ·  HOW WE KNOW", "Afterward: How we know")
sc("From your directions, searchers finally find the wreck, deep in the forest. You even help them, from the air.",
   TOP([I("plane", x=420, y=200, s=.45, dx=300, dxDur=6, c="#d8dce0"), R('<g stroke="#1a1a1a" stroke-width="6"><path d="M-30 -30 L30 30 M30 -30 L-30 30" stroke="#e8c14a" stroke-width="18"/></g>', 900, 440, 1)], badge=["JAN 1972", "THE WRECK"], focus=640))
sc("Later reports said up to fourteen other people survived the crash, but died before help could come.",
   V("black", [T("UP TO 14", fs=70, y=300, at=.2, c="#f3efe6")], focus=640))
sc("Your mother, Maria, was found on January twelfth.",
   PLAIN([R(FEATHER, 640, 380, .9)], "#1e2a24", badge=["JAN 12, 1972", None], focus=640))
sc("In 1998, you go back to the crash site with Werner Herzog. Pieces of the plane are still lying where they fell.",
   JG([OLDJ(480, 650, 1.1, face="sad"), HERZ(760, 650, 1.0, face="calm"), R('<g stroke="#1a1a1a" stroke-width="6"><circle r="60" fill="#3a3a3e"/><circle r="24" fill="#9aa0a8"/><circle cx="140" r="60" fill="#3a3a3e"/><circle cx="140" r="24" fill="#9aa0a8"/></g>', 960, 600, .6)], "day", None, 43, badge=["1998", "CRASH SITE"], focus=640))
sc("Investigators blamed the decision to fly into the storm. Eleven days after the crash, LANSA lost its permit, and never flew again.",
   PLAIN([NEWS("LANSA", "GROUNDED")], "#4a3a32", badge=["JAN 1972", "LANSA"], focus=640))
sc("Why did you survive the fall? Nobody knows for sure. Maybe the storm's updraft, maybe the spinning seats, maybe the thick trees that caught you.",
   JG([R(rot(SEATROW(), 12), 640, 520, .8), T("?", fs=120, y=170, at=.3)], "day", None, 9, badge=["DEC 24, 1971", "THE FALL"], focus=640))
sc("But surviving the jungle wasn't luck. It was everything your parents had taught you.",
   JG([DAD(400, 650, 1.0, face="happy"), JUL(640, 650, 1.0, face="happy"), MUM(880, 650, 1.0, face="happy")], "day", None, 5, focus=640))
sc("You became a biologist, like them. Doctor Juliane Diller. Today, you run Panguana, and help protect the forest that saved you.",
   JG([R(STATION(), 820, 600, .7), OLDJ(400, 650, 1.1, face="happy")], "day", None, 5, badge=["TODAY", "PANGUANA"], focus=560))

sc("You write a book about those eleven days, called When I Fell From the Sky. And in 2019, Peru gives you one of its highest honors.",
   JG([OLDJ(640, 650, 1.1, face="happy")], "day", None, 5, badge=["2019", "ORDER OF MERIT"], focus=640))
# ---------------- ANSWER ----------------
ch("THE ANSWER", "The answer")
sc("So, would you have survived? Ninety-one people didn't. Only one walked out.",
   TOP([I("count", to=1, post=" WALKED OUT", at=.2, dur=.6, y=300)], badge=["1971", "THE ANSWER"], focus=640))
sc("What saved you was simple, and hard. Stay calm. Find water. Follow it. And watch every single step.",
   JG([JUN(640, 690, 1.0, face="stern", pose="walk")], "day", "creek", 17, focus=640))
sc("A seventeen-year-old who didn't panic, who followed the water, and tested every step for eleven days, with one white sandal.",
   JG([R(SANDAL, 640, 430, .9)], "day", "creek", 41, focus=640))
sc("Would you have waited by the wreck, or followed the water? Tell me in the comments. And subscribe, for a new true story every day.",
   JG([JUN(640, 690, 1.2, face="look")], "day", "creek", 42, bubble={"text": "WAIT?", "x": 520, "y": 150}, bubble2={"text": "FOLLOW THE WATER?", "x": 780, "y": 280, "at": 2.4, "tail": "right"}, badge=["1971", "YOUR CHOICE"], focus=640))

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
TAIL = "\n\nAnimated story based on Juliane Koepcke's own accounts."
SUB = "\n\nSubscribe for a new true story every day."
TAGS = "\n\n#History #JulianeKoepcke #Survival #Shorts"
shorts = [
 {"label": "ONE SANDAL", "footer": FS, "rate": "+6%", "title": "You Have One Sandal and 11 Days to Walk Out of the Amazon #Shorts",
  "description": "Christmas 1971: a 17-year-old fell from a plane into the Peruvian rainforest and walked out 11 days later, with one sandal and a bag of sweets. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("one sandal.", v=JG([R(SANDAL, 640, 430, .8), SO("ONE SANDAL", y=150, fs=42)], "day", None, 11, focus=640)),
             B("Christmas, 1971. You're seventeen, and you just fell two miles into the Amazon, still strapped to your seat.", "Christmas morning. You open your eyes"),
             B("Your glasses are gone. Your collarbone is broken. All you have is a little bag of sweets.", "You spend a day searching", fx=780),
             B("You follow a stream, and you poke the leaves ahead with your only sandal, because snakes hide there.", "You've only got one sandal"),
             B("On day ten, you find a boat. On day eleven, three forest workers find you.", "Three forest workers walk out"),
             B("Juliane Koepcke walked out of the jungle alive. All she had left on her feet was", "You're alone, and every day")]},
 {"label": "WAIT OR WALK", "footer": FS, "rate": "+6%", "title": "Your Plane Is Gone. Wait at the Wreck, or Follow the Water? #Shorts",
  "description": "Christmas Day, 1971: Juliane Koepcke, 17, woke up alone in the Amazon after her plane broke apart. Search planes flew overhead. She had to choose. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("follow the water.", v=JG([JUN(640, 650, 1.1, face="worry"), SO("THE WATER?", y=170, fs=48)], "day", "creek", 16, focus=640)),
             B("Christmas, 1971. Your plane broke apart in a storm. You woke up under your seat, in the Amazon. Alone.", "You're lying under your row of seats", fx=600),
             B("Search planes fly overhead. But from up there, the jungle is a solid green roof.", "But from up there"),
             B("Your choice. Wait at the wreck to be found? Or walk away, injured, into the rainforest?", "So here's your choice"),
             B("Seventeen-year-old Juliane Koepcke walked. Eleven days later, she reached people.", "Three forest workers walk out"),
             B("Because her father had taught her one rule. If you're ever lost in the jungle,", "Your father's rule")]},
 {"label": "THE FALL", "footer": FS, "rate": "+6%", "title": "She Fell 2 Miles Strapped to Her Seat and Woke Up in the Amazon #Shorts",
  "description": "December 24, 1971: lightning hit LANSA Flight 508 over Peru. 17-year-old Juliane Koepcke fell about two miles, still in her row of seats, and woke up on the jungle floor. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("still strapped to her seat.", v=SKY([R(FALLROW(18), 640, 470, .75), SO("2 MILES", y=150, fs=56)], fx=["rain"], focus=640)),
             B("Christmas Eve, 1971. A plane over Peru flies straight into a thunderstorm.", "Investigators will later say the crew"),
             B("Lightning hits the wing. A mother turns to her seventeen-year-old daughter, and says, Now it's all over.", "Your mother says, very calmly"),
             B("The plane breaks apart. The girl is outside, spinning, in her row of three seats.", "You're still strapped into your row"),
             B("The next morning, she wakes up on the jungle floor. Alive. Ninety-one others aren't.", "You're lying under your row of seats"),
             B("Juliane Koepcke had fallen about two miles into the Amazon,", "Below you, the forest looks like broccoli")]},
 {"label": "HERZOG", "footer": FS, "rate": "+6%", "title": "A Famous Film Director Was Supposed to Be on This Plane #Shorts",
  "description": "Werner Herzog was supposed to fly on LANSA Flight 508 on Christmas Eve, 1971. His plans changed. Only one of the 92 people aboard survived. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("supposed to be on this plane.", v=V("airfield", [ELEC(x=640, y=440, s=1.1, gear=True), SO("FLIGHT 508", y=150, fs=54)], time="day", label="LIMA", focus=640)),
             B("December 1971. A young German filmmaker, Werner Herzog, is scouting the Peruvian jungle for a movie.", "Another man will never forget"),
             B("He's booked on LANSA Flight five-oh-eight, on Christmas Eve. Then his plans change at the last minute.", "He was scouting the jungle", fx=420),
             B("Flight five-oh-eight flies into a storm, and breaks apart. Ninety-one people die. One seventeen-year-old girl survives.", "Then you see it. A bright light"),
             B("Twenty-seven years later, Herzog took her back to the crash site, to film her story. He was", "Twenty-seven years later")]},
 {"label": "THE BOAT", "footer": FS, "rate": "+6%", "title": "You Find a Boat After 10 Days Lost in the Amazon. Take It, or Wait? #Shorts",
  "description": "January 1972: after ten days alone in the rainforest, Juliane Koepcke, 17, found a boat and a hut. She had to decide what to do next. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("take the boat.", v=JG([R(BOAT, 640, 560, .9), SO("TAKE IT?", y=170, fs=54)], "day", "river", 36, focus=640)),
             B("Ten days ago, your plane fell into the Amazon. You've followed a river ever since, starving and hurt.", "You're alone, and every day"),
             B("Then, on the riverbank, a boat. And a little hut with a can of fuel.", "On the tenth day, you can barely stand"),
             B("Your choice. Take the boat downriver on your own? Or wait for whoever owns it?", "Or wait here, for whoever owns it"),
             B("Juliane Koepcke waited. The next day, three forest workers came back, and saved her life.", "Three forest workers walk out"),
             B("Sometimes, the bravest choice is not to", "You don't take it. It isn't yours")]},
]

EP = {
 "slug": "koepcke-1971",
 "title": "Alone in the Amazon, 1971",
 "title_yt": "You Fell 2 Miles Into the Amazon, 1971: Would You Have Survived?",
 "description": "Christmas Eve, 1971. You're seventeen, in a window seat on LANSA Flight 508 over the Peruvian rainforest. Half an hour later, the plane is gone, and you're falling two miles, still strapped to your row of seats. You wake up on the jungle floor with a broken collarbone, one sandal and a bag of sweets. Do you wait at the wreck, or follow the water? This is the true story of Juliane Koepcke, the only survivor of 92 people.\n\n{CHAPTERS}\n\nSources: Juliane Koepcke's own accounts (interviews in The Guardian/Irish Times and VICE; memoir \"When I Fell From the Sky\", 2011); Wikipedia, \"LANSA Flight 508\" and \"Juliane Koepcke\" (official investigation summary); ExplorersWeb, \"Her Plane Disintegrated in Mid-Air...\"; HowStuffWorks, \"How Juliane Koepcke Survived the Crash of LANSA Flight 508\"; El Peruano, \"Koepcke, guardiana amazónica\"; Werner Herzog, \"Wings of Hope\" (1998).\n\nTold from Juliane Koepcke's point of view, based on what she has said and written. Accounts differ on small details (10 or 11 days, gasoline or diesel); nobody knows for sure why she survived the fall. Told with restraint.\n\nAnimated story: visuals and narration are computer-generated, based on historical accounts.\n\n#History #Survival #JulianeKoepcke",
 "tags": ["juliane koepcke", "lansa flight 508", "plane crash survivor", "amazon survival", "sole survivor", "fell from the sky", "peru 1971", "survival story", "rainforest", "wings of hope", "werner herzog", "true story", "would you survive", "animated history", "christmas eve 1971"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "2 MILES\nDOWN",
 "thumb_scene": None, "thumb_t": 1.5, "thumb_dx": 260,
 "title_card": {"after_scene": 5, "lines": ["ALONE IN THE AMAZON, 1971", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("In about half an hour")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-24-koepcke-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk}
        exec(open(STAND).read(), ns)
        shorts.insert(2, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

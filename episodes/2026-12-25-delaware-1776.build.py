import json, os, sys, math, runpy, random
# Washington crosses the Delaware, night of 25-26 December 1776, and the Battle of Trenton (analyst's dated queue item for Fri 2026-12-25, 250th anniversary).
# Sources: Mount Vernon, "10 Facts About Washington's Crossing of the Delaware River" (2,400 men, Durham boats 40-60 ft, 18 cannon, 29-33 F, nor'easter by 11 PM,
# "Victory or Death", white paper in hats, Rall "Let them come", Leutze 1851); HISTORY.com, "How Weather Helped Washington" (Greenwood quotes, last man ashore 3 AM,
# Hessian diary "We have not slept one night in peace"); Journal of the American Revolution, "Christmas Night, 1776: How Did They Cross?" (16 Durhams + 4-5 ferry flats,
# Glover's 14th Continental, Knox "Floating ice in the river made the labor almost incredible", horses on the flats, 3 men per horse); American Battlefield Trust,
# "Trenton: A glorious day for our country" (Wilkinson's memoir: wet muskets, Rall shot from his horse, "this is a glorious day for our country", captures);
# Wikipedia "Battle of Trenton" (22 Hessians killed, 83 wounded, 896 captured; 2 Americans dead of exposure, 5 wounded; Greenwood: not a drop of liquor; Monroe and Riker;
# Wiederholdt; Cadwalader/Ewing); American Heritage, "I Never Have Seen Washington So Determined" (Bostwick: "keep by your officers"); Hektoen International,
# "Doctor Riker's Decision" (Monroe, 18; Riker: "I'm a doctor, and I may be of help to some poor fellow"); OPB/NPR, "Volunteers reenact... 250 years later" (Dec 2026).
_HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(_HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
P, I, V, at, R, lk, mk, T, K = G["P"], G["I"], G["V"], G["at"], G["R"], G["lk"], G["mk"], G["T"], G["K"]
CLOCK, PLAIN = G["CLOCK"], G["PLAIN"]

# ---------- people ----------
YOU = mk("byron", {"coat": "#6a5238", "cuffs": "#d8c8a8", "hair": "#4a2f1c", "scarf": "#b8322a"})          # "you": a Continental private
MATE = mk("bulkeley", {"coat": "#5a5a48", "capc": "#3a4a3a", "hair": "#6b4a2a", "beard": 0})              # your tentmate
WASH = mk("baynes", {"coat": "#22385c", "cuffs": "#d8b878", "wig": "#e9e4da"})                            # George Washington
KNOX = mk("byron", {"coat": "#2a3a5a", "cuffs": "#d8b878", "hair": "#3a2a1c"})                           # Henry Knox (big man: s 1.25)
GLOV = mk("bulkeley", {"coat": "#2a3a5a", "capc": "#b8322a", "hair": "#b8642a", "beard": 0})            # Marblehead mariner
GLOV2 = mk("bulkeley", {"coat": "#2a3a5a", "capc": "#3b4a5a", "hair": "#1f1a14", "beard": 1})
GREEN = mk("bulkeley", {"coat": "#6a5238", "capc": "#6b4a2a", "hair": "#c89a4a", "beard": 0})             # John Greenwood, fifer, 16
RALL = mk("king41", {"coat": "#22385c", "cuffs": "#b8322a", "hair": "#d8d0c0", "beard": 0})              # Colonel Johann Rall
HES = mk("byron", {"coat": "#22385c", "cuffs": "#b8322a", "hat": "mitre", "hatc": "#c9a54a", "hair": "#d8d0c0"})   # Hessian grenadier
HES2 = mk("byron", {"coat": "#1d2f4f", "cuffs": "#e8c14a", "hat": "mitre", "hatc": "#b8bec4", "hair": "#6b4a2a"})
MON = mk("byron", {"coat": "#22385c", "cuffs": "#f3efe6", "hair": "#8a5a32"})                            # Lt. James Monroe, 18
RIK = mk("townsman", {"coat": "#4a3a2a", "hair": "#2a2018"})                                            # Dr. John Riker
SULL = mk("baynes", {"coat": "#2a3a5a", "cuffs": "#d8b878", "wig": "#d8d0c0"})                           # an officer
TODAY = mk("modern", {"coat": "#3a5a7a", "hair": "#5a4030"})

# ---------- raw helpers ----------
def rot(svg, a): return f'<g transform="rotate({a})">{svg}</g>'
def MINI(hat="tricorn", c="#6a5238", hc="#1f1f24", pole=False, arm=0):
    """small standing soldier for boats: body + head + hat (feet at 0)"""
    s = f'<g stroke="#1a1a1a" stroke-width="4"><path d="M-22 -120 L22 -120 L28 0 L-28 0Z" fill="{c}"/><circle cy="-148" r="30" fill="#fff"/>'
    if hat == "tricorn": s += f'<path d="M-42 -160 Q0 -172 42 -160 L28 -180 Q0 -196 -28 -180Z" fill="{hc}"/>'
    elif hat == "knit": s += f'<path d="M-29 -156 Q-28 -186 0 -186 Q28 -186 29 -156Z" fill="{hc}"/>'
    s += '<circle cx="-9" cy="-150" r="3.5" fill="#1a1a1a"/><circle cx="9" cy="-150" r="3.5" fill="#1a1a1a"/>'
    if pole: s += f'<path d="M18 -100 L{120 + arm} 160" stroke="#8a6a42" stroke-width="9"/>'
    return s + '</g>'
def DURHAM(n=8, poles=True, ice=False, horse=False):
    """a 1776 Durham boat, side view (60 ft ore boat), men standing, two polers"""
    cols = ["#6a5238", "#5a5a48", "#2a3a5a", "#7a5a3a", "#4a4a3a", "#22385c"]
    s = ''
    for i in range(n):
        x = -300 + i * 600 / max(1, n - 1)
        hat = "knit" if i in (0, n - 1) else "tricorn"
        s += at(MINI(hat, cols[i % 6], "#b8322a" if hat == "knit" else "#1f1f24", pole=poles and i in (0, n - 1), arm=(i % 2) * 20), x, -10 - (i % 2) * 6, .78)
    s += ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-400 -40 L400 -40 L340 40 L-340 40Z" fill="#3a2a1e"/><path d="M-380 -24 L380 -24" stroke="#6a4a2e" stroke-width="7"/>'
          '<path d="M-400 -40 L-440 -70 L-360 -40 M400 -40 L440 -70 L360 -40" fill="#3a2a1e"/></g>')
    if ice: s += '<g stroke="#1a1a1a" stroke-width="4" fill="#f3f6f8"><path d="M-380 -38 l40 -10 l30 10Z"/><path d="M120 -40 l50 -12 l40 12Z"/></g>'
    return s
def FLOES(seed=1, y0=460, n=14, c="#eef3f6", y1=700):
    rnd = random.Random(seed); s = ''
    for _ in range(n):
        x, y, w = rnd.randint(-40, 1300), rnd.randint(y0, y1), rnd.randint(60, 160)
        h = w * .28
        s += f'<path d="M{x - w / 2} {y} L{x - w / 3} {y - h} L{x + w / 4} {y - h * 1.1} L{x + w / 2} {y - h * .3} L{x + w / 3} {y + h * .4}Z" fill="{c}" stroke="#1a1a1a" stroke-width="4" opacity=".95"/>'
    return s
def GUN(c="#3a3f3a"):
    """field cannon with wheels, nose right"""
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-170 10 L40 -20 L40 10 L-170 40Z" fill="#7a5a3a"/>'
            f'<path d="M-30 -60 L190 -48 L190 -22 L-30 -10Z" fill="{c}"/><circle cx="-34" cy="-35" r="22" fill="{c}"/><rect x="186" y="-56" width="16" height="42" fill="{c}"/>'
            '<circle cx="20" cy="20" r="62" fill="none" stroke-width="12"/><circle cx="20" cy="20" r="62" fill="none" stroke="#8a6a42" stroke-width="6"/>'
            + ''.join(f'<path d="M20 20 L{20 + 60 * math.cos(a):.0f} {20 + 60 * math.sin(a):.0f}" stroke-width="5"/>' for a in [i * math.pi / 4 for i in range(8)]) + '<circle cx="20" cy="20" r="12" fill="#5a4030"/></g>')
HORSE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-80 0 L-74 -90 M-50 0 L-48 -90 M60 0 L56 -90 M86 0 L80 -90" stroke-width="13" stroke-linecap="round"/>'
         '<path d="M-110 -150 Q-120 -200 -60 -200 L80 -200 Q120 -200 120 -150 L120 -96 Q100 -76 60 -80 L-60 -80 Q-110 -80 -110 -120Z" fill="#6a4a32"/>'
         '<path d="M90 -190 L150 -290 Q170 -310 196 -290 L232 -240 Q240 -222 220 -214 L170 -230 L130 -160Z" fill="#6a4a32"/><path d="M150 -296 L160 -330 L176 -300" fill="#6a4a32"/>'
         '<path d="M96 -196 Q120 -260 150 -294" stroke="#2a1a12" stroke-width="16" fill="none"/><circle cx="190" cy="-270" r="5" fill="#1a1a1a"/>'
         '<path d="M-110 -170 Q-160 -150 -150 -80" stroke="#2a1a12" stroke-width="16" fill="none"/></g>')
def TOWNROW(snow=True, night=False, ruin=False):
    """a 1776 town street: brick and clapboard houses, snowy roofs"""
    cols = ["#a8503a", "#e6dcc4", "#8a4a3a", "#d8c8a0", "#b8604a", "#e2d6bc", "#9a5a42"]
    s = ''
    for i in range(7):
        hx, w, h = -40 + i * 195, 170, 150 + (i % 3) * 24
        s += f'<rect x="{hx}" y="{560 - h}" width="{w}" height="{h}" fill="{cols[i]}" stroke="#1a1a1a" stroke-width="4"/>'
        s += f'<path d="M{hx - 12} {560 - h} L{hx + w / 2} {560 - h - 70} L{hx + w + 12} {560 - h}Z" fill="{"#f3f6f8" if snow else "#4a3e3a"}" stroke="#1a1a1a" stroke-width="4"/>'
        s += f'<rect x="{hx + w - 40}" y="{560 - h - 60}" width="22" height="40" fill="#6a3a2a" stroke="#1a1a1a" stroke-width="3"/>'
        for j in range(2):
            s += f'<rect x="{hx + 24 + j * 84}" y="{560 - h + 26}" width="38" height="44" fill="{"#ffd27a" if night else "#bfe3f2"}" stroke="#1a1a1a" stroke-width="3"/>'
        s += f'<rect x="{hx + 68}" y="{500}" width="34" height="60" fill="#4a3428" stroke="#1a1a1a" stroke-width="3"/>'
    s += f'<path d="M-20 560 L1300 560 L1300 740 L-20 740Z" fill="{"#eef2f4" if snow else "#8a7a62"}" stroke="#1a1a1a" stroke-width="5"/>'
    s += '<path d="M-20 600 L1300 590 M-20 660 L1300 650" stroke="#c8d0d8" stroke-width="6" stroke-dasharray="40 26"/>'
    return s
def SNOWSKY(night=True):
    c = "#1e2a3a" if night else "#9aa6b2"
    return f'<rect x="-20" y="-20" width="1320" height="760" fill="{c}"/>'
def SLIP(t1="VICTORY", t2="OR DEATH"):
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-300 -110 L300 -120 L310 110 L-290 120Z" fill="#efe6cc"/>'
            f'<text x="0" y="-12" text-anchor="middle" font-size="76" font-family="Georgia, serif" font-style="italic" fill="#3a2a1a" stroke="none">{t1}</text>'
            f'<text x="0" y="74" text-anchor="middle" font-size="76" font-family="Georgia, serif" font-style="italic" fill="#3a2a1a" stroke="none">{t2}</text></g>')
SLIPV = SLIP()
HATPAPER = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-170 0 Q0 -40 170 0 L110 -70 Q0 -120 -110 -70Z" fill="#1f1f24"/><path d="M-30 -80 L40 -86 L46 -30 L-26 -24Z" fill="#f7f3e6"/></g>'
NOTE = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-200 -140 L200 -150 L210 140 L-190 150Z" fill="#efe6cc"/>'
        + ''.join(f'<path d="M{-160} {-90 + i * 44} Q0 {-100 + i * 44} {150} {-88 + i * 44}" stroke="#6a5a4a" stroke-width="5" fill="none"/>' for i in range(6))
        + '<path d="M-200 -140 L210 140" stroke="#c8bca0" stroke-width="4" opacity=".6"/></g>')
FOLDED = '<g stroke="#1a1a1a" stroke-width="6"><path d="M-130 -80 L130 -86 L136 80 L-124 86Z" fill="#efe6cc"/><path d="M-130 -80 L0 10 L130 -86" fill="none"/><circle cx="0" cy="14" r="22" fill="#b8322a"/></g>'
RAGS = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-150 0 Q-160 -60 -120 -90 L-60 -100 Q-10 -60 30 -40 Q80 -30 70 0Z" fill="#b8a888"/>'
        '<path d="M-140 -40 L40 -20 M-130 -70 L-40 -60 M-100 -20 L-60 -90" stroke="#7a6a52" stroke-width="7"/><path d="M60 -2 Q90 14 110 4" stroke="#7a6a52" stroke-width="6" fill="none"/></g>')
FEET = at(RAGS, -110, 0) + at(RAGS, 130, 10)
PRINTS = lambda: ''.join(f'<ellipse cx="{120 + i * 92}" cy="{585 - (i % 2) * 26}" rx="22" ry="11" fill="#9aa4b0"/>' + (f'<ellipse cx="{126 + i * 92}" cy="{587 - (i % 2) * 26}" rx="7" ry="4" fill="#b8322a" opacity=".7"/>' if i % 3 == 1 else '') for i in range(12))
FIFE = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-220" y="-12" width="440" height="24" rx="12" fill="#c9a06a"/>' + ''.join(f'<circle cx="{x}" cy="0" r="6" fill="#1a1a1a"/>' for x in (-60, -20, 20, 60, 100, 140)) + '</g>'
DRUM = '<g stroke="#1a1a1a" stroke-width="6"><ellipse cy="-120" rx="110" ry="30" fill="#f3efe6"/><path d="M-110 -120 L-110 0 Q0 34 110 0 L110 -120" fill="#b8322a"/><path d="M-110 -110 L-50 -10 L10 -110 L70 -10 L110 -90" fill="none" stroke="#f3efe6" stroke-width="5"/><ellipse cy="0" rx="110" ry="30" fill="none"/></g>'
def CRISIS():
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-230 -300 L230 -300 L230 300 L-230 300Z" fill="#efe6cc"/>'
            '<text x="0" y="-210" text-anchor="middle" font-size="46" font-family="Georgia, serif" font-weight="bold" fill="#2a1a10" stroke="none">THE</text>'
            '<text x="0" y="-150" text-anchor="middle" font-size="46" font-family="Georgia, serif" font-weight="bold" fill="#2a1a10" stroke="none">AMERICAN</text>'
            '<text x="0" y="-90" text-anchor="middle" font-size="46" font-family="Georgia, serif" font-weight="bold" fill="#2a1a10" stroke="none">CRISIS</text>'
            '<path d="M-150 -60 L150 -60" stroke-width="4"/>'
            + ''.join(f'<path d="M-170 {-20 + i * 40} L170 {-20 + i * 40}" stroke="#8a7a62" stroke-width="6"/>' for i in range(7)) + '</g>')
def MAPD(stage=1):
    """Delaware River map: Pennsylvania left, New Jersey right, McConkey's Ferry north, Trenton south"""
    s = '<rect x="-20" y="-20" width="1320" height="760" fill="#cfc29a"/>'
    s += '<path d="M600 -20 Q560 120 620 240 Q690 380 620 500 Q560 600 600 740" stroke="#1a1a1a" stroke-width="64" fill="none"/><path d="M600 -20 Q560 120 620 240 Q690 380 620 500 Q560 600 600 740" stroke="#5f8fb4" stroke-width="54" fill="none"/>'
    lab = lambda x, y, t, fs=34, c="#fff": f'<text x="{x}" y="{y}" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="6" paint-order="stroke">{t}</text>'
    s += lab(70, 120, "PENNSYLVANIA", 38, "#f3efe6") + lab(720, 220, "NEW JERSEY", 38, "#f3efe6")
    s += '<circle cx="600" cy="170" r="16" fill="#b8322a" stroke="#1a1a1a" stroke-width="5"/>' + lab(290, 185, "McCONKEY'S FERRY", 30)
    s += '<circle cx="700" cy="520" r="20" fill="#22385c" stroke="#1a1a1a" stroke-width="5"/>' + lab(740, 532, "TRENTON", 36)
    if stage >= 2: s += '<path d="M640 180 Q800 260 850 360 Q840 450 720 510" stroke="#b8322a" stroke-width="10" stroke-dasharray="24 14" fill="none"/><path d="M640 190 Q700 330 690 500" stroke="#b8322a" stroke-width="10" stroke-dasharray="24 14" fill="none"/>' + lab(870, 330, "9 MILES", 34, "#e8c14a")
    if stage >= 3: s += '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<path d="M{x} {y} l-22 -22 M{x} {y} l22 -22" stroke="#b8322a" stroke-width="10"/>' for x, y in ((560, 620), (520, 690))) + '</g>' + lab(140, 590, "2 CROSSINGS FAIL", 32, "#e8c14a")
    return s
def FLAG13(w=200):
    h = w * .58
    s = f'<g stroke="#1a1a1a" stroke-width="4"><rect x="0" y="0" width="{w}" height="{h}" fill="#f3efe6"/>'
    s += ''.join(f'<rect x="0" y="{i * h / 13 * 2:.1f}" width="{w}" height="{h / 13:.1f}" fill="#b8322a" stroke="none"/>' for i in range(7))
    s += f'<rect x="0" y="0" width="{w * .4:.0f}" height="{h * 7 / 13:.0f}" fill="#22385c"/>'
    s += ''.join(f'<circle cx="{w * .2 + 26 * math.cos(i * 2 * math.pi / 13):.1f}" cy="{h * 3.5 / 13 + 22 * math.sin(i * 2 * math.pi / 13):.1f}" r="3.5" fill="#fff" stroke="none"/>' for i in range(13))
    return s + f'<rect x="0" y="0" width="{w}" height="{h}" fill="none"/></g>'
def PAINTING(flag=True, cross=False):
    s = ('<g stroke="#1a1a1a" stroke-width="8"><rect x="-520" y="-300" width="1040" height="600" fill="#c9a54a"/><rect x="-480" y="-262" width="960" height="524" fill="#d8c8a8"/>'
         '<path d="M-480 -262 L480 -262 L480 60 L-480 60Z" fill="#e8cfa0" stroke="none"/><path d="M-480 40 Q0 0 480 40 L480 262 L-480 262Z" fill="#5a7a8a" stroke="none"/>')
    s += at(FLOES(7, 120, 9, y1=440), -440, -60, .68)
    s += at(DURHAM(6, True), 0, 150, .8)
    s += at(MINI("tricorn", "#22385c"), -60, 118, 1.25)
    if flag: s += '<path d="M150 120 L150 -230" stroke="#4a3020" stroke-width="8"/>' + at(FLAG13(190), 150, -230, 1)
    if cross: s += '<path d="M150 -240 L350 -40 M350 -240 L150 -40" stroke="#e8c14a" stroke-width="22"/>'
    return s + '</g>'
TREE = lambda x, s=1: f'<g transform="translate({x},600) scale({s})" stroke="#1a1a1a" stroke-width="6"><path d="M-14 0 L-10 -170 L10 -170 L14 0Z" fill="#5a4030"/><path d="M0 -150 L-80 -260 M0 -170 L70 -280 M-40 -210 L-90 -230 M40 -230 L100 -230 M0 -170 L0 -300" stroke="#5a4030" stroke-width="12" fill="none"/></g>'
ORCH = ''.join(TREE(x, .9 + (i % 2) * .2) for i, x in enumerate((90, 330, 960, 1190)))
MUSKETS = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<g transform="translate({x},0) rotate({a})"><path d="M0 0 L0 -260" stroke="#3a3a3e" stroke-width="10"/><path d="M-10 0 L-14 -90 L10 -90 L12 0Z" fill="#7a5232"/></g>' for x, a in ((-60, -16), (0, 0), (60, 16))) + '</g>'
COLORS = '<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<g transform="translate({x},0)"><path d="M0 0 L0 -300" stroke="#4a3020" stroke-width="8"/><path d="M0 -300 L130 -290 L126 -190 L0 -200Z" fill="{c}"/><circle cx="64" cy="-246" r="20" fill="#e8c14a"/></g>' for x, c in ((-200, "#f3efe6"), (-40, "#e8c14a"), (120, "#b8322a"), (260, "#2f5d8c"))) + '</g>'
SHOES = ('<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<g transform="translate({x},{y})"><path d="M-60 0 Q-64 -40 -30 -46 L30 -50 Q70 -30 70 0Z" fill="#3a2a1e"/><rect x="-12" y="-56" width="30" height="12" fill="#c9a54a"/></g>' for x, y in ((-160, 0), (-40, -20), (80, 0), (200, -14), (-100, 40), (140, 40))) + '</g>')
COIN = '<g stroke="#1a1a1a" stroke-width="6"><circle r="120" fill="#c9a54a"/><circle r="94" fill="none" stroke="#8a6a2a" stroke-width="5"/><text x="0" y="34" text-anchor="middle" font-size="110" font-weight="bold" fill="#5a4a1a" stroke="none">$10</text></g>'
WATCH = lambda h, m: at(CLOCK(h, m), 0, 0, 1)
def BOOTPRINTSV(): return PRINTS()

# ---------- scene shortcuts ----------
BANK = lambda items=(), time="night", **kw: V("maine", items, **lk({"time": time, "shoreY": 580, "pines": True}, **kw))      # Delaware riverbank
ROAD = lambda items=(), time="night", **kw: V("maine", items, **lk({"time": time, "road": True}, **kw))                      # snowy Jersey road
RIV = lambda items=(), seed=1, storm=2, **kw: V("river", [R(FLOES(seed))] + list(items), **lk({"time": "night", "storm": storm}, **kw))
TOWN = lambda items=(), time="grey", night=False, **kw: V("plain", [R(SNOWSKY(False) if not night else SNOWSKY()), R(TOWNROW(True, night))] + list(items), **lk({"color": "#9aa6b2", "time": time}, **kw))
CAMP = lambda items=(), time="day", **kw: V("maine", items, **lk({"time": time, "road": True}, **kw))
ROOMV = lambda items=(), **kw: V("room", items, **lk({"wall": "#c8b898", "time": "night", "winX": 1090, "fireplace": True}, **kw))
OBJ = lambda svg, s=1.1, c="#2a2f3a", y=380, **kw: PLAIN([R(svg, 640, y, s)], c, **kw)
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))
SNOW = ["snow", "wind"]
NEWS = lambda t1, t2: I("paper", title=t1, sub=t2, at=.1, rot=-3)

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("Christmas night, 1776. You're standing on the bank of a frozen river, in shoes that are falling apart.",
   BANK([YOU(640, 650, 1.2, face="worry", shiver=1)], fx=SNOW, storm=1, badge=["DEC 25, 1776", "DELAWARE RIVER"], focus=640))
sc("In front of you, ice is grinding past in the dark. Somewhere on the other side, an enemy army is asleep.",
   RIV([R(TOWNROW(True, True), 0, -150, 1)], 2, storm=1, focus=640))
sc("Your general wants to cross this river tonight, march nine miles through a snowstorm, and attack at dawn.",
   ROAD([WASH(640, 650, 1.25, face="stern", pose="point"), T("9 MILES", fs=76, y=160, at="@nine")], fx=SNOW, storm=1, focus=640))
sc("Remember one thing. A small slip of paper, with three words on it.",
   OBJ(SLIP("VICTORY", "OR DEATH"), .9, "#2a2418", focus=640))
sc("By the end of tonight, you'll know whether you would have survived the crossing, and what those three words meant.",
   RIV([R(DURHAM(8, True, True), 640, 600, .9)], 3, storm=2, fx=SNOW, focus=640))

# ---------------- CAMP ----------------
ch("DEC 25, 1776  ·  2 PM  ·  THE LAST CHANCE", "2 PM: The last chance")
sc("Christmas afternoon. Your camp is in Pennsylvania, on the west bank of the Delaware.",
   CAMP([YOU(520, 650, 1.1, face="sad"), MATE(780, 650, 1.1, face="sad", flip=True), I("campfire", x=650, y=650, s=1.0)], fx=["snow"], badge=["DEC 25, 1776", "2 PM"], focus=640))
sc("This army has been losing for months. New York is gone. You retreated all the way across New Jersey.",
   PLAIN([R(MAPD(1))], "#cfc29a", badge=["DEC 1776", "THE RETREAT"], focus=640))
sc("In the summer, Washington had around twenty thousand men. Now only a few thousand can still fight.",
   PLAIN([I("count", to=20000, post=" MEN", at=.2, dur=1.2, y=260), T("NOW: A FEW THOUSAND", fs=56, y=450, at="@few", c="#e8c14a")], "#2a2f3a", focus=640))
sc("And most of the men left, including your tentmate, can go home in six days. Their enlistments end on December thirty-first.",
   CAMP([MATE(640, 650, 1.2, face="look"), I("paper", title="DEC 31", sub="ENLISTMENT ENDS", at="@enlistments", rot=-4, y=200)], time="grey", fx=["snow"], focus=640))
sc("Many of you have no coats. Some have no shoes. They wrap their feet in rags.",
   PLAIN([R(FEET, 640, 470, 1.2)], "#d6dde2", focus=640))
sc("A pamphlet by Thomas Paine is going around the camps. These are the times that try men's souls.",
   PLAIN([R(CRISIS(), 640, 380, .95)], "#4a3a32", bubble={"text": "TRY MEN'S SOULS", "x": 960, "y": 150, "at": "@times"}, focus=640))
sc("The story goes that Washington had it read out loud to the troops. Historians aren't sure that really happened, but the words were everywhere.",
   CAMP([SULL(400, 650, 1.1, face="calm"), YOU(700, 650, 1.0, face="look", flip=True), MATE(900, 650, 1.0, face="look", flip=True), R(CRISIS(), 470, 520, .16)], time="dusk", fx=["snow"], focus=640))
sc("Then the orders come. Three days of food, cooked. Fresh flints for your musket. You march at sunset.",
   CAMP([YOU(560, 650, 1.1, face="shock"), SULL(820, 650, 1.1, face="stern", flip=True, pose="point")], time="dusk", bubble={"text": "WE MARCH TONIGHT", "x": 820, "y": 170, "at": "@orders"}, focus=640))
sc("Nobody tells you where. Only the generals know the plan.",
   ROOMV([WASH(640, 650, 1.2, face="stern"), I("candle", x=880, y=560), R(MAPD(1), 360, 380, .2)], badge=["DEC 25, 1776", "HEADQUARTERS"], focus=640))
sc("The plan has three parts. Three groups cross the river tonight, at three different places, and close in on the town of Trenton.",
   PLAIN([R(MAPD(2))], "#cfc29a", focus=640))
sc("Trenton is held by about fourteen hundred Hessians, professional soldiers from Germany, paid to fight for the British king.",
   TOWN([HES(470, 650, 1.1, face="stern"), HES2(800, 650, 1.1, face="stern", flip=True)], badge=["DEC 1776", "TRENTON"], focus=640))
sc("Your choice. You have a fever, and no shoes. You could report sick and stay in camp. Or you could march.",
   CAMP([YOU(640, 650, 1.2, face="worry", shiver=1)], time="dusk", fx=["snow"], bubble={"text": "STAY?", "x": 520, "y": 160}, bubble2={"text": "MARCH?", "x": 780, "y": 290, "at": 2.6, "tail": "right"}, focus=640))
sc("A sixteen-year-old fifer named John Greenwood had malaria that week. He marched anyway.",
   CAMP([GREEN(640, 650, 1.0, face="stern", pose="walk"), R(FIFE, 640, 270, .7)], time="dusk", fx=["snow"], badge=["JOHN GREENWOOD", "FIFER, AGE 16"], focus=640))

# ---------------- FERRY ----------------
ch("5 PM  ·  McCONKEY'S FERRY", "5 PM: McConkey's Ferry")
sc("You reach the river at McConkey's Ferry just after dark. About twenty-four hundred men are gathering on the bank.",
   BANK([YOU(330, 650, 1.0, face="look"), MATE(500, 650, 1.0, face="look"), GREEN(1000, 650, .9, face="worry", flip=True)], time="dusk", fx=["snow"], badge=["DEC 25, 1776", "5 PM"], focus=640))
sc("The Delaware here is about a thousand feet wide. Fast, black, and full of floating ice.",
   RIV([T("1,000 FT", fs=76, y=160, at="@thousand")], 4, storm=1, focus=640))
sc("Waiting at the shore are long, dark boats, up to sixty feet long. Durham boats, built to carry iron ore down this river.",
   BANK([R(DURHAM(0, False), 640, 590, 1.1), T("60 FEET", fs=70, y=150, at="@sixty")], time="dusk", fx=["snow"], focus=640))
sc("Who's going to steer them? Fishermen.",
   BANK([GLOV(520, 650, 1.1, face="calm"), GLOV2(760, 650, 1.1, face="stern", flip=True)], time="dusk", fx=["snow"], focus=640))
sc("Colonel John Glover's regiment from Marblehead, Massachusetts. Short blue jackets, tarred trousers, wool caps. Men who fished the North Atlantic.",
   BANK([GLOV(420, 650, 1.1, face="happy"), GLOV2(640, 650, 1.1, face="calm"), GLOV(860, 650, 1.1, face="stern", flip=True, look={"capc": "#3b4a5a", "hair": "#2a2018"})], time="dusk", fx=["snow"], badge=["GLOVER'S MEN", "MARBLEHEAD"], focus=640))
sc("Four months ago, these same men rowed the whole army out of Brooklyn in one night, and saved it from capture.",
   PLAIN([NEWS("BROOKLYN", "AUG 1776: ONE NIGHT")], "#4a3a32", focus=640))
sc("Then you hear a voice above the wind. Colonel Henry Knox, a huge former bookseller from Boston, is running the crossing.",
   BANK([KNOX(640, 650, 1.35, face="stern", pose="point")], fx=SNOW, storm=1, bubble={"text": "NEXT BOAT!", "x": 640, "y": 140, "at": "@voice"}, badge=["HENRY KNOX", "AGE 26"], focus=640))
sc("He has to get eighteen cannons across. The heaviest weigh more than seventeen hundred pounds.",
   BANK([R(GUN(), 640, 600, 1.3), I("count", to=18, post=" CANNONS", at=.3, dur=1, y=170)], fx=SNOW, storm=1, focus=640))
sc("The cannons and about a hundred horses go on flat ferry boats. Three men hold each horse, so it won't panic on the ice.",
   RIV([R('<path d="M-330 -10 L330 -10 L300 40 L-300 40Z" fill="#6a4a2e" stroke="#1a1a1a" stroke-width="6"/>', 640, 560, 1), R(HORSE, 520, 550, .8), R(GUN(), 840, 560, .7), I("text", text="3 MEN PER HORSE", fs=48, y=150, at="@three", c="#e8c14a")], 5, storm=1, focus=640))
sc("Your choice. Squeeze into an open Durham boat, standing up, in the wind. Or wait for a ferry, with the horses and cannons, and cross later.",
   BANK([YOU(640, 650, 1.2, face="worry"), R(DURHAM(0, False), 640, 600, .5)], fx=SNOW, storm=1, bubble={"text": "THE BOAT?", "x": 520, "y": 150}, bubble2={"text": "WAIT?", "x": 780, "y": 280, "at": 3.2, "tail": "right"}, focus=640))
sc("You step into the boat. There's no room to sit. You stand, packed shoulder to shoulder with your musket.",
   RIV([R(DURHAM(9, True), 640, 610, 1.0)], 6, storm=1, fx=SNOW, focus=640))
sc("At the front and back, the Marblehead men push long poles into the riverbed, and the boat slides out into the current.",
   RIV([R(DURHAM(8, True), 640, 600, 1.2)], 7, storm=1, fx=SNOW, cam="left", focus=640))

# ---------------- STORM ----------------
ch("11 PM  ·  THE NOR'EASTER", "11 PM: The storm")
sc("Around eleven o'clock, the weather turns. A nor'easter blows in, and the snow turns to sleet.",
   RIV([R(DURHAM(8, True, True), 640, 600, 1.0)], 8, storm=3, fx=["snow", "wind", "rain"], badge=["DEC 25, 1776", "11 PM"], focus=640))
sc("John Greenwood remembered it. The storm is changing to sleet, and cuts like a knife.",
   RIV([GREEN(640, 760, 1.4, face="shock", shiver=1), R('<rect x="-20" y="600" width="1320" height="140" fill="#2a3a4a" stroke="#1a1a1a" stroke-width="5"/>'), T("CUTS LIKE A KNIFE", fs=56, y=150, at="@cuts", c="#f3efe6")], 9, storm=3, fx=["snow", "wind", "rain"], focus=640))
sc("Ice slabs bang into the boat. The crews have to break a path through them, stroke by stroke.",
   RIV([R(FLOES(11, 520, 10), 0, 0, 1), R(DURHAM(8, True, True), 640, 600, 1.0)], 10, storm=3, fx=["snow", "wind"], shakeAt=1.2, focus=640))
sc("Henry Knox wrote, floating ice in the river made the labor almost incredible.",
   BANK([KNOX(640, 650, 1.35, face="worry")], fx=SNOW, storm=2, bubble={"text": "ALMOST INCREDIBLE", "x": 640, "y": 140, "at": "@incredible"}, focus=640))
sc("A few men slip and fall into the freezing water. Their friends pull them out. As far as we know, nobody drowns tonight.",
   RIV([R(DURHAM(7, True), 640, 600, 1.0), YOU(980, 760, .8, face="shock", pose="armsup"), R('<rect x="-20" y="640" width="1320" height="100" fill="#2a3a4a" stroke="#1a1a1a" stroke-width="5"/>')], 12, storm=2, fx=SNOW, focus=760))
sc("Washington crossed early. He stands on the New Jersey shore in the dark, wrapped in his cloak, and waits.",
   BANK([WASH(640, 650, 1.3, face="stern")], fx=SNOW, storm=2, badge=["GEORGE WASHINGTON", "AGE 44"], focus=640))
sc("The plan said everyone would be across by midnight. Midnight comes and goes. Half the army is still on the other side.",
   PLAIN([R(CLOCK(12, 0), 640, 350, 1.0), T("BEHIND SCHEDULE", fs=50, y=600, at="@comes", c="#e8c14a")], "#1e2a3a", focus=640))
sc("Here is Washington's choice. If he waits for daylight, the enemy will see him coming. If he turns back now, the army may fall apart.",
   BANK([WASH(640, 650, 1.3, face="worry")], fx=SNOW, storm=2, bubble={"text": "TURN BACK?", "x": 520, "y": 150}, bubble2={"text": "PUSH ON?", "x": 780, "y": 280, "at": 4.2, "tail": "right"}, focus=640))
sc("He decides, in his own words, to push on at all events.",
   BANK([WASH(640, 650, 1.3, face="stern", pose="point")], fx=SNOW, storm=2, bubble={"text": "PUSH ON!", "x": 640, "y": 150, "at": "@push"}, focus=640))
sc("What he doesn't know yet is that he's alone. Downriver, the other two crossings hit thick ice, and turn back.",
   PLAIN([R(MAPD(3))], "#cfc29a", focus=640))

# ---------------- MARCH ----------------
ch("3 AM  ·  THE MARCH", "3 AM: The march")
sc("By three in the morning, the last cannon is on the New Jersey shore. You're three hours late.",
   BANK([R(GUN(), 640, 600, 1.1), YOU(330, 650, 1.0, face="worry")], fx=SNOW, storm=2, badge=["DEC 26, 1776", "3 AM"], focus=560))
sc("Around four, you start marching. Nine miles to Trenton, on a road of ice and slush.",
   ROAD([YOU(500, 650, 1.0, pose="walk", dx=120, dxDur=8), MATE(720, 650, 1.0, pose="walk", dx=120, dxDur=8), GREEN(920, 650, .9, pose="walk", dx=120, dxDur=8)], fx=SNOW, storm=2, badge=["DEC 26, 1776", "4 AM"], focus=640))
sc("In the dark, officers have tucked white paper into their hats, so their men can see them.",
   OBJ(HATPAPER, 1.4, "#1e2a3a", fx=["snow"], focus=640))
sc("And every officer has been given a password, for the challenge in the dark. Three words.",
   OBJ(SLIPV, .9, "#2a2418", focus=640))
sc("Victory or death.",
   PLAIN([T("VICTORY", fs=96, y=300, at=.1, c="#f3efe6"), T("OR DEATH", fs=96, y=430, at="@death", c="#e8c14a")], "#1a1410", focus=640))
sc("Some men have no shoes at all. An officer later wrote that the army was easy to follow that night. The snow was spotted with blood from their feet.",
   ROAD([R(PRINTS())], fx=["snow"], storm=1, focus=640))
sc("Private Elisha Bostwick remembered Washington riding along the column in the sleet, saying, Soldiers, keep by your officers. For God's sake, keep by your officers.",
   ROAD([YOU(380, 650, 1.0, pose="walk"), R(HORSE, 820, 650, .9), WASH(840, 520, 1.0, face="stern", pose="point")], fx=SNOW, storm=2, bubble={"text": "KEEP BY YOUR OFFICERS!", "x": 760, "y": 140, "at": "@sake"}, focus=640))
sc("Then, on a slope of ice, Washington's horse slips. Its back legs go out from under it.",
   ROAD([R(rot(HORSE, -14), 640, 650, 1.0), WASH(660, 500, 1.0, face="shock", lean=-14)], fx=SNOW, storm=2, shakeAt=.8, focus=640))
sc("Washington grabs the horse's mane, and somehow, they both stay up.",
   ROAD([R(HORSE, 640, 650, 1.0), WASH(660, 520, 1.0, face="stern")], fx=SNOW, storm=2, focus=640))
sc("Your choice. Your legs are numb. A few men sit down by the road, just to rest for a minute. Do you sit down too?",
   ROAD([YOU(640, 650, 1.2, face="worry", shiver=1)], fx=SNOW, storm=2, bubble={"text": "REST?", "x": 520, "y": 150}, bubble2={"text": "KEEP GOING?", "x": 780, "y": 280, "at": 3.8, "tail": "right"}, focus=640))
sc("Don't. In this cold, sitting down can be the last thing you do. Two men in this army will die of the cold tonight.",
   ROAD([T("KEEP MOVING", fs=66, y=180, at=.2, c="#e8c14a"), YOU(640, 650, 1.1, face="stern", pose="walk")], fx=SNOW, storm=2, focus=640))
sc("At a crossroads, the army splits in two. One column takes the river road. The other, with Washington, takes the road inland.",
   PLAIN([R(MAPD(2))], "#cfc29a", focus=640))
sc("Then a messenger rides up. General Sullivan's men say the sleet has soaked their gunpowder. Their muskets won't fire.",
   ROAD([SULL(460, 650, 1.1, face="worry"), R(MUSKETS, 820, 640, .9)], fx=SNOW, storm=2, bubble={"text": "WET POWDER!", "x": 460, "y": 150, "at": "@soaked"}, focus=640))
sc("Washington sends back his answer. Tell General Sullivan to use the bayonet. I am resolved to take Trenton.",
   ROAD([WASH(640, 650, 1.3, face="stern", pose="point")], fx=SNOW, storm=2, bubble={"text": "TAKE TRENTON!", "x": 640, "y": 150, "at": "@resolved"}, focus=640))

# ---------------- HESSIANS ----------------
ch("MEANWHILE  ·  INSIDE TRENTON", "Meanwhile: Inside Trenton")
sc("Now, the other side. In Trenton, Colonel Johann Rall commands three regiments of Hessians.",
   TOWN([RALL(640, 650, 1.2, face="stern")], night=True, time="night", badge=["JOHANN RALL", "TRENTON"], focus=640))
sc("For two weeks, American raiders have attacked his patrols almost every night. His men are exhausted.",
   TOWN([HES(460, 650, 1.0, face="sleep"), HES2(820, 650, 1.0, face="worry", flip=True)], night=True, time="night", focus=640))
sc("One Hessian officer wrote, we have not slept one night in peace since we came to this place.",
   ROOMV([HES2(640, 650, 1.1, face="sad", pose="write"), I("candle", x=860, y=560)], bubble={"text": "NOT ONE NIGHT IN PEACE", "x": 640, "y": 140, "at": "@slept"}, focus=640))
sc("His officers want walls and defenses around the town. Rall says no. Let them come. We will go at them with the bayonet.",
   ROOMV([RALL(500, 650, 1.2, face="stern", pose="point"), HES(800, 650, 1.0, face="worry", flip=True)], bubble={"text": "LET THEM COME!", "x": 500, "y": 140, "at": "@Let"}, focus=640))
sc("You've probably heard the Hessians were drunk on Christmas. Most historians say that's a legend. They were simply worn out.",
   TOWN([HES(640, 650, 1.1, face="sleep"), T("DRUNK?", fs=80, y=170, at=.3, c="#f3efe6"), T("NO: EXHAUSTED", fs=56, y=280, at="@legend", c="#e8c14a")], night=True, time="night", focus=640))
sc("There's another famous story. A local farmer brings Rall a note warning that the Americans are coming. Rall puts it in his pocket, unread.",
   ROOMV([RALL(640, 650, 1.2, face="calm"), R(FOLDED, 870, 470, .5)], focus=640))
sc("It's a great story. Many historians think it never happened.",
   OBJ(FOLDED, 1.2, "#4a3a32", focus=640))

# ---------------- TRENTON ----------------
ch("8 AM  ·  TRENTON", "8 AM: Trenton")
sc("Around eight in the morning, in grey light and blowing snow, you reach the edge of Trenton.",
   TOWN([YOU(400, 650, 1.0, face="stern", pose="walk"), MATE(620, 650, 1.0, face="stern", pose="walk")], fx=SNOW, storm=1, badge=["DEC 26, 1776", "8 AM"], focus=560))
sc("At a small guard post outside town, a Hessian lieutenant, Andreas Wiederholdt, steps out of a house, and sees you.",
   TOWN([HES2(640, 650, 1.2, face="shock")], fx=SNOW, storm=1, badge=["A. WIEDERHOLDT", "OUTPOST"], focus=640))
sc("He shouts the alarm. The enemy! Turn out!",
   TOWN([HES2(640, 650, 1.2, face="shock", pose="armsup")], fx=["snow", "shake"], storm=1, bubble={"text": "DER FEIND!", "x": 640, "y": 140, "at": .3}, focus=640))
sc("At the top of the two main streets, Henry Knox's cannons roll into place, and fire straight down them.",
   TOWN([R(GUN(), 330, 545, .9), R(GUN(), 900, 545, .9), KNOX(640, 650, 1.2, face="stern", pose="point")], fx=["snow", "shake"], storm=1, shakeAt=1.5, badge=["DEC 26, 1776", "TRENTON"], focus=640))
sc("The Hessians pour out of the houses, half dressed, trying to form lines in the streets.",
   TOWN([HES(420, 650, 1.0, face="shock", pose="run"), HES2(640, 650, 1.0, face="shock", pose="run"), HES(860, 650, 1.0, face="worry", pose="run", look={"hatc": "#b8bec4"})], fx=SNOW, storm=1, focus=640))
sc("Your choice. Your musket is wet, and may not fire. Do you charge down the street, or take cover in a doorway?",
   TOWN([YOU(640, 650, 1.2, face="worry")], fx=SNOW, storm=1, bubble={"text": "CHARGE?", "x": 520, "y": 150}, bubble2={"text": "TAKE COVER?", "x": 780, "y": 280, "at": 2.8, "tail": "right"}, focus=640))
sc("Some Americans duck into houses, dry their guns as best they can, and fire from the windows.",
   TOWN([YOU(640, 650, 1.1, face="stern")], fx=["snow"], storm=1, focus=640))
sc("Two Hessian cannons try to answer from the street. A young Virginia officer leads a rush to seize them.",
   TOWN([R(GUN(), 800, 545, .9), MON(420, 650, 1.1, face="stern", pose="run")], fx=["snow"], storm=1, focus=640))
sc("His name is James Monroe. He's eighteen.",
   TOWN([MON(640, 650, 1.25, face="stern")], fx=["snow"], storm=1, badge=["JAMES MONROE", "AGE 18"], focus=640))

# ---------------- MONROE ----------------
ch("THE LIEUTENANT AND THE DOCTOR", "James Monroe and the doctor")
sc("Go back a few hours. In the middle of the night, Monroe and his men were sent ahead, to guard a road outside Trenton.",
   ROAD([MON(520, 650, 1.1, face="calm", pose="walk"), MATE(760, 650, 1.0, face="calm", pose="walk")], fx=SNOW, storm=1, badge=["DEC 26, 1776", "BEFORE DAWN"], focus=640))
sc("Their noise set the dogs barking at a farmhouse. A man burst out, furious, thinking they were British soldiers, and ordered them off his land.",
   ROAD([RIK(420, 650, 1.1, face="stern", pose="point"), MON(800, 650, 1.1, face="shock", flip=True)], house=420, fx=["snow"], bubble={"text": "GET OFF MY LAND!", "x": 420, "y": 150, "at": "@ordered"}, focus=640))
sc("When he found out they were Americans, he brought them food. Then he said, I'm a doctor, and I may be of help to some poor fellow.",
   ROAD([RIK(500, 650, 1.1, face="happy"), MON(780, 650, 1.1, face="happy", flip=True)], house=420, fx=["snow"], bubble={"text": "I'M A DOCTOR", "x": 500, "y": 150, "at": "@doctor"}, badge=["DR. JOHN RIKER", None], focus=640))
sc("Dr. John Riker joined them, right there, in the snow.",
   ROAD([RIK(560, 650, 1.1, face="stern", pose="walk"), MON(760, 650, 1.1, face="stern", pose="walk")], fx=SNOW, storm=1, focus=640))
sc("Now, in Trenton, as Monroe runs at the cannons, a musket ball hits his shoulder, and cuts an artery.",
   TOWN([MON(640, 650, 1.1, face="shock", lean=-10)], fx=["snow", "shake"], storm=1, focus=640))
sc("Without help, he could die in minutes. The doctor who joined that night is right there. He clamps the artery, and saves his life.",
   TOWN([RIK(560, 650, 1.1, face="stern", pose="kneel"), MON(760, 600, 1.0, face="sleep", pose="sit")], fx=["snow"], storm=1, focus=640))
sc("About forty years later, James Monroe will become the fifth President of the United States.",
   PLAIN([NEWS("PRESIDENT", "JAMES MONROE, 1817")], "#4a3a32", badge=["1817", "WASHINGTON, D.C."], focus=640))

# ---------------- SURRENDER ----------------
ch("9 AM  ·  THE ORCHARD", "9 AM: The orchard")
sc("Back in the streets, Colonel Rall gets on his horse and tries to lead his men out, into an apple orchard east of town.",
   V("plain", [R(SNOWSKY(False)), R(ORCH), R('<path d="M-20 560 L1300 560 L1300 740 L-20 740Z" fill="#eef2f4" stroke="#1a1a1a" stroke-width="5"/>'), R(HORSE, 640, 650, .9), RALL(660, 520, 1.0, face="stern", pose="point")], color="#9aa6b2", fx=SNOW, storm=1, badge=["DEC 26, 1776", "9 AM"], focus=640))
sc("He's hit, and falls from his horse. His men are trapped between two American columns, in the snow.",
   V("plain", [R(SNOWSKY(False)), R(ORCH), R('<path d="M-20 560 L1300 560 L1300 740 L-20 740Z" fill="#eef2f4" stroke="#1a1a1a" stroke-width="5"/>'), R(HORSE, 820, 650, .8)], color="#9aa6b2", fx=SNOW, storm=1, cam="out", focus=640))
sc("One by one, the Hessians lower their flags, and ground their muskets. The whole fight has lasted less than an hour.",
   V("plain", [R(SNOWSKY(False)), R(ORCH), R('<path d="M-20 560 L1300 560 L1300 740 L-20 740Z" fill="#eef2f4" stroke="#1a1a1a" stroke-width="5"/>'), HES(460, 650, 1.0, face="sad", pose="armsup"), HES2(800, 650, 1.0, face="sad", pose="armsup")], color="#9aa6b2", fx=["snow"], focus=640))
sc("A young officer, James Wilkinson, rides up to Washington with the news. Washington takes his hand.",
   TOWN([WASH(520, 650, 1.25, face="happy"), SULL(800, 650, 1.0, face="happy", flip=True)], fx=["snow"], focus=640))
sc("This is a glorious day for our country.",
   TOWN([WASH(640, 650, 1.3, face="happy")], fx=["snow"], bubble={"text": "A GLORIOUS DAY!", "x": 640, "y": 150, "at": .3}, focus=640))
sc("Almost nine hundred Hessians are prisoners. About twenty-two are dead. Rall will die of his wounds that night.",
   PLAIN([I("count", to=896, post=" PRISONERS", at=.2, dur=1.4, y=260), T("ABOUT 22 KILLED", fs=56, y=450, at="@twenty", c="#f3efe6")], "#2a2f3a", focus=640))
sc("On your side, most accounts say nobody was killed in the fighting. A handful are wounded, including Monroe. Two men froze to death on the march.",
   PLAIN([T("ALMOST 0", fs=120, y=320, at=.2, c="#e8c14a"), T("KILLED IN THE FIGHTING", fs=52, y=440, at=.6, c="#f3efe6")], "#22303a", focus=640))
sc("You capture cannons, muskets, drums and flags. And something you need even more.",
   PLAIN([R(COLORS, 420, 600, .9), R(DRUM, 900, 560, .9)], "#4a3a32", focus=640))
sc("Shoes. And boots, and blankets.",
   OBJ(SHOES, 1.3, "#4a3a32", focus=640))

# ---------------- AFTERMATH ----------------
ch("NOON  ·  BACK ACROSS THE RIVER", "Noon: Back across the river")
sc("By noon you're marching again, back to the river, with your prisoners. And you cross the ice one more time.",
   RIV([R(DURHAM(9, True, True), 640, 600, 1.0)], 13, storm=1, time="grey", fx=["snow"], badge=["DEC 26, 1776", "NOON"], focus=640))
sc("Five days later, on New Year's Eve, your enlistment ends. Washington rides out in front of the men, and asks you to stay six more weeks.",
   CAMP([WASH(640, 650, 1.3, face="calm", pose="point"), YOU(320, 650, .9, face="look"), MATE(960, 650, .9, face="look", flip=True)], time="grey", fx=["snow"], badge=["DEC 31, 1776", None], focus=640))
sc("He offers ten dollars to every man who does. One by one, men step forward.",
   OBJ(COIN, 1.4, "#2a2f3a", focus=640))
sc("A few days later, they win again, at Princeton. Many historians say these ten days saved the American Revolution.",
   PLAIN([NEWS("PRINCETON", "JANUARY 3, 1777")], "#4a3a32", badge=["JAN 3, 1777", "PRINCETON"], focus=640))
sc("Seventy-five years later, a German painter, Emanuel Leutze, paints the crossing. Washington standing in a boat, staring into the ice.",
   PLAIN([R(PAINTING(), 640, 360, .95)], "#2a2418", badge=["1851", "LEUTZE"], focus=640))
sc("It's one of the most famous paintings in America. And a lot of it is wrong.",
   PLAIN([R(PAINTING(), 640, 360, .95)], "#2a2418", cam="zoom", focus=640))
sc("The crossing happened at night, in a storm, not at sunrise. The real boats were bigger. And that flag didn't exist yet. Congress adopted it six months later.",
   PLAIN([R(PAINTING(True, True), 640, 360, .95)], "#2a2418", focus=640))
sc("Every Christmas, people still cross the Delaware at the same spot, in boats like these, to remember. This year marks two hundred and fifty years.",
   BANK([TODAY(320, 650, .9, face="happy"), R(DURHAM(8, True), 760, 600, .7)], time="day", badge=["DEC 2026", "250 YEARS"], focus=640))

# ---------------- ANSWER ----------------
ch("THE ANSWER", "The answer")
sc("So, would you have survived? Out of twenty-four hundred men who crossed with Washington, the fighting killed almost none of them.",
   PLAIN([I("count", to=2400, post=" CROSSED", at=.2, dur=1.4, y=300)], "#22303a", badge=["1776", "THE ANSWER"], focus=640))
sc("The real enemy that night was the cold. The ones who kept moving, and kept by their officers, made it.",
   ROAD([YOU(640, 650, 1.2, face="stern", pose="walk")], fx=SNOW, storm=2, focus=640))
sc("Remember the slip of paper? Victory or death. That night, for almost everyone, it was victory.",
   OBJ(SLIPV, .9, "#2a2418", focus=640))
sc("Would you have marched with a fever, or stayed in camp? Tell me in the comments. And subscribe, for a new true story every day.",
   BANK([YOU(640, 650, 1.2, face="look")], fx=["snow"], bubble={"text": "STAY?", "x": 520, "y": 150}, bubble2={"text": "MARCH?", "x": 780, "y": 280, "at": 2.4, "tail": "right"}, badge=["1776", "YOUR CHOICE"], focus=640))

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
TAIL = "\n\nAnimated story based on historical accounts (Mount Vernon; American Battlefield Trust; Journal of the American Revolution)."
SUB = "\n\nSubscribe for a new true story every day."
TAGS = "\n\n#History #Washington #1776 #Shorts"
shorts = [
 {"label": "9 HOURS", "footer": FS, "rate": "+6%", "title": "You Have 9 Hours to Cross a River of Ice in the Dark #Shorts",
  "description": "Christmas night, 1776: 2,400 soldiers, 18 cannons and about 100 horses had to cross the ice-choked Delaware River in a snowstorm. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("in the dark.", v=RIV([R(DURHAM(8, True, True), 640, 440, .5), SO("9 HOURS", y=170, fs=54)], 3, storm=2, fx=SNOW, focus=640)),
             B("Christmas night, 1776. You're a soldier on the bank of the Delaware, and the river is full of ice.", "In front of you, ice is grinding"),
             B("Twenty-four hundred men, eighteen cannons, and about a hundred horses have to get across. In open boats.", "He has to get eighteen cannons across"),
             B("At eleven, a nor'easter hits. Snow, then sleet that cuts like a knife. Ice slabs bang into the boat.", v=RIV([R(FLOES(11, 360, 10, y1=470)), R(DURHAM(8, True, True), 640, 440, .5)], 10, storm=3, fx=["snow", "wind"], shakeAt=1.2, focus=640)),
             B("Midnight passes. Half the army is still on the wrong side. Washington decides to push on anyway.", "He decides, in his own words"),
             B("It took them nine hours to get everyone across that river,", "By three in the morning")]},
 {"label": "NO SHOES", "footer": FS, "rate": "+6%", "title": "You Have No Shoes and 9 Miles of Ice to March Before Dawn #Shorts",
  "description": "December 26, 1776: after crossing the Delaware, Washington's soldiers marched nine miles to Trenton through sleet. Some had no shoes. Would you have kept going? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("before dawn.", v=PLAIN([R(FEET, 640, 420, .8), SO("NO SHOES", y=170, fs=54)], "#d6dde2", focus=640)),
             B("December 1776. Your feet are wrapped in rags. And you've just crossed a frozen river at night.", "Many of you have no coats"),
             B("Now you have to march nine miles to Trenton, through sleet, to attack at sunrise.", "Around four, you start marching"),
             B("The snow behind you is spotted with blood from bare feet. Your legs are numb.", "Some men have no shoes at all"),
             B("A few men sit down by the road to rest. Your choice. Sit down too? Or keep walking?", "Your choice. Your legs are numb"),
             B("Two men who stopped that night froze to death. The ones who made it all kept walking,", "Don't. In this cold")]},
 {"label": "THE DOCTOR", "footer": FS, "rate": "+6%", "title": "A Doctor Joined the Army at Midnight and Saved a Future President #Shorts",
  "description": "Christmas night, 1776: Dr. John Riker met a detachment of American soldiers outside Trenton and joined them on the spot. Hours later, their 18-year-old lieutenant, James Monroe, was shot. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("saved a future president.", v=ROAD([RIK(640, 650, 1.2, face="stern"), SO("I'M A DOCTOR", y=160, fs=48)], fx=["snow"], house=980, focus=640)),
             B("Christmas night, 1776. Dogs start barking outside a New Jersey farmhouse. A man runs out, furious.", "Their noise set the dogs barking", fx=470),
             B("They're American soldiers, led by eighteen-year-old James Monroe. The man says, I'm a doctor. I may be of help to some poor fellow.", "When he found out they were Americans", fx=580),
             B("At dawn, in the Battle of Trenton, Monroe is shot. A musket ball cuts an artery.", "as Monroe runs at the cannons"),
             B("Dr. John Riker is right there. He clamps it, and Monroe lives.", "Without help, he could die"),
             B("Forty years later, James Monroe became President. All because one doctor", "About forty years later")]},
 {"label": "PASSWORD", "footer": FS, "rate": "+6%", "title": "3 Words on a Slip of Paper Started Washington's Surprise Attack #Shorts",
  "description": "December 26, 1776: before the attack on Trenton, Washington gave his officers a password for the dark. Benjamin Rush saw it written on a slip of paper: Victory or Death. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("three words.", v=OBJ(SLIP("VICTORY", "OR DEATH"), .55, "#2a2418", focus=640)),
             B("Christmas night, 1776. Washington's army is losing the war. Most of his men can go home in six days.", "This army has been losing for months"),
             B("So he gambles everything on one night attack, across a frozen river, in a snowstorm.", "Your general wants to cross this river"),
             B("Officers put white paper in their hats so their men can find them in the dark.", "In the dark, officers have tucked"),
             B("And for the challenge in the dark, every officer gets the same password.", v=OBJ(SLIP("VICTORY", "OR DEATH"), .55, "#2a2418", focus=640)),
             B("By breakfast, almost nine hundred enemy soldiers have surrendered. The password was", "Victory or death.")]},
 {"label": "THE FLAG", "footer": FS, "rate": "+6%", "title": "The Flag in America's Most Famous Painting Didn't Exist Yet #Shorts",
  "description": "Emanuel Leutze's 1851 painting of Washington crossing the Delaware shows the Stars and Stripes. But the crossing was on Christmas night, 1776, and Congress only adopted that flag in June 1777. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("didn't exist yet.", v=PLAIN([R(FLAG13(320), 480, 260, 1), SO("THIS FLAG?", y=150, fs=50)], "#2a2418", focus=640)),
             B("This is one of the most famous paintings in America. Washington crossing the Delaware.", v=PLAIN([R(PAINTING(), 640, 340, .38)], "#2a2418", focus=640)),
             B("It was painted in Germany, seventy-five years after the crossing. And a lot of it is wrong.", v=PLAIN([R(PAINTING(), 640, 340, .38), SO("WRONG?", y=560, fs=46)], "#2a2418", focus=640)),
             B("The real crossing was at night, in a sleet storm, not at sunrise. The real boats were much longer.", v=RIV([R(DURHAM(9, True, True), 640, 440, .5)], 9, storm=3, fx=SNOW, focus=640)),
             B("And the Stars and Stripes? Congress only adopted it in June 1777, six months after that night. The flag in the painting", "The crossing happened at night")]},
]

EP = {
 "slug": "delaware-1776",
 "title": "Christmas Night With Washington, 1776",
 "title_yt": "Christmas Night With Washington, 1776: Would You Have Survived?",
 "description": "Christmas night, 1776. You're a soldier in George Washington's army, standing on the bank of the frozen Delaware River in shoes that are falling apart. The war is almost lost, and your enlistment ends in six days. Tonight you have to cross a river full of ice in a snowstorm, march nine miles in the dark, and attack the Hessians at Trenton at dawn. Do you stay in camp, or march? 250 years later, this is what that night was really like.\n\n{CHAPTERS}\n\nSources: Mount Vernon, \"10 Facts About Washington's Crossing of the Delaware River\" and \"Battle of Trenton\"; American Battlefield Trust, \"Trenton: A glorious day for our country\" (James Wilkinson's memoir); Journal of the American Revolution, \"Christmas Night, 1776: How Did They Cross?\"; HISTORY.com, \"How Weather Helped Washington\" (John Greenwood's account); American Heritage, \"I Never Have Seen Washington So Determined\" (Elisha Bostwick); Hektoen International, \"Doctor Riker's Decision\"; David Hackett Fischer, \"Washington's Crossing\" (2004).\n\nHistorians disagree on some details: whether Paine's \"The American Crisis\" was read to the troops that day, the story of Rall's unread warning note (probably a legend), and the exact casualty numbers (usually about 22 Hessians killed, 83 wounded and about 900 captured). Told with restraint.\n\nAnimated story: visuals and narration are computer-generated, based on historical accounts.\n\n#History #Washington #1776",
 "tags": ["washington crossing the delaware", "battle of trenton", "1776", "george washington", "christmas 1776", "american revolution", "hessians", "henry knox", "james monroe", "delaware river", "250th anniversary", "america 250", "would you survive", "animated history", "true story"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "CROSS\nTHE ICE",
 "thumb_scene": None, "thumb_t": 1.5, "thumb_dx": 260,
 "title_card": {"after_scene": 5, "lines": ["CHRISTMAS NIGHT, 1776", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("By the end of tonight")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-25-delaware-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk,
              "ROAD": ROAD, "WASH": WASH, "YOU": YOU, "MATE": MATE, "GUN": GUN, "SNOW": SNOW, "MAPD": MAPD, "rot": rot}
        exec(open(STAND).read(), ns)
        shorts.insert(2, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

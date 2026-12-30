import json, os, sys, runpy, math
# Forced Down on the Greenland Ice Cap, 1942 (the "Lost Squadron" and Glacier Girl). Queue item 1 (analyst 2026-12-20), research notes agent/research/glacier-girl-1942.md.
# Sources: P-38 National Association, "Glacier Girl: History" and "Recovery" (p38assn.org): Bolero from 7 July 1942, 15 July leg BW-8 -> Reykjavik, clouds at
# 12,000 ft, about -10 F, ice on the wings, switched weather reports for BW-8 and BW-1 (radio interference suspected, never proven), McManus first, wheels
# down, about 20 minutes of fuel, "Well, Egghead...", rations for two weeks, Morse contact after three days, C-47 drops blown away, Uma Tauva, Donald Kent
# (son of Rockwell Kent), 17 miles of crevasses, slept on the beach, cutter Northland, BW-1 debrief, pilot Harry Smith. Warfare History Network, "P-38
# Lightning Restored" (Tomcat Green/Yellow, Big Stoop and Do-Do as "hotels", 25 men, Crockett party, 10 -> 17 miles). Damn Interesting, "Exhuming the
# Glacier Girl" (20 minutes of fuel, the tenth day, 1977-1990 searches, Super Gopher, 1992 ice cave, McManus at 74). Vintage Aviation News, "268 ft
# beneath the ice". Wikipedia, "Glacier Girl" (268 ft, 1992 recovery, Middlesboro KY, flew October 2002). Smithsonian Air & Space, "Glacier Girl: The Back Story".
# Standalone (Annie Moore, Ellis Island, 1 Jan 1892): History.com "Remembering Annie Moore, Ellis Island's First Immigrant" (17, from Cork, brothers Anthony and
# Philip, ship Nevada, $10 gold piece from superintendent John Weber; 2006 Megan Smolenyak and Brian Andersson showed the Texas Annie Moore was another woman;
# she lived on the Lower East Side; statues in Cobh and on Ellis Island); Wikipedia "Annie Moore (immigrant)".
_HERE = os.path.dirname(os.path.abspath(__file__))
KT = runpy.run_path(os.path.join(_HERE, "2026-12-21-kon-tiki-1947.build.py"), run_name="lib")
P, I, V, at, R, lk, mk, T, K = KT["P"], KT["I"], KT["V"], KT["at"], KT["R"], KT["lk"], KT["mk"], KT["T"], KT["K"]
SEA, PLAIN, SO = KT["SEA"], KT["PLAIN"], KT["SO"]
TAG = lambda a, b=None: [a, b]
def RB(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)   # raw that can take dx/dy/bob

# ---------- people ----------
YOU = mk("you45", {"coat": "#6a5236", "hair": "#4a2f1c"})                 # "you": a P-38 pilot, leather jacket
YOUW = mk("you45", {"coat": "#6a5236", "hair": "#4a2f1c", "beard": 1})    # after a week on the ice
MCM = mk("flyer45", {"coat": "#4a3a2a", "hair": "#2b2018"})               # Lt Brad McManus
WIL = mk("flyer45", {"coat": "#7a6248", "hair": "#c89a4a", "hatc": "#5a4030"})   # Lt Robert "R.B." Wilson
CREWA = mk("flyer45", {"coat": "#3a3a2e", "hair": "#3a2a1c"})
CREWB = mk("you45", {"coat": "#5a5a40", "hair": "#8a5a2a"})
RADIO = mk("radio45", {})
CROCK = mk("polar", {"coat": "#5a5a48", "beard": 0, "hair": "#4a3626"})   # Lt Fred Crockett
KENT = mk("polar", {"coat": "#8a5a3a", "beard": 0, "hair": "#c89a4a"})    # Donald Kent
DOGM = mk("polar", {"coat": "#3a4a5a"})                                    # dog driver
COAST = mk("airman47", {"coat": "#1f2c4a"})                                # Coast Guard sailor
EPPS = mk("modern", {"coat": "#c8623a", "hair": "#6a5a4a"})               # Pat Epps (1980s parka)
TAYL = mk("modern", {"coat": "#3a5a8a", "hair": "#3a2a1c", "glasses": 1})  # Richard Taylor
DIGGER = mk("modern", {"coat": "#d8a03a", "hair": "#3a2a1c"})
SHOF = mk("modern", {"coat": "#5a6a3a", "hair": "#9a9a9a", "glasses": 1})  # Roy Shoffner
MCM74 = mk("modern", {"coat": "#2a3a5a", "hair": "#d8d8d8"})              # McManus at 74

# ---------- raw helpers ----------
OD = "#6e6b48"   # olive drab
def P38S(c=OD, gear=False, star=True):
    """P-38 Lightning, side view, nose right (central nacelle behind the near tail boom)"""
    o = '<g stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round">'
    o += f'<path d="M-70 -44 Q40 -58 190 -46 Q248 -36 252 -24 Q240 -12 196 -10 L-70 -12Z" fill="{c}"/><path d="M30 -52 Q72 -96 128 -54Z" fill="#9cc0d8"/>'
    o += f'<path d="M-300 -10 L-334 -98 L-296 -98 L-262 -14Z" fill="{c}"/><path d="M-300 14 L-324 62 L-292 62 L-268 16Z" fill="{c}"/>'
    o += f'<path d="M-312 -8 L120 -16 Q172 -16 188 2 Q172 20 120 20 L-312 14Z" fill="{c}"/><rect x="-350" y="-4" width="80" height="12" fill="{c}"/>'
    o += '<ellipse cx="40" cy="10" rx="160" ry="10" fill="#5a583a"/><path d="M-280 16 Q-40 22 150 18" stroke="#8a8c86" stroke-width="5" fill="none"/>'
    if star: o += '<circle cx="-150" cy="3" r="14" fill="#1d2f4f" stroke="#f3efe6" stroke-width="3"/>'
    o += '<ellipse cx="194" cy="2" rx="7" ry="48" fill="#cfd6dc" opacity=".55"/><circle cx="191" cy="2" r="8" fill="#3a3f46"/>'
    if gear: o += '<path d="M60 18 L60 56 M200 -10 L214 56 M-290 14 L-290 30" stroke-width="6"/><circle cx="60" cy="62" r="16" fill="#1a1a1a"/><circle cx="214" cy="62" r="14" fill="#1a1a1a"/>'
    return o + '</g>'
def P38FLIP(snow=True):
    o = f'<g transform="rotate(180) translate(0,30)">{P38S()}</g>'
    if snow: o += '<path d="M-380 40 Q-200 0 0 30 Q200 -4 380 40 L380 70 L-380 70Z" fill="#f7fbfc" stroke="#1a1a1a" stroke-width="4"/>'
    return o
def P38TOP(s=1.0, c=OD):
    return (f'<g transform="scale({s})" stroke="#1a1a1a" stroke-width="5"><path d="M-330 -10 L330 -10 L320 30 L-320 30Z" fill="{c}"/>'
            f'<path d="M-110 -130 Q-110 -170 -96 -180 Q-82 -170 -82 -130 L-82 170 L-110 170Z M82 -130 Q82 -170 96 -180 Q110 -170 110 -130 L110 170 L82 170Z" fill="{c}"/>'
            f'<path d="M-24 -110 Q0 -160 24 -110 L24 60 L-24 60Z" fill="{c}"/><ellipse cx="0" cy="-60" rx="14" ry="30" fill="#9cc0d8"/>'
            f'<rect x="-140" y="150" width="280" height="30" fill="{c}"/><path d="M-130 -190 L-62 -190 M62 -190 L130 -190" stroke-width="6"/></g>')
def B17(name="", c=OD, hotel=False, snow=False):
    """B-17 bomber, side view, nose right"""
    o = '<g stroke="#1a1a1a" stroke-width="5" stroke-linejoin="round">'
    o += f'<path d="M-250 -22 L-322 -178 L-276 -182 L-160 -34Z" fill="{c}"/><path d="M-330 -4 L-240 -10 L-240 4 L-330 6Z" fill="{c}"/>'
    o += f'<path d="M-340 -8 Q-200 -40 100 -46 Q240 -48 300 -22 Q332 0 300 20 Q200 32 -200 26 Q-322 18 -340 -8Z" fill="{c}"/>'
    o += '<path d="M-330 6 Q-200 26 100 28 Q240 28 300 20" fill="none" stroke="#8a8c86" stroke-width="7"/>'
    o += '<path d="M296 -22 Q334 0 300 20 L282 -20Z" fill="#9cc0d8"/><rect x="190" y="-58" width="56" height="18" rx="6" fill="#9cc0d8"/><rect x="-120" y="-30" width="30" height="16" fill="#2a2e30"/>'
    o += '<ellipse cx="40" cy="8" rx="200" ry="13" fill="#5a583a"/>'
    for ex in (-30, 100):
        o += f'<ellipse cx="{ex}" cy="18" rx="42" ry="16" fill="#4a4f56"/><ellipse cx="{ex + 44}" cy="18" rx="6" ry="40" fill="#cfd6dc" opacity=".5"/>'
    o += '<circle cx="-200" cy="-4" r="15" fill="#1d2f4f" stroke="#f3efe6" stroke-width="3"/>'
    if name: o += f'<text x="80" y="-14" text-anchor="middle" font-size="24" font-weight="bold" fill="#f3efe6" stroke="none">{name}</text>'
    if snow: o += '<path d="M-340 -10 Q-200 -46 100 -52 Q240 -54 300 -26" stroke="#f7fbfc" stroke-width="10" fill="none"/>'
    o += '</g>'
    if hotel: o += ('<g stroke="#1a1a1a" stroke-width="4"><path d="M-60 -46 L-60 -120 M120 -46 L120 -120" stroke-width="6"/><rect x="-110" y="-190" width="280" height="76" rx="8" fill="#f0e2bc"/>'
                    f'<text x="30" y="-162" text-anchor="middle" font-size="24" font-weight="bold" fill="#8a2a22" stroke="none">HOTEL</text><text x="30" y="-130" text-anchor="middle" font-size="26" font-weight="bold" fill="#2a2018" stroke="none">{hotel}</text></g>')
    return o
def CLOUDS(y=470, c="#e8eef2", seed=0):
    pts = " ".join(f"Q{x + 60} {y - 50 - (37 * (i + seed)) % 40} {x + 120} {y}" for i, x in enumerate(range(-40, 1300, 120)))
    return f'<path d="M-40 {y} {pts} L1320 760 L-40 760Z" fill="{c}" stroke="#1a1a1a" stroke-width="4"/>'
def PUFFS(seed=0, c="#f3f6f8", op=1):
    o = ''
    for i in range(6):
        x = (seed * 211 + i * 233) % 1280; y = 90 + (seed * 37 + i * 71) % 260; r = 50 + (i * 23) % 40
        o += f'<g opacity="{op}"><ellipse cx="{x}" cy="{y}" rx="{r * 2}" ry="{r}" fill="{c}" stroke="#1a1a1a" stroke-width="3"/><ellipse cx="{x + r}" cy="{y - r * .5}" rx="{r * 1.2}" ry="{r * .8}" fill="{c}" stroke="#1a1a1a" stroke-width="3"/></g>'
    return o
FOG = '<rect x="-20" y="-20" width="1320" height="760" fill="#dfe6ea" opacity=".55"/>'
SKY = {"day": "#8ec3e6", "grey": "#9aa8b4", "dusk": "#c8a8a0", "dawn": "#b8c4d8", "night": "#2a3448"}
def AIR(items=(), time="grey", clouds=True, seed=0, **kw):   # flying above a cloud deck
    base = [R(PUFFS(seed, op=.9), 0, 0, 1)] if time != "day" else []
    if clouds: base.append(R(CLOUDS(560, "#e8eef2", seed), 0, 0, 1))
    return PLAIN(base + list(items), SKY[time], **kw)
PANEL = ('<path d="M-20 610 Q640 570 1300 610 L1300 740 L-20 740Z" fill="#2c3234" stroke="#1a1a1a" stroke-width="5"/>'
         + ''.join(f'<circle cx="{x}" cy="660" r="34" fill="#111" stroke="#1a1a1a" stroke-width="4"/><path d="M{x} 660 L{x + 22} 646" stroke="#f3efe6" stroke-width="4"/>' for x in (160, 330, 950, 1120)))
STRUTS = '<path d="M-20 -20 L120 -20 L250 620 L180 620Z M1300 -20 L1160 -20 L1030 620 L1100 620Z" fill="#3a4446" stroke="#1a1a1a" stroke-width="5"/><path d="M-20 60 Q640 -10 1300 60" stroke="#3a4446" stroke-width="30" fill="none"/>'
def COCKPIT(who, time="grey", seed=0, extra=(), fog=False, face="calm", **kw):
    base = [R(PUFFS(seed, op=.9)), R(CLOUDS(470, "#e8eef2", seed))] + list(extra)
    if fog: base.append(R(FOG))
    return PLAIN(base + [R(STRUTS), who(640, 870, 1.5, face=face), R(PANEL)], SKY[time], **kw)
def ICECAP(items=(), time="day", **kw): return V("ice", list(items), time=time, **kw)
def BASE(items=(), time="day", **kw):  # BW-8, Greenland west coast, summer: gravel strip, brown hills, huts
    g = ('<path d="M-20 470 Q200 330 420 420 Q640 300 900 410 Q1100 340 1300 420 L1300 480 L-20 480Z" fill="#8a7a5a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M700 360 Q760 330 820 370" stroke="#f3f6f8" stroke-width="10" fill="none"/>'
         '<rect x="-20" y="470" width="1320" height="260" fill="#a89a78"/><rect x="-20" y="560" width="1320" height="70" fill="#8a8478"/>'
         '<path d="M0 595 L1280 595" stroke="#f3efe6" stroke-width="5" stroke-dasharray="50 40"/>')
    huts = ''.join(f'<path d="M{x} 470 L{x} 430 Q{x + 60} 380 {x + 120} 430 L{x + 120} 470Z" fill="#8a8e84" stroke="#1a1a1a" stroke-width="4"/>' for x in (60, 220, 1040))
    return PLAIN([R(g + huts)] + list(items), SKY[time], **kw)
def MAPG(stage=0):
    lab = lambda x, y, t, fs=26, c="#f3efe6": f'<text x="{x}" y="{y}" text-anchor="middle" font-size="{fs}" font-weight="bold" fill="{c}" stroke="#1a1a1a" stroke-width="7" paint-order="stroke">{t}</text>'
    o = ('<rect width="1280" height="720" fill="#2f5f86"/>'
         '<path d="M330 30 L560 20 L760 70 L830 180 L820 300 L780 400 L720 480 L640 540 L560 520 L470 450 L400 380 L350 280 L310 160Z" fill="#eef3f6" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M-20 520 L120 470 L220 520 L260 600 L200 700 L-20 720Z" fill="#7aa06a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M980 330 Q1060 300 1160 330 Q1200 380 1140 420 Q1040 430 990 400 Q960 360 980 330Z" fill="#7aa06a" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M1180 560 Q1240 540 1300 560 L1300 720 L1170 720 Q1150 640 1180 560Z" fill="#7aa06a" stroke="#1a1a1a" stroke-width="5"/>'
         + lab(570, 250, "GREENLAND", 38, "#2f5f86") + lab(1070, 300, "ICELAND", 26) + lab(110, 600, "LABRADOR", 24) + lab(1180, 530, "BRITAIN", 22))
    o += '<circle cx="372" cy="300" r="12" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4"/>' + lab(420, 345, "BW-8", 24, "#e8c14a")
    o += '<circle cx="1000" cy="390" r="9" fill="#f3efe6" stroke="#1a1a1a" stroke-width="3"/>'
    if stage == 0:
        o += '<path d="M200 560 L372 300 L1000 390 L1220 600" stroke="#e8c14a" stroke-width="7" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 1:
        o += '<path d="M372 300 Q620 300 880 360" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if stage >= 2:
        o += '<path d="M880 360 Q930 420 860 460 Q800 480 740 470" stroke="#ff6a4a" stroke-width="8" fill="none" stroke-dasharray="18 12"/><path d="M740 470 l26 -18 M740 470 l26 16" stroke="#ff6a4a" stroke-width="8"/>'
        o += lab(910, 520, "TURN BACK", 24, "#ff6a4a")
    if stage >= 3:
        o += '<g stroke="#b8322a" stroke-width="12" stroke-linecap="round"><path d="M700 450 L736 486 M736 450 L700 486"/></g>' + lab(640, 420, "FORCED DOWN", 24, "#e8c14a")
    return o
SWAP = ('<g stroke="#1a1a1a" stroke-width="5"><g transform="rotate(-6) translate(-230,0)"><rect x="-140" y="-170" width="280" height="340" fill="#f0e2bc"/>'
        '<text y="-110" text-anchor="middle" font-size="40" font-weight="bold" fill="#2a2018" stroke="none">BW-8</text><text y="-40" text-anchor="middle" font-size="30" fill="#2a2018" stroke="none">CLEAR</text></g>'
        '<g transform="rotate(5) translate(230,0)"><rect x="-140" y="-170" width="280" height="340" fill="#f0e2bc"/>'
        '<text y="-110" text-anchor="middle" font-size="40" font-weight="bold" fill="#2a2018" stroke="none">BW-1</text><text y="-40" text-anchor="middle" font-size="30" fill="#2a2018" stroke="none">CLOUDS</text></g>'
        '<path d="M-90 220 Q0 300 90 220" stroke="#e8c14a" stroke-width="10" fill="none"/><path d="M90 220 l-30 -6 M90 220 l-4 30" stroke="#e8c14a" stroke-width="10"/>'
        '<path d="M90 -230 Q0 -310 -90 -230" stroke="#e8c14a" stroke-width="10" fill="none"/><path d="M-90 -230 l30 6 M-90 -230 l4 -30" stroke="#e8c14a" stroke-width="10"/></g>')
HEATER = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-60" y="-160" width="120" height="200" rx="40" fill="#4a7a4a"/><rect x="-20" y="-190" width="40" height="34" fill="#8a8e94"/>'
          '<rect x="-70" y="30" width="140" height="40" fill="#6a6a6a"/><path d="M-50 30 Q-60 -40 -20 -80 Q-10 -30 0 -60 Q20 -20 30 -90 Q70 -30 50 30Z" fill="#ff9a2e" transform="translate(0,-50) scale(.8)"/></g>')
FOOD = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-260" y="-60" width="150" height="110" fill="#6a3a22"/><rect x="-80" y="-80" width="130" height="130" rx="10" fill="#c8b06a"/>'
        '<text x="-15" y="-10" text-anchor="middle" font-size="22" font-weight="bold" fill="#3a2a1c" stroke="none">CRACKERS</text>'
        '<rect x="80" y="-50" width="90" height="100" rx="8" fill="#9aa0a8"/><rect x="190" y="-50" width="90" height="100" rx="8" fill="#9aa0a8"/><path d="M80 -20 L170 -20 M190 -20 L280 -20" stroke-width="3"/></g>')
MORSE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-150" y="-20" width="300" height="40" rx="6" fill="#6b4226"/><path d="M-90 -20 L80 -60" stroke-width="14" stroke-linecap="round"/>'
         '<circle cx="80" cy="-62" r="22" fill="#2a2a2a"/><circle cx="-100" cy="-22" r="12" fill="#c9a54a"/></g>')
DOTS = '<text x="0" y="0" text-anchor="middle" font-size="80" font-weight="bold" fill="#e8c14a" letter-spacing="10">· — · · —</text>'
def CHUTE(c="#f3efe6"):
    return ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-160 -200 Q0 -330 160 -200 Q120 -215 80 -200 Q40 -215 0 -200 Q-40 -215 -80 -200 Q-120 -215 -160 -200Z" fill="' + c + '"/>'
            '<path d="M-160 -200 L-30 -20 M-80 -200 L-15 -20 M0 -200 L0 -20 M80 -200 L15 -20 M160 -200 L30 -20" stroke-width="3" fill="none"/>'
            '<rect x="-60" y="-24" width="120" height="90" fill="#8a7a52"/><path d="M-60 20 L60 20" stroke-width="3"/></g>')
SILK = '<path d="M-260 30 Q-180 -60 -40 -40 Q100 -80 240 -10 Q260 40 180 60 Q0 80 -200 70Z" fill="#f3efe6" stroke="#1a1a1a" stroke-width="5"/>'
def CREVASSE(w=900, y=0):
    pts = " ".join(f"L{-w // 2 + i * 60} {(-14 if i % 2 else 10)}" for i in range(w // 60 + 1))
    pts2 = " ".join(f"L{w // 2 - i * 60} {(26 if i % 2 else 36)}" for i in range(w // 60 + 1))
    return f'<path d="M{-w // 2} 0 {pts} {pts2}Z" fill="#2a5a7a" stroke="#1a1a1a" stroke-width="4"/><path d="M{-w // 2 + 20} 16 L{w // 2 - 20} 16" stroke="#173a52" stroke-width="10"/>'
def SLED(dogs=4):
    o = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-60" width="200" height="50" fill="#a88450"/><path d="M-140 0 L100 0 Q130 0 130 -30" stroke-width="7" fill="none"/>'
    o += '<path d="M-120 -60 L-130 -110" stroke-width="7"/><rect x="-100" y="-100" width="150" height="40" fill="#5a6a7a"/></g>'
    o += f'<path d="M130 -30 L{160 + dogs * 110} -40" stroke="#1a1a1a" stroke-width="3"/>'
    return o
def LAUNCH():
    return ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 -20 L280 -20 Q250 60 190 70 L-220 70Z" fill="#8a6a44"/><path d="M-250 14 L262 14" stroke="#f3efe6" stroke-width="10"/>'
            '<rect x="-120" y="-90" width="190" height="70" fill="#e6dcc4"/><rect x="-100" y="-74" width="40" height="30" fill="#9cc0d8"/><rect x="-30" y="-74" width="40" height="30" fill="#9cc0d8"/>'
            '<path d="M120 -20 L120 -170" stroke-width="7"/><path d="M120 -168 L170 -152 L120 -138Z" fill="#b8322a"/></g>')
ICECLIFF = ('<path d="M-20 300 L520 330 L560 380 L540 460 L580 520 L560 620 L-20 640Z" fill="#eef3f6" stroke="#1a1a1a" stroke-width="5"/>'
            '<path d="M520 330 L500 420 M560 380 L520 470 M540 460 L500 560" stroke="#9ab8c8" stroke-width="5"/>')
def ROPELINE(xs, y=560):
    return f'<path d="M{xs[0]} {y} ' + " ".join(f"Q{(a + b) / 2} {y + 30} {b} {y}" for a, b in zip(xs, xs[1:])) + '" stroke="#c8a85a" stroke-width="6" fill="none"/>'
def LAYERS(n=6, planes=True):
    top = 560 - n * 45
    o = f'<rect x="-20" y="{top}" width="1320" height="{760 - top}" fill="#e9f1f4"/>'
    if planes: o += at(P38S(), 380, 540, .5) + at(B17(snow=True), 880, 530, .45)
    o += f'<rect x="-20" y="{top}" width="1320" height="{760 - top}" fill="#e9f1f4" opacity=".45"/>'
    o += ''.join(f'<path d="M-20 {top + 20 + i * 45} Q320 {top + 12 + i * 45} 640 {top + 22 + i * 45} T1300 {top + 18 + i * 45}" stroke="#a8c4d4" stroke-width="4" fill="none"/>' for i in range(n))
    return o
def SHAFT(depth=268, people=True, cave=False):
    o = '<rect x="-20" y="110" width="1320" height="640" fill="#cfe2ec" stroke="#1a1a1a" stroke-width="5"/>'
    o += ''.join(f'<path d="M-20 {150 + i * 40} Q320 {142 + i * 40} 640 {152 + i * 40} T1300 {148 + i * 40}" stroke="#a8c4d4" stroke-width="3" fill="none"/>' for i in range(14))
    o += '<rect x="610" y="110" width="60" height="370" fill="#7aa6c0" stroke="#1a1a1a" stroke-width="4"/>'
    if cave: o += '<ellipse cx="640" cy="515" rx="250" ry="70" fill="#3a6a8a" stroke="#1a1a1a" stroke-width="5"/>'
    o += at(P38S(), 640, 520, .55)
    o += f'<path d="M920 120 L920 510" stroke="#b8322a" stroke-width="6"/><path d="M900 120 L940 120 M900 510 L940 510" stroke="#b8322a" stroke-width="6"/>'
    o += f'<text x="1050" y="330" text-anchor="middle" font-size="46" font-weight="bold" fill="#b8322a" stroke="#f3efe6" stroke-width="8" paint-order="stroke">{depth} FT</text>'
    if people: o += ''.join(f'<g transform="translate({x},110)"><rect x="-8" y="-40" width="16" height="40" fill="{c}" stroke="#1a1a1a" stroke-width="3"/><circle cy="-52" r="12" fill="#e0b088" stroke="#1a1a1a" stroke-width="3"/></g>' for x, c in ((520, "#c8623a"), (760, "#3a5a8a")))
    o += '<path d="M600 110 L640 40 L680 110" stroke="#5a5a60" stroke-width="8" fill="none"/>'
    return o
GOPHER = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M0 -400 L0 -170" stroke-width="5"/><rect x="-44" y="-170" width="88" height="300" rx="12" fill="#9aa0a8"/>'
          '<path d="M-44 130 L0 210 L44 130Z" fill="#c87a3a"/><circle cx="0" cy="190" r="60" fill="#ffb24a" opacity=".45" stroke="none"/>'
          '<path d="M-44 -60 L44 -60 M-44 40 L44 40" stroke-width="3"/></g>')
def DRIPS(seed=0): return ''.join(f'<path d="M{(seed * 97 + i * 151) % 1200 + 40} {60 + (i * 53) % 160} q-7 14 0 20 q7 -6 0 -20Z" fill="#cfe8f4" stroke="#1a1a1a" stroke-width="2"/>' for i in range(9))
def ICECAVE(parts=False):
    o = ('<rect width="1280" height="720" fill="#163a54"/><path d="M-20 720 L-20 300 Q200 40 640 30 Q1080 40 1300 300 L1300 720Z" fill="#3a7aa0" stroke="#1a1a1a" stroke-width="5"/>'
         '<path d="M80 420 Q300 160 640 140 Q980 160 1200 420" stroke="#6aa8c8" stroke-width="10" fill="none"/><rect x="-20" y="600" width="1320" height="140" fill="#9ec4d8"/>'
         '<circle cx="640" cy="40" r="26" fill="#ffe08a" stroke="#1a1a1a" stroke-width="4"/><path d="M640 40 L380 600 L900 600Z" fill="#ffe08a" opacity=".18"/>')
    o += DRIPS(3)
    o += at(P38S(gear=False), 640, 520, 1.05) if not parts else at(P38S(), 640, 520, .9)
    return o
def HANGAR(items_svg=""):
    o = ('<rect width="1280" height="720" fill="#8a9098"/>' + ''.join(f'<path d="M{x} 0 L{x + 160} 200 L{x + 320} 0" stroke="#5a6068" stroke-width="8" fill="none"/>' for x in range(-160, 1280, 320))
         + '<rect y="200" width="1280" height="20" fill="#5a6068"/><rect y="560" width="1280" height="160" fill="#a8aaa4"/>')
    return o + items_svg
SNOWCOVER = '<path d="M-400 -50 Q-200 -90 0 -70 Q200 -90 400 -50 L400 60 L-400 60Z" fill="#f7fbfc" stroke="#1a1a1a" stroke-width="4"/>'
RADAR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-260" y="-180" width="520" height="360" rx="20" fill="#2a2e30"/><rect x="-220" y="-140" width="440" height="280" fill="#0f2a1a"/>'
         + ''.join(f'<path d="M-220 {-110 + i * 40} L220 {-110 + i * 40}" stroke="#2f6a3a" stroke-width="2"/>' for i in range(7))
         + '<ellipse cx="40" cy="70" rx="70" ry="22" fill="#6aff8a" opacity=".85" stroke="none"/><ellipse cx="-90" cy="80" rx="40" ry="16" fill="#6aff8a" opacity=".7" stroke="none"/></g>')
SURVEYSLED = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-90" y="-50" width="180" height="50" fill="#c8382a"/><path d="M-110 0 L100 0 Q120 0 120 -20" fill="none" stroke-width="7"/><rect x="-40" y="-90" width="80" height="40" fill="#3a3f46"/></g>'
WHEEL = ('<g stroke="#1a1a1a" stroke-width="6"><circle r="120" fill="#2a2a2a"/><circle r="64" fill="#8a8e94"/><circle r="20" fill="#3a3f46"/>'
         '<path d="M0 -64 L0 -230 M-30 -230 L30 -230" stroke="#6a6c70" stroke-width="20"/></g>')
UPARR = '<path d="M0 60 L0 -60 M-40 -20 L0 -60 L40 -20" stroke="#7ad08a" stroke-width="16" fill="none" stroke-linecap="round"/>'
DNARR = '<path d="M0 -60 L0 60 M-40 20 L0 60 L40 20" stroke="#ff6a4a" stroke-width="16" fill="none" stroke-linecap="round"/>'
PAINTER = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-220" y="-150" width="440" height="300" fill="#6a4a2a"/><rect x="-196" y="-126" width="392" height="252" fill="#9cc6e0"/>'
           '<path d="M-196 60 L-100 -60 L-20 20 L60 -90 L196 40 L196 126 L-196 126Z" fill="#eef3f6"/><path d="M-196 100 L196 100 L196 126 L-196 126Z" fill="#2f5f86"/></g>')
SNOWSPRAY = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .6:.0f}" fill="#f7fbfc" stroke="#1a1a1a" stroke-width="3"/>' for x, y, r in ((-200, -20, 60), (-120, -60, 50), (-40, -30, 70), (60, -70, 46), (140, -24, 60)))

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))
TOM = TAG("JULY 15, 1942", "OVER GREENLAND")

# ================= INTRO =================
ch("", "Intro")
sc("Twenty minutes. That's how much fuel is left in your fighter. Below you, there's no runway. Just ice, white, to the edge of the world.",
   ICECAP([RB(P38S(), 640, 250, .85, bob=10), I("fuel", x=1080, y=560, s=.7, **{"from": .3}, to=.12, dur=4)], time="grey", badge=TOM, focus=640))
sc("Eight planes. Twenty-five young men. And in a few minutes, every one of you will have to come down on that ice.",
   ICECAP([RB(B17("BIG STOOP"), 640, 170, .5, bob=6), RB(P38S(), 330, 300, .38, bob=8), RB(P38S(), 940, 300, .38, bob=8), RB(P38S(), 640, 360, .34, bob=8)], time="grey", focus=640))
sc("Remember one thing: the wheels. Down, or up. It's the choice that decides who walks away, and which plane will one day fly again.",
   PLAIN([R(WHEEL, 640, 400, 1.1), T("THE WHEELS", fs=56, y=130, at=.6, c="#e8c14a")], "#2a3440", focus=640))
sc("Hour by hour, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   ICECAP([YOU(640, 650, 1.2, face="look")], time="grey", focus=640))

# ================= JULY 1942 =================
ch("JULY 1942  ·  OPERATION BOLERO", "July 1942: Operation Bolero")
sc("It's July 1942. America has been at war for seven months, and Britain needs warplanes. Lots of them, fast.",
   AIR([RB(P38TOP(.3), 380, 260, 1, bob=6), RB(P38TOP(.3), 640, 200, 1, bob=6), RB(P38TOP(.3), 900, 260, 1, bob=6)], time="day", badge=TAG("JULY 1942", "WORLD WAR II"), focus=640))
sc("You're twenty-two, a fighter pilot with the 94th Fighter Squadron. Your plane is a P-38 Lightning.",
   BASE([R(P38S(gear=True), 820, 520, .62), YOU(380, 650, 1.1, face="happy")], time="day", badge=TAG("JULY 1942", "AGE 22"), focus=520))
sc("It's the strangest-looking fighter in the sky. Two engines, two tail booms, and one small cockpit in the middle.",
   PLAIN([R(P38TOP(1.0), 640, 380, 1.05), T("P-38", fs=60, y=110, at=.8, c="#e8c14a")], "#3a4a5a", focus=640))
sc("It can't cross the Atlantic in one jump. So you hop: Labrador, then Greenland, then Iceland, then Britain.",
   PLAIN([R(MAPG(0))], "#2f5f86", focus=640))
sc("A fighter has no navigator. So each group of P-38s follows a big four-engine B-17 bomber, like ducklings behind their mother.",
   AIR([RB(B17(), 760, 260, .5, bob=6), RB(P38S(), 380, 330, .3, bob=8), RB(P38S(), 260, 250, .3, bob=8), RB(P38S(), 470, 420, .3, bob=8)], time="day", focus=640))
sc("Your bomber is called Big Stoop. The other one is Do-Do. Eight planes in all: six fighters, two bombers.",
   BASE([R(B17("BIG STOOP"), 380, 500, .55), R(B17("DO-DO"), 960, 520, .55)], time="day", bubble={"text": "DO-DO?", "x": 960, "y": 220, "at": "@Do-Do"}, focus=640))
sc("Your base is a gravel strip on Greenland's west coast. Code name: Bluie West Eight. In July, the sun barely sets.",
   BASE([YOU(640, 650, 1.0, face="calm", pose="walk")], time="dawn", badge=TAG("JULY 15, 1942", "BLUIE WEST 8"), focus=640))
sc("Next stop: Iceland, more than eight hundred miles east, straight over the ice cap. You take off early in the morning.",
   PLAIN([R(MAPG(1))], "#2f5f86", badge=TAG("JULY 15, 1942", "EARLY MORNING"), focus=640))

# ================= MORNING =================
ch("MORNING  ·  THE CLOUDS", "Morning: the clouds")
sc("An hour out, the clouds start building. Thick, grey, and higher than you can see.",
   AIR([RB(B17("BIG STOOP"), 760, 200, .42, bob=6), RB(P38S(), 420, 280, .3, bob=8)], time="grey", seed=2, focus=640))
sc("You climb over them, to twelve thousand feet, then higher. Your cockpit has almost no heat. It's ten below zero, Fahrenheit.",
   COCKPIT(YOU, time="grey", seed=3, face="worry", extra=[T("-10°F", fs=70, y=180, at="@ten", c="#2f5f86")], focus=640))
sc("Ice starts forming on your wings. You can barely see Big Stoop in front of you, just a dark shape in the mist.",
   AIR([RB(B17(), 700, 260, .55, bob=6), R(FOG)], time="grey", seed=5, focus=640))
sc("Then the radio crackles. Iceland is closed in. Nobody can land there. Turn back.",
   COCKPIT(YOU, time="grey", seed=1, face="shock", fog=True, bubble={"text": "TURN BACK", "x": 640, "y": 170, "at": "@Turn"}, focus=640))
sc("So the whole group swings around for Greenland. But the weather behind you is just as bad.",
   PLAIN([R(MAPG(2))], "#2f5f86", badge=TAG("JULY 15, 1942", "ABOUT 7 AM"), focus=640))
sc("Later, investigators will find out why. The coded weather reports for two Greenland bases had been switched.",
   PLAIN([R(SWAP, 640, 380, 1)], "#3a4a5a", focus=640))
sc("Some blamed German radio tricks. That was suspected, but it was never proven.",
   PLAIN([I("radioset", x=640, y=560, s=1.2), T("NEVER PROVEN", fs=52, y=140, at="@never", c="#e8c14a")], "#4a5048", focus=640))
sc("For about an hour and a half, you fly half blind, in and out of cloud, the radio fading in and out.",
   AIR([RB(P38S(), 640, 300, .6, bob=14), R(FOG)], time="grey", seed=7, storm=1, focus=640))
sc("Your choice. Keep circling for a gap in the clouds? Or save every drop of fuel you have left?",
   COCKPIT(YOU, time="grey", seed=4, face="worry", bubble={"text": "CIRCLE?", "x": 540, "y": 150}, bubble2={"text": "SAVE FUEL?", "x": 820, "y": 250, "at": 2.6, "tail": "right"}, badge=TAG("JULY 15, 1942", "YOUR CHOICE"), focus=640))

# ================= TWENTY MINUTES =================
ch("LATE MORNING  ·  TWENTY MINUTES", "Late morning: twenty minutes")
sc("At last the clouds break. Below you: ice. Flat, endless, blinding white. You've come out over Greenland's east coast. The wrong side.",
   ICECAP([RB(P38S(), 640, 220, .7, bob=10)], time="day", badge=TAG("JULY 15, 1942", "EAST GREENLAND"), focus=640))
sc("Your fuel needle is nearly on empty. Maybe twenty minutes left. And there's no airfield you can reach.",
   PLAIN([I("fuel", x=640, y=380, s=1.5, **{"from": .3}, to=.1, dur=3), T("20 MINUTES", fs=54, y=110, at="@twenty", c="#e8c14a")], "#2a3440", focus=640))
sc("The leaders decide: the fighters will land on the ice cap first. The bombers will follow.",
   ICECAP([RB(B17("BIG STOOP"), 760, 170, .45, bob=6), RB(P38S(), 380, 280, .36, bob=8), RB(P38S(), 620, 330, .34, bob=8), RB(P38S(), 980, 300, .3, bob=8)], time="day", focus=640))
sc("And now, the big question. Do you land with your wheels down, or with your wheels up?",
   PLAIN([R(WHEEL, 640, 420, .9), R(DNARR, 330, 380, 1.2), R(UPARR, 950, 380, 1.2)], "#2a3440", bubble={"text": "DOWN?", "x": 330, "y": 160}, bubble2={"text": "UP?", "x": 950, "y": 160, "at": "@up", "tail": "right"}, focus=640))
sc("Wheels down, and if the snow is firm, the plane might fly out again. Wheels up, you slide in on its belly. Safer, but the plane won't fly again.",
   ICECAP([R(P38S(gear=True), 400, 500, .5), R(P38S(), 900, 560, .5)], time="day", focus=640))
sc("Lieutenant Brad McManus goes first. He wants to save his plane. Wheels down.",
   ICECAP([MCM(640, 660, 1.2, face="stern")], time="day", badge=TAG("JULY 15, 1942", "LT. BRAD McMANUS"), focus=640))
sc("He touches the snow. Two hundred yards, smooth. Then the front wheel sinks into the soft crust.",
   ICECAP([RB(P38S(gear=True), 300, 520, .6, dx=600, dxDur=3.5)], time="day", focus=760))
sc("The nose digs in, and the P-38 flips over onto its back.",
   ICECAP([R(P38FLIP(), 640, 560, .75), R(SNOWSPRAY, 640, 470, 1.2, until=1.2)], time="day", fx=["shake"], shakeAt=0.2, focus=640))
sc("Upside down, McManus cuts himself out of his harness and digs his way out of the snow. He isn't hurt.",
   ICECAP([R(P38FLIP(), 820, 560, .6), MCM(380, 660, 1.0, face="shock", pose="armsup")], time="day", focus=560))
sc("Lieutenant Robert Wilson lands next, wheels up, and runs almost half a mile through knee-deep snow to reach him.",
   ICECAP([WIL(200, 660, 1.0, face="worry", pose="run", dx=500, dxDur=5), R(P38FLIP(), 1050, 560, .4)], time="day", focus=640))
sc("McManus grins at him. Well, Egghead, didn't think I'd make it, did you?",
   ICECAP([MCM(500, 660, 1.1, face="happy"), WIL(780, 660, 1.1, face="happy", flip=True)], time="day", bubble={"text": "EGGHEAD!", "x": 480, "y": 170, "at": "@Egghead"}, focus=640))
sc("Now it's your turn. You've seen what happened to him. Wheels up.",
   COCKPIT(YOU, time="day", seed=6, face="stern", extra=[R(UPARR, 1000, 300, 1.3)], focus=640))
sc("You cut the engines and slam onto the snow. A long, scraping slide, a wall of white over the canopy, and then silence.",
   ICECAP([RB(P38S(), 200, 560, .62, dx=680, dxDur=3), R(SNOWSPRAY, 900, 540, .8, **{"from": 2.2})], time="day", fx=["shake"], shakeAt=0.3, focus=760))
sc("You're down. You're alive.",
   ICECAP([R(P38S(), 640, 570, .6), YOU(400, 660, 1.0, face="sad", pose="kneel")], time="day", badge=TAG("JULY 15, 1942", "THE ICE CAP"), focus=520))
sc("One by one, the other fighters belly in. Then, half an hour later, the two B-17s, wheels up too.",
   ICECAP([R(P38S(), 260, 560, .35), R(P38S(), 1040, 580, .35), RB(B17("DO-DO"), 640, 200, .5, dy=300, dxDur=6)], time="day", focus=640))
sc("Eight planes on the ice cap. Twenty-five men. And not one of them seriously hurt.",
   ICECAP([R(B17("BIG STOOP"), 380, 530, .5), R(B17("DO-DO"), 960, 540, .45), R(P38S(), 200, 620, .28), R(P38S(), 700, 640, .28), R(P38S(), 1120, 640, .28),
           I("count", to=25, post=" MEN", at=.5, dur=1.4, fs=90, y=170)], time="day", focus=640))

# ================= DAY 1 =================
ch("DAY 1  ·  HOTEL BIG STOOP", "Day 1: Hotel Big Stoop")
sc("Now what? The coast is only about ten miles away. But between you and the sea: crevasses, cracks in the ice that can swallow a man.",
   ICECAP([R(CREVASSE(1000), 640, 560, 1), YOU(640, 520, .8, face="worry")], time="day", badge=TAG("JULY 15, 1942", "THE ICE CAP"), focus=640))
sc("The pilots gather at the bombers. Inside, there's shelter from the wind, and a radio.",
   ICECAP([R(B17("BIG STOOP"), 640, 520, .75), YOU(300, 660, .85, face="calm", pose="walk"), CREWA(1000, 660, .85, face="calm", flip=True)], time="day", focus=640))
sc("The men give the bombers new names. Hotel Big Stoop, and Hotel Do-Do.",
   ICECAP([R(B17("BIG STOOP", hotel="BIG STOOP"), 640, 540, .8)], time="day", focus=640))
sc("Everyone pools their food. Chocolate, crackers, cans. Rationed carefully, it should last about two weeks.",
   PLAIN([R(FOOD, 640, 420, 1.2), T("2 WEEKS", fs=60, y=150, at="@two", c="#e8c14a")], "#3a3f36", focus=640))
sc("It's July, but on the ice it's freezing. You make heaters out of oxygen bottles and motor oil.",
   PLAIN([R(HEATER, 640, 470, 1.1), YOU(360, 700, .9, face="calm", shiver=1), CREWB(920, 700, .9, face="calm", flip=True)], "#3a3f36", focus=640))
sc("And it barely gets dark. The sun dips for a few hours, then it's back. You start to lose track of the days.",
   ICECAP([R(B17(hotel="DO-DO"), 640, 540, .7)], time="dusk", focus=640))
sc("Your choice. The coast is close. Walk for it now, while you're still strong? Or stay with the planes and the radio?",
   ICECAP([YOU(640, 660, 1.2, face="worry")], time="grey", bubble={"text": "WALK?", "x": 540, "y": 150}, bubble2={"text": "STAY?", "x": 760, "y": 290, "at": "@stay", "tail": "right"}, badge=TAG("JULY 1942", "YOUR CHOICE"), focus=640))
sc("You stay. A man on foot is a dot on the ice. Eight planes are a target a search plane can't miss.",
   ICECAP([R(B17(), 400, 530, .45), R(B17(), 900, 540, .4), R(P38S(), 640, 620, .3), YOU(1080, 650, .5, face="calm")], time="day", focus=640))

# ================= DAY 3 =================
ch("DAY 3  ·  CONTACT", "Day 3: contact")
sc("The radio operators keep tapping out Morse code, hour after hour.",
   PLAIN([RADIO(420, 700, 1.1, face="stern", pose="write"), R(MORSE, 860, 520, 1.1), R(DOTS, 820, 200, .8)], "#3a3f36", focus=640))
sc("On the third day, a message gets through. Your position is confirmed. Help is coming.",
   PLAIN([RADIO(640, 700, 1.2, face="happy", pose="cheer")], "#3a3f36", bubble={"text": "HELP COMING!", "x": 640, "y": 160, "at": "@Help"}, badge=TAG("JULY 1942", "DAY 3"), focus=640))
sc("A Navy flying boat finds you, circling low. Men run out onto the snow, waving anything they can find.",
   ICECAP([I("plane", mariner=True, x=640, y=200, s=.55), YOU(420, 660, .9, face="happy", pose="wave"), CREWA(820, 660, .9, face="happy", pose="wave")], time="day", focus=640))
sc("Then transport planes come over and drop supplies by parachute. Food, blankets, sleeping bags.",
   ICECAP([I("plane", liner=True, c="#6e6b48", x=520, y=150, s=.5), RB(CHUTE(), 760, 120, .7, dy=260, dxDur=6)], time="day", focus=640))
sc("The first two parachutes hit the snow, and the wind drags them away across the ice.",
   ICECAP([RB(CHUTE(), 400, 470, .6, dx=900, dxDur=4), CREWB(300, 660, .9, face="shock", pose="run")], time="day", fx=["wind"], focus=640))
sc("So when the third one lands, nobody waits. You throw yourselves on it and smother the silk before the wind can take it.",
   ICECAP([R(SILK, 640, 600, 1.2), YOU(500, 600, .9, face="stern", pose="cling"), CREWA(780, 600, .9, face="stern", pose="cling", flip=True)], time="day", fx=["wind"], focus=640))
sc("Now you have food. What you need is a way out.",
   ICECAP([R(B17(hotel="BIG STOOP"), 640, 540, .7), YOUW(1020, 660, .8, face="calm")], time="grey", focus=760))

# ================= THE RESCUE PARTY =================
ch("THE RESCUE PARTY", "The rescue party")
sc("Meanwhile, a rescue team is already on its way. Its leader is Lieutenant Fred Crockett, an Arctic expert.",
   V("andes", [CROCK(640, 650, 1.2, face="stern")], time="day", badge=TAG("JULY 1942", "LT. FRED CROCKETT"), focus=640))
sc("With him: a dog-sled driver, radio men, and a young arctic adviser named Donald Kent.",
   V("andes", [CROCK(360, 650, .95, face="calm"), DOGM(640, 650, .95, face="calm"), KENT(920, 650, .95, face="happy")], time="day", focus=640))
sc("His father is Rockwell Kent, one of America's best-known painters. He had painted Greenland's ice and mountains.",
   PLAIN([R(PAINTER, 640, 360, 1.1), T("ROCKWELL KENT", fs=46, y=610, at="@Rockwell", c="#e8c14a")], "#3a2a22", focus=640))
sc("They leave a base on the coast in a thirty-foot wooden launch, the Uma Tauva, and motor along the fjords.",
   SEA([RB(LAUNCH(), 300, 470, .9, dx=500, dxDur=6)], time="grey", horizon=430, focus=640))
sc("Then they head inland on skis, with dogs and a sled, while planes circle overhead to guide them.",
   ICECAP([R(SLED(3), 380, 620, .8), I("dog", x=640, y=620, s=.8), I("dog", x=760, y=620, s=.8), I("dog", x=880, y=620, s=.8), CROCK(220, 640, .85, face="stern", pose="walk"),
           I("plane", liner=True, c="#6e6b48", x=900, y=150, s=.35)], time="day", focus=640))
sc("On a map, it's about ten miles. But the ice is split by crevasses, and every crevasse means a long detour.",
   ICECAP([R(CREVASSE(1100), 640, 520, 1), R(CREVASSE(700), 500, 620, 1), KENT(900, 640, .8, face="worry")], time="day", focus=640))
sc("Ten miles turn into seventeen.",
   PLAIN([I("count", to=17, post=" MILES", at=.2, dur=1.2, fs=110, y=360)], "#22303a", focus=640))

# ================= THE WALK OUT =================
ch("ABOUT DAY 10  ·  THE WALK OUT", "About day 10: the walk out")
sc("Then, about ten days after you landed, someone spots dark dots moving on the ice. Dogs. A sled.",
   ICECAP([R(SLED(3), 900, 480, .35), I("dog", x=1010, y=480, s=.35), I("dog", x=1060, y=480, s=.35), YOUW(400, 660, 1.0, face="shock", pose="point")], time="day", badge=TAG("LATE JULY 1942", "ABOUT DAY 10"), focus=560))
sc("Accounts differ by a day or two. But nobody forgot that moment.",
   ICECAP([YOUW(420, 660, 1.0, face="happy", pose="cheer"), CROCK(820, 660, 1.0, face="happy", flip=True)], time="day", focus=640))
sc("The plan: leave the planes behind, and walk out together, roped in a line.",
   ICECAP([R(ROPELINE([240, 440, 640, 840, 1040])), CROCK(240, 640, .75, pose="walk"), YOUW(440, 640, .75, pose="walk"), MCM(640, 640, .75, pose="walk"), WIL(840, 640, .75, pose="walk"), CREWA(1040, 640, .75, pose="walk")], time="day", focus=640))
sc("You can take only what you can carry. Everything else stays on the ice.",
   ICECAP([R(B17(hotel="BIG STOOP"), 640, 520, .6), YOUW(1000, 660, .9, face="sad", pose="walk")], time="grey", focus=820))
sc("For hours, you trudge through knee-deep snow. The man in front of you tests every step.",
   ICECAP([CROCK(500, 650, 1.0, face="stern", pose="walk"), YOUW(800, 650, 1.0, face="worry", pose="walk"), R(ROPELINE([500, 800], 590))], time="grey", fx=["snow"], focus=640))
sc("Near a crevasse, one wrong step, and the rope is all that holds you.",
   ICECAP([R(CREVASSE(1000), 640, 600, 1), YOUW(500, 590, .9, face="shock", pose="cling")], time="grey", focus=640))
sc("Mile after mile, men drop gear along the trail, just to keep moving.",
   ICECAP([YOUW(640, 650, 1.0, face="sad", pose="walk"), R('<rect x="-40" y="-30" width="80" height="50" fill="#5a6a7a" stroke="#1a1a1a" stroke-width="4"/>', 300, 630, 1)], time="dusk", focus=640))
sc("At last, the ice ends at a cliff above the sea. You've made it to the coast.",
   SEA([R(ICECLIFF), YOUW(330, 300, .8, face="happy", pose="cheer"), CROCK(180, 300, .8, face="happy")], time="dusk", horizon=430, focus=400))
sc("That night, you sleep on the beach. Nobody complains about the rocks.",
   PLAIN([R('<path d="M-20 520 Q300 480 640 500 Q960 470 1300 510 L1300 740 L-20 740Z" fill="#4a4a50" stroke="#1a1a1a" stroke-width="5"/><path d="M-20 300 L1300 300 L1300 420 L-20 420Z" fill="#16324a"/>'), YOUW(640, 520, 1.1, pose="sleep", face="sleep"), CREWA(380, 540, .9, pose="sleep", face="sleep"), CREWB(900, 530, .9, pose="sleep", face="sleep")], "#1e2a40", focus=640))
sc("Then a ship appears. The Coast Guard cutter Northland.",
   SEA([I("ship", x=640, y=480, s=.6, cargo=True, hullc="#f3efe6", funnelc="#c8a84a", name="NORTHLAND")], time="day", horizon=430, focus=640))
sc("Hot showers. Dry clothes. A real meal. Then flying boats carry you back to base.",
   V("saloon", [YOUW(500, 650, 1.0, face="happy"), COAST(800, 650, 1.0, face="happy", flip=True)], time="day", focus=640))
sc("All twenty-five men come home. The planes stay behind, alone on the ice.",
   ICECAP([R(B17(), 420, 530, .45), R(B17(), 900, 540, .4), R(P38S(), 640, 630, .3)], time="dusk", focus=640))

# ================= LOST =================
ch("1942 TO 1988  ·  LOST", "1942 to 1988: lost")
sc("Every winter, snow falls on them. Year after year, layer after layer.",
   PLAIN([R(LAYERS(4))], "#8aa0b4", fx=["snow"], badge=TAG("1942-1980s", "UNDER THE SNOW"), focus=640))
sc("The war ends. The planes are forgotten. On the surface, nothing shows where they were.",
   ICECAP([], time="grey", fx=["snow"], focus=640))
sc("In the 1980s, two businessmen from Atlanta, Pat Epps and Richard Taylor, decide to find them. Earlier searches had found nothing.",
   ICECAP([EPPS(480, 650, 1.1, face="happy"), TAYL(800, 650, 1.1, face="calm", flip=True)], time="day", badge=TAG("1980s", "THE SEARCH"), focus=640))
sc("In 1988, they drag radar across the ice. Deep below, something big shows up on the screen.",
   PLAIN([R(RADAR, 640, 380, 1.1)], "#2a2e30", badge=TAG("1988", "GREENLAND"), focus=640))
sc("A probe melts down to check. It hits metal, about two hundred and sixty feet down.",
   PLAIN([R(SHAFT(260, cave=False))], "#8aa0b4", focus=640))
sc("That's more than twenty stories of ice, piled on top of the planes.",
   PLAIN([R(LAYERS(6)), T("20+ STORIES", fs=60, y=150, at=.6, c="#b8322a")], "#8aa0b4", focus=640))
sc("And the ice had moved. The glacier had slowly carried the planes away from where they landed.",
   PLAIN([R(LAYERS(5)), I("text", text="→", fs=110, y=300, c="#2f5f86", at=.8)], "#8aa0b4", focus=640))

# ================= 1992 =================
ch("1992  ·  THE ICE CAVE", "1992: the ice cave")
sc("To reach them, the team builds a melting machine. They call it the Super Gopher.",
   PLAIN([R(GOPHER, 640, 400, 1.1), T("SUPER GOPHER", fs=50, y=110, at="@Super", c="#e8c14a")], "#2a4a6a", badge=TAG("1990-1992", "THE GOPHER"), focus=640))
sc("It's a metal tube with a hot copper tip. It melts its way down through the ice, about two feet an hour.",
   PLAIN([R(GOPHER, 640, 400, .9), T("2 FT / HOUR", fs=48, y=640, at="@two")], "#2a4a6a", focus=640))
sc("In 1990, it reaches a B-17. The bomber has been crushed flat by the weight of the ice.",
   PLAIN([R(LAYERS(6, planes=False)), R('<g transform="scale(1,.35)">' + B17() + '</g>', 640, 540, .7)], "#8aa0b4", focus=640))
sc("So in 1992, they aim for a P-38. After weeks of melting, they reach it.",
   PLAIN([R(SHAFT(268))], "#8aa0b4", badge=TAG("1992", "GREENLAND"), focus=640))
sc("Men are lowered down the shaft. With hoses of hot water, they melt out a cave around the fighter.",
   PLAIN([R(ICECAVE()), DIGGER(250, 680, .8, face="calm"), DIGGER(1030, 680, .8, face="happy", flip=True)], "#163a54", focus=640))
sc("Two hundred and sixty-eight feet under the ice, in a dripping blue cave, they take the plane apart, piece by piece.",
   PLAIN([R(ICECAVE(parts=True)), DIGGER(1000, 680, .8, face="calm", pose="hold"), I("count", to=268, post=" FT", at=.3, dur=1.5, fs=70, y=130)], "#163a54", focus=640))
sc("Every piece is hauled up the narrow shaft. The heaviest part, the center of the plane, takes almost two days.",
   PLAIN([R(SHAFT(268, people=True)), T("2 DAYS", fs=56, y=110, at="@two", c="#e8c14a")], "#8aa0b4", focus=640))
sc("That summer, Brad McManus comes back to the ice. He's seventy-four, fifty years after he flipped his P-38.",
   ICECAP([MCM74(640, 650, 1.2, face="happy"), T("AGE 74", fs=56, y=150, at="@seventy", c="#e8c14a")], time="day", badge=TAG("1992", "50 YEARS LATER"), focus=640))
sc("The plane they've saved is Delta, flown that day in 1942 by Lieutenant Harry Smith.",
   PLAIN([R(P38S(), 640, 420, 1.1), T("DELTA", fs=60, y=150, at="@Delta", c="#e8c14a")], "#3a4a5a", focus=640))

# ================= 2002 =================
ch("2002  ·  GLACIER GIRL", "2002: Glacier Girl")
sc("In Middlesboro, Kentucky, a team led by Roy Shoffner spends almost ten years rebuilding her.",
   PLAIN([R(HANGAR(at(P38S(gear=True), 640, 500, .9))), SHOF(250, 680, .9, face="happy")], "#8a9098", badge=TAG("1992-2002", "KENTUCKY"), focus=640))
sc("They give her a new name: Glacier Girl.",
   PLAIN([R(HANGAR(at(P38S(gear=True), 640, 500, .9))), T("GLACIER GIRL", fs=64, y=150, at="@Glacier", c="#e8c14a")], "#8a9098", focus=640))
sc("October 2002. Sixty years after she came down on the ice, Glacier Girl takes off again. On her own wheels.",
   V("fields", [RB(P38S(gear=True), 300, 420, .7, dx=600, dy=-240, dxDur=7)], time="day", badge=TAG("OCTOBER 2002", "FIRST FLIGHT"), focus=640))

# ================= WOULD YOU HAVE SURVIVED =================
ch("WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? Twenty-five men landed on the ice cap. Twenty-five came home.",
   PLAIN([I("count", to=25, post=" OF 25", at=.3, dur=1.2, fs=110, y=330)], "#1e2a3a", badge=TAG("1942", "THE LOST SQUADRON"), focus=640))
sc("They landed wheels up. They stayed with the planes and the radio. They shared the food. And they walked out together.",
   ICECAP([R(ROPELINE([300, 500, 700, 900])), YOUW(300, 640, .8, pose="walk"), MCM(500, 640, .8, pose="walk"), WIL(700, 640, .8, pose="walk"), CREWB(900, 640, .8, pose="walk")], time="dusk", focus=640))
sc("Remember the wheels? The one plane that landed wheels down flipped over. The rest slid in on their bellies, and everyone walked away. And one of them flew again, on its own wheels.",
   PLAIN([R(WHEEL, 640, 400, 1.1)], "#2a3440", focus=640))
sc("Wheels down, or wheels up? What would you have chosen? Tell me in the comments. And subscribe, for a new true story every day.",
   ICECAP([YOU(640, 650, 1.2, face="look")], time="dusk", bubble={"text": "DOWN?", "x": 520, "y": 150}, bubble2={"text": "UP?", "x": 780, "y": 290, "at": "@up", "tail": "right"}, badge=TAG("1942", "YOUR CHOICE"), focus=640))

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
TAGS = "\n\n#History #GlacierGirl #Greenland #Shorts"

shorts = [
 # 0 cut: "you" + exact number, POV choice
 {"label": "20 MINUTES", "footer": FS, "rate": "+8%", "title": "You Have 20 Minutes of Fuel Over the Greenland Ice Cap #Shorts",
  "description": "July 15, 1942: lost in cloud over Greenland with about 20 minutes of fuel left, eight American warplanes had to land on the ice cap. Wheels up, or wheels down? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("before you land on the ice.", v=PLAIN([I("fuel", x=640, y=420, s=1.2, **{"from": .25}, to=.12, dur=3), SO("20 MINUTES", y=150, fs=50)], "#2a3440", focus=640)),
             B("1942. You're a fighter pilot, lost in cloud over Greenland. When you finally break out, there's no runway. Just ice.", "At last the clouds break"),
             B("Your fuel needle is almost on empty. Twenty minutes, maybe less.", "Your fuel needle is nearly"),
             B("Wheels down, and the plane might fly out again. Wheels up, you slide in on its belly. Safer, but it won't fly again.", v=ICECAP([R(P38S(gear=True), 640, 440, .5), R(DNARR, 640, 230, .9)], time="day", focus=640)),
             B("The first pilot chose wheels down. His plane flipped onto its back.", "The nose digs in"),
             B("Full story on the channel. Wheels up, or wheels down? You have twenty minutes to decide,", "Now it's your turn")]},
 # 1 cut: discovery formula
 {"label": "FOUND", "footer": FS, "rate": "+8%", "title": "Found Under 268 Feet of Ice: A Fighter Plane That Flew Again #Shorts",
  "description": "In 1942 a P-38 fighter was forced down on the Greenland ice cap. Fifty years later it was dug out from under 268 feet of ice, rebuilt, and flown again as Glacier Girl. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("under two hundred and sixty-eight feet of ice.", v=PLAIN([R(SHAFT(268, people=False), 0, -110), SO("268 FEET", y=190, fs=50, c="#b8322a")], "#cfe2ec", focus=640)),
             B("1942. Eight American warplanes are forced down on the Greenland ice cap. All twenty-five men are rescued. The planes stay behind.", "All twenty-five men come home"),
             B("Every winter, more snow. Fifty years later, they're buried deep.", "Every winter, snow falls"),
             B("In 1992, a team melts a shaft down to one of them, a P-38 fighter, and carves a cave around it.", "Men are lowered down the shaft"),
             B("They take it apart, haul it up piece by piece, and spend ten years rebuilding it.", "Every piece is hauled up"),
             B("In 2002, it flew again. Full story on the channel. It had spent fifty years", "October 2002")]},
 # 2 cut: object doing an absurd job (cricket/tins formula)
 {"label": "HOTEL", "footer": FS, "rate": "+8%", "title": "Their Bomber Became a Hotel for 25 Men on the Greenland Ice #Shorts",
  "description": "1942: after an emergency landing on the Greenland ice cap, 25 American airmen moved into their two B-17 bombers and named them Hotel Big Stoop and Hotel Do-Do. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a hotel on the ice.", v=ICECAP([R(B17("BIG STOOP", hotel="BIG STOOP"), 640, 430, .55), SO("HOTEL", y=170, fs=52)], time="day", focus=640)),
             B("1942. Eight warplanes are forced down on the Greenland ice cap. Twenty-five men, ten miles from the sea, with crevasses in between.", "Now what? The coast"),
             B("The fighters have tiny cockpits. But the two B-17 bombers have room, shelter from the wind, and a radio.", "The pilots gather at the bombers"),
             B("So the men move in, and give them new names. Hotel Big Stoop, and Hotel Do-Do.", "The men give the bombers new names"),
             B("They pool their food, and make heaters out of oxygen bottles and motor oil.", "You make heaters"),
             B("About ten days later, all twenty-five walked out. Full story on the channel. Their bomber had become", "All twenty-five men come home")]},
 # 3 standalone inserted here
 # 4 cut: parallel person
 {"label": "WHEELS DOWN", "footer": FS, "rate": "+8%", "title": "He Landed Wheels Down on the Ice, and His Plane Flipped Over #Shorts",
  "description": "July 15, 1942: out of fuel over Greenland, Lt. Brad McManus landed his P-38 on the ice cap wheels down, hoping to fly it out again. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("and flipped onto its back.", v=ICECAP([R(P38FLIP(), 640, 440, .55), SO("FLIPPED", y=180, fs=52)], time="day", focus=640)),
             B("1942. Six fighters, almost out of fuel, must land on the Greenland ice cap. Lieutenant Brad McManus goes first.", "Lieutenant Brad McManus goes first"),
             B("He wants to save his plane, so he lands wheels down. Two hundred yards, smooth. Then the front wheel sinks.", v=ICECAP([RB(P38S(gear=True), 560, 450, .5, dx=120, dxDur=5)], time="day", focus=640)),
             B("Upside down, he cuts himself free and digs his way out. He isn't hurt.", "Upside down, McManus", fx=470),
             B("A friend runs half a mile to reach him. McManus grins: didn't think I'd make it, did you?", "McManus grins"),
             B("Every pilot after him landed wheels up. Full story on the channel. His plane had dug in", "Now it's your turn")]},
 # 5 cut: absurd action
 {"label": "PARACHUTES", "footer": FS, "rate": "+8%", "title": "2 Supply Drops Blew Away, So They Jumped on the Third Parachute #Shorts",
  "description": "1942: stranded on the Greenland ice cap, 25 American airmen watched the wind drag their first supply parachutes away. When the third landed, they threw themselves on it. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("on the third parachute.", v=ICECAP([R(CHUTE(), 640, 470, .8), SO("3RD DROP", y=180, fs=52)], time="day", focus=640)),
             B("1942. Twenty-five American airmen are stranded on the Greenland ice cap, living inside two bombers.", "The men give the bombers new names"),
             B("On the third day, a radio message gets through. Planes come, and drop supplies by parachute.", "Then transport planes"),
             B("The first one hits the snow, and the wind drags it away across the ice. Then the second.", v=ICECAP([RB(CHUTE(), 540, 470, .55, dx=260, dxDur=5)], time="day", fx=["wind"], focus=640)),
             B("So when the third one lands, nobody waits. The men throw themselves on it and smother the silk.", "So when the third one lands"),
             B("All twenty-five got home. Full story on the channel. They had thrown themselves", "All twenty-five men come home")]},
]

EP = {
 "slug": "glacier-girl-1942",
 "title": "Forced Down on the Greenland Ice Cap, 1942",
 "title_yt": "Forced Down on the Greenland Ice Cap, 1942: Would You Have Survived?",
 "description": "July 15, 1942: six P-38 fighters and two B-17 bombers, 25 young American airmen, are flying to Britain by way of Greenland and Iceland when the weather closes in. Lost in cloud, with about 20 minutes of fuel, they come out over Greenland's east coast and have to land on the ice cap. Wheels down, or wheels up? Hour by hour: the landings, ten days in \"Hotel Big Stoop\", the supply drops, the walk out through the crevasses, and, fifty years later, the fighter dug out from under 268 feet of ice that flew again as Glacier Girl. What would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: P-38 National Association, \"Glacier Girl: History\" and \"Glacier Girl: Recovery\"; Warfare History Network, \"P-38 Lightning Restored\" (Jim Opalka); Smithsonian Air & Space, \"Glacier Girl: The Back Story\"; Damn Interesting, \"Exhuming the Glacier Girl\"; Vintage Aviation News, \"268 ft Beneath the Ice\"; Wikipedia, \"Glacier Girl\".\n\nAccounts differ on some details (how many days the men spent on the ice, the exact time of the rescue); where they do, this video says so. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #GlacierGirl #WW2",
 "tags": ["glacier girl", "lost squadron", "p-38 lightning", "b-17", "greenland ice cap", "ww2 aviation", "operation bolero", "forced landing", "survival story", "found under ice", "warbird", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "20 MINUTES\nOF FUEL",
 "thumb_scene": None, "thumb_t": 2.5, "thumb_dx": 300,
 "title_card": {"after_scene": 4, "lines": ["FORCED DOWN ON THE ICE CAP", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("You cut the engines and slam")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-30-glacier-girl-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk, "SEA": SEA, "_HERE": _HERE, "runpy": runpy, "os": os}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

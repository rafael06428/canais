import json, os, sys
# 101 Days on a Raft Across the Pacific, 1947 (Kon-Tiki). Analyst queue 2026-12-20 (first undated item; "survival you can win").
# Sources: Kon-Tiki Museum, "Kon-Tiki, 1947" (kon-tiki.no); Wikipedia "Kon-Tiki expedition"; World History Encyclopedia "Kon-Tiki Expedition";
# Smithsonian Magazine "Kon-Tiki Sails Again"; ARRL "Most unusual expedition ever to rely on amateur radio"; HISTORY.com "Wood raft makes 4,300-mile voyage";
# Klikk/Vi Menn "Mann over bord" (logbook, 21 July 1947, after Ragnar Kvam jr.); Look and Learn "A whale shark threatens Kon-Tiki's crew" (after Heyerdahl's book);
# Stanford Medicine / Nature 2020 (Ioannidis et al., Native American gene flow into Polynesia ~AD 1200).
def P(role, x, y=640, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"
def mk(role, base):
    return lambda x, y=640, s=1, **kw: P(role, x, y, s, look=lk(base, **kw.pop("look", {})), **kw)
T = lambda text, **kw: I("text", text=text, **kw)
_HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- people (1947) ----------
YOU = mk("you", {"coat": "#2f5d8c", "capc": "#b8322a", "hair": "#4a2f1c", "scarf": "#b8322a"})
YOUB = mk("you", {"coat": "#2f5d8c", "capc": "#b8322a", "hair": "#4a2f1c", "scarf": "#b8322a", "beard": 1})
THOR = mk("modern", {"coat": "#e8dcc0", "hair": "#c8a060"})
THORB = mk("modern", {"coat": "#e8dcc0", "hair": "#c8a060", "beard": 1})
HERMAN = mk("modern", {"coat": "#6a8aa0", "hair": "#5a4030", "beard": 1})
ERIK = mk("modern", {"coat": "#b8322a", "hair": "#3a2a1c", "beard": 1})
KNUT = mk("modern", {"coat": "#5a6a4a", "hair": "#c89a4a", "beard": 1})
KNUTW = mk("polar", {"coat": "#e8e4da", "hatc": "#e8e4da", "hair": "#c89a4a", "beard": 0})
TORST = mk("modern", {"coat": "#3a5a7a", "hair": "#8a6a3a", "beard": 1})
BENGT = mk("modern", {"coat": "#e0c070", "hair": "#b0703a", "beard": 1})
PROF = mk("prof", {})
ISL = mk("kaw", {"fur": 0, "coat": "#e8dcc0", "hair": "#1f1a14"})
ISL2 = mk("kaw", {"fur": 0, "coat": "#c8382a", "hair": "#1f1a14"})
MODERN = mk("modern", {"coat": "#3a5a7a", "hair": "#5a4030", "glasses": 1})

# ---------- raw helpers ----------
def RAFT(x=640, y=600, s=1, **kw): return I("balsa", **lk({"x": x, "y": y, "s": s}, **kw))
DECKB = ('<rect x="-60" y="590" width="1400" height="160" fill="#d9be7e" stroke="#1a1a1a" stroke-width="5"/>'
         + ''.join(f'<path d="M-60 {y} L1340 {y}" stroke="#a8884e" stroke-width="4"/>' for y in (622, 656, 690))
         + ''.join(f'<path d="M{x} 592 L{x - 40} 750" stroke="#8a6a3a" stroke-width="6"/>' for x in (160, 520, 880, 1240)))
CABW = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="0" y="0" width="330" height="320" fill="#c9a65a"/>' + ''.join(f'<path d="M{18 + i * 30} 4 L{18 + i * 30} 316" stroke="#9a7a3a" stroke-width="5"/>' for i in range(11))
        + '<path d="M-30 0 L360 0 L330 -70 L0 -70Z" fill="#8f9a52"/></g>')
def DECK(items=(), cab=False, **kw):
    base = [R(CABW, 950, 290, 1)] if cab else []
    return V("sea", base + [R(DECKB)] + list(items), **lk({"time": "day", "horizon": 420, "swellY": 900}, **kw))
def SEA(items=(), **kw): return V("sea", list(items), **lk({"time": "day", "horizon": 430}, **kw))
PLAIN = lambda items=(), c="#22303a", **kw: V("plain", list(items), color=c, **kw)
SO = lambda text, **kw: T(text, **lk({"fs": 50, "y": 150, "at": 0, "c": "#e8c14a"}, **kw))

def MAP(route=0, dot=None, label=True):
    o = ('<rect width="1280" height="720" fill="#2f5a7a"/>'
         '<path d="M1060 -20 L1300 -20 L1300 740 L1150 740 Q1120 600 1080 470 Q1040 330 1070 200 Q1080 80 1060 -20Z" fill="#c9b07a" stroke="#1a1a1a" stroke-width="5"/>'
         + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .6}" fill="#7ab06a" stroke="#1a1a1a" stroke-width="3"/>' for x, y, r in
                   ((180, 330, 14), (230, 360, 11), (270, 300, 12), (310, 350, 10), (150, 400, 12), (120, 300, 9), (340, 400, 9), (90, 360, 10), (210, 420, 9), (380, 330, 8)))
         + '<g font-weight="bold" fill="#f3efe6" font-size="30" stroke="#1a1a1a" stroke-width="6" paint-order="stroke">'
         '<text x="1120" y="300" font-size="30">PERU</text><text x="70" y="250" font-size="28">POLYNESIA</text><text x="560" y="120" font-size="34" fill="#9fd4ef">PACIFIC OCEAN</text></g>'
         '<circle cx="1080" cy="420" r="11" fill="#b8322a" stroke="#1a1a1a" stroke-width="3"/>'
         '<text x="1000" y="465" font-size="24" font-weight="bold" fill="#f3efe6" stroke="#1a1a1a" stroke-width="5" paint-order="stroke">CALLAO</text>')
    if route >= 1:
        end = (1080, 420) if route == 1 else (400, 380)
        o += '<path d="M1080 420 Q900 520 700 470 Q520 420 400 380" stroke="#e8c14a" stroke-width="8" fill="none" stroke-dasharray="20 12"/>'
        if route >= 2: o += '<circle cx="400" cy="380" r="13" fill="#e8c14a" stroke="#1a1a1a" stroke-width="4"/><text x="320" y="440" font-size="24" font-weight="bold" fill="#e8c14a" stroke="#1a1a1a" stroke-width="5" paint-order="stroke">RAROIA</text>'
    if dot: o += f'<g transform="translate({dot[0]},{dot[1]})"><rect x="-26" y="-14" width="52" height="16" fill="#c9a46a" stroke="#1a1a1a" stroke-width="3"/><rect x="-18" y="-50" width="30" height="36" fill="#efe4c8" stroke="#1a1a1a" stroke-width="3"/></g>'
    return o
LOG = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-260" y="-34" width="520" height="68" rx="34" fill="#d8b47a"/><ellipse cx="-226" cy="0" rx="30" ry="34" fill="#e8cf9a"/><ellipse cx="-226" cy="0" rx="13" ry="15" fill="none" stroke="#b8925a" stroke-width="4"/><path d="M-120 -30 Q-60 -20 20 -30 M60 20 Q140 28 220 18" stroke="#b8925a" stroke-width="4" fill="none"/></g>'
LOGS9 = ''.join(at(LOG, 0, -i * 30 + 120, .9 - i * .02) for i in range(9))
FLYF = ('<g stroke="#1a1a1a" stroke-width="4"><path d="M-70 0 Q-20 -24 50 -6 Q70 0 50 8 Q-20 22 -70 0Z" fill="#3a6a9a"/><path d="M-70 0 L-100 -18 L-92 0 L-100 18Z" fill="#3a6a9a"/>'
        '<path d="M-20 -8 Q10 -70 60 -60 Q30 -30 20 -8Z" fill="#9fc8e8"/><path d="M-30 8 Q0 50 40 50 Q18 26 10 8Z" fill="#9fc8e8"/><circle cx="40" cy="-4" r="6" fill="#fff"/><circle cx="42" cy="-4" r="3" fill="#1a1a1a"/></g>')
PAN = '<g stroke="#1a1a1a" stroke-width="5"><ellipse cx="0" cy="0" rx="130" ry="36" fill="#3a3a3e"/><path d="M120 -6 L280 -30" stroke-width="16"/><path d="M120 -6 L280 -30" stroke="#5a5a60" stroke-width="8"/></g>'
PARROT = ('<g stroke="#1a1a1a" stroke-width="4"><path d="M-10 120 L-6 40" stroke="#5a4030" stroke-width="8"/><path d="M-30 40 Q-50 -40 0 -70 Q40 -60 30 0 Q24 40 -30 40Z" fill="#3aa04a"/>'
          '<path d="M-24 30 L-50 140 L-10 40Z" fill="#2a7a3a"/><circle cx="8" cy="-70" r="34" fill="#4ab85a"/><path d="M34 -76 Q66 -70 50 -40 Q40 -52 30 -54Z" fill="#e8c14a"/><circle cx="16" cy="-78" r="9" fill="#fff"/><circle cx="18" cy="-78" r="4" fill="#1a1a1a"/>'
          '<path d="M-36 0 Q-6 -20 12 10" fill="none" stroke="#e8c14a" stroke-width="6"/><path d="M-60 40 L40 40" stroke="#7a5a3a" stroke-width="10"/></g>')
COCO = ''.join(f'<g transform="translate({x},{y})"><circle r="34" fill="#7a5232" stroke="#1a1a1a" stroke-width="4"/><circle cx="-8" cy="-10" r="5" fill="#3a2414"/><circle cx="8" cy="-10" r="5" fill="#3a2414"/><circle cx="0" cy="4" r="5" fill="#3a2414"/></g>'
               for x, y in ((-90, 20), (-30, 30), (30, 24), (90, 30), (-60, -30), (0, -26), (60, -30), (-30, -76), (30, -74)))
def CAN(lab="WATER", c="#5a6a72"):
    return (f'<g stroke="#1a1a1a" stroke-width="5"><rect x="-60" y="-150" width="120" height="150" rx="8" fill="{c}"/><rect x="-26" y="-172" width="30" height="24" fill="#3a3a3e"/>'
            f'<text y="-64" text-anchor="middle" font-size="24" font-weight="bold" fill="#f3efe6" stroke="none">{lab}</text></g>')
CANS = ''.join(at(CAN(), x, y, s) for x, y, s in ((-150, 0, .9), (0, 0, 1), (150, 0, .9), (-75, -150, .8), (75, -150, .8)))
PINE = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-60" y="-120" width="120" height="120" rx="6" fill="#d8d8d0"/><rect x="-60" y="-96" width="120" height="70" fill="#e8c14a"/>'
        '<ellipse cx="0" cy="-62" rx="22" ry="28" fill="#d89a2a" stroke-width="3"/><path d="M-10 -92 L0 -108 L10 -92" fill="#4a8a3a" stroke-width="3"/></g>')
PINES = ''.join(at(PINE, x, y, s) for x, y, s in ((-140, 0, .9), (0, 0, 1), (140, 0, .9), (-70, -120, .85), (70, -120, .85), (0, -240, .8)))
SNAKEF = ('<g stroke="#1a1a1a" stroke-width="4"><path d="M-220 0 Q-100 -26 120 -14 Q170 -8 190 4 Q170 18 120 16 Q-100 22 -220 0Z" fill="#5a4a8a"/><path d="M-220 0 L-260 -24 L-250 0 L-260 24Z" fill="#5a4a8a"/>'
          '<circle cx="140" cy="-2" r="16" fill="#111"/><circle cx="144" cy="-6" r="5" fill="#fff"/><path d="M170 8 L176 18 L182 8 L188 16" stroke="#fff" stroke-width="3" fill="none"/><path d="M-160 -10 L120 -8" stroke="#8a7ac0" stroke-width="4"/></g>')
FIN = '<path d="M-40 0 Q-10 -30 10 -96 Q30 -40 60 0Z" fill="#5a6a7a" stroke="#1a1a1a" stroke-width="5"/>'
def FINS(xs=(-200, 60, 260)): return ''.join(at(FIN, x, 0, 1 - abs(x) / 900) for x in xs)
HARP = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 0 L200 0" stroke="#8a6a44" stroke-width="12"/><path d="M200 -20 L270 0 L200 20 L216 0Z" fill="#c8ccd2"/><path d="M-260 0 Q-300 40 -280 90" fill="none" stroke="#e8e0c8" stroke-width="5"/></g>'
RING = '<g stroke="#1a1a1a" stroke-width="5"><circle r="70" fill="#e0662a"/><circle r="36" fill="#3a8fbf"/>' + ''.join(f'<path d="M{a} {b} L{c} {d}" stroke="#f3efe6" stroke-width="16"/>' for a, b, c, d in ((-36, 0, -70, 0), (36, 0, 70, 0), (0, -36, 0, -70), (0, 36, 0, 70))) + '<path d="M70 0 Q240 -60 420 -200" fill="none" stroke="#e8e0c8" stroke-width="6"/></g>'
BAG = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-110 -30 Q-120 -60 -80 -62 L100 -50 Q130 -40 120 -10 L110 30 Q0 46 -100 30Z" fill="#6a7a4a"/><path d="M-60 -56 L-70 34" stroke="#4a5a32" stroke-width="5"/></g>'
CRANK = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-110" y="-90" width="220" height="140" rx="10" fill="#5a6a5a"/><circle cx="-40" cy="-20" r="34" fill="#3a3a3e"/><circle cx="50" cy="-30" r="14" fill="#e8c14a"/><circle cx="50" cy="10" r="14" fill="#c8382a"/>'
         '<path d="M110 -20 L170 -20 L170 40" stroke-width="10" fill="none"/><rect x="156" y="34" width="28" height="44" rx="10" fill="#b8322a"/></g>')
def CANOE(n=3):
    o = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-220 -10 L200 -10 Q240 -10 250 -40 L232 20 Q0 30 -210 20 Q-240 0 -220 -10Z" fill="#8a5a34"/><path d="M-120 -10 L-120 -70 L140 -70 L140 -10" fill="none" stroke-width="7"/><path d="M-160 -70 L180 -70" stroke-width="5"/><ellipse cx="10" cy="-76" rx="170" ry="10" fill="#a87a4a"/></g>'
    for i in range(n):
        px = -130 + i * 110
        o += f'<g transform="translate({px},-20)"><path d="M-22 0 Q-20 -54 0 -56 Q20 -54 22 0Z" fill="{["#e8dcc0", "#c8382a", "#e8c14a"][i % 3]}" stroke="#1a1a1a" stroke-width="3"/><circle cy="-74" r="20" fill="#a86a3a" stroke="#1a1a1a" stroke-width="3"/><path d="M-18 -80 Q0 -100 18 -80" stroke="#1f1a14" stroke-width="8" fill="none"/><path d="M14 -30 L60 40" stroke="#6a4a2a" stroke-width="7"/></g>'
    return o
HOKU = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 0 L220 0 Q260 -4 270 -30 L250 20 L-240 20Z" fill="#6a3a2a"/><path d="M-250 50 L230 50 Q270 46 280 20 L260 70 L-230 70Z" fill="#6a3a2a"/>'
        '<path d="M-200 -2 L-200 52 M0 -2 L0 52 M180 -2 L180 52" stroke-width="7"/><path d="M-100 0 Q-180 -200 -60 -330 Q-80 -180 20 -10Z" fill="#c8382a"/><path d="M100 0 Q40 -180 150 -300 Q130 -160 210 -10Z" fill="#c8382a"/></g>')
def DNA(w=520):
    import math
    o = ''
    for i in range(0, 21):
        x = -w / 2 + i * w / 20; a = math.sin(i * .62) * 80; b = -a
        o += f'<path d="M{x} {a} L{x} {b}" stroke="#9fd4ef" stroke-width="6"/>'
    o += '<path d="' + 'M' + ' L'.join(f'{-w/2 + i*w/40:.0f} {math.sin(i*.31)*80:.0f}' for i in range(41)) + '" stroke="#e8c14a" stroke-width="12" fill="none"/>'
    o += '<path d="' + 'M' + ' L'.join(f'{-w/2 + i*w/40:.0f} {-math.sin(i*.31)*80:.0f}' for i in range(41)) + '" stroke="#f3efe6" stroke-width="12" fill="none"/>'
    return o
BOOK = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-120" y="-160" width="240" height="320" fill="#2f5d8c"/><rect x="-100" y="-140" width="200" height="280" fill="none" stroke="#e8c14a" stroke-width="4"/>'
        '<text y="-60" text-anchor="middle" font-size="40" font-weight="bold" fill="#e8c14a" stroke="none">KON-TIKI</text><text y="0" text-anchor="middle" font-size="20" font-weight="bold" fill="#f3efe6" stroke="none">THOR HEYERDAHL</text></g>')
FACE = ('<g stroke="#b8322a" stroke-width="8" fill="none" stroke-linecap="round">' + ''.join(
        f'<path d="M{__import__("math").cos(3.14159 * (1.1 + i * .08)) * 62:.1f} {__import__("math").sin(3.14159 * (1.1 + i * .08)) * 62:.1f} L{__import__("math").cos(3.14159 * (1.1 + i * .08)) * 92:.1f} {__import__("math").sin(3.14159 * (1.1 + i * .08)) * 92:.1f}"/>' for i in range(11))
        + '<circle r="56"/><path d="M-28 -12 Q-18 -22 -8 -12 M8 -12 Q18 -22 28 -12"/><circle cx="-18" cy="-6" r="5" fill="#b8322a"/><circle cx="18" cy="-6" r="5" fill="#b8322a"/><path d="M0 -4 L-6 16 L6 16"/><path d="M-20 28 Q0 38 20 28"/>'
        '<path d="M-46 30 Q-40 86 0 100 Q40 86 46 30"/><path d="M-22 48 L-18 84 M0 50 L0 94 M22 48 L18 84"/></g>')
SAILF = '<path d="M-200 -170 L200 -170 Q220 0 200 170 L-200 170 Q-180 0 -200 -170Z" fill="#efe4c8" stroke="#1a1a1a" stroke-width="6"/>' + at(FACE, 0, -10, 1.3)
GUITAR = '<g stroke="#1a1a1a" stroke-width="5"><path d="M0 -200 L0 -40" stroke="#5a3a22" stroke-width="18"/><ellipse cx="0" cy="20" rx="70" ry="80" fill="#c88a4a"/><ellipse cx="0" cy="-50" rx="52" ry="56" fill="#c88a4a"/><circle cx="0" cy="0" r="20" fill="#3a2414"/></g>'
BOOKS = ''.join(f'<rect x="{-150 + i * 30}" y="{-100 - (i * 37) % 30}" width="28" height="{100 + (i * 37) % 30}" fill="{["#8a2a22", "#2f5d8c", "#4a7a3a", "#c89a4a", "#5a4a8a"][i % 5]}" stroke="#1a1a1a" stroke-width="4"/>' for i in range(10))
SQUID = '<g stroke="#1a1a1a" stroke-width="4"><path d="M-30 -80 Q0 -130 30 -80 L24 10 L-24 10Z" fill="#e8b8a8"/><circle cx="-10" cy="-20" r="6" fill="#1a1a1a"/><circle cx="10" cy="-20" r="6" fill="#1a1a1a"/>' + ''.join(f'<path d="M{x} 10 Q{x + 8} 50 {x - 6} 80" stroke="#e8b8a8" stroke-width="8" fill="none"/>' for x in (-20, -8, 4, 16)) + '</g>'
REEFW = ('<path d="M-20 520 Q160 470 320 510 Q480 450 640 500 Q800 450 960 505 Q1120 460 1300 510 L1300 560 L-20 560Z" fill="#f3fbff" stroke="#1a1a1a" stroke-width="4"/>'
         + ''.join(f'<path d="M{x} 560 l20 -30 l24 12 l18 -26 l30 44Z" fill="#6a6660" stroke="#1a1a1a" stroke-width="4"/>' for x in range(-20, 1300, 120)))
ISLET = ('<path d="M-20 600 Q300 560 640 575 Q980 590 1300 565 L1300 740 L-20 740Z" fill="#e8dcb0" stroke="#1a1a1a" stroke-width="5"/>')
TAG = lambda a, b=None: [a, b]
ATOLL = '<g stroke="#1a1a1a" stroke-width="4"><path d="M-160 0 Q0 -22 160 0Z" fill="#e8dcb0"/>' + ''.join(f'<path d="M{x} -6 Q{x + 6} -50 {x + 2} -80" stroke="#7a5a3a" stroke-width="6" fill="none"/><path d="M{x + 2} -80 q-26 4 -34 22 M{x + 2} -80 q26 4 34 22 M{x + 2} -80 q-10 -16 -30 -14 M{x + 2} -80 q10 -16 30 -14" stroke="#3a7a3a" stroke-width="7" fill="none"/>' for x in (-60, 10, 70)) + '</g>'

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ================= INTRO =================
ch("", "Intro")
sc("A hundred and one days from now, this raft will smash into a coral reef, more than four thousand miles from where it started.",
   SEA([RAFT(640, 600, 1)], time="dusk", storm=1, badge=TAG("APRIL 28, 1947", "CALLAO, PERU"), focus=560))
sc("It's made of nine balsa logs, tied together with rope. No nails. No engine. No way to turn back.",
   PLAIN([R(LOGS9, 640, 380, 1), T("NO NAILS", fs=60, y=620, at="@nails", c="#e8c14a")], "#2a3a4a", focus=640))
sc("Six men are on board, and a parrot. Experts gave the raft two weeks before it fell apart, or sank.",
   PLAIN([I("count", to=2, post=" WEEKS", at=.3, dur=1, fs=110, y=320), T("THE EXPERTS' GUESS", fs=50, y=450, c="#e8c14a", at="@experts")], "#2a2a30", focus=640))
sc("Remember one thing. A bearded red face, painted on the sail. It'll still be there at the end.",
   PLAIN([R(SAILF, 640, 360, 1.15)], "#3a5a7a", focus=640))
sc("Imagine you're a seventh pair of hands on this raft. You'll face their choices. And by the end, you'll know whether you would have survived.",
   DECK([YOU(640, 650, 1.15, face="happy")], focus=640))

# ================= 1946 THE ARGUMENT =================
ch("1946  ·  THE ARGUMENT", "1946: The argument")
sc("New York, 1946. A young Norwegian named Thor Heyerdahl has a theory nobody likes.",
   V("office", [THOR(640, 650, 1.15, face="calm")], time="day", badge=TAG("1946", "NEW YORK"), focus=640))
sc("He thinks some of the first people of Polynesia drifted there on rafts, from Peru.",
   PLAIN([R(MAP(route=2), 0, 0, 1)], "#2f5a7a", focus=640))
sc("Most scientists say that's impossible. A raft could never survive the open Pacific.",
   V("desk", [PROF(640, 650, 1.15, face="stern", pose="point")], time="day", bubble={"text": "IMPOSSIBLE!", "x": 640, "y": 190}, focus=640))
sc("One of them, Herbert Spinden, says it out loud. Sure, see how far you get yourself, sailing from Peru on a balsa raft!",
   V("desk", [PROF(500, 650, 1.1, face="stern"), THOR(820, 650, 1.1, face="worry")], time="day", bubble={"text": "TRY IT YOURSELF!", "x": 500, "y": 190}, focus=660))
sc("So Heyerdahl decides to do exactly that. There's just one problem. He can barely swim.",
   V("office", [THOR(640, 650, 1.15, face="worry")], time="day", bubble={"text": "GLUB...", "x": 640, "y": 200, "at": "@swim"}, focus=640))
sc("He needs a crew. First comes Herman Watzinger, an engineer he met in New York. He'll measure the weather and the waves.",
   V("office", [THOR(470, 650, 1.05, face="happy"), HERMAN(800, 650, 1.05, face="happy")], time="day", focus=640))
sc("Erik Hesselberg, a childhood friend, an artist, and the only trained sailor. He'll navigate.",
   PLAIN([ERIK(640, 660, 1.2, face="happy"), T("NAVIGATOR", fs=54, y=150, at=.6, c="#e8c14a")], "#3a4a5a", focus=640))
sc("Two radio men, Knut Haugland and Torstein Raaby. Both were secret radio operators in the war, behind enemy lines.",
   PLAIN([KNUT(450, 660, 1.1, face="calm"), TORST(830, 660, 1.1, face="calm"), I("radioset", x=640, y=600, s=.55)], "#2a3a2a", focus=640))
sc("And Bengt Danielsson, a Swede with a red beard. He's the only one who speaks Spanish. He'll be the cook.",
   PLAIN([BENGT(640, 660, 1.2, face="happy"), T("THE COOK", fs=54, y=150, at=.6, c="#e8c14a")], "#4a3a32", focus=640))
sc("Your first choice. Six friends want to cross an ocean on a raft, to win an argument. Do you go with them?",
   DECK([YOU(640, 650, 1.15, face="worry")], bubble={"text": "GO?", "x": 520, "y": 160}, bubble2={"text": "STAY HOME?", "x": 780, "y": 290, "at": "@with", "tail": "right"}, focus=640))

# ================= 1947 THE RAFT =================
ch("1947  ·  NINE LOGS", "1947: Nine logs")
sc("Early 1947. The jungle of Ecuador. The crew cuts down balsa trees, the lightest wood there is.",
   V("tropic", [R(LOG, 640, 610, .9), HERMAN(380, 650, 1, face="calm", pose="point"), THOR(900, 650, 1, face="happy")], time="day", badge=TAG("EARLY 1947", "ECUADOR"), focus=640))
sc("They float the logs down a river to the coast. Then everything goes to Callao, the naval harbor of Lima, in Peru.",
   V("river", [R(LOG, 520, 560, .6), R(LOG, 820, 600, .6)], time="day", focus=640))
sc("Nine logs, the longest about forty-five feet. They're lashed side by side with hemp rope. There isn't a single nail, wire, or piece of metal.",
   PLAIN([R(LOGS9, 640, 360, 1), T("9 LOGS", fs=70, y=600, at=.4, c="#e8c14a")], "#2a3a4a", badge=TAG("1947", "CALLAO, PERU"), focus=640))
sc("On top, a little cabin of woven bamboo, with a roof of banana leaves. Six men will sleep in it, side by side.",
   SEA([RAFT(640, 600, 1.1, sail=False)], time="day", horizon=440, focus=640))
sc("A mast of hard mangrove wood, a big square sail, and at the back, a giant oar to steer with.",
   SEA([RAFT(640, 600, 1)], time="day", focus=560))
sc("Erik paints the face of Kon-Tiki on the sail. A sun god from Peruvian legend, said to have sailed away to the west. The raft is named after him.",
   PLAIN([R(SAILF, 640, 360, 1), ERIK(980, 670, 1, face="happy", pose="point")], "#3a5a7a", focus=700))
sc("Experts shake their heads. Balsa soaks up water, they say. The logs will sink, long before Polynesia.",
   V("harbor", [P("officer", 460, 650, 1.05, face="stern", look={"hat": "peak", "wig": None, "hair": "#3a3a3a", "coat": "#22385c"}), THOR(820, 650, 1.05, face="worry")], time="day", castle=False, bubble={"text": "IT'LL SINK!", "x": 460, "y": 190}, focus=640))
sc("On board: about two hundred coconuts, sweet potatoes, gourds, and fifty-six cans of drinking water.",
   PLAIN([R(COCO, 420, 420, 1.3), R(CANS, 880, 520, .9)], "#3a4a3a", focus=640))
sc("The U.S. Army donates field rations, in exchange for a report on how they hold up. There are six hundred and fifty-seven cans of pineapple.",
   PLAIN([R(PINES, 640, 560, 1.1), I("count", to=657, post=" CANS", at=.6, dur=1.6, fs=80, y=150)], "#2a3a4a", focus=640))
sc("And a radio, with a hand-cranked generator. Plus one more crew member: a green parrot named Lorita.",
   PLAIN([I("radioset", x=430, y=470, s=1), R(PARROT, 880, 420, 1.3)], "#2a3a3a", focus=660))

# ================= APRIL 28 · CAST OFF =================
ch("APRIL 28  ·  CAST OFF", "April 28: Cast off")
sc("April twenty-eighth, 1947. A Peruvian navy tug tows the raft fifty miles out to sea, past the shipping lanes.",
   SEA([I("ship", x=340, y=470, s=.4, steamer=True, smoke=True), RAFT(860, 600, .7)], time="day", badge=TAG("APRIL 28, 1947", "OFF CALLAO"), focus=640))
sc("Then the towrope drops. The tug turns for home. And the six of them are alone.",
   SEA([RAFT(640, 600, .9)], time="dusk", storm=1, focus=600))
sc("The plan is simple. Let the trade winds and the Humboldt Current push them west. There's no going back against them.",
   PLAIN([R(MAP(route=1, dot=(1010, 440)), 0, 0, 1)], "#2f5a7a", focus=640))
sc("The first nights are brutal. The sea is rough, and the giant steering oar fights like a living thing.",
   SEA([RAFT(640, 600, 1, roll=5)], time="night", storm=2, focus=640))
sc("Two men at a time wrestle the oar, in the dark, soaked to the skin. One hour on, then you're too tired to stand.",
   DECK([YOU(520, 650, 1.1, face="worry", pose="cling"), HERMAN(780, 650, 1.1, face="worry", pose="cling")], time="night", storm=2, fx=["rain"], focus=640))
sc("Your choice. On a raft that can't turn around, do you trust the logs, or count the days until they sink?",
   DECK([YOU(640, 650, 1.15, face="worry")], time="night", storm=1, bubble={"text": "TRUST IT?", "x": 520, "y": 160}, bubble2={"text": "COUNT DAYS?", "x": 780, "y": 290, "at": "@count", "tail": "right"}, focus=640))
sc("After fourteen days, Heyerdahl writes in his log, in English: a fantastic seagoing craft.",
   DECK([THOR(640, 650, 1.15, face="happy", pose="write")], cab=True, bubble={"text": "FANTASTIC!", "x": 640, "y": 190, "at": "@fantastic"}, badge=TAG("MAY 1947", "DAY 14"), focus=640))
sc("They cut into a log to check. The wood is wet near the outside, but dry deeper in. The raft is floating just fine.",
   PLAIN([R(LOG, 640, 400, 1.3), T("STILL DRY", fs=60, y=600, at="@dry", c="#7ad08a")], "#2a3a4a", focus=640))

# ================= MAY · LIFE ON NINE LOGS =================
ch("MAY  ·  LIFE ON NINE LOGS", "May: Life on nine logs")
sc("At night, they hang a lamp. And in the morning, there's breakfast on the deck: flying fish, that jumped aboard in the dark.",
   DECK([R(FLYF, 420, 560, 1.1), R(FLYF, 650, 575, .95), R(FLYF, 870, 555, 1)], time="dawn", bubble={"text": "BREAKFAST!", "x": 640, "y": 200, "at": "@breakfast"}, focus=640))
sc("Bengt fries them on a little Primus stove. Some mornings there's a squid on the deck too.",
   DECK([BENGT(470, 650, 1.1, face="happy"), R(PAN, 760, 560, .8), R(SQUID, 980, 560, .55)], cab=True, focus=620))
sc("One night, a strange fish lands right next to Torstein's sleeping bag. Long, dark, with huge eyes and a mouth full of fangs.",
   DECK([R(SNAKEF, 780, 430, 1.0), TORST(330, 655, 1, face="shock")], time="night", bubble={"text": "WHAT IS IT?!", "x": 380, "y": 200, "at": .8}, focus=600))
sc("It's a snake mackerel. Scientists had only ever seen its skeleton. Nobody had seen one alive.",
   PLAIN([R(SNAKEF, 640, 380, 1.5), T("SNAKE MACKEREL", fs=50, y=560, at=.4, c="#e8c14a")], "#1b3352", focus=640))
sc("Sharks follow the raft for days, waiting for scraps.",
   SEA([RAFT(640, 590, .8), R(FINS((-420, 360, 520)), 640, 620, .9)], time="day", focus=640))
sc("At night the sea glows. Plankton lights up around the raft, and sometimes huge shapes glide underneath, with eyes that shine.",
   SEA([RAFT(640, 600, .9, lamp=True)] + [R(f'<circle r="{6 + (i % 3) * 3}" fill="#7af0d0" opacity=".7"/>', 100 + i * 61 % 1100, 610 + (i * 37) % 90) for i in range(26)], time="night", focus=640))
sc("Bengt brought seventy-three books. Torstein brought a guitar. On calm evenings, the raft sounds like a living room.",
   DECK([R(BOOKS, 420, 600, 1.1), R(GUITAR, 820, 560, .9), TORST(640, 650, 1, face="happy")], time="dusk", cab=True, focus=640))
sc("The radio is a fight of its own. For the first three weeks, the only station that hears them is the naval school in Peru.",
   DECK([KNUT(500, 650, 1.1, face="worry"), I("radioset", x=800, y=520, s=.9)], cab=True, time="night", focus=640))
sc("Then, on May twentieth, a ham radio fan in California picks up their call sign. L, I, two, B.",
   V("room", [P("gent", 640, 650, 1.1, face="shock"), I("radioset", x=920, y=500, s=.8)], wall="#5a6a7a", time="night", bubble={"text": "LI2B?!", "x": 640, "y": 190, "at": 2}, badge=TAG("MAY 20, 1947", "CALIFORNIA"), focus=700))
# ================= THE WHALE SHARK =================
ch("THE WHALE SHARK", "The whale shark")
sc("Then one day, Knut is washing out a pot at the edge of the raft. He looks up, and he shouts.",
   DECK([KNUT(640, 650, 1.15, face="shock", pose="point")], bubble={"text": "SHARK!", "x": 640, "y": 190, "at": "@shouts"}, badge=TAG("1947", "MID-PACIFIC"), focus=640))
sc("Something enormous is rising from behind the raft. A head as wide as a doorway, with a mouth like a cave.",
   SEA([I("wshark", x=1080, y=610, s=.9, dx=-200, dxDur=6, under=True), RAFT(560, 600, .8)], time="day", focus=760))
sc("It's a whale shark, the biggest fish in the sea. This one looks longer than the raft itself.",
   PLAIN([I("wshark", x=640, y=400, s=1.5), T("WHALE SHARK", fs=56, y=150, at=.4, c="#e8c14a")], "#2a6a8f", focus=640))
sc("It eats plankton, not people. But it weighs many tons, and nobody knows what it'll do.",
   SEA([I("wshark", x=640, y=650, s=.9, under=True), RAFT(640, 590, .8)], time="day", focus=640))
sc("It swims slowly under the raft, around and around, with little pilot fish in front of its nose.",
   V("underwater", [I("wshark", x=560, y=360, s=.9, dx=300, dxDur=9, pilot=True)] + [R(f'<g transform="translate({60 + i * 26},{-10 + (i % 2) * 20})"><path d="M-14 0 Q0 -10 14 0 Q0 10 -14 0Z" fill="#e8c14a" stroke="#1a1a1a" stroke-width="2"/></g>', -80, 360) for i in range(3)] + [R('<rect x="-20" y="0" width="1320" height="60" fill="#c9a46a" stroke="#1a1a1a" stroke-width="5"/>', 0, 30)], focus=640))
sc("It even rubs against the steering oar, and lifts it out of the water. The men hold their breath.",
   SEA([I("wshark", x=760, y=650, s=.7, under=True), RAFT(640, 600, 1, roll=4)], time="day", shakeAt=1.6, focus=700))
sc("Your choice. Do you leave the giant alone and hope it gets bored, or do you strike first?",
   DECK([YOU(640, 650, 1.15, face="worry")], bubble={"text": "LEAVE IT?", "x": 520, "y": 160}, bubble2={"text": "STRIKE?", "x": 780, "y": 290, "at": "@strike", "tail": "right"}, focus=640))
sc("Erik grabs a hand harpoon. As the shark passes under the corner of the raft, he drives it into its head.",
   DECK([ERIK(560, 650, 1.15, face="stern", pose="armsup"), R(HARP, 860, 560, .7)], focus=660))
sc("The giant explodes into motion. The line whips across the raft, and snaps. Then the sea goes calm.",
   SEA([RAFT(640, 600, 1, roll=6), I("wave", x=760, y=560, s=.6)], time="day", storm=1, shakeAt=.3, focus=640))
sc("A little later, a broken piece of the harpoon shaft floats up, far away. They never see the whale shark again.",
   SEA([R(HARP, 640, 560, .5)], time="dusk", focus=640))

# ================= JULY · STORMS =================
ch("JULY  ·  STORMS", "July: Storms")
sc("Two months out, the drinking water runs low. So they catch rain.",
   SEA([RAFT(640, 600, 1)], time="grey", fx=["rain"], badge=TAG("JULY 1947", "THE OPEN PACIFIC"), focus=600))
sc("On July second, after a calm night, three huge waves rise out of nowhere, one after another.",
   SEA([RAFT(560, 600, .8), I("wave", x=1000, y=520, s=1.1)], time="grey", storm=2, focus=700))
sc("The raft is lifted up, buried under water, and lifted up again. Then it shakes itself off, like a dog.",
   SEA([RAFT(640, 600, 1, roll=8)], time="grey", storm=3, shakeAt=.4, focus=640))
sc("Another storm lasts five days. Waves as high as the mast. The ropes groan, and some lashings work loose.",
   SEA([RAFT(640, 600, 1, roll=7)], time="night", storm=3, fx=["rain", "lightning"], focus=640))
sc("In one of these storms, a wave sweeps across the deck, and the parrot is gone.",
   SEA([R(PARROT, 640, 420, .9, until=2.4), RAFT(640, 600, 1, roll=6, sail=False)], time="grey", storm=3, focus=640))
# ================= JULY 21 · MAN OVERBOARD =================
ch("JULY 21  ·  MAN OVERBOARD", "July 21: Man overboard")
sc("July twenty-first. Strong wind, high seas. Thor and Herman are filling the oil lamps on the front deck.",
   DECK([THORB(480, 650, 1.05, face="calm"), HERMAN(780, 650, 1.05, face="calm")], time="day", storm=1, badge=TAG("JULY 21, 1947", "10:15 AM"), focus=640))
sc("A gust snatches a sleeping bag and blows it into the sea. Herman lunges for it.",
   DECK([HERMAN(640, 650, 1.1, face="shock", pose="armsup")], storm=2, fx=["wind"], focus=640))
sc("A wave knocks him off his feet. And he's over the side.",
   SEA([RAFT(560, 600, .8, roll=5), P("modern", 1010, 640, .5, face="shock", pose="armsup", look={"coat": "#6a8aa0", "hair": "#5a4030", "beard": 1})], time="day", storm=2, focus=720))
sc("He swims as hard as he can. But the wind keeps pushing the raft away, faster than a man can swim.",
   SEA([RAFT(480, 600, .7, roll=4, dx=-80, dxDur=8), P("modern", 1030, 640, .45, face="worry", pose="row", look={"coat": "#6a8aa0", "hair": "#5a4030", "beard": 1})], time="day", storm=2, focus=760))
sc("And a raft can't turn around. It only goes where the wind sends it.",
   PLAIN([T("NO TURNING", fs=80, y=320, at=.2), T("BACK", fs=80, y=430, at=.6, c="#e8c14a")], "#22303a", focus=640))
sc("They throw a line. It tangles around the blade of the steering oar.",
   DECK([THORB(640, 650, 1.15, face="shock", pose="point")], storm=2, bubble={"text": "THE LINE!", "x": 640, "y": 190, "at": 1}, focus=640))
sc("Your choice. Jump in after him, knowing the raft won't wait for you either? Or stay on board, and pull?",
   DECK([YOUB(640, 650, 1.15, face="worry")], storm=1, bubble={"text": "JUMP?", "x": 520, "y": 160}, bubble2={"text": "STAY?", "x": 780, "y": 290, "at": "@stay", "tail": "right"}, focus=640))
sc("Knut doesn't think twice. He grabs a lifebelt tied to a long line, and dives in.",
   SEA([RAFT(480, 600, .7, roll=4), R(RING, 860, 620, .6)], time="day", storm=2, focus=700))
sc("He swims to Herman, who's tiring fast. He gets the belt around him. And the four men left on the raft haul them both back.",
   DECK([ERIK(380, 650, 1.05, face="stern", pose="cling"), BENGT(620, 650, 1.05, face="worry", pose="cling"), TORST(860, 650, 1.05, face="stern", pose="cling")], storm=1, bubble={"text": "PULL!", "x": 620, "y": 190}, focus=620))
sc("Knut was not just any swimmer. In 1943, during the war, he was the radio operator for the commandos who sabotaged a Nazi heavy water plant in Norway.",
   V("maine", [KNUTW(560, 650, 1.1, face="stern"), I("radioset", x=860, y=560, s=.7)], road=True, time="night", fx=["snow"], badge=TAG("1943", "NORWAY"), focus=660))
sc("He'd hidden in the snow for months, sending messages to London. Four years later, he jumped into the Pacific for a friend.",
   SEA([R(RING, 640, 520, .9)], time="dusk", badge=TAG("1947", "MID-PACIFIC"), focus=640))

# ================= AUGUST 7 · THE REEF =================
ch("AUGUST 7  ·  THE REEF", "August 7: The reef")
sc("Late July. Seabirds circle the mast. Land is close.",
   SEA([RAFT(640, 600, .9), I("pigeon", x=300, y=200, fly=True, dx=600, dur=6, c="#f3efe6", hc="#f3efe6", wc="#e8e4da", s=.7)], time="day", badge=TAG("JULY 30, 1947", "DAY 93"), focus=640))
sc("On July thirtieth, they see a tiny island, Puka-Puka. But they can't steer the raft toward it. It drifts right past.",
   V("strait", [R(ATOLL, 960, 470, 1.2), RAFT(380, 610, .55)], time="day", coast=False, focus=520))
sc("August fourth, day ninety-seven. Another atoll, Angatau. Islanders paddle out in canoes, smiling and waving.",
   SEA([RAFT(420, 600, .7), R(CANOE(3), 960, 610, .8)], time="day", badge=TAG("AUG 4, 1947", "DAY 97"), focus=680))
sc("One of them shouts the only English he knows. Good night! But the current is too strong. They can't land.",
   SEA([R(CANOE(2), 640, 600, 1.1)], time="day", bubble={"text": "GOOD NIGHT!", "x": 600, "y": 200, "at": 1}, focus=640))
sc("Three days later, at dawn, ahead of them, a line of white water. Waves breaking on a coral reef, the Raroia reef.",
   SEA([R(REEFW, 0, -90, 1), RAFT(640, 620, .7)], time="dawn", badge=TAG("AUG 7, 1947", "RAROIA REEF"), focus=640))
sc("The wind is pushing them straight at it. There's no way around.",
   PLAIN([R(MAP(route=2, dot=(430, 390)), 0, 0, 1)], "#2f5a7a", focus=520))
sc("They get ready. Everything tied down. Papers and film sealed in waterproof bags. The centreboards pulled up.",
   DECK([R(BAG, 640, 600, 1.1), ERIK(380, 650, 1, face="stern"), TORST(900, 650, 1, face="stern")], time="dawn", cab=True, focus=640))
sc("Heyerdahl gives one order. Whatever happens, hold on. Don't let go of the raft, not for anything.",
   DECK([THORB(640, 650, 1.15, face="stern", pose="point")], time="dawn", bubble={"text": "HOLD ON!", "x": 640, "y": 190, "at": "@hold"}, focus=640))
sc("Your last choice. Jump and swim for it before you hit? Or hold on to the raft, and let the reef come to you?",
   DECK([YOUB(640, 650, 1.15, face="worry")], time="dawn", storm=1, bubble={"text": "JUMP?", "x": 520, "y": 160}, bubble2={"text": "HOLD ON?", "x": 780, "y": 290, "at": "@hold", "tail": "right"}, focus=640))
sc("You hold on. The first wave lifts the raft high, and throws it onto the coral.",
   SEA([RAFT(640, 590, 1, roll=8, tilt=-6), R(REEFW, 0, 40, 1)], time="dawn", storm=3, shakeAt=1.4, focus=640))
sc("Wave after wave crashes over the deck. The mast snaps. The cabin is crushed flat.",
   SEA([RAFT(640, 600, 1, wreck=True, roll=6), I("wave", x=780, y=540, s=.9)], time="dawn", storm=3, shakeAt=.6, focus=640))
sc("The men cling to the ropes, under tons of water, again and again.",
   DECK([YOUB(420, 650, 1.05, face="worry", pose="cling"), BENGT(640, 650, 1.05, face="worry", pose="cling"), KNUT(860, 650, 1.05, face="worry", pose="cling")], time="dawn", storm=3, fx=["spray"], focus=640))
sc("Then the waves push the wreck over the reef, into the shallow, calm water of the lagoon.",
   SEA([RAFT(640, 600, .9, wreck=True, roll=1)], time="day", storm=0, focus=640))
sc("They count heads. Six men. Scratched, bruised, but nobody seriously hurt.",
   PLAIN([I("count", to=6, post=" OF 6", at=.3, dur=1.2, fs=110, y=320), T("ALIVE", fs=70, y=450, at="@nobody", c="#7ad08a")], "#22303a", focus=640))
sc("They wade across to a small island with palm trees, white sand, and nobody else on it.",
   V("strait", [THORB(560, 660, 1, face="happy", pose="walk"), HERMAN(800, 660, 1, face="happy", pose="walk")], coast=True, coastY=600, palms=[90, 1180], time="day", focus=640))
sc("Heyerdahl later wrote that he was completely overwhelmed. They had crossed the Pacific on nine logs.",
   V("strait", [THORB(640, 660, 1.2, face="happy", pose="cheer")], coast=True, coastY=600, palms=[90, 1180], time="dusk", focus=640))
sc("One more problem. If they stay silent too long, a rescue mission will start.",
   PLAIN([T("SILENCE", fs=90, y=320, at=.3), T("= RESCUE MISSION", fs=50, y=430, at="@rescue", c="#e8c14a")], "#2a2a30", focus=640))
sc("The radio is soaked. Knut and Torstein dry it out and crank the generator by hand. Finally, they reach a station on Rarotonga.",
   V("strait", [KNUT(460, 660, 1, face="worry"), R(CRANK, 720, 560, .85), TORST(1040, 660, 1, face="calm")], coast=True, coastY=600, palms=[90], time="day", focus=700))
sc("And soon after, they get the message out. All six are well. No rescue needed.",
   PLAIN([T("ALL WELL", fs=96, y=330, at=.3, c="#7ad08a"), T("LI2B", fs=50, y=450, at=1.4, c="#f3efe6")], "#22303a", focus=640))

# ================= AFTERMATH =================
ch("AFTER  ·  HOW WE KNOW", "After: How we know")
sc("A few days later, men from the village on the far side of the atoll find wreckage washed up, and paddle over to look.",
   V("strait", [R(CANOE(3), 640, 520, .7)], coast=True, coastY=600, palms=[90, 1180], time="day", badge=TAG("AUGUST 1947", "RAROIA"), focus=640))
sc("The six men are taken to the village and welcomed with feasts and dancing. Then a French schooner carries them to Tahiti, towing the raft.",
   SEA([I("ship", x=640, y=470, s=.5, masts=2, sails="set"), RAFT(1000, 600, .35, wreck=True)], time="day", focus=700))
sc("Heyerdahl's book is translated into more than seventy languages.",
   PLAIN([R(BOOK, 640, 420, 1), T("70+ LANGUAGES", fs=54, y=110, at=.8, c="#e8c14a")], "#3a2a32", focus=640))
sc("The film they shot on board wins the Academy Award for best documentary, in 1951.",
   PLAIN([T("ACADEMY AWARD", fs=74, y=320, at=.3, c="#e8c14a"), T("1951", fs=60, y=430, at=1)], "#22303a", focus=640))
sc("But was his theory right? Here, most historians agree: no. The ancestors of the Polynesians came from the west, from Asia, island by island.",
   PLAIN([R(MAP(), 0, 0, 1), T("FROM THE WEST", fs=48, y=560, at=1.2, c="#e8c14a")], "#2f5a7a", badge=TAG("THE THEORY"), focus=520))
sc("They were brilliant sailors who could sail against the wind. In 1976, a Hawaiian voyaging canoe, the Hokule'a, proved it, all the way to Tahiti.",
   SEA([R(HOKU, 640, 560, 1)], time="day", badge=TAG("1976", "HAWAII TO TAHITI"), focus=640))
sc("And in 2020, a DNA study found something surprising. Polynesians and South Americans did meet, around the year twelve hundred.",
   PLAIN([R(DNA(), 640, 330, 1), T("AROUND 1200 AD", fs=54, y=560, at=1, c="#e8c14a")], "#1e2a3a", badge=TAG("2020", "DNA STUDY"), focus=640))
sc("Most likely, it was Polynesians who reached South America, and not the other way around. Heyerdahl proved a raft could make the trip, not that anyone did.",
   PLAIN([R(MAP(route=2), 0, 0, 1)], "#2f5a7a", focus=640))
sc("Today, the raft stands in the Kon-Tiki Museum in Oslo. The same nine logs. The ones that were supposed to sink in two weeks.",
   V("museum", [RAFT(640, 560, .9, roll=0, sail=False), MODERN(1060, 660, .9, face="look")], time="day", badge=TAG("TODAY", "OSLO, NORWAY"), focus=640))
sc("And the bearded red face is still on the sail.",
   PLAIN([R(SAILF, 640, 360, 1.15)], "#3a5a7a", focus=640))

# ================= WOULD YOU HAVE SURVIVED =================
ch("WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? On the Kon-Tiki, everyone did. Six men out, six men home, after a hundred and one days.",
   PLAIN([I("count", to=101, post=" DAYS", at=.3, dur=1.6, fs=110, y=320), T("6 OUT, 6 HOME", fs=60, y=450, at="@six", c="#7ad08a")], "#22303a", badge=TAG("1947", "101 DAYS"), focus=640))
sc("What saved them wasn't luck alone. It was a crew that trusted the logs, a friend who jumped in without thinking, and one simple order on the reef: hold on.",
   DECK([KNUT(420, 650, 1, face="happy"), THORB(640, 650, 1, face="happy"), HERMAN(860, 650, 1, face="happy")], time="dusk", cab=False, focus=640))
sc("Would you have gone with them, or stayed home and called it impossible? Tell me in the comments. And subscribe, for a new true story every day.",
   DECK([YOUB(640, 650, 1.2, face="look")], time="dusk", bubble={"text": "GO?", "x": 520, "y": 150}, bubble2={"text": "STAY HOME?", "x": 780, "y": 280, "at": 2.4, "tail": "right"}, badge=TAG("1947", "YOUR CHOICE"), focus=640))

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
TAGS = "\n\n#History #KonTiki #Shorts"

shorts = [
 # 0 cut: POV choice (the reef)
 {"label": "HOLD ON", "footer": FS, "rate": "+6%", "title": "Your Raft Is About to Hit a Coral Reef. Jump, or Hold On? #Shorts",
  "description": "August 7, 1947: after 101 days crossing the Pacific on nine balsa logs, the Kon-Tiki raft is blown straight onto the Raroia reef. Do you jump, or hold on? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("or hold on?", v=SEA([R(REEFW, 0, -70, 1), RAFT(620, 625, .55, roll=6), SO("REEF AHEAD", y=170, fs=46)], time="dawn", storm=2, focus=640)),
             B("1947. You've crossed the Pacific on a raft made of nine logs. Now the wind is pushing you onto a coral reef.", "Three days later, at dawn"),
             B("The captain gives one order. Whatever happens, hold on.", "Heyerdahl gives one order"),
             B("The first wave throws the raft onto the coral. The mast snaps. The cabin is crushed flat.", "Wave after wave crashes"),
             B("Then the waves carry the wreck over the reef, into a calm lagoon. All six men are alive.", v=PLAIN([T("6 OF 6", fs=54, y=300, at=.2, c="#7ad08a"), T("ALIVE", fs=50, y=400, at=2.6)], "#22303a", focus=640)),
             B("So, when your raft hits the reef, do you jump,", "Your last choice")]},
 # 1 cut: POV choice (man overboard)
 {"label": "OVERBOARD", "footer": FS, "rate": "+2%", "title": "Your Friend Falls Off a Raft That Can't Turn Around #Shorts",
  "description": "July 21, 1947, mid-Pacific: Herman Watzinger falls off the Kon-Tiki raft, which can't turn against the wind. The line tangles. Then Knut Haugland dives in. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("can't turn around.", v=SEA([RAFT(470, 560, .35, roll=5), P("modern", 640, 715, .95, face="shock", pose="armsup", look={"coat": "#6a8aa0", "hair": "#5a4030", "beard": 1}), SO("OVERBOARD", y=170, fs=44)], time="day", storm=2, focus=620)),
             B("1947, the middle of the Pacific. Your friend Herman falls off the raft, chasing a sleeping bag.", "A wave knocks him off", fx=870),
             B("He swims hard, but the wind pushes the raft away faster than he can swim. The rope you throw gets tangled.", "They throw a line"),
             B("Then Knut grabs a lifebelt on a long line, and dives in.", "Knut doesn't think twice", fx=760),
             B("He reaches Herman, gets the belt around him, and the others haul them both back. Alive.", "He swims to Herman"),
             B("Because once you fall off, this raft", "And a raft can't turn around")]},
 # 2 cut: strange animal
 {"label": "WHALE SHARK", "footer": FS, "rate": "+6%", "title": "The Whale Shark That Rubbed Its Back on a Tiny Raft #Shorts",
  "description": "1947: in the middle of the Pacific, a whale shark that looked longer than the Kon-Tiki raft circled under the six men and rubbed against their steering oar. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("the biggest fish in the sea.", v=PLAIN([I("wshark", x=790, y=400, s=.85), SO("WHALE SHARK", y=170, fs=42)], "#2a6a8f", focus=640)),
             B("1947. Six men are crossing the Pacific on a raft of balsa logs. Then one of them shouts. Shark!", "Then one day, Knut is washing"),
             B("A head as wide as a doorway rises behind them. It looks longer than the raft.", "Something enormous is rising"),
             B("It circles under the raft, and rubs against the steering oar, lifting it out of the water.", "It even rubs against"),
             B("Erik drives a harpoon into its head. The line snaps, and the giant vanishes.", "Erik grabs a hand harpoon"),
             B("They never saw it again. A visit from", "It's a whale shark, the biggest")]},
 # 3 standalone inserted here (cartoon, own visuals)
 # 4 cut: parallel person
 {"label": "KNUT", "footer": FS, "rate": "+6%", "title": "He Radioed the Heavy Water Raid, Then Dove Into the Pacific #Shorts",
  "description": "Knut Haugland was the radio operator for the 1943 commando raid on the Nazi heavy water plant in Norway. In 1947, on the Kon-Tiki raft, he dove into the Pacific to save Herman Watzinger. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("jumped in for a friend.", v=SEA([R(RING, 640, 470, 1.1), SO("HE JUMPED", y=170, fs=46)], time="day", storm=1, focus=640)),
             B("1943, Norway. Knut Haugland hides in the snow for months, radioing London for the commandos who wreck a Nazi heavy water plant.", "Knut was not just any swimmer"),
             B("Four years later, he's on a balsa raft in the middle of the Pacific.", "Two radio men, Knut Haugland"),
             B("A friend falls overboard, and the raft can't turn around.", "A wave knocks him off"),
             B("Knut grabs a lifebelt on a line, dives in, and they're both pulled back alive.", "He swims to Herman"),
             B("Twice in four years, the quiet radio man", "He'd hidden in the snow")]},
 # 5 cut: absurd action + huge number (cricket/tins formula, analyst rule 2) + famous anchor (the Pacific)
 {"label": "ARGUMENT", "footer": FS, "rate": "+6%", "title": "He Crossed 4,300 Miles of Pacific on 9 Logs to Win an Argument #Shorts",
  "description": "1946: experts told Thor Heyerdahl a raft could never cross the Pacific. \"See how far you get yourself!\" So in 1947 he did, on nine balsa logs, in 101 days. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("to win an argument.", v=PLAIN([R(LOGS9, 640, 400, .68), SO("9 LOGS", y=150, fs=54)], "#2a3a4a", focus=640)),
             B("1946, New York. An expert tells Thor Heyerdahl: see how far you get yourself, sailing from Peru on a raft!", "One of them, Herbert Spinden"),
             B("So he ties nine balsa logs together with rope. No nails. And he can barely swim.", "Nine logs, the longest"),
             B("Experts say the logs will soak up water and sink in two weeks.", v=PLAIN([T("2 WEEKS", fs=58, y=300, at=.2), T("TO SINK?", fs=50, y=400, at=1.8, c="#e8c14a")], "#2a2a30", focus=640)),
             B("A hundred and one days later, the raft hits a reef in Polynesia, four thousand three hundred miles away. All six men are fine.", "You hold on. The first wave"),
             B("He'd crossed the biggest ocean on Earth on nine logs,", "Today, the raft stands")]},
]

EP = {
 "slug": "kon-tiki-1947",
 "title": "101 Days on the Kon-Tiki, 1947",
 "title_yt": "101 Days on a Raft Across the Pacific, 1947: Would You Have Survived?",
 "description": "April 28, 1947: six men and a parrot leave Peru on a raft of nine balsa logs tied with rope, no nails, no engine, no way to turn back. The experts give them two weeks. Hour by hour across 4,300 miles of Pacific: flying fish for breakfast, a whale shark longer than the raft, a man overboard on a raft that can't turn around, and a coral reef at the end. What would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Kon-Tiki Museum, \"Kon-Tiki, 1947\"; Thor Heyerdahl, The Kon-Tiki Expedition (1948; as quoted by World History Encyclopedia and Look and Learn); Smithsonian Magazine, \"Kon-Tiki Sails Again\"; ARRL, \"The most unusual expedition ever to rely on Amateur Radio\"; HISTORY.com, \"Wood raft makes 4,300-mile voyage\"; Vi Menn/Klikk, \"Mann over bord\" (the 21 July 1947 logbook, after Ragnar Kvam jr.); Stanford Medicine and Nature (2020), Ioannidis et al., on Native American gene flow into Polynesia.\n\nHeyerdahl's theory that Polynesia was settled from South America is rejected by most historians: Polynesians came from the west, though DNA shows some contact with South America around AD 1200. The \"you\" in this story is a fictional seventh crew member; the six men and the events are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #KonTiki #POV",
 "tags": ["kon-tiki", "kon tiki", "thor heyerdahl", "raft", "pacific ocean", "balsa raft", "1947", "polynesia", "whale shark", "survival story", "sea survival", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "9 LOGS\nACROSS THE\nPACIFIC",
 "thumb_scene": None, "thumb_t": 2.2, "thumb_dx": 300,
 "title_card": {"after_scene": 5, "lines": ["101 DAYS ON A RAFT ACROSS THE PACIFIC", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("The first nights are brutal")
if __name__ == "__main__":
    STAND = os.path.join(_HERE, "2026-12-21-kon-tiki-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "T": T, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk, "SO": SO, "PLAIN": PLAIN, "mk": mk}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

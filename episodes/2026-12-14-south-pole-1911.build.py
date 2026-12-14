import json, os, sys
# The Race to the South Pole, 1911-12 (Amundsen vs Scott). 115th anniversary of Amundsen at the Pole (14 Dec 1911).
# Sources: RMG "Race to the South Pole"; HISTORY "The treacherous race to the South Pole"; Wikipedia "Polheim";
# coolantarctica.com "Thomas Crean"; SPRI Crean biography; Smithsonian (search party, Nov 1912); npolar.no 2011 diary (Butcher's Shop).
# ---------- visual helpers ----------
def P(role, x, y=620, s=1, **kw): d = {"k": "p", "role": role, "x": x, "y": y, "s": s}; d.update(kw); return d
def I(k, **kw): d = {"k": k}; d.update(kw); return d
def V(bg, items=(), **kw): d = {"bg": bg, "items": list(items)}; d.update(kw); return d
def at(svg, x, y, s=1): return f'<g transform="translate({x},{y}) scale({s})">{svg}</g>'
def R(svg, x=0, y=0, s=1, **kw): return I("raw", svg=at(svg, x, y, s), **kw)
def lk(base, **kw): d = dict(base); d.update(kw); return d
K = "#1a1a1a"

# "you": a Royal Navy sailor on Scott's Terra Nova expedition (fictional), first support party
YOU = lambda x, y=640, s=1, **kw: P("you15", x, y, s, look=lk({"coat": "#2f4a6a", "capc": "#b8322a", "beard": 0}, **kw.pop("look", {})), **kw)
YOUB = lambda x, y=640, s=1, **kw: P("you15", x, y, s, look=lk({"coat": "#2f4a6a", "capc": "#b8322a", "beard": 1}, **kw.pop("look", {})), **kw)
SCOTT = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look=lk({"beard": 0, "hair": "#5a4030", "coat": "#1d2f4f"}, **kw.pop("look", {})), **kw)
CREAN = lambda x, y=640, s=1, **kw: P("crean", x, y, s, **kw)
LASHLY = lambda x, y=640, s=1, **kw: P("tar76", x, y, s, look={"coat": "#4a4a3a", "capc": "#3b4a5a", "hair": "#3a2a1c"}, **kw)
TEDDY = lambda x, y=640, s=1, **kw: P("worsley", x, y, s, look={"beard": 0, "hair": "#c8a060", "coat": "#22385c"}, **kw)
OATES = lambda x, y=640, s=1, **kw: P("wild", x, y, s, look={"coat": "#6a6a52", "hatc": "#2a2a2a", "hair": "#4a3626"}, **kw)
WILSON = lambda x, y=640, s=1, **kw: P("scientist", x, y, s, look={"coat": "#556b2f", "hair": "#8a6a4a", "hatc": "#3a3a3a"}, **kw)
BOWERS = lambda x, y=640, s=1, **kw: P("blackb", x, y, s * .92, look={"coat": "#7a4a2a", "capc": "#e8c14a"}, **kw)
EDGAR = lambda x, y=640, s=1, **kw: P("mcnish", x, y, s * 1.05, look={"coat": "#3b4a5a", "hair": "#4a3626"}, **kw)
ATK = lambda x, y=640, s=1, **kw: P("hussey", x, y, s, look={"coat": "#3a3a42", "glasses": 0}, **kw)
CHERRY = lambda x, y=640, s=1, **kw: P("hussey", x, y, s, look={"coat": "#6b5a48", "glasses": 1, "beard": 0}, **kw)
GRAN = lambda x, y=640, s=1, **kw: P("polar", x, y, s, look={"coat": "#2a4a6a", "hatc": "#e8e0c8", "beard": 0, "hair": "#d8c080"}, **kw)
AMUN = lambda x, y=640, s=1, **kw: P("polar", x, y, s, look=lk({"coat": "#6a4a2a", "hatc": "#b89a6a", "beard": 0, "hair": "#9a9a9a"}, **kw.pop("look", {})), **kw)
NOR = lambda x, y=640, s=1, c="#5a4632", **kw: P("polar", x, y, s, look={"coat": c, "hatc": "#c8b89a"}, **kw)
WRIGHT = lambda x, y=640, s=1, **kw: P("polar", x, y, s, look={"coat": "#3a4a3a", "hatc": "#8a8a8a", "beard": 1, "hair": "#3a2a1c"}, **kw)

def SHIP(x=640, y=470, s=.75, name="TERRA NOVA", **kw):
    d = {"k": "ship", "funnel": True, "name": name, "x": x, "y": y, "s": s, "sails": "set", "waterY": y + 48 * s}; d.update(kw); return d
PONY = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-55 0 L-52 -66 M-28 0 L-28 -66 M38 0 L36 -66 M62 0 L58 -66" stroke-width="11" stroke-linecap="round"/>'
        '<ellipse cx="0" cy="-92" rx="84" ry="42" fill="#d8cfc0"/><path d="M58 -112 L92 -168 L118 -176 L150 -150 L140 -134 L110 -138 L88 -100Z" fill="#d8cfc0"/>'
        '<path d="M66 -126 L94 -176" stroke="#6a5a4a" stroke-width="13"/><path d="M-84 -100 q-26 20 -20 62" stroke="#6a5a4a" stroke-width="11" fill="none"/>'
        '<circle cx="126" cy="-158" r="4" fill="#1a1a1a"/><path d="M-60 -126 L40 -126 L40 -98 L-60 -98Z" fill="#2f5d8c" stroke-width="3"/></g>')
MOTOR = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-140" y="-44" width="280" height="44" rx="20" fill="#3a3a3e"/>'
         + ''.join(f'<circle cx="{x}" cy="-22" r="14" fill="#6a6a70"/>' for x in (-110, -55, 0, 55, 110))
         + '<rect x="-120" y="-120" width="160" height="76" fill="#8a6a3a"/><rect x="40" y="-100" width="80" height="56" fill="#5a5a60"/>'
         '<path d="M70 -100 L70 -150" stroke-width="12"/></g>')
SMOKE = '<g fill="#3a3a3e" opacity=".75"><circle cx="70" cy="-170" r="18"/><circle cx="90" cy="-200" r="24"/><circle cx="120" cy="-235" r="30"/></g>'
def NORFLAG(h=200): return (f'<path d="M0 0 L0 {-h}" stroke="#1a1a1a" stroke-width="6"/><g transform="translate(0,{-h})"><rect width="120" height="86" fill="#ba0c2f" stroke="#1a1a1a" stroke-width="3"/>'
                            '<rect x="32" width="22" height="86" fill="#fff"/><rect y="32" width="120" height="22" fill="#fff"/><rect x="37" width="12" height="86" fill="#00205b"/><rect y="37" width="120" height="12" fill="#00205b"/></g>')
UKFLAG = ('<path d="M0 0 L0 -200" stroke="#1a1a1a" stroke-width="6"/><g transform="translate(0,-200)"><rect width="120" height="70" fill="#1f3a8a" stroke="#1a1a1a" stroke-width="3"/>'
          '<path d="M0 0 L120 70 M120 0 L0 70" stroke="#fff" stroke-width="14"/><path d="M0 0 L120 70 M120 0 L0 70" stroke="#c8102e" stroke-width="5"/>'
          '<rect x="48" width="24" height="70" fill="#fff"/><rect y="23" width="120" height="24" fill="#fff"/><rect x="53" width="14" height="70" fill="#c8102e"/><rect y="28" width="120" height="14" fill="#c8102e"/></g>')
BLACKFLAG = ('<path d="M0 0 L0 -260" stroke="#5a3a22" stroke-width="10"/><path d="M0 -260 Q60 -280 130 -255 L130 -175 Q60 -200 0 -180Z" fill="#1a1a1a" stroke="#1a1a1a" stroke-width="4"/>'
             '<path d="M-90 10 L90 10 Q110 10 116 -6" stroke="#5a3a22" stroke-width="9" fill="none"/>')
POLHEIM = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-100 0 L0 -180 L100 0Z" fill="#6a5a4a"/><path d="M0 -180 L-40 0 M0 -180 L40 0" stroke="#4a3e34" stroke-width="3"/>'
           '<path d="M-22 0 L0 -60 L22 0Z" fill="#2a2a2e"/></g>' + at(NORFLAG(90), 0, -176, .6))
HUT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-220 0 L-220 -120 L0 -190 L220 -120 L220 0Z" fill="#7a5a3a"/><path d="M-240 -114 L0 -200 L240 -114" fill="none" stroke="#3a2a1c" stroke-width="16"/>'
       '<path d="M-236 -118 L0 -204 L236 -118" fill="none" stroke="#f4fafc" stroke-width="8"/><rect x="-30" y="-84" width="60" height="84" fill="#3a2a1c"/>'
       '<rect x="-160" y="-92" width="54" height="40" fill="#e8c14a"/><rect x="106" y="-92" width="54" height="40" fill="#e8c14a"/></g>')
SLEDGE = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-200 20 L200 20 Q230 20 236 0" fill="none" stroke="#5a3a22" stroke-width="10"/>'
          '<path d="M-160 20 L-160 -10 M-60 20 L-60 -10 M40 20 L40 -10 M140 20 L140 -10" stroke="#5a3a22" stroke-width="8"/>'
          '<path d="M-180 -10 L180 -10 L170 -70 L-170 -70Z" fill="#c8b89a"/><path d="M-120 -70 L-120 -10 M0 -70 L0 -10 M120 -70 L120 -10" stroke="#8a7a5a" stroke-width="4"/></g>')
def HAUL(x=640, y=640, s=.9, who=None, flip=False):
    # men pulling a sledge to the right (harness ropes)
    who = who or [YOUB, CREAN, LASHLY]
    its = [R(SLEDGE, x - 300 * s, y - 10, s * .9)]
    for i, f in enumerate(who):
        px = x - 60 * s + i * 120 * s
        its.append(I("raw", svg=f'<path d="M{x - 300 * s + 200 * s} {y - 30} Q{(px + x - 100 * s) / 2} {y - 60} {px} {y - 110 * s}" stroke="#c8b89a" stroke-width="4" fill="none"/>'))
        its.append(f(px, y, s, face="stern", pose="walk", lean=12))
    return its
BISC = ('<g stroke="#1a1a1a" stroke-width="5">' + ''.join(f'<rect x="{x - 55}" y="-55" width="110" height="110" rx="12" fill="#e0c88a" transform="rotate({r} {x} 0)"/>'
                                                          + ''.join(f'<circle cx="{x + dx}" cy="{dy}" r="6" fill="#a8884a" stroke="none"/>' for dx in (-25, 0, 25) for dy in (-25, 0, 25))
                                                          for x, r in ((-260, -8), (-130, 4), (0, -3)))
        + ''.join(f'<rect x="{x}" y="-40" width="56" height="150" rx="6" fill="#5a3418" transform="rotate({r} {x} 30)"/><path d="M{x + 6} -10 L{x + 50} -10 M{x + 6} 30 L{x + 50} 30 M{x + 6} 70 L{x + 50} 70" stroke="#3a2010" stroke-width="4"/>' for x, r in ((140, 8), (230, -6)))
        + '</g>')
SNOWCAIRN = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-170 0 Q-130 -210 0 -240 Q130 -210 170 0Z" fill="#f4fafc"/><path d="M-80 -40 Q0 -60 90 -30" stroke="#cfe3ec" stroke-width="4" fill="none"/>'
             '<path d="M0 -238 L0 -420 M-70 -360 L70 -360" stroke="#7a4e2d" stroke-width="13"/></g>')
DEPOT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-120 0 Q-100 -90 0 -110 Q100 -90 120 0Z" fill="#f4fafc"/>'
         '<rect x="-70" y="-80" width="60" height="40" fill="#7a4e2d"/><rect x="0" y="-70" width="60" height="40" fill="#b8b8b0"/>'
         '<path d="M0 -105 L0 -250" stroke-width="6"/><path d="M0 -250 L70 -230 L0 -210Z" fill="#1a1a1a"/></g>')
def FLAGLINE(n=9, c="#1a1a1a"):
    return ''.join(f'<g transform="translate({-640 + i * 160},{(i % 2) * 6}) scale({.5 + .5 * (1 - abs(i - n // 2) / (n // 2 + 1))})"><path d="M0 0 L0 -120" stroke="#1a1a1a" stroke-width="5"/><path d="M0 -120 L50 -108 L0 -94Z" fill="{c}" stroke="#1a1a1a" stroke-width="2"/></g>' for i in range(n))
TINC = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-60" y="-150" width="120" height="150" fill="#a8a8a0"/><ellipse cx="0" cy="-150" rx="60" ry="14" fill="#c8c8c0"/>'
        '<path d="M-20 -150 L-20 -176 L20 -176 L20 -150" fill="#7a7a72"/><text x="0" y="-60" text-anchor="middle" font-size="20" font-weight="bold" fill="#1a1a1a" stroke="none">PARAFFIN</text></g>')
DRIP = '<path d="M50 -40 Q56 -20 50 -8 Q44 -20 50 -40Z" fill="#8fd0ff" stroke="#1a1a1a" stroke-width="3"/>'
ROCKS = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{c}" stroke="#1a1a1a" stroke-width="4"/>' for x, y, rx, ry, c in
                ((-80, 0, 50, 34, "#7a7268"), (10, -10, 44, 30, "#5a5450"), (90, 4, 40, 28, "#8a8070"), (-20, -46, 36, 24, "#6a6258"), (50, -50, 30, 20, "#9a9080")))
FERN = '<path d="M-60 -10 Q0 -20 60 -10" stroke="#3a5a2a" stroke-width="5" fill="none"/>' + ''.join(f'<path d="M{x} -14 l-10 -22 M{x} -14 l10 -22" stroke="#3a5a2a" stroke-width="4"/>' for x in (-40, -20, 0, 20, 40))
def MAP(scott=0, amund=0, depot=False, x_mark=False):
    o = ('<path d="M140 380 Q160 160 400 90 Q640 30 880 90 Q1120 170 1140 380 Q1120 560 960 640 Q860 560 760 590 Q700 640 640 640 Q560 600 520 680 Q360 650 260 580 Q150 500 140 380Z" fill="#f4fafc" stroke="#1a1a1a" stroke-width="6"/>'
         '<path d="M520 640 Q580 560 680 560 Q740 560 760 590" fill="#dbe9ef" stroke="#1a1a1a" stroke-width="4"/>'
         '<circle cx="640" cy="300" r="12" fill="#b8322a" stroke="#1a1a1a" stroke-width="4"/>'
         '<g font-weight="bold" font-size="26" fill="#1a1a1a"><text x="660" y="290">SOUTH POLE</text></g>'
         '<circle cx="540" cy="650" r="9" fill="#2f5d8c" stroke="#1a1a1a" stroke-width="3"/><circle cx="730" cy="575" r="9" fill="#ba0c2f" stroke="#1a1a1a" stroke-width="3"/>'
         '<g font-weight="bold" font-size="24" fill="#f3efe6" stroke="#1a1a1a" stroke-width="6" paint-order="stroke"><text x="360" y="700">SCOTT</text><text x="770" y="600">AMUNDSEN</text></g>')
    if scott: o += '<path d="M540 645 Q560 560 520 470 Q560 380 640 305" stroke="#2f5d8c" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if amund: o += '<path d="M730 570 Q740 480 700 400 Q680 340 645 305" stroke="#ba0c2f" stroke-width="8" fill="none" stroke-dasharray="18 12"/>'
    if depot: o += '<rect x="526" y="574" width="22" height="22" fill="#e8c14a" stroke="#1a1a1a" stroke-width="3"/><text x="380" y="590" font-size="22" font-weight="bold" fill="#f3efe6" stroke="#1a1a1a" stroke-width="5" paint-order="stroke">ONE TON</text>'
    if x_mark: o += '<text x="512" y="548" font-size="46" font-weight="bold" fill="#b8322a" stroke="#1a1a1a" stroke-width="4" paint-order="stroke">X</text>'
    return '<rect width="1280" height="720" fill="#2f5a7a"/><g transform="translate(96,-5) scale(.85)">' + o + '</g>'
BADGE = lambda a, b=None: [a, b]

S = []
def ch(t, y): S.append(("CH", t, y))
def sc(text, v): S.append((text, v))

# ---------------- INTRO ----------------
ch("", "Intro")
sc("December fourteenth, 1911. Five men and their dogs stand on a flat white plain, at the bottom of the world. They're the first people ever to reach the South Pole.",
   V("ice", [R(NORFLAG(), 640, 600, 1.2), NOR(400, 650, .9, face="happy", pose="cheer"), AMUN(880, 650, .95, face="happy"), I("dog", x=1080, y=660, s=.6, flip=True)], time="day", badge=["DEC 14, 1911", "SOUTH POLE"], focus=640))
sc("But you're not with them. You're with the British team, hundreds of miles behind. And nobody on your side knows they've already lost.",
   V("ice", HAUL(700, 640, .9, [YOU, SCOTT, WILSON]), time="grey", fx=["snow"], focus=640))
sc("Five British men will reach this same spot a month later. Not one of those five will make it home.",
   V("plain", [I("text", text="5 MEN", fs=130, y=300, at=.3), I("text", text="0 CAME HOME", fs=70, y=430, c="#e8c14a", at="@Not")], color="#1e2a3a", focus=640))
sc("Remember one thing. A small black flag, flapping in the wind on the ice. It's how they find out.",
   V("ice", [R(BLACKFLAG, 640, 620, 1.3)], time="grey", fx=["snow"], focus=640))
sc("You're a young navy sailor on Captain Scott's expedition. Step by step, you'll face the choices they faced. And by the end, you'll know whether you would have survived.",
   V("ice", [YOU(640, 650, 1.15, face="calm")], time="day", fx=["snow"], focus=640))

# ---------------- 1910 ----------------
ch("JUNE 1910  ·  THE RACE BEGINS", "1910: The race begins")
sc("June 1910. Your ship, the Terra Nova, an old whaling ship, sails from Wales for Antarctica.",
   V("sea", [SHIP(640, 470, .9)], time="day", horizon=440, badge=["JUNE 1910", "CARDIFF"], focus=640))
sc("Your captain is Robert Falcon Scott, a Royal Navy officer. He's been to Antarctica before, and he wants the South Pole for Britain.",
   V("deck", [SCOTT(640, 650, 1.15, face="stern", pose="point")], time="day", bubble={"text": "THE POLE!", "x": 640, "y": 190}, focus=640))
sc("October 1910. In Melbourne, Australia, a telegram is waiting for him. Just a few words, from Norway.",
   V("room", [SCOTT(480, 650, 1.05, face="look"), I("paper", x=860, y=330, title="TELEGRAM", sub="FROM NORWAY", fs=48, at=.8)], wall="#8a6a4a", time="day", badge=["OCT 1910", "MELBOURNE"], focus=640))
sc("Beg leave to inform you Fram proceeding Antarctic. Amundsen.",
   V("plain", [I("text", text="FRAM PROCEEDING", fs=78, y=290, at=.2), I("text", text="ANTARCTIC", fs=96, y=410, c="#e8c14a", at="@Antarctic"), I("text", text="AMUNDSEN", fs=48, y=520, c="#fff", at="@Amundsen")], color="#2a2a30", focus=640))
sc("Roald Amundsen is Norway's greatest polar explorer. Everyone thought he was heading north, to the Arctic. He secretly changed his mind.",
   V("sea", [AMUN(460, 650, 1.1, face="stern", pose="point"), SHIP(920, 470, .55, name="FRAM")], time="dusk", horizon=440, bubble={"text": "SOUTH!", "x": 460, "y": 200}, badge=["1910", "NORWAY"], focus=560))
sc("Now it's a race. Two teams, two plans, and one point on the map that nobody has ever reached.",
   V("plain", [R(MAP(), 0, 0, 1)], color="#2f5a7a", focus=640))

# ---------------- 1911 ----------------
ch("JANUARY 1911  ·  TWO CAMPS", "January 1911: Two camps")
sc("January 1911. Scott lands on Ross Island, at a place called Cape Evans, and builds a wooden hut on the shore.",
   V("ice", [R(HUT, 640, 600, 1.1), YOU(980, 650, .9, face="happy")], time="day", badge=["JAN 1911", "CAPE EVANS"], focus=640))
sc("Amundsen lands farther east, at the Bay of Whales, right on the floating ice shelf. That puts him about sixty miles closer to the Pole.",
   V("plain", [R(MAP(), 0, 0, 1), I("text", text="60 MILES CLOSER", fs=64, y=150, at="@sixty", c="#e8c14a")], color="#2f5a7a", focus=640))
sc("Your expedition brings three kinds of transport. Motor sledges, ponies from Manchuria, and dogs.",
   V("ice", [R(MOTOR, 300, 640, .9), R(PONY, 640, 640, 1), I("dog", x=1000, y=650, s=.8, flip=True)], time="day", focus=640))
sc("Scott trusts the ponies most. Amundsen brings almost a hundred sled dogs, and almost nothing else.",
   V("ice", [I("dog", x=330, y=650, s=.75), I("dog", x=560, y=660, s=.8, c="#6a5a4a"), I("dog", x=790, y=650, s=.75, c="#e8e0d0"), I("dog", x=1010, y=660, s=.7)], time="day", bubble={"text": "DOGS!", "x": 640, "y": 220}, focus=640))
sc("The Norwegians grew up on skis. Scott even hires a young Norwegian, Tryggve Gran, to teach his men how to ski.",
   V("ice", [GRAN(520, 650, 1.05, face="happy", pose="point"), YOU(800, 650, 1, face="worry")], time="day", bubble={"text": "BEND THE KNEES!", "x": 520, "y": 200}, focus=640))
sc("Your first choice. On ice no one has ever crossed, what would you trust? Machines, ponies, or dogs?",
   V("ice", [YOU(640, 650, 1.1, face="worry")], time="day", bubble={"text": "PONIES?", "x": 540, "y": 150}, bubble2={"text": "DOGS?", "x": 760, "y": 290, "at": "@dogs", "tail": "right"}, focus=640))

# ---------------- DEPOTS ----------------
ch("FEBRUARY 1911  ·  THE DEPOT", "February 1911: One Ton Depot")
sc("Before winter, both teams haul food south and leave it in depots, piles of supplies for the long trip.",
   V("ice", [R(DEPOT, 640, 620, 1.2), YOU(360, 650, .95, face="calm", pose="walk")], time="day", badge=["FEB 1911", "THE BARRIER"], focus=640))
sc("Amundsen marks his depots with lines of flags, running for miles to either side, so they can't be missed in a blizzard.",
   V("ice", [R(DEPOT, 640, 600, .8), R(FLAGLINE(9, "#ba0c2f"), 640, 600, 1)], time="day", fx=["snow"], focus=640))
sc("Scott wants his biggest depot far south, at eighty degrees. But the ponies are struggling in the cold.",
   V("ice", [R(PONY, 520, 650, 1), OATES(820, 650, 1, face="worry")], time="grey", fx=["snow"], focus=640))
sc("Scott decides to stop short. The depot is built about thirty miles north of where he planned. They call it One Ton Depot.",
   V("ice", [R(DEPOT, 640, 610, 1.1), SCOTT(330, 650, 1, face="stern")], time="grey", bubble={"text": "ONE TON DEPOT", "x": 640, "y": 170}, focus=640))
sc("Thirty miles. It doesn't sound like much. Remember it.",
   V("plain", [I("text", text="30 MILES", fs=140, y=340, at=.3)], color="#2a2a30", focus=640))

# ---------------- WINTER ----------------
ch("WINTER 1911  ·  THE DARK", "Winter 1911: The dark")
sc("April. The sun sets, and for four months it doesn't come back.",
   V("ice", [R(HUT, 640, 600, 1.1)], time="night", fx=["snow"], badge=["APRIL 1911", "CAPE EVANS"], focus=640))
sc("Inside the hut, it's warm and crowded. There are lectures, a gramophone, and a newspaper the men write by hand.",
   V("room", [YOU(420, 650, 1, face="happy", pose="sit"), WILSON(700, 650, 1, face="calm", pose="write"), I("candle", x=940, y=520, s=1.2)], wall="#7a5a3a", time="night", focus=600))
sc("Outside, it's forty below. Three men walk through the dark for five weeks, just to collect penguin eggs for science.",
   V("ice", [WILSON(420, 650, .95, face="stern", pose="walk"), CHERRY(640, 650, .95, face="worry", pose="walk"), BOWERS(860, 650, .95, face="stern", pose="walk"), I("penguin", x=1120, y=650, s=.8)], time="night", fx=["snow"], focus=640))
sc("One of them, Apsley Cherry-Garrard, will later call it the worst journey in the world.",
   V("plain", [I("text", text="THE WORST", fs=110, y=300, at=.3), I("text", text="JOURNEY IN THE WORLD", fs=60, y=420, c="#e8c14a", at="@journey")], color="#1e2a3a", focus=640))
sc("At their own base, Framheim, the Norwegians spend the winter making their sledges lighter and their boots better.",
   V("room", [NOR(480, 650, 1, face="calm", pose="sit"), R(SLEDGE, 820, 600, .8)], wall="#8a6a4a", time="night", badge=["WINTER 1911", "FRAMHEIM"], focus=640))
sc("In September, Amundsen starts too early. It's nearly seventy below. Men get frostbite, and he has to turn back.",
   V("ice", [AMUN(640, 650, 1.1, face="shock")], time="grey", fx=["snow"], bubble={"text": "TOO COLD!", "x": 640, "y": 200}, badge=["SEPT 1911", "FALSE START"], focus=640))
sc("October twentieth, 1911. He tries again, with four men, four sledges and fifty-two dogs.",
   V("ice", [I("dog", x=330, y=650, s=.6), I("dog", x=470, y=650, s=.6, c="#6a5a4a"), R(SLEDGE, 700, 630, .7), AMUN(950, 650, .95, face="stern", pose="walk")], time="day", badge=["OCT 20, 1911", "FRAMHEIM"], focus=640))

# ---------------- SOUTH ----------------
ch("NOV 1, 1911  ·  HEADING SOUTH", "November 1911: Heading south")
sc("November first. Scott's team leaves Cape Evans. Men, ponies, dogs. Two motor sledges have already gone on ahead.",
   V("ice", [YOU(360, 650, .95, face="calm", pose="walk"), R(PONY, 640, 650, .9), SCOTT(920, 650, .95, face="stern", pose="walk")], time="day", badge=["NOV 1, 1911", "CAPE EVANS"], focus=640))
sc("Within days, both motor sledges break down. The men leave them behind and start pulling the loads themselves.",
   V("ice", [R(MOTOR, 640, 640, 1.1), R(SMOKE, 640, 640, 1.1), I("text", text="BROKEN", fs=70, y=180, at=1, c="#b8322a")], time="grey", focus=640))
sc("You walk beside a pony through the soft snow. With every step, it sinks to its belly.",
   V("ice", [YOU(440, 650, 1, face="worry", pose="walk"), R(PONY, 760, 660, 1)], time="grey", fx=["snow"], focus=600))
sc("Early December, a blizzard traps you in your tent for four days. Food meant for later is eaten now.",
   V("ice", [I("tent", x=640, y=640, s=1.2)], time="grey", storm=2, fx=["snow", "wind"], badge=["DEC 5, 1911", "BLIZZARD"], focus=640))
sc("When it clears, the worn-out ponies can't go any further. They're put down, and their meat is kept for men and dogs.",
   V("ice", [OATES(640, 650, 1.1, face="sad")], time="grey", fx=["snow"], focus=640))
sc("Soon the dogs are sent back to base. From here, it's men pulling sledges, up the Beardmore Glacier, one of the biggest in the world.",
   V("ice", [I("ridge", x=640, y=520, s=.9, n=12)] + HAUL(700, 650, .85, [YOUB, EDGAR, BOWERS]), time="day", badge=["DEC 1911", "BEARDMORE"], focus=640))
sc("Each man hauls about two hundred pounds. Hour after hour, uphill, around hidden cracks in the ice.",
   V("ice", HAUL(640, 650, .95, [YOUB, CREAN, LASHLY]) + [I("crack", y=690, at=.5, w=20)], time="day", fx=["wind"], focus=640))

# ---------------- AMUNDSEN ----------------
ch("DEC 14, 1911  ·  AMUNDSEN", "December 14: Amundsen")
sc("Far to the east, the Norwegians are moving fast.",
   V("plain", [R(MAP(scott=1, amund=1), 0, 0, 1)], color="#2f5a7a", badge=["NOV-DEC 1911", "THE NORWEGIANS"], focus=640))
sc("Their dogs pull the loads. The men ski alongside, often covering twenty miles a day.",
   V("ice", [I("dog", x=300, y=650, s=.6), I("dog", x=440, y=650, s=.6, c="#6a5a4a"), R(SLEDGE, 680, 630, .7), NOR(950, 650, .95, face="happy", pose="walk")], time="day", fx=["snow"], focus=640))
sc("They climb a huge glacier no one has ever seen. At the top comes the hardest part of Amundsen's plan.",
   V("ice", [I("ridge", x=640, y=560, s=1, n=12), AMUN(640, 660, 1, face="stern")], time="grey", focus=640))
sc("The weakest dogs become food for the others, and for the men. The Norwegians name the camp the Butcher's Shop.",
   V("ice", [I("tent", x=640, y=640, s=1)], time="dusk", fx=["snow"], bubble={"text": "THE BUTCHER'S SHOP", "x": 640, "y": 200}, focus=640))
sc("December fourteenth, around three in the afternoon. The sledge drivers stop. The instruments say they've arrived.",
   V("ice", [NOR(400, 650, .95, face="look"), AMUN(640, 650, 1, face="look", pose="point"), NOR(880, 650, .95, face="shock", c="#3a4a5a")], time="day", badge=["DEC 14, 1911", "3 PM"], focus=640))
sc("All five men grip the Norwegian flag and plant it together. Amundsen names the spot Polheim. Pole Home.",
   V("ice", [R(NORFLAG(), 640, 610, 1.3), NOR(470, 650, .95, face="happy", pose="cheer"), AMUN(810, 650, 1, face="happy", pose="cheer")], time="day", bubble={"text": "POLHEIM", "x": 640, "y": 140}, focus=640))
sc("Before leaving, they put up a small tent. Inside is a letter to Norway's king, and a note asking Captain Scott to deliver it.",
   V("ice", [R(POLHEIM, 640, 640, 1.4), I("paper", x=1000, y=330, title="TO CAPT. SCOTT", sub="", fs=38, at=1.2, s=.7)], time="day", focus=640))
sc("Just in case the Norwegians don't make it home. Then they turn north, with the wind at their backs.",
   V("ice", [R(POLHEIM, 300, 620, .8), I("dog", x=640, y=650, s=.6, flip=True), NOR(880, 650, .95, face="happy", pose="walk", flip=True)], time="day", fx=["snow"], focus=640))

# ---------------- SENT BACK ----------------
ch("DEC 22, 1911  ·  SENT BACK", "December 22: Sent back")
sc("December twenty-second, at the top of the glacier. Scott sends his first support team back to base. Four men, and you.",
   V("ice", [SCOTT(420, 650, 1.05, face="stern", pose="point"), YOUB(780, 650, 1.05, face="shock")], time="day", bubble={"text": "GO BACK", "x": 420, "y": 200}, badge=["DEC 22, 1911", "THE PLATEAU"], focus=600))
sc("Your choice. Beg to go on toward the Pole, or turn around and walk five hundred miles home?",
   V("ice", [YOUB(640, 650, 1.1, face="worry")], time="day", bubble={"text": "THE POLE?", "x": 540, "y": 150}, bubble2={"text": "HOME?", "x": 760, "y": 290, "at": "@turn", "tail": "right"}, focus=640))
sc("It isn't your call. You turn north. Two weeks later, Scott sends his last support team back too.",
   V("ice", HAUL(640, 650, .9, [YOUB, ATK, CHERRY]), time="day", fx=["snow"], focus=640))
sc("January fourth, 1912. About a hundred and fifty miles from the Pole, three more men turn back. Teddy Evans, Tom Crean and William Lashly.",
   V("ice", [TEDDY(400, 650, 1, face="sad"), CREAN(640, 650, 1.05, face="sad"), LASHLY(880, 650, 1, face="sad")], time="day", badge=["JAN 4, 1912", "150 MILES TO GO"], focus=640))
sc("Scott had planned four men for the final push. At the last moment, he takes five. But the tent, the cooking and the food were planned for four.",
   V("plain", [I("text", text="4 PLANNED", fs=100, y=290, at=.3), I("text", text="5 WENT", fs=100, y=430, c="#e8c14a", at="@five")], color="#2a2a30", focus=640))
sc("Tom Crean is a tough Irish sailor. As they part, Scott writes in his diary: poor old Crean wept.",
   V("ice", [CREAN(640, 650, 1.15, face="sad")], time="day", fx=["snow"], bubble={"text": "POOR OLD CREAN", "x": 640, "y": 190}, focus=640))
sc("The five walk away to the south, smaller and smaller, until they're one dark dot on the white.",
   V("ice", HAUL(640, 560, .35, [SCOTT, WILSON, OATES, BOWERS, EDGAR]), time="grey", fx=["snow"], cam="out", focus=640))

# ---------------- BLACK FLAG ----------------
ch("JAN 17, 1912  ·  THE BLACK FLAG", "January 17: The black flag")
sc("January sixteenth. Henry Bowers, the one with the sharpest eyes, sees something ahead.",
   V("ice", [BOWERS(640, 650, 1.15, face="shock", pose="point")], time="day", badge=["JAN 16, 1912", "NEAR THE POLE"], focus=640))
sc("A small black flag, tied to a sledge runner, flapping in the wind.",
   V("ice", [R(BLACKFLAG, 930, 620, 1.4)], time="day", fx=["wind"], cam="zoom", zoomAt=.3, cx=930, cy=430, focus=930))
sc("All around it, sledge tracks, ski tracks, and the paw prints of many dogs. The Norwegians were here first.",
   V("ice", [R(BLACKFLAG, 900, 620, .9), SCOTT(460, 650, 1.05, face="sad")], time="day", bubble={"text": "THE WORST HAS HAPPENED", "x": 460, "y": 200}, focus=600))
sc("The next day, they reach the Pole. Scott writes: Great God! This is an awful place.",
   V("ice", [SCOTT(420, 650, 1, face="sad", pose="write"), I("paper", x=860, y=330, title="GREAT GOD!", sub="THIS IS AN AWFUL PLACE", fs=44, at="@Great")], time="grey", fx=["snow"], badge=["JAN 17, 1912", "SOUTH POLE"], focus=640))
sc("Nearby stands Amundsen's tent. Inside, they find the letter for the King of Norway. Scott takes it with him.",
   V("ice", [R(POLHEIM, 520, 640, 1.2), SCOTT(860, 650, 1, face="sad"), I("paper", x=860, y=320, title="TO THE KING", sub="", fs=40, at=1.2, s=.6)], time="grey", focus=640))
sc("They take a photograph of themselves, five tired faces in the snow. Then they turn north, eight hundred miles from home.",
   V("ice", [R(UKFLAG, 640, 600, 1), OATES(360, 650, .85, face="sad"), SCOTT(500, 650, .85, face="sad"), WILSON(780, 650, .85, face="sad"), BOWERS(920, 650, .85, face="sad"), EDGAR(1060, 650, .85, face="sad")], time="grey", fx=["snow"], focus=640))

# ---------------- CREAN ----------------
ch("FEB 1912  ·  THE LONG WALK", "February 1912: Crean's walk")
sc("Mid-February. You're back at Hut Point, an old wooden hut by the sea, with the expedition's doctor, Edward Atkinson.",
   V("ice", [R(HUT, 520, 600, .9), YOUB(900, 650, 1, face="calm"), ATK(1080, 650, .95, face="calm")], time="dusk", badge=["FEB 1912", "HUT POINT"], focus=720))
sc("Out on the ice, Crean's team is in trouble. Teddy Evans has scurvy. Soon he can't walk at all.",
   V("ice", [TEDDY(640, 590, 1.1, face="sad", pose="sleep")], time="grey", fx=["snow"], focus=640))
sc("Crean and Lashly put him on the sledge and pull, day after day. Evans orders them to leave him. They refuse.",
   V("ice", HAUL(640, 650, .95, [CREAN, LASHLY]) + [TEDDY(420, 600, .6, face="sad", pose="sleep")], time="grey", fx=["snow"], bubble={"text": "LEAVE ME!", "x": 380, "y": 250}, focus=600))
sc("February eighteenth. Still about thirty-five miles from help, they can't go on. Lashly stays with Evans. Crean walks for help, alone.",
   V("ice", [CREAN(640, 650, 1.1, face="stern", pose="walk")], time="grey", fx=["snow"], badge=["FEB 18, 1912", "35 MILES"], focus=640))
sc("No tent. No sleeping bag. In his pocket, three biscuits and two sticks of chocolate.",
   V("plain", [R(BISC, 640, 380, 1.3), I("text", text="3 BISCUITS", fs=80, y=170, at=.6, c="#e8c14a")], color="#2a2a30", focus=640))
sc("He walks for eighteen hours, without stopping, as a blizzard builds behind him.",
   V("ice", [CREAN(640, 650, 1.05, face="stern", pose="walk"), I("count", to=18, post=" HOURS", at=.5, dur=2.5, fs=70, y=180)], time="night", fx=["snow", "wind"], focus=640))
sc("At Hut Point, the door bangs open. Crean staggers in, barely able to stand. Soon after, the blizzard hits.",
   V("room", [CREAN(500, 650, 1.05, face="shock"), YOUB(820, 650, 1, face="shock")], wall="#7a5a3a", time="night", storm=0, shakeAt=.4, focus=640))
sc("Atkinson takes the dogs out and brings Evans and Lashly back alive. Crean and Lashly later receive the Albert Medal for saving him.",
   V("ice", [I("dog", x=360, y=650, s=.6), I("dog", x=500, y=650, s=.6, c="#6a5a4a"), ATK(760, 650, 1, face="happy"), TEDDY(980, 650, .95, face="happy")], time="day", focus=640))

# ---------------- ONE TON ----------------
ch("MARCH 1912  ·  ONE TON DEPOT", "March 1912: One Ton Depot")
sc("Meanwhile, Scott's five are falling behind. Edgar Evans, the strongest of them, grows weak and confused.",
   V("ice", HAUL(640, 650, .9, [SCOTT, EDGAR, WILSON]), time="grey", fx=["snow"], badge=["FEB 1912", "THE GLACIER"], focus=640))
sc("On February seventeenth, at the foot of the glacier, he collapses. He dies that night.",
   V("ice", [I("tent", x=640, y=640, s=1.1)], time="night", fx=["snow"], badge=["FEB 17, 1912", "THE GLACIER"], focus=640))
sc("Now they're four. And March is colder than anyone expected. Around forty below, day after day.",
   V("plain", [I("text", text="-40°", fs=160, y=340, at=.3, c="#cfe3ec")], color="#1e2a3a", focus=640))
sc("At their depots, the fuel cans have leaked. There's less paraffin to melt snow and cook.",
   V("ice", [R(TINC, 640, 620, 1.3), R(DRIP, 640, 620, 1.3)], time="grey", fx=["snow"], focus=640))
sc("Back at base, you get an order. Take the dogs south to One Ton Depot, with Cherry-Garrard and the dog driver Dimitri, and meet Scott.",
   V("ice", [CHERRY(420, 650, 1, face="calm"), YOUB(660, 650, 1, face="calm"), I("dog", x=920, y=650, s=.7, flip=True)], time="day", badge=["FEB 26, 1912", "HUT POINT"], focus=640))
sc("March fourth. You reach the depot. You wait. Wind, snow, and nothing on the horizon.",
   V("ice", [R(DEPOT, 420, 610, 1), YOUB(800, 650, 1, face="worry")], time="grey", fx=["snow"], badge=["MARCH 4, 1912", "ONE TON DEPOT"], focus=640))
sc("Your choice. The dog food is running low, and your orders say don't risk the dogs. Push further south? Or turn back?",
   V("ice", [YOUB(640, 650, 1.1, face="worry")], time="grey", fx=["snow"], bubble={"text": "SOUTH?", "x": 540, "y": 150}, bubble2={"text": "BACK?", "x": 760, "y": 290, "at": "@back", "tail": "right"}, focus=640))
sc("On March tenth, you turn back. You don't know it, but Scott's team is only about seventy miles south of you.",
   V("plain", [R(MAP(depot=True), 0, 0, 1), I("text", text="70 MILES", fs=70, y=150, at="@seventy", c="#e8c14a")], color="#2f5a7a", focus=640))

# ---------------- OATES ----------------
ch("MARCH 17, 1912  ·  OATES", "March 17: Oates")
sc("Lawrence Oates, the cavalry officer, has badly frozen feet. He knows he's slowing the others down.",
   V("ice", [OATES(640, 650, 1.1, face="sad")], time="grey", fx=["snow"], focus=640))
sc("It's his thirty-second birthday, and a blizzard is blowing.",
   V("ice", [I("tent", x=640, y=640, s=1.2)], time="grey", storm=2, fx=["snow", "wind"], badge=["MARCH 17, 1912", "BLIZZARD"], focus=640))
sc("He says, I am just going outside, and may be some time. He walks out into the storm, and is never seen again.",
   V("ice", [I("tent", x=420, y=640, s=1), OATES(820, 650, 1, face="calm", pose="walk")], time="grey", storm=2, fx=["snow", "wind"], bubble={"text": "I MAY BE SOME TIME", "x": 820, "y": 210}, focus=680))
sc("Now three. Scott, Wilson and Bowers keep going. On the sledge, thirty-five pounds of rocks and fossils from the glacier. They won't leave them.",
   V("ice", HAUL(640, 650, .95, [SCOTT, WILSON, BOWERS]) + [R(ROCKS, 360, 560, 1), R(FERN, 360, 540, 1)], time="grey", fx=["snow"], focus=600))
sc("Around March nineteenth, they put up their tent for the last time. They're just eleven miles from One Ton Depot.",
   V("plain", [I("text", text="11 MILES", fs=140, y=320, at=.3), I("text", text="FROM FOOD", fs=70, y=450, c="#e8c14a", at="@One")], color="#1e2a3a", badge=["MARCH 1912", "LAST CAMP"], focus=640))
sc("The depot that was built thirty miles short. Then the blizzard comes, and for days they can't move.",
   V("ice", [I("tent", x=640, y=640, s=1.1)], time="night", storm=3, fx=["snow", "wind"], focus=640))
sc("Scott writes letters. To his wife, to the families of his men, and to the public.",
   V("ice", [SCOTT(640, 650, 1.1, face="sad", pose="write")], time="night", focus=640))
sc("His last diary entry is dated March twenty-ninth. It seems a pity, but I do not think I can write more.",
   V("plain", [I("paper", x=640, y=360, title="MARCH 29, 1912", sub="I DO NOT THINK I CAN WRITE MORE", fs=32, at=.3, s=1.3)], color="#1e2a3a", focus=640))

# ---------------- FOUND ----------------
ch("NOV 12, 1912  ·  FOUND", "November 1912: Found")
sc("That same March, Amundsen sends a telegram from Tasmania. The world learns Norway won. Nobody knows where Scott is.",
   V("plain", [I("paper", x=640, y=360, title="NORWAY WINS", sub="AMUNDSEN AT THE SOUTH POLE", fs=38, at=.3, s=1.2)], color="#2a2a30", badge=["MARCH 1912", "HOBART"], focus=640))
sc("A second winter passes. In late October, a search party heads south. You go with them, and so does Tom Crean.",
   V("ice", [CREAN(420, 650, 1, face="stern", pose="walk"), YOUB(640, 650, 1, face="stern", pose="walk"), GRAN(860, 650, 1, face="stern", pose="walk")], time="day", badge=["OCT 1912", "CAPE EVANS"], focus=640))
sc("November twelfth. Charles Wright, a young physicist, spots something. The top of a tent, almost buried in the snow.",
   V("ice", [WRIGHT(420, 650, 1.05, face="shock", pose="point"), I("raw", svg='<path d="M800 600 Q860 560 920 600Z" fill="#6a6a62" stroke="#1a1a1a" stroke-width="4"/><path d="M620 604 Q860 580 1100 606" stroke="#f4fafc" stroke-width="12" fill="none"/>')], time="grey", badge=["NOV 12, 1912", "THE BARRIER"], focus=640))
sc("Inside are Scott, Wilson and Bowers. And their diaries, their letters, the rocks, and Amundsen's letter to the King of Norway.",
   V("ice", [I("tent", x=420, y=640, s=1), I("paper", x=860, y=330, title="DIARIES", sub="LETTERS", fs=50, at=.8, s=.8)], time="grey", focus=640))
sc("The searchers build a tall snow cairn over the tent, with a cross made from skis on top.",
   V("ice", [R(SNOWCAIRN, 640, 640, 1.1), CREAN(1000, 650, .9, face="sad")], time="dusk", focus=640))
sc("Tryggve Gran takes Scott's skis for the walk back, so that at least Scott's skis finish the journey.",
   V("ice", [GRAN(640, 650, 1.1, face="sad", pose="walk")], time="dusk", fx=["snow"], focus=640))
sc("Of Oates, they find only his sleeping bag. Near the spot, they leave a note for a very gallant gentleman.",
   V("ice", [I("paper", x=640, y=340, title="A VERY GALLANT", sub="GENTLEMAN", fs=32, at=.4, s=1.1)], time="grey", fx=["snow"], focus=640))
sc("In February 1913, the world finally hears. Britain is stunned, and Scott becomes a national hero.",
   V("plain", [I("paper", x=640, y=360, title="CAPT. SCOTT", sub="LOST IN THE ANTARCTIC", fs=40, at=.3, s=1.2)], color="#2a2a30", badge=["FEB 1913", "LONDON"], focus=640))

# ---------------- ANSWER ----------------
ch("THE ANSWER  ·  WOULD YOU HAVE SURVIVED?", "Would you have survived?")
sc("So, would you have survived? If you'd been a Norwegian, yes. All five of Amundsen's men came home.",
   V("ice", [NOR(400, 650, 1, face="happy", pose="cheer"), AMUN(640, 650, 1.05, face="happy"), NOR(880, 650, 1, face="happy", pose="cheer", c="#3a4a5a")], time="day", badge=["1911-1912", "THE ANSWER"], focus=640))
sc("They had dogs, skis, and fur clothes copied from Arctic peoples. Flagged depots, and a shorter route.",
   V("ice", [I("dog", x=360, y=650, s=.7), R(FLAGLINE(9, "#ba0c2f"), 640, 520, .8), AMUN(860, 650, 1, face="happy", pose="point")], time="day", focus=640))
sc("Scott's men pulled by hand, through record cold, with leaking fuel and a depot built too short. Historians still argue how much was bad luck, and how much was bad planning.",
   V("ice", HAUL(640, 650, .9, [SCOTT, WILSON, BOWERS]), time="grey", fx=["snow"], focus=640))
sc("And you? Sent back at the glacier, you lived. Every man in the support teams came home, including Teddy Evans, Lashly and Crean.",
   V("ice", [TEDDY(380, 650, 1, face="happy"), YOUB(640, 650, 1.05, face="happy"), CREAN(900, 650, 1, face="happy")], time="day", focus=640))
sc("Crean later sailed with Shackleton on the Endurance, and survived that too. He died at home in Ireland, at sixty-one.",
   V("sea", [CREAN(640, 650, 1.1, face="happy")], time="day", horizon=440, badge=["1914-1916", "ENDURANCE"], focus=640))
sc("And that small black flag? It told five men they had lost. Amundsen's tent is still out there, buried deep under the ice of the Pole.",
   V("ice", [R(BLACKFLAG, 640, 620, 1.3)], time="dusk", fx=["snow"], badge=["TODAY", "SOUTH POLE"], focus=640))
sc("Which would you choose? Ponies or dogs? Go on to the Pole, or turn back? Tell me in the comments. And subscribe, for a new true story every day.",
   V("ice", [YOUB(640, 650, 1.1, face="look")], time="dusk", bubble={"text": "PONIES?", "x": 540, "y": 150}, bubble2={"text": "DOGS?", "x": 760, "y": 290, "at": 2.4, "tail": "right"}, badge=["1911", "YOUR CHOICE"], focus=640))

# ---------- assemble ----------
def fix_from(v):
    for it in v["items"]:
        if "from_" in it: it["from"] = it.pop("from_")
        if it.get("waterY", 0) is None: it.pop("waterY")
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
BIG = lambda txt, sub=None, bg="ice", **kw: V(bg, [I("text", text=txt, fs=96, y=300, at=0)] + ([I("text", text=sub, fs=56, y=410, c="#fff", at=0)] if sub else []), time="grey", fx=["snow"], focus=640, **kw)
shorts = [
 # 0 cut: POV "you + exact number" (11 miles)
 {"label": "11 MILES", "footer": FS, "rate": "+0%", "title": "You're 11 Miles From Food on the Way Back From the South Pole #Shorts",
  "description": "March 1912: Captain Scott's team pitches its tent just 11 miles from a depot full of food, on the way back from the South Pole. Then a blizzard hits. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #SouthPole #Antarctica #Shorts" + SUB,
  "blocks": [B("they can't move.", v=V("ice", [I("tent", x=640, y=640, s=1), I("text", text="11 MILES", fs=54, y=200, at=0, c="#e8c14a"), I("text", text="FROM FOOD", fs=40, y=280, at=0, c="#fff")], time="night", storm=2, fx=["snow", "wind"], focus=640)),
             B("1912. You're walking back from the South Pole with Captain Scott. You lost the race. Now you're racing the cold.", "They take a photograph of themselves"),
             B("Your fuel cans have leaked, and it's forty below, day after day.", "At their depots, the fuel cans"),
             B("Edgar Evans and Lawrence Oates are already gone. Three of you are left, pulling the sledge.", "Now three. Scott, Wilson and Bowers"),
             B("Then you see it on the map. One Ton Depot, full of food. Just eleven miles away.", "Around March nineteenth"),
             B("You pitch the tent for the night. And a blizzard hits. For days,", "The depot that was built thirty miles short")]},
 # 1 cut: POV choice (sent back)
 {"label": "TURN BACK", "footer": FS, "rate": "-2%", "title": "You're 150 Miles From the South Pole. Scott Says Turn Back #Shorts",
  "description": "January 4, 1912: 150 miles from the South Pole, Captain Scott sends his last support team back to base and takes five men to the Pole. Would you beg to go on? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #SouthPole #Antarctica #Shorts" + SUB,
  "blocks": [B("go on, or turn back?", v=V("ice", [SCOTT(640, 650, 1.15, face="stern", pose="point"), I("text", text="150 MILES", fs=50, y=150, at=0, c="#e8c14a")], time="day", fx=["snow"], focus=640)),
             B("1912, Antarctica. You've hauled a sledge for two months. The South Pole is a hundred and fifty miles away.", "Each man hauls about two hundred pounds"),
             B("Captain Scott picks five men for the final push. The rest must walk eight hundred miles home.", "Scott had planned four men"),
             B("Tom Crean is sent back. Scott writes: poor old Crean wept.", "Tom Crean is a tough Irish sailor"),
             B("The five who went on reached the Pole, and never came home. Every man sent back lived. So, would you", "The five walk away to the south")]},
 # 2 cut: strange object (black flag)
 {"label": "BLACK FLAG", "footer": FS, "title": "This Black Flag Told Captain Scott He'd Lost the South Pole #Shorts",
  "description": "January 16, 1912: near the South Pole, Henry Bowers spotted a black flag tied to a sledge runner. Captain Scott's team had lost the race to Roald Amundsen. Full story: {LONG_URL}" + TAIL + "\n\n#History #SouthPole #Antarctica #Shorts" + SUB,
  "blocks": [B("was flapping in the wind.", v=V("ice", [R(BLACKFLAG, 590, 620, 1.4)], time="day", fx=["wind"], focus=640)),
             B("January 1912. Captain Scott's team has hauled heavy sledges across Antarctica for eleven weeks, to be the first at the South Pole.", "Each man hauls about two hundred pounds"),
             B("Then Henry Bowers, the one with the sharpest eyes, sees something ahead.", "January sixteenth. Henry Bowers"),
             B("All around it, ski tracks and the paw prints of dogs. The Norwegians got there a month earlier.", "All around it, sledge tracks"),
             B("Scott wrote: Great God! This is an awful place. All because a small black flag", "The next day, they reach the Pole")]},
 # 3 standalone inserted here
 # 4 cut: parallel person (Crean)
 {"label": "3 BISCUITS", "footer": FS, "rate": "+4%", "title": "3 Biscuits and 18 Hours: The Sailor Who Walked Alone Across Antarctica's Ice #Shorts",
  "description": "February 1912: Tom Crean, sent back from Captain Scott's South Pole team, walked about 35 miles alone in 18 hours with three biscuits and two sticks of chocolate to save his officer's life. Full story: {LONG_URL}" + TAIL + " Sources: Scott Polar Research Institute; coolantarctica.com.\n\n#History #Antarctica #TomCrean #Shorts" + SUB,
  "blocks": [B("three biscuits.", v=V("plain", [R(BISC, 660, 420, .45), I("text", text="3 BISCUITS", fs=50, y=200, at=0, c="#e8c14a")], color="#2a2a30", focus=640)),
             B("1912, Antarctica. Tom Crean, an Irish sailor, is walking back from Captain Scott's South Pole team.", "January fourth, 1912. About a hundred and fifty miles"),
             B("His officer, Teddy Evans, has scurvy and can't walk. Crean and Lashly pull him on a sledge, for days.", "Crean and Lashly put him on the sledge"),
             B("Thirty-five miles from help, they stop. Crean goes alone. Eighteen hours, as a blizzard builds behind him.", "He walks for eighteen hours"),
             B("He made it, and Evans lived. No tent, no sleeping bag. Just two sticks of chocolate, and", "Atkinson takes the dogs out")]},
 # 5 cut: famous anchor + discovery (Amundsen's tent)
 {"label": "POLHEIM", "footer": FS, "rate": "+4%", "title": "Found at the South Pole: A Norwegian Tent With a Letter for a King #Shorts",
  "description": "January 1912: Captain Scott's team reached the South Pole and found Roald Amundsen's tent, with a letter for the King of Norway and a note asking Scott to deliver it. Full story: {LONG_URL}" + TAIL + "\n\n#History #SouthPole #Amundsen #Shorts" + SUB,
  "blocks": [B("a letter for a king.", v=V("ice", [R(POLHEIM, 640, 640, 1.3), I("text", text="TO THE KING", fs=42, y=150, at=0, c="#e8c14a")], time="day", fx=["snow"], focus=640)),
             B("December fourteenth, 1911. Roald Amundsen and four Norwegians are the first people ever to reach the South Pole.", "All five men grip the Norwegian flag"),
             B("Before leaving, they put up a small tent. Inside, a note for their rival, Captain Scott. Please deliver this letter to Norway's king.", "Before leaving, they put up a small tent"),
             B("Just in case the Norwegians don't make it home. A month later, Scott's team finds the tent.", "Nearby stands Amundsen's tent"),
             B("Scott never made it home. But in his tent, the searchers found it. Amundsen's letter, still waiting to be delivered,", "Inside are Scott, Wilson and Bowers")]},
]

EP = {
 "slug": "south-pole-1911",
 "title": "The Race to the South Pole, 1911",
 "title_yt": "The Race to the South Pole, 1911: Would You Have Survived?",
 "description": "December 14, 1911: Roald Amundsen and four Norwegians become the first people to reach the South Pole. Hundreds of miles behind them, Captain Robert Falcon Scott's British team is hauling its sledges by hand, and doesn't know it has already lost. Step by step, from the telegram that started the race to the black flag at the Pole, Tom Crean's 18-hour walk alone across the ice, and the tent found eleven miles from One Ton Depot: what would you have done, and would you have survived?\n\n{CHAPTERS}\n\nSources: Royal Museums Greenwich, \"The race to the South Pole\"; HISTORY, \"The Treacherous Race to the South Pole\"; Scott Polar Research Institute, Thomas Crean biography; coolantarctica.com, \"Thomas Crean (1877-1938)\"; Smithsonian Magazine on the November 1912 search party; Norwegian Polar Institute, South Pole 2011 diary (\"The Butcher\"); Wikipedia, \"Polheim\"; Robert Falcon Scott's journals.\n\nSources differ on some details (the date Scott reached the Pole is given as 17 or 18 January 1912, and Crean's walk as 30 to 35 miles), and historians still debate how much of the British tragedy was bad luck and how much was planning. The main character is fictional; the expeditions and the named people are real. Animated story, with AI-assisted narration, based on historical accounts.\n\n#History #POV #SouthPole",
 "tags": ["south pole", "race to the south pole", "amundsen", "roald amundsen", "captain scott", "robert falcon scott", "terra nova expedition", "tom crean", "antarctica", "1911", "survival story", "would you survive", "history", "pov history", "animated history"],
 "voice": "en-US-AndrewMultilingualNeural",
 "thumb_text": "SOUTH POLE\nBLACK FLAG",
 "thumb_scene": None,
 "thumb_t": 0.05, "thumb_dx": 0,
 "title_card": {"after_scene": 5, "lines": ["THE RACE TO THE SOUTH POLE", "WOULD YOU HAVE SURVIVED?"]},
 "style": "cartoon",
 "chapters": chapters, "shorts": shorts,
}
EP["thumb_scene"] = find("A small black flag, tied to a sledge runner")
if __name__ == "__main__":
    STAND = os.path.join(os.path.dirname(os.path.abspath(__file__)), "2026-12-14-south-pole-standalone.py")
    if os.path.exists(STAND):
        ns = {"V": V, "P": P, "I": I, "R": R, "B": B, "FS": FS, "TAIL": TAIL, "SUB": SUB, "K": K, "at": at, "lk": lk, "SHIP": SHIP, "HUT": HUT, "SLEDGE": SLEDGE, "YOU": YOU, "WILSON": WILSON, "SCOTT": SCOTT}
        exec(open(STAND).read(), ns)
        shorts.insert(3, ns["ST1"])
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    words = sum(len(s["text"].split()) for s in ALL)
    print("scenes", n, "words", words)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

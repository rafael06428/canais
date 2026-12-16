# Standalone Short for 2026-12-16: Lascaux cave, found by four teenagers in September 1940.
# Sources: French Ministry of Culture, archeologie.culture.gouv.fr/lascaux/en/discovery; World History Encyclopedia "Lascaux Cave";
# Euronews Culture Re-View (12 Sep 2023). The dog Robot is part of the story as often told: narrated as "the story goes".
# Formula copied (insights 12-13 rule 3): discovery "Found by [ordinary people]: [famous thing] lost for [N] years".
def ANIMAL(c="#2a1a12", bull=False):
    if bull:
        return (f'<g fill="{c}" stroke="none"><ellipse cx="0" cy="0" rx="120" ry="48"/><path d="M90 -30 Q140 -70 170 -50 L176 -24 Q150 -20 120 10Z"/>'
                f'<path d="M150 -60 Q160 -110 200 -110 M160 -58 Q190 -90 220 -80" stroke="{c}" stroke-width="9" fill="none"/>'
                f'<path d="M-80 30 L-90 100 M-40 36 L-44 100 M50 36 L56 100 M90 30 L100 100" stroke="{c}" stroke-width="16"/></g>')
    return (f'<g fill="{c}" stroke="none"><ellipse cx="0" cy="0" rx="90" ry="38"/><path d="M66 -22 Q108 -74 138 -62 L148 -40 Q118 -40 92 4Z"/>'
            f'<path d="M-90 -10 Q-120 0 -128 40" stroke="{c}" stroke-width="10" fill="none"/>'
            f'<path d="M-60 22 L-70 84 M-30 26 L-35 84 M40 26 L45 84 M65 22 L75 84" stroke="{c}" stroke-width="12"/></g>')
CAVE = ('<rect width="1280" height="720" fill="#2a1e16"/><path d="M-20 120 Q300 40 640 70 Q980 40 1300 130 L1300 560 Q960 620 640 600 Q300 620 -20 560Z" fill="#c8a878" stroke="#1a1a1a" stroke-width="6"/>'
        '<path d="M80 200 Q300 150 520 190 M700 170 Q950 140 1180 210" stroke="#b8946a" stroke-width="8" fill="none"/>'
        + at(ANIMAL("#b8322a", True), 330, 300, 1) + at(ANIMAL("#2a1a12"), 760, 260, 1) + at(ANIMAL("#8a4a22"), 1040, 380, .8) + at(ANIMAL("#2a1a12", True), 600, 430, .7)
        + '<rect y="600" width="1280" height="120" fill="#3a2a1e"/>')
HOLE = '<ellipse cx="0" cy="0" rx="90" ry="40" fill="#1a1410" stroke="#1a1a1a" stroke-width="5"/><path d="M-120 10 Q-60 -40 0 -46 Q70 -40 120 10" stroke="#5a4a2a" stroke-width="10" fill="none"/>'
BOY = lambda x, y=640, s=.85, c="#5a4a3a", hair="#3a2a1c", **kw: P("modern", x, y, s, look={"coat": c, "hair": hair}, **kw)
DOGL = lambda x, y=650, s=.6, **kw: I("dog", x=x, y=y, s=s, c="#e8e0d0", **kw)
TEACHER = lambda x, y=640, s=1, **kw: P("prof", x, y, s, look={"coat": "#3a3a42", "hair": "#6a6a6a"}, **kw)
FR = lambda its, **kw: V("fields", [I("tree", x=180, y=600, s=1.1), I("tree", x=1120, y=600, s=1)] + its, **kw)
ST1 = {"label": "LASCAUX", "footer": FS, "rate": "+6%", "style": "cartoon",
  "title": "Found by 4 Teenagers: A Cave Painted 17,000 Years Ago #Shorts",
  "description": "September 1940: four teenagers in the south of France slid down a hole on a wooded hill and found Lascaux, a cave covered in paintings about 17,000 years old. Newest long video: {LONG_URL}\n\nAnimated story based on historical accounts. Sources: French Ministry of Culture (archeologie.culture.gouv.fr/lascaux); World History Encyclopedia.\n\n#History #Lascaux #Archaeology #Shorts" + SUB,
  "blocks": [
   B("about seventeen thousand years old.", v=V("plain", [R(CAVE), I("text", text="17,000 YEARS", fs=42, y=140, at=0, c="#e8c14a")], color="#2a1e16", focus=640)),
   B("1940, southern France. A teenager, Marcel Ravidat, finds a hole on a wooded hill. The story goes, his dog found it first.",
     v=FR([R(HOLE, 680, 620, .7), BOY(530, 650, .9, face="look", pose="point"), DOGL(790, s=.45)], time="day", badge=["SEPT 1940", "MONTIGNAC, FRANCE"], focus=640)),
   B("He comes back with three friends. They widen it, and slide down into the dark.",
     v=FR([R(HOLE, 640, 620, .7), BOY(530, 650, .85, face="happy"), BOY(760, 650, .8, c="#3a4a6a", hair="#6b4a2a", face="worry")], time="dusk", focus=640)),
   B("By lamplight, they see them. Horses, bulls and deer, painted across the walls, some longer than a car.",
     v=V("plain", [R(CAVE), BOY(860, 650, .8, face="shock"), I("lantern", x=770, y=520, s=1)], color="#2a1e16", focus=760)),
   B("Experts come running. It's Lascaux, one of the greatest painted caves ever found.",
     v=V("plain", [R(CAVE), TEACHER(560, 650, 1, face="shock"), BOY(750, 650, .8, c="#3a4a6a", hair="#6b4a2a", face="happy")], color="#2a1e16", focus=640)),
   B("Four boys had walked into an art gallery", v=V("plain", [R(CAVE)], color="#2a1e16", focus=640))]}

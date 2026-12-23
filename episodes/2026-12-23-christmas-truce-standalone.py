# Standalone Short for 2026-12-23: "Silent Night" was first performed with a guitar, after Christmas Eve Mass, Oberndorf, Austria, 24 December 1818.
# Sources: Smithsonian Magazine, "A Brief History of 'Silent Night'" (2018); Wikipedia, "Silent Night" (Nikolauskirche, flooding possibly damaged the organ,
# Gruber = schoolmaster/organist in Arnsdorf, Mauracher, Rainer family, ~300 languages, UNESCO 2011); History Today, "The First Performance of 'Silent Night'".
# Formula: analyst 2026-12-20 rule 2 ("[ordinary object] did [impossible job]"); ties to the long (the Germans sang it in the trenches in 1914).
GUITAR = ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-22" y="-330" width="44" height="250" fill="#6b4226"/><rect x="-34" y="-390" width="68" height="70" rx="10" fill="#4a2e1a"/>'
          + ''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#c9a54a" stroke-width="3"/>' for x, y in ((-44, -376), (-44, -354), (-44, -332), (44, -376), (44, -354), (44, -332)))
          + '<path d="M0 -90 C-120 -100 -130 0 -80 30 C-150 80 -120 200 0 200 C120 200 150 80 80 30 C130 0 120 -100 0 -90Z" fill="#c98a3a"/><circle cx="0" cy="20" r="38" fill="#2a1a10"/><rect x="-46" y="110" width="92" height="20" fill="#4a2e1a"/></g>'
          + ''.join(f'<path d="M{x} -386 L{x} 120" stroke="#e8e0c8" stroke-width="2"/>' for x in (-15, -9, -3, 3, 9, 15)))
ORGAN = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-240" y="-60" width="480" height="200" fill="#7a5232"/>' + ''.join(f'<rect x="{-220 + i * 40}" y="{-300 + abs(i - 5) * 22}" width="30" height="{240 - abs(i - 5) * 22}" rx="12" fill="#c9ced4"/>' for i in range(11))
         + '<rect x="-200" y="20" width="400" height="34" fill="#f3efe6"/>' + ''.join(f'<path d="M{-200 + i * 25} 20 L{-200 + i * 25} 54" stroke-width="3"/>' for i in range(1, 16)) + '</g>')
CHURCHX = ('<rect x="-60" y="-60" width="1400" height="840" fill="#2a3450"/>' + ''.join(f'<circle cx="{(i * 211) % 1280}" cy="{30 + (i * 89) % 220}" r="{2 + i % 3}" fill="#f3efe6"/>' for i in range(16))
           + '<path d="M-20 560 Q640 530 1300 560 L1300 760 L-20 760Z" fill="#eef4f7" stroke="#1a1a1a" stroke-width="4"/>'
           + '<g stroke="#1a1a1a" stroke-width="6"><rect x="460" y="300" width="360" height="270" fill="#e8dcc0"/><path d="M440 310 L640 170 L840 310Z" fill="#8a3a2a"/><rect x="760" y="120" width="70" height="200" fill="#e8dcc0"/><path d="M750 130 L795 40 L840 130Z" fill="#3a4a3a"/>'
           + '<path d="M600 570 L600 470 Q640 430 680 470 L680 570Z" fill="#6b4226"/><rect x="500" y="380" width="50" height="70" rx="20" fill="#ffd86a"/><rect x="730" y="380" width="50" height="70" rx="20" fill="#ffd86a"/></g>')
FLOODW = '<path d="M-20 600 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 L1300 760 L-20 760Z" fill="#5f7f8c" opacity=".9" stroke="#d6eef8" stroke-width="4"/>'
PRIEST = mk("modern", {"coat": "#1e1e22", "hair": "#5a3a22", "bands": 1, "long": 1})
TEACH = mk("modern", {"coat": "#4a5a6a", "hair": "#8a6a4a", "beard": 1})
VILL = mk("modern", {"coat": "#6a4a3a", "hair": "#b8864a"})
ST1 = {"label": "GUITAR", "footer": FS, "rate": "+7%", "style": "cartoon",
  "title": "A Village Guitar Gave the World Its Most Famous Christmas Song #Shorts",
  "description": "Oberndorf, Austria, Christmas Eve 1818: a young priest and a schoolteacher sang a new carol with just a guitar. It was Silent Night. Newest long video: {LONG_URL}\n\nAnimated story based on historical accounts. Sources: Smithsonian Magazine (2018); History Today; Silent Night Association.\n\n#History #SilentNight #Christmas #Shorts" + SUB,
  "blocks": [
   B("a guitar.", v=PLAIN([R(GUITAR, 640, 400, .72), SO("1 GUITAR", y=150, fs=54)], "#2a3450", focus=640)),
   B("Christmas Eve, 1818. A village in Austria. The river has flooded, and the church organ may not work.",
     v=PLAIN([R(CHURCHX), R(FLOODW)], "#2a3450", badge=["DEC 24, 1818", "OBERNDORF"], focus=640)),
   B("So the young priest, Joseph Mohr, asks the schoolteacher to put his poem to music, for a guitar.",
     v=V("church", [PRIEST(540, 655, 1.15, face="happy", pose="point"), TEACH(760, 655, 1.15, face="look", flip=True), R(ORGAN, 1120, 600, .45)], time="night", bubble={"text": "FOR GUITAR?", "x": 500, "y": 150, "at": 2.2}, focus=640)),
   B("Franz Gruber writes the tune in a few hours. That night, after Mass, they sing it. Two voices, one guitar.",
     v=V("church", [PRIEST(540, 655, 1.15, face="happy"), R(GUITAR, 560, 560, .26), TEACH(760, 655, 1.15, face="happy")], time="night", bubble={"text": "STILLE NACHT", "x": 640, "y": 150, "at": 2.6}, focus=640)),
   B("Travelling singers carry it across Europe and to America. Today it's sung in about three hundred languages.",
     v=PLAIN([T("SILENT NIGHT", fs=56, y=290, at=.2), T("300 LANGUAGES", fs=48, y=400, at=3.2, c="#7ad08a")], "#22303a", focus=640)),
   B("The world's most famous Christmas song. And it all started with",
     v=PLAIN([R(GUITAR, 640, 400, .72)], "#2a3450", focus=640))]}

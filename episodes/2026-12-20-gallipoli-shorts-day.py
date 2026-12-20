# Shorts day 2026-12-20: 5 new cuts from the Gallipoli long (2026-12-19) + 1 standalone (George L. Newman wreck, Green Bay, found by a father and daughter in 2023).
# Reuses the 12-19 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-20-gallipoli-shorts-day.py /home/claude/ep
# Paton's ten-minute wait and 4:10 AM; stores fire: Anzac Portal (DVA), "Evacuation from Gallipoli 1915". Flour and sugar lines, the same men landing again, extra fires:
# The Strategist (ASPI), "Twelve days at Anzac". Scurry: AWM case study; Wikipedia "William Scurry" (see the 12-19 builder).
# Kitchener poster -> Uncle Sam: National WWI Museum, "Uncle Sam: We Want You" (Flagg took the pose from Leete's 1914 poster); Library of Congress (4 million copies, 1917-18).
# Standalone: wisconsinshipwrecks.org "G.L. Newman (1855)"; NPR (18 Dec 2023); Smithsonian Magazine; FOX Weather (8-10 ft deep). The girl's age is given as 5 or 6: don't state it.
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, TAIL, SUB, TAGS, at, lk, SO, PLAIN, mk = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "TAIL", "SUB", "TAGS", "at", "lk", "SO", "PLAIN", "mk"))
YOU, MATE, MATE2, SCU, WHITE, KITCH, PAT, TURK = (G[k] for k in ("YOU", "MATE", "MATE2", "SCU", "WHITE", "KITCH", "PAT", "TURK"))
CLOCK, BARGE, TWOTINS, MODEL, MEDAL, SEAV, CO, TR, D9 = (G[k] for k in ("CLOCK", "BARGE", "TWOTINS", "MODEL", "MEDAL", "SEAV", "CO", "TR", "D9"))

def SACK(lab, c="#e9dfc6"):
    return (f'<g stroke="#1a1a1a" stroke-width="5"><path d="M-84 0 Q-104 -90 -70 -168 L70 -168 Q104 -90 84 0 Q0 18 -84 0Z" fill="{c}"/><path d="M-70 -168 Q-92 -206 -58 -212 Q0 -190 58 -212 Q92 -206 70 -168Z" fill="{c}"/><path d="M-72 -168 L72 -168" stroke="#8a6a44" stroke-width="9"/></g>'
            f'<text y="-74" text-anchor="middle" font-size="42" font-weight="900" fill="#8a2a22">{lab}</text>')
PILE = '<path d="M-250 20 Q-150 -26 -60 -14 Q0 -50 70 -16 Q170 -28 250 20Z" fill="#fbf8f0" stroke="#1a1a1a" stroke-width="5"/>'
# a hand pointing straight at the viewer
HAND = ('<g stroke="#1a1a1a" stroke-width="7" stroke-linejoin="round"><path d="M40 80 L210 300 L90 360 L-60 140Z" fill="#26407a"/><path d="M36 60 L104 146 L10 206 L-58 122Z" fill="#f3efe6"/>'
        '<path d="M-70 -96 Q-160 -170 -118 -206 Q-70 -226 -14 -116Z" fill="#f2c9a0"/><rect x="-100" y="-120" width="200" height="220" rx="84" fill="#f2c9a0"/>'
        '<rect x="22" y="-96" width="112" height="56" rx="28" fill="#f2c9a0"/><rect x="30" y="-40" width="106" height="54" rx="27" fill="#f2c9a0"/><rect x="20" y="14" width="100" height="50" rx="25" fill="#f2c9a0"/>'
        '<circle cx="-44" cy="-12" r="74" fill="#f7d6b2"/><path d="M-80 -56 Q-44 -92 -8 -56 Q-14 -30 -44 -28 Q-74 -30 -80 -56Z" fill="#fdf1e4" stroke-width="5"/></g>')
# open hand with the index finger bandaged
BHAND = ('<g stroke="#1a1a1a" stroke-width="7"><path d="M-70 170 L-74 250 L66 250 L62 170Z" fill="#8a8a5c"/><path d="M-96 -10 Q-120 -190 -84 -196 Q-52 -196 -52 -30 Q-46 -236 -10 -236 Q26 -236 20 -30 L22 -20 Q104 -10 92 70 Q84 180 -4 184 Q-100 180 -96 -10Z" fill="#f2c9a0"/>'
         '<path d="M86 40 Q128 -40 160 -24 Q184 -4 120 96 Q104 130 82 140" fill="#f2c9a0"/><rect x="22" y="-96" width="60" height="104" rx="26" fill="#fbf8f0"/><path d="M24 -62 L80 -78 M24 -34 L80 -50 M24 -8 L80 -24" stroke="#c9c2b0" stroke-width="5"/></g>')
def POSTER(head): return f'<g stroke="#1a1a1a" stroke-width="6"><rect x="-190" y="-260" width="380" height="520" fill="#f0e2bc"/><rect x="-172" y="-242" width="344" height="484" fill="none" stroke="#8a2a22" stroke-width="6"/></g><text y="-178" text-anchor="middle" font-size="46" font-weight="900" fill="#8a2a22">{head}</text>'
SAM = mk("easton", {"coat": "#26407a", "hat": "top", "hatc": "#e8e4da", "hair": "#e8e4da", "beard": 1, "bow": "#b8322a"})
CREAM = "#d9c9a0"

cuts = [
 # A: "you must choose" + deadline
 {"label": "10 MINUTES", "footer": FS, "rate": "+6%", "kind": "cut", "title": "You Have 10 Minutes Before the Last Boat Leaves Gallipoli #Shorts",
  "description": "Anzac Cove, December 20, 1915, 4:00 AM: the trenches are empty and the last boat is ready. Do you leave now, or wait for anyone still up there? Colonel John Paton waited ten minutes. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("ten more minutes.", v=SEAV([R(CLOCK(4, 0), 640, 400, 1.15), SO("10 MINUTES", y=190, fs=46)], ships=0, pier=False, focus=640)),
             B("Gallipoli, December 1915. It's four in the morning, and you're on the last boat off the beach.", "You step onto a pier", fx=820),
             B("Two weeks ago, forty-one thousand men were here. Now, every trench is empty. You think.", "You look back, once", fx=700),
             B("Because one soldier's already turned up late. He'd been asleep, and nobody woke him.", "He wakes up, and it's silent"),
             B("What if there's another one? Leave now, and stay safe? Or wait, and risk everyone?",
               v=SEAV([YOU(640, 660, 1.2, face="worry")], ships=0, bubble={"text": "LEAVE NOW?", "x": 590, "y": 170}, bubble2={"text": "WAIT?", "x": 740, "y": 290, "at": 3, "tail": "right"}, focus=640)),
             B("Colonel John Paton looks at his watch. He's in charge of the last men on the beach.",
               v=SEAV([PAT(640, 660, 1.2, face="stern")], ships=0, focus=640)),
             B("He could go right now. Instead, he gives them", "Nobody comes. At ten past four")]},
 # B: copies the 12-19 cricket Short (756 views): "They [strange trick] to hide N men leaving", with a choice
 {"label": "THE SAME MEN", "footer": FS, "rate": "+8%", "kind": "cut", "title": "They Landed the Same Soldiers Over and Over to Hide 36,000 Men Leaving #Shorts",
  "description": "Gallipoli, December 1915: every night, boats took soldiers away in secret. Every day, the same few men landed on the beach again, so the enemy would think an army was arriving. Full story: {LONG_URL}" + TAIL + " Source: The Strategist (ASPI), Twelve days at Anzac." + TAGS + SUB,
  "copied_formula": "12-19 cricket Short (756 views in its first hours): 'They [strange trick] to Hide 36,000 Men Leaving'",
  "blocks": [B("the same men, over and over.", v=SEAV([R(BARGE(5), 640, 470, .62), SO("SAME MEN", y=200, fs=50)], time="day", ships=1, pier=False, focus=640)),
             B("Gallipoli, December 1915. Thirty-six thousand soldiers have to sneak away, and the enemy's watching from the hills.", "Your whole world"),
             B("You're in charge. Do you keep everybody hidden? Or do you put on a show?",
               v=CO([WHITE(640, 660, 1.2, face="worry")], bubble={"text": "HIDE?", "x": 540, "y": 170, "at": 1.2}, bubble2={"text": "FAKE IT?", "x": 712, "y": 290, "at": 3, "tail": "right"}, focus=640)),
             B("They put on a show. Every night, the boats take thousands of men away.", "And every night, after dark", fx=800),
             B("But in the daylight, a few of them land on the beach, like fresh troops. Then they sneak off, and do it again.",
               v=SEAV([MATE(510, 660, .95, face="happy", pose="walk", dx=40, dxDur=6), YOU(690, 660, .95, face="happy", pose="walk", dx=40, dxDur=6)], time="day", ships=1, bubble={"text": "AGAIN?", "x": 640, "y": 190, "at": 4.2}, focus=640)),
             B("From the hills, it looked like an army moving in. Really, the enemy was counting",
               v=CO([TURK(640, 660, 1.2, face="look")], bubble={"text": "41... 42... 43...", "x": 640, "y": 190}, focus=640))]},
 # C: strange object
 {"label": "FLOUR + SUGAR", "footer": FS, "rate": "+8%", "kind": "cut", "title": "A Trail of Flour and Sugar Led an Army Out of Gallipoli in the Dark #Shorts",
  "description": "Gallipoli, the night of December 19-20, 1915: white lines of flour and sugar marked the paths down to the boats, so the last ten thousand men could leave in silence. Full story: {LONG_URL}" + TAIL + " Source: The Strategist (ASPI), Twelve days at Anzac." + TAGS + SUB,
  "blocks": [B("flour and sugar.", v=PLAIN([R(PILE, 640, 470, .8), R(SACK("FLOUR"), 555, 460, .88), R(SACK("SUGAR", "#cfdbe4"), 725, 460, .88), SO("FLOUR + SUGAR", y=180, fs=34)], "#3a4a5a", focus=640)),
             B("Gallipoli, 1915. The last ten thousand soldiers have one night to reach the boats, without a sound.", "For hours, thousands", fx=760),
             B("But the paths down are steep, and twisting, and dark. One wrong turn, and you miss the last boat.",
               v=CO([YOU(640, 660, 1.1, face="worry")], time="night", bubble={"text": "WHICH WAY?", "x": 640, "y": 190, "at": 3.5}, focus=640)),
             B("You can't call for help. The enemy's right behind you.", "The enemy's so close"),
             B("So they use food. They pour thin white lines along the ground, all the way down.", v=CO([], time="night", trail=True, focus=660)),
             B("Boots wrapped in blankets, the men follow them to the sea.", "They've wrapped their boots", fx=680),
             B("By sunrise, the trenches are empty. A whole army got away, thanks to", "The paths are marked", fx=680)]},
 # D: parallel person
 {"label": "TRIGGER FINGER", "footer": FS, "rate": "+7%", "kind": "cut", "title": "He Taught a Rifle to Fire Itself. Then He Lost His Trigger Finger #Shorts",
  "description": "William Scurry, 20, made rifles fire by themselves at Gallipoli with tins and dripping water. In France, in 1916, a fuse went off while he was studying it. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("his trigger finger.", v=PLAIN([R(BHAND, 630, 410, .82), SO("1 FINGER", y=165, fs=46)], "#4a5a4a", focus=640)),
             B("1915. William Scurry's twenty. Back home, he builds tiny models for architects.", v=TR([SCU(570, 655, 1.15, face="happy"), R(MODEL, 760, 640, .8)], time="day", focus=640)),
             B("At Gallipoli, his army has to sneak away. But if the rifles go quiet, the enemy will know.", v=TR([YOU(640, 655, 1.15, face="worry")], bubble={"text": "TOO QUIET?", "x": 640, "y": 180, "at": 2.5}, focus=640)),
             B("So he hangs a tin from a trigger, and drips water into it, until it's heavy enough. Bang.", v=PLAIN([D9(fill0=.25, dripAt=.5, dur=7, at="@bang"), T("BANG!", fs=54, y=200, at="@bang")], "#8a6a42", focus=640)),
             B("He gets a medal, and they send him to France.", v=PLAIN([SCU(560, 665, 1.15, face="happy"), R(MEDAL, 745, 400, .95)], "#4a5a4a", focus=640)),
             B("There, a fuse goes off in front of him. He loses the sight in one eye.", "In 1916, he was studying"),
             B("The man who made a rifle fire without a finger had lost", "He couldn't build models")]},
 # E: famous anchor
 {"label": "I WANT YOU", "footer": FS, "rate": "+6%", "kind": "cut", "title": "Uncle Sam's Pointing Finger Was Copied From This British Lord #Shorts",
  "description": "The 1917 \"I Want You\" poster took its pose from a 1914 British poster of Lord Kitchener. In November 1915, the real Kitchener stood in the trenches at Gallipoli and told London to get the men out. Full story: {LONG_URL}" + TAIL + " Sources: National WWI Museum and Memorial; Library of Congress." + "\n\n#History #UncleSam #WW1 #Shorts" + SUB,
  "blocks": [B("that pointing finger.", v=PLAIN([R(HAND, 650, 425, .92), SO("I WANT YOU", y=180, fs=46)], "#b8a070", focus=640)),
             B("You know this poster. Uncle Sam, pointing right at you.", v=PLAIN([R(POSTER("I WANT YOU"), 640, 400, 1), SAM(640, 655, 1.2, face="stern", pose="point")], "#3a4a5a", badge=["1917", "UNITED STATES"], focus=640)),
             B("But in 1914, another poster did it first. Lord Kitchener, the face of the British Army.", v=PLAIN([R(POSTER("JOIN UP"), 640, 400, 1), KITCH(640, 655, 1.2, face="stern", pose="point")], "#4a3a32", badge=["1914", "BRITAIN"], focus=640)),
             B("A year later, he's standing in the trenches at Gallipoli. The attack's failed. Thousands of men are stuck.", v=TR([KITCH(560, 655, 1.15, face="stern"), YOU(760, 655, 1.05, face="worry")], time="day", badge=["NOV 1915", "GALLIPOLI"], focus=640)),
             B("The man who told everyone to join now tells London: get them out.", "Lord Kitchener himself"),
             B("A month later, they slip away at night.", "And every night, after dark", fx=800),
             B("Kitchener dies at sea in 1916.", v=SEAV([], ships=1, pier=False, storm=1, badge=["1916", "AT SEA"], focus=640)),
             B("And the next year, all over America, there it is again:", v=PLAIN([], "#b8a070"))]},
]

# ---------- standalone: the George L. Newman (1871), found on a fish finder by a father and his little girl (August 2023) ----------
TENT = ''.join(f'<path d="M0 10 Q{x*.4:.0f} {y*.2:.0f} {x*.7:.0f} {y*.75:.0f} T{x} {y}" fill="none" stroke="#ffb23e" stroke-width="{w}" stroke-linecap="round"/>' for x, y, w in [(-190, 70, 20), (-150, -60, 18), (-70, 110, 20), (70, 112, 20), (150, -56, 18), (190, 74, 20)])
def SONAR(inner, lab="32 FT"):
    return ('<g stroke="#1a1a1a" stroke-width="7"><rect x="-260" y="-190" width="520" height="380" rx="26" fill="#3a3f46"/><rect x="-228" y="-160" width="456" height="300" rx="8" fill="#0d2a3e"/></g>'
            + ''.join(f'<path d="M-224 {y} L224 {y}" stroke="#1d4a66" stroke-width="3"/>' for y in (-100, -40, 20, 80)) + '<path d="M-224 120 Q-120 104 -20 118 T224 110 L224 136 L-224 136Z" fill="#c97a2a"/>'
            + inner + f'<text x="-212" y="-120" font-size="30" font-weight="900" fill="#7ad08a">{lab}</text>' + ''.join(f'<circle cx="{x}" cy="166" r="9" fill="#8a929a" stroke="#1a1a1a" stroke-width="3"/>' for x in (-60, 0, 60)))
OCTO = '<g transform="translate(0,-6) scale(.84)">' + TENT + '<ellipse cy="-6" rx="58" ry="66" fill="#ffb23e"/></g>'
HULLS = '<g fill="none" stroke="#ffb23e" stroke-linecap="round"><path d="M-190 20 Q0 -78 190 20 Q0 100 -190 20Z" stroke-width="12"/>' + ''.join(f'<path d="M{x} {20-h} L{x} {20+h*.8:.0f}" stroke-width="8"/>' for x, h in [(-120, 28), (-70, 40), (-20, 46), (30, 46), (80, 38), (128, 26)]) + '<path d="M-190 20 L190 20" stroke-width="8"/></g>'
MOTORB = '<g stroke="#1a1a1a" stroke-width="5"><path d="M-260 -20 L290 -20 Q250 70 190 78 L-230 78Z" fill="#d8dee2"/><path d="M-250 18 L262 18" stroke="#b8322a" stroke-width="14"/><rect x="-300" y="-40" width="46" height="84" rx="8" fill="#3a3f46"/></g>'
ISLE = '<path d="M760 430 Q860 380 980 392 Q1100 376 1300 430Z" fill="#4a6a4a" stroke="#1a1a1a" stroke-width="4"/>'
SMOKE = ''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.5:.0f}" fill="#6a5a50" opacity=".62"/>' for x, y, r in [(150, 180, 260), (480, 130, 300), (820, 190, 290), (1130, 140, 270), (330, 330, 230), (980, 340, 250), (640, 270, 260)])
GLOWS = '<rect x="-60" y="300" width="1400" height="140" fill="#e8641f" opacity=".5"/>'
DAD = mk("modern", {"coat": "#3a5a7a", "hair": "#4a3626", "hat": "peak", "hatc": "#2f6a4a"})
GIRL = mk("woman42", {"coat": "#e0669a", "dress": "#e0669a", "hair": "#b8864a"})
KEEPER = mk("modern", {"coat": "#26324a", "hair": "#8a7a6a", "hat": "peak", "hatc": "#26324a", "beard": 1})
OLDS = mk("modern", {"coat": "#5a4a3a", "hair": "#3a2a1c", "beard": 1})
WN = "\n\n#Shipwreck #History #GreatLakes #Wisconsin #Shorts"
ST = {"label": "OCTOPUS?", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%", "kind": "standalone",
  "story": "August 2023, Green Bay off Green Island, Wisconsin: Tim Wollak and his young daughter saw a shape on their fish finder (she guessed an octopus); the Wisconsin Historical Society identified it as the barkentine George L. Newman, aground in the smoke of the Peshtigo fire on 8 Oct 1871; keeper Samuel Drew took in the crew",
  "copied_formula": "analyst rule 3 (2026-12-13): discovery 'Found by [ordinary person]: [ship] lost for N years' (no 3-10-day-old Short with 500+ on 12-20)",
  "title": "Found by a Little Girl Who Thought It Was an Octopus: A 152-Year-Old Shipwreck #Shorts",
  "description": "August 2023, Green Bay, Wisconsin: a father and daughter out fishing saw a strange shape on their fish finder. She thought it was an octopus. It was a ship lost in the smoke of the Peshtigo fire in 1871. Newest full story: {LONG_URL}" + TAIL + " Sources: Wisconsin Historical Society (wisconsinshipwrecks.org); NPR; Smithsonian Magazine." + WN + SUB,
  "blocks": [B("an octopus.", v=PLAIN([R(SONAR(OCTO, ""), 640, 420, .7), SO("OCTOPUS?", y=190, fs=52)], "#2a5a74", focus=640)),
             B("Summer 2023. A father and his little girl are fishing on Green Bay, in Wisconsin.",
               v=V("sea", [R(ISLE), DAD(560, 600, 1, face="happy"), GIRL(720, 600, .72, face="happy"), R(MOTORB, 640, 570, 1)], time="day", badge=["AUG 2023", "GREEN BAY, WISCONSIN"], focus=640)),
             B("Something big shows up on the fish finder, just ten feet down.", v=PLAIN([R(SONAR(HULLS, ""), 640, 400, .7), T("10 FEET DOWN", fs=36, y=190, at=2.2, c="#f3efe6")], "#2a5a74", focus=640)),
             B("It's a shipwreck. And experts trace it to October eighth, 1871.",
               v=V("underwater", [I("ship", x=640, y=560, s=.5, broken=3, sails="furled", flags=False)], focus=640)),
             B("That night, the deadliest wildfire in American history is burning. The smoke's so thick, the crew can't see where they're going.",
               v=V("sea", [R(GLOWS), I("ship", x=640, y=520, s=.5, sails="set", flags=False), R(SMOKE)], time="dusk", fx=["embers"], badge=["OCT 8, 1871", "PESHTIGO FIRE"], focus=640)),
             B("They run aground. A lighthouse keeper takes them in.",
               v=V("sea", [R('<path d="M380 720 Q420 590 560 560 Q700 530 860 570 Q940 620 960 720Z" fill="#8a8578" stroke="#1a1a1a" stroke-width="5"/>'), I("lighthouse", x=745, y=570, s=.62), KEEPER(560, 690, .95, face="calm", pose="wave"), OLDS(700, 700, .85, face="worry")], time="dusk", focus=640)),
             B("Sand buries the ship for a hundred and fifty-two years.", v=V("underwater", [I("ship", x=640, y=600, s=.5, broken=3, sails="furled", flags=False), R('<path d="M-20 640 Q300 560 640 572 Q980 560 1300 640 L1300 740 L-20 740Z" fill="#c9b484" stroke="#1a1a1a" stroke-width="4"/>'), T("152 YEARS", fs=46, y=200, at=1)], focus=640)),
             B("Until a little girl looks at a screen, and she's sure it's", v=PLAIN([], "#2a5a74"))]}

shorts = [cuts[1], cuts[0], ST, cuts[2], cuts[4], cuts[3]]   # posting order: best formula first, standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

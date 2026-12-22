# Shorts day 2026-12-22: 5 new cuts from the Kon-Tiki long (2026-12-21) + 1 standalone (WWI dazzle camouflage).
# Reuses the 12-21 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-22-kon-tiki-shorts-day.py /home/claude/ep
# Radio: ARRL, "Most unusual expedition ever to rely on Amateur Radio" (Harold Kempel W6EVM worked LI2B on 20 May 1947; 10 W transmitters;
#   ZK1AB on Rarotonga reached ~30 min after the wreck, told to alert the Norwegian embassy if LI2B went silent for 36 h; W0MNU relayed the landing just before the deadline).
# Film: Wikipedia "Kon-Tiki (1950 film)" (one 16 mm camera, black and white, shot by the crew; Academy Award for Best Documentary Feature, 24th Academy Awards).
# Snake mackerel, flying fish, 56 water cans: see the 12-21 builder's sources (Heyerdahl's book via World History Encyclopedia, Kon-Tiki Museum).
# Standalone: Smithsonian Magazine, "When the British Wanted to Camouflage Their Warships, They Made Them Dazzle" (23 ships a week, 2,300 British ships by June 1918,
#   4,000+ by the end, 1,256 US ships, results inconclusive, morale higher); HISTORY.com, "Dazzle camouflage" (periscope, heading/speed, 2,300+ British, 1,256 US, effect unclear).
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-21-kon-tiki-1947.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, TAIL, SUB, TAGS, at, lk, SO, PLAIN, mk = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "TAIL", "SUB", "TAGS", "at", "lk", "SO", "PLAIN", "mk"))
YOU, YOUB, THOR, THORB, ERIK, KNUT, TORST, BENGT = (G[k] for k in ("YOU", "YOUB", "THOR", "THORB", "ERIK", "KNUT", "TORST", "BENGT"))
DECK, SEA, CANS, SNAKEF, RAFT = (G[k] for k in ("DECK", "SEA", "CANS", "SNAKEF", "RAFT"))

CAMERA = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-80" y="-60" width="160" height="100" rx="12" fill="#2a2a2e"/><rect x="-50" y="-80" width="50" height="22" fill="#3a3a3e"/>'
          '<circle cx="10" cy="-10" r="34" fill="#5a6a7a"/><circle cx="10" cy="-10" r="18" fill="#9cc0d8"/><rect x="44" y="-50" width="24" height="12" fill="#e8c14a"/>'
          '<circle cx="-40" cy="-96" r="30" fill="#3a3a3e"/><circle cx="34" cy="-96" r="30" fill="#3a3a3e"/></g>')
HAM = mk("gent", {"coat": "#5a6a7a", "hat": None, "hair": "#4a3a2a", "glasses": 1})

cuts = [
 # A: "you" + exact number + choice
 {"label": "56 CANS", "footer": FS, "rate": "+6%", "kind": "cut", "title": "You Have 56 Cans of Water and 4,300 Miles of Ocean Ahead #Shorts",
  "description": "April 1947: six men leave Peru on the Kon-Tiki, a raft of nine balsa logs, with about two hundred coconuts and 56 cans of drinking water. Drink now, or save it? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("fifty-six cans of water.", v=PLAIN([R(CANS, 640, 470, 1.25), SO("56 CANS", y=180, fs=54)], "#2a3a4a", focus=640)),
             B("Peru, 1947. You're on a raft of nine balsa logs, heading for Polynesia, four thousand three hundred miles away.", "Nine logs, the longest"),
             B("No engine. No way to turn back. No fresh water, except what you brought.", v=SEA([RAFT(640, 600, .55)], time="dusk", storm=1, focus=640)),
             B("Do you drink when you're thirsty? Or save every drop, for weeks you can't even count?",
               v=DECK([YOU(640, 650, 1.15, face="worry")], bubble={"text": "DRINK?", "x": 540, "y": 160}, bubble2={"text": "SAVE IT?", "x": 740, "y": 290, "at": 2.6, "tail": "right"}, focus=640)),
             B("Two months out, the water runs low. So they catch the rain.", "Two months out"),
             B("A hundred and one days later, all six men wade onto a beach. Alive.", "They wade across"),
             B("Six men, the biggest ocean on Earth, and", "They count heads")]},
 # B: "you must choose" (the silent radio after the wreck)
 {"label": "36 HOURS", "footer": FS, "rate": "+6%", "kind": "cut", "title": "Your Radio Is Soaked. Stay Silent 36 Hours, and a Rescue Mission Starts #Shorts",
  "description": "August 7, 1947: the Kon-Tiki raft has just wrecked on a coral reef. If the world hears nothing for 36 hours, the rescue starts. The radio is soaked. Full story: {LONG_URL}" + TAIL + " Source: ARRL." + TAGS + SUB,
  "blocks": [B("a rescue mission starts.", v=PLAIN([I("radioset", x=640, y=470, s=1.1), SO("36 HOURS", y=180, fs=54)], "#2a3a3a", focus=640)),
             B("1947. Your raft just smashed onto a coral reef in the middle of the Pacific. All six of you are alive.", "They count heads"),
             B("But the radio is soaked. And the world was told: if you're silent for thirty-six hours, come looking.", "One more problem"),
             B("Rest on the beach? Or spend your strength on a dead radio?",
               v=V("strait", [YOUB(640, 660, 1.15, face="worry")], coast=True, coastY=600, palms=[90, 1180], time="day", bubble={"text": "REST?", "x": 540, "y": 160}, bubble2={"text": "FIX IT?", "x": 740, "y": 290, "at": 2.2, "tail": "right"}, focus=640)),
             B("Knut and Torstein dry it out, and crank the generator by hand.", "The radio is soaked. Knut"),
             B("Just before the deadline, a ham radio operator in America passes on the news. All six are well.", "And soon after, they get the message out"),
             B("Because if they'd stayed silent any longer,", v=PLAIN([], "#2a3a3a"))]},
 # C: strange animal
 {"label": "FANGS", "footer": FS, "rate": "+6%", "kind": "cut", "title": "A Fish Nobody Had Seen Alive Landed Next to His Sleeping Bag #Shorts",
  "description": "1947, mid-Pacific: one night a long dark fish with huge eyes and fangs landed on the Kon-Tiki raft, right next to Torstein Raaby's sleeping bag. Heyerdahl wrote that scientists only knew it from skeletons. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a fish nobody had seen alive.", v=PLAIN([R(SNAKEF, 640, 390, .8), SO("FANGS?", y=180, fs=54)], "#1b3352", focus=640)),
             B("1947, the middle of the Pacific. Six men are asleep on a raft made of nine logs.", "At night the sea glows"),
             B("Every morning, flying fish land on the deck. Breakfast delivers itself.", "At night, they hang a lamp"),
             B("But one night, something else lands, right next to Torstein's sleeping bag. Long, dark, with huge eyes and a mouth full of fangs.", v=DECK([R(SNAKEF, 640, 330, .72), TORST(600, 655, .9, face="shock")], time="night", bubble={"text": "WHAT IS IT?!", "x": 640, "y": 190, "at": .8}, focus=640)),
             B("It's a snake mackerel. Heyerdahl wrote that scientists only knew it from its skeleton.", v=PLAIN([R(SNAKEF, 640, 420, .75), T("SNAKE", fs=46, y=560, at=.4, c="#e8c14a"), T("MACKEREL", fs=46, y=620, at=.4, c="#e8c14a")], "#1b3352", focus=640)),
             B("On a raft in the dark, Torstein had woken up next to", v=PLAIN([], "#1b3352"))]},
 # D: parallel person
 {"label": "LI2B", "footer": FS, "rate": "+7%", "kind": "cut", "title": "Heard by a Stranger in California: 6 Men on a Raft in the Middle of the Pacific #Shorts",
  "description": "May 20, 1947: ham radio operator Harold Kempel, W6EVM, picked up LI2B, the 10-watt radio of the Kon-Tiki raft, the first North American contact. From then on, amateurs relayed the raft's messages. Full story: {LONG_URL}" + TAIL + " Source: ARRL." + TAGS + SUB,
  "blocks": [B("a stranger in California.", v=V("room", [HAM(600, 650, 1.1, face="shock"), I("radioset", x=760, y=560, s=.4), SO("LI2B?!", y=170, fs=54)], wall="#5a6a7a", time="night", focus=640)),
             B("May 1947. Six men drift across the Pacific on a raft, with a radio weaker than a light bulb.", v=SEA([RAFT(640, 600, .55)], time="day", focus=640)),
             B("For three weeks, only a naval school back in Peru hears them.", "The radio is a fight"),
             B("Then a ham radio fan, Harold Kempel, turns his dial and hears a call sign he's never seen. L, I, two, B.", "Then, on May twentieth"),
             B("From then on, radio fans across America pass the raft's messages along.",
               v=PLAIN([I("radioset", x=640, y=480, s=.9), T("PASS IT ON", fs=50, y=170, at=.4, c="#e8c14a")], "#2a3a3a", focus=640)),
             B("When the raft hits a reef, ham radio tells the world all six are alive.", "They count heads"),
             B("And it all started with", v=PLAIN([], "#5a6a7a"))]},
 # E: famous anchor (the Oscars)
 {"label": "1 CAMERA", "footer": FS, "rate": "+6%", "kind": "cut", "title": "6 Men Filmed Their Raft Trip on One Small Camera. It Won an Oscar #Shorts",
  "description": "1947: the six men of the Kon-Tiki filmed their 101 days on the Pacific themselves, in black and white, with one 16 mm camera. The film won the Academy Award for Best Documentary. Full story: {LONG_URL}" + TAIL + " Source: Kon-Tiki (1950 film)." + TAGS + SUB,
  "blocks": [B("won an Oscar.", v=PLAIN([R(CAMERA, 640, 470, 1.9), SO("1 CAMERA", y=180, fs=54)], "#3a2a32", focus=640)),
             B("1947. Six men cross the Pacific on a raft of nine balsa logs, to win an argument.", "Nine logs, the longest"),
             B("They bring one small sixteen-millimeter camera, and film everything themselves, in black and white.",
               v=DECK([ERIK(560, 650, 1.1, face="happy"), R(CAMERA, 735, 540, .6)], focus=640)),
             B("Flying fish for breakfast. A whale shark longer than the raft. Waves as high as the mast.", v=PLAIN([I("wshark", x=640, y=400, s=.7)], "#2a6a8f", focus=640)),
             B("After a hundred and one days, they smash onto a reef. The film survives, sealed in waterproof bags.", "They get ready. Everything tied down"),
             B("Back home, it's cut into a film, and sent to Hollywood.", v=PLAIN([T("ACADEMY", fs=50, y=280, at=.3, c="#e8c14a"), T("AWARD", fs=50, y=350, at=.3, c="#e8c14a"), T("DOCUMENTARY", fs=34, y=430, at=1.2)], "#22303a", focus=640)),
             B("Where the shaky home movie from nine logs", v=PLAIN([], "#3a2a32"))]},
]

# ---------- standalone: WWI dazzle camouflage ----------
_n = [0]
def DAZ(c2="#3a5a7a"):
    _n[0] += 1; cid = f"dz{_n[0]}"
    hull = 'M-340 -60 L330 -60 L380 -74 L330 0 L-310 0 L-350 -50Z'
    sup = 'M-90 -130 L90 -130 L90 -60 L-90 -60Z M-24 -205 L24 -205 L24 -130 L-24 -130Z M-200 -110 L-130 -110 L-130 -60 L-200 -60Z'
    bands = ''.join(f'<path d="M{x} -230 L{x + 50} -230 L{x - 70} 20 L{x - 120} 20Z" fill="#1a1a1a"/>' for x in range(-420, 460, 105))
    bands += ''.join(f'<path d="M{x} -230 L{x + 34} -230 L{x + 140} 20 L{x + 106} 20Z" fill="{c2}"/>' for x in range(-80, 360, 120))
    return (f'<defs><clipPath id="{cid}"><path d="{hull} {sup}"/></clipPath></defs>'
            f'<path d="M-160 -60 L-160 -250 M220 -60 L220 -230" stroke="#1a1a1a" stroke-width="7"/>'
            f'<g clip-path="url(#{cid})"><rect x="-400" y="-240" width="820" height="260" fill="#f3efe6"/>{bands}</g>'
            f'<path d="{hull}" fill="none" stroke="#1a1a1a" stroke-width="6"/><path d="{sup}" fill="none" stroke="#1a1a1a" stroke-width="5"/>')
def PLAINSHIP(): return ('<path d="M-340 -60 L330 -60 L380 -74 L330 0 L-310 0 L-350 -50Z" fill="#6a7078" stroke="#1a1a1a" stroke-width="6"/>'
                         '<path d="M-90 -130 L90 -130 L90 -60 L-90 -60Z M-24 -205 L24 -205 L24 -130 L-24 -130Z" fill="#7a8088" stroke="#1a1a1a" stroke-width="5"/>'
                         '<path d="M-160 -60 L-160 -250 M220 -60 L220 -230" stroke="#1a1a1a" stroke-width="7"/>')
PERI = ('<path fill-rule="evenodd" d="M-20 -20 L1300 -20 L1300 740 L-20 740Z M640 360 m-300 0 a300 300 0 1 0 600 0 a300 300 0 1 0 -600 0Z" fill="#0a0c10"/>'
        '<circle cx="640" cy="360" r="300" fill="none" stroke="#1a1a1a" stroke-width="14"/><path d="M340 360 L940 360 M640 60 L640 660" stroke="#1a1a1a" stroke-width="3" opacity=".7"/>'
        + ''.join(f'<path d="M{x} 352 L{x} 368" stroke="#1a1a1a" stroke-width="3"/>' for x in range(400, 900, 40)))
BRUSH = '<g stroke="#1a1a1a" stroke-width="5"><path d="M0 0 L0 -150" stroke="#8a5a34" stroke-width="14"/><rect x="-14" y="-190" width="28" height="44" fill="#c8ccd2"/><path d="M-14 -190 Q0 -240 14 -190Z" fill="#1a1a1a"/></g>'
WILK = mk("officer", {"hat": "peak", "wig": None, "hair": "#5a4030", "coat": "#22385c"})
SAILOR = mk("officer", {"hat": "peak", "wig": None, "hair": "#3a2a1c", "coat": "#26324a"})
WWI = "\n\n#History #WW1 #Ships #Shorts"
ST = {"label": "ZEBRA SHIPS", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+8%", "kind": "standalone",
  "story": "WWI dazzle camouflage: painter and RNVR officer Norman Wilkinson (1917) painted ships with wild stripes so U-boat officers couldn't judge course and speed; 2,300+ British and 1,256 US ships; effect still debated, morale higher",
  "copied_formula": "12-19 cricket Short (935+ views, 3 days old): 'They [absurd everyday action] to [hide/save a huge number]' (analyst 12-20 rule 2)",
  "title": "They Painted 2,300 Ships Like Zebras to Fool U-Boats #Shorts",
  "description": "1917: U-boats were sinking more than twenty British ships a week. You can't hide a ship at sea, so painter Norman Wilkinson did the opposite: wild stripes that made it hard to judge a ship's course and speed through a periscope. Newest full story: {LONG_URL}" + TAIL + " Sources: Smithsonian Magazine; HISTORY.com." + WWI + SUB,
  "blocks": [B("like a zebra.", v=PLAIN([R(DAZ(), 640, 420, .52), SO("ZEBRA SHIP?", y=170, fs=48)], "#7a9aaa", focus=640)),
             B("1917. German submarines are sinking more than twenty British ships, every single week.",
               v=V("sea", [R(PLAINSHIP(), 640, 450, .3), I("uboat", x=660, y=580, s=.28, peri=True)], time="grey", horizon=430, badge=["1917", "NORTH ATLANTIC"], focus=640)),
             B("You can't hide a ship at sea. So a navy painter, Norman Wilkinson, has a crazy idea.",
               v=PLAIN([WILK(560, 660, 1.15, face="happy", pose="point"), R(BRUSH, 790, 560, 1)], "#4a5a6a", bubble={"text": "PAINT IT!", "x": 560, "y": 180, "at": 3.2}, focus=640)),
             B("Don't hide it. Cover it in wild stripes.", v=PLAIN([R(DAZ("#8a2a22"), 640, 420, .52)], "#6a8a9a", focus=640)),
             B("Through a periscope, the captain can't tell which way it's going, or how fast. And one wrong guess, the torpedo misses.",
               v=V("sea", [R(DAZ(), 640, 380, .42), R(PERI)], time="day", horizon=360, bubble={"text": "WHICH WAY?", "x": 640, "y": 150, "at": 2}, focus=640)),
             B("By the war's end, thousands of British and American ships look like this.",
               v=V("sea", [R(DAZ(), 600, 440, .26), R(DAZ("#8a2a22"), 680, 500, .32), R(DAZ(), 630, 580, .4)], time="day", horizon=430, focus=640)),
             B("Historians still argue if it really worked. But sailors felt safer, on a ship painted",
               v=PLAIN([SAILOR(640, 660, 1.15, face="happy")], "#6a8a9a", focus=640))]}

shorts = [cuts[0], cuts[1], ST, cuts[2], cuts[3], cuts[4]]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

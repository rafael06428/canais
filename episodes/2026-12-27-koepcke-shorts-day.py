# Shorts day 2026-12-27: 5 new cuts from the Koepcke long (2026-12-24) + 1 standalone (Lockheed's Burbank plant hidden under a fake suburb, 1942).
# Why Koepcke and not Delaware (the most recent long): the 11 Delaware Shorts of 12-25/26 sat at 2-24 views, and the analyst's 12-20 data says a third day
# of a weak story's cuts flops; Koepcke's cuts (sandal 210, boat 50, director 43) are the strongest recent long with unused moments (survival you can win).
# Cuts use the 12-24 sources (Koepcke's interviews in The Guardian/Irish Times and VICE; ExplorersWeb; HowStuffWorks; Wikipedia "LANSA Flight 508").
# Standalone sources: Lockheed Martin, "Lockheed During World War II: Operation Camouflage" (Col. John F. Ohmer; artists and set designers from Disney,
#   Paramount and 20th Century Fox; canopy of chicken wire, netting and painted canvas; fake trees of spray-painted chicken feathers; airfields and parking lots
#   painted green like alfalfa fields; employees hung laundry and walked to "burlap bungalows"; a general flown over at 5,000 ft saw only suburbs);
#   LAist, "How Hollywood helped hide Burbank's Lockheed plant during WWII" (feathers blown onto wires coated with adhesive, sprayed green or brown;
#   feathers got in workers' hair; took over a year and cost millions).
# usage: python3 2026-12-27-koepcke-shorts-day.py /home/claude/ep
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-24-koepcke-1971.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, SUB, at, lk, mk, PLAIN, SO = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "SUB", "at", "lk", "mk", "PLAIN", "SO"))
JG, JUN, WF, HOATZIN, FROG, CANDYF, CAIMAN, HUT, RAY, W1, W2, W3 = (G[k] for k in ("JG", "JUN", "WF", "HOATZIN", "FROG", "CANDYF", "CAIMAN", "HUT", "RAY", "W1", "W2", "W3"))
TAIL = "\n\nAnimated story based on Juliane Koepcke's own accounts."
TAGS = "\n\n#History #JulianeKoepcke #Survival #Shorts"
CANDY = CANDYF()

cuts = [
 # A: "you must choose" (the frog)
 {"label": "THE FROG", "footer": FS, "rate": "+6%", "kind": "cut", "title": "You're Starving, Lost in the Amazon. Do You Eat This Frog? #Shorts",
  "description": "1971: Juliane Koepcke, 17, survived a plane breaking apart over the Amazon. Her only food, a bag of sweets, ran out after four days. Then she found a bright little frog. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("that bright little frog.", v=JG([R(FROG, 640, 430, .95), SO("EAT IT?", y=150, fs=54)], "day", None, 32, focus=640)),
             B("A frog, bright as a jewel. You're seventeen, alone in the Amazon. Your plane fell out of the sky.", "You're lying under your row of seats"),
             B("Your only food was a little bag of sweets. On day four, it's gone.", "That same day, the sweets run out"),
             B("You're starving. The frog sits right there on a leaf. Your choice. Eat it?", "You find a little frog"),
             B("Juliane Koepcke grew up in this forest. Bright colors can mean poison. She left it.", "Your father taught you the rules"),
             B("Eleven days after the crash, she walked out of the jungle, starving, but alive. She never touched", "Three forest workers walk out")]},
 # C: animal (hoatzin)
 {"label": "HOATZIN", "footer": FS, "rate": "+8%", "kind": "cut", "title": "A Croaking Bird Showed a Lost Girl the Way Out of the Amazon #Shorts",
  "description": "1971: lost in the Peruvian rainforest after her plane broke apart, 17-year-old Juliane Koepcke heard the croaking call of hoatzins. Her mother had taught her what that meant. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a strange, croaking bird.", v=JG([R(HOATZIN, 640, 400, 1.0), SO("CROAK!", y=150, fs=54)], "day", None, 24, focus=640)),
             B("A croaking bird. Christmas, 1971. A seventeen-year-old falls from a broken plane into the Amazon, and lives.", "You're still strapped into your row"),
             B("For four days, Juliane Koepcke wades down a tiny stream. Her food runs out.", "The jungle is too thick to walk through"),
             B("Then she hears a strange, croaking call. Hoatzins. Big, clumsy birds with spiky crests.", "Then you hear a sound you know"),
             B("Her mother, a bird expert, had taught her. Hoatzins nest near big, open water.", "Your mother taught you, hoatzins nest"),
             B("She follows them, and finds a wide river. A week later, it leads her to people.", "You follow the birds", fx=360),
             B("Her way out of the jungle was shown to her by", "You're alone, and every day")]},
 # B: "you must choose" (bank or river)
 {"label": "THE RIVER", "footer": FS, "rate": "+10%", "kind": "cut", "title": "Thorns on the Bank, Caimans in the River. Which Way Do You Go? #Shorts",
  "description": "Day five, alone in the Amazon after a plane crash: 17-year-old Juliane Koepcke reached a river with banks of thorns. She had to choose: fight through them, or get into the water. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("get into the river.", v=JG([R(CAIMAN, 640, 470, 1.0), WF(540), SO("THE RIVER?", y=150, fs=50)], "day", "river", 28, focus=640)),
             B("Caimans. Day five, alone in the Amazon after a plane crash. You reach a wide, brown river.", "You follow the birds", fx=380),
             B("The banks are walls of thorns and roots. You can barely push through.", "The banks are walls of thorns"),
             B("Your choice. Fight through the thorns? Or get into the water, with caimans resting on the banks?", "Your choice. Fight through the plants"),
             B("Juliane Koepcke, seventeen, got in, and floated down the middle. Caimans rarely attack people.", "You get in. You float"),
             B("In the shallows, she shuffled her feet to scare off hidden stingrays.", "In the shallows"),
             B("Days later, the river led her to people. Because she dared to", "On the tenth day, you can barely stand")]},
 # D: parallel people (the forest workers)
 {"label": "THE HUT", "footer": FS, "rate": "+10%", "kind": "cut", "title": "3 Forest Workers Came Back and Found a Lost Girl in Their Hut #Shorts",
  "description": "January 1972: three forest workers in the Peruvian rainforest came back to their riverside hut and found a 17-year-old girl, covered in bites. She had survived a plane crash 11 days earlier. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("in their hut.", v=JG([R(HUT, 640, 600, 1.0), SO("A GIRL?", y=150, fs=54)], "dusk", None, 37, focus=640)),
             B("A hut deep in the Peruvian rainforest. January 1972. Three forest workers come back to it.", "The next afternoon, you hear voices"),
             B("Inside, there's a pale, blond girl, covered in bites, too weak to stand.", "Three forest workers walk out"),
             B("For a moment, they think she might be a water spirit, from the old stories.", "For a moment, they think"),
             B("Then she speaks, in Spanish. I was on the LANSA plane. The one that fell on Christmas Eve.", "You tell them, in Spanish"),
             B("She'd been alone for eleven days. They clean her wounds, and take her downriver.", "They clean your wounds"),
             B("Juliane Koepcke, the only survivor, saved by three men who came home and found her", "A small plane flies you to Pucallpa")]},
 # E: object + Christmas anchor (the bag of sweets)
 {"label": "SWEETS", "footer": FS, "rate": "+8%", "kind": "cut", "title": "A Small Bag of Christmas Sweets Was Her Only Food in the Amazon #Shorts",
  "description": "Christmas Day, 1971: Juliane Koepcke, 17, woke up alone in the Amazon after her plane broke apart in a storm. The only food she found was a little bag of sweets from the plane. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a little bag of sweets.", v=JG([R(CANDY, 640, 440, 1.0), SO("SWEETS", y=150, fs=54)], "day", None, 9, focus=640)),
             B("Sweets. Christmas Day, 1971. You wake up on the jungle floor. Your plane broke apart in the sky.", "You're lying under your row of seats"),
             B("You're seventeen. You call for your mother, again and again. Only the forest answers.", "You call for her"),
             B("You search all day. The only thing you find is a little bag of Christmas sweets.", "You spend a day searching", fx=780),
             B("You follow a stream, and make them last. On the fourth day, they're gone.", "That same day, the sweets run out"),
             B("Juliane Koepcke walked out of the jungle eleven days after the crash. All the food she had found was", "Three forest workers walk out")]},
]

# ---------- standalone: Lockheed's Burbank plant under a fake suburb ----------
def FTREE(c="#4f8a3e"):
    """fake tree: wire trunk with tufts of spray-painted chicken feathers"""
    s = '<g stroke="#1a1a1a" stroke-width="5"><path d="M0 0 L0 -170 M0 -110 L-60 -170 M0 -130 L56 -190" stroke="#8a8a86" stroke-width="10" fill="none"/>'
    for x, y, r in ((-70, -200, 70), (60, -220, 74), (0, -270, 80), (-20, -180, 64), (90, -160, 56), (-100, -150, 54)):
        s += f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r * .8:.0f}" fill="{c}"/>'
    for x, y, a in ((-90, -220, -30), (40, -250, 20), (100, -190, 40), (-40, -290, -10), (10, -170, 15), (-120, -160, -45), (70, -280, 30)):
        s += f'<path d="M{x} {y} q14 -30 4 -52 q-18 22 -4 52Z" fill="#e8e4d4" transform="rotate({a} {x} {y})" stroke-width="3"/>'
    return s + '<rect x="-40" y="-8" width="80" height="16" rx="6" fill="#6a6a62"/></g>'
def SUBURB(t=0):
    """the plant seen from the air: painted canvas suburb (roofs, trees, streets, 'alfalfa' fields)"""
    s = '<g stroke="#1a1a1a" stroke-width="4"><rect x="-640" y="-360" width="1280" height="720" fill="#7a9a5a" stroke="none"/>'
    s += '<rect x="-640" y="-360" width="460" height="720" fill="#8aaa5e" stroke="none"/>' + ''.join(f'<path d="M{-640 + i * 46} -360 L{-640 + i * 46} 360" stroke="#7a9a52" stroke-width="10"/>' for i in range(10))
    for y in (-200, 40, 260):
        s += f'<rect x="-180" y="{y - 22}" width="820" height="44" fill="#c8c0a8"/>'
    s += '<rect x="80" y="-360" width="44" height="720" fill="#c8c0a8"/><rect x="420" y="-360" width="44" height="720" fill="#c8c0a8"/>'
    roofs = ("#b8624a", "#8a5a3a", "#c8a06a", "#6a5a5a", "#a84a3a")
    k = 0
    for y in (-310, -130, 100, 320):
        for x in (-140, -40, 160, 260, 340, 500, 590):
            c = roofs[k % 5]; k += 1
            s += f'<rect x="{x - 34}" y="{y - 30}" width="68" height="52" fill="{c}"/><path d="M{x - 34} {y - 4} L{x + 34} {y - 4}" stroke-width="3"/>'
            s += f'<circle cx="{x + 44}" cy="{y + 30}" r="18" fill="#3f7a44"/>'
    return s + '</g>'
LAUNDRY = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-300 0 L-300 -260 M300 0 L300 -260" stroke-width="10" stroke="#6a4a2a"/><path d="M-300 -240 Q0 -200 300 -240" fill="none" stroke-width="3"/>'
           '<path d="M-220 -232 L-150 -226 L-140 -130 L-230 -136Z" fill="#f3efe6"/><path d="M-110 -222 L-20 -216 L-10 -140 L-30 -140 L-40 -180 L-80 -180 L-90 -140 L-110 -140Z" fill="#5f86b8"/>'
           '<path d="M20 -214 L110 -214 L104 -120 L26 -120Z" fill="#d86a6a"/><path d="M150 -220 L230 -228 L236 -160 L156 -150Z" fill="#e8c14a"/></g>')
def P38(s=1.0):
    """P-38 Lightning from above (twin booms, central pod), nose up"""
    return (f'<g transform="scale({s})" stroke="#1a1a1a" stroke-width="5"><path d="M-330 -10 L330 -10 L320 30 L-320 30Z" fill="#9aa2a8"/>'
            '<path d="M-110 -130 Q-110 -170 -96 -180 Q-82 -170 -82 -130 L-82 170 L-110 170Z M82 -130 Q82 -170 96 -180 Q110 -170 110 -130 L110 170 L82 170Z" fill="#9aa2a8"/>'
            '<path d="M-24 -110 Q0 -160 24 -110 L24 60 L-24 60Z" fill="#9aa2a8"/><ellipse cx="0" cy="-60" rx="14" ry="30" fill="#9cc0d8"/>'
            '<rect x="-140" y="150" width="280" height="30" fill="#9aa2a8"/><path d="M-130 -190 L-62 -190 M62 -190 L130 -190" stroke-width="6"/></g>')
OHMER = mk("major", {"coat": "#7a7448", "hat": "peak", "hatc": "#5a5a38", "glasses": 0})
ART = mk("modern", {"coat": "#c86a3a", "hair": "#3a2a1c"})
ART2 = mk("woman42", {"dress": "#5a7a9a", "hair": "#8a5a2a"})
WK = mk("woman42", {"dress": "#3d5a7a", "hair": "#2b2018"})
FS2 = lambda items=(), c="#7a9a5a", **kw: PLAIN(items, c, **kw)
LH = "\n\n#History #WW2 #Lockheed #Shorts"
ST = {"label": "FEATHER TREES", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%", "kind": "standalone",
  "story": "WWII: Col. John F. Ohmer and Hollywood set designers (Disney, Paramount, Fox) hid Lockheed's Burbank warplane plant under a canopy of chicken wire, netting and painted canvas made to look like a suburb; trees of spray-painted chicken feathers; lots painted like alfalfa fields; workers hung laundry; a general flying over at 5,000 ft saw only houses",
  "copied_formula": "12-20 cricket Short (1,113 views, 7 days old) and 12-19 2 old tins (610): 'They [absurd action] to hide [something huge]' (analyst 12-20 rule 2)",
  "title": "They Hid a Warplane Factory Under Trees Made of Chicken Feathers #Shorts",
  "description": "1942: after Pearl Harbor, the Army asked Hollywood set designers to make Lockheed's warplane factory in Burbank, California, disappear. They covered it with a fake suburb, with trees made of chicken feathers. Newest full story: {LONG_URL}"
                 "\n\nAnimated story based on historical accounts. Sources: Lockheed Martin, \"Lockheed During World War II: Operation Camouflage\"; LAist, on the Burbank camouflage." + LH + SUB,
  "blocks": [B("trees made of chicken feathers.", v=FS2([R(FTREE(), 640, 600, 1.15), SO("FEATHERS", y=150, fs=52)], "#4a5a6a", focus=640)),
             B("Fake trees. December 1941, right after Pearl Harbor. The Army fears bombs on a California warplane factory.",
               v=V("airfield", [OHMER(640, 650, 1.1, face="worry")], time="day", label="LOCKHEED", badge=["DEC 1941", "BURBANK"], focus=640)),
             B("So a colonel calls in Hollywood. Painters and set designers from Disney, Paramount and Fox.",
               v=FS2([OHMER(480, 650, 1.0, face="happy", pose="point"), ART(700, 650, .95, face="happy"), ART2(830, 650, .9, face="look", flip=True)], "#4a5a6a", bubble={"text": "HOLLYWOOD!", "x": 520, "y": 170, "at": "@Hollywood"}, focus=640)),
             B("They cover the factory with chicken wire, netting and painted canvas. From the air, it's a quiet suburb.",
               v=PLAIN([R(SUBURB(), 640, 360, 1.0), T("FAKE TOWN", fs=44, y=150, at="@suburb", c="#e8c14a")], "#7a9a5a", focus=640)),
             B("Parking lots become green fields. On breaks, workers hang laundry, so it looks lived in.",
               v=FS2([R(LAUNDRY, 640, 600, .95), WK(800, 650, .95, face="happy")], "#8aaa5e", focus=680)),
             B("A general flew over at five thousand feet. He saw nothing but houses.",
               v=PLAIN([R(SUBURB(), 640, 360, 1.0)], "#7a9a5a", bubble={"text": "JUST HOUSES?", "x": 640, "y": 160, "at": "@nothing"}, focus=640)),
             B("Underneath, Lockheed kept building warplanes, hidden under")]}

shorts = [cuts[0], cuts[1], ST, cuts[2], cuts[3], cuts[4]]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

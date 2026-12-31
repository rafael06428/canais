# Shorts day 2026-12-31 (Thursday): 5 new cuts from the Glacier Girl long (2026-12-30) + 1 standalone (the 1902 "first Rose Bowl" and the chariot races
# that replaced football; New Year's Day anchor, analyst 12-27 rule 2).
# Why Glacier Girl: it is the most recent long and its "Found Under 268 Feet of Ice" Short had 45 views in < 1 day (not all under ~25), so the 12-27 rule
# (switch to another long) does not apply. Unused moments used here: walk or stay (day 1 choice), the 17 miles of crevasses on the walk out, the switched
# weather reports, McManus coming back at 74, the B-17 found crushed flat in 1990.
# Cut sources: the 12-30 builder's (P-38 National Association, Warfare History Network, Damn Interesting, Wikipedia "Glacier Girl").
# Standalone sources: Library of Congress, Headlines & Heroes, "1902 Rose Bowl: the first college bowl game" (1 Jan 1902, Michigan 49 Stanford 0, 7,000+
#   fans; no football the next year, "stuck with chariot races instead"; football only came back in 1916); Sports Illustrated Vault, "Ben-Hur Played the
#   Rose Bowl" (1968: a year of polo failed; first chariot race 1 Jan 1904, four-horse teams, after Ben-Hur; ~20,000 in 1909; 1913 ostrich race and
#   camel-versus-elephant race; last chariot race 1915; 1916 Washington State 14 Brown 0); Wikipedia "1902 Rose Bowl" (Stanford's captain asked to stop
#   with eight minutes left) and "Rose Parade" (camel vs elephant novelty race, the elephant won).
# usage: python3 2026-12-31-glacier-girl-shorts-day.py /home/claude/ep
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-30-glacier-girl-1942.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, TAIL, SUB, TAGS, at, mk, SO, PLAIN, TAG = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "TAIL", "SUB", "TAGS", "at", "mk", "SO", "PLAIN", "TAG"))
ICECAP, B17, P38S, P38FLIP, SWAP, CREVASSE, ROPELINE, LAYERS, RB = (G[k] for k in ("ICECAP", "B17", "P38S", "P38FLIP", "SWAP", "CREVASSE", "ROPELINE", "LAYERS", "RB"))
YOU, YOUW, MCM, MCM74, CROCK, WIL = (G[k] for k in ("YOU", "YOUW", "MCM", "MCM74", "CROCK", "WIL"))
CRUSHED = '<g transform="scale(1,.35)">' + B17() + '</g>'

cuts = [
 # A: loop cut (analyst rule 3) + "you must choose"
 {"label": "10 MILES", "footer": FS, "rate": "+10%", "kind": "cut", "title": "The Coast Is 10 Miles Away. Walk for It, or Stay With the Planes? #Shorts",
  "description": "July 1942: 25 American airmen are stranded on the Greenland ice cap with eight planes. The coast is about ten miles away, across crevasses. Walk for it, or stay with the planes and the radio? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("or stay with the planes?", v=ICECAP([R(B17("BIG STOOP"), 740, 500, .26), YOU(570, 650, 1.0, face="worry"), SO("10 MILES", y=170, fs=50)], time="grey", focus=640)),
             B("1942. Your fighter is down on the Greenland ice cap, with twenty-four other men.", "Eight planes on the ice cap"),
             B("The coast is only ten miles away. But the ice between is split by crevasses.", "Now what? The coast"),
             B("You have food for two weeks, and a radio that can't get through.", "Everyone pools their food"),
             B("Your choice. Walk for the sea while you're still strong?", "Your choice. The coast is close"),
             B("They stayed. A man on foot is a dot. Eight planes, a target no search plane can miss.", "You stay."),
             B("On day three, the radio got through. Follow for the full story. Would you walk ten miles,", "On the third day, a message")]},
 # B: "you" + exact number (the walk out)
 {"label": "17 MILES", "footer": FS, "rate": "+10%", "kind": "cut", "title": "You Have 17 Miles of Crevasses to Cross on Foot #Shorts",
  "description": "July 1942: after ten days on the Greenland ice cap, 25 American airmen walked out to the sea, roped together. Ten miles on the map turned into seventeen. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("seventeen miles of crevasses.", v=ICECAP([R(CREVASSE(1100), 640, 560, 1), R(CREVASSE(700), 520, 640, 1), SO("17 MILES", y=170, fs=54)], time="day", focus=640)),
             B("1942. Ten days stranded on the Greenland ice cap. Then, dark dots on the ice. Dogs, and a sled.", "Then, about ten days after"),
             B("The coast is ten miles away. But every crevasse means a detour.", "On a map, it's about ten miles"),
             B("You walk roped together. The man in front tests every step.", "For hours, you trudge"),
             B("Near a crevasse, one wrong step, and the rope is all that holds you.", "Near a crevasse"),
             B("Men drop their gear to keep moving. At last, the ice ends at a cliff above the sea.", "At last, the ice ends"),
             B("All twenty-five made it. Follow for the full story. Ten miles on the map became", "All twenty-five men come home")]},
 # C: strange object (the switched weather reports)
 {"label": "SWITCHED", "footer": FS, "rate": "+8%", "kind": "cut", "title": "2 Weather Reports Got Switched, and 8 Warplanes Got Lost #Shorts",
  "description": "July 15, 1942: six P-38 fighters and two B-17 bombers turned back over Greenland into weather that was just as bad. The coded weather reports for two bases had been switched. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("two weather reports, switched.", v=PLAIN([R(SWAP, 640, 400, .55), SO("SWITCHED", y=190, fs=44)], "#3a4a5a", focus=640)),
             B("July 1942. Six fighters and two bombers take off from Greenland for Iceland, straight over the ice cap.", "Next stop: Iceland"),
             B("Clouds build. Ice forms on the wings. Then the radio says Iceland is closed. Turn back.", "Then the radio crackles"),
             B("But the weather behind is just as bad. The coded weather reports for two bases had been switched.", "Later, investigators"),
             B("Some blamed German radio tricks. That was suspected, but never proven.", "Some blamed German"),
             B("Low on fuel, all eight planes landed on the ice. Every man survived.", "Eight planes on the ice cap"),
             B("Follow for the full story. Eight planes went down, all because of", "So the whole group swings around")]},
 # D: parallel person (Brad McManus, 1942 and 1992)
 {"label": "50 YEARS", "footer": FS, "rate": "+8%", "kind": "cut", "title": "He Flipped His Fighter on the Ice in 1942. 50 Years Later, He Came Back #Shorts",
  "description": "July 1942: Lt. Brad McManus was the first pilot to land on the Greenland ice cap, and his P-38 flipped onto its back. In 1992, at 74, he came back to see the planes dug out of the ice. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("Fifty years later, he came back.", v=ICECAP([R(P38FLIP(), 740, 540, .22), MCM74(580, 650, 1.05, face="happy"), SO("50 YEARS", y=170, fs=50)], time="day", focus=640)),
             B("July 1942. Lieutenant Brad McManus is the first pilot to land on the Greenland ice cap.", "Lieutenant Brad McManus goes first"),
             B("Wheels down. The front wheel sinks, and his P-38 flips over. He crawls out, unhurt.", "The nose digs in"),
             B("All twenty-five are rescued. The planes stay behind, buried by fifty winters of snow.", "Every winter, snow falls"),
             B("In 1992, a team melts a shaft two hundred and sixty-eight feet down to one of the fighters.", "Men are lowered down"),
             B("That summer, McManus, now seventy-four, comes back to the ice.", "That summer, Brad McManus"),
             B("Follow for the full story. And the first man down on that ice?", "Lieutenant Brad McManus goes first")]},
 # E: discovery formula + famous anchor (the B-17 Flying Fortress)
 {"label": "CRUSHED", "footer": FS, "rate": "+8%", "kind": "cut", "title": "Found Under the Greenland Ice: A B-17 Bomber Crushed Flat #Shorts",
  "description": "1942: two B-17 bombers and six fighters were forced down on the Greenland ice cap. In 1990 a melting machine reached one of the bombers, about 260 feet down. The ice had crushed it flat. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("a B-17 bomber, crushed flat.", v=PLAIN([R(LAYERS(6, planes=False)), R(CRUSHED, 640, 450, .45), SO("CRUSHED", y=170, fs=50, c="#b8322a")], "#8aa0b4", focus=640)),
             B("1942. Two B-17 bombers and six fighters land on the Greenland ice cap.", "One by one, the other fighters belly in"),
             B("The men are rescued. The planes stay behind, and every winter, more snow falls.", "Every winter, snow falls"),
             B("In 1988, radar finds them, about two hundred and sixty feet down.", "In 1988, they drag radar"),
             B("A machine called the Super Gopher melts its way down, about two feet an hour.", "It's a metal tube"),
             B("In 1990, it reaches a bomber. The weight of the ice has crushed it flat.", "In 1990, it reaches a B-17"),
             B("So they dug for a fighter instead. Follow for the full story. Under twenty stories of ice:", "That's more than twenty stories")]},
]

# ---------- standalone: the first Rose Bowl (1902) and the chariot races ----------
D = runpy.run_path(os.path.join(HERE, "2026-12-25-delaware-1776.build.py"), run_name="lib")
HORSE = D["HORSE"]
def HORSES(n=4, c="#6a4a32"):
    h = HORSE.replace("#6a4a32", c)
    return ''.join(at(h, i * 38, -i * 14, 1) for i in range(n - 1, -1, -1))
def CHARIOT(c="#b8322a", driver="#e8d8b0"):
    """two-wheel Roman chariot with a standing driver (faces right), wheel at y 0"""
    return ('<g stroke="#1a1a1a" stroke-width="5">'
            f'<path d="M-40 -230 L-30 -120 L30 -120 L40 -230Z" fill="{driver}"/><circle cx="0" cy="-262" r="34" fill="#f1c9a0"/>'
            '<path d="M-34 -272 Q0 -312 34 -272" fill="#4a2f1c"/><path d="M30 -200 L200 -150" stroke-width="6"/>'
            f'<path d="M-90 -150 L90 -150 L110 -40 L-70 -40 Q-100 -80 -90 -150Z" fill="{c}"/><path d="M-70 -110 L96 -110" stroke="#e8c14a" stroke-width="10"/>'
            '<circle cx="0" cy="-20" r="62" fill="#8a6a44"/><circle cx="0" cy="-20" r="14" fill="#3a2a1c"/>'
            + ''.join(f'<path d="M0 -20 L{62 * __import__("math").cos(a / 6 * 6.283):.0f} {-20 + 62 * __import__("math").sin(a / 6 * 6.283):.0f}" stroke-width="5"/>' for a in range(6))
            + '<path d="M100 -60 L230 -110" stroke-width="9"/></g>')
def TEAM(c="#b8322a", hc="#6a4a32"):
    return at(HORSES(4, hc), 250, 0, .85) + CHARIOT(c)
ELEPHANT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-120 0 L-120 -90 M-60 0 L-60 -90 M70 0 L70 -90 M120 0 L120 -90" stroke="#8a8e94" stroke-width="40"/>'
            '<path d="M-170 -110 Q-180 -260 -20 -270 Q140 -275 160 -160 Q160 -90 120 -80 L-140 -80 Q-172 -84 -170 -110Z" fill="#9aa0a6"/>'
            '<path d="M130 -230 Q230 -250 230 -160 Q232 -100 250 -40 Q262 -10 236 -8 Q214 -40 200 -110 Q186 -160 150 -150Z" fill="#9aa0a6"/>'
            '<path d="M120 -240 Q60 -230 70 -150 Q110 -120 150 -150Z" fill="#8a9096"/><circle cx="190" cy="-205" r="7" fill="#1a1a1a"/>'
            '<path d="M200 -160 Q230 -150 236 -130" stroke="#f3efe6" stroke-width="10" fill="none"/><path d="M-170 -140 L-200 -90" stroke-width="6"/></g>')
CAMEL = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-90 0 L-80 -140 M-50 0 L-46 -140 M60 0 L56 -140 M96 0 L90 -140" stroke="#c89a5a" stroke-width="16" stroke-linecap="round"/>'
         '<path d="M-120 -150 Q-130 -200 -80 -210 Q-60 -290 -10 -220 Q30 -300 80 -215 Q120 -205 126 -160 Q120 -130 90 -130 L-90 -130 Q-120 -130 -120 -150Z" fill="#d8aa66"/>'
         '<path d="M110 -180 Q160 -200 170 -270 Q176 -320 220 -320 Q250 -318 250 -296 L214 -282 Q196 -230 150 -150Z" fill="#d8aa66"/>'
         '<circle cx="226" cy="-306" r="5" fill="#1a1a1a"/><path d="M-120 -160 Q-150 -150 -150 -110" stroke-width="6" fill="none"/></g>')
OSTRICH = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-20 0 L-10 -120 M30 0 L20 -120" stroke="#e0a888" stroke-width="10"/>'
           '<ellipse cx="0" cy="-160" rx="90" ry="60" fill="#2a2a2e"/><path d="M-90 -170 Q-130 -200 -110 -130" fill="#f3efe6"/>'
           '<path d="M60 -190 Q80 -300 90 -360" stroke="#e0b8a0" stroke-width="16" fill="none"/><ellipse cx="96" cy="-372" rx="22" ry="16" fill="#e0b8a0"/>'
           '<path d="M114 -372 L140 -366 L114 -360Z" fill="#e8c14a"/><circle cx="100" cy="-378" r="4" fill="#1a1a1a"/></g>')
def SCORE(a="49", b="0"):
    return ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-300" y="-150" width="600" height="300" rx="12" fill="#1f2a22"/>'
            '<text x="-150" y="-80" text-anchor="middle" font-size="40" font-weight="bold" fill="#e8c14a" stroke="none">MICHIGAN</text>'
            '<text x="150" y="-80" text-anchor="middle" font-size="40" font-weight="bold" fill="#e8c14a" stroke="none">STANFORD</text>'
            f'<text x="-150" y="80" text-anchor="middle" font-size="150" font-weight="bold" fill="#f3efe6" stroke="none">{a}</text>'
            f'<text x="150" y="80" text-anchor="middle" font-size="150" font-weight="bold" fill="#f3efe6" stroke="none">{b}</text></g>')
MICH = mk("modern", {"coat": "#1f2c6a", "hair": "#4a2f1c"})
MICH2 = mk("modern", {"coat": "#1f2c6a", "hair": "#c89a4a"})
STAN = mk("modern", {"coat": "#8a1f2a", "hair": "#3a2a1c"})
STAN2 = mk("modern", {"coat": "#8a1f2a", "hair": "#6a4a2a"})
REF = mk("easton", {"coat": "#2a2a30"})
STAD = lambda items, **kw: V("stadium", list(items), **kw)
RN = "\n\n#History #RoseBowl #RoseParade #NewYear #Pasadena #Shorts"
ST = {"label": "CHARIOTS", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+12%", "kind": "standalone",
  "story": "1 January 1902: the Tournament of Roses' first East-West football game (now counted as the first Rose Bowl), Michigan 49 Stanford 0, Stanford's captain asked to stop with 8 minutes left; no football again until 1916; after a year of polo, Roman chariot races (four-horse teams, after Ben-Hur) ran every New Year's Day 1904-1915, plus a 1913 ostrich race and a camel-vs-elephant race (the elephant won)",
  "copied_formula": "analyst 12-27 rule 2: famous anchor + absurd fact (no Short 3-10 days old with 500+ today), calendar anchor New Year's Day / Rose Bowl",
  "title": "The First Rose Bowl Was So Lopsided They Switched to Chariot Races #Shorts",
  "description": "January 1, 1902: Michigan beat Stanford 49-0 in Pasadena's first New Year's football game, today counted as the first Rose Bowl. Football didn't come back until 1916. In between: Roman chariot races, an ostrich race, and an elephant racing a camel. Newest full story: {LONG_URL}"
                 "\n\nAnimated story based on historical accounts. Sources: Library of Congress, \"1902 Rose Bowl: the first college bowl game\"; Sports Illustrated Vault, \"Ben-Hur Played the Rose Bowl\" (1968); Wikipedia, \"1902 Rose Bowl\" and \"Rose Parade\"." + RN + SUB,
  "blocks": [B("Roman chariot races instead of football.", v=STAD([R(TEAM(), 520, 690, .5, dx=30, dxDur=6), SO("NO FOOTBALL", y=170, fs=40)], cheer=True, focus=640)),
             B("New Year's Day, 1902. Pasadena, California, hosts its first big college football game.",
               v=STAD([MICH(560, 650, .95, face="happy"), STAN(730, 650, .95, face="stern")], cheer=True, badge=["JAN 1, 1902", "PASADENA"], focus=640)),
             B("Michigan against Stanford. It's a massacre. Forty-nine to nothing.", v=PLAIN([R(SCORE(), 640, 350, .62)], "#2a3a2a", focus=640)),
             B("With eight minutes left, Stanford's captain asks to stop. Michigan agrees.",
               v=STAD([STAN2(530, 650, .9, face="worry"), REF(640, 650, .8, face="calm"), MICH2(752, 650, .9, face="happy")], bubble={"text": "CAN WE STOP?", "x": 560, "y": 160, "at": .8}, focus=640)),
             B("The organizers drop football. Instead: Roman chariot races, like in Ben-Hur.",
               v=STAD([R(TEAM("#2f5d8c", "#3a2a22"), 510, 600, .4, dx=40, dxDur=7), R(TEAM(), 540, 700, .45, dx=40, dxDur=7), T("BEN-HUR!", fs=48, y=170, at=1.6, c="#e8c14a")], cheer=True, focus=640)),
             B("Four-horse chariots thunder around the track. One year, an elephant races a camel. The elephant wins.",
               v=STAD([R(CAMEL, 530, 640, .4, dx=20, dxDur=6), R(ELEPHANT, 730, 650, .4, dx=40, dxDur=6), T("ELEPHANT WINS", fs=36, y=170, at=2.4, c="#e8c14a")], cheer=True, focus=640)),
             B("Football only came back in 1916. Follow for more strange history. For twelve years, Pasadena watched",
               v=STAD([R(OSTRICH, 640, 650, .7, dx=80, dxDur=5)], cheer=True, badge=["1904-1915", "PASADENA"], focus=640))]}

shorts = [cuts[0], cuts[1], ST, cuts[2], cuts[3], cuts[4]]   # posting order: loop cut first, standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

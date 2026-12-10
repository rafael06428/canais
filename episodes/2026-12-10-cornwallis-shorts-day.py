# Shorts day 2026-12-10: 5 new cuts from the Cornwallis / U-1230 long (2026-12-09) + 1 standalone (Titanic found on a secret Navy mission).
# Reuses the 12-09 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-10-cornwallis-shorts-day.py /home/claude/ep
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-09-cornwallis-u1230-1944.build.py"), run_name="lib")
EP, B, V, P, I, R, FS, TAIL, SUB, K = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "FS", "TAIL", "SUB", "K"))
SEAFLOOR, SEA_BAND, CORN, WAKE, UB = G["SEAFLOOR"], G["SEA_BAND"], G["CORN"], G["WAKE"], G["UB"]
_SC = [x for c in EP["chapters"] for x in c["scenes"]]
S81 = json.loads(json.dumps(next(x for x in _SC if x["text"].startswith("They study the old records"))["v"]))
for _it in S81["items"]:
    if _it["k"] == "count": _it.update(at=.3, dur=1.4, fs=70, y=330)
GHOST = ('<g opacity=".45"><path d="M-420 0 L380 0 L440 -60 L-460 -60Z" fill="#14303c"/><rect x="-120" y="-120" width="180" height="60" fill="#14303c"/>'
         '<rect x="120" y="-150" width="40" height="90" fill="#14303c"/></g>')

cuts = [
 # 0 famous anchor (Christmas) + POV choice: how you sleep the last night
 {"label": "1 NIGHT LEFT", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "You're 1 Day From Home for Christmas. A U-Boat Is Watching #Shorts",
  "description": "December 2, 1944, off Maine: a Canadian freighter is one day from home for Christmas, and a German U-boat is already watching. Do you sleep in your clothes with your life jacket, or get comfortable? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #WW2 #Shorts" + SUB,
  "blocks": [B("a U-boat's periscope is already watching.", "You lie down in your coat."),
             B("December 1944, off Maine. You're nineteen, one day from home for Christmas.", "You can almost smell home."),
             B("Your ship runs dark. One glowing cigarette can be seen for miles.", "At night the ship runs dark."),
             B("Do you sleep in your clothes, life jacket in reach, or get comfortable for once?", "Here's your third choice. The bunks", fx=420),
             B("Sailors who'd been torpedoed before had a rule: boots on, always.", "Sailors who'd been torpedoed before"),
             B("By morning, a torpedo hits. Only five of forty-eight men make it. Because out there, all night,", "It hits the front of the ship")]},
 # 1 POV: in the water, the rafts, the rescue
 {"label": "5 OF 48", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "5 of 48 Men Reached the Rafts. You're in the December Sea #Shorts",
  "description": "December 3, 1944: the Cornwallis sank off Maine in minutes. Five of her 48 men reached the life rafts, were spotted by a plane and saved by a Maine fishing boat. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Shipwreck #Shorts" + SUB,
  "blocks": [B("the water is so cold it knocks the breath out of you.", "The water is so cold"),
             B("Your ship just went under in less than ten minutes. Forty-eight men were aboard.", "Behind you, the Cornwallis lifts"),
             B("Five of you reach the life rafts. You hold on, soaked and freezing.", "Five men reach the life rafts."),
             B("Hours pass. Just grey sea, wreckage, and the wind.", "Then there's just the grey sea"),
             B("Then a plane. It sees the rafts, circles, and calls for help.", "Hours pass. Then, a plane.", fx=560),
             B("A Maine fishing boat pulls all five aboard. Forty-three others never came home. Because in December, off Maine,", "A Maine fishing boat")]},
 # 2 strange object: the acoustic torpedo
 {"label": "THE GNAT", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "This Torpedo Hunted Ships by the Sound of Their Propellers #Shorts",
  "description": "The German acoustic torpedo the Allies called the Gnat steered itself toward a ship's propeller noise. In December 1944 one sank the Cornwallis off Maine. Full story: {LONG_URL}" + TAIL + "\n\n#History #WW2 #Submarine #Shorts" + SUB,
  "blocks": [B("hunted the sound of your propeller.", v=V("sea", [CORN(700, 470, .45, name=""), WAKE(470, 680, 640, 520, at=.1, dur=3.2), I("text", text="GNAT", fs=44, y=190, c="#e8c14a", at=.2)], time="dawn", horizon=420, focus=640)),
             B("1944. Through a periscope off Maine, a U-boat captain sees a lone freighter.", "Through the periscope of U-1230"),
             B("The Germans call his torpedo the Wren. The Allies call it the Gnat.", "Nobody on the Cornwallis sees it coming."),
             B("It steers itself toward propeller noise. After firing, the U-boat dives deep and goes silent, so it can't turn back on them.", v=V("underwater", [UB(760, 330, .5, peri=False, dx=-240, dxDur=7)], focus=640)),
             B("Allied ships learned to tow noisy decoys behind them to fool it.", "The gunners still watch the water."),
             B("But the Cornwallis sails alone. No escort, no noisemaker. Just a torpedo that", "It hits the front of the ship")]},
 # 3 parallel person: William Colepaugh
 {"label": "THE AMERICAN", "footer": FS, "rate": "+3%", "kind": "cut",
  "title": "A Former US Navy Man Came Home on a Nazi U-Boat #Shorts",
  "description": "William Colepaugh was born in Connecticut and served in the US Naval Reserve. In 1944 he landed in Maine from a German U-boat as a spy, then turned himself in to the FBI. Full story: {LONG_URL}" + TAIL + " Sources: FBI; Connecticut History (connecticuthistory.org).\n\n#History #WW2 #Spy #Shorts" + SUB,
  "blocks": [B("and he'd served in the US Navy.", "William Colepaugh is twenty-six"),
             B("1944. A German U-boat lands two spies on a snowy beach in Maine.", "Two German sailors row the spies"),
             B("One is William Colepaugh. He'd left a ship in Lisbon and offered himself to Germany.", "Aboard are two men in civilian clothes."),
             B("In New York, he drinks, spends the cash, and panics.", "But William Colepaugh is not built for this."),
             B("Then he turns himself in to the FBI, and they find his partner.", "A few days later he confesses"),
             B("His hanging was put off when Roosevelt died, and Truman spared him. The spy Germany sent was born in Connecticut,", "Both men are tried")]},
 # 4 discovery
 {"label": "FOUND", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "Found After 81 Years: Divers Sailed Over This Wreck Twice #Shorts",
  "description": "Volunteer divers of the Nomad Exploration Team searched more than 50 square miles of the Gulf of Maine for the Cornwallis, torpedoed in 1944. They found her in July 2026, after passing right over her twice. Full story: {LONG_URL}" + TAIL + "\n\n#Shipwreck #History #Maine #Shorts" + SUB,
  "blocks": [B("passed right over her twice.", v=V("sea", [R(GHOST, 640, 650, .55), I("boat", x=560, y=540, s=.8, dx=180, dxDur=7), I("text", text="TWICE", fs=44, y=200, c="#e8c14a", at=.3)], time="day", horizon=420, focus=640)),
             B("For eighty-one years, a torpedoed freighter lay lost off Maine. The biggest missing wreck in New England.", "For eighty years, the Cornwallis lies"),
             B("A team of volunteer divers from New Hampshire went looking, with old records and a towed sonar.", "In 2019, a team of volunteer divers"),
             B("They searched more than fifty square miles of sea floor.", v=S81),
             B("July 2026. A long shape on the screen. Divers went down almost four hundred feet, and it matched the old blueprints.", "Then, on July eleventh"),
             B("It was the Cornwallis, sunk by a U-boat in 1944. And in years of searching, their boat had", "They compare what they see")]},
]

# ---------- standalone: the Titanic was found on a secret Navy mission (1985) ----------
BALLARD = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#c9b98a", "hair": "#5a3a22"}, **kw)
NAVY = lambda x, y=640, s=1, **kw: P("airman47", x, y, s, look={"hair": "#8a8a8a"}, **kw)
TECH = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#2a4a6a", "hair": "#2a2018"}, **kw)
KNORR = lambda x=640, y=470, s=.55, **kw: dict({"k": "ship", "cargo": True, "name": "KNORR", "hullc": "#e8e4da", "funnelc": "#2a4a6a", "band": "#2a4a6a", "x": x, "y": y, "s": s, "lights": True}, **kw)
def SUBHULL(x, y, s=1, name=""):
    return R('<g stroke="#1a1a1a" stroke-width="6"><path d="M-260 0 Q-260 -50 -170 -55 L210 -55 Q290 -50 300 0 Q290 40 210 45 L-170 45 Q-260 40 -260 0Z" fill="#3a3f44"/>'
             '<path d="M-40 -55 L-20 -130 L80 -130 L90 -55Z" fill="#33383c"/><path d="M-260 0 L-310 -40 L-310 40Z" fill="#33383c"/></g>'
             + (f'<text x="20" y="20" text-anchor="middle" font-size="40" font-weight="bold" fill="#e6f2f8" stroke="none">{name}</text>' if name else ''), x, y, s)
STAMP = lambda txt: ('<g transform="rotate(-12)"><rect x="-210" y="-55" width="420" height="110" rx="8" fill="none" stroke="#b8322a" stroke-width="10"/>'
                     f'<text x="0" y="22" text-anchor="middle" font-size="62" font-weight="bold" fill="#b8322a">{txt}</text></g>')
DEBRIS = ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{c}" stroke="#1a1a1a" stroke-width="4" transform="rotate({r} {x} {y})"/>'
                 for x, y, w, h, c, r in ((120, 640, 60, 26, "#6a5a48", 10), (260, 625, 40, 40, "#8a6a4a", -8), (400, 650, 80, 22, "#5a4a3a", 4), (540, 630, 50, 30, "#7a6a5a", -14),
                                         (680, 645, 36, 36, "#e8e4da", 6), (820, 628, 70, 24, "#6a5a48", -6), (960, 648, 46, 28, "#8a6a4a", 12), (1100, 632, 60, 30, "#5a4a3a", -10)))
BOILER = ('<g stroke="#1a1a1a" stroke-width="6"><ellipse cx="0" cy="0" rx="150" ry="150" fill="#5a4a3a"/><ellipse cx="0" cy="0" rx="128" ry="128" fill="#4a3c30" stroke-width="4"/>'
          + ''.join(f'<circle cx="{x}" cy="{y}" r="34" fill="#2a221c"/><circle cx="{x}" cy="{y}" r="22" fill="#3a2e24" stroke-width="3"/>' for x, y in ((-62, 40), (62, 40), (0, -50)))
          + '<path d="M-150 0 Q-150 150 0 150" fill="none" stroke="#8a4a2a" stroke-width="10" opacity=".7"/></g>')
SCREEN = lambda inner: ('<g stroke="#1a1a1a" stroke-width="8"><rect x="-260" y="-190" width="520" height="380" rx="24" fill="#2a2a2e"/><rect x="-225" y="-158" width="450" height="316" fill="#123a4a"/></g>' + inner
                        + '<rect x="-225" y="-158" width="450" height="316" fill="none" stroke="#7ad0e0" stroke-width="2" opacity=".5"/>')
UW = lambda items, **kw: V("underwater", [R(SEAFLOOR)] + items, **kw)
ST = {"label": "12 DAYS", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%", "kind": "standalone",
  "story": "Robert Ballard's 1985 Titanic search, allowed only after a secret Navy survey of the sunken nuclear submarines Thresher and Scorpion",
  "copied_formula": "You Have 30 Hours on a Ship Carrying 10 Tons of Gold (682): you + exact amount of time; famous anchor Titanic + secret Navy mission",
  "title": "You Have 12 Days to Find the Titanic #Shorts",
  "description": "In 1985 the US Navy paid for Robert Ballard's robot camera only if he first secretly surveyed the sunken nuclear submarines Thresher and Scorpion. That left him 12 days to look for the Titanic. Newest full story: {LONG_URL}" + TAIL
                 + " Sources: National Geographic, \"The Titanic Was Found During a Secret Cold War Navy Mission\"; CBS News, \"Titanic: The untold story\"; History.com.\n\n#Titanic #History #ColdWar #Shorts" + SUB,
  "blocks": [B("was really a secret Navy mission.",
               v=V("sea", [KNORR(640, 470, .5), I("text", text="TOP SECRET", fs=44, y=200, c="#b8322a", at=.2)], time="night", horizon=420, focus=640, badge=["1985", "NORTH ATLANTIC"])),
             B("1985. Robert Ballard wants to find the Titanic. The Navy will pay for his robot camera, on one condition.",
               v=V("office", [BALLARD(560, 650, 1.1, face="happy"), NAVY(760, 650, 1.1, face="stern", flip=True)], focus=660,
                   bubble={"text": "ONE CONDITION", "x": 760, "y": 200, "at": "@condition", "tail": "center"})),
             B("First, he must secretly survey two sunken nuclear submarines.",
               v=UW([SUBHULL(640, 430, .6, "THRESHER"), SUBHULL(660, 620, .6, "SCORPION"), I("rov", x=700, y=200, s=.6, dx=-60, dxDur=6)], focus=640)),
             B("The subs take most of his time. That leaves him twelve days for the Titanic.",
               v=V("plain", [I("count", to=12, post=" DAYS", at=.4, dur=1.4, fs=80, y=400)], color="#1c2a44", focus=640)),
             B("From the subs he learned a trick: don't look for the ship. Look for its trail of debris.",
               v=UW([R(DEBRIS, 0, -40), I("rov", x=900, y=300, s=.7, dx=-420, dxDur=7), I("text", text="FOLLOW THE DEBRIS", fs=44, y=170, c="#e8c14a", at=.6)], focus=640)),
             B("Eight days in, a giant boiler appears on the screen.",
               v=V("radio", [R(SCREEN(f'<g transform="scale(.9)">{BOILER}</g>'), 640, 330, 1), TECH(530, 690, .85, face="shock", pose="armsup"), BALLARD(760, 690, .85, face="shock", flip=True)],
                   focus=640, badge=["SEPT 1, 1985", "NIGHT"])),
             B("For years, nobody knew the trip that found the Titanic",
               v=V("sea", [KNORR(640, 470, .5)], time="night", horizon=420, focus=640))]}

shorts = cuts[:2] + [ST] + cuts[2:]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

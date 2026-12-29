# Shorts day 2026-12-29: 5 new cuts from the Gallipoli long (2026-12-19) + 1 standalone (Julius Caesar's 445-day year, 46 BC; New Year anchor).
# Why Gallipoli and not Poon Lim (the most recent long): the 6 Poon Lim Shorts of 12-28/29 sat at 0-7 views after up to ~20 h, and the 12-27 Koepcke
# third-day cuts got 0-10. AGENT.md 12-27 rule: take the cuts from the recent long whose Shorts did best and still has unused moments: Gallipoli
# (cricket 1,113, 2 old tins 610 = the only 500+ Shorts of the last 10 days). Unused moments used here: the November "silent stunt", the late-November
# storm and frostbite, the 1 AM stores fire, the C party / last 2,000 men, Birdwood's storm the night after.
# Cut sources: the 12-19 builder's (Bean, AWM, Anzac Portal "Evacuation from Gallipoli 1915": "over 16,000 troops with frostbite and exposure",
#   "an accidental fire which began in the supply dump on North Beach at about 1am on 18 December 1915"; ASPI "Twelve days at Anzac").
# Standalone sources: IFLScience, "At 445 days, 46 BCE was the longest year in history" (two extra months between November and December; Suetonius:
#   "one of fifteen months, including the intercalary month"; annus confusionis; festivals of harvest and vintage out of season); Amusing Planet,
#   "46 BC: The 445-Day Year" (Julian year of 365 days + a leap day every 4 years; new year began 1 January 45 BC); Snopes, "Julius Caesar ... Gave Us
#   New Year's Day". Sosigenes of Alexandria as Caesar's astronomer: Pliny the Elder, Natural History 18.211 (via Wikipedia "Julian calendar").
# usage: python3 2026-12-29-gallipoli-shorts-day.py /home/claude/ep
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-19-gallipoli-1915.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, TAIL, SUB, TAGS, at, lk, SO, PLAIN, mk = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "TAIL", "SUB", "TAGS", "at", "lk", "SO", "PLAIN", "mk"))
YOU, MATE, MATE2, WHITE, TURK, TURK2 = (G[k] for k in ("YOU", "MATE", "MATE2", "WHITE", "TURK", "TURK2"))
CO, TR, SEAV, CRATES, BARGE = (G[k] for k in ("CO", "TR", "SEAV", "CRATES", "BARGE"))

cuts = [
 # D: loop cut (analyst 12-27 rule 3) + parallel person (Brudenell White) + "they [absurd action]" formula
 {"label": "SILENCE", "footer": FS, "rate": "+8%", "kind": "cut", "title": "An Entire Army Stopped Shooting for 3 Days. Nobody Told Them Why #Shorts",
  "description": "Gallipoli, November 24, 1915: the order came down the line. Don't fire. Not one shot. For three days the Anzac hills went silent, and the enemy crept out to look. It was a trick, and it helped an army escape. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("complete silence.", v=TR([YOU(640, 655, 1.2, face="look"), SO("SILENCE", y=170, fs=54)], time="dusk", focus=640)),
             B("Gallipoli, 1915. After seven months of war, a strange order. Don't fire. Not one shot.", "November twenty-fourth. A strange order"),
             B("For three days, the whole hillside goes quiet. Nobody tells the soldiers why.", "Nobody tells you why."),
             B("The Turkish soldiers creep out to look. Are they gone? No. The trenches are still full.", "Across the way, the Ottoman"),
             B("It's the idea of a staff officer, Brudenell White. He's teaching the enemy that silence means nothing.", "That's exactly the idea"),
             B("Weeks later, his whole army leaves in secret, and the quiet doesn't give it away.", "For hours, thousands of men file past you"),
             B("Full story on the channel. The trick that saved them was", "Nobody tells you why.")]},
 # E: exact number + deadline (Birdwood's storm)
 {"label": "1 MORE DAY", "footer": FS, "rate": "+6%", "kind": "cut", "title": "One Day Later, a Storm Would Have Trapped 3,000 Men on This Beach #Shorts",
  "description": "Anzac Cove, December 1915: the last men slipped away at 4:10 AM on December 20. The very next night the weather broke. General Birdwood said 3,000 men could have been trapped on the beach. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("one more day.", v=SEAV([SO("1 MORE DAY", y=170, fs=44)], wreckpier=True, storm=3, ships=0, focus=520)),
             B("Gallipoli, December 1915. An army has to leave a beach, in secret, under the enemy's guns.", "December twelfth. The men are told"),
             B("Some generals fear they'll lose half the men.", v=PLAIN([T("HALF", fs=96, y=300, at=.2, c="#ff6a5a"), T("THE MEN?", fs=50, y=400, at=.5, c="#f3efe6")], "#22303a", focus=640)),
             B("Night after night, the boats slip in. The last men leave at ten past four in the morning.", "Nobody comes. At ten past four"),
             B("The number wounded at Anzac on that last night? Two.", "The generals had feared losing half"),
             B("And the very next night, the weather breaks. A storm smashes into the beach.", v=SEAV([T("DEC 21", fs=50, y=170, c="#f3efe6", at=.3)], wreckpier=True, storm=3, ships=0, fx=["rain"], focus=520)),
             B("General Birdwood said three thousand men could've been trapped. Full story on the channel. If they'd waited", "The generals had feared losing half")]},
 # A: "you must choose" (the C party, the last 2,000)
 {"label": "2,000 MEN", "footer": FS, "rate": "+8%", "kind": "cut", "title": "2,000 Men Had to Pretend to Be an Army. Would You Stay Behind? #Shorts",
  "description": "Anzac Cove, December 19, 1915: as 41,000 men slipped away, fewer than 2,000 stayed in the trenches to keep firing so the enemy wouldn't notice. Men argued to be among them. Would you have stayed? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("two thousand men, pretending to be an army.", v=TR([MATE(430, 655, 1.0, face="stern"), YOU(640, 655, 1.15, face="stern"), MATE2(850, 655, 1.0, face="stern"), SO("2,000 MEN", y=170, fs=54)], focus=640)),
             B("Gallipoli, December 1915. Forty-one thousand soldiers are secretly leaving, a few thousand every night.", "And every night, after dark"),
             B("On the last night, someone has to stay behind and keep shooting, so the enemy thinks nothing has changed.", "The C party stays until the end"),
             B("If anything goes wrong, they won't get home. And still, men argue to be picked.", "And the strange thing is, men argue"),
             B("Your choice. Leave early and be safe? Or stay with the last ones?",
               v=TR([YOU(640, 655, 1.2, face="worry")], time="dusk", bubble={"text": "LEAVE EARLY?", "x": 560, "y": 150}, bubble2={"text": "STAY?", "x": 760, "y": 300, "at": 2.2, "tail": "right"}, focus=640)),
             B("By eleven, you fire one shot here, run twelve yards, and fire again.", v=TR([YOU(640, 655, 1.15, face="stern", pose="run")], bubble={"text": "BANG!", "x": 640, "y": 170, "at": .3}, focus=640)),
             B("Full story on the channel. All night, they were fewer than", "By eleven o'clock, fewer than two thousand")]},
 # B: "you must choose" (the 1 AM fire)
 {"label": "1 AM FIRE", "footer": FS, "rate": "+8%", "kind": "cut", "title": "1 AM: A Fire Lights Up the Beach You're Secretly Escaping From #Shorts",
  "description": "Anzac Cove, 1 AM, December 18, 1915: in the middle of a secret evacuation, a pile of stores on North Beach caught fire by accident and lit up the beach under the enemy's guns. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("the whole beach, lit up like day.", v=CO([R(CRATES(), 640, 600, 1.0), I("campfire", x=580, y=590, s=1.3), I("campfire", x=700, y=595, s=1.25), I("campfire", x=640, y=540, s=1.2), SO("1 AM", y=170, fs=54)], time="night", fx=["embers", "glow"], focus=640)),
             B("Gallipoli, December 1915. Your army is sneaking away at night, so the enemy won't notice.", "And every night, after dark"),
             B("Then, at one in the morning, a pile of stores catches fire by accident.", "Then, the disaster."),
             B("The flames light up the beach. The enemy is watching from the hills.", "Across the way, the Ottoman"),
             B("Your choice. Fight the fire, and be seen? Or keep loading the boats?",
               v=CO([I("campfire", x=360, y=640, s=1.2), YOU(680, 655, 1.15, face="shock")], time="night", fx=["embers", "glow"], bubble={"text": "FIGHT IT?", "x": 560, "y": 150}, bubble2={"text": "KEEP GOING?", "x": 760, "y": 300, "at": 2.2, "tail": "right"}, focus=640)),
             B("You hold your breath. A few shells come in. But no attack.", "You hold your breath."),
             B("That night, ten thousand more men slip away. Full story on the channel. They'd crossed", "You hold your breath.")]},
 # C: strange number (snow, 16,000 frostbite)
 {"label": "SNOW", "footer": FS, "rate": "+8%", "kind": "cut", "title": "It Snowed at Gallipoli, and 16,000 Men Were Treated for Frostbite #Shorts",
  "description": "Late November 1915: a storm brought snow and floods to Gallipoli. Trenches at Suvla flooded, then froze, and over 16,000 men were treated for frostbite and exposure. Within a month, the whole army had slipped away. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("snow, at Gallipoli.", v=TR([YOU(640, 655, 1.15, face="shock", pose="armsup"), SO("SNOW?", y=170, fs=54)], snow=True, fx=["snow"], time="grey", focus=640)),
             B("November 1915. Australians who'd never seen snow are stuck in trenches on the coast of Turkey.", "Then the weather attacks both sides"),
             B("A storm hits. Up the coast, at Suvla, the trenches flood. Then the water freezes.", "Up the coast, at Suvla"),
             B("Sixteen thousand men are treated for frostbite and exposure. About two hundred and eighty die.", "About two hundred and eighty die."),
             B("Now everyone can see it. Nobody can hold this place through a winter.", "Lord Kitchener himself"),
             B("Within a month, the whole army slips away at night, and almost nobody is hurt.", "And every night, after dark"),
             B("Full story on the channel. It all began with", "Then the weather attacks both sides")]},
]

# ---------- standalone: Julius Caesar's 445-day year (46 BC) ----------
def CAL(day="31", month="DECEMBER", fs=200, mfs=44):
    return ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-170" y="-200" width="340" height="400" rx="14" fill="#f3efe6"/>'
            '<rect x="-170" y="-200" width="340" height="100" rx="14" fill="#b8322a"/>'
            + ''.join(f'<circle cx="{x}" cy="-200" r="14" fill="#3a3a3e"/>' for x in (-90, 90)) +
            f'<text x="0" y="-130" text-anchor="middle" font-size="{mfs}" font-weight="bold" fill="#fff" stroke="none">{month}</text>'
            f'<text x="0" y="{40 + fs * .35:.0f}" text-anchor="middle" font-size="{fs}" font-weight="bold" fill="#2a2418" stroke="none" font-family="Georgia, serif">{day}</text></g>')
LAUREL = ('<g stroke="#1a1a1a" stroke-width="3">' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="16" ry="8" fill="#6a9a3e" transform="rotate({a} {x} {y})"/>' for x, y, a in
          ((-70, -10, 60), (-62, -36, 40), (-46, -56, 20), (-24, -68, 5), (70, -10, -60), (62, -36, -40), (46, -56, -20), (24, -68, -5))) + '</g>')
WHEAT = ('<g stroke="#1a1a1a" stroke-width="4">' + ''.join(f'<path d="M{x} 0 L{x + d} -170" stroke="#c8a04a" stroke-width="6"/>' + ''.join(f'<ellipse cx="{x + d * k / 6:.0f}" cy="{-120 - k * 9}" rx="9" ry="16" fill="#e8c14a"/>' for k in range(6)) for x, d in ((-40, -30), (0, 0), (40, 30))) + '</g>')
CAESAR = mk("modern", {"coat": "#f3efe6", "hair": "#6a5a4a", "sash": "#8a1f2a", "long": 1})
ASTRO = mk("modern", {"coat": "#3a4a7a", "hair": "#d8d8d0", "beard": 1, "long": 1})
def CZ(x, y, s, **kw):
    """Caesar + laurel wreath on his head"""
    return [CAESAR(x, y, s, **kw), R(LAUREL, x, y - 218 * s, s * 1.05)]
RN = "\n\n#History #JuliusCaesar #NewYear #AncientRome #Shorts"
ST = {"label": "445 DAYS", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+12%", "kind": "standalone",
  "story": "46 BC, 'year of confusion': to bring Rome's drifting calendar back in line with the seasons before the Julian calendar (365 days + leap day every 4 years, astronomer Sosigenes of Alexandria) began on 1 January 45 BC, Julius Caesar added two extra months between November and December; the year lasted 445 days (15 months, per Suetonius)",
  "copied_formula": "analyst 12-27 rule 2: famous anchor + absurd fact (cricket under shellfire 1,113, 9 days old; 2 old tins 610), calendar anchor New Year's Day",
  "title": "Julius Caesar Made One Year Last 445 Days #Shorts",
  "description": "46 BC: Rome's calendar had drifted so far that harvest festivals no longer fell at harvest time. To fix it, Julius Caesar made one year 445 days long. That's why your New Year starts on January 1. Newest full story: {LONG_URL}"
                 "\n\nAnimated story based on historical accounts. Sources: IFLScience, \"At 445 days, 46 BCE was the longest year in history\" (after Suetonius); Amusing Planet, \"46 BC: The 445-Day Year\"." + RN + SUB,
  "blocks": [B("four hundred and forty-five days.", v=PLAIN([R(CAL("445", "ONE YEAR", 170), 640, 330, .8)], "#4a3a32", focus=640)),
             B("Rome, 46 BC. Julius Caesar rules the city, but not its calendar.",
               v=V("plain", CZ(640, 660, 1.2, face="stern"), color="#7a5a3a", badge=["46 BC", "ROME"], focus=640)),
             B("It's drifted so far, the harvest festivals fall nowhere near the harvest.",
               v=V("fields", CZ(560, 650, 1.05, face="worry") + [R(WHEAT, 800, 620, 1.1)], time="grey", fx=["snow"], bubble={"text": "HARVEST?", "x": 640, "y": 160, "at": 1.2}, focus=640)),
             B("An astronomer helps him build a new one: 365 days, and a leap day every four years.",
               v=V("plain", CZ(545, 660, .9, face="calm") + [ASTRO(745, 660, .9, face="happy", pose="point"), T("365 + 1", fs=54, y=160, at="@three", c="#e8c14a")], color="#2a2f4a", focus=640)),
             B("But first, the seasons must catch up. So Caesar adds two extra months. That year has fifteen months.",
               v=PLAIN([R(CAL("+2", "MONTHS", 170), 640, 330, .8), T("15 MONTHS", fs=46, y=110, at="@fifteen", c="#e8c14a")], "#4a3a32", focus=640)),
             B("On January first, 45 BC, it starts. That's why your year begins in January.",
               v=PLAIN([R(CAL("1", "JANUARY"), 640, 330, .8)], "#2a3a5a", focus=640)),
             B("Romans called it the year of confusion. Follow for more history. It lasted")]}

shorts = [cuts[0], cuts[1], ST, cuts[2], cuts[3], cuts[4]]   # posting order: loop cut first, standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

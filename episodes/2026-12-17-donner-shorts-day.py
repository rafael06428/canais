# Shorts day 2026-12-17: 5 new cuts from the Donner Party long (2026-12-16) + 1 standalone (Hoxne Hoard, found while looking for a lost hammer, 1992).
# Reuses the 12-16 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-17-donner-shorts-day.py /home/claude/ep
# Stark / Starved Camp: Donner Summit Historical Society "Heroism and Pathos on Donner Summit" (James Breen: "myself and others owe our lives"
# to Stark's "great bodily strength, and unexcelled courage"); C. F. McGlashan, History of the Donner Party (1880); HISTORY (Dave Roos).
# Alder Creek: Kelly J. Dixon et al. (2003-04 excavations: hearth, burned bone of cattle, horse, deer, dog; no human bone).
# Pioneer Monument: base 22 ft = the snow depth of 1846-47 (Donner Memorial State Park).
# Standalone: Smithsonian Magazine "A Search for a Lost Hammer Led to the Largest Cache of Roman Treasure Ever Found in Britain";
# World History Encyclopedia "The Roman Hoxne Hoard" (16 Nov 1992, Eric Lawes, Peter Whatling's hammer, 14,865 coins, ~200 objects, British Museum).
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-16-donner-party-1846.build.py"), run_name="lib")
EP, B, V, P, I, R, FS, TAIL, SUB, at = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "FS", "TAIL", "SUB", "at"))
YOU, YOUW, STARK, BREEN, KID, GEORGE, TAMSEN, DIXON = (G[k] for k in ("YOU", "YOUW", "STARK", "BREEN", "KID", "GEORGE", "TAMSEN", "DIXON"))
MONUMENT, HEARTH, ROAD, LAKE, CAMP, WAGON, OX = (G[k] for k in ("MONUMENT", "HEARTH", "ROAD", "LAKE", "CAMP", "WAGON", "OX"))
K = "#1a1a1a"
TAGS = "\n\n#History #POV #DonnerParty #Shorts"

PIT = ('<ellipse cx="0" cy="0" rx="260" ry="70" fill="#5a6a78" stroke="#1a1a1a" stroke-width="5"/>'
       '<ellipse cx="0" cy="8" rx="210" ry="50" fill="#2a2a30" stroke="#1a1a1a" stroke-width="4"/>')

# ---------- cuts from the long (moments not used by the 12-16 Shorts) ----------
cuts = [
 # A: POV choice + exact number (resting one night below the pass)
 {"label": "8 DAYS", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "You Rest One Night Below the Pass. Then It Snows for 8 Days #Shorts",
  "description": "November 1846: the Donner Party reaches the Sierra Nevada pass as the first snow falls. Push over on foot tonight, or rest and try in the morning? They rested. That night a storm buried the pass. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("it snows for eight days.", v=V("andes", [YOUW(640, 660, 1.05, face="shock"), I("text", text="8 DAYS", fs=54, y=150, at=0, c="#e8c14a")], time="night", storm=2, fx=["snow", "wind"], focus=640)),
             B("October 1846. Your wagon train reaches a lake high in the Sierra Nevada. The pass is just above you.", "The end of October"),
             B("But snow is already falling. Up at the pass, it's several feet deep. The oxen flounder.", "You try to cross, again and again"),
             B("Leave the wagons and push over on foot tonight? Or rest, and try again in the morning?", "Your choice. Leave the wagons"),
             B("Exhausted, they rest. That night, a storm buries the pass.", "Exhausted, they rest"),
             B("About sixty people are trapped by the lake for the whole winter. Because they rested one night, and then", "You're trapped. About sixty people")]},
 # B: POV choice + exact number (the First Relief can take 23)
 {"label": "23 PEOPLE", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "Rescuers Can Carry Out 23 People. You're Starving. Go or Wait? #Shorts",
  "description": "February 18, 1847: the First Relief reaches the Donner Party's snowed-in cabins. They can take only 23 people over the Sierra Nevada. Do you go now, weak and starving, or wait for the next rescue? Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("twenty-three people.", v=LAKE([CAMP(.95, 640), I("text", text="23 PEOPLE", fs=54, y=150, at=0, c="#e8c14a")], time="day", fx=[], focus=640)),
             B("February 1847. You've been trapped all winter with the Donner Party, in cabins under ten feet of snow.", "February eighteenth, 1847", fx=380),
             B("Then faces appear on the snow. Rescuers from California! One woman asks if they've come from heaven.", "Faces come up out of the snow"),
             B("But they can only carry so much food. They'll take twenty-three people. Everyone else must wait.", "The rescuers can only carry"),
             B("Go now, weak and starving, over the pass? Or stay, and wait for the next rescue?", "Your choice. Go now, weak"),
             B("More rescuers came, all through the spring. But that first time, they could only carry out", "The last survivor is brought out")]},
 # C: strange object + exact number (Pioneer Monument)
 {"label": "22 FEET", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "This Monument Is 22 Feet Tall. That's How Deep the Snow Was #Shorts",
  "description": "Near Donner Lake, California, the Pioneer Monument's stone base is 22 feet tall: the depth of the snow in the winter of 1846-47, when the Donner Party was trapped there. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("how deep the snow was.", v=ROAD([R(MONUMENT, 640, 660, .75), I("text", text="22 FEET", fs=54, y=150, at=0, c="#e8c14a")], time="day", fx=[], focus=640)),
             B("Near Donner Lake, in California, stands a stone monument to the pioneers. Its base is twenty-two feet tall.", "Today, near the lake, stands the Pioneer Monument", fx=860),
             B("Winter 1846. The Donner Party is trapped right here, in cabins by the lake, below a mountain pass.", "Behind them, about sixty more wait", fx=380),
             B("It snows, and snows. The drifts reach the roofs. Some days, people climb out through a hole in the snow.", "Outside, the snow keeps rising"),
             B("When rescuers finally arrive in February, the snow is more than ten feet deep, and still rising.", "February eighteenth, 1847", fx=400),
             B("So the builders made the base twenty-two feet tall, to show you", "Today, near the lake, stands the Pioneer Monument")]},
 # D: parallel person (John Stark at Starved Camp)
 {"label": "2 AT A TIME", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "He Carried Starving Children Out of the Snow, 2 at a Time #Shorts",
  "description": "March 1847: a group of Donner Party survivors, most of them children, were stuck in a snow pit later called Starved Camp. Rescuer John Stark refused to leave anyone behind and carried the little ones out one or two at a time. Full story: {LONG_URL}" + TAIL + " Sources: Donner Summit Historical Society; C. F. McGlashan, History of the Donner Party (1880)." + TAGS + SUB,
  "blocks": [B("two children at a time.", v=ROAD([STARK(640, 650, 1.2, face="stern", pose="walk"), KID(560, 560, .5), KID(730, 560, .5, c="#6a5a7a"), I("text", text="2 AT A TIME", fs=50, y=150, at=0, c="#e8c14a")], time="day", focus=640)),
             B("March 1847. A storm traps a group of Donner Party survivors in a pit in the snow, around a little fire.",
               v=ROAD([R(PIT, 640, 640, .7), I("campfire", x=640, y=650, s=.8), BREEN(530, 650, .85, face="sad", pose="sit"), KID(745, 650, .5), KID(800, 650, .45, c="#6a5a7a")], time="night", fx=["snow"], badge=["MARCH 1847", "STARVED CAMP"], focus=640)),
             B("Most of them are children. The men who brought them this far had to go on ahead, for food.",
               v=ROAD([KID(520, 650, .6, face="sad"), KID(640, 650, .55, c="#6a5a7a", face="worry"), KID(760, 650, .5, c="#4a6a5a", face="sad"), I("campfire", x=640, y=690, s=.7)], time="night", fx=["snow"], focus=640)),
             B("A new rescue party arrives. They can't carry everyone. Some want to take only a few.",
               v=ROAD([STARK(530, 650, 1, face="stern"), P("miner", 760, 650, .95, look={"coat": "#5a4a3a", "beard": 1}, face="worry", pose="point")], time="day", bubble={"text": "ONLY A FEW?", "x": 680, "y": 220, "tail": "right"}, focus=640)),
             B("But one big man, John Stark, says no. He won't abandon them.",
               v=ROAD([STARK(640, 650, 1.2, face="stern")], time="day", bubble={"text": "NOT ONE!", "x": 640, "y": 200}, focus=640)),
             B("Joking to keep their spirits up, he brings them down the mountain, carrying the little ones", "In the Third Relief, a big man named John Stark")]},
 # E: discovery + famous anchor (the Donners' hearth at Alder Creek)
 {"label": "THE HEARTH", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "Found After 157 Years in the Sierra Nevada: The Donner Family's Hearth #Shorts",
  "description": "Winter 1846-47: George and Tamsen Donner's families sheltered at Alder Creek, six miles from the lake. In 2003 archaeologists found a hearth there, with burned bones of cattle, horses, deer and a dog, and no human bones. Full story: {LONG_URL}" + TAIL + " Source: Kelly J. Dixon et al., Alder Creek excavations." + TAGS + SUB,
  "blocks": [B("the Donner family's hearth.", v=ROAD([R(HEARTH, 640, 600, 1.4), I("text", text="157 YEARS", fs=54, y=150, at=0, c="#e8c14a")], time="day", fx=[], focus=640)),
             B("Winter 1846. Six miles from the lake, the Donner families shelter in tents and brush huts, at a place called Alder Creek.", "Six miles back, at a place called Alder Creek", fx=700),
             B("George Donner is dying. His wife Tamsen could leave, but stays with him. Neither survives.", "At Alder Creek, George Donner is dying", fx=820),
             B("Over time, the exact spot of their camp was forgotten, and argued about.",
               v=ROAD([I("tree", x=520, y=640, s=.8), I("tree", x=780, y=640, s=.9)], time="day", fx=[], bubble={"text": "WHERE?", "x": 640, "y": 220}, focus=640)),
             B("In 2003, archaeologists dig there. They find a hearth, and burned bones of cattle, horses, deer, and a dog.", "Over a century and a half later, archaeologists dig"),
             B("No human bones, just a hungry winter. Found after a hundred and fifty-seven years,", "They find no human bones there")]},
]

# ---------- standalone: the Hoxne Hoard, found while looking for a lost hammer (16 Nov 1992) ----------
HAMMER = ('<g stroke="#1a1a1a" stroke-width="5"><rect x="-14" y="-40" width="28" height="240" rx="8" fill="#a8743a"/>'
          '<path d="M-90 -80 L80 -80 L100 -60 L100 -20 L-90 -20 Q-110 -50 -90 -80Z" fill="#7a7e86"/><path d="M-80 -70 L60 -70" stroke="#c8ccd4" stroke-width="6"/></g>')
DETECTOR = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M0 0 L-150 230" stroke="#3a3a3e" stroke-width="10"/><rect x="-30" y="-20" width="50" height="34" rx="6" fill="#e8c14a"/>'
            '<ellipse cx="-170" cy="244" rx="70" ry="20" fill="#2a2a2e"/></g>')
SPOONS = ''.join(f'<g transform="translate({x},0) rotate({r})" stroke="#1a1a1a" stroke-width="4"><ellipse cx="0" cy="-70" rx="26" ry="38" fill="#d8dce4"/><path d="M0 -32 L0 90" stroke="#c8ccd4" stroke-width="12"/><path d="M0 -32 L0 90" fill="none"/></g>' for x, r in ((-90, -20), (-30, -6), (30, 8), (90, 22)))
CHAIN = '<path d="M-160 0 Q0 120 160 0" fill="none" stroke="#e8b928" stroke-width="12"/><path d="M-160 0 Q0 120 160 0" fill="none" stroke="#1a1a1a" stroke-width="3" stroke-dasharray="6 10"/>'
FARMER = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#4a5a3a", "hair": "#6a5a4a"}, **kw)
ERIC = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#3a4a6a", "hair": "#cfcfcf", "glasses": 1}, **kw)

ST = {"label": "LOST HAMMER", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+4%", "kind": "standalone",
  "story": "16 November 1992, Hoxne, Suffolk: retired gardener Eric Lawes, metal-detecting for tenant farmer Peter Whatling's lost hammer, found a late Roman hoard; Suffolk archaeologists excavated it the next day: 14,865 gold, silver and bronze coins plus about 200 gold and silver objects, buried early 5th century AD; now in the British Museum, with the hammer",
  "copied_formula": "analyst rule 3 (2026-12-13): discovery mechanism 'Found by/while [ordinary thing]: [famous treasure]' (no 3-10-day-old Short with 500+ on 12-17)",
  "title": "Found While Looking for a Lost Hammer: Nearly 15,000 Roman Coins #Shorts",
  "description": "November 1992, Suffolk, England: a farmer lost his hammer in a field, and a friend with a metal detector came to find it. Instead he found the Hoxne Hoard: nearly 15,000 Roman coins and about 200 gold and silver objects, buried some 1,600 years ago. Newest full story: {LONG_URL}" + TAIL
                 + " Sources: Smithsonian Magazine; World History Encyclopedia; British Museum.\n\n#HoxneHoard #History #Archaeology #Treasure #Shorts" + SUB,
  "blocks": [B("a lost hammer.", v=V("plain", [R(HAMMER, 610, 420, 1), I("gold", x=700, y=580, s=.6, n=3), I("text", text="LOST HAMMER", fs=40, y=150, at=0, c="#e8c14a")], color="#4a3a28", focus=640)),
             B("November 1992, England. A farmer loses his hammer, somewhere in a muddy field.",
               v=V("fields", [FARMER(560, 640, 1.05, face="worry"), I("text", text="?", fs=90, y=260, at=.5, c="#fff")], time="grey", badge=["NOV 1992", "SUFFOLK, ENGLAND"], focus=640)),
             B("A friend, Eric Lawes, comes to help, with a metal detector.",
               v=V("fields", [ERIC(600, 640, 1.05, face="look"), R(DETECTOR, 650, 470, .9)], time="grey", focus=640)),
             B("The detector beeps. It's not the hammer. It's silver spoons, gold jewelry, and Roman coins.",
               v=V("plain", [R(SPOONS, 480, 420, 1), R(CHAIN, 800, 330, .8), I("coins", x=760, y=520, n=7)], color="#3a2a1c", bubble={"text": "BEEP!", "x": 640, "y": 150}, focus=640)),
             B("Archaeologists dig out the rest. Nearly fifteen thousand coins, buried about sixteen hundred years ago.",
               v=V("plain", [I("gold", x=640, y=500, s=1.2, n=6), I("count", to=14865, post=" COINS", at=.3, dur=2.2, fs=60, y=210, c="#e8c14a")], color="#2a2a30", focus=640)),
             B("It's now in the British Museum. And the hammer? They found it too, and it's on display. All because someone went looking for",
               v=V("museum", [R(HAMMER, 640, 380, .9)], focus=640))]}

shorts = cuts[:2] + [ST] + cuts[2:]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

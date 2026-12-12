# Shorts day 2026-12-12: 5 new cuts from the Franklin long (2026-12-11) + 1 standalone (JFK's PT-109 coconut message, 1943).
# Reuses the 12-11 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-12-franklin-shorts-day.py /home/claude/ep
# Standalone sources: National Archives, Prologue Magazine (2003) "Kennedy's PT-109"; JFK Library / National Archives catalog,
# "Coconut Shell Bearing Rescue Message"; Smithsonian Magazine, "Why JFK Kept a Coconut Shell in the Oval Office".
# Monkey: Canadian Geographic, "The animals of the Franklin expedition". Lady Jane: Dartmouth "Lady Franklin's involvement" (Taylor's 1850 message to Congress).
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-11-franklin-1845.build.py"), run_name="lib")
EP, B, V, P, I, R, FS, TAIL, SUB = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "FS", "TAIL", "SUB"))
YOUB, INUK, FRANK, JANE, HOBSON, MONKEY, CAIRN = (G[k] for k in ("YOUB", "INUK", "FRANK", "JANE", "HOBSON", "MONKEY", "CAIRN"))
SEA_BAND = G["SEA_BAND"]

cuts = [
 # A: POV choice + object (the tins)
 {"label": "3 YEARS OF TINS", "footer": FS, "rate": "+10%", "kind": "cut",
  "title": "You Have 3 Years of Food in Tins, and the Ice Won't Melt #Shorts",
  "description": "1846: Franklin's ships are frozen into the Arctic ice with 129 men and three years of food, almost all of it in tins. Do you trust the tins, or hunt? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Franklin #Shorts" + SUB,
  "blocks": [B("and the ice won't melt.", "You can't know it yet, but the summer melt"),
             B("1845. You sail into the Arctic with a hundred and twenty-nine men, to find the Northwest Passage.", "Two Royal Navy ships, Erebus and Terror"),
             B("Your ship carries thousands of tins of meat, soup and vegetables. Three years of food.", "Thousands of tins of preserved meat"),
             B("Then the ice closes around you. Trust the tins, or hunt? There's almost nothing out here to hunt.", "Your next choice. Trust the tins"),
             B("Much later, scientists found high levels of lead in three sailors' graves. Maybe from the solder sealing the tins.", "They find very high levels of lead."),
             B("Historians still argue how much it mattered. Not one man came home. Because you have three years of food in tins,", "Not one of the hundred and twenty-nine men ever reached home.")]},
 # B: POV choice (stay with the Inuit or march on)
 {"label": "STAY OR MARCH", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "You're Starving in the Arctic. Hunters Offer You Seal Meat. Stay? #Shorts",
  "description": "Summer 1848: the last men of the Franklin expedition meet Inuit hunters who share seal meat with them. Do you stay and learn their ways, or march on with your officers? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #Arctic #Shorts" + SUB,
  "blocks": [B("do you stay with them?", v=V("ice", [YOUB(560, 650, 1.05, face="worry"), INUK(760, 650, .95, face="calm")], time="dusk",
                                                       bubble={"text": "STAY?", "x": 560, "y": 160}, bubble2={"text": "MARCH ON?", "x": 740, "y": 300, "at": .8, "tail": "right"}, focus=640)),
             B("1848. You've walked for weeks, dragging boats across the Arctic ice. You're starving.", "April twenty-sixth. The march begins"),
             B("One evening, you meet a family of Inuit hunters, camped by the shore.", "Meanwhile, the others keep walking."),
             B("They share seal meat with you, and talk with a tall officer they call Aglooka.", "Many think Aglooka was Crozier"),
             B("But they can't feed forty men. Do you stay and live like them, or march on in your navy uniform?", v=V("ice", [INUK(540, 650, .95, face="sad", pose="walk", flip=True), YOUB(760, 650, 1, face="worry")], time="dusk", fx=["snow"], focus=640)),
             B("The men marched on, and none came home. A doctor who did live like the Inuit walked that coast safely. So, if they offer you seal meat,", "John Rae did exactly that")]},
 # C: strange animal
 {"label": "JACKO", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "A Monkey Sailed With 129 Men to Find the Northwest Passage #Shorts",
  "description": "In 1845 Sir John Franklin sailed into the Arctic with 129 men, a steam engine from a railway locomotive, an old Newfoundland dog named Neptune, a cat, and a monkey named Jacko. Full story: {LONG_URL}" + TAIL + "\n\n#History #Animals #Franklin #Shorts" + SUB,
  "blocks": [B("and a monkey named Jacko.", v=V("deck", [R(MONKEY, 640, 640, 1.4)], time="day", bubble={"text": "JACKO", "x": 640, "y": 250}, focus=640)),
             B("1845. Two Royal Navy ships leave London to find a sea route over the top of North America.", "May nineteenth, 1845."),
             B("On board, a hundred and twenty-nine men, live cattle, and a steam engine from a railway train.", "Each ship has a steam engine"),
             B("And pets. An old Newfoundland dog named Neptune, a cat, and a monkey, a gift from Lady Franklin.", "And on board, a Newfoundland dog", fx=420),
             B("The sailors made clothes for her. Sir John Franklin wrote home that she was a notorious thief.",
               v=V("deck", [FRANK(540, 650, 1.05, face="happy"), R(MONKEY, 780, 640, 1)], time="day", bubble={"text": "THIEF!", "x": 600, "y": 210}, focus=640)),
             B("Then the ice closed in. Not one man came home. They'd sailed into the Arctic with an old dog, a cat,", "September twelfth, 1846.")]},
 # D: parallel person + famous anchor (the US President)
 {"label": "LADY JANE", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "She Wrote to the US President to Find Her Lost Husband #Shorts",
  "description": "When Sir John Franklin vanished in the Arctic, his wife Lady Jane Franklin wrote to the Navy, the newspapers and US President Zachary Taylor, and spent her own money on the search. Full story: {LONG_URL}" + TAIL + "\n\n#History #Franklin #LadyFranklin #Shorts" + SUB,
  "blocks": [B("she wrote to the President of the United States.",
               v=V("desk", [JANE(640, 650, 1.1, face="stern", pose="write")], bubble={"text": "MR. PRESIDENT", "x": 640, "y": 190}, badge=["1849", "LONDON"], focus=640)),
             B("1848. Sir John Franklin and a hundred and twenty-nine men have vanished in the Arctic. No letters. No sign.", "In October, the sun sets"),
             B("In London, his wife, Lady Jane Franklin, refuses to give up.", "In London, one woman refuses"),
             B("She writes to the Navy, to the newspapers, and in 1849, to President Zachary Taylor.", "She writes to the Navy, to newspapers", fx=520),
             B("He asks Congress to help, and American ships sail north to look for her husband.", "More than thirty expeditions sail"),
             B("Years later, the little ship she paid for herself finds his men's last note, under a pile of stones. To find her husband,", "In May, Lieutenant William Hobson")]},
 # E: discovery (the cairn note)
 {"label": "THE NOTE", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "Found Under a Pile of Stones: The Last Note From 129 Lost Men #Shorts",
  "description": "In 1847 Franklin's men left a note in a stone cairn: 'All well.' A year later, two officers wrote the truth in its margins. Searchers found it in 1859. Full story: {LONG_URL}" + TAIL + "\n\n#History #Franklin #Arctic #Shorts" + SUB,
  "blocks": [B("the only words they ever left.", v=V("ice", [R(CAIRN, 640, 640, 1), I("paper", x=640, y=300, title="ALL WELL", sub="28 MAY 1847", fs=40, s=.75)], time="grey", fx=["snow"], focus=640)),
             B("1847. Your ships are frozen in the Arctic ice. You help build a pile of stones, and hide a note inside.", "You're with him. You build a cairn"),
             B("It ends with two words. All well.", v=V("plain", [I("paper", x=640, y=330, title="ALL WELL", sub="28 MAY 1847", fs=44, s=.85)], color="#3a3a42", focus=640)),
             B("A year later, the ships are abandoned. An officer takes the note out, and writes around its edges.", "Captain Fitzjames writes around its edges"),
             B("Franklin is dead. Twenty-four men are dead. A hundred and five survivors start walking south.", "Crozier makes a terrible decision."),
             B("In 1859, searchers find it under the stones. All well, in the middle. And all around it, the truth. These were",
               v=V("ice", [HOBSON(520, 650, 1.05, face="shock", pose="point"), R(CAIRN, 780, 630, .9)], time="day", fx=["snow"], badge=["MAY 1859", "VICTORY POINT"], focus=640))]},
]

# ---------- standalone: JFK's coconut message (PT-109, August 1943) ----------
JFK = lambda x, y=640, s=1, **kw: P("khaki45", x, y, s, look={"hair": "#8a5a2a", "hatc": "#e6dcc4"}, **kw)
SCOUT = lambda x, y=640, s=1, c="#c9a06a", **kw: P("kaw", x, y, s, look={"fur": 0, "coat": c}, **kw)
PT = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-230 0 L200 0 L250 -40 L-230 -40Z" fill="#4a5a44"/><path d="M-60 -40 L-60 -90 L60 -90 L80 -40Z" fill="#5a6a52"/>'
      '<path d="M-40 -80 L40 -80" stroke="#9cc0d8" stroke-width="10"/><path d="M-190 -40 L-190 -60 L-120 -60 L-120 -40 M120 -40 L120 -60 L190 -60 L190 -40" fill="#3a4636"/>'
      '<text x="140" y="-10" text-anchor="middle" font-size="30" font-weight="bold" fill="#f3efe6" stroke="none">109</text></g>')
DESTROYER = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-420 0 L380 0 L470 -70 L-400 -60Z" fill="#2a2e34"/><path d="M-200 -60 L-200 -130 L40 -130 L60 -60Z" fill="#33383e"/>'
             '<rect x="-120" y="-200" width="50" height="70" fill="#2a2e34"/><rect x="-20" y="-190" width="50" height="60" fill="#2a2e34"/><path d="M200 -66 L200 -110 L260 -110" stroke-width="8" fill="none"/>'
             '<path d="M380 0 Q430 -30 470 -70" stroke="#e6f2f8" stroke-width="8" fill="none"/></g>')
ISLET = ('<ellipse cx="0" cy="0" rx="260" ry="40" fill="#e8d6a0" stroke="#1a1a1a" stroke-width="5"/><ellipse cx="0" cy="-10" rx="190" ry="34" fill="#4f8a3f" stroke="#1a1a1a" stroke-width="5"/>')
COCONUT = ('<g stroke="#1a1a1a" stroke-width="6"><ellipse cx="0" cy="0" rx="180" ry="220" fill="#6a8a3a"/><ellipse cx="-14" cy="-10" rx="146" ry="180" fill="#7a9a46" stroke-width="3"/></g>'
           '<g fill="#3a2a10" font-weight="bold" text-anchor="middle" font-size="44"><text x="0" y="-80">11 ALIVE</text><text x="0" y="-20">NEED</text>'
           '<text x="0" y="40">SMALL BOAT</text><text x="0" y="110" font-size="36">KENNEDY</text></g>')
WATER = lambda: R(SEA_BAND(600, 140, "#1f4a66"))
ST = {"label": "COCONUT", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+12%", "kind": "standalone",
  "story": "PT-109 (August 1943): rammed by the destroyer Amagiri; Kennedy towed a burned crewman to an islet; scouts Biuku Gasa and Eroni Kumana carried his message carved on a coconut husk; all 11 rescued; the coconut sat on his Oval Office desk",
  "copied_formula": "The Sherlock Holmes Writer Who Invented a Ghost Ship Survivor (861): famous person secretly tied to a sea story, plus an object that decided fate",
  "title": "A Coconut Saved JFK's Life in World War II #Shorts",
  "description": "August 1943: a Japanese destroyer cuts John F. Kennedy's PT-109 in two. Days later he carves a rescue message into a coconut husk and two Solomon Islands scouts carry it to the Allies. He kept it on his Oval Office desk. Newest full story: {LONG_URL}" + TAIL
                 + " Sources: National Archives, Prologue Magazine, \"Kennedy's PT-109\"; JFK Library / National Archives catalog, \"Coconut Shell Bearing Rescue Message\"; Smithsonian Magazine.\n\n#JFK #History #WW2 #Shorts" + SUB,
  "blocks": [B("was carved into a coconut.", v=V("plain", [R(COCONUT, 640, 300, .85)], color="#2a3a30", badge=["1943", "SOLOMON ISLANDS"], focus=640)),
             B("1943. Lieutenant John F. Kennedy commands a small torpedo boat, PT-109.",
               v=V("sea", [R(PT, 640, 560, 1.2), JFK(600, 512, .7, face="calm")], time="night", horizon=420, bubble={"text": "PT-109", "x": 640, "y": 200}, badge=["AUG 2, 1943", "2:30 AM"], focus=640)),
             B("In the dark, a Japanese destroyer rams it and cuts it in two.",
               v=V("sea", [R(DESTROYER, 560, 470, .7), R(PT, 820, 540, .6), I("campfire", x=800, y=520, s=.8, from_=1.4)], time="night", horizon=420, shakeAt=1.4, fx=["glow"], focus=640)),
             B("Kennedy tows a burned crewman for hours, a strap gripped in his teeth.",
               v=V("sea", [JFK(560, 770, 1, face="stern"), P("you42", 760, 780, 1, face="sleep"), WATER(), I("raw", svg='<path d="M600 690 Q680 700 740 700" stroke="#e8c14a" stroke-width="5" fill="none"/>')],
                   time="dawn", horizon=420, focus=640)),
             B("Days later, two island scouts, Biuku Gasa and Eroni Kumana, find them.",
               v=V("sea", [R(ISLET, 640, 600, 1.3), I("palm", x=520, y=590, s=.8), SCOUT(560, 610, .9, face="happy", pose="point"), SCOUT(740, 610, .9, c="#8a6a44", face="calm")], time="day", horizon=420, focus=640)),
             B("Kennedy carves a message into a coconut: eleven alive, need small boat. The scouts paddle it to the Allies.",
               v=V("sea", [R(ISLET, 640, 600, 1.3), JFK(560, 610, 1, face="stern", pose="write"), I("canoe", x=720, y=690, s=.7)], time="day", horizon=420, bubble={"text": "11 ALIVE", "x": 600, "y": 190}, focus=640)),
             B("All eleven are rescued. He kept that coconut on his Oval Office desk. The message that saved him",
               v=V("room", [JFK(640, 650, 1.05, face="happy")], wall="#6a5a48", time="day", bubble={"text": "THE COCONUT", "x": 640, "y": 200}, focus=640))]}

shorts = cuts[:2] + [ST] + cuts[2:]   # posting order: standalone in the 3rd slot
for s in shorts:
    for b in s["blocks"]:
        for it in b.get("v", {}).get("items", []):
            if "from_" in it: it["from"] = it.pop("from_")
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

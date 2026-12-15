# Shorts day 2026-12-15: 5 new cuts from the South Pole long (2026-12-14) + 1 standalone (Terracotta Army found by well diggers, 1974).
# Reuses the 12-14 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-15-south-pole-shorts-day.py /home/claude/ep
# Penguin eggs: Oceanwide Expeditions "The worst journey in the world"; AMNH excerpt; Natural History Museum (eggs held in London).
# Rocks: IFLScience "What links Scott's expedition, a bag of rocks and plate tectonics" (16 kg / 35 lb of Glossopteris fossils, Beardmore, Feb 1912).
# Standalone: Wikipedia "Yang Zhifa" (23 Mar 1974, seven men digging a well in a drought, a terracotta head and bronze arrowheads);
# NPR (2018) "Archaeologist who uncovered China's 8,000-man terra cotta army dies" (Zhao Kangmin); Smithsonian Magazine.
import json, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-14-south-pole-1911.build.py"), run_name="lib")
EP, B, V, P, I, R, FS, TAIL, SUB, at = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "FS", "TAIL", "SUB", "at"))
YOU, YOUB, SCOTT, WILSON, BOWERS, CHERRY, GRAN, AMUN, NOR = (G[k] for k in ("YOU", "YOUB", "SCOTT", "WILSON", "BOWERS", "CHERRY", "GRAN", "AMUN", "NOR"))
PONY, DEPOT, ROCKS, FERN, SNOWCAIRN, HAUL = (G[k] for k in ("PONY", "DEPOT", "ROCKS", "FERN", "SNOWCAIRN", "HAUL"))
K = "#1a1a1a"

EGG = ('<g stroke="#1a1a1a" stroke-width="6">' + ''.join(f'<ellipse cx="{x}" cy="0" rx="78" ry="104" fill="#f1ede2"/><path d="M{x - 40} -50 Q{x - 52} -10 {x - 40} 30" stroke="#fff" stroke-width="10" fill="none"/>' for x in (-200, 0, 200)) + '</g>')
SKIS = ('<g stroke="#1a1a1a" stroke-width="5"><path d="M-70 40 L-40 -380 Q-36 -420 -20 -428" fill="none" stroke="#7a4e2d" stroke-width="22" stroke-linecap="round"/>'
        '<path d="M70 40 L40 -380 Q36 -420 20 -428" fill="none" stroke="#8a5a32" stroke-width="22" stroke-linecap="round"/>'
        '<path d="M-60 -140 L-30 -140 M30 -140 L60 -140" stroke="#3a2a1c" stroke-width="10"/></g>'
        '<path d="M-170 40 Q0 0 170 40 L170 60 L-170 60Z" fill="#f4fafc" stroke="#1a1a1a" stroke-width="5"/>')
BIGROCKS = at(ROCKS, -150, 0, 1.6) + at(ROCKS, 140, 10, 1.4) + at(FERN, -150, -70, 1.6) + at(FERN, 150, -60, 1.3)
# Terracotta soldier (standing, front view)
def CLAY(c="#b5835a", d="#8a5e3c"):
    return (f'<g stroke="#1a1a1a" stroke-width="5"><path d="M-22 120 L-24 220 M22 120 L24 220" stroke="{d}" stroke-width="22"/><path d="M-22 120 L-24 220 M22 120 L24 220" fill="none"/>'
            f'<path d="M-50 10 L50 10 L58 130 L-58 130Z" fill="{c}"/><path d="M-50 40 L50 40 M-52 70 L52 70 M-54 100 L54 100" stroke="{d}" stroke-width="4"/>'
            f'<path d="M-50 14 L-66 100 M50 14 L66 100" stroke="{c}" stroke-width="20" stroke-linecap="round"/><circle cx="-66" cy="104" r="11" fill="{c}"/><circle cx="66" cy="104" r="11" fill="{c}"/>'
            f'<circle cx="0" cy="-26" r="34" fill="{c}"/><ellipse cx="14" cy="-64" rx="16" ry="12" fill="{d}"/><path d="M-12 -28 L-4 -28 M8 -28 L16 -28 M-8 -6 Q2 0 12 -6" stroke-width="4"/></g>')
def ARMY(rows=3, n=7, s=.55, y0=430, dy=90):
    o = ''
    for r in range(rows):
        ss = s * (1 + r * .28)
        for i in range(n):
            x = 640 + (i - (n - 1) / 2) * 190 * ss
            o += at(CLAY("#b5835a" if (i + r) % 2 else "#a87650"), x, y0 + r * dy, ss)
    return o
HEAD = ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-110 120 Q-130 -40 0 -90 Q130 -40 110 120 L60 160 L-60 160Z" fill="#b5835a"/><ellipse cx="40" cy="-110" rx="50" ry="36" fill="#8a5e3c"/>'
        '<path d="M-60 0 L-20 0 M30 0 L70 0 M-30 80 Q5 100 40 80 M5 20 L-5 55 L10 55" stroke-width="7" fill="none"/>'
        '<path d="M-110 120 L-80 60 L-120 30" fill="none" stroke="#6a4428"/><path d="M90 140 L110 90" stroke="#6a4428"/></g>')
WELL = ('<ellipse cx="0" cy="0" rx="190" ry="46" fill="#3a2a1c" stroke="#1a1a1a" stroke-width="5"/><path d="M-260 10 Q-230 -70 -170 -40 Q-120 -90 -60 -50" fill="#8a6a44" stroke="#1a1a1a" stroke-width="5"/>'
        '<path d="M150 -30 L250 -150" stroke="#7a4e2d" stroke-width="12"/><path d="M230 -150 L290 -120 L270 -170Z" fill="#9a9a9a" stroke="#1a1a1a" stroke-width="4"/>')
FARM = lambda x, y=640, s=1, c="#3a5a8a", **kw: P("modern", x, y, s, look={"coat": c, "hair": "#1a1a1a"}, **kw)
ZHAO = lambda x, y=640, s=1, **kw: P("modern", x, y, s, look={"coat": "#5a6a5a", "hair": "#2a2a2a", "glasses": 1}, **kw)

cuts = [
 # A: POV choice + exact number (waiting at One Ton Depot)
 {"label": "70 MILES", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "You Wait 6 Days at a Food Depot. Captain Scott Is 70 Miles Away #Shorts",
  "description": "March 1912: with two dog teams, you wait at One Ton Depot in Antarctica for Captain Scott, coming back from the South Pole. He is about 70 miles away. Do you push south, or turn back? Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #SouthPole #Antarctica #Shorts" + SUB,
  "blocks": [B("and you turn back.", v=V("ice", [R(DEPOT, 640, 640, 1.2), I("dog", x=770, y=660, s=.55, flip=True), I("text", text="6 DAYS", fs=54, y=170, at=0, c="#e8c14a"), I("text", text="70 MILES", fs=44, y=250, at=0, c="#fff")], time="grey", fx=["snow", "wind"], focus=640)),
             B("March 1912, Antarctica. You drive two dog teams south, to a pile of food called One Ton Depot.", "Back at base, you get an order"),
             B("Your orders: meet Captain Scott, on his way back from the South Pole. And don't risk the dogs.", v=V("ice", [YOUB(560, 650, 1.05, face="worry"), I("dog", x=760, y=660, s=.7, flip=True)], time="grey", fx=["snow"], bubble={"text": "WAIT?", "x": 600, "y": 190}, badge=["MARCH 1912", "ONE TON DEPOT"], focus=640)),
             B("You wait. Wind, snow, and nothing on the horizon. Push further south, or go home?", "Your choice. The dog food is running low"),
             B("You don't know it, but Scott's team is only about seventy miles away, and weaker every day.", "Meanwhile, Scott's five are falling behind"),
             B("They never reached the depot. You waited six days. Then the dog food ran low,", "On March tenth, you turn back")]},
 # B: object/animals decided fate (ponies vs dogs)
 {"label": "PONIES OR DOGS", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "Ponies or Dogs: Your Animals Decided Who Came Home From the South Pole #Shorts",
  "description": "1911: Captain Scott bet on motor sledges and ponies. Roald Amundsen bet on 52 sled dogs and skis. All five Norwegians came home from the South Pole; none of Scott's five did. Full story: {LONG_URL}" + TAIL + "\n\n#History #POV #SouthPole #Amundsen #Shorts" + SUB,
  "blocks": [B("decided who came home.", v=V("ice", [R(PONY, 470, 650, .9), I("dog", x=820, y=660, s=.85, flip=True)], time="day",
                                                   bubble={"text": "PONIES?", "x": 560, "y": 150}, bubble2={"text": "DOGS?", "x": 740, "y": 290, "at": .6, "tail": "right"}, focus=640)),
             B("1911. Two teams race for the South Pole. Britain's Captain Scott, and Norway's Roald Amundsen.", v=V("ice", [SCOTT(540, 650, 1, face="stern"), AMUN(750, 650, 1, face="happy", flip=True)], time="day", bubble={"text": "THE POLE!", "x": 640, "y": 180}, badge=["1911", "ANTARCTICA"], focus=640)),
             B("Scott brings motor sledges and ponies. The motors break down. The ponies sink in the snow, and can't go on.", "Within days, both motor sledges"),
             B("So his men pull the sledges themselves. About two hundred pounds each, for hundreds of miles.", "Each man hauls about two hundred pounds"),
             B("Amundsen brings fifty-two sled dogs, and men who grew up on skis. They reach the Pole first.", v=V("ice", [I("dog", x=520, y=660, s=.7), I("dog", x=640, y=665, s=.75, c="#6a5a4a"), I("dog", x=760, y=660, s=.7, c="#e8e0d0"), I("text", text="52 DOGS", fs=50, y=170, at=0, c="#e8c14a")], time="day", focus=640)),
             B("All five Norwegians came home. None of Scott's five did. Historians still argue why. But the animals they chose", "So, would you have survived? If you'd been a Norwegian")]},
 # C: strange animal + numbers (penguin eggs)
 {"label": "3 EGGS", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "3 Men Walked 5 Weeks in the Dark for 3 Penguin Eggs #Shorts",
  "description": "Winter 1911: three men from Captain Scott's expedition walked about 60 miles each way through the Antarctic night, at around 60 below, to collect emperor penguin eggs for science. The eggs are still in London's Natural History Museum. Full story: {LONG_URL}" + TAIL + "\n\n#History #Antarctica #Penguins #Shorts" + SUB,
  "blocks": [B("for three penguin eggs.", v=V("plain", [R(EGG, 640, 440, .6), I("text", text="3 EGGS", fs=54, y=170, at=0, c="#e8c14a")], color="#1e2a3a", focus=640)),
             B("June 1911, Antarctica. It's winter. The sun won't rise for months, and it's about sixty below.", "April. The sun sets"),
             B("Three men from Captain Scott's expedition leave their hut, dragging sledges into the dark.", "Outside, it's forty below. Three men walk"),
             B("Their goal, sixty miles away: emperor penguins, which lay their eggs in the middle of winter.",
               v=V("ice", [I("penguin", x=470, y=650, s=.9), I("penguin", x=640, y=660, s=1, dx=10), I("penguin", x=810, y=650, s=.85), I("text", text="60 MILES", fs=48, y=170, at=0, c="#e8c14a")], time="night", fx=["snow"], focus=640)),
             B("Scientists hoped the embryos would show how birds evolved. It's so cold, one man's teeth crack.", v=V("ice", [CHERRY(640, 650, 1.15, face="shock", shiver=1)], time="night", fx=["snow", "wind"], bubble={"text": "60 BELOW", "x": 640, "y": 180}, focus=640)),
             B("Five weeks later, they stagger home alive. He called it the worst journey in the world. Five weeks in the dark",
               v=V("ice", [WILSON(470, 650, 1, face="sleep", pose="walk"), BOWERS(650, 650, 1, face="worry", pose="walk"), CHERRY(830, 650, 1, face="sad", pose="walk")], time="night", fx=["snow"], focus=650))]},
 # D: object + parallel person (Gran and Scott's skis)
 {"label": "SCOTT'S SKIS", "footer": FS, "rate": "+6%", "kind": "cut",
  "title": "Captain Scott's Skis Finished His Journey Without Him #Shorts",
  "description": "November 1912: after the search party found Captain Scott's tent in Antarctica, Tryggve Gran, the young Norwegian on Scott's British team, used Scott's skis for the long trip back, so at least the skis would finish the journey. Full story: {LONG_URL}" + TAIL + "\n\n#History #SouthPole #Antarctica #Shorts" + SUB,
  "blocks": [B("finished the journey without him.", v=V("ice", [R(SKIS, 640, 620, 1), I("text", text="SCOTT'S SKIS", fs=48, y=140, at=0, c="#e8c14a")], time="grey", fx=["snow"], focus=640)),
             B("1910. Tryggve Gran is a young Norwegian, hired by Captain Scott to teach his British team to ski.", "The Norwegians grew up on skis"),
             B("Then Gran's own countryman, Roald Amundsen, beats Scott to the South Pole.", "All five men grip the Norwegian flag"),
             B("Scott's team never makes it back. In November 1912, a search party finds their tent in the snow. Gran is with them.", v=V("ice", [I("tent", x=760, y=650, s=.7), GRAN(540, 650, 1, face="sad")], time="grey", fx=["snow"], badge=["NOV 1912", "THE SEARCH"], focus=640)),
             B("They build a snow cairn over the tent, with a cross made from skis.", "The searchers build a tall snow cairn"),
             B("Then Gran puts on Scott's skis for the long trip back to base. So at least Scott's skis", "Tryggve Gran takes Scott's skis")]},
 # E: discovery + famous anchor (the rocks in the tent)
 {"label": "35 POUNDS", "footer": FS, "rate": "+8%", "kind": "cut",
  "title": "Found in Captain Scott's Tent: 35 Pounds of Rocks They Wouldn't Leave Behind #Shorts",
  "description": "February 1912: starving on the way back from the South Pole, Captain Scott's team collected about 35 pounds of fossil-bearing rocks, and pulled them to their last camp. The Glossopteris fossils became evidence that Antarctica was once green and joined to other continents. Full story: {LONG_URL}" + TAIL + " Source: Natural History Museum; IFLScience.\n\n#History #SouthPole #Fossils #Shorts" + SUB,
  "blocks": [B("they wouldn't leave behind.", v=V("plain", [R(BIGROCKS, 640, 480, .62), I("text", text="35 POUNDS", fs=54, y=170, at=0, c="#e8c14a")], color="#2a2a30", focus=640)),
             B("February 1912. Captain Scott's team is walking back from the South Pole, hungry and freezing.", "They take a photograph of themselves"),
             B("Under a cliff by a huge glacier, Edward Wilson spots something in the rock. Fossil leaves.",
               v=V("ice", [WILSON(560, 650, 1, face="shock", pose="kneel"), R(ROCKS, 760, 600, 1.1), R(FERN, 760, 560, 1)], time="grey", bubble={"text": "LEAVES?!", "x": 600, "y": 200}, focus=640)),
             B("They chip out thirty-five pounds of rock, and add it to the sledge they pull by hand.", "Now three. Scott, Wilson and Bowers keep going"),
             B("In November 1912, searchers find their tent. Inside, the diaries, the letters, and the rocks.", v=V("ice", [I("tent", x=560, y=650, s=.7), R(ROCKS, 760, 620, .9), R(FERN, 760, 580, .8)], time="grey", fx=["snow"], badge=["NOV 1912", "THE TENT"], focus=640)),
             B("The fossils became evidence that frozen Antarctica was once green, and joined to other continents. Thirty-five pounds of rocks",
               v=V("plain", [R(FERN, 640, 400, 3), I("text", text="ONCE GREEN", fs=50, y=170, at=0, c="#e8c14a")], color="#2f5a3a", focus=640))]},
]

# ---------- standalone: the Terracotta Army, found by farmers digging a well (March 1974) ----------
ST = {"label": "CLAY ARMY", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+10%", "kind": "standalone",
  "story": "23 March 1974, Lintong (Xi'an), China: in a drought, Yang Zhifa, his brothers and Wang Puzhi dug a well and hit a terracotta head and bronze arrowheads; curator Zhao Kangmin gathered the pieces and reassembled warriors; pits with an estimated 8,000 life-size soldiers for Qin Shi Huang (d. 210 BC)",
  "copied_formula": "analyst rule 3 (2026-12-13): discovery mechanism 'Found by [ordinary people]: [famous thing] lost for [N] years' (no 3-10-day-old Short with 500+ on 12-15)",
  "title": "Found by Farmers Digging a Well: 8,000 Clay Soldiers #Shorts",
  "description": "March 1974, China: in a drought, a group of farmers dug a well to water their crops and hit a head made of clay. Under their fields waited an army of about 8,000 life-size clay soldiers, made 2,200 years ago for China's first emperor. Newest full story: {LONG_URL}" + TAIL
                 + " Sources: NPR (2018), Smithsonian Magazine, Wikipedia (Yang Zhifa).\n\n#TerracottaArmy #History #Archaeology #Shorts" + SUB,
  "blocks": [B("an army made of clay.", v=V("plain", [I("raw", svg=ARMY()), I("text", text="8,000 SOLDIERS", fs=50, y=150, at=0, c="#e8c14a")], color="#5a4632", focus=640)),
             B("March 1974, China. There's a drought, and a group of farmers dig a well to save their crops.",
               v=V("fields", [R(WELL, 640, 640, .6), FARM(530, 640, .95, face="worry"), FARM(760, 640, .95, c="#5a5a6a", face="calm", flip=True)], time="day", badge=["MARCH 1974", "CHINA"], focus=640)),
             B("A few meters down, a shovel hits something hard. A head, made of clay.",
               v=V("plain", [R(HEAD, 640, 430, .9)], color="#3a2a1c", bubble={"text": "A HEAD?!", "x": 640, "y": 140}, focus=640)),
             B("Then bronze arrowheads, and more pieces. A museum worker, Zhao Kangmin, glues a soldier back together.",
               v=V("room", [ZHAO(500, 650, 1, face="look"), R(CLAY(), 790, 420, 1.05)], wall="#7a6a52", time="day", focus=640)),
             B("Archaeologists dig. Beneath the fields, huge pits full of life-size soldiers, horses and chariots. Every face is different.",
               v=V("plain", [I("raw", svg=ARMY(2, 6, .7, 420, 120))], color="#6a5236", focus=640)),
             B("They were made twenty-two centuries ago, to guard China's first emperor. Farmers looked for water, and found",
               v=V("plain", [R(CLAY(), 640, 400, 1.3), I("text", text="2,200 YEARS", fs=48, y=140, at=0, c="#e8c14a")], color="#5a4632", focus=640))]}

shorts = cuts[:2] + [ST] + cuts[2:]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

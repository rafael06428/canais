# Shorts day 2026-12-26: 5 new cuts from the Delaware long (2026-12-25) + 1 standalone (the WWII Ghost Army).
# Reuses the 12-25 builder's scenes and helpers; writes <out>/episode.json with the long unchanged and today's 6 Shorts.
# usage: python3 2026-12-26-delaware-shorts-day.py /home/claude/ep
# Cuts use the 12-25 sources (Mount Vernon; Journal of the American Revolution; American Battlefield Trust; HISTORY.com; Hektoen; Fischer, "Washington's Crossing").
#   $10 bounty: Washington's appeal of 30-31 Dec 1776 to the New England regiments to stay six more weeks for a $10 bounty; an anonymous sergeant's account says
#   nobody stepped forward at first, Washington spoke again, then men volunteered (Mount Vernon, "Ten Crucial Days"; Fischer).
#   Knox: former Boston bookseller who taught himself artillery from books (Mount Vernon, "Henry Knox"); "floating ice in the river made the labor almost incredible".
#   Glover's Marblehead regiment: evacuated the army from Brooklyn on the night of 29-30 Aug 1776 and crewed the Durham boats on 25 Dec.
# Standalone: Smithsonian Magazine, "When an Army of Artists Fooled Hitler" (1,100 men; two Frenchmen on bicycles saw four GIs lift a 40-ton Sherman;
#   Arthur Shilstone: "The Americans are very strong"; posed as the 30th and 79th divisions, 30,000+ men, at the Rhine; secret for 40 years);
#   HISTORY.com, "The Ghost Army of WWII" (1,100 artists, designers and sound engineers; 600 inflatable dummies 10 miles south of the real crossing,
#   March 1945; speakers heard up to 15 miles away; declassified 1996; Congressional Gold Medal 2022).
import json, math, os, runpy, sys
HERE = os.path.dirname(os.path.abspath(__file__))
G = runpy.run_path(os.path.join(HERE, "2026-12-25-delaware-1776.build.py"), run_name="lib")
EP, B, V, P, I, R, T, FS, TAIL, SUB, TAGS, at, lk, SO, PLAIN, mk = (G[k] for k in ("EP", "B", "V", "P", "I", "R", "T", "FS", "TAIL", "SUB", "TAGS", "at", "lk", "SO", "PLAIN", "mk"))
YOU, MATE, WASH, KNOX, GLOV, GLOV2, GREEN = (G[k] for k in ("YOU", "MATE", "WASH", "KNOX", "GLOV", "GLOV2", "GREEN"))
GUN, COIN, MUSKETS, DURHAM, FLOES, OBJ, ROAD, BANK, RIV, CAMP, TOWN, SNOW = (G[k] for k in ("GUN", "COIN", "MUSKETS", "DURHAM", "FLOES", "OBJ", "ROAD", "BANK", "RIV", "CAMP", "TOWN", "SNOW"))

def CAL(day="31", month="DECEMBER"):
    return ('<g stroke="#1a1a1a" stroke-width="6"><rect x="-170" y="-200" width="340" height="400" rx="14" fill="#f3efe6"/>'
            '<rect x="-170" y="-200" width="340" height="100" rx="14" fill="#b8322a"/>'
            + ''.join(f'<circle cx="{x}" cy="-200" r="14" fill="#3a3a3e"/>' for x in (-90, 90)) +
            f'<text x="0" y="-130" text-anchor="middle" font-size="44" font-weight="bold" fill="#fff" stroke="none">{month}</text>'
            f'<text x="0" y="110" text-anchor="middle" font-size="200" font-weight="bold" fill="#2a2418" stroke="none" font-family="Georgia, serif">{day}</text></g>')
DROPS = ''.join(f'<path d="M{x} {y} q-10 18 0 26 q10 -8 0 -26Z" fill="#7ab8e0" stroke="#1a1a1a" stroke-width="3"/>' for x, y in ((-90, -170), (20, -220), (80, -120), (-30, -60), (110, -30), (-120, -10)))

cuts = [
 # A: "you must choose" (sick, enlistment ending: stay or march)
 {"label": "6 DAYS", "footer": FS, "rate": "+8%", "kind": "cut", "title": "Your Enlistment Ends in 6 Days. Do You Still Cross the Ice? #Shorts",
  "description": "Christmas 1776: most of Washington's soldiers could go home on December 31. Many were sick, some had no shoes. That night they were ordered to cross the frozen Delaware and attack Trenton. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("in six days.", v=PLAIN([R(CAL(), 640, 420, .9), SO("6 DAYS", y=150, fs=48)], "#2a2f3a", focus=640)),
             B("Christmas, 1776. Your army has lost New York, and retreated all the way across New Jersey.", "This army has been losing"),
             B("Half the men have no coats. Some have no shoes. And you have a fever.", "Many of you have no coats"),
             B("Then the orders come. Cross a river full of ice tonight, and march nine miles to attack at dawn.", "Then the orders come"),
             B("Your choice. Report sick, and stay in camp? Or march?", "Your choice. You have a fever"),
             B("A sixteen-year-old fifer, John Greenwood, was sick with fever that week. He marched anyway.", "A sixteen-year-old fifer"),
             B("So did thousands of men who could have gone home, because their enlistment ended", v=CAMP([YOU(640, 650, 1.2, face="stern")], time="dusk", fx=["snow"], focus=640))]},
 # D: parallel person (Knox)
 {"label": "18 CANNONS", "footer": FS, "rate": "+8%", "kind": "cut", "title": "A Boston Bookseller Got 18 Cannons Across a River of Ice #Shorts",
  "description": "Christmas night, 1776: Henry Knox, a former Boston bookseller who taught himself artillery from books, ran Washington's crossing of the ice-choked Delaware: 18 cannons, about 100 horses, 2,400 men. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("across a river of ice.", v=PLAIN([R(GUN(), 615, 390, .85), SO("18 CANNONS", y=150, fs=40)], "#2a2f3a", focus=640)),
             B("Eighteen cannons. Christmas night, 1776. Washington needs all of them across the Delaware.", v=BANK([R(GUN(), 615, 600, .75)], fx=SNOW, storm=1, focus=640)),
             B("The man in charge is Henry Knox, a huge former bookseller who taught himself about cannons from books.", "Then you hear a voice above the wind"),
             B("The heaviest weigh seventeen hundred pounds. They cross on flat ferries, with about a hundred horses.", "The cannons and about a hundred horses"),
             B("Ice slabs bang into the boats. Knox wrote, the labor was almost incredible.", "Henry Knox wrote"),
             B("At dawn, they fire straight down the streets of Trenton.", "At the top of the two main streets"),
             B("The battle lasts under an hour. All because a bookseller got eighteen cannons", v=PLAIN([R(GUN(), 640, 440, 1.3)], "#2a2f3a", focus=640))]},
 # B: "you must choose" (wet musket)
 {"label": "WET POWDER", "footer": FS, "rate": "+8%", "kind": "cut", "title": "Your Musket Is Soaked and Won't Fire. Charge, or Take Cover? #Shorts",
  "description": "December 26, 1776: after a night march through sleet, many of Washington's soldiers reached Trenton with wet gunpowder. Washington's answer: use the bayonet. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("won't fire.", v=PLAIN([R(MUSKETS, 640, 560, 1.1), R(DROPS, 640, 520, 1.2), SO("WET POWDER", y=150, fs=40)], "#2a2f3a", focus=640)),
             B("A soaked musket. December 1776. You've marched all night through sleet to attack Trenton.", "Around eight in the morning"),
             B("A messenger reaches Washington. The sleet has soaked the gunpowder. The muskets won't fire.", "Then a messenger rides up"),
             B("Washington's answer. Tell them to use the bayonet. I am resolved to take Trenton.", "Washington sends back his answer"),
             B("Now enemy soldiers pour into the street. Your choice. Charge? Or take cover in a doorway?", "Your choice. Your musket is wet"),
             B("Many duck into houses, dry their guns as best they can, and fire from the windows.", "Some Americans duck into houses"),
             B("In less than an hour, the town surrenders, to an army whose muskets", "One by one, the Hessians lower")]},
 # C: strange object / number ($10)
 {"label": "$10", "footer": FS, "rate": "+8%", "kind": "cut", "title": "10 Dollars Kept Washington's Army From Going Home #Shorts",
  "description": "End of December 1776: right after Trenton, most of Washington's men could go home when their enlistments ran out. He asked them to stay six more weeks, for a ten-dollar bounty. At first nobody moved. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("from going home.", v=PLAIN([R(COIN, 640, 340, .95), SO("$10", y=150, fs=54)], "#2a2418", focus=640)),
             B("Ten dollars. It's the end of 1776, and Washington has just won at Trenton.", "By noon you're marching again"),
             B("But in a few days, most of his men can go home. Without them, there's no army.", "And most of the men left"),
             B("So Washington asks them to stay six more weeks. Ten dollars for every man who does.", "Five days later, on New Year's Eve"),
             B("At first, nobody moves.", v=CAMP([YOU(545, 650, 1.0, face="stern"), MATE(735, 650, 1.0, face="worry", flip=True)], time="day", fx=["snow"], bubble={"text": "...", "x": 640, "y": 170}, focus=640)),
             B("He speaks again. Then, one by one, men step forward. Days later, they win again, at Princeton.", "He offers ten dollars"),
             B("Historians say those days saved the revolution. With ten dollars, and a plea, to keep men", v=PLAIN([R(COIN, 640, 400, 1.5)], "#2a2418", focus=640))]},
 # E: famous anchor (Washington crossing the Delaware)
 {"label": "FISHERMEN", "footer": FS, "rate": "+8%", "kind": "cut", "title": "A Regiment of Fishermen Rowed Washington Across the Delaware #Shorts",
  "description": "Christmas night, 1776: the boats that carried Washington's army across the icy Delaware were crewed by John Glover's regiment of fishermen from Marblehead, Massachusetts. Four months earlier they had rowed the army out of Brooklyn. Full story: {LONG_URL}" + TAIL + TAGS + SUB,
  "blocks": [B("across the Delaware.", v=BANK([GLOV(640, 650, 1.25, face="stern"), SO("FISHERMEN", y=150, fs=44)], fx=SNOW, focus=640)),
             B("Fishermen. Christmas night, 1776. Washington's army has to cross a river full of ice, in the dark.", v=RIV([R(DURHAM(8, True, True), 640, 440, .5)], 6, storm=1, fx=SNOW, focus=640)),
             B("The boats are crewed by John Glover's regiment from Marblehead, Massachusetts. North Atlantic fishermen.", "Colonel John Glover's regiment"),
             B("Four months earlier, these same men rowed the whole army out of Brooklyn in one night.", "Four months ago"),
             B("Now they push long poles into the riverbed, through the ice.", "At the front and back"),
             B("By three in the morning, the army is across. At dawn, it wins at Trenton.", "By three in the morning"),
             B("Twice in one year, fishermen saved the army. The second time, they rowed Washington", v=RIV([R(DURHAM(8, True, True), 640, 440, .5)], 4, storm=2, fx=SNOW, focus=640))]},
]

# ---------- standalone: the WWII Ghost Army ----------
def TANK(rubber=False, c="#5f6a44"):
    """M4 Sherman side view, nose right (feet at 0). rubber: lighter, seams, valve, slightly soft outline"""
    k = "#1a1a1a"
    s = f'<g stroke="{k}" stroke-width="6" stroke-linejoin="round">'
    s += f'<path d="M-300 -20 Q-310 40 -260 60 L250 60 Q300 40 290 -20Z" fill="#3a3a36"/>'
    s += ''.join(f'<circle cx="{x}" cy="20" r="30" fill="#6a6a62"/>' for x in (-230, -150, -70, 10, 90, 170, 240))
    s += f'<path d="M-290 -20 L-280 -110 L260 -110 L300 -40 L290 -20Z" fill="{c}"/>'
    s += f'<path d="M-140 -110 Q-150 -210 -40 -220 L90 -220 Q160 -210 150 -110Z" fill="{c}"/>'
    s += f'<rect x="150" y="-184" width="230" height="26" rx="10" fill="{c}"/><circle cx="-60" cy="-226" r="12" fill="{c}"/>'
    s += f'<path d="M-80 -150 L40 -150" stroke="{k}" stroke-width="4" opacity=".5"/><circle cx="-180" cy="-70" r="22" fill="#e8e4d4"/><path d="M-196 -70 L-164 -70 M-180 -86 L-180 -54" stroke="{k}" stroke-width="4"/>'
    if rubber:
        s += f'<path d="M-280 -60 Q0 -50 290 -60 M-120 -170 Q0 -162 140 -170 M0 -110 L0 -20" stroke="#e8e4d4" stroke-width="4" fill="none" opacity=".8"/>'
        s += '<rect x="250" y="-110" width="18" height="26" rx="4" fill="#c9a54a"/><path d="M259 -110 Q300 -170 340 -150" stroke="#1a1a1a" stroke-width="6" fill="none"/>'
    return s + '</g>'
BIKE = ('<g stroke="#1a1a1a" stroke-width="6" fill="none"><circle cx="-80" cy="0" r="56"/><circle cx="90" cy="0" r="56"/>'
        '<path d="M-80 0 L-10 -80 L70 -80 L90 0 M-10 -80 L10 0 L70 -80 M-80 0 L10 0 M70 -80 L60 -120 L90 -124 M-10 -80 L-20 -104 M-44 -104 L4 -104"/></g>')
def SPEAKER():
    """1944 half-track style sound truck with a big loudspeaker horn and sound rings"""
    return ('<g stroke="#1a1a1a" stroke-width="6"><path d="M-260 -40 L-260 -150 L60 -150 L60 -40Z" fill="#5f6a44"/><path d="M60 -40 L60 -130 L150 -130 L190 -80 L190 -40Z" fill="#5f6a44"/>'
            '<rect x="80" y="-120" width="60" height="40" fill="#9cc0d8"/><path d="M-270 -40 L200 -40" stroke-width="8"/>'
            + ''.join(f'<circle cx="{x}" cy="-10" r="34" fill="#3a3a36"/>' for x in (-200, -110, 130)) +
            '<path d="M-180 -150 L-180 -190 M-100 -150 L-100 -190" stroke-width="8"/><path d="M-200 -190 L-80 -190 L-20 -260 L-20 -120 Z" fill="#c8ccd2" transform="translate(0,-20)"/>'
            '<path d="M10 -230 Q40 -160 10 -90 M50 -260 Q100 -160 50 -60 M90 -290 Q160 -160 90 -30" stroke="#e8c14a" stroke-width="8" fill="none" transform="translate(-10,-20)"/></g>')
PUMP = '<g stroke="#1a1a1a" stroke-width="5"><rect x="-26" y="-120" width="52" height="120" rx="6" fill="#b8322a"/><path d="M0 -120 L0 -170 M-40 -170 L40 -170" stroke-width="10"/><path d="M26 -20 Q90 0 120 -40" stroke-width="7" fill="none"/></g>'
GI = mk("soldier42", {"coat": "#6b6a3e", "hair": "#4a3a2a"})
GI2 = mk("soldier42", {"coat": "#6b6a3e", "hair": "#b8823a"})
GI3 = mk("soldier42", {"coat": "#6b6a3e", "hair": "#2a2018"})
FR = mk("gent2", {"coat": "#4a5a6a", "hat": None, "hair": "#5a4030", "tie": "#7a2a2a"})
FR2 = mk("gent2", {"coat": "#6a5236", "hat": None, "hair": "#2a2018", "tie": "#2a4a6a"})
FIELD = lambda items=(), **kw: V("fields", items, **lk({"time": "day"}, **kw))
def LIFT():
    """four GIs carrying a tank over their heads"""
    return [R(TANK(True), 630, 425, .4)] + [GI(x, 650, .72, pose="armsup", face=f) for x, f in ((540, "calm"), (605, "happy"), (670, "calm"), (735, "happy"))]
GH = "\n\n#History #WW2 #GhostArmy #Shorts"
ST = {"label": "RUBBER TANKS", "footer": FS, "standalone": True, "style": "cartoon", "rate": "+12%", "kind": "standalone",
  "story": "WWII Ghost Army (23rd Headquarters Special Troops): 1,100 artists, designers and sound engineers faked whole divisions with inflatable tanks, sound trucks and fake radio; French cyclists saw 4 GIs lift a 40-ton Sherman; Rhine deception March 1945 (30th/79th divisions, 600 dummies); secret for decades",
  "copied_formula": "12-20 cricket Short (1,113 views, 6 days old) and 2 old tins (610): 'They [absurd action] to [hide/fake a huge number]' (analyst 12-20 rule 2)",
  "title": "1,100 Soldiers Blew Up Rubber Tanks to Look Like 30,000 #Shorts",
  "description": "1944: two Frenchmen on bicycles watched four American soldiers pick up a 40-ton Sherman tank. It was a balloon. The Ghost Army, 1,100 artists, designers and sound engineers, faked whole divisions with inflatable tanks and giant speakers. Newest full story: {LONG_URL}"
                 "\n\nAnimated story based on historical accounts. Sources: Smithsonian Magazine, \"When an Army of Artists Fooled Hitler\"; HISTORY.com, \"The Ghost Army of WWII\"." + GH + SUB,
  "blocks": [B("to look like thirty thousand.", v=PLAIN([R(TANK(True), 620, 440, .52), R(PUMP, 760, 600, .6), SO("RUBBER TANK", y=150, fs=40)], "#4a5a6a", focus=640)),
             B("A rubber tank. France, 1944. Two Frenchmen on bikes see four GIs lift a forty-ton tank.",
               v=FIELD(LIFT(), badge=["1944", "FRANCE"], focus=640)),
             B("The soldiers shrug. The Americans are very strong.",
               v=FIELD([GI2(560, 650, 1.0, face="happy"), R(BIKE, 760, 600, .55), FR(760, 650, .95, face="shock", flip=True)], bubble={"text": "VERY STRONG!", "x": 600, "y": 170, "at": 1.2}, focus=650)),
             B("It's a balloon. They're the Ghost Army, eleven hundred artists and sound engineers.",
               v=FIELD([R(TANK(True), 600, 470, .42), R(PUMP, 500, 640, .5), GI3(725, 650, .8, face="happy"), T("GHOST ARMY", fs=42, y=150, at="@Ghost", c="#e8c14a")], focus=640)),
             B("Their weapons? Rubber tanks, fake radio, and speakers blasting the noise of an army.",
               v=V("maine", [R(SPEAKER(), 650, 560, .62)], road=True, time="night", focus=640)),
             B("In 1945, at the Rhine, six hundred fakes pose as two divisions, far from the real crossing.",
               v=FIELD([R(TANK(True), x, y, s) for x, y, s in ((540, 470, .18), (730, 470, .18), (560, 540, .22), (750, 550, .22), (640, 630, .27))], time="dusk", badge=["MARCH 1945", "THE RHINE"], focus=640)),
             B("It stayed secret for forty years. Eleven hundred men used balloons and loudspeakers",
               v=PLAIN([GI(560, 650, 1.0, face="happy"), R(TANK(True), 740, 600, .25)], "#4a5a6a", focus=640))]}

shorts = [cuts[0], cuts[1], ST, cuts[2], cuts[3], cuts[4]]   # posting order: standalone in the 3rd slot
EP["shorts"] = shorts
if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ep"
    os.makedirs(out, exist_ok=True)
    json.dump(EP, open(f"{out}/episode.json", "w"), indent=1, ensure_ascii=False)
    for s in shorts: print(s["label"], len(s["title"]), len(s["blocks"]), sum(len(b["text"].split()) for b in s["blocks"]), [b.get("src") for b in s["blocks"]])

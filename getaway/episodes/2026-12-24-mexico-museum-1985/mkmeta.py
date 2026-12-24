import json
SRC = """Sources:
- The Washington Post (Dec 27, 1985), "Ancient Art Stolen In Mexico": https://www.washingtonpost.com/archive/politics/1985/12/27/ancient-art-stolen-in-mexico/608bdf81-11e3-442b-8978-70e72254fc97/
- The Washington Post (Jul 31, 1989), "Robbery, Recovery, and Relief": https://www.washingtonpost.com/archive/lifestyle/1989/07/31/robbery-recovery-and-relief/5bd920d6-f3de-440c-90fb-cae3305452a3/
- Los Angeles Times (Jun 15, 1989), "Museum's Priceless Pre-Columbian Artifacts Recovered": https://www.latimes.com/archives/la-xpm-1989-06-15-mn-2466-story.html
- Associated Press via Deseret News (Jun 12, 1989), "Mexican officials recover priceless art stolen in '85": https://www.deseret.com/1989/6/12/18810891/mexican-officials-recover-priceless-art-stolen-in-85/
- El País English (2024), "The robbery of the century: How two students stole 124 pieces from an iconic Mexican museum in 1985": https://english.elpais.com/culture/2024-09-22/the-robbery-of-the-century-how-two-students-stole-124-pieces-from-an-iconic-mexican-museum-in-1985.html
- Trafficking Culture (University of Glasgow), "Museo Nacional de Antropología Theft": https://traffickingculture.org/encyclopedia/case-studies/museo-nacional-de-antropologia-theft/
- La Nación (2024, Spanish), on the theft, the 1989 wiretaps and the Felipe Solís quote: https://www.lanacion.com.ar/lifestyle/el-robo-del-siglo-en-mexico-como-dos-estudiantes-hurtaron-124-piezas-del-museo-nacional-de-nid25092024/
- Wikipedia, "1985 National Museum of Anthropology theft" (used as a map to sources): https://en.wikipedia.org/wiki/1985_National_Museum_of_Anthropology_theft
Disputed points: the exact count (140 first reported, 124 in the later inventory), how long the thieves were inside (about 3 hours vs about 30 minutes), whether the guards were celebrating, how long Carlos Perches served, and the motive. The second suspect was never caught or tried, so he is not named here."""
AI = "Narration and visuals were made with AI voice and code-generated animation. No photos of real people; people are silhouettes, and the objects are invented drawings, not copies of the real artifacts."
CH = """0:00 Intro
0:47 The museum
1:09 Fifty visits in six months
1:42 Why Christmas Eve
1:57 The fence and the air duct
2:29 The guards
2:45 Seven glass cases
3:28 Three hours or thirty minutes?
3:43 Christmas morning: empty cases
3:58 A nation searches
4:15 Too famous to sell
4:30 A closet in the suburbs
5:03 Acapulco
5:33 The tip
5:48 The wiretap
6:04 The raid
6:30 The verdict
6:47 The man who got away
7:02 The four missing pieces
7:15 The ceremony
7:44 The question nobody answered
7:58 The twist"""
title = "Mexico Museum Heist 1985: 111 Treasures Wrapped in Toilet Paper"
desc = ("On Christmas Eve 1985, someone emptied seven glass cases at Mexico's National Museum of Anthropology: jade masks, gold, and an Aztec monkey carved from obsidian.\n"
        "Mexico called it the robbery of the century. The record shows two veterinary students, an air-conditioning duct, and a sports bag that sat in a suburban closet. Here is how it happened, how it was solved, and what is still missing.\n\n"
        + CH + "\n\n" + SRC + "\n\n" + AI + "\n\n#TrueCrime #MuseumHeist #Mexico")
tags = ["Mexico museum heist", "National Museum of Anthropology", "robbery of the century", "1985 museum theft", "Christmas Eve heist", "Mexico City", "Pakal mask", "obsidian monkey", "art theft", "true crime", "heist documentary", "famous heists", "Carlos Perches", "Aztec treasure", "true story"]
json.dump({"title": title, "description": desc, "tags": tags, "thumb_lines": ["HIDDEN IN", "TOILET PAPER", "111 STOLEN TREASURES"]}, open('/home/claude/gc/meta.json', 'w'), indent=1)
cuts = [{"slug": "raid", "hook": ["MEXICO'S STOLEN TREASURES:", "*FOUND IN A BAG*"], "intro": "Mexico's stolen museum treasures were missing for three and a half years. Then police raided one house.", "segments": [[364.1, 377.25]]}]
json.dump(cuts, open('/home/claude/gc/cuts.json', 'w'), indent=1)
SS = "Sources: The Washington Post (1985, 1989); Los Angeles Times (1989); AP (1989); El País (2024); Trafficking Culture (University of Glasgow). Full list in the long video's description."
SAI = "Narration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people."
def cut(key, file, when, t, hookline, ctags):
    return {"key": key, "file": file, "thumb": None, "srt": None, "publish_at": when, "title": t,
            "description": hookline + "\nFull story: {LONG_URL}\n\n" + SS + "\n" + SAI + "\n\n#Shorts #TrueCrime #MuseumHeist", "tags": ctags + ["mexico museum heist", "robbery of the century", "true crime", "heist", "shorts"]}
items = [{"key": "long", "file": "long.mp4", "thumb": "thumb.jpg", "srt": None, "publish_at": "2026-12-24 15:00", "title": title, "description": desc, "tags": tags},
 cut("cut-myth", "cuts/myth.mp4", "2026-12-24 18:00", "Mexico Museum Heist: Not Professionals. Two Vet Students #Shorts",
     "Everyone thought professionals stole Mexico's treasures on Christmas Eve 1985 for a secret collector. The record: two veterinary students, an air duct, and no buyer at all.", ["museum theft", "1985"]),
 cut("cut-raid", "cuts/raid.mp4", "2026-12-24 21:00", "Mexico Museum Heist: The Raid That Found 111 Treasures #Shorts",
     "June 10, 1989: police raid a house in Ciudad Satélite and find 111 of the museum's stolen pieces in a sports bag, wrapped in toilet paper.", ["art theft", "1989"]),
 cut("cut-quote", "cuts/quote.mp4", "2026-12-25 09:00", "\"A Piece of Our History\": Mexico's Christmas Eve Museum Heist #Shorts",
     "\"What they stole from us is a piece of our history\" (Felipe Solís, INAH, as reported by La Nación, translated). 124 pieces taken in 1985, 111 found in 1989, 4 never found.", ["INAH", "Aztec", "Maya"]),
 cut("cut-pov", "cuts/pov.mp4", "2026-12-25 12:00", "POV: Mexico's Museum at 8 A.M., Christmas Day 1985 #Shorts",
     "POV: you walk into the Maya hall of Mexico's National Museum of Anthropology on Christmas morning, 1985, and the glass cases are empty.", ["POV", "museum", "christmas"])]
json.dump({"stamp": "20261224-mexico-museum-1985", "items": items}, open('/home/claude/gc/upload_src.json', 'w'), indent=1)
print(len(title), len(desc))

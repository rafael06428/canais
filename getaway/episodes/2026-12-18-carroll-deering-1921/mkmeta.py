import json
V=json.load(open('voice.json'))['blocks']
CH=[(0,'Intro'),(3,'The ship'),(4,'A captain falls ill'),(5,'The replacements'),(6,'Rio: no trust in the crew'),(7,'Trouble in Barbados'),(8,"The threat"),(10,'The lightship'),(11,'The man with the megaphone'),(13,'The silent steamer'),(14,'A peculiar course'),(15,'The Diamond Shoals'),(16,'Nobody on deck'),(18,'The galley'),(19,'The smashed wheel'),(20,"What was missing"),(22,'The wreck is blown up'),(23,'A message in a bottle'),(25,'Hoover investigates'),(27,'The note is a fake'),(28,'What is left?'),(29,'Mutiny?'),(30,'The simpler version'),(31,'The chart changes hands'),(33,'The twist')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('chapters.txt','w').write(chap+'\n')
T="Carroll A. Deering: 11 Men Vanished. Only 3 Cats Were Left"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; schematic maps and drawn reconstructions."
D=f"""January 31, 1921: a five-masted ship sits on a sandbar off Cape Hatteras with her sails up and food in the galley. Her 11 men are gone. Three cats are still on board.
Five US departments chased pirates because of a note in a bottle. The note was a fake. The stranger clue was the handwriting on the ship's own chart.

{chap}

Sources:
- National Park Service, Cape Hatteras National Seashore, "The Ghost Ship of the Outer Banks" (timeline, Lake Elon sighting, Feb 4 boarding, Gray's hoax, "Impossible!"): https://www.nps.gov/caha/learn/historyculture/theghostship.htm
- Herbert Hoover Presidential Library (National Archives), "The Wreck of the Carroll A. Deering" (the three cats, the five-department inquiry, Richey, mutiny judged most likely): https://hoover.blogs.archives.gov/2016/01/27/the-wreck-of-the-carroll-a-deering
- US Coast Guard, "Ghostship Carroll A. Deering": https://mycg.uscg.mil/News/Article/3946247/ghostship-carroll-a-deering
- Island Free Press, James D. Charlet, on the rescue attempts and what was found aboard, after Bland Simpson, "Ghost Ship of Diamond Shoals" (UNC Press, 2002) (telegram, sledgehammer, red lights, chart handwriting after January 23): https://islandfreepress.org/hatteras-island-features/island-history-the-attempted-rescues-of-the-famous-outer-banks-ghost-ship-the-carroll-a-deering/
- UNC Endeavors on Bland Simpson's book (galley, steering gear, missing items): https://endeavors.unc.edu/win2003/simpson.html
- June 1921 newspaper report, reprinted by Strange Times no. 173 (State Department statement, bottle note, list of missing ships): https://strangetimes.substack.com/p/strange-times-173-victims-of-pirates
- Legends of America, "Carroll A. Deering" (Barbados, McLellan's reported threat, the lightship): https://www.legendsofamerica.com/deering-ghost-ship/
- Wikipedia, "Carroll A. Deering" (used as a map to sources): https://en.wikipedia.org/wiki/Carroll_A._Deering
Sources differ on some details (the lightship date is given as January 28 or 29; the crew as 11 or 12). No one was ever charged, and no theory has been proven.

{AI}

#CarrollADeering #GhostShip #UnsolvedMysteries"""
tags=["Carroll A. Deering","ghost ship","Carroll Deering","Cape Hatteras","Outer Banks","Diamond Shoals","Graveyard of the Atlantic","1921","unsolved mysteries","maritime mystery","mutiny","Herbert Hoover","true story","history documentary","Bermuda Triangle"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["0 CREW","3 CATS","GHOST SHIP · 1921"]},open('meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: National Park Service (Cape Hatteras); Herbert Hoover Presidential Library; US Coast Guard; Bland Simpson, \"Ghost Ship of Diamond Shoals\" (2002). Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people.\n\n#Shorts #TrueCrime #GhostShip"
st=["carroll a deering","ghost ship","1921","cape hatteras","unsolved mysteries","maritime mystery","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-18 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-18 18:00',"Carroll A. Deering: The Pirate Note Was a Job Application #Shorts","In 1921 a note in a bottle said pirates had taken the crew of the ghost ship Carroll A. Deering. The man who \"found\" it later confessed that he wrote it, hoping for a job at the lighthouse station."),
sh('threat','2026-12-18 21:00',"\"I'll Get the Captain\": Carroll A. Deering's Last Voyage #Shorts","Barbados, January 1921: witnesses said they heard the first mate of the Carroll A. Deering threaten his captain. Weeks later the ship was found with nobody on board. Nobody was ever charged, and what happened has never been proven."),
sh('facts','2026-12-19 09:00',"Carroll A. Deering: 5 Ghost Ship Facts That Sound Made Up #Shorts","Three cats, pea soup on the stove, a sledgehammer, five government departments and a man named Christopher Columbus. Five true facts about the ghost ship Carroll A. Deering (1921)."),
sh('pov','2026-12-19 12:00',"POV: The Carroll A. Deering Ghost Ship Speaks to You #Shorts","January 29, 1921: you keep a lightship off North Carolina when a five-masted schooner passes and a man with a megaphone calls out. Two days later she is found with no one aboard. The man's words are paraphrased from the keeper's report.")]
json.dump({"stamp":"20261218-carroll-deering-1921","items":items},open('upload_src.json','w'),indent=1,ensure_ascii=False)
json.dump([{"slug":"threat","hook":["THE FIRST MATE'S","*THREAT*"],"intro":"About three weeks before his ship was found empty, a first mate made this threat in a Barbados café.","segments":[[141.0,151.3],[154.5,159.65]]}],open('cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(chap)

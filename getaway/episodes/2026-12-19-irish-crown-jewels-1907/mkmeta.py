import json
V=json.load(open('voice.json'))['blocks']
CH=[(0,'Intro'),(3,'What was stolen'),(5,'The keeper'),(6,"The safe that didn't fit"),(8,'The keys'),(9,'The last time they were seen'),(10,'Three warnings'),(13,'The messenger and the key'),(15,'Empty boxes'),(17,'The ribbon'),(18,'A practical joke?'),(19,'The king is furious'),(21,'Scotland Yard'),(23,'The missing report'),(24,'The inquiry'),(26,'The friend'),(28,'The whiskey story'),(29,'The will'),(30,'For sale?'),(31,'The 1983 search'),(32,'What came back by mail')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('chapters.txt','w').write(chap+'\n')
T="Irish Crown Jewels: Stolen in 1907. The Empty Box Came by Mail"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; documents and objects are drawn reconstructions."
D=f"""July 1907: the Irish Crown Jewels vanish from a safe in Dublin Castle. No broken lock, no copied key, and a silk ribbon left neatly in the box.
The man in charge waited for them to come back by parcel post. Twenty-one years later, something did.

{chap}

Sources:
- National Archives of Ireland, "The theft of the Irish Crown Jewels, 1907" (value of 33,000 pounds, the safe and the strong room, the three warnings, the ribbon, the parcel post, the will, the 1927 memo): https://nationalarchives.ie/topics/crown_jewels
- Dublin Castle (OPW), "Splendour and Scandal: The Office of Arms at Dublin Castle" (the 1831 mahogany box, returned by post in 1928): https://dublincastle.ie/exhibitions-2/splendour-and-scandal-the-office-of-arms-at-dublin-castle/the-kings-room/
- Dublin Castle (OPW), "The Theft of the Irish Crown Jewels": https://dublincastle.ie/the-theft-of-the-irish-crown-jewels/
- Sean J. Murphy, "A Centenary Report on the Theft of the Irish Crown Jewels in 1907" (Kane's and Shackleton's evidence, the 2:15 pm discovery): http://homepage.eircom.net/~seanjmurphy/irhismys/jewels.htm
- History Ireland, "The Theft of the Irish Crown Jewels, 1907": https://historyireland.com/the-theft-of-the-irish-crown-jewels-1907/
- UK Parliament, Hansard, January 1913 (Chief Secretary Birrell on Kane's report): https://api.parliament.uk/historic-hansard/commons/1913/jan/28/crown-jewels-ireland
- The Irish Times, "An Irishman's Diary" (Kane's "grotesque" remark): https://www.irishtimes.com/opinion/an-irishman-s-diary-1.264653
- National Geographic (2024) and Atlas Obscura (2021) on the case; Wikipedia, "Irish Crown Jewels" (used as a map to sources): https://en.wikipedia.org/wiki/Irish_Crown_Jewels
Sources differ on some details (the 1907 value is given as 30,000 to 50,000 pounds). Nobody was ever charged with the theft, and no theory has been proven.

{AI}

#IrishCrownJewels #UnsolvedMysteries #TrueCrime"""
tags=["Irish Crown Jewels","Dublin Castle","1907","jewel heist","unsolved mysteries","Arthur Vicars","Francis Shackleton","Order of St Patrick","true crime","heist documentary","Irish history","Scotland Yard","missing treasure","true story","history documentary"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["EMPTY","BOX","MAILED BACK 1928"]},open('meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: National Archives of Ireland; Dublin Castle (OPW); Sean J. Murphy's centenary report; History Ireland. Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people.\n\n#Shorts #TrueCrime #IrishCrownJewels"
st=["irish crown jewels","dublin castle","1907","jewel heist","unsolved mysteries","true crime","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-19 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-19 18:00',"Irish Crown Jewels: Nobody Broke Into the Safe #Shorts","Dublin Castle, 1907. The lock was not forced, and experts said the key was not a copy. The thief even put a silk ribbon back in the box."),
sh('denial','2026-12-19 21:00',"\"I Did Not Take Them\": Irish Crown Jewels Suspect #Shorts","The keeper of the Irish Crown Jewels blamed his own friend, Francis Shackleton. This was his answer to the 1908 inquiry. He was never charged with the theft, and the case is still unsolved."),
sh('facts','2026-12-20 09:00',"Irish Crown Jewels: 5 Facts That Sound Made Up #Shorts","No crown, a safe that didn't fit through the door, a tidy thief, a séance and a parcel. Five true facts about the 1907 theft of the Irish Crown Jewels."),
sh('question','2026-12-20 12:00',"Irish Crown Jewels: Who Mailed Back the Empty Box? #Shorts","The jewels vanished from Dublin Castle in 1907. In 1928 their original 1831 box came back by post, empty. Who do you think sent it?")]
json.dump({"stamp":"20261219-irish-crown-jewels-1907","items":items},open('upload_src.json','w'),indent=1,ensure_ascii=False)
json.dump([{"slug":"denial","hook":["\"I DID NOT","*TAKE THEM*\""],"intro":"In 1907 the Irish Crown Jewels vanished, and their keeper blamed his own friend. This was the friend's answer.","segments":[[378.95,385.3],[392.5,397.2],[402.35,404.6]]}],open('cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(chap)

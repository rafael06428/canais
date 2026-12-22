import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
CH=[(0,'Intro'),(3,'A Hollywood yacht lined with cork'),(6,'Captain Dusty Miller'),(7,'The last voyage'),(10,'The hidden radio fault'),(11,'Overdue: the air search'),(14,'Found off Fiji'),(16,'What was missing'),(17,'The clues aboard'),(21,'The inquiry'),(25,'The theories'),(27,'The slow-leak answer'),(30,'What happened after'),(32,'The ship that could not sink')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('/home/claude/gc/chapters.txt','w').write(chap+'\n')
T="MV Joyita: 25 People Left a Ship That Couldn't Sink"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; the ship, documents and objects shown are drawn reconstructions."
D=f"""In 1955 the MV Joyita was found drifting off Fiji, half flooded but afloat, with every clock stopped at 10:25 and all 25 people gone.
Her hull was lined with cork. Her radio was on the distress channel. Here is what the inquiry found, the theories, and the quieter answer a passenger's relative proposed in 2002.

{chap}

Sources:
- NZ Herald (2002), "Author says he's solved MV Joyita mystery, 47 years later" (David Wright's slow-leak and radio explanation): https://nzherald.co.nz/nz/author-says-hes-solved-mv-joyita-mystery-47-years-later/PNNJ3FJDN6BLJXR2YMMYYLK4LE
- David G. Wright, "Joyita: Solving the Mystery" (Auckland University Press, 2002): https://aucklanduniversitypress.co.nz/joyita-solving-the-mystery/
- Matauala, "Deadly Journey to Tokelau" (passenger and crew list, the inquiry, memorials, declarations of death): https://www.matauala.org.nz/joyita-unsolved-mystery
- The Fiji Times (2015), "Joyita and the many questions": https://www.fijitimes.com.fj/?p=114228
- Explorersweb, "Exploration Mysteries: MV Joyita": https://explorersweb.com/exploration-mysteries-mv-joyita/
- Robin Maugham, "The Joyita Mystery" (1962), book.
- Wikipedia, "MV Joyita" (used as a map to sources: build, cork lining, the 1956 inquiry wording, later history): https://en.wikipedia.org/wiki/MV_Joyita
Some details differ between sources (the children's ages, the size of the search area). What happened to the 25 people has never been proven, and nobody was ever charged with anything.

{AI}

#MVJoyita #GhostShip #UnsolvedMysteries"""
tags=["MV Joyita","Joyita","ghost ship","Joyita mystery","unsolved mysteries","1955","South Pacific","Tokelau","Samoa","Fiji","missing ship","maritime mystery","disappearance","history documentary","true story"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["COULDN'T","SINK","MV JOYITA · 1955"]},open('/home/claude/gc/meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: NZ Herald (2002); David G. Wright, Joyita: Solving the Mystery (2002); Matauala; The Fiji Times (2015). Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people.\n\n#Shorts #GhostShip #MVJoyita"
st=["mv joyita","joyita","ghost ship","unsolved mysteries","maritime mystery","mystery","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-22 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-22 18:00',"MV Joyita Ghost Ship Couldn't Sink. Her 25 People Left Anyway #Shorts","Everyone remembers the Joyita as a sinking ship. The record: her hull was lined with 640 cubic feet of cork, and she floated for five weeks. The 25 people aboard were gone."),
sh('radio','2026-12-22 21:00',"MV Joyita's Radio Was on the Distress Channel. No One Heard It #Shorts","The Joyita's radio was tuned to 2182 kc, the distress frequency. A hidden break in the aerial cable meant the call could reach about two miles."),
sh('facts','2026-12-23 09:00',"MV Joyita Ghost Ship: 5 Facts That Sound Made Up #Shorts","A Hollywood yacht, clocks stopped at 10:25, a two-mile radio, a doctor's bag and 600 miles off course. Five facts about the Joyita that are all true."),
sh('pov','2026-12-23 12:00',"POV: You Board the MV Joyita Ghost Ship, Nov 10, 1955 #Shorts","POV: you are the first to step aboard the Joyita, five weeks after she vanished. The deck is tilted, the clocks have stopped, the rafts are gone.")]
json.dump({"stamp":"20261222-joyita-1955","items":items},open('/home/claude/gc/upload_src.json','w'),indent=1,ensure_ascii=False)
B=V[20]
json.dump([{"slug":"radio","hook":["NOBODY","*HEARD IT*"],"intro":"The Joyita's radio was set to call for help. Here's why nobody ever heard it.","segments":[[round(B['start']-.05,2),round(B['start']+B['dur']+.15,2)]]}],open('/home/claude/gc/cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(chap)

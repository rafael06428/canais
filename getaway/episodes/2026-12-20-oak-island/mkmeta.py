import json
V=json.load(open('voice.json'))['blocks']
CH=[(0,'Intro'),(3,'The legend of 1795'),(5,'Coconut fiber and a stone'),(7,'Gold links'),(8,'The trap'),(9,'Looking for the paperwork'),(12,'The teenagers'),(13,'Follow the stone'),(15,'The 1893 sales brochure'),(17,'The message changes'),(19,'The pit collapses'),(21,'The future president'),(24,'August 17, 1965'),(25,'The camera and the divers'),(26,'The dye test'),(28,'Look at the rock'),(30,'What is real'),(32,'What the file shows')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('chapters.txt','w').write(chap+'\n')
T="Oak Island's Secret Code Was First Printed in a Sales Brochure"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; documents, marks and objects are drawn reconstructions."
D=f"""Oak Island's Money Pit: 231 years of digging, six deaths, a future US president, and no treasure. So what do the records actually show?
We follow the mystery stone, from an 1862 letter to the 1893 brochure where its "message" first appears in print.

{chap}

Sources:
- Oak Island Treasure Company, 1893 prospectus ($60,000 capital, $5 shares, "Ten feet below are two million pounds buried"): https://www.oakislandmystery.com/the-mystery/early-accounts/1893-treasure-prospectus and https://www.canadiana.ca/view/oocihm.34838
- J. B. McCully letter, June 2, 1862, "The Oak Island Diggings" (the stone "with several characters on it"): https://criticalenquiry.org/oakisland/diggings.shtml
- Critical Enquiry, history and evolution of the story (no record before 1849 and 1857, the age of McGinnis, the 1873 novel): https://criticalenquiry.org/oakisland/OI_chapter3.shtml and https://criticalenquiry.org/oakisland/OI_chapter4.shtml
- Cipher Mysteries, timeline of the inscribed stone (1862 to 1949): https://ciphermysteries.com/?p=9419
- Rev. A. T. Kempton's letter, April 1949: https://criticalenquiry.org/oakisland/kempton.shtml
- H. L. Bowdoin, "Solving the Mystery of Oak Island", Collier's, August 19, 1911: https://www.jasoncolavito.com/solving-oak-island.html
- Oak Island Tours, Franklin D. Roosevelt and the Old Gold Salvage Company (1909 visit, 1938 letter): https://www.oakislandtours.ca/the-old-gold-salvage-and-wrecking-company.html
- The Woods Hole study (dye test, 1995): https://criticalenquiry.org/oakisland/whoi.shtml
- CBC News, "Money pit or sinkhole?" (limestone and gypsum): https://amp.cbc.ca/lite/story/1.5573186
- Dennis King (2010), the salt works theory: https://criticalenquiry.org/oakisland/Dennis_King_Mar_2010.shtml
- Skeptoid, "The Oak Island Money Pit" (coconut fiber dating, sinkholes); Joe Nickell, Skeptical Inquirer, 2000: https://skeptoid.com/episodes/129
- The Canadian Encyclopedia, "Oak Island"; Wikipedia, "Oak Island mystery" (used as a map to sources): https://en.wikipedia.org/wiki/Oak_Island_mystery
Sources differ on some details (dates of the early digs, depth of the stone, the cause of the 1965 accident). The search continues, and no theory has been proven.

{AI}

#OakIsland #MoneyPit #UnsolvedMysteries"""
tags=["Oak Island","Money Pit","Oak Island mystery","Curse of Oak Island","unsolved mysteries","treasure hunt","Nova Scotia","pirate treasure","inscribed stone","Franklin Roosevelt","Woods Hole","sinkhole","true story","history documentary"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["A SALES","PITCH?","THE CODE · 1893"]},open('meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: 1893 Oak Island Treasure Company prospectus; McCully letter (1862); Collier's (1911); Critical Enquiry; CBC News. Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people.\n\n#Shorts #OakIsland #MoneyPit"
st=["oak island","money pit","oak island mystery","curse of oak island","treasure","unsolved mysteries","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-20 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-20 18:00',"Oak Island's Secret Code Came From a Sales Brochure #Shorts","In 1862 nobody could read the Oak Island stone. In 1893 a company started selling $5 shares, and its brochure printed a translation."),
sh('verdict','2026-12-20 21:00',"\"There Was Not, and Never Was\": Oak Island, 1911 #Shorts","In 1909 a future president joined the Oak Island treasure hunt. This is what the captain of that dig wrote in Collier's in 1911."),
sh('facts','2026-12-21 09:00',"Oak Island: 5 Facts That Sound Made Up #Shorts","231 years of digging, Franklin Roosevelt's shares, coconut fiber in Canada, a chimney and a dye test. Five facts about the Money Pit."),
sh('pov','2026-12-21 12:00',"POV: You Hit Logs Under Oak Island #Shorts","POV: you are digging the Oak Island Money Pit in the 1800s, as the early accounts tell it. You find a stone you can't read. By morning, the hole is full of water.")]
json.dump({"stamp":"20261220-oak-island","items":items},open('upload_src.json','w'),indent=1,ensure_ascii=False)
w=lambda b,pre,n=0:[x for x in V[b]['words'] if x['w'].lower().startswith(pre)][n]
json.dump([{"slug":"verdict","hook":["\"NEVER WAS\"","*A TREASURE*"],"intro":"In 1909, a future president went treasure hunting on Oak Island. This was the captain's verdict.","segments":[[round(V[21]['start']-.05,2),round(V[21]['start']+V[21]['dur']+.1,2)],[round(V[22]['start']-.05,2),round(V[22]['start']+V[22]['dur']+.1,2)]]}],open('cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(open('cuts.json').read())

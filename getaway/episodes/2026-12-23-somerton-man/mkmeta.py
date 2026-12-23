import json
V=json.load(open('/home/claude/gc/voice.json'))['blocks']
CH=[(0,'Intro'),(3,'The man on Somerton Beach'),(8,'The autopsy: no poison found'),(11,'No name, no match'),(12,'The suitcase and T. Keane'),(15,'The secret pocket: Tamam Shud'),(17,'The book in a car'),(19,'The code'),(20,'The phone number and Jestyn'),(23,'The inquest and the unnamed grave'),(25,'The theories'),(26,'The DNA hunt'),(30,'A name: Carl "Charles" Webb'),(31,'The T. Keane twist'),(32,'What is still unknown')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('/home/claude/gc/chapters.txt','w').write(chap+'\n')
T="Somerton Man: The Hair in His Death Mask That Named Him"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; the people shown are silhouettes, and the documents, code and objects are drawn reconstructions (the code letters on screen are not the real ones)."
D=f"""In December 1948 a man was found dead on Somerton Beach in Adelaide, with every label removed from his clothes and a scrap reading "Tamam Shud" hidden in a secret pocket.
For 73 years nobody could name him. Then a few strands of hair caught in his 1949 plaster cast pointed to Carl "Charles" Webb. Here is the case, the clues, and what is still unknown.

{chap}

Sources:
- State Records of South Australia, "But what poison? Mystery of the Somerton Man" (coroner's file 71/1949, the analyst's testimony): https://www.archives.sa.gov.au/finding-information/discover-our-collection/stories-from-the-archive/but-what-poison-mystery-of-the-somerton-man
- Smithsonian Magazine (2022), on the DNA identification of Carl Webb (hair from the plaster cast, the family tree, the Keane link): https://www.smithsonianmag.com/smart-news/mystery-somerton-man-finally-solved-180980540/
- ABC News (2022), "The Somerton Man has been named. What do we know about Carl 'Charles' Webb?": https://www.abc.net.au/news/2022-08-02/somerton-man-who-was-carl-charles-webb/101288890
- ABC News (July 2026), "SA Police report to coroner into Somerton Man case complete 'very soon'": https://www.abc.net.au/news/2026-07-06/sa-police-report-coroner-into-somerton-man-case-very-soon/106869302
- Derek Abbott's Taman Shud case pages (University of Adelaide): the coronial inquest, https://www.eleceng.adelaide.edu.au/personal/dabbott/wiki/index.php/The_Taman_Shud_Case_Coronial_Inquest and facts often misreported, https://www.eleceng.adelaide.edu.au/personal/dabbott/wiki/index.php/List_of_facts_on_the_Taman_Shud_Case_that_are_often_misreported
- Wikipedia, "Somerton Man" (used as a map to sources: pockets, suitcase, code, exhumation date): https://en.wikipedia.org/wiki/Somerton_Man
The identification was announced by researchers in 2022; as of the latest reports South Australia Police have not officially confirmed it. The cause of death has never been established, and nobody was ever charged with anything.

{AI}

#SomertonMan #TamamShud #UnsolvedMysteries"""
tags=["Somerton Man","Tamam Shud","Taman Shud case","Carl Webb","Somerton Beach","Adelaide","unsolved mysteries","cold case","1948","Rubaiyat","Derek Abbott","DNA identification","mystery","history documentary","true story"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["NAMED BY","A HAIR","SOMERTON MAN · 1948"]},open('/home/claude/gc/meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: State Records of South Australia; Smithsonian Magazine (2022); ABC News (2022, 2026); Derek Abbott's Taman Shud case pages. Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction, no photos of real people.\n\n#Shorts #UnsolvedMysteries #SomertonMan"
st=["somerton man","tamam shud","taman shud","unsolved mysteries","cold case","mystery","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-23 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-23 18:00',"Somerton Man: Police Chased \"T. Keane\" Worldwide. Wrong Man #Shorts","Police searched the world for a missing T. Keane, the name on the Somerton Man's clothes. The record: in 2022 researchers named him Carl Webb, and Webb's sister had married a Thomas Keane."),
sh('pocket','2026-12-23 21:00',"Somerton Man's Secret Pocket Held Two Words: \"Tamam Shud\" #Shorts","Hidden in a tiny fob pocket of the Somerton Man's trousers: a scrap torn from the last page of the Rubaiyat of Omar Khayyam."),
sh('facts','2026-12-24 09:00',"Somerton Man: 5 Facts That Sound Made Up #Shorts","Labels removed, the wrong cigarettes, a secret pocket, a book in a car, and a name found in a few hairs. Five facts about the Somerton Man that are all true."),
sh('open','2026-12-24 12:00',"Somerton Man Has a Name Now. So Why Is the Case Still Open? #Shorts","Researchers named the Somerton Man as Carl Webb in 2022. Police have not officially confirmed it, and how he died is still unknown.")]
json.dump({"stamp":"20261223-somerton-man","items":items},open('/home/claude/gc/upload_src.json','w'),indent=1,ensure_ascii=False)
a=V[15]['start']; b=V[16]['start']+V[16]['dur']
json.dump([{"slug":"pocket","hook":["TWO WORDS IN A","*SECRET POCKET*"],"intro":"The Somerton Man had a pocket nobody noticed. What was hidden inside became famous.","segments":[[round(a-.05,2),round(b+.15,2)]]}],open('/home/claude/gc/cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(chap)

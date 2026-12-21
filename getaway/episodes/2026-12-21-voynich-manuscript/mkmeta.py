import json
V=json.load(open('voice.json'))['blocks']
CH=[(0,'Intro'),(3,'The object'),(7,'The script'),(9,'The letter and the emperor'),(11,'The alchemist and Kircher'),(13,'Wilfrid Voynich, 1912'),(15,'The microscope theory'),(17,'How it reached Yale'),(18,'The codebreakers'),(21,'The anagram'),(24,'Radiocarbon dating'),(26,'Hoax or language?'),(28,'Five scribes'),(30,'What we know'),(31,'The answer in code')]
chap='\n'.join('%d:%02d %s'%(*divmod(int(V[i]['start']+.5) if i else 0,60),n) for i,n in CH)
open('chapters.txt','w').write(chap+'\n')
T="Voynich Manuscript: Its Best Codebreaker Hid His Answer in Code"
AI="Narration and visuals were made with AI voice and code-generated animation. No photos of real people; the manuscript pages shown are drawn reconstructions with an invented script, not copies of the real pages."
D=f"""A 600-year-old book in an alphabet nobody can read: Beinecke MS 408, the Voynich manuscript.
An emperor, an alchemist, a bookseller, a professor and the codebreaker who broke Japan's Purple cipher all tried. Here is what the record shows, and the strange way William Friedman left his answer.

{chap}

Sources:
- Beinecke Rare Book & Manuscript Library, Yale University, "Voynich Manuscript" (MS 408: provenance, Rudolf II, Marci's 1666 letter, Frascati 1912, Kraus 1969): https://beinecke.library.yale.edu/collections/highlights/voynich-manuscript
- University of Arizona via ScienceDaily (Feb. 2011), radiocarbon dating led by Greg Hodgins, 1404-1438, "nothing suspicious there": https://www.sciencedaily.com/releases/2011/02/110210153016.htm
- M. E. D'Imperio, "The Voynich Manuscript: An Elegant Enigma" (NSA, 1978), Friedman's study groups and John Tiltman: https://media.defense.gov/2021/Jul/13/2002761512/-1/-1/0/VOYNICH_MANUSCRIPT.PDF
- Tablet Magazine (2013), "The Quest", Friedman's anagram footnote and its solution: https://ic.unicamp.br/~stolfi/EXPORT/projects/voynich/00-TO-SORT/TabletMagazine2013/TheQuest.html
- History.com, Dave Roos on the Voynich manuscript (Newbold, the Friedmans, five scribes): https://www.history.com/articles/voynich-manuscript-mystery
- Smithsonian Magazine (Oct. 22, 2026), pages likely bound out of order (Davis and Layfield, Digital Medievalist): https://www.smithsonianmag.com/smart-news/this-mysterious-medieval-manuscript-has-stumped-scholars-for-well-over-a-century-could-its-pages-have-been-bound-out-of-order-this-whole-time-180989737/
- Lisa Fagin Davis, "How Many Glyphs and How Many Scribes? Digital Paleography and the Voynich Manuscript", Manuscript Studies (2020): https://muse.jhu.edu/article/754633
- Linda Hall Library, "Wilfrid Voynich": https://www.lindahall.org/wilfrid-voynich/
- Wikipedia, "Voynich manuscript" (used as a map to sources: page counts, word statistics, Manly 1931, Rugg 2003, Gaskell and Bowern 2022): https://en.wikipedia.org/wiki/Voynich_manuscript
Some details are disputed (whether Rudolf II really bought it, the exact year of Marci's letter). Nobody has proven what the text says, or whether it says anything.

{AI}

#VoynichManuscript #UnsolvedMysteries #Codebreaking"""
tags=["Voynich manuscript","Voynich","unsolved mysteries","undeciphered","William Friedman","Elizebeth Friedman","codebreaking","cipher","Yale Beinecke","MS 408","radiocarbon dating","Rudolf II","mystery book","history documentary","true story"]
json.dump({"title":T,"description":D,"tags":tags,"thumb_lines":["NOBODY","CAN READ IT","BEINECKE MS 408"]},open('meta.json','w'),indent=1,ensure_ascii=False)
SR="Sources: Yale Beinecke Library (MS 408); University of Arizona radiocarbon study (2011); NSA, D'Imperio (1978); Smithsonian (2026). Full list in the long video's description.\nNarration and visuals were made with AI voice and code-generated animation. Drawn reconstruction with an invented script, no photos of real people.\n\n#Shorts #VoynichManuscript #UnsolvedMysteries"
st=["voynich manuscript","voynich","unsolved mysteries","undeciphered book","codebreaking","mystery","shorts"]
def sh(slug,at,title,d): return {"key":"cut-"+slug,"file":f"cuts/{slug}.mp4","thumb":None,"srt":None,"publish_at":at,"title":title,"description":d+"\nFull story: {LONG_URL}\n\n"+SR,"tags":st}
items=[{"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-21 15:00","title":T,"description":D,"tags":tags},
sh('myth','2026-12-21 18:00',"Voynich Manuscript Isn't a 1912 Fake. The Vellum Says 1404 #Shorts","Was the Voynich manuscript faked by the bookseller who found it? Radiocarbon dating of its calfskin says the calves died between 1404 and 1438."),
sh('answer','2026-12-21 21:00',"Voynich Manuscript: \"An Artificial or Universal Language\" #Shorts","The codebreaker who broke Japan's Purple cipher spent decades on the Voynich manuscript. He hid his answer in an anagram."),
sh('facts','2026-12-22 09:00',"Voynich Manuscript: 5 Facts That Sound Made Up #Shorts","600 gold ducats, plants nobody can identify, a microscope theory, the Purple codebreaker and an anagram. Five facts about the book nobody can read."),
sh('pov','2026-12-22 12:00',"POV: Voynich Manuscript, 1912. You Turn the First Page #Shorts","POV: it's 1912 and you are the bookseller who opens the Voynich manuscript for the first time. Plants you've never seen, and writing nobody can read.")]
json.dump({"stamp":"20261221-voynich-manuscript","items":items},open('upload_src.json','w'),indent=1,ensure_ascii=False)
json.dump([{"slug":"answer","hook":["HIS ANSWER","*IN CODE*"],"intro":"The man who broke Japan's war code spent decades on the Voynich manuscript. This is the answer he hid.","segments":[[round(V[22]['start']-.05,2),round(V[22]['start']+V[22]['dur']+.1,2)],[round(V[23]['start']-.05,2),round(V[23]['start']+V[23]['dur']+.1,2)]]}],open('cuts.json','w'),indent=1)
print(len(T),len(D),[len(i['title']) for i in items]); print(chap)

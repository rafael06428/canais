import json
M=json.load(open('/home/claude/gc/meta.json'))
AI="Narration and visuals were made with AI voice and code-generated animation (letters, notes, people and places are invented drawings and reconstructions)."
SRC="Sources: Parson et al., iScience (2024); University of Bath (Aug 2024); CNN (Sept 2024); History UK; Mental Floss. Full list with links in the long video."
base=["kaspar hauser","unsolved mysteries","history mystery","nuremberg 1828","true story","shorts"]
def cut(key,file,at,title,hook,tags):
    return {"key":key,"file":file,"thumb":None,"srt":None,"publish_at":at,"title":title,
     "description":f"{hook}\nFull story: {{LONG_URL}}\n{SRC}\n{AI}\n#Shorts #UnsolvedMysteries #KasparHauser","tags":tags+base}
U={"stamp":"20261228-kaspar-hauser","items":[
 {"key":"long","file":"long.mp4","thumb":"thumb.jpg","srt":None,"publish_at":"2026-12-28 15:00","title":M['title'],"description":M['description'],"tags":M['tags']},
 cut("cut-myth","cuts/myth.mp4","2026-12-28 18:00","Kaspar Hauser Wasn't a Lost Prince. DNA Proved It in 2024 #Shorts",
     "The legend: Kaspar Hauser, the boy who appeared in Nuremberg in 1828, was a baby prince of Baden swapped at birth. The record: in 2024, single hairs tested in two labs gave his mother's line as type W; the Baden line is type H. Not a prince. Who he was is still unknown.",["myth vs record","lost prince","dna"]),
 cut("cut-note","cuts/note.mp4","2026-12-28 21:00","Kaspar Hauser's Last Clue: A Note Written Backwards #Shorts",
     "December 1833, Ansbach: Kaspar Hauser said a stranger handed him a purse in the court garden. Inside, police found a note in mirror writing, signed with three initials. The court suspected he wrote it himself. It was never solved.",["mirror writing","mystery note"]),
 cut("cut-facts","cuts/facts.mp4","2026-12-29 09:00","Kaspar Hauser: 5 Facts That Sound Made Up #Shorts",
     "Two letters from an \"unnamed\" place, a boy who would only take bread and water, two wooden horses in a dark room (his account), a note written backwards, and a gravestone that calls him the riddle of his time.",["5 facts","strange history"]),
 cut("cut-pov","cuts/pov.mp4","2026-12-29 12:00","Kaspar Hauser POV: A Strange Boy Hands You a Letter, 1828 #Shorts",
     "Nuremberg, May 26, 1828. You are a shoemaker. A boy of about sixteen, in boots that don't fit, holds out a letter for a cavalry captain. He can say one sentence. Then he writes two words: Kaspar Hauser.",["pov","history pov"]),
]}
json.dump(U,open('/home/claude/gc/upload_src.json','w'),indent=1)
for i in U['items']: print(i['key'],len(i['title']),len(i['description']))
